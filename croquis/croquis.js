/* VÉDÉ Terrain : laboratoire du croquis de terrain.
   Module autonome, hors application : fond cadastral DXF, objets typés posés sur le plan, réseau déduit du dessin,
   anomalies et contrôles de complétude, constat déduit, sorties PDF et DXF.
   Coordonnées : mètres locaux (coordonnées du fichier moins une origine, multipliées par l'unité), y vers le nord. */
(function(global){
'use strict';
var VC = global.VCroquis = {version: '0.2.0', signature: 'Croquis de terrain, VÉDÉ Terrain (labo)'};

/* ---------- Outils ---------- */
function uid(){ return 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
/* angle ramené dans ]-π, π] sans boucle (une valeur démesurée ne fige rien) */
function normAngle(a){ a = a % (2 * Math.PI); if (a > Math.PI) a -= 2 * Math.PI; else if (a <= -Math.PI) a += 2 * Math.PI; return a; }
function coupe(s, n){ s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]; }); }
function clamp(x, a, b){ return x < a ? a : x > b ? b : x; }
function num(s){ if (typeof s === 'number') return isFinite(s) ? s : null; var t = String(s == null ? '' : s).replace(/\s/g, '').replace(',', '.'); if (!/^-?\d*\.?\d+$/.test(t)) return null; var x = parseFloat(t); return isFinite(x) ? x : null; }
function frNum(x, d){ if (x == null || !isFinite(x)) return ''; var t = d == null ? String(x) : x.toFixed(d); return t.replace('.', ','); }
function nowISO(){ return new Date().toISOString(); }
function copie(o){ return JSON.parse(JSON.stringify(o)); }
function projSeg(p, a, b){
  var dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy, t = L2 ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2 : 0;
  t = clamp(t, 0, 1); var x = a.x + t * dx, y = a.y + t * dy;
  return {t: t, x: x, y: y, d: Math.hypot(p.x - x, p.y - y)};
}
function norm(s){ return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
VC.outils = {uid: uid, esc: esc, clamp: clamp, num: num, frNum: frNum, copie: copie, projSeg: projSeg, norm: norm};

/* ---------- Géométrie du plan (VC.geo) : fonctions pures, en mètres du plan (y vers le nord), sans arrondi, sans DOM ----------
   Le repère du plan ne dépend pas de la rotation de la vue. cw(v) est la droite de qui regarde selon v, ccw(v) sa gauche.
   Côté ref = {A, B, n?} : t = (B − A)/|AB| ; n, facultative, est la normale extérieure ; seul son côté compte (le décalage est pris
   perpendiculaire au côté). Une entrée invalide (point absent, nombre non fini, côté de longueur nulle) rend null, sans exception. */
var GEO_EPS = 1e-9; /* m : deux sommets plus proches sont confondus ; un point plus près du bord est sur le bord */
function estPt(p){ return !!p && typeof p.x === 'number' && typeof p.y === 'number' && isFinite(p.x) && isFinite(p.y); }
function cw(v){ return estPt(v) ? {x: v.y, y: -v.x} : null; }
function ccw(v){ return estPt(v) ? {x: -v.y, y: v.x} : null; }
function unite(a, b){
  if (!estPt(a) || !estPt(b)) return null;
  var dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy);
  return L > 0 && isFinite(L) ? {x: dx / L, y: dy / L} : null;
}
/* repère d'un côté : A, B, t, L = |AB| et n (normale unitaire du côté de ref.n, null sans ref.n) ; null si le côté ou ref.n est invalide */
function repereCote(ref){
  if (!ref || !estPt(ref.A) || !estPt(ref.B)) return null;
  var t = unite(ref.A, ref.B), n = null, c;
  if (!t) return null;
  if (ref.n != null){
    if (!estPt(ref.n)) return null;
    c = ref.n.x * t.y - ref.n.y * t.x; /* n·cw(t) ; 0 : n parallèle au côté */
    if (c === 0) return null;
    n = c > 0 ? cw(t) : ccw(t);
  }
  return {A: ref.A, B: ref.B, t: t, L: Math.hypot(ref.B.x - ref.A.x, ref.B.y - ref.A.y), n: n};
}
/* Point posé par cotes depuis un côté (convention 11.1 : le technicien est dehors, face au bâtiment).
   c = {mode: 'prol' | 'long', coin: 'A' | 'B', d, e, cote} ; d et e en mètres, positifs ou nuls.
   Dans le prolongement, au-delà du coin O : w part de O et s'éloigne du côté (−t au-delà de A, +t au-delà de B) ;
   P = O + d·w + e·(droite ? ccw(w) : cw(w)), cote 'droite' ou 'gauche' ; n ne sert pas.
   Le long, depuis le coin O : w va de O vers l'autre coin ; P = O + d·w + e·(devant ? n : −n), cote 'devant' ou 'derriere' ; sans n, null. */
function placer(ref, c){
  var r = repereCote(ref); if (!r || !c) return null;
  var d = c.d, e = c.e, O = c.coin === 'A' ? r.A : c.coin === 'B' ? r.B : null, w, k, x, y;
  if (!O || typeof d !== 'number' || typeof e !== 'number' || !isFinite(d) || !isFinite(e) || d < 0 || e < 0) return null;
  if (c.mode === 'prol'){
    w = c.coin === 'A' ? {x: -r.t.x, y: -r.t.y} : r.t;
    k = c.cote === 'droite' ? ccw(w) : c.cote === 'gauche' ? cw(w) : null;
  } else if (c.mode === 'long' && r.n){
    w = c.coin === 'A' ? r.t : {x: -r.t.x, y: -r.t.y};
    k = c.cote === 'devant' ? r.n : c.cote === 'derriere' ? {x: -r.n.x, y: -r.n.y} : null;
  }
  if (!k) return null;
  x = O.x + d * w.x + e * k.x; y = O.y + d * w.y + e * k.y;
  return isFinite(x) && isFinite(y) ? {x: x, y: y} : null;
}
/* Mesure d'un point P depuis un côté : l'inverse de placer (aller-retour à 1e-9 près).
   s = (P − A)·t ; h = (P − A)·n (null sans n). s < 0 : prolongement au-delà de A ; s > |AB| : au-delà de B ; sinon le long (null sans n),
   depuis le coin o.coin s'il est donné, sinon depuis le plus proche (à égalité, le coin gauche vu du dehors).
   Bruit de calcul : à GEO_EPS / 2 près, le point est sur le côté (e = 0), à un coin ou à mi-côté.
   Si e = 0, le côté o.cote (celui qui est affiché) est gardé. À un coin, le mode o.mode est gardé s'il se calcule ; sinon le point est
   mesuré le long (d = 0 ou |AB|), ou dans le prolongement (d = 0) sans n. Une saisie « prolongement, d 0 » mesurée sans o.mode
   donne donc « le long » : c'est le même point. Rend {mode, coin, d, e, cote, s, h} ; s et h sont calculés sans tolérance. */
function mesurer(ref, P, o){
  var r = repereCote(ref); if (!r || !estPt(P)) return null;
  o = o || {};
  var tol = GEO_EPS / 2, ax = P.x - r.A.x, ay = P.y - r.A.y, s = ax * r.t.x + ay * r.t.y, h = r.n ? ax * r.n.x + ay * r.n.y : null;
  var enA = Math.abs(s) <= tol, enB = !enA && Math.abs(s - r.L) <= tol, m, O, g, lam, coin, sc;
  if (s < -tol || s > r.L + tol || (enA || enB) && (o.mode === 'prol' || !r.n)){
    coin = enA || s < -tol ? 'A' : 'B'; O = coin === 'A' ? r.A : r.B;
    g = coin === 'A' ? ccw({x: -r.t.x, y: -r.t.y}) : ccw(r.t); lam = (P.x - O.x) * g.x + (P.y - O.y) * g.y;
    m = {mode: 'prol', coin: coin, d: enA || enB ? 0 : coin === 'A' ? -s : s - r.L, e: Math.abs(lam) <= tol ? 0 : Math.abs(lam),
      cote: Math.abs(lam) <= tol ? (o.cote === 'gauche' ? 'gauche' : 'droite') : lam > 0 ? 'droite' : 'gauche'};
  } else {
    if (!r.n) return null;
    coin = o.coin === 'A' || o.coin === 'B' ? o.coin : Math.abs(s - r.L / 2) <= tol ? coinGaucheR(r) : s < r.L - s ? 'A' : 'B';
    sc = enA ? 0 : enB ? r.L : s;
    m = {mode: 'long', coin: coin, d: coin === 'A' ? sc : r.L - sc, e: Math.abs(h) <= tol ? 0 : Math.abs(h),
      cote: Math.abs(h) <= tol ? (o.cote === 'derriere' ? 'derriere' : 'devant') : h > 0 ? 'devant' : 'derriere'};
  }
  m.s = s; m.h = h;
  return m;
}
/* Coin gauche d'un côté, vu du dehors face à la façade : A si t·cw(−n) > 0, sinon B ; null sans n */
function coinGaucheR(r){ var g = cw({x: -r.n.x, y: -r.n.y}); return r.t.x * g.x + r.t.y * g.y > 0 ? 'A' : 'B'; }
function coinGauche(ref){ var r = repereCote(ref); return r && r.n ? coinGaucheR(r) : null; }
/* Côtés d'une polyligne P : un segment rejoint le côté en cours si sa direction reste à tolDeg degrés au plus (2 par défaut) de celle du
   côté (de son premier sommet au dernier sommet atteint) ; pour deux segments, c'est l'écart entre leurs directions. Les sommets répétés
   sont ignorés. ferme : la fusion traverse le sommet 0 (le côté qui le traverse a i0 > i1) ; un dernier sommet égal au premier est ignoré.
   Rend [{A, B, i0, i1}] dans l'ordre des sommets, i0 et i1 : indices dans P des sommets de début et de fin du côté (fermée : le côté
   qui traverse le sommet 0 vient en dernier). */
function cotesAlignes(P, ferme, tolDeg){
  var tol = tolDeg == null ? 2 : tolDeg, I = [], i, k, m, k0 = 0, out = [], deb, fin, a, aMax;
  if (!P || typeof P.length !== 'number' || typeof tol !== 'number' || !isFinite(tol) || tol < 0) return null;
  tol = tol * Math.PI / 180;
  function S(j){ return P[I[j % I.length]]; }
  function loin(a, b){ return Math.hypot(b.x - a.x, b.y - a.y) > GEO_EPS; }
  /* écart entre les directions de a→b et de c→d, de 0 à π */
  function ecart(a, b, c, d){ var ux = b.x - a.x, uy = b.y - a.y, vx = d.x - c.x, vy = d.y - c.y; return Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)); }
  function cote(a, b){ return {A: {x: S(a).x, y: S(a).y}, B: {x: S(b).x, y: S(b).y}, i0: I[a % I.length], i1: I[b % I.length]}; }
  for (i = 0; i < P.length; i++){ if (!estPt(P[i])) return null; if (!I.length || loin(P[I[I.length - 1]], P[i])) I.push(i); }
  if (ferme && I.length > 1 && !loin(P[I[I.length - 1]], P[I[0]])) I.pop();
  m = I.length; if (m < 2) return [];
  /* polyligne fermée : départ sur le coin le plus marqué (le premier à égalité), s'il dépasse tol (sinon sur le sommet 0). Un côté peut
     ainsi traverser le sommet 0. Le départ ne dépend pas du sommet 0, sauf à égalité : un faux coin ne sert pas de départ. */
  if (ferme) for (k = 0, aMax = tol; k < m; k++){ a = ecart(S(k + m - 1), S(k), S(k), S(k + 1)); if (a > aMax){ aMax = a; k0 = k; } }
  deb = k0; fin = k0 + 1;
  for (k = k0 + 1; k < k0 + (ferme ? m : m - 1); k++){
    if (ecart(S(deb), S(fin), S(k), S(k + 1)) <= tol) fin = k + 1;
    else { out.push(cote(deb, fin)); deb = k; fin = k + 1; }
  }
  out.push(cote(deb, fin));
  /* ordre des sommets, quel que soit le départ : d'abord le côté qui commence au plus petit indice */
  for (k = 1, i = 0; k < out.length; k++) if (out[k].i0 < out[i].i0) i = k;
  return out.slice(i).concat(out.slice(0, i));
}
/* Distance d'un point au bord d'un polygone (fermé) : {d, seg, proj} ; seg : indice du côté le plus proche (de P[seg] à P[seg + 1],
   le dernier revient à P[0]) ; proj : le point de ce côté le plus proche ; à égalité, le premier côté l'emporte */
function distPolygone(p, P){
  if (!estPt(p) || !P || typeof P.length !== 'number' || P.length < 2) return null;
  var best = null, i, q;
  for (i = 0; i < P.length; i++){
    if (!estPt(P[i]) || !estPt(P[(i + 1) % P.length])) return null;
    q = projSeg(p, P[i], P[(i + 1) % P.length]);
    if (!best || q.d < best.d) best = {d: q.d, seg: i, proj: {x: q.x, y: q.y}};
  }
  return best;
}
/* Point dans un polygone, règle pair-impair ; un point sur le bord (à GEO_EPS près) est dehors */
function dansPolygone(p, P){
  if (!estPt(p) || !P || typeof P.length !== 'number') return null;
  var i, j, a, b, dedans = false;
  for (i = 0; i < P.length; i++) if (!estPt(P[i])) return null;
  if (P.length < 3 || distPolygone(p, P).d <= GEO_EPS) return false;
  for (i = 0, j = P.length - 1; i < P.length; j = i++){
    a = P[i]; b = P[j];
    if ((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) dedans = !dedans;
  }
  return dedans;
}
/* Pied de la perpendiculaire menée de p sur la droite (a, b), non bornée (projSeg s'arrête aux bouts) : {x, y, t}, t = 0 en a, 1 en b */
function piedPerp(p, a, b){
  if (!estPt(p) || !estPt(a) || !estPt(b)) return null;
  var dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy, t;
  if (!(L2 > 0) || !isFinite(L2)) return null;
  t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2;
  return {x: a.x + t * dx, y: a.y + t * dy, t: t};
}
/* Escalier vu de dessus (souhait 12, décision D7), dans le repère du croquis : départ D et fin F d'un même bord, largeur larg (m) d'un seul
   côté de la ligne D-F (cote 'g' : à gauche en allant de D vers F ; 'd' : à droite), n marches, monte vers la fin ('fin') ou vers le départ
   ('depart'). Rend {contour : [D, F, F + larg·nc, D + larg·nc], marches : n − 1 traits [a, b] d'un bord à l'autre, fleche : [début, tête] sur
   la ligne du milieu (vers le haut de l'escalier), pointe : les deux bouts des traits de la pointe (menés de la tête), pas : longueur d'une
   marche}. larg et n : nombres ou textes (« 1,00 ») ; n entier de 1 à 100. D et F confondus ou une valeur invalide : null, sans exception. */
function escalier(D, F, larg, n, cote, monte){
  var t = unite(D, F), w = num(larg), k = num(n), L, nc, i, a, P = [], M = [], Dm, Fm, haut, bas, u, s;
  if (!t || w == null || !(w > 0) || k == null || k !== Math.round(k) || k < 1 || k > 100) return null;
  if ((cote !== 'g' && cote !== 'd') || (monte !== 'fin' && monte !== 'depart')) return null;
  L = Math.hypot(F.x - D.x, F.y - D.y); if (!(L > GEO_EPS)) return null;
  nc = cote === 'g' ? ccw(t) : cw(t);
  P = [{x: D.x, y: D.y}, {x: F.x, y: F.y}, {x: F.x + w * nc.x, y: F.y + w * nc.y}, {x: D.x + w * nc.x, y: D.y + w * nc.y}];
  for (i = 1; i < k; i++){
    a = {x: D.x + (F.x - D.x) * i / k, y: D.y + (F.y - D.y) * i / k};
    M.push([a, {x: a.x + w * nc.x, y: a.y + w * nc.y}]);
  }
  Dm = {x: D.x + w / 2 * nc.x, y: D.y + w / 2 * nc.y}; Fm = {x: F.x + w / 2 * nc.x, y: F.y + w / 2 * nc.y};
  haut = monte === 'fin' ? Fm : Dm; bas = monte === 'fin' ? Dm : Fm;
  u = monte === 'fin' ? t : {x: -t.x, y: -t.y}; s = Math.min(w * .3, L * .25);
  return {contour: P, marches: M, fleche: [{x: bas.x, y: bas.y}, {x: haut.x, y: haut.y}],
    pointe: [{x: haut.x - s * u.x + .6 * s * nc.x, y: haut.y - s * u.y + .6 * s * nc.y}, {x: haut.x - s * u.x - .6 * s * nc.x, y: haut.y - s * u.y - .6 * s * nc.y}], pas: L / k};
}
/* Intersection des droites (a, b) et (c, d), non bornées : {x, y, t, u} (t sur a→b, u sur c→d : 0 au premier point, 1 au second) ;
   null si elles sont parallèles ou confondues (angle sous 1e-12 rad), ou si a = b ou c = d */
function interDroites(a, b, c, d){
  if (!estPt(a) || !estPt(b) || !estPt(c) || !estPt(d)) return null;
  var rx = b.x - a.x, ry = b.y - a.y, sx = d.x - c.x, sy = d.y - c.y, den = rx * sy - ry * sx, Lr = Math.hypot(rx, ry), Ls = Math.hypot(sx, sy), t, u;
  if (!(Lr > 0) || !(Ls > 0) || !isFinite(den) || !(Math.abs(den) > 1e-12 * Lr * Ls)) return null;
  t = ((c.x - a.x) * sy - (c.y - a.y) * sx) / den; u = ((c.x - a.x) * ry - (c.y - a.y) * rx) / den;
  return {x: a.x + t * rx, y: a.y + t * ry, t: t, u: u};
}
function milieu(a, b){ return estPt(a) && estPt(b) ? {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2} : null; }
/* Aire signée d'une polyligne fermée (formule du lacet, en éventail depuis le premier point) : positive dans le sens trigonométrique,
   négative dans le sens des aiguilles d'une montre. Le point qui ferme la polyligne (répété) n'ajoute rien. */
function aireSignee(P){
  var s = 0;
  for (var k = 1; k < P.length - 1; k++) s += (P[k].x - P[0].x) * (P[k + 1].y - P[0].y) - (P[k + 1].x - P[0].x) * (P[k].y - P[0].y);
  return s / 2;
}
/* m : une polyligne fermée dont la largeur moyenne (2 × |aire| / périmètre) ne dépasse pas 1 cm, l'arrondi de l'affichage, n'a pas
   d'intérieur. Ses sommets sont alignés, aux arrondis près (le DXF arrondit au millimètre ou au centimètre, le fond est gardé en simple
   précision) : son aire n'est que du bruit de calcul, elle compte pour 0. */
var GEO_MINCE = 0.01;
/* Lignes de référence du plan : [{nat, P, ferme, src, aire}], celles du fond dans l'ordre de fond.L, puis celles du croquis dans l'ordre de doc.el.
   - nat 'bati' : polylignes des calques visibles de style bati ou batileger (les côtés que suivent les aides au dessin) ;
   - nat 'limite' : polylignes des calques visibles dont le nom contient PARCELLE, sans TEX, SECTION, SUBDFISC, SUBDSECT ni ZONCOMM.
     PARCELLENFP en est, parce que son nom contient PARCELLE sans TEX (règle D3) [présomption]. styleCalque ne tranche pas : il lui donne
     le style 'parcelle', comme à PARCELLE, mais aussi à SECTION, SUBDFISC, SUBDSECT et ZONCOMM, écartés ici. Un calque de bâti n'est
     jamais une limite ;
   - nat 'complement' : traits « Complément du fond » du croquis (t 'lim').
   Ni l'escalier, ni les tronçons, ni les collecteurs ne sont des lignes de référence.
   P : sommets en mètres du plan, le point répété qui ferme la polyligne compris (les rangs sont ceux du fond). Le fond est décalé de off,
   par défaut de son décalage sur le croquis (decalageFond). ferme : drapeau du DXF, ou dernier point confondu avec le premier (à GEO_EPS
   près, 3 points au moins). src : {L : indice du calque, i : rang de la polyligne dans fond.L} pour le fond, {id} pour le croquis.
   aire : signée (positive dans le sens trigonométrique) ; 0 pour une polyligne ouverte, ou fermée sans intérieur (GEO_MINCE).
   fond null : aucune ligne du fond (fond masqué) ; doc null : aucun trait du croquis ; natures : liste des natures voulues, null pour toutes.
   Entrée invalide (fond sans L, xy ou calques ; doc sans el ; décalage non fini ; natures qui n'est pas une liste) : null.
   Jamais d'exception : une polyligne du fond ou un élément du croquis qui n'est pas un objet est sauté, comme un trait dont un sommet
   n'est pas un objet. */
function lignesRef(doc, fond, off, natures){
  if (natures != null && !Array.isArray(natures)) return null;
  if (doc != null && !Array.isArray(doc.el)) return null;
  if (fond != null && !(Array.isArray(fond.L) && fond.xy && typeof fond.xy.length === 'number' && Array.isArray(fond.calques))) return null;
  if (off == null) off = decalageFond(fond, doc) || {x: 0, y: 0};
  if (!estPt(off)) return null;
  var out = [];
  function veut(nat){ return !natures || natures.indexOf(nat) >= 0; }
  function objet(o){ return !!o && typeof o === 'object'; }
  function ajouter(nat, P, drapeau, src){
    var n = P.length, ferme = !!drapeau || (n >= 3 && Math.hypot(P[n - 1].x - P[0].x, P[n - 1].y - P[0].y) <= GEO_EPS), a = ferme ? aireSignee(P) : 0;
    /* aire incalculable, ou polyligne sans intérieur (GEO_MINCE) : 0. Le périmètre compte le retour au premier point s'il n'est pas répété. */
    if (a !== 0 && !(isFinite(a) && 2 * Math.abs(a) > GEO_MINCE * (longueur(P) + Math.hypot(P[n - 1].x - P[0].x, P[n - 1].y - P[0].y)))) a = 0;
    out.push({nat: nat, P: P, ferme: ferme, src: src, aire: a});
  }
  if (fond && (veut('bati') || veut('limite'))) fond.L.forEach(function(l, i){
    if (!objet(l)) return;
    var cq = fond.calques[l.c]; if (!cq || !cq.vis || !(l.n >= 2)) return;
    var nom = String(cq.nom).toUpperCase(), nat = cq.style === 'bati' || cq.style === 'batileger' ? 'bati'
      : /PARCELLE/.test(nom) && !/TEX|SECTION|SUBDFISC|SUBDSECT|ZONCOMM/.test(nom) ? 'limite' : null;
    if (!nat || !veut(nat)) return;
    /* mêmes valeurs, au bit près, que les côtés des aides au dessin (aretesFond) */
    var P = [];
    for (var k = 0; k < l.n; k++){ var j = 2 * (l.d + k); P.push({x: fond.xy[j] + off.x, y: fond.xy[j + 1] + off.y}); }
    ajouter(nat, P, l.f, {L: l.c, i: i});
  });
  if (doc && veut('complement')){
    /* index des objets, comme indexDoc, sans les éléments qui ne sont pas des objets */
    var I = {};
    doc.el.forEach(function(e){ if (objet(e)) I[e.id] = e; });
    doc.el.forEach(function(e){
      if (objet(e) && e.k === 'ln' && e.t === 'lim' && Array.isArray(e.v) && e.v.length >= 2 && e.v.every(objet)) ajouter('complement', lignePts(e, I), false, {id: e.id});
    });
  }
  return out;
}
/* Normale extérieure unitaire du côté i (de P[i] vers P[i + 1], le dernier vers le premier) d'une ligne fermée de lignesRef : cw(t) si
   l'aire est positive (sens trigonométrique), ccw(t) sinon. null pour une ligne ouverte ou d'aire nulle (sans intérieur : GEO_MINCE),
   un rang qui n'est pas un sommet, ou un côté de longueur nulle (le point répété qui ferme la polyligne n'ouvre aucun côté). */
function normaleExt(ligne, i){
  if (!ligne || !ligne.ferme || !Array.isArray(ligne.P) || typeof ligne.aire !== 'number' || !isFinite(ligne.aire) || ligne.aire === 0) return null;
  var P = ligne.P, n = P.length;
  if (typeof i !== 'number' || i !== Math.floor(i) || i < 0 || i >= n) return null;
  var a = P[i], b = P[(i + 1) % n];
  if (!estPt(a) || !estPt(b) || !(Math.hypot(b.x - a.x, b.y - a.y) > GEO_EPS)) return null;
  var t = unite(a, b);
  return t ? (ligne.aire > 0 ? cw(t) : ccw(t)) : null;
}
/* Parcelle de l'installation (souhait 10, décision D5). lignes : lignes de référence (lignesRef) ; objets : les éléments du croquis (doc.el).
   Parmi les lignes de nature 'limite', fermées et d'aire non nulle, rend celle qui contient le plus d'objets ponctuels existants (k 'pt',
   ni « projet » ni « à supprimer ») ; un tracé, un escalier ou un texte ne compte pas ; un objet sur le bord n'est pas dedans.
   Égalité au plus haut, aucun objet contenu, aucune limite fermée ou entrée invalide : null, sans exception. */
function parcelleInstallation(lignes, objets){
  if (!Array.isArray(lignes) || !Array.isArray(objets)) return null;
  var pts = objets.filter(function(o){ var st = o && o.p && o.p.st; return !!o && typeof o === 'object' && o.k === 'pt' && estPt(o) && st !== 'projet' && st !== 'supprimer'; });
  var best = null, nBest = 0, egal = false;
  lignes.forEach(function(l){
    if (!l || typeof l !== 'object' || l.nat !== 'limite' || !l.ferme || !Array.isArray(l.P) || l.P.length < 3 || !l.P.every(estPt)) return;
    if (typeof l.aire !== 'number' || !isFinite(l.aire) || l.aire === 0) return;
    /* boîte englobante d'abord : un fond cadastral compte des centaines de parcelles */
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    l.P.forEach(function(q){ x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y); x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y); });
    var n = pts.filter(function(o){ return o.x > x0 && o.x < x1 && o.y > y0 && o.y < y1 && dansPolygone(o, l.P) === true; }).length;
    if (n > nBest){ best = l; nBest = n; egal = false; }
    else if (n && n === nBest) egal = true;
  });
  return best && !egal ? best : null;
}
/* Distance d'une boîte à la limite de sa parcelle (ligne fermée de lignesRef) : {d, cote, douteux, proj, seg}. cote : 'int' si la boîte est
   dans la parcelle, 'ext' sinon (sur le bord : 'ext') ; douteux : à moins de LIM_DOUTE (0,30 m) du bord, le côté est à confirmer ; proj et
   seg comme distPolygone (pied sur le côté le plus proche). Ligne ouverte ou sans sommets, point invalide : null. */
var LIM_DOUTE = .3;
function distanceLimite(p, ligne){
  if (!estPt(p) || !ligne || typeof ligne !== 'object' || !ligne.ferme || !Array.isArray(ligne.P) || ligne.P.length < 3) return null;
  var r = distPolygone(p, ligne.P), dans = r ? dansPolygone(p, ligne.P) : null;
  if (!r || dans == null) return null;
  return {d: r.d, cote: dans ? 'int' : 'ext', douteux: r.d < LIM_DOUTE, proj: r.proj, seg: r.seg};
}
/* Nouveaux accrochages (m112), sur des côtés [x0, y0, x1, y1, …] en mètres (les éléments suivants sont ignorés) ; un côté de 20 cm au plus,
   ou aux valeurs non finies, est écarté, comme pour l'accroche à la façade. Milieu d'un côté à R au plus du point p ; pied de la
   perpendiculaire menée du point précédent prec à un côté, à l'intérieur du côté (bouts compris) et à R au plus de p, si prec est à plus de
   20 cm du côté (sinon le pied serait prec lui-même). Le plus proche de p, le premier à égalité : {x, y, d, s}, s étant le côté ; sinon, ou
   pour une entrée invalide, null */
var ACC_MIN = .2;
function coteValable(s){
  if (!s || !(s.length >= 4)) return false;
  for (var k = 0; k < 4; k++) if (typeof s[k] !== 'number' || !isFinite(s[k])) return false;
  return Math.hypot(s[2] - s[0], s[3] - s[1]) > ACC_MIN;
}
function milieuSegs(p, segs, R){
  if (!estPt(p) || !Array.isArray(segs) || !(R >= 0)) return null;
  var best = null;
  segs.forEach(function(s){
    if (!coteValable(s)) return;
    var x = (s[0] + s[2]) / 2, y = (s[1] + s[3]) / 2, d = Math.hypot(x - p.x, y - p.y);
    if (d <= R && (!best || d < best.d)) best = {x: x, y: y, d: d, s: s};
  });
  return best;
}
function piedSegs(p, prec, segs, R){
  if (!estPt(p) || !estPt(prec) || !Array.isArray(segs) || !(R >= 0)) return null;
  var best = null;
  segs.forEach(function(s){
    if (!coteValable(s)) return;
    var f = piedPerp(prec, {x: s[0], y: s[1]}, {x: s[2], y: s[3]}), d;
    if (!f || !(f.t >= 0 && f.t <= 1) || Math.hypot(f.x - prec.x, f.y - prec.y) <= ACC_MIN) return;
    d = Math.hypot(f.x - p.x, f.y - p.y);
    if (d <= R && (!best || d < best.d)) best = {x: f.x, y: f.y, d: d, s: s};
  });
  return best;
}
/* Nouveaux accrochages, second lot (m113), sur les mêmes côtés que milieuSegs et piedSegs, avec le même contrat. Le prolongement d'un côté
   [A, B] est la droite AB au-delà de ses bouts, jusqu'à Lmax du bout ; ext est la longueur du prolongement utilisé (0 sur le côté même).
   - prolSegs : pied de la perpendiculaire menée de p sur le prolongement d'un côté, à R au plus de p. Lmax non donné : sans limite de
     longueur (m138 ; 30 m avant). Rien depuis un côté si p est à R au plus de lui ou d'un côté qui lui est aligné (à 5° près) : c'est ce
     côté (la façade). Un côté qui croise la droite ne l'empêche pas. Rend {x, y, d, s, bout, ext}, bout étant le bout du côté d'où part
     le prolongement.
   - interSegs : point où deux côtés, ou leurs prolongements, se rencontrent, à R au plus de p. Lmax non donné : PROL_MAX (30 m [p]). Les
     deux droites font plus de 5° entre elles. Un point à 1 cm au plus d'un bout de l'un des deux côtés est un coin existant (côtés qui se
     touchent déjà) : écarté, le coin s'en charge. Au plus INTER_MAX côtés comptent : ceux dont la droite passe le plus près de p [p].
     Rend {x, y, d, s, s2, ext, ext2, bout, bout2} ; bout (ou bout2) vaut null quand le point est sur le côté même.
   Le plus proche de p ; à 1 mm près (le même point pour le technicien : des côtés alignés donnent la même droite, au bruit du fond près),
   le plus court prolongement ; puis le premier. Sinon, ou pour une entrée invalide, null */
/* PROL_MAX : 30 m. L'intersection garde cette borne (défaut d'interSegs). Le prolongement d'un côté n'a pas de limite de longueur
   (m138) et passe, à toute distance, avant le redressement et la façade, dans l'ordre de m113 (m155) : accrochesNouvelles réunit les
   candidats de 30 m au plus, cherchés près du point (PROL_MAX), et ceux de prolLoin, jusqu'à une diagonale du canevas */
var PROL_MAX = 30, INTER_SIN = Math.sin(5 * Math.PI / 180), ACC_COIN = .01, ACC_EGAL = .001, INTER_MAX = 64;
/* longueur du prolongement au paramètre t d'un côté de longueur L (0 entre les bouts) */
function depasse(t, L){ return t < 0 ? -t * L : t > 1 ? (t - 1) * L : 0; }
/* côtés s et t ([x0, y0, x1, y1], de longueurs Ls et Lt) presque parallèles : 5° au plus entre leurs droites. Ils ne se rencontrent pas
   (interSegs) ; près de l'un, l'autre n'a pas de prolongement (prolSegs) */
function presqueParalleles(s, Ls, t, Lt){ return !(Math.abs((s[2] - s[0]) * (t[3] - t[1]) - (s[3] - s[1]) * (t[2] - t[0])) > INTER_SIN * Ls * Lt); }
/* parmi les candidats c ({d, …}), le plus proche ; à ACC_EGAL près, celui dont la valeur v(q) est la plus petite ; puis le premier */
function plusProche(c, v){
  var dmin = Infinity, best = null, i;
  for (i = 0; i < c.length; i++) if (c[i].d < dmin) dmin = c[i].d;
  for (i = 0; i < c.length; i++) if (c[i].d <= dmin + ACC_EGAL && (!best || v(c[i]) < v(best) - ACC_EGAL)) best = c[i];
  return best;
}
function prolSegs(p, segs, R, Lmax){ return plusProche(prolCands(p, segs, R, Lmax), function(q){ return q.ext; }); }
/* candidats de prolSegs ({x, y, d, s, bout, ext}, dans l'ordre de segs), avant le choix ; entrée invalide : aucun. accrochesNouvelles
   en réunit deux listes avant de choisir (m155) */
function prolCands(p, segs, R, Lmax){
  if (Lmax === undefined) Lmax = Infinity;
  if (!estPt(p) || !Array.isArray(segs) || !(R >= 0) || typeof Lmax !== 'number' || !(Lmax >= 0)) return [];
  var c = [], pres = [], i, s, a, b, f, e, d, L;
  /* côtés à R au plus de p (entre leurs bouts ou près d'eux) */
  for (i = 0; i < segs.length; i++){
    s = segs[i]; if (!coteValable(s)) continue;
    if (projSeg(p, {x: s[0], y: s[1]}, {x: s[2], y: s[3]}).d <= R) pres.push({s: s, L: Math.hypot(s[2] - s[0], s[3] - s[1])});
  }
  for (i = 0; i < segs.length; i++){
    s = segs[i]; if (!coteValable(s)) continue;
    a = {x: s[0], y: s[1]}; b = {x: s[2], y: s[3]}; L = Math.hypot(b.x - a.x, b.y - a.y);
    f = piedPerp(p, a, b); if (!f) continue;
    e = depasse(f.t, L); d = Math.hypot(f.x - p.x, f.y - p.y);
    if (!(e > 0 && e <= Lmax && d <= R)) continue;
    /* l'un des côtés proches est ce côté ou lui est aligné (à 5° près) : c'est ce côté, pas son prolongement ; un côté qui croise la droite
       n'y fait rien. Ce contrôle vient en dernier : il ne coûte que pour les vrais candidats */
    if (pres.some(function(t){ return presqueParalleles(s, L, t.s, t.L); })) continue;
    c.push({x: f.x, y: f.y, d: d, s: s, bout: f.t < 0 ? a : b, ext: e});
  }
  return c;
}
function interSegs(p, segs, R, Lmax){
  if (Lmax === undefined) Lmax = PROL_MAX;
  if (!estPt(p) || !Array.isArray(segs) || !(R >= 0) || typeof Lmax !== 'number' || !(Lmax >= 0)) return null;
  var k = [], c = [], i, j, s, a, b, f, L, u, w, X, e1, e2, d;
  /* coût : seuls comptent les côtés dont la droite passe à R au plus de p, à Lmax + R au plus de leurs bouts (un point de rencontre à R au
     plus de p est alors à Lmax au plus de leurs bouts) */
  for (i = 0; i < segs.length; i++){
    s = segs[i]; if (!coteValable(s)) continue;
    a = {x: s[0], y: s[1]}; b = {x: s[2], y: s[3]}; f = piedPerp(p, a, b); if (!f) continue;
    L = Math.hypot(b.x - a.x, b.y - a.y); d = Math.hypot(f.x - p.x, f.y - p.y);
    if (d <= R && depasse(f.t, L) <= Lmax + R) k.push({s: s, a: a, b: b, L: L, dl: d, n: k.length});
  }
  /* au fort dézoom, le seuil fait des dizaines de mètres et chaque paire coûte : au plus INTER_MAX côtés, ceux dont la droite passe le plus
     près de p, dans l'ordre de la liste. Une rencontre plus proche de p que la droite du dernier gardé est toujours trouvée : ses deux
     droites passent plus près encore */
  if (k.length > INTER_MAX) k = k.sort(function(x, y){ return x.dl - y.dl || x.n - y.n; }).slice(0, INTER_MAX).sort(function(x, y){ return x.n - y.n; });
  for (i = 0; i < k.length; i++) for (j = i + 1; j < k.length; j++){
    u = k[i]; w = k[j];
    if (presqueParalleles(u.s, u.L, w.s, w.L)) continue;
    X = interDroites(u.a, u.b, w.a, w.b); if (!X) continue;
    d = Math.hypot(X.x - p.x, X.y - p.y); e1 = depasse(X.t, u.L); e2 = depasse(X.u, w.L);
    if (d > R || e1 > Lmax || e2 > Lmax) continue;
    if ([u.a, u.b, w.a, w.b].some(function(q){ return Math.hypot(q.x - X.x, q.y - X.y) <= ACC_COIN; })) continue;
    c.push({x: X.x, y: X.y, d: d, s: u.s, s2: w.s, ext: e1, ext2: e2, bout: e1 > 0 ? (X.t < 0 ? u.a : u.b) : null, bout2: e2 > 0 ? (X.u < 0 ? w.a : w.b) : null});
  }
  return plusProche(c, function(q){ return q.ext + q.ext2; });
}
/* Pose par deux cotes (m146) : les places à d1 du point A et à d2 du point B, où les deux cercles se croisent. Rend [] (pas de croisement,
   valeur absente ou points confondus), [P] (les cercles se touchent : moins de 1 mm entre les deux places) ou [P1, P2] : P1 à gauche de
   la droite A → B (Solution 1), P2 à droite (Solution 2). Deux cercles qui se manquent de 5 mm au plus se touchent : les cotes se
   saisissent et s'affichent au centimètre, et un refus montre ainsi toujours un écart visible (msgDeux). Leur place est alors le point
   de la droite A B qui partage l'écart entre les deux cotes, à 2,5 mm au plus de chacune (le point M de D12 s'en écarte d'autant plus que
   les deux points sont proches : 4 cm pour des points à 1 m et des cotes de 10 et 11,004 m) ; aucun arrondi */
var DEUX_TOL = 0.001, DEUX_JEU = 0.005, DEUX_MIN = 0.01; /* m : tangence, cercles qui se manquent, points confondus */
function deuxCotes(A, B, d1, d2){
  if (!estPt(A) || !estPt(B) || typeof d1 !== 'number' || typeof d2 !== 'number' || !isFinite(d1) || !isFinite(d2) || d1 < 0 || d2 < 0) return [];
  var d = Math.hypot(B.x - A.x, B.y - A.y);
  if (!(d >= DEUX_MIN) || !isFinite(d) || d > d1 + d2 + DEUX_JEU || d < Math.abs(d1 - d2) - DEUX_JEU) return [];
  var u = {x: (B.x - A.x) / d, y: (B.y - A.y) / d}, n = ccw(u), a = (d1 * d1 - d2 * d2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, d1 * d1 - a * a));
  /* cercles qui se manquent (h nul) : dehors, entre les deux points ; l'un dans l'autre, au-delà du centre du petit cercle */
  if (d > d1 + d2) a = (d + d1 - d2) / 2;
  else if (d < d2 - d1) a = (d - d1 - d2) / 2;
  else if (d < d1 - d2) a = (d + d1 + d2) / 2;
  var M = {x: A.x + a * u.x, y: A.y + a * u.y}, out = h < DEUX_TOL ? [M] : [{x: M.x + h * n.x, y: M.y + h * n.y}, {x: M.x - h * n.x, y: M.y - h * n.y}];
  /* valeurs démesurées (un dossier abîmé) : les carrés ne sont plus des nombres finis */
  return isFinite(h) && out.every(estPt) ? out : [];
}
VC.geo = {cw: cw, ccw: ccw, unite: unite, placer: placer, mesurer: mesurer, coinGauche: coinGauche, cotesAlignes: cotesAlignes,
  dansPolygone: dansPolygone, distPolygone: distPolygone, piedPerp: piedPerp, interDroites: interDroites, milieu: milieu,
  lignesRef: lignesRef, normaleExt: normaleExt, parcelleInstallation: parcelleInstallation, distanceLimite: distanceLimite,
  milieuSegs: milieuSegs, piedSegs: piedSegs, prolSegs: prolSegs, interSegs: interSegs, deuxCotes: deuxCotes};

/* ---------- Couleurs AutoCAD (ACI), approchées : 1 à 9 exactes, 10 à 249 par teinte, 250 à 255 en gris ---------- */
var ACI = (function(){
  var t = [[0, 0, 0], [255, 0, 0], [255, 255, 0], [0, 255, 0], [0, 255, 255], [0, 0, 255], [255, 0, 255], [255, 255, 255], [128, 128, 128], [192, 192, 192]];
  function hsv(h, s, v){ var i = Math.floor(h / 60) % 6, f = h / 60 - Math.floor(h / 60), p = v * (1 - s), q = v * (1 - f * s), u = v * (1 - (1 - f) * s);
    var r = [[v, u, p], [q, v, p], [p, v, u], [p, q, v], [u, p, v], [v, p, q]][i]; return [Math.round(r[0] * 255), Math.round(r[1] * 255), Math.round(r[2] * 255)]; }
  var V = [1, 1, .8, .8, .65, .65, .5, .5, .3, .3];
  for (var n = 10; n < 250; n++){ var h = Math.floor((n - 10) / 10) * 15, k = n % 10; t[n] = hsv(h, k % 2 ? .5 : 1, V[k]); }
  [51, 91, 132, 173, 214, 255].forEach(function(g, k){ t[250 + k] = [g, g, g]; });
  return t;
})();
function aciRgb(n){ n = Math.abs(n | 0); return ACI[n] || ACI[7]; }
VC.aciRgb = aciRgb;

/* ---------- Lecture DXF (ASCII, R12 à R2018) ----------
   Entités lues : LINE, LWPOLYLINE, POLYLINE 2D et 3D, ARC, CIRCLE, ELLIPSE, SPLINE, SOLID, TRACE, LEADER, TEXT, ATTRIB, MTEXT,
   INSERT (blocs imbriqués, échelles, rotation, miroir, réseaux MINSERT) et DIMENSION (bloc anonyme). Le reste est compté puis ignoré. */
function decoderDxf(u8){
  var debut = new TextDecoder('latin1').decode(u8.subarray(0, Math.min(u8.length, 40000)));
  if (/^AutoCAD Binary DXF/.test(debut)) throw new Error('Ce DXF est enregistré en binaire : réenregistrez-le en DXF ASCII (texte).');
  if (u8.length >= 3 && u8[0] === 0xEF && u8[1] === 0xBB && u8[2] === 0xBF) return {txt: new TextDecoder('utf-8').decode(u8.subarray(3)), enc: 'UTF-8'};
  var ver = /\$ACADVER\s*\r?\n\s*1\s*\r?\n\s*(AC\d+)/.exec(debut), cp = /\$DWGCODEPAGE\s*\r?\n\s*3\s*\r?\n\s*(\S+)/.exec(debut);
  var haut = false; for (var i = 0; i < u8.length; i++) if (u8[i] >= 0x80){ haut = true; break; }
  if (!haut) return {txt: new TextDecoder('latin1').decode(u8), enc: 'ASCII', version: ver && ver[1]};
  /* des octets qui forment de l'UTF-8 valide sont de l'UTF-8 (versions 2007 et suivantes, ou export mal déclaré) : en Windows-1252, une telle suite est presque impossible */
  try { return {txt: new TextDecoder('utf-8', {fatal: true}).decode(u8), enc: 'UTF-8', version: ver && ver[1]}; } catch(e){}
  var m = cp && /^ANSI_(\d{3,4})$/i.exec(cp[1]), lab = 'windows-1252';
  if (m) lab = {'932': 'shift_jis', '936': 'gbk', '949': 'euc-kr', '950': 'big5'}[m[1]] || (/^(874|125\d)$/.test(m[1]) ? 'windows-' + m[1] : lab);
  try { return {txt: new TextDecoder(lab).decode(u8), enc: lab, version: ver && ver[1]}; } catch(e2){ return {txt: new TextDecoder('windows-1252').decode(u8), enc: 'windows-1252', version: ver && ver[1]}; }
}
function dxfTexte(s){
  return String(s == null ? '' : s).replace(/%%(\d{3})/g, function(_, d){ return String.fromCharCode(+d); })
    .replace(/%%[cC]/g, 'Ø').replace(/%%[dD]/g, '°').replace(/%%[pP]/g, '±').replace(/%%[uUoOkK]/g, '').replace(/%%%/g, '%')
    .replace(/\\U\+([0-9A-Fa-f]{4})/g, function(_, h){ return String.fromCharCode(parseInt(h, 16)); });
}
function mtexteBrut(s){
  s = String(s == null ? '' : s).replace(/\\U\+([0-9A-Fa-f]{4})/g, function(_, h){ return String.fromCharCode(parseInt(h, 16)); });
  s = s.replace(/\\\\/g, '\u0001').replace(/\\\{/g, '\u0002').replace(/\\\}/g, '\u0003');
  s = s.replace(/\\P/g, '\n').replace(/\\~/g, ' ');
  s = s.replace(/\\S([^;]*?)[\^#\/]([^;]*?);/g, '$1/$2');
  s = s.replace(/\\[ACcFfHhQqTtWwp][^;\\{}]*;/g, '');
  s = s.replace(/\\[LlOoKkNX]/g, '');
  s = s.replace(/[{}]/g, '');
  s = s.replace(/\u0001/g, '\\').replace(/\u0002/g, '{').replace(/\u0003/g, '}');
  return dxfTexte(s);
}
function gv(g, c){ var k = g.c.indexOf(c); return k < 0 ? null : g.v[k]; }
function gn(g, c, d){ var k = g.c.indexOf(c); if (k < 0) return d; var x = parseFloat(g.v[k]); return isFinite(x) ? x : d; }
function mulM(A, B){ /* A∘B : B puis A */
  return [A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1], A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3], A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5]];
}
function tfM(M, x, y){ return [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]; }
var M_ID = [1, 0, 0, 1, 0, 0];
/* Arc par segments : angles en radians, sens trigonométrique */
function arcPts(cx, cy, r, a0, a1, out){
  var sw = a1 - a0; if (!isFinite(sw) || !isFinite(r) || r <= 0) return out;
  var n = Math.max(2, Math.min(256, Math.ceil(Math.abs(sw) / (Math.PI / 32))));
  for (var k = 0; k <= n; k++){ var a = a0 + sw * k / n; out.push(cx + r * Math.cos(a), cy + r * Math.sin(a)); }
  return out;
}
/* Segment courbe d'une polyligne (renflement) : points intermédiaires après le premier, sans le dernier */
function bulgePts(x1, y1, x2, y2, b, out){
  if (!b || Math.abs(b) < 1e-9) return out;
  var th = 4 * Math.atan(b), dx = x2 - x1, dy = y2 - y1, c = Math.hypot(dx, dy); if (c < 1e-12) return out;
  var r = c / (2 * Math.sin(th / 2)), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, h = r * Math.cos(th / 2);
  var cx = mx - h * dy / c, cy = my + h * dx / c;
  var a0 = Math.atan2(y1 - cy, x1 - cx), n = Math.max(2, Math.min(128, Math.ceil(Math.abs(th) / (Math.PI / 32))));
  for (var k = 1; k < n; k++){ var a = a0 + th * k / n; out.push(cx + Math.abs(r) * Math.cos(a), cy + Math.abs(r) * Math.sin(a)); }
  return out;
}
/* B-spline (NURBS) évaluée par de Boor ; à défaut de nœuds valides, le polygone de contrôle */
function splinePts(deg, knots, ctrl, w, out){
  var n = ctrl.length / 2;
  if (n < 2) return out;
  if (deg < 1 || knots.length !== n + deg + 1){ for (var q = 0; q < ctrl.length; q++) out.push(ctrl[q]); return out; }
  var t0 = knots[deg], t1 = knots[n], steps = Math.max(8, Math.min(400, n * 8));
  for (var s = 0; s <= steps; s++){
    var t = t0 + (t1 - t0) * s / steps; if (s === steps) t = t1 - 1e-10 * Math.max(1, Math.abs(t1));
    var k = deg; while (k < n - 1 && t >= knots[k + 1]) k++;
    var d = [];
    for (var j = 0; j <= deg; j++){ var i = k - deg + j, ww = w && w[i] ? w[i] : 1; d.push([ctrl[2 * i] * ww, ctrl[2 * i + 1] * ww, ww]); }
    for (var r = 1; r <= deg; r++) for (var j2 = deg; j2 >= r; j2--){
      var i2 = k - deg + j2, den = knots[i2 + deg - r + 1] - knots[i2], al = den ? (t - knots[i2]) / den : 0;
      d[j2] = [(1 - al) * d[j2 - 1][0] + al * d[j2][0], (1 - al) * d[j2 - 1][1] + al * d[j2][1], (1 - al) * d[j2 - 1][2] + al * d[j2][2]];
    }
    var p = d[deg]; if (p[2]) out.push(p[0] / p[2], p[1] / p[2]);
  }
  return out;
}
/* Lecture brute : en-tête, calques, blocs, entités ; renvoie lignes et textes en coordonnées du fichier */
function lireDxf(input){
  var u8 = input instanceof Uint8Array ? input : new Uint8Array(input);
  var dec = decoderDxf(u8), L = dec.txt.split(/\r\n|\n|\r/), n = L.length, i = 0;
  var hdr = {}, calques = {}, ordreCalques = [], blocs = {}, ents = [], ign = {};
  function code(k){ return parseInt(L[k], 10); }
  function groupe(){
    var g = {t: (L[i + 1] || '').trim(), c: [], v: []}; i += 2;
    while (i + 1 < n){ var c = code(i); if (c === 0) break; if (!isNaN(c)){ g.c.push(c); g.v.push(L[i + 1]); } i += 2; }
    return g;
  }
  function lireHeader(){
    var nom = null;
    while (i + 1 < n){ var c = code(i), v = L[i + 1]; if (c === 0 && v.trim() === 'ENDSEC'){ i += 2; return; } if (c === 9){ nom = v.trim(); hdr[nom] = {}; } else if (nom) hdr[nom][c] = v.trim(); i += 2; }
  }
  function lireTables(){
    while (i + 1 < n){
      if (code(i) !== 0){ i += 2; continue; }
      var t = (L[i + 1] || '').trim(); if (t === 'ENDSEC'){ i += 2; return; } if (t === 'EOF') return;
      var g = groupe();
      if (g.t === 'LAYER'){ var nm = (gv(g, 2) || '').trim(); if (!nm) continue; var col = gn(g, 62, 7), fl = gn(g, 70, 0); if (!calques[nm]) ordreCalques.push(nm); calques[nm] = {nom: nm, aci: Math.abs(col) || 7, rgb: g.c.indexOf(420) >= 0 ? gn(g, 420, 0) : null, visible: col >= 0 && !(fl & 1), lt: (gv(g, 6) || '').trim()}; }
    }
  }
  function lireEnts(liste, stop){
    while (i + 1 < n){
      if (code(i) !== 0){ i += 2; continue; }
      var t = (L[i + 1] || '').trim();
      if (t === stop){ groupe(); return; }
      if (t === 'ENDSEC' || t === 'EOF') return;
      var g = groupe();
      if (g.t === 'POLYLINE'){ g.vx = []; while (i + 1 < n && code(i) === 0){ var t2 = (L[i + 1] || '').trim(); if (t2 === 'VERTEX') g.vx.push(groupe()); else { if (t2 === 'SEQEND') groupe(); break; } } }
      else if (g.t === 'INSERT' && gn(g, 66, 0) === 1){ g.att = []; while (i + 1 < n && code(i) === 0){ var t3 = (L[i + 1] || '').trim(); if (t3 === 'ATTRIB') g.att.push(groupe()); else { if (t3 === 'SEQEND') groupe(); break; } } }
      liste.push(g);
    }
  }
  function lireBlocs(){
    while (i + 1 < n){
      if (code(i) !== 0){ i += 2; continue; }
      var t = (L[i + 1] || '').trim(); if (t === 'ENDSEC'){ i += 2; return; } if (t === 'EOF') return;
      var g = groupe();
      if (g.t === 'BLOCK'){ var b = {nom: (gv(g, 2) || '').trim(), bx: gn(g, 10, 0), by: gn(g, 20, 0), ents: []}; lireEnts(b.ents, 'ENDBLK'); if (b.nom) blocs[b.nom.toUpperCase()] = b; }
    }
  }
  while (i + 1 < n){
    var c0 = code(i), v0 = (L[i + 1] || '').trim();
    if (c0 === 0 && v0 === 'SECTION'){
      i += 2; var nm = code(i) === 2 ? (L[i + 1] || '').trim() : ''; if (nm) i += 2;
      if (nm === 'HEADER') lireHeader(); else if (nm === 'TABLES') lireTables(); else if (nm === 'BLOCKS') lireBlocs(); else if (nm === 'ENTITIES') lireEnts(ents, 'ENDSEC');
      else { while (i + 1 < n && !(code(i) === 0 && (L[i + 1] || '').trim() === 'ENDSEC')) i += 2; i += 2; }
    } else if (c0 === 0 && v0 === 'EOF') break;
    else i += 2;
  }
  /* Géométrie */
  var lignes = [], textes = [], nEnt = 0;
  function calque(nm){ nm = (nm || '0').trim() || '0'; if (!calques[nm]){ calques[nm] = {nom: nm, aci: 7, rgb: null, visible: true, lt: ''}; ordreCalques.push(nm); } return nm; }
  function couleur(g, lay, ctx){
    if (g.c.indexOf(420) >= 0) return {aci: 0, rgb: gn(g, 420, 0)};
    var c = gn(g, 62, 256);
    if (c === 256){ var L2 = calques[lay]; return {aci: L2 ? L2.aci : 7, rgb: L2 ? L2.rgb : null}; }
    if (c === 0) return ctx.col || {aci: 7, rgb: null};
    return {aci: Math.abs(c) || 7, rgb: null};
  }
  function poly(pts, ferme, lay, col, M){
    if (pts.length < 4) return;
    var out = new Array(pts.length);
    for (var k = 0; k < pts.length; k += 2){ var p = tfM(M, pts[k], pts[k + 1]); out[k] = p[0]; out[k + 1] = p[1]; }
    for (var q = 0; q < out.length; q++) if (!isFinite(out[q])) return;
    lignes.push({lay: lay, aci: col.aci, rgb: col.rgb, pts: out, ferme: !!ferme});
  }
  function ocs(g, M){ return gn(g, 230, 1) < 0 ? mulM(M, [-1, 0, 0, 1, 0, 0]) : M; }
  function texte(g, M, lay, col, attrib){
    if (attrib && (gn(g, 70, 0) & 1)) return;
    var s = dxfTexte(gv(g, 1) || ''); if (!s.trim()) return;
    var h = gn(g, 40, 1), rot = gn(g, 50, 0) * Math.PI / 180, ha = gn(g, 72, 0) | 0, va = gn(g, attrib ? 74 : 73, 0) | 0, wf = gn(g, 41, 1) || 1;
    var x = gn(g, 10, 0), y = gn(g, 20, 0);
    if ((ha || va) && g.c.indexOf(11) >= 0){
      var x2 = gn(g, 11, x), y2 = gn(g, 21, y);
      if (ha === 3 || ha === 5){ if (Math.hypot(x2 - x, y2 - y) > 1e-9) rot = Math.atan2(y2 - y, x2 - x); x = (x + x2) / 2; y = (y + y2) / 2; ha = 1; }
      else { x = x2; y = y2; }
    }
    if (ha === 4){ ha = 1; va = 2; }
    M = ocs(g, M);
    textePose(s, x, y, h, rot, ha, va, wf, M, lay, col);
  }
  function textePose(s, x, y, h, rot, ha, va, wf, M, lay, col){
    var p = tfM(M, x, y), ux = Math.cos(rot), uy = Math.sin(rot);
    var U = [M[0] * ux + M[2] * uy, M[1] * ux + M[3] * uy], Vv = [M[0] * -uy + M[2] * ux, M[1] * -uy + M[3] * ux];
    var hs = Math.hypot(Vv[0], Vv[1]) || 1, us = Math.hypot(U[0], U[1]) || 1;
    if (!isFinite(p[0]) || !isFinite(p[1]) || !(h > 0)) return;
    textes.push({lay: lay, aci: col.aci, rgb: col.rgb, x: p[0], y: p[1], h: h * hs, r: Math.atan2(U[1], U[0]), t: s, ha: clamp(ha, 0, 2), va: clamp(va, 0, 3), wf: wf * us / hs});
  }
  function entite(g, M, ctx, prof){
    if (gn(g, 67, 0) === 1 || gn(g, 60, 0) === 1) return;
    var lay = calque(gv(g, 8)); if (lay === '0' && ctx.lay) lay = ctx.lay;
    var col = couleur(g, lay, ctx), t = g.t, pts, k;
    nEnt++;
    switch (t){
      case 'LINE': poly([gn(g, 10, 0), gn(g, 20, 0), gn(g, 11, 0), gn(g, 21, 0)], false, lay, col, M); break;
      case 'LWPOLYLINE': {
        var v = [], b = [];
        for (k = 0; k < g.c.length; k++){ var c = g.c[k], x = parseFloat(g.v[k]); if (c === 10){ v.push(x, 0); b.push(0); } else if (c === 20 && v.length) v[v.length - 1] = x; else if (c === 42 && b.length) b[b.length - 1] = x; }
        var ferme = !!(gn(g, 70, 0) & 1); pts = [];
        var nv = v.length / 2;
        for (k = 0; k < nv; k++){ pts.push(v[2 * k], v[2 * k + 1]); var k2 = k + 1 < nv ? k + 1 : (ferme ? 0 : -1); if (k2 >= 0 && b[k]) bulgePts(v[2 * k], v[2 * k + 1], v[2 * k2], v[2 * k2 + 1], b[k], pts); }
        if (ferme && nv > 1) pts.push(v[0], v[1]);
        poly(pts, ferme, lay, col, ocs(g, M)); break;
      }
      case 'POLYLINE': {
        var fl = gn(g, 70, 0); if (fl & (16 | 64)){ ign['POLYLINE maillée'] = (ign['POLYLINE maillée'] || 0) + 1; break; }
        var vx = (g.vx || []).filter(function(vv){ return !(gn(vv, 70, 0) & 16); }), fe = !!(fl & 1); pts = [];
        for (k = 0; k < vx.length; k++){
          var a = vx[k], x1 = gn(a, 10, 0), y1 = gn(a, 20, 0), bb = gn(a, 42, 0); pts.push(x1, y1);
          var nx = k + 1 < vx.length ? vx[k + 1] : (fe ? vx[0] : null);
          if (nx && bb) bulgePts(x1, y1, gn(nx, 10, 0), gn(nx, 20, 0), bb, pts);
        }
        if (fe && vx.length > 1) pts.push(pts[0], pts[1]);
        poly(pts, fe, lay, col, (fl & 8) ? M : ocs(g, M)); break;
      }
      case 'ARC': case 'CIRCLE': {
        var r = gn(g, 40, 0), cx = gn(g, 10, 0), cy = gn(g, 20, 0), a0 = 0, a1 = 2 * Math.PI;
        if (t === 'ARC'){ a0 = (gn(g, 50, 0) % 360) * Math.PI / 180; a1 = (gn(g, 51, 360) % 360) * Math.PI / 180; if (!isFinite(a0) || !isFinite(a1)){ a0 = 0; a1 = 2 * Math.PI; } while (a1 <= a0) a1 += 2 * Math.PI; }
        poly(arcPts(cx, cy, r, a0, a1, []), t === 'CIRCLE', lay, col, ocs(g, M)); break;
      }
      case 'ELLIPSE': {
        var ecx = gn(g, 10, 0), ecy = gn(g, 20, 0), mx = gn(g, 11, 1), my = gn(g, 21, 0), ra = gn(g, 40, 1), p0 = gn(g, 41, 0), p1 = gn(g, 42, 2 * Math.PI);
        if (!isFinite(p0) || !isFinite(p1) || Math.abs(p1 - p0) > 4 * Math.PI){ p0 = isFinite(p0) ? p0 % (2 * Math.PI) : 0; p1 = isFinite(p1) ? p1 % (2 * Math.PI) : 2 * Math.PI; } while (p1 <= p0) p1 += 2 * Math.PI;
        var ma = Math.hypot(mx, my), ang = Math.atan2(my, mx), mi = ma * ra * (gn(g, 230, 1) < 0 ? -1 : 1), nseg = Math.max(8, Math.min(256, Math.ceil((p1 - p0) / (Math.PI / 32)))); pts = [];
        for (k = 0; k <= nseg; k++){ var tt = p0 + (p1 - p0) * k / nseg, ex = ma * Math.cos(tt), ey = mi * Math.sin(tt); pts.push(ecx + ex * Math.cos(ang) - ey * Math.sin(ang), ecy + ex * Math.sin(ang) + ey * Math.cos(ang)); }
        poly(pts, Math.abs(p1 - p0 - 2 * Math.PI) < 1e-6, lay, col, M); break;
      }
      case 'SPLINE': {
        var deg = gn(g, 71, 3) | 0, kn = [], cp = [], fp = [], w = [];
        for (k = 0; k < g.c.length; k++){ var cc = g.c[k], xx = parseFloat(g.v[k]);
          if (cc === 40) kn.push(xx); else if (cc === 10) cp.push(xx, 0); else if (cc === 20) cp[cp.length - 1] = xx; else if (cc === 11) fp.push(xx, 0); else if (cc === 21) fp[fp.length - 1] = xx; else if (cc === 41) w.push(xx); }
        pts = cp.length >= 4 ? splinePts(deg, kn, cp, w.length === cp.length / 2 ? w : null, []) : fp.slice();
        poly(pts, !!(gn(g, 70, 0) & 1), lay, col, M); break;
      }
      case 'SOLID': case 'TRACE': {
        pts = [gn(g, 10, 0), gn(g, 20, 0), gn(g, 11, 0), gn(g, 21, 0), gn(g, 13, gn(g, 12, 0)), gn(g, 23, gn(g, 22, 0)), gn(g, 12, 0), gn(g, 22, 0)];
        pts.push(pts[0], pts[1]); poly(pts, true, lay, col, ocs(g, M)); break;
      }
      case 'LEADER': {
        pts = []; for (k = 0; k < g.c.length; k++){ if (g.c[k] === 10) pts.push(parseFloat(g.v[k]), 0); else if (g.c[k] === 20 && pts.length) pts[pts.length - 1] = parseFloat(g.v[k]); }
        poly(pts, false, lay, col, M); break;
      }
      case 'TEXT': texte(g, M, lay, col, false); break;
      case 'ATTRIB': texte(g, M, lay, col, true); break;
      case 'MTEXT': {
        var parts = []; for (k = 0; k < g.c.length; k++) if (g.c[k] === 3) parts.push(g.v[k]);
        var s = mtexteBrut(parts.join('') + (gv(g, 1) || '')); if (!s.trim()) break;
        /* code 50 en degrés (la documentation dit radians, les logiciels écrivent des degrés) ; 11/21 : direction en coordonnées générales */
        var att = gn(g, 71, 1) | 0, rotm = gn(g, 50, 0) * Math.PI / 180;
        if (g.c.indexOf(11) >= 0) rotm = Math.atan2(gn(g, 21, 0), gn(g, 11, 1));
        else if (gn(g, 230, 1) < 0) rotm = Math.PI - rotm;
        var mha = (att - 1) % 3, mva = att <= 3 ? 3 : att <= 6 ? 2 : 1;
        textePose(s, gn(g, 10, 0), gn(g, 20, 0), gn(g, 40, 1), rotm, mha, mva, 1, M, lay, col); break;
      }
      case 'INSERT': case 'DIMENSION': {
        var bn = (gv(g, 2) || '').trim().toUpperCase(), bl = blocs[bn];
        if (bl && prof < 12 && !ctx.pile[bn]){
          var nc = 1, nr = 1, dc = 0, dr = 0, ix = gn(g, 10, 0), iy = gn(g, 20, 0), sx = gn(g, 41, 1), sy = gn(g, 42, 1), ro = gn(g, 50, 0) * Math.PI / 180, cs = Math.cos(ro), sn = Math.sin(ro);
          if (t === 'INSERT'){ nc = Math.max(1, gn(g, 70, 1) | 0); nr = Math.max(1, gn(g, 71, 1) | 0); dc = gn(g, 44, 0); dr = gn(g, 45, 0); if (nc * nr > 400){ nc = 1; nr = 1; } }
          var sub = {lay: lay, col: col, pile: Object.assign({}, ctx.pile)}; sub.pile[bn] = true;
          for (var ci = 0; ci < nc; ci++) for (var ri = 0; ri < nr; ri++){
            var Mc;
            if (t === 'DIMENSION') Mc = M;
            else {
              var ox = ci * dc, oy = ri * dr, px = ix + ox * cs - oy * sn, py = iy + ox * sn + oy * cs;
              Mc = mulM(mulM(ocs(g, M), [cs * sx, sn * sx, -sn * sy, cs * sy, px, py]), [1, 0, 0, 1, -bl.bx, -bl.by]);
            }
            for (var e = 0; e < bl.ents.length; e++) entite(bl.ents[e], Mc, sub, prof + 1);
          }
        } else if (!bl) ign['bloc absent'] = (ign['bloc absent'] || 0) + 1;
        (g.att || []).forEach(function(at){ texte(at, M, lay, col, true); });
        break;
      }
      default: ign[t] = (ign[t] || 0) + 1; nEnt--;
    }
  }
  for (var e = 0; e < ents.length; e++) entite(ents[e], M_ID, {lay: null, col: null, pile: {}}, 0);
  var ins = hdr.$INSUNITS && parseInt(hdr.$INSUNITS[70], 10);
  var U = {1: .0254, 2: .3048, 3: 1609.344, 4: .001, 5: .01, 6: 1, 7: 1000, 10: .9144, 14: .1}[ins] || 1;
  return {version: (hdr.$ACADVER && hdr.$ACADVER[1]) || dec.version || '', encodage: dec.enc, insunits: ins || 0, u: U,
    calques: ordreCalques.map(function(nm){ return calques[nm]; }), lignes: lignes, textes: textes, ignores: ign, nEnt: nEnt};
}
VC.lireDxf = lireDxf;

/* ---------- Fond de plan : forme compacte en mètres locaux, autour d'une origine arrondie ----------
   fond = {id, nom, type: 'cadastre'|'reseau', origine: {x, y} (unités du fichier), u (mètres par unité), calques: [{nom, aci, rgb, vis, nL, nT, style}],
           L: {c: calque, aci, rgb, d: indice de départ, n: nombre de points, f: fermé}[], xy: Float32Array, T: textes, bbox, bboxDense, stats} */
/* décalage d'un fond par rapport à l'origine du croquis, en mètres (chaque origine dans les unités de son fichier) ;
   null au-delà de 10 000 km (données altérées) */
function decalageFond(f, doc){
  if (!f || !doc || !f.origine || !doc.origine) return {x: 0, y: 0};
  var uf = f.u || 1, ud = doc.u || 1, x = f.origine.x * uf - doc.origine.x * ud, y = f.origine.y * uf - doc.origine.y * ud;
  return isFinite(x) && isFinite(y) && Math.abs(x) <= 1e7 && Math.abs(y) <= 1e7 ? {x: x, y: y} : null;
}
VC.decalageFond = decalageFond;
function percentile(arr, p){ if (!arr.length) return 0; var a = arr.slice().sort(function(x, y){ return x - y; }); return a[Math.min(a.length - 1, Math.max(0, Math.floor(p * (a.length - 1))))]; }
function styleCalque(nom){
  var n = String(nom).toUpperCase();
  if (/BATIDUR|BATI_DUR|BATIMENT|\bBATI\b|BATI$/.test(n) && !/TEX/.test(n)) return 'bati';
  if (/BATILEGER|BATI_LEGER/.test(n) && !/TEX/.test(n)) return 'batileger';
  if (/NUMVOIE/.test(n)) return 'numvoie';
  if (/TRONROUTEX|VOIETEX|LIEUDITTEX|RUE|VOIE.*TEX|ZONCOMMTEX/.test(n)) return 'voie';
  if (/PARCELLETEX|SUBDFISCTEX|PARCNFPTEX|PARC.*TEX/.test(n)) return 'parcelletex';
  if (/PARCELLE|SUBDFISC|SECTION|SUBDSECT|COMM|PARCELLENFP/.test(n)) return 'parcelle';
  return 'autre';
}
function preparerFond(brut, nom, type){
  var xs = [], ys = [], i, k, pas = 1, tot = 0;
  brut.lignes.forEach(function(l){ tot += l.pts.length / 2; }); tot += brut.textes.length;
  pas = Math.max(1, Math.floor(tot / 40000));
  var cpt = 0;
  brut.lignes.forEach(function(l){ for (k = 0; k < l.pts.length; k += 2){ if ((cpt++ % pas) === 0){ xs.push(l.pts[k]); ys.push(l.pts[k + 1]); } } });
  brut.textes.forEach(function(t){ if ((cpt++ % pas) === 0){ xs.push(t.x); ys.push(t.y); } });
  if (!xs.length) throw new Error('Ce DXF ne contient aucun trait ni texte lisible dans l\'espace objet.');
  var u = brut.u || 1, med = function(a){ return percentile(a, .5); };
  var arr = function(x){ var g = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(1, 100 / u))))); return Math.round(x / g) * g; };
  var ox = arr(med(xs)), oy = arr(med(ys));
  var nomsCalques = brut.calques.map(function(c){ return c.nom; }), idx = {};
  nomsCalques.forEach(function(nm, j){ idx[nm] = j; });
  var calques = brut.calques.map(function(c){ return {nom: c.nom, aci: c.aci, rgb: c.rgb, vis: c.visible !== false, nL: 0, nT: 0, style: styleCalque(c.nom)}; });
  /* à plus de 10 000 km de l'origine (ou infini en simple précision) : coordonnée aberrante, le trait ou le texte est écarté */
  var LIM = 1e7, dansLim = function(x, y){ var X = Math.fround((x - ox) * u), Y = Math.fround((y - oy) * u); return Math.abs(X) <= LIM && Math.abs(Y) <= LIM; };
  var lignes = brut.lignes.filter(function(l){ for (var q = 0; q < l.pts.length; q += 2) if (!dansLim(l.pts[q], l.pts[q + 1])) return false; return true; });
  var textes = brut.textes.filter(function(t){ return dansLim(t.x, t.y); });
  var nPts = 0; lignes.forEach(function(l){ nPts += l.pts.length / 2; });
  var xy = new Float32Array(nPts * 2), L = [], d = 0, x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  lignes.forEach(function(l){
    var c = idx[l.lay]; calques[c].nL++;
    var rec = {c: c, aci: l.aci, rgb: l.rgb, d: d, n: l.pts.length / 2, f: l.ferme ? 1 : 0};
    for (k = 0; k < l.pts.length; k += 2){ var X = (l.pts[k] - ox) * u, Y = (l.pts[k + 1] - oy) * u; xy[2 * d] = X; xy[2 * d + 1] = Y; d++; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }
    L.push(rec);
  });
  var T = textes.map(function(t){
    var c = idx[t.lay]; calques[c].nT++;
    var X = (t.x - ox) * u, Y = (t.y - oy) * u; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
    return {c: c, aci: t.aci, rgb: t.rgb, x: X, y: Y, h: t.h * u, r: t.r, t: t.t, ha: t.ha, va: t.va, wf: t.wf};
  });
  if (!L.length && !T.length) throw new Error('Ce DXF ne contient aucun trait ni texte lisible dans l\'espace objet.');
  var lx = [], ly = [];
  for (i = 0; i < xs.length; i++) if (dansLim(xs[i], ys[i])){ lx.push((xs[i] - ox) * u); ly.push((ys[i] - oy) * u); }
  var dense = lx.length ? [percentile(lx, .02), percentile(ly, .02), percentile(lx, .98), percentile(ly, .98)] : [x0, y0, x1, y1];
  dense = [Math.max(dense[0], x0), Math.max(dense[1], y0), Math.min(dense[2], x1), Math.min(dense[3], y1)];
  if (!(dense[2] > dense[0])){ dense[0] -= 25; dense[2] += 25; } if (!(dense[3] > dense[1])){ dense[1] -= 25; dense[3] += 25; }
  return {id: uid(), nom: nom || 'Fond de plan', type: type || 'cadastre', cree: nowISO(), origine: {x: ox, y: oy}, u: u,
    version: brut.version, encodage: brut.encodage, insunits: brut.insunits, calques: calques, L: L, xy: xy, T: T,
    bbox: [x0, y0, x1, y1], bboxDense: dense, stats: {lignes: L.length, points: nPts, textes: T.length, entites: brut.nEnt, ignores: brut.ignores}};
}
VC.preparerFond = preparerFond;
VC.lireFondDxf = function(buf, nom, type){ return preparerFond(lireDxf(buf), nom, type); };

/* ---------- Parcelle du dossier (m182, souhait 14 de la v1.7.0) : fonctions pures, sans DOM ----------
   À la première ouverture d'un croquis vide, le plan se cadre sur la parcelle de la référence cadastrale du dossier, si son numéro
   figure sur le fond. Rien de cela n'entre dans le croquis. */
/* Mots qui ne comptent pas dans une référence cadastrale (ils ne font ni une section ni une fin de lecture) */
var MOTS_REF = {SECTION: 1, SECT: 1, PARCELLE: 1, PARCELLES: 1, CADASTRE: 1, CADASTRAL: 1, CADASTRALE: 1, CADASTRALES: 1, CADASTRAUX: 1,
  REF: 1, REFS: 1, REFERENCE: 1, REFERENCES: 1, NO: 1, NUM: 1, NUMERO: 1, NUMEROS: 1, CAD: 1, ET: 1, OU: 1};
/* Lecture d'une référence cadastrale (tableau importé ou constat) : liste de {section, num}, dans l'ordre de lecture, sans doublon, au
   plus 8 ; section en majuscules sans accents ('' si absente) ; num sans zéros de tête, jamais '0'. [] pour une valeur vide ou illisible,
   ou qui n'est ni une chaîne ni un nombre. Exemples : « AB 106 », « 000 AB 0106 », « Section AB n°106 », « 99001000AB0106 »,
   « AB 104, 105 », « AB 104 et 105 », « 106 ». Un nombre lu sans section ne compte que si aucun couple n'est lu. */
function lireRefCad(s){
  if (typeof s === 'number') s = String(s);
  if (typeof s !== 'string') return [];
  /* « à » (« AB 104 à 106 ») : une virgule, seul ou collé à un nombre (« 104 à106 », « 104à106 ») ; aussi sous sa forme décomposée (a
     suivi de l'accent grave) ; « a » sans accent, en minuscule, seul entre deux nombres (« AB 104 a 106 ») : de même */
  s = s.replace(/(^|[^A-Za-zÀ-ɏ̀-ͯ])(?:[aA]̀|[àÀ])(?![A-Za-zÀ-ɏ̀-ͯ])/g, '$1,').replace(/(\d\s+)a(?=\s+\d)/g, '$1,');
  /* « N° » et « Nº » retirés partout, même collés (« ABn°106 », « ABN°106 »), avec ou sans espace entre la lettre et le signe ; après
     une seule lettre de même casse (« ZN°12 », « zn°12 »), le N reste à la section, de deux lettres (« Zn°12 » : section Z) */
  s = s.replace(/([A-Za-z]{0,2})([Nn])\s*[°º]/g, function(t, av, n){ return av + (av.length === 1 && (av < 'a') === (n === 'N') ? n : '') + ' '; });
  s = norm(s).toUpperCase();
  var jetons = s.match(/[A-Z0-9]+/g) || [], couples = [], seuls = [], vus = {}, enCours = '', enAttente = '';
  function garder(L, section, n){
    n = n.replace(/^0+/, '');
    var cle = (L === couples ? 'c' : 's') + section + ' ' + n;
    if (n && !vus[cle]){ vus[cle] = 1; L.push({section: section, num: n}); }
  }
  /* nombre de 1 à 4 chiffres : avec la section en attente, puis avec la section en cours ; sans section, un nombre seul. Un numéro nul
     est ignoré, et la section en attente le reste. */
  function nombre(n){
    if (/^0+$/.test(n)) return;
    if (enAttente){ garder(couples, enAttente, n); enCours = enAttente; enAttente = ''; }
    else if (enCours) garder(couples, enCours, n);
    else garder(seuls, '', n);
  }
  jetons.forEach(function(j){
    var m, sec;
    if ((m = /^(\d[0-9AB]\d{3})(\d{3})([0-9A-Z]{2})(\d{4})$/.exec(j))){
      /* identifiant de parcelle : département et commune, préfixe, section, numéro */
      sec = m[3].replace(/^0+/, ''); if (!/[A-Z]/.test(sec)) sec = '';
      garder(couples, sec, m[4]); enCours = sec; enAttente = '';
    } else if ((m = /^(?:\d{3})?0?([A-Z]{1,2})(\d{1,4})$/.exec(j))){ garder(couples, m[1], m[2]); enCours = m[1]; enAttente = ''; }
    else if ((m = /^0([A-Z])$/.exec(j))) enAttente = m[1];
    else if ((m = /^(\d{1,4})[A-Z]{1,2}$/.exec(j))) nombre(m[1]);
    else if (/^\d{1,4}$/.test(j)) nombre(j);
    else if (/^[A-Z]+$/.test(j) && Object.prototype.hasOwnProperty.call(MOTS_REF, j)) return;
    else if (/^[A-Z]{1,2}$/.test(j)) enAttente = j;
    /* mot plus long, jeton mêlé de lettres et de chiffres, nombre de plus de 4 chiffres : fin de la suite */
    else { enCours = ''; enAttente = ''; }
  });
  return (couples.length ? couples : seuls).slice(0, 8);
}
/* « AB 104 », « AB 104 et AB 105 », « AB 104, AB 105 et AB 106 » (num seul sans section) */
function listeRefCad(items){
  var L = items.map(function(i){ return i.section ? i.section + ' ' + i.num : i.num; });
  return L.length > 1 ? L.slice(0, -1).join(', ') + ' et ' + L[L.length - 1] : L.join('');
}
/* Centre d'un texte du fond, en mètres (décalage off compris) : largeur de 0,6 h par caractère de sa plus longue ligne, interligne de
   1,25 h, hauteur d'une ligne de 0,72 h, selon son alignement et sa rotation ; null s'il n'est pas fini */
function centreTexteFond(t, off){
  var lignes = String(t.t).split('\n'), n = lignes.length, lmax = 0, h = t.h, r = t.r || 0;
  lignes.forEach(function(l){ if (l.length > lmax) lmax = l.length; });
  var w = .6 * h * lmax * (t.wf || 1), lh = 1.25 * h, hT = lh * (n - 1) + .72 * h;
  var cx = t.ha === 1 ? 0 : t.ha === 2 ? -w / 2 : w / 2, cy = t.va === 3 ? -hT / 2 : t.va === 2 ? 0 : t.va === 1 ? hT / 2 : .36 * h - lh * (n - 1) / 2;
  var x = t.x + cx * Math.cos(r) - cy * Math.sin(r) + off.x, y = t.y + cx * Math.sin(r) + cy * Math.cos(r) + off.y;
  return isFinite(x) && isFinite(y) ? {x: x, y: y} : null;
}
/* Repérage de la parcelle de la cible {refCad} sur un fond préparé, décalé de off (offFond ; {0, 0} s'il manque). Rien n'est modifié.
   Rend {etat: 'rien', raison: 'vide' | 'illisible' | 'sansNumeros' | 'absente', items, libelle ou ref}, {etat: 'trouve', items, libelle,
   cadre, marques, manquants} quand chaque numéro a au plus un endroit, ou {etat: 'doute', items, libelle, candidats} sinon. Les numéros
   se lisent dans les textes des calques de numéros de parcelle (style 'parcelletex', visibles ou non) ; le contour d'un numéro est la plus
   petite limite de parcelle fermée qui contient le centre du texte, sinon son point d'insertion. */
function reperer(fond, cible, off){
  if (!estPt(off)) off = {x: 0, y: 0};
  var brut = cible && typeof cible === 'object' ? cible.refCad : null, ref = coupe(brut, 40);
  if (!ref) return {etat: 'rien', raison: 'vide', items: []};
  var items = lireRefCad(brut);
  if (!items.length) return {etat: 'rien', raison: 'illisible', items: [], ref: ref};
  var libelle = (items.length > 1 ? 'parcelles ' : 'parcelle ') + listeRefCad(items);
  var T = fond && Array.isArray(fond.T) ? fond.T : [], calques = fond && Array.isArray(fond.calques) ? fond.calques : [];
  var styles = calques.map(function(cq){ return cq ? cq.style || styleCalque(cq.nom) : ''; });
  var numeros = T.filter(function(t){ return !!t && styles[t.c] === 'parcelletex'; });
  if (!numeros.length) return {etat: 'rien', raison: 'sansNumeros', items: items, libelle: libelle};
  /* occurrences : textes dont une suite de chiffres, sans ses zéros de tête, vaut le numéro (chaque numéro cherché une fois) */
  var nums = [], sectionDe = {}, occ = {}, a = Object.prototype.hasOwnProperty;
  items.forEach(function(i){ if (!a.call(occ, i.num)){ occ[i.num] = []; nums.push(i.num); sectionDe[i.num] = i.section; } });
  numeros.forEach(function(t){
    var vu = {};
    (String(t.t).match(/\d+/g) || []).forEach(function(d){ d = d.replace(/^0+/, ''); if (d && a.call(occ, d) && !vu[d]){ vu[d] = 1; occ[d].push(t); } });
  });
  /* limites de parcelle fermées, d'aire non nulle, avec leur boîte ; lues une fois, au premier besoin */
  var C = null;
  function contourDe(p){
    if (!C){
      C = [];
      (lignesRef(null, fond, off, ['limite']) || []).forEach(function(l){
        if (!l.ferme || !l.aire) return;
        var b = [Infinity, Infinity, -Infinity, -Infinity];
        l.P.forEach(function(q){ if (q.x < b[0]) b[0] = q.x; if (q.y < b[1]) b[1] = q.y; if (q.x > b[2]) b[2] = q.x; if (q.y > b[3]) b[3] = q.y; });
        C.push({P: l.P, a: Math.abs(l.aire), b: b});
      });
    }
    var best = null;
    for (var i = 0; i < C.length; i++){
      var c = C[i];
      if (p.x < c.b[0] || p.x > c.b[2] || p.y < c.b[1] || p.y > c.b[3] || (best && c.a >= best.a)) continue;
      if (dansPolygone(p, c.P) === true) best = c;
    }
    return best;
  }
  /* endroits d'un numéro : un par contour, puis les occurrences sans contour, chacune avec le premier endroit dont la marque est à moins
     de 10 m, sinon un endroit nouveau ; la marque d'un endroit est le centre de sa première occurrence */
  var tous = [], parNum = {};
  nums.forEach(function(n){
    var avec = [], sans = [], E = [];
    occ[n].forEach(function(t){
      var c = centreTexteFond(t, off); if (!c) return;
      var k = contourDe(c) || contourDe({x: t.x + off.x, y: t.y + off.y});
      (k ? avec : sans).push({c: c, k: k});
    });
    avec.forEach(function(o){
      for (var i = 0; i < E.length; i++) if (E[i].k === o.k) return;
      E.push({num: n, k: o.k, cadre: o.k.b.slice(), marque: o.c});
    });
    sans.forEach(function(o){
      for (var i = 0; i < E.length; i++) if (Math.hypot(E[i].marque.x - o.c.x, E[i].marque.y - o.c.y) < 10) return;
      E.push({num: n, k: null, cadre: null, marque: o.c});
    });
    parNum[n] = E; tous = tous.concat(E);
  });
  if (!tous.length) return {etat: 'rien', raison: 'absente', items: items, libelle: libelle};
  if (nums.some(function(n){ return parNum[n].length > 1; })){
    /* doute : tous les endroits, du nord au sud, puis d'ouest en est ; voie : le texte de voie le plus proche, à 150 m au plus */
    var voies = [];
    T.forEach(function(t){ var c = t && styles[t.c] === 'voie' ? centreTexteFond(t, off) : null; if (c) voies.push({c: c, t: t.t}); });
    var voieDe = function(m){
      var best = null, dmin = Infinity;
      voies.forEach(function(v){ var d = Math.hypot(v.c.x - m.x, v.c.y - m.y); if (d <= 150 && d < dmin){ dmin = d; best = v; } });
      return best ? coupe(best.t, 30) : '';
    };
    tous.forEach(function(e, i){ e.rang = i; });
    tous.sort(function(p, q){ return Math.round(-p.marque.y) - Math.round(-q.marque.y) || Math.round(p.marque.x) - Math.round(q.marque.x) || p.rang - q.rang; });
    return {etat: 'doute', items: items, libelle: libelle, candidats: tous.map(function(e){
      return {num: e.num, section: sectionDe[e.num], cadre: e.cadre, x: e.marque.x, y: e.marque.y, voie: voieDe(e.marque)};
    })};
  }
  var marques = [], b = null, manquants = [];
  nums.forEach(function(n){
    var e = parNum[n][0]; if (!e) return;
    var q = e.cadre || [e.marque.x, e.marque.y, e.marque.x, e.marque.y];
    marques.push({x: e.marque.x, y: e.marque.y});
    b = b ? [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])] : q.slice();
  });
  items.forEach(function(i){ if (!parNum[i.num].length) manquants.push({section: i.section, num: i.num}); });
  return {etat: 'trouve', items: items, libelle: libelle, cadre: tous.length === 1 && !tous[0].cadre ? null : b, marques: marques, manquants: manquants};
}
/* Vue cadrée sur un repérage trouvé, ou sur un candidat ({cadre, marques: [{x, y}]}), pour un écran de w × h px tourné de rot : le cadre
   élargi de 8 m, comme Ajuster (marge de 40 px), entre 8 et 60 px/m (au-dessous de 8, centrée sur la marque) ; sans cadre, 30 px/m sur
   la marque. {cx, cy, s}, dans le repère du monde comme S.vue. */
function vueRepere(z, w, h, rot){
  var m = z.marques[0], c = z.cadre;
  if (!c) return {cx: m.x, cy: m.y, s: 30};
  var v = new Vue(w, h);
  v.rot = rot || 0;
  v.ajuster([c[0] - 8, c[1] - 8, c[2] + 8, c[3] + 8], 40);
  return v.s < 8 ? {cx: m.x, cy: m.y, s: 8} : {cx: v.cx, cy: v.cy, s: Math.min(v.s, 60)};
}
/* Parcelles trouvées d'un repérage 'trouve' : ses items moins ses manquants (même section, même numéro) */
function parcellesTrouvees(r){
  var items = r && Array.isArray(r.items) ? r.items : [], manq = r && Array.isArray(r.manquants) ? r.manquants : [];
  return items.filter(function(i){ return !manq.some(function(q){ return q.section === i.section && q.num === i.num; }); });
}
/* Message d'un repérage : {msg, ms} ; rien pour une référence vide ou un doute (la barre « Où est … ? » parle) */
function messageRepere(r){
  var PL = 'Fond > Chercher sur le plan', items = r && Array.isArray(r.items) ? r.items : [], plus = items.length > 1;
  if (!r || r.etat === 'doute') return {msg: '', ms: 0};
  if (r.etat === 'trouve'){
    var manq = Array.isArray(r.manquants) ? r.manquants : [];
    var trouves = parcellesTrouvees(r);
    var msg = 'Plan centré sur ' + (trouves.length > 1 ? 'les parcelles ' : 'la parcelle ') + listeRefCad(trouves);
    return manq.length ? {msg: msg + ' ; ' + listeRefCad(manq) + (manq.length > 1 ? ' introuvables' : ' introuvable') + ' sur ce plan', ms: 6000} : {msg: msg, ms: 4000};
  }
  if (r.raison === 'illisible') return {msg: 'Référence cadastrale « ' + r.ref + ' » non reconnue : le plan n\'est pas centré sur la parcelle', ms: 5000};
  if (r.raison === 'absente') return {msg: (plus ? 'Parcelles ' : 'Parcelle ') + listeRefCad(items) + (plus ? ' introuvables' : ' introuvable') + ' sur ce plan : ' + PL, ms: 6000};
  if (r.raison === 'sansNumeros') return {msg: (plus ? 'Parcelles ' : 'Parcelle ') + listeRefCad(items) + ' : aucun n° de parcelle reconnu sur ce plan ; cherchez-' + (plus ? 'les' : 'la') + ' : ' + PL, ms: 6000};
  return {msg: '', ms: 0};
}
/* Style de chaque calque d'un fond, lu comme reperer le lit ([] sans fond) */
function stylesFond(fond){
  var calques = fond && Array.isArray(fond.calques) ? fond.calques : [];
  return calques.map(function(cq){ return cq ? cq.style || styleCalque(cq.nom) : ''; });
}
/* Textes reconnus d'un fond (m183) : {parcelles, numeros, voies}, nombre de textes des calques de n° de parcelle, de n° de voirie et de
   noms de voie, visibles ou masqués ; {0, 0, 0} sans fond ou sans textes. Rien n'est modifié. */
function textesReconnus(fond){
  var n = {parcelles: 0, numeros: 0, voies: 0}, T = fond && Array.isArray(fond.T) ? fond.T : [], st = stylesFond(fond);
  T.forEach(function(t){
    var s = t ? st[t.c] : '';
    if (s === 'parcelletex') n.parcelles++; else if (s === 'numvoie') n.numeros++; else if (s === 'voie') n.voies++;
  });
  return n;
}
/* « Chercher sur le plan » (m183) : au plus 12 textes du fond (les objets de fond.T), dans l'ordre du fond. Une frappe faite de chiffres
   trouve les textes dont un mot vaut ce nombre ; une autre, les textes qui la contiennent (sans accents ni majuscules). Si rien n'est
   trouvé et que la frappe est une référence cadastrale (« AB 0104 », « 99001000AB0104 », « parcelle 104 » ; aucun autre mot de trois
   lettres ou plus), les textes des calques de n° de parcelle dont un numéro vaut l'un des siens, lus comme reperer les lit (une suite
   de chiffres sans ses zéros de tête : « 0104 » et « AB104 » valent 104), parcelle par parcelle dans l'ordre de lecture, sans doublon.
   Rien n'est modifié. */
function chercherFond(fond, q){
  var T = fond && Array.isArray(fond.T) ? fond.T : [], qn = norm(q).trim();
  if (!qn) return [];
  var chiffres = /^\d+$/.test(qn), mots = function(t){ return norm(t.t).replace(/\s+/g, ' ').split(/[^a-z0-9]+/); };
  var res = T.filter(function(t){
    if (!t) return false;
    return chiffres ? mots(t).indexOf(qn) >= 0 : norm(t.t).replace(/\s+/g, ' ').indexOf(qn) >= 0;
  }).slice(0, 12);
  if (res.length) return res;
  var items = lireRefCad(q), autres = (norm(q).toUpperCase().match(/[A-Z]+/g) || []).filter(function(m){ return m.length >= 3 && !Object.prototype.hasOwnProperty.call(MOTS_REF, m); });
  if (!items.length || autres.length) return [];
  /* numéros d'un texte, comme reperer les lit : chaque suite de chiffres, sans ses zéros de tête (ce que « Aller au dossier » cadre,
     la même référence le trouve ici) */
  var st = stylesFond(fond), out = [], nums = function(t){ return (String(t.t).match(/\d+/g) || []).map(function(d){ return d.replace(/^0+/, ''); }); };
  items.forEach(function(i){
    T.forEach(function(t){
      if (out.length >= 12 || !t || st[t.c] !== 'parcelletex' || out.indexOf(t) >= 0) return;
      if (nums(t).indexOf(i.num) >= 0) out.push(t);
    });
  });
  return out;
}
VC.lireRefCad = lireRefCad;
VC.reperer = reperer;
VC.vueRepere = vueRepere;
VC.messageRepere = messageRepere;
VC.textesReconnus = textesReconnus;
VC.chercherFond = chercherFond;
/* Fonds de l'étude classés pour le choix du fond d'un croquis neuf (m184) : d'abord ceux qui contiennent toutes les parcelles du
   dossier (cible : {refCad}), puis une partie seulement, puis ceux où un n° est à plusieurs endroits, puis les autres (aucune, fond
   vide, illisible ou absent) ; chaque groupe dans l'ordre reçu. Rend un tableau neuf de {fond, etat ('trouve', 'partiel', 'doute' ou
   'rien'), mention} : « contient la parcelle AB 106 » (les seules parcelles trouvées), « parcelle AB 106 à plusieurs endroits », ''.
   Une cible vide ou illisible laisse tout en 'rien', dans l'ordre reçu. Rien n'est modifié. */
function classerFonds(fonds, cible){
  var L = Array.isArray(fonds) ? fonds : [], g = {trouve: [], partiel: [], doute: [], rien: []};
  /* chaque rang, même un trou d'un tableau creux (compté comme un fond absent, en 'rien') : le résultat a la longueur de fonds */
  for (var k = 0; k < L.length; k++){
    var f = L[k], r = null, etat = 'rien', mention = '';
    try { r = reperer(f, cible, {x: 0, y: 0}); } catch(e){ r = null; }
    if (r && r.etat === 'trouve'){
      var t = parcellesTrouvees(r);
      etat = Array.isArray(r.manquants) && r.manquants.length ? 'partiel' : 'trouve';
      mention = 'contient ' + (t.length > 1 ? 'les parcelles ' : 'la parcelle ') + listeRefCad(t);
    }
    else if (r && r.etat === 'doute'){ etat = 'doute'; mention = r.libelle + ' à plusieurs endroits'; }
    g[etat].push({fond: f, etat: etat, mention: mention});
  }
  return g.trouve.concat(g.partiel, g.doute, g.rien);
}
VC.classerFonds = classerFonds;
/* Partie d'un canevas de w × h px qu'un panneau p ({x, y, w, h}, px du canevas) ne cache pas (m185) : p coupé au canevas, la plus grande
   en aire des bandes au-dessus, au-dessous, à gauche et à droite de lui qui ont 160 px au moins dans les deux sens (égalité : la première
   dans cet ordre). Le canevas entier pour un panneau absent ou illisible (valeur non finie), vide, hors du canevas ou qui ne le touche que
   par un bord, ou sans bande assez grande. Objet neuf ; p n'est pas modifié. */
function zoneLibre(w, h, p){
  var tout = {x: 0, y: 0, w: w, h: h}, m = null;
  if (!estPt(p) || typeof p.w !== 'number' || typeof p.h !== 'number' || !isFinite(p.w) || !isFinite(p.h) || p.w <= 0 || p.h <= 0) return tout;
  var x0 = Math.max(0, p.x), y0 = Math.max(0, p.y), x1 = Math.min(w, p.x + p.w), y1 = Math.min(h, p.y + p.h);
  if (x1 <= x0 || y1 <= y0) return tout;
  [{x: 0, y: 0, w: w, h: y0}, {x: 0, y: y1, w: w, h: h - y1}, {x: 0, y: 0, w: x0, h: h}, {x: x1, y: 0, w: w - x1, h: h}].forEach(function(c){
    if (c.w >= 160 && c.h >= 160 && (!m || c.w * c.h > m.w * m.h)) m = c;
  });
  return m || tout;
}
VC.zoneLibre = zoneLibre;
/* Centre qui fait paraître le centre de la vue v ({cx, cy, s, rot, w, h} ; rot absent : 0) au centre de la zone ({x, y, w, h}, px), à la
   même échelle et dans la même rotation (m185) : le point du monde que v montre en (v.w - zx, v.h - zy), (zx, zy) centre de la zone.
   Zone égale au canevas : le centre de v exactement. Rend {cx, cy} ; ne modifie ni v ni la zone. */
function recentrer(v, zone){
  var zx = zone.x + zone.w / 2, zy = zone.y + zone.h / 2;
  var q = Vue.prototype.monde.call({cx: v.cx, cy: v.cy, s: v.s, rot: v.rot || 0, w: v.w, h: v.h}, v.w - zx, v.h - zy);
  return {cx: q.x, cy: q.y};
}
VC.recentrer = recentrer;

/* ---------- Catalogue : réseaux, méthodes, objets ---------- */
var RES = {
  EU: {lib: 'EU', nom: 'eaux usées', rgb: [224, 0, 0], aci: 1},
  EP: {lib: 'EP', nom: 'eaux pluviales', rgb: [0, 160, 80], aci: 3},
  UN: {lib: 'Unitaire', court: 'UN', nom: 'unitaire', rgb: [192, 16, 154], aci: 6},
  PRJ: {lib: 'Projet', nom: 'projet', rgb: [29, 84, 196], aci: 5},
  INC: {lib: 'Réseau à préciser', court: '?', nom: 'réseau non déterminé', rgb: [110, 118, 129], aci: 8},
  MIX: {lib: 'Plusieurs réseaux', court: 'EU + EP', nom: 'plusieurs réseaux atteints', rgb: [150, 90, 0], aci: 32},
  ANN: {lib: 'Annotations', nom: 'annotations', rgb: [212, 101, 10], aci: 30},
  LIM: {lib: 'Complément du fond', nom: 'complément du fond', rgb: [40, 40, 40], aci: 7}
};
/* libellé du rejet vers un réseau (fiche, contrôles, plan PDF) ; celui d'un exutoire est dans sa ligne d'EXU */
var EXU_LIB = {EU: 'réseau EU', EP: 'réseau EP', UN: 'réseau unitaire'};
/* Table commune des exutoires (décision D1 de .claude/conception-rejets.md) : une ligne par code d'exutoire (ty.exu), qui donne
   - lib : le libellé du rejet (fiche, contrôles, plan PDF) ;
   - res : le réseau de la couleur et du calque (EP) ;
   - eu : la règle d'une source EU qui y aboutit (clé, texte après « <source> : », préconisation, nature, codes, catégorie) ;
   - ep : la règle fixe d'une source EP qui y aboutit, de la même forme (puits : non conforme, ni la fiche ni les Réglages ne la changent ;
     décision du 13 nov. 2026) ; sans elle, les EP y sont conformes ;
   - cEU, cEP : la place au constat d'une ligne EU ou EP : code du formulaire, libellé (à défaut, celui de RACC_LIB pour ce code) et, en EP,
     la case des ouvrages de récupération des EP (recup).
   Toute lecture de la table passe par le code (exuDe) : un rejet peut être une clé « CODE:… » (destination ajoutée), jamais lue telle quelle. */
var EXU = {
  INF: {lib: 'puisard (infiltration)', res: 'EP',
    eu: {cle: 'eu-inf', obs: 'rejet dans un puisard', preco: 'Suppression du rejet dans le puisard et raccordement au branchement EU', nc: true, codes: ['raccEUsep'], cat: 'inversion'},
    cEU: {code: 'MILIEU', lib: 'Puisard : rejet au sol (milieu naturel)'}, cEP: {code: '', lib: 'Puisard (infiltration à la parcelle)', recup: 'puisard'}},
  SOL: {lib: 'infiltration au sol', res: 'EP',
    eu: {cle: 'eu-sol', obs: 'rejet au sol (infiltration)', preco: 'Suppression du rejet au sol et raccordement au branchement EU', nc: true, codes: ['suppMilieu'], cat: 'inversion'},
    cEU: {code: 'MILIEU', lib: 'Infiltration au sol : rejet au sol (milieu naturel)'}, cEP: {code: '', lib: 'Infiltration au sol (infiltration diffuse)', recup: 'infil'}},
  GARG: {lib: 'gargouille', res: 'EP',
    eu: {cle: 'eu-garg', obs: 'rejet à la gargouille', preco: 'Déconnexion des EU de la gargouille et raccordement au branchement EU', nc: true, codes: ['decoGarg'], cat: 'inversion'},
    cEU: {code: 'GARG'}, cEP: {code: 'GARG'}},
  MILIEU: {lib: 'milieu naturel', res: 'EP',
    eu: {cle: 'eu-milieu', obs: 'rejet en milieu naturel', preco: 'Suppression du rejet en milieu naturel et raccordement au branchement EU', nc: true, codes: ['suppMilieu'], cat: 'inversion'},
    cEU: {code: 'MILIEU'}, cEP: {code: 'MILIEU'}},
  /* puits (m120) : EU et EP non conformes (décision D6) ; au constat, la colonne « Puits » (m150, décision D18 ; le milieu naturel avant) :
     une ligne mise à la main sur « Puits » n'y est jamais conforme ; celle d'une source EP que le croquis y pose suit l'anomalie (raccInfo).
     Un puits perdu, qui infiltre les eaux, se dessine en puisard */
  PUITS: {lib: 'puits', res: 'EP',
    eu: {cle: 'eu-puits', obs: 'rejet dans un puits', preco: 'Suppression du rejet dans le puits et raccordement au branchement EU', nc: true, codes: ['raccEUsep'], cat: 'inversion'},
    ep: {cle: 'ep-puits', obs: 'rejet dans un puits', preco: 'Suppression du rejet dans le puits ; raccordement au branchement EP ou gestion à la parcelle', nc: true, codes: ['gestEP'], cat: 'autre'},
    cEU: {code: 'PUITS', lib: 'Puits : rejet dans un puits'}, cEP: {code: 'PUITS', lib: 'Puits : rejet dans un puits'}},
  /* drain d'infiltration (m122) : exutoire linéaire, qui disperse les eaux dans le sol (gestion des EP à la parcelle, décision du 13 nov.
     2026) ; EU non conforme, comme l'infiltration au sol ; au constat, la case « Infiltration diffuse » */
  DISP: {lib: 'dispersion dans le sol', res: 'EP',
    eu: {cle: 'eu-sol', obs: 'rejet au sol (infiltration)', preco: 'Suppression du rejet au sol et raccordement au branchement EU', nc: true, codes: ['suppMilieu'], cat: 'inversion'},
    cEU: {code: 'MILIEU', lib: 'Drain d\'infiltration : rejet au sol (milieu naturel)'}, cEP: {code: '', lib: 'Drain d\'infiltration (dispersion dans le sol)', recup: 'infil'}},
  /* autre destination (m125, décisions D3, D5 à D7) : un étang, un fossé… que l'opérateur nomme et juge dans sa fiche. Son rejet est une clé
     « X:NOM:ep:cst » (terminal) ; ses textes, ses règles et sa place au constat viennent de ses champs (an.exu[clé], ligneDest) : cette
     ligne ne donne que le réseau (EP) et le repère dest. Aucune règle ne compare un rejet à 'X'. Sauf un nom de puits (nomPuits 'puits' ;
     m151, décision D19) : analyser lui donne la clé PUITS, il se juge comme l'objet Puits, et ses champs n'y entrent pas */
  X: {lib: 'autre destination', res: 'EP', dest: true}
};
/* code d'un rejet : la partie avant le premier « : », sinon le rejet entier */
function codeExu(res){ var s = res == null ? '' : String(res), i = s.indexOf(':'); return i >= 0 ? s.slice(0, i) : s; }
/* ligne de la table d'un rejet ; null pour un réseau ou un code inconnu */
function exuDe(res){ var k = codeExu(res); return Object.prototype.hasOwnProperty.call(EXU, k) ? EXU[k] : null; }
/* réseau du tracé (couleur, calque, contrôles) : celui de la ligne de la table, sinon le rejet tel quel */
function resTrace(res){ var x = exuDe(res); return x ? x.res : res; }
/* Autre destination (m125, décision D3) : champs de l'objet o, avec leurs replis, pour tous les lecteurs (clé, an.exu, textes) :
   - nom : 40 caractères au plus ; absent, autre qu'un texte ou blanc : « Autre destination », article « l' » ;
   - ab : 2 ou 3 caractères, dont un au moins que le PDF sait écrire ; sinon (absent, 1 caractère, plus de 3, illisible au PDF : m128),
     les deux premiers du nom ; s'ils sont illisibles au PDF (un nom qui commence par un émoji, que la fiche accepte), les deux premiers
     qu'il sait écrire, comme la fiche (abDe : « 💧 Mare » donne « Ma ») ;
   - art : 'le', 'la' ou « l' », sinon 'le' (pour les textes, jamais pour la clé) ;
   - ep, jugement des EP : 'conforme', 'reserve', 'nc' ou 'arbitrer', sinon 'arbitrer' ; jamais d'après le nom ;
   - cst, case du constat en EP : 'MILIEU', 'GARG', 'puisard', 'recup', 'infil' ou 'autre', sinon 'autre'.
   Un nom de puits (nomPuits 'puits' ; m151, décision D19) garde ces champs, mais ils ne le jugent pas : analyser lui donne la clé PUITS,
   comme à l'objet Puits. */
/* valeurs permises du jugement et de la case, avec leurs libellés, qui distinguent deux destinations de même nom (libsRejets ; cases des
   ouvrages : ceux de RECUP_LIB) */
var DEST_EP = {conforme: 'conforme', reserve: 'réserve', nc: 'non conforme', arbitrer: 'à arbitrer'};
var DEST_CST = {MILIEU: 'milieu naturel', GARG: 'gargouille', puisard: 'puisard', recup: 'récupérateur', infil: 'infiltration diffuse', autre: 'indéterminé/autres'};
function destDe(o){
  var p = (o && o.p) || {}, net = function(x){ return typeof x === 'string' ? x.replace(/\s+/g, ' ').trim() : ''; };
  var nom = net(p.nom).slice(0, 40).trim(), sans = !nom, ab;
  if (sans) nom = 'Autre destination';
  ab = net(p.ab);
  if (ab.length < 2 || ab.length > 3 || !pdfTxt(ab).trim()){ ab = nom.slice(0, 2); if (!pdfTxt(ab).trim() && abDe(nom).length === 2) ab = abDe(nom); }
  var own = function(t, k){ return typeof k === 'string' && Object.prototype.hasOwnProperty.call(t, k); };
  return {nom: nom, ab: ab, art: sans ? 'l\'' : (p.art === 'la' || p.art === 'l\'' ? p.art : 'le'), ep: own(DEST_EP, p.ep) ? p.ep : 'arbitrer', cst: own(DEST_CST, p.cst) ? p.cst : 'autre'};
}
/* type d'une destination (« Autre destination », code X) : ses champs se lisent par destDe (m126 : symbole, légende, DXF, réparation au chargement) */
function estDest(t){ var ty = Object.prototype.hasOwnProperty.call(T, t) ? T[t] : null, x = ty && ty.exu && exuDe(ty.exu); return !!(x && x.dest); }
/* clé du rejet d'une destination (décision D5) : code, nom normalisé (majuscules, sans accents, espaces réduits), jugement des EP et case
   ('X:ETANG:arbitrer:autre') ; ni ab ni art n'y entrent. Elle ne se découpe pas : un nom peut contenir « : » */
function nomCle(nom){ return norm(nom).toUpperCase().replace(/\s+/g, ' ').trim(); }
function cleDest(code, d){ return code + ':' + nomCle(d.nom) + ':' + d.ep + ':' + d.cst; }
/* fiche d'une destination (m127). Abréviation tirée d'un nom : ses deux premiers caractères que le PDF sait écrire, espaces ôtés (« 💧 Mare »
   donne « Ma »). Article après un nouveau nom : « l' » devant une voyelle ; « le » au lieu de « l' » devant une consonne (le genre ne se
   devine pas : repli de destDe) ; sinon, celui d'avant (h ou y : la haie, l'herbage ; chiffre, signe) [p] */
function abDe(nom){ return pdfTxt(nom).replace(/\s+/g, '').slice(0, 2); }
function artDevant(art, nom){
  var c = norm(nom).charAt(0);
  return /[aeiouœæ]/.test(c) ? 'l\'' : art === 'l\'' && /[bcdfgjklmnpqrstvwxz]/.test(c) ? 'le' : art;
}
/* choix de la fiche d'une destination, de la fiche courte « + Nouvelle destination » et des Réglages de l'application (m128) */
var DEST_ARTS = [['le', 'le'], ['la', 'la'], ['l\'', 'l\'']];
var DEST_EPS = [['conforme', 'Conforme'], ['reserve', 'Réserve'], ['nc', 'Non conforme'], ['arbitrer', 'À arbitrer']];
var DEST_CSTS = [['MILIEU', 'Milieu naturel'], ['GARG', 'Gargouille'], ['puisard', 'Puisard'], ['recup', 'Récupérateur'], ['infil', 'Infiltration diffuse'], ['autre', 'Indéterminé/Autres']];
/* nom ou abréviation saisis pour une destination (fiche, fiche courte, Réglages ; m128) : la valeur retenue (espaces réduits, nom coupé à
   40 caractères ; abréviation vide : tirée du nom nom0) et le refus, texte du toast de la fiche ('' : acceptée). Refusés : un nom vide,
   qui nomme un puits (nomPuits ; décision D3), ou illisible au PDF ; une abréviation de longueur fausse ou illisible au PDF */
var REFUS_PUITS = 'Pour un puits, posez l\'objet Puits (EP non conformes) ; pour un puits perdu, un Puisard.';
/* m151 (décision D19 ; réponse puits-venu-fichier du 16 nov. 2026) : un nom de destination qui nomme un puits, une fois normalisé comme la
   clé (nomCle) : « puits » partout, ou « puit » comme mot. Une seule fonction pour le refus de la saisie (champDest) et le jugement
   (analyser) : 'puits' ; 'perdu' quand chaque puits nommé est suivi de « perdu » (« Puits perdu », « puits perdus », « Puit perdu ») ;
   sinon ''. Dans le doute, un puits : son rejet des EP n'est jamais conforme (« Puits non perdu » ; « Puits perdu2 » : un chiffre collé
   fait de « perdu2 » un autre mot) */
function nomPuits(s){
  var c = nomCle(s), P = /PUIT(S|\b)/;
  if (!P.test(c)) return '';
  return P.test(c.replace(/PUITS?[^A-Z0-9]*PERDU(E|ES|S)?(?![A-Z0-9])/g, ' ')) ? 'puits' : 'perdu';
}
/* rappel « À vérifier » (contrôles) et de la fiche d'une destination nommée comme un puits (nom tel qu'écrit sur l'objet, destDe) : un
   puits est jugé comme l'objet Puits ; un puits perdu, d'après sa fiche ; '' pour un autre nom */
function rappelPuits(nom){
  var k = nomPuits(nom);
  return k === 'puits' ? 'Autre destination « ' + nom + ' » : jugée comme un puits (rejet des EP non conforme). Pour un puits, posez l\'objet Puits ; pour un puits perdu, un Puisard.'
    : k === 'perdu' ? 'Autre destination « ' + nom + ' » : jugée d\'après sa fiche. Un puits perdu (qui infiltre les eaux) se dessine en Puisard.' : '';
}
function champDest(k, val, nom0){
  var s = String(val == null ? '' : val).replace(/\s+/g, ' ').trim(), refus = '', LONG = 'Abréviation de 2 ou 3 caractères, par exemple Ét';
  if (k === 'nom'){
    s = s.slice(0, 40).trim();
    refus = !s ? 'Le nom ne peut pas être vide' : nomPuits(s) ? REFUS_PUITS
      : abDe(s).length < 2 ? 'Nom illisible au PDF : employez au moins deux lettres latines ou chiffres' : '';
  } else if (k === 'ab'){
    if (!s){ s = abDe(nom0 == null ? '' : String(nom0)); if (s.length < 2) refus = LONG; }
    else refus = s.length < 2 || s.length > 3 ? LONG : !pdfTxt(s).trim() ? 'Abréviation illisible au PDF : employez des lettres latines ou des chiffres' : '';
  }
  return {v: s, refus: refus};
}
/* modèle de destination saisi (fiche courte de l'éditeur, Réglages de l'application ; m128) : s, les cinq champs tels que saisis ; m0, le
   modèle d'avant (Réglages) : quand le nom change, une abréviation tirée de l'ancien nom et restée telle quelle suit le nouveau, et un
   article resté tel quel se règle sur lui, comme dans la fiche. Rend {m, refus} : m, les cinq champs retenus (lus par destDe), ou null ;
   refus, le texte du toast de la fiche ('' : accepté).
   m144 (D10) : l, facultatif, dit où l'on saisit et ce qui existe déjà ({ou: 'palette' ou 'reglages', modeles, plan} : voir refusNomDest).
   Avec lui, un nom nouveau (dans les Réglages : changé) est aussi comparé aux autres destinations ; un refus dit son champ (champ : 'nom' ou
   'ab', où mettre le focus) ; un nom proche rend la question à poser (q, avec m : les champs tapés) ; une destination posée de même nom,
   même abréviation (ou l'abréviation laissée vide) et mêmes jugements est acceptée et donne son abréviation et son article. Sans l, le
   résultat ne change pas */
function destSaisie(s, m0, l){
  s = s || {};
  var rN = champDest('nom', s.nom), ab = s.ab == null ? '' : String(s.ab), art = s.art;
  var refus = function(t, champ){ return l ? {m: null, refus: t, champ: champ} : {m: null, refus: t}; };
  if (rN.refus) return refus(rN.refus, 'nom');
  if (m0 && rN.v !== m0.nom){
    if (ab.replace(/\s+/g, ' ').trim() === m0.ab && (m0.ab === abDe(m0.nom) || m0.ab === m0.nom.slice(0, 2))) ab = '';
    if (art === m0.art) art = artDevant(m0.art, rN.v);
  }
  var rA = champDest('ab', ab, rN.v);
  if (rA.refus) return refus(rA.refus, 'ab');
  var m = destDe({p: {nom: rN.v, ab: rA.v, art: art, ep: s.ep, cst: s.cst}});
  if (l && !(m0 && rN.v === m0.nom)){
    /* une abréviation laissée vide est passée vide : refusNomDest reprend alors celle de la destination posée de même nom (relecture M5) */
    var rq = refusNomDest(ab.replace(/\s+/g, ' ').trim() ? m : Object.assign({}, m, {ab: ''}), l);
    if (rq && rq.refus) return refus(rq.refus, 'nom');
    if (rq && rq.q) return {m: m, refus: '', q: rq.q};
    if (rq && rq.reprise){ m.ab = rq.reprise.ab; m.art = rq.reprise.art; }
  }
  return {m: m, refus: ''};
}
/* noms de destination comparés (m144 ; D10, réponses du 16 nov. 2026, S6 b et S7 a). Forme d'un nom (canonDest) : accents ôtés et
   minuscules (œ, æ : oe, ae), signes changés en espaces, articles de tête ôtés (le, la, les, l, un, une, des, du, de, d ; jamais le dernier
   mot), lettre doublée comptée une fois, s ou x final ôté d'un mot sans chiffre de 4 lettres ou plus, mots collés ; repères : les mots qui
   portent un chiffre ou n'ont qu'une lettre, triés. « L'Étang-du-Bas 2 » : etangdubas2, repère 2. nomCle et cleDest (clé du rejet) ne
   changent pas */
function canonDest(nom){
  var s = String(nom == null ? '' : nom).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/\u0153/g, 'oe').replace(/\u00e6/g, 'ae').replace(/[^a-z0-9]+/g, ' ').trim();
  var m = s ? s.split(' ') : [];
  while (m.length > 1 && /^(le|la|les|l|un|une|des|du|de|d)$/.test(m[0])) m.shift();
  m = m.map(function(w){ return /^[a-z]+$/.test(w) ? w.replace(/([a-z])\1+/g, '$1') : w; });
  m = m.map(function(w){ return w.length >= 4 && /^[a-z]+$/.test(w) ? w.replace(/[sx]$/, '') : w; });
  return {forme: m.join(''), reperes: m.filter(function(w){ return /[0-9]/.test(w) || w.length === 1; }).sort().join(' ')};
}
/* distance entre deux formes : lettres ôtées, ajoutées, changées ou deux voisines inversées (Damerau restreinte, dite OSA) */
function distDest(a, b){
  a = String(a == null ? '' : a); b = String(b == null ? '' : b);
  var d = [], i, j, c;
  for (i = 0; i <= a.length; i++) d[i] = [i];
  for (j = 0; j <= b.length; j++) d[0][j] = j;
  for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++){
    c = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
    if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
/* degré de deux noms : 'meme' (même forme ; deux formes vides : même nomCle), 'proche' (mêmes repères, une faute au plus de 5 à 9 lettres,
   deux dès 10, comptées sur la forme la plus courte ; jamais sous 5 lettres), sinon '' */
function degreFormes(a, b, x, y){
  if (a.forme === b.forme) return a.forme || nomCle(x) === nomCle(y) ? 'meme' : '';
  if (a.reperes !== b.reperes) return '';
  var n = Math.min(a.forme.length, b.forme.length), lim = n < 5 ? 0 : n < 10 ? 1 : 2;
  return lim && distDest(a.forme, b.forme) <= lim ? 'proche' : '';
}
function degreDest(x, y){ return degreFormes(canonDest(x), canonDest(y), x, y); }
/* objets de la palette qu'un nom de destination ne doit pas doubler (comparés par leur libellé) ; refus de « Fosse » (S7 a) */
var DEST_OBJETS = ['puisard', 'infiltration', 'gargouille', 'milieu', 'fosse', 'exutoire'];
var REFUS_FOSSE = 'Pour une fosse septique, posez l\'objet Fosse septique ; pour un fossé, écrivez « Fossé ».';
function refusObjet(lib){ return '« ' + lib + ' » est un objet de la palette : posez l\'objet ' + lib + '.'; }
/* nom d'une destination comparé à ceux qui existent (m144 ; D10, F9, S6 b, S7 a) : s, la destination saisie (ses champs, ou son seul nom) ;
   l.ou, où on la saisit : 'palette' (« + Nouvelle destination »), 'fiche' (destination posée renommée) ou 'reglages' (modèle renommé) ;
   l.modeles, les modèles de la tablette (dans les Réglages : sauf celui qu'on renomme) ; l.plan, les champs des destinations posées sur le
   plan ouvert, sauf celle qu'on renomme (ni dans les Réglages, ni au chargement, à la restauration, à l'import ou d'une tablette à l'autre :
   rien n'y est comparé) ; l.nom0 (fiche), le nom d'avant de la destination qu'on renomme. Dans l'ordre :
   - « Fosse » sans accent (forme « fose ») : refusé (REFUS_FOSSE) ; « Fossé » est un autre nom ;
   - même nom qu'un objet de la palette : refusé (refusObjet) ;
   - palette : même nom qu'un modèle : refusé (« choisissez-la dans la palette ») ; même nom qu'une destination posée : accepté, avec son
     abréviation et son article (reprise), s'il est écrit de même, de même abréviation (ou l'abréviation laissée vide : s.ab vide ;
     relecture M5) et de mêmes jugements, sinon refusé (« déjà posée sur ce plan ») ;
   - Réglages : même nom qu'un autre modèle : refusé (« existe déjà dans la liste ») ;
   - fiche : écrit comme une destination posée de mêmes jugements, ou, si aucune destination posée n'est écrite de même, comme un modèle
     de mêmes jugements : accepté, avec son abréviation et son article (reprise) ; un nom qui ne change que par les accents, les majuscules
     ou les espaces garde sa clé de rejet (même nomCle que l.nom0) : accepté, sans autre comparaison (relecture M1 : une orthographe se
     corrige même quand une autre destination ou un modèle garde l'ancienne) ; écrit comme une destination posée d'autres jugements :
     refusé (« déjà posée sur ce plan » ; relecture M7 : même si un modèle écrit de même a les mêmes jugements), comme un modèle d'autres
     jugements : refusé (« choisissez-la dans la palette ») ; écrit autrement : refusé (« écrivez « … » pour la même ») ;
   - nom proche (objets, modèles, puis destinations posées ; le plus proche, à égalité dans cet ordre) : la question (q : texte, libellés
     des deux réponses, objet : le type de l'objet ou '', ou, cible : l'objet, le modèle ou la destination), que reponseNomProche tranche.
   Rend null (accepté), {refus}, {reprise: {ab, art}} ou {q} */
function refusNomDest(s, l){
  l = l || {};
  var brut = typeof s === 'string' ? s : s && s.nom;
  if (typeof brut !== 'string' || !brut.replace(/\s+/g, ' ').trim()) return null;
  var sd = destDe({p: typeof s === 'string' ? {nom: s} : s}), c = canonDest(sd.nom), ou = l.ou;
  if (c.forme === 'fose' && !/[\u0300-\u036f]/.test(sd.nom.normalize('NFD'))) return {refus: REFUS_FOSSE};
  var cands = [];
  DEST_OBJETS.forEach(function(t){ var ty = Object.prototype.hasOwnProperty.call(T, t) ? T[t] : null; if (ty) cands.push({sorte: 'objet', t: t, nom: ty.lib}); });
  (Array.isArray(l.modeles) ? l.modeles : []).forEach(function(x){ if (x && typeof x.nom === 'string') cands.push({sorte: 'modele', m: x, nom: destDe({p: x}).nom}); });
  if (ou !== 'reglages') (Array.isArray(l.plan) ? l.plan : []).forEach(function(x){ if (x && typeof x.nom === 'string') cands.push({sorte: 'plan', m: x, nom: destDe({p: x}).nom}); });
  cands.forEach(function(x){ x.deg = degreFormes(c, canonDest(x.nom), sd.nom, x.nom); });
  var memes = function(sorte){ return cands.filter(function(x){ return x.deg === 'meme' && (!sorte || x.sorte === sorte); }); };
  var pareil = function(x){ var d = destDe({p: x.m}); return d.ep === sd.ep && d.cst === sd.cst; };
  var obj = memes('objet')[0]; if (obj) return {refus: refusObjet(obj.nom)};
  if (ou === 'palette'){
    var mo = memes('modele')[0]; if (mo) return {refus: 'Une destination « ' + mo.nom + ' » existe déjà : choisissez-la dans la palette.'};
    var abVide = typeof s === 'string' || !(typeof s.ab === 'string' && s.ab.replace(/\s+/g, ' ').trim());
    var pls = memes('plan'), pl = pls.filter(function(x){ var dp = destDe({p: x.m}); return dp.nom === sd.nom && (abVide || dp.ab === sd.ab) && pareil(x); })[0];
    if (pl){ var dp = destDe({p: pl.m}); return {reprise: {ab: dp.ab, art: dp.art}}; }
    if (pls.length) return {refus: 'Une destination « ' + pls[0].nom + ' » est déjà posée sur ce plan : reprenez ce nom et ses jugements, ou choisissez un nom bien différent.'};
  } else if (ou === 'reglages'){
    var mr = memes('modele')[0]; if (mr) return {refus: 'Une destination « ' + mr.nom + ' » existe déjà dans la liste.'};
  } else if (ou === 'fiche'){
    var exact = function(x){ return x.nom === sd.nom; }, exP = memes('plan').filter(exact), exM = memes('modele').filter(exact);
    var rep = exP.filter(pareil)[0] || (exP.length ? null : exM.filter(pareil)[0]);
    if (rep){ var dr = destDe({p: rep.m}); return {reprise: {ab: dr.ab, art: dr.art}}; }
    if (typeof l.nom0 === 'string' && nomCle(l.nom0) === nomCle(sd.nom)) return null;
    if (exP.length) return {refus: 'Une destination « ' + exP[0].nom + ' » est déjà posée sur ce plan : reprenez ce nom et ses jugements, ou choisissez un nom bien différent.'};
    if (exM.length) return {refus: 'Une destination « ' + exM[0].nom + ' » existe déjà : choisissez-la dans la palette.'};
    var f = memes('modele')[0] || memes('plan')[0];
    if (f) return {refus: 'Une destination « ' + f.nom + ' » existe déjà : écrivez « ' + f.nom + ' » pour la même, ou un nom bien différent.'};
  }
  var pr = null, dmin = Infinity;
  cands.forEach(function(x){ if (x.deg !== 'proche') return; var dx = distDest(c.forme, canonDest(x.nom).forme); if (dx < dmin){ dmin = dx; pr = x; } });
  if (!pr) return null;
  return {q: pr.sorte === 'objet'
    ? {texte: 'Nom proche de « ' + pr.nom + ' », objet de la palette : est-ce le même ?', oui: 'Le même', non: 'Un autre', objet: pr.t, ou: ou, cible: {t: pr.t, nom: pr.nom}}
    : {texte: 'Nom proche de « ' + pr.nom + ' », qui existe déjà : est-ce la même destination ?', oui: 'La même', non: 'Une autre', objet: '', ou: ou,
      cible: pr.sorte === 'modele' ? Object.assign({}, destDe({p: pr.m}), {id: pr.m.id}) : destDe({p: pr.m})}};
}
/* réponse à la question d'un nom proche (m144, S6 b) : r, le résultat qui la porte (destSaisie, ou refusNomDest dans la fiche) ; oui, « La
   même » (« Le même »). Rend {m, pose, refus} :
   - palette : « La même » : pose, l'outil du modèle (avec son identifiant) ou de la destination posée (ses champs, sans modèle) ; « Le
     même » d'un objet : son outil ({k, t} ; la palette s'y ajoute) ; « Une autre » : m, les champs tapés, à enregistrer ;
   - fiche : « La même » : m, les cinq champs de l'autre destination, à reprendre ; « Le même » d'un objet : refus, l'ancien nom reste ;
     « Une autre » : rien (le nom tapé s'écrit) ;
   - Réglages : « La même », « Le même » : refus, le toast (« existe déjà dans la liste », ou celui de l'objet) ; le modèle garde son
     ancien nom, que l'application remet dans la fenêtre restée ouverte, les autres champs tels quels (relecture M3, M9) ; « Une autre » :
     m, les champs tapés */
function reponseNomProche(r, oui){
  var q = r && r.q, rien = {m: null, pose: null, refus: ''};
  if (!q) return rien;
  if (q.ou === 'palette'){
    if (!oui) return {m: r.m || null, pose: null, refus: ''};
    if (q.objet) return {m: null, pose: {k: 'pt', t: q.objet}, refus: ''};
    var pose = {k: 'pt', t: 'exutoire', modele: destDe({p: q.cible})}; if (q.cible && q.cible.id) pose.mid = q.cible.id;
    return {m: null, pose: pose, refus: ''};
  }
  if (q.ou === 'fiche'){
    if (!oui) return rien;
    if (q.objet) return {m: null, pose: null, refus: refusObjet(q.cible.nom)};
    var c = destDe({p: q.cible});
    return {m: {nom: c.nom, ab: c.ab, art: c.art, ep: c.ep, cst: c.cst}, pose: null, refus: ''};
  }
  if (!oui) return {m: r.m || null, pose: null, refus: ''};
  return {m: null, pose: null, refus: q.objet ? refusObjet(q.cible.nom) : 'Une destination « ' + q.cible.nom + ' » existe déjà dans la liste.'};
}
/* destinations ajoutées (m128 ; D3, D10) : modèles de la tablette, lus dans la liste l (Réglages de l'application, croquisConfig.exutoires ;
   labo, 'vcl-exutoires'). Gardés : ceux dont l'identifiant est sûr (lettres, chiffres, - et _ : ni « : » ni guillemet ; tiré par
   l'éditeur, jamais le nom), dont le nom serait accepté par la fiche, un identifiant repris une seule fois. Chacun : {id, nom, ab, art,
   ep, cst}, lus par destDe */
function modelesDe(l){
  var vus = {}, r = [];
  (Array.isArray(l) ? l : []).forEach(function(m){
    if (!m || typeof m !== 'object' || typeof m.id !== 'string' || !/^[A-Za-z0-9_-]{1,40}$/.test(m.id) || vus[m.id]) return;
    if (typeof m.nom !== 'string' || champDest('nom', m.nom).refus) return;
    var d = destDe({p: m}); vus[m.id] = true;
    r.push({id: m.id, nom: d.nom, ab: d.ab, art: d.art, ep: d.ep, cst: d.cst});
  });
  return r;
}
/* ligne d'une destination d (destDe), de la forme de celles de la table (décisions D6 et D7) : textes avec son article et son nom (initiale
   en minuscule, sauf un sigle) ; source EU : toujours non conforme ; source EP : selon son jugement, aucune anomalie si conforme (réserve,
   non conforme, ou non conforme à arbitrer : arbitrer) ; au constat, en EU le milieu naturel, en EP la case choisie */
function ligneDest(d){
  var nom = /^.[A-ZÀ-ÖØ-Ý]/.test(d.nom) ? d.nom : d.nom.charAt(0).toLowerCase() + d.nom.slice(1), Nom = d.nom.charAt(0).toUpperCase() + d.nom.slice(1);
  var dans = 'rejet dans ' + (d.art === 'l\'' ? 'l\'' : d.art + ' ') + nom;
  return {lib: nom, res: 'EP', dest: true,
    eu: {cle: 'eu-exu', obs: dans, preco: 'Suppression du ' + dans + ' et raccordement au branchement EU', nc: true, codes: ['raccEUsep'], cat: 'inversion'},
    ep: d.ep === 'conforme' ? null : {cle: 'ep-exu', obs: dans, preco: (d.ep === 'nc' ? 'Suppression du ' + dans + ' ; r' : 'R') + 'accordement au branchement EP ou gestion à la parcelle',
      nc: d.ep !== 'reserve', codes: ['gestEP'], cat: 'autre', arbitrer: d.ep === 'arbitrer'},
    cEU: {code: 'MILIEU', lib: Nom + ' : rejet en milieu naturel'},
    cEP: d.cst === 'MILIEU' || d.cst === 'GARG' ? {code: d.cst} : {code: '', lib: Nom + ' (rejet des EP)', recup: d.cst}};
}
/* ligne d'un rejet : celle de la table ; pour une destination, celle de ses champs (an.exu[clé] ; sans l'analyse qui la porte, celle d'une
   destination sans champ, à arbitrer) ; null pour un réseau ou un code inconnu */
function ligneExu(res, an){
  var x = exuDe(res); if (!x || !x.dest) return x;
  return ligneDest(an && an.exu && Object.prototype.hasOwnProperty.call(an.exu, res) ? an.exu[res] : destDe(null));
}
/* libellé du rejet : celui du réseau, sinon celui de la ligne du rejet (an : l'analyse, pour une destination ajoutée), sinon le rejet tel quel */
function libExu(res, an){ if (Object.prototype.hasOwnProperty.call(EXU_LIB, res)) return EXU_LIB[res]; var x = ligneExu(res, an); return x ? x.lib : res; }
/* rejets d'une source établie : le sien, puis chaque exutoire que son drain d'infiltration atteint au-delà de lui (m129, Q7 a : r.apres),
   ou que le trop-plein de son puisard ou de son infiltration au sol atteint (m145, D11 : r.apres, r.apresPar 'tp') */
function rejetsDe(r){ return [{res: r.res, gest: r.gest, presume: r.presume}].concat((r.apres || []).map(function(x){ return {res: x.res, gest: x.gest, presume: false}; })); }
/* à la suite du rejet (fiche, page 2 du plan PDF) : « et, au-delà du drain, réseau EP départemental » (m129) ; « et, par le trop-plein,
   réseau EU départemental » (m145) */
function auDelaTxt(r, an){ return r.apres && r.apres.length ? (r.apresPar === 'tp' ? ' et, par le trop-plein, ' : ' et, au-delà du drain, ') + listeEt(r.apres.map(function(x){ return libExu(x.res, an) + (/^(EU|EP|UN)$/.test(x.res) && x.gest ? ' ' + GEST_LIB[x.gest] : ''); })) : ''; }
/* libellés des rejets d'une source reliée à plusieurs (contrôle « relié à plusieurs réseaux ») : deux destinations de même nom se
   distinguent par leur jugement des EP, à défaut par leur case du constat (décision D5) */
function libsRejets(nets, an){
  var ds = nets.map(function(x){ var l = ligneExu(x, an); return l && l.dest ? (an && an.exu && an.exu[x]) || destDe(null) : null; });
  return nets.map(function(x, i){
    var d = ds[i], lib = libExu(x, an); if (!d) return lib;
    var m = ds.filter(function(e){ return e && nomCle(e.nom) === nomCle(d.nom); }); if (m.length < 2) return lib;
    var distincts = function(k){ return m.every(function(e, j){ return m.every(function(f, n){ return j === n || e[k] !== f[k]; }); }); };
    return lib + ' (' + (distincts('ep') ? DEST_EP[d.ep] : distincts('cst') ? DEST_CST[d.cst] : DEST_EP[d.ep] + ', ' + DEST_CST[d.cst]) + ')';
  });
}
VC.EXU = EXU; VC.libExu = libExu; VC.destDe = destDe; VC.estDest = estDest;
/* destinations ajoutées (m128) : pour les Réglages de l'application */
VC.DEST_EP = DEST_EP; VC.DEST_CST = DEST_CST; VC.DEST_ARTS = DEST_ARTS; VC.DEST_EPS = DEST_EPS; VC.DEST_CSTS = DEST_CSTS;
VC.champDest = champDest; VC.destSaisie = destSaisie; VC.modelesDe = modelesDe; VC.artDevant = artDevant;
/* m151 : nom de destination qui nomme un puits, et son rappel */
VC.nomPuits = nomPuits; VC.rappelPuits = rappelPuits;
/* noms de destination comparés (m144) : pour les Réglages de l'application et les tests */
VC.canonDest = canonDest; VC.distDest = distDest; VC.degreDest = degreDest; VC.refusNomDest = refusNomDest; VC.reponseNomProche = reponseNomProche;
/* Codes de l'application (constat) ; caméra et déclaré s'y ajoutent */
var METH = [['visuel', 'Visuel', 'V'], ['eau', 'Eau', 'E'], ['fluo', 'Colorant', 'Fl'], ['fumee', 'Fumée', 'Fu'], ['reso', 'Résonance', 'R'], ['camera', 'Caméra', 'Ca'], ['declare', 'Déclaré', 'D']];
/* puces du Niveau de la fiche (m130 ; D7) : p.niv garde ses trois codes ('ss', 'rdc', 'etage'), l'étage précis se lit en valeur composée
   'etage:1'…, 'etage:combles' (valNiv, poserNiv) */
var NIV = [['ss', 'Sous-sol'], ['rdc', 'RDC'], ['etage:1', '1er'], ['etage:2', '2e'], ['etage:3', '3e'], ['etage:combles', 'Combles']];
var TAMPON = [['beton', 'Béton'], ['fonte', 'Fonte'], ['hydrau', 'Hydraulique'], ['absent', 'Absent']];
var DIAM = ['100', '125', '150', '160', '200', '300'];
var MAT = [['PVC', 'PVC'], ['fonte', 'Fonte'], ['gres', 'Grès'], ['beton', 'Béton'], ['fibro', 'Fibrociment'], ['PEHD', 'PEHD']];
var STATUT = [['existant', 'Existant'], ['presume', 'Présumé'], ['projet', 'Projet'], ['supprimer', 'À supprimer']];
var GEST = [['D', 'Départemental'], ['T', 'Territorial'], ['P', 'Privé']];
var T = {};
function def(id, o){ o.id = id; T[id] = o; }
/* fam : famille de la palette ; nat : eaux produites ; role : source, passage, exutoire ou note ; row : ligne du constat ; autre : libellé d'une ligne « Autres » */
def('wc', {fam: 'eu', lib: 'WC', ab: 'WC', nat: 'EU', role: 'source', forme: 'app', row: 'wc'});
/* lavabo : se confond avec l'évier (ligne « Évier » du constat) ; celui d'une salle de bain ou d'une cuisine est compris dans l'objet de la pièce */
def('lavabo', {fam: 'eu', lib: 'Lavabo', ab: 'La', nat: 'EU', role: 'source', forme: 'app', row: 'evier'});
def('douche', {fam: 'eu', lib: 'Douche', ab: 'Do', g: 'f', nat: 'EU', role: 'source', forme: 'app', row: 'sdb'});
def('baignoire', {fam: 'eu', lib: 'Baignoire', ab: 'Ba', g: 'f', nat: 'EU', role: 'source', forme: 'app', row: 'sdb'});
def('sdb', {fam: 'eu', lib: 'Salle de bain', ab: 'SdB', g: 'f', nat: 'EU', role: 'source', forme: 'app', row: 'sdb'});
def('evier', {fam: 'eu', lib: 'Évier', ab: 'Év', nat: 'EU', role: 'source', forme: 'app', row: 'evier'});
def('cuisine', {fam: 'eu', lib: 'Cuisine', ab: 'Cu', g: 'f', nat: 'EU', role: 'source', forme: 'app', row: 'cuisine'});
def('lavelinge', {fam: 'eu', lib: 'Lave-linge', ab: 'LL', nat: 'EU', role: 'source', forme: 'app', row: 'lavelinge'});
def('lavevaisselle', {fam: 'eu', lib: 'Lave-vaisselle', ab: 'LV', nat: 'EU', role: 'source', forme: 'app', row: 'cuisine'});
def('chaudiere', {fam: 'eu', lib: 'Chaudière', ab: 'Ch', g: 'f', nat: 'EU', role: 'source', forme: 'app', autre: 'Chaudière (purge, condensat)'});
def('siphon_garage', {fam: 'eu', lib: 'Siphon de garage', nat: 'EU', role: 'source', forme: 'siphon', row: 'siphon', pivot: true});
def('attente', {fam: 'eu', lib: 'Attente', ab: 'At', g: 'f', nat: 'EU', role: 'source', forme: 'app', autre: 'Attente'});
def('descente', {fam: 'ep', lib: 'Descente EP', g: 'f', nat: 'EP', role: 'source', forme: 'descente', row: 'gout', mur: true});
def('grille', {fam: 'ep', lib: 'Grille', g: 'f', nat: 'EP', role: 'source', forme: 'grille', row: 'grilles', pivot: true});
def('caniveau', {fam: 'ep', lib: 'Caniveau-grille', nat: 'EP', role: 'source', forme: 'caniveau', row: 'grilles', oriente: true});
def('siphon_sol', {fam: 'ep', lib: 'Siphon de sol', nat: 'EP', role: 'source', forme: 'siphon', row: 'siphon_sol', pivot: true});
def('siphon_cour', {fam: 'ep', lib: 'Siphon de cour', nat: 'EP', role: 'source', forme: 'siphon', autre: 'Siphon de cour', pivot: true});
def('drain', {fam: 'ep', lib: 'Drain', ab: 'Dr', nat: 'EP', role: 'source', forme: 'app', autre: 'Drain'});
def('tropplein', {fam: 'ep', lib: 'Trop-plein', ab: 'TP', nat: 'EP', role: 'source', forme: 'app', autre: 'Trop-plein', mur: true});
/* autres appareils (m132, souhait 7 ; décisions D1 à D5) : appareil EU ou ouvrage EP que le catalogue n'a pas (bidet, urinoir, avaloir de
   terrasse…), nommé par l'opérateur. Dans p : nom (libDe), ab (lettres du symbole, abObj) et row (ligne du formulaire du constat, du même
   réseau ; sinon une ligne « Autres » à son nom), tous facultatifs. Nature fixée par le type : les règles des sources s'appliquent telles
   quelles. m133 : en dernier de la palette Appareils EU ou Ouvrages EP, et du sélecteur « Type » de leur famille ; leur fiche commence par
   le nom (autreHtml) */
def('autre_eu', {fam: 'eu', lib: 'Autre appareil', ab: '?', nat: 'EU', role: 'source', forme: 'app', nomLibre: true});
def('autre_ep', {fam: 'ep', lib: 'Autre ouvrage EP', ab: '?', nat: 'EP', role: 'source', forme: 'app', nomLibre: true});
def('regard', {fam: 'reg', lib: 'Regard', nat: null, role: 'passage', forme: 'regard', regard: true, pivot: true});
def('boite', {fam: 'reg', lib: 'Boîte de branchement', court: 'Boîte', g: 'f', role: 'passage', forme: 'boite', regard: true, boite: true, pivot: true});
def('te', {fam: 'reg', lib: 'Té de visite', role: 'passage', forme: 'te', mur: true, pivot: true});
def('pr', {fam: 'equ', lib: 'Poste de relevage', ab: 'PR', role: 'passage', forme: 'app2'});
def('clapet', {fam: 'equ', lib: 'Clapet anti-retour', role: 'passage', forme: 'clapet', oriente: true});
def('fosse', {fam: 'equ', lib: 'Fosse septique', ab: 'FS', g: 'f', role: 'passage', forme: 'fosse', fosse: true, pivot: true});
def('jonction', {fam: 'equ', lib: 'Raccord', role: 'passage', forme: 'point', sansEtiquette: true});
def('puisard', {fam: 'exu', lib: 'Puisard', role: 'exutoire', forme: 'puisard', exu: 'INF'});
def('infiltration', {fam: 'exu', lib: 'Infiltration au sol', g: 'f', role: 'exutoire', forme: 'infiltration', exu: 'SOL', droit: true});
def('gargouille', {fam: 'exu', lib: 'Gargouille', g: 'f', role: 'exutoire', forme: 'gargouille', exu: 'GARG', oriente: true, mur: true});
def('milieu', {fam: 'exu', lib: 'Rejet en milieu naturel', ab: 'MN', role: 'exutoire', forme: 'app', exu: 'MILIEU'});
/* puits (m120) : rejet non conforme, en EU comme en EP ; rappel : la phrase de l'aide de l'outil et de la fiche (décision D3) */
def('puits', {fam: 'exu', lib: 'Puits', role: 'exutoire', forme: 'puits', exu: 'PUITS', rappel: 'Un puits perdu (qui infiltre les eaux) se dessine en Puisard.', pivot: true});
/* autre destination (m125, décision D3) : étang, fossé… ; nom, ab, art, ep et cst dans p (destDe), réglés dans sa fiche (m127) ; dans la
   palette Équipements et le sélecteur « Type », après le puits (m127, D10) */
def('exutoire', {fam: 'exu', lib: 'Autre destination', g: 'f', role: 'exutoire', forme: 'exutoire', exu: 'X', pivot: true});
def('regard_pub', {fam: 'pub', lib: 'Regard public', role: 'passage', forme: 'regpub', regard: true});
def('test', {fam: 'ann', lib: 'Point de test', role: 'note', forme: 'test', pivot: true});
def('zone', {fam: 'ann', lib: 'Zone suspecte', g: 'f', role: 'note', forme: 'zone'});
/* familles des palettes et du sélecteur Type de la fiche ; m133 : « Autre appareil » et « Autre ouvrage EP » en dernier de la leur */
var FAMILLES = [
  {id: 'eu', lib: 'Appareils EU', court: 'EU', types: ['wc', 'lavabo', 'douche', 'baignoire', 'sdb', 'evier', 'cuisine', 'lavelinge', 'lavevaisselle', 'chaudiere', 'siphon_garage', 'attente', 'autre_eu']},
  {id: 'ep', lib: 'Ouvrages EP', court: 'EP', types: ['descente', 'grille', 'caniveau', 'siphon_sol', 'siphon_cour', 'drain', 'tropplein', 'autre_ep']},
  {id: 'reg', lib: 'Regards', court: 'Regards', types: ['regard', 'boite', 'te']},
  {id: 'equ', lib: 'Équipements et exutoires', court: 'Équip.', types: ['pr', 'clapet', 'fosse', 'jonction', 'puisard', 'infiltration', 'gargouille', 'milieu', 'puits', 'exutoire']},
  {id: 'pub', lib: 'Réseau public', court: 'Public', types: ['regard_pub']},
  {id: 'ann', lib: 'Annotations', court: 'Notes', types: ['test', 'zone']}
];
VC.RES = RES; VC.METH = METH; VC.TYPES = T; VC.FAMILLES = FAMILLES;
/* m154 (D22, S10 b) : types qu'on tourne, au disque de rotation du plan ou par les puces de 15° de la fiche. Les trois types orientés
   (oriente : caniveau, clapet, gargouille) et les symboles qui ne sont pas ronds (pivot : regard, boîte, grille, fosse, té, siphons, puits,
   destination, point de test). Un type « pivot » n'a pas d'angle à la pose : p.a n'existe que si on l'a tourné, et sans lui le symbole
   suit le plan. Ne tournent pas : les symboles ronds, l'infiltration au sol (type droit), la zone, les textes. */
function pivotant(t){ var ty = T[t] || {}; return !!(ty.oriente || ty.pivot); }
VC.pivotant = pivotant;
function defautsPt(t, m){
  var ty = T[t] || {}, p = {st: 'existant', obs: ''};
  if (ty.role === 'source'){ p.meth = []; p.niv = ''; }
  if (t === 'descente'){ p.visitable = ''; p.cote = ''; }
  if (ty.regard){ p.tampon = ''; p.cunette = ''; p.acces = ''; p.dim = ''; p.prof = ''; p.meth = []; }
  if (t === 'boite' || t === 'regard_pub') p.res = '';
  if (t === 'test'){ p.meth = []; p.resultat = ''; }
  if (t === 'zone') p.r = 1.5;
  if (ty.oriente) p.a = 0;
  /* autre appareil (m132) : sans nom, sans abréviation, sans ligne du formulaire choisie */
  if (ty.nomLibre){ p.nom = ''; p.ab = ''; p.row = ''; }
  /* autre destination (m125) : champs d'une destination sans nom ni jugement (destDe) ; m : modèle de la pose (m127, D10), ses cinq champs
     lus par destDe, rien d'autre (ni statut ni observation) ; sans effet sur un autre type */
  if (ty.exu && exuDe(ty.exu) && exuDe(ty.exu).dest) Object.assign(p, destDe(m ? {p: m} : null));
  return p;
}
function defautsLn(t, o){
  o = o || {};
  if (t === 'col') return {res: o.res || 'EU', gest: o.gest || 'D', diam: '', st: 'existant'};
  if (t === 'lim') return {st: 'existant'};
  if (t === 'esc') return {larg: '1,00', n: '4', cote: 'g', monte: 'fin', st: 'existant'};
  var p = {res: o.res || '', st: o.st || 'existant', diam: '', mat: '', pose: '', long: '', sens: 0, obs: ''};
  /* drain (m121) : seulement 'collecte' ou 'infiltration', sur un tronçon ; un tronçon sans drain garde exactement ses clés */
  if (t === 'tr' && sorteDrain(o.drain)) p.drain = o.drain;
  return p;
}
VC.defautsPt = defautsPt; VC.defautsLn = defautsLn;
VC.geo.escalier = escalier;
/* Valeurs d'un escalier neuf (outil « Escalier », m107 ; décision D7) : départ D et fin F posés à l'outil, lignes de référence du plan
   (VC.geo.lignesRef : seules sont retenues les lignes fermées et d'aire non nulle de bâti ou, depuis m139, de « Complément du fond » ;
   un complément ouvert, une limite de parcelle ne comptent pas), aides des deux points (« coin », « facade », autre ou rien). Un point
   calé au milieu d'un côté ou au pied d'une perpendiculaire (m112) sur une façade ou un trait de complément est posé sur le bâti :
   l'éditeur passe alors « facade » ; de même pour une intersection (m113) qui tombe sur l'un d'eux ; sur une limite de parcelle, sur le
   prolongement d'un côté ou à la rencontre de deux prolongements, il ne l'est pas. Largeur 1,00 m ; marches de 0,28 m environ : arrondi de L / 0,28, de 1 à 60 ; côté : celui dont le contour n'entre pas dans le bâti (centre
   du contour dans une ligne retenue), « g » si les deux côtés y entrent ou si aucun n'y entre. Depuis m139, pour le côté : un complément
   qui contient les deux centres entoure l'escalier (une limite redessinée, une terrasse autour de la maison) et ne compte pas, comme dans
   rejetAuSol (m118) ; le bâti du fond tranche d'abord : si un seul des deux centres est dans une ligne de bâti, l'autre côté est proposé,
   même s'il entre dans un complément. Montée vers le départ s'il est le seul bout posé sur le bâti, sinon vers la fin. Un bout est posé
   sur le bâti s'il a l'aide « coin » ou « facade », ou (m139) s'il est à ESC_POSE (1 cm) au plus du bord d'une ligne retenue, dedans ou
   dehors, même sans accrochage : une fin redressée le long d'une façade compte ; un complément qui entoure l'escalier compte ici, comme un
   bout accroché à ce trait. Rend p, en textes comme la fiche ; null si D et F sont invalides ou confondus.
   Départ posé par cotes (m108) : cotes = {O, w, facade}, facultatif. O est le coin d'origine (gardé pour mémoire, le calcul ne s'en sert
   pas) ; w, la direction de la convention 11.1 (le long : de O vers l'autre coin ; prolongement : de O vers le dehors du côté) ; facade :
   départ posé le long d'une façade ou d'un trait de complément (m115), entre ses deux coins, sans décalage. Côté : celui dont la largeur
   part à l'opposé du coin (nc·w > 0, nc : ccw(t) pour « g », cw(t) pour « d ») ; règle ci-dessus si l'escalier est presque parallèle à w
   (|nc·w| < 0,1) ou si ce côté entre dans une ligne retenue (un complément qui entoure l'escalier mis à part). Montée : facade tient
   lieu d'aide du départ (« facade » ou rien), sans la règle du centimètre pour le départ (la fin la garde), puis même règle. Sans cotes,
   ou si w est absent, nul ou non fini : comme avant.
   Fonction pure : une ligne invalide est sautée, sans exception. */
var ESC_POSE = 0.01; /* m : un bout d'escalier à cette distance ou moins du bord d'une ligne retenue y est posé (m139) */
function escalierDefauts(D, F, lignes, aideDepart, aideFin, cotes){
  var t = unite(D, F), L, n, bati, M = {}, dedans = {}, fond = {}, cote, w, k, dep;
  if (!t) return null;
  L = Math.hypot(F.x - D.x, F.y - D.y); if (!(L > GEO_EPS)) return null;
  n = Math.min(60, Math.max(1, Math.round(L / 0.28)));
  /* lignes retenues : bâti ou complément du fond (m139), fermés et d'aire non nulle */
  bati = (Array.isArray(lignes) ? lignes : []).filter(function(l){
    return !!l && (l.nat === 'bati' || l.nat === 'complement') && l.ferme === true && l.aire !== 0 && !!l.P && typeof l.P.length === 'number';
  });
  /* centre du contour de chaque côté */
  ['g', 'd'].forEach(function(c){
    var G = escalier(D, F, 1, n, c, 'fin'), Q = G ? G.contour : null;
    M[c] = Q ? {x: (Q[0].x + Q[1].x + Q[2].x + Q[3].x) / 4, y: (Q[0].y + Q[1].y + Q[2].y + Q[3].y) / 4} : null;
  });
  function dans(l, c){ return !!M[c] && dansPolygone(M[c], l.P) === true; }
  /* dedans : centre dans une ligne retenue, sauf un complément qui contient aussi l'autre centre (il entoure l'escalier : une limite
     redessinée, par exemple ; comme dans rejetAuSol, m118). fond : centre dans le bâti du fond */
  ['g', 'd'].forEach(function(c){
    dedans[c] = bati.some(function(l){ return dans(l, c) && !(l.nat === 'complement' && dans(l, c === 'g' ? 'd' : 'g')); });
    fond[c] = bati.some(function(l){ return l.nat === 'bati' && dans(l, c); });
  });
  function surBati(a){ return a === 'coin' || a === 'facade'; }
  /* bout posé sans accrochage (m139) : à ESC_POSE au plus du bord d'une ligne retenue, dedans ou dehors, un complément qui entoure
     l'escalier compris (comme un bout accroché à ce trait). distPolygone rend null si un sommet est invalide : la ligne est sautée */
  function pres(p){ return bati.some(function(l){ var r = distPolygone(p, l.P); return !!r && r.d <= ESC_POSE; }); }
  /* le bâti du fond tranche d'abord : si un seul centre y est, l'autre côté ; sinon, le côté hors des lignes retenues, « g » à défaut */
  cote = fond.g !== fond.d ? (fond.g ? 'd' : 'g') : dedans.g && !dedans.d ? 'd' : 'g';
  w = cotes && typeof cotes === 'object' ? unite({x: 0, y: 0}, cotes.w) : null;
  if (w){
    /* départ posé par cotes (m108) : k = ccw(t)·w ; la largeur part à l'opposé du coin d'origine, si ce côté reste hors du bâti (dedans :
       un complément qui entoure l'escalier n'y compte pas, m139) */
    k = -t.y * w.x + t.x * w.y;
    if (Math.abs(k) >= 0.1 && !dedans[k > 0 ? 'g' : 'd']) cote = k > 0 ? 'g' : 'd';
    aideDepart = cotes.facade === true ? 'facade' : null;
  }
  /* la distance n'est calculée que si l'aide ne suffit pas ; départ posé par cotes : facade seule (m108) */
  dep = surBati(aideDepart) || (!w && pres(D));
  return {larg: '1,00', n: String(n), cote: cote, monte: dep && !(surBati(aideFin) || pres(F)) ? 'depart' : 'fin', st: 'existant'};
}
VC.geo.escalierDefauts = escalierDefauts;
/* Tracés : canalisation (tronçon, collecteur), complément du fond (trait, escalier) ; un tracé d'un autre type (croquis d'une version plus
   récente) n'est ni l'un ni l'autre : il est dessiné comme un trait neutre et gardé tel quel. */
function estCanalisation(t){ return t === 'tr' || t === 'col'; }
function estComplement(t){ return t === 'lim' || t === 'esc'; }
/* ordre du dessin des tracés : complément, escalier et tracé inconnu dessous, puis collecteur, puis tronçon */
function rangTrace(t){ return t === 'col' ? 1 : t === 'tr' ? 2 : 0; }
/* Drains (m121) : un drain est un tronçon qui porte p.drain, 'collecte' (il recueille l'eau du sol) ou 'infiltration' (il la disperse dans
   le sol) ; toute autre valeur est ignorée. sorteDrain : la valeur si elle est l'une des deux, sinon '' ; drainDe : celle d'un élément. */
function sorteDrain(v){ return v === 'collecte' || v === 'infiltration' ? v : ''; }
function drainDe(e){ return e && e.k === 'ln' && e.t === 'tr' && e.p ? sorteDrain(e.p.drain) : ''; }
/* drain de collecte compté comme une source (m123) : il recueille l'eau du sol, comme un point « Drain ». Il faut au moins deux sommets et
   aucun point « Drain » sur un de ses sommets : sinon, c'est ce point qui compte, et lui seul (pas de double compte). objs : objets actifs
   par id */
function drainSource(l, objs){ return drainDe(l) === 'collecte' && l.v.length >= 2 && !l.v.some(function(v){ return v.a && objs[v.a] && objs[v.a].t === 'drain'; }); }
/* source de l'analyse lue comme un objet : l'objet lui-même, ou, pour un drain de collecte compté (résultat rangé sous l'id de son tracé), un
   point « Drain » qui porte les propriétés du tracé (méthodes, observation) ; null sinon */
function srcObj(an, id){ var o = an.objs[id], l = !o && an.lignes[id]; return o || (l ? {id: id, t: 'drain', p: l.p} : null); }
VC.srcObj = srcObj;
/* nom d'un tracé dans les messages et la fiche de l'éditeur ; p (facultatif) : ses propriétés, pour le nom d'un drain */
function nomTrace(t, p){
  var d = t === 'tr' && p ? sorteDrain(p.drain) : '';
  return d === 'collecte' ? 'Drain' : d === 'infiltration' ? 'Drain d\'infiltration' : t === 'col' ? 'Collecteur' : t === 'lim' ? 'Trait' : t === 'esc' ? 'Escalier' : 'Tronçon';
}
VC.drainDe = drainDe; VC.nomTrace = nomTrace;
/* géométrie d'un escalier (deux sommets) : VC.geo.escalier, ou null (valeurs illisibles : rien n'est dessiné) */
function geoEscalier(e, idx){
  var P = lignePts(e, idx || {}), p = e.p || {};
  return P.length === 2 ? escalier(P[0], P[1], p.larg, p.n, p.cote, p.monte) : null;
}
/* points qui comptent pour l'emprise d'un tracé : les quatre coins d'un escalier, sinon ses sommets */
function coinsTrace(e, idx){
  var G = e.t === 'esc' ? geoEscalier(e, idx) : null;
  return G ? G.contour : lignePts(e, idx || {});
}
/* segments [a, b] d'un tracé tels qu'ils sont dessinés : contour, marches, flèche et pointe d'un escalier ; sinon ceux de la ligne */
function segmentsTrace(e, idx){
  var G = e.t === 'esc' ? geoEscalier(e, idx) : null, P, r = [], i;
  if (G){
    for (i = 0; i < 4; i++) r.push([G.contour[i], G.contour[(i + 1) % 4]]);
    return r.concat(G.marches, [G.fleche, [G.fleche[1], G.pointe[0]], [G.fleche[1], G.pointe[1]]]);
  }
  P = lignePts(e, idx || {});
  for (i = 1; i < P.length; i++) r.push([P[i - 1], P[i]]);
  return r;
}

/* ---------- Document ---------- */
function nouveauDoc(o){
  o = o || {};
  return {format: 'vede-croquis', v: 1, id: uid(), nom: o.nom || 'Croquis', numero: o.numero || '', adresse: o.adresse || '', commune: o.commune || '',
    date: o.date || new Date().toISOString().slice(0, 10), technicien: o.technicien || '', fondId: o.fondId || null, reseauId: o.reseauId || null,
    origine: o.origine || {x: 0, y: 0}, u: o.u || 1, rot: 0, echelle: 0, vue: null, gest: {EU: 'D', EP: 'D', UN: 'D'},
    el: [], decisions: {}, ordre: [], anomManu: [], cree: nowISO(), modifie: nowISO(), rev: 0};
}
VC.nouveauDoc = nouveauDoc;
function indexDoc(doc){ var m = {}; doc.el.forEach(function(e){ m[e.id] = e; }); return m; }
/* Position d'un sommet : celle de l'objet auquel il est attaché */
function vpos(v, idx){ var o = v.a && idx[v.a]; return o && o.k === 'pt' ? {x: o.x, y: o.y} : {x: v.x, y: v.y}; }
function lignePts(l, idx){ return l.v.map(function(v){ return vpos(v, idx); }); }
function longueur(pts){ var s = 0; for (var i = 1; i < pts.length; i++) s += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); return s; }
function actif(e, mode){ var st = e.p && e.p.st; if (mode === 'avp') return st !== 'supprimer'; return st !== 'projet'; }
VC.vpos = vpos; VC.lignePts = lignePts; VC.longueur = longueur; VC.indexDoc = indexDoc;

/* ---------- Déduction du réseau, anomalies, contrôles ----------
   Graphe : nœuds = objets ponctuels actifs, extrémités libres des tronçons (x:ligne:i) et un nœud terminal par collecteur (C:ligne) et
   par drain d'infiltration (D:ligne).
   Une pièce relie deux sommets attachés successifs d'un tronçon. Exutoires (terminaux) : collecteur, drain d'infiltration, puisard,
   gargouille, milieu naturel, boîte de branchement dont le réseau est indiqué. Tout autre objet est traversé. Un tronçon orienté (p.sens)
   ne se remonte pas. */
function analyser(doc, mode){
  mode = mode || 'edl';
  var idx = indexDoc(doc), objs = {}, lignes = {}, adj = {}, pieces = [];
  doc.el.forEach(function(e){ if (!actif(e, mode)) return; if (e.k === 'pt' && T[e.t]) objs[e.id] = e; else if (e.k === 'ln' && (e.t === 'tr' || e.t === 'col')) lignes[e.id] = e; });
  /* autres destinations (m125, décision D5) : clé du rejet de chaque objet (terminal) ; an.exu : clé → champs (destDe) du premier objet de
     cette clé dans l'ordre des identifiants, pas du dessin. La table n'existe que si le plan porte une destination : un ancien croquis ne
     reçoit aucune clé nouvelle. m151 (D19) : une destination nommée comme un puits (nomPuits 'puits' ; fichier fait à la main, la fiche
     refuse ce nom) se juge comme l'objet Puits : clé PUITS, sans entrée dans an.exu ; ni son jugement ni sa case n'y entrent, l'objet ne
     change pas. Un puits perdu garde le jugement de sa fiche */
  var cleX = {}, exuX = null;
  Object.keys(objs).sort().forEach(function(id){
    var o = objs[id], x = exuDe(T[o.t].exu); if (!T[o.t].exu || !x || !x.dest) return;
    var d = destDe(o), k;
    if (nomPuits(d.nom) === 'puits'){ cleX[id] = 'PUITS'; return; }
    k = cleDest(codeExu(T[o.t].exu), d); cleX[id] = k;
    if (!exuX) exuX = {}; if (!Object.prototype.hasOwnProperty.call(exuX, k)) exuX[k] = d;
  });
  function lier(n, p){ (adj[n] = adj[n] || []).push(p); }
  /* pièces d'un nœud, sans les liens du drain de collecte qu'on analyse (m123 : ils ne sont pas des tuyaux) */
  function nbPieces(n){ return (adj[n] || []).filter(function(p){ return !p.virt; }).length; }
  /* sommet posé sur un objet absent de ce plan (sur l'avant-projet un ouvrage « À supprimer », sur l'état des lieux un ouvrage « Projet » :
     fosse, regard, boîte…) : il relie encore les tuyaux qui y restent (raccordement direct), qu'ils y finissent ou le traversent, et le
     collecteur qui le porte, sans compter comme ouvrage ; celui qui y finit seul n'a pas d'exutoire */
  function noeud(l, i){ var v = l.v[i], o = v.a && idx[v.a]; if (o && objs[v.a]) return v.a; if (o && o.k === 'pt' && !actif(o, mode)) return 'h:' + v.a; return 'x:' + l.id + ':' + i; }
  /* un objet absent de ce plan qui ne tient qu'un sommet intermédiaire d'un seul tuyau le laisse d'un seul tenant (pas de nœud en plus : les
     plus courts chemins ne changent pas) ; il fait un nœud là où finit un tuyau ou là où il tient plusieurs tuyaux */
  var tenuPar = {}; Object.keys(lignes).forEach(function(id){ lignes[id].v.forEach(function(v){ if (v.a) (tenuPar[v.a] = tenuPar[v.a] || {})[id] = true; }); });
  /* de même, un raccord qui ne tient qu'un sommet intermédiaire d'un seul tuyau de ce plan (raccord posé par l'outil Projet au milieu d'un
     tuyau existant, sur l'état des lieux ; branche « À supprimer » partie du milieu d'un tuyau, sur l'avant-projet ; raccord posé à la main) :
     une pièce de plus sur ce chemin changerait les plus courts chemins (tuyaux parallèles, by-pass), donc le réseau présumé et la boîte */
  var prises = {}; Object.keys(lignes).forEach(function(id){ lignes[id].v.forEach(function(v){ if (v.a) prises[v.a] = (prises[v.a] || 0) + 1; }); });
  function raccordDePassage(l, i){ var o = objs[l.v[i].a]; return l.t === 'tr' && o.t === 'jonction' && i > 0 && i < l.v.length - 1 && prises[o.id] === 1; }
  Object.keys(lignes).forEach(function(id){
    var l = lignes[id], att = [];
    l.v.forEach(function(v, i){ if (v.a && ((objs[v.a] && !raccordDePassage(l, i)) || (noeud(l, i).indexOf('h:') === 0 && (i === 0 || i === l.v.length - 1 || Object.keys(tenuPar[v.a]).length > 1)))) att.push(i); });
    if (l.t === 'col'){ att.forEach(function(i){ var p = {id: id + ':c' + i, l: l, a: noeud(l, i), b: 'C:' + id, col: true, i0: i, i1: i, sens: 0}; lier(p.a, p); lier(p.b, p); }); return; }
    if (l.v.length < 2) return;
    /* drain d'infiltration (m122) : exutoire linéaire, comme le collecteur ; chaque sommet tenu mène au nœud terminal 'D:<id>' ; ses
       segments ne sont pas des pièces et ses bouts libres ne sont pas des nœuds (aucun exutoire n'est attendu après lui). Comme celles du
       collecteur (col), ces pièces ne sont pas des tuyaux : leur réseau ne compte pas. Ses sommets tenus se suivent aussi par des liens de
       même sorte : ce qu'il tient (puits, boîte, puisard) et un tuyau qui part d'un de ses sommets restent vus de toute source qui
       l'atteint, par n'importe quel sommet. Ces liens (lien) n'ont pas de sens : l'analyse ne lit pas son p.sens. Ce qu'une source n'atteint que
       par eux est au-delà du drain (m129, Q7 a) : elle disperse dans le sol, et chaque exutoire ainsi atteint compte avec son jugement ; elle
       n'est « multiple » que si elle atteint un autre exutoire avant le drain. Un exutoire tenu n'est pas traversé : un lien le saute aussi,
       vers le sommet tenu suivant (et ainsi de suite), sinon il cacherait ce que le drain tient plus loin (une boîte EP devant un puits).
       Un ouvrage traversé (regard, fosse, raccord) n'est pas sauté : il garde sa place sur le chemin de l'eau */
    if (drainDe(l) === 'infiltration'){
      att.forEach(function(i){ var p = {id: id + ':d' + i, l: l, a: noeud(l, i), b: 'D:' + id, col: true, i0: i, i1: i, sens: 0}; lier(p.a, p); lier(p.b, p); });
      for (var k = 0; k + 1 < att.length; k++){
        for (var m = k + 1; m < att.length && (m === k + 1 || terminal(noeud(l, att[m - 1]))); m++){
          var q = {id: id + ':e' + att[k] + (m > k + 1 ? '-' + att[m] : ''), l: l, a: noeud(l, att[k]), b: noeud(l, att[m]), col: true, lien: true, i0: att[k], i1: att[m], sens: 0};
          lier(q.a, q); lier(q.b, q);
        }
      }
      return;
    }
    var b = att.slice(); if (b[0] !== 0) b.unshift(0); if (b[b.length - 1] !== l.v.length - 1) b.push(l.v.length - 1);
    for (var k = 0; k + 1 < b.length; k++){
      var p = {id: id + ':' + b[k], l: l, a: noeud(l, b[k]), b: noeud(l, b[k + 1]), i0: b[k], i1: b[k + 1], sens: l.p.sens === 1 || l.p.sens === -1 ? l.p.sens : 0};
      pieces.push(p); lier(p.a, p); lier(p.b, p);
    }
  });
  function terminal(n){
    if (n.indexOf('C:') === 0){ var l = lignes[n.slice(2)]; return l ? {res: RES[l.p.res] ? l.p.res : 'EU', gest: l.p.gest || 'D', via: 'collecteur', id: l.id, col: true} : null; }
    /* drain d'infiltration (m122) : rejet « dispersion dans le sol », quel que soit p.res */
    if (n.indexOf('D:') === 0){ var ld = lignes[n.slice(2)]; return ld ? {res: 'DISP', via: 'drain', id: ld.id} : null; }
    var o = objs[n], ty = o && T[o.t]; if (!ty) return null;
    if (ty.exu) return {res: cleX[o.id] || ty.exu, via: o.t, id: o.id};
    if (ty.boite && /^(EU|EP|UN)$/.test(o.p.res || '')) return {res: o.p.res, via: 'boite', id: o.id, boite: true};
    return null;
  }
  /* Parcours en largeur : les départs terminaux sont atteints sans être traversés, sauf o.traverserDepart ; o.terminal remplace la règle des exutoires ;
     o.sauf : nœuds à ne pas atteindre ; o.sansLiens : sans les liens entre les sommets d'un drain d'infiltration (m129).
     o.traverserInf (m145, D11) : un puisard (INF) ou une infiltration au sol (SOL) atteint est compté, puis la marche continue par ses autres
     tuyaux (son trop-plein), dans leur sens ; les autres exutoires restent des arrêts. Garde-fou : depuis un tel ouvrage traversé, un
     tuyau sans sens n'est pas pris s'il est d'un drain de collecte compté, ou si l'eau d'un appareil peut arriver par lui (arriveeVers) ;
     un tuyau orienté qui en part l'est toujours, et un lien du drain d'infiltration qui tient l'ouvrage aussi (m129 : son sens n'est pas lu).
     Les parents gardés permettent de suivre le chemin de l'eau jusqu'à chaque exutoire atteint, sans les branches voisines. m156 (AC1) :
     avec o.traverserInf, preds garde aussi, pour chaque nœud atteint, tous les nœuds d'où la marche l'atteint par un plus court chemin
     (graphe des plus courts chemins de ce parcours, tel qu'il a marché : sens, garde-fou, liens du drain, exutoires non traversés) ;
     sans elle, preds est null */
  function parcours(departs, o){
    o = o || {}; var estTerm = o.terminal || terminal;
    var vus = {}, parent = {}, dist = {}, file = [], term = [], tvus = {}, pcs = {}, trav = {}, preds = o.traverserInf ? {} : null;
    departs.forEach(function(d){
      if (vus[d]) return; vus[d] = true; parent[d] = null; dist[d] = 0;
      var t = !o.traverserDepart && estTerm(d);
      if (t){ tvus[d] = true; term.push(Object.assign({noeud: d, dist: 0}, t)); } else file.push(d);
    });
    while (file.length){
      var n = file.shift(), tp = trav[n];
      (adj[n] || []).forEach(function(p){
        if (o.sansLiens && p.lien) return;
        var autre = p.a === n ? p.b : p.a;
        if (p.sens === 1 && p.b === n && p.a !== n) return;
        if (p.sens === -1 && p.a === n && p.b !== n) return;
        if (tp && !p.sens && !p.lien && (srcs.indexOf(p.l.id) >= 0 || arriveeVers(autre, n))) return;
        pcs[p.id] = p;
        if (preds && !(o.sauf && o.sauf[autre]) && (!vus[autre] || dist[autre] === dist[n] + 1)){ var pq = preds[autre] || (preds[autre] = []); if (pq.indexOf(n) < 0) pq.push(n); }
        if (vus[autre] || (o.sauf && o.sauf[autre])) return;
        vus[autre] = true; parent[autre] = {n: n, p: p}; dist[autre] = dist[n] + 1;
        var t = estTerm(autre);
        if (t){ if (!tvus[autre]){ tvus[autre] = true; term.push(Object.assign({noeud: autre, dist: dist[autre]}, t)); }
          if (!o.traverserInf || !/^(INF|SOL)$/.test(t.res)) return; trav[autre] = true; }
        file.push(autre);
      });
    }
    return {term: term, pieces: pcs, parent: parent, vus: vus, dist: dist, preds: preds};
  }
  /* m145 (D11) : l'eau d'un appareil peut-elle arriver au nœud k (puisard ou infiltration au sol traversé) par son voisin u ? Marche à
     rebours depuis u par les pièces où l'eau peut venir vers chaque nœud (sans sens, ou orientées vers lui), sans repasser par k, sans
     traverser d'exutoire autre qu'un puisard ou une infiltration au sol (l'eau d'un appareil passe par eux, comme le trop-plein) et sans
     les liens d'un drain d'infiltration : oui si elle trouve une source (objet de rôle « source », point « Drain » compris) ou une pièce
     d'un drain de collecte compté */
  function arriveeVers(u, k){
    if (u === k) return false;
    var vus = {}, file = [u]; vus[u] = vus[k] = true;
    while (file.length){
      var n = file.shift(), o = objs[n];
      if (o && T[o.t].role === 'source') return true;
      var tn = terminal(n); if (tn && !/^(INF|SOL)$/.test(tn.res)) continue;
      if ((adj[n] || []).some(function(p){
        if (p.lien) return false;
        if (p.sens === 1 && p.a === n && p.b !== n) return false;
        if (p.sens === -1 && p.b === n && p.a !== n) return false;
        if (srcs.indexOf(p.l.id) >= 0) return true;
        var v = p.a === n ? p.b : p.a; if (!vus[v]){ vus[v] = true; file.push(v); }
        return false;
      })) return true;
    }
    return false;
  }
  /* Graphe des plus courts chemins d'un parcours r depuis s : prédécesseurs de chaque nœud atteint (un exutoire n'est pas traversé, un
     tronçon orienté ne se remonte pas). Contrairement au chemin gardé par le parcours (le premier trouvé), il ne dépend pas de l'ordre du
     dessin quand plusieurs chemins ont la même longueur (tuyaux parallèles, by-pass). inf (m165) : pour un parcours fait avec traverserInf,
     un puisard ou une infiltration au sol est traversé ; le garde-fou de ce parcours (tuyau sans sens qui part de l'ouvrage) n'est pas
     appliqué, sans effet sur la couleur : un tel tuyau atteint l'ouvrage, il sort de la règle de m165 (boucle des pièces) */
  function predsDe(r, s, inf){
    var pr = {};
    Object.keys(r.vus).forEach(function(v){
      if (v === s) return;
      (adj[v] || []).forEach(function(p){
        var u = p.a === v ? p.b : p.a; if (u === v || !r.vus[u] || r.dist[u] + 1 !== r.dist[v]) return;
        var tu = u !== s && terminal(u); if (tu && !(inf && /^(INF|SOL)$/.test(tu.res))) return;
        if (p.sens === 1 && p.a !== u) return;
        if (p.sens === -1 && p.b !== u) return;
        (pr[v] = pr[v] || []).push({n: u, p: p});
      });
    });
    return pr;
  }
  /* m165 : note dans vu les pièces de tuyau (ni d'un collecteur ou d'un drain, ni virtuelles) des plus courts chemins de pr qui mènent à t */
  function remonter(pr, t, vu){
    var vn = {}, fd = [t]; vn[t] = true;
    while (fd.length) (pr[fd.shift()] || []).forEach(function(w){ if (!w.p.col && !w.p.virt) vu[w.p.id] = true; if (!vn[w.n]){ vn[w.n] = true; fd.push(w.n); } });
  }
  /* m165 : pièces des plus courts chemins du bout aval du tuyau orienté p jusqu'à chaque drain d'infiltration qu'il atteint (une fois
     par analyse ; les pièces virtuelles d'un drain de collecte ne se prennent pas à rebours) */
  var avalP = {};
  function avalDrain(p){
    if (Object.prototype.hasOwnProperty.call(avalP, p.id)) return avalP[p.id];
    var b = p.sens === 1 ? p.b : p.a, rb = parcours([b]), gb = predsDe(rb, b), vu = {};
    rb.term.forEach(function(t){ if (t.via === 'drain') remonter(gb, t.noeud, vu); });
    return (avalP[p.id] = Object.keys(vu));
  }
  /* boîte sur chaque plus court chemin de la source s jusqu'à l'exutoire t (ou l'exutoire est la boîte) ; null sinon */
  function boiteSur(pr, s, t){
    var ot = objs[t]; if (ot && T[ot.t].boite) return t;
    var vus = {}, file = [t], bt = []; vus[t] = true;
    while (file.length){ var v = file.shift(); (pr[v] || []).forEach(function(q){ var u = q.n; if (vus[u]) return; vus[u] = true; var ou = objs[u]; if (ou && T[ou.t].boite){ bt.push(u); return; } file.push(u); }); }
    return vus[s] || !bt.length ? null : bt.sort()[0];
  }
  /* le nœud b est sur chaque plus court chemin de s jusqu'à e */
  function domineDag(pr, s, b, e){ if (b === e) return true; var vus = {}, file = [e]; vus[e] = true; while (file.length){ var v = file.shift(); if (v === s) return false; (pr[v] || []).forEach(function(q){ if (q.n === b || vus[q.n]) return; vus[q.n] = true; file.push(q.n); }); } return true; }
  function indiqueRes(p){ return !p.col && /^(EU|EP|UN)$/.test(p.l.p.res || ''); }
  /* extrémité libre e vue de la source s : pièces indiquées les plus proches d'elle sur les plus courts chemins (S, au même rang) */
  function versExtremite(pr, s, e){
    var S = [], niv = [e], vus = {}; vus[e] = true;
    while (niv.length && !S.length){ var nx = [];
      niv.forEach(function(v){ (pr[v] || []).forEach(function(q){ if (indiqueRes(q.p)){ if (S.indexOf(q.p) < 0) S.push(q.p); } else if (q.n !== s && !vus[q.n]){ vus[q.n] = true; nx.push(q.n); } }); });
      niv = nx; }
    return {nodes: [e], S: S, pr: pr, s: s};
  }
  /* une extrémité peut être une arrivée si son tuyau n'est pas celui de l'appareil et si, en remontant depuis elle par des pièces non
     orientées (l'eau y va vers l'extrémité), un nœud réunit trois pièces ou plus avant la source */
  function arriveePossible(ch){
    var pr = ch.pr, s = ch.s, e = ch.nodes[0], q0 = (pr[e] || [])[0], arr = false;
    if (!q0 || q0.p.l.v.some(function(w){ return w.a === s; })) return false;
    var vus = {}, file = [e]; vus[e] = true;
    while (file.length && !arr){ var v = file.shift(); (pr[v] || []).forEach(function(q){ if (arr || q.p.sens) return; var u = q.n; if (u === s) return; if (nbPieces(u) >= 3){ arr = true; return; } if (!vus[u]){ vus[u] = true; file.push(u); } }); }
    return arr;
  }
  /* extrémités libres (bouts) qu'un plus court chemin de la source atteint par la pièce p : celles en aval de son nœud aval */
  function boutsSous(r, pr, p, memo, bouts){
    if (!memo.sc){ memo.sc = {}; Object.keys(pr).forEach(function(v){ pr[v].forEach(function(q){ (memo.sc[q.n] = memo.sc[q.n] || []).push(v); }); }); }
    if (memo[p.id]) return memo[p.id];
    var v0 = r.dist[p.a] > r.dist[p.b] ? p.a : p.b, vus = {}, file = [v0], out = []; vus[v0] = true;
    while (file.length){ var n = file.shift(); if (bouts[n]) out.push(bouts[n]); (memo.sc[n] || []).forEach(function(w){ if (!vus[w]){ vus[w] = true; file.push(w); } }); }
    return (memo[p.id] = out);
  }
  /* extrémités libres atteintes par la source id et leur réseau : sur tous les plus courts chemins de la source, chaque pièce indiquée la
     plus proche de l'extrémité lui donne son réseau si elle est aussi parmi les plus proches de chaque autre extrémité qu'un de ces chemins
     atteint par elle ; des réseaux différents au même rang (tuyaux parallèles, chemins de même longueur indiqués autrement) : l'extrémité
     porte le réseau des autres s'il en fait partie (les réseaux réunis y sont alors signalés), sinon le premier des siens */
  function libresDe(r, pr, id){
    var versLibres = [];
    Object.keys(r.vus).sort().forEach(function(nd){ if (boutLibre(nd)) versLibres.push(versExtremite(pr, id, nd)); });
    var bouts = {}, memo = {}; versLibres.forEach(function(ch){ bouts[ch.nodes[0]] = ch; });
    versLibres.forEach(function(ch){ ch.nets = [];
      ch.S.forEach(function(p){ if (ch.nets.indexOf(p.l.p.res) < 0 && boutsSous(r, pr, p, memo, bouts).every(function(c2){ return c2.S.indexOf(p) >= 0; })) ch.nets.push(p.l.p.res); });
      ch.res = ch.nets.length === 1 ? ch.nets[0] : null; });
    var ex0 = {}; versLibres.forEach(function(ch){ if (ch.res) ex0[ch.res] = true; }); var exl0 = Object.keys(ex0);
    versLibres.forEach(function(ch){ if (ch.nets.length < 2) return; var ns = ['EU', 'EP', 'UN'].filter(function(k){ return ch.nets.indexOf(k) >= 0; }); ch.res = exl0.length === 1 && ns.indexOf(exl0[0]) >= 0 ? exl0[0] : ns[0]; });
    return versLibres;
  }
  /* fosse septique comptée pour la source id (règle du 6 novembre 2026 : une fosse hors fonction grâce à un by-pass ne donne pas d'anomalie) :
     une fosse compte quand l'eau ne peut l'éviter vers aucune des cibles (exutoires dessinés, ou extrémités libres qui portent le réseau
     présumé) : elle est sur tout chemin jusqu'à chacune ; sinon, quand l'eau ne peut éviter toutes les fosses à la fois (fosses en
     parallèle), une fosse d'un chemin qui en traverse le moins compte (fossesMoins). La plus éloignée de la source d'abord, à égalité dans un ordre fixe : le résultat
     ne dépend pas de l'ordre du dessin. Une fosse sur tout chemin est sur tout plus court chemin : seules celles-là sont vérifiées (nombres
     de plus courts chemins, modulo deux nombres premiers), une traversée chacune */
  /* fosses d'un chemin de la source id vers l'une des cibles qui en traverse le moins (au moins une) : parcours 0-1 depuis la source (une
     fosse atteinte coûte 1), puis depuis les cibles en remontant ; une fosse en est quand les deux coûts, elle comptée une fois, font le
     minimum. Mêmes règles que parcours : un exutoire n'est pas traversé, un tronçon orienté ne se remonte pas */
  function fossesMoins(id, cibles){
    var estF = function(n){ var ob = objs[n]; return !!(ob && T[ob.t].fosse); };
    function cout(depart, suivants){
      var c = {}, file = []; depart.forEach(function(n){ if (c[n] === undefined){ c[n] = estF(n) ? 1 : 0; file.push(n); } });
      while (file.length){ var n = file.shift();
        suivants(n).forEach(function(u){ var k = c[n] + (estF(u) ? 1 : 0); if (c[u] === undefined || k < c[u]){ c[u] = k; if (estF(u)) file.push(u); else file.unshift(u); } }); }
      return c;
    }
    var cf = cout([id], function(n){ if (n !== id && terminal(n)) return [];
      return (adj[n] || []).filter(function(p){ return !(p.sens === 1 && p.b === n && p.a !== n) && !(p.sens === -1 && p.a === n && p.b !== n); }).map(function(p){ return p.a === n ? p.b : p.a; }); });
    var kmin = Infinity; cibles.forEach(function(t){ if (cf[t] !== undefined && cf[t] < kmin) kmin = cf[t]; });
    if (!(kmin >= 1 && kmin < Infinity)) return [];
    var cb = cout(cibles.filter(function(t){ return cf[t] !== undefined; }), function(v){
      return (adj[v] || []).filter(function(p){ var u = p.a === v ? p.b : p.a;
        return u !== v && cf[u] !== undefined && !(u !== id && terminal(u)) && !(p.sens === 1 && p.a !== u) && !(p.sens === -1 && p.b !== u); })
        .map(function(p){ return p.a === v ? p.b : p.a; }); });
    return Object.keys(objs).filter(function(f){ return estF(f) && cf[f] !== undefined && cb[f] !== undefined && cf[f] + cb[f] - 1 === kmin; }).sort();
  }
  function fosseDe(id, r, pr, cibles){
    var tf = Object.keys(objs).filter(function(n){ return T[objs[n].t].fosse && r.vus[n]; }).sort(); if (!tf.length || !cibles.length) return null;
    var M = [1000003, 999983], ordre = Object.keys(r.vus).sort(function(a, b){ return r.dist[a] - r.dist[b]; }), av = {};
    ordre.forEach(function(v){ var c = v === id ? [1, 1] : [0, 0]; (pr[v] || []).forEach(function(q){ var d = av[q.n]; if (d){ c[0] = (c[0] + d[0]) % M[0]; c[1] = (c[1] + d[1]) % M[1]; } }); av[v] = c; });
    var surTous = {}; tf.forEach(function(f){ surTous[f] = true; });
    cibles.forEach(function(t){
      var bw = {}; bw[t] = [1, 1];
      for (var k = ordre.length - 1; k >= 0; k--){ var v = ordre[k], b = bw[v]; if (!b) continue; (pr[v] || []).forEach(function(q){ var c = bw[q.n] || (bw[q.n] = [0, 0]); c[0] = (c[0] + b[0]) % M[0]; c[1] = (c[1] + b[1]) % M[1]; }); }
      tf.forEach(function(f){ var a = av[f], b = bw[f], z = av[t];
        if (!(a && b && z && (a[0] * b[0]) % M[0] === z[0] && (a[1] * b[1]) % M[1] === z[1])) surTous[f] = false; });
    });
    var ev = {}, evitee = function(f){ if (!ev[f]){ var sf = {}; sf[f] = true; ev[f] = parcours([id], {sauf: sf}).vus; } return ev[f]; };
    var ok = tf.filter(function(f){ return surTous[f] && cibles.every(function(n){ return !evitee(f)[n]; }); });
    /* fosses en parallèle : l'eau ne peut les éviter toutes à la fois ; une fosse en aval contournée par son by-pass, ou la seconde fosse
       d'une branche quand une autre branche n'en traverse qu'une, n'en est pas */
    if (!ok.length) ok = fossesMoins(id, cibles);
    ok.sort(function(a, b){ return (r.dist[b] - r.dist[a]) || (a < b ? -1 : a > b ? 1 : 0); });
    return ok[0] || null;
  }
  /* Gestionnaire et cohérence des boîtes au réseau indiqué : collecteurs atteints au-delà de la boîte */
  /* le collecteur le plus proche de la boîte, en traversant les autres boîtes (boîte intérieure puis boîte en limite) ; le nœud 'D:' d'un
     drain d'infiltration (m122) n'est pas traversé, comme un exutoire dessiné (il raccourcirait les chemins d'un sommet à l'autre) ; ses
     sommets tenus se suivent par ses liens, comme ceux d'un tuyau */
  function terminalCollecteur(n){ if (n.indexOf('C:') === 0 || n.indexOf('D:') === 0) return terminal(n); var ob = objs[n], tt = ob && T[ob.t]; return tt && tt.exu ? terminal(n) : null; }
  var boites = {};
  Object.keys(objs).forEach(function(id){
    var o = objs[id]; if (!T[o.t].boite || !terminal(id)) return;
    var r = parcours([id], {traverserDepart: true, terminal: terminalCollecteur}), cols = r.term.filter(function(t){ return t.col; }), mn = Infinity;
    cols.forEach(function(t){ if (t.dist < mn) mn = t.dist; });
    cols = cols.filter(function(t){ return t.dist === mn; }).sort(function(a, b){ return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; });
    boites[id] = {cols: cols, gest: cols.length ? cols[0].gest : null};
  });
  function gestDe(t){ if (t.col) return t.gest; if (t.boite && boites[t.id] && boites[t.id].gest) return boites[t.id].gest; return (doc.gest && doc.gest[t.res]) || 'D'; }
  /* extrémité libre d'un tracé : sommet sans objet ; aussi un raccord du dessin qui ne relie que lui : sur l'état des lieux quand ses autres
     tracés sont projetés (tuyau projeté parti de l'extrémité d'un tuyau existant ; sans eux, ce raccord n'existerait pas), et sur les deux
     plans quand il n'a plus d'autre tracé (gardé par une anomalie notée sur lui) : une anomalie ne change pas l'analyse. Un raccord posé à la
     main reste un nœud. De même un point de test ou une zone suspecte (croquis d'avant) au bout d'un seul tuyau : une annotation ne change
     pas l'analyse ; entre deux tuyaux, il les relie. Sur l'avant-projet, le tuyau à supprimer d'un raccord n'en fait pas une extrémité libre : la branche qui
     y reste n'a plus d'exutoire après travaux */
  /* sens de l'eau de chaque pièce que l'eau d'une source parcourt sûrement : celles que ses plus courts chemins vers chacune de ses cibles
     empruntent toutes ; +1 dans le sens du tracé, -1 à l'inverse, 0 si deux sources la parcourent en sens contraires. Une pièce qui ne mène
     qu'à certaines cibles n'en a pas : l'eau peut aller ailleurs (bout libre qui peut être une arrivée, tuyau après une boîte au réseau
     indiqué, queue au-delà d'un raccord, trop-plein d'un puisard) ; le sens y vient du tracé indiqué ou de la distance aux exutoires */
  var sensSource = {};
  function noterSens(pr, cibles){
    var compte = {}, sg = {}, nc = 0;
    cibles.forEach(function(n, i){
      if (cibles.indexOf(n) !== i) return; nc++;
      var vers = {}, vu = {}, file = [n]; vers[n] = true;
      while (file.length){ var v = file.shift(); (pr[v] || []).forEach(function(q){ if (!vu[q.p.id]){ vu[q.p.id] = true; compte[q.p.id] = (compte[q.p.id] || 0) + 1; sg[q.p.id] = q.p.a === q.n ? 1 : -1; } if (!vers[q.n]){ vers[q.n] = true; file.push(q.n); } }); }
    });
    Object.keys(compte).forEach(function(id){ if (compte[id] !== nc) return; var o = sensSource[id]; sensSource[id] = o == null || o === sg[id] ? sg[id] : 0; });
  }
  var lieHorsPlan = {}, lignesDe = {};
  doc.el.forEach(function(e){ if (e.k === 'ln') e.v.forEach(function(v){ if (!v.a) return; if (e.t === 'tr' || e.t === 'col') (lignesDe[v.a] = lignesDe[v.a] || {})[e.id] = true; if (mode !== 'avp' && !actif(e, mode)) lieHorsPlan[v.a] = true; }); });
  /* sur l'état des lieux, un tuyau existant qui finit seul sur un ouvrage « Projet » a une extrémité libre (l'ouvrage n'existe pas encore),
     sauf sur un appareil « Projet » (son attente est une arrivée, pas une sortie) ; sur l'avant-projet, celui qui finit seul sur un ouvrage
     « À supprimer » n'a plus d'exutoire */
  function boutLibre(nd){ if (nd.indexOf('x:') === 0) return true; if (nd.indexOf('h:') === 0){ var oh = idx[nd.slice(2)]; return mode !== 'avp' && nbPieces(nd) === 1 && !(oh && T[oh.t] && T[oh.t].role === 'source'); } var ob = objs[nd]; return !!ob && (ob.t === 'jonction' && jonctionAuto(ob) || T[ob.t].role === 'note') && nbPieces(nd) === 1 && (!!lieHorsPlan[nd] || Object.keys(lignesDe[nd] || {}).length === 1); }
  /* une pièce amène l'eau d'un équipement quand il en est un au-delà d'elle (en remontant l'écoulement, sans la franchir ni passer un
     exutoire), ou quand un tracé orienté vers elle l'y amène (sens relevé : arrivée du voisin, appareils non dessinés) ; une branche de
     sortie qui ne mène qu'à des extrémités libres n'en amène pas */
  function amontSource(nd, sauf){
    var vus = {}, file = [nd]; vus[nd] = true;
    while (file.length){
      var n = file.shift(), ob = objs[n], arrive = false; if (ob && T[ob.t].role === 'source') return true;
      if (terminal(n)) continue;
      (adj[n] || []).forEach(function(p){
        if (p === sauf) return;
        var autre = p.a === n ? p.b : p.a;
        if (p.sens === 1 && p.a === n && p.b !== n) return;
        if (p.sens === -1 && p.b === n && p.a !== n) return;
        /* tuyau orienté vers n (un collecteur n'est pas une arrivée) : l'eau arrive par lui */
        if (p.sens && !p.col && p.a !== p.b) arrive = true;
        if (!vus[autre]){ vus[autre] = true; file.push(autre); }
      });
      if (arrive) return true;
    }
    return false;
  }
  /* réseaux indiqués les plus proches d'une extrémité libre, par toutes les branches où l'eau y arrive (sans franchir un exutoire) ; un
     tronçon indiqué n'y compte que s'il amène l'eau d'un équipement ou s'il est orienté vers elle (pas la branche de sortie indiquée d'un
     regard qui a aussi une arrivée ou une seconde sortie laissée libre). S'ils diffèrent (WC en « Tronçon EU » et descente en « Tronçon EP » réunis dans un regard dont la
     sortie, laissée libre, n'est pas indiquée), rien n'est présumé vers elle */
  var resVers = {};
  function reseauxVers(nd){
    if (resVers[nd]) return resVers[nd];
    var vus = {}, file = [nd], q = {}; vus[nd] = true;
    while (file.length){
      var n = file.shift();
      (adj[n] || []).forEach(function(p){
        var autre = p.a === n ? p.b : p.a;
        if (p.sens === 1 && p.a === n && p.b !== n) return;
        if (p.sens === -1 && p.b === n && p.a !== n) return;
        if (!p.col && /^(EU|EP|UN)$/.test(p.l.p.res || '')){ if ((p.sens && p.a !== p.b) || amontSource(autre, p)) q[p.l.p.res] = true; return; }
        if (vus[autre] || terminal(autre)) return;
        vus[autre] = true; file.push(autre);
      });
    }
    return (resVers[nd] = ['EU', 'EP', 'UN'].filter(function(k){ return q[k]; }));
  }
  /* Sources : les points sources, puis les drains de collecte comptés (m123, drainSource). Un drain part d'un nœud 's' = 'dr:<id>' relié
     par des liens (pièces virt, orientées vers le nœud) à chacun de ses nœuds (bouts, regards, raccords), sauf son bout amont si son sens
     est indiqué : l'eau qu'il recueille sur toute sa longueur peut sortir par chacun. Avec un sens, c'est le nœud aval de chacune de ses
     pièces ; sans sens, les deux. Ces liens ne servent qu'à son analyse ; ils sont retirés ensuite. Son résultat est rangé sous l'id du
     tracé. Le sens de ses pièces n'est pas relevé (noterSens) : les flèches et le sens d'un clapet restent ceux d'avant */
  var resObj = {}, srcs = [];
  Object.keys(objs).forEach(function(id){ if (T[objs[id].t].role === 'source') srcs.push(id); });
  Object.keys(lignes).forEach(function(id){ if (drainSource(lignes[id], objs)) srcs.push(id); });
  /* m129 (Q6 b, décision du 13 nov. 2026) : un drain de collecte dont la sortie n'est pas dessinée disperse dans le sol l'eau des
     équipements qui l'atteignent. Son bout libre (ses seules pièces, drain indiqué ni EU ni unitaire : boutDispersant) coupe le chemin,
     après tout tronçon indiqué qui y mène : l'eau d'un équipement (source qui n'est ni un drain de collecte compté ni un point « Drain »)
     y prend « dispersion dans le sol » quand chaque extrémité libre qui lui donne un réseau est un tel bout. Le drain suit le même tuyau :
     un drain (tracé compté ou point « Drain ») qu'un tel équipement atteint (dispA) disperse de même vers les bouts des drains où cet
     équipement disperse (dispE), et porte l'étiquette « Dispersion dans le sol » (an.drainsDisp ; un point « Drain » la donne au drain qui
     le tient). Un drain qu'aucun équipement n'atteint, ou dont la sortie est dessinée, ne change pas. Les équipements sont donc analysés
     avant les points « Drain », puis les drains de collecte comptés ; les résultats restent rangés dans l'ordre des sources */
  var dispE = {}, dispA = {}, drainsDisp = {}, eauxDrains = {}, eauxP = {};
  /* drain source : un drain de collecte compté, ou un point « Drain », même posé hors du drain et relié par un tuyau [p] : il suit le
     drain (dispersion dans le sol seulement là où un équipement disperse), sinon il garde le réseau présumé */
  function estDrainSrc(id){ return !objs[id] || objs[id].t === 'drain'; }
  function drainsDuBout(nd){
    var ls = []; (adj[nd] || []).forEach(function(p){ if (!p.virt && ls.indexOf(p.l) < 0) ls.push(p.l); });
    return ls.length && ls.every(function(l){ return drainDe(l) === 'collecte' && !/^(EU|UN)$/.test(l.p.res || ''); }) ? ls : null;
  }
  function boutDispersant(nd, id){ var ls = drainsDuBout(nd); return !!ls && (!estDrainSrc(id) || ls.every(function(l){ return dispE[l.id]; })); }
  function suitDrain(id){ return !estDrainSrc(id) || !!dispA[id] || (!!objs[id] && Object.keys(tenuPar[id] || {}).some(function(k){ return dispA[k]; })); }
  srcs.filter(function(id){ return !estDrainSrc(id); }).concat(srcs.filter(function(id){ return !!objs[id] && objs[id].t === 'drain'; }), srcs.filter(function(id){ return !objs[id]; })).forEach(function(id){
    var ld = !objs[id] && lignes[id], s = ld ? 'dr:' + id : id, virt = [];
    if (ld){ resVers = {};
      pieces.filter(function(q){ return q.l === ld; }).reduce(function(t, q){ return t.concat(ld.p.sens === 1 ? [q.i1] : ld.p.sens === -1 ? [q.i0] : [q.i0, q.i1]); }, []).forEach(function(i){ var x = noeud(ld, i); if (virt.some(function(q){ return q.b === x; })) return;
        var p = {id: s + ':' + i, l: ld, a: s, b: x, i0: i, i1: i, sens: 1, virt: true}; virt.push(p); lier(s, p); lier(x, p); }); }
    var r = parcours([s]), pr = predsDe(r, s), nets = [], gests = {}, fosse = null, fosseDouteuse = null, boite = null, entree = {}, presume = false, cfl = null, amb = null, ambArr = false;
    var apres = [], apresPar = null, disp = [], parBoutsDisp = false, drs = null, chemTp = null;
    /* exutoires du plus proche au plus lointain (à égalité, dans un ordre fixe) ; boîte sur chaque plus court chemin ; regard où le
       branchement arrive sur le collecteur (celui d'un plus court chemin sans boîte, s'il y en a) ; fosse septique (fosseDe) */
    r.term.sort(function(a, b){ return a.dist - b.dist || (a.noeud < b.noeud ? -1 : a.noeud > b.noeud ? 1 : 0); });
    r.term.forEach(function(t){
      if (nets.indexOf(t.res) < 0) nets.push(t.res); gests[t.res] = gestDe(t);
      if (!boite) boite = boiteSur(pr, s, t.noeud);
      if (t.col){ var ps = (pr[t.noeud] || []).map(function(q){ return q.n; }).sort(), sb = ps.filter(function(u){ return !boiteSur(pr, s, u); }); entree[t.id] = sb[0] || ps[0] || id; }
    });
    /* m145 (D11 ; réponse q7-trop-plein du 16 nov. 2026, choix b) : la source atteint un puisard ou une infiltration au sol : un second
       parcours (rx) les traverse et suit leur trop-plein (garde-fou : parcours). Il ne sert qu'à compter ce que le trop-plein atteint (bloc
       ci-dessous, eauxDrains) ; la boîte, l'entrée, la fosse, le sens de l'eau, les pièces, le réseau présumé et les sorties libres restent
       ceux du parcours ordinaire (r). Laissé quand il n'atteint aucun exutoire de plus. m156 (AC1) : le constat des boîtes (boitesConstat,
       en zone unitaire) suit aussi le trop-plein quand ce qu'il atteint compte (bloc ci-dessous : cheminTp) ; resObj.boite, non */
    var rx = r.term.some(function(t){ return /^(INF|SOL)$/.test(t.res); }) ? parcours([s], {traverserInf: true}) : null, rxp = rx;
    if (rx && rx.term.length > r.term.length) rx.term.sort(function(a, b){ return a.dist - b.dist || (a.noeud < b.noeud ? -1 : a.noeud > b.noeud ? 1 : 0); }); else rx = null;
    /* m142 (décision D8 ; réponse drain-infiltration-dessin du 16 nov. 2026) : eaux reçues par chaque drain d'infiltration que la source
       atteint (an.eauxDrains) : une de plus à sa nature, EU ou EP ; un drain de collecte compté apporte des EP. Elles donnent sa couleur au
       drain (resLigne). Le sens du drain et son réseau saisi ne sont pas lus. Aussi un drain que le trop-plein atteint (rx, m145).
       m165 (réponse du 23 nov. 2026 : « Le passer en rouge ») : de même, eaux portées par chaque pièce de tuyau où l'eau de la source passe
       pour aller au drain (eauxP) : les pièces des plus courts chemins du parcours ordinaire (pr) et, avec le trop-plein, celles des plus
       courts chemins de rx (puisard traversé), une fois par source, sans les pièces du drain ni les pièces virtuelles. Une source EP y
       compte aussi sur chaque tuyau orienté que son eau prend dans son sens, au-delà d'un puisard aussi (rxp, même laissé), puis sur les
       plus courts chemins de son bout aval jusqu'au drain (avalDrain) : dans le doute, vert ; pas une source EU (en boucle, la branche
       plus longue ne porte pas ses eaux). La boucle des pièces n'en garde que celles des tuyaux sans réseau qui, avant le drain (sans
       ses liens, m166), ne mènent qu'à des drains d'infiltration (an.eauxPieces) : elles en prennent la couleur (resMorceau), sauf une
       pièce MIX (réseau EU ou unitaire au-delà du drain), qui reste MIX */
    var nat = !ld && T[objs[id].t].nat === 'EU' ? 'EU' : 'EP', gx = null, vusP = {}, versD = false;
    (rx || r).term.forEach(function(t){
      if (t.via !== 'drain') return;
      var q = Object.prototype.hasOwnProperty.call(eauxDrains, t.id) ? eauxDrains[t.id] : (eauxDrains[t.id] = {EU: 0, EP: 0});
      q[nat]++; versD = true;
      if (rx) gx = gx || predsDe(rx, s, true);
      [r.vus[t.noeud] ? pr : null, gx].forEach(function(g){ if (g) remonter(g, t.noeud, vusP); });
    });
    if (versD && nat === 'EP') Object.keys((rxp || r).pieces).forEach(function(k){ var p = (rxp || r).pieces[k];
      if (p.sens && !p.col && !p.virt){ vusP[k] = true; avalDrain(p).forEach(function(k2){ vusP[k2] = true; }); }
    });
    Object.keys(vusP).forEach(function(k){ var q = Object.prototype.hasOwnProperty.call(eauxP, k) ? eauxP[k] : (eauxP[k] = {EU: 0, EP: 0}); q[nat]++; });
    if (r.term.length){ fosse = fosseDe(s, r, pr, r.term.map(function(t){ return t.noeud; })); if (!ld) noterSens(pr, r.term.map(function(t){ return t.noeud; })); }
    /* m129 (Q7 a) : drain d'infiltration qui atteint aussi un autre exutoire (ouvrage qu'il tient, tuyau parti d'un de ses sommets) : les
       exutoires que la source atteint sans ses liens sont avant lui ; s'il est le seul, elle disperse dans le sol (le drain compte pour un)
       et chaque exutoire atteint au-delà garde sa règle et sa case du constat (apres) ; si elle en atteint un autre avant lui
       (bifurcation), elle est « multiple » avec ces seuls exutoires, dans l'ordre de tous. La fosse, la boîte et le sens de l'eau restent ceux de tous.
       m145 (D11) : de même pour le trop-plein d'un puisard ou d'une infiltration au sol (rx) : chaque exutoire qu'il atteint au-delà de
       l'ouvrage compte avec son jugement (apres, apresPar 'tp' : « par le trop-plein ») ; la source garde l'ouvrage pour rejet. La fosse,
       la boîte et le sens de l'eau restent ceux du parcours ordinaire, et la bifurcation, celle d'avant l'ouvrage. Un drain d'infiltration
       qui tient un puisard garde « au-delà du drain » (puisard et ce que son trop-plein atteint). Le gestionnaire d'un réseau que le
       parcours ordinaire atteint reste le sien (gests, comme en m129) ; celui d'un réseau que seul le trop-plein atteint vient du premier
       exutoire de ce réseau.
       Deux autres destinations ou plus au-delà du drain ou de l'ouvrage : « multiple », comme avant m129 (décision D5 : deux destinations
       font « multiple ») ; leurs anomalies auraient la même clé (ep-exu, eu-exu : une par source), et seule la première compterait.
       m156 (AC1 de la relecture d'ensemble de la v1.7.2) : quand le résultat de la source est tiré du trop-plein (rx gardé, des exutoires
       au-delà : apres, avec apresPar 'tp' ou « au-delà du drain », ou « multiple » tiré de rx), son chemin de l'eau le comprend :
       resObj[id].cheminTp, propriété non énumérable (ni Object.keys, ni JSON, ni copie : le résultat de l'analyse ne change pas), donne
       les exutoires de rx (fins) et ses plus courts chemins (preds) ; boitesConstat (traversees) les suit, en plus du chemin ordinaire.
       Une bifurcation avant l'ouvrage (rx laissé de côté) n'en a pas */
    if ((nets.length > 1 && Object.keys(r.pieces).some(function(k){ return r.pieces[k].lien; })) || rx){
      var tout = rx || r, r0 = parcours([s], {sansLiens: true}), av = {}, nav = [];
      r0.term.sort(function(a, b){ return a.dist - b.dist || (a.noeud < b.noeud ? -1 : a.noeud > b.noeud ? 1 : 0); });
      r0.term.forEach(function(t){ av[t.noeud] = true; if (nav.indexOf(t.res) < 0) nav.push(t.res); });
      if (nav.length === 1 && /^(DISP|INF|SOL)$/.test(nav[0])){
        tout.term.forEach(function(t){ if (!av[t.noeud] && t.res !== nav[0] && !apres.some(function(x){ return x.res === t.res; })) apres.push({res: t.res, gest: Object.prototype.hasOwnProperty.call(gests, t.res) ? gests[t.res] : gestDe(t)}); });
        if (rx && apres.length) chemTp = rx;
        if (apres.filter(function(x){ return codeExu(x.res) === 'X'; }).length > 1){
          apres = []; nets = [];
          tout.term.forEach(function(t){ if (nets.indexOf(t.res) < 0) nets.push(t.res); if (!Object.prototype.hasOwnProperty.call(gests, t.res)) gests[t.res] = gestDe(t); });
        } else { nets = [nav[0]]; if (apres.length && nav[0] !== 'DISP') apresPar = 'tp'; }
      } else if (nav.length > 1) nets = nets.filter(function(n){ return nav.indexOf(n) >= 0; });
    }
    /* sans exutoire dessiné : réseau présumé d'après les tronçons indiqués sur le chemin vers une extrémité libre : pour chaque extrémité, le
       tronçon indiqué le plus proche d'elle (tuyau « Tronçon EU » du WC arrivé sur une branche « Tronçon EP » laissée libre : EP), s'il
       est aussi le plus proche de chaque autre extrémité au-delà de lui : le tronc qu'une extrémité partage avec d'autres (le tuyau de
       l'équipement jusqu'au regard où les branches se séparent, ou une branche indiquée qui se partage ensuite) ne donne son réseau qu'à
       défaut d'une indication propre aux branches qui le suivent (WC « Tronçon EU » vers un regard dont la sortie et l'entrée laissées
       libres ne sont pas indiquées : EU ; branche « Tronçon EP » vers un regard de jardin d'où partent la rue et le garage, laissés libres,
       et entrée de la maison laissée libre : EP) ; aucun
       quand d'autres branches amènent un autre réseau indiqué à l'une des extrémités qui portent ce réseau (les Contrôles le disent), ni
       quand des extrémités libres portent des réseaux différents (amb : les Contrôles et la fiche les nomment, et conseillent d'orienter une
       arrivée quand l'une de ces extrémités peut en être une, ambArr) ; une
       extrémité que la source n'atteint que par des tuyaux sans réseau indiqué (entrée de la maison, seconde sortie ou trop-plein laissés
       libres) ne lui en donne aucun et ne l'annule pas */
    if (!nets.length){
      var ex = {}, versLibres = [], conflit = {};
      versLibres = libresDe(r, pr, s);
      /* m129 (Q6 b) : bouts libres de drains de collecte où l'eau disperse dans le sol (boutDispersant), s'ils portent seuls un réseau */
      disp = versLibres.filter(function(ch){ return boutDispersant(ch.nodes[0], id); });
      parBoutsDisp = disp.length > 0 && suitDrain(id) && versLibres.every(function(ch){ return !ch.res || disp.indexOf(ch) >= 0; });
      if (!parBoutsDisp) versLibres.forEach(function(ch){ if (ch.res) ex[ch.res] = true; });
      var exl = Object.keys(ex);
      if (exl.length > 1){ amb = ['EU', 'EP', 'UN'].filter(function(k){ return ex[k]; });
        ambArr = versLibres.some(function(ch){ return ch.res && arriveePossible(ch); }); }
      if (exl.length === 1) versLibres.forEach(function(ch){ if (ch.res !== exl[0]) return; var rv = reseauxVers(ch.nodes[0]); if (rv.length > 1) rv.forEach(function(k){ conflit[k] = true; }); });
      if (exl.length === 1 && Object.keys(conflit).length) cfl = ['EU', 'EP', 'UN'].filter(function(k){ return conflit[k]; });
      if (parBoutsDisp || (exl.length === 1 && !cfl)){
        if (parBoutsDisp){ nets = ['DISP']; gests.DISP = (doc.gest && doc.gest.DISP) || 'D'; }
        else { nets = exl; presume = true; gests[exl[0]] = (doc.gest && doc.gest[exl[0]]) || 'D'; }
        /* fosse septique ou boîte de l'exutoire présumé : comme pour un exutoire dessiné, vers chaque extrémité libre qui porte ce réseau ; une
           autre extrémité libre peut être une arrivée (fosse en amont du regard, son entrée venant de la maison, appareils non dessinés) */
        var porte = parBoutsDisp ? disp : versLibres.filter(function(ch){ return ch.res === exl[0]; });
        fosse = fosseDe(s, r, pr, porte.map(function(ch){ return ch.nodes[0]; })); if (!ld) noterSens(pr, porte.map(function(ch){ return ch.nodes[0]; }));
        /* fosse évitée seulement vers des extrémités libres qui peuvent être des arrivées (entrée de la maison laissée libre) : l'eau la traverse
           si ce sont des arrivées. L'analyse ne le sait pas : la fosse est « à arbitrer » et aucune conformité n'est proposée tant que
           l'opérateur ne l'a ni retenue ni écartée (ou n'a pas indiqué le sens du tracé, ou dessiné l'exutoire) */
        if (!fosse && porte.length > 1){
          var parBout = porte.map(function(ch){ return fosseDe(s, r, pr, [ch.nodes[0]]); });
          if (parBout.some(Boolean) && porte.every(function(ch, i){ return parBout[i] || arriveePossible(ch); }))
            fosseDouteuse = fosseDe(s, r, pr, porte.filter(function(ch, i){ return parBout[i]; }).map(function(ch){ return ch.nodes[0]; }))
              || parBout.filter(Boolean).sort(function(a, b){ return (r.dist[b] - r.dist[a]) || (a < b ? -1 : a > b ? 1 : 0); })[0];
        }
        boite = Object.keys(objs).filter(function(n){ return T[objs[n].t].boite && r.vus[n] && porte.every(function(ch){ return domineDag(pr, s, n, ch.nodes[0]); }); })
          .sort(function(a, b){ return (r.dist[b] - r.dist[a]) || (a < b ? -1 : a > b ? 1 : 0); })[0] || null;
      }
      /* sans réseau établi, une seule extrémité libre : l'eau y va (sens de ses pièces, pour un clapet posé dessus) */
      if (!presume && !parBoutsDisp && versLibres.length === 1 && !ld) noterSens(pr, [versLibres[0].nodes[0]]);
    }
    /* m129 : drains où l'eau de l'équipement disperse (dispE) et drains qu'elle atteint (dispA) ; drain qui disperse : son étiquette, s'il
       est lui-même un de ces drains (drs) : pas celui dont la sortie est dessinée vers un autre drain, qui disperse (il en suit le rejet) */
    if (parBoutsDisp){
      drs = []; disp.forEach(function(ch){ drainsDuBout(ch.nodes[0]).forEach(function(l){ if (drs.indexOf(l.id) < 0) drs.push(l.id); }); }); drs.sort();
      if (!estDrainSrc(id)){
        drs.forEach(function(k){ dispE[k] = true; });
        Object.keys(r.pieces).forEach(function(k){ var l = r.pieces[k].l; if (drainDe(l) === 'collecte') dispA[l.id] = true; });
        Object.keys(r.vus).forEach(function(n){ if (objs[n] && objs[n].t === 'drain') dispA[n] = true; });
      } else (ld ? [id] : Object.keys(tenuPar[id] || {}).filter(function(k){ return drainDe(lignes[k]) === 'collecte'; }))
        .filter(function(k){ return drs.indexOf(k) >= 0; }).forEach(function(k){ drainsDisp[k] = true; });
    }
    /* avant-projet, exutoire dessiné : une extrémité libre qui porte un autre réseau indiqué (ancienne sortie gardée à côté du raccordement,
       ou arrivée non orientée) laisse les réseaux mêlés après travaux : relevée pour les Contrôles et le contrôle de l'avant-projet. Pas pour
       une source qui disperse au bout libre d'un drain de collecte (parBoutsDisp, m129) : elle n'a aucun exutoire dessiné, et chaque bout
       libre qui porte un réseau est un bout où l'eau disperse, son exutoire même (au réseau « Déduit », il prend celui du tronçon qui y mène) */
    var sortiesLibres = null;
    if (mode === 'avp' && nets.length && !presume && !parBoutsDisp){
      /* rejets que le parcours ordinaire atteint : un exutoire que seul le trop-plein atteint (m145) ne change pas les sorties libres */
      var dessines = nets.concat(apres.map(function(x){ return x.res; })).filter(function(k){ return r.term.some(function(t){ return t.res === k; }); }).map(function(k){ return resTrace(k); }), la = {};
      libresDe(r, pr, s).forEach(function(ch){ if (ch.res && dessines.indexOf(ch.res) < 0 && !virt.some(function(p){ return p.b === ch.nodes[0]; })) la[ch.res] = true; });
      sortiesLibres = ['EU', 'EP', 'UN'].filter(function(k){ return la[k]; }); if (!sortiesLibres.length) sortiesLibres = null;
    }
    var etat = !Object.keys(r.pieces).length ? 'nonrelie' : !nets.length ? 'sansexu' : nets.length > 1 ? 'multiple' : 'ok';
    resObj[id] = {etat: etat, res: nets.length === 1 ? nets[0] : null, nets: nets, gest: nets.length === 1 ? gests[nets[0]] : null, presume: presume, conflit: cfl, ambigu: amb, ambiguArrivee: ambArr, fosse: fosse, fosseDouteuse: fosseDouteuse, boite: boite, term: r.term, entree: entree, sortiesLibres: sortiesLibres};
    if (apres.length) resObj[id].apres = apres;
    if (apresPar) resObj[id].apresPar = apresPar;
    if (drs) resObj[id].drains = drs;
    if (chemTp) Object.defineProperty(resObj[id], 'cheminTp', {value: {fins: chemTp.term.map(function(t){ return t.noeud; }), preds: chemTp.preds}});
    virt.forEach(function(p){ [p.a, p.b].forEach(function(x){ adj[x] = adj[x].filter(function(q){ return q !== p; }); if (!adj[x].length) delete adj[x]; }); });
  });
  resVers = {};
  /* résultats dans l'ordre des sources, quel que soit l'ordre d'analyse (m129) */
  var ro = resObj; resObj = {}; srcs.forEach(function(id){ resObj[id] = ro[id]; });
  /* Réseau de chaque pièce (couleur), regards traversés, flèches d'écoulement */
  var resPiece = {}, resNoeud = {}, eauxPieces = {};
  pieces.forEach(function(p){
    var dep = p.sens === 1 ? [p.b] : p.sens === -1 ? [p.a] : [p.a, p.b];
    var r = parcours(dep), nets = [];
    r.term.forEach(function(t){ var k = resTrace(t.res); if (nets.indexOf(k) < 0) nets.push(k); });
    /* toujours dans le même ordre (EU, EP, unitaire) : le message « le dessin le relie à » ne dépend pas de l'ordre du dessin */
    nets.sort(function(x, y){ var a = ['EU', 'EP', 'UN'].indexOf(x), b = ['EU', 'EP', 'UN'].indexOf(y); return (a < 0 ? 9 : a) - (b < 0 ? 9 : b); });
    var expl = RES[p.l.p.res] ? p.l.p.res : null, res = expl || (nets.length === 1 ? nets[0] : nets.length > 1 ? 'MIX' : 'INC');
    resPiece[p.id] = {res: res, deduit: !expl, nets: nets, contredit: !!(expl && nets.length && nets.indexOf(expl) < 0 && !(nets.length === 1 && nets[0] === 'UN'))};
    /* m165 : pièce d'un tuyau sans réseau (pas un drain) dont chaque exutoire atteint avant le drain, sans ses liens, est un drain
       d'infiltration : ses eaux (eauxP). m166 (relecture d'ensemble de la v1.7.3, CL1) : ce que le drain atteint au-delà de lui (trop-plein
       parti d'un autre de ses sommets, ouvrage posé sur lui) ne change pas la couleur, comme pour la source (m129) ; ce qui part du sommet
       où arrive le tuyau est avant le drain (bifurcation). Un réseau EU ou unitaire au-delà laisse la pièce MIX (resPiece, resMorceau).
       Le parcours sans les liens n'est refait que si r mêle un drain d'infiltration et un autre exutoire ; sinon la réponse est la même :
       ce qu'il atteint, r l'atteint aussi, et il atteint un drain dès que r en atteint un (le premier lien d'un chemin de r part d'un
       sommet atteint sans lien, d'où il gagne le drain de ce sommet) */
    if (!expl && !drainDe(p.l) && r.term.length && Object.prototype.hasOwnProperty.call(eauxP, p.id)){
      var avecDrain = r.term.some(function(t){ return t.via === 'drain'; }), avecAutre = r.term.some(function(t){ return t.via !== 'drain'; });
      var avant = avecDrain && avecAutre ? parcours(dep, {sansLiens: true}).term : r.term;
      if (avant.length && avant.every(function(t){ return t.via === 'drain'; })) eauxPieces[p.id] = eauxP[p.id];
    }
    [p.a, p.b].forEach(function(n){ if (!objs[n]) return; var q = resNoeud[n] || (resNoeud[n] = {}); nets.forEach(function(x){ q[x] = true; }); if (expl) q[expl] = true; });
  });
  /* Distances aux exutoires pour le sens d'écoulement */
  /* une boîte reliée à un collecteur n'arrête pas l'écoulement : seuls comptent les exutoires finaux */
  function final(n){ var t = terminal(n); return !!t && !(t.boite && boites[n] && boites[n].cols.length); }
  var dist = {}, file = [];
  Object.keys(adj).forEach(function(n){ if (final(n)){ dist[n] = 0; file.push(n); } });
  while (file.length){
    var n0 = file.shift();
    (adj[n0] || []).forEach(function(p){ var autre = p.a === n0 ? p.b : p.a; if (dist[autre] != null) return; if (final(autre)) return; dist[autre] = dist[n0] + 1; file.push(autre); });
  }
  var sensPiece = {};
  pieces.forEach(function(p){
    if (p.sens) { sensPiece[p.id] = p.sens; return; }
    /* sens que l'eau d'une source y suit jusqu'à son exutoire, sinon d'après la distance aux exutoires (un trop-plein qui part d'un puisard,
       un tuyau qui part d'une boîte au réseau indiqué : vers l'aval) */
    if (sensSource[p.id]) { sensPiece[p.id] = sensSource[p.id]; return; }
    var da = dist[p.a], db = dist[p.b];
    if (da != null && db != null && da !== db) sensPiece[p.id] = da > db ? 1 : -1;
  });
  /* Réseau des regards et des objets traversés */
  var resPt = {};
  Object.keys(objs).forEach(function(id){
    var o = objs[id], ty = T[o.t];
    if (ty.role === 'source'){ resPt[id] = ty.nat; return; }
    if (ty.boite && terminal(id)){ resPt[id] = o.p.res; return; }
    if (ty.exu){ resPt[id] = exuDe(ty.exu) ? resTrace(ty.exu) : null; return; }
    if (o.t === 'regard_pub' && RES[o.p.res]) { resPt[id] = o.p.res; return; }
    var q = resNoeud[id] ? Object.keys(resNoeud[id]).filter(function(k){ return k !== 'INC' && k !== 'MIX'; }) : [];
    resPt[id] = q.length === 1 ? q[0] : q.length > 1 ? 'MIX' : (ty.role === 'note' ? 'ANN' : 'INC');
  });
  Object.keys(lignes).forEach(function(id){ if (lignes[id].t === 'col') lignes[id].v.forEach(function(v){ if (v.a && objs[v.a] && (resPt[v.a] === 'INC' || objs[v.a].t === 'regard_pub' && !RES[objs[v.a].p.res])) resPt[v.a] = RES[lignes[id].p.res] ? lignes[id].p.res : 'EU'; }); });
  /* objet tenu par un drain d'infiltration (m122) et sans autre réseau (regard, raccord…) : EP, comme l'objet tenu par un collecteur prend
     le sien ; pas la boîte de branchement : son réseau est celui du branchement public, que l'opérateur indique (« réseau à indiquer ») */
  Object.keys(lignes).forEach(function(id){ var l = lignes[id]; if (drainDe(l) === 'infiltration' && l.v.length >= 2) l.v.forEach(function(v){ if (v.a && objs[v.a] && !T[objs[v.a].t].boite && resPt[v.a] === 'INC') resPt[v.a] = 'EP'; }); });
  var an = {mode: mode, objs: objs, lignes: lignes, pieces: pieces, adj: adj, resObj: resObj, resPiece: resPiece, sensPiece: sensPiece, sensSource: sensSource, resPt: resPt, boites: boites, dist: dist};
  if (exuX) an.exu = exuX;
  if (Object.keys(drainsDisp).length) an.drainsDisp = drainsDisp;
  if (Object.keys(eauxDrains).length) an.eauxDrains = eauxDrains;
  if (Object.keys(eauxPieces).length) an.eauxPieces = eauxPieces;
  /* après l'avant-projet : l'état des lieux sert de référence (numéros d'anomalie, réseau des tracés à supprimer) */
  if (mode === 'avp') an.ref = analyser(doc, 'edl');
  an.anomalies = reglesAnomalies(doc, an);
  an.controles = controles(doc, an);
  return an;
}
VC.analyser = analyser;

/* Libellé d'un objet (m131 ; décision D2) : celui de son type ; un WC à lave-mains intégré (p.lm 'oui', lu sur un WC seulement ; D1) :
   « WC + lave-mains » ; un type inconnu : son code, même s'il porte le nom d'une propriété des objets du langage (« toString »), comme
   estDest. Un drain de collecte se lit par l'objet que rend srcObj (« Drain »). Le lisent les anomalies et les contrôles (libObj),
   l'étiquette, la page 2 du plan PDF, l'en-tête de la fiche et le constat ; le symbole, le bloc du DXF et la légende gardent le libellé
   du type (« WC »). Autre appareil (m132 ; D2) : son nom (nomLibre), sinon le libellé du type (« Autre appareil », « Autre ouvrage EP ») */
function libDe(e){
  var ty = e && Object.prototype.hasOwnProperty.call(T, e.t) ? T[e.t] : null;
  if (!ty) return e ? e.t : '';
  if (ty.nomLibre) return nomLibre(e.p) || ty.lib;
  if (e.t === 'wc' && e.p && e.p.lm === 'oui') return 'WC + lave-mains';
  return ty.lib;
}
VC.libDe = libDe;
/* nom d'un autre appareil (m132 ; D2), comme celui d'une destination (destDe) : seul un texte compte, espaces réduits, 40 caractères au
   plus ; '' sans nom (absent, vide, blanc, ou qui n'est pas du texte [p]) */
function nomLibre(p){
  var x = p && typeof p.nom === 'string' ? p.nom.replace(/\s+/g, ' ').trim() : '';
  return x.slice(0, 40).trim();
}
/* lettres du symbole d'un objet (m132 ; D2) : celles de son type ; un autre appareil : l'abréviation saisie (texte de 1 à 3 caractères, dont
   un au moins que le PDF sait écrire [p], comme celle d'une destination), sinon les deux premières lettres de son nom que le PDF sait
   écrire, l'initiale en capitale [p] (« bidet » : « Bi »), sinon celles du type (« ? ») ; '' pour un type inconnu */
function abObj(e){
  var ty = e && Object.prototype.hasOwnProperty.call(T, e.t) ? T[e.t] : null;
  if (!ty) return '';
  if (!ty.nomLibre) return ty.ab || '';
  var p = (e.p && typeof e.p === 'object') ? e.p : {}, ab = typeof p.ab === 'string' ? p.ab.replace(/\s+/g, ' ').trim() : '';
  if (ab.length >= 1 && ab.length <= 3 && pdfTxt(ab).trim()) return ab;
  var n = abDe(nomLibre(p));
  return n ? n.charAt(0).toUpperCase() + n.slice(1) : ty.ab;
}
VC.abObj = abObj;
/* nom refusé pour un autre appareil (m132 ; D2), lu par la fiche (m133), jamais à la lecture d'un croquis : un nom venu d'un fichier est lu
   tel quel. Rend '' si le nom est permis (vide ou blanc compris : le contrôle « nom à indiquer » le demande ; ce qui n'est pas du texte
   aussi), sinon le texte du toast, qui nomme l'objet à poser. Refusé : un nom égal (casse, accents, tirets, apostrophes et espaces
   ignorés, typographiques compris : « ’ » du clavier de l'iPad, trait d'union insécable ; s final de chaque mot [p]) au libellé d'un type
   du catalogue, génériques compris, ou à celui de sa ligne « Autres », avec ou sans
   ses parenthèses (« Chaudière ») ; un nom qui contient un mot d'un appareil que le formulaire range déjà (ceux de l'application, ROW_KW et
   rowSides), plus lave-mains, vasque, salle d'eau, bac à laver [p] et puits */
var NOM_MOTS = [[/\b(lavabos?|vasques?|lave mains?)\b/, 'lavabo'], [/\b(wc|toilettes?)\b/, 'wc'], [/\beviers?\b/, 'evier'], [/\bdouches?\b/, 'douche'],
  [/\bbaignoires?\b/, 'baignoire'], [/\bsalles? (de bains?|d eau)\b/, 'sdb'], [/\bcuisines?\b/, 'cuisine'], [/\b(lave linges?|machines? a laver)\b/, 'lavelinge'],
  [/\bbacs? a laver\b/, 'evier'], [/\blave vaisselles?\b/, 'lavevaisselle'], [/\bsiphons? (de |du )?garage\b/, 'siphon_garage'], [/\bsiphons? de sol\b/, 'siphon_sol'],
  [/\bgrilles?\b/, 'grille'], [/\bcaniveaux?\b/, 'caniveau'], [/\b(descentes?|gouttieres?)\b/, 'descente'], [/\bpuits\b/, 'puits']];
function nomRefuse(nom){
  if (typeof nom !== 'string') return '';
  var n = nom.replace(/\s+/g, ' ').trim(); if (!n) return '';
  var mots = function(x){ return norm(x).replace(/[-'‐-―‘’ʼ]/g, ' ').replace(/\s+/g, ' ').trim(); }, eg = function(x){ return mots(x).replace(/s\b/g, ''); };
  var en = eg(n), t = '', k, i;
  for (k in T){
    if (!Object.prototype.hasOwnProperty.call(T, k)) continue;
    var ty = T[k], libs = [ty.lib];
    if (ty.autre) libs.push(ty.autre, ty.autre.replace(/\s*\([^)]*\)/g, ''));
    if (libs.some(function(l){ return eg(l) === en; })){ t = k; break; }
  }
  if (!t){ var m = mots(n); for (i = 0; i < NOM_MOTS.length && !t; i++) if (NOM_MOTS[i][0].test(m)) t = NOM_MOTS[i][1]; }
  if (!t) return '';
  if (t === 'puits') return REFUS_PUITS;
  if (t === 'lavabo') return n + ' : se dessine en Lavabo, compté Évier ; le lave-mains d\'un WC est sa puce « + lave-mains ».';
  var tt = T[t];
  if (tt.nomLibre) return n + ' : c\'est le nom d\'office ; indiquez celui de ' + (tt.nat === 'EP' ? 'l\'ouvrage' : 'l\'appareil') + ' vu sur place.';
  var f = tt.g === 'f', rl = '';
  for (i = 0; i < ROWS_STD.length; i++) if (ROWS_STD[i][0] === tt.row) rl = ROWS_STD[i][2].replace(/\s*\([^)]*\)/g, '');
  return n + ' : posez ' + (f ? 'une ' : 'un ') + tt.lib + (rl && rl !== tt.lib ? ', compté' + (f ? 'e' : '') + ' en ' + rl : '') + '.';
}
VC.nomRefuse = nomRefuse;
/* noms proposés par la fiche d'un autre appareil (m133 ; D2), avant ceux déjà employés dans le croquis pour le même type ; aucun n'est
   refusé par nomRefuse */
var NOMS_AUTRES = {EU: ['Bidet', 'Urinoir', 'Ballon d\'eau chaude', 'Fontaine', 'Climatisation (condensats)', 'Adoucisseur', 'Piscine (vidange)'],
  EP: ['Évacuation de balcon', 'Avaloir de terrasse', 'Cour anglaise']};
VC.NOMS_AUTRES = NOMS_AUTRES;
/* ligne du formulaire où compter un autre appareil (m133) : p.row, si c'est une ligne du formulaire de son réseau (comme constatDeduit) ;
   '' sinon (sa ligne « Autres ») */
function rowAutre(e){
  var ty = e && Object.prototype.hasOwnProperty.call(T, e.t) ? T[e.t] : null, rw = e && e.p && typeof e.p.row === 'string' ? e.p.row : '';
  if (!ty || !ty.nomLibre || !rw) return '';
  for (var i = 0; i < ROWS_STD.length; i++) if (ROWS_STD[i][0] === rw && ROWS_STD[i][1] === ty.nat) return rw;
  return '';
}
function libObj(o){ return libDe(o); }
/* Niveau d'une source (souhait 15, m130 ; décisions D1 et D2) : p.niv garde ses trois codes ('ss', 'rdc', 'etage') ; p.etage précise
   l'étage, '1' à '99' ou 'combles', et ne se lit que si niv vaut 'etage'. etageDe : cette valeur, '' si elle manque ou est illisible.
   libNiv : « sous-sol », « RDC », « 1er étage », « 2e étage »…, « combles », « étage » (étage sans numéro, ou au numéro illisible) ;
   '' sans niveau ou pour un code inconnu. Ni l'analyse, ni le constat, ni le texte des anomalies ne lisent le niveau. Un drain de collecte
   se lit par l'objet que rend srcObj (sans niveau) */
function etageDe(p){
  var x = p ? p.etage : null;
  return x === 'combles' || (typeof x === 'string' && /^[1-9][0-9]?$/.test(x)) ? x : '';
}
function libNiv(e){
  var p = (e && e.p) || {}, n;
  if (p.niv !== 'etage') return typeof p.niv === 'string' && Object.prototype.hasOwnProperty.call(NIV_LIB, p.niv) ? NIV_LIB[p.niv] : '';
  n = etageDe(p);
  return n === 'combles' ? 'combles' : n === '1' ? '1er étage' : n ? n + 'e étage' : NIV_LIB.etage;
}
VC.libNiv = libNiv;
/* valeur des puces du Niveau (NIV ; m130, D7) : valNiv la lit dans p ('etage' : étage sans numéro lisible ; '' pour un code inconnu, même
   écrit comme une valeur de puce, 'etage:2' d'un fichier fait à la main : aucune puce pressée, comme libNiv n'écrit aucun niveau) ;
   poserNiv écrit niv et etage ensemble : Sous-sol, RDC et le second toucher (v vide) retirent etage, qui n'est jamais écrit vide */
function valNiv(p){
  var n = p ? p.niv : '', x;
  if (n !== 'etage') return n === 'ss' || n === 'rdc' ? n : '';
  x = etageDe(p); return x ? 'etage:' + x : 'etage';
}
function poserNiv(p, v){
  var m = /^etage:(.+)$/.exec(v || '');
  if (m){ p.niv = 'etage'; p.etage = m[1]; return; }
  p.niv = v || '';
  if (v !== 'etage') delete p.etage;
}
function libRes(r){ return r === 'UN' ? 'unitaire' : r; }
function listeEt(a){ return a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a.join(''); }
/* Anomalies déduites : clé stable = règle + objet ; texte « Objet : constat » ; préconisation et codes du constat de l'application */
function reglesAnomalies(doc, an){
  var out = [], vu = {};
  /* une clé une fois : la même fosse traversée sûrement par l'eau d'un appareil et à arbitrer pour un autre est retenue */
  function ajoute(a){ var d = vu[a.cle]; if (d){ if (!a.arbitrer && d.arbitrer){ delete d.arbitrer; delete d.douteuse; } return; } vu[a.cle] = a; a.auto = true; out.push(a); }
  /* « pas de boîte » : une anomalie par collecteur et réseau ; quand plusieurs appareils y arrivent par des branchements différents, elle
     se place à l'entrée de celui qui a le plus petit identifiant (le premier posé), quel que soit l'ordre des objets dans le dessin ; un
     point source passe avant un drain de collecte (m123 : la place ne change pas quand on dessine un drain) */
  var sbSrc = {};
  Object.keys(an.resObj).forEach(function(id){
    var r = an.resObj[id], t0 = r.etat === 'ok' && !r.boite && r.term.filter(function(t){ return t.col; })[0]; if (!t0) return;
    var k = 'sansboite:' + t0.id + ':' + t0.res, cur = sbSrc[k];
    if (!cur || (an.objs[id] && !an.objs[cur]) || (!an.objs[id] === !an.objs[cur] && id < cur)) sbSrc[k] = id;
  });
  Object.keys(an.resObj).forEach(function(id){
    var o = srcObj(an, id), ty = T[o.t], r = an.resObj[id], lib = libObj(o);
    if (r.etat === 'ok'){
      /* ligne de chaque rejet : table des exutoires, ou champs d'une autre destination (m125) ; aussi chaque exutoire que le drain
         d'infiltration ou le trop-plein atteint au-delà de lui (m129, Q7 a ; m145). Un WC qui va dans un puisard garde « rejet dans un
         puisard » ; son trop-plein vers le réseau EU n'en ajoute aucune */
      rejetsDe(r).forEach(function(rj){
      var xl = ligneExu(rj.res, an);
      if (ty.nat === 'EU'){
        if (rj.res === 'EP') ajoute({cle: 'eu-ep:' + id, objId: id, reseau: 'EU', obs: lib + ' : rejet au réseau EP' + (rj.presume ? ' (présumé)' : ''), preco: 'Déconnexion du réseau EP et raccordement au branchement EU', nc: true, codes: ['sepEU', 'raccEUsep'], cat: 'inversion'});
        /* exutoire de la table (puisard, gargouille, milieu naturel…) ou autre destination : la règle EU de sa ligne */
        else if (xl && xl.eu){ var re = xl.eu;
          ajoute({cle: re.cle + ':' + id, objId: id, reseau: 'EU', obs: lib + ' : ' + re.obs, preco: re.preco, nc: re.nc, codes: re.codes.slice(), cat: re.cat}); }
      } else if (ty.nat === 'EP' && rj.res === 'EU'){
        ajoute({cle: 'ep-eu:' + id, objId: id, reseau: 'EP', obs: lib + ' : rejet au réseau EU' + (rj.presume ? ' (présumé)' : ''), preco: 'Déconnexion des EP du réseau EU ; raccordement au branchement EP ou gestion à la parcelle', nc: true, codes: ['decoEP', 'raccEPep'], cat: 'inversion'});
      } else if (ty.nat === 'EP' && xl && xl.ep){
        /* exutoire de la table à règle EP fixe (puits : non conforme, décision du 13 nov. 2026), ou autre destination aux EP non conformes,
           en réserve ou à arbitrer (m125 : arbitrer, comme sansboite) : la règle EP de sa ligne, comme la règle EU */
        var rp = xl.ep, aEP = {cle: rp.cle + ':' + id, objId: id, reseau: 'EP', obs: lib + ' : ' + rp.obs, preco: rp.preco, nc: rp.nc, codes: rp.codes.slice(), cat: rp.cat};
        if (rp.arbitrer) aEP.arbitrer = true;
        ajoute(aEP);
      }
      });
      if (ty.nat === 'EU' && r.fosse && an.objs[r.fosse]) ajoute({cle: 'fosse:' + r.fosse, objId: r.fosse, reseau: 'EU', obs: 'Fosse septique : eaux usées traversant la fosse', preco: 'Suppression de la fosse septique et raccordement direct au branchement EU', nc: true, codes: ['suppFosse'], cat: 'autre'});
      /* fosse évitée seulement vers une extrémité libre qui peut être une arrivée : à arbitrer (douteuse : pas de conformité proposée) */
      if (ty.nat === 'EU' && !r.fosse && r.fosseDouteuse && an.objs[r.fosseDouteuse]) ajoute({cle: 'fosse:' + r.fosseDouteuse, objId: r.fosseDouteuse, reseau: 'EU', obs: 'Fosse septique : eaux usées traversant la fosse', preco: 'Suppression de la fosse septique et raccordement direct au branchement EU', nc: true, codes: ['suppFosse'], cat: 'autre', arbitrer: true, douteuse: true});
      if (ty.nat === 'EP' && !r.fosse && r.fosseDouteuse && an.objs[r.fosseDouteuse]) ajoute({cle: 'ep-fosse:' + id, objId: id, reseau: 'EP', obs: lib + ' : rejet dans la fosse septique', preco: 'Déconnexion des EP de la fosse ; raccordement au branchement EP ou gestion à la parcelle', nc: true, codes: ['decoEP', 'raccEPep'], cat: 'inversion', arbitrer: true, douteuse: true});
      if (ty.nat === 'EP' && r.fosse && an.objs[r.fosse]) ajoute({cle: 'ep-fosse:' + id, objId: id, reseau: 'EP', obs: lib + ' : rejet dans la fosse septique', preco: 'Déconnexion des EP de la fosse ; raccordement au branchement EP ou gestion à la parcelle', nc: true, codes: ['decoEP', 'raccEPep'], cat: 'inversion'});
      if (r.term.some(function(t){ return t.col; }) && !r.boite){
        var t0 = r.term.filter(function(t){ return t.col; })[0], s0 = sbSrc['sansboite:' + t0.id + ':' + t0.res] || id, ent = an.resObj[s0].entree[t0.id] || s0;
        ajoute({cle: 'sansboite:' + t0.id + ':' + t0.res, objId: an.objs[ent] ? ent : s0, reseau: t0.res === 'EP' ? 'EP' : 'EU', obs: 'Branchement ' + libRes(t0.res) + ' : pas de boîte de branchement en limite de propriété', preco: 'Création d\'une boîte de branchement ' + libRes(t0.res) + ' en limite de propriété, sur le branchement existant', nc: true, codes: ['boiteEx_' + (t0.res === 'UN' ? 'UN' : t0.res)], cat: 'regard', arbitrer: true});
      }
    }
    if (o.t === 'descente' && o.p.visitable === 'non') ajoute({cle: 'dep-nv:' + id, objId: id, reseau: 'EP', obs: 'Descente EP' + (o.p.cote ? ' ' + (o.p.cote === 'arriere' ? 'arrière' : 'avant') : '') + ' : non visitable', preco: 'Pose d\'un té de visite en pied de descente', nc: true, codes: [], cat: 'descente'});
  });
  Object.keys(an.objs).forEach(function(id){
    var o = an.objs[id], ty = T[o.t]; if (!ty.regard || o.t === 'regard_pub') return;
    var res = an.resPt[id], lr = /^(EU|EP|UN)$/.test(res) ? ' ' + libRes(res) : '', lib = (ty.boite ? 'Boîte de branchement' : 'Regard') + lr, net = res === 'EP' ? 'EP' : 'EU';
    if (o.p.tampon === 'beton'){
      var ep = res === 'EP';
      ajoute({cle: 'tampon:' + id, objId: id, reseau: net, obs: lib + ' : tampon béton', preco: 'Remplacement du tampon béton par un tampon fonte', nc: !ep, codes: [], cat: 'regard'});
    }
    if (o.p.tampon === 'absent'){ var obsT = lib + ' : sans tampon'; ajoute({cle: 'sanstampon:' + id, objId: id, reseau: net, obs: obsT, preco: 'Pose d\'un tampon fonte', nc: VC.ncAnomalie({reseau: net, observation: obsT}), codes: [], cat: 'regard', arbitrer: true}); }
    if (o.p.cunette === 'non' && res !== 'EP') ajoute({cle: 'cunette:' + id, objId: id, reseau: net, obs: lib + ' : sans cunette', preco: 'Création d\'une cunette', nc: true, codes: [], cat: 'regard'});
    if (o.p.acces === 'non') ajoute({cle: 'acces:' + id, objId: id, reseau: net, obs: lib + ' : non accessible', preco: 'Dégagement et mise à niveau du regard pour le rendre visitable', nc: true, codes: [], cat: 'regard'});
    if (ty.boite && an.boites[id]){
      an.boites[id].cols.forEach(function(t){
        if (t.res !== o.p.res && t.res !== 'UN') ajoute({cle: 'boite-col:' + id + ':' + t.id, objId: id, reseau: o.p.res === 'EP' ? 'EP' : 'EU', obs: 'Boîte de branchement ' + libRes(o.p.res) + ' : rejet au collecteur ' + libRes(t.res), preco: 'Reprise du branchement sur le collecteur ' + libRes(o.p.res), nc: true, codes: [], cat: 'inversion'});
      });
    }
  });
  return out;
}
/* Contrôles de complétude : « manque » à compléter avant de rendre le plan, « info » à vérifier */
/* fosse à arbitrer d'une source : '' sans doute ; sinon la décision de l'opérateur sur l'anomalie de la fosse (retenue : la fosse compte ;
   ecartee : non), à défaut 'arbitrer' ; une fosse que l'eau d'un autre appareil traverse sûrement est retenue d'office */
function fosseArbitrage(doc, an, id){
  var r = an.resObj[id], o = srcObj(an, id); if (!r || r.fosse || !r.fosseDouteuse || !o) return '';
  var cle = T[o.t].nat === 'EP' ? 'ep-fosse:' + id : 'fosse:' + r.fosseDouteuse, a = (an.anomalies || []).filter(function(x){ return x.cle === cle; })[0];
  if (!a) return '';
  var st = ((doc.decisions || {})[cle] || {}).st;
  return st === 'retenue' || st === 'ecartee' ? st : a.douteuse ? 'arbitrer' : 'retenue';
}
VC.fosseArbitrage = fosseArbitrage;
function controles(doc, an){
  var out = [];
  function c(id, niv, txt, cle){ out.push({id: id, niveau: niv, txt: txt, cle: cle + ':' + id}); }
  /* contrôles d'une source : point source, ou drain de collecte compté (m123 : lu par srcObj, nommé « Drain ») */
  function source(id, o, lib, r){
    if (!(o.p.meth || []).length) c(id, 'manque', lib + ' : méthode de test à indiquer', 'meth');
    if (r){
      if (r.etat === 'nonrelie') c(id, 'manque', lib + ' : non relié au réseau sur le dessin', 'relie');
      else if (r.etat === 'sansexu') c(id, 'manque', lib + ' : exutoire non dessiné' + (r.conflit ? ', tronçons ' + listeEt(r.conflit.map(libRes)) + ' réunis vers la même extrémité libre (indiquer le réseau du tronçon commun, ou le sens du tracé d\'une arrivée)' : r.ambigu ? ', extrémités libres de réseaux ' + listeEt(r.ambigu.map(libRes)) + (r.ambiguArrivee ? ' (prolonger le tracé, ou indiquer le sens du tracé d\'une arrivée)' : ' (prolonger le tracé jusqu\'à l\'exutoire)') : ' (prolonger le tracé ou indiquer le réseau du tronçon)'), 'exu');
      else if (r.etat === 'multiple') c(id, 'manque', lib + ' : relié à plusieurs réseaux (' + libsRejets(r.nets, an).join(', ') + ') : indiquer le sens d\'écoulement d\'un tronçon', 'multi');
      if (r.etat === 'ok' && r.sortiesLibres){ var pl = r.sortiesLibres.length > 1;
        c(id, 'manque', lib + (pl ? ' : sorties ' : ' : sortie ') + listeEt(r.sortiesLibres.map(libRes)) + (pl ? ' laissées libres à côté de l\'exutoire dessiné (les passer « À supprimer », les prolonger, ou indiquer le sens du tracé d\'une arrivée)' : ' laissée libre à côté de l\'exutoire dessiné (la passer « À supprimer », la prolonger, ou indiquer le sens du tracé d\'une arrivée)'), 'sortielibre'); }
      /* rejet des EP dans une autre destination resté à arbitrer (m125, décision D6) : comme la fosse, retenir ou écarter l'anomalie */
      var xr = null; if (r.etat === 'ok') rejetsDe(r).forEach(function(rj){ var x = ligneExu(rj.res, an); if (!xr && x && x.dest && x.ep && etatAnomalie(doc, an, x.ep.cle + ':' + id) === 'arbitrer') xr = x; });
      if (xr) c(id, 'manque', lib + ' : ' + xr.ep.obs + ' à arbitrer (retenir ou écarter l\'anomalie)', 'exuarbitrer');
      if (r.etat === 'ok' && fosseArbitrage(doc, an, id) === 'arbitrer') c(id, 'manque', lib + ' : fosse septique évitée seulement vers une extrémité laissée libre qui peut être une arrivée (indiquer le sens du tracé de l\'arrivée ou dessiner l\'exutoire, sinon retenir ou écarter l\'anomalie de la fosse)', 'fossedouteuse');
    }
  }
  Object.keys(an.objs).forEach(function(id){
    var o = an.objs[id], ty = T[o.t], lib = libObj(o), r = an.resObj[id];
    if (ty.role === 'source'){
      source(id, o, lib, r);
      /* autre appareil sans nom (m132 ; D3) : sans effet sur la conclusion */
      if (ty.nomLibre && !nomLibre(o.p)) c(id, 'manque', lib + ' : nom à indiquer', 'nom');
      if (o.t === 'descente'){
        if (!o.p.visitable) c(id, 'manque', 'Descente EP : visitable ou non à indiquer', 'visit');
        if (!o.p.cote) c(id, 'manque', 'Descente EP : façade avant ou arrière à indiquer pour le constat', 'cote');
      }
    }
    if (ty.regard && o.t !== 'regard_pub' && !o.p.tampon) c(id, 'info', lib + ' : tampon à indiquer', 'tampon');
    if (ty.boite && !/^(EU|EP|UN)$/.test(o.p.res || '') && an.resPt[id] === 'INC') c(id, 'manque', 'Boîte de branchement : réseau à indiquer', 'boiteres');
    /* destination nommée comme un puits (m151, D19), reliée ou non : comment elle est jugée, et l'objet à poser */
    var rpu = estDest(o.t) ? rappelPuits(destDe(o).nom) : ''; if (rpu) c(id, 'info', rpu, 'destpuits');
  });
  Object.keys(an.resObj).forEach(function(id){ if (an.objs[id]) return; var o = srcObj(an, id); if (o) source(id, o, libObj(o), an.resObj[id]); });
  var dits = {};
  an.pieces.forEach(function(p){
    var rp = an.resPiece[p.id]; if (!(rp && rp.contredit)) return;
    /* une fois par tuyau (un regard au milieu le coupe en deux pièces qui disent la même chose) ; un drain de collecte y est nommé « Drain »
       (nomTrace), comme dans ses autres contrôles */
    var txt = nomTrace(p.l.t, p.l.p) + ' ' + libRes(p.l.p.res) + ' : le dessin le relie à ' + rp.nets.map(function(x){ return libExu(x, an); }).join(', ');
    if (dits[p.l.id + '|' + txt]) return; dits[p.l.id + '|' + txt] = true; c(p.l.id, 'info', txt, 'contredit');
  });
  Object.keys(an.lignes).forEach(function(id){
    /* pas d'« extrémité libre » sur un drain : le drain d'infiltration (m122) disperse l'eau dans le sol ; la sortie non dessinée d'un
       drain de collecte (m123) prend le réseau de son tracé, sans message */
    var l = an.lignes[id]; if (l.t !== 'tr' || l.v.length < 2 || drainDe(l)) return;
    /* un ouvrage absent de ce plan (« À supprimer », « Projet ») qui relie encore d'autres tuyaux (raccordement direct) n'en fait pas une
       extrémité libre */
    var libres = [0, l.v.length - 1].filter(function(i){ var va = l.v[i].a; return !(va && (an.objs[va] || (an.adj['h:' + va] || []).length > 1)); });
    if (libres.length) c(id, 'info', 'Tronçon : extrémité' + (libres.length > 1 ? 's' : '') + ' libre' + (libres.length > 1 ? 's' : '') + ', non reliée' + (libres.length > 1 ? 's' : '') + ' à un objet', 'libre');
  });
  var ordre = {manque: 0, info: 1};
  out.sort(function(a, b){ return ordre[a.niveau] - ordre[b.niveau]; });
  return out;
}

/* ---------- Anomalies retenues : déduites (avec la décision du technicien) et ajoutées à la main ; numérotation stable ----------
   ext : anomalies du dossier de l'application (mode intégré, voir anomaliesInteg) */
function anomaliesDoc(doc, an, ext, o){
  if (ext) return anomaliesInteg(doc, an, ext, null, !!(o && o.telQuel));
  var liste = [];
  an.anomalies.forEach(function(a){
    var d = doc.decisions[a.cle] || {};
    var st = d.st || (a.arbitrer ? 'arbitrer' : 'retenue');
    liste.push(Object.assign({}, a, {st: st, obs: d.obs || a.obs, preco: d.preco != null && d.preco !== '' ? d.preco : a.preco, bulle: d.bulle || null, nc: d.nc != null ? d.nc : a.nc}));
  });
  (doc.anomManu || []).forEach(function(m){ if (m.objId && !an.objs[m.objId] && !indexDoc(doc)[m.objId]) return; liste.push(Object.assign({auto: false, cle: m.id}, m, {st: m.st || 'retenue'})); });
  var ordre = doc.ordre || (doc.ordre = []);
  liste.forEach(function(a){ if (ordre.indexOf(a.cle) < 0) ordre.push(a.cle); });
  liste.sort(function(a, b){ return ordre.indexOf(a.cle) - ordre.indexOf(b.cle); });
  var k = 0;
  if (an.ref){
    var nums = {}; anomaliesDoc(doc, an.ref).forEach(function(a){ if (a.num){ nums[a.cle] = a.num; k = Math.max(k, a.num); } });
    liste.forEach(function(a){ a.num = a.st === 'retenue' ? (nums[a.cle] || ++k) : null; });
  } else liste.forEach(function(a){ a.num = a.st === 'retenue' ? ++k : null; });
  return liste;
}
function conclusion(liste, an){
  var ret = liste.filter(function(a){ return a.st === 'retenue'; });
  if (ret.some(function(a){ return a.nc; })) return 'non_conformes';
  /* plan PDF hors de l'éditeur : le dessin retient une anomalie que la liste du dossier n'a pas encore (croquis fait avec une version
     précédente, pas encore rouvert) : aucune conformité n'est proposée */
  if (liste.some(function(a){ return a.st === 'horsdossier'; })) return 'croquis';
  /* pas de conformité proposée tant qu'un équipement n'a pas de rejet établi */
  if (Object.keys(an.resObj).some(function(id){ return an.resObj[id].etat !== 'ok'; })) return 'incomplet';
  /* ni tant qu'une fosse septique peut-être traversée (évitée seulement vers une extrémité libre qui peut être une arrivée) est à arbitrer */
  if (liste.some(function(a){ return a.douteuse && a.st === 'arbitrer'; })) return 'fosse';
  /* ni tant qu'une autre anomalie reste à arbitrer : elle n'est jamais comptée conforme (consigne du 13 nov. 2026, m119) ; boîte de
     branchement manquante et regard sans tampon (à arbitrer d'office) sont nommés. Cela remplace « Conformes » et « Conformes avec
     réserves » seulement : sans appareil sur le plan ni anomalie retenue, rien n'est proposé, comme avant */
  var arb = liste.filter(function(a){ return a.st === 'arbitrer'; }), nb = Object.keys(an.resObj).length;
  if (arb.length && (ret.length || nb)) return arb.length > 1 ? 'plusieurs' : /^ep-exu:/.test(arb[0].cle) ? 'exu' : /^sansboite:/.test(arb[0].cle) ? 'boite' : /^sanstampon:/.test(arb[0].cle) ? 'tampon' : 'arbitrer';
  if (ret.length) return 'reserves';
  return nb ? 'conformes' : '';
}
VC.anomaliesDoc = anomaliesDoc; VC.conclusion = conclusion;

/* ---------- Mode intégré : les anomalies du dossier de l'application font référence ----------
   ext : enregistrements du dossier, dans l'ordre de l'application (A1, A2…), brouillons compris :
   {id, reseau, observation, preconisation, localisation, installation, nc, photos, brouillon, croquis?: {cle, objId, auto: {obs, preco, reseau, nc, installation}}}.
   Une anomalie du dessin retenue devient un enregistrement relié par sa clé ; le croquis garde les décisions et la place des bulles.
   Un enregistrement resté tel que le croquis l'a créé suit le dessin ; dès qu'il est modifié (texte, photo, localisation…), c'est lui qui fait foi. */
var REGLES_LIGNE = /^(eu-ep|eu-inf|eu-sol|eu-garg|eu-milieu|eu-puits|eu-exu|ep-eu|ep-fosse|ep-puits|ep-exu|dep-nv):/;
/* non-conformité ou réserve : l'application remplace cette règle par la sienne (anomNC) */
VC.ncAnomalie = function(r){
  if (r.nc === true || r.nc === false) return r.nc;
  if (r.reseau !== 'EP') return true;
  return !/\btampons?\b[^.;]*\bb[ée]ton\b/i.test(String(r.observation || ''));
};
function lienCle(r){ var c = r && r.croquis && r.croquis.cle; return typeof c === 'string' ? c : ''; }
function recIntact(r){
  var au = r && r.croquis && r.croquis.auto; if (!au || r.croquis.garde) return false;
  return !(r.photos || []).length && !r.brouillon && !r.photoNonRequise && (r.observation || '') === (au.obs || '') && (r.preconisation || '') === (au.preco || '') && r.reseau === au.reseau
    && !String(r.localisation || '').trim() && (r.installation || '') === (au.installation || '') && (r.nc == null || r.nc === au.nc);
}
/* champs de la copie d'une anomalie retirée que le technicien avait retouchés : la copie y diffère de la valeur que le dessin donnait alors
   (sv.auto) ; sans valeurs du dessin notées (copie plus ancienne), tout revient tel quel */
function copieRetouchee(sv){
  var sa = sv && sv.auto && typeof sv.auto === 'object' ? sv.auto : null;
  if (!sa) return {obs: true, preco: true, reseau: true, nc: true, installation: true};
  return {obs: String(sv.observation || '') !== String(sa.obs || ''), preco: String(sv.preconisation || '') !== String(sa.preco || ''), reseau: sv.reseau !== sa.reseau,
    nc: typeof sv.nc === 'boolean' && sv.nc !== sa.nc, installation: String(sv.installation || '') !== String(sa.installation || '')};
}
function depuisRec(r){ return {appId: r.id, reseau: r.reseau === 'EP' ? 'EP' : 'EU', obs: r.observation || '', preco: r.preconisation || '', nc: VC.ncAnomalie(r), photos: (r.photos || []).length, brouillon: !!r.brouillon, loc: r.localisation || ''}; }
/* anomalies du dessin : déduites, plus celles ajoutées sur un objet du croquis (doc.anomManu) */
function reglesInteg(doc, an, idx){
  var out = an.anomalies.slice();
  (doc.anomManu || []).forEach(function(m){
    if (m.objId && !an.objs[m.objId] && !idx[m.objId]) return;
    out.push({cle: m.id, objId: m.objId || null, reseau: m.reseau === 'EP' ? 'EP' : 'EU', obs: m.obs || '', preco: m.preco || '', nc: m.nc !== false, auto: false, manu: true, stManu: m.st, cat: 'autre', codes: [], bulle: m.bulle || null, mCopie: m.surCopie || null});
  });
  return out;
}
/* nature du dessin d (obs, reseau, nc) qui est un jugement : la règle de l'application ne la donne pas sur le texte du dessin (jugement des
   EP d'une destination : m127) ; jamais une réserve hors EP (res : réseau de l'enregistrement) */
function ncJugee(d, res){ return VC.ncAnomalie({reseau: d.reseau, observation: d.obs}) !== !!d.nc && (!!d.nc || res === 'EP'); }
/* État voulu sur l'état des lieux : liste numérotée comme le dossier, enregistrements à retirer */
function integEdl(doc, an, ext, forcer, telQuel){
  forcer = forcer || {};
  var idx = indexDoc(doc), regles = reglesInteg(doc, an, idx), parRegle = {}, parCle = {}, liste = [], retirer = {}, sauv = doc.sauvegardes || {};
  regles.forEach(function(a){ parRegle[a.cle] = a; });
  ext.forEach(function(r){ var c = lienCle(r); if (c && parRegle[c] && !parCle[c]) parCle[c] = r; });
  var reprises = {}, evinces = {}, libres = ext.filter(function(r){ var cr = r.croquis; return !!cr && !lienCle(r) && typeof cr.regle === 'string' && typeof cr.texte === 'string' && !(typeof cr.objId === 'string' && cr.objId); });
  libres.forEach(function(r){
    var cr = r.croquis, memes = libres.filter(function(x){ return x !== r && x.croquis.regle === cr.regle && x.croquis.texte === cr.texte; });
    var rs = regles.filter(function(a){ var d0 = doc.decisions[a.cle] || {}, x = parCle[a.cle]; return !a.manu && !(x ? false : sauv[a.cle]) && (!x || (!reprises[x.id] && !evinces[x.id] && recIntact(x))) && a.cle.split(':')[0] === cr.regle && a.obs === cr.texte && (d0.st || (a.arbitrer ? 'arbitrer' : 'retenue')) === 'retenue'; });
    /* une règle libre d'abord ; sinon une règle dont l'enregistrement, créé par ce croquis, est intact : il laisse la place à l'anomalie gardée */
    var rl = rs.filter(function(a){ return !parCle[a.cle]; }), choix = rl.length ? rl : rs;
    if (choix.length === 1 && !memes.length){ var x0 = parCle[choix[0].cle]; if (x0) evinces[x0.id] = x0; parCle[choix[0].cle] = r; reprises[r.id] = choix[0].cle; }
  });
  regles.forEach(function(a){
    var d = doc.decisions[a.cle] || {}, st = d.st || a.stManu || (a.arbitrer ? 'arbitrer' : 'retenue'), r = parCle[a.cle];
    var it = Object.assign({}, a, {st: st, bulle: d.bulle || a.bulle || null, r0: {obs: a.obs, preco: a.preco || '', reseau: a.reseau, nc: !!a.nc}});
    delete it.stManu;
    if (r && st !== 'retenue'){
      /* un enregistrement qui a des photos n'est retiré qu'après confirmation (forcer) ; hors de l'éditeur, rien n'est retiré */
      if (telQuel || ((r.photos || []).length && !forcer[r.id])) it.st = st = 'retenue';
      else { retirer[r.id] = r; r = null; }
    }
    if (r) Object.assign(it, depuisRec(r));
    else {
      /* une anomalie retirée du dossier reprend sa saisie (copie : texte, localisation, ligne, nature…) quand on la retient de nouveau ;
         une retouche faite ensuite dans le croquis prime sur la copie, et « Annuler » la défait sans toucher à la copie. Ce que personne
         n'avait retouché dans la copie suit le dessin d'aujourd'hui (le texte, le réseau ou la nature ont pu changer entre-temps) */
      var sv = sauv[a.cle] && typeof sauv[a.cle] === 'object' ? sauv[a.cle] : null, rt = (a.manu ? a.mCopie : d.surCopie) || {}, vt = a.manu ? {obs: a.obs, preco: a.preco, nc: a.nc} : d;
      var apres = function(k){ return !!sv && rt[k] === (sv.seq || 0) && vt[k] != null && (k !== 'obs' || String(vt[k]).trim() !== ''); };
      if (sv){
        var ret = copieRetouchee(sv);
        it.obs = apres('obs') ? vt.obs : ret.obs && sv.observation != null ? String(sv.observation) : a.obs;
        it.preco = apres('preco') ? vt.preco : ret.preco && sv.preconisation != null ? String(sv.preconisation) : a.preco || '';
        if (ret.reseau && (sv.reseau === 'EU' || sv.reseau === 'EP')) it.reseau = sv.reseau;
        /* nature : retouchée depuis, retouchée dans la copie, ou celle de la copie si le dessin n'en a pas changé. Sinon (copie sans nature
           écrite, ou avec celle du dessin d'alors, qui a changé), comme en place (reconcilier) : celle du dessin d'aujourd'hui si c'est un
           jugement (ncJugee : jugement des EP d'une destination, m127), sinon la règle de l'application, sur le texte et le réseau retenus
           (texte « … tampon béton » : réserve ; un tampon béton passé en EP dont le texte nomme un défaut reste non conforme). Rien n'est
           écrit à la recréation quand cette règle donne la nature retenue (ncLibre) */
        if (apres('nc')) it.nc = !!vt.nc;
        else if (typeof sv.nc === 'boolean' && (ret.nc || sv.nc === !!a.nc)) it.nc = sv.nc;
        else {
          var nL = VC.ncAnomalie({reseau: it.reseau, observation: it.obs});
          it.nc = ncJugee(a, it.reseau) ? !!a.nc : nL;
          if (it.nc === nL) it.ncLibre = true;
        }
      }
      else if (a.manu){ it.obs = a.obs; it.preco = a.preco; it.nc = a.nc; }
      else { it.obs = d.obs || a.obs; it.preco = d.preco != null && d.preco !== '' ? d.preco : a.preco; it.nc = d.nc != null ? d.nc : a.nc; }
      /* hors de l'éditeur (plans PDF) : seulement ce qui est dans le dossier */
      if (telQuel && st === 'retenue') it.st = st = 'horsdossier';
      it.creer = st === 'retenue';
    }
    liste.push(it);
  });
  ext.forEach(function(r){
    var c = lienCle(r);
    if ((c && parCle[c] === r) || reprises[r.id]) return;
    /* enregistrement intact remplacé par l'anomalie gardée qui revient */
    if (evinces[r.id] && !telQuel){ retirer[r.id] = r; return; }
    /* le dessin ne produit plus cette anomalie : retirée si personne n'y a touché, sinon gardée et signalée */
    if (c && !parRegle[c] && (recIntact(r) || (doc.decisions[c] && doc.decisions[c].supprimee === true)) && !telQuel){ retirer[r.id] = r; return; }
    var oid = r.croquis && r.croquis.objId, d = doc.decisions['app:' + r.id] || {};
    liste.push(Object.assign({cle: 'app:' + r.id, auto: false, dossier: true, objId: oid && idx[oid] ? oid : null, st: 'retenue', bulle: d.bulle || null, orpheline: !!c, cat: 'autre', codes: []}, depuisRec(r)));
  });
  /* numéros : ceux du dossier pour les enregistrements gardés, puis les créations dans l'ordre du croquis */
  var ordre = doc.ordre || (doc.ordre = []), pos = {}, k = 0;
  liste.forEach(function(a){ if (ordre.indexOf(a.cle) < 0) ordre.push(a.cle); });
  ext.forEach(function(r){ if (!retirer[r.id]) pos[r.id] = ++k; });
  liste.filter(function(a){ return a.creer; }).sort(function(a, b){ return ordre.indexOf(a.cle) - ordre.indexOf(b.cle); }).forEach(function(a){ a.num = ++k; });
  liste.forEach(function(a){ if (a.appId) a.num = pos[a.appId]; else if (!a.creer) a.num = null; });
  liste.sort(function(a, b){ return (a.num || 1e9) - (b.num || 1e9) || ordre.indexOf(a.cle) - ordre.indexOf(b.cle); });
  return {liste: liste, retirer: retirer, regles: parRegle, evinces: evinces};
}
function anomaliesInteg(doc, an, ext, forcer, telQuel){
  if (!an.ref) return integEdl(doc, an, ext, forcer, telQuel).liste;
  /* après l'avant-projet : numéros et textes de l'état des lieux, anomalies que le projet laisse */
  var base = integEdl(doc, an.ref, ext, forcer, telQuel).liste, parCle = {}, k = 0, liste = [];
  base.forEach(function(a){ parCle[a.cle] = a; if (a.num) k = Math.max(k, a.num); });
  an.anomalies.forEach(function(a){
    var b = parCle[a.cle], d = doc.decisions[a.cle] || {}, st = b ? b.st : d.st || (a.arbitrer ? 'arbitrer' : 'retenue'), it = Object.assign({}, a, {st: st, bulle: d.bulle || null});
    if (b) ['appId', 'obs', 'preco', 'nc', 'reseau', 'photos', 'brouillon', 'loc', 'num'].forEach(function(f){ if (b[f] !== undefined) it[f] = b[f]; });
    /* produite par le seul projet : contrôle de l'avant-projet, hors du dossier, sans numéro du dossier */
    else { it.obs = d.obs || a.obs; it.preco = d.preco != null && d.preco !== '' ? d.preco : a.preco; it.nc = d.nc != null ? d.nc : a.nc; it.projet = true; it.num = null; }
    if (st !== 'retenue') it.num = null;
    liste.push(it);
  });
  base.forEach(function(a){ if (!a.auto) liste.push(a); });
  liste.sort(function(a, b){ return (a.num || 1e9) - (b.num || 1e9); });
  return liste;
}
/* Copie d'une anomalie retirée du dossier, hors de l'annulation du croquis : la retenir de nouveau, ou annuler, la rend telle quelle.
   seq : rang de la copie ; une retouche faite ensuite dans le croquis note ce rang (surCopie) et prime sur elle */
function copieRetrait(doc, cle, r){
  if (!doc.sauvegardes || typeof doc.sauvegardes !== 'object' || Array.isArray(doc.sauvegardes)) doc.sauvegardes = {};
  doc.seq = (isFinite(doc.seq) ? +doc.seq : 0) + 1;
  doc.sauvegardes[cle] = {id: r.id, createdAt: r.createdAt, observation: r.observation || '', preconisation: r.preconisation || '', localisation: r.localisation || '', installation: r.installation || '',
    reseau: r.reseau === 'EP' ? 'EP' : 'EU', nc: typeof r.nc === 'boolean' ? r.nc : undefined, photoNonRequise: !!r.photoNonRequise, categorie: r.categorie || '',
    auto: r.croquis && r.croquis.auto ? Object.assign({}, r.croquis.auto) : null, garde: !!(r.croquis && r.croquis.garde), seq: doc.seq};
}
VC.copieRetrait = copieRetrait;
/* Opérations qui mettent les anomalies du dossier en accord avec le croquis (état des lieux) :
   {creer: [champs], maj: [{id, champs}], retirer: [id], doc: bool}. Le texte d'un enregistrement retiré par une décision
   est gardé dans doc.decisions : retenir à nouveau l'anomalie le rend. o.forcer : enregistrements à photos dont le retrait est confirmé. */
function reconcilier(doc, an, ext, o){
  o = o || {};
  if (!an || an.mode !== 'edl') an = analyser(doc, 'edl');
  var forcer = {}; (o.forcer || []).forEach(function(id){ forcer[id] = true; });
  if (!doc.sauvegardes || typeof doc.sauvegardes !== 'object' || Array.isArray(doc.sauvegardes)) doc.sauvegardes = {};
  var R = integEdl(doc, an, ext, forcer), ops = {creer: [], maj: [], retirer: [], doc: false, autres: {}}, lignes = null, autresG = null, parId = {};
  ext.forEach(function(r){ parId[r.id] = r; });
  /* ligne du constat de l'équipement en cause (WC, gouttières avant…) : l'anomalie rend cette ligne non conforme. Une anomalie posée à la
     main sur un objet (bibliothèque ou saisie libre) va sur la ligne de cet objet, un lavabo sur « Évier » : le mot « lavabo » de son texte
     ne la range pas en salle de bain. Un objet compté sur une ligne « Autres » du croquis rend null (m133, M2 : un autre appareil ; m143,
     décision D9 : toute ligne « Autres », celle d'une chaudière, d'une attente, d'un drain, point ou drain de collecte, d'un siphon de cour
     ou d'un trop-plein aussi) : l'identifiant de cette ligne au constat, l'application seule le connaît (vcApparier) ; ops.autres[id de
     l'enregistrement] nomme alors la ligne du croquis (id de constatDeduit), et l'application y range l'anomalie (vcRangerAutres,
     index.html) */
  function ligneDe(a){
    if (!a.objId || !(REGLES_LIGNE.test(a.cle) || a.manu)) return '';
    if (!lignes){
      lignes = {}; autresG = {};
      constatDeduit(doc, an).rows.forEach(function(r){ r.objets.forEach(function(id){ if (r.std) lignes[id] = r.id; else autresG[id] = r.id; }); });
    }
    return lignes[a.objId] || (autresG[a.objId] ? null : '');
  }
  var idxD = indexDoc(doc), sauv = doc.sauvegardes || {};
  R.liste.forEach(function(a){
    if (a.creer){
      var li0 = ligneDe(a), inst = li0 === null ? '' : li0, sv = sauv[a.cle], c = {reseau: a.reseau, observation: a.obs, preconisation: a.preco || '', nc: !!a.nc, installation: inst, categorie: a.cat || 'autre',
        croquis: {cle: a.cle, objId: a.objId || null, codes: (a.codes || []).slice(), auto: {obs: a.r0.obs, preco: a.r0.preco, reseau: a.r0.reseau, nc: a.r0.nc, installation: inst}}};
      if (sv){
        /* retenue de nouveau (ou retrait annulé) : l'anomalie revient telle qu'elle était dans le dossier */
        var ret = copieRetouchee(sv), sa = sv.auto && typeof sv.auto === 'object' ? sv.auto : null;
        ['id', 'createdAt', 'localisation', 'photoNonRequise', 'categorie'].forEach(function(k){ if (sv[k] != null) c[k] = sv[k]; });
        /* ligne du constat : celle de la copie si le technicien l'avait changée, sinon celle du dessin d'aujourd'hui */
        if (sv.installation != null && ret.installation) c.installation = sv.installation;
        /* nature : celle de la copie, retouchée depuis, ou celle du dessin d'aujourd'hui (integEdl) ; laissée à la règle de l'application
           quand celle-ci la donne (ncLibre : rien d'écrit) */
        c.nc = a.ncLibre ? null : !!a.nc;
        /* valeurs du dessin notées : celles de la copie pour ce qui avait été retouché (la retouche reste reconnue), celles d'aujourd'hui
           pour le reste (elles suivront le dessin) */
        if (sa){ var au0 = c.croquis.auto; c.croquis.auto = {obs: ret.obs ? sa.obs : au0.obs, preco: ret.preco ? sa.preco : au0.preco, reseau: ret.reseau ? sa.reseau : au0.reseau, nc: ret.nc ? sa.nc : au0.nc, installation: ret.installation ? sa.installation : au0.installation}; }
        if (sv.garde) c.croquis.garde = true;
        delete sauv[a.cle]; ops.doc = true;
      }
      ops.creer.push(c);
      return;
    }
    /* gardée alors que le dessin ne la produit plus : marquée (jamais retirée d'office), sans codes de préconisation, sans objet effacé */
    if (a.orpheline && a.appId && parId[a.appId]){
      var ro = parId[a.appId], cr = Object.assign({}, ro.croquis), chg = false;
      if ((cr.codes || []).length){ cr.codes = []; chg = true; }
      if (!cr.garde){ cr.garde = true; chg = true; }
      if (cr.orpheline !== true){ cr.orpheline = true; chg = true; }
      if (cr.objId && !idxD[cr.objId]){ cr.objEfface = cr.objId; cr.objId = null; chg = true; }
      /* objet de sa règle de nouveau effacé (« Rétablir ») : l'anomalie revient à la place choisie par le technicien, confirmée */
      if (!cr.objId && typeof cr.place === 'string' && idxD[cr.place]){ cr.objId = cr.place; cr.confirmee = true; delete cr.objEfface; chg = true; }
      if (chg) ops.maj.push({id: ro.id, champs: {croquis: cr}});
      return;
    }
    var r = a.appId && a.r0 && parId[a.appId]; if (!r) return;
    var au = (r.croquis && r.croquis.auto) || null, ch = {}, nAu = Object.assign({}, au || {}), n = 0;
    function suit(champ, k, val, actuel){ if (au && actuel === au[k] && val !== au[k]){ ch[champ] = val; nAu[k] = val; n++; } }
    if (au){
      suit('observation', 'obs', a.r0.obs, r.observation || '');
      suit('preconisation', 'preco', a.r0.preco, r.preconisation || '');
      suit('reseau', 'reseau', a.r0.reseau, r.reseau);
      /* nature laissée à la règle de l'application (r.nc absent) : elle suit le réseau et le texte, sauf un jugement du dessin (ncJugee :
         jugement des EP d'une destination, m127) que cette règle ne donne pas sur l'enregistrement : il y est écrit, comme à la création
         (vcAppliquer), que le dessin vienne d'en changer ou non (enregistrement revenu en EP). Une nature écrite égale à celle du dessin noté
         suit le dessin quand il en change : écrite si c'est un jugement, sinon effacée (null : la règle, comme à la recréation d'une copie ;
         texte « … tampon béton » : réserve ; un tampon béton passé en EP dont le texte nomme un défaut reste non conforme) ; une nature
         retouchée reste la sienne */
      var resN = ch.reseau || r.reseau, jugeN = ncJugee(a.r0, resN);
      if (r.nc != null){ if (r.nc === au.nc && a.r0.nc !== au.nc){ ch.nc = jugeN ? a.r0.nc : null; nAu.nc = a.r0.nc; n++; } }
      else {
        if (au.nc !== a.r0.nc){ nAu.nc = a.r0.nc; n++; }
        if (jugeN && VC.ncAnomalie({reseau: resN, observation: ch.observation != null ? ch.observation : r.observation}) !== a.r0.nc){ ch.nc = a.r0.nc; n++; }
      }
      /* objet compté sur une ligne « Autres » (m133, M2 : un autre appareil ; m143 : toute ligne « Autres ») : installation laissée à
         l'application, qui en suit la valeur notée comme ici. Une ligne du formulaire notée ici (l'objet y était compté : p.row d'un autre
         appareil, type changé) revient d'abord à vide, comme avant m133, si personne n'y a touché : l'anomalie n'y reste pas en attendant
         l'application, qui ne range rien sans constat */
      var li = ligneDe(a);
      if (li === null){
        ops.autres[r.id] = autresG[a.objId];
        if (ROWS_STD.some(function(s){ return s[0] === au.installation; })) suit('installation', 'installation', '', r.installation || '');
      }
      else suit('installation', 'installation', li, r.installation || '');
    }
    var codes = (a.codes || []).slice(), codesChange = JSON.stringify(r.croquis.codes || []) !== JSON.stringify(codes);
    /* anomalie gardée reprise par la règle (croquis refait) : elle en prend la clé */
    var reprise = lienCle(r) !== a.cle, crN = Object.assign({}, r.croquis, {cle: a.cle, objId: a.objId || null, codes: codes}, au ? {auto: nAu} : {});
    if (reprise){ delete crN.regle; delete crN.place; delete crN.cleAvant; }
    /* texte actuel du dessin, gardé quand « auto » ne le porte pas (anomalie reprise, ou observation retouchée avant que le dessin change) :
       après une suppression du croquis, un croquis refait la reprend encore */
    var tx = a.r0.obs, besoin = !au || nAu.obs !== tx, texteChg = false;
    if (besoin && crN.texte !== tx){ crN.texte = tx; texteChg = true; }
    else if (!besoin && crN.texte != null){ delete crN.texte; texteChg = true; }
    if (crN.objId) delete crN.objEfface;
    /* la règle la produit de nouveau : plus orpheline (ni confirmée comme telle) */
    var plusOrph = crN.orpheline != null || crN.confirmee != null; if (plusOrph){ delete crN.orpheline; delete crN.confirmee; }
    if (n || codesChange || reprise || texteChg || plusOrph || (r.croquis.objId || null) !== (a.objId || null)) ops.maj.push({id: r.id, champs: Object.assign(ch, {croquis: crN})});
  });
  Object.keys(R.retirer).forEach(function(id){
    var r = R.retirer[id], c = lienCle(r);
    ops.retirer.push(id);
    /* l'enregistrement intact remplacé par une anomalie gardée n'a rien à garder */
    if (c && !R.evinces[id]){ copieRetrait(doc, c, r); ops.doc = true; }
  });
  /* r6 : anomalie du dossier placée sur un objet effacé depuis (placée à la main, ou gardée) : elle n'a plus de place sur le plan */
  ext.forEach(function(r){
    var cr = r.croquis; if (!cr || R.retirer[r.id] || ops.maj.some(function(m){ return m.id === r.id; })) return;
    if (typeof cr.objId === 'string' && cr.objId && !idxD[cr.objId]) ops.maj.push({id: r.id, champs: {croquis: Object.assign({}, cr, {objId: null, objEfface: cr.objId})}});
    /* l'objet effacé revient (« Annuler ») : l'anomalie y retrouve sa place */
    else if (!cr.objId && typeof cr.objEfface === 'string' && idxD[cr.objEfface]){ var cr2 = Object.assign({}, cr, {objId: cr.objEfface}); delete cr2.objEfface; ops.maj.push({id: r.id, champs: {croquis: cr2}}); }
  });
  return ops;
}
/* L'anomalie reliée a été supprimée dans le dossier : le croquis l'écarte, sinon elle reviendrait */
function ecarterAnomalie(doc, cle){
  if (!cle) return false;
  var m = (doc.anomManu || []).filter(function(x){ return x.id === cle; })[0];
  if (m) m.st = 'ecartee'; else (doc.decisions[cle] = doc.decisions[cle] || {}).st = 'ecartee';
  return true;
}
VC.reconcilier = reconcilier; VC.ecarterAnomalie = ecarterAnomalie; VC.recIntact = recIntact;
var CONCL = {conformes: 'Conformes', non_conformes: 'Non conformes', reserves: 'Conformes avec réserves', incomplet: 'À compléter : un équipement n\'a pas de rejet établi',
  fosse: 'À compléter : fosse septique à arbitrer (une extrémité laissée libre peut être une arrivée)',
  croquis: 'À compléter : le croquis retient une anomalie absente de la liste du dossier (rouvrir le croquis)',
  exu: 'À compléter : rejet des eaux pluviales à arbitrer', boite: 'À compléter : absence de boîte de branchement à arbitrer', tampon: 'À compléter : regard sans tampon à arbitrer',
  arbitrer: 'À compléter : une anomalie reste à arbitrer', plusieurs: 'À compléter : plusieurs anomalies restent à arbitrer'};
VC.CONCL = CONCL;

/* État d'une anomalie (m119) : 'retenue', 'arbitrer' ou 'ecartee', comme anomaliesDoc et le mode intégré (décision du technicien, sinon
   « à arbitrer » d'office pour a.arbitrer) ; saisie à la main : son état (m.st). '' : anomalie absente. Lit an.anomalies, doc.decisions et
   doc.anomManu, sans rien écrire (anomaliesDoc écrit doc.ordre). */
function etatAnomalie(doc, an, cle){
  var d = (doc.decisions || {})[cle] || {}, m = (doc.anomManu || []).filter(function(x){ return x.id === cle; })[0];
  if (m) return d.st || m.st || 'retenue';
  var a = (an.anomalies || []).filter(function(x){ return x.cle === cle; })[0];
  if (!a) return '';
  return d.st || (a.arbitrer ? 'arbitrer' : 'retenue');
}
/* Une anomalie de la ligne de la source id reste à arbitrer : la ligne n'est pas déclarée conforme (m119). Ce sont les règles de
   REGLES_LIGNE, une saisie à la main posée sur la source (comme ligneDe) et la fosse septique douteuse que son eau traverse peut-être
   (fosseArbitrage : l'anomalie fosse:F est posée sur la fosse, mais vise le raccordement de chaque source qui y passe, en EU comme en EP).
   Une anomalie qui ne nomme pas de ligne (sans boîte, sans tampon) ne joue que sur la conclusion. */
function ligneArbitrer(doc, an, id){
  return (an.anomalies || []).some(function(a){ return a.objId === id && REGLES_LIGNE.test(a.cle) && etatAnomalie(doc, an, a.cle) === 'arbitrer'; })
    || (doc.anomManu || []).some(function(m){ return m.objId === id && etatAnomalie(doc, an, m.id) === 'arbitrer'; })
    || fosseArbitrage(doc, an, id) === 'arbitrer';
}
VC.etatAnomalie = etatAnomalie; VC.ligneArbitrer = ligneArbitrer;
/* État de la fiche d'une source (tête de la fiche de l'éditeur) : {cls : 'ok', 'ko' ou 'att', txt}. liste : anomaliesDoc ; mode : 'edl' ou 'avp' */
function etatSourceDe(doc, an, liste, mode, id){
  var r = an.resObj[id], a = liste.filter(function(x){ return x.objId === id && x.st === 'retenue'; });
  if (!r) return {cls: 'att', txt: mode === 'avp' ? 'Hors de l\'avant-projet' : 'Projet : non analysé dans l\'état des lieux'};
  if (r.etat === 'nonrelie') return {cls: 'ko', txt: 'Non relié : tracez un tronçon depuis cet objet'};
  if (r.etat === 'sansexu') return {cls: 'att', txt: r.conflit ? 'Exutoire non dessiné : tronçons ' + listeEt(r.conflit.map(libRes)) + ' réunis vers la même extrémité libre, indiquez le réseau du tronçon commun, ou le sens du tracé d\'une arrivée' : r.ambigu ? 'Exutoire non dessiné : extrémités libres de réseaux ' + listeEt(r.ambigu.map(libRes)) + (r.ambiguArrivee ? ', prolongez le tracé ou indiquez le sens du tracé d\'une arrivée' : ', prolongez le tracé jusqu\'à l\'exutoire') : 'Exutoire non dessiné : prolongez le tracé ou indiquez le réseau du tronçon'};
  if (r.etat === 'multiple') return {cls: 'ko', txt: 'Relié à plusieurs réseaux : indiquez le sens d\'écoulement'};
  var txt = 'Rejet : ' + libExu(r.res, an) + (/^(EU|EP|UN)$/.test(r.res) && r.gest ? ' ' + GEST_LIB[r.gest] : '') + (r.presume ? ' (d\'après le tronçon)' : '') + auDelaTxt(r, an);
  if (fosseArbitrage(doc, an, id) === 'arbitrer' && !a.length) return {cls: 'att', txt: txt + ' · fosse septique à arbitrer : une extrémité laissée libre peut être une arrivée'};
  /* une anomalie de la source reste à arbitrer : en attente, jamais « ok » (m119) */
  var aa = liste.filter(function(x){ return x.objId === id && x.st === 'arbitrer'; });
  if (!a.length && aa.length) return {cls: 'att', txt: txt + ' · anomalie' + (aa.length > 1 ? 's' : '') + ' à arbitrer'};
  return a.length ? {cls: 'ko', txt: txt + ' · anomalie' + (a.length > 1 ? 's' : '') + ' n° ' + a.map(function(x){ return x.num; }).join(', ')} : {cls: 'ok', txt: txt};
}
VC.etatSource = etatSourceDe;

/* ---------- Constat déduit : lignes de l'application (nombre, raccordement, conformité, méthodes) ---------- */
var ROWS_STD = [['wc', 'EU', 'WC'], ['lavelinge', 'EU', 'Lave-linge'], ['evier', 'EU', 'Évier'], ['sdb', 'EU', 'Salle de bain (douche ou baignoire et lavabo)'], ['cuisine', 'EU', 'Cuisine (évier, lave-vaisselle)'], ['siphon', 'EU', 'Siphon de garage'],
  ['gout_av', 'EP', 'Gouttière(s) avant'], ['gout_ar', 'EP', 'Gouttière(s) arrière'], ['grilles', 'EP', 'Grilles'], ['siphon_sol', 'EP', 'Siphon de sol']];
var RACC_LIB = {EU_D: 'Réseau EU départemental', EU_T: 'Réseau EU territorial', EP_D: 'Réseau EP départemental', EP_T: 'Réseau EP territorial', UN_D: 'Réseau unitaire départemental', UN_T: 'Réseau unitaire territorial', FOSSE: 'Fosse septique', MILIEU: 'Milieu naturel', PUITS: 'Puits', GARG: 'Gargouille', INF: 'Puisard (infiltration)'};
/* cases des ouvrages de récupération des EP du constat (EP_RECUP de l'application), dans l'ordre du formulaire : texte du panneau */
var RECUP_LIB = [['puisard', 'puisard'], ['recup', 'récupérateur'], ['infil', 'infiltration diffuse'], ['autre', 'indéterminé/autres']];
/* Raccordement d'un équipement pour le constat : code de l'application (vide si le formulaire n'en a pas), libellé, conformité d'après le réseau atteint.
   arbL : une anomalie de sa ligne reste à arbitrer (ligneArbitrer) : code, libellé et case gardés, mais pas de conformité (ok true devient null ;
   ok false reste, m119).
   etEP : état de l'anomalie de la règle EP fixe de l'exutoire (puits, m120 ; etatAnomalie) : absente ou écartée, la ligne EP est conforme ;
   sinon (retenue, à arbitrer), ok null : le dossier la juge par l'anomalie (« non » si elle est NC ; si on en fait une réserve, « oui » quand
   la ligne a un code du formulaire, milieu naturel, puits (m150 : ligne que le croquis y pose, valeur non retouchée) ou gargouille, sinon
   la conformité reste à cocher à la main). Le code du raccordement n'entre pas ici : le puits (PUITS) suit cette règle comme le milieu
   naturel avant m150 ;
   de même pour l'anomalie EP d'une autre destination (m125, décision D7 : jamais d'après son jugement).
   an : l'analyse, qui porte les champs d'une autre destination (an.exu) */
function raccInfo(r, groupe, arb, arbL, etEP, an){
  if (!r || r.etat !== 'ok') return {code: '', lib: '', ok: null};
  var conf = function(ok){ return ok && arbL ? null : ok; };
  if (r.fosse || arb === 'retenue') return {code: 'FOSSE', lib: RACC_LIB.FOSSE, ok: false};
  /* fosse à arbitrer (fosseArbitrage) : raccordement et conformité laissés à l'opérateur tant qu'il ne l'a ni retenue ni écartée */
  if (arb === 'arbitrer') return {code: '', lib: 'Fosse septique à arbitrer (extrémité laissée libre à orienter)', ok: null};
  var res = r.res, ep = groupe !== 'EU';
  /* exutoire de la table : sa place au constat, conforme en EP (sauf règle EP fixe : d'après son anomalie), non conforme en EU ; recup : la
     case des ouvrages de récupération des EP (puisard : aussi l'ancienne marque) */
  var xe = ligneExu(res, an);
  if (xe){
    var okx = ep && xe.ep ? (!etEP || etEP === 'ecartee' ? true : null) : ep;
    var pl = ep ? xe.cEP : xe.cEU, out = {code: pl.code, lib: pl.lib || RACC_LIB[pl.code] || '', ok: conf(okx)};
    if (pl.recup){ out.recup = pl.recup; if (pl.recup === 'puisard') out.puisard = true; }
    return out;
  }
  if (/^(EU|EP|UN)$/.test(res)){
    var ok = ep ? res !== 'EU' : res !== 'EP';
    if (r.gest === 'P') return {code: '', lib: 'Réseau ' + libRes(res) + ' privé : aboutissement public à préciser', ok: conf(ok)};
    var code = res + '_' + (r.gest === 'T' ? 'T' : 'D');
    return {code: code, lib: RACC_LIB[code] + (r.presume ? ' (présumé)' : ''), ok: conf(ok)};
  }
  return {code: '', lib: '', ok: null};
}
function constatDeduit(doc, an){
  var rows = ROWS_STD.map(function(s){ return {id: s[0], groupe: s[1], label: s[2], std: true, nb: 0, codes: [], libs: [], non: [], oks: [], meth: [], objets: [], types: []}; }), autres = {}, recup = {}, sansCote = [];
  function ligne(o){
    var ty = T[o.t];
    /* descente sans façade indiquée : ni avant ni arrière (le contrôle la demande) */
    if (ty.row === 'gout') return o.p.cote === 'arriere' ? rows[7] : o.p.cote === 'avant' ? rows[6] : null;
    if (ty.row){ for (var i = 0; i < rows.length; i++) if (rows[i].id === ty.row) return rows[i]; }
    /* autre appareil (m132 ; D4) : la ligne du formulaire choisie (p.row), si c'en est une du même réseau ; sinon une ligne « Autres » par
       réseau et par nom normalisé (« Bidet » et « bidet » : une ligne, au libellé du premier objet de l'analyse), « Autre appareil » ou
       « Autre ouvrage EP » sans nom. Chaque objet reste une installation */
    if (ty.nomLibre){
      var rw = o.p && typeof o.p.row === 'string' ? o.p.row : '';
      for (var j = 0; rw && j < rows.length; j++) if (rows[j].std && rows[j].id === rw && rows[j].groupe === ty.nat) return rows[j];
      var nm = libDe(o), kg = 'autre:' + ty.nat + ':' + norm(nm).replace(/\s+/g, ' ').trim();
      if (!autres[kg]){ autres[kg] = {id: kg, groupe: ty.nat, label: nm, std: false, nb: 0, codes: [], libs: [], non: [], oks: [], meth: [], objets: [], types: []}; rows.push(autres[kg]); }
      return autres[kg];
    }
    var lab = ty.autre || ty.lib, k = 'autre:' + lab;
    if (!autres[k]){ autres[k] = {id: k, groupe: ty.nat, label: lab, std: false, nb: 0, codes: [], libs: [], non: [], oks: [], meth: [], objets: [], types: []}; rows.push(autres[k]); }
    return autres[k];
  }
  Object.keys(an.resObj).forEach(function(id){
    /* exutoire à règle EP fixe (puits) : l'état de l'anomalie de cette règle pour cette source (décision D7, m120) */
    var rs = an.resObj[id], xe = rs && rs.etat === 'ok' ? ligneExu(rs.res, an) : null, etEP = xe && xe.ep ? etatAnomalie(doc, an, xe.ep.cle + ':' + id) : '';
    /* un drain de collecte compté (m123) se lit comme un point « Drain » : ligne « Drain », méthodes de son tracé */
    var o = srcObj(an, id), row = ligne(o), arbL = ligneArbitrer(doc, an, id), ri = raccInfo(rs, row ? row.groupe : T[o.t].nat || 'EP', fosseArbitrage(doc, an, id), arbL, etEP, an);
    /* m129 (Q7 a) : chaque exutoire que le drain d'infiltration ou le trop-plein (m145) atteint au-delà de lui compte aussi sur la ligne
       (code, conformité, case des ouvrages EP), sauf quand la fosse septique fait le raccordement (retenue ou à arbitrer) */
    var ra = rs && rs.etat === 'ok' && rs.apres && ri.code !== 'FOSSE' && fosseArbitrage(doc, an, id) !== 'arbitrer' ? rs.apres.map(function(x){
      var xa = ligneExu(x.res, an), ea = xa && xa.ep ? etatAnomalie(doc, an, xa.ep.cle + ':' + id) : '';
      return raccInfo({etat: 'ok', res: x.res, gest: x.gest, presume: false}, row ? row.groupe : T[o.t].nat || 'EP', '', arbL, ea, an);
    }) : [];
    if (ri.recup) recup[ri.recup] = true;
    ra.forEach(function(x){ if (x.recup) recup[x.recup] = true; });
    if (!row){ sansCote.push(id); return; }
    row.objets.push(id); row.codes.push(ri.code); row.oks.push(ri.ok);
    /* ligne marquée seulement quand une anomalie y reste à arbitrer : l'application ne la déclare pas conforme (m119) */
    if (arbL) row.arbitrer = true;
    if (ri.lib && row.libs.indexOf(ri.lib) < 0) row.libs.push(ri.lib);
    /* raccordements non conformes de la ligne (fosse septique, mauvais réseau…) : rappelés si le constat la dit conforme */
    if (ri.ok === false && ri.lib && row.non.indexOf(ri.lib) < 0) row.non.push(ri.lib);
    ra.forEach(function(x){ row.codes.push(x.code); row.oks.push(x.ok); if (x.lib && row.libs.indexOf(x.lib) < 0) row.libs.push(x.lib); if (x.ok === false && x.lib && row.non.indexOf(x.lib) < 0) row.non.push(x.lib); });
    /* types de la ligne, que l'application lit pour rappeler un double compte avec une ligne « Autres » (vcAutresDouble) : un WC à
       lave-mains intégré (m131 ; D4) reste sur la ligne « WC » et y donne « WC » et « Lave-mains » */
    (o.t === 'wc' && o.p && o.p.lm === 'oui' ? [T[o.t].lib, 'Lave-mains'] : [libDe(o)]).forEach(function(x){ if (row.types.indexOf(x) < 0) row.types.push(x); });
    (o.p.meth || []).forEach(function(m){ if (row.meth.indexOf(m) < 0) row.meth.push(m); });
  });
  rows.forEach(function(r){
    /* chaque objet dessiné compte pour une installation : une salle de bain ou une cuisine se dessine d'un seul objet (règle du 6 novembre 2026) */
    r.nb = r.objets.length;
    var c = r.codes.filter(Boolean), uniq = c.filter(function(x, i){ return c.indexOf(x) === i; });
    /* m150 (décision D18) : le puits a son code, PUITS ; les autres rejets codés MILIEU le restent (milieu naturel, autre destination ; en
       EU, aussi puisard, infiltration au sol, drain d'infiltration). Une ligne qui va à un puits et à l'un d'eux prend « Puits », comme
       elle prenait « Milieu naturel » avant m150 : le puits, non conforme par règle, l'emporte. Le panneau Constat garde les deux libellés */
    if (uniq.length === 2 && uniq.indexOf('PUITS') >= 0 && uniq.indexOf('MILIEU') >= 0) uniq = ['PUITS'];
    r.raccord = uniq.length > 1 ? 'plusieurs' : uniq.length === 1 && c.length === r.codes.length ? uniq[0] : '';
    r.conforme = !r.objets.length ? '' : r.oks.some(function(x){ return x === false; }) ? 'non' : r.oks.length && r.oks.every(function(x){ return x === true; }) ? 'oui' : '';
    r.meth.sort(function(a, b){ return METH.map(function(m){ return m[0]; }).indexOf(a) - METH.map(function(m){ return m[0]; }).indexOf(b); });
  });
  var meth = {}; rows.forEach(function(r){ r.meth.forEach(function(m){ meth[m] = true; }); });
  sansCote.forEach(function(id){ (an.objs[id].p.meth || []).forEach(function(m){ meth[m] = true; }); });
  return {rows: rows, methodes: meth, epRecup: recup, sansCote: sansCote};
}
VC.constatDeduit = constatDeduit; VC.RACC_LIB = RACC_LIB;
/* Boîte de branchement reprise au constat (souhait 10, décision D6, réponse 10.4) : par réseau, le nombre de boîtes existantes (ni « projet »
   ni « à supprimer ») et, s'il y en a exactement une, sa distance à la limite de propriété, son côté et sa profondeur, écrits comme dans les
   champs du constat (« 0,80 m », « en limite » ; 'intérieur', 'extérieur' ; « 0,80 m »). m149 (décision D17, réponse pr12-11 du 16 nov.
   2026) : la distance s'écrit seule et le côté à part, dans cote (avant : « 0,80 m intérieur ») ; en limite, pas de côté ; un côté sans
   distance donne une distance vide et son côté. Réseau : p.res, sinon celui que l'analyse déduit du dessin (celui de l'étiquette) ;
   une boîte indiquée unitaire dans sa fiche compte en EU et en EP ; une boîte de réseau inconnu ne compte nulle part ; une boîte mêlée non
   plus, sauf en zone unitaire, comme le dit m164 plus bas. En zone unitaire (m140, décision D6, réponse pr12-5 du 16 nov. 2026), une boîte
   sans réseau indiqué que le dessin dit unitaire compte pour le réseau propre des sources dont l'eau la traverse sur les plus courts chemins
   de l'analyse jusqu'à leurs exutoires dessinés (traversees) : en EU si seules des sources EU y passent, en EP si seules des sources EP y
   passent, en EU et en EP si les deux y passent ou si aucune n'y passe ; son étiquette reste « unitaire ». m156 (AC1) : ces chemins passent
   aussi par le trop-plein d'un puisard ou d'une infiltration au sol quand l'analyse compte ce qu'il atteint (m145) ; une boîte sur ce
   trop-plein compte alors pour la source. m164 (réponse du 23 nov. 2026 à la question née de m140 : « b. La compter ») : en zone unitaire,
   une boîte sans réseau indiqué que le dessin dit mêlée (MIX ; par exemple, un tuyau tracé à l'outil « Tronçon EU », « Tronçon EP » ou
   « Drain » y arrive) compte de même, comme une boîte unitaire, quand elle ne touche que l'unitaire (meleeUnitaire) ; son étiquette reste
   « Boîte de branchement », sans réseau. Une boîte mêlée dont un tuyau mène aussi à un autre réseau ou en porte un autre, ou dont aucun
   tuyau ne mène à l'unitaire ni ne l'indique, ne compte nulle part : on indique alors son réseau dans sa fiche. p.limCote, p.limDist et
   p.prof sont lus tels qu'ils sont enregistrés, sans recalcul d'après le plan. Distance : deux décimales, 0,00 = « en limite » ; une
   distance négative ou illisible est ignorée, comme sur l'étiquette. Zéro ou plusieurs boîtes sur un réseau : dist, cote et prof vides.
   nDist et nProf : nombre de boîtes du réseau qui portent une distance et une profondeur ; avec plusieurs boîtes, le constat rappelle ce qui
   n'est pas repris (m149 : un côté seul n'est plus une distance, il ne compte pas dans nDist). Ne modifie ni doc ni an. */
function boitesConstat(doc, an){
  var out = {EU: {n: 0, dist: '', cote: '', prof: '', nDist: 0, nProf: 0}, EP: {n: 0, dist: '', cote: '', prof: '', nDist: 0, nProf: 0}}, vues = [];
  /* distance, côté (à part depuis m149) et profondeur d'une boîte, écrits comme dans les champs du constat ; en limite, pas de côté */
  function mesures(p){
    var cote = p.limCote === 'int' ? 'intérieur' : p.limCote === 'ext' ? 'extérieur' : '', d = num(p.limDist), pr = num(p.prof), t, dist = '';
    if (d != null && d >= 0){
      t = frNum(d, 2);
      if (t === '0,00'){ dist = 'en limite'; cote = ''; } else dist = t + ' m';
    }
    return {dist: dist, cote: cote, prof: pr != null ? frNum(pr, 2) + ' m' : ''};
  }
  /* m140 : réseau propre (EU, EP : T[t].nat) des sources dont l'eau traverse chaque nœud de l'analyse A ({nœud : {EU: true, EP: true}}).
     Le chemin de l'eau d'une source est celui de l'analyse : ses plus courts chemins jusqu'à ses exutoires (A.resObj[s].term), ceux d'où
     elle tire la boîte, la fosse et le regard d'arrivée (predsDe). Parcours en largeur depuis la source (un drain de collecte compté part
     des sommets de ses pièces, ceux d'aval s'il a un sens, comme dans l'analyse), dans le sens dessiné des tuyaux, exutoires atteints sans
     être traversés ; puis retour depuis chaque exutoire, d'un nœud à un nœud plus proche d'un pas de la source. Une pièce sans sens dessiné
     se suit dans le sens où ces chemins la parcourent ; une pièce qu'ils n'empruntent pas (branche voisine, tuyau qui relie deux branches)
     ne compte pas, quel que soit le sens des flèches du plan (tiré des distances, il ne dit pas où va l'eau). Une source sans exutoire
     dessiné (réseau présumé) ne compte pour aucune boîte ; une source de réseau propre inconnu compte pour les deux. m156 (AC1) : quand
     l'analyse compte ce que le trop-plein d'un puisard ou d'une infiltration au sol atteint (A.resObj[s].cheminTp, propriété non
     énumérable : m145, apres ou « multiple »), le chemin comprend aussi les plus courts chemins de ce parcours (rx) jusqu'à ses exutoires,
     par l'ouvrage et son trop-plein, tels qu'il les a suivis ; sinon, ou pour une analyse recopiée (JSON), rien de plus. Calculé une fois
     par analyse ; ne modifie pas A. */
  function traversees(A){
    for (var i = 0; i < vues.length; i++) if (vues[i].A === A) return vues[i].par;
    var par = {};
    vues.push({A: A, par: par});
    if (!A || !A.resObj || !A.adj || !A.objs || !A.lignes) return par;
    /* tuyau orienté : il ne se suit pas de n vers son autre bout s'il va dans l'autre sens (règle du parcours de l'analyse) */
    function aContreSens(p, n){ return p.sens === 1 && p.b === n && p.a !== n || p.sens === -1 && p.a === n && p.b !== n; }
    Object.keys(A.resObj).forEach(function(s){
      var o = srcObj(A, s), nat = o && T[o.t] ? T[o.t].nat : '', nats = nat === 'EU' || nat === 'EP' ? [nat] : ['EU', 'EP'];
      var r = A.resObj[s], l = !A.objs[s] && A.lignes[s], sl = l && l.p ? l.p.sens : 0, fin = {}, dist = {}, vu = {}, file = [];
      (r && Array.isArray(r.term) ? r.term : []).forEach(function(t){ if (t && t.noeud) fin[t.noeud] = true; });
      function part(n){ if (n == null || dist[n] != null) return; dist[n] = 0; if (!fin[n]) file.push(n); }
      if (l) (A.pieces || []).forEach(function(q){ if (q && q.l && q.l.id === s){ if (sl !== -1) part(q.b); if (sl !== 1) part(q.a); } });
      else part(s);
      while (file.length){
        var n = file.shift();
        (A.adj[n] || []).forEach(function(p){
          var m = p.a === n ? p.b : p.a;
          if (dist[m] != null || aContreSens(p, n)) return;
          dist[m] = dist[n] + 1; if (!fin[m]) file.push(m);
        });
      }
      file = Object.keys(fin).filter(function(t){ return dist[t] != null; }); file.forEach(function(t){ vu[t] = true; });
      while (file.length){
        var v = file.shift();
        (A.adj[v] || []).forEach(function(p){
          var u = p.a === v ? p.b : p.a;
          if (u === v || vu[u] || dist[u] == null || dist[u] + 1 !== dist[v] || fin[u] || aContreSens(p, u)) return;
          vu[u] = true; file.push(u);
        });
      }
      /* m156 (AC1) : chemin de l'eau par le trop-plein, quand l'analyse compte ce qu'il atteint (cheminTp) : retour depuis chaque exutoire
         de ce parcours (fins), d'un nœud à ceux d'où il l'a atteint par un plus court chemin (preds), jusqu'à la source ; en plus du
         chemin ordinaire */
      var ct = r && r.cheminTp;
      if (ct && ct.preds && Array.isArray(ct.fins)){
        var vx = {};
        file = ct.fins.filter(function(t){ return t != null; }); file.forEach(function(t){ vx[t] = true; });
        while (file.length){
          var w = file.shift();
          (ct.preds[w] || []).forEach(function(u){ if (!vx[u]){ vx[u] = true; file.push(u); } });
        }
        Object.keys(vx).forEach(function(n){ vu[n] = true; });
      }
      Object.keys(vu).forEach(function(n){ var q = par[n] || (par[n] = {}); nats.forEach(function(g){ q[g] = true; }); });
    });
    return par;
  }
  /* m164 (réponse du 23 nov. 2026 à la question née de m140 : « b. La compter ») : la boîte id, mêlée d'après l'analyse A (MIX), ne touche
     que l'unitaire. Pour chacune de ses pièces dans A (A.adj[id]) : (i) les réseaux que l'eau y atteint (A.resPiece[pièce].nets) sont tous
     unitaires (aucun, ou « UN » seul) ; (ii) le réseau indiqué (res, quand deduit est faux : tuyau tracé à l'outil « Tronçon EU », « Tronçon
     EP », « Tronçon unitaire » ou « Drain ») est EU, EP ou UN ; et (iii) « UN » figure parmi ces réseaux atteints ou indiqués. Une pièce
     sans entrée dans A.resPiece (collecteur, drain d'infiltration) est ignorée. Une telle boîte compte comme une boîte que le dessin dit
     unitaire (traversees, dans la même analyse). A, A.adj, A.resPiece ou A.adj[id] absents ou d'un autre type, pièce sans id, entrée de
     A.resPiece qui vaut null, n'est pas un objet ou dont nets n'est pas un tableau : false, sans exception. Ne modifie pas A. */
  function meleeUnitaire(A, id){
    var ps = A && A.adj ? A.adj[id] : null, rp = A ? A.resPiece : null, un = false;
    if (!Array.isArray(ps) || !rp || typeof rp !== 'object') return false;
    return ps.every(function(q){
      if (!q || typeof q !== 'object' || q.id == null) return false;
      if (!Object.prototype.hasOwnProperty.call(rp, q.id)) return true;
      var r = rp[q.id];
      if (!r || typeof r !== 'object' || !Array.isArray(r.nets) || r.nets.some(function(x){ return x !== 'UN'; })) return false;
      if (r.nets.length || !r.deduit && r.res === 'UN') un = true;
      return !!r.deduit || r.res === 'EU' || r.res === 'EP' || r.res === 'UN';
    }) && un;
  }
  (doc && Array.isArray(doc.el) ? doc.el : []).forEach(function(e){
    if (!e || e.k !== 'pt' || !T[e.t] || !T[e.t].boite) return;
    var p = e.p && typeof e.p === 'object' ? e.p : {};
    if (p.st === 'projet' || p.st === 'supprimer') return;
    var ind = /^(EU|EP|UN)$/.test(p.res), res = ind ? p.res : an && an.resPt ? an.resPt[e.id] || (an.ref && an.ref.resPt && an.ref.resPt[e.id]) : '', m = mesures(p);
    /* m164 : boîte mêlée d'après le dessin qui ne touche que l'unitaire (meleeUnitaire), lue dans l'analyse qui donne son réseau, comme
       traversees : comptée comme une boîte unitaire (branche m140 ci-dessous) ; son étiquette reste « Boîte de branchement » */
    if (res === 'MIX' && !ind && meleeUnitaire(an.resPt[e.id] ? an : an.ref, e.id)) res = 'UN';
    var rs = res === 'UN' ? ['EU', 'EP'] : res === 'EU' || res === 'EP' ? [res] : [];
    /* m140 : boîte unitaire d'après le dessin seulement (m164 : ou mêlée qui ne touche que l'unitaire) : réseau des sources dont l'eau la
       traverse (les deux si aucune n'y passe). Les chemins sont lus dans l'analyse qui donne le réseau : an.ref quand an ne porte pas la
       boîte (cela n'arrive pas dans l'application : une boîte existante a toujours un réseau dans l'analyse donnée) */
    if (res === 'UN' && !ind){
      var t = traversees(an.resPt[e.id] ? an : an.ref)[e.id];
      if (t && (t.EU || t.EP)) rs = rs.filter(function(g){ return t[g]; });
    }
    rs.forEach(function(g){
      var o = out[g]; o.n++;
      if (m.dist) o.nDist++;
      if (m.prof) o.nProf++;
      /* les valeurs de la seule boîte du réseau ; dès la deuxième, rien */
      o.dist = o.n === 1 ? m.dist : ''; o.cote = o.n === 1 ? m.cote : ''; o.prof = o.n === 1 ? m.prof : '';
    });
  });
  return out;
}
VC.boitesConstat = boitesConstat;

/* ---------- Étiquettes : texte tiré du catalogue, centre décalé dans le repère du plan (mètres, x à droite, y en haut) ---------- */
var NIV_LIB = {ss: 'sous-sol', rdc: 'RDC', etage: 'étage'}, TAMPON_LIB = {beton: 'béton', fonte: 'fonte', hydrau: 'hydraulique', absent: 'absent'};
var MAT_LIB = {PVC: 'PVC', fonte: 'fonte', gres: 'grès', beton: 'béton', fibro: 'fibrociment', PEHD: 'PEHD'}, GEST_LIB = {D: 'départemental', T: 'territorial', P: 'privé'};
var STATUT_LIB = {existant: 'existant', presume: 'présumé', projet: 'projet', supprimer: 'à supprimer'};
function methLib(m){ return (m || []).map(function(k){ for (var i = 0; i < METH.length; i++) if (METH[i][0] === k) return METH[i][1].toLowerCase(); return k; }).join(', '); }
/* Réseau dessiné d'une pièce de tuyau (m165, réponse du 23 nov. 2026 : « Le passer en rouge ») : celui de l'analyse (resPiece), sauf pour
   la pièce d'un tuyau sans réseau qui, avant le drain, ne mène qu'à des drains d'infiltration (an.eauxPieces ; m166 : ce que le drain
   atteint au-delà de lui ne compte pas) : elle prend la couleur des eaux qu'elle porte, comme le drain : EU si elle ne porte que des EU,
   sinon EP ; une pièce MIX (réseau EU ou unitaire au-delà du drain) reste MIX. Changent sa couleur et ce qui lit resLigne (étiquette,
   tête de la fiche, message de fin de tracé, réseau proposé à une anomalie ajoutée à la main) ; rejets, anomalies calculées, constat
   et regards, non */
function resMorceau(p, an){
  var rp = an.resPiece[p.id], ep = an.eauxPieces, q = ep && typeof ep === 'object' && Object.prototype.hasOwnProperty.call(ep, p.id) ? ep[p.id] : null;
  return rp.deduit === true && rp.res === 'EP' && q && typeof q === 'object' && typeof q.EU === 'number' && q.EU > 0 && q.EP === 0 ? 'EU' : rp.res;
}
function resLigne(e, an){
  if (e.t === 'col') return RES[e.p.res] ? e.p.res : 'EU';
  /* complément du fond, escalier, tracé d'un type inconnu : gris du complément */
  if (e.t !== 'tr') return 'LIM';
  if (e.p.st === 'projet') return 'PRJ';
  /* drain d'infiltration : sa couleur suit les eaux qu'il reçoit (m142, décision D8 ; réponse drain-infiltration-dessin du 16 nov. 2026 :
     « si uniquement des EU alors drain en rouge, si au moins un EP alors vert ») : EP dès qu'une source qui l'atteint est EP, EU si toutes
     sont EU (an.eauxDrains). Sans source : vert, comme sans analyse (m122) ; sur le plan d'avant-projet, un drain « à supprimer » (absent
     de cette analyse) garde la couleur qu'il a à l'état des lieux (an.ref), comme un tuyau [p]. Ses segments ne sont pas des pièces de
     l'analyse ; son p.res n'est pas lu. Un tuyau sans réseau qui, avant le drain, ne mène qu'à de tels drains prend de même, pièce par
     pièce, la couleur des eaux qu'il porte (m165, resMorceau : rouge s'il ne porte que des EU ; m166 : ce que le drain atteint au-delà de
     lui ne compte pas, sauf un réseau EU ou unitaire, qui laisse la pièce MIX). Lui-même prend le réseau de la plupart de ses pièces
     (resPiece ; à égalité, celui que le tracé rencontre le premier, comme en v1.7.2 : le sens du tracé compte alors) ; s'il est EP, il
     passe en EU quand ses pièces rouges sont plus nombreuses que celles de toute autre couleur (à égalité, il reste vert) */
  if (drainDe(e) === 'infiltration'){
    var q = an && an.eauxDrains && Object.prototype.hasOwnProperty.call(an.eauxDrains, e.id) ? an.eauxDrains[e.id] : null;
    if (q && q.EP) return 'EP';
    if (q && q.EU) return 'EU';
    return an && an.ref && !(an.lignes && Object.prototype.hasOwnProperty.call(an.lignes, e.id)) ? resLigne(e, an.ref) : 'EP';
  }
  if (RES[e.p.res] && e.p.res !== 'PRJ') return e.p.res;
  if (!an) return 'INC';
  var vu = {}, vm = {}, k = null;
  an.pieces.forEach(function(p){ if (p.l.id === e.id){ var r = an.resPiece[p.id].res, m = resMorceau(p, an); vu[r] = (vu[r] || 0) + 1; vm[m] = (vm[m] || 0) + 1; } });
  Object.keys(vu).forEach(function(r){ if (!k || vu[r] > vu[k]) k = r; });
  if (!k && an.ref) return resLigne(e, an.ref);
  if (k === 'EP' && vm.EU && Object.keys(vm).every(function(r){ return r === 'EU' || vm[r] < vm.EU; })) return 'EU';
  return k || 'INC';
}
/* Boîte en limite de propriété (souhait 10, décision D4) : ligne de l'étiquette, d'après p.limCote ('int' | 'ext') et p.limDist (en mètres,
   « 0 » : en limite). Le côté s'écrit en toutes lettres (m140, réponse boite-en-limite du 16 nov. 2026, coteLimite) : « à 0,80 m de la
   limite, à l'intérieur de la propriété » (ou « …, à l'extérieur de la propriété ») ; sans distance, le côté seul (« à l'intérieur de la
   propriété ») ; sans côté, « à 0,80 m de la limite ». La distance s'écrit avec deux décimales ; une distance qui s'écrit 0,00 est « en
   limite de propriété », avec ou sans côté. Une distance négative ou illisible (la fiche la refuse : croquis altéré) est ignorée. Rien si
   aucun des deux champs n'est donné. Le constat écrit la distance seule (« 0,80 m ») et le côté sur sa propre rangée (m149 :
   boitesConstat). */
function coteLimite(c){ return c === 'int' ? 'à l\'intérieur de la propriété' : c === 'ext' ? 'à l\'extérieur de la propriété' : ''; }
function texteLimite(p){
  p = p || {};
  var cote = coteLimite(p.limCote), d = num(p.limDist);
  if (d != null && d >= 0){
    var t = frNum(d, 2);
    return t === '0,00' ? 'en limite de propriété' : 'à ' + t + ' m de la limite' + (cote ? ', ' + cote : '');
  }
  return cote;
}
/* Étiquette commune (souhait 8, m134 ; décisions D1 et D6) : les appareils d'une pièce partagent l'étiquette de l'un d'eux, le porteur.
   Chaque membre porte p.etiqAvec (l'id du porteur), le porteur p.etiqTitre ('sdb', 'eau', 'cuisine', 'buanderie' ou 'aucun' ; absent,
   vide ou inconnu : titre d'office). Le groupe se calcule à chaque dessin, sur an.objs (les objets actifs du mode) : un membre est valide
   si etiqAvec est un texte différent de son id, si le porteur est dans an.objs sans etiqAvec, avec le même statut (absent : « existant »
   [p]), et si les deux sont des sources EU (Autre appareil compris). Sans analyse, chacun garde son étiquette. Un groupe « Projet » se
   défait donc sur l'état des lieux, un groupe « À supprimer » sur l'avant-projet. Rien d'autre ne lit le groupe : l'analyse, les
   anomalies, le constat, la légende et la page 2 du plan PDF comptent chaque objet.
   groupeEtiquette(e, an) : null pour un objet seul ; sinon {porteur: son id, objets: le porteur, puis les membres valides dans l'ordre
   de l'étiquette (ORDRE_ETIQ), puis par id}. Les objets se désignent par leur id : la fiche passe une copie de l'objet, prise telle quelle.
   objets[0] reste le porteur (titre, « Défaire », « Modifier le groupe », fin du mode « Réunir ») ; le texte du groupe et « Compté au
   constat » trient une copie de la liste, porteur compris (m141). */
var TITRES_ETIQ = {sdb: 'Salle de bain', eau: 'Salle d\'eau', cuisine: 'Cuisine', buanderie: 'Buanderie', aucun: ''};
function aCle(o, k){ return !!o && typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k); }
function lienEtiq(o){ var x = o && o.p ? o.p.etiqAvec : null; return typeof x === 'string' ? x : ''; }
function sourceEU(o){ var ty = o && o.k === 'pt' && aCle(T, o.t) ? T[o.t] : null; return !!ty && ty.role === 'source' && ty.nat === 'EU'; }
function stEtiq(o){ return (o.p && o.p.st) || 'existant'; }
/* porteur valide du membre o : son objet dans an.objs, sinon null */
function porteurEtiq(o, an){
  var id = lienEtiq(o), q;
  if (!id || id === o.id || !aCle(an.objs, o.id) || !aCle(an.objs, id)) return null;
  q = an.objs[id];
  return !lienEtiq(q) && stEtiq(q) === stEtiq(o) && sourceEU(o) && sourceEU(q) ? q : null;
}
/* Ordre des appareils dans l'étiquette commune (m141, décision D7 de la conception v1.7.2, réponse ordre-etiquette-commune du
   16 nov. 2026, choix b : « L'ordre de l'exemple de la conception ») : « douche, lavabo, WC + lave-mains » et « Salle de bain 1,
   Évier 1, WC 1 ». Au-delà de la douche, du lavabo et du WC, l'ordre est un choix [p]. Un WC + lave-mains est un WC. Un type absent
   de la liste vient après ; à égalité, l'id. */
var ORDRE_ETIQ = ['sdb', 'douche', 'baignoire', 'lavabo', 'evier', 'wc', 'cuisine', 'lavevaisselle', 'lavelinge', 'chaudiere', 'siphon_garage', 'attente', 'autre_eu'];
function rangEtiq(o){ var i = ORDRE_ETIQ.indexOf(o.t); return i < 0 ? ORDRE_ETIQ.length : i; }
function triEtiq(a, b){ return rangEtiq(a) - rangEtiq(b) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0); }
function groupeEtiquette(e, an){
  if (!e || e.k !== 'pt' || !an || !an.objs) return null;
  var por = porteurEtiq(e, an), base = por || e, membres = [], objs = an.objs, ks, i, o;
  if (!por && (lienEtiq(e) || !sourceEU(e) || !aCle(objs, e.id))) return null;
  /* un parcours des objets analysés par étiquette de source EU, sans cache (rien n'est écrit dans an) ; le lien brut trie vite, porteurEtiq
     juge ; l'objet décrit (e, peut-être une copie) remplace le sien */
  for (ks = Object.keys(objs), i = 0; i < ks.length; i++){
    o = objs[ks[i]]; if (!o) continue;
    if (por && o.id === e.id) o = e;
    if (o.p && o.p.etiqAvec === base.id && o.id !== base.id && porteurEtiq(o, an)) membres.push(o);
  }
  if (!membres.length) return null;
  membres.sort(triEtiq);
  return {porteur: base.id, objets: [por ? por : e].concat(membres)};
}
VC.groupeEtiquette = groupeEtiquette;
/* Raison du refus de l'appareil o pour le porteur P sur le plan analysé an (m153 ; les tests du mode « Réunir », dans l'ordre de D7 de
   m135) : 'eu' (pas un appareil des eaux usées), 'plan' (absent du plan affiché), 'statut' (autre statut que le porteur), 'reuni' (déjà
   réuni avec un autre porteur), 'porteur' (porte déjà une étiquette commune) ; '' s'il peut être réuni. Les messages restent dans
   l'éditeur (refusReunir). */
function refusEtiq(o, P, an){
  var q, g;
  if (!sourceEU(o)) return 'eu';
  if (!aCle(an.objs, o.id)) return 'plan';
  if (stEtiq(o) !== stEtiq(P)) return 'statut';
  q = porteurEtiq(o, an);
  if (q && q.id !== P.id) return 'reuni';
  g = groupeEtiquette(o, an);
  return g && g.porteur === o.id ? 'porteur' : '';
}
/* Voisins du porteur P que le mode « Réunir » choisit d'avance à la création d'une étiquette commune (m153 ; réponse e4 du 16 nov. 2026,
   choix b : « Présélection des appareils EU à moins de 3 m et au même niveau, à retirer d'un toucher » ; décision D21 de la conception
   v1.7.2) : les objets du croquis, sauf P, que refusEtiq accepte, au même niveau affiché que P (libNiv ; réponse S9 du 17 nov. 2026,
   choix a : deux appareils sans niveau sont au même niveau, un appareil sans niveau ne l'est pas d'un appareil qui en a un, « étage »
   sans numéro n'est pas « 1er étage ») et à 3 m au plus de centre à centre (la mesure du toast « Loin du porteur ») ; du plus proche au
   plus loin, puis par id. Rien n'est écrit, ni dans le croquis ni dans l'analyse : l'opérateur retire d'un toucher ce qu'il ne veut pas,
   et rien n'est réuni avant « Terminé ». Le porteur se désigne par son id (la fiche passe une copie). Sans croquis, sans analyse ou
   pour un porteur qui n'est pas un appareil des eaux usées : aucun voisin. */
function voisinsEtiquette(doc, an, P){
  var vus = [], nP;
  if (!P || !sourceEU(P) || !an || !an.objs) return vus;
  nP = libNiv(P);
  (doc && Array.isArray(doc.el) ? doc.el : []).forEach(function(o){
    var d;
    if (!o || o.k !== 'pt' || o.id === P.id) return;
    d = Math.hypot(o.x - P.x, o.y - P.y);
    if (!(d <= 3) || libNiv(o) !== nP || refusEtiq(o, P, an)) return;
    vus.push({o: o, d: d});
  });
  vus.sort(function(a, b){ return a.d - b.d || (a.o.id < b.o.id ? -1 : a.o.id > b.o.id ? 1 : 0); });
  return vus.map(function(v){ return v.o; });
}
VC.voisinsEtiquette = voisinsEtiquette;
/* Étiquette commune (m135 ; D7) : retire les liens vers le porteur id (clé etiqAvec supprimée, jamais une valeur vide), liens périmés
   compris (membre d'un autre statut, ouvrage EP) ; rend les objets déliés. Le porteur garde ses propres clés. */
function delierPorteur(doc, id){
  var lies = []; if (typeof id !== 'string' || !id) return lies;
  (doc && Array.isArray(doc.el) ? doc.el : []).forEach(function(o){ if (o && o.k === 'pt' && o.p && o.id !== id && o.p.etiqAvec === id){ delete o.p.etiqAvec; lies.push(o); } });
  return lies;
}
VC.delierPorteur = delierPorteur;
/* titre du groupe g (code de TITRES_ETIQ) : celui choisi par le porteur, sinon « sdb » d'office (douche, baignoire ou salle de bain),
   sinon '' ; même règle que texteGroupe, qui reste tel quel */
function titreGroupe(g){
  var tc = g.objets[0].p ? g.objets[0].p.etiqTitre : null;
  return aCle(TITRES_ETIQ, tc) ? tc : g.objets.some(function(o){ return o.t === 'douche' || o.t === 'baignoire' || o.t === 'sdb'; }) ? 'sdb' : '';
}
/* initiale en minuscule, sauf un sigle (deuxième lettre en capitale : « WC », « WC + lave-mains ») [p] */
function minusculeEtiq(s){ var c = s.charAt(1); return c && c !== c.toLowerCase() ? s : s.charAt(0).toLowerCase() + s.slice(1); }
/* Texte commun d'un groupe (D6), pre : préfixe du porteur (« Projet : », « À supprimer : »). Ligne 1 : préfixe, titre et niveau commun
   (« Salle de bain (1er étage) ») ; ligne 2 : la liste des appareils (libDe), initiale en minuscule sauf sigle, niveau après chaque nom
   s'ils diffèrent. Titre d'office « Salle de bain » si le groupe a une douche, une baignoire ou une salle de bain, sinon aucun : une
   seule ligne, initiale en capitale, niveau commun à la fin. Un nom égal au titre n'est pas répété, sauf avec un niveau à lui [p] ; seul
   le premier de la liste est omis : deux salles de bain réunies se lisent encore deux. Au-delà de quatre appareils listés [p], leurs
   lettres (abObj, telles quelles ; sans lettres, le nom : siphon de garage [p]). La liste suit l'ordre de l'étiquette (ORDRE_ETIQ),
   porteur compris ; le titre choisi reste celui du porteur, g.objets[0] (m141). */
function texteGroupe(g, pre){
  var por = g.objets[0], objs = g.objets.slice().sort(triEtiq), tc = por.p ? por.p.etiqTitre : null, nivs = objs.map(libNiv), items = [], liste;
  var titre = aCle(TITRES_ETIQ, tc) ? TITRES_ETIQ[tc] : objs.some(function(o){ return o.t === 'douche' || o.t === 'baignoire' || o.t === 'sdb'; }) ? 'Salle de bain' : '';
  var commun = nivs.every(function(n){ return n === nivs[0]; }), niv = commun && nivs[0] ? ' (' + nivs[0] + ')' : '', omis = !(commun && titre);
  objs.forEach(function(o, i){ var nom = libDe(o); if (!omis && norm(nom) === norm(titre)){ omis = true; return; } items.push({o: o, nom: nom, nv: nivs[i]}); });
  liste = items.map(function(x){ return (items.length > 4 && abObj(x.o) || minusculeEtiq(x.nom)) + (!commun && x.nv ? ' (' + x.nv + ')' : ''); }).join(', ');
  if (titre) return pre + titre + niv + (liste ? '\n' + liste : '');
  return pre + liste.charAt(0).toUpperCase() + liste.slice(1) + niv;
}
function texteEtiquette(e, an){
  /* membre d'une étiquette commune (m134 ; D6) : aucune étiquette, même personnalisée (elle revient quand le groupe se défait) */
  var grp = groupeEtiquette(e, an);
  if (grp && grp.porteur !== e.id) return '';
  if (e.p && e.p.etiq) return String(e.p.etiq);
  if (e.k === 'tx') return e.txt || '';
  var ty, det = [], avp = !!(an && an.mode === 'avp');
  if (e.k === 'pt'){
    ty = T[e.t]; if (!ty || ty.sansEtiquette) return '';
    var res = an && (an.resPt[e.id] || (an.ref && an.ref.resPt[e.id])), lr = /^(EU|EP|UN)$/.test(res) ? ' ' + libRes(res) : '';
    var pre = e.p.st === 'projet' ? 'Projet : ' : e.p.st === 'supprimer' && avp ? 'À supprimer : ' : '';
    if (ty.role === 'source'){
      /* porteur d'une étiquette commune (m134 ; D6) : le texte du groupe, après son étiquette personnalisée */
      if (grp) return texteGroupe(grp, pre);
      /* libellé de l'objet (m131 ; D5) : « WC + lave-mains » s'affiche même sans niveau (ce n'est pas l'abréviation du type), suivi du
         niveau s'il y en a un */
      var s = libDe(e);
      if (e.t === 'descente'){ s = 'Descente EP' + (e.p.cote === 'arriere' ? ' arrière' : e.p.cote === 'avant' ? ' avant' : ''); if (e.p.visitable === 'non') s += '\nnon visitable'; }
      /* niveau (m130 ; D5) : « (1er étage) », « (RDC) »… ; rien pour un code inconnu */
      var nv = libNiv(e); if (nv) s += ' (' + nv + ')';
      /* le nom d'un autre appareil s'écrit même s'il vaut les lettres de son symbole (m132 ; D5) */
      if (s === ty.ab && !pre && !ty.nomLibre) return '';
      return pre + s;
    }
    if (ty.regard){
      var base = (ty.boite ? 'Boîte de branchement' : e.t === 'regard_pub' ? 'Regard public' : 'Regard') + lr, lim = ty.boite ? texteLimite(e.p) : '';
      if (e.p.dim) det.push(e.p.dim); if (num(e.p.prof) != null) det.push('P : ' + frNum(num(e.p.prof), 2) + ' m'); if (e.p.tampon) det.push('tampon ' + TAMPON_LIB[e.p.tampon]);
      /* boîte : la position par rapport à la limite de propriété en dernière ligne */
      return pre + base + (det.length ? '\n' + det.join(', ') : '') + (lim ? '\n' + lim : '');
    }
    if (e.t === 'test') return 'Test' + ((e.p.meth || []).length ? ' ' + methLib(e.p.meth) : '') + (e.p.resultat ? ' : ' + e.p.resultat : '');
    if (e.t === 'zone') return e.p.obs || 'Zone suspecte';
    if (e.t === 'pr' && e.p.fn) return pre + 'Poste de relevage (' + e.p.fn + ')';
    /* autre destination (m125) : son nom (destDe : « Autre destination » sans nom) */
    if (ty.exu && exuDe(ty.exu) && exuDe(ty.exu).dest) return pre + destDe(e).nom;
    return pre + ty.lib;
  }
  if (e.k === 'ln'){
    /* complément du fond, escalier, tracé d'un type inconnu : pas d'étiquette d'office */
    if (!estCanalisation(e.t)) return '';
    if (e.t === 'col') return 'Collecteur ' + libRes(RES[e.p.res] ? e.p.res : 'EU') + (e.p.diam ? ' Ø' + e.p.diam : '') + (e.p.gest ? ' ' + GEST_LIB[e.p.gest] : '');
    var r = resLigne(e, an);
    if (e.p.diam) det.push('Ø' + e.p.diam); if (e.p.mat) det.push(MAT_LIB[e.p.mat] || e.p.mat); if (num(e.p.long) != null) det.push('L ' + frNum(num(e.p.long)) + ' m');
    if (e.p.pose === 'aerien') det.push('aérien'); if (e.p.pose === 'encorbellement') det.push('en encorbellement');
    var st = e.p.st === 'presume' ? ' (présumé)' : e.p.st === 'supprimer' && avp ? ' à supprimer' : '';
    /* drain d'infiltration (m122) : toujours une étiquette, « Dispersion dans le sol », suivie des détails du tuyau */
    if (drainDe(e) === 'infiltration') return ((e.p.st === 'projet' ? 'Projet : ' : '') + 'Dispersion dans le sol' + (det.length ? ' ' + det.join(' ') : '') + st).trim();
    /* drain de collecte dont la sortie n'est pas dessinée et qu'atteint un équipement (m129, Q6 b : an.drainsDisp) : de même, avec l'analyse */
    if (drainDe(e) === 'collecte' && an && an.drainsDisp && an.drainsDisp[e.id]) return ((e.p.st === 'projet' ? 'Projet : ' : '') + 'Dispersion dans le sol' + (det.length ? ' ' + det.join(' ') : '') + st).trim();
    var nom = e.p.st === 'projet' ? 'Projet' + (RES[e.p.res] && e.p.res !== 'PRJ' ? ' ' + libRes(e.p.res) : '') : (/^(EU|EP|UN)$/.test(r) ? libRes(r) : '');
    if (!det.length && !st && e.p.st !== 'projet') return '';
    return (nom + (det.length ? ' ' + det.join(' ') : '') + st).trim();
  }
  return '';
}
VC.texteEtiquette = texteEtiquette; VC.resLigne = resLigne; VC.resMorceau = resMorceau; VC.texteLimite = texteLimite;

/* ---------- Symboles : primitives en millimètres papier, y en haut, centrées sur l'objet ---------- */
var BLANC = [255, 255, 255];
function rayonSymbole(t){ var f = (T[t] || {forme: 'app'}).forme; return {app: 1.9, app2: 2.3, descente: 1.25, grille: 1.6, caniveau: 2.7, siphon: 1.5, regard: 1.7, boite: 1.9, te: 1.4, clapet: 1.3, fosse: 2.6, point: .7, puisard: 2.1, puits: 2.1, infiltration: 2.1, exutoire: 2.1, gargouille: 1.9, regpub: 1.7, test: 2, zone: 1}[f] || 1.6; }
function couleurPt(e, an){
  var ty = T[e.t] || {};
  if (e.p && e.p.st === 'projet') return RES.PRJ.rgb;
  if (ty.role === 'note') return RES.ANN.rgb;
  if (ty.role === 'source') return RES[ty.nat].rgb;
  if (ty.exu) return RES.EP.rgb;
  var r = an && (an.resPt[e.id] || (an.ref && an.ref.resPt[e.id]));
  return (RES[r] || RES.INC).rgb;
}
/* angPlan : orientation du symbole dans le repère du plan (radians) ; par défaut, l'angle propre de l'objet */
function primitives(e, rgb, angPlan){
  var ty = T[e.t] || {forme: 'app'}, P = [], a = angPlan != null ? angPlan : ((e.p && e.p.a) || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  function R(pts){ if (!a) return pts; var o = []; for (var i = 0; i < pts.length; i += 2) o.push(pts[i] * ca - pts[i + 1] * sa, pts[i] * sa + pts[i + 1] * ca); return o; }
  function cercle(r, o){ P.push(Object.assign({k: 'c', x: 0, y: 0, r: r}, o)); }
  function poly(pts, ferme, o){ P.push(Object.assign({k: 'p', pts: R(pts), f: !!ferme}, o)); }
  function rect(w, h, o){ poly([-w / 2, -h / 2, w / 2, -h / 2, w / 2, h / 2, -w / 2, h / 2], true, o); }
  function texte(s, h, o){ P.push(Object.assign({k: 't', s: s, x: 0, y: 0, h: h}, o)); }
  var ep = .25;
  switch (ty.forme){
    case 'app': case 'app2': {
      var r = ty.forme === 'app2' ? 2.3 : 1.9; cercle(r, {trait: rgb, fond: BLANC, ep: ep});
      /* autre appareil (m132 ; D5) : les lettres de l'objet (abObj) */
      var ab = ty.nomLibre ? abObj(e) : ty.ab || ''; texte(ab, ab.length > 2 ? 1.3 : 1.65, {coul: rgb, gras: true}); break;
    }
    case 'descente': cercle(1.25, {trait: rgb, fond: rgb, ep: .2}); cercle(.42, {fond: BLANC}); break;
    case 'grille': rect(3, 3, {trait: rgb, fond: BLANC, ep: ep}); poly([-.5, -1.5, -.5, 1.5], false, {trait: rgb, ep: .18}); poly([.5, -1.5, .5, 1.5], false, {trait: rgb, ep: .18}); break;
    case 'caniveau': rect(5.2, 1.8, {trait: rgb, fond: BLANC, ep: ep}); [-1.6, -.8, 0, .8, 1.6].forEach(function(x){ poly([x, -.9, x, .9], false, {trait: rgb, ep: .15}); }); break;
    case 'siphon': cercle(1.5, {trait: rgb, fond: BLANC, ep: ep}); poly([-1.06, -1.06, 1.06, 1.06], false, {trait: rgb, ep: .2}); poly([-1.06, 1.06, 1.06, -1.06], false, {trait: rgb, ep: .2}); break;
    case 'regard': rect(3.2, 3.2, {trait: rgb, fond: BLANC, ep: .3}); break;
    case 'boite': rect(3.6, 3.6, {trait: rgb, fond: BLANC, ep: .3}); poly([-1.8, -1.8, 1.8, 1.8], false, {trait: rgb, ep: .2}); poly([-1.8, 1.8, 1.8, -1.8], false, {trait: rgb, ep: .2}); break;
    case 'te': cercle(1.4, {trait: rgb, fond: BLANC, ep: ep}); poly([-.75, .45, .75, .45], false, {trait: rgb, ep: .25}); poly([0, .45, 0, -.8], false, {trait: rgb, ep: .25}); break;
    case 'clapet': poly([-1.2, -1, 1, 0, -1.2, 1], true, {trait: rgb, fond: BLANC, ep: ep}); poly([1.2, -1.1, 1.2, 1.1], false, {trait: rgb, ep: .3}); break;
    case 'fosse': rect(5, 3, {trait: rgb, fond: BLANC, ep: .3}); texte('FS', 1.5, {coul: rgb, gras: true}); break;
    case 'point': cercle(.6, {fond: rgb}); break;
    case 'puisard': cercle(2.1, {trait: rgb, fond: BLANC, ep: ep}); cercle(1.1, {trait: rgb, ep: ep}); break;
    /* puits (m120 ; m152, décision D20) : un symbole semblable à celui du cadastre (réponse symbole-puits du 16 nov. 2026). Un cercle,
       blanc dedans, puis une barre diamétrale qui en dépasse de chaque côté (±2,1 pour un rayon de 1,4) et ses manivelles en Z (S8 a,
       17 nov. 2026) : y vers le haut, la manivelle de gauche monte, celle de droite descend. Leurs bouts sont à 2,25 du centre, dans le
       carré de rayonSymbole (2,1) ; le trait de l'étiquette part plus loin (departTrait). Un puits perdu se dessine toujours en puisard
       (décision du 13 nov. 2026) */
    case 'puits':
      cercle(1.4, {trait: rgb, fond: BLANC, ep: ep});
      poly([-2.1, .8, -2.1, 0, 2.1, 0, 2.1, -.8], false, {trait: rgb, ep: ep});
      break;
    /* infiltration au sol : un disque blanc sans trait (masque) cache le bout du tuyau, qui va jusqu'au centre ; puis une tige et trois barres */
    case 'infiltration':
      cercle(2.1, {fond: BLANC, masque: true}); poly([0, 2, 0, .4], false, {trait: rgb, ep: .3});
      [[1.8, .4], [1.15, -.5], [.5, -1.4]].forEach(function(b){ poly([-b[0], b[1], b[0], b[1]], false, {trait: rgb, ep: .3}); }); break;
    /* destination (m126, décision D8) : hexagone de rayon 2,1, blanc dedans, qui porte l'abréviation de l'objet (p.ab, lue par destDe),
       comme « MN » sur le rejet en milieu naturel */
    case 'exutoire': {
      var hx = []; for (var hi = 0; hi < 6; hi++) hx.push(2.1 * Math.cos(hi * Math.PI / 3), 2.1 * Math.sin(hi * Math.PI / 3));
      poly(hx, true, {trait: rgb, fond: BLANC, ep: ep});
      var ad = destDe(e).ab; texte(ad, ad.length > 2 ? 1.3 : 1.65, {coul: rgb, gras: true}); break;
    }
    case 'gargouille': poly([-1.7, -.8, .5, -.8, 1.8, 0, .5, .8, -1.7, .8], true, {trait: rgb, fond: BLANC, ep: ep}); break;
    case 'regpub': cercle(1.7, {trait: rgb, fond: BLANC, ep: .3}); cercle(.5, {fond: rgb}); break;
    case 'test': poly([0, 0, 0, 3.4], false, {trait: rgb, ep: .25}); poly([0, 3.4, 2.2, 2.8, 0, 2.2], true, {trait: rgb, fond: rgb, ep: .15}); break;
    default: cercle(1.6, {trait: rgb, fond: BLANC, ep: ep});
  }
  return P;
}
/* départ du trait d'une étiquette, en mm du centre du symbole : son bord (rayonSymbole). Puits (m152) : 0,6 plus loin, au-delà des
   manivelles, dont les bouts sont à 2,25. Sinon le trait de l'étiquette posée d'office à droite, parti du bout de la barre et dans son
   axe, semble la continuer : la manivelle de droite n'est plus au bout. Les seuils du trait (écran, plan PDF) se comptent depuis ce
   départ : au plan PDF, l'étiquette du puits à sa place d'office n'a pas de trait */
function departTrait(t){ return rayonSymbole(t) + ((T[t] || {}).forme === 'puits' ? .6 : 0); }
VC.primitives = primitives; VC.rayonSymbole = rayonSymbole; VC.couleurPt = couleurPt;
/* angle du symbole du type t dans le repère du papier (radians) : a, angle propre en degrés ; rot, rotation du plan. Un type « droit » reste
   droit sur le papier, même avec un angle propre venu d'un fichier (p.a) ; un changement de type vers lui efface l'angle (defautsPt) */
function angleSymbole(t, a, rot){ return (T[t] || {}).droit ? 0 : ((a || 0) * Math.PI / 180) - (rot || 0); }

/* ---------- Vue : centre (mètres), échelle (px par mètre), rotation du plan (radians, sens trigonométrique) ---------- */
function Vue(w, h){ this.w = w || 800; this.h = h || 600; this.cx = 0; this.cy = 0; this.s = 4; this.rot = 0; }
Vue.prototype.ecran = function(x, y){
  var dx = x - this.cx, dy = y - this.cy, c = Math.cos(this.rot), s = Math.sin(this.rot);
  return {x: this.w / 2 + (dx * c + dy * s) * this.s, y: this.h / 2 - (-dx * s + dy * c) * this.s};
};
Vue.prototype.monde = function(sx, sy){
  var rx = (sx - this.w / 2) / this.s, ry = -(sy - this.h / 2) / this.s, c = Math.cos(this.rot), s = Math.sin(this.rot);
  return {x: this.cx + rx * c - ry * s, y: this.cy + rx * s + ry * c};
};
Vue.prototype.matrice = function(){
  var c = Math.cos(this.rot), s = Math.sin(this.rot), k = this.s;
  return [k * c, k * s, k * s, -k * c, this.w / 2 - k * c * this.cx - k * s * this.cy, this.h / 2 - k * s * this.cx + k * c * this.cy];
};
Vue.prototype.boite = function(){
  var p = [this.monde(0, 0), this.monde(this.w, 0), this.monde(0, this.h), this.monde(this.w, this.h)];
  return [Math.min(p[0].x, p[1].x, p[2].x, p[3].x), Math.min(p[0].y, p[1].y, p[2].y, p[3].y), Math.max(p[0].x, p[1].x, p[2].x, p[3].x), Math.max(p[0].y, p[1].y, p[2].y, p[3].y)];
};
/* Ajuste la vue sur une emprise (mètres), marge en pixels */
Vue.prototype.ajuster = function(b, marge){
  marge = marge == null ? 40 : marge;
  var c = Math.cos(this.rot), s = Math.sin(this.rot), xs = [], ys = [];
  [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]].forEach(function(p){ xs.push(p[0] * c + p[1] * s); ys.push(-p[0] * s + p[1] * c); });
  var w = Math.max(1, Math.max.apply(null, xs) - Math.min.apply(null, xs)), h = Math.max(1, Math.max.apply(null, ys) - Math.min.apply(null, ys));
  this.s = clamp(Math.min((this.w - 2 * marge) / w, (this.h - 2 * marge) / h), .02, 2000);
  this.cx = (b[0] + b[2]) / 2; this.cy = (b[1] + b[3]) / 2;
};
VC.Vue = Vue;
/* Repère du plan : (x, y) monde → (px, py) tourné de -rot */
function versPlan(x, y, rot){ var c = Math.cos(rot), s = Math.sin(rot); return {x: x * c + y * s, y: -x * s + y * c}; }
function depuisPlan(x, y, rot){ var c = Math.cos(rot), s = Math.sin(rot); return {x: x * c - y * s, y: x * s + y * c}; }
VC.versPlan = versPlan; VC.depuisPlan = depuisPlan;

/* ---------- Fond : chemins par calque et par tuile, textes ---------- */
var STYLE_FOND = {
  bati: {fond: '#e8e4dc', trait: '#77736b', ep: 1.1}, batileger: {fond: '#f2efe9', trait: '#9c978d', ep: .9},
  parcelle: {trait: '#9da3a8', ep: .9}, autre: {trait: '#c3c7cb', ep: .8},
  numvoie: {texte: '#3a3f44', gras: true}, voie: {texte: '#2a2f33', italique: true}, parcelletex: {texte: '#8b9196'}
};
function rgbCss(c, a){ return a == null ? 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')' : 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
function couleurEnt(o){ if (o.rgb != null && o.rgb >= 0) return [(o.rgb >> 16) & 255, (o.rgb >> 8) & 255, o.rgb & 255]; var c = aciRgb(o.aci); if (o.aci === 7 || (c[0] > 235 && c[1] > 235 && c[2] > 235)) return [40, 40, 40]; return c; }
VC.couleurEnt = couleurEnt;
function cacheFond(fond){
  if (fond.__cache) return fond.__cache;
  var TU = 200, groupes = {}, reseau = fond.type === 'reseau';
  fond.L.forEach(function(l){
    var cal = fond.calques[l.c], st = cal.style, cle = reseau ? l.c + '|' + couleurEnt(l).join(',') : l.c + '';
    var g = groupes[cle] || (groupes[cle] = {c: l.c, style: st, rgb: reseau ? couleurEnt(l) : null, tuiles: {}});
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, k;
    for (k = 0; k < l.n; k++){ var X = fond.xy[2 * (l.d + k)], Y = fond.xy[2 * (l.d + k) + 1]; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }
    var tk = (x1 - x0 > TU || y1 - y0 > TU) ? 'grand' : Math.floor((x0 + x1) / 2 / TU) + ',' + Math.floor((y0 + y1) / 2 / TU);
    var t = g.tuiles[tk] || (g.tuiles[tk] = {b: [Infinity, Infinity, -Infinity, -Infinity], ids: []});
    t.ids.push(l); t.b[0] = Math.min(t.b[0], x0); t.b[1] = Math.min(t.b[1], y0); t.b[2] = Math.max(t.b[2], x1); t.b[3] = Math.max(t.b[3], y1);
  });
  var liste = [];
  Object.keys(groupes).forEach(function(cle){
    var g = groupes[cle];
    Object.keys(g.tuiles).forEach(function(tk){
      var t = g.tuiles[tk], trait = typeof Path2D !== 'undefined' ? new Path2D() : null, plein = trait ? new Path2D() : null, nPlein = 0;
      if (trait) t.ids.forEach(function(l){
        var d = l.d;
        trait.moveTo(fond.xy[2 * d], fond.xy[2 * d + 1]); for (var k = 1; k < l.n; k++) trait.lineTo(fond.xy[2 * (d + k)], fond.xy[2 * (d + k) + 1]);
        if (l.f && (g.style === 'bati' || g.style === 'batileger')){ plein.moveTo(fond.xy[2 * d], fond.xy[2 * d + 1]); for (var k2 = 1; k2 < l.n; k2++) plein.lineTo(fond.xy[2 * (d + k2)], fond.xy[2 * (d + k2) + 1]); plein.closePath(); nPlein++; }
      });
      liste.push({c: g.c, style: g.style, rgb: g.rgb, b: t.b, trait: trait, plein: nPlein ? plein : null});
    });
  });
  var ordre = {bati: 1, batileger: 0, parcelle: 2, autre: 3};
  liste.sort(function(a, b){ return (ordre[a.style] || 3) - (ordre[b.style] || 3); });
  fond.__cache = {liste: liste};
  return fond.__cache;
}
function inter(a, b){ return a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1]; }
/* off : décalage de l'origine du fond par rapport à celle du croquis (mètres) */
function dessinerFond(ctx, fond, vue, dpr, o){
  o = o || {}; if (!fond) return;
  var C = cacheFond(fond), off = o.off || {x: 0, y: 0}, M = vue.matrice(), vb = vue.boite();
  vb = [vb[0] - off.x, vb[1] - off.y, vb[2] - off.x, vb[3] - off.y];
  ctx.save();
  ctx.setTransform(dpr * M[0], dpr * M[1], dpr * M[2], dpr * M[3], dpr * (M[4] + M[0] * off.x + M[2] * off.y), dpr * (M[5] + M[1] * off.x + M[3] * off.y));
  ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  var reseau = fond.type === 'reseau';
  C.liste.forEach(function(t){
    if (!fond.calques[t.c].vis || !inter(t.b, vb)) return;
    var st = STYLE_FOND[t.style] || STYLE_FOND.autre;
    if (t.plein && !reseau){ ctx.fillStyle = st.fond; ctx.fill(t.plein); }
    ctx.strokeStyle = reseau ? rgbCss(t.rgb) : st.trait; ctx.lineWidth = (reseau ? 1.6 : st.ep || .8) / vue.s;
    ctx.stroke(t.trait);
  });
  ctx.restore();
  /* textes, toujours lisibles : jamais à l'envers */
  ctx.save(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
  var police = o.police || 'Barlow, "Segoe UI", Roboto, Arial, sans-serif';
  for (var i = 0; i < fond.T.length; i++){
    var t = fond.T[i]; if (!fond.calques[t.c].vis) continue;
    var L = t.h * Math.max(1, t.t.length) * .8;
    if (t.x + L < vb[0] || t.x - L > vb[2] || t.y + L < vb[1] || t.y - L > vb[3]) continue;
    var X = t.x + off.x, Y = t.y + off.y;
    var px = Math.min(t.h * vue.s / .72, o.capPx || Infinity); if (px < 5 || px > 600) continue;
    var st2 = STYLE_FOND[fond.calques[t.c].style] || {}, col = reseau ? rgbCss(couleurEnt(t)) : (st2.texte || '#8f959a');
    texteMonde(ctx, t, X, Y, px, vue, police, col, st2);
  }
  ctx.restore();
}
function texteMonde(ctx, t, X, Y, px, vue, police, col, st){
  var lignes = String(t.t).split('\n'), ang = t.r - vue.rot, p = vue.ecran(X, Y);
  ctx.font = (st.italique ? 'italic ' : '') + (st.gras ? '600 ' : '500 ') + px.toFixed(1) + 'px ' + police;
  var w = 0; lignes.forEach(function(l){ w = Math.max(w, ctx.measureText(l).width); }); w *= t.wf || 1;
  var lh = px * 1.25, hT = lh * (lignes.length - 1) + px * .72;
  /* centre du bloc dans le repère du texte (x selon la ligne, y vers le haut), à partir de l'ancrage */
  var cx = t.ha === 1 ? 0 : t.ha === 2 ? -w / 2 : w / 2;
  var cy = t.va === 3 ? -hT / 2 : t.va === 2 ? 0 : t.va === 1 ? hT / 2 : px * .36 - lh * (lignes.length - 1) / 2;
  var ca = Math.cos(ang), sa = Math.sin(ang);
  var sx = p.x + cx * ca - cy * sa, sy = p.y - (cx * sa + cy * ca);
  var a = normAngle(-ang);
  if (a > Math.PI / 2 + .02) a -= Math.PI; else if (a < -Math.PI / 2 - .02) a += Math.PI;
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(a); if (t.wf && t.wf !== 1) ctx.scale(t.wf, 1);
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (var k = 0; k < lignes.length; k++) ctx.fillText(lignes[k], 0, (k - (lignes.length - 1) / 2) * lh);
  ctx.restore();
}
VC.cacheFond = cacheFond; VC.dessinerFond = dessinerFond;

/* ---------- Dessin du croquis à l'écran ; renvoie les zones touchables de l'image dessinée ---------- */
var TXT_RES = {EU: '#c20000', EP: '#00813b', UN: '#9c0a7c', PRJ: '#1a4bb0', INC: '#4b5563', MIX: '#7a4a00', ANN: '#a14d06', LIM: '#222222'};
VC.TXT_RES = TXT_RES;
var TAILLE_ETIQ = 2.1, TAILLE_BULLE = 2.1;
function boiteTexte(s, hmm){ var L = String(s).split('\n'), w = 0; L.forEach(function(l){ w = Math.max(w, l.length); }); return {w: Math.max(1, w) * hmm * .56 + hmm * .3, h: L.length * hmm * 1.22 + hmm * .2, n: L.length}; }
/* Ancre d'une étiquette (monde) : objet, milieu du plus long segment d'un tracé, texte libre */
function ancre(e, idx){
  if (e.k === 'pt' || e.k === 'tx') return {x: e.x, y: e.y};
  var P = lignePts(e, idx), best = null, bl = -1;
  for (var i = 1; i < P.length; i++){ var l = Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y); if (l > bl){ bl = l; best = i; } }
  if (best == null) return P[0] || {x: 0, y: 0};
  return {x: (P[best].x + P[best - 1].x) / 2, y: (P[best].y + P[best - 1].y) / 2, ang: Math.atan2(P[best].y - P[best - 1].y, P[best].x - P[best - 1].x)};
}
VC.ancre = ancre;
/* point d'attache d'une bulle d'anomalie : le symbole, ou le milieu du plus long segment d'un tronçon */
function ancreBulle(ob, idx){ return ob.k === 'ln' ? ancre(ob, idx) : {x: ob.x, y: ob.y}; }
/* Placement proposé d'une étiquette, dans le repère du plan (mètres) : la position la moins encombrée autour de l'ancre ; mode : plan dont
   les étiquettes font obstacle (positions propres de l'avant-projet, m169) */
function placerEtiquette(doc, an, e, E, idx, obstacles, mode){
  var txt = texteEtiquette(e, an); if (!txt) return null;
  var m = E / 1000, rot = doc.rot || 0, b = boiteTexte(txt, TAILLE_ETIQ * m), a = ancre(e, idx), A = versPlan(a.x, a.y, rot), cands = [];
  if (e.k === 'pt'){
    var r = (rayonSymbole(e.t) + 1.1) * m;
    [[1, 0], [1, 1], [1, -1], [-1, 0], [0, 1], [0, -1], [-1, 1], [-1, -1]].forEach(function(d){
      var dx = d[0] ? d[0] * (r * (d[1] ? .75 : 1) + b.w / 2) : 0, dy = d[1] ? d[1] * (r * (d[0] ? .75 : 1) + b.h / 2) : 0; cands.push({dx: dx, dy: dy});
    });
  } else {
    var ang = (a.ang || 0) - rot, nx = -Math.sin(ang), ny = Math.cos(ang), tx = Math.cos(ang), ty = Math.sin(ang), d0 = 1.4 * m, ext = Math.abs(nx) * b.w / 2 + Math.abs(ny) * b.h / 2;
    [1, -1].forEach(function(sg){ [0, .35, -.35].forEach(function(f){ var L = b.w * f; cands.push({dx: sg * nx * (d0 + ext) + tx * L, dy: sg * ny * (d0 + ext) + ty * L}); }); });
    if (ny < 0) cands = cands.slice(3).concat(cands.slice(0, 3));
  }
  obstacles = obstacles || obstaclesPlan(doc, an, E, idx, e.id, mode);
  var best = null, bs = Infinity;
  cands.forEach(function(c, k){
    var bx = [A.x + c.dx - b.w / 2, A.y + c.dy - b.h / 2, A.x + c.dx + b.w / 2, A.y + c.dy + b.h / 2], sc = k * .01;
    obstacles.boites.forEach(function(o){ var ix = Math.min(bx[2], o[2]) - Math.max(bx[0], o[0]), iy = Math.min(bx[3], o[3]) - Math.max(bx[1], o[1]); if (ix > 0 && iy > 0) sc += 3 + ix * iy / (b.w * b.h) * 4; });
    obstacles.segs.forEach(function(sg){ if (segBoite(sg, bx)) sc += 1; });
    if (sc < bs){ bs = sc; best = c; }
  });
  return best ? {dx: best.dx, dy: best.dy, E: E} : null;
}
/* décalage d'une étiquette (mètres) pour un plan ou une vue à l'échelle E : même écart sur le papier qu'à son échelle de pose (lab.E) */
function decalLab(lab, E){ lab = lab || {}; var k = vcEchelle(lab.E) && E > 0 ? E / lab.E : 1; return {dx: (lab.dx || 0) * k, dy: (lab.dy || 0) * k}; }
function vcEchelle(x){ return typeof x === 'number' && isFinite(x) && x >= 50 && x <= 100000; }
VC.decalLab = decalLab;
/* ---------- Positions propres à chaque plan (m169 ; A11 à A14 bis, A21 et A22 de la conception de l'aperçu) ----------
   doc.plans.avp garde les positions de l'avant-projet qui diffèrent de celles de l'état des lieux : lab (étiquettes, et écarts des textes
   libres, par id d'élément), bulle (bulles, par clé d'anomalie) et echelle. Une valeur est une position {dx, dy, E?, main?, ecart?} (mètres
   du repère du plan), {auto: true} (posée d'office) ou {off: true} (masquée) ; une valeur ou un conteneur invalide se lit comme absent.
   e.decal : écart d'un texte libre depuis son point, sur l'état des lieux. Sans doc.plans ni e.decal, tout se lit comme avant. */
/* objet simple, ni null ni tableau : seul conteneur valide pour doc.plans et ses parties, et pour les décisions (A12 et A14 ; m169) */
function objetSimple(x){ return !!x && typeof x === 'object' && !Array.isArray(x); }
/* position valide (A11 ; m169) : dx et dy, nombres finis */
function posOk(p){ return !!p && typeof p.dx === 'number' && typeof p.dy === 'number' && isFinite(p.dx) && isFinite(p.dy); }
/* lecture stricte d'une valeur propre (A11 ; M4 de m170) : un objet neuf, {auto: true} (posée d'office), {off: true} (masquée) ou une
   position {dx, dy}, avec E (nombre fini), main et ecart (vrais) s'ils y sont, rien d'autre ; undefined pour tout le reste */
function lirePropre(v){
  if (!objetSimple(v)) return undefined;
  if (v.auto === true) return {auto: true};
  if (v.off === true) return {off: true};
  if (!posOk(v)) return undefined;
  var r = {dx: v.dx, dy: v.dy};
  if (typeof v.E === 'number' && isFinite(v.E)) r.E = v.E;
  if (v.main === true) r.main = true;
  if (v.ecart === true) r.ecart = true;
  return r;
}
/* valeur propre de l'avant-projet (sorte 'lab' ou 'bulle', clé cle), lue par lirePropre (M4 de m170) ; undefined si elle est absente ou
   invalide (A11 ; m169) */
function propreAvp(doc, sorte, cle){
  var a = doc.plans && doc.plans.avp, t = a && typeof a[sorte] === 'object' ? a[sorte] : null, v = t && Object.prototype.hasOwnProperty.call(t, cle) ? t[cle] : undefined;
  return lirePropre(v);
}
/* élément de l'avant-projet seul (statut « Projet ») : son étiquette est e.lab sur les deux plans (A11 ; m169), sauf une place posée par
   « Espacer » sur l'avant-projet (m181 : placeEspacer) */
function seulProjet(e){ return !!(e.p && e.p.st === 'projet'); }
/* place posée par « Espacer » (m181 ; C1 de sa relecture) : une valeur lue par lirePropre qui est une position marquée ecart, sans main.
   Sur l'avant-projet, celle de l'étiquette d'un élément « Projet » est sa valeur propre (ecrirePos, labPlan, reporterProjet) : e.lab ne
   change pas. L'état des lieux, qui écarte ses étiquettes et ses bulles de e.lab (obstaclesPlan), ne bouge donc pas quand « Espacer »
   agit sur l'avant-projet. Les gestes qui écrivent cette seule étiquette l'ôtent : les écritures de l'aperçu (ecrirePos) ; à l'écran du
   croquis, le glisser, « Affichée » ou « Masquée » et « Replacer » de la fiche (oterEspacerProjet) ; le changement de type
   (reposerPropre) ; « Reprendre les positions de l'état des lieux » (reprendreEdl). Comme les autres valeurs propres (A13), les reposes
   d'office la gardent : « Replacer toutes les étiquettes », et replacerEtiq (« Réunir », « Séparer », « Défaire », texte commun changé,
   membre supprimé) ; la rotation la fait suivre le dessin (tournerPlans). Le passage au statut « Projet » la garde, sauf pour une
   étiquette masquée, qui la reçoit dans e.lab (reporterProjet ; A14 bis) */
function placeEspacer(v){ return !!v && !v.auto && !v.off && v.ecart === true && !v.main; }
/* étiquette d'un élément sur le plan mode (A11 ; m169) : sa valeur propre sur l'avant-projet (auto : null, posée d'office), sinon e.lab ;
   pour un élément « Projet », seule une place posée par « Espacer » compte comme valeur propre (m181 : placeEspacer) */
function labPlan(doc, e, mode){ var v = mode === 'avp' ? propreAvp(doc, 'lab', e.id) : undefined;
  if (v !== undefined && seulProjet(e) && !placeEspacer(v)) v = undefined;
  return v === undefined ? (e.lab || null) : (v.auto ? null : v); }
/* écart d'un texte libre sur le plan mode (A11 ; m169) : sa valeur propre sur l'avant-projet, sinon e.decal ; null : le texte est à son point ;
   un {off: true} propre compte pour absent (M4 de m170 : un texte ne se masque pas), e.decal est alors lu tel quel */
function decalPlan(doc, e, mode){ var v = mode === 'avp' && !seulProjet(e) ? propreAvp(doc, 'lab', e.id) : undefined;
  if (v === undefined || v.off) v = e.decal; return posOk(v) && !v.auto ? v : null; }
/* bulle d'une anomalie sur le plan mode (A11 ; m169) : sa valeur propre sur l'avant-projet (auto : null, posée d'office), sinon a.bulle ;
   un {off: true} propre compte pour absent (M4 de m170 : une bulle ne se masque pas), a.bulle est alors lu tel quel */
function bullePlan(doc, a, mode){ var v = mode === 'avp' ? propreAvp(doc, 'bulle', a.cle) : undefined;
  return v === undefined || v.off ? (a.bulle || null) : (v.auto ? null : v); }
/* échelle lisible (A21 ; M1 de m170) : un nombre fini de 0 à 100 000, le domaine de planValide (index.html) ; 0 : automatique */
function echelleOk(x){ return typeof x === 'number' && isFinite(x) && x >= 0 && x <= 100000; }
/* échelle réglée du plan mode (A21 ; m169, m174) : celle de l'avant-projet si elle est lisible (echelleOk, M1 de m170 ; 0 : automatique),
   sinon celle du dossier, lue telle quelle ; 0 quand elle n'est pas choisie (automatique). C'est la puce pressée de la feuille de
   l'échelle de l'aperçu */
function reglageEchelle(doc, mode){ var a = mode === 'avp' && doc.plans && doc.plans.avp;
  var v = a && echelleOk(a.echelle) ? a.echelle : doc.echelle;
  return v > 0 ? v : 0; }
/* échelle du plan mode (A21 ; m169) : la réglée (reglageEchelle), automatique à défaut */
function echellePlan(doc, mode){ return reglageEchelle(doc, mode) || echelleAuto(doc, mode); }
/* dossier dont l'avant-projet diffère de l'état des lieux (A12 et A21 ; m169) : un tracé projeté ou un ouvrage à supprimer */
function aProjet(doc){ return (Array.isArray(doc.el) ? doc.el : []).some(function(e){ return e && e.p && (e.p.st === 'projet' || e.p.st === 'supprimer'); }); }
VC.posOk = posOk; VC.propreAvp = propreAvp; VC.labPlan = labPlan; VC.decalPlan = decalPlan; VC.bullePlan = bullePlan; VC.echellePlan = echellePlan;
VC.lirePropre = lirePropre; VC.echelleOk = echelleOk; VC.reglageEchelle = reglageEchelle;
/* conteneur des positions propres de l'avant-projet (A12 ; m169), créé au besoin : doc.plans.avp, ou son lab ou sa bulle (sorte) ; un
   conteneur qui n'est pas un objet simple est remplacé par {} */
function conteneurAvp(doc, sorte){
  if (!objetSimple(doc.plans)) doc.plans = {};
  if (!objetSimple(doc.plans.avp)) doc.plans.avp = {};
  if (!sorte) return doc.plans.avp;
  if (!objetSimple(doc.plans.avp[sorte])) doc.plans.avp[sorte] = {};
  return doc.plans.avp[sorte];
}
/* anomalie manuelle d'id cle : sa bulle est la sienne, comme au glisser (A12 ; m169) */
function manuDe(doc, cle){ return (Array.isArray(doc.anomManu) ? doc.anomManu : []).filter(function(m){ return m && m.id === cle; })[0]; }
/* Écrire une position sur un plan (A12 et A13 de la conception de l'aperçu ; m169). mode : 'edl' ou 'avp' ; sorte : 'lab' (cle : id d'un
   élément ; pour un texte libre, son écart), 'bulle' (cle : clé d'une anomalie) ou 'echelle' (cle ignorée). v : null (ôte la valeur
   propre de l'avant-projet), sinon lu par lirePropre (M4 de m170) : {auto: true} (posée d'office), {off: true} (masquée ; ni pour un
   texte ni pour une bulle), une position (sa forme propre, dx, dy, E, main et ecart : les champs étrangers ne sont pas écrits) ; pour
   l'échelle : 0 (automatique), une échelle valide, ou null (avant-projet seulement). L'état des lieux
   s'écrit dans le dossier (e.lab, e.decal, bulle de l'anomalie, doc.echelle), l'avant-projet dans doc.plans.avp ; un élément « Projet »
   n'est que sur l'avant-projet : son étiquette est e.lab dans les deux modes, sauf une place posée par « Espacer » sur l'avant-projet
   (m181 : placeEspacer), écrite dans doc.plans.avp ; toute autre écriture de son étiquette par ecrirePos ôte cette valeur propre
   (placeEspacer dit les autres gestes). Dossier à avant-projet : la première écriture sur l'état des lieux recopie d'abord sur
   l'avant-projet ce qu'il montrait (gel), pour qu'il ne bouge pas. Rend true, ou false sans rien changer. */
function ecrirePos(doc, mode, sorte, cle, v){
  if (mode !== 'edl' && mode !== 'avp') return false;
  var e = null, val;
  if (sorte === 'lab'){ e = (Array.isArray(doc.el) ? doc.el : []).filter(function(x){ return x && x.id === cle; })[0]; if (!e) return false; }
  else if (sorte === 'bulle'){ if (typeof cle !== 'string' || !cle) return false; }
  else if (sorte !== 'echelle') return false;
  /* clé qui toucherait au prototype d'un conteneur ou des décisions : refusée */
  if (sorte !== 'echelle' && cle === '__proto__') return false;
  var texte = !!e && e.k === 'tx', seul = !!e && seulProjet(e);
  if (sorte === 'echelle') val = v === null ? null : typeof v === 'number' && (v === 0 || vcEchelle(v)) ? v || 0 : undefined;
  else if (v === null) val = null;
  /* forme propre (M4 de m170) ; {off: true} refusé pour une bulle ou un texte */
  else { val = lirePropre(v); if (val && val.off && (sorte === 'bulle' || texte)) val = undefined; }
  if (val === undefined || (val === null && (mode === 'edl' || seul))) return false;
  /* m181 (C1 de sa relecture) : étiquette d'un élément « Projet », place posée par « Espacer » sur l'avant-projet : sa valeur propre
     (placeEspacer), e.lab ne change pas, l'état des lieux non plus (obstaclesPlan) */
  var propreP = seul && !texte && mode === 'avp' && placeEspacer(val);
  if ((mode === 'edl' || seul) && !propreP){
    if (mode === 'edl' && !seul && aProjet(doc)) gelerAvp(doc, sorte, cle, e);
    ecrireDossier(doc, sorte, cle, e, val);
    /* élément « Projet » : son étiquette est de nouveau e.lab sur l'avant-projet (m181) */
    if (seul && objetSimple(doc.plans) && objetSimple(doc.plans.avp) && objetSimple(doc.plans.avp.lab)) delete doc.plans.avp.lab[cle];
  }
  else if (val === null){
    var a = objetSimple(doc.plans) && objetSimple(doc.plans.avp) ? doc.plans.avp : null;
    if (a && sorte === 'echelle') delete a.echelle; else if (a && objetSimple(a[sorte])) delete a[sorte][cle];
  }
  else if (sorte === 'echelle') conteneurAvp(doc).echelle = val;
  else conteneurAvp(doc, sorte)[cle] = val;
  menagePlans(doc);
  return true;
}
/* écriture dans le dossier (A12 ; m169) : étiquette (e.lab ; auto : null), écart d'un texte libre (e.decal ; auto : ôté), bulle (comme le
   glisser : l'anomalie manuelle d'id cle, sinon la décision doc.decisions[cle], créée au besoin ; auto : champ bulle ôté), échelle */
function ecrireDossier(doc, sorte, cle, e, val){
  if (sorte === 'echelle'){ doc.echelle = val; return; }
  if (sorte === 'lab'){
    if (e.k === 'tx'){ if (val.auto) delete e.decal; else e.decal = val; }
    else e.lab = val.auto ? null : val;
    return;
  }
  var man = manuDe(doc, cle);
  if (man){ if (val.auto) delete man.bulle; else man.bulle = val; return; }
  var d = objetSimple(doc.decisions) ? doc.decisions[cle] : undefined;
  if (val.auto){ if (objetSimple(d)) delete d.bulle; return; }
  if (!objetSimple(doc.decisions)) doc.decisions = {};
  if (!objetSimple(d)) d = doc.decisions[cle] = {};
  d.bulle = val;
}
/* forme propre d'une position de l'état des lieux (A12 ; M4 de m170) : {dx, dy}, avec E (nombre fini), main et ecart s'ils sont vrais (pris par
   leur vérité, comme pdfPlan les lit), rien d'autre */
function formeEdl(p){ var r = {dx: p.dx, dy: p.dy}; if (typeof p.E === 'number' && isFinite(p.E)) r.E = p.E; if (p.main) r.main = true; if (p.ecart) r.ecart = true; return r; }
/* gel (A12 ; m169) : avant une écriture sur l'état des lieux d'un dossier à avant-projet, ce que l'avant-projet montrait (il lisait l'état
   des lieux) y devient sa valeur propre, s'il n'en a pas : étiquette masquée, position (sa forme propre, formeEdl : M4 de m170), ou posée
   d'office, l'état des lieux lu comme pdfPlan le lit ; échelle du dossier si elle est lisible (echelleOk, M1 de m170), sinon 0 (automatique).
   Un off propre d'un texte ou d'une bulle compte pour absent, comme dans decalPlan et bullePlan : il est remplacé (M4 de m170) */
function gelerAvp(doc, sorte, cle, e){
  if (sorte === 'echelle'){
    var a = objetSimple(doc.plans) && objetSimple(doc.plans.avp) ? doc.plans.avp : null;
    if (!a || !echelleOk(a.echelle)) conteneurAvp(doc).echelle = echelleOk(doc.echelle) ? doc.echelle : 0;
    return;
  }
  var pr = propreAvp(doc, sorte, cle);
  if (pr !== undefined && !(pr.off && (sorte === 'bulle' || (e && e.k === 'tx')))) return;
  var g, b, man;
  if (sorte === 'bulle'){ man = manuDe(doc, cle); b = man ? man.bulle : ((objetSimple(doc.decisions) ? doc.decisions[cle] : null) || {}).bulle; g = posOk(b) ? formeEdl(b) : {auto: true}; }
  else if (e.k === 'tx') g = posOk(e.decal) && !e.decal.auto ? formeEdl(e.decal) : {auto: true};
  else g = e.lab && e.lab.off ? {off: true} : posOk(e.lab) ? formeEdl(e.lab) : {auto: true};
  conteneurAvp(doc, sorte)[cle] = g;
}
/* Ménage des positions propres (A14 ; m169) : doc.plans, avp, avp.lab et avp.bulle qui ne sont pas des objets simples sont ôtés ; avp.lab
   perd les éléments absents (les bulles restent : une anomalie peut revenir) ; les conteneurs vides sont ôtés ; les clés inconnues et les
   valeurs invalides restent */
function menagePlans(doc){
  if (!('plans' in doc)) return;
  var p = doc.plans;
  if (!objetSimple(p)){ delete doc.plans; return; }
  if ('avp' in p){
    var a = p.avp;
    if (!objetSimple(a)) delete p.avp;
    else {
      if ('lab' in a){
        if (!objetSimple(a.lab)) delete a.lab;
        else {
          var ids = Object.create(null); (Array.isArray(doc.el) ? doc.el : []).forEach(function(e){ if (e && e.id != null) ids[e.id] = true; });
          Object.keys(a.lab).forEach(function(k){ if (!ids[k]) delete a.lab[k]; });
          if (!Object.keys(a.lab).length) delete a.lab;
        }
      }
      if ('bulle' in a && (!objetSimple(a.bulle) || !Object.keys(a.bulle).length)) delete a.bulle;
      if (!Object.keys(a).length) delete p.avp;
    }
  }
  if (!Object.keys(p).length) delete doc.plans;
}
/* Élément passé au statut « Projet » (A14 bis ; m169) : il n'est plus que sur l'avant-projet ; sa valeur propre y devient son étiquette
   (auto : posée d'office, off : masquée, position copiée ; une valeur invalide est ignorée), puis son entrée est ôtée. La valeur est lue
   par lirePropre (M4 de m170) : e.lab reçoit sa forme stricte, celle que l'avant-projet imprimait. m181 : une place posée par « Espacer »
   (placeEspacer) reste sa valeur propre, que labPlan lit : e.lab ne change pas (la fiche appelle reporterProjet à chaque changement),
   sauf si l'étiquette est masquée (e.lab off : élément existant masqué à l'écran que l'avant-projet montrait) : e.lab la reçoit, comme
   une autre valeur propre, et la fiche dit « Affichée », comme l'avant-projet l'imprime (M3 de la seconde relecture de m181) */
function reporterProjet(doc, e){
  if (!e || e.k === 'tx' || !seulProjet(e)) return;
  var t = objetSimple(doc.plans) && objetSimple(doc.plans.avp) && objetSimple(doc.plans.avp.lab) ? doc.plans.avp.lab : null;
  if (!t || !Object.prototype.hasOwnProperty.call(t, e.id)) return;
  var v = lirePropre(t[e.id]);
  if (placeEspacer(v) && !(e.lab && e.lab.off)) return;
  if (v) e.lab = v.auto ? null : v;
  delete t[e.id];
  menagePlans(doc);
}
/* Étiquette d'un élément « Projet » écrite hors de l'aperçu (m181) : glisser, « Affichée » ou « Masquée » et « Replacer » de sa fiche à
   l'écran du croquis, changement de type (reposerPropre). Sa place posée par « Espacer » sur l'avant-projet (placeEspacer) est ôtée :
   l'avant-projet imprime de nouveau e.lab, comme après toute autre écriture de son étiquette par ecrirePos. Les reposes d'office
   (« Replacer toutes les étiquettes », replacerEtiq) la gardent, comme les autres valeurs propres (A13). Rend true si une place est ôtée */
function oterEspacerProjet(doc, e){
  if (!e || e.k === 'tx' || !seulProjet(e)) return false;
  var t = objetSimple(doc.plans) && objetSimple(doc.plans.avp) && objetSimple(doc.plans.avp.lab) ? doc.plans.avp.lab : null;
  if (!t || !Object.prototype.hasOwnProperty.call(t, e.id) || !placeEspacer(lirePropre(t[e.id]))) return false;
  delete t[e.id];
  menagePlans(doc);
  return true;
}
/* Plan tourné de r0 à r1 (A22 ; m169) : les écarts des textes libres, les positions propres placées à la main (main, ecart) ou d'un texte
   et les bulles propres suivent le dessin ; une position propre posée d'office sur un tracé est reposée d'office ({auto: true}), même sans
   rotation, comme son étiquette de l'état des lieux ; auto, off, valeurs invalides et éléments absents ne changent pas. main et ecart ne
   comptent que s'ils valent true, comme lirePropre les lit (M4 de m170) */
function tournerPlans(doc, r0, r1, idx){
  var tourne = Math.abs(r1 - r0) > 1e-12;
  function suivre(v){ var w = depuisPlan(v.dx, v.dy, r0), q = versPlan(w.x, w.y, r1); v.dx = q.x; v.dy = q.y; }
  if (tourne) (Array.isArray(doc.el) ? doc.el : []).forEach(function(e){ if (e && e.k === 'tx' && posOk(e.decal)) suivre(e.decal); });
  var a = objetSimple(doc.plans) && objetSimple(doc.plans.avp) ? doc.plans.avp : null;
  if (!a) return;
  idx = idx || indexDoc(doc);
  if (objetSimple(a.lab)) Object.keys(a.lab).forEach(function(k){
    var e = Object.prototype.hasOwnProperty.call(idx, k) ? idx[k] : null, v = a.lab[k];
    if (!e || !v || v.auto === true || v.off === true || !posOk(v)) return;
    if (e.k === 'tx' || v.main === true || v.ecart === true){ if (tourne) suivre(v); }
    else if (e.k === 'ln') a.lab[k] = {auto: true};
  });
  if (tourne && objetSimple(a.bulle)) Object.keys(a.bulle).forEach(function(k){ var v = a.bulle[k]; if (v && v.auto !== true && posOk(v)) suivre(v); });
}
/* Type d'un élément changé (A22 ; m169) : sa position propre de l'avant-projet est reposée d'office, comme son étiquette (off et auto
   restent). m181 : la place posée par « Espacer » d'un élément « Projet » est ôtée (oterEspacerProjet) : son étiquette, e.lab, reposée
   par le changement de type, vaut de nouveau sur l'avant-projet */
function reposerPropre(doc, id){
  var v = propreAvp(doc, 'lab', id);
  if (!v || v.auto === true || v.off === true) return;
  if (oterEspacerProjet(doc, (Array.isArray(doc.el) ? doc.el : []).filter(function(x){ return x && x.id === id; })[0])) return;
  doc.plans.avp.lab[id] = {auto: true};
}
/* Élément ou bulle qui suit l'état des lieux sur l'avant-projet (m172 ; A7) : vrai s'il n'y a pas de valeur propre (lue par propreAvp :
   absente ou invalide). sorte 'lab' (cle : id d'un élément) : faux pour un élément absent ou « Projet » (il n'est que sur l'avant-projet) ;
   un {off: true} propre d'un texte libre compte pour absent, comme dans decalPlan. sorte 'bulle' (cle : clé d'une anomalie) : un
   {off: true} propre compte pour absent, comme dans bullePlan. Autre sorte : faux. Ne change rien (feuille de l'aperçu : « · comme l'état
   des lieux », « Comme l'état des lieux ») */
function heriteAvp(doc, sorte, cle){
  var v;
  if (sorte === 'lab'){
    var e = (Array.isArray(doc.el) ? doc.el : []).filter(function(x){ return x && x.id === cle; })[0];
    if (!e || seulProjet(e)) return false;
    v = propreAvp(doc, 'lab', cle);
    return v === undefined || (e.k === 'tx' && !!v.off);
  }
  if (sorte === 'bulle'){ v = propreAvp(doc, 'bulle', cle); return v === undefined || !!v.off; }
  return false;
}
/* Étiquettes reposées d'office sur le plan mode (m172 ; A7 : « Replacer » de la feuille, « Replacer toutes les étiquettes de ce plan »
   de « ⋯ »). Candidats, dans l'ordre de doc.el : les éléments d'ids (ids inconnues ignorées, doublons comptés une fois), sauf un texte
   libre, un membre d'une étiquette commune, une étiquette masquée sur ce plan (labPlan) ou sans texte. Passage 1 : chacun est écrit
   posé d'office (ecrirePos, {auto: true} ; sur l'état des lieux d'un dossier à projet, chaque écriture gèle d'abord l'avant-projet,
   élément par élément). Passage 2, même ordre : chacun est placé par placerEtiquette, qui voit les places déjà écrites (obstaclesPlan),
   puis écrit {dx, dy, E}, sans main ni ecart ({auto: true} si rien n'est rendu). L'analyse, l'échelle et l'index sont pris une fois,
   au début. Rend le nombre de candidats ; un autre mode que 'edl' ou 'avp' : 0, sans rien changer. Déterministe et idempotente ; rien
   d'autre ne change (masquées, textes, bulles, éléments hors d'ids, l'autre plan hors du gel). Réserve [p] : l'étiquette d'un collecteur
   dont l'ancre est hors du cadre (statut 'collecteur') s'imprime le long de son morceau visible, et pdfPlan y ignore une place
   {dx, dy, E} sans main : après « Replacer », son état reste « Posée d'office » */
function replacerEtiquettes(doc, mode, ids){
  if (mode !== 'edl' && mode !== 'avp') return 0;
  var an = analyser(doc, mode), E = echellePlan(doc, mode), I = indexDoc(doc), voulu = Object.create(null);
  (Array.isArray(ids) ? ids : []).forEach(function(id){ voulu[id] = true; });
  var C = (Array.isArray(doc.el) ? doc.el : []).filter(function(e){
    if (!e || !voulu[e.id] || e.k === 'tx' || porteurEtiq(e, an)) return false;
    var L = labPlan(doc, e, mode);
    return !(L && L.off) && !!texteEtiquette(e, an);
  });
  C.forEach(function(e){ ecrirePos(doc, mode, 'lab', e.id, {auto: true}); });
  C.forEach(function(e){ var p = placerEtiquette(doc, an, e, E, I, null, mode); ecrirePos(doc, mode, 'lab', e.id, p ? {dx: p.dx, dy: p.dy, E: p.E} : {auto: true}); });
  return C.length;
}
/* « Reprendre les positions de l'état des lieux » (m172 ; A7 : « ⋯ », avant-projet) : les positions propres des étiquettes, des textes
   libres et des bulles de l'avant-projet (doc.plans.avp.lab et .bulle) sont ôtées, puis le ménage (menagePlans) ; l'avant-projet reprend
   les places de l'état des lieux. L'échelle propre reste ; un élément « Projet » garde son étiquette (e.lab), et perd sa place posée par
   « Espacer » (m181 : placeEspacer), qui est une valeur propre. Rend true, ou false sans rien changer si doc.plans.avp n'a ni lab ni bulle */
function reprendreEdl(doc){
  var a = objetSimple(doc.plans) && objetSimple(doc.plans.avp) ? doc.plans.avp : null, has = Object.prototype.hasOwnProperty;
  if (!a || !(has.call(a, 'lab') || has.call(a, 'bulle'))) return false;
  delete a.lab; delete a.bulle;
  menagePlans(doc);
  return true;
}
/* L'avant-projet a-t-il une position propre à reprendre (m172 ; A7) : vrai si doc.plans.avp.lab ou .bulle, objets simples, ont une clé
   propre dont la valeur se lit (lirePropre) ; « Reprendre les positions de l'état des lieux » est grisé sinon. Ne crée rien */
function aReprendreEdl(doc){
  var a = objetSimple(doc.plans) && objetSimple(doc.plans.avp) ? doc.plans.avp : null;
  return !!a && ['lab', 'bulle'].some(function(k){ var t = a[k]; return objetSimple(t) && Object.keys(t).some(function(c){ return lirePropre(t[c]) !== undefined; }); });
}
VC.ecrirePos = ecrirePos; VC.menagePlans = menagePlans; VC.reporterProjet = reporterProjet; VC.tournerPlans = tournerPlans; VC.reposerPropre = reposerPropre;
VC.oterEspacerProjet = oterEspacerProjet;
VC.heriteAvp = heriteAvp; VC.replacerEtiquettes = replacerEtiquettes; VC.reprendreEdl = reprendreEdl; VC.aReprendreEdl = aReprendreEdl;
function segBoite(s, b){
  var x1 = s[0], y1 = s[1], x2 = s[2], y2 = s[3];
  if (Math.max(x1, x2) < b[0] || Math.min(x1, x2) > b[2] || Math.max(y1, y2) < b[1] || Math.min(y1, y2) > b[3]) return false;
  if (x1 >= b[0] && x1 <= b[2] && y1 >= b[1] && y1 <= b[3]) return true;
  var c = [[b[0], b[1], b[2], b[1]], [b[2], b[1], b[2], b[3]], [b[2], b[3], b[0], b[3]], [b[0], b[3], b[0], b[1]]];
  for (var i = 0; i < 4; i++) if (segSeg(x1, y1, x2, y2, c[i][0], c[i][1], c[i][2], c[i][3])) return true;
  return false;
}
function segSeg(a, b, c, d, e, f, g, h){ var den = (c - a) * (h - f) - (d - b) * (g - e); if (!den) return false; var t = ((e - a) * (h - f) - (f - b) * (g - e)) / den, u = ((e - a) * (d - b) - (f - b) * (c - a)) / den; return t >= 0 && t <= 1 && u >= 0 && u <= 1; }
/* Encombrement du plan (repère du plan) : symboles, étiquettes déjà posées, segments de tracés. Une étiquette vide ne pose rien : celle
   d'un membre d'une étiquette commune (m134 ; D6), même déplacée à la main ; celle du porteur a ses deux lignes (boiteTexte) */
function obstaclesPlan(doc, an, E, idx, sauf, mode){
  var m = E / 1000, rot = doc.rot || 0, boites = [], segs = [];
  doc.el.forEach(function(e){
    if (e.k === 'pt'){ var A = versPlan(e.x, e.y, rot), r = rayonSymbole(e.t) * m; boites.push([A.x - r, A.y - r, A.x + r, A.y + r]); }
    if (e.k === 'ln') segmentsTrace(e, idx).forEach(function(sg){ var a = versPlan(sg[0].x, sg[0].y, rot), b = versPlan(sg[1].x, sg[1].y, rot); segs.push([a.x, a.y, b.x, b.y]); });
    /* étiquette du plan mode (positions propres de l'avant-projet, m169) ; un texte libre garde la lecture d'avant (e.lab) */
    var L = e.k === 'tx' ? e.lab : labPlan(doc, e, mode);
    if (e.id !== sauf && L && !L.off){
      var txt = texteEtiquette(e, an); if (!txt) return;
      var b = boiteTexte(txt, TAILLE_ETIQ * m), a = ancre(e, idx), A2 = versPlan(a.x, a.y, rot);
      var dl = decalLab(L, E); boites.push([A2.x + dl.dx - b.w / 2, A2.y + dl.dy - b.h / 2, A2.x + dl.dx + b.w / 2, A2.y + dl.dy + b.h / 2]);
    }
  });
  return {boites: boites, segs: segs};
}
VC.placerEtiquette = placerEtiquette; VC.obstaclesPlan = obstaclesPlan;

function trace(ctx, pts){ ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y); }
function hachures(ctx, pts, pas, long){
  /* tracé « à supprimer » : petits traits en travers, à pas régulier */
  var reste = pas / 2;
  for (var i = 1; i < pts.length; i++){
    var a = pts[i - 1], b = pts[i], L = Math.hypot(b.x - a.x, b.y - a.y); if (!L || !isFinite(L) || L / pas > 20000) continue;
    var ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, d = reste;
    while (d <= L){ var x = a.x + ux * d, y = a.y + uy * d; ctx.moveTo(x - (uy - ux * .6) * long / 2, y + (ux + uy * .6) * long / 2); ctx.lineTo(x + (uy - ux * .6) * long / 2, y - (ux + uy * .6) * long / 2); d += pas; }
    reste = d - L;
  }
}
/* peigne d'un drain (m121) : une dent de longueur long tous les pas, la première à pas / 2 du départ, la suite reportée d'un segment au
   suivant ; à droite du tracé en suivant ses sommets (basY : y vers le bas, écran et papier ; sinon y vers le haut, croquis et DXF), ou des
   deux côtés (deux : drain d'infiltration). Rend les dents, [[a, b], …] ; chaque dent garde en i le rang du sommet qui finit son segment ;
   un segment nul ou démesuré (plus de 20 000 pas) est sauté. Le peigne se calcule sur le tracé entier, puis se dessine pièce par pièce
   (dentsPiece) : le pas ne repart pas à un regard, et une pièce courte garde ses dents. */
function dentsPeigne(pts, pas, long, deux, basY){
  var out = []; if (!(pas > 0) || !(long > 0) || !isFinite(pas) || !isFinite(long)) return out;
  var reste = pas / 2, sg = basY ? 1 : -1;
  for (var i = 1; i < pts.length; i++){
    var a = pts[i - 1], b = pts[i], L = Math.hypot(b.x - a.x, b.y - a.y); if (!L || !isFinite(L) || L / pas > 20000) continue;
    var ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, nx = -uy * sg * long, ny = ux * sg * long, d = reste;
    while (d <= L){ var x = a.x + ux * d, y = a.y + uy * d, q = [deux ? {x: x - nx, y: y - ny} : {x: x, y: y}, {x: x + nx, y: y + ny}]; q.i = i; out.push(q); d += pas; }
    reste = d - L;
  }
  return out;
}
/* dents d'une pièce p (segments des sommets p.i0 à p.i1 du tracé) ; sans pièce, toutes */
function dentsPiece(D, p){ return p ? D.filter(function(q){ return q.i > p.i0 && q.i <= p.i1; }) : D; }
VC.dentsPeigne = dentsPeigne;
function milieuChemin(pts){
  var L = 0, i; for (i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  var h = L / 2;
  for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); if (h <= l && l){ var t = h / l; return {x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t, ux: (pts[i].x - pts[i - 1].x) / l, uy: (pts[i].y - pts[i - 1].y) / l, L: L}; } h -= l; }
  return null;
}
function dessinerPrims(ctx, P, cx, cy, k){
  P.forEach(function(q){
    ctx.beginPath();
    if (q.k === 'c') ctx.arc(cx + q.x * k, cy - q.y * k, q.r * k, 0, 2 * Math.PI);
    else if (q.k === 'p'){ ctx.moveTo(cx + q.pts[0] * k, cy - q.pts[1] * k); for (var i = 2; i < q.pts.length; i += 2) ctx.lineTo(cx + q.pts[i] * k, cy - q.pts[i + 1] * k); if (q.f) ctx.closePath(); }
    else if (q.k === 't'){
      if (!q.s) return;
      ctx.font = (q.gras ? '700 ' : '600 ') + (q.h * k).toFixed(1) + 'px Barlow, "Segoe UI", Roboto, Arial, sans-serif'; ctx.fillStyle = rgbCss(q.coul || [0, 0, 0]); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(q.s, cx + q.x * k, cy - q.y * k + q.h * k * .06); return;
    }
    if (q.fond){ ctx.fillStyle = rgbCss(q.fond); ctx.fill(); }
    if (q.trait){ ctx.strokeStyle = rgbCss(q.trait); ctx.lineWidth = Math.max(1, (q.ep || .25) * k); ctx.stroke(); }
  });
}
/* o : {E, mode, sel, anomalies, etiquettes, brouillon, accent} */
/* Escalier à l'écran, en gris du complément : contour, marches (omises sous 4 px), flèche vers le haut et sa pointe. Rend sa zone de toucher :
   le contour et la ligne du milieu (celle de la flèche) ; valeurs illisibles : rien n'est dessiné, la zone est la ligne départ-fin (W). */
function escalierEcran(ctx, e, idx, vue, W, larg){
  var G = geoEscalier(e, idx), ec = function(p){ return vue.ecran(p.x, p.y); };
  if (!G) return {type: 'ln', id: e.id, pts: W, larg: larg};
  var C = G.contour.map(ec), F = G.fleche.map(ec), P = G.pointe.map(ec);
  ctx.strokeStyle = rgbCss(RES.LIM.rgb); ctx.lineWidth = larg; ctx.setLineDash([]);
  trace(ctx, C); ctx.closePath(); ctx.stroke();
  if (G.pas * vue.s >= 4 && G.marches.length){
    ctx.beginPath(); G.marches.forEach(function(m){ var a = ec(m[0]), b = ec(m[1]); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(F[0].x, F[0].y); ctx.lineTo(F[1].x, F[1].y); ctx.moveTo(P[0].x, P[0].y); ctx.lineTo(F[1].x, F[1].y); ctx.lineTo(P[1].x, P[1].y); ctx.stroke();
  return {type: 'ln', id: e.id, pts: [C[0], C[1], C[2], C[3], C[0], milieu(C[0], C[3]), milieu(C[1], C[2])], larg: larg};
}
function dessinerCroquis(ctx, doc, an, vue, dpr, o){
  o = o || {};
  var E = o.E || 200, k = vue.s * E / 1000, idx = indexDoc(doc), zones = [], mode = o.mode || 'edl', rot = doc.rot || 0;
  var parLigne = {}; an.pieces.forEach(function(p){ (parLigne[p.l.id] = parLigne[p.l.id] || []).push(p); });
  function px(mm, mn, mx){ return clamp(mm * k, mn, mx == null ? 1e6 : mx); }
  function attenue(e){ var st = e.p && e.p.st; return (mode === 'edl' && st === 'projet') || (mode === 'avp' && st === 'supprimer'); }
  ctx.save(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  /* zones suspectes */
  doc.el.forEach(function(e){
    if (e.k !== 'pt' || e.t !== 'zone') return;
    var c = vue.ecran(e.x, e.y), r = Math.max(10, (num(e.p.r) || 1.5) * vue.s);
    ctx.globalAlpha = attenue(e) ? .35 : 1; ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, 2 * Math.PI); ctx.fillStyle = 'rgba(212,101,10,.10)'; ctx.fill();
    ctx.setLineDash([px(1.4, 5), px(1, 4)]); ctx.strokeStyle = rgbCss(RES.ANN.rgb); ctx.lineWidth = px(.3, 1.5, 4); ctx.stroke(); ctx.setLineDash([]);
    zones.push({type: 'pt', id: e.id, x: c.x, y: c.y, r: r, zone: true});
  });
  ctx.globalAlpha = 1;
  /* tracés : complément du fond, escalier et tracé d'un type inconnu dessous, puis collecteurs, puis tronçons */
  doc.el.filter(function(e){ return e.k === 'ln' && e.v.length >= 2; }).sort(function(a, b){ return rangTrace(a.t) - rangTrace(b.t); }).forEach(function(e){
    var W = lignePts(e, idx).map(function(p){ return vue.ecran(p.x, p.y); }), st = e.p.st || 'existant';
    ctx.globalAlpha = attenue(e) ? .3 : 1;
    if (e.t === 'esc'){ zones.push(escalierEcran(ctx, e, idx, vue, W, px(.3, 1.2, 5))); return; }
    var morceaux = (parLigne[e.id] || []).map(function(p){ return {pts: W.slice(p.i0, p.i1 + 1), res: resMorceau(p, an), p: p}; });
    if (!morceaux.length || e.t !== 'tr') morceaux = [{pts: W, res: resLigne(e, an)}];
    /* complément du fond et tracé d'un type inconnu : trait neutre, fin, gris, plein */
    var neutre = !estCanalisation(e.t), larg = e.t === 'col' ? px(.9, 3, 14) : neutre ? px(.3, 1.2, 5) : px(.5, 2, 9), drain = drainDe(e);
    /* drain (m121) : peigne du tracé entier, une dent de 0,4 m par mètre réel, à droite (collecte) ou des deux côtés (infiltration) */
    var dents = drain ? dentsPeigne(W, vue.s, .4 * vue.s, drain === 'infiltration', true) : null;
    morceaux.forEach(function(m){
      if (m.pts.length < 2) return;
      var res = neutre ? 'LIM' : st === 'projet' ? 'PRJ' : m.res, col = rgbCss((RES[res] || RES.INC).rgb);
      ctx.strokeStyle = col; ctx.lineWidth = larg;
      var dash = neutre ? [] : st === 'projet' ? [px(4, 10), px(2.5, 6)] : st === 'presume' || res === 'INC' ? [px(2.2, 6), px(1.8, 5)] : [];
      ctx.setLineDash(dash); trace(ctx, m.pts); ctx.stroke(); ctx.setLineDash([]);
      if (st === 'supprimer' && !neutre){ ctx.beginPath(); hachures(ctx, m.pts, px(3, 12), px(2.2, 9)); ctx.lineWidth = Math.max(1.2, larg * .6); ctx.stroke(); }
      /* drain : les dents de cette pièce, de la couleur de son trait */
      if (dents){
        ctx.beginPath(); dentsPiece(dents, m.p).forEach(function(q){ ctx.moveTo(q[0].x, q[0].y); ctx.lineTo(q[1].x, q[1].y); });
        ctx.lineWidth = Math.max(1.2, larg * .6); ctx.stroke();
      }
      if (m.p && an.sensPiece[m.p.id] && o.fleches !== false){
        var c = milieuChemin(m.pts), sg = an.sensPiece[m.p.id];
        if (c && c.L > 36){ var ux = c.ux * sg, uy = c.uy * sg, a = px(1.6, 6, 13); ctx.beginPath(); ctx.moveTo(c.x - ux * a - uy * a * .6, c.y - uy * a + ux * a * .6); ctx.lineTo(c.x, c.y); ctx.lineTo(c.x - ux * a + uy * a * .6, c.y - uy * a - ux * a * .6); ctx.lineWidth = Math.max(1.5, larg * .7); ctx.stroke(); }
      }
    });
    zones.push({type: 'ln', id: e.id, pts: W, larg: larg});
  });
  ctx.globalAlpha = 1;
  /* symboles */
  doc.el.forEach(function(e){
    if (e.k !== 'pt' || e.t === 'zone') return;
    var c = vue.ecran(e.x, e.y), R = rayonSymbole(e.t), kk = Math.max(k, (e.t === 'jonction' ? 4 : 8.5) / R), rgb = couleurPt(e, an);
    ctx.globalAlpha = attenue(e) ? .35 : 1;
    dessinerPrims(ctx, primitives(e, rgb, angleSymbole(e.t, e.p.a, rot)), c.x, c.y, kk);
    if (e.p.st === 'supprimer'){ ctx.beginPath(); ctx.moveTo(c.x - R * kk, c.y - R * kk); ctx.lineTo(c.x + R * kk, c.y + R * kk); ctx.moveTo(c.x - R * kk, c.y + R * kk); ctx.lineTo(c.x + R * kk, c.y - R * kk); ctx.strokeStyle = rgbCss(rgb); ctx.lineWidth = 1.5; ctx.stroke(); }
    zones.push({type: 'pt', id: e.id, x: c.x, y: c.y, r: R * kk});
  });
  ctx.globalAlpha = 1;
  /* textes libres et étiquettes */
  var hpx = TAILLE_ETIQ * k, montrer = o.etiquettes !== false && hpx >= 6.5;
  doc.el.forEach(function(e){
    var libre = e.k === 'tx', txt = libre ? e.txt : texteEtiquette(e, an);
    if (!txt || (!libre && (!montrer || (e.lab && e.lab.off)))) return;
    var h = libre ? Math.max(9, (num(e.taille) || 2.5) * k) : hpx; if (libre && h < 6.5 && o.sel !== e.id) h = 6.5;
    /* écart d'un texte libre depuis son point (e.decal : l'écran suit l'état des lieux ; positions propres de l'avant-projet, m169) */
    var a = ancre(e, idx), A = vue.ecran(a.x, a.y), lab = libre ? decalLab(decalPlan(doc, e, 'edl'), E) : decalLab(e.lab || placerEtiquette(doc, an, e, E, idx) || {dx: 0, dy: 0}, E);
    var cx = A.x + lab.dx * vue.s, cy = A.y - lab.dy * vue.s, L = String(txt).split('\n');
    var col = libre ? '#1f2328' : e.k === 'pt' ? (TXT_RES[(function(){ var r = an.resPt[e.id]; var ty = T[e.t] || {}; if (e.p.st === 'projet') return 'PRJ'; if (ty.role === 'source') return ty.nat; if (ty.role === 'note') return 'ANN'; return r; })()] || TXT_RES.INC) : TXT_RES[resLigne(e, an)] || TXT_RES.INC;
    ctx.globalAlpha = attenue(e) ? .4 : 1;
    ctx.font = (libre ? '500 ' : '600 ') + h.toFixed(1) + 'px Barlow, "Segoe UI", Roboto, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    var w = 0; L.forEach(function(l){ w = Math.max(w, ctx.measureText(l).width); }); var lh = h * 1.22, bh = lh * L.length;
    var bx = [cx - w / 2 - 3, cy - bh / 2 - 2, cx + w / 2 + 3, cy + bh / 2 + 2];
    if (!libre && e.k === 'pt'){
      var R = departTrait(e.t) * Math.max(k, 8.5 / rayonSymbole(e.t)), dx = cx - A.x, dy = cy - A.y, dd = Math.hypot(dx, dy);
      var bord = boiteBord(bx, A.x, A.y, cx, cy);
      if (bord && dd > R + 3 * k + 4 && Math.hypot(bord.x - A.x, bord.y - A.y) > R + 6){ ctx.beginPath(); ctx.moveTo(A.x + dx / dd * R, A.y + dy / dd * R); ctx.lineTo(bord.x, bord.y); ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.stroke(); }
    }
    ctx.lineWidth = Math.max(2.5, h * .28); ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.lineJoin = 'round';
    L.forEach(function(l, i){ ctx.strokeText(l, cx, cy + (i - (L.length - 1) / 2) * lh); });
    ctx.fillStyle = col; L.forEach(function(l, i){ ctx.fillText(l, cx, cy + (i - (L.length - 1) / 2) * lh); });
    zones.push({type: libre ? 'tx' : 'etiq', id: e.id, b: bx});
  });
  ctx.globalAlpha = 1;
  /* bulles d'anomalie */
  var posB = placerBulles(doc, an, o.anomalies, E, idx);
  (o.anomalies || []).forEach(function(a){
    if (!a.num || !a.objId || !idx[a.objId]) return;
    var ob = idx[a.objId], P0 = ancreBulle(ob, idx), A = vue.ecran(P0.x, P0.y), d = posB[a.cle] || bulleDefaut(ob, E), r = Math.max(9, TAILLE_BULLE * k), cx = A.x + d.dx * vue.s, cy = A.y - d.dy * vue.s;
    var R = ob.k === 'pt' ? rayonSymbole(ob.t) * Math.max(k, 8.5 / rayonSymbole(ob.t)) : 6, dd = Math.hypot(cx - A.x, cy - A.y), O = rgbCss(RES.ANN.rgb);
    if (dd > R + r + 2){ ctx.beginPath(); ctx.moveTo(A.x + (cx - A.x) / dd * R, A.y + (cy - A.y) / dd * R); ctx.lineTo(cx - (cx - A.x) / dd * r, cy - (cy - A.y) / dd * r); ctx.strokeStyle = O; ctx.lineWidth = 1.2; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = O; ctx.lineWidth = Math.max(1.5, .3 * k); ctx.stroke();
    ctx.fillStyle = O; ctx.font = '700 ' + (r * 1.1).toFixed(1) + 'px Barlow, "Segoe UI", Roboto, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(a.num), cx, cy + r * .05);
    zones.push({type: 'bulle', id: a.cle, objId: a.objId, x: cx, y: cy, r: r});
  });
  ctx.restore();
  return zones;
}
/* Position des bulles non déplacées à la main : autour de l'objet, à l'endroit le moins encombré, sans se chevaucher ; mode : plan dont les
   bulles et les étiquettes placées sont lues (positions propres de l'avant-projet, m169) ; une bulle placée est ramenée à l'échelle E */
function placerBulles(doc, an, liste, E, idx, mode){
  var m = E / 1000, rot = doc.rot || 0, obs = obstaclesPlan(doc, an, E, idx, null, mode), res = {}, r = TAILLE_BULLE * m;
  function boite(q){ return [q.x - r, q.y - r, q.x + r, q.y + r]; }
  (liste || []).forEach(function(a){ var bP = bullePlan(doc, a, mode); if (a.num && bP && a.objId && idx[a.objId]){ var ob = idx[a.objId], P0 = ancreBulle(ob, idx), A = versPlan(P0.x, P0.y, rot), dd = decalLab(bP, E); obs.boites.push(boite({x: A.x + dd.dx, y: A.y + dd.dy})); res[a.cle] = dd; } });
  (liste || []).forEach(function(a){
    if (!a.num || bullePlan(doc, a, mode) || !a.objId || !idx[a.objId]) return;
    var ob = idx[a.objId], P0 = ancreBulle(ob, idx), A = versPlan(P0.x, P0.y, rot), R = (ob.k === 'pt' ? rayonSymbole(ob.t) : 1.2) * m, best = null, bs = Infinity;
    [1.15, 2.1, 3.1].forEach(function(f, fi){
      [135, 45, 180, 0, 225, 315, 90, 270].forEach(function(deg, k){
        var d = R + r * f, t = deg * Math.PI / 180, c = {dx: Math.cos(t) * d, dy: Math.sin(t) * d}, bx = boite({x: A.x + c.dx, y: A.y + c.dy}), sc = fi * 2.5 + k * .05;
        obs.boites.forEach(function(o){ var ix = Math.min(bx[2], o[2]) - Math.max(bx[0], o[0]), iy = Math.min(bx[3], o[3]) - Math.max(bx[1], o[1]); if (ix > 0 && iy > 0) sc += 4 + ix * iy / (4 * r * r) * 4; });
        obs.segs.forEach(function(sg){ if (segBoite(sg, bx)) sc += 1.5; });
        if (sc < bs){ bs = sc; best = c; }
      });
    });
    res[a.cle] = best; obs.boites.push(boite({x: A.x + best.dx, y: A.y + best.dy}));
  });
  return res;
}
VC.placerBulles = placerBulles;
function bulleDefaut(ob, E){ var m = E / 1000, r = (ob.k === 'pt' ? rayonSymbole(ob.t) : 1.5) + 2.6; return {dx: -r * m * .8, dy: r * m * .8}; }
/* Point du bord d'une boîte sur le segment centre → (x, y) */
function boiteBord(b, x, y, cx, cy){
  var dx = x - cx, dy = y - cy, hw = (b[2] - b[0]) / 2, hh = (b[3] - b[1]) / 2; if (!dx && !dy) return null;
  var t = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity); if (t >= 1) return null;
  return {x: cx + dx * t, y: cy + dy * t};
}
VC.dessinerCroquis = dessinerCroquis; VC.bulleDefaut = bulleDefaut;

/* ---------- Échelle du plan : la plus grande qui fait tenir le croquis dans le cadre du PDF ---------- */
var ECHELLES = [100, 150, 200, 250, 300, 400, 500, 750, 1000, 1500, 2000, 2500, 5000];
var CADRE = {w: 205, h: 192};
/* ce que dessine le plan d'un mode : l'état des lieux, tout sauf le projet ; l'avant-projet, tout, ouvrages à supprimer compris (barrés) */
function surPlan(e, mode, caches){ return !(caches && caches[e.id]) && (mode !== 'edl' || actif(e, 'edl')); }
/* raccords du dessin qu'un plan ne montre pas : sur l'état des lieux, ceux qui ne relient deux tracés qu'avec le projet (tuyau projeté
   raccordé à un collecteur existant), même s'ils portent une anomalie (comme un ouvrage projeté : sa bulle est sur l'avant-projet) ; avec
   porte (objets qui portent une anomalie), aussi ceux qui ne relient plus deux tracés et ne portent rien (restés d'un croquis plus ancien, ou
   d'une anomalie supprimée dans le dossier). Un raccord posé à la main est toujours montré */
function raccordsCaches(doc, mode, porte){
  var u = {}, c = {};
  doc.el.forEach(function(l){ if (l.k !== 'ln') return; var prj = !actif(l, 'edl'), vus = {}; l.v.forEach(function(v){ if (!v.a || vus[v.a]) return; vus[v.a] = true; var x = u[v.a] || (u[v.a] = {n: 0, prj: 0}); x.n++; if (prj) x.prj++; }); });
  doc.el.forEach(function(o){
    if (o.k !== 'pt' || o.t !== 'jonction' || !jonctionAuto(o)) return;
    var x = u[o.id] || {n: 0, prj: 0};
    if ((porte && !porte[o.id] && x.n < 2) || (mode === 'edl' && x.prj && x.n - x.prj < 2)) c[o.id] = true;
  });
  return c;
}
function emprisePlan(doc, idx, mode){
  idx = idx || indexDoc(doc); var rot = doc.rot || 0, x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, rc = raccordsCaches(doc, mode, null);
  function ajoute(x, y){ var p = versPlan(x, y, rot); if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.y < y0) y0 = p.y; if (p.y > y1) y1 = p.y; }
  /* les collecteurs de la rue ne comptent que par leurs piquages : sinon leur longueur imposerait une petite échelle */
  var autres = doc.el.some(function(e){ return !(e.k === 'ln' && e.t === 'col') && surPlan(e, mode, rc); });
  doc.el.forEach(function(e){
    if (!surPlan(e, mode, rc)) return;
    if (e.k === 'ln' && e.t === 'col' && autres) return;
    if (e.k === 'pt' && e.t === 'zone'){ var rz = num(e.p.r) || 1.5; ajoute(e.x - rz, e.y - rz); ajoute(e.x + rz, e.y + rz); ajoute(e.x - rz, e.y + rz); ajoute(e.x + rz, e.y - rz); }
    else if (e.k === 'pt' || e.k === 'tx') ajoute(e.x, e.y); else if (e.k === 'ln') coinsTrace(e, idx).forEach(function(p){ ajoute(p.x, p.y); });
  });
  return x0 === Infinity ? null : [x0, y0, x1, y1];
}
/* zones du cadre occupées par la rose du nord (en haut à droite) et l'échelle graphique (en bas à gauche), en mm ; Lp : longueur de la barre */
function zonesReservees(F, Lp){ return [[F.x + F.w - 22, F.y + 1, F.x + F.w, F.y + 23], [F.x + 4, F.y + F.h - 14, F.x + Lp + 38, F.y + F.h - 4]]; }
function barreEchelle(m){ var Lm = 1; [1, 2, 5, 10, 20, 50, 100].forEach(function(v){ if (v / m <= 45) Lm = v; }); return Lm; }
/* points du plan d'un mode (repère du plan, mètres) : objets, avec le rayon de leur symbole (mm) ou de leur zone (m), et sommets des tracés ;
   les collecteurs de la rue débordent du cadre par nature */
function pointsPlan(doc, mode, idx){
  idx = idx || indexDoc(doc); var rot = doc.rot || 0, l = [], rc = raccordsCaches(doc, mode, null);
  doc.el.forEach(function(e){
    if (!surPlan(e, mode, rc) || e.k === 'tx' || (e.k === 'ln' && e.t === 'col')) return;
    if (e.k === 'pt'){ var p = versPlan(e.x, e.y, rot), z = e.t === 'zone'; l.push({x: p.x, y: p.y, r: z ? 0 : rayonSymbole(e.t) + .3, rm: z ? (num(e.p.r) || 1.5) : 0, masque: !z}); }
    else if (e.k === 'ln') coinsTrace(e, idx).forEach(function(q){ var p2 = versPlan(q.x, q.y, rot); l.push({x: p2.x, y: p2.y, r: .4, rm: 0, masque: false}); });
  });
  return {l: l, b: emprisePlan(doc, idx, mode)};
}
/* plan d'un mode à l'échelle E, centré sur son emprise comme le PDF : un objet ou un sommet hors du cadre, ou un objet caché sous la rose
   du nord ou l'échelle graphique ? */
function coupePlan(doc, mode, E, pts){
  pts = pts || pointsPlan(doc, mode); if (!pts.b) return false;
  var m = E / 1000, W = CADRE.w, H = CADRE.h, cx = (pts.b[0] + pts.b[2]) / 2, cy = (pts.b[1] + pts.b[3]) / 2, zb = zonesReservees({x: 0, y: 0, w: W, h: H}, barreEchelle(m) / m)[1];
  /* rose du nord : disque de 7 mm de rayon et lettre N, à 9,5 mm du centre vers le nord du plan */
  var dn = versPlan(0, 1, doc.rot || 0), nX = W - 11, nY = 12, lX = nX + dn.x * 9.5, lY = nY - dn.y * 9.5;
  return pts.l.some(function(q){
    var X = W / 2 + (q.x - cx) / m, Y = H / 2 - (q.y - cy) / m, r = q.rm ? q.rm / m : q.r;
    if (X - r < 0 || X + r > W || Y - r < 0 || Y + r > H) return true;
    if (!q.masque) return false;
    return Math.hypot(X - nX, Y - nY) < 7.3 + r || (Math.abs(X - lX) < 1.6 + r && Math.abs(Y - lY) < 1.6 + r) || (X + r > zb[0] && X - r < zb[2] && Y + r > zb[1] && Y - r < zb[3]);
  });
}
function echelleAuto(doc, mode){
  var pts = pointsPlan(doc, mode), b = pts.b; if (!b) return 200;
  var w = (b[2] - b[0]) + 6, h = (b[3] - b[1]) + 6;
  for (var i = 0; i < ECHELLES.length; i++) if (w * 1000 / ECHELLES[i] <= CADRE.w * .92 && h * 1000 / ECHELLES[i] <= CADRE.h * .92 && !coupePlan(doc, mode, ECHELLES[i], pts)) return ECHELLES[i];
  return ECHELLES[ECHELLES.length - 1];
}
function echelleDoc(doc){ return doc.echelle > 0 ? doc.echelle : echelleAuto(doc); }
/* le dessin dépasse-t-il le cadre du plan à son échelle (réglée : reglageEchelle ; sinon automatique, où seul le 1/5000 peut être
   coupé) : une partie manquerait au PDF */
function depasseCadre(doc, mode){
  mode = mode || 'edl';
  var pts = pointsPlan(doc, mode); if (!pts.b) return false;
  /* échelle du plan : celle de l'avant-projet quand elle lui est propre (m169) */
  return coupePlan(doc, mode, echellePlan(doc, mode), pts);
}
/* échelle de chaque plan (choisie, ou automatique pour chacun) et plans qui dépassent leur cadre ; avant-projet dès qu'il diffère de l'état
   des lieux : tracé projeté ou ouvrage à supprimer (fosse supprimée, raccordement direct), sinon avp 0. m174 (A21) : edl et avp, l'échelle
   de chaque plan (echellePlan) ; autoEdl et autoAvp, la sienne automatique (aucune n'est réglée : reglageEchelle) ; avpPropre,
   l'avant-projet a son échelle propre (lisible, 0 compris : réglée dans l'aperçu du plan, m169) ; eAutoEdl et eAutoAvp, l'échelle
   automatique de chaque plan (puce « Auto » ; 0 sans avant-projet) ; coupeEdl et coupeAvp, le plan dépasse son cadre ; que des booléens
   pour les clés auto*, avpPropre et coupe* */
function echellesPlans(doc){
  var projet = aProjet(doc), a = doc.plans && doc.plans.avp, rE = reglageEchelle(doc, 'edl'), rA = projet ? reglageEchelle(doc, 'avp') : 0;
  var eE = echelleAuto(doc, 'edl'), eA = projet ? echelleAuto(doc, 'avp') : 0;
  return {edl: rE || eE, avp: projet ? rA || eA : 0, autoEdl: !rE, autoAvp: projet && !rA, avpPropre: projet && !!a && echelleOk(a.echelle),
    eAutoEdl: eE, eAutoAvp: eA, coupeEdl: depasseCadre(doc, 'edl'), coupeAvp: projet && depasseCadre(doc, 'avp')};
}
VC.depasseCadre = depasseCadre; VC.echellesPlans = echellesPlans;
VC.echelleAuto = echelleAuto; VC.echelleDoc = echelleDoc; VC.emprisePlan = emprisePlan; VC.ECHELLES = ECHELLES;

/* ---------- Opérations sur le document (sans interface) ---------- */
/* Jonction sur un tracé : sommet existant (attaché ou non) ou point d'un segment ; renvoie l'objet auquel s'attacher */
/* une zone suspecte ne tient aucun tuyau (croquis d'avant la v1.6.1) : le bout qu'elle tient redevient libre, à sa place ; si elle relie
   plusieurs tracés (tuyau reparti de ce bout), un raccord prend sa place à son centre et le réseau dessiné reste relié. seule : id d'une zone */
function libererZones(doc, seule){
  var iz = indexDoc(doc), tenus = {};
  doc.el.forEach(function(l){ if (l.k === 'ln' && l.v) l.v.forEach(function(v){ var oz = v.a && iz[v.a]; if (oz && oz.k === 'pt' && oz.t === 'zone' && (!seule || oz.id === seule)) (tenus[oz.id] = tenus[oz.id] || []).push({l: l, v: v}); }); });
  Object.keys(tenus).forEach(function(zid){
    var oz = iz[zid], t = tenus[zid], nl = {}; t.forEach(function(x){ nl[x.l.id] = true; });
    var j = Object.keys(nl).length > 1 ? {id: uid(), k: 'pt', t: 'jonction', x: oz.x, y: oz.y, p: defautsPt('jonction'), lab: {off: true}, auto: true} : null;
    if (j) doc.el.push(j);
    t.forEach(function(x){ x.v.x = oz.x; x.v.y = oz.y; x.v.a = j ? j.id : null; });
  });
}
VC.libererZones = libererZones;
function jonctionSur(doc, snap){
  var idx = indexDoc(doc), l = idx[snap.ligne]; if (!l) return null;
  if (snap.type === 'som'){
    var v = l.v[snap.i]; if (!v) return null;
    /* une zone suspecte ne relie rien : le sommet qu'elle tiendrait reçoit un raccord */
    if (v.a && idx[v.a] && idx[v.a].t !== 'zone') return idx[v.a];
    var j = {id: uid(), k: 'pt', t: 'jonction', x: v.x, y: v.y, p: defautsPt('jonction'), lab: {off: true}, auto: true}; doc.el.push(j); v.a = j.id; return j;
  }
  /* segment : reprojection sur le tracé tel qu'il est maintenant */
  var P = lignePts(l, idx), best = null;
  for (var i = 1; i < P.length; i++){ var q = projSeg(snap, P[i - 1], P[i]); if (!best || q.d < best.d) best = {i: i, x: q.x, y: q.y, d: q.d, t: q.t}; }
  if (!best) return null;
  if (best.t < 1e-6 || best.t > 1 - 1e-6) return jonctionSur(doc, {type: 'som', ligne: l.id, i: best.t < .5 ? best.i - 1 : best.i});
  var j2 = {id: uid(), k: 'pt', t: 'jonction', x: best.x, y: best.y, p: defautsPt('jonction'), lab: {off: true}, auto: true}; doc.el.push(j2);
  l.v.splice(best.i, 0, {x: best.x, y: best.y, a: j2.id});
  return j2;
}
/* Insère un objet de passage dans un tracé (regard posé sur une canalisation) */
function insererDansLigne(doc, o, snap){
  var idx = indexDoc(doc), l = idx[snap.ligne]; if (!l) return;
  if (snap.type === 'som'){ var v = l.v[snap.i]; if (v){ v.a = o.id; v.x = o.x; v.y = o.y; } return; }
  var P = lignePts(l, idx), best = null;
  for (var i = 1; i < P.length; i++){ var q = projSeg(o, P[i - 1], P[i]); if (!best || q.d < best.q.d) best = {i: i, q: q}; }
  if (!best) return;
  /* projection sur un sommet (coude, extrémité) : l'objet le prend s'il est libre, comme jonctionSur ; tenu par un autre objet, rien n'est
     ajouté (pas de second sommet caché sous le symbole) */
  if (best.q.t < 1e-6 || best.q.t > 1 - 1e-6){
    var k = best.q.t < .5 ? best.i - 1 : best.i, w = l.v[k], ow = w && w.a ? idx[w.a] : null;
    if (w && (!ow || ow.t === 'zone')){ o.x = P[k].x; o.y = P[k].y; w.a = o.id; w.x = o.x; w.y = o.y; }
    return;
  }
  o.x = best.q.x; o.y = best.q.y;
  l.v.splice(best.i, 0, {x: o.x, y: o.y, a: o.id});
}
function synchroSommets(doc){ var idx = indexDoc(doc); doc.el.forEach(function(e){ if (e.k === 'ln') e.v.forEach(function(v){ var o = v.a && idx[v.a]; if (o && o.k === 'pt'){ v.x = o.x; v.y = o.y; } else if (v.a) v.a = null; }); }); }
/* Suppression : les sommets attachés à un objet supprimé restent en place ; une jonction devenue inutile disparaît. Rend les objets déliés
   d'un porteur d'étiquette commune supprimé (m135 ; D7), une liste vide sinon. */
function supprimerElement(doc, id, gardes){
  var idx = indexDoc(doc), e = idx[id], lies = []; if (!e) return lies;
  doc.el = doc.el.filter(function(x){ return x.id !== id; });
  if (e.k === 'pt'){
    /* porteur d'une étiquette commune : ses membres sont déliés dans le même pas (liens périmés compris) */
    lies = delierPorteur(doc, id);
    /* ouvrage de passage (regard, boîte, fosse…), exutoire ou point de test où se rejoignent plusieurs tuyaux : ils restent raccordés entre
       eux par un raccord posé d'office à sa place (comme avant qu'il prenne celle d'un raccord) ; un raccord supprimé, lui, les sépare */
    var tenus = [], nl = {};
    doc.el.forEach(function(l){ if (l.k === 'ln') l.v.forEach(function(v){ if (v.a === id){ tenus.push(v); nl[l.id] = true; } }); });
    var rl = T[e.t] && T[e.t].role, j = (rl === 'passage' || rl === 'exutoire' || rl === 'note') && e.t !== 'jonction' && e.t !== 'zone' && Object.keys(nl).length > 1 ? {id: uid(), k: 'pt', t: 'jonction', x: e.x, y: e.y, p: defautsPt('jonction'), lab: {off: true}, auto: true} : null;
    if (j) doc.el.push(j);
    tenus.forEach(function(v){ v.a = j ? j.id : null; v.x = e.x; v.y = e.y; });
  }
  doc.anomManu = (doc.anomManu || []).filter(function(m){ return m.objId !== id; });
  nettoyerJonctions(doc, null, gardes);
  /* positions propres des éléments ôtés (m169) */
  menagePlans(doc);
  return lies;
}
/* raccord créé par le dessin (jonctionSur) : marqué, ou, dans un croquis plus ancien, sans étiquette ; un raccord posé à la main n'en est pas un */
function jonctionAuto(o){ return o.auto === true || (o.auto !== false && !!(o.lab && o.lab.off)); }
/* b est-il sur le segment a-c (à 1 cm près) ? son retrait ne change pas le tracé */
function aligne(a, b, c){
  var dx = c.x - a.x, dy = c.y - a.y, L2 = dx * dx + dy * dy; if (L2 < 1e-12) return false;
  var t = ((b.x - a.x) * dx + (b.y - a.y) * dy) / L2; if (t <= 0 || t >= 1) return false;
  var px = a.x + t * dx - b.x, py = a.y + t * dy - b.y; return px * px + py * py < 1e-4;
}
/* Un raccord du dessin qui ne relie plus deux tracés disparaît ; son sommet intermédiaire n'est retiré que s'il est aligné avec ses voisins (sinon
   c'est un coude du tracé, gardé en sommet libre). Un raccord posé à la main, ou portant une anomalie (du croquis, ou du dossier : gardes),
   reste. seules : raccords à examiner (tous sinon) */
function nettoyerJonctions(doc, seules, gardes){
  var usage = {}, anomalie = {};
  doc.el.forEach(function(l){ if (l.k === 'ln') l.v.forEach(function(v, i){ if (v.a) (usage[v.a] = usage[v.a] || []).push({l: l, i: i}); }); });
  (doc.anomManu || []).forEach(function(m){ if (m.objId) anomalie[m.objId] = true; });
  var retirer = {};
  doc.el.forEach(function(o){
    if (o.k !== 'pt' || o.t !== 'jonction' || !jonctionAuto(o) || anomalie[o.id] || (gardes && gardes[o.id]) || (seules && seules.indexOf(o.id) < 0)) return;
    var u = usage[o.id] || [], lignes = {}; u.forEach(function(x){ lignes[x.l.id] = true; });
    if (Object.keys(lignes).length >= 2) return;
    u.forEach(function(x){ var v = x.l.v[x.i]; v.a = null; if (x.i > 0 && x.i < x.l.v.length - 1 && x.l.v.length > 2 && aligne(x.l.v[x.i - 1], v, x.l.v[x.i + 1])) v.__retirer = true; });
    retirer[o.id] = true;
  });
  if (!Object.keys(retirer).length) return;
  doc.el = doc.el.filter(function(o){ return !retirer[o.id]; });
  doc.el.forEach(function(l){ if (l.k === 'ln') l.v = l.v.filter(function(v){ return !v.__retirer; }); });
}
/* Sommets consécutifs identiques (même objet ou même point) : un seul */
/* Raccord jid quitté par un sommet du tracé l (glissé, point retiré) : quand un autre tracé y finit (branchement) et que le raccord est encore
   sur l (à 1 cm près : collecteur prolongé dans son alignement, point aligné retiré), il redevient un point de l ; le branchement reste raccordé */
function garderRaccord(doc, l, jid){
  var idx = indexDoc(doc), j = idx[jid];
  if (!l || !j || j.t !== 'jonction' || l.v.some(function(v){ return v.a === jid; })) return false;
  if (!doc.el.some(function(m){ return m.k === 'ln' && m !== l && m.v.length && (m.v[0].a === jid || m.v[m.v.length - 1].a === jid); })) return false;
  for (var k = 0; k < l.v.length; k++){ var v = l.v[k]; if (!v.a && Math.hypot(v.x - j.x, v.y - j.y) < .01){ v.a = jid; v.x = j.x; v.y = j.y; return true; } }
  var P = lignePts(l, idx);
  for (var i = 1; i < P.length; i++){ var q = projSeg(j, P[i - 1], P[i]); if (q.d < .01 && q.t > 1e-6 && q.t < 1 - 1e-6){ l.v.splice(i, 0, {x: j.x, y: j.y, a: jid}); return true; } }
  return false;
}
/* le point intermédiaire i du tracé l porte-t-il un raccord où finit un autre tracé, aligné avec ses voisins ? le retirer ne changerait rien
   au tracé et détacherait le branchement : il est gardé (« Détacher » l'en sépare) */
function pointPorteur(doc, l, i){
  var idx = indexDoc(doc), v = l.v[i], j = v && v.a && idx[v.a];
  if (!j || j.t !== 'jonction' || i <= 0 || i >= l.v.length - 1) return false;
  if (!doc.el.some(function(m){ return m.k === 'ln' && m !== l && m.v.length && (m.v[0].a === j.id || m.v[m.v.length - 1].a === j.id); })) return false;
  var P = lignePts(l, idx), q = projSeg(j, P[i - 1], P[i + 1]);
  return q.d < .01 && q.t > 1e-6 && q.t < 1 - 1e-6;
}
function dedoublonner(l){ l.v = l.v.filter(function(v, i){ if (!i) return true; var p = l.v[i - 1]; return !(v.a && v.a === p.a) && !(!v.a && !p.a && Math.hypot(v.x - p.x, v.y - p.y) < 1e-3); }); }
VC.ops = {jonctionSur: jonctionSur, insererDansLigne: insererDansLigne, supprimerElement: supprimerElement, nettoyerJonctions: nettoyerJonctions, garderRaccord: garderRaccord, synchroSommets: synchroSommets, dedoublonner: dedoublonner};

/* ---------- Icônes (traits, 24 × 24) ---------- */
var ICO = {
  main: '<path d="M6 3l12 9-5.2 1.2L15.5 20l-2.6 1.2-2.8-6.4L6 18z"/>',
  tr: '<path d="M3 18l6-6 4 4 8-8"/><circle cx="3" cy="18" r="1.6"/><circle cx="21" cy="8" r="1.6"/>',
  eu: '<circle cx="12" cy="12" r="8"/><path d="M8.6 9.5v5h2.6M8.6 12h2.2M13.4 9.5v3.6c0 1.9 3 1.9 3 0V9.5"/>',
  ep: '<path d="M12 3c3.2 4.2 6 7.4 6 11a6 6 0 0 1-12 0c0-3.6 2.8-6.8 6-11z"/>',
  reg: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 4l16 16M20 4L4 20"/>',
  equ: '<circle cx="12" cy="12" r="8"/><path d="M9 8.5l6 3.5-6 3.5z"/>',
  pub: '<path d="M2 15h20"/><circle cx="8" cy="15" r="2.6"/><path d="M8 12.4V5"/>',
  ann: '<path d="M6 21V4h10l-2.5 4 2.5 4H6"/>',
  texte: '<path d="M5 6h14M12 6v13M9 19h6"/>',
  annuler: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  refaire: '<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
  calques: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  controles: '<path d="M4 12.5l5 5L20 6.5"/>',
  constat: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM8.5 11h7M8.5 15h7"/>',
  sorties: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  reglages: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', moins: '<path d="M5 12h14"/>',
  ajuster: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  rotg: '<path d="M4 4v5h5"/><path d="M5.5 15a7 7 0 1 0 1.6-7.3L4 9"/>', rotd: '<path d="M20 4v5h-5"/><path d="M18.5 15a7 7 0 1 1-1.6-7.3L20 9"/>',
  nord: '<path d="M12 3l5 16-5-3.5L7 19z"/>', aligner: '<path d="M3 18l18-12"/><circle cx="3" cy="18" r="1.8"/><circle cx="21" cy="6" r="1.8"/>',
  poubelle: '<path d="M5 7h14M10 11v6M14 11v6M6.5 7l1 13h9l1-13M9 7V4h6v3"/>',
  fermer: '<path d="M6 6l12 12M18 6L6 18"/>', valider: '<path d="M4 12.5l5 5L20 6.5"/>', retour: '<path d="M15 5l-7 7 7 7"/>',
  chercher: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20"/>',
  aimant: '<path d="M6 4v8a6 6 0 0 0 12 0V4"/><path d="M6 8h4M14 8h4"/>',
  cible: '<circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="1.2"/>',
  relier: '<circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="6" r="2.2"/><path d="M7 18h12V8.2"/>', lien: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  cotes: '<path d="M4 7v10M20 7v10M4 12h16M7 9.5L4 12l3 2.5M17 9.5l3 2.5-3 2.5"/>',
  deux: '<circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M6.2 16.4L12 6l5.8 10.4"/><circle cx="12" cy="6" r="1.4"/>',
  /* m181 (A18) : « Espacer » de l'aperçu, deux flèches qui s'écartent d'un trait */
  espacer: '<path d="M12 4v16"/><path d="M3 12h6M15 12h6"/><path d="M6 9l-3 3 3 3M18 9l3 3-3 3"/>'
};
function ico(n, s){ return '<svg viewBox="0 0 24 24" width="' + (s || 22) + '" height="' + (s || 22) + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICO[n] || '') + '</svg>'; }
VC.ico = ico;
/* Aperçu d'un symbole du catalogue en SVG (palette, légende) */
/* p : champs de l'objet (fiche ; plus tard, modèle de la palette) : une destination montre son abréviation ; sans p, ceux du type */
function symboleSvg(t, taille, p){
  var e = {k: 'pt', t: t, p: p || defautsPt(t)}, ty = T[t] || {}, rgb = ty.role === 'source' ? RES[ty.nat].rgb : ty.role === 'note' ? RES.ANN.rgb : ty.exu ? RES.EP.rgb : (t === 'regard_pub' ? RES.EU.rgb : [70, 76, 84]);
  var k = 4.2, s = taille || 34, c = s / 2, h = '';
  if (t === 'zone') return '<svg viewBox="0 0 ' + s + ' ' + s + '" width="' + s + '" height="' + s + '" aria-hidden="true"><circle cx="' + c + '" cy="' + c + '" r="' + (c - 3) + '" fill="rgba(212,101,10,.12)" stroke="' + rgbCss(rgb) + '" stroke-width="1.6" stroke-dasharray="4 3"/></svg>';
  primitives(e, rgb, 0).forEach(function(q){
    var tr = q.trait ? ' stroke="' + rgbCss(q.trait) + '" stroke-width="' + Math.max(1, (q.ep || .25) * k).toFixed(2) + '"' : ' stroke="none"', fi = ' fill="' + (q.fond ? rgbCss(q.fond) : 'none') + '"';
    if (q.k === 'c') h += '<circle cx="' + (c + q.x * k) + '" cy="' + (c - q.y * k) + '" r="' + (q.r * k) + '"' + fi + tr + '/>';
    else if (q.k === 'p'){ var d = ''; for (var i = 0; i < q.pts.length; i += 2) d += (i ? 'L' : 'M') + (c + q.pts[i] * k).toFixed(2) + ' ' + (c - q.pts[i + 1] * k).toFixed(2); if (q.f) d += 'Z'; h += '<path d="' + d + '"' + fi + tr + ' stroke-linejoin="round"/>'; }
    else if (q.k === 't' && q.s) h += '<text x="' + c + '" y="' + (c + q.h * k * .36) + '" text-anchor="middle" font-family="Barlow, Arial, sans-serif" font-weight="700" font-size="' + (q.h * k).toFixed(1) + '" fill="' + rgbCss(q.coul || [0, 0, 0]) + '">' + esc(q.s) + '</text>';
  });
  return '<svg viewBox="0 0 ' + s + ' ' + s + '" width="' + s + '" height="' + s + '" aria-hidden="true">' + h + '</svg>';
}
function traitSvg(res, st, taille){
  var s = taille || 34, col = rgbCss((RES[res] || RES.INC).rgb), d = st === 'projet' ? ' stroke-dasharray="7 4"' : st === 'presume' || res === 'INC' ? ' stroke-dasharray="4 3"' : '';
  return '<svg viewBox="0 0 ' + s + ' ' + s + '" width="' + s + '" height="' + s + '" aria-hidden="true"><path d="M4 ' + (s - 8) + 'L' + (s - 4) + ' 8" stroke="' + col + '" stroke-width="' + (res === 'COL' ? 5 : 3) + '" stroke-linecap="round" fill="none"' + d + '/></svg>';
}
/* pictogramme d'un escalier vu de dessus : contour, marches, flèche vers le haut */
function escalierSvg(taille){
  var s = taille || 34, col = rgbCss(RES.LIM.rgb);
  return '<svg viewBox="0 0 34 34" width="' + s + '" height="' + s + '" aria-hidden="true"><g fill="none" stroke="' + col + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'
    + '<rect x="5" y="10" width="24" height="14"/><path d="M11 10V24M17 10V24M23 10V24"/><path d="M5 17H29M25.5 14.5L29 17L25.5 19.5"/></g></svg>';
}
/* pictogramme d'un drain (m124) : le trait vert d'un tuyau EP et son peigne, trois dents comme sur le plan (une dent tous les tiers, de
   0,4 fois ce pas) : à droite du tracé pour un drain de collecte, des deux côtés pour un drain d'infiltration */
function drainSvg(drain, taille){
  var s = taille || 34, col = rgbCss(RES.EP.rgb), a = {x: 4, y: s - 8}, b = {x: s - 4, y: 8}, pas = Math.hypot(b.x - a.x, b.y - a.y) / 3;
  var d = dentsPeigne([a, b], pas, pas * .4, drain === 'infiltration', true).map(function(q){ return 'M' + q[0].x.toFixed(1) + ' ' + q[0].y.toFixed(1) + 'L' + q[1].x.toFixed(1) + ' ' + q[1].y.toFixed(1); }).join('');
  return '<svg viewBox="0 0 ' + s + ' ' + s + '" width="' + s + '" height="' + s + '" aria-hidden="true"><path d="M' + a.x + ' ' + a.y + 'L' + b.x + ' ' + b.y + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round" fill="none"/>'
    + '<path d="' + d + '" stroke="' + col + '" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
}
VC.symboleSvg = symboleSvg; VC.traitSvg = traitSvg;

/* ---------- Éditeur tactile ---------- */
var OUTILS_LN = {
  tr: {k: 'ln', t: 'tr', p: {}, lib: 'Tronçon', sous: 'réseau déduit', res: 'INC'},
  trEU: {k: 'ln', t: 'tr', p: {res: 'EU'}, lib: 'Tronçon EU', res: 'EU'},
  trEP: {k: 'ln', t: 'tr', p: {res: 'EP'}, lib: 'Tronçon EP', res: 'EP'},
  trUN: {k: 'ln', t: 'tr', p: {res: 'UN'}, lib: 'Tronçon unitaire', res: 'UN'},
  trPres: {k: 'ln', t: 'tr', p: {st: 'presume'}, lib: 'Tronçon présumé', res: 'INC', st: 'presume'},
  trPrj: {k: 'ln', t: 'tr', p: {st: 'projet'}, lib: 'Projet', sous: 'avant-projet', res: 'PRJ', st: 'projet'},
  /* drains (m124, décision D10) : le drain de collecte est un tuyau EP (Q3 b, comme « Tronçon EP ») ; le drain d'infiltration n'a pas de
     réseau (D4), son aperçu est vert par le res 'EP' de l'outil. Aucun point n'est posé avec le drain */
  drain: {k: 'ln', t: 'tr', p: {drain: 'collecte', res: 'EP'}, lib: 'Drain', res: 'EP'},
  drainInf: {k: 'ln', t: 'tr', p: {drain: 'infiltration', res: ''}, lib: 'Drain d\'infiltration', res: 'EP'},
  colEU: {k: 'ln', t: 'col', p: {res: 'EU'}, lib: 'Collecteur EU', res: 'EU', col: true},
  colEP: {k: 'ln', t: 'col', p: {res: 'EP'}, lib: 'Collecteur EP', res: 'EP', col: true},
  colUN: {k: 'ln', t: 'col', p: {res: 'UN'}, lib: 'Collecteur unitaire', res: 'UN', col: true},
  lim: {k: 'ln', t: 'lim', p: {}, lib: 'Complément du fond', sous: 'bâti, limite', res: 'LIM'},
  esc: {k: 'ln', t: 'esc', p: {}, lib: 'Escalier', sous: 'départ, fin, largeur', res: 'LIM'},
  relier: {k: 'ln', t: 'tr', p: {}, lib: 'Relier deux objets', sous: 'tronçon tracé d\'équerre', res: 'INC', relier: true}
};
/* Aides au dessin : chacune se désactive ; « actives » les coupe toutes. Nouveaux accrochages (m112 puis m113, décision D9) : décochés
   d'origine et lus strictement (accrocheOn : seulement s'ils valent true) */
var AIDES_DEFAUT = {actives: true, glisser: true, finir: true, parallele: true, bati: true, angles: true, orienter: true, coude: true, accMilieu: false, accPerp: false, accParcelle: false,
  accProl: false, accInter: false};
var AIDES_LIB = [
  ['glisser', 'Tracer en glissant le doigt', 'un segment par glissé ; deux doigts pour déplacer le plan'],
  ['finir', 'Terminer sur un objet', 'le tronçon s\'arrête dès qu\'il touche un objet ou un autre tracé'],
  ['parallele', 'Parallèle au bâti', 'le trait se cale parallèle ou perpendiculaire au côté de bâti le plus proche'],
  ['bati', 'Accroche au bâti', 'coins et façades attirent les descentes et les traits de complément'],
  ['angles', 'Angles droits et 45°', 'redresse les traits proches d\'un angle droit ou de 45°'],
  ['orienter', 'Orientation automatique', 'caniveaux, clapets et gargouilles suivent le tracé ou la façade'],
  ['coude', 'Relier en L', 'l\'outil Relier trace un coude d\'équerre avec le bâti'],
  ['accMilieu', 'Milieu d\'un côté', 'le point se cale au milieu du côté le plus proche (bâti, trait de complément)'],
  ['accPerp', 'Perpendiculaire', 'le point se cale au pied de la perpendiculaire menée du point précédent à un côté'],
  ['accParcelle', 'Limites de parcelle', 'coins et côtés des limites de parcelle attirent aussi les points'],
  /* 4e élément, facultatif : libellé court de la puce de la palette (m113 : les huit puces restent entières en portrait) */
  ['accProl', 'Prolongement d\'un côté', 'le point se cale sur le prolongement d\'un côté, au-delà de l\'un de ses bouts, sans limite de longueur', 'Prolongement'],
  ['accInter', 'Intersection', 'le point se cale où deux côtés, ou leurs prolongements, se croisent, à 30 m au plus de leurs bouts']
];
VC.AIDES_DEFAUT = AIDES_DEFAUT; VC.AIDES_LIB = AIDES_LIB;
/* libellé du repère d'une aide au dessin, près du point (surcouche) ; milieu, perpendiculaire, coin ou côté d'une limite : m112 ;
   prolongement et intersection : m113 */
var LIB_ACCROCHE = {parallele: '∥ bâti', angle: 'équerre', coin: 'coin du bâti', facade: 'façade', milieu: 'Milieu', perp: 'Perpendiculaire', parcelle: 'Limite',
  prol: 'Prolongement', inter: 'Intersection'};
/* Palette d'accrochage (m111) : une puce par clé, dans cet ordre, avec le libellé d'AIDES_LIB (le court s'il y en a un, m113), puis les
   nouveaux accrochages de m112 et de m113. L'accroche au réseau (bout de tuyau posé sur un objet ou sur un autre tuyau) n'a pas de puce :
   elle reste toujours active et passe avant tous les accrochages. */
var ACCROCHES = ['bati', 'parallele', 'angles', 'accMilieu', 'accPerp', 'accParcelle', 'accProl', 'accInter'];
VC.ACCROCHES = ACCROCHES;
var PALETTES = {
  tr: {lib: 'Tracés', court: 'Tracé', ico: 'tr', items: ['ln:tr', 'ln:relier', 'ln:trEU', 'ln:trEP', 'ln:trUN', 'ln:trPres', 'ln:trPrj', 'ln:drain', 'ln:drainInf', 'ln:lim', 'ln:esc']},
  eu: {lib: 'Appareils EU', court: 'EU', ico: 'eu', items: FAMILLES[0].types.map(function(t){ return 'pt:' + t; })},
  ep: {lib: 'Ouvrages EP', court: 'EP', ico: 'ep', items: FAMILLES[1].types.map(function(t){ return 'pt:' + t; })},
  reg: {lib: 'Regards', court: 'Regards', ico: 'reg', items: FAMILLES[2].types.map(function(t){ return 'pt:' + t; })},
  equ: {lib: 'Équipements et exutoires', court: 'Équip.', ico: 'equ', items: FAMILLES[3].types.map(function(t){ return 'pt:' + t; })},
  pub: {lib: 'Réseau public', court: 'Public', ico: 'pub', items: ['ln:colEU', 'ln:colEP', 'ln:colUN', 'pt:regard_pub']},
  ann: {lib: 'Annotations', court: 'Notes', ico: 'ann', items: ['pt:test', 'pt:zone', 'tx:texte']}
};
var ORDRE_PAL = ['tr', 'eu', 'ep', 'reg', 'equ', 'pub', 'ann'];
var BIBLIO_MANU = {
  reg: [['cassé ou fissuré', 'Réhabilitation du regard'], ['obstrué ou encombré', 'Curage du regard'], ['tampon cassé', 'Remplacement du tampon'], ['sans tampon', 'Pose d\'un tampon fonte'], ['non étanche', 'Reprise de l\'étanchéité du regard']],
  tr: [['présumé cassé ou déboîté', 'Inspection caméra et réparation'], ['contre-pente, stagnation', 'Reprise de la pente'], ['racines', 'Curage et réparation'], ['fonte corrodée', 'Remplacement de la canalisation']],
  ep: [['té de visite cassé', 'Remplacement du té de visite'], ['rejet en pied de façade', 'Raccordement au branchement EP ou gestion à la parcelle']],
  eu: [['non siphonné', 'Pose d\'un siphon'], ['en sous-sol sans clapet anti-retour', 'Pose d\'un clapet anti-retour'], ['sans ventilation primaire', 'Création d\'une ventilation primaire']],
  equ: [['hors service', 'Remise en état ou remplacement'], ['sans clapet anti-retour', 'Pose d\'un clapet anti-retour']]
};
function famDe(e){ if (e.k === 'ln') return 'tr'; var ty = T[e.t] || {}; if (ty.regard) return 'reg'; return ty.fam || 'equ'; }

/* m171 : un glissé au doigt levé en mouvement lance dans Chromium (vu en test ; [p] sur la tablette, même moteur) une glissade
   (défilement par inertie). Sur une surface en touch-action: none, rien ne défile et on ne la voit pas ; mais le toucher suivant, tant
   qu'elle dure, ne fait que l'arrêter : ni clic ni événements souris, le bouton touché n'agit pas. Le touchmove empêché ne laisse
   commencer aucun défilement, donc aucune glissade [p] ; les événements de pointeur, qui portent les gestes, ne changent pas. Seulement
   sur une surface de dessin (canevas du plan, zone de l'aperçu), jamais sur un conteneur qui défile (palette, panneau) ; et rien ne
   doit défiler dedans : les touchmove de ses enfants remontent jusqu'à elle, et leur défilement serait bloqué */
function sansGlissade(el){ el.addEventListener('touchmove', function(ev){ if (ev.cancelable) ev.preventDefault(); }, {passive: false}); }

/* aperçu du plan (m170) : ppAstuce, le toast de la première ouverture de l'aperçu déjà montré depuis le chargement (A7) ; ppTFlash, la
   minuterie du clignotement des marques qui ont bougé après un lâcher (A16) */
var ppAstuce = false, ppTFlash = null;
function editeur(racine, opts){
  opts = opts || {};
  injecterStyle();
  /* mode intégré : les anomalies du dossier de l'application (opts.anomalies) font référence */
  var INTEG = typeof opts.anomalies === 'function';
  function ext(){ if (!INTEG) return null; try { var r = opts.anomalies(); return Array.isArray(r) ? r : null; } catch(e){ return null; } }
  /* conclusion choisie dans le constat du dossier (hôte), pour le plan PDF ; vide sinon */
  function conclHote(){ if (typeof opts.conclusionConstat !== 'function') return ''; try { return String(opts.conclusionConstat() || ''); } catch(e){ return ''; } }
  var S = {doc: null, fond: null, reseau: null, an: null, liste: [], vue: new Vue(), dpr: 1, outil: {k: 'main'}, sel: null, brouillon: null, zones: [], ptr: {}, geste: null,
    undo: [], redo: [], panneau: null, mode: 'edl', aff: {fond: true, reseau: true, etiquettes: true, attenuer: false}, dessinDemande: false, dernierTap: null, accrocheVue: null, aligner: null, palette: null,
    aides: Object.assign({}, AIDES_DEFAUT, opts.aides || {}), apercu: null, relier: null, survol: null,
    /* destinations ajoutées (m128 ; D3, D10) : modèles de la tablette, proposés dans la palette Équipements */
    exutoires: modelesDe(opts.exutoires),
    /* « + » de la souris sur le tracé choisi (m110) : null, ou sa cible {k: 'segment', id, i, x, y} ; bulle « + point » du doigt et du
       stylet : null, ou {id, i, x, y, tx, ty, vue} ; plusClic : dernier clic sur le « + » {t, id, i}, pour le double clic */
    plus: null, bullePoint: null, plusClic: null,
    /* pose par cotes (m101) : null hors du mode ; dernierPointeur : genre du dernier appui ('mouse', 'touch', 'pen') */
    cotes: null, dernierPointeur: null,
    /* menu de poignée ouvert à la souris (m109) : null, ou sa poignée {k: 'sommet' ou 'milieu', id, i} */
    menu: null,
    /* étiquette commune (m135 ; D7) : mode « Réunir » (null, ou {porteur, ids, modif, dernier}) ; texte commun noté avant un geste de la
       fiche (M6 : noteEtiq, pris au pas d'annulation nInst) */
    reunir: null, noteEtiq: null, nInst: 0,
    /* palette d'accrochage ouverte (m111) */
    accroches: false,
    /* aperçu du plan ouvert (m168) : null, ou son état (voir ouvrirApercu) ; S.apercu, lui, est le tracé fantôme du geste en cours */
    pp: null,
    /* parcelle du dossier (m182) : cible {refCad} donnée par l'hôte ; reperage : {etat, raison, msg, ms} du dernier repérage ; repere :
       {marques} entourées pendant 3 s ; ouEst : barre « Où est … ? » ({r, choisi}) ; chercheInit : numéro qui préremplit « Chercher sur
       le plan » ; vueDossier (m183) : vue {cx, cy, s, rot} du dernier cadrage sur la parcelle trouvée (Ajuster). Rien de cela n'entre
       dans le croquis. */
    cible: null, reperage: null, repere: null, ouEst: null, chercheInit: null, vueDossier: null};
  racine.innerHTML = '<div class="vc" tabindex="-1">'
    + '<canvas class="vc-cv" aria-label="Plan du croquis"></canvas>'
    + '<header class="vc-barre">'
    + '<button type="button" class="vc-b" data-a="retour" aria-label="Retour">' + ico('retour') + '</button>'
    + '<div class="vc-titre"><strong></strong><span></span></div>'
    + '<button type="button" class="vc-b" data-a="annuler" aria-label="Annuler">' + ico('annuler') + '</button>'
    + '<button type="button" class="vc-b" data-a="refaire" aria-label="Rétablir">' + ico('refaire') + '</button>'
    + '<span class="vc-sep"></span>'
    + '<button type="button" class="vc-b vc-bl" data-p="calques">' + ico('calques') + '<span>Fond</span></button>'
    + '<button type="button" class="vc-b vc-bl" data-p="controles">' + ico('controles') + '<span>Contrôles</span><em class="vc-badge" hidden></em></button>'
    + '<button type="button" class="vc-b vc-bl" data-p="constat">' + ico('constat') + '<span>Constat</span></button>'
    + '<button type="button" class="vc-b vc-bl" data-p="sorties">' + ico('sorties') + '<span>Sorties</span></button>'
    + '<button type="button" class="vc-b" data-p="reglages" aria-label="Réglages du croquis">' + ico('reglages') + '</button>'
    + '</header>'
    + '<nav class="vc-outils" aria-label="Outils">'
    + '<button type="button" class="vc-o" data-outil="main" aria-pressed="true">' + ico('main') + '<span>Choisir</span></button>'
    + ORDRE_PAL.map(function(k){ return '<button type="button" class="vc-o" data-pal="' + k + '" aria-pressed="false">' + ico(PALETTES[k].ico) + '<span>' + PALETTES[k].court + '</span></button>'; }).join('')
    + '</nav>'
    + '<div class="vc-palette" hidden></div>'
    + '<div class="vc-nav">'
    + '<button type="button" class="vc-b" data-a="zoomp" aria-label="Zoom avant">' + ico('plus') + '</button>'
    + '<button type="button" class="vc-b" data-a="zoomm" aria-label="Zoom arrière">' + ico('moins') + '</button>'
    + '<button type="button" class="vc-b" data-a="ajuster" aria-label="Ajuster la vue">' + ico('ajuster') + '</button>'
    + '<button type="button" class="vc-b" data-a="rotg" aria-label="Tourner le plan à gauche">' + ico('rotg') + '</button>'
    + '<button type="button" class="vc-b" data-a="rotd" aria-label="Tourner le plan à droite">' + ico('rotd') + '</button>'
    + '<button type="button" class="vc-b vc-nord" data-a="nord" aria-label="Nord en haut">' + ico('nord') + '</button>'
    + '<button type="button" class="vc-b vc-accr" data-a="accroches" aria-label="Palette d\'accrochage" aria-expanded="false">' + ico('cible') + '</button>'
    + '<button type="button" class="vc-b vc-aimant" data-a="aides" aria-label="Aides au dessin" aria-pressed="true">' + ico('aimant') + '</button>'
    + '</div>'
    + '<div class="vc-accroches" hidden></div>'
    + '<div class="vc-aide" role="status"></div>'
    + '<aside class="vc-panneau" hidden><div class="vc-ptete"><h2></h2><button type="button" class="vc-b" data-a="fermerPanneau" aria-label="Fermer">' + ico('fermer') + '</button></div><div class="vc-pcorps"></div></aside>'
    + '<div class="vc-menu" role="menu" aria-label="Point du tracé" hidden></div>'
    + '<div class="vc-toast" role="status" aria-live="polite"></div>'
    + '</div>';
  var R = racine.firstChild, cv = R.querySelector('.vc-cv'), ctx = cv.getContext('2d'), pal = R.querySelector('.vc-palette'), aide = R.querySelector('.vc-aide');
  var acc = R.querySelector('.vc-accroches');
  var pan = R.querySelector('.vc-panneau'), pcorps = pan.querySelector('.vc-pcorps'), ptitre = pan.querySelector('h2');

  /* --- état et document --- */
  /* échelle du plan du mode affiché (état des lieux ou avant-projet) : échelle écrite sous le plan, pose des étiquettes et des bulles */
  var memoE = {};
  function E(){
    if (!S.doc) return 200; if (S.doc.echelle > 0) return S.doc.echelle;
    var k = (S.doc.rev || 0) + '|' + S.mode + '|' + S.doc.el.length + '|' + (S.doc.rot || 0);
    if (memoE.k !== k) memoE = {k: k, v: echelleAuto(S.doc, S.mode === 'avp' ? 'avp' : 'edl')};
    return memoE.v;
  }
  function idx(){ return indexDoc(S.doc); }
  function el(id){ for (var i = 0; i < S.doc.el.length; i++) if (S.doc.el[i].id === id) return S.doc.el[i]; return null; }
  function offFond(f){ return decalageFond(f, S.doc) || {x: 0, y: 0}; }
  function analyse(){ S.an = analyser(S.doc, S.mode); S.liste = anomaliesDoc(S.doc, S.an, ext()); }
  /* mode intégré : le dossier suit le croquis (création, mise à jour, retrait des anomalies reliées) */
  function synchroniser(forcer){
    var recs = ext(); if (!INTEG || !opts.anomaliesMaj || !S.doc || !recs) return;
    var ops;
    try { ops = reconcilier(S.doc, S.mode === 'edl' ? S.an : null, recs, {forcer: forcer}); } catch(e){ return; }
    if (ops.creer.length || ops.maj.length || ops.retirer.length){ majDossier(ops); S.liste = anomaliesDoc(S.doc, S.an, ext()); }
  }
  /* retouche d'une anomalie retirée du dossier : elle prime sur la copie à laquelle elle s'applique */
  function noterRetouche(cible, k, cle){
    var sv = S.doc.sauvegardes && typeof S.doc.sauvegardes === 'object' ? S.doc.sauvegardes[cle] : null; if (!sv || typeof sv !== 'object') return;
    cible.surCopie = Object.assign({}, cible.surCopie && typeof cible.surCopie === 'object' ? cible.surCopie : {}); cible.surCopie[k] = sv.seq || 0;
  }
  function majDossier(ops){ try { opts.anomaliesMaj({creer: ops.creer || [], maj: ops.maj || [], retirer: ops.retirer || []}); } catch(e){ toast('Liste du dossier non mise à jour : ' + (e && e.message || e), 5000); } }
  /* état que « Annuler » rétablit : le dessin, les décisions sur ses anomalies, l'orientation, l'échelle, les gestionnaires par défaut et les
     textes du croquis (Réglages) ; dans l'application, numéro, adresse, commune et date de visite sont repris du dossier : ils n'en font pas partie */
  var TEXTES_DOC = ['nom', 'numero', 'adresse', 'commune', 'date', 'technicien'];
  function textesDoc(){ return opts.cartoucheHote ? ['nom', 'technicien'] : TEXTES_DOC; }
  function etatCourant(){
    var t = {}; textesDoc().forEach(function(k){ if (S.doc[k] != null) t[k] = S.doc[k]; });
    /* plans : positions propres de l'avant-projet (m169), remises par Annuler et Rétablir (restaurer) */
    return JSON.stringify({el: S.doc.el, decisions: S.doc.decisions, ordre: S.doc.ordre, anomManu: S.doc.anomManu, rot: S.doc.rot, echelle: S.doc.echelle || 0, gest: S.doc.gest || null, plans: S.doc.plans || null, txt: t});
  }
  /* etat (m170, A19) : l'état d'avant, noté par l'aperçu avant d'écrire, poussé à la place de l'état courant ; sans argument, comme avant */
  function instantane(etat){
    S.undo.push(typeof etat === 'string' ? etat : etatCourant());
    if (S.undo.length > 100) S.undo.shift(); S.redo = [];
    S.nInst++; noterCommun();
  }
  function restaurer(json){
    var o = JSON.parse(json); S.doc.el = o.el; S.doc.decisions = o.decisions || {}; S.doc.ordre = o.ordre || []; S.doc.anomManu = o.anomManu || []; S.doc.rot = o.rot || 0; S.vue.rot = S.doc.rot;
    if ('echelle' in o) S.doc.echelle = o.echelle || 0;
    if ('gest' in o) S.doc.gest = o.gest || {EU: 'D', EP: 'D', UN: 'D'};
    /* positions propres de l'avant-projet (m169) */
    if ('plans' in o){ if (o.plans) S.doc.plans = o.plans; else delete S.doc.plans; }
    if (o.txt) textesDoc().forEach(function(k){ if (o.txt[k] != null) S.doc[k] = o.txt[k]; else delete S.doc[k]; });
  }
  var tEnr = null;
  function changement(o){
    o = o || {}; fermerMenu();
    S.doc.modifie = nowISO(); S.doc.rev = (S.doc.rev || 0) + 1;
    synchroSommets(S.doc);
    analyse(); synchroniser(o.forcer);
    if (S.sel && !el(S.sel.id)) S.sel = null;
    /* porteur du mode « Réunir » disparu (m135) : le mode se ferme sans rien écrire */
    if (S.reunir && !el(S.reunir.porteur)){ S.reunir = null; majAide(); }
    majBarre();
    if (!o.garderPanneau) majPanneau();
    redessiner();
    clearTimeout(tEnr); tEnr = setTimeout(enregistrer, 350);
  }
  function enregistrer(){ clearTimeout(tEnr); tEnr = null; if (S.doc && opts.enregistrer) try { S.doc.vue = {cx: S.vue.cx, cy: S.vue.cy, s: S.vue.s}; opts.enregistrer(S.doc); } catch(e){} }
  /* action sur une anomalie du dossier depuis le croquis (placement, retrait du plan, texte, nature, suppression) : hors de l'annulation
     du dessin ; une barrière dans l'historique empêche « Annuler » de défaire à sa place, sans le dire, le geste de dessin précédent */
  var BARRIERE = 'barriere';
  function barriere(){ if (S.undo[S.undo.length - 1] !== BARRIERE){ S.undo.push(BARRIERE); if (S.undo.length > 100) S.undo.shift(); } }
  /* « Annuler » et « Rétablir » mettent fin aux saisies en cours, pose par cotes comprise (m101 : son trait de référence a pu disparaître),
     et au mode « Réunir » (m135 : rien n'y est écrit). garder (aperçu, m170) : le pas défait ou refait n'est qu'un déplacement de l'aperçu
     (sa garde d'identité) ; il ne change ni les éléments, ni leurs id, ni leurs points. L'objet choisi, le tracé en cours et les autres
     saisies restent alors tels quels, comme à la fermeture de l'aperçu : ce qu'ils retiennent vaut encore après restaurer */
  function annuler(garder){
    fermerMenu(); if (!garder) fermerReunir(); S.noteEtiq = null;
    if (!S.undo.length) return toast('Rien à annuler');
    if (S.undo[S.undo.length - 1] === BARRIERE){ S.undo.pop(); majBarre(); return toast('Le dernier changement porte sur une anomalie du dossier : « Annuler » ne le défait pas (pour un placement : « Retirer du plan »).' + (S.undo.length ? ' Touchez de nouveau « Annuler » pour revenir sur le dessin.' : ''), 6500); }
    S.redo.push(etatCourant()); restaurer(S.undo.pop()); if (!garder){ S.sel = null; S.brouillon = null; S.relier = null; S.finAuto = null; S.cotes = null; } changement(); majAide();
  }
  function refaire(garder){ fermerMenu(); if (!garder) fermerReunir(); S.noteEtiq = null; if (!S.redo.length) return toast('Rien à rétablir'); S.undo.push(etatCourant()); restaurer(S.redo.pop()); if (!garder){ S.sel = null; S.brouillon = null; S.relier = null; S.finAuto = null; S.cotes = null; } changement(); majAide(); }

  /* --- affichage --- */
  function redim(){
    var r = R.getBoundingClientRect(), w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height)), d = Math.min(3, global.devicePixelRatio || 1);
    /* menu de poignée (m109) : placé pour l'ancienne taille, il pourrait sortir de l'éditeur sans se voir et prendre le clic suivant ; fermé */
    if (w !== S.vue.w || h !== S.vue.h) fermerMenu();
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)){ cv.width = Math.round(w * d); cv.height = Math.round(h * d); cv.style.width = w + 'px'; cv.style.height = h + 'px'; }
    S.dpr = d; S.vue.w = w; S.vue.h = h; redessiner(); placerBarres();
    /* aperçu du plan ouvert (m168) : sa zone est remesurée et redessinée */
    if (S.pp) redimApercu();
  }
  /* barres de navigation et d'aide, palette d'accrochage (m114) : placées d'après la place réelle de l'éditeur, au redimensionnement, à
     l'ouverture et à la fermeture du panneau, à chaque changement de la barre d'aide et à l'ouverture de la palette. Le CSS suffit quand la
     barre de navigation tient sur une colonne sous la barre du haut (6 px plus bas) : rien n'est changé. Sinon (portrait ou écran étroit,
     panneau ouvert, moins de 1008 px de haut), elle passe sur plusieurs colonnes de même hauteur, lues de haut en bas, la première à gauche
     (4 + 4 en général) ; l'ordre des boutons ne change pas, l'aimant reste en bas à droite, le bouton de la palette juste au-dessus ; la
     barre d'aide et la palette se décalent de la largeur ajoutée. La palette ouverte reste à gauche de la barre de navigation, au-dessus
     de la barre d'aide (quel que soit son nombre de lignes), à droite des outils et sous la barre du haut (8 px plus bas) ; elle défile
     si la place manque */
  function placerBarres(){
    var nav = R.querySelector('.vc-nav'), r0 = R.getBoundingClientRect(), dx = 0, st = acc.scrollTop;
    nav.classList.remove('vc-colonnes'); nav.style.width = nav.style.height = '';
    aide.style.right = ''; acc.style.right = acc.style.bottom = acc.style.width = acc.style.maxHeight = '';
    if (!r0.width || !r0.height) return;
    var haut = R.querySelector('.vc-barre').getBoundingClientRect().bottom, rn = nav.getBoundingClientRect();
    var bs = [].filter.call(nav.children, function(b){ return b.offsetWidth > 0; });
    if (bs.length > 1 && rn.top < haut + 6){
      /* pas d'un bouton au suivant (44 + 6 px) ; rangs qui tiennent entre la barre du haut et le bas de la barre, puis colonnes égales */
      var b0 = bs[0].getBoundingClientRect(), bw = Math.round(b0.width), pas = Math.round(bs[1].getBoundingClientRect().top - b0.top);
      var ecart = pas - Math.round(b0.height);
      var rangs = Math.max(1, Math.floor((rn.bottom - haut - 6 + ecart) / pas)), cols = Math.ceil(bs.length / rangs);
      rangs = Math.ceil(bs.length / cols); dx = (cols - 1) * (bw + ecart);
      nav.classList.add('vc-colonnes'); nav.style.height = (rangs * pas - ecart) + 'px'; nav.style.width = (cols * (bw + ecart) - ecart) + 'px';
      if (!aide.hidden) aide.style.right = (r0.right - aide.getBoundingClientRect().right + dx) + 'px';
    }
    if (!S.accroches || acc.hidden) return;
    var ra = acc.getBoundingClientRect(), ro = R.querySelector('.vc-outils').getBoundingClientRect(), droite = r0.right - ra.right + dx;
    /* outils en colonne à gauche (paysage) : la palette reste à leur droite */
    var gauche = (ro.height > ro.width ? ro.right - r0.left : 0) + 8, w = Math.min(ra.width, r0.width - droite - gauche);
    if (dx) acc.style.right = droite + 'px';
    if (w < ra.width - .5) acc.style.width = Math.max(0, w) + 'px';
    ra = acc.getBoundingClientRect();
    var bas = r0.bottom - ra.bottom, rh = aide.hidden ? null : aide.getBoundingClientRect();
    if (rh && rh.left < ra.right && rh.right > ra.left && ra.bottom > rh.top - 6){ bas = r0.bottom - rh.top + 6; acc.style.bottom = bas + 'px'; }
    /* vider les styles de la palette puis la mesurer ramène sa position de défilement dans la boîte du CSS : on la remet (sinon chaque
       toucher d'une puce, qui passe par majAide, la ferait sauter) */
    acc.style.maxHeight = Math.max(0, r0.bottom - bas - haut - 8) + 'px'; acc.scrollTop = st;
  }
  function redessiner(){ if (S.dessinDemande) return; S.dessinDemande = true; (global.requestAnimationFrame || setTimeout)(function(){ S.dessinDemande = false; dessiner(); }); }
  function dessiner(){
    if (!S.doc) return;
    /* menu de poignée (m109) : fermé quand son tracé n'est plus choisi ou n'a plus ce point, ou avec un autre outil */
    if (S.menu){ var eMenu = el(S.menu.id); if (!eMenu || !S.sel || S.sel.id !== S.menu.id || S.outil.k !== 'main' || !eMenu.v || !eMenu.v[S.menu.i]) fermerMenu(); }
    var d = S.dpr, w = S.vue.w, h = S.vue.h;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fbfbf8'; ctx.fillRect(0, 0, cv.width, cv.height);
    S.vue.rot = S.doc.rot || 0;
    var cap = 2.8 * S.vue.s * E() / 1000;
    if (S.fond && S.aff.fond) dessinerFond(ctx, S.fond, S.vue, d, {off: offFond(S.fond), alpha: S.aff.attenuer ? .45 : 1, capPx: cap});
    if (S.reseau && S.aff.reseau) dessinerFond(ctx, S.reseau, S.vue, d, {off: offFond(S.reseau), alpha: .85, capPx: cap});
    S.zones = dessinerCroquis(ctx, S.doc, S.an, S.vue, d, {E: E(), mode: S.mode, anomalies: S.liste, etiquettes: S.aff.etiquettes, sel: S.sel && S.sel.id});
    surcouche(d);
    boussole(d, w, h);
  }
  function surcouche(d){
    ctx.save(); ctx.setTransform(d, 0, 0, d, 0, 0);
    var ac = '#0F5C63';
    if (S.sel){
      var e = el(S.sel.id);
      if (e && e.k === 'pt'){ var c = S.vue.ecran(e.x, e.y), z = zonePt(e.id), r = (z ? z.r : 12) + 7; ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, 2 * Math.PI); ctx.strokeStyle = 'rgba(15,92,99,.85)'; ctx.lineWidth = 3; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]); }
      if (e && e.k === 'tx'){ var zt = S.zones.filter(function(z){ return z.type === 'tx' && z.id === e.id; })[0]; if (zt){ ctx.strokeStyle = ac; ctx.lineWidth = 2; ctx.setLineDash([5, 3]); ctx.strokeRect(zt.b[0], zt.b[1], zt.b[2] - zt.b[0], zt.b[3] - zt.b[1]); ctx.setLineDash([]); } }
      if (e && e.k === 'ln'){
        var P = lignePts(e, idx()).map(function(p){ return S.vue.ecran(p.x, p.y); });
        /* escalier : le halo suit son contour ; ses deux sommets n'ont pas de poignée au milieu */
        var Gs = e.t === 'esc' ? geoEscalier(e, idx()) : null, H = Gs ? Gs.contour.map(function(p){ return S.vue.ecran(p.x, p.y); }) : P;
        trace(ctx, H); if (Gs) ctx.closePath(); ctx.strokeStyle = 'rgba(15,92,99,.28)'; ctx.lineWidth = 16; ctx.stroke();
        P.forEach(function(p, i){
          if (i && e.t !== 'esc'){ var m = {x: (p.x + P[i - 1].x) / 2, y: (p.y + P[i - 1].y) / 2}; if (Math.hypot(p.x - P[i - 1].x, p.y - P[i - 1].y) > 44){ ctx.beginPath(); ctx.arc(m.x, m.y, 7, 0, 2 * Math.PI); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill(); ctx.strokeStyle = ac; ctx.lineWidth = 1.5; ctx.stroke(); ctx.beginPath(); ctx.moveTo(m.x - 3.5, m.y); ctx.lineTo(m.x + 3.5, m.y); ctx.moveTo(m.x, m.y - 3.5); ctx.lineTo(m.x, m.y + 3.5); ctx.stroke(); } }
        });
        P.forEach(function(p, i){
          var att = e.v[i].a, choisi = S.sel.sommet === i;
          ctx.beginPath(); ctx.arc(p.x, p.y, choisi ? 10 : 8, 0, 2 * Math.PI); ctx.fillStyle = att ? ac : '#fff'; ctx.fill(); ctx.strokeStyle = choisi ? '#d4650a' : ac; ctx.lineWidth = choisi ? 3 : 2; ctx.stroke();
        });
      }
    }
    /* mode « Réunir » (m135 ; D7) : halo orange en tirets autour du porteur, halo plein autour de chaque appareil choisi ; à l'écran
       seulement (ni PDF ni DXF) */
    if (S.reunir){
      [S.reunir.porteur].concat(S.reunir.ids).forEach(function(id, i){
        var oh = el(id); if (!oh || oh.k !== 'pt') return;
        var ch = S.vue.ecran(oh.x, oh.y), zh = zonePt(oh.id), rh = (zh ? zh.r : 12) + 9;
        ctx.beginPath(); ctx.arc(ch.x, ch.y, rh, 0, 2 * Math.PI);
        if (i){ ctx.fillStyle = 'rgba(15,92,99,.16)'; ctx.fill(); ctx.strokeStyle = ac; ctx.setLineDash([]); }
        else { ctx.strokeStyle = '#d4650a'; ctx.setLineDash([6, 4]); }
        ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]);
      });
    }
    /* « + » de la souris sur le tracé choisi (m110), au pied du segment survolé ; curseur « copie » */
    var pl = plusSurvol(); S.plus = pl; cv.style.cursor = pl ? 'copy' : '';
    if (pl){
      var pq = S.vue.ecran(pl.x, pl.y);
      ctx.beginPath(); ctx.arc(pq.x, pq.y, 9, 0, 2 * Math.PI); ctx.fillStyle = ac; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pq.x - 5, pq.y); ctx.lineTo(pq.x + 5, pq.y); ctx.moveTo(pq.x, pq.y - 5); ctx.lineTo(pq.x, pq.y + 5); ctx.lineWidth = 2.5; ctx.stroke();
    }
    /* bulle « + point » (m110) : fermée quand son tracé n'est plus choisi ou n'a plus ce segment, avec un autre outil, ou quand la vue a changé */
    var bq = S.bullePoint, eb = bq && el(bq.id);
    if (bq && (!eb || !S.sel || S.sel.id !== bq.id || S.outil.k !== 'main' || !eb.v || !eb.v[bq.i] || bq.vue !== cleVue())) fermerBullePoint();
    if (S.brouillon){
      var b = S.brouillon, Q = b.pts.map(function(q){ return S.vue.ecran(q.x, q.y); }), o = OUTILS_LN[b.outil] || OUTILS_LN.tr, col = rgbCss((RES[o.res] || RES.INC).rgb);
      if (Q.length > 1){ trace(ctx, Q); ctx.strokeStyle = col; ctx.lineWidth = o.col ? 6 : 4; ctx.setLineDash(o.st ? [9, 6] : []); ctx.stroke(); ctx.setLineDash([]); }
      Q.forEach(function(p, i){ var s = b.pts[i].snap; ctx.beginPath(); ctx.arc(p.x, p.y, s ? 8 : 6, 0, 2 * Math.PI); ctx.fillStyle = s ? ac : '#fff'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke(); });
    }
    /* escalier dont le départ est posé : contour fantôme, en tirets, jusqu'au point visé */
    var Fe = fantomeEscalier();
    if (Fe){ trace(ctx, Fe.map(function(q){ return S.vue.ecran(q.x, q.y); })); ctx.closePath(); ctx.strokeStyle = rgbCss(RES.LIM.rgb, .9); ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]); }
    if (S.apercu && S.apercu.pts){
      var Ap = S.apercu.pts.map(function(q){ return S.vue.ecran(q.x, q.y); }), oa = OUTILS_LN[S.outil.id] || OUTILS_LN.tr;
      trace(ctx, Ap); ctx.strokeStyle = rgbCss((RES[oa.res] || RES.INC).rgb, .8); ctx.lineWidth = oa.col ? 6 : 4; ctx.setLineDash([10, 6]); ctx.stroke(); ctx.setLineDash([]);
      var fin = Ap[Ap.length - 1], Lm = longueur(S.apercu.pts);
      ctx.font = '700 13px Barlow, Arial, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.strokeText(frNum(Math.round(Lm * 10) / 10) + ' m', fin.x + 12, fin.y - 10); ctx.fillStyle = '#222'; ctx.fillText(frNum(Math.round(Lm * 10) / 10) + ' m', fin.x + 12, fin.y - 10);
    }
    if (S.accrocheVue){
      var av = S.accrocheVue, a = S.vue.ecran(av.x, av.y);
      /* côté qui attire le point ; second côté d'une intersection (m113) */
      [av.arete, av.arete2].forEach(function(ar){ if (!ar) return; var e1 = S.vue.ecran(ar[0], ar[1]), e2 = S.vue.ecran(ar[2], ar[3]); ctx.beginPath(); ctx.moveTo(e1.x, e1.y); ctx.lineTo(e2.x, e2.y); ctx.strokeStyle = 'rgba(212,101,10,.85)'; ctx.lineWidth = 4; ctx.setLineDash([8, 5]); ctx.stroke(); ctx.setLineDash([]); });
      ctx.beginPath(); ctx.arc(a.x, a.y, 14, 0, 2 * Math.PI); ctx.strokeStyle = '#d4650a'; ctx.lineWidth = 2.5; ctx.stroke();
      /* prolongement et intersection (m113) : tirets du bout du côté au point, pour chaque prolongement utilisé */
      if ((av.type === 'prol' || av.type === 'inter') && av.bouts) av.bouts.forEach(function(b){
        var eb = S.vue.ecran(b.x, b.y); ctx.beginPath(); ctx.moveTo(eb.x, eb.y); ctx.lineTo(a.x, a.y); ctx.strokeStyle = '#d4650a'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]);
      });
      /* perpendiculaire (m112) : tirets du point précédent au pied, et petit carré d'angle droit au pied, du côté du point précédent */
      if (av.type === 'perp' && av.de && av.arete){
        var dp = S.vue.ecran(av.de.x, av.de.y), u0 = S.vue.ecran(av.arete[0], av.arete[1]), u1 = S.vue.ecran(av.arete[2], av.arete[3]), lu = Math.hypot(u1.x - u0.x, u1.y - u0.y), lv = Math.hypot(dp.x - a.x, dp.y - a.y);
        ctx.beginPath(); ctx.moveTo(dp.x, dp.y); ctx.lineTo(a.x, a.y); ctx.strokeStyle = '#d4650a'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]);
        if (lu > 1e-9 && lv > 1e-9){ var ux = 8 * (u1.x - u0.x) / lu, uy = 8 * (u1.y - u0.y) / lu, vx = 8 * (dp.x - a.x) / lv, vy = 8 * (dp.y - a.y) / lv;
          ctx.beginPath(); ctx.moveTo(a.x + vx, a.y + vy); ctx.lineTo(a.x + vx + ux, a.y + vy + uy); ctx.lineTo(a.x + ux, a.y + uy); ctx.stroke(); }
      }
      if (LIB_ACCROCHE.hasOwnProperty(av.type)){ var lb = LIB_ACCROCHE[av.type]; ctx.font = '700 12px Barlow, Arial, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.strokeText(lb, a.x + 16, a.y + 8); ctx.fillStyle = '#a14d06'; ctx.fillText(lb, a.x + 16, a.y + 8); }
    }
    /* parcelle du dossier repérée (m182) : un cercle orange autour de chaque numéro, pendant 3 s */
    if (S.repere){
      ctx.setLineDash([]);
      S.repere.marques.forEach(function(m){ var e = S.vue.ecran(m.x, m.y); ctx.beginPath(); ctx.arc(e.x, e.y, 22, 0, 2 * Math.PI); ctx.strokeStyle = '#d4650a'; ctx.lineWidth = 2.5; ctx.stroke(); });
    }
    if (S.relier){ var rd = S.vue.ecran(S.relier.x, S.relier.y); ctx.beginPath(); ctx.arc(rd.x, rd.y, 16, 0, 2 * Math.PI); ctx.strokeStyle = ac; ctx.lineWidth = 3; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]); }
    if (S.aligner){ S.aligner.forEach(function(p){ var q = S.vue.ecran(p.x, p.y); ctx.beginPath(); ctx.arc(q.x, q.y, 9, 0, 2 * Math.PI); ctx.fillStyle = '#d4650a'; ctx.fill(); }); }
    if (S.cotes && (S.cotes.ref || S.cotes.deux)) dessinerCotes();
    /* disque de rotation de l'objet choisi (m154) : anneau fin et gris, poignée ronde de 12 px ; pendant le geste, la bulle de l'angle.
       S.disque garde ce qui est dessiné (null : aucun disque) */
    var dq = S.disque = disque();
    if (dq){
      ctx.setLineDash([]); ctx.beginPath(); ctx.arc(dq.x, dq.y, dq.r, 0, 2 * Math.PI); ctx.strokeStyle = 'rgba(95,102,110,.8)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(dq.px, dq.py, dq.rp - 1, 0, 2 * Math.PI); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = ac; ctx.lineWidth = 2; ctx.stroke();
      var gq = S.geste; if (gq && gq.type === 'glisser' && gq.cible && gq.cible.k === 'tourner' && gq.cible.id === dq.id && gq.angle) dq.bulle = bulleAngle(dq, gq);
    }
    ctx.restore();
  }
  /* Nord et barre d'échelle à l'écran */
  function boussole(d, w, h){
    ctx.save(); ctx.setTransform(d, 0, 0, d, 0, 0);
    var nb = R.querySelector('.vc-nord svg'); if (nb) nb.style.transform = 'rotate(' + (S.doc.rot || 0) * 180 / Math.PI + 'deg)';
    var pas = [.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000], L = pas[0];
    for (var i = 0; i < pas.length; i++){ if (pas[i] * S.vue.s <= 160) L = pas[i]; }
    var px = L * S.vue.s, x0 = 18 + (R.querySelector('.vc-outils').getBoundingClientRect().right - R.getBoundingClientRect().left), y0 = h - 22;
    if (global.matchMedia && global.matchMedia('(max-width: 760px), (orientation: portrait)').matches) { x0 = 14; y0 = h - (R.querySelector('.vc-outils').getBoundingClientRect().height + 30); }
    ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(x0 - 6, y0 - 20, px + 64, 30);
    ctx.strokeStyle = '#222'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0 - 6); ctx.lineTo(x0, y0); ctx.lineTo(x0 + px, y0); ctx.lineTo(x0 + px, y0 - 6); ctx.stroke();
    ctx.fillStyle = '#222'; ctx.font = '600 13px Barlow, Arial, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(frNum(L) + ' m · 1/' + E(), x0 + px + 6, y0 + 1);
    ctx.restore();
  }
  function zonePt(id){ for (var i = 0; i < S.zones.length; i++) if (S.zones[i].type === 'pt' && S.zones[i].id === id) return S.zones[i]; return null; }

  /* --- disque de rotation (m154 ; D22, S10 b) ---
     Autour de l'objet choisi, s'il peut tourner (pivotant), à l'écran de l'éditeur seulement (ni plan PDF, ni DXF) : un anneau à 22 px
     au-delà de sa zone de toucher, et une poignée sur l'anneau, à 90° de l'angle du symbole à l'écran dans le sens contraire des aiguilles
     d'une montre : au-dessus d'un objet droit, et elle tourne avec lui. Rien sans l'outil « Choisir », ni quand un mode tient le plan
     (palette d'accrochage, lien, alignement, placement, cotes, « Réunir ») : le geste n'y est pas possible. Rend {id, x, y, r, px, py, rp,
     dec} en pixels du canevas (centre, rayon de l'anneau, centre et rayon de la poignée), ou null.
     dec (radians, sens contraire des aiguilles d'une montre) : écart de la poignée à cette place quand l'étiquette ou une bulle de
     l'objet l'occupe (decalPoignee), 0 sinon. Pendant le geste, appui compris, c'est celui du départ (gardé dans la cible) : la poignée
     reste sous le doigt, même si l'étiquette ou une bulle se replace pendant que l'objet tourne. */
  function disque(){
    if (S.outil.k !== 'main' || !S.sel || S.accroches || S.relier || S.aligner || S.placer || S.cotes || S.reunir) return null;
    var e = el(S.sel.id); if (!e || e.k !== 'pt' || !pivotant(e.t)) return null;
    var c = S.vue.ecran(e.x, e.y), z = zonePt(e.id), r = (z ? z.r : 12) + 22, t = angleSymbole(e.t, e.p.a, S.doc.rot || 0);
    var g = S.geste, dec = g && g.cible && g.cible.k === 'tourner' && g.cible.id === e.id ? g.cible.dec || 0 : decalPoignee(e.id, c, r, t);
    return {id: e.id, x: c.x, y: c.y, r: r, px: c.x - r * Math.sin(t + dec), py: c.y - r * Math.cos(t + dec), rp: 6, dec: dec};
  }
  /* place de la poignée sur l'anneau (m154) : l'étiquette et les bulles de l'objet passent avant le disque sous le doigt (cibleGlisser).
     Une poignée posée sur elles ne se prendrait pas : le glissé déplacerait l'étiquette ou la bulle au lieu de tourner l'objet (étiquette
     d'office à droite d'un objet tourné d'un quart de tour, clapet posé sur un tuyau qui descend à l'écran, bulle d'anomalie au-dessus
     d'un regard). La poignée va donc à la première place libre de l'anneau : la sienne, puis à l'opposé, d'un quart de tour, d'un
     huitième de tour, enfin de 15° en 15°. Libre : aucun point de sa prise (son rayon + 8 px, soit 14 px) n'est dans la prise d'une
     bulle (son rayon + 6 px) ni de l'étiquette (sa boîte + 4 px), d'où les marges de 20 et de 18 px. Rien de libre : sa place, et
     l'anneau reste à prendre ailleurs sur son tour. Zones : celles du dernier dessin (S.zones), ce que l'écran montre.
     c : centre de l'objet à l'écran ; r : rayon de l'anneau ; t : angle du symbole (radians). Rend l'écart en radians. */
  function decalPoignee(id, c, r, t){
    var zs = S.zones.filter(function(z){ return (z.type === 'etiq' && z.id === id) || (z.type === 'bulle' && z.objId === id); });
    var D = [0, 180, 90, -90, 45, -45, 135, -135], i;
    if (!zs.length) return 0;
    for (i = 15; i < 180; i += 15) if (i % 45) D.push(i, -i);
    function prise(u){
      var x = c.x - r * Math.sin(u), y = c.y - r * Math.cos(u);
      return zs.some(function(z){ return z.type === 'bulle' ? Math.hypot(x - z.x, y - z.y) <= z.r + 20 : x >= z.b[0] - 18 && x <= z.b[2] + 18 && y >= z.b[1] - 18 && y <= z.b[3] + 18; });
    }
    for (i = 0; i < D.length; i++) if (!prise(t + D[i] * Math.PI / 180)) return D[i] * Math.PI / 180;
    return 0;
  }
  /* place libre du plan, en pixels du canevas : à 8 px de ses bords, sous la barre du haut, à gauche de la fiche ouverte à droite (au-dessus
     d'elle quand elle est en bas, sur un écran étroit) */
  function cadreLibre(){
    var rc = cv.getBoundingClientRect(), barre = R.querySelector('.vc-barre'), rp = pan.hidden ? null : pan.getBoundingClientRect(), x1 = S.vue.w, y1 = S.vue.h;
    if (rp){ if (rp.width < rc.width * .9) x1 = Math.min(x1, rp.left - rc.left); else y1 = Math.min(y1, rp.top - rc.top); }
    return {x0: 8, y0: (barre ? Math.max(0, barre.getBoundingClientRect().bottom - rc.top) : 0) + 8, x1: x1 - 8, y1: y1 - 8};
  }
  /* bulle de l'angle pendant qu'on tourne un objet au disque : l'angle écrit (« 35° »), suivi de « parallèle » ou « perpendiculaire » quand
     il est calé sur un linéaire. Près de la poignée et hors du doigt : au-delà de l'anneau, dans la direction de la poignée (à
     l'horizontale, de son côté, quand elle est dans la moitié basse du disque : la main est dessous) ; plus loin tant qu'elle est à moins
     de 30 px du doigt ; à gauche, à droite, au-dessous ou au-dessus de l'anneau si elle sort de la place libre du plan (g.cadre), ramenée
     dedans en dernier recours. Dessinée sur le canevas ; rend sa boîte {txt, x, y, w, h} en pixels du canevas. */
  function bulleAngle(dq, g){
    var txt = g.angle.a + '°' + (g.angle.mot ? ', ' + g.angle.mot : '');
    ctx.font = '700 13px Barlow, Arial, sans-serif';
    var w = Math.ceil(ctx.measureText(txt).width) + 14, h = 24, K = g.cadre || {x0: 8, y0: 8, x1: S.vue.w - 8, y1: S.vue.h - 8}, dg = g.doigt || {x: dq.px, y: dq.py};
    var ux = (dq.px - dq.x) / dq.r, uy = (dq.py - dq.y) / dq.r;
    function loin(b){ return Math.hypot(Math.max(b.x - dg.x, 0, dg.x - b.x - w), Math.max(b.y - dg.y, 0, dg.y - b.y - h)); }
    function dedans(b){ return b.x >= K.x0 && b.y >= K.y0 && b.x + w <= K.x1 && b.y + h <= K.y1; }
    /* boîte dans la direction (vx, vy) depuis le centre du disque : son bord le plus proche à 30 px de l'anneau, puis plus loin, par pas
       de 4 px, tant qu'elle est à moins de 30 px du doigt */
    function vers(vx, vy){
      var ext = Math.abs(vx) * w / 2 + Math.abs(vy) * h / 2, b = null;
      for (var k = 0; k <= 64 + 2 * ext; k += 4){ var d = dq.r + 30 + ext + k; b = {x: Math.round(dq.x + vx * d - w / 2), y: Math.round(dq.y + vy * d - h / 2)}; if (loin(b) >= 30) break; }
      return b;
    }
    var dirs = [uy > 0 ? [ux < 0 ? -1 : 1, 0] : [ux, uy], [-1, 0], [1, 0], [0, 1], [0, -1]], b = null, b0 = null;
    for (var i = 0; i < dirs.length && !b; i++){ var q = vers(dirs[i][0], dirs[i][1]); if (!b0) b0 = q; if (dedans(q) && loin(q) >= 30) b = q; }
    if (!b) b = {x: Math.round(clamp(b0.x, K.x0, Math.max(K.x0, K.x1 - w))), y: Math.round(clamp(b0.y, K.y0, Math.max(K.y0, K.y1 - h)))};
    ctx.setLineDash([]); ctx.fillStyle = '#fff'; ctx.fillRect(b.x, b.y, w, h); ctx.strokeStyle = '#0F5C63'; ctx.lineWidth = 1; ctx.strokeRect(b.x + .5, b.y + .5, w - 1, h - 1);
    ctx.fillStyle = '#222'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, b.x + w / 2, b.y + h / 2 + 1);
    return {txt: txt, x: b.x, y: b.y, w: w, h: h};
  }

  /* --- toucher : recherche de l'élément sous le doigt --- */
  function distPoly(x, y, P){ var b = Infinity; for (var i = 1; i < P.length; i++){ var q = projSeg({x: x, y: y}, P[i - 1], P[i]); if (q.d < b) b = q.d; } return b; }
  /* contact direct d'abord (bulle, symbole, étiquette, dans l'ordre inverse du dessin), puis proximité */
  function toucher(x, y, tol){
    tol = tol || 0; var best = null, bd = Infinity, i, z, d;
    for (i = S.zones.length - 1; i >= 0; i--){ z = S.zones[i]; if (z.type === 'bulle' && Math.hypot(x - z.x, y - z.y) <= z.r + 1) return z; }
    for (i = 0; i < S.zones.length; i++){ z = S.zones[i]; if (z.type !== 'pt' || z.zone) continue; d = Math.hypot(x - z.x, y - z.y); if (d <= z.r + 1 && d < bd){ bd = d; best = z; } }
    if (best) return best;
    for (i = S.zones.length - 1; i >= 0; i--){ z = S.zones[i]; if ((z.type === 'etiq' || z.type === 'tx') && x >= z.b[0] && x <= z.b[2] && y >= z.b[1] && y <= z.b[3]) return z; }
    for (i = S.zones.length - 1; i >= 0; i--){ z = S.zones[i]; if (z.type === 'bulle' && Math.hypot(x - z.x, y - z.y) <= z.r + 5 + tol) return z; }
    /* objets à proximité ; une zone suspecte se touche dedans ou sur son bord, après les objets qu'elle contient */
    for (i = 0; i < S.zones.length; i++){ z = S.zones[i]; if (z.type !== 'pt') continue; d = Math.max(0, Math.hypot(x - z.x, y - z.y) - z.r) + (z.zone ? 6 : 0); if (d <= 10 + tol && d < bd){ bd = d; best = z; } }
    if (best) return best;
    for (i = S.zones.length - 1; i >= 0; i--){ z = S.zones[i]; if ((z.type === 'etiq' || z.type === 'tx') && x >= z.b[0] - 5 && x <= z.b[2] + 5 && y >= z.b[1] - 5 && y <= z.b[3] + 5) return z; }
    var sup = tracesSous(x, y, tol);
    return sup.length ? sup[0] : best;
  }
  /* tracés sous le doigt, le plus proche d'abord ; superposés (à 1 px près : remplaçant « Projet » posé sur le tuyau « À supprimer »), celui
     du plan affiché (état des lieux : pas le projet ; avant-projet : pas ce qui est à supprimer), puis le plus récent */
  function tracesSous(x, y, tol){
    var lns = [], i, z, d;
    for (i = 0; i < S.zones.length; i++){ z = S.zones[i]; if (z.type !== 'ln') continue; d = distPoly(x, y, z.pts); if (d <= Math.max(11, z.larg / 2 + 7) + (tol || 0)) lns.push({z: z, d: d}); }
    if (!lns.length) return [];
    var dmin = Math.min.apply(null, lns.map(function(c){ return c.d; }));
    var rang = function(c){ var e = el(c.z.id), st = e && e.p && e.p.st, vu = S.mode === 'avp' ? st !== 'supprimer' : st !== 'projet'; return (vu ? 1e6 : 0) + S.doc.el.indexOf(e); };
    return lns.filter(function(c){ return c.d <= dmin + 1; }).sort(function(a, b2){ return rang(b2) - rang(a); }).map(function(c){ return c.z; });
  }
  /* --- aides au dessin : côtés du bâti (fond cadastral et traits de complément), en mètres locaux --- */
  /* le tracé au glissé est un geste, pas un automatisme : l'aimant ne le coupe pas. Lecture d'accrocheOn : une aide cochée d'origine l'est
     tant qu'elle ne vaut pas false ; un nouvel accrochage (m112, m113), absent d'anciens réglages, seulement s'il vaut true */
  function aideOn(k){ if (k === 'glisser') return S.aides.glisser !== false; return S.aides.actives !== false && accrocheOn(k); }
  function normAng(a){ return normAngle(a); }
  function aretesFond(){
    /* fond masqué ou calque décoché : ses côtés ne guident plus le dessin. Côtés des lignes de référence 'bati' (lignesRef), chacun
       [x0, y0, x1, y1, polyligne du fond, son rang dans fond.L, rang de son premier sommet] */
    var f = S.aff.fond ? S.fond : null, off = offFond(f), cle = f ? f.id + ':' + off.x + ':' + off.y + ':' + f.calques.map(function(k){ return k.vis ? 1 : 0; }).join('') : '-', c = S.aretes;
    if (c && c.cle === cle) return c;
    var G = grilleCotes(f, off, 'bati');
    return (S.aretes = {cle: cle, segs: G.segs, g: G.g, TU: G.TU});
  }
  /* côtés des lignes de référence de nature nat du fond f (décalage off), chacun [x0, y0, x1, y1, polyligne du fond, son rang dans fond.L,
     rang de son premier sommet], plus 'limite' pour un côté de limite de parcelle ; et leur grille, en cases de TU mètres */
  function grilleCotes(f, off, nat){
    var segs = [], TU = 8, g = {};
    if (f) (lignesRef(null, f, off, [nat]) || []).forEach(function(r){
      var l = f.L[r.src.i], P = r.P;
      for (var k = 1; k < P.length; k++){ var sg = [P[k - 1].x, P[k - 1].y, P[k].x, P[k].y, l, r.src.i, k - 1]; if (nat === 'limite') sg.push('limite'); segs.push(sg); }
    });
    /* un trait aberrant (valeur infinie, kilomètres de long) n'est pas une façade : écarté */
    segs = segs.filter(function(sg){ return isFinite(sg[0]) && isFinite(sg[1]) && isFinite(sg[2]) && isFinite(sg[3]) && Math.abs(sg[2] - sg[0]) + Math.abs(sg[3] - sg[1]) < 2000; });
    segs.forEach(function(sg, i){
      var x0 = Math.floor(Math.min(sg[0], sg[2]) / TU), x1 = Math.floor(Math.max(sg[0], sg[2]) / TU), y0 = Math.floor(Math.min(sg[1], sg[3]) / TU), y1 = Math.floor(Math.max(sg[1], sg[3]) / TU), a, b, k2;
      if ((x1 - x0 + 1) * (y1 - y0 + 1) <= 16){ for (a = x0; a <= x1; a++) for (b = y0; b <= y1; b++){ k2 = a + ',' + b; (g[k2] = g[k2] || []).push(i); } return; }
      /* long côté en biais : points tous les 4 m, chacun inscrit avec ses cases voisines */
      var vu = {}, n = Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / (TU / 2));
      for (var q = 0; q <= n; q++){
        var ca = Math.floor((sg[0] + (sg[2] - sg[0]) * q / n) / TU), cb = Math.floor((sg[1] + (sg[3] - sg[1]) * q / n) / TU);
        for (a = ca - 1; a <= ca + 1; a++) for (b = cb - 1; b <= cb + 1; b++){ k2 = a + ',' + b; if (!vu[k2]){ vu[k2] = 1; (g[k2] = g[k2] || []).push(i); } }
      }
    });
    return {segs: segs, g: g, TU: TU};
  }
  /* côtés des limites de parcelle du fond affiché (accrochage « Limites de parcelle », m112) : même découpage que le bâti, dans un cache à
     part, relu quand le fond change (clé d'aretesFond) ; sans lui, chaque mouvement relirait toutes les limites du fond */
  function aretesLimites(){
    var A = aretesFond(), c = S.aretesLim;
    if (c && c.cle === A.cle) return c;
    var f = S.aff.fond ? S.fond : null, G = grilleCotes(f, offFond(f), 'limite');
    return (S.aretesLim = {cle: A.cle, segs: G.segs, g: G.g, TU: G.TU});
  }
  /* côtés de la grille A dans les cases que touche le carré de demi-côté R autour de p, ajoutés à out, chacun une fois ; rend out */
  function dansGrille(A, p, R, out){
    var vu = {}, x0 = Math.floor((p.x - R) / A.TU), x1 = Math.floor((p.x + R) / A.TU), y0 = Math.floor((p.y - R) / A.TU), y1 = Math.floor((p.y + R) / A.TU);
    for (var a = x0; a <= x1; a++) for (var b = y0; b <= y1; b++) (A.g[a + ',' + b] || []).forEach(function(i){ if (!vu[i]){ vu[i] = 1; out.push(A.segs[i]); } });
    return out;
  }
  /* traits « Complément du fond » du croquis (lignes de référence 'complement'), sauf le trait sauf, ajoutés à out ; rend out. Hors du
     cache : ils changent à chaque dessin ; chacun [x0, y0, x1, y1, null, id du trait, rang de son premier sommet] */
  function traitsComplement(sauf, out){
    (lignesRef(S.doc, null, null, ['complement']) || []).forEach(function(r){ if (r.src.id === sauf) return; var P = r.P; for (var k = 1; k < P.length; k++) out.push([P[k - 1].x, P[k - 1].y, P[k].x, P[k].y, null, r.src.id, k - 1]); });
    return out;
  }
  /* côtés du bâti du fond (grille d'aretesFond) dans le carré de demi-côté R autour de p, R valant 120 m au plus, puis les traits de
     complément du croquis, à toute distance, sauf le trait sauf */
  function segsPres(p, R, sauf){ return traitsComplement(sauf, dansGrille(aretesFond(), p, Math.min(R, 120), [])); }
  /* cibles des nouveaux accrochages (m112, m113) : côtés du bâti et traits de complément (segsPres), plus ceux des limites de parcelle si
     « Limites de parcelle » est cochée et que sansLim est faux ; jamais un tronçon ni un escalier (lignesRef ne les prend pas) */
  function segsCibles(p, R, sauf, sansLim){ var out = segsPres(p, R, sauf); if (!sansLim && aideOn('accParcelle')) dansGrille(aretesLimites(), p, Math.min(R, 120), out); return out; }
  /* cibles du coin et de la façade : bâti et traits de complément si « Accroche au bâti » est cochée, limites de parcelle si « Limites de
     parcelle » l'est et que sansLim est faux ; à égalité, le bâti (le premier) l'emporte */
  function segsCoinCote(p, R, sauf, sansLim){ var out = aideOn('bati') ? segsPres(p, R, sauf) : []; if (!sansLim && aideOn('accParcelle')) dansGrille(aretesLimites(), p, Math.min(R, 120), out); return out; }
  /* côté (ou coin) le plus proche parmi segs, sinon parmi les côtés du bâti et les traits de complément (segsPres) */
  function areteProche(p, R, sauf, segs){
    var best = null;
    (segs || segsPres(p, R, sauf)).forEach(function(sg){ var q = projSeg(p, {x: sg[0], y: sg[1]}, {x: sg[2], y: sg[3]}); if (q.d <= R && Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) > .2 && (!best || q.d < best.d)) best = {s: sg, d: q.d, x: q.x, y: q.y, ang: Math.atan2(sg[3] - sg[1], sg[2] - sg[0])}; });
    return best;
  }
  function coinProche(p, R, sauf, segs){
    var best = null;
    (segs || segsPres(p, R, sauf)).forEach(function(sg){ [[sg[0], sg[1]], [sg[2], sg[3]]].forEach(function(c){ var d = Math.hypot(c[0] - p.x, c[1] - p.y); if (d <= R && (!best || d < best.d)) best = {x: c[0], y: c[1], d: d, s: sg}; }); });
    return best;
  }
  /* Redressement d'un segment depuis le point précédent : parallèle ou perpendiculaire au côté de bâti le plus proche, sinon angles du plan */
  function redresser(pp, m, sauf){
    var L = Math.hypot(m.x - pp.x, m.y - pp.y); if (L < 1e-6) return null;
    var th = Math.atan2(m.y - pp.y, m.x - pp.x), cands = [], ref = null, k;
    if (aideOn('parallele')){
      var R = Math.max(4, 60 / S.vue.s), mil = {x: (pp.x + m.x) / 2, y: (pp.y + m.y) / 2};
      ref = [areteProche(pp, R, sauf), areteProche(mil, R, sauf), areteProche(m, R, sauf)].filter(Boolean).sort(function(a, b){ return a.d - b.d; })[0] || null;
      if (ref){ for (k = 0; k < 4; k++) cands.push({a: ref.ang + k * Math.PI / 2, ref: ref}); if (aideOn('angles')) for (k = 0; k < 4; k++) cands.push({a: ref.ang + Math.PI / 4 + k * Math.PI / 2, ref: ref}); }
    }
    if (!cands.length && aideOn('angles')){ var r0 = S.doc.rot || 0; for (k = 0; k < 8; k++) cands.push({a: r0 + k * Math.PI / 4}); }
    var best = null, seuil = 9 * Math.PI / 180;
    cands.forEach(function(c){ var d = Math.abs(normAng(th - c.a)); if (d < seuil && (!best || d < best.d)) best = {d: d, c: c}; });
    if (!best) return null;
    var Lp = L * Math.cos(best.d), a = best.c.a;
    return {x: pp.x + Lp * Math.cos(a), y: pp.y + Lp * Math.sin(a), type: best.c.ref ? 'parallele' : 'angle', arete: best.c.ref ? best.c.ref.s : null, aide: true};
  }
  /* Nouveaux accrochages cochés (m112, m113), aimant actif, sur les cibles de segsCibles, dans cet ordre : intersection de deux côtés ou de
     leurs prolongements (seuil du coin, 14 px), milieu d'un côté (14 px), pied de la perpendiculaire menée du point précédent prec (seuil
     de la façade, 10 px), prolongement d'un côté (10 px), à toute distance (m155 : avant le redressement et la façade, qui viennent après
     cette fonction). Intersection et prolongement prennent les côtés à PROL_MAX plus le seuil du point, une seule fois pour les deux : mêmes
     cibles et même coût qu'en v1.7.1 ; le prolongement y ajoute les candidats de prolLoin (côtés jusqu'à une diagonale du canevas), puis
     choisit parmi tous, comme prolSegs : le plus proche du point ; à 1 mm près, le moins prolongé ; puis le premier (celui de 30 m au
     plus d'abord). Sans candidat que prolLoin est seul à donner, c'est le point de m113. prolLoin est seul à donner un prolongement de
     plus de 30 m. Au zoom très large, il donne aussi celui d'un côté plus loin que segsCibles ne cherche (sous 0,156 px/m environ), ou
     celui d'un côté qu'un voisin aligné, à plus de 120 m du point, empêche dans la liste de 30 m au plus (sous 0,083 px/m : voir
     prolLoin) [p]. mur : objet posé sur un mur (descente, trop-plein, té, gargouille), qui ne va que sur le bâti : ni limite de parcelle,
     ni prolongement, ni intersection. Rien : null. Repère : 'inter' et 'prol' gardent dans bouts les bouts d'où partent leurs
     prolongements ; sur : côtés sur lesquels tombe une intersection (pour surLeBati) */
  function accrochesNouvelles(m, prec, sauf, mur){
    var R, r, loin = null;
    function cibles(){ return loin || (loin = segsCibles(m, PROL_MAX + 14 / S.vue.s, sauf, mur)); }
    if (!mur && aideOn('accInter')){ R = 14 / S.vue.s; r = interSegs(m, cibles(), R);
      if (r) return {x: r.x, y: r.y, type: 'inter', arete: r.s, arete2: r.s2, bouts: [r.bout, r.bout2].filter(Boolean), sur: [r.ext ? null : r.s, r.ext2 ? null : r.s2].filter(Boolean), aide: true}; }
    if (aideOn('accMilieu')){ R = 14 / S.vue.s; r = milieuSegs(m, segsCibles(m, R, sauf, mur), R); if (r) return {x: r.x, y: r.y, type: 'milieu', arete: r.s, aide: true}; }
    if (prec && aideOn('accPerp')){ R = 10 / S.vue.s; r = piedSegs(m, prec, segsCibles(m, R, sauf, mur), R); if (r) return {x: r.x, y: r.y, type: 'perp', arete: r.s, de: {x: prec.x, y: prec.y}, aide: true}; }
    if (!mur && aideOn('accProl')){ R = 10 / S.vue.s; r = plusProche(prolCands(m, cibles(), R, PROL_MAX).concat(prolLoin(m, sauf)), function(q){ return q.ext; });
      if (r) return {x: r.x, y: r.y, type: 'prol', arete: r.s, bouts: [r.bout], aide: true}; }
    return null;
  }
  /* Candidats du prolongement d'un côté sans limite de longueur (m138, décision D2), que accrochesNouvelles réunit à ceux de 30 m au plus
     avant de choisir (m155 : à toute distance, avant le redressement et la façade). Mêmes cibles que segsCibles (bâti, traits de
     complément, limites si « Limites de parcelle » est cochée), mais jusqu'à une diagonale du canevas du point m (PROL_MAX au moins),
     mesurée jusqu'au côté : tout côté visible compte ; un côté plus loin ne compte pas. Seuil R : 10 px, 120 m au plus, comme les côtés du
     fond que la façade examine (segsPres). Ce seuil vaut aussi pour la règle du côté aligné (prolCands). Sous 0,083 px/m, 10 px font plus
     de 120 m : un côté aligné à plus de 120 m du point, mais à 10 px au plus, n'empêche donc pas ici le prolongement de son voisin. Ce
     prolongement passe alors avant la façade sur ce côté, que la règle de m113 (10 px) laisserait gagner (vu à 0,05 px/m). Écart gardé
     [p] : à ce zoom, un bâti de 10 m fait moins d'un pixel. Coût : un seul passage sur les côtés, sans grille ; ne restent que ceux dont
     la droite passe à R au plus de m (les seuls qui comptent pour prolCands : côtés proches et candidats ; 1 µm de marge), groupe par
     groupe comme segsCibles (bâti, traits de complément, limites), chaque groupe dans l'ordre de sa liste. Au zoom large, sur un fond
     dense : tous les côtés à R au plus de m (prolCands en a besoin), et au plus PROL_LOIN_MAX autres, ceux dont la droite passe le plus
     près de m (à égalité, les premiers), comme INTER_MAX pour l'intersection. Rend la liste de prolCands, vide s'il n'y a rien ; la clé,
     l'aimant et l'objet de mur sont vus par l'appelant */
  var PROL_LOIN_MAX = 256;
  function prolLoin(m, sauf){
    var R = Math.min(10 / S.vue.s, 120), D = Math.max(PROL_MAX, Math.hypot(S.vue.w, S.vue.h) / S.vue.s), e2 = (R + 1e-6) * (R + 1e-6), out = [];
    var x0 = m.x - D, x1 = m.x + D, y0 = m.y - D, y1 = m.y + D, dl = [], v = [], lim, n, k, j;
    /* dl, pour chaque côté gardé : -1 s'il est à R au plus de m (il reste), sinon le carré de la distance de m à sa droite (aussi dans v) */
    function garder(segs){
      for (var i = 0; i < segs.length; i++){
        var s = segs[i], dx, dy, L2, c, t, ex, ey;
        if ((s[0] < x0 && s[2] < x0) || (s[0] > x1 && s[2] > x1) || (s[1] < y0 && s[3] < y0) || (s[1] > y1 && s[3] > y1)) continue;
        dx = s[2] - s[0]; dy = s[3] - s[1]; L2 = dx * dx + dy * dy; c = dx * (m.y - s[1]) - dy * (m.x - s[0]);
        if (!(L2 > 0) || !(c * c <= e2 * L2)) continue;
        t = Math.max(0, Math.min(1, ((m.x - s[0]) * dx + (m.y - s[1]) * dy) / L2)); ex = s[0] + t * dx - m.x; ey = s[1] + t * dy - m.y;
        if (!(ex * ex + ey * ey <= D * D)) continue;
        out.push(s); if (ex * ex + ey * ey <= e2) dl.push(-1); else { dl.push(c * c / L2); v.push(c * c / L2); }
      }
    }
    garder(aretesFond().segs); garder(traitsComplement(sauf, [])); if (aideOn('accParcelle')) garder(aretesLimites().segs);
    if (v.length > PROL_LOIN_MAX){
      lim = new Float64Array(v).sort()[PROL_LOIN_MAX - 1]; n = PROL_LOIN_MAX; k = [];
      for (j = 0; j < v.length; j++) if (v[j] < lim) n--;
      for (j = 0; j < out.length; j++) if (dl[j] < lim || (dl[j] === lim && n-- > 0)) k.push(out[j]);
      out = k;
    }
    return prolCands(m, out, R);
  }
  /* Point libre (traits de complément, escalier, objets de façade) : coin (du bâti ; d'une limite de parcelle si elle est cochée), nouveaux
     accrochages (le prolongement d'un côté à toute distance compris, m155), redressement, façade (ou côté d'une limite). o.mur : objet
     posé sur un mur (descente, trop-plein, té, gargouille), qui ne va que sur le bâti : aucune limite de parcelle n'est alors cible (ni
     coin, ni côté, ni milieu), et ni le prolongement d'un côté ni une intersection ne l'attirent (ce ne sont pas des murs, m113) */
  function accrocheLibre(x, y, o){
    o = o || {}; var m = S.vue.monde(x, y), sl = !!o.mur, cc = aideOn('bati') || (!sl && aideOn('accParcelle')), R;
    if (cc){ R = 14 / S.vue.s; var cn = coinProche(m, R, o.saufLigne, segsCoinCote(m, R, o.saufLigne, sl)); if (cn) return {x: cn.x, y: cn.y, type: cn.s[7] === 'limite' ? 'parcelle' : 'coin', arete: cn.s, aide: true}; }
    var nv = accrochesNouvelles(m, o.prec, o.saufLigne, sl); if (nv) return nv;
    if (o.prec){ var rd = redresser(o.prec, m, o.saufLigne); if (rd) return rd; }
    if (cc){ R = 10 / S.vue.s; var ar = areteProche(m, R, o.saufLigne, segsCoinCote(m, R, o.saufLigne, sl)); if (ar) return {x: ar.x, y: ar.y, type: ar.s[7] === 'limite' ? 'parcelle' : 'facade', arete: ar.s, aide: true}; }
    return {x: m.x, y: m.y};
  }
  function attache(a){ return !!a && (a.type === 'obj' || a.type === 'som' || a.type === 'seg'); }
  var tAide = null, tRepere = null;
  function montrerAide(a){ S.accrocheVue = a; clearTimeout(tAide); tAide = setTimeout(function(){ if (S.accrocheVue === a){ S.accrocheVue = null; redessiner(); } }, 900); }
  /* Accroche d'un point de tracé : objet, sommet, segment ; sinon point libre redressé par les aides. L'objet le plus proche (zone d'accroche :
     symbole + 12 px) passe avant les tracés, sauf si le doigt est nettement plus près d'un tracé (6 px de marge) que du bord de son symbole :
     vu de loin, la zone d'un raccord ou d'un regard déborde sur le collecteur voisin. Le sommet d'un tracé posé sur un objet est cet objet : il
     ne compte pas comme sommet. sansObj : tracés seulement ; sansSeg : sommets seulement ; rayonSom : rayon des sommets (16 px) ; rayonSeg : celui des segments (13 px) ; bouts : id
     d'un objet, seules comptent les extrémités libres des tracés qui ne le portent pas (objet lâché) ; saisie : point saisi d'un tracé du
     réseau (point de tronçon, sommet glissé), dont le repli reçoit les nouveaux accrochages cochés (m112, m113) */
  function accroche(x, y, o){
    o = o || {}; var I = idx(), best = null, bd = Infinity, ob = null, dob = Infinity, de = Infinity, surObj = {};
    for (var i = 0; i < S.zones.length; i++){
      var z = S.zones[i]; if (z.type !== 'pt' || z.zone) continue;
      surObj[z.id] = 1; if (o.sansObj || o.saufObj === z.id || (o.saufObjs && o.saufObjs[z.id])) continue;
      var d = Math.hypot(x - z.x, y - z.y); if (d <= Math.max(z.r, 10) + 12 && d < dob){ dob = d; de = Math.max(0, d - z.r); var ob0 = I[z.id]; ob = {type: 'obj', id: z.id, x: ob0.x, y: ob0.y}; }
    }
    /* sommets (16 px) et segments (13 px) des tracés. Un sommet (coude, point intermédiaire, extrémité libre) passe avant les segments, sauf
       le sommet d'un tracé qui passe plus loin du doigt que le plus proche (à 1 px près : deux tuyaux d'une même tranchée, le doigt sur l'un,
       un coude de l'autre tout près), ou hors du plan de l'accroche quand un tracé de ce plan passe aussi près (tuyau « À supprimer » qui a un
       sommet là où son remplaçant « Projet », posé dessus, n'en a pas). De deux tracés superposés (à 1 px près), celui du plan de l'accroche,
       puis le plus proche, puis le plus ancien (au croisement d'un collecteur et d'un branchement dessiné après lui : le collecteur) */
    var plan = o.plan || planAccroche(), som = [], seg = [];
    S.doc.el.forEach(function(l){
      if (l.k !== 'ln' || !estCanalisation(l.t) || o.saufLigne === l.id || (o.col && l.t !== 'col')) return;
      var P = lignePts(l, I), Q = P.map(function(p){ return S.vue.ecran(p.x, p.y); });
      P.forEach(function(p, i){ if (surObj[l.v[i].a]) return; if (o.bouts && (l.v[i].a || (i && i !== P.length - 1) || l.v.some(function(w){ return w.a === o.bouts; }))) return;
        var d = Math.hypot(x - Q[i].x, y - Q[i].y); if (d <= (o.rayonSom || 16)) som.push({d: d, l: l, a: {type: 'som', ligne: l.id, i: i, x: p.x, y: p.y, a: l.v[i].a && !(I[l.v[i].a] && I[l.v[i].a].t === 'zone') ? l.v[i].a : null}}); });
      if (!o.sansSeg) for (var i = 1; i < Q.length; i++){ var q = projSeg({x: x, y: y}, Q[i - 1], Q[i]); if (q.d <= (o.rayonSeg || 13)){ var w = S.vue.monde(q.x, q.y); seg.push({d: q.d, l: l, a: {type: 'seg', ligne: l.id, i: i, x: w.x, y: w.y}}); } }
    });
    var dseg = Math.min.apply(null, seg.map(function(c){ return c.d; }).concat([Infinity]));
    som = som.filter(function(c){ return c.d <= dseg + 1 || seg.some(function(q){ return q.l === c.l && q.d <= dseg + 1; }); });
    var dsom = Math.min.apply(null, som.map(function(c){ return c.d; }).concat([Infinity]));
    if (!som.some(function(c){ return c.d <= dsom + 1 && traceDuPlan(c.l, plan); }) && seg.some(function(q){ return q.d <= dsom + 1 && traceDuPlan(q.l, plan); })) som = [];
    var cands = som.length ? som : seg;
    if (cands.length){
      var dmin = Math.min.apply(null, cands.map(function(c){ return c.d; }));
      var c0 = cands.filter(function(c){ return c.d <= dmin + 1; }).map(function(c){ return {c: c, k: [traceDuPlan(c.l, plan) ? 1 : 0, -Math.round(c.d * 1e4), S.doc.el.indexOf(c.l)]}; })
        .sort(function(a, b){ return b.k[0] - a.k[0] || b.k[1] - a.k[1] || a.k[2] - b.k[2]; })[0].c;
      best = c0.a; bd = c0.d;
    }
    if (ob && !(best && bd + 6 < de)) return ob;
    if (best) return best;
    var m = S.vue.monde(x, y);
    /* le réseau passe avant ; puis, pour un point saisi, les nouveaux accrochages cochés (m112, m113 : intersection, milieu, perpendiculaire,
       prolongement d'un côté, à toute distance depuis m155), avant le redressement (ni coin ni façade : ils restent hors des tronçons) */
    if (o.saisie){ var nv = accrochesNouvelles(m, o.prec, o.saufLigne); if (nv) return nv; }
    if (o.prec){ var rd = redresser(o.prec, m); if (rd) return rd; }
    return {x: m.x, y: m.y};
  }

  /* le tracé l est-il sur le plan donné (état des lieux : pas le projet ; avant-projet : pas ce qui est à supprimer) ? */
  function traceDuPlan(l, plan){ var st = l.p && l.p.st; return plan === 'avp' ? st !== 'supprimer' : st !== 'projet'; }
  /* plan d'une accroche : celui du tracé que dessine l'outil (outil Projet : l'avant-projet ; autres outils de tracé : l'existant), sinon le
     plan affiché (pose d'un objet, outil Choisir) */
  function planAccroche(){ var oo = S.outil && S.outil.k === 'ln' ? OUTILS_LN[S.outil.id] : null; return oo ? (oo.st === 'projet' ? 'avp' : 'edl') : S.mode; }

  /* --- gestes --- */
  function pos(ev){ var r = cv.getBoundingClientRect(); return {x: ev.clientX - r.left, y: ev.clientY - r.top}; }
  /* pointeurs avalés (m111) : l'appui sur le plan qui a fermé la palette d'accrochage, et les autres doigts posés avant son lever */
  var ptrAvales = {};
  cv.addEventListener('pointerdown', function(ev){
    if (!S.doc) return;
    S.dernierPointeur = ev.pointerType || '';
    /* appui du doigt ou du stylet : la position de survol de la souris (S.survol) est périmée jusqu'au prochain survol (m107) */
    if (ev.pointerType !== 'mouse') S.survolPerime = true;
    S.avaleRepete = null;
    /* menu de poignée (m109) : tout appui arrête l'attente de la pause et ferme le menu ; le clic gauche de la souris qui le ferme n'a pas
       d'autre effet */
    if (fermerMenu() && ev.pointerType === 'mouse' && ev.button === 0) return;
    try { cv.setPointerCapture(ev.pointerId); } catch(e){}
    /* palette d'accrochage ouverte (m111) : l'appui sur le plan la ferme et ne fait rien d'autre (ni pose, ni choix, ni tracé, ni
       déplacement de la vue) ; les autres doigts du même geste ne font rien non plus, jusqu'au lever du dernier */
    if (ev.isPrimary) ptrAvales = {};
    if (S.accroches || Object.keys(ptrAvales).length){ if (S.accroches) fermerAccroches(); ptrAvales[ev.pointerId] = true; return; }
    /* premier doigt d'un nouveau geste : les pointeurs dont le relâchement n'est jamais arrivé (fenêtre fermée, doigt levé ailleurs) sont oubliés */
    if (ev.isPrimary && Object.keys(S.ptr).length){ S.ptr = {}; finirGeste(true); }
    var p = pos(ev); S.ptr[ev.pointerId] = {x: p.x, y: p.y};
    var ids = Object.keys(S.ptr);
    if (ids.length === 2){
      finirGeste(true);
      var a = S.ptr[ids[0]], b = S.ptr[ids[1]];
      S.geste = {type: 'pince', d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, m0: {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2}, s0: S.vue.s, w0: S.vue.monde((a.x + b.x) / 2, (a.y + b.y) / 2)};
      return;
    }
    if (ids.length > 2) return;
    /* bouton droit ou du milieu de la souris (panForce) : le glissé déplace toujours la vue, jamais une poignée ni l'objet choisi */
    var souris = ev.pointerType === 'mouse', panForce = souris && ev.button > 0;
    /* menu : poignée du tracé choisi sous un clic droit (m109), menu ouvert au lever s'il n'y a pas de glissé */
    S.geste = {type: 'attente', x0: p.x, y0: p.y, t0: Date.now(), cible: panForce ? null : cibleGlisser(p.x, p.y, souris), souris: souris, panForce: panForce,
      menu: souris && ev.button === 2 ? poigneeMenu(p.x, p.y) : null};
  });
  cv.addEventListener('pointermove', function(ev){
    /* Survol à la souris seulement (ni doigt ni stylet), sans bouton appuyé. S.survol garde la position du pointeur en pixels du canevas,
       le repère de pos() et de cibleGlisser : un sommet s'y vise à 18 px, une poignée du milieu à 14 px. Cette position reste juste quand
       la vue change sous la souris immobile (molette). Elle ne suit pas un glissé ; au lever, elle prend le point de lever (fin). La sortie
       du plan (pointerleave) et la réouverture du croquis (ouvrir) l'effacent. Rien n'est redessiné, sauf quand le départ d'un escalier
       est posé : son contour fantôme suit la souris. Un appui du doigt ou du stylet la rend périmée (S.survolPerime) jusqu'au survol suivant. */
    if (ev.pointerType === 'mouse' && ev.buttons === 0){ S.survol = pos(ev); S.survolPerime = false; if (!S.geste && attendFinEscalier()) redessiner(); }
    /* menu de poignée (m109) : une pause de la souris sur une poignée du tracé choisi l'ouvre ; un bouton appuyé arrête l'attente */
    if (ev.pointerType === 'mouse') suivrePause(ev.buttons === 0 ? S.survol : null);
    /* « + » de la souris sur le tracé choisi (m110) : il suit le survol, redessiné seulement quand son pied change */
    if (ev.pointerType === 'mouse' && ev.buttons === 0) suivrePlus();
    if (!S.ptr[ev.pointerId]) return;
    var p = pos(ev); S.ptr[ev.pointerId] = {x: p.x, y: p.y};
    var g = S.geste; if (!g) return;
    if (g.type === 'pince'){
      var ids = Object.keys(S.ptr); if (ids.length < 2) return;
      var a = S.ptr[ids[0]], b = S.ptr[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y) || 1, m = {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2};
      S.vue.s = clamp(g.s0 * d / g.d0, .02, 2000);
      var w = S.vue.monde(m.x, m.y); S.vue.cx += g.w0.x - w.x; S.vue.cy += g.w0.y - w.y; redessiner(); return;
    }
    if (g.type === 'attente'){
      if (Math.hypot(p.x - g.x0, p.y - g.y0) < (g.souris ? 4 : 9)) return;
      /* disque de rotation (m154) : ce que « Rétablir » tient est gardé (instantane le vide), pour le rendre si le geste ne change rien */
      if (g.cible){ quitterSaisie(); if (g.cible.k === 'tourner') g.redo = S.redo; instantane(); g.type = 'glisser'; g.modifie = false; demarrerGlisser(g); }
      /* pendant la pose par cotes (départ d'un escalier, m108), le glissé déplace la vue : il ne trace rien */
      else if (S.outil.k === 'ln' && aideOn('glisser') && !g.panForce && !S.cotes){ quitterSaisie(); g.type = 'trace'; demarrerTrace(g); }
      else { g.type = 'pan'; g.w0 = S.vue.monde(g.x0, g.y0); }
    }
    if (g.type === 'trace'){ apercuTrace(g, p); return; }
    if (g.type === 'pan'){ var w2 = S.vue.monde(p.x, p.y); S.vue.cx += g.w0.x - w2.x; S.vue.cy += g.w0.y - w2.y; redessiner(); return; }
    if (g.type === 'glisser'){ glisser(g, p); g.modifie = true; }
  });
  function fin(ev){
    if (ptrAvales[ev.pointerId]){ delete ptrAvales[ev.pointerId]; if (ev.pointerType === 'mouse' && ev.type === 'pointerup'){ S.survol = pos(ev); S.survolPerime = false; } return; }
    if (!S.ptr[ev.pointerId]) return;
    delete S.ptr[ev.pointerId];
    var g = S.geste, p = pos(ev);
    /* souris levée : elle survole le point de lever. Levée hors du plan : le pointerleave qui suit efface le survol. */
    if (ev.pointerType === 'mouse' && ev.type === 'pointerup'){ S.survol = p; S.survolPerime = false; }
    if (!g) return;
    if (g.type === 'pince'){
      var reste = Object.keys(S.ptr);
      if (reste.length === 1){ var q = S.ptr[reste[0]]; S.geste = {type: 'pan', w0: S.vue.monde(q.x, q.y)}; } else S.geste = null;
      enregistrerVue(); return;
    }
    if (ev.type === 'pointercancel'){ finirGeste(true); return; }
    /* clic droit ou du milieu de la souris : ni pose, ni choix, ni bulle ; un clic droit sans glissé sur une poignée du tracé choisi ouvre
       le menu de poignée (m109), au lever seulement : le contextmenu, qui peut arriver avant (Linux), ne l'ouvre pas */
    /* clic gauche sur le « + » (m110) : sommet ajouté au pied ; pas au second clic d'un double clic, qui reste un toucher du plan (tracé
       choisi au premier clic), ni au clic que tapPlan ignore (bouton qui vient de disparaître, plan qui vient de glisser pour montrer la
       fiche) ; le second clic d'un double clic sur le « + », sur le sommet ajouté, est ignoré */
    if (g.type === 'attente'){ S.geste = null; if (!g.panForce){ if (g.cible && g.cible.k === 'segment' && !suiteDeClic(p) && !clicGarde(p)) clicPlus(g.cible); else if (!secondClicPlus(g) && !toucherDisque(g, p)) tap(p.x, p.y); } else if (g.menu) ouvrirMenu(g.menu, p.x, p.y); return; }
    if (g.type === 'glisser'){ terminerGlisser(g, p); S.geste = null; return; }
    if (g.type === 'trace'){ S.geste = null; finTrace(g, p); return; }
    if (g.type === 'pan') enregistrerVue();
    S.geste = null;
  }
  cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
  /* pointeur sorti du plan (sur une barre, hors de la fenêtre) : plus de survol, ni d'attente du menu de poignée (m109) */
  cv.addEventListener('pointerleave', function(){ S.survol = null; if (attendFinEscalier() || S.plus) redessiner(); annulerPause(); });
  /* clic droit ou appui long, quel que soit le pointeur : aucun menu du navigateur sur le plan */
  cv.addEventListener('contextmenu', function(ev){ ev.preventDefault(); });
  /* au doigt, un toucher commencé sur le plan ne produit ni clic ni événements souris de compatibilité : rien n'agit sur ce qui vient se
     placer sous le doigt (fiche, barre de navigation, dialogue) ; son glissé ne lance aucune glissade (touchmove empêché, m171) : le
     toucher qui le suit agit, même aussitôt. Le plan ne lit que les événements de pointeur */
  cv.addEventListener('touchend', function(ev){ if (ev.cancelable) ev.preventDefault(); }, {passive: false});
  sansGlissade(cv);
  cv.addEventListener('wheel', function(ev){
    /* la molette ferme le menu de poignée et arrête l'attente de la pause (m109) */
    ev.preventDefault(); fermerMenu(); var p = pos(ev), w = S.vue.monde(p.x, p.y);
    S.vue.s = clamp(S.vue.s * Math.pow(1.0018, -ev.deltaY), .02, 2000);
    var w2 = S.vue.monde(p.x, p.y); S.vue.cx += w.x - w2.x; S.vue.cy += w.y - w2.y; redessiner(); enregistrerVue();
  }, {passive: false});
  var tVue = null;
  function enregistrerVue(){ clearTimeout(tVue); tVue = setTimeout(function(){ if (S.doc){ S.doc.vue = {cx: S.vue.cx, cy: S.vue.cy, s: S.vue.s}; if (opts.enregistrerVue) try { opts.enregistrerVue(S.doc); } catch(e){} } }, 600); }
  function finirGeste(annule){
    var g = S.geste; S.geste = null; S.accrocheVue = null; S.apercu = null;
    if (g && g.type === 'trace' && annule && g.cree && S.brouillon && S.brouillon.pts.length === 1){ S.brouillon = null; majAide(); redessiner(); }
    if (g && g.type === 'glisser'){ if (annule && g.modifie){ S.undo.length && restaurer(S.undo.pop()); rendreRetablir(g); } else if (!g.modifie){ S.undo.pop(); rendreRetablir(g); } changement(); }
  }
  /* geste du disque de rotation (m154) qui n'a rien changé (angle revenu à celui du départ, geste annulé par Échap ou par un second
     doigt) : son pas d'annulation est retiré, et « Rétablir » retrouve ce qu'il tenait avant le geste (g.redo, gardé au départ). Sans
     cela, tourner puis revenir ferait perdre « Rétablir » sans rien avoir changé */
  function rendreRetablir(g){ if (g.redo){ S.redo = g.redo; g.redo = null; } }
  /* toucher sans glissé, ou glissé plus court que le seuil, sur le disque de rotation (m154) : rien ne tourne. Quand rien d'autre n'est
     sous le doigt, l'objet reste choisi et sa fiche ouverte (un toucher du plan viderait la sélection : il faudrait choisir de nouveau
     l'objet pour le tourner). Sur l'anneau, ce qui est sous le doigt (autre objet, étiquette, bulle, tuyau) se choisit comme avant. Sur
     la poignée elle-même, un tuyau ou un trait ne se choisit pas : elle est souvent sur le tuyau de l'objet (regard dont le tuyau monte
     à l'écran, objet calé perpendiculaire à son tuyau), qui se choisit partout ailleurs. Rend true quand le toucher s'arrête là */
  function toucherDisque(g, p){
    if (!g.cible || g.cible.k !== 'tourner') return false;
    var z = toucher(p.x, p.y);
    return !z || (!!g.cible.poignee && z.type === 'ln');
  }

  /* --- menu de poignée à la souris (m109) : outil Choisir, poignée du tracé choisi (sommet, milieu d'un segment), ouvert par une pause de
     0,4 s ou par un clic droit sans glissé ; « Retirer le point », « Détacher », « Ajouter un point ». Au doigt et au stylet, rien ne change. */
  var menuEl = R.querySelector('.vc-menu'), pauseMenu = null;
  /* poignée du tracé choisi au point (x, y) du canevas, celle qu'un glissé prendrait (cibleGlisser) ; aucune pour un escalier */
  function poigneeMenu(x, y){
    var e = S.sel && el(S.sel.id); if (!e || e.k !== 'ln' || e.t === 'esc') return null;
    var c = cibleGlisser(x, y);
    return c && c.id === e.id && (c.k === 'sommet' || c.k === 'milieu') ? c : null;
  }
  function memePoignee(a, b){ return !!a && !!b && a.k === b.k && a.id === b.id && a.i === b.i; }
  function annulerPause(){ if (pauseMenu){ clearTimeout(pauseMenu.t); pauseMenu = null; } }
  /* survol de la souris au point q (null : bouton appuyé) : 0,4 s sur la même poignée ouvrent le menu ; un mouvement de plus de 3 px relance
     l'attente, la sortie de la poignée l'arrête ; pas d'attente pendant un geste, quand le menu est ouvert ni quand la palette d'accrochage
     l'est (m115 : jamais deux niveaux ouverts ensemble ; l'appui suivant sur le plan ferme la palette, rien d'autre) */
  function suivrePause(q){
    var c = q && !S.geste && !S.menu && !S.accroches ? poigneeMenu(q.x, q.y) : null;
    if (!c){ annulerPause(); return; }
    if (pauseMenu && memePoignee(pauseMenu.c, c) && Math.hypot(q.x - pauseMenu.x, q.y - pauseMenu.y) <= 3) return;
    annulerPause();
    var d = {c: c, x: q.x, y: q.y};
    d.t = setTimeout(function(){
      if (pauseMenu !== d) return; pauseMenu = null;
      /* la souris survole toujours la même poignée (la vue a pu changer entre-temps) */
      var s = S.survol, c2 = s && !S.survolPerime && !S.geste && !S.menu && !S.accroches ? poigneeMenu(s.x, s.y) : null;
      if (memePoignee(c2, d.c)) ouvrirMenu(c2, s.x, s.y);
    }, 400);
    pauseMenu = d;
  }
  /* bouton du menu ; motif : pourquoi il est grisé (vide : actif) */
  function boutonMenu(m, lib, motif){
    return '<button type="button" class="vc-chip" role="menuitem" data-m="' + m + '"' + (motif ? ' disabled title="' + esc(motif) + '"' : '') + '>' + esc(lib) + '</button>';
  }
  /* menu de la poignée c, près du point (x, y) du canevas (les pixels de l'éditeur), gardé dans l'éditeur ; le point n'est pas choisi */
  function ouvrirMenu(c, x, y){
    annulerPause();
    /* m115 : palette d'accrochage ouverte, aucun menu (un seul niveau ouvert à la fois) */
    if (S.accroches) return;
    var e = el(c.id); if (!e || e.k !== 'ln' || e.t === 'esc' || !S.sel || S.sel.id !== e.id || S.outil.k !== 'main' || !e.v[c.i]) return;
    /* m115 : le menu ferme la bulle « + point » ouverte au doigt (le dernier geste l'emporte : jamais les deux ensemble) */
    fermerBullePoint();
    var h;
    if (c.k === 'sommet'){
      var motif = e.v.length <= 2 ? 'Un tracé garde au moins deux points.' : pointPorteur(S.doc, e, c.i) ? 'Un autre tracé est raccordé à ce point : « Détacher » l\'en sépare.' : '';
      h = boutonMenu('retirer', 'Retirer le point', motif) + (e.v[c.i].a ? boutonMenu('detacher', 'Détacher') : '') + boutonMenu('ajouter', 'Ajouter un point');
    } else h = boutonMenu('ajouter', 'Ajouter un point');
    S.menu = {k: c.k, id: e.id, i: c.i};
    menuEl.innerHTML = h; menuEl.hidden = false;
    /* place : à 14 px du pointeur, en bas à droite, sinon à gauche ou en haut ; à 8 px des bords de l'éditeur au moins et hors de la fiche
       ouverte (à droite, ou en bas sur un écran étroit) quand c'est possible ; sinon dans l'éditeur, au plus près */
    var W = R.clientWidth, H = R.clientHeight, w = menuEl.offsetWidth, hm = menuEl.offsetHeight, rr = R.getBoundingClientRect(), rp = pan.hidden ? null : pan.getBoundingClientRect();
    var libre = function(q){ var l = q[0], t = q[1]; return l >= 8 && t >= 8 && l + w <= W - 8 && t + hm <= H - 8
      && !(rp && l < rp.right - rr.left && l + w > rp.left - rr.left && t < rp.bottom - rr.top && t + hm > rp.top - rr.top); };
    var pl = [[x + 14, y + 14], [x - 14 - w, y + 14], [x + 14, y - 14 - hm], [x - 14 - w, y - 14 - hm]].filter(libre)[0];
    if (!pl){
      var l = x + 14, t = y + 14;
      if (l + w > W - 8) l = x - 14 - w;
      if (t + hm > H - 8) t = y - 14 - hm;
      pl = [clamp(l, 8, Math.max(8, W - 8 - w)), clamp(t, 8, Math.max(8, H - 8 - hm))];
    }
    menuEl.style.left = Math.round(pl[0]) + 'px'; menuEl.style.top = Math.round(pl[1]) + 'px';
  }
  /* ferme le menu et arrête l'attente de la pause ; ferme aussi la bulle « + point » (m110), sauf garderBulle (m115 : appui sur la bulle
     elle-même) ; vrai si le menu ou la bulle était ouvert. Menu fermé : le plan est redessiné, pour que le « + » et son curseur reviennent
     aussitôt sous la souris immobile (m110) */
  function fermerMenu(garderBulle){
    annulerPause();
    var bulle = !garderBulle && fermerBullePoint();
    if (!S.menu) return bulle;
    S.menu = null; menuEl.hidden = true; menuEl.innerHTML = '';
    redessiner();
    return true;
  }
  /* le menu ne prend pas le focus : Échap et les raccourcis restent à l'éditeur ; un clic droit sur le menu n'ouvre pas celui du navigateur */
  menuEl.addEventListener('mousedown', function(ev){ ev.preventDefault(); });
  menuEl.addEventListener('contextmenu', function(ev){ ev.preventDefault(); });
  menuEl.addEventListener('click', function(ev){
    var b = ev.target.closest && ev.target.closest('[data-m]'); if (!b || b.disabled || !S.menu) return;
    var m = S.menu; fermerMenu();
    /* saisie en cours dans la fiche (le menu ne prend pas le focus) : enregistrée d'abord, comme au départ d'un glissé ; sinon son pas
       d'annulation passerait après celui de l'action */
    quitterSaisie();
    var e = el(m.id); if (!e || e.k !== 'ln' || !S.sel || S.sel.id !== e.id || !e.v[m.i]) return;
    /* les fonctions des boutons de la fiche (« Ajouter un point » : comme le glissé de la poignée du milieu), un pas d'annulation ;
       « Détacher » et « Ajouter un point » choisissent le point concerné, « Retirer le point » n'en laisse aucun */
    if (b.dataset.m === 'retirer' && e.v.length > 2){ S.sel.sommet = m.i; retirerSommet(e); }
    else if (b.dataset.m === 'detacher' && e.v[m.i].a){ S.sel.sommet = m.i; detacherSommet(e); }
    else if (b.dataset.m === 'ajouter') ajouterSommet(e, m.k === 'milieu' ? m.i : m.i < e.v.length - 1 ? m.i + 1 : m.i);
  });
  /* un appui hors du menu et hors du plan (barres, fiche, boutons) ferme le menu ; un appui sur le plan est traité par le plan (pointerdown) ;
     un appui sur la bulle « + point » ne ferme que le menu : la bulle reste pour son clic (m115) */
  document.addEventListener('pointerdown', function(ev){
    if (!S.menu || ev.target === cv || menuEl.contains(ev.target)) return;
    fermerMenu(bulleEl.contains(ev.target));
  }, true);
  /* « Ajouter un point » : sommet libre au milieu du segment j - 1 → j, comme au glissé de la poignée du milieu ; il est choisi. w : sa place
     en mètres du plan (m110 : le pied du « + » de la souris ou de la bulle « + point »), sinon le milieu */
  function ajouterSommet(e, j, w){
    var P = lignePts(e, idx()), a = P[j - 1], b = P[j]; if (!a || !b) return;
    instantane();
    e.v.splice(j, 0, w ? {x: w.x, y: w.y, a: null} : {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, a: null});
    S.sel.sommet = j; changement();
  }

  /* --- bulle « + point » du doigt et du stylet (m110) : outil Choisir, tracé choisi touché hors de ses poignées ; la toucher ajoute un sommet
     au pied du point touché. Tout autre appui, Échap, la molette, un autre outil, un autre choix, un changement du croquis ou de la vue la
     ferment, l'ouverture du menu de poignée aussi (m115), et 4 s après son ouverture (jamais sous le doigt : un appui sur elle suspend ce
     délai). */
  var bulleEl = document.createElement('button'), tBulle = null, bulleAppui = false;
  bulleEl.type = 'button'; bulleEl.className = 'vc-bulle-point'; bulleEl.hidden = true;
  bulleEl.setAttribute('aria-label', 'Ajouter un point ici');
  bulleEl.innerHTML = '+ point<i aria-hidden="true"></i>';
  R.insertBefore(bulleEl, R.querySelector('.vc-toast'));
  /* pied, en mètres du plan, du point (x, y) du canevas sur le segment le plus proche du tracé e (points P en pixels) ; null pour un
     escalier, ou si le pied tombe sur un sommet */
  function piedBulle(e, P, x, y){
    if (e.t === 'esc') return null;
    var s = segmentProche(P, x, y); if (!s || s.q.t <= 0 || s.q.t >= 1) return null;
    var w = S.vue.monde(s.q.x, s.q.y), t = S.vue.monde(x, y);
    return {id: e.id, i: s.j, x: w.x, y: w.y, tx: t.x, ty: t.y};
  }
  /* bulle b : son bas à 44 px au-dessus du point touché (au-dessous s'il est trop près de la barre), dans l'éditeur à 8 px des bords, à
     gauche de la fiche ouverte à droite ; sa marque vise le pied ; fermée au bout de 4 s */
  function ouvrirBullePoint(b){
    fermerBullePoint();
    var e = el(b.id); if (!e || !S.sel || S.sel.id !== e.id || S.outil.k !== 'main') return;
    var p = S.vue.ecran(b.x, b.y), t = S.vue.ecran(b.tx, b.ty);
    b.vue = cleVue(); S.bullePoint = b;
    bulleEl.classList.remove('vc-dessous'); bulleEl.hidden = false;
    var W = R.clientWidth, w = bulleEl.offsetWidth, h = bulleEl.offsetHeight, rr = R.getBoundingClientRect(), rp = pan.hidden ? null : pan.getBoundingClientRect();
    var barre = R.querySelector('.vc-barre'), haut = (barre ? barre.getBoundingClientRect().bottom - rr.top : 0) + 8;
    var l = p.x - w / 2, top = Math.min(p.y, t.y) - 44 - h;
    if (rp && rp.width < rr.width * .9 && l + w > rp.left - rr.left - 8) l = rp.left - rr.left - 8 - w;
    l = Math.round(clamp(l, 8, Math.max(8, W - 8 - w)));
    if (top < haut){ top = Math.max(p.y, t.y) + 44; bulleEl.classList.add('vc-dessous'); }
    bulleEl.style.left = l + 'px'; bulleEl.style.top = Math.round(top) + 'px';
    var mq = bulleEl.querySelector('i'); if (mq) mq.style.left = Math.round(clamp(p.x - l, 14, w - 14)) + 'px';
    armerBullePoint();
  }
  /* minuterie de la bulle ouverte : fermée 4 s plus tard */
  function armerBullePoint(){
    var b = S.bullePoint; clearTimeout(tBulle);
    tBulle = b ? setTimeout(function(){ if (S.bullePoint === b) fermerBullePoint(); }, 4000) : null;
  }
  /* ferme la bulle ; vrai si elle était ouverte */
  function fermerBullePoint(){
    clearTimeout(tBulle); tBulle = null;
    if (!S.bullePoint) return false;
    S.bullePoint = null; bulleEl.hidden = true;
    return true;
  }
  /* la bulle ne prend pas le focus (Échap et les raccourcis restent à l'éditeur) ; un appui long n'ouvre pas le menu du navigateur */
  bulleEl.addEventListener('mousedown', function(ev){ ev.preventDefault(); });
  bulleEl.addEventListener('contextmenu', function(ev){ ev.preventDefault(); });
  bulleEl.addEventListener('click', function(ev){
    var b = S.bullePoint; fermerBullePoint(); if (!b) return;
    /* la bulle disparaît : le second toucher d'un double toucher, qui tombe sur le plan, est ignoré (garde du plan, comme pour la fiche) */
    if (ev.detail) S.clicHors = surPlan(ev);
    /* saisie en cours dans la fiche : enregistrée d'abord, comme pour le menu de poignée */
    quitterSaisie();
    var e = el(b.id); if (!e || e.k !== 'ln' || e.t === 'esc' || !S.sel || S.sel.id !== e.id || S.outil.k !== 'main' || !e.v[b.i - 1] || !e.v[b.i]) return;
    /* sommet libre au pied, sans accroche, un pas d'annulation ; il est choisi */
    ajouterSommet(e, b.i, {x: b.x, y: b.y});
  });
  /* tout appui hors de la bulle la ferme ; il agit ensuite comme d'habitude (sur le plan : toucher, glissé, pincement) */
  document.addEventListener('pointerdown', function(ev){ if (S.bullePoint && !bulleEl.contains(ev.target)) fermerBullePoint(); }, true);
  /* doigt posé sur la bulle : la minuterie est suspendue jusqu'à ce qu'il se relève, sinon la bulle partirait sous lui sans ajouter le
     point ; s'il se relève sans l'activer (glissé hors d'elle), elle repart pour 4 s */
  bulleEl.addEventListener('pointerdown', function(){ bulleAppui = true; clearTimeout(tBulle); tBulle = null; });
  function relacherBullePoint(){ if (!bulleAppui) return; bulleAppui = false; if (S.bullePoint) armerBullePoint(); }
  document.addEventListener('pointerup', relacherBullePoint, true); document.addEventListener('pointercancel', relacherBullePoint, true);

  /* --- glisser : objet choisi, sommet ou milieu de tracé, étiquette, bulle --- */
  function cibleGlisser(x, y, souris){
    if (S.outil.k !== 'main' || !S.sel) return null;
    var e = el(S.sel.id); if (!e) return null;
    if (e.k === 'ln'){
      var P = lignePts(e, idx()).map(function(p){ return S.vue.ecran(p.x, p.y); });
      for (var i = 0; i < P.length; i++) if (Math.hypot(x - P[i].x, y - P[i].y) <= 18) return {k: 'sommet', id: e.id, i: i};
      /* poignée du milieu d'un segment (ajout d'un sommet) : pas pour un escalier, qui a toujours deux sommets */
      if (e.t !== 'esc') for (var j = 1; j < P.length; j++){ var m = {x: (P[j].x + P[j - 1].x) / 2, y: (P[j].y + P[j - 1].y) / 2}; if (Math.hypot(P[j].x - P[j - 1].x, P[j].y - P[j - 1].y) > 44 && Math.hypot(x - m.x, y - m.y) <= 14) return {k: 'milieu', id: e.id, i: j}; }
    }
    /* l'élément choisi d'abord : son corps, puis son étiquette, puis ses bulles */
    var zs = S.zones.filter(function(z){ return z.id === e.id || z.objId === e.id; }), i, z;
    for (i = 0; i < zs.length; i++){ z = zs[i]; if (z.type === 'pt' && Math.hypot(x - z.x, y - z.y) <= (z.zone ? z.r : z.r + 8)) return {k: 'objet', id: e.id}; }
    for (i = 0; i < zs.length; i++){ z = zs[i]; if ((z.type === 'etiq' || z.type === 'tx') && x >= z.b[0] - 4 && x <= z.b[2] + 4 && y >= z.b[1] - 4 && y <= z.b[3] + 4) return z.type === 'tx' ? {k: 'objet', id: e.id} : {k: 'etiq', id: e.id}; }
    for (i = 0; i < zs.length; i++){ z = zs[i]; if (z.type === 'bulle' && Math.hypot(x - z.x, y - z.y) <= z.r + 6) return {k: 'bulle', id: z.id, objId: e.id}; }
    /* disque de rotation (m154) : sa poignée (son rayon + 8 px) ou son anneau (8 px de part et d'autre, sur tout son tour), après le corps
       de l'objet, son étiquette et ses bulles, qui gardent la main là où ils se recouvrent (la poignée se pose donc ailleurs :
       decalPoignee). dec : écart de la poignée à sa place, gardé pour tout le geste ; poignee : l'appui est sur la poignée elle-même */
    var dq = disque(), surP = !!dq && Math.hypot(x - dq.px, y - dq.py) <= dq.rp + 8;
    if (dq && (surP || Math.abs(Math.hypot(x - dq.x, y - dq.y) - dq.r) <= 8)) return {k: 'tourner', id: e.id, dec: dq.dec, poignee: surP};
    /* à la souris (m110) : le « + » du segment survolé du tracé choisi, hors de ses poignées */
    return souris && e.k === 'ln' ? plusSous(e, P, x, y) : null;
  }
  /* segment des points P (pixels du canevas) le plus proche du point (x, y) : {j : rang de son sommet d'arrivée, q : pied (projSeg)} */
  function segmentProche(P, x, y){
    var best = null;
    for (var j = 1; j < P.length; j++){ var q = projSeg({x: x, y: y}, P[j - 1], P[j]); if (!best || q.d < best.q.d) best = {j: j, q: q}; }
    return best;
  }
  /* « + » de la souris (m110) sur le tracé choisi e (points P en pixels) : pied du segment le plus proche du point (x, y), à 10 px au plus.
     Seulement là où un clic choisirait ce tracé : ni sur un objet, une étiquette ou une bulle, ni sur des tracés superposés où un clic
     passerait au suivant ; ni sur un escalier, ni pendant les cotes, l'alignement ou le placement, ni avec le menu de poignée ou la palette
     d'accrochage ouverts (m114 : un clic sur le plan ne ferait que la fermer) */
  function plusSous(e, P, x, y){
    if (e.t === 'esc' || S.menu || S.accroches || S.cotes || S.aligner || S.placer || S.reunir) return null;
    var s = segmentProche(P, x, y); if (!s || s.q.d > 10 || s.q.t <= 0 || s.q.t >= 1) return null;
    var z = toucher(x, y); if (!z || z.type !== 'ln' || z.id !== e.id) return null;
    if (S.panneau === 'fiche' && tracesSous(x, y).length > 1) return null;
    var w = S.vue.monde(s.q.x, s.q.y);
    return {k: 'segment', id: e.id, i: s.j, x: w.x, y: w.y};
  }
  /* « + » à montrer : celui du survol de la souris (S.survol), hors d'un geste et d'un survol périmé */
  function plusSurvol(){
    var s = S.survol, c = s && !S.survolPerime && !S.geste ? cibleGlisser(s.x, s.y, true) : null;
    return c && c.k === 'segment' ? c : null;
  }
  /* survol de la souris : le « + » n'est redessiné que s'il paraît, disparaît, change de segment ou si son pied bouge d'un demi-pixel */
  function suivrePlus(){
    var c = plusSurvol(), o = S.plus;
    if (!c && !o) return;
    if (c && o && c.id === o.id && c.i === o.i && Math.hypot(c.x - o.x, c.y - o.y) * S.vue.s < .5) return;
    redessiner();
  }
  /* simple clic sur le « + » : sommet libre ajouté au pied, sans accroche, un pas d'annulation ; il est choisi */
  function clicPlus(c){
    var ae = document.activeElement; if (ae !== R && (!ae || ae === document.body || R.contains(ae))) try { R.focus({preventScroll: true}); } catch(er){}
    quitterSaisie();
    var e = el(c.id); if (!e || e.k !== 'ln' || !S.sel || S.sel.id !== e.id || S.outil.k !== 'main' || !e.v[c.i - 1] || !e.v[c.i]) return;
    ajouterSommet(e, c.i, {x: c.x, y: c.y});
    S.plusClic = {t: Date.now(), id: e.id, i: c.i};
  }
  /* clic qui suit de près un toucher ou un clic du plan (double clic : 380 ms, 24 px, même vue, comme le double toucher de tapPlan) */
  function suiteDeClic(p){ var d = S.dernierTap; return !!d && Date.now() - d.t < 380 && Math.hypot(p.x - d.x, p.y - d.y) < 24 && d.vue === cleVue(); }
  /* clic que les gardes de tapPlan ignorent (600 ms, 48 px) : second clic d'un double clic sur un bouton qui vient de disparaître (S.clicHors :
     « Ajouter un point » du menu posé sur le trait, bouton de la fiche), ou plan qui vient de glisser pour montrer la fiche (S.gardeFiche) */
  function clicGarde(p){
    var t = Date.now(), ch = S.clicHors, gf = S.gardeFiche;
    return !!(ch && t - ch.t < 600 && Math.hypot(p.x - ch.x, p.y - ch.y) < 48) || !!(gf && gf.glisse && t - gf.t < 600 && Math.hypot(p.x - gf.tx, p.y - gf.ty) < 48);
  }
  /* second clic d'un double clic sur le « + » : sur le sommet qu'il vient d'ajouter, dans les 500 ms ; ignoré, le sommet reste choisi */
  function secondClicPlus(g){
    var c = S.plusClic; S.plusClic = null;
    return !!c && !!g.souris && Date.now() - c.t < 500 && !!g.cible && g.cible.k === 'sommet' && g.cible.id === c.id && g.cible.i === c.i;
  }
  function demarrerGlisser(g){
    var c = g.cible, e = el(c.id) || el(c.objId);
    if (c.k === 'milieu'){ var I = idx(), P = lignePts(e, I), a = P[c.i - 1], b = P[c.i]; e.v.splice(c.i, 0, {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, a: null}); c.k = 'sommet'; S.sel = {id: e.id, sommet: c.i}; }
    /* « + » de la souris (m110) : sommet libre inséré au pied, puis glissé comme les autres (accroche, redressement, attaches) */
    if (c.k === 'segment'){ e.v.splice(c.i, 0, {x: c.x, y: c.y, a: null}); c.k = 'sommet'; S.sel = {id: e.id, sommet: c.i}; }
    if (c.k === 'sommet'){
      var v = e.v[c.i], o = v.a && el(v.a);
      /* point intermédiaire posé sur un raccord où arrive un autre tracé (branchement sur le collecteur) : le raccord se déplace et les tracés
         raccordés suivent ; « Détacher » sépare le point */
      if (o && o.t === 'jonction' && c.i > 0 && c.i < e.v.length - 1 && S.doc.el.some(function(l){ return l.k === 'ln' && l.id !== e.id && l.v.some(function(w){ return w.a === o.id; }); })){
        S.sel = {id: e.id, sommet: c.i}; g.cible = {k: 'objet', id: o.id}; g.o0 = {x: o.x, y: o.y}; return;
      }
      if (v.a){ if (o){ v.x = o.x; v.y = o.y; } g.quitte = v.a; v.a = null; }
      S.sel = {id: e.id, sommet: c.i}; g.sommet = v;
    }
    if (c.k === 'etiq'){ var I2 = idx(), an0 = ancre(e, I2); g.lab0 = decalLab(e.lab && !e.lab.off ? e.lab : (placerEtiquette(S.doc, S.an, e, E(), I2) || {dx: 0, dy: 0}), E()); g.a0 = an0; }
    if (c.k === 'bulle'){ var ob = el(c.objId); g.b0 = placerBulles(S.doc, S.an, S.liste, E(), idx())[c.id] || bulleDefaut(ob, E()); }
    if (c.k === 'objet'){
      g.o0 = {x: e.x, y: e.y};
      /* zone suspecte qui tiendrait encore le bout d'un tuyau (croquis d'avant) : le bout reste à sa place (raccord s'il en relie plusieurs) */
      if (e.t === 'zone') libererZones(S.doc, e.id);
    }
    /* disque de rotation (m154) : angle de départ (et p.a tel qu'il était, pour le rendre si rien ne change), direction du doigt autour
       du centre à l'appui, place libre du plan pour la bulle */
    if (c.k === 'tourner'){
      var ct = S.vue.ecran(e.x, e.y), a0 = +e.p.a;
      g.tour = {a: isFinite(a0) ? a0 : 0, avait: 'a' in e.p, val: e.p.a, phi: Math.atan2(ct.y - g.y0, g.x0 - ct.x)}; g.cadre = cadreLibre();
    }
  }
  /* disque de rotation (m154) : l'objet tourne de ce que le doigt a tourné autour de son centre depuis l'appui (rotation relative : aucun
     saut quand l'anneau est pris loin de la poignée ; prise, la poignée reste sous le doigt), au degré près, sans pas de 15°. Aimant
     actif (aides au dessin), l'angle se cale sur un linéaire proche (calerAngle). Sens : celui de l'écran, un quart de tour dans le sens
     contraire des aiguilles d'une montre ajoute 90, comme la puce « 15° » de gauche ajoute 15. p.a : entier de 0 à 359. Doigt à moins de
     6 px du centre : sa direction ne dit rien, l'angle reste. g.angle : l'angle écrit et le mot de la bulle. */
  function tourner(g, p){
    var e = el(g.cible.id); if (!e || !g.tour) return;
    var c = S.vue.ecran(e.x, e.y); g.doigt = {x: p.x, y: p.y};
    if (Math.hypot(p.x - c.x, p.y - c.y) >= 6){
      var brut = g.tour.a + (Math.atan2(c.y - p.y, p.x - c.x) - g.tour.phi) * 180 / Math.PI, cal = S.aides.actives !== false ? calerAngle(e, brut) : null;
      var a = ((Math.round(cal ? cal.a : brut) % 360) + 360) % 360;
      e.p.a = a; g.angle = {a: a, mot: cal ? cal.mot : ''};
    }
    redessiner();
  }
  /* accrochage de l'angle (m154, commentaire de S10) : l'angle brut du doigt (degrés, repère du plan) se cale, à 5° au plus, sur la
     direction d'un linéaire proche de l'objet e ou sur sa perpendiculaire (quatre angles par linéaire). Linéaires : ceux des aides au
     dessin (segsCibles : côtés du bâti, traits de complément, limites de parcelle si elles sont cochées) et les pièces des tronçons et des
     collecteurs, de plus de 0,2 m, à 3 m au plus du centre de l'objet (la distance de l'orientation automatique) ; un tuyau raccordé à
     l'objet le touche : il compte donc toujours. L'angle le plus proche de celui du doigt l'emporte ; à égalité, celui du linéaire le
     plus proche de l'objet. Rend {a : angle écrit, entier de 0 à 359 ; mot : « parallèle » ou « perpendiculaire »}, ou null.
     Le mot dit ce qu'on voit : il se juge sur le grand axe du symbole. C'est son axe x pour presque tous (caniveau, fosse, puits, té,
     clapet, gargouille ; sans effet pour un symbole carré). Le point de test a son mât le long de y (primitives) : pour lui les deux
     mots s'échangent (enY). L'angle écrit, lui, ne dépend pas du type. */
  function calerAngle(e, brut){
    var o = {x: e.x, y: e.y}, I = idx(), C = [], i, enY = (T[e.t] || {}).forme === 'test';
    function essai(x0, y0, x1, y1){
      if (!(Math.hypot(x1 - x0, y1 - y0) > .2)) return;
      var d = projSeg(o, {x: x0, y: y0}, {x: x1, y: y1}).d; if (!(d <= 3)) return;
      var dir = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
      for (var k = 0; k < 4; k++){
        var ec = (((dir + 90 * k - brut) % 360) + 540) % 360 - 180;
        if (Math.abs(ec) <= 5) C.push({a: ((Math.round(brut + ec) % 360) + 360) % 360, ec: Math.abs(ec), d: d, mot: (k % 2 === 1) !== enY ? 'perpendiculaire' : 'parallèle'});
      }
    }
    segsCibles(o, 3).forEach(function(sg){ essai(sg[0], sg[1], sg[2], sg[3]); });
    S.doc.el.forEach(function(l){ if (l.k !== 'ln' || !estCanalisation(l.t)) return; var P = lignePts(l, I); for (var k = 1; k < P.length; k++) essai(P[k - 1].x, P[k - 1].y, P[k].x, P[k].y); });
    if (!C.length) return null;
    var m = C[0]; for (i = 1; i < C.length; i++) if (C[i].ec < m.ec || (C[i].ec === m.ec && C[i].d < m.d)) m = C[i];
    /* le même angle écrit proposé par plusieurs linéaires (mur et tuyau parallèles, coin du bâti) : le mot est celui du plus proche */
    var b = m; for (i = 0; i < C.length; i++) if (C[i].a === m.a && C[i].d < b.d) b = C[i];
    return {a: m.a, mot: b.mot};
  }
  function glisser(g, p){
    if (g.cible.k === 'tourner'){ tourner(g, p); return; }
    var c = g.cible, w = S.vue.monde(p.x, p.y), w0 = S.vue.monde(g.x0, g.y0), dxw = w.x - w0.x, dyw = w.y - w0.y, rot = S.doc.rot || 0, dP = versPlan(dxw, dyw, rot);
    if (c.k === 'objet'){ var e = el(c.id); e.x = g.o0.x + dxw; e.y = g.o0.y + dyw; synchroSommets(S.doc); }
    else if (c.k === 'sommet'){
      /* un objet déjà lié au tracé n'est une cible que si un coude s'y fond avec son voisin (coude glissé sur l'objet de l'extrémité voisine :
         le coude disparaît) ; il est écarté si s'y raccrocher réduirait le tracé à un point ou le refermerait sur lui, et pour une extrémité
         (glissée le long du collecteur sous le regard ou la boîte que porte le sommet voisin, elle reste raccordée au collecteur) */
      var l = el(c.id), prec = c.i > 0 ? vpos(l.v[c.i - 1], idx()) : null, siens = {}, bout = c.i === 0 || c.i === l.v.length - 1;
      l.v.forEach(function(w, k){
        if (k === c.i || !w.a || siens[w.a]) return;
        var ks = []; l.v.forEach(function(u, kk){ if (kk !== c.i && u.a === w.a) ks.push(kk); });
        if (bout || ks.some(function(kk){ return Math.abs(kk - c.i) !== 1; }) || l.v.length - ks.length < 2) siens[w.a] = true;
      });
      var a = !estCanalisation(l.t) ? accrocheLibre(p.x, p.y, {prec: prec, saufLigne: l.id}) : accroche(p.x, p.y, {saufLigne: l.id, saufObjs: siens, prec: prec, col: l.t === 'col', saisie: true, plan: l.p && l.p.st === 'projet' ? 'avp' : 'edl'});
      /* un tracé qui porte un objet du tracé (sortie d'une boîte, collecteur d'un regard ou d'un raccord) n'est pas une cible : s'y raccrocher
         refermerait le tracé sur cet objet. Le doigt dans la zone de l'objet d'un sommet voisin, le coude s'y fond (coude glissé sur la boîte
         voisine, le doigt sur sa sortie) ; sinon le sommet reste libre : nouveaux accrochages cochés (le prolongement d'un côté, à toute
         distance, compris : m155), puis redressement */
      var porteurs = (a.type === 'som' || a.type === 'seg') ? l.v.filter(function(w, k){ return k !== c.i && !!w.a && objetSurTrace(w.a, a.ligne); }).map(function(w){ return w.a; }) : [];
      if (porteurs.length){
        var voisin = [l.v[c.i - 1], l.v[c.i + 1]].map(function(w){ return w && w.a; }).filter(function(id){ var z = id && !siens[id] && porteurs.indexOf(id) >= 0 ? zonePt(id) : null; return !!z && Math.hypot(p.x - z.x, p.y - z.y) <= Math.max(z.r, 10) + 12; })[0], ov = voisin && el(voisin);
        if (ov) a = {type: 'obj', id: ov.id, x: ov.x, y: ov.y};
        else { var m0 = S.vue.monde(p.x, p.y); a = accrochesNouvelles(m0, prec, l.id) || (prec && redresser(prec, m0)) || {x: m0.x, y: m0.y}; }
      }
      /* poignée d'un bout d'un trait de complément de quatre sommets ou plus, à 14 px au plus de l'autre bout : elle en prend les coordonnées
         exactes, le contour est fermé (m139, comme au tracé : surPremier) */
      if (l.t === 'lim' && bout && l.v.length >= 4){ var f0 = surPremier(vpos(l.v[c.i === 0 ? l.v.length - 1 : 0], idx()), p.x, p.y); if (f0) a = f0; }
      l.v[c.i].x = a.x; l.v[c.i].y = a.y; S.accrocheVue = a.type ? a : null; g.accroche = a;
    }
    else if (c.k === 'etiq'){ var e2 = el(c.id); e2.lab = {dx: g.lab0.dx + dP.x, dy: g.lab0.dy + dP.y, E: E(), main: true}; oterEspacerProjet(S.doc, e2); }
    else if (c.k === 'bulle'){ var nb = {dx: g.b0.dx + dP.x, dy: g.b0.dy + dP.y}, man = (S.doc.anomManu || []).filter(function(m){ return m.id === c.id; })[0]; if (man) man.bulle = nb; else { var d = S.doc.decisions[c.id] || (S.doc.decisions[c.id] = {}); d.bulle = nb; } }
    analyseLegere(); redessiner();
  }
  function analyseLegere(){ S.liste = anomaliesDoc(S.doc, S.an, ext()); }
  function recDe(id){ return (ext() || []).filter(function(r){ return r.id === id; })[0] || null; }
  /* après une modification des anomalies du dossier faite depuis le croquis */
  function apresDossier(garderPanneau){ analyseLegere(); synchroniser(); majBarre(); if (!garderPanneau) majPanneau(); majAide(); redessiner(); }
  /* place une anomalie du dossier sur un objet ; gardée après un changement du dessin, elle retrouve la règle équivalente de cet objet */
  function placerRec(id, objId){
    var r = recDe(id); S.placer = null; if (!r){ majAide(); return; }
    var avant = r.croquis && typeof r.croquis.objId === 'string' ? r.croquis.objId : null;
    var cr = Object.assign({}, r.croquis || {}, {objId: objId}), pre = typeof cr.cle === 'string' ? cr.cle.split(':')[0] : typeof cr.regle === 'string' ? cr.regle : '', ops = {maj: [], retirer: []}, msg = '';
    if (pre){
      /* même règle sur cet objet : à créer, ou déjà dans le dossier sans y avoir été touchée (doublon retiré) ; une copie d'anomalie retirée
         de cette règle qui attend dans le croquis revient telle quelle : pas de reprise (le doublon est rappelé) */
      var eq = S.liste.filter(function(a){ return a.auto && a.objId === objId && a.cle !== cr.cle && a.cle.split(':')[0] === pre && a.st === 'retenue'; })[0];
      if (eq){
        var re = eq.appId && recDe(eq.appId);
        if (!re && !(S.doc.sauvegardes || {})[eq.cle]){ cr.cle = eq.cle; cr.codes = (eq.codes || []).slice(); delete cr.regle; }
        else if (!re) msg = 'Une anomalie équivalente (' + numLib(eq) + ') revient au dossier avec sa saisie : supprimez celle qui est en trop.';
        else if (recIntact(re)){ cr.cle = eq.cle; cr.codes = (eq.codes || []).slice(); delete cr.regle; ops.retirer.push(re.id); }
        else msg = 'Une anomalie équivalente (' + numLib(eq) + ') existe déjà sur cet objet : supprimez celle qui est en trop.';
      }
    }
    /* anomalie que le dessin ne produit plus, placée par le technicien : confirmée, elle n'est plus rappelée (un doublon sur l'objet l'est, par l'application) */
    var cle0 = typeof cr.cle === 'string' ? cr.cle : '';
    delete cr.confirmee; delete cr.place; delete cr.cleAvant;
    if (cle0 && !S.liste.some(function(a){ return a.cle === cle0; })){
      var mK = (S.doc.anomManu || []).filter(function(x){ return x.id === cle0; })[0], oK = mK ? mK.objId : cle0.split(':')[1];
      /* sur son objet, ou son objet effacé : elle garde sa clé (le dessin qui la produit de nouveau la reprend, sans doublon) ; placée ailleurs
         que sur son objet effacé, elle y retourne si l'objet revient (« Annuler »), et revient à la place choisie s'il est de nouveau effacé */
      if (!oK || oK === objId || !el(oK)){ cr.confirmee = true; if (oK && oK !== objId) cr.place = objId; }
      /* sur un autre objet : elle lui appartient désormais (placement à la main, nom de la règle gardé) */
      else { if (cle0.indexOf(':') > 0) cr.regle = cle0.split(':')[0]; cr.cleAvant = cle0; delete cr.cle; delete cr.orpheline; }
    }
    delete cr.objEfface;
    ops.maj.push({id: id, champs: {croquis: cr}});
    majDossier(ops); barriere();
    apresDossier(true); selectionner(objId);
    if (avant && avant !== objId) libererRaccord(avant);
    var it = S.liste.filter(function(a){ return a.appId === id; })[0]; toast(msg || 'Anomalie ' + (it ? numLib(it) + ' ' : '') + 'placée sur le plan', msg ? 6000 : 2600);
  }
  /* raccords qui portent une anomalie du dossier placée sur le croquis : jamais retirés d'office */
  function gardesJ(){ var g = {}; (S.liste || []).forEach(function(a){ if (a.dossier && a.objId) g[a.objId] = true; }); return g; }
  /* raccord quitté par une anomalie (placée ailleurs, retirée du plan, supprimée) : s'il ne relie plus deux tracés et ne porte plus rien, il
     disparaît, comme après un glissé */
  function libererRaccord(id){
    var o = id && el(id); if (!o || o.k !== 'pt' || o.t !== 'jonction') return;
    var es = S.sel && el(S.sel.id), vs = es && es.k === 'ln' && S.sel.sommet != null ? es.v[S.sel.sommet] : null;
    var n = S.doc.el.length; nettoyerJonctions(S.doc, [id], gardesJ()); if (S.doc.el.length === n) return;
    if (S.sel && !el(S.sel.id)) S.sel = null;
    /* le point choisi reste le même sommet (un point aligné retiré avant lui décale les numéros) */
    if (S.sel && vs){ var ni = es.v.indexOf(vs); S.sel.sommet = ni >= 0 ? ni : null; }
    changement();
  }
  /* raccord quitté par un sommet du tracé l : gardé sur l si un branchement y finit et qu'il est encore sur l ; sinon, s'il ne relie plus deux
     tracés, il disparaît (tous : nettoyage de tout le croquis). Les tuyaux qui finissaient sur ce raccord et n'y sont plus raccordés à aucun
     autre tracé (collecteur, tracé qui le traverse) sont signalés ; l'extrémité d'un collecteur laissée libre ne l'est pas. Vrai si gardé */
  function quitterRaccord(l, jid, tous){
    var j = jid && el(jid);
    if (j && j.t === 'jonction' && garderRaccord(S.doc, l, jid)) return true;
    var fins = j && j.t === 'jonction' ? S.doc.el.filter(function(m){ return m.k === 'ln' && m !== l && m.t === 'tr' && m.v.length && (m.v[0].a === jid || m.v[m.v.length - 1].a === jid); }) : [];
    if (tous || jid) nettoyerJonctions(S.doc, tous ? null : [jid], gardesJ());
    var porte = S.doc.el.some(function(m){ return m.k === 'ln' && fins.indexOf(m) < 0 && m.v.some(function(v){ return v.a === jid; }); });
    if (fins.length && !porte) toast(fins.length > 1 ? 'Les tracés qui arrivaient à ce point n\'y sont plus raccordés : glissez leur extrémité pour les raccorder de nouveau.' : 'Le tracé qui arrivait à ce point n\'y est plus raccordé : glissez son extrémité pour le raccorder de nouveau.', 4500);
    return false;
  }
  /* « Retirer ce point » (ou touche Suppr) : le point aligné qui porte un branchement reste, sans pas d'annulation, en le disant
     (pointPorteur) ; un autre point retiré quitte son raccord (quitterRaccord) */
  function retirerSommet(e){
    if (pointPorteur(S.doc, e, S.sel.sommet)){ toast('Point gardé : un autre tracé y est raccordé. « Détacher » l\'en sépare.', 4000); return; }
    instantane();
    var i = S.sel.sommet, v = e.v[i], jq = v && v.a ? v.a : null;
    e.v.splice(i, 1); S.sel.sommet = null;
    quitterRaccord(e, jq, true);
    changement();
  }
  /* « Détacher » (fiche, menu de poignée) : le point choisi quitte l'objet ou le raccord qui le porte, il reste choisi */
  function detacherSommet(e){
    instantane(); var vd = e.v[S.sel.sommet]; vd.a = null; nettoyerJonctions(S.doc, null, gardesJ()); var nd = e.v.indexOf(vd); S.sel.sommet = nd >= 0 ? nd : null; changement();
  }
  function terminerGlisser(g){
    var c = g.cible; S.accrocheVue = null;
    if (!g.modifie){ S.undo.pop(); rendreRetablir(g); return; }
    /* disque de rotation (m154) : l'angle n'est écrit que s'il a changé ; revenu à celui du départ, p.a est rendu tel qu'il était (absent
       s'il l'était), le pas d'annulation est retiré et « Rétablir » retrouve ce qu'il tenait (rendreRetablir ; la barre est remise à jour) */
    if (c.k === 'tourner'){
      var et = el(c.id), a1 = g.angle ? g.angle.a : null;
      if (et && g.tour && (a1 === null || a1 === ((Math.round(g.tour.a) % 360) + 360) % 360)){
        if (g.tour.avait) et.p.a = g.tour.val; else delete et.p.a;
        S.undo.pop(); rendreRetablir(g); majBarre(); redessiner(); return;
      }
    }
    if (c.k === 'sommet' && attache(g.accroche) && estCanalisation(el(c.id).t)){
      var l = el(c.id), a = g.accroche;
      if (a.type === 'obj'){ l.v[c.i].a = a.id; }
      else { var j = jonctionSur(S.doc, a); if (j && j.id !== l.id){ l.v[c.i].a = j.id; l.v[c.i].x = j.x; l.v[c.i].y = j.y; } }
      dedoublonner(l);
    }
    /* un sommet qui a quitté un raccord : ce raccord, s'il ne relie plus deux tracés, disparaît (comme avec « Détacher ») ; le point choisi reste le sommet glissé */
    if (c.k === 'sommet'){
      if (g.quitte) quitterRaccord(el(c.id), g.quitte);
      var ls = el(c.id), ni = ls && g.sommet ? ls.v.indexOf(g.sommet) : -1; if (S.sel && S.sel.sommet != null) S.sel.sommet = ni >= 0 ? ni : null;
    }
    if (c.k === 'objet' && el(c.id) && el(c.id).t !== 'zone'){
      /* objet lâché sur une extrémité libre de tronçon : il s'y attache. Seuls les sommets comptent, jusqu'au bord de son symbole (16 px au
         moins) : les tracés qu'il porte suivent le doigt, et ni le tracé qui passe sous lui, ni un objet voisin, ni un coude plus proche ne
         sont des cibles. Une zone suspecte, annotation, ne s'attache à rien */
      var e = el(c.id), s = S.vue.ecran(e.x, e.y), ze = S.zones.filter(function(z){ return z.type === 'pt' && !z.zone && z.id === e.id; })[0];
      var aa = accroche(s.x, s.y, {saufObj: e.id, sansObj: true, sansSeg: true, bouts: e.id, rayonSom: Math.max(16, ze ? ze.r : 0)});
      /* … pas celle d'un tracé déjà lié à l'objet (son tuyau, le collecteur où il est posé) : il se refermerait sur lui */
      if (aa.type === 'som' && !aa.a){ var l2 = el(aa.ligne); if (l2 && (aa.i === 0 || aa.i === l2.v.length - 1) && !l2.v.some(function(w){ return w.a === e.id; })) l2.v[aa.i].a = e.id; }
    }
    changement();
  }
  /* objet ponctuel déplacé en (x, y) (« Placer sur le plan » de la boîte en limite, déplacement par cotes) : seuls o.x et o.y changent, les
     bouts de tracé attachés suivent (synchroSommets, dans changement) ; un seul pas d'annulation ; ni accroche ni raccord, contrairement au
     glissé. Rend false si rien ne bouge. */
  function deplacerObjet(id, x, y){
    var o = el(id);
    if (!o || o.k !== 'pt' || typeof x !== 'number' || typeof y !== 'number' || !isFinite(x) || !isFinite(y)) return false;
    if (Math.hypot(x - o.x, y - o.y) <= GEO_EPS) return false;
    instantane();
    o.x = x; o.y = y;
    changement(); rendreVisible(o.id);
    return true;
  }

  /* --- toucher bref : selon l'outil --- */
  /* toucher sur le plan : comme le clic qu'il ne produit plus, il ramène le focus sur l'éditeur (champ de saisie quitté, saisie enregistrée,
     clavier fermé ; bouton du panneau qui ne reste pas actif pour la touche Entrée). Une fiche qu'il ouvre (pose, choix) est gardée contre
     le second toucher d'un double toucher (majPanneau) ; si la vue a glissé pour la montrer, le plan l'est aussi, et la garde d'une pose ou
     d'un choix (S.dernierePose) note la vue d'après ce glissement : un toucher répété au même endroit de l'écran choisit encore l'objet */
  /* tAppui : heure de l'appui d'un toucher qui roule (glissé court), dont le lever arrive plus tard que celui d'un toucher net */
  function tap(x, y, tAppui, cibleRoule){
    var ae = document.activeElement; if (ae !== R && (!ae || ae === document.body || R.contains(ae))) try { R.focus({preventScroll: true}); } catch(e){}
    var t0 = Date.now(), v0 = cleVue(), r = tapPlan(x, y, tAppui, cibleRoule), gf = S.gardeFiche;
    if (gf && gf.t >= t0 && cleVue() !== v0) gf.glisse = true;
    if (S.dernierTap) S.dernierTap.vue = cleVue();
    if (S.dernierePose && S.dernierePose.t >= t0) S.dernierePose.vue = cleVue();
    return r;
  }
  /* vue du plan après un toucher : un double toucher suppose qu'elle n'a pas bougé entre les deux touchers */
  function cleVue(){ return [S.vue.cx, S.vue.cy, S.vue.s, S.vue.rot || 0].join(','); }
  /* cibleRoule : ce que désigne un toucher qui roule quand ce n'est pas ce qui est sous le doigt levé (Relier : départ resté sur un objet et son
     propre tracé, ou glissé court qui ne vise pas l'arrivée) */
  function tapPlan(x, y, tAppui, cibleRoule){
    protegerPanneau();
    /* tq : heure du toucher pour ses fenêtres (double toucher, gardes) ; l'appui pour un toucher qui roule */
    var now = Date.now(), tq = Math.min(now, tAppui || now), double = S.dernierTap && tq - S.dernierTap.t < 380 && Math.hypot(x - S.dernierTap.x, y - S.dernierTap.y) < 24 && S.dernierTap.vue === cleVue();
    S.dernierTap = {t: now, x: x, y: y};
    /* second toucher d'un double toucher : sur un bouton qui vient de disparaître (fiche fermée, palette), ou après une pose ou un choix qui a
       fait glisser la vue pour montrer la fiche ; ignoré une fois, avec l'explication */
    var ch = S.clicHors, gf = S.gardeFiche;
    if (ch && tq - ch.t < 600 && Math.hypot(x - ch.x, y - ch.y) < 48){ S.clicHors = null; toast('Le bouton touché vient de disparaître : touchez de nouveau le plan pour y dessiner.', 3500); return; }
    if (gf && gf.glisse && tq - gf.t < 600 && Math.hypot(x - gf.tx, y - gf.ty) < 48){ S.gardeFiche = null;
      /* outil d'objet : la garde du double toucher repart de ce toucher ignoré (comme choisirPose), le suivant aussitôt choisit encore l'objet */
      var dpg = S.dernierePose; if (S.outil.k === 'pt' && dpg && el(dpg.id)) S.dernierePose = {t: Date.now(), x: x, y: y, id: dpg.id, vue: cleVue()};
      toast('Le plan vient de glisser pour montrer la fiche : touchez-le de nouveau.', 3500); return; }
    var o = S.outil;
    /* pose par cotes (m101) : le toucher choisit la ligne de référence, puis l'endroit ; rien d'autre */
    if (S.cotes){ tapCotes(x, y); return; }
    if (S.aligner){ var w = S.vue.monde(x, y); S.aligner.push(w); if (S.aligner.length === 2){ var a = S.aligner[0], b = S.aligner[1]; S.aligner = null; if (Math.hypot(b.x - a.x, b.y - a.y) > 1e-6){ instantane(); var ang = Math.atan2(b.y - a.y, b.x - a.x), r0 = S.doc.rot || 0; while (ang > Math.PI / 2) ang -= Math.PI; while (ang <= -Math.PI / 2) ang += Math.PI; S.doc.rot = ang; S.vue.rot = ang; replacerTraces(r0); changement(); toast('Plan orienté selon la voie'); } majAide(); } else { majAide(); redessiner(); } return; }
    if (S.placer){
      var zp = toucher(x, y), cible = zp ? (zp.type === 'bulle' ? zp.objId : zp.id) : null, ep = cible && el(cible);
      if (!ep || ep.k === 'tx' || (ep.k === 'ln' && ep.t !== 'tr')){ toast('Touchez un objet ou un tronçon du croquis'); return; }
      placerRec(S.placer, ep.id); return;
    }
    /* mode « Réunir » (m135 ; D7) : le toucher choisit ou retire un appareil ; rien d'autre */
    if (S.reunir){ tapReunir(x, y, double); return; }
    if (o.k === 'main'){
      var z = toucher(x, y);
      if (!z){ if (S.sel){ S.sel = null; majPanneau(); redessiner(); } return; }
      if (z.type === 'bulle'){ selectionner(z.objId); return; }
      /* tracés superposés (remplaçant « Projet » posé sur le tuyau « À supprimer ») : sans l'un d'eux choisi, sa fiche ouverte, le toucher
         choisit celui du plan affiché (tracesSous) ; l'un d'eux choisi, il garde ses points et le second toucher d'un double toucher, et
         toucher de nouveau les mêmes tracés ailleurs passe au suivant */
      var sup = z.type === 'ln' ? tracesSous(x, y).map(function(q){ return q.id; }) : [];
      if (sup.length > 1){
        var ks = S.sel && S.panneau === 'fiche' ? sup.indexOf(S.sel.id) : -1;
        var surPt = ks >= 0 && lignePts(el(S.sel.id), idx()).some(function(q){ var sq = S.vue.ecran(q.x, q.y); return Math.hypot(x - sq.x, y - sq.y) <= 18; });
        z = {type: 'ln', id: ks < 0 ? sup[0] : surPt || double ? S.sel.id : sup[(ks + 1) % sup.length]};
      }
      if (z.type === 'ln' && S.sel && S.sel.id === z.id){
        var e = el(z.id), P = lignePts(e, idx()).map(function(p){ return S.vue.ecran(p.x, p.y); });
        for (var i = 0; i < P.length; i++) if (Math.hypot(x - P[i].x, y - P[i].y) <= 18){ S.sel.sommet = S.sel.sommet === i ? null : i; majPanneau(); redessiner(); return; }
        /* doigt ou stylet sur le tracé déjà choisi, hors de ses poignées (m110) : bulle « + point », ouverte après le choix (la vue a pu
           glisser pour montrer la fiche) ; pas au second toucher d'un double toucher */
        var bpt = (S.dernierPointeur === 'touch' || S.dernierPointeur === 'pen') && !double && !cibleGlisser(x, y) ? piedBulle(e, P, x, y) : null;
      }
      selectionner(z.id); if (bpt) ouvrirBullePoint(bpt); return;
    }
    if (o.k === 'pt'){
      var z2 = toucher(x, y), zs = null, ds = Infinity, zz = null, dz = Infinity;
      /* objet choisi au toucher ; un second toucher aussitôt, juste à côté, le choisit encore (garde du double toucher, comme après une pose) */
      var choisirPose = function(id){ S.dernierePose = {t: Date.now(), x: x, y: y, id: id, vue: cleVue()}; selectionner(id); };
      /* le symbole sous le doigt (à 4 px près), même recouvert par une bulle d'anomalie ou une étiquette : toucher un objet le choisit */
      S.zones.forEach(function(z){ if (z.type !== 'pt' || z.zone) return; var d = Math.hypot(x - z.x, y - z.y); if (d <= z.r + 4 && d < ds){ ds = d; zs = z; } });
      if (zs){ choisirPose(zs.id); return; }
      /* outil Zone suspecte : toucher dans une zone la choisit (les zones ne s'empilent pas) ; les autres outils posent leur objet dedans */
      if (o.t === 'zone') S.zones.forEach(function(z){ if (z.type !== 'pt' || !z.zone) return; var d = Math.hypot(x - z.x, y - z.y); if (d <= z.r && d < dz){ dz = d; zz = z; } });
      if (zz){ choisirPose(zz.id); return; }
      /* une bulle d'anomalie touchée : son objet, comme avec Choisir */
      if (z2 && z2.type === 'bulle' && el(z2.objId)){ choisirPose(z2.objId); return; }
      /* second toucher d'un double toucher, ou toucher répété aussitôt, là où le doigt vient de poser un objet que l'accroche a déplacé (bout
         d'un tuyau, point d'un tracé), une zone suspecte, ou de choisir un objet : il choisit cet objet, sans en poser un second ; la garde
         repart de ce toucher (triple toucher) */
      var dp = S.dernierePose;
      if (dp && tq - dp.t < 700 && Math.hypot(x - dp.x, y - dp.y) < 24 && dp.vue === cleVue() && el(dp.id)){ choisirPose(dp.id); return; }
      poserObjet(o.t, x, y, o.modele); return;
    }
    if (o.k === 'tx'){ poserTexte(x, y); return; }
    if (o.k === 'ln'){
      var b2 = S.brouillon, rel = !!OUTILS_LN[o.id].relier;
      if (rel && S.relier){ relierToucher(x, y, double, cibleRoule); return; }
      /* juste après une fin automatique, un nouveau toucher sur le même objet est l'habitude « toucher à nouveau pour terminer » : ignoré une fois, avec l'explication ;
         un toucher sur un autre objet agit, sauf si la vue a glissé (fiche ouverte) au point d'amener un autre objet à l'endroit du premier toucher */
      if (!b2 && S.finAuto && tq - S.finAuto.t < 1000){
        var fa = S.finAuto, R0 = fa.r || 48, ao = accroche(x, y, {}), a0 = accroche(fa.tx, fa.ty, {}), glisse = !!(a0 && a0.type === 'obj' && a0.id !== fa.id);
        /* ramené dans la vue d'avant le glissement, le toucher visait-il l'objet de fin ? c'est l'habitude, même si un voisin est maintenant tout près */
        var av = fa.gx || fa.gy ? accroche(x + fa.gx, y + fa.gy, {}) : null, visait = !!(av && av.type === 'obj' && av.id === fa.id);
        /* un autre objet n'est visé que si le doigt est sur son symbole, ou nettement plus près de son bord (6 px de marge) que du toucher de
           fin et de l'objet de fin (avant et après le glissement) : vu de loin, le second toucher d'habitude tombe vite dans la zone d'un voisin */
        var zao = ao && ao.type === 'obj' ? zonePt(ao.id) : null, dao = zao ? Math.max(0, Math.hypot(x - zao.x, y - zao.y) - zao.r) : Infinity;
        var dfa = Math.min(Math.hypot(x - fa.tx, y - fa.ty), Math.hypot(x - fa.x, y - fa.y), Math.hypot(x - fa.x - (fa.gx || 0), y - fa.y - (fa.gy || 0)));
        /* symboles qui se chevauchent (plan vu de loin) : le doigt sur le symbole de l'objet de fin, c'est lui, même si un voisin est plus près */
        var zfa = fa.id ? zonePt(fa.id) : null, surFin = !!zfa && (Math.hypot(x - zfa.x, y - zfa.y) <= zfa.r || Math.hypot(x - fa.x, y - fa.y) <= zfa.r);
        var autre = !glisse && !visait && !surFin && !!(ao && ao.type === 'obj' && ao.id !== fa.id) && (dao <= 4 || dao + 6 < dfa);
        var pres = !autre && (Math.hypot(x - fa.tx, y - fa.ty) < R0 || Math.hypot(x - fa.x, y - fa.y) < R0);
        if (pres || surFin || (ao && ao.type === 'obj' && !!fa.id && ao.id === fa.id)){ S.finAuto = null; toast(msgFin(fa), 3500); return; }
      }
      if (rel){ relierToucher(x, y, double, cibleRoule); return; }
      /* ce que vise un toucher près du dernier point : le point lui-même (même objet, ou même point d'un tracé à 24 px), un autre objet ou un
         autre tracé (visé si le doigt est sur le symbole de l'objet, ou en est nettement plus près que du dernier point : 6 px de marge, depuis
         le bord du symbole), ou un point libre. La distance au dernier point se mesure aussi depuis l'endroit où le doigt l'a posé (le plus
         court des deux). Le point lui-même, ou tout près (18 px, ou second toucher d'un double toucher), c'est le geste habituel : au départ,
         second toucher ignoré, en le disant, ou abandon du tronçon ; ensuite, fin du tracé. Un autre objet ou un autre tracé visé : le point
         suivant (plan vu de loin : toucher rapide sur un voisin) */
      var at = pointTrace(x, y);
      if (b2 && b2.pts.length){
        var pl = b2.pts[b2.pts.length - 1], sp = pl.snap, un = b2.pts.length === 1, last = S.vue.ecran(pl.x, pl.y), dl = Math.hypot(x - last.x, y - last.y);
        if (pl.doigt){ var ed = S.vue.ecran(pl.doigt.x, pl.doigt.y); dl = Math.min(dl, Math.hypot(x - ed.x, y - ed.y)); }
        var sa = S.vue.ecran(at.x, at.y), ds = Math.hypot(x - sa.x, y - sa.y);
        var lui = at.type === 'obj' ? !!(sp && sp.type === 'obj' && sp.id === at.id) : attache(at) && !!(sp && sp.type !== 'obj' && memeCible(at, sp, 24));
        /* symboles qui se chevauchent (plan vu de loin) : le doigt sur le symbole de l'objet du dernier point, c'est lui, même si un voisin est plus près */
        if (!lui && at.type === 'obj' && sp && sp.type === 'obj'){ var zs = zonePt(sp.id); if (zs && Math.hypot(x - zs.x, y - zs.y) <= zs.r) lui = true; }
        /* un objet et ses propres tracés (son tuyau, le collecteur où il est posé) sont une seule cible : le toucher sur le tracé propre de l'objet
           du dernier point, dans la zone d'accroche de l'objet, ou sur un objet posé sur le tracé du dernier point, tout près, c'est le geste habituel */
        if (!lui && sp && sp.type === 'obj' && attache(at) && at.type !== 'obj' && tracePropre(at, sp.id, x, y)) lui = true;
        if (!lui && sp && sp.type !== 'obj' && at.type === 'obj' && dl <= 24 && objetSurTrace(at.id, sp.ligne)) lui = true;
        /* le point d'un tracé (départ d'une prolongation, ou sur un collecteur) s'accroche avant un tracé voisin tout proche : un toucher à
           l'écart de ce point, nettement plus près d'un autre tracé, vise cet autre tracé */
        if (lui && at.type !== 'obj' && ds > 8 && sp && sp.type !== 'obj'){
          var a3 = accroche(x, y, {col: OUTILS_LN[S.outil.id].t === 'col', saufLigne: at.ligne}), s3 = S.vue.ecran(a3.x, a3.y), d3 = Math.hypot(x - s3.x, y - s3.y);
          if (attache(a3) && d3 + 6 < dl){ at = a3; ds = d3; lui = false; }
        }
        var zo = at.type === 'obj' ? zonePt(at.id) : null, dv = zo ? Math.max(0, Math.hypot(x - zo.x, y - zo.y) - zo.r) : ds;
        var autre = !lui && attache(at) && ((!!zo && dv <= 4) || dv + 6 < dl);
        /* un objet non visé ne cache pas le tracé sous le doigt (collecteur, à côté d'un raccord ou d'un regard) : visé s'il est nettement plus près que le dernier point */
        if (!lui && !autre && at.type === 'obj'){
          var a4 = accroche(x, y, {col: OUTILS_LN[S.outil.id].t === 'col', sansObj: true}), s4 = S.vue.ecran(a4.x, a4.y), d4 = Math.hypot(x - s4.x, y - s4.y);
          if (attache(a4) && d4 + 6 < dl){ if (cibleDepart(a4, sp, x, y)) lui = true; else { at = a4; ds = d4; autre = true; } }
        }
        var habituel = lui || (!autre && (dl <= 18 || (double && (!un || attache(at)))));
        /* au départ, hors du geste habituel, un point sur le tracé de départ (même collecteur, même tuyau, ou tracé qui porte l'objet de départ),
           ou un objet que porte ce tracé, est refusé. Les messages nomment le drain (m124) */
        var nomG = nomGeste(OUTILS_LN[o.id]);
        if (un && !habituel && attache(at) && sp && memeTrace(at, sp)){ S.dernierTap = null; toast(at.type === 'obj' && sp.type === 'obj' ? msgRelies(at, sp, 'touchez le point suivant ailleurs.') : 'Le ' + nomG.toLowerCase() + ' suivrait le tracé de départ : touchez son point suivant ailleurs.', 3500); return; }
        /* ensuite, un tuyau prolongé ne revient pas sur lui-même (un point de son tracé, ou un objet qu'il porte) : il se refermerait en boucle */
        if (!un && !habituel && b2.prolonge && attache(at) && surProlonge(at, b2.prolonge.id)){ S.dernierTap = null; toast('Le ' + nomG.toLowerCase() + ' reviendrait sur le tuyau qu\'il prolonge : touchez son point suivant ailleurs.', 3500); return; }
        if (habituel){
          if (un){
            var escT = OUTILS_LN[o.id].t === 'esc'; S.dernierTap = null;
            if (double){ toast(escT ? 'Départ de l\'escalier posé : touchez la fin.' : 'Départ du ' + nomG.toLowerCase() + ' posé : touchez le point suivant.', 2500); return; }
            annulerTrace(); toast(escT ? 'Escalier abandonné' : nomG + ' abandonné'); return;
          }
          /* fin par le geste habituel : comme après une fin automatique, le second toucher qui suit (double toucher) ne prolonge pas le tronçon fini */
          terminerGarde(sp || pl, {x: x, y: y}); return;
        }
      }
      ajouterPointTrace(at, {x: x, y: y});
    }
  }
  /* deux accroches sur un même tracé, à toute distance : deux points de ce tracé (collecteur, tronçon), un point de ce tracé et un objet posé
     sur lui, ou deux objets posés sur lui. Deux objets posés sur un tuyau entre lesquels il porte un autre objet (fosse, regard, boîte…, pas
     un raccord) ne le suivent pas : le nouveau tuyau le contourne (by-pass). Pour deux objets, seul compte un tuyau du plan de l'outil
     (dansPlanOutil) ; un collecteur compte toujours */
  function memeTrace(a, b){
    if (a.type !== 'obj' && b.type !== 'obj') return !!a.ligne && a.ligne === b.ligne;
    if (a.type === 'obj' && b.type === 'obj') return a.id !== b.id && S.doc.el.some(function(l){
      if (l.k !== 'ln' || (l.t !== 'col' && !dansPlanOutil(l))) return false;
      var ia = sommetObjet(l, a.id), ib = sommetObjet(l, b.id); return ia >= 0 && ib >= 0 && !contourne(l, ia, ib);
    });
    var o = a.type === 'obj' ? a : b, t = a.type === 'obj' ? b : a;
    return attache(t) && objetSurTrace(o.id, t.ligne);
  }
  /* sommet du tracé l posé sur l'objet id (-1 s'il n'y en a pas) */
  function sommetObjet(l, id){ for (var i = 0; i < l.v.length; i++) if (l.v[i].a === id) return i; return -1; }
  /* entre les sommets i et j (exclus) du tuyau l, un objet que le nouveau tuyau contournerait (fosse, regard, boîte…, pas un raccord) ? */
  function contourne(l, i, j){
    if (l.t !== 'tr') return false;
    for (var k = Math.min(i, j) + 1; k < Math.max(i, j); k++){ var o = l.v[k] && l.v[k].a ? el(l.v[k].a) : null; if (o && o.k === 'pt' && o.t !== 'jonction') return true; }
    return false;
  }
  /* le tuyau l est-il sur le plan du tracé que dessine l'outil ? l'outil Projet dessine sur l'avant-projet (tout sauf « À supprimer ») ; les
     autres dessinent l'existant (ni projeté ni « À supprimer » : le remplaçant se dessine avant ou après le changement de statut) */
  function dansPlanOutil(l){
    var st = l.p && l.p.st;
    return (OUTILS_LN[S.outil.id] || {}).st === 'projet' ? st !== 'supprimer' : st !== 'projet' && st !== 'supprimer';
  }
  /* refus entre deux objets déjà reliés ; avec l'outil Projet, par un tuyau existant : le passer « À supprimer » pour dessiner son remplaçant */
  function msgRelies(a, b, suite){
    var vif = (OUTILS_LN[S.outil.id] || {}).st === 'projet' && S.doc.el.some(function(l){ var st = l.p && l.p.st; return l.k === 'ln' && l.t === 'tr' && st !== 'projet' && st !== 'supprimer' && sommetObjet(l, a.id) >= 0 && sommetObjet(l, b.id) >= 0; });
    return vif ? 'Ces deux objets sont déjà reliés par un tuyau existant : passez-le en « À supprimer » pour dessiner son remplaçant.' : 'Ces deux objets sont déjà reliés par un tracé : ' + suite;
  }
  /* deux accroches désignent-elles la même chose : le même objet, ou deux points d'un même tracé à moins de tol px (12 par défaut) ? */
  function memeCible(a, b, tol){
    if (a.type === 'obj' || b.type === 'obj') return a.type === b.type && a.id === b.id;
    var sa = S.vue.ecran(a.x, a.y), sb = S.vue.ecran(b.x, b.y);
    return !!a.ligne && a.ligne === b.ligne && Math.hypot(sa.x - sb.x, sa.y - sb.y) <= (tol || 12);
  }
  /* fermeture d'un contour de « Complément du fond » (m139) : le point (x, y) de l'écran à 14 px au plus (rayon du coin) du point q du
     plan est q, exactement ; lignesRef tient alors le trait pour fermé (GEO_EPS). Rend null sinon */
  function surPremier(q, x, y){ var s = S.vue.ecran(q.x, q.y); return Math.hypot(x - s.x, y - s.y) <= 14 ? {x: q.x, y: q.y, type: 'coin', aide: true} : null; }
  /* Point de tracé selon l'outil : les traits de complément suivent le bâti, les tronçons s'accrochent au réseau */
  function pointTrace(x, y){
    var oo = OUTILS_LN[S.outil.id], b = S.brouillon, prec = b && b.pts.length ? b.pts[b.pts.length - 1] : null, f0;
    /* complément du fond, trois points posés ou plus : revenir sur le premier ferme le contour, avant toute autre accroche et même aimant
       coupé, comme l'accroche au réseau (m139 ; pas l'escalier, qui n'a que deux points) */
    if (oo.t === 'lim' && b && b.outil === S.outil.id && b.pts.length >= 3 && (f0 = surPremier(b.pts[0], x, y))) return f0;
    /* complément du fond et escalier : accroche au coin et à la façade, nouveaux accrochages cochés (m112, m113), redressement depuis le point
       précédent ; jamais d'attache. Tronçon : le réseau d'abord, puis les seuls nouveaux accrochages cochés (saisie), puis le redressement */
    return estComplement(oo.t) ? accrocheLibre(x, y, {prec: prec}) : accroche(x, y, {prec: prec, col: oo.t === 'col', saisie: true});
  }
  /* escalier en cours : son départ est posé, sa fin est attendue */
  function attendFinEscalier(){ var b = S.brouillon, oo = b && OUTILS_LN[b.outil]; return !!oo && oo.t === 'esc' && b.pts.length === 1; }
  /* point a (rendu par une accroche) posé sur le bâti, pour le sens de la montée d'un escalier (décision D7) : coin ou façade, du bâti ou
     d'un trait de complément ; ou point calé au milieu d'un côté ou au pied d'une perpendiculaire (m112) sur l'un d'eux ; ou intersection
     (m113) qui tombe sur l'un d'eux (a.sur : côtés sur lesquels elle tombe), pas celle de deux prolongements. Un point posé sur une limite
     de parcelle ne l'est pas, ni un point sur le prolongement d'un côté */
  function surLeBati(a){
    return !!a && !!a.aide && (a.type === 'coin' || a.type === 'facade' || ((a.type === 'milieu' || a.type === 'perp') && !!a.arete && a.arete[7] !== 'limite')
      || (a.type === 'inter' && Array.isArray(a.sur) && a.sur.some(function(s){ return !!s && s[7] !== 'limite'; })));
  }
  /* aide d'un point du brouillon pour VC.geo.escalierDefauts : « facade » s'il est posé sur le bâti (q.surBati), sinon son aide */
  function aideEscalier(q){ return q.surBati ? 'facade' : q.aide; }
  /* contour fantôme de l'escalier en cours : du départ au point visé par le glissé en cours (S.apercu), sinon par la souris qui survole le
     plan hors de tout geste (S.survol ; pas quand un doigt ou un stylet a appuyé depuis le dernier survol, S.survolPerime : entre deux
     touchers, seul le départ est marqué ; sur un appareil à écran tactile et souris, la souris qui bouge ensuite montre de nouveau le contour).
     Valeurs par défaut de VC.geo.escalierDefauts, avec les données d'un départ posé par cotes (b.cotes, m108) : le contour montre le côté
     qui sera créé ; les lignes du bâti affiché sont relues quand le fond change (clé de aretesFond), les traits de complément à chaque
     appel, par refsEscalier comme à la pose (m139 : le croquis peut changer pendant le tracé, par la fiche ouverte depuis Contrôles).
     Rend les quatre coins, ou null */
  function fantomeEscalier(){
    if (!attendFinEscalier()) return null;
    var b = S.brouillon, d0 = b.pts[0], fe = null, A, pe, G;
    if (S.apercu && S.apercu.a) fe = S.apercu.a;
    else if (!S.geste && S.survol && !S.survolPerime && S.outil.k === 'ln' && S.outil.id === b.outil) fe = pointTrace(S.survol.x, S.survol.y);
    if (!fe) return null;
    A = aretesFond(); if (!b.bati || b.bati.cle !== A.cle) b.bati = {cle: A.cle, L: refsCotes(['bati'])};
    pe = escalierDefauts(d0, fe, refsEscalier(b.bati.L), aideEscalier(d0), surLeBati(fe) ? 'facade' : fe.aide ? fe.type : null, b.cotes);
    G = pe ? escalier(d0, fe, pe.larg, pe.n, pe.cote, pe.monte) : null;
    return G ? G.contour : null;
  }
  /* src : point de l'écran qui a posé ce point (toucher, ou fin du glissé) */
  function ajouterPointTrace(a2, src){
    var oo = OUTILS_LN[S.outil.id], b2 = S.brouillon, at = attache(a2) && !estComplement(oo.t);
    if (!b2){
      S.brouillon = b2 = {outil: S.outil.id, pts: []};
      /* prolongation : extrémité libre d'un tuyau du statut que dessine l'outil (existant, présumé, projet), d'un réseau qu'il ne contredit
         pas (Tronçon, ou Tronçon EU sur un tuyau EU) et du même drain (m124 : aucun, collecte ou infiltration) ; sinon le nouveau tuyau part
         d'un raccord posé sur cette extrémité et garde ce que l'outil indique (tuyau projeté au bout d'un tuyau existant, branche « Tronçon
         EP » au bout du tuyau « Tronçon EU » d'un WC, drain au bout d'un Tronçon EP) */
      if (a2.type === 'som' && !a2.a && oo.t === 'tr'){ var l0 = el(a2.ligne); if (l0 && l0.t === 'tr' && (a2.i === 0 || a2.i === l0.v.length - 1) && ((l0.p && l0.p.st) || 'existant') === ((oo.p && oo.p.st) || 'existant') && (!(oo.p && oo.p.res) || oo.p.res === (l0.p && l0.p.res)) && sorteDrain(oo.p && oo.p.drain) === drainDe(l0)) b2.prolonge = {id: l0.id, debut: a2.i === 0}; }
    }
    /* doigt : là où le doigt a posé le point (le point lui-même peut avoir été redressé ou accroché plus loin) ; surBati : posé sur le bâti,
       pour le sens d'un escalier (surLeBati). Ces champs restent dans le brouillon : seules les coordonnées vont dans le croquis */
    b2.pts.push({x: a2.x, y: a2.y, snap: at ? a2 : null, aide: a2.aide ? a2.type : null, surBati: surLeBati(a2), doigt: src ? S.vue.monde(src.x, src.y) : null});
    S.sel = null;
    if (a2.aide) montrerAide(a2);
    /* un tronçon qui touche un objet ou un autre tracé est terminé ; le second toucher d'un double toucher (habitude « toucher à nouveau pour terminer ») ne commence pas de nouveau tracé */
    if (at && b2.pts.length >= 2 && oo.t === 'tr' && aideOn('finir')){ terminerGarde(a2, src); return; }
    /* escalier : deux sommets, jamais plus ; il est terminé au second point, avec la garde du second toucher d'habitude, puis sa fiche s'ouvre */
    if (oo.t === 'esc' && b2.pts.length >= 2){ terminerGarde(a2, src); return; }
    majAide(); majPanneau(); redessiner();
  }
  /* fin d'un tronçon par un toucher (fin automatique, ou geste habituel sur le dernier point) : le second toucher d'habitude qui suit est ignoré
     une fois (S.finAuto). Fin sur un tracé : le raccord créé tient lieu d'objet ; glissement de la vue (fiche ouverte) mesuré à l'écran */
  function terminerGarde(a2, src){
    var sf = S.vue.ecran(a2.x, a2.y), dt = src || {x: sf.x, y: sf.y}, zf = a2.type === 'obj' ? zonePt(a2.id) : null;
    S.finAuto = {t: Date.now(), x: sf.x, y: sf.y, tx: dt.x, ty: dt.y, id: a2.type === 'obj' ? a2.id : null, r: Math.max(48, zf ? Math.max(zf.r, 10) + 12 : 0)}; terminerTrace(true);
    var fa = S.finAuto, lf = fa && S.sel && el(S.sel.id);
    if (fa && !(lf && lf.k === 'ln' && lf.v.length)){ S.finAuto = null; fa = null; }
    if (fa){
      fa.ligne = lf.id; fa.lt = lf.t; fa.lp = lf.p;
      if (!fa.id){ var v0 = lf.v[0], v1 = lf.v[lf.v.length - 1], vf = Math.hypot(v0.x - a2.x, v0.y - a2.y) < Math.hypot(v1.x - a2.x, v1.y - a2.y) ? v0 : v1; if (vf.a) fa.id = vf.a; }
      var sf2 = S.vue.ecran(a2.x, a2.y); fa.gx = sf2.x - sf.x; fa.gy = sf2.y - sf.y;
    }
  }
  /* nom du tracé en cours dans les messages du geste (départ, abandon, tracé refusé) : « Drain » ou « Drain d'infiltration » avec les
     outils de drain (m124) ; « Tronçon » avec les autres outils, comme avant */
  function nomGeste(oo){ return oo && oo.t === 'tr' && sorteDrain(oo.p && oo.p.drain) ? nomTrace(oo.t, oo.p) : 'Tronçon'; }
  function msgFin(fa){
    var t = fa && fa.lt, quoi = nomTrace(t, fa && fa.lp);
    if (fa && fa.id) return quoi + ' déjà terminé sur cet objet. Pour en partir, touchez-le de nouveau, ou glissez depuis lui.';
    return quoi + ' déjà terminé.' + (t === 'col' || estComplement(t) ? '' : ' Pour le prolonger, touchez de nouveau son extrémité.');
  }
  /* même explication pour un toucher ignoré sur la fiche ou une barre qui vient de se placer sous le doigt après la fin : l'objet ou
     l'extrémité de fin est dessous, il faut fermer la fiche pour les toucher */
  function msgFinSous(fa, fiche, bouton){
    var t = fa && fa.lt, quoi = nomTrace(t, fa && fa.lp), deb = quoi + ' déjà terminé' + (fa && fa.id ? ' sur cet objet' : '') + ' : ';
    var suite = fa && fa.id ? ' ; pour partir de l\'objet, fermez la fiche puis touchez-le.' : t === 'col' || estComplement(t) ? '.' : ' ; pour le prolonger, fermez la fiche puis touchez son extrémité.';
    if (!fiche) return deb + (bouton ? 'ce bouton vient de se placer sous le doigt (fiche ouverte), touchez-le de nouveau pour vous en servir.' : 'cette barre vient de se placer sous le doigt (fiche ouverte)' + suite);
    return deb + 'sa fiche vient de s\'ouvrir sous le doigt, touchez-la de nouveau pour la modifier' + suite;
  }
  /* juste après la fin d'un tronçon, le toucher d'habitude qui roule un peu sous le doigt devient un glissé resté sur l'objet de fin (ou sur
     le tronçon fini) : ce n'est pas un départ, il est ignoré avec l'explication */
  function habitudeGlisse(g){
    var fa = S.finAuto, b = S.brouillon;
    if (!g.cree || !fa || Date.now() - fa.t > 1500 || !b || b.pts.length !== 1) return false;
    var s0 = b.pts[0].snap, R0 = fa.r || 48, pres = Math.hypot(g.x0 - fa.tx, g.y0 - fa.ty) < R0 || Math.hypot(g.x0 - fa.x, g.y0 - fa.y) < R0;
    /* départ sur l'objet de fin, sur le tracé fini ou un tracé qui porte l'objet de fin (collecteur du raccord de fin, sortie du regard de fin),
       ou départ libre (trait du complément du fond, extrémité libre), près de la fin */
    if (!(s0 ? (s0.type === 'obj' ? s0.id === fa.id : pres && ((!!fa.ligne && s0.ligne === fa.ligne) || (!!fa.id && objetSurTrace(fa.id, s0.ligne)))) : pres)) return false;
    S.brouillon = null; S.finAuto = null; majAide(); redessiner();
    toast(msgFin(fa), 3500); return true;
  }
  /* Tracé au glissé : le doigt tire le segment depuis le dernier point (ou depuis l'appui) */
  /* juste après une fin, le doigt posé sur le symbole de l'objet de fin (ou là où il était avant le glissement de la vue), c'est lui, même si
     le centre d'un voisin est plus près (symboles qui se chevauchent, plan vu de loin), comme pour un toucher */
  function surObjetFin(a, x, y){
    var fa = S.finAuto, z = fa && fa.id && Date.now() - fa.t <= 1500 ? zonePt(fa.id) : null, o = z && el(fa.id);
    if (!o || (a.type === 'obj' && a.id === o.id) || !(Math.hypot(x - z.x, y - z.y) <= z.r || Math.hypot(x - fa.x, y - fa.y) <= z.r)) return a;
    return {type: 'obj', id: o.id, x: o.x, y: o.y};
  }
  /* juste après une fin dont la fiche a fait glisser la vue : le doigt posé près du premier toucher ou de l'objet de fin d'avant le glissement,
     hors du symbole actuel de l'objet de fin, c'est le second toucher d'habitude (ce qui est maintenant sous le doigt y a glissé) */
  function apresGlissement(x, y, t){
    var fa = S.finAuto; if (!fa || !(fa.gx || fa.gy) || t - fa.t > 1500) return false;
    var z = fa.id ? zonePt(fa.id) : null, R0 = fa.r || 48;
    if (z && Math.hypot(x - z.x, y - z.y) <= z.r) return false;
    return Math.hypot(x - fa.tx, y - fa.ty) < R0 || Math.hypot(x - fa.x, y - fa.y) < R0;
  }
  /* Relier, juste après une liaison : un glissé court parti de l'objet d'arrivée est le toucher d'habitude qui roule, ignoré une fois avec
     l'explication (comme avec l'outil Tronçon), sauf s'il finit nettement sur une autre cible : doigt sur son symbole, ou nettement plus près
     d'elle, à plus de 6 px du symbole de l'arrivée, et visée comme le point suivant d'un tronçon (viseeRelier) ; jamais la liaison faite, un
     tracé qui porte l'arrivée ni un objet posé sur un tel tracé. Le départ peut être aussi un tracé qui porte l'arrivée (la liaison faite, le
     collecteur du raccord), le doigt posé près de la fin */
  function habitudeRelier(dep, a, g, p){
    var fa = S.finAuto; if (!fa || !fa.id || Date.now() - fa.t > 1500) return false;
    var R0 = fa.r || 48, pres = Math.hypot(g.x0 - fa.tx, g.y0 - fa.ty) < R0 || Math.hypot(g.x0 - fa.x, g.y0 - fa.y) < R0;
    if (!(dep.type === 'obj' ? dep.id === fa.id : pres && objetSurTrace(fa.id, dep.ligne))) return false;
    var lie = a.type !== 'obj' ? objetSurTrace(fa.id, a.ligne) : S.doc.el.some(function(l){ return l.k === 'ln' && l.v.some(function(v){ return v.a === fa.id; }) && l.v.some(function(v){ return v.a === a.id; }); });
    var zf = zonePt(fa.id), dFin = zf ? Math.max(0, Math.hypot(p.x - zf.x, p.y - zf.y) - zf.r) : Math.hypot(p.x - fa.x, p.y - fa.y);
    var za = a.type === 'obj' ? zonePt(a.id) : null, sa = S.vue.ecran(a.x, a.y), dv = za ? Math.max(0, Math.hypot(p.x - za.x, p.y - za.y) - za.r) : Math.hypot(p.x - sa.x, p.y - sa.y);
    if (!lie && dFin > 6 && (dv <= 4 || dv + 6 < dFin) && viseeRelier(dep, a, g, p)) return false;
    S.finAuto = null; redessiner(); toast(msgFin(fa), 3500); return true;
  }
  /* Relier, glissé court sans départ en attente : l'arrivée est-elle nettement visée, comme le point suivant d'un tronçon (doigt sur son
     symbole, ou nettement plus près d'elle, 6 px de marge, que du départ et de l'appui, à 18 px ou moins ; jamais à moins de 8 px du départ) ? */
  function viseeRelier(dep, a, g, p){
    var sd = S.vue.ecran(dep.x, dep.y), sa = S.vue.ecran(a.x, a.y);
    if (Math.hypot(sa.x - sd.x, sa.y - sd.y) < 8) return false;
    var dl = Math.min(Math.hypot(p.x - sd.x, p.y - sd.y), Math.hypot(p.x - g.x0, p.y - g.y0)); if (dl > 18) return true;
    var za = a.type === 'obj' ? zonePt(a.id) : null, dv = za ? Math.max(0, Math.hypot(p.x - za.x, p.y - za.y) - za.r) : Math.hypot(p.x - sa.x, p.y - sa.y);
    return (!!za && dv <= 4) || dv + 6 < dl;
  }
  function demarrerTrace(g){
    var oo = OUTILS_LN[S.outil.id];
    g.glisseFin = apresGlissement(g.x0, g.y0, g.t0 || Date.now());
    if (oo.relier){ g.relierDep = surObjetFin(accroche(g.x0, g.y0, {}), g.x0, g.y0); return; }
    if (!S.brouillon){ var a0 = pointTrace(g.x0, g.y0); ajouterPointTrace(estComplement(oo.t) ? a0 : surObjetFin(a0, g.x0, g.y0), {x: g.x0, y: g.y0}); g.cree = !!S.brouillon; }
    g.ok = !!S.brouillon;
  }
  function apercuTrace(g, p){
    var oo = OUTILS_LN[S.outil.id];
    if (oo.relier){ var dep = g.relierDep, a = accroche(p.x, p.y, {}); S.apercu = attache(dep) ? {pts: routeRelier(dep, a), a: a} : null; redessiner(); return; }
    if (!S.brouillon) return;
    var a2 = pointTrace(p.x, p.y); S.apercu = {pts: [S.brouillon.pts[S.brouillon.pts.length - 1], a2], a: a2};
    S.accrocheVue = a2.type ? a2 : null; redessiner();
  }
  function finTrace(g, p){
    var oo = OUTILS_LN[S.outil.id], ap = S.apercu; S.apercu = null; S.accrocheVue = null;
    /* toucher qui roule sous le doigt (glissé de moins de 24 px) : c'est un toucher à l'endroit où le doigt se lève, avec toutes ses règles */
    var court = Math.hypot(p.x - g.x0, p.y - g.y0) < 24;
    /* juste après une fin dont la fiche a fait glisser la vue, le toucher d'habitude qui roule là où était l'objet de fin : c'est un toucher à
       l'endroit où le doigt se lève, avec ses gardes (plan qui a glissé, tracé déjà terminé) ; le départ posé par ce glissé est retiré */
    if (court && g.glisseFin){ if (g.cree){ S.brouillon = null; majAide(); } redessiner(); tap(p.x, p.y, g.t0); return; }
    if (oo.relier){
      var dep = g.relierDep, arr = accroche(p.x, p.y, {}), meme = attache(dep) && attache(arr) && (surSymbole(dep, p.x, p.y) || memeCible(arr, dep, 18) || cibleLiee(arr, dep, p.x, p.y, 18));
      if (court && !S.relier && !meme && attache(dep) && attache(arr) && habitudeRelier(dep, arr, g, p)) return;
      /* sans départ en attente, un glissé court qui ne vise pas nettement l'arrivée est le toucher de départ, sur l'objet ou le tracé de départ */
      var depart = court && !S.relier && !meme && attache(dep) && attache(arr) && !viseeRelier(dep, arr, g, p);
      /* toucher d'arrivée quand un départ attend ; sinon toucher de départ, resté sur un même objet ou un même point (ou libre) : resté sur un
         objet et son propre tracé, le départ est cet objet */
      if (court && (S.relier || meme || depart || !attache(dep) || !attache(arr))){
        var vise = S.relier ? null : depart ? dep : meme ? (dep.type === 'obj' ? dep : arr.type === 'obj' ? arr : null) : null;
        redessiner(); tap(p.x, p.y, g.t0, vise); return;
      }
      if (!attache(dep) || !attache(arr)){ toast('Glissez d\'un objet ou d\'un tracé jusqu\'à un autre'); redessiner(); return; }
      if (meme){ redessiner(); return; }
      if (memeTrace(arr, dep)){ toast(arr.type === 'obj' && dep.type === 'obj' ? 'Ces deux objets sont déjà reliés par un tracé : glissez jusqu\'à un autre objet d\'arrivée.' : 'Un tracé ne se relie pas à lui-même : glissez jusqu\'à l\'objet d\'arrivée (regard, boîte, autre tracé…).', 3500); redessiner(); return; }
      /* un glissé d'un objet à un autre remplace le départ qui attendait */
      if (S.relier){ S.relier = null; majAide(); }
      relierCreer(dep, arr, {x: p.x, y: p.y}); return;
    }
    /* tracé déjà commencé : le toucher qui roule le termine, vise une autre cible ou pose un point, exactement comme un toucher (symboles qui se
       chevauchent, tracé sous un regard voisin, double toucher, tracé de départ suivi…) */
    if (court && S.brouillon && !g.cree){ redessiner(); tap(p.x, p.y, g.t0); return; }
    if (!S.brouillon || !ap) { if (!habitudeGlisse(g)) redessiner(); return; }
    var b0 = S.brouillon, last = S.vue.ecran(b0.pts[b0.pts.length - 1].x, b0.pts[b0.pts.length - 1].y), a = ap.a, sa = S.vue.ecran(a.x, a.y);
    /* toucher qui roule sous le doigt (glissé de moins de 24 px) : juste après une fin, c'est le toucher d'habitude ; au départ, une arrivée qui
       désigne le départ (même objet, son propre tracé, objet posé sur le tracé de départ) n'est pas un point */
    var pres8 = Math.hypot(sa.x - last.x, sa.y - last.y) < 8;
    var pl = b0.pts[b0.pts.length - 1], p0 = b0.pts[0], un = b0.pts.length === 1;
    /* juste après une fin, un glissé court qui finit nettement sur une autre cible (autre objet : doigt sur son symbole, ou nettement plus près
       de son bord que de la fin ; autre tracé), à l'écart du symbole de l'objet de fin, est un départ volontaire depuis l'objet de fin */
    var fa = S.finAuto, autreFin = false;
    /* … mais jamais un tracé qui porte l'objet de fin (ou de départ), ni un objet posé sur un tel tracé : c'est le toucher d'habitude qui roule */
    var propres = [fa && fa.id, p0.snap && p0.snap.type === 'obj' ? p0.snap.id : null].filter(Boolean);
    var lie = function(t){ return propres.some(function(id){ return t.type !== 'obj' ? objetSurTrace(id, t.ligne) : S.doc.el.some(function(l){ return l.k === 'ln' && l.v.some(function(v){ return v.a === id; }) && l.v.some(function(v){ return v.a === t.id; }); }); }); };
    if (court && !pres8 && un && fa && attache(a) && !cibleDepart(a, p0.snap, p.x, p.y) && !(a.type !== 'obj' && !!fa.ligne && a.ligne === fa.ligne) && !lie(a)){
      var zf = fa.id ? zonePt(fa.id) : null, dFin = zf ? Math.max(0, Math.hypot(p.x - zf.x, p.y - zf.y) - zf.r) : Math.min(Math.hypot(p.x - fa.x, p.y - fa.y), Math.hypot(p.x - fa.tx, p.y - fa.ty));
      var za = a.type === 'obj' ? zonePt(a.id) : null, dv = za ? Math.max(0, Math.hypot(p.x - za.x, p.y - za.y) - za.r) : Math.hypot(p.x - sa.x, p.y - sa.y);
      autreFin = dFin > 6 && (dv <= 4 || dv + 6 < dFin);
    }
    if ((pres8 || (court && !autreFin)) && habitudeGlisse(g)) return;
    /* toucher qui roule près du dernier point (glissé court lâché à 18 px ou moins de lui, ou de l'endroit où le doigt l'a posé, comme un toucher) :
       ensuite, c'est « toucher de nouveau le dernier point », le tracé est terminé (arrivée libre, ou sur la cible du dernier point) ; au
       départ, c'est le second toucher d'habitude, ignoré (arrivée libre, ou qui désigne le départ) */
    var dPl = function(x, y){ var d = Math.hypot(x - last.x, y - last.y); if (pl.doigt){ var ed = S.vue.ecran(pl.doigt.x, pl.doigt.y); d = Math.min(d, Math.hypot(x - ed.x, y - ed.y)); } return d; };
    var pres18 = pres8 || (court && dPl(p.x, p.y) <= 18), libre = !attache(a);
    /* arrivée sur une autre cible près du dernier point : comme pour un toucher, visée seulement si le doigt est sur le symbole de l'objet, ou
       nettement plus près d'elle (6 px) que du dernier point ; sinon c'est le geste habituel */
    var visee = false;
    if (pres18 && !libre){ var dl0 = dPl(p.x, p.y), zo = a.type === 'obj' ? zonePt(a.id) : null, dv0 = zo ? Math.max(0, Math.hypot(p.x - zo.x, p.y - zo.y) - zo.r) : Math.hypot(p.x - sa.x, p.y - sa.y); visee = (!!zo && dv0 <= 4) || dv0 + 6 < dl0; }
    var habituel = pres18 && (libre || !visee || (!!pl.snap && cibleDepart(a, pl.snap, p.x, p.y)));
    if (!un && habituel){ terminerGarde(pl.snap || pl, {x: p.x, y: p.y}); return; }
    /* au départ, le doigt levé sur le symbole de l'objet de départ, c'est lui, même si le centre d'un voisin est plus près (comme au toucher) ;
       ce toucher qui roule compte pour un double toucher avec le suivant */
    if (un && (pres8 || (court && (cibleDepart(a, p0.snap, p.x, p.y) || surSymbole(p0.snap, p.x, p.y) || habituel)))){
      /* juste après une fin, le départ que ce glissé court a posé sur un tracé qui porte l'objet de fin (collecteur du raccord, tuyau fini)
         n'est jamais gardé en silence : c'est le toucher d'habitude, ignoré avec l'explication (depuis l'objet de fin lui-même, c'est un
         départ volontaire) */
      if (court && g.cree && p0.snap && p0.snap.type !== 'obj' && habitudeGlisse(g)) return;
      if (court && g.cree) S.dernierTap = {t: Date.now(), x: p.x, y: p.y, vue: cleVue()};
      redessiner(); return;
    }
    /* au départ, un tronçon qui suivrait le tracé de départ (même collecteur, même tuyau, tracé qui porte l'objet de départ, ou objet que porte
       ce tracé) est refusé, comme au toucher ; le départ posé par ce glissé est retiré. Les messages nomment le drain (m124) */
    var leG = 'Le ' + nomGeste(oo).toLowerCase();
    if (un && attache(a) && p0.snap && memeTrace(a, p0.snap)){
      if (g.cree) S.brouillon = null; S.dernierTap = null; majAide(); redessiner();
      toast(a.type === 'obj' && p0.snap.type === 'obj' ? msgRelies(a, p0.snap, g.cree ? 'glissez jusqu\'à un autre point.' : 'touchez le point suivant ailleurs.') : g.cree ? leG + ' suivrait le tracé de départ : glissez jusqu\'à un point hors de ce tracé.' : leG + ' suivrait le tracé de départ : touchez son point suivant ailleurs.', 3500); return;
    }
    /* ensuite, un tuyau prolongé ne revient pas sur lui-même (un point de son tracé, ou un objet qu'il porte) : il se refermerait en boucle */
    if (!un && b0.prolonge && attache(a) && surProlonge(a, b0.prolonge.id)){ S.dernierTap = null; redessiner(); toast(leG + ' reviendrait sur le tuyau qu\'il prolonge : glissez jusqu\'à un point hors de ce tuyau.', 3500); return; }
    ajouterPointTrace(a, {x: p.x, y: p.y});
  }
  /* --- outil Relier : deux objets, un tronçon droit ou en L d'équerre avec le bâti --- */
  function relierToucher(x, y, double, cibleRoule){
    var a = cibleRoule || accroche(x, y, {});
    if (!S.relier){
      if (!attache(a)){ toast('Touchez d\'abord l\'objet de départ'); return; }
      S.relier = a; majAide(); redessiner(); return;
    }
    var dep = S.relier;
    if (!attache(a)){ toast('Touchez l\'objet d\'arrivée : un regard, une boîte, un tracé…'); return; }
    /* symboles qui se chevauchent (plan vu de loin) : le doigt sur le symbole de l'objet de départ, c'est lui, même si un voisin est plus près ;
       tout près du départ, une arrivée qui n'est pas nettement visée (doigt sur son symbole, ou nettement plus près d'elle que du départ ;
       jamais à moins de 8 px de lui) est le départ touché de nouveau (croisement de deux tuyaux non raccordés) */
    var sd = S.vue.ecran(dep.x, dep.y), dd = Math.hypot(x - sd.x, y - sd.y), sa = S.vue.ecran(a.x, a.y), za = a.type === 'obj' ? zonePt(a.id) : null;
    var dva = za ? Math.max(0, Math.hypot(x - za.x, y - za.y) - za.r) : Math.hypot(x - sa.x, y - sa.y);
    var proche = dd <= (double ? 24 : 18) && (Math.hypot(sa.x - sd.x, sa.y - sd.y) < 8 || !((!!za && dva <= 4) || dva + 6 < dd));
    if (surSymbole(dep, x, y) || memeCible(a, dep, double ? 24 : 18) || cibleLiee(a, dep, x, y, double ? 24 : 18) || proche){ if (double) return; S.relier = null; majAide(); redessiner(); return; }
    if (memeTrace(a, dep)){ toast(a.type === 'obj' && dep.type === 'obj' ? 'Ces deux objets sont déjà reliés par un tracé : touchez un autre objet d\'arrivée.' : 'Un tracé ne se relie pas à lui-même : touchez l\'objet d\'arrivée (regard, boîte, autre tracé…).', 3500); return; }
    S.relier = null; relierCreer(dep, a, {x: x, y: y});
  }
  /* le doigt (x, y, écran) est-il sur le symbole de l'objet a ? */
  function surSymbole(a, x, y){ var z = a && a.type === 'obj' ? zonePt(a.id) : null; return !!z && Math.hypot(x - z.x, y - z.y) <= z.r; }
  /* le point de tracé a est-il sur un tracé propre de l'objet id (un tracé dont un sommet est posé sur lui), le doigt dans la zone d'accroche de l'objet ? */
  function tracePropre(a, id, x, y){ var l = a && a.ligne && el(a.ligne), z = zonePt(id); return !!l && !!z && l.v.some(function(v){ return v.a === id; }) && Math.hypot(x - z.x, y - z.y) <= Math.max(z.r, 10) + 12; }
  /* l'objet id est-il posé sur le tracé ligne (un de ses sommets) ? */
  /* accroche sur le tuyau id que prolonge le tracé : un point de ce tuyau, ou un objet qu'il porte */
  function surProlonge(a, id){ return a.type === 'obj' ? objetSurTrace(a.id, id) : a.ligne === id; }
  function objetSurTrace(id, ligne){ var l = ligne && el(ligne); return !!l && l.v.some(function(v){ return v.a === id; }); }
  /* une accroche a désigne-t-elle le départ s0 d'un tracé : le même objet, un tracé propre de l'objet de départ (doigt dans sa zone), l'objet
     posé sur le tracé de départ, ou le même point de ce tracé (24 px) ? */
  function cibleDepart(a, s0, x, y){
    if (!s0 || !attache(a)) return false;
    if (s0.type === 'obj') return a.type === 'obj' ? a.id === s0.id : tracePropre(a, s0.id, x, y);
    return a.type === 'obj' ? objetSurTrace(a.id, s0.ligne) : memeCible(a, s0, 24);
  }
  /* Relier : une arrivée liée au départ (tracé propre de l'objet de départ, ou objet posé sur le tracé de départ, à tol px) est le départ lui-même */
  function cibleLiee(a, dep, x, y, tol){
    if (dep.type === 'obj' && a.type !== 'obj' && attache(a)) return tracePropre(a, dep.id, x, y);
    if (dep.type !== 'obj' && a.type === 'obj' && objetSurTrace(a.id, dep.ligne)){ var sd = S.vue.ecran(dep.x, dep.y); return Math.hypot(x - sd.x, y - sd.y) <= tol; }
    return false;
  }
  function routeRelier(dep, arr){
    var A = {x: dep.x, y: dep.y, snap: attache(dep) ? dep : null}, B = {x: arr.x, y: arr.y, snap: attache(arr) ? arr : null}, al = S.doc.rot || 0;
    if (aideOn('coude') || aideOn('parallele')){ var ar = areteProche(A, 8) || areteProche(B, 8); if (ar) al = ar.ang; }
    var c = Math.cos(al), sn = Math.sin(al), dx = B.x - A.x, dy = B.y - A.y, du = dx * c + dy * sn, dv = -dx * sn + dy * c;
    var ang = Math.abs(Math.atan2(dv, du)) % (Math.PI / 2), droit = ang < 8 * Math.PI / 180 || ang > Math.PI / 2 - 8 * Math.PI / 180;
    if (!aideOn('coude') || droit || Math.hypot(dx, dy) < .3) return [A, B];
    /* le petit côté d'abord : on s'écarte de la façade, puis on la longe */
    var C = Math.abs(du) <= Math.abs(dv) ? {x: A.x + du * c, y: A.y + du * sn} : {x: A.x - dv * sn, y: A.y + dv * c};
    return [A, {x: C.x, y: C.y, snap: null}, B];
  }
  function relierCreer(dep, arr, src){
    var sf = S.vue.ecran(arr.x, arr.y), zf = arr.type === 'obj' ? zonePt(arr.id) : null;
    S.brouillon = {outil: S.outil.id, pts: routeRelier(dep, arr)};
    /* comme la fin automatique d'un tronçon : un second toucher d'habitude sur l'arrivée est ignoré une fois ; la garde est posée avant la fin du
       tracé, pour que la fiche qui s'ouvre (et la vue qui glisse) n'en arme pas une seconde */
    S.finAuto = {t: Date.now(), x: sf.x, y: sf.y, tx: (src || sf).x, ty: (src || sf).y, id: arr.type === 'obj' ? arr.id : null, r: Math.max(48, zf ? Math.max(zf.r, 10) + 12 : 0)};
    terminerTrace();
    var fa = S.finAuto, lf = S.sel && el(S.sel.id); if (!fa) return;
    if (!lf || lf.k !== 'ln' || !lf.v.length){ S.finAuto = null; return; }
    var sf2 = S.vue.ecran(arr.x, arr.y); if (!fa.id) fa.id = lf.v[lf.v.length - 1].a || null; fa.gx = sf2.x - sf.x; fa.gy = sf2.y - sf.y;
  }
  /* sens de l'eau sur le segment k0-k1 du tuyau l : celui indiqué sur le tuyau, sinon celui que l'eau d'une source y suit sûrement (analyse
     d'avant la pose) ; avec parDistance (clapet), sinon celui de la flèche du plan d'après la distance aux exutoires (branchement d'une
     boîte, tuyau entre deux boîtes), sauf sur une pièce qui touche un exutoire dessiné ou une boîte au réseau indiqué sans collecteur :
     un trop-plein peut en partir ; 0 s'il n'est pas connu */
  function sensEau(l, k0, k1, parDistance){
    var sf = l.p && (l.p.sens === 1 || l.p.sens === -1) ? l.p.sens : 0, an = S.an;
    if (sf || !an) return sf;
    var pcs = an.pieces.filter(function(pc){ return pc.l.id === l.id && pc.i0 <= k0 && pc.i1 >= k1; });
    pcs.forEach(function(pc){ if (!sf && an.sensSource && an.sensSource[pc.id]) sf = an.sensSource[pc.id]; });
    if (!sf && parDistance && an.dist) pcs.forEach(function(pc){
      var bord = [pc.a, pc.b].some(function(n){ return an.dist[n] === 0 && n.indexOf('C:') !== 0; });
      if (!sf && !bord && an.sensPiece[pc.id]) sf = an.sensPiece[pc.id];
    });
    return sf;
  }
  /* m : modèle de l'outil (destination, m127 ; D10), copié par defautsPt */
  function poserObjet(t, x, y, m){
    instantane();
    var w = S.vue.monde(x, y), o = {id: uid(), k: 'pt', t: t, x: w.x, y: w.y, p: defautsPt(t, m), lab: null};
    if (T[t].oriente) o.p.a = Math.round(((S.doc.rot || 0) * 180 / Math.PI) * 10) / 10;
    /* accroche aux seuls tracés : le symbole sous le doigt est déjà choisi (tapPlan) ; au-delà, l'objet se pose sur le tuyau ou l'extrémité
       libre la plus proche, même tout près d'un objet voisin (comme au lâcher d'un glissé) */
    var a = accroche(x, y, {sansObj: true}), passage = T[t].role === 'passage' || T[t].role === 'exutoire', angSeg = null, segRef = null, boutSous = null;
    /* rien à moins de 16 px : l'extrémité libre d'un tuyau sous le symbole du nouvel objet (plan vu de près, symbole plus grand que 16 px)
       s'y raccorde, comme au lâcher d'un glissé ; l'objet reste sous le doigt. Une zone suspecte, annotation, ne s'attache à rien */
    if (!a.type && t !== 'zone'){
      var RS = rayonSymbole(t), rN = RS * Math.max(S.vue.s * E() / 1000, (t === 'jonction' ? 4 : 8.5) / RS);
      if (rN > 16){ var ab = accroche(x, y, {sansObj: true, sansSeg: true, bouts: o.id, rayonSom: rN}); if (ab.type === 'som' && !ab.a) boutSous = ab; }
      /* … ou, pour un ouvrage de passage, le tuyau qui passe sous son symbole dessiné (à moins de 0,6 fois son rayon : dans la forme dessinée)
         le reçoit, comme posé sur le trait */
      if (!boutSous && passage && rN * 0.6 > 13){ var asg = accroche(x, y, {sansObj: true, rayonSeg: rN * 0.6}); if (asg.type === 'seg') a = asg; }
    }
    /* une descente, une gargouille ou un té se pose sur le coin ou la façade du bâti le plus proche, sauf si un objet est déjà posé sur ce
       point (descente au même coin : son centre à moins de la moitié de son rayon, 4 px au moins) ; l'objet reste alors sous le doigt,
       visible et touchable. Un symbole voisin qui n'est pas sur le point (regard au pied de la descente) ne l'en empêche pas. Nouveaux
       accrochages cochés (m112) : le milieu d'une façade ou d'un trait de complément, jamais une limite de parcelle, ni le prolongement
       d'un côté, ni une intersection (mur : true, m113) */
    /* … sauf si l'objet prend l'accroche (extrémité libre d'un tuyau ; tuyau ou coude où un ouvrage de passage s'insère) : un tuyau qui passe
       ou un coude voisin qu'il ne prend pas ne l'en empêche pas */
    var lpr = a.type === 'som' && !a.a ? el(a.ligne) : null, prend = (!!lpr && (a.i === 0 || a.i === lpr.v.length - 1 || passage)) || (a.type === 'seg' && passage);
    if (!prend && !boutSous && T[t].mur && aideOn('bati')){ var af = accrocheLibre(x, y, {mur: true}), sa = af.aide ? S.vue.ecran(af.x, af.y) : null;
      if (sa && !S.zones.some(function(z){ return z.type === 'pt' && !z.zone && Math.hypot(sa.x - z.x, sa.y - z.y) < Math.max(4, z.r / 2); })){ o.x = af.x; o.y = af.y; montrerAide(af); } }
    S.doc.el.push(o);
    if (boutSous){ var lb = el(boutSous.ligne); if (lb && (boutSous.i === 0 || boutSous.i === lb.v.length - 1)){ lb.v[boutSous.i].a = o.id; lb.v[boutSous.i].x = o.x; lb.v[boutSous.i].y = o.y;
      /* orientation : le segment d'extrémité, comme sur un bout libre touché (une gargouille au premier sommet regarde vers la sortie) */
      var Pb = lignePts(lb, idx()), b0 = boutSous.i > 0 ? boutSous.i - 1 : 0, b1 = boutSous.i > 0 ? boutSous.i : 1;
      if (T[t].role === 'exutoire' && boutSous.i === 0){ b0 = 1; b1 = 0; }
      if (Pb[b0] && Pb[b1] && Math.hypot(Pb[b1].x - Pb[b0].x, Pb[b1].y - Pb[b0].y) > 1e-6){ angSeg = Math.atan2(Pb[b1].y - Pb[b0].y, Pb[b1].x - Pb[b0].x); if (b0 < b1) segRef = {l: lb, k0: b0, k1: b1}; } } }
    /* le symbole dessiné d'un ouvrage de passage couvre un raccord posé d'office du tuyau touché (tuyaux qui s'y rejoignent) : l'ouvrage prend
       sa place, tous ces tuyaux passent par lui (au lieu d'entrer dans un seul, selon le côté du doigt) ; un raccord qui porte une anomalie
       reste, l'ouvrage se pose alors comme avant */
    /* … sauf sur le bout libre touché d'un tuyau : l'ouvrage le prend (le raccord voisin reste en amont, sur le même tuyau) */
    var lt0 = a.ligne ? el(a.ligne) : null, boutTouche = a.type === 'som' && !!lt0 && (a.i === 0 || a.i === lt0.v.length - 1);
    if (passage && t !== 'jonction' && t !== 'zone' && (a.type === 'seg' || (a.type === 'som' && !a.a && !boutTouche))){
      var RSo = rayonSymbole(t), rNo = RSo * Math.max(S.vue.s * E() / 1000, 8.5 / RSo), lt = el(a.ligne), gj = gardesJ(), aj = {}, pa = S.vue.ecran(a.x, a.y), rj = null, dj = Infinity;
      (S.doc.anomManu || []).forEach(function(m){ if (m.objId) aj[m.objId] = true; });
      /* un raccord posé sur un collecteur (arrivée d'un branchement) reste : l'ouvrage ne saute pas sur le collecteur */
      S.doc.el.forEach(function(l2){ if (l2.k === 'ln' && l2.t === 'col') l2.v.forEach(function(v){ if (v.a) aj[v.a] = true; }); });
      if (lt) lt.v.forEach(function(v){ var e = v.a && el(v.a); if (!e || e.k !== 'pt' || e.t !== 'jonction' || !jonctionAuto(e) || gj[e.id] || aj[e.id]) return;
        var q = S.vue.ecran(e.x, e.y), d = Math.hypot(q.x - pa.x, q.y - pa.y); if (d < rNo && d < dj){ dj = d; rj = e; } });
      /* … sauf si un bout libre du tuyau touché est sous le symbole, plus près du doigt que ce raccord : l'ouvrage prend ce bout (le doigt le
         visait et l'a manqué de peu) */
      if (rj && lt){ var Pq = lignePts(lt, idx()), qr = S.vue.ecran(rj.x, rj.y), dr = Math.hypot(qr.x - x, qr.y - y), kb = -1, db = Infinity;
        [0, lt.v.length - 1].forEach(function(k){ if (lt.v[k].a || !Pq[k]) return; var qb = S.vue.ecran(Pq[k].x, Pq[k].y), d2 = Math.hypot(qb.x - x, qb.y - y); if (d2 < rNo && d2 < dr && d2 < db){ db = d2; kb = k; } });
        if (kb >= 0){ rj = null; a = {type: 'som', ligne: lt.id, i: kb, x: Pq[kb].x, y: Pq[kb].y, a: null}; } }
      if (rj){
        /* orientation (clapet, caniveau, gargouille) : le segment du tuyau touché qui arrive au raccord ; une gargouille regarde vers le
           raccord (l'eau sort là), les autres suivent le tracé (le clapet ensuite le sens de l'eau) */
        var Pt = lignePts(lt, idx()), kr = -1; lt.v.forEach(function(v, k){ if (kr < 0 && v.a === rj.id) kr = k; });
        if (kr >= 0){
          var q0 = a.type === 'seg' ? (kr === a.i - 1 || kr === a.i ? a.i - 1 : kr < a.i - 1 ? kr : kr - 1) : (kr < a.i ? kr : kr - 1); q0 = Math.max(0, Math.min(q0, Pt.length - 2));
          var q1 = q0 + 1;
          if (Pt[q0] && Pt[q1] && Math.hypot(Pt[q1].x - Pt[q0].x, Pt[q1].y - Pt[q0].y) > 1e-6){
            /* gargouille : dans le sens de l'eau sur ce segment s'il est connu (l'eau sort là), sinon vers le raccord */
            var se = T[t].role === 'exutoire' ? sensEau(lt, q0, q1) : 0;
            if (T[t].role === 'exutoire' && (se === -1 || (!se && kr === q0))) angSeg = Math.atan2(Pt[q0].y - Pt[q1].y, Pt[q0].x - Pt[q1].x);
            else { angSeg = Math.atan2(Pt[q1].y - Pt[q0].y, Pt[q1].x - Pt[q0].x); if (T[t].role !== 'exutoire') segRef = {l: lt, k0: q0, k1: q1}; }
          }
        }
        o.x = rj.x; o.y = rj.y;
        S.doc.el.forEach(function(l2){ if (l2.k === 'ln') l2.v.forEach(function(v){ if (v.a === rj.id){ v.a = o.id; v.x = o.x; v.y = o.y; } }); });
        S.doc.el = S.doc.el.filter(function(e){ return e !== rj; });
        a = {type: null};
      }
    }
    /* une zone suspecte ne s'attache pas à l'extrémité libre touchée (ni à un tracé) : c'est une annotation */
    if (a.type === 'som' && !a.a && t !== 'zone'){ var l = el(a.ligne), ext = l && (a.i === 0 || a.i === l.v.length - 1);
      if (ext || passage){
        var Pl = l ? lignePts(l, idx()) : [], j0 = a.i > 0 ? a.i - 1 : 0, j1 = a.i > 0 ? a.i : 1;
        /* gargouille au premier sommet : l'eau sort du tracé, donc du sommet suivant vers celui-ci */
        if (T[t].role === 'exutoire' && a.i === 0){ j0 = 1; j1 = 0; }
        if (Pl[j0] && Pl[j1] && Math.hypot(Pl[j1].x - Pl[j0].x, Pl[j1].y - Pl[j0].y) > 1e-6){ angSeg = Math.atan2(Pl[j1].y - Pl[j0].y, Pl[j1].x - Pl[j0].x); if (j0 < j1 && l) segRef = {l: l, k0: j0, k1: j1}; }
        o.x = a.x; o.y = a.y; insererDansLigne(S.doc, o, a);
      }
    }
    else if (a.type === 'seg' && passage && t !== 'zone'){ insererDansLigne(S.doc, o, a); var ls = el(a.ligne), Ps = ls ? lignePts(ls, idx()) : []; if (Ps[a.i]){ angSeg = Math.atan2(Ps[a.i].y - Ps[a.i - 1].y, Ps[a.i].x - Ps[a.i - 1].x); segRef = {l: ls, k0: a.i - 1, k1: a.i}; } }
    if (T[t].oriente && aideOn('orienter')){
      var ang = angSeg, ar2 = ang == null ? areteProche(o, 3) : null;
      /* un clapet suit le sens de l'eau : celui indiqué sur le tuyau, sinon celui que l'eau d'une source y suit sûrement (analyse d'avant la
         pose), sinon la distance aux exutoires (hors trop-plein), sinon le sens du tracé */
      if (ang != null && t === 'clapet' && segRef && sensEau(segRef.l, segRef.k0, segRef.k1, true) === -1) ang += Math.PI;
      if (ar2){
        ang = ar2.ang;
        if (t === 'gargouille'){
          /* la gargouille sort du bâti : perpendiculaire à la façade, vers l'extérieur */
          ang += Math.PI / 2; var pr = ar2.s[4], cx = 0, cy = 0, n = 0;
          if (pr && S.fond){ var ofs = offFond(S.fond); for (var k3 = 0; k3 < pr.n; k3++){ cx += S.fond.xy[2 * (pr.d + k3)] + ofs.x; cy += S.fond.xy[2 * (pr.d + k3) + 1] + ofs.y; n++; } }
          if (n && Math.cos(ang) * (o.x - cx / n) + Math.sin(ang) * (o.y - cy / n) < 0) ang += Math.PI;
        }
      }
      if (ang != null) o.p.a = Math.round(((ang * 180 / Math.PI) % 360 + 360) % 360 * 10) / 10;
    }
    analyse();
    if (!T[t].sansEtiquette) o.lab = placerEtiquette(S.doc, S.an, o, E(), idx()) || null;
    S.sel = {id: o.id, sommet: null}; S.panneau = 'fiche'; S.dernierePose = {t: Date.now(), x: x, y: y, id: o.id, vue: cleVue()};
    changement(); rendreVisible(o.id);
    vibrer();
  }
  /* --- « Rejet au sol » (m118 ; décision D10 de la conception du lot « Rejets ») ---
     une source d'eaux pluviales (descente, grille, caniveau, siphons de sol et de cour, drain, trop-plein) qu'aucun tracé ne tient : sa
     fiche propose le bouton */
  function rejetSolPossible(e){
    var ty = e && e.k === 'pt' && T[e.t];
    if (!ty || ty.role !== 'source' || ty.nat !== 'EP' || !T.infiltration) return false;
    return !S.doc.el.some(function(l){ return l.k === 'ln' && (l.v || []).some(function(v){ return v.a === e.id; }); });
  }
  /* sens du rejet (radians) : à l'opposé de la façade ar (areteProche), perpendiculaire à elle, comme la gargouille. La ligne de ar (refs :
     bâti du fond affiché et traits de complément) : si elle est un des bâtis bat, la normale extérieure de son côté ; sinon le côté où est
     la source ; source sur le trait : à l'opposé du centre des points de la ligne (calcul de la gargouille) */
  function sensRejet(s, ar, refs, bat){
    var sg = ar.s, a = ar.ang + Math.PI / 2;
    /* ligne du côté sg : une polyligne du fond par son rang dans fond.L (sg[4] : la polyligne), un trait de complément par son id */
    function sienne(l){ return !!l.src && sg[5] != null && (sg[4] ? l.src.i === sg[5] : l.src.id === sg[5]); }
    var lf = bat.filter(sienne)[0], n = lf ? normaleExt(lf, sg[6]) : null;
    if (n) return Math.atan2(n.y, n.x);
    var k = Math.cos(a) * (s.x - ar.x) + Math.sin(a) * (s.y - ar.y);
    if (Math.abs(k) > .01) return k > 0 ? a : a + Math.PI;
    var lo = refs.filter(sienne)[0], P = lo ? lo.P : [], cx = 0, cy = 0;
    P.forEach(function(q){ cx += q.x; cy += q.y; });
    return P.length && Math.cos(a) * (s.x - cx / P.length) + Math.sin(a) * (s.y - cy / P.length) < 0 ? a + Math.PI : a;
  }
  /* le bouton : une infiltration au sol à 1 m de la source e, et un tronçon sans réseau (p.res '') attaché aux deux. Essais dans le sens du
     rejet, puis à ±30°, ±60°, ±90° de lui ; sans façade à 3 m ou moins (bâti du fond affiché, trait de complément), le sens est le bas de
     la vue. Un essai est écarté :
     - dans un bâti : polygone fermé du fond affiché, ou trait de complément fermé, sauf celui qui entoure la source (une limite, par exemple) ;
     - à 0,25 m ou moins d'un côté de bâti ou d'un trait de complément : sur le mur ou tout contre lui (le bord compte comme dehors) ;
     - à 0,6 m ou moins d'un objet.
     Si tous le sont : 1 m sous la source, vers le bas de la vue. L'infiltration et le tronçon prennent le statut de la source ; un seul pas
     d'annulation ; l'infiltration est choisie à la fin */
  function rejetAuSol(e){
    if (!rejetSolPossible(e)) return;
    var refs = refsCotes(['bati', 'complement']);
    var bat = refs.filter(function(l){ return l.ferme && l.aire !== 0 && !(l.nat === 'complement' && dansPolygone(e, l.P) === true); });
    function libre(q){
      if (bat.some(function(l){ return dansPolygone(q, l.P) === true; })) return false;
      if (segsPres(q, .25).some(function(sg){ return projSeg(q, {x: sg[0], y: sg[1]}, {x: sg[2], y: sg[3]}).d <= .25; })) return false;
      return !S.doc.el.some(function(o){ return o.k === 'pt' && Math.hypot(o.x - q.x, o.y - q.y) <= .6; });
    }
    var rot = S.doc.rot || 0, bas = Math.atan2(-Math.cos(rot), Math.sin(rot)), ar = areteProche(e, 3), a0 = ar ? sensRejet(e, ar, refs, bat) : bas;
    var essais = [0, 30, -30, 60, -60, 90, -90].map(function(d){ return a0 + d * Math.PI / 180; }).concat([bas])
      .map(function(a){ return {x: e.x + Math.cos(a), y: e.y + Math.sin(a)}; });
    var q = essais.filter(libre)[0] || essais[essais.length - 1], st = (e.p && e.p.st) || 'existant';
    instantane();
    var o = {id: uid(), k: 'pt', t: 'infiltration', x: q.x, y: q.y, p: defautsPt('infiltration'), lab: null};
    o.p.st = st;
    var l = {id: uid(), k: 'ln', t: 'tr', v: [{x: e.x, y: e.y, a: e.id}, {x: o.x, y: o.y, a: o.id}], p: defautsLn('tr', {st: st}), lab: null};
    S.doc.el.push(o, l);
    analyse();
    if (!T.infiltration.sansEtiquette) o.lab = placerEtiquette(S.doc, S.an, o, E(), idx()) || null;
    if (texteEtiquette(l, S.an)) l.lab = placerEtiquette(S.doc, S.an, l, E(), idx());
    S.sel = {id: o.id, sommet: null}; S.panneau = 'fiche';
    changement(); rendreVisible(o.id);
  }
  /* --- pose par cotes (m101 ; convention 11.1 de la conception du lot « Outils de dessin ») ---
     S.cotes = {etape, pour: {t}, cands, k, w0, ref, c, essai, refus, t0} ; null hors du mode.
     Étape 'cote' : le technicien touche la façade ou la limite de référence (cands : les lignes sous le doigt, k : celle retenue, w0 : le
     point touché). Étape 'endroit' : il touche l'endroit de l'objet ; un nouveau toucher au même point du trait prend la ligne superposée
     suivante. Étape 'saisie' : il règle les cotes dans le panneau « Cotes » (c = {mode, coin, d, e, cote}, comme VC.geo.placer), puis
     « Poser ». ref = {A, B, n, nat, dedans} : le côté retenu (copie de ses points), sa normale (extérieure pour une ligne fermée, du côté
     touché pour un trait ouvert), sa nature, et dedans : la ligne a un intérieur. Rien n'est gardé des cotes : seule la position compte.
     Objet existant (m102, boutons de sa fiche) : pour = {id, t, mesure}. « Déplacer par cotes » suit les mêmes étapes ; « Mesurer depuis
     une façade » (mesure) passe de l'étape 'cote' au panneau, rempli par la mesure de la position de l'objet. Dans le panneau, « Déplacer »
     remplace « Poser ». Pendant le mode, rien n'est choisi (S.sel null). « Fermer », « Abandonner » et « Déplacer » rouvrent la fiche de
     l'objet ; Échap, la croix du panneau, un autre outil, « Annuler » et « Rétablir » finissent le mode sans la rouvrir ; un autre choix,
     ou l'objet supprimé, aussi (majPanneau, tapCotes).
     Départ d'un escalier (m108, bouton « Cotes » de l'outil Escalier, sans départ posé) : pour = {esc: true}, sans id. Mêmes étapes ; dans
     le panneau, « Poser le départ » pose le seul point du brouillon au point calculé, sans accroche ni redressement, et sans pas
     d'annulation. Le mode prend fin, l'outil Escalier attend la fin. Les données du départ (cotesDepart) restent sur le brouillon (b.cotes)
     et s'oublient avec lui : « Point », « Abandonner », un autre outil, Échap, l'ouverture d'un croquis.
     Deux points (m146, D12 ; bouton « Deux points » de l'étape 'cote', sauf pour une mesure) : deux = {A, B, d1, d2, sol}, absent sinon ;
     ref et c restent null ; t0 prend l'heure du toucher de « Deux points » (garde de « Abandonner »). Étape 'p1' : le technicien touche le
     point 1, un coin d'une ligne de référence ou un objet (A : copie de sa position) ; étape 'p2' : le point 2 (B) ; étape 'saisie' : il
     donne dans le panneau « Cotes » les distances d1 et d2 et choisit la place (sol : 1 à gauche de la droite A → B, 2 à droite ;
     VC.geo.deuxCotes). Mêmes boutons et même fin de mode que depuis une façade. */
  var NAT_COTES = {bati: 'Façade', limite: 'Limite de parcelle', complement: 'Complément'}, RANG_NAT = {bati: 0, limite: 1, complement: 2};
  /* tolérance du toucher sur une ligne, en pixels : 10 à la souris, 24 au doigt ou au stylet */
  function tolCotes(){ return S.dernierPointeur === 'mouse' ? 10 : 24; }
  /* lignes de référence affichées : celles du fond s'il est visible (décalées comme à l'écran), puis les compléments du croquis */
  function refsCotes(natures){ var f = S.aff.fond ? S.fond : null; return lignesRef(S.doc, f, offFond(f), natures) || []; }
  /* lignes pour les valeurs d'un escalier neuf (VC.geo.escalierDefauts, m139) : le bâti du fond affiché (bati, déjà lu par le fantôme,
     sinon relu), puis les traits de complément du croquis, relus à chaque appel. Les mêmes, dans le même ordre, que refsCotes(['bati',
     'complement']) ; le fantôme et la pose passent par ici, pour proposer le même côté */
  function refsEscalier(bati){ return (bati || refsCotes(['bati'])).concat(lignesRef(S.doc, null, null, ['complement']) || []); }
  /* sans id : pose avec l'outil d'objet (bouton « Cotes »), ou départ de l'escalier avec l'outil Escalier (m108) ; avec id (m102) : objet
     existant, déplacé, ou mesuré si mesure est vrai */
  function entrerCotes(id, mesure){
    var o = id ? el(id) : S.outil, depEsc = !id && !!o && o.k === 'ln' && !!OUTILS_LN[o.id] && OUTILS_LN[o.id].t === 'esc';
    if (!S.doc || !o || (!depEsc && (o.k !== 'pt' || !T[o.t]))) return;
    /* escalier : seulement avant le départ (le bouton n'est montré que sans départ) */
    if (depEsc && S.brouillon && S.brouillon.pts.length) return;
    if (!refsCotes().length){ toast('Aucune ligne de référence affichée : ni façade, ni limite de parcelle, ni complément.', 4000); return; }
    quitterSaisie();
    S.aligner = null; S.relier = null; S.placer = null; S.apercu = null; S.reunir = null;
    /* pose : le modèle de l'outil (destination, m127 ; D10), pour « Poser », l'aperçu et les aides */
    S.cotes = {etape: 'cote', pour: depEsc ? {esc: true} : id ? {id: id, t: o.t, mesure: !!mesure} : o.modele ? {t: o.t, modele: o.modele} : {t: o.t}, cands: null, k: 0, w0: null, ref: null, c: null, essai: null, refus: 0, t0: Date.now()};
    if (S.sel || S.panneau){ S.sel = null; S.panneau = null; majPanneau(); }
    fermerPalette(); fermerAccroches(); majAide(); redessiner();
  }
  /* fin du mode ; objet existant (m102) encore là : retour à sa fiche */
  function quitterCotes(){
    var p = S.panneau === 'cotes', id = S.cotes && S.cotes.pour.id;
    S.cotes = null;
    if (id && el(id)){ selectionner(id); majAide(); return; }
    if (p){ S.panneau = null; majPanneau(); }
    majAide(); redessiner();
  }
  /* « Abandonner » (barre d'aide) : il prend la place de « Cotes » ; ignoré pendant 0,5 s après l'entrée dans le mode, le temps du second
     toucher d'un double toucher sur « Cotes » (de même après « Deux points », qui remet t0 à l'heure de son toucher, m146) */
  function abandonnerCotes(){ if (S.cotes && Date.now() - S.cotes.t0 < 500) return; quitterCotes(); }
  /* heure du dernier « Autre trait » : « Deux points » apparaît à sa place (m146 ; garde de deuxPointsCotes) */
  var tAutreCotes = 0;
  /* « Autre trait » : retour à l'étape 'cote' (le panneau se ferme, les cotes réglées sont oubliées) */
  function autreCoteCotes(){
    var C = S.cotes; if (!C || C.deux) return;
    tAutreCotes = Date.now();
    C.etape = 'cote'; C.cands = null; C.k = 0; C.w0 = null; C.ref = null; C.c = null; C.essai = null;
    if (S.panneau === 'cotes'){ S.panneau = null; majPanneau(); }
    majAide(); redessiner();
  }
  /* « Deux points » (m146, D12) : la place se donne par ses distances à deux points touchés. Ignoré pendant 0,5 s après l'apparition du
     bouton (entrée dans le mode, « Autre trait »), le temps du second toucher d'un double toucher. t0 prend l'heure de ce toucher :
     « Abandonner », qui vient à sa place sur un écran étroit, est ignoré à son tour pendant 0,5 s (abandonnerCotes) */
  function deuxPointsCotes(){
    var C = S.cotes; if (!C || C.etape !== 'cote' || C.pour.mesure || C.deux) return;
    if (Date.now() - Math.max(C.t0, tAutreCotes) < 500) return;
    C.deux = {A: null, B: null, d1: null, d2: null, sol: 1}; C.etape = 'p1'; C.t0 = Date.now();
    majAide(); redessiner();
  }
  /* Lignes de référence à tolM mètres au plus du point w : [{l, k, d, i}] ; k : rang du segment le plus proche de la ligne l (de P[k] à
     P[k + 1], ou du dernier sommet au premier pour une ligne fermée qui ne le répète pas). D'abord les lignes au plus près (à 1 px), dans
     l'ordre bâti, limite, complément (lignes superposées), puis les autres par distance. */
  function candidatsCotes(w, tolM){
    var out = [];
    refsCotes().forEach(function(l, i){
      var P = l.P, n = P.length, nb = l.ferme && n >= 3 && Math.hypot(P[n - 1].x - P[0].x, P[n - 1].y - P[0].y) > GEO_EPS ? n : n - 1, best = null;
      for (var k = 0; k < nb; k++){
        var a = P[k], b = P[(k + 1) % n]; if (!(Math.hypot(b.x - a.x, b.y - a.y) > GEO_EPS)) continue;
        var q = projSeg(w, a, b); if (!best || q.d < best.d) best = {l: l, k: k, d: q.d, i: i};
      }
      if (best && best.d <= tolM) out.push(best);
    });
    if (!out.length) return out;
    var dmin = Math.min.apply(null, out.map(function(c){ return c.d; })), eps = 1 / S.vue.s;
    out.sort(function(a, b){
      var pa = a.d <= dmin + eps, pb = b.d <= dmin + eps;
      if (pa !== pb) return pa ? -1 : 1;
      return (pa ? RANG_NAT[a.l.nat] - RANG_NAT[b.l.nat] : a.d - b.d) || a.i - b.i;
    });
    return out;
  }
  /* côté retenu : le côté fusionné de cotesAlignes qui contient le segment touché */
  function choisirRefCotes(){
    var C = S.cotes, c = C.cands[C.k], l = c.l, k = c.k, P = l.P;
    var s = (cotesAlignes(P, l.ferme) || []).filter(function(x){ return x.i0 < x.i1 ? x.i0 <= k && k < x.i1 : x.i0 > x.i1 && (k >= x.i0 || k < x.i1); })[0];
    var A = s ? s.A : P[k], B = s ? s.B : P[(k + 1) % P.length], n = normaleExt(l, k);
    C.ref = {A: {x: A.x, y: A.y}, B: {x: B.x, y: B.y}, n: n, nat: l.nat, dedans: !!n};
    C.c = null; C.essai = null;
  }
  function tapCotes(x, y){
    var C = S.cotes, w = S.vue.monde(x, y), tol = tolCotes();
    /* objet existant (m102) supprimé entre-temps : fin du mode, rien n'est changé */
    if (C.pour.id && !el(C.pour.id)){ quitterCotes(); return; }
    if (C.deux){ tapDeux(w, tol); return; }
    /* nouveau toucher au même point du trait : la ligne superposée suivante (étape 'endroit' ; panneau d'une mesure ouvert : elle est mesurée) */
    var e0 = C.etape !== 'cote' && C.cands && C.cands.length > 1 && C.w0 && S.vue.ecran(C.w0.x, C.w0.y), suivante = !!e0 && Math.hypot(x - e0.x, y - e0.y) <= tol;
    if (C.etape === 'saisie'){
      if (C.pour.mesure && suivante){ C.k = (C.k + 1) % C.cands.length; choisirRefCotes(); mesurerCotes(); return; }
      toast(C.pour.id ? 'Réglez les cotes dans le panneau, puis « Déplacer » ; « Autre trait » change de ligne de référence, « Fermer » revient à la fiche.'
        : 'Réglez les cotes dans le panneau, puis « ' + (C.pour.esc ? 'Poser le départ' : 'Poser') + ' » ; « Fermer » quitte la pose par cotes.', 3500); return;
    }
    if (C.etape === 'cote'){
      var L = candidatsCotes(w, tol / S.vue.s);
      if (!L.length) return;
      C.cands = L; C.k = 0; C.w0 = w; choisirRefCotes();
      /* « Mesurer depuis une façade » : pas d'endroit à toucher, la position de l'objet est mesurée */
      if (C.pour.mesure){ mesurerCotes(); return; }
      C.etape = 'endroit'; majAide(); redessiner(); return;
    }
    if (suivante){ C.k = (C.k + 1) % C.cands.length; choisirRefCotes(); majAide(); redessiner(); return; }
    endroitCotes(w);
  }
  /* m146 : point sous le doigt, à tolM mètres au plus de w : le plus proche des sommets des lignes de référence affichées et des objets
     ponctuels, sauf l'objet déplacé ; à égalité, l'objet. Rend une copie de sa position, ou null */
  function pointDeuxSous(w, tolM){
    var C = S.cotes, coin = null, obj = null;
    refsCotes().forEach(function(l){ l.P.forEach(function(q){ if (!estPt(q)) return; var d = Math.hypot(q.x - w.x, q.y - w.y); if (!coin || d < coin.d) coin = {d: d, x: q.x, y: q.y}; }); });
    S.doc.el.forEach(function(e){ if (e.k !== 'pt' || e.id === C.pour.id || !estPt(e)) return; var d = Math.hypot(e.x - w.x, e.y - w.y); if (!obj || d < obj.d) obj = {d: d, x: e.x, y: e.y}; });
    var q = obj && (!coin || obj.d <= coin.d) ? obj : coin;
    return q && q.d <= tolM ? {x: q.x, y: q.y} : null;
  }
  /* m146 : toucher en mode deux points. Étapes 'p1' et 'p2' : le coin ou l'objet sous le doigt ; le point 2 ouvre le panneau « Cotes »
     (objet déplacé : ses distances actuelles, exactes, et la place de son côté de la droite, Solution 1 s'il est sur elle) */
  function tapDeux(w, tol){
    var C = S.cotes, D = C.deux;
    if (C.etape === 'saisie'){
      toast(C.pour.id ? 'Réglez les cotes dans le panneau, puis « Déplacer » ; « Fermer » revient à la fiche.'
        : 'Réglez les cotes dans le panneau, puis « ' + (C.pour.esc ? 'Poser le départ' : 'Poser') + ' » ; « Fermer » quitte la pose par cotes.', 3500); return;
    }
    var q = pointDeuxSous(w, tol / S.vue.s);
    if (!q){ toast('Touchez un coin ou un objet'); return; }
    if (C.etape === 'p1'){ D.A = q; C.etape = 'p2'; majAide(); redessiner(); return; }
    if (Math.hypot(q.x - D.A.x, q.y - D.A.y) <= DEUX_MIN){ toast('Touchez deux points différents'); return; }
    D.B = q;
    var o = C.pour.id ? el(C.pour.id) : null;
    if (o){
      D.d1 = Math.hypot(o.x - D.A.x, o.y - D.A.y); D.d2 = Math.hypot(o.x - D.B.x, o.y - D.B.y);
      D.sol = (D.B.x - D.A.x) * (o.y - D.A.y) - (D.B.y - D.A.y) * (o.x - D.A.x) >= 0 ? 1 : 2;
    }
    C.etape = 'saisie'; C.essai = null;
    S.sel = null; S.panneau = 'cotes'; fermerPalette(); majPanneau(); majAide(); redessiner();
  }
  /* « Mesurer depuis une façade » (m102) : le panneau rempli par la mesure exacte de la position de l'objet (affichée au centimètre) */
  function mesurerCotes(){
    var o = el(S.cotes.pour.id); if (!o){ quitterCotes(); return; }
    endroitCotes({x: o.x, y: o.y}, true);
  }
  /* endroit touché : mode, coin, distance, décalage et côté pré-remplis (VC.geo.mesurer, arrondis à 5 cm) ; trait ouvert : « Devant » est
     le côté touché. exact (mesure d'un objet existant) : valeurs sans arrondi, VC.geo.placer redonne le point ; décalage nul : côté par défaut */
  function endroitCotes(w, exact){
    var C = S.cotes, r = C.ref, t = unite(r.A, r.B); if (!t) return;
    if (!r.n){ var g = cw(t); r.n = (w.x - r.A.x) * g.x + (w.y - r.A.y) * g.y >= 0 ? g : ccw(t); }
    var m = mesurer(r, w); if (!m) return;
    C.c = exact ? {mode: m.mode, coin: m.coin, d: m.d, e: m.e, cote: m.cote}
      : {mode: m.mode, coin: m.coin, d: Math.round(m.d * 20) / 20, e: Math.round(m.e * 20) / 20, cote: m.cote};
    C.etape = 'saisie'; C.essai = null;
    S.sel = null; S.panneau = 'cotes'; fermerPalette(); majPanneau(); majAide(); redessiner();
  }
  /* changement de mode : le côté choisi garde le même côté du plan (droite ou gauche du prolongement, devant ou derrière) */
  function coteEquivalente(r, c, mode){
    var t = unite(r.A, r.B), w = c.coin === 'A' ? {x: -t.x, y: -t.y} : t, kd = ccw(w), dn = kd.x * r.n.x + kd.y * r.n.y;
    if (mode === 'long') return (c.cote === 'droite') === (dn > 0) ? 'devant' : 'derriere';
    return (c.cote === 'devant') === (dn > 0) ? 'droite' : 'gauche';
  }
  /* direction w de la convention 11.1 : le long, du coin d'origine vers l'autre coin ; dans le prolongement, du coin d'origine vers le
     dehors du côté */
  function directionCotes(r, c){
    var t = unite(r.A, r.B); if (!t) return null;
    return (c.mode === 'prol') === (c.coin === 'A') ? {x: -t.x, y: -t.y} : t;
  }
  /* données d'un départ d'escalier posé par cotes (m108), pour VC.geo.escalierDefauts : coin d'origine O, direction w ; facade : départ
     posé le long d'une façade (ligne de bâti ou trait de complément ; m115 : comme le départ touché sur ce trait, posé sur le bâti), sans
     décalage (moins de 5 mm) et entre ses deux coins ; une limite de parcelle n'en est pas une. Le long, une distance plus grande que le côté
     met le point au-delà de l'autre coin, hors de la façade : il ne compte pas comme posé sur elle (5 mm de tolérance) */
  function cotesDepart(r, c){
    var w = directionCotes(r, c), O = c.coin === 'A' ? r.A : r.B, L = Math.hypot(r.B.x - r.A.x, r.B.y - r.A.y);
    return w ? {O: {x: O.x, y: O.y}, w: w, facade: c.mode === 'long' && (r.nat === 'bati' || r.nat === 'complement') && c.e < 0.005 && c.d <= L + 0.005} : null;
  }
  /* ce que pose l'outil, pour les aides et le panneau « Cotes » : {lib, g} du type ; une destination armée d'un modèle (m127, D10) porte son
     nom, au féminin (« posée ») avec l'article « la » [p] */
  function nomPose(t, m){
    var ty = T[t] || {}, d = m && estDest(t) ? destDe({p: m}) : null;
    return d && d.nom !== ty.lib ? {lib: d.nom, g: d.art === 'la' ? 'f' : ''} : {lib: ty.lib || '', g: ty.g};
  }
  /* objet existant déplacé ou mesuré par cotes (m133 ; M4 de la relecture de m132) : {lib, g, sujet}. lib, pour l'aide : son libellé, comme
     l'en-tête de sa fiche (libDe : « Bidet », « WC + lave-mains ») ; une destination, son nom, comme à la pose (nomPose : « Mare ») ; celui
     du type si l'objet n'existe plus. sujet, pour le panneau : le genre d'un nom libre n'est pas connu, le participe s'accorde au type,
     nommé avant lui (« Autre appareil « Fontaine » déplacé ») ; sinon lib, accordé au genre g */
  function libPour(pour){
    var o = pour.id ? el(pour.id) : null, ty;
    if (!o || o.k !== 'pt'){ ty = T[pour.t] || {}; return {lib: ty.lib || '', g: ty.g}; }
    if (estDest(o.t)) return nomPose(o.t, o.p);
    ty = T[o.t] || {};
    var lib = libDe(o), nm = ty.nomLibre ? nomLibre(o.p) : '';
    return {lib: lib, g: ty.g, sujet: nm ? ty.lib + ' « ' + nm + ' »' : lib};
  }
  function aideCotes(){
    var C = S.cotes, r = C.ref, nb = C.cands ? C.cands.length : 0, h, id = C.pour.id, mes = id && C.pour.mesure, dep = !!C.pour.esc;
    var nat = r ? '<strong>' + esc(NAT_COTES[r.nat] || '') + '</strong>' + (nb > 1 ? ' (' + (C.k + 1) + ' sur ' + nb + ')' : '') : '';
    var autre = '<button type="button" class="vc-b vc-bt" data-a="cotesAutre">' + ico('retour', 18) + 'Autre trait</button>';
    var titre = mes ? 'Mesurer depuis une façade' : id ? 'Déplacer par cotes' : 'Pose par cotes';
    if (C.deux) h = aideDeux();
    else if (C.etape === 'cote') h = '<span><strong>' + (dep ? 'Départ de l\'escalier par cotes' : titre) + '</strong>' + (dep ? '' : ' (' + esc(id ? libPour(C.pour).lib : nomPose(C.pour.t, C.pour.modele).lib) + ')')
      + '. Touchez la façade ou la limite de référence.</span>'
      + (mes ? '' : '<button type="button" class="vc-b vc-bt" data-a="cotesDeux">' + ico('deux', 18) + 'Deux points</button>');
    else if (C.etape === 'endroit') h = '<span>' + nat + '. Touchez ' + (dep ? 'l\'endroit du départ' : (id ? 'le nouvel endroit' : 'l\'endroit') + ' de l\'objet') + (nb > 1 ? ' ; touchez de nouveau le même point du trait pour la ligne suivante' : '') + '.</span>' + autre;
    else h = '<span>' + nat + ' : réglez les cotes dans le panneau, puis « ' + (id ? 'Déplacer' : dep ? 'Poser le départ' : 'Poser') + ' »'
      + (mes && nb > 1 ? ' ; touchez de nouveau le même point du trait pour mesurer depuis la ligne suivante' : '') + '.</span>' + autre;
    return h + '<button type="button" class="vc-b vc-bt" data-a="cotesStop">' + ico('fermer', 18) + 'Abandonner</button>';
  }
  /* m146 : aide du mode deux points ; « Abandonner » suit */
  function aideDeux(){
    var C = S.cotes;
    if (C.etape === 'p1') return '<span>Touchez le point 1 (coin ou objet).</span>';
    if (C.etape === 'p2') return '<span>Touchez le point 2.</span>';
    return '<span><strong>Deux points</strong> : réglez les cotes dans le panneau, puis « ' + (C.pour.id ? 'Déplacer' : C.pour.esc ? 'Poser le départ' : 'Poser') + ' ».</span>';
  }
  function cotesHtml(){
    if (S.cotes.deux) return deuxHtml();
    var C = S.cotes, r = C.ref, c = C.c, prol = c.mode === 'prol', g = coinGauche(r) || 'A';
    var cotes = prol ? [['droite', 'Droite'], ['gauche', 'Gauche']] : r.nat === 'limite' && r.dedans ? [['derriere', 'Intérieur'], ['devant', 'Extérieur']] : [['devant', 'Devant'], ['derriere', 'Derrière']];
    /* objet existant (m102) : « mesuré » ou « déplacé », et « Déplacer » à la place de « Poser » ; départ d'un escalier (m108) : « Poser le départ » */
    var dep = !!C.pour.esc, id = C.pour.id, ty = dep ? {lib: 'Départ de l\'escalier'} : id ? libPour(C.pour) : nomPose(C.pour.t, C.pour.modele), verbe = id ? (C.pour.mesure ? ' mesuré' : ' déplacé') : ' posé';
    var ok = id ? '<button type="button" class="vc-b vc-bt vc-prim" data-a="cotesDeplacer">' + ico('valider', 18) + 'Déplacer</button>'
      : '<button type="button" class="vc-b vc-bt vc-prim" data-a="cotesPoser">' + ico('valider', 18) + (dep ? 'Poser le départ' : 'Poser') + '</button>';
    return '<p class="vc-muet">' + esc(ty.sujet || ty.lib || '') + verbe + (ty.g === 'f' ? 'e' : '') + ' depuis : <strong>' + esc(NAT_COTES[r.nat] || '') + '</strong> (côté de '
        + frNum(Math.hypot(r.B.x - r.A.x, r.B.y - r.A.y), 2) + ' m).</p>'
      + champ('Mode', chipsHtml('mode', [['prol', 'Prolongement'], ['long', 'Le long']], c.mode, {a: 'cotes', label: 'Mode'}))
      + champ('Coin', chipsHtml('coin', [[g, 'Coin gauche'], [g === 'A' ? 'B' : 'A', 'Coin droit']], c.coin, {a: 'cotes', label: 'Coin'}), 'vus du dehors, face au trait')
      + champ('Distance (m)', saisie('d', frNum(c.d, 2), {a: 'cotesNum', num: true, lab: 'Distance en mètres'}), prol ? 'au-delà du coin' : 'le long du trait, depuis le coin')
      + champ('Décalage (m)', saisie('e', frNum(c.e, 2), {a: 'cotesNum', num: true, lab: 'Décalage en mètres'}), 'perpendiculaire au trait')
      + champ('Côté', chipsHtml('cote', cotes, c.cote, {a: 'cotes', label: 'Côté'}))
      + '<div class="vc-fact">' + ok
      + '<button type="button" class="vc-b vc-bt" data-a="cotesFermer">' + ico('fermer', 18) + 'Fermer</button></div>';
  }
  /* m146 : panneau « Cotes » en mode deux points : en-tête, les deux distances, puis les deux places (seulement s'il y en a deux) ou le
     message sans croisement, et les boutons de la façade. solsDeuxVus : ce que montre la partie des places (majSolsDeux) */
  var solsDeuxVus = '';
  function deuxHtml(){
    var C = S.cotes, D = C.deux, dep = !!C.pour.esc, id = C.pour.id, ty = dep ? {lib: 'Départ de l\'escalier'} : id ? libPour(C.pour) : nomPose(C.pour.t, C.pour.modele);
    var ok = id ? '<button type="button" class="vc-b vc-bt vc-prim" data-a="cotesDeplacer">' + ico('valider', 18) + 'Déplacer</button>'
      : '<button type="button" class="vc-b vc-bt vc-prim" data-a="cotesPoser">' + ico('valider', 18) + (dep ? 'Poser le départ' : 'Poser') + '</button>';
    solsDeuxVus = solsDeuxHtml();
    return '<p class="vc-muet">' + esc(ty.sujet || ty.lib || '') + (id ? ' déplacé' : ' posé') + (ty.g === 'f' ? 'e' : '') + ' depuis deux points (à '
        + frNum(Math.hypot(D.B.x - D.A.x, D.B.y - D.A.y), 2) + ' m l\'un de l\'autre).</p>'
      + champ('Distance depuis le point 1 (m)', saisie('d1', frNum(D.d1, 2), {a: 'cotesNum', num: true, lab: 'Distance depuis le point 1 en mètres'}))
      + champ('Distance depuis le point 2 (m)', saisie('d2', frNum(D.d2, 2), {a: 'cotesNum', num: true, lab: 'Distance depuis le point 2 en mètres'}))
      + '<div class="vc-deuxsol">' + solsDeuxVus + '</div>'
      + '<div class="vc-fact">' + ok
      + '<button type="button" class="vc-b vc-bt" data-a="cotesFermer">' + ico('fermer', 18) + 'Fermer</button></div>';
  }
  /* m146 : distances de l'aperçu (la frappe en cours, sinon la saisie enregistrée) */
  function deuxValeurs(){
    var C = S.cotes, D = C.deux, e = C.essai;
    return {d1: e && e.k === 'd1' ? e.v : D.d1, d2: e && e.k === 'd2' ? e.v : D.d2};
  }
  function msgDeux(){ var D = S.cotes.deux; return 'Les deux cotes ne se croisent pas : les deux points sont à ' + frNum(Math.hypot(D.B.x - D.A.x, D.B.y - D.A.y), 2) + ' m l\'un de l\'autre.'; }
  /* places : rien tant qu'une distance manque ou si les cercles se touchent (une seule place) ; le message sans croisement ; sinon les puces */
  function solsDeuxHtml(){
    var D = S.cotes.deux, v = deuxValeurs(); if (v.d1 == null || v.d2 == null) return '';
    var s = deuxCotes(D.A, D.B, v.d1, v.d2);
    if (!s.length) return '<p class="vc-muet"><strong>' + esc(msgDeux()) + '</strong></p>';
    if (s.length < 2) return '';
    return '<div class="vc-champ">' + chipsHtml('sol', [['1', 'Solution 1'], ['2', 'Solution 2']], String(D.sol), {a: 'cotes', label: 'Solution'}) + '</div>';
  }
  /* pendant la frappe : seule la partie des places est refaite, et seulement si elle change (le champ garde le focus, une puce touchée reste) */
  function majSolsDeux(){
    var z = pcorps.querySelector('.vc-deuxsol'), h = solsDeuxHtml();
    if (!z || h === solsDeuxVus) return;
    solsDeuxVus = h; z.innerHTML = h;
  }
  /* m146 : la place choisie (la seule si les cercles se touchent) ; toast et null si une distance manque ou sans croisement. Objet déplacé à
     moins de 1 mm de la seule place (il est à moins de 1 mm de la droite des deux points) : sa position, pour que « Déplacer » sans rien
     changer ne le bouge pas */
  function pointDeux(){
    var C = S.cotes, D = C.deux, s, o;
    if (D.d1 == null || D.d2 == null){ toast('Saisissez les deux distances.'); return null; }
    s = deuxCotes(D.A, D.B, D.d1, D.d2);
    if (!s.length){ toast(msgDeux(), 4000); return null; }
    if (s.length > 1) return s[D.sol === 2 ? 1 : 0];
    o = C.pour.id ? el(C.pour.id) : null;
    return o && Math.hypot(o.x - s[0].x, o.y - s[0].y) < DEUX_TOL ? {x: o.x, y: o.y} : s[0];
  }
  function actionCotes(a, b){
    var C = S.cotes; if (!C || C.etape !== 'saisie' || !(C.c || C.deux)) return;
    if (a === 'cotesFermer'){ quitterCotes(); return; }
    if (a === 'cotesPoser'){ if (C.pour.esc) poserDepartParCotes(); else if (!C.pour.id) poserParCotes(); return; }
    if (a === 'cotesDeplacer'){ if (C.pour.id) deplacerParCotes(); return; }
    /* m146 : place choisie */
    if (C.deux){ if (b.dataset.k === 'sol' && (b.dataset.v === '1' || b.dataset.v === '2')){ C.deux.sol = +b.dataset.v; majPanneau(); redessiner(); } return; }
    var k = b.dataset.k, v = b.dataset.v, c = C.c;
    if (k === 'mode' && (v === 'prol' || v === 'long')){ if (v !== c.mode){ c.cote = coteEquivalente(C.ref, c, v); c.mode = v; } }
    else if (k === 'coin' && (v === 'A' || v === 'B')) c.coin = v;
    else if (k === 'cote' && /^(droite|gauche|devant|derriere)$/.test(v)) c.cote = v;
    else return;
    majPanneau(); redessiner();
  }
  /* distance ou décalage : nombre positif ou nul (virgule ou point) ; fin : saisie enregistrée (événement change), sinon aperçu seulement.
     Valeur refusée : toast des valeurs refusées, la valeur précédente reste ; la valeur saisie est gardée telle quelle, affichée à 1 cm. */
  function saisieCotes(b, fin){
    var C = S.cotes, k = b.dataset.k; if (!C || C.etape !== 'saisie') return;
    if (C.deux){ saisieDeux(b, fin); return; }
    if (!C.c || (k !== 'd' && k !== 'e')) return;
    var x = num(String(b.value).trim());
    if (!fin){ C.essai = x != null && x >= 0 ? {k: k, v: x} : null; redessiner(); return; }
    C.essai = null;
    if (x == null || x < 0){ C.refus = Date.now(); toast('Nombre attendu, par exemple 0,80'); b.value = frNum(C.c[k], 2); redessiner(); return; }
    C.c[k] = x; b.value = frNum(x, 2); redessiner();
  }
  /* m146 : distance depuis le point 1 ou 2, comme saisieCotes ; les places du panneau et l'aperçu suivent la frappe */
  function saisieDeux(b, fin){
    var C = S.cotes, D = C.deux, k = b.dataset.k; if (k !== 'd1' && k !== 'd2') return;
    var x = num(String(b.value).trim());
    if (!fin){ C.essai = x != null && x >= 0 ? {k: k, v: x} : null; majSolsDeux(); redessiner(); return; }
    C.essai = null;
    if (x == null || x < 0){ C.refus = Date.now(); toast('Nombre attendu, par exemple 0,80'); b.value = frNum(D[k], 2); majSolsDeux(); redessiner(); return; }
    D[k] = x; b.value = frNum(x, 2); majSolsDeux(); redessiner();
  }
  /* angle d'un objet orientable posé par cotes, comme poserObjet : avec l'orientation automatique, celui du côté (une gargouille : celui
     de la normale, vers le dehors de la ligne, ou vers le côté touché d'un trait ouvert) ; sans, celui de la rotation du plan */
  function angleCotes(t, r){
    if (!T[t] || !T[t].oriente) return null;
    if (!aideOn('orienter') || !r) return Math.round(((S.doc.rot || 0) * 180 / Math.PI) * 10) / 10;
    var u = unite(r.A, r.B); if (!u) return null;
    var a = u;
    if (t === 'gargouille' && r.n){ var g = cw(u); a = r.n.x * g.x + r.n.y * g.y > 0 ? g : ccw(u); }
    return Math.round(((Math.atan2(a.y, a.x) * 180 / Math.PI) % 360 + 360) % 360 * 10) / 10;
  }
  /* D1 : point dans un bâti fermé du fond affiché */
  function dansBati(P){ return refsCotes(['bati']).some(function(l){ return l.ferme && l.aire !== 0 && dansPolygone(P, l.P) === true; }); }
  /* « Poser » : l'objet exactement au point calculé (VC.geo.placer), sans accroche, ni raccord, ni insertion dans un tuyau, ni attache à
     un mur ; valeurs par défaut de poserObjet ; une seule annulation ; puis sa fiche, et fin du mode */
  function poserParCotes(){
    quitterSaisie();
    var C = S.cotes; if (!C || C.etape !== 'saisie' || !(C.c || C.deux)) return;
    /* une valeur vient d'être refusée en quittant le champ (toucher sur « Poser ») : rien n'est posé, le toast l'explique */
    if (C.refus && Date.now() - C.refus < 800) return;
    var t = C.pour.t, P = C.deux ? pointDeux() : placer(C.ref, C.c);
    if (C.deux && !P) return;
    if (!T[t] || !P){ toast('Position incalculable : vérifiez les cotes.'); return; }
    instantane();
    var o = {id: uid(), k: 'pt', t: t, x: P.x, y: P.y, p: defautsPt(t, C.pour.modele), lab: null}, ang = angleCotes(t, C.ref);
    if (ang != null) o.p.a = ang;
    S.doc.el.push(o);
    analyse();
    if (!T[t].sansEtiquette) o.lab = placerEtiquette(S.doc, S.an, o, E(), idx()) || null;
    var dedans = dansBati(P);
    S.cotes = null; S.panneau = null;
    changement({garderPanneau: true}); selectionner(o.id); majAide(); vibrer();
    if (dedans) toast('Le point tombe dans le bâti : l\'objet est posé quand même. Vérifiez les cotes (« Annuler » le retire).', 5000);
  }
  /* « Poser le départ » (m108) : le départ de l'escalier, seul point du brouillon, exactement au point calculé (VC.geo.placer), sans accroche
     ni redressement ; ses données (cotesDepart) restent sur le brouillon pour le côté et la montée proposés à la fin. Aucun pas
     d'annulation : le brouillon n'est pas dans l'historique. Fin du mode ; l'outil Escalier attend la fin. Même garde-fou que « Poser »
     après une valeur refusée ; D1 : point dans le bâti, avertissement sans refus. */
  function poserDepartParCotes(){
    quitterSaisie();
    var C = S.cotes; if (!C || C.etape !== 'saisie' || !(C.c || C.deux) || !C.pour.esc) return;
    if (C.refus && Date.now() - C.refus < 800) return;
    var o = S.outil; if (o.k !== 'ln' || !OUTILS_LN[o.id] || OUTILS_LN[o.id].t !== 'esc'){ quitterCotes(); return; }
    /* m146 : par deux points, ni données de départ (b.cotes), ni aide, ni bâti : le côté et la montée se proposent comme pour un départ touché */
    var P = C.deux ? pointDeux() : placer(C.ref, C.c), dc = P && !C.deux ? cotesDepart(C.ref, C.c) : null;
    if (C.deux && !P) return;
    if (!P || (!dc && !C.deux)){ toast('Position incalculable : vérifiez les cotes.'); return; }
    var dedans = dansBati(P);
    S.cotes = null; S.panneau = null; S.sel = null;
    S.brouillon = dc ? {outil: o.id, pts: [{x: P.x, y: P.y, snap: null, aide: dc.facade ? 'facade' : null, surBati: dc.facade === true, doigt: null}], cotes: dc}
      : {outil: o.id, pts: [{x: P.x, y: P.y, snap: null, aide: null, surBati: false, doigt: null}]};
    majPanneau(); majAide(); redessiner(); vibrer();
    if (dedans) toast('Le point tombe dans le bâti : le départ est posé quand même. Vérifiez les cotes (« Point » le retire).', 5000);
  }
  /* « Déplacer » (m102) : l'objet existant exactement au point calculé, par deplacerObjet (m104) : seuls o.x et o.y changent, les bouts de
     tracé attachés suivent, ni accroche, ni raccord, ni insertion ; un seul pas d'annulation, aucun si rien ne bouge. Puis fin du mode :
     l'objet reste choisi et sa fiche se rouvre. Même garde-fou que « Poser » après une valeur refusée. */
  function deplacerParCotes(){
    quitterSaisie();
    var C = S.cotes; if (!C || C.etape !== 'saisie' || !(C.c || C.deux) || !C.pour.id) return;
    if (C.refus && Date.now() - C.refus < 800) return;
    var id = C.pour.id; if (!el(id)){ quitterCotes(); return; }
    var P = C.deux ? pointDeux() : placer(C.ref, C.c); if (!P){ if (!C.deux) toast('Position incalculable : vérifiez les cotes.'); return; }
    var dedans = dansBati(P);
    S.cotes = null; S.sel = {id: id, sommet: null}; S.panneau = 'fiche';
    var bouge = deplacerObjet(id, P.x, P.y);
    if (!bouge) selectionner(id);
    majAide();
    if (!bouge) return;
    vibrer();
    if (dedans) toast('Le point tombe dans le bâti : l\'objet est déplacé quand même. Vérifiez les cotes (« Annuler » le ramène).', 5000);
  }
  /* repères temporaires (surcouche) : le côté retenu surligné et son prolongement en tirets ; à l'étape de saisie, l'objet fantôme au point
     calculé (départ d'un escalier : une petite croix) et les deux cotes en tirets (d le long du côté ou du prolongement, e perpendiculaire) */
  function dessinerCotes(){
    if (S.cotes.deux){ dessinerDeux(); return; }
    var C = S.cotes, r = C.ref, A = S.vue.ecran(r.A.x, r.A.y), B = S.vue.ecran(r.B.x, r.B.y), L = Math.hypot(B.x - A.x, B.y - A.y);
    if (!(L > 0)) return;
    var ux = (B.x - A.x) / L, uy = (B.y - A.y) / L, loin = S.vue.w + S.vue.h, or = '#d4650a', ac = '#0F5C63';
    ctx.save(); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.strokeStyle = 'rgba(212,101,10,.55)'; ctx.lineWidth = 9; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(A.x - ux * loin, A.y - uy * loin); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x + ux * loin, B.y + uy * loin);
    ctx.setLineDash([8, 5]); ctx.strokeStyle = or; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
    [A, B].forEach(function(q){ ctx.beginPath(); ctx.arc(q.x, q.y, 5, 0, 2 * Math.PI); ctx.fillStyle = or; ctx.fill(); });
    var c = C.etape === 'saisie' && C.c ? Object.assign({}, C.c) : null;
    if (c && C.essai) c[C.essai.k] = C.essai.v;
    var P = c ? placer(r, c) : null;
    if (P){
      var O = c.coin === 'A' ? r.A : r.B, w = directionCotes(r, c);
      var eO = S.vue.ecran(O.x, O.y), eQ = S.vue.ecran(O.x + c.d * w.x, O.y + c.d * w.y), eP = S.vue.ecran(P.x, P.y);
      ctx.beginPath(); ctx.moveTo(eO.x, eO.y); ctx.lineTo(eQ.x, eQ.y); ctx.lineTo(eP.x, eP.y); ctx.setLineDash([6, 4]); ctx.strokeStyle = ac; ctx.lineWidth = 2.5; ctx.stroke(); ctx.setLineDash([]);
      ctx.font = '700 12px Barlow, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.fillStyle = ac;
      [[eO, eQ, c.d], [eQ, eP, c.e]].forEach(function(s){
        if (Math.hypot(s[1].x - s[0].x, s[1].y - s[0].y) < 4) return;
        var lb = frNum(s[2], 2) + ' m', mx = (s[0].x + s[1].x) / 2, my = (s[0].y + s[1].y) / 2 - 6; ctx.strokeText(lb, mx, my); ctx.fillText(lb, mx, my);
      });
      /* départ d'un escalier (m108) : une petite croix au point calculé, à la place d'un symbole */
      if (C.pour.esc){
        ctx.beginPath(); ctx.moveTo(eP.x - 7, eP.y - 7); ctx.lineTo(eP.x + 7, eP.y + 7); ctx.moveTo(eP.x - 7, eP.y + 7); ctx.lineTo(eP.x + 7, eP.y - 7);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = ac; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.restore(); return;
      }
      /* objet existant (m102) : son symbole, avec son angle et sa couleur ; sinon celui de l'outil, avec les valeurs de la pose */
      var o = C.pour.id ? el(C.pour.id) : null, ty = o ? o.t : C.pour.t, e = o || {k: 'pt', t: ty, p: defautsPt(ty, C.pour.modele)}, ang = o ? (o.p && o.p.a) || 0 : angleCotes(ty, r);
      ctx.globalAlpha = .55;
      if (ty === 'zone'){ ctx.beginPath(); ctx.arc(eP.x, eP.y, Math.max(10, (num(e.p.r) || 1.5) * S.vue.s), 0, 2 * Math.PI); ctx.setLineDash([5, 4]); ctx.strokeStyle = rgbCss(RES.ANN.rgb); ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]); }
      else dessinerPrims(ctx, primitives(e, couleurPt(e, o ? S.an : null), angleSymbole(ty, ang, S.doc.rot || 0)), eP.x, eP.y, Math.max(S.vue.s * E() / 1000, (ty === 'jonction' ? 4 : 8.5) / rayonSymbole(ty)));
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }
  /* m146 : repères du mode deux points (écran seulement) : les points touchés, numérotés ; à l'étape de saisie, les cercles des distances
     données, en tirets, et l'objet fantôme à chaque place possible, la choisie en plein (une seule si les cercles se touchent, aucune sans
     croisement) */
  function dessinerDeux(){
    var C = S.cotes, D = C.deux, or = '#d4650a', ac = '#0F5C63', v = deuxValeurs(), o = null, ty = null, e = null, ang = null;
    if (!C.pour.esc){ o = C.pour.id ? el(C.pour.id) : null; ty = o ? o.t : C.pour.t; e = o || {k: 'pt', t: ty, p: defautsPt(ty, C.pour.modele)}; ang = o ? (o.p && o.p.a) || 0 : angleCotes(ty, null); }
    ctx.save(); ctx.lineCap = 'round';
    if (C.etape === 'saisie' && D.A && D.B){
      [[D.A, v.d1], [D.B, v.d2]].forEach(function(q){
        if (q[1] == null) return;
        var c = S.vue.ecran(q[0].x, q[0].y), r = q[1] * S.vue.s; if (!(r >= 0.5)) return;
        ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, 2 * Math.PI); ctx.setLineDash([6, 4]); ctx.strokeStyle = ac; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
      });
      var s = v.d1 != null && v.d2 != null ? deuxCotes(D.A, D.B, v.d1, v.d2) : [], ch = s.length === 1 || D.sol !== 2 ? 0 : 1;
      s.forEach(function(P, i){
        var eP = S.vue.ecran(P.x, P.y);
        ctx.globalAlpha = i === ch ? 1 : .35;
        /* départ d'un escalier : une petite croix, comme depuis une façade */
        if (C.pour.esc){
          ctx.beginPath(); ctx.moveTo(eP.x - 7, eP.y - 7); ctx.lineTo(eP.x + 7, eP.y + 7); ctx.moveTo(eP.x - 7, eP.y + 7); ctx.lineTo(eP.x + 7, eP.y - 7);
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = ac; ctx.lineWidth = 2.5; ctx.stroke();
        }
        else if (ty === 'zone'){ ctx.beginPath(); ctx.arc(eP.x, eP.y, Math.max(10, (num(e.p.r) || 1.5) * S.vue.s), 0, 2 * Math.PI); ctx.setLineDash([5, 4]); ctx.strokeStyle = rgbCss(RES.ANN.rgb); ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]); }
        else dessinerPrims(ctx, primitives(e, couleurPt(e, o ? S.an : null), angleSymbole(ty, ang, S.doc.rot || 0)), eP.x, eP.y, Math.max(S.vue.s * E() / 1000, (ty === 'jonction' ? 4 : 8.5) / rayonSymbole(ty)));
        ctx.globalAlpha = 1;
      });
    }
    ctx.font = '700 12px Barlow, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    [D.A, D.B].forEach(function(q, i){
      if (!q) return;
      var c = S.vue.ecran(q.x, q.y);
      ctx.beginPath(); ctx.arc(c.x, c.y, 6, 0, 2 * Math.PI); ctx.fillStyle = or; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
      ctx.lineWidth = 3; ctx.strokeText(String(i + 1), c.x, c.y - 9); ctx.fillText(String(i + 1), c.x, c.y - 9);
    });
    ctx.restore();
  }
  function poserTexte(x, y){
    demander('Texte sur le plan', '', function(txt){
      if (!String(txt || '').trim()) return;
      instantane(); var w = S.vue.monde(x, y), o = {id: uid(), k: 'tx', x: w.x, y: w.y, txt: String(txt).trim(), taille: 2.5}; S.doc.el.push(o); S.sel = {id: o.id, sommet: null}; S.panneau = 'fiche'; changement();
    });
  }
  /* fin automatique : pendant une seconde, comme sur le plan, un toucher sur la fiche qui vient de s'ouvrir sous le doigt, là où le tronçon
     s'est terminé (habitude « toucher à nouveau pour terminer »), est ignoré une fois avec l'explication, son relâcher et son clic aussi ;
     ailleurs sur la fiche, le toucher agit aussitôt */
  var panAvale = 0, panSynth = 0, panAppui = false;
  /* au doigt, le navigateur produit à la fin d'un toucher sur le plan (pose d'un objet, sélection, fin de tracé) un clic et des événements
     souris visant ce qui est alors sous le doigt : la fiche qui vient de s'ouvrir ; sans appui sur la fiche, ils sont avalés sans message (400 ms).
     Le clavier n'est jamais filtré (clic sans compte d'appuis : Entrée ou Espace sur un bouton) */
  function protegerPanneau(){ panSynth = Date.now() + 400; panAppui = false; }
  ['mousedown', 'mouseup'].forEach(function(type){
    pan.addEventListener(type, function(ev){ if (Date.now() < panSynth && !panAppui){ ev.stopPropagation(); ev.preventDefault(); } }, true);
  });
  /* second toucher tombé sur ce qui vient de se placer sous le doigt (la fiche qui s'ouvre, les barres de navigation et d'aide déplacées
     à côté d'elle) : habitude « toucher à nouveau pour terminer » après une fin automatique, ou second toucher d'un double toucher qui a posé
     ou choisi un objet ; ignoré une fois, au même endroit seulement, et avec lui, une seule fois, le toucher qui le suit aussitôt (triple
     toucher : avant la fin de la fenêtre de la garde, 600 ms après une pose ou un choix, 1 s après une fin, comptée depuis le relâcher du
     toucher ignoré, à moins de 48 px ; le suivant agit). Rend l'explication, ou '' */
  function secondToucher(ev, fiche){
    var t = Date.now(), r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, ar = S.avaleRepete;
    if (ar && t - ar.t < ar.w && Math.hypot(x - ar.x, y - ar.y) < 48){ S.avaleRepete = null; return ar.m; }
    /* un toucher qui n'est pas celui qui suit aussitôt (ailleurs, ou trop tard) met fin à la chaîne */
    S.avaleRepete = null;
    var fa = S.finAuto && t - S.finAuto.t < 1000 ? S.finAuto : S.gardeFiche && t - S.gardeFiche.t < 600 ? S.gardeFiche : null; if (!fa) return '';
    var R0 = fa.r || 48; if (Math.hypot(x - fa.tx, y - fa.ty) >= R0 && (fa.x == null || Math.hypot(x - fa.x, y - fa.y) >= R0)) return '';
    /* sur une barre, hors d'un bouton (texte de la barre d'aide) : rien à toucher de nouveau, il faut fermer la fiche pour atteindre le plan */
    var bouton = !fiche && !!(ev.target && ev.target.closest && ev.target.closest('button'));
    var fin = fa === S.finAuto, m = fin ? msgFinSous(fa, fiche, bouton)
      : fa.cotes ? (fiche ? 'Le panneau « Cotes » vient de s\'ouvrir sous le doigt : touchez-le de nouveau pour vous en servir.' : bouton ? 'Ce bouton vient de se placer sous le doigt (panneau « Cotes » ouvert) : touchez-le de nouveau pour vous en servir.' : 'Cette barre vient de se placer sous le doigt (panneau « Cotes » ouvert).')
      : fiche ? 'La fiche vient de s\'ouvrir sous le doigt : touchez-la de nouveau pour la modifier.' : bouton ? 'Ce bouton vient de se placer sous le doigt (fiche ouverte) : touchez-le de nouveau pour vous en servir.' : 'Cette barre vient de se placer sous le doigt (fiche ouverte) : fermez la fiche pour toucher le plan dessous.';
    /* t : relâcher du toucher ignoré, noté par les écouteurs qui avalent son relâcher (à défaut, son appui) */
    S.finAuto = null; S.gardeFiche = null; S.avaleRepete = {t: t, x: x, y: y, m: m, w: fin ? 1000 : 600}; return m;
  }
  var msgAvale = '';
  /* le relâcher et le clic du toucher ignoré sont avalés, quel que soit le compte d'appuis du clic (nul quand l'appui a été annulé) ;
     l'attente est levée par l'appui suivant (un toucher voulu agit) et par toute touche du clavier (le clavier n'est jamais filtré) */
  pan.addEventListener('pointerdown', function(ev){
    panAppui = true;
    var m = secondToucher(ev, true); if (!m){ panAvale = 0; return; }
    msgAvale = m; panAvale = Date.now() + 700; ev.stopPropagation(); ev.preventDefault();
  }, true);
  /* barres de navigation et d'aide, déplacées à côté de la fiche */
  var barreAvale = 0, barreMsg = '';
  [R.querySelector('.vc-nav'), aide].forEach(function(barre){
    barre.addEventListener('pointerdown', function(ev){ var m = secondToucher(ev, false); if (!m){ barreAvale = 0; return; } barreMsg = m; barreAvale = Date.now() + 700; ev.stopPropagation(); ev.preventDefault(); }, true);
    ['pointerup', 'click'].forEach(function(type){
      barre.addEventListener(type, function(ev){
        if (Date.now() >= barreAvale) return;
        ev.stopPropagation(); ev.preventDefault();
        if (type === 'pointerup' && S.avaleRepete) S.avaleRepete.t = Date.now();
        if (type === 'click'){ barreAvale = 0; toast(barreMsg, 3500); }
      }, true);
    });
  });
  document.addEventListener('keydown', function(){ panAvale = 0; barreAvale = 0; }, true);
  ['pointerup', 'click'].forEach(function(type){
    pan.addEventListener(type, function(ev){
      var t = Date.now();
      if (t < panSynth && !panAppui && !(type === 'click' && !ev.detail)){ ev.stopPropagation(); ev.preventDefault(); if (type === 'click') panSynth = 0; return; }
      if (t >= panAvale) return;
      ev.stopPropagation(); ev.preventDefault();
      if (type === 'pointerup' && S.avaleRepete) S.avaleRepete.t = t;
      if (type === 'click'){ panAvale = 0; toast(msgAvale, 3500); }
    }, true);
  });
  function terminerTrace(auto){
    var b = S.brouillon; S.brouillon = null;
    if (!b || b.pts.length < 2){ majAide(); redessiner(); return; }
    instantane();
    var oo = OUTILS_LN[b.outil], sommets = [];
    /* sommets visés, repérés avant tout raccord : un raccord inséré dans un tracé décale les sommets qui le suivent */
    var vises = b.pts.map(function(q){ var s = q.snap, lv = s && s.type === 'som' ? el(s.ligne) : null; return lv ? lv.v[s.i] || null : null; });
    b.pts.forEach(function(q, k){
      var s = q.snap;
      if (s && s.type === 'som' && vises[k]){ var lv = el(s.ligne), ni = lv ? lv.v.indexOf(vises[k]) : -1; if (ni >= 0 && ni !== s.i) s = {type: 'som', ligne: s.ligne, i: ni, x: s.x, y: s.y, a: s.a}; }
      if (s && s.type === 'obj' && el(s.id)){ var ob = el(s.id); sommets.push({x: ob.x, y: ob.y, a: ob.id}); }
      else if (s && (s.type === 'som' || s.type === 'seg') && !estComplement(oo.t)){
        if (b.prolonge && s.type === 'som' && s.ligne === b.prolonge.id){ var lp = el(s.ligne); sommets.push({x: q.x, y: q.y, a: lp && lp.v[s.i] ? lp.v[s.i].a : null, propre: true}); return; }
        var j = jonctionSur(S.doc, s); sommets.push(j ? {x: j.x, y: j.y, a: j.id} : {x: q.x, y: q.y, a: null});
      }
      else sommets.push({x: q.x, y: q.y, a: null});
    });
    var l;
    if (b.prolonge && el(b.prolonge.id)){
      l = el(b.prolonge.id); var neufs = sommets.slice(1).map(function(v){ return {x: v.x, y: v.y, a: v.a || null}; });
      if (b.prolonge.debut) l.v = neufs.reverse().concat(l.v); else l.v = l.v.concat(neufs);
    } else {
      l = {id: uid(), k: 'ln', t: oo.t, v: sommets.map(function(v){ return {x: v.x, y: v.y, a: v.a || null}; }), p: defautsLn(oo.t, oo.p), lab: null};
      S.doc.el.push(l);
    }
    dedoublonner(l);
    if (l.v.length < 2){ S.doc.el = S.doc.el.filter(function(x){ return x.id !== l.id; }); S.undo.pop(); majAide(); redessiner(); return; }
    /* escalier neuf : largeur, marches, côté hors du bâti affiché (et des contours fermés de complément, m139) et sens de la montée proposés
       depuis le plan (VC.geo.escalierDefauts, mêmes lignes que le fantôme : refsEscalier) ; départ posé par cotes (m108) : ses données
       (b.cotes) proposent le côté et la montée, puis s'oublient avec le brouillon. Un bout calé au milieu d'une façade ou au pied d'une
       perpendiculaire sur elle (m112) compte comme posé sur la façade (aideEscalier) */
    if (l.t === 'esc'){ var pe = escalierDefauts(l.v[0], l.v[1], refsEscalier(), aideEscalier(b.pts[0]), aideEscalier(b.pts[b.pts.length - 1]), b.cotes); if (pe) l.p = pe; }
    analyse();
    if (!l.lab && texteEtiquette(l, S.an)) l.lab = placerEtiquette(S.doc, S.an, l, E(), idx());
    /* fin discrète (arrière-plan, « Retour ») : le panneau ouvert reste tel quel (un choix de fichier en cours n'est pas perdu) */
    if (auto === 'discret'){ changement({garderPanneau: true}); majAide(); return; }
    S.sel = {id: l.id, sommet: null}; S.panneau = 'fiche';
    changement(); rendreVisible(l.id); majAide();
    /* drain (m124) : « Drain ajouté », « Drain d'infiltration ajouté » ; un drain d'infiltration disperse dans le sol, comme le dit la tête de sa fiche */
    var r = l.t === 'tr' ? resLigne(l, S.an) : null, disp = r && r !== 'PRJ' && drainDe(l) === 'infiltration';
    toast(nomTrace(l.t, l.p) + ' ajouté' + (r ? (disp ? ' : dispersion dans le sol' : r === 'INC' ? ' : réseau à préciser' : r === 'MIX' ? ' : plusieurs réseaux atteints' : ' : réseau ' + libRes(r) + (RES[l.p.res] ? '' : ' déduit')) : '') + ' · ' + frNum(Math.round(longueur(lignePts(l, idx())) * 10) / 10) + ' m');
  }
  function annulerTrace(){ S.brouillon = null; majAide(); redessiner(); }
  /* « Abandonner » du tracé en cours, dans la barre d'aide. Avec l'outil Escalier, « Cotes » prend aussitôt sa place (m108) : ce bouton
     est ignoré pendant 0,5 s, le temps du second toucher d'un double toucher (comme « Abandonner » après « Cotes », abandonnerCotes) */
  var tAbandonTrace = 0;
  function abandonnerTrace(){ tAbandonTrace = Date.now(); annulerTrace(); }
  function boutonCotes(){ if (Date.now() - tAbandonTrace >= 500) entrerCotes(); }
  function retirerPoint(){ if (S.brouillon){ S.brouillon.pts.pop(); if (!S.brouillon.pts.length) S.brouillon = null; majAide(); redessiner(); } }
  function vibrer(){ try { if (global.navigator && navigator.vibrate) navigator.vibrate(12); } catch(e){} }

  /* --- sélection et outils --- */
  function selectionner(id){ S.sel = id ? {id: id, sommet: null} : null; if (id) S.panneau = 'fiche'; majPanneau(); if (id) rendreVisible(id); redessiner(); }
  /* l'élément choisi ne doit pas rester caché sous la fiche : la vue glisse juste assez */
  function rendreVisible(id){
    var e = el(id); if (!e || pan.hidden) return;
    var a = e.k === 'ln' ? ancre(e, idx()) : {x: e.x, y: e.y}, p = S.vue.ecran(a.x, a.y), r = pan.getBoundingClientRect(), r0 = R.getBoundingClientRect(), dx = 0, dy = 0;
    if (r.width < r0.width * .9){ var lim = r.left - r0.left - 70; if (p.x > lim) dx = p.x - lim; }
    else { var limy = r.top - r0.top - 70; if (p.y > limy) dy = p.y - limy; }
    if (!dx && !dy) return;
    var c0 = S.vue.monde(S.vue.w / 2, S.vue.h / 2), c1 = S.vue.monde(S.vue.w / 2 + dx, S.vue.h / 2 + dy);
    S.vue.cx += c1.x - c0.x; S.vue.cy += c1.y - c0.y; enregistrerVue();
  }
  /* plan tourné (r0 : orientation d'avant) : les étiquettes de tracé posées d'office sont reposées le long de leur trait ; celles placées à la
     main et les bulles déplacées tournent avec le dessin, à la même place par rapport à lui */
  function replacerTraces(r0){
    var I = idx(), r1 = S.doc.rot || 0, tourne = Math.abs(r1 - (r0 || 0)) > 1e-12;
    /* décalage noté dans les axes du plan d'avant : tourné avec le dessin */
    function suivre(o){ var w = depuisPlan(o.dx, o.dy, r0 || 0), q = versPlan(w.x, w.y, r1); o.dx = q.x; o.dy = q.y; }
    analyse();
    S.doc.el.forEach(function(x){
      if (!x.lab || x.lab.off) return;
      /* placée à la main, ou posée par « Espacer » (ecart) : elle suit le dessin (positions propres, m169) */
      if (x.lab.main || x.lab.ecart){ if (tourne) suivre(x.lab); }
      else if (x.k === 'ln') x.lab = placerEtiquette(S.doc, S.an, x, E(), I) || x.lab;
    });
    if (tourne){
      Object.keys(S.doc.decisions || {}).forEach(function(k){ var d = S.doc.decisions[k]; if (d && d.bulle) suivre(d.bulle); });
      (S.doc.anomManu || []).forEach(function(m){ if (m.bulle) suivre(m.bulle); });
    }
    /* positions propres de l'avant-projet et écarts des textes libres (m169) */
    tournerPlans(S.doc, r0 || 0, r1, I);
  }
  function choisirOutil(o){
    fermerMenu();
    if (S.brouillon && S.brouillon.pts.length >= 2) terminerTrace(); else S.brouillon = null;
    /* l'outil est gardé tel quel : pour une destination, avec son modèle (o.modele, m127 ; D10), que les deux poses copient */
    S.outil = o; S.aligner = null; S.relier = null; S.apercu = null; S.placer = null; S.reunir = null;
    /* un autre outil met fin à la pose par cotes (m101), panneau « Cotes » compris */
    if (S.cotes){ S.cotes = null; if (S.panneau === 'cotes'){ S.panneau = null; majPanneau(); } }
    R.querySelectorAll('.vc-o').forEach(function(b){ var on = o.k === 'main' ? b.dataset.outil === 'main' : b.dataset.pal === o.pal; b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    /* barre « Où est la parcelle … ? » (m182) : effacée au premier outil choisi ; le retour à la main ne la rend pas */
    if (o.k !== 'main') S.ouEst = null;
    fermerPalette(); fermerAccroches(); majAide(); redessiner();
  }
  function ouvrirPalette(k){
    if (S.palette === k){ fermerPalette(); return; }
    S.palette = k; var P = PALETTES[k], items = [];
    /* destinations ajoutées (m128 ; D10) : après « Autre destination », un item par modèle de la tablette ('pt:exutoire:<id>'), puis
       « + Nouvelle destination » ; ajoutés à chaque ouverture (PALETTES est figé au chargement). Nom, symbole et état actif viennent du
       modèle ; « Autre destination » n'est active que sans modèle de la tablette, ni les champs d'une destination posée (m144, « La même »
       face à une destination absente de la palette : l'outil porte ses champs, sans identifiant ; relecture M2, M11) */
    P.items.forEach(function(it){ items.push(it); if (it === 'pt:exutoire'){ S.exutoires.forEach(function(m){ items.push('pt:exutoire:' + m.id); }); items.push('nv:exutoire'); } });
    pal.innerHTML = '<h3>' + esc(P.lib) + '</h3><div class="vc-pgrille">' + items.map(function(it){
      var q = it.split(':'), lib, sous = '', svg, actif = false, m = q[0] === 'pt' && q[2] ? modeleExu(q[2]) : null;
      if (m){ lib = m.nom; svg = symboleSvg(q[1], 38, defautsPt(q[1], m)); actif = S.outil.k === 'pt' && S.outil.t === q[1] && S.outil.mid === m.id; }
      else if (q[0] === 'pt'){ lib = T[q[1]].lib; svg = symboleSvg(q[1], 38); actif = S.outil.k === 'pt' && S.outil.t === q[1] && !S.outil.mid && !S.outil.modele; }
      else if (q[0] === 'nv'){ lib = '+ Nouvelle destination'; svg = '<span class="vc-ptx">' + ico('plus', 30) + '</span>'; }
      else if (q[0] === 'ln'){ var oo = OUTILS_LN[q[1]]; lib = oo.lib; sous = oo.sous || ''; svg = oo.relier ? '<span class="vc-ptx">' + ico('relier', 30) + '</span>' : oo.t === 'esc' ? escalierSvg(38) : sorteDrain(oo.p && oo.p.drain) ? drainSvg(oo.p.drain, 38) : traitSvg(oo.res, oo.st, 38); actif = S.outil.k === 'ln' && S.outil.id === q[1]; }
      else { lib = 'Texte libre'; svg = '<span class="vc-ptx">' + ico('texte', 30) + '</span>'; actif = S.outil.k === 'tx'; }
      return '<button type="button" class="vc-pitem" data-item="' + it + '" aria-pressed="' + actif + '">' + svg + '<span>' + esc(lib) + (sous ? '<small>' + esc(sous) + '</small>' : '') + '</span></button>';
    }).join('') + '</div>';
    pal.hidden = false;
    R.querySelectorAll('.vc-o').forEach(function(b){ if (b.dataset.pal) b.classList.toggle('ouvert', b.dataset.pal === k); });
  }
  function fermerPalette(){ S.palette = null; pal.hidden = true; R.querySelectorAll('.vc-o').forEach(function(b){ b.classList.remove('ouvert'); }); }
  pal.addEventListener('click', function(ev){
    var b = ev.target.closest('[data-item]'); if (!b) return;
    var q = b.dataset.item.split(':'), k = S.palette, m = q[0] === 'pt' && q[2] ? modeleExu(q[2]) : null;
    /* modèle de la tablette (m128) : l'outil en garde les cinq champs, que les deux poses copient, et son identifiant (état actif) */
    if (q[0] === 'nv'){ fermerPalette(); nouvelleDestination(k); return; }
    if (m) choisirOutil({k: 'pt', t: q[1], pal: k, modele: destDe({p: m}), mid: m.id});
    else if (q[0] === 'pt') choisirOutil({k: 'pt', t: q[1], pal: k}); else if (q[0] === 'ln') choisirOutil({k: 'ln', id: q[1], pal: k}); else choisirOutil({k: 'tx', pal: k});
  });
  /* --- étiquette commune (m135 ; D7) : mode « Réunir », fiches du porteur et d'un membre, étiquette du porteur replacée (M6) --- */
  var TITRES_LISTE = [['sdb', 'Salle de bain'], ['eau', 'Salle d\'eau'], ['cuisine', 'Cuisine'], ['buanderie', 'Buanderie'], ['aucun', 'Aucun']];
  /* texte d'office de P (celui du groupe s'il en porte un), sans son étiquette personnalisée */
  function texteCommun(P){ return texteEtiquette(Object.assign({}, P, {p: Object.assign({}, P.p, {etiq: ''})}), S.an); }
  function estPorteur(P){ var g = P && P.k === 'pt' ? groupeEtiquette(P, S.an) : null; return !!g && g.porteur === P.id; }
  /* étiquette reposée d'office, comme « Replacer » (S.an à jour) ; une étiquette déplacée à la main ou masquée reste telle quelle */
  function replacerEtiq(o){ if (!o || (o.lab && (o.lab.main || o.lab.off))) return; o.lab = null; o.lab = placerEtiquette(S.doc, S.an, o, E(), idx()); }
  /* nom de l'objet et son article : « la Douche », « l'Évier », « le WC » ; un autre appareil : « l'appareil « Bidet » » */
  function artLib(o){
    var ty = T[o.t] || {}, nom = libDe(o);
    if (ty.nomLibre) return {art: 'l\'', nom: 'appareil « ' + nom + ' »'};
    return {art: artDevant(ty.g === 'f' ? 'la' : 'le', nom), nom: nom};
  }
  function avecLib(o){ var a = artLib(o); return a.art + (a.art === 'l\'' ? '' : ' ') + a.nom; }
  /* « de la Douche », « de l'Évier », « du WC » */
  function deLib(o){ var a = artLib(o); return a.art === 'le' ? 'du ' + a.nom : 'de ' + avecLib(o); }
  /* ligne du constat d'un objet : celle de son type ; un autre appareil, celle choisie dans sa fiche (rowAutre) */
  function rowObj(o){ var ty = T[o.t] || {}; return ty.nomLibre ? rowAutre(o) : ty.row || ''; }
  /* ce que le constat compte pour les objets du groupe g : ses lignes dans l'ordre de l'étiquette, porteur compris (m141 : « Salle de
     bain 1, Évier 1, WC 1 ») ; une ligne du formulaire sans sa précision entre parenthèses ; une ligne hors du formulaire avec son libellé
     entier, comme au constat (« Piscine (vidange) 1 » : nom saisi par l'opérateur ; M2 et M4 de la relecture), sans « Autres : » depuis
     m147 (D14) ; aucun compte ne change */
  function comptesGroupe(g){
    var rows = constatDeduit(S.doc, S.an).rows, vus = [];
    g.objets.slice().sort(triEtiq).forEach(function(o){
      for (var i = 0; i < rows.length; i++) if (rows[i].objets.indexOf(o.id) >= 0){
        var r = rows[i], x = vus.filter(function(v){ return v.r === r; })[0];
        if (x) x.n++; else vus.push({r: r, n: 1});
        return;
      }
    });
    return vus.map(function(v){ return (v.r.std ? String(v.r.label).replace(/\s*\([^)]*\)$/, '') : v.r.label) + ' ' + v.n; }).join(', ');
  }
  /* texte indicatif du champ Étiquette : celui d'office ; celui du porteur sur une ligne (M3) ; un membre renvoie à l'étiquette commune */
  function texteIndicatif(e){
    var g = e.k === 'pt' ? groupeEtiquette(e, S.an) : null;
    if (g && g.porteur !== e.id) return 'sur l\'étiquette commune';
    var t = texteCommun(e);
    return g ? t.replace(/\n/g, ' — ') : t;
  }
  /* mode « Réunir » (sur le modèle de S.placer) : S.reunir = {porteur, ids : appareils choisis, modif : « Modifier le groupe », dernier :
     objet du dernier toucher}. Rien n'est écrit avant « Terminé » ; « Annuler », un autre outil, Échap, « Annuler » ou « Rétablir » de la
     barre, un panneau qui s'ouvre, l'ouverture d'un croquis ou la disparition du porteur le ferment sans rien écrire. Zoom et
     déplacement du plan restent permis.
     À la création (m153 ; réponse e4 du 16 nov. 2026, choix b ; D21 de la conception v1.7.2), ids reçoit les voisins du porteur
     (voisinsEtiquette : à 3 m au plus, au même niveau), déjà choisis : un toast de 4 s le dit, un toucher en retire un. « Modifier le
     groupe » reprend le groupe tel qu'il est, sans toast */
  function entrerReunir(id, ids, modif){
    if (!el(id)) return;
    fermerPanneau(); choisirOutil({k: 'main'});
    S.reunir = {porteur: id, ids: (ids || []).slice(), modif: !!modif, dernier: null};
    majAide(); redessiner();
    var n = S.reunir.ids.length;
    if (!modif && n) toast(n > 1 ? n + ' appareils à moins de 3 m, au même niveau : déjà choisis. Touchez-en un pour le retirer.'
      : '1 appareil à moins de 3 m, au même niveau : déjà choisi. Touchez-le pour le retirer.', 4000);
  }
  function fermerReunir(){ if (!S.reunir) return false; S.reunir = null; majAide(); redessiner(); return true; }
  /* « Annuler » du bandeau : rien n'est écrit, la fiche du porteur se rouvre */
  function quitterReunir(){ var id = S.reunir && S.reunir.porteur; fermerReunir(); if (id && el(id)) selectionner(id); }
  /* appareil absent du plan affiché (hors de an.objs) : « Projet » sur l'état des lieux, « À supprimer » sur l'avant-projet */
  function horsPlan(){ return S.mode === 'avp' ? 'Appareil à supprimer : il ne figure pas sur l\'avant-projet' : 'Appareil en projet : il ne figure pas sur l\'état des lieux'; }
  /* raison du refus de l'appareil o pour le porteur P, dans l'ordre de D7 ; '' s'il peut être réuni. Les tests sont ceux de refusEtiq
     (m153 : un seul jeu de tests, pour le toucher et pour les voisins choisis d'avance) ; ici, le message de chaque refus */
  function refusReunir(o, P){
    var c = refusEtiq(o, P, S.an);
    if (c === 'eu') return 'Étiquette commune : seuls les appareils des eaux usées (WC, lavabo, douche…) se réunissent';
    if (c === 'plan') return horsPlan();
    if (c === 'statut') return 'Statut différent de celui ' + deLib(P) + ' : seuls les appareils de même statut se réunissent';
    if (c === 'reuni') return 'Cet appareil est déjà réuni avec ' + avecLib(porteurEtiq(o, S.an)) + ' : séparez-le d\'abord (sa fiche)';
    if (c === 'porteur') return 'Cet appareil porte déjà une étiquette commune : défaites-la d\'abord (sa fiche)';
    return '';
  }
  /* toucher pendant le mode : ajoute ou retire l'appareil touché ; le second toucher d'un double toucher sur le même objet est ignoré (il ne
     retire pas ce que le premier vient d'ajouter) ; le porteur : rien */
  function tapReunir(x, y, double){
    var Rn = S.reunir, P = el(Rn.porteur);
    if (!P){ fermerReunir(); return; }
    var z = toucher(x, y), id = z ? (z.type === 'bulle' ? z.objId : z.id) : null, o = id ? el(id) : null, oid = o ? o.id : '';
    if (double && Rn.dernier === oid) return;
    Rn.dernier = oid;
    if (!o){ toast('Touchez un appareil à réunir, puis « Terminé »'); return; }
    if (o.id === P.id) return;
    var i = Rn.ids.indexOf(o.id);
    if (i >= 0) Rn.ids.splice(i, 1);
    else {
      var refus = refusReunir(o, P); if (refus){ toast(refus, 3500); return; }
      Rn.ids.push(o.id);
      /* au-delà de 3 m, l'appareil reste choisi : l'étiquette commune se place près du porteur */
      if (Math.hypot(o.x - P.x, o.y - P.y) > 3) toast('Loin du porteur : le plan ne le désignera que par la liste.', 4000);
    }
    majAide(); redessiner();
  }
  /* « Terminé » : un seul pas d'annulation. etiqAvec = id du porteur sur chaque appareil choisi (revu : un appareil devenu irrecevable
     n'est pas lié), clé retirée sur un ancien membre et sur un lien périmé vers le porteur, celui du porteur effacé même orphelin ou vers
     lui-même (M4). Zéro choisi : rien d'écrit pour un nouveau groupe, groupe défait (titre compris) pour « Modifier le groupe ».
     Étiquettes du porteur et des membres retirés replacées (sauf à la main ou masquées) ; fiche du porteur */
  function terminerReunir(){
    var Rn = S.reunir; if (!Rn) return;
    S.reunir = null; majAide();
    var P = el(Rn.porteur); if (!P){ redessiner(); return; }
    var ids = Rn.ids.filter(function(id){ var o = el(id); return !!o && o.id !== P.id && !refusReunir(o, P); });
    if (!ids.length && !Rn.modif){ selectionner(P.id); return; }
    var g0 = groupeEtiquette(P, S.an), anciens = g0 && g0.porteur === P.id ? g0.objets.slice(1) : [];
    var avant = S.doc.el.filter(function(o){ return o.k === 'pt' && o.p && o.id !== P.id && o.p.etiqAvec === P.id; });
    var aRetirer = avant.filter(function(o){ return ids.indexOf(o.id) < 0; }), aPoser = ids.filter(function(id){ return lienEtiq(el(id)) !== P.id; });
    if (!aRetirer.length && !aPoser.length && !aCle(P.p, 'etiqAvec') && !(!ids.length && aCle(P.p, 'etiqTitre'))){ selectionner(P.id); return; }
    instantane();
    aPoser.forEach(function(id){ el(id).p.etiqAvec = P.id; });
    aRetirer.forEach(function(o){ delete o.p.etiqAvec; });
    delete P.p.etiqAvec;
    if (!ids.length) delete P.p.etiqTitre;
    analyse();
    replacerEtiq(P);
    aRetirer.forEach(function(o){ if (anciens.indexOf(o) >= 0) replacerEtiq(o); });
    changement(); selectionner(P.id);
    /* lavabo dans une salle de bain ou une cuisine (D6) : il compte à part, sur la ligne « Évier » */
    var g = groupeEtiquette(P, S.an), tg = g ? titreGroupe(g) : '';
    if ((tg === 'sdb' || tg === 'cuisine') && g.objets.some(function(o){ return rowObj(o) === 'evier'; })) toast('Lavabo et évier comptent à part (Évier) ; pour une seule installation, dessinez l\'objet Salle de bain ou Cuisine.', 6000);
  }
  /* fiche : bloc « Étiquette commune » du porteur (titre, ce que compte le constat, « Modifier le groupe », « Défaire ») ou d'un membre
     (« Voir » le porteur, « Séparer ») ; '' pour un objet seul (son bouton « Étiquette commune… » est près du champ Étiquette) */
  function etiqCommuneHtml(e, g){
    if (!g) return '';
    if (g.porteur !== e.id){
      var por = el(g.porteur);
      return champ('Étiquette commune', '<p class="vc-muet">Étiquette réunie avec ' + esc(avecLib(por)) + '</p><div class="vc-chips"><button type="button" class="vc-chip" data-a="voir" data-id="' + esc(por.id) + '">Voir</button>'
        + '<button type="button" class="vc-chip" data-a="etiqSeparer">Séparer</button></div>');
    }
    var tc = e.p.etiqTitre, cg = comptesGroupe(g);
    return champ('Étiquette commune', chipsHtml('etiqTitre', TITRES_LISTE, aCle(TITRES_ETIQ, tc) ? tc : '', {label: 'Titre de l\'étiquette'})
      + (cg ? '<p class="vc-muet">Compté au constat : ' + esc(cg) + '</p>' : '')
      + '<div class="vc-chips"><button type="button" class="vc-chip" data-a="etiqModifier">Modifier le groupe</button><button type="button" class="vc-chip" data-a="etiqDefaire">Défaire</button></div>', 'titre de l\'étiquette');
  }
  /* porteur P sans plus aucun objet lié (dernier membre séparé ou supprimé) : son titre est retiré dans le même pas, comme à « Défaire »
     (M1 de la relecture) ; un lien périmé vers lui (appareil passé à un autre statut…) garde le titre, que le groupe reprend s'il se refait */
  function oublierTitre(P){
    if (!P || !P.p || !aCle(P.p, 'etiqTitre')) return;
    if (!S.doc.el.some(function(o){ return o && o.k === 'pt' && o.p && o.id !== P.id && o.p.etiqAvec === P.id; })) delete P.p.etiqTitre;
  }
  /* « Séparer » (fiche d'un membre) : un pas ; son lien retiré, son étiquette replacée (même vide jusque-là), celle du porteur aussi ; le
     dernier membre séparé défait le groupe, titre compris */
  function separerMembre(e){
    var P = porteurEtiq(e, S.an); if (!P) return;
    instantane(); delete e.p.etiqAvec; oublierTitre(P); analyse(); replacerEtiq(e); replacerEtiq(P); changement();
    toast('Étiquette séparée · « Annuler » la réunit de nouveau');
  }
  /* « Défaire » (fiche du porteur) : un pas ; liens vers lui (périmés compris) et titre effacés, étiquettes replacées */
  function defaireGroupe(P){
    var g = groupeEtiquette(P, S.an); if (!g || g.porteur !== P.id) return;
    var mb = g.objets.slice(1);
    instantane(); delierPorteur(S.doc, P.id); delete P.p.etiqTitre; analyse(); replacerEtiq(P); mb.forEach(replacerEtiq); changement();
    toast('Étiquette commune défaite · « Annuler » la rétablit');
  }
  /* M6 : texte commun noté au pas d'annulation d'un geste de la fiche d'un appareil EU (ou lié à un porteur) ; après le geste (apresProp,
     changerType), l'étiquette du porteur est replacée si ce texte a changé, jamais celle déplacée à la main, masquée ou personnalisée */
  function noterCommun(){
    S.noteEtiq = null;
    var fe = !pan.hidden && pan.dataset.id ? el(pan.dataset.id) : null;
    if (!fe || fe.k !== 'pt' || !fe.p || !S.an || !(sourceEU(fe) || lienEtiq(fe))) return;
    var P = el(lienEtiq(fe)); if (!P || P.k !== 'pt' || !P.p) P = fe;
    S.noteEtiq = {n: S.nInst, e: fe.id, id: P.id, txt: texteCommun(P), grp: estPorteur(P)};
  }
  function suivreCommun(e){
    var nt = S.noteEtiq; S.noteEtiq = null;
    if (!nt || nt.n !== S.nInst || !e || nt.e !== e.id) return;
    var P = el(nt.id);
    if (!P || P.k !== 'pt' || (P.p && P.p.etiq) || (P.lab && (P.lab.main || P.lab.off))) return;
    if (!nt.grp && !S.doc.el.some(function(o){ return o.k === 'pt' && o.id !== P.id && lienEtiq(o) === P.id; })) return;
    analyse();
    if ((nt.grp || estPorteur(P)) && texteCommun(P) !== nt.txt) replacerEtiq(P);
  }
  function modeleExu(id){ for (var i = 0; i < S.exutoires.length; i++) if (S.exutoires[i].id === id) return S.exutoires[i]; return null; }
  function majAide(){
    var o = S.outil, h = '';
    if (S.aligner) h = '<span>Touchez deux points le long de la voie : le plan tournera pour la mettre à l\'horizontale.</span><button type="button" class="vc-b vc-bt" data-a="alignerStop">Annuler</button>';
    else if (S.placer){ var rp = recDe(S.placer), ip = S.liste.filter(function(a){ return a.appId === S.placer; })[0]; h = '<span><strong>Placer l\'anomalie ' + esc(ip ? numLib(ip) : '') + '</strong>' + (rp ? ' (' + esc(coupe(rp.observation, 50)) + ')' : '') + ' : touchez l\'objet ou le tronçon concerné.</span><button type="button" class="vc-b vc-bt" data-a="placerStop">' + ico('fermer', 18) + 'Annuler</button>'; }
    /* mode « Réunir » (m135 ; D7) : le porteur, le nombre d'appareils choisis, « Terminé » et « Annuler » */
    else if (S.reunir){
      var Pr = el(S.reunir.porteur), nr = S.reunir.ids.length;
      h = '<span><strong>Touchez les appareils à réunir</strong>' + (Pr ? ' avec ' + esc(avecLib(Pr)) : '') + ' · ' + nr + ' choisi' + (nr > 1 ? 's' : '') + '</span>'
        + '<button type="button" class="vc-b vc-bt vc-prim" data-a="reunirFin">' + ico('valider', 18) + 'Terminé</button><button type="button" class="vc-b vc-bt" data-a="reunirStop">' + ico('fermer', 18) + 'Annuler</button>';
    }
    else if (S.cotes) h = aideCotes();
    else if (o.k === 'ln' && OUTILS_LN[o.id].relier){
      h = '<span><strong>Relier deux objets</strong> : ' + (S.relier ? 'touchez l\'objet d\'arrivée (regard, boîte, tracé…).' : 'touchez l\'objet de départ puis celui d\'arrivée, ou glissez de l\'un à l\'autre.') + (aideOn('coude') ? ' Le tronçon est tracé d\'équerre avec le bâti.' : '') + '</span>'
        + (S.relier ? '<button type="button" class="vc-b vc-bt" data-a="relierStop">' + ico('fermer', 18) + 'Abandonner</button>' : '');
    }
    else if (o.k === 'ln' && OUTILS_LN[o.id].t === 'esc'){
      /* escalier : le départ (un coin de l'escalier), puis la fin ; il se termine seul au second point, sans bouton « Terminer ». Sans départ,
         « Cotes » le pose à une distance mesurée (m108) */
      var ne = S.brouillon ? S.brouillon.pts.length : 0;
      h = '<span><strong>Escalier</strong> : ' + (ne ? 'touchez la fin.' : 'touchez le départ (un coin de l\'escalier), puis la fin.') + '</span>'
        + (ne ? '<button type="button" class="vc-b vc-bt" data-a="retirerPoint">' + ico('annuler', 18) + 'Point</button><button type="button" class="vc-b vc-bt" data-a="annulerTrace">' + ico('fermer', 18) + 'Abandonner</button>'
          : '<button type="button" class="vc-b vc-bt" data-a="cotes" title="Poser le départ à une distance mesurée d\'une façade ou d\'une limite">' + ico('cotes', 18) + 'Cotes</button>');
    }
    else if (o.k === 'ln'){
      var oo = OUTILS_LN[o.id], n = S.brouillon ? S.brouillon.pts.length : 0, gl = aideOn('glisser');
      h = '<span><strong>' + esc(oo.lib) + '</strong> : ' + (n ? n + ' point' + (n > 1 ? 's' : '') + '. ' + (gl ? 'Glissez ou touchez' : 'Touchez') + ' le point suivant' + (oo.t === 'tr' && aideOn('finir') ? ' ; le ' + nomTrace(oo.t, oo.p).toLowerCase() + ' se termine sur un objet' : '') + (n >= 2 ? ' ; touchez à nouveau le dernier point pour terminer.' : '.') : (gl ? 'glissez depuis le point de départ, ou touchez-le' : 'touchez le point de départ') + ' (un objet, un tracé ou un point libre)' + (gl ? ' ; deux doigts pour déplacer le plan' : '') + '.') + '</span>'
        + (n ? '<button type="button" class="vc-b vc-bt" data-a="retirerPoint">' + ico('annuler', 18) + 'Point</button><button type="button" class="vc-b vc-bt" data-a="annulerTrace">' + ico('fermer', 18) + 'Abandonner</button>' + (n >= 2 ? '<button type="button" class="vc-b vc-bt vc-prim" data-a="terminerTrace">' + ico('valider', 18) + 'Terminer</button>' : '') : '');
    }
    else if (o.k === 'pt') h = '<span>Touchez le plan pour poser : <strong>' + esc(nomPose(o.t, o.modele).lib) + '</strong>' + (T[o.t].role === 'passage' ? ' (posé sur un tracé, il s\'y insère)' : '') + '.' + (T[o.t].rappel ? ' ' + esc(T[o.t].rappel) : '') + '</span>'
      + '<button type="button" class="vc-b vc-bt" data-a="cotes" title="Poser à une distance mesurée d\'une façade ou d\'une limite">' + ico('cotes', 18) + 'Cotes</button>';
    else if (o.k === 'tx') h = '<span>Touchez le plan à l\'endroit du texte.</span>';
    else if (S.ouEst && o.k === 'main') h = aideOuEst();
    aide.innerHTML = h; aide.hidden = !h; placerBarres();
  }
  /* Barre « Où est la parcelle … ? » (m182) : la parcelle du dossier figure à plusieurs endroits du fond. Jusqu'à 4 endroits, une pastille
     par endroit (du nord au sud), qui y cadre le plan, puis « Tout le plan » et « Fermer » ; au-delà, « Fond > Chercher sur le plan ». */
  function aideOuEst(){
    var r = S.ouEst.r, C = r.candidats, nums = [];
    r.items.forEach(function(i){ if (nums.indexOf(i.num) < 0) nums.push(i.num); });
    var plusieurs = nums.length > 1, lib = listeRefCad(plusieurs ? r.items : [r.items[0]]);
    var fermer = '<button type="button" class="vc-b vc-bt" data-a="ouEstFermer">' + ico('fermer', 18) + 'Fermer</button>';
    if (C.length > 4) return '<span>' + esc((plusieurs ? 'Les parcelles ' + lib + ' figurent' : 'La parcelle ' + lib + ' figure') + ' à ' + C.length + ' endroits du plan : Fond > Chercher sur le plan') + '</span>' + fermer;
    return '<span><strong>' + esc(plusieurs ? 'Où sont les parcelles ' + lib + ' ?' : 'Où est la parcelle ' + lib + ' ?') + '</strong></span>'
      + C.map(function(c, i){
        return '<button type="button" class="vc-b vc-bt" data-a="ouEst" data-i="' + i + '" aria-pressed="' + (S.ouEst.choisi === i ? 'true' : 'false') + '">'
          + esc((i + 1) + (plusieurs ? ' · ' + listeRefCad([c]) : '') + (c.voie ? ' · près de ' + c.voie : '')) + '</button>';
      }).join('')
      + '<button type="button" class="vc-b vc-bt" data-a="ouEstTout">' + ico('ajuster', 18) + 'Tout le plan</button>' + fermer;
  }
  aide.addEventListener('click', function(ev){ var b = ev.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a; if (a === 'terminerTrace') terminerTrace(); else if (a === 'annulerTrace') abandonnerTrace(); else if (a === 'retirerPoint') retirerPoint(); else if (a === 'alignerStop'){ S.aligner = null; majAide(); redessiner(); } else if (a === 'placerStop'){ S.placer = null; majAide(); } else if (a === 'relierStop'){ S.relier = null; majAide(); redessiner(); } else if (a === 'reunirFin') terminerReunir(); else if (a === 'reunirStop') quitterReunir(); else if (a === 'cotes') boutonCotes(); else if (a === 'cotesAutre') autreCoteCotes(); else if (a === 'cotesDeux') deuxPointsCotes(); else if (a === 'cotesStop') abandonnerCotes(); else if (a === 'ouEst' || a === 'ouEstTout' || a === 'ouEstFermer') clicOuEst(a, b); });
  /* barre « Où est la parcelle … ? » (m182) : une pastille cadre le plan sur son endroit ; « Tout le plan » : tout le fond (m183 : même
     sur un croquis commencé ; sur un croquis vide, c'est la vue d'Ajuster), barre gardée */
  function clicOuEst(a, b){
    if (!S.ouEst) return;
    if (a === 'ouEst'){ var i = +b.dataset.i, c = S.ouEst.r.candidats[i]; if (!c) return; cadrerSur({cadre: c.cadre, marques: [{x: c.x, y: c.y}]}); S.ouEst.choisi = i; }
    else if (a === 'ouEstTout'){ vueFond(); S.ouEst.choisi = -1; }
    else S.ouEst = null;
    majAide();
  }
  R.querySelector('.vc-outils').addEventListener('click', function(ev){
    var b = ev.target.closest('.vc-o'); if (!b) return;
    if (b.dataset.outil === 'main'){ choisirOutil({k: 'main'}); return; }
    ouvrirPalette(b.dataset.pal);
  });
  R.querySelector('.vc-nav').addEventListener('click', function(ev){
    var b = ev.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
    if (a === 'zoomp' || a === 'zoomm'){ S.vue.s = clamp(S.vue.s * (a === 'zoomp' ? 1.5 : 1 / 1.5), .02, 2000); redessiner(); enregistrerVue(); }
    else if (a === 'ajuster') boutonAjuster();
    else if (a === 'rotg' || a === 'rotd' || a === 'nord'){ if (a === 'nord' && Math.abs(S.doc.rot || 0) < 1e-9) return; instantane(); var r0 = S.doc.rot || 0, r1 = a === 'nord' ? 0 : r0 + (a === 'rotg' ? 1 : -1) * Math.PI / 12; S.doc.rot = Math.abs(r1) < 1e-9 ? 0 : r1; S.vue.rot = S.doc.rot; replacerTraces(r0); changement({garderPanneau: S.panneau !== 'reglages'}); }
    else if (a === 'accroches'){ if (S.accroches) fermerAccroches(); else ouvrirAccroches(); }
    else if (a === 'aides'){ S.aides.actives = S.aides.actives === false; majAides(); toast(S.aides.actives ? 'Aides au dessin activées' : 'Aides au dessin désactivées : tracé libre'); }
  });
  function majAides(sansEnregistrer){
    var b = R.querySelector('.vc-aimant'); if (b) b.setAttribute('aria-pressed', S.aides.actives !== false ? 'true' : 'false');
    if (opts.enregistrerAides && !sansEnregistrer) try { opts.enregistrerAides(Object.assign({}, S.aides)); } catch(e){}
    majAide(); majAccroches(); if (S.panneau === 'reglages') majPanneau();
  }
  /* --- palette d'accrochage (m111) : puces des clés d'ACCROCHES ; aimant coupé, elles sont grisées et gardent leur état --- */
  /* puce cochée : une aide cochée d'origine l'est tant qu'elle ne vaut pas false (comme aideOn) ; une clé décochée d'origine ou absente
     d'AIDES_DEFAUT (nouveaux accrochages de m112 et de m113, décision D9), seulement si elle vaut true */
  function accrocheOn(k){ return AIDES_DEFAUT[k] === true ? S.aides[k] !== false : S.aides[k] === true; }
  function majAccroches(){
    if (!S.accroches) return;
    /* puce qui a le focus (au clavier) : la palette est reconstruite, la nouvelle puce de même clé le reprend */
    var coupe = S.aides.actives === false, ae = document.activeElement, kf = ae && ae !== acc && acc.contains(ae) ? ae.getAttribute('data-accr') : null;
    acc.innerHTML = '<h3>Accrochage</h3><div class="vc-chips">' + ACCROCHES.map(function(k){
      var l = AIDES_LIB.filter(function(x){ return x[0] === k; })[0];
      return '<button type="button" class="vc-chip" data-accr="' + esc(k) + '" aria-pressed="' + accrocheOn(k) + '"' + (l && l[2] ? ' title="' + esc(l[2]) + '"' : '')
        + (coupe ? ' disabled' : '') + '>' + esc(l ? l[3] || l[1] : k) + '</button>';
    }).join('') + '</div>' + (coupe ? '<p class="vc-muet">Aides coupées : touchez l\'aimant pour les rétablir</p>' : '');
    if (kf) acc.querySelectorAll('[data-accr]').forEach(function(b){ if (b.getAttribute('data-accr') === kf && !b.disabled) try { b.focus({preventScroll: true}); } catch(e){} });
  }
  function ouvrirAccroches(){ S.accroches = true; acc.hidden = false; majAccroches(); placerBarres(); var b = R.querySelector('.vc-accr'); if (b) b.setAttribute('aria-expanded', 'true'); }
  function fermerAccroches(){ S.accroches = false; acc.hidden = true; var b = R.querySelector('.vc-accr'); if (b) b.setAttribute('aria-expanded', 'false'); }
  acc.addEventListener('click', function(ev){
    var b = ev.target.closest('[data-accr]'); if (!b || b.disabled) return;
    var k = b.dataset.accr; S.aides[k] = !accrocheOn(k); majAides();
  });
  /* Partie du canevas que le panneau ouvert ne cache pas (m185), lue sur le rectangle du panneau : {x, y, w, h} en px du canevas. null
     sans panneau ouvert (S.panneau, même si le panneau d'un croquis précédent est encore affiché à l'ouverture), ou quand la zone est tout
     le canevas (zone trop petite compris) : les cadrages se font alors sur tout le canevas, comme avant. */
  function zoneVue(){
    if (!S.panneau || pan.hidden) return null;
    var r0 = R.getBoundingClientRect(), r = pan.getBoundingClientRect();
    var z = zoneLibre(S.vue.w, S.vue.h, {x: r.left - r0.left, y: r.top - r0.top, w: r.width, h: r.height});
    return z.x === 0 && z.y === 0 && z.w === S.vue.w && z.h === S.vue.h ? null : z;
  }
  /* vue recentrée sur la zone zo de zoneVue (m185) : ce que le centre du canevas montrait paraît au centre de la zone ; sans zone, rien */
  function recentrerVue(zo){ if (!zo) return; var q = recentrer(S.vue, zo); S.vue.cx = q.cx; S.vue.cy = q.cy; }
  /* vue sur la boîte b (mètres), marge de 40 px (m185) : sans zone, S.vue.ajuster comme avant ; avec, Vue.ajuster à la taille de la zone,
     même rotation, puis recentrée sur elle */
  function ajusterBoite(b, zo){
    if (!zo){ S.vue.ajuster(b, 40); return; }
    var v = new Vue(zo.w, zo.h); v.rot = S.vue.rot || 0; v.ajuster(b, 40);
    S.vue.cx = v.cx; S.vue.cy = v.cy; S.vue.s = v.s; recentrerVue(zo);
  }
  function ajusterVue(){
    /* m185 : panneau ouvert, les mêmes règles à la taille de la partie du canevas qu'il ne cache pas, centrées sur elle. Dessin : marge
       totale de 160 px dans chaque sens, ou de la moitié de la partie quand elle a moins de 320 px dans ce sens : la boîte du dessin y
       garde au moins la moitié de la place, et 40 px au moins de chaque côté (avec 160 px, le dessin n'y serait plus qu'un point) */
    var b = emprisePlan(S.doc), zo = zoneVue(), lw = zo ? zo.w : S.vue.w, lh = zo ? zo.h : S.vue.h, mw = zo ? Math.min(160, lw / 2) : 160, mh = zo ? Math.min(160, lh / 2) : 160;
    if (b){ var c = depuisPlan((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, S.doc.rot || 0), hw = Math.max(8, (b[2] - b[0]) / 2 + 4), hh = Math.max(8, (b[3] - b[1]) / 2 + 4);
      S.vue.rot = S.doc.rot || 0; S.vue.cx = c.x; S.vue.cy = c.y; S.vue.s = clamp(Math.min((lw - mw) / (2 * hw), (lh - mh) / (2 * hh)), .02, 2000); recentrerVue(zo); }
    else if (S.fond){ var o = offFond(S.fond), d = S.fond.bboxDense; ajusterBoite([d[0] + o.x, d[1] + o.y, d[2] + o.x, d[3] + o.y], zo); }
    else { S.vue.cx = 0; S.vue.cy = 0; S.vue.s = 20; recentrerVue(zo); }
    redessiner(); enregistrerVue();
  }
  /* Parcelle du dossier (m182) : plan cadré sur elle si elle est trouvée sur le fond (vue notée dans S.vueDossier, m183) ; sinon, sur un
     croquis vide, la vue d'Ajuster ; sur un croquis commencé (« Aller au dossier », m183), tout le fond pour un doute, vue inchangée
     quand rien n'est trouvé. À plusieurs endroits, la barre « Où est … ? » ; introuvable, « Chercher sur le plan » prérempli de son
     numéro. Message sauf sansToast. Rend S.reperage ({etat, raison, msg, ms}) ; n'appelle pas majAide. */
  function reperage(sansToast){
    S.ouEst = null; S.chercheInit = null; S.repere = null; clearTimeout(tRepere);
    var r = reperer(S.fond, S.cible, offFond(S.fond)), m = messageRepere(r);
    S.reperage = {etat: r.etat, raison: r.raison || '', msg: m.msg, ms: m.ms};
    if (r.etat === 'trouve'){ cadrerSur(r); S.vueDossier = {cx: S.vue.cx, cy: S.vue.cy, s: S.vue.s, rot: S.vue.rot || 0}; }
    else if (!S.doc.el.length) ajusterVue();
    else if (r.etat === 'doute') vueFond();
    if (r.etat === 'doute'){
      S.ouEst = {r: r, choisi: -1};
      if (r.candidats.length > 4){
        var n = {}; r.candidats.forEach(function(c){ n[c.num] = (n[c.num] || 0) + 1; });
        S.chercheInit = (r.candidats.filter(function(c){ return n[c.num] > 1; })[0] || r.candidats[0]).num;
      }
    }
    else if (r.raison === 'absente' || r.raison === 'sansNumeros') S.chercheInit = r.items[0].num;
    if (m.msg && !sansToast) toast(m.msg, m.ms);
    return S.reperage;
  }
  /* vue cadrée sur un repérage trouvé ou un endroit ({cadre, marques}) ; ses numéros entourés pendant 3 s */
  function cadrerSur(z){
    /* m185 : panneau ouvert, vueRepere à la taille de la partie du canevas qu'il ne cache pas, puis centrée sur elle */
    var zo = zoneVue(), v = vueRepere(z, zo ? zo.w : S.vue.w, zo ? zo.h : S.vue.h, S.vue.rot);
    S.vue.cx = v.cx; S.vue.cy = v.cy; S.vue.s = v.s; recentrerVue(zo);
    S.repere = {marques: z.marques}; clearTimeout(tRepere);
    tRepere = setTimeout(function(){ S.repere = null; redessiner(); }, 3000);
    redessiner(); enregistrerVue();
  }
  /* tout le fond (m183) : la vue d'Ajuster sur un croquis vide, quel que soit le croquis */
  function vueFond(){
    if (!S.fond){ ajusterVue(); return; }
    var o = offFond(S.fond), d = S.fond.bboxDense;
    /* m185 : panneau ouvert, sur la partie du canevas qu'il ne cache pas */
    ajusterBoite([d[0] + o.x, d[1] + o.y, d[2] + o.x, d[3] + o.y], zoneVue());
    redessiner(); enregistrerVue();
  }
  /* la vue est-elle celle du dernier cadrage sur la parcelle du dossier ? (à 1e-9 près, en relatif pour l'échelle) */
  function vueSurDossier(){
    var d = S.vueDossier, v = S.vue;
    return !!d && Math.abs(v.cx - d.cx) <= 1e-9 && Math.abs(v.cy - d.cy) <= 1e-9 && Math.abs(v.s - d.s) <= 1e-9 * Math.abs(d.s) && Math.abs((v.rot || 0) - d.rot) <= 1e-9;
  }
  /* bouton Ajuster (m183) : sur un croquis vide où la parcelle du dossier est trouvée, le plan va au dossier (vue cadrée, cercle de 3 s,
     message), sauf si la vue est celle de ce cadrage : alors tout le plan, sans message. Partout ailleurs, la vue d'Ajuster. */
  function boutonAjuster(){
    if (!S.doc.el.length && S.fond && reperer(S.fond, S.cible, offFond(S.fond)).etat === 'trouve' && !vueSurDossier()){ reperage(); majAide(); return; }
    ajusterVue();
  }
  /* « Aller au dossier » du panneau Fond (m183) : repérage de la parcelle du dossier, croquis vide ou non, message compris ; seule la
     vue change ; le panneau Fond reste ouvert, reconstruit (« Chercher sur le plan » prérempli ou vidé) */
  function allerAuDossier(){
    if (!S.fond || !S.cible || !lireRefCad(S.cible.refCad).length) return;
    reperage(); majAide(); majPanneau();
  }
  /* parcelle du dossier oubliée (m183 ; fond chargé dans un croquis commencé, fond retiré) : ni « Chercher » prérempli, ni barre
     « Où est … ? », ni cercle, ni cadrage noté. L'appelant appelle majAide. */
  function oublierDossier(){ S.chercheInit = null; S.ouEst = null; S.repere = null; S.vueDossier = null; clearTimeout(tRepere); }

  /* --- barre, panneaux, fenêtres --- */
  function majBarre(){
    var t = R.querySelector('.vc-titre');
    t.querySelector('strong').textContent = S.doc.nom || 'Croquis';
    t.querySelector('span').textContent = [S.doc.numero ? 'n° ' + S.doc.numero : '', S.doc.adresse, S.doc.commune].filter(Boolean).join(' · ') || (S.fond ? S.fond.nom : 'Sans fond de plan');
    var nb = S.an.controles.filter(function(c){ return c.niveau === 'manque'; }).length, na = S.liste.filter(function(a){ return a.st === 'retenue'; }).length, ba = R.querySelector('.vc-badge');
    ba.hidden = !(nb + na); ba.textContent = na + (nb ? ' · ' + nb : ''); ba.title = na + ' anomalie(s) retenue(s), ' + nb + ' point(s) à compléter';
    R.querySelector('[data-a="annuler"]').disabled = !S.undo.length; R.querySelector('[data-a="refaire"]').disabled = !S.redo.length;
  }
  var tToast = null;
  function toast(msg, ms){ var t = R.querySelector('.vc-toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tToast); tToast = setTimeout(function(){ t.classList.remove('on'); }, ms || 2600); }
  /* dialogue de l'éditeur. m144 : o.cls, classe de plus ; o.sansAnnuler, sans bouton « Annuler » (le focus va sur o.autre) ; o.annulerFn,
     appelée quand il se ferme sans réponse (Échap, fond, fermerNiveau par d.vcFermer) ; rend le dialogue */
  function demander(titre, val, fn, o){
    o = o || {};
    var d = document.createElement('div'); d.className = 'vc-modal' + (o.cls ? ' ' + o.cls : '');
    d.innerHTML = '<div class="vc-mboite" role="dialog" aria-modal="true" aria-label="' + esc(titre) + '"><h3>' + esc(titre) + '</h3>' + (o.texte ? '<p>' + esc(o.texte) + '</p>' : '')
      + (o.confirmer ? '' : (o.long ? '<textarea rows="3"></textarea>' : '<input type="text" autocomplete="off"' + (o.num ? ' inputmode="numeric"' : '') + '>'))
      + '<div class="vc-mact">' + (o.sansAnnuler ? '' : '<button type="button" class="vc-b vc-bt" data-r="0">Annuler</button>') + (o.autre ? '<button type="button" class="vc-b vc-bt" data-r="2">' + esc(o.autre) + '</button>' : '')
      + '<button type="button" class="vc-b vc-bt vc-prim' + (o.danger ? ' vc-danger' : '') + '" data-r="1">' + esc(o.ok || 'Valider') + '</button></div></div>';
    R.appendChild(d);
    var inp = d.querySelector('input,textarea');
    if (inp){ inp.value = val || ''; setTimeout(function(){ inp.focus(); inp.select && inp.select(); }, 30); }
    else setTimeout(function(){ var b0 = d.querySelector(o.sansAnnuler ? '[data-r="2"]' : '[data-r="0"]'); if (b0 && d.isConnected) b0.focus(); }, 30);
    function fermer(r){
      if (!d.isConnected) return; d.remove();
      if (r === '1') fn(inp ? inp.value : true); else if (r === '2' && o.autreFn) o.autreFn(); else if (r === '0' && o.annulerFn) o.annulerFn();
    }
    d.vcFermer = function(){ fermer('0'); };
    /* au doigt, le clic que le navigateur produit à la fin du toucher qui a ouvert ce dialogue tombe dessus : sans appui sur le dialogue, il est avalé (400 ms) ;
       le clavier n'est jamais filtré (Entrée ou Espace sur un bouton) */
    var t0 = Date.now(), appui = false;
    d.addEventListener('pointerdown', function(){ appui = true; }, true);
    d.addEventListener('click', function(ev){ if (ev.detail && !appui && Date.now() - t0 < 400){ ev.stopPropagation(); ev.preventDefault(); } }, true);
    d.addEventListener('click', function(ev){ var b = ev.target.closest('[data-r]'); if (b) fermer(b.dataset.r); else if (ev.target === d) fermer('0'); });
    /* Entrée valide depuis le champ seulement : sur un bouton, c'est le bouton choisi qui agit (jamais « Valider » à la place d'« Annuler ») */
    d.addEventListener('keydown', function(ev){ if (ev.key === 'Escape'){ ev.stopPropagation(); fermer('0'); } else if (ev.key === 'Enter' && inp && ev.target === inp && inp.tagName !== 'TEXTAREA'){ ev.preventDefault(); fermer('1'); } });
    return d;
  }
  /* question d'un nom proche (m144, S6 b) : « Nom proche », deux réponses sans « Annuler » : q.oui (« La même », « Le même »), bouton
     principal, et q.non (« Une autre », « Un autre »), qui garde le nom tapé et prend le focus ; fn(oui) ; Échap, le fond : annule() seul */
  function questionNom(q, fn, annule){
    return demander('Nom proche', '', function(){ fn(true); }, {texte: q.texte, confirmer: true, ok: q.oui, autre: q.non, autreFn: function(){ fn(false); },
      sansAnnuler: true, annulerFn: annule, cls: 'vc-mnom'});
  }
  /* ce à quoi comparer le nom d'une destination (m144 ; refusNomDest) : les modèles de la tablette et les destinations posées sur le plan
     ouvert, sauf e (celle qu'on renomme), et le nom d'avant de e (nom0) */
  function listesDest(ou, e){
    var l = {ou: ou, modeles: S.exutoires, plan: ((S.doc && S.doc.el) || []).filter(function(x){ return x !== e && x.k === 'pt' && estDest(x.t); }).map(function(x){ return destDe(x); })};
    if (e) l.nom0 = destDe(e).nom;
    return l;
  }
  /* « + Nouvelle destination » (m128 ; D3, D10) : fiche courte des cinq champs d'une destination. Au départ : nom vide, abréviation tirée
     du nom tant qu'on ne la saisit pas, « le », « à arbitrer » (à trancher dans le croquis, Contrôles), « autre » ; l'article suit le nom
     saisi (artDevant), comme dans la fiche. Un nom vide, qui contient « puits » ou illisible au PDF, une abréviation de longueur fausse ou
     illisible : refusés avec le toast de la fiche, la fiche courte reste ouverte avec la saisie. « Enregistrer » ajoute le modèle à ceux de
     la tablette (identifiant tiré ici, jamais le nom ; opts.enregistrerExutoires) et arme l'outil de pose. Un modèle ne sert qu'à la pose :
     le changer ou le retirer ne touche aucun objet posé.
     m144 (D10, S6 b, S7 a) : le nom est comparé aux modèles, aux destinations posées et aux objets de la palette (destSaisie, refusNomDest) :
     même nom, « Fosse » : refusés de même ; nom proche : la question, par-dessus la fiche courte ; « La même » arme l'outil de l'existante
     (« Le même » : celui de l'objet), sans modèle de plus ; « Une autre » enregistre le nom tapé ; Échap : la question seule se ferme */
  function nouvelleDestination(pal){
    var d = document.createElement('div'), v = {art: 'le', ep: 'arbitrer', cst: 'autre'}, abSaisie = false;
    d.className = 'vc-modal vc-mdest';
    d.innerHTML = '<div class="vc-mboite" role="dialog" aria-modal="true" aria-label="Nouvelle destination"><h3>Nouvelle destination</h3>'
      + champ('Nom', '<input class="vc-in" type="text" autocomplete="off" data-k="nom" maxlength="40" aria-label="Nom de la destination">', 'étang, fossé, mare… (40 caractères au plus)')
      + champ('Abréviation', '<input class="vc-in" type="text" autocomplete="off" data-k="ab" maxlength="3" aria-label="Abréviation du symbole">', '2 ou 3 caractères, dans le symbole ; vide : tirée du nom')
      + champ('Article', chipsHtml('art', DEST_ARTS, v.art, {a: 'ndest', label: 'Article'}))
      + champ('Jugement des EP', chipsHtml('ep', DEST_EPS, v.ep, {a: 'ndest', label: 'Jugement des EP'}), 'les EU y sont toujours non conformes')
      + champ('Case du constat', chipsHtml('cst', DEST_CSTS, v.cst, {a: 'ndest', label: 'Case du constat'}), 'en EP')
      + '<p>Elle reste dans la palette de cette tablette. Une destination déjà posée garde ses champs.</p>'
      + '<div class="vc-mact"><button type="button" class="vc-b vc-bt" data-r="0">Annuler</button><button type="button" class="vc-b vc-bt vc-prim" data-r="1">Enregistrer</button></div></div>';
    R.appendChild(d);
    var iN = d.querySelector('input[data-k="nom"]'), iA = d.querySelector('input[data-k="ab"]');
    setTimeout(function(){ if (d.isConnected) iN.focus(); }, 30);
    function puces(k){ d.querySelectorAll('button[data-a="ndest"][data-k="' + k + '"]').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.v === v[k] ? 'true' : 'false'); }); }
    iN.addEventListener('input', function(){
      var nom = iN.value.replace(/\s+/g, ' ').trim(), a = artDevant(v.art, nom);
      if (!abSaisie) iA.value = abDe(nom);
      if (a !== v.art){ v.art = a; puces('art'); }
    });
    /* abréviation vidée : elle suit de nouveau le nom */
    iA.addEventListener('input', function(){ abSaisie = !!iA.value.trim(); });
    var qEl = null;
    function enregistrer(){
      if (qEl && qEl.isConnected) return;
      var r = destSaisie({nom: iN.value, ab: abSaisie ? iA.value : '', art: v.art, ep: v.ep, cst: v.cst}, null, listesDest('palette'));
      if (r.refus){ toast(r.refus, 4000); (r.champ === 'ab' ? iA : iN).focus(); return; }
      if (r.q){
        qEl = questionNom(r.q, function(oui){
          if (!d.isConnected) return;
          var x = reponseNomProche(r, oui);
          if (x.pose){ d.remove(); choisirOutil(Object.assign({pal: pal || 'equ'}, x.pose)); } else if (x.m) creer(x.m);
        }, function(){ if (d.isConnected) iN.focus(); });
        return;
      }
      creer(r.m);
    }
    function creer(c){
      var id; do { id = uid(); } while (modeleExu(id));
      var m = {id: id, nom: c.nom, ab: c.ab, art: c.art, ep: c.ep, cst: c.cst};
      S.exutoires = S.exutoires.concat([m]);
      if (opts.enregistrerExutoires) try { opts.enregistrerExutoires(S.exutoires.map(function(x){ return Object.assign({}, x); })); } catch(e){}
      d.remove();
      choisirOutil({k: 'pt', t: 'exutoire', pal: pal || 'equ', modele: destDe({p: m}), mid: m.id});
    }
    /* au doigt, le clic de fin du toucher qui a ouvert la fiche est avalé (400 ms sans appui sur elle), comme dans demander */
    var t0 = Date.now(), appui = false;
    d.addEventListener('pointerdown', function(){ appui = true; }, true);
    d.addEventListener('click', function(ev){ if (ev.detail && !appui && Date.now() - t0 < 400){ ev.stopPropagation(); ev.preventDefault(); } }, true);
    d.addEventListener('click', function(ev){
      var b = ev.target.closest('button');
      if (b && b.dataset.a === 'ndest'){ if (v[b.dataset.k] !== b.dataset.v){ v[b.dataset.k] = b.dataset.v; puces(b.dataset.k); } return; }
      if (b && b.dataset.r === '1'){ enregistrer(); return; }
      if ((b && b.dataset.r === '0') || ev.target === d) d.remove();
    });
    d.addEventListener('keydown', function(ev){
      if (ev.key === 'Escape'){ ev.stopPropagation(); d.remove(); }
      else if (ev.key === 'Enter' && (ev.target === iN || ev.target === iA)){ ev.preventDefault(); enregistrer(); }
    });
  }
  R.querySelector('.vc-barre').addEventListener('click', function(ev){
    var b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.p){ S.panneau === b.dataset.p ? fermerPanneau() : ouvrirPanneau(b.dataset.p); return; }
    var a = b.dataset.a;
    if (a === 'annuler') annuler(); else if (a === 'refaire') refaire();
    else if (a === 'retour'){ if (S.brouillon && S.brouillon.pts.length >= 2) terminerTrace('discret'); else S.brouillon = null; enregistrer(); if (opts.retour) opts.retour(); }
  });
  function ouvrirPanneau(n){ S.panneau = n; fermerPalette(); fermerAccroches(); majPanneau(); }
  function fermerPanneau(){ S.panneau = null; if (S.sel){ S.sel = null; redessiner(); } majPanneau(); }
  pan.querySelector('[data-a="fermerPanneau"]').addEventListener('click', fermerPanneau);
  document.addEventListener('keydown', function(ev){
    if (!R.isConnected || !S.doc || ev.target.closest && ev.target.closest('input,textarea,select')) return;
    /* un dialogue du croquis est ouvert : ses boutons gardent leurs touches, le dessin dessous ne bouge pas (Échap le ferme toujours) */
    if (R.querySelector('.vc-modal')){ if (ev.key === 'Escape' && !opts.echapHote) fermerNiveau(); return; }
    /* une fenêtre de l'hôte ouverte par-dessus l'éditeur garde ses touches */
    if (ev.target && ev.target !== document.body && ev.target !== document.documentElement && !R.contains(ev.target)) return;
    /* aperçu du plan ouvert (m168) : Ctrl+Z et Ctrl+Maj+Z défont et refont les seuls déplacements de l'aperçu (m170, A19 : annulerApercu,
       retablirApercu ; rien pendant un calcul ou un déplacement) ; Échap abandonne le déplacement en cours, sinon ferme l'aperçu
       (fermerNiveau) ; Suppr et Retour arrière ne suppriment rien ; Entrée ne termine pas le tracé en cours ; Tab reste dans l'aperçu
       (tabApercu) */
    if (S.pp){
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z'){ ev.preventDefault(); if (ev.shiftKey) retablirApercu(); else annulerApercu(); }
      else if (ev.key === 'Escape'){ if (!opts.echapHote) fermerNiveau(); }
      else if (ev.key === 'Delete' || ev.key === 'Backspace') ev.preventDefault();
      else if (ev.key === 'Tab' && ppEl) tabApercu(ev);
      return;
    }
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z'){ ev.preventDefault(); ev.shiftKey ? refaire() : annuler(); }
    else if (ev.key === 'Escape'){ if (!opts.echapHote) fermerNiveau(); }
    else if (ev.key === 'Enter' && S.brouillon && (ev.target === R || ev.target === cv || ev.target === document.body || ev.target === document.documentElement)) terminerTrace();
    /* l'objet choisi n'est supprimé au clavier que le focus sur le plan : pas quand il est tombé sur la page (fiche reconstruite pendant une
       saisie), où « Retour arrière » corrigerait une faute de frappe */
    else if ((ev.key === 'Delete' || ev.key === 'Backspace') && S.sel && (ev.target === R || ev.target === cv)){ ev.preventDefault(); supprimerSel(); }
  });
  function supprimerSel(){
    if (!S.sel) return; var e = el(S.sel.id); if (!e) return;
    if (e.k === 'ln' && S.sel.sommet != null && e.v.length > 2){ retirerSommet(e); return; }
    /* étiquette commune (m135 ; D7) : porteur supprimé, ses membres déliés dans le même pas (supprimerElement) et leurs étiquettes
       replacées ; membre supprimé, l'étiquette du porteur replacée (jamais à la main ni masquée) et, pour le dernier, son titre retiré */
    var P = e.k === 'pt' ? porteurEtiq(e, S.an) : null, g = e.k === 'pt' && !P ? groupeEtiquette(e, S.an) : null, mb = g && g.porteur === e.id ? g.objets.slice(1) : [];
    instantane();
    supprimerElement(S.doc, e.id, gardesJ()); S.sel = null; oublierTitre(P);
    if (P || mb.length){ analyse(); mb.forEach(replacerEtiq); replacerEtiq(P); }
    changement(); toast('Supprimé · « Annuler » le rétablit');
  }
  global.addEventListener('resize', redim);
  if (global.ResizeObserver) new ResizeObserver(redim).observe(R);

  /* --- panneau : fiche de l'élément choisi, contrôles, constat, fond, sorties, réglages --- */
  function chipsHtml(k, options, val, o){
    o = o || {}; var multi = Array.isArray(val);
    return '<div class="vc-chips" role="group"' + (o.label ? ' aria-label="' + esc(o.label) + '"' : '') + '>' + options.map(function(op){
      var on = multi ? val.indexOf(op[0]) >= 0 : String(val) === String(op[0]);
      /* o.propose : valeur proposée d'après le plan, puce en pointillé tant qu'elle n'est pas choisie (rien n'est écrit) */
      return '<button type="button" class="vc-chip' + (o.cls ? ' ' + o.cls : '') + (!on && o.propose != null && String(o.propose) === String(op[0]) ? ' vc-propose' : '') + '" data-a="' + (o.a || 'prop') + '" data-k="' + k + '" data-v="' + esc(op[0]) + '"' + (multi ? ' data-multi="1"' : '') + (o.garder ? ' data-garder="1"' : '') + ' aria-pressed="' + on + '">' + esc(op[1]) + '</button>';
    }).join('') + (o.apres || '') + '</div>';
  }
  /* Niveau (m130 ; D7) : Sous-sol | RDC | 1er | 2e | 3e | Combles | Autre… ; un étage au-delà du 3e paraît en puce pressée (« 5e »), un
     ancien 'etage' sans numéro en puce pressée « Étage (à préciser) », dans ce cas seulement ; « Autre… » demande le numéro (action nivAutre) */
  function nivHtml(p){
    var v = valNiv(p), ops = NIV.slice(), m = /^etage:([0-9]+)$/.exec(v);
    if (m && +m[1] > 3) ops.splice(5, 0, [v, m[1] + 'e']);
    else if (v === 'etage') ops.splice(5, 0, ['etage', 'Étage (à préciser)']);
    return chipsHtml('niv', ops, v, {label: 'Niveau', apres: '<button type="button" class="vc-chip" data-a="nivAutre" aria-haspopup="dialog">Autre…</button>'});
  }
  function champ(lib, html, aide){ return '<div class="vc-champ"><div class="vc-lab">' + lib + (aide ? ' <small>' + aide + '</small>' : '') + '</div>' + html + '</div>'; }
  function saisie(k, val, o){ o = o || {}; return '<input class="vc-in" type="text"' + (o.num ? ' inputmode="decimal"' : '') + ' data-a="' + (o.a || 'propTxt') + '" data-k="' + k + '" value="' + esc(val == null ? '' : val) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.lab ? ' aria-label="' + esc(o.lab) + '"' : '') + (o.max ? ' maxlength="' + o.max + '"' : '') + '>'; }
  function zone(k, val, o){ o = o || {}; return '<textarea class="vc-in" rows="2" data-a="' + (o.a || 'propTxt') + '" data-k="' + k + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.lab ? ' aria-label="' + esc(o.lab) + '"' : '') + '>' + esc(val || '') + '</textarea>'; }
  var OUI_NON = [['oui', 'Oui'], ['non', 'Non']];
  function etatSource(e){ return etatSourceDe(S.doc, S.an, S.liste, S.mode, e.id); }
  /* boîte en limite de propriété (souhait 10, décision D5) : parcelle de l'installation (VCroquis.geo.parcelleInstallation), prise parmi les
     limites du fond affiché, et distance de la boîte à son bord : {ligne, d, cote, douteux, proj, seg}. null pour un autre objet, sans fond
     affiché (fond masqué, calque décoché) ou sans parcelle de l'installation. Rien n'est gardé : la mesure suit le plan */
  function limitePlan(e){
    if (!e || e.k !== 'pt' || !T[e.t] || !T[e.t].boite) return null;
    var f = S.aff.fond ? S.fond : null; if (!f) return null;
    var par = parcelleInstallation(lignesRef(null, f, offFond(f), ['limite']), S.doc.el), m = par ? distanceLimite(e, par) : null;
    return m ? {ligne: par, d: m.d, cote: m.cote, douteux: m.douteux, proj: m.proj, seg: m.seg} : null;
  }
  /* « Reprendre la mesure » : distance du plan arrondie à 5 cm (deux décimales, virgule) et côté, en un seul pas d'annulation ; côté douteux
     (moins de 0,30 m) : la distance seule, le côté reste celui du technicien. Rien ne change : aucun pas */
  function reprendreLimite(e){
    var m = limitePlan(e); if (!m) return;
    var dist = frNum(Math.round(m.d * 20) / 20, 2);
    if (e.p.limDist === dist && (m.douteux || e.p.limCote === m.cote)) return;
    instantane(); e.p.limDist = dist; if (!m.douteux) e.p.limCote = m.cote;
    apresProp(e);
  }
  /* « Placer sur le plan » : la boîte va sur la perpendiculaire au bord de limite le plus proche, à la distance saisie, du côté choisi
     (intérieur : vers la parcelle, à l'opposé de la normale extérieure) ; les bouts de tuyau attachés suivent (deplacerObjet). Rien ne bouge,
     avec un message, quand le bord est ambigu (pied de la perpendiculaire sur un sommet : boîte en face d'un coin) ou quand la boîte
     arriverait plus près d'un autre bord (près d'un coin, parcelle étroite) : la mesure du plan contredirait alors la saisie */
  function placerLimite(e){
    var m = limitePlan(e); if (!m) return;
    var dd = num(e.p.limDist), c = e.p.limCote;
    if (dd == null || dd < 0 || (c !== 'int' && c !== 'ext')) return;
    var P = m.ligne.P, A = P[m.seg], B = P[(m.seg + 1) % P.length], n = normaleExt(m.ligne, m.seg);
    if (!n || Math.hypot(m.proj.x - A.x, m.proj.y - A.y) <= GEO_EPS || Math.hypot(m.proj.x - B.x, m.proj.y - B.y) <= GEO_EPS){
      toast('La boîte est en face d\'un coin de la limite : rapprochez-la du bord voulu, puis touchez de nouveau « Placer sur le plan »'); return;
    }
    /* point d'arrivée remesuré sur toute la limite : à 5 mm près de la distance saisie, et du côté choisi ; à 5 mm ou moins, la boîte est
       sur la limite et son côté n'est pas vérifié (un point du bord est dit extérieur) */
    var s = c === 'ext' ? 1 : -1, cible = {x: m.proj.x + s * dd * n.x, y: m.proj.y + s * dd * n.y}, v = distanceLimite(cible, m.ligne);
    if (!v || Math.abs(v.d - dd) > .005 || (dd > .005 && v.cote !== c)){
      toast('À cette distance, la boîte serait plus près d\'un autre bord de la limite : rapprochez-la du bord voulu, puis touchez de nouveau « Placer sur le plan »'); return;
    }
    deplacerObjet(e.id, cible.x, cible.y);
  }
  /* « Placer sur le plan » grisé ou non d'après la distance v : le texte du champ pendant la frappe, sans attendre qu'il soit quitté (sinon
     le toucher qui le quitte tombe sur un bouton encore grisé et il est perdu) ; « Reprendre la mesure » grisé : pas de parcelle */
  function etatPlacer(e, v){
    var bp = pcorps.querySelector('button[data-a="limPlacer"]'), bm = pcorps.querySelector('button[data-a="limMesure"]'), d = num(v);
    if (bp && bm) bp.disabled = bm.disabled || d == null || d < 0 || (e.p.limCote !== 'int' && e.p.limCote !== 'ext');
  }
  /* fiche d'un autre appareil (m133 ; D2 et D4 de .claude/conception-equipements.md), en tête : le nom, saisi (enregistré en quittant le
     champ) ou touché parmi les noms proposés (ceux du cadrage, puis ceux déjà employés pour ce type par les autres objets du croquis, dans
     l'ordre du dessin, sans doublon ni nom refusé [p]) ; l'abréviation (vide : tirée du nom, montrée en texte indicatif) ; le réseau (EU |
     EP : l'autre générique, changerType) ; la ligne du constat qui le compte : la ligne à son nom (puce « <nom> (ligne à son nom) »,
     m147 [p]), ou une ligne du formulaire du même réseau (p.row), libellée sans ses parenthèses [p] */
  function autreHtml(e, ty){
    var nm = nomLibre(e.p), vus = {}, noms = [], lignes = [['', libDe(e) + ' (ligne à son nom)']];
    function proposer(x){ var c = norm(x).replace(/\s+/g, ' ').trim(); if (!c || vus[c] || nomRefuse(x)) return; vus[c] = true; noms.push([x, x]); }
    (NOMS_AUTRES[ty.nat] || []).forEach(proposer);
    S.doc.el.forEach(function(o){ if (o.k === 'pt' && o.t === e.t && o.id !== e.id) proposer(nomLibre(o.p)); });
    ROWS_STD.forEach(function(r){ if (r[1] === ty.nat) lignes.push([r[0], r[2].replace(/\s+\([^)]*\)/g, '')]); });
    var ab = typeof e.p.ab === 'string' ? e.p.ab.replace(/\s+/g, ' ').trim() : '', ph = abObj({t: e.t, p: Object.assign({}, e.p, {ab: ''})}), sorte = ty.nat === 'EP' ? 'l\'ouvrage' : 'l\'appareil';
    return champ('Nom', saisie('nom', nm, {lab: 'Nom de ' + sorte, max: 40}) + chipsHtml('nom', noms, nm, {a: 'autreNom', label: 'Noms proposés'}), 'celui de ' + sorte + ' vu sur place, 40 caractères au plus')
      + champ('Abréviation', saisie('ab', ab, {lab: 'Abréviation du symbole', max: 3, ph: ph}), '1 à 3 caractères, dans le symbole ; vide : tirée du nom')
      + champ('Réseau', chipsHtml('t', [['autre_eu', 'EU'], ['autre_ep', 'EP']], e.t, {a: 'autreNat', label: 'Réseau'}))
      + champ('Compté au constat', chipsHtml('row', lignes, rowAutre(e), {garder: true, label: 'Compté au constat'}));
  }
  function ficheHtml(e){
    var h = '', ty, I = idx();
    if (e.k === 'pt' && !T[e.t]){
      /* objet d'un type inconnu (croquis d'une version plus récente) : symbole neutre, aucun champ, gardé tel quel */
      h += '<div class="vc-ftete">' + symboleSvg(e.t, 40) + '<div><strong>Objet</strong><span class="vc-etat att">Type inconnu de cette version : gardé tel quel</span></div></div>';
    } else if (e.k === 'pt'){
      ty = T[e.t];
      var fam = FAMILLES.filter(function(f){ return f.types.indexOf(e.t) >= 0; })[0], et = ty.role === 'source' ? etatSource(e) : null, res = S.an.resPt[e.id];
      h += '<div class="vc-ftete">' + symboleSvg(e.t, 40, e.p) + '<div><strong>' + esc(libDe(e)) + '</strong>' + (et ? '<span class="vc-etat ' + et.cls + '">' + esc(et.txt) + '</span>' : ty.regard || ty.role === 'passage' ? '<span class="vc-etat ' + (/^(EU|EP|UN)$/.test(res) ? 'ok' : 'att') + '">' + (/^(EU|EP|UN)$/.test(res) ? 'Réseau ' + libRes(res) + (ty.boite && RES[e.p.res] ? '' : ' déduit') : res === 'MIX' ? 'Plusieurs réseaux' : 'Réseau à préciser') + '</span>' : '') + '</div></div>';
      /* rappel du type, sous l'en-tête (puits : un puits perdu se dessine en puisard ; m120, décision du 13 nov. 2026) */
      if (ty.rappel) h += '<p class="vc-muet">' + esc(ty.rappel) + '</p>';
      /* autre appareil (m133) : nom, abréviation, réseau et ligne du constat, en tête de la fiche */
      if (ty.nomLibre) h += autreHtml(e, ty);
      /* source EP qu'aucun tracé ne tient (m118 ; D10) : « Rejet au sol » pose d'un toucher une infiltration à 1 m et le tronçon qui l'y relie */
      if (rejetSolPossible(e)) h += champ('Rejet', '<div class="vc-chips"><button type="button" class="vc-chip" data-a="rejetSol">Rejet au sol</button></div>', 'infiltration au sol à 1 m, reliée par un tronçon');
      if (fam && fam.types.length > 1 && e.t !== 'jonction') h += champ('Type', '<select class="vc-in" data-a="type" aria-label="Type">' + fam.types.filter(function(t){ return t !== 'jonction'; }).map(function(t){ return '<option value="' + t + '"' + (t === e.t ? ' selected' : '') + '>' + esc(T[t].lib) + '</option>'; }).join('') + '</select>');
      /* autre destination (m127 ; D3, D10) : ses cinq champs, aux valeurs que lisent les règles (destDe), un pas d'annulation chacun ; le nom
         et l'abréviation s'enregistrent en quittant le champ (destTxt), les puces aussitôt (dest) */
      if (estDest(e.t)){
        /* nom qui nomme un puits, venu d'un fichier (m151, D19) : le rappel de Contrôles, au-dessus des champs du jugement, qui restent. Un
           puits se juge comme l'objet Puits : les aides de l'article (texte du rejet), du jugement et de la case, qui décrivent un effet
           qu'ils n'ont plus, se taisent (pu ; relecture de m151, M2 et M4) */
        var dd = destDe(e), rpD = rappelPuits(dd.nom), pu = nomPuits(dd.nom) === 'puits';
        h += champ('Nom', saisie('nom', dd.nom, {a: 'destTxt', lab: 'Nom de la destination', max: 40}), 'étang, fossé, mare… (40 caractères au plus)');
        h += champ('Abréviation', saisie('ab', dd.ab, {a: 'destTxt', lab: 'Abréviation du symbole', max: 3}), '2 ou 3 caractères, dans le symbole');
        h += champ('Article', chipsHtml('art', DEST_ARTS, dd.art, {a: 'dest', label: 'Article'}), pu ? '' : esc(ligneDest(dd).eu.obs));
        if (rpD) h += '<p class="vc-muet">' + esc(rpD) + '</p>';
        h += champ('Jugement des EP', chipsHtml('ep', DEST_EPS, dd.ep, {a: 'dest', label: 'Jugement des EP'}),
          pu ? '' : 'les EU y sont toujours non conformes ; le changer efface les décisions de Contrôles sur les rejets des EP');
        h += champ('Case du constat', chipsHtml('cst', DEST_CSTS, dd.cst, {a: 'dest', label: 'Case du constat'}), pu ? '' : 'en EP ; hors milieu naturel et gargouille, le raccordement reste à cocher, comme pour l\'infiltration');
      }
      if (ty.role === 'source' || e.t === 'test') h += champ('Méthode de test', chipsHtml('meth', METH.map(function(m){ return [m[0], m[1]]; }), e.p.meth || [], {label: 'Méthode de test'}), ty.role === 'source' ? 'comment l\'écoulement a été établi' : '');
      if (e.t === 'descente'){ h += champ('Façade', chipsHtml('cote', [['avant', 'Avant'], ['arriere', 'Arrière']], e.p.cote)); h += champ('Visitable', chipsHtml('visitable', OUI_NON, e.p.visitable)); }
      if (ty.role === 'source') h += champ('Niveau', nivHtml(e.p));
      /* lave-mains intégré au WC (m131 ; D1, D7) : puce « + lave-mains », fiche du WC seulement, l'aide sous la puce ; un second toucher
         l'enlève (clé lm retirée) */
      if (e.t === 'wc') h += champ('Lave-mains', chipsHtml('lm', [['oui', '+ lave-mains']], e.p.lm === 'oui' ? 'oui' : '', {label: 'Lave-mains'})
        + '<p class="vc-muet">Lave-mains intégré au WC ; raccordé à part : dessinez un Lavabo.</p>');
      if (ty.boite || e.t === 'regard_pub') h += champ('Réseau', chipsHtml('res', [['EU', 'EU'], ['EP', 'EP'], ['UN', 'Unitaire']], e.p.res), RES[e.p.res] ? '' : 'déduit du dessin tant qu\'il n\'est pas indiqué');
      /* boîte en limite de propriété (souhait 10) : côté et distance, facultatifs, repris sur l'étiquette (texteLimite). Mesure lue sur le
         plan (limitePlan) : ligne « Sur le plan : ≈ 0,80 m, à l'intérieur de la propriété » (m140 ; « ≈ 0,20 m côté à confirmer » si le côté
         est douteux), côté proposé en pointillé tant que le technicien n'en a choisi aucun (sûr seulement), « Reprendre la mesure » et
         « Placer sur le plan » ; sans parcelle de l'installation, ni ligne ni proposition, boutons grisés */
      if (ty.boite){
        var limP = limitePlan(e), limD = num(e.p.limDist), limOk = !!limP && limD != null && limD >= 0 && (e.p.limCote === 'int' || e.p.limCote === 'ext');
        h += champ('Limite de propriété', chipsHtml('limCote', [['int', 'Intérieur'], ['ext', 'Extérieur']], e.p.limCote || '', {label: 'Côté de la limite de propriété', propose: !e.p.limCote && limP && !limP.douteux ? limP.cote : null})
          + saisie('limDist', e.p.limDist, {num: true, ph: 'distance, ex. 0,80', lab: 'Distance à la limite de propriété en mètres'})
          + (limP ? '<p class="vc-fixe vc-limplan">Sur le plan : ≈ ' + frNum(limP.d, 2) + ' m' + (limP.douteux ? ' côté à confirmer' : ', ' + coteLimite(limP.cote === 'int' ? 'int' : 'ext')) + '</p>' : '')
          + '<div class="vc-chips vc-limbt"><button type="button" class="vc-chip" data-a="limMesure"' + (limP ? '' : ' disabled') + '>Reprendre la mesure</button>'
          + '<button type="button" class="vc-chip" data-a="limPlacer"' + (limOk ? '' : ' disabled') + '>Placer sur le plan</button></div>', 'côté de la boîte, distance en mètres (0 : en limite)');
      }
      if (ty.regard && e.t !== 'regard_pub'){
        h += champ('Tampon', chipsHtml('tampon', TAMPON, e.p.tampon));
        h += champ('Cunette', chipsHtml('cunette', OUI_NON, e.p.cunette));
        h += champ('Accessible', chipsHtml('acces', OUI_NON, e.p.acces));
        h += champ('Dimension', chipsHtml('dim', [['30×30', '30×30'], ['40×40', '40×40'], ['50×50', '50×50'], ['60×60', '60×60'], ['80×80', '80×80']], e.p.dim) + saisie('dim', e.p.dim, {ph: 'autre dimension', lab: 'Dimension'}));
        h += champ('Profondeur (m)', saisie('prof', e.p.prof, {num: true, ph: 'ex. 0,80', lab: 'Profondeur en mètres'}));
        h += champ('Méthode de test', chipsHtml('meth', METH.map(function(m){ return [m[0], m[1]]; }), e.p.meth || []), 'facultatif');
      }
      if (e.t === 'pr') h += champ('Fonction', chipsHtml('fn', [['eaux ménagères', 'Eaux ménagères'], ['chaudière', 'Chaudière'], ['nappe', 'Nappe'], ['toutes EU', 'Toutes EU']], e.p.fn));
      if (pivotant(e.t)) h += champ('Orientation', '<div class="vc-chips"><button type="button" class="vc-chip" data-a="orienter" data-v="15">' + ico('rotg', 18) + ' 15°</button><button type="button" class="vc-chip" data-a="orienter" data-v="-15">' + ico('rotd', 18) + ' 15°</button><button type="button" class="vc-chip" data-a="orienter" data-v="90">90°</button></div>');
      if (e.t === 'test') h += champ('Résultat', saisie('resultat', e.p.resultat, {ph: 'ex. colorant ressorti en boîte EP'}));
      if (e.t === 'zone') h += champ('Rayon', '<div class="vc-chips"><button type="button" class="vc-chip" data-a="rayon" data-v="-.5">−</button><span class="vc-val">' + frNum(num(e.p.r) || 1.5) + ' m</span><button type="button" class="vc-chip" data-a="rayon" data-v=".5">+</button></div>');
      /* position par cotes (m102) : déplacer l'objet, ou relire sa position, depuis une façade, une limite ou un trait de complément */
      h += champ('Position', '<div class="vc-chips"><button type="button" class="vc-chip" data-a="cotesObjet" data-v="deplacer">Déplacer par cotes</button>'
        + '<button type="button" class="vc-chip" data-a="cotesObjet" data-v="mesurer">Mesurer depuis une façade</button></div>', 'depuis une façade, une limite de parcelle ou un trait de complément');
      if (e.t !== 'jonction' && ty.role !== 'note') h += champ('Statut', chipsHtml('st', [['existant', 'Existant'], ['projet', 'Projet'], ['supprimer', 'À supprimer']], e.p.st || 'existant', {garder: true}));
      h += champ('Observation', zone('obs', e.p.obs, {ph: 'note libre, reprise dans le rapport'}));
    } else if (e.k === 'ln'){
      var L = longueur(lignePts(e, I)), rl = resLigne(e, S.an);
      if (e.t === 'col'){
        h += '<div class="vc-ftete">' + traitSvg(e.p.res, '', 40) + '<div><strong>Collecteur public</strong><span class="vc-etat ok">' + esc(libRes(e.p.res)) + ' · ' + frNum(Math.round(L * 10) / 10) + ' m sur le plan</span></div></div>';
        h += champ('Réseau', chipsHtml('res', [['EU', 'EU'], ['EP', 'EP'], ['UN', 'Unitaire']], e.p.res, {garder: true}));
        h += champ('Gestionnaire', chipsHtml('gest', GEST, e.p.gest, {garder: true}));
        h += champ('Diamètre', chipsHtml('diam', [['200', 'Ø200'], ['250', 'Ø250'], ['300', 'Ø300'], ['400', 'Ø400'], ['500', 'Ø500']], e.p.diam) + saisie('diam', e.p.diam, {num: true, ph: 'autre diamètre (mm)', lab: 'Diamètre'}));
      } else if (e.t === 'lim'){
        h += '<div class="vc-ftete">' + traitSvg('LIM', '', 40) + '<div><strong>Complément du fond</strong><span class="vc-etat att">Bâti, limite ou repère ajouté au plan</span></div></div>';
      } else if (e.t === 'esc'){
        /* escalier (souhait 12) : en-tête de m106, puis ses champs (m107), montrés aussi quand il n'est pas dessiné, pour qu'on le répare.
           Non dessiné : l'en-tête dit si le départ et la fin sont confondus (un sommet glissé sur l'autre), sinon que les valeurs sont
           illisibles ; la longueur est grisée si le départ et la fin sont confondus ou illisibles. Ni étiquette, ni « Inverser » (D7) */
        var gE = geoEscalier(e, I), nE = gE ? num(e.p.n) : 0, confE = !gE && e.v.length === 2 && isFinite(L) && !(L > GEO_EPS);
        h += '<div class="vc-ftete">' + escalierSvg(40) + '<div><strong>Escalier</strong><span class="vc-etat ' + (gE ? 'ok' : 'att') + '">' + esc(gE ? 'largeur ' + frNum(num(e.p.larg), 2) + ' m · '
          + nE + (nE > 1 ? ' marches' : ' marche') + ' · ' + frNum(Math.round(L * 10) / 10) + ' m sur le plan' : confE ? 'départ et fin confondus : non dessiné' : 'valeurs illisibles : non dessiné') + '</span></div></div>';
        var okL = e.v.length === 2 && !!unite(e.v[0], e.v[1]) && Math.hypot(e.v[1].x - e.v[0].x, e.v[1].y - e.v[0].y) > GEO_EPS;
        h += champ('Largeur (m)', saisie('larg', valEscalier(e, 'larg'), {num: true, a: 'escNum', lab: 'Largeur'}), 'de 0,30 à 10,00');
        h += champ('Marches', saisie('n', valEscalier(e, 'n'), {num: true, a: 'escNum', lab: 'Marches'}), 'de 1 à 60');
        /* champ grisé : saisie rend une seule balise <input …>, qui reçoit l'attribut disabled */
        var inL = saisie('long', valEscalier(e, 'long'), {num: true, a: 'escNum', lab: 'Longueur'});
        h += champ('Longueur (m)', okL ? inL : inL.replace(/^<input /, '<input disabled '), okL ? 'la fin se déplace, le départ reste' : confE ? 'départ et fin confondus' : 'départ ou fin illisible');
        h += champ('Côté', chipsHtml('cote', [['g', 'Gauche'], ['d', 'Droite']], e.p.cote, {garder: true}), 'vu du départ vers la fin');
        h += champ('Sens', chipsHtml('monte', [['fin', 'Monte'], ['depart', 'Descend']], e.p.monte, {garder: true}), 'du départ vers la fin');
      } else if (e.t !== 'tr'){
        /* tracé d'un type inconnu (croquis d'une version plus récente) : trait neutre, aucun champ, gardé tel quel */
        h += '<div class="vc-ftete">' + traitSvg('LIM', '', 40) + '<div><strong>Tracé</strong><span class="vc-etat att">Type inconnu de cette version : gardé tel quel</span></div></div>';
      } else {
        var dd = RES[e.p.res] ? '' : ' déduit', cls = rl === 'INC' || rl === 'MIX' ? 'att' : 'ok', dr = drainDe(e);
        h += '<div class="vc-ftete">' + traitSvg(e.p.st === 'projet' ? 'PRJ' : rl, e.p.st, 40) + '<div><strong>' + esc(nomTrace(e.t, e.p)) + '</strong><span class="vc-etat ' + cls + '">' + esc(rl === 'INC' ? 'Réseau à préciser' : rl === 'MIX' ? 'Plusieurs réseaux atteints' : rl === 'PRJ' ? 'Projet' : dr === 'infiltration' ? 'Dispersion dans le sol' : 'Réseau ' + libRes(rl) + dd) + ' · ' + frNum(Math.round(L * 10) / 10) + ' m sur le plan</span></div></div>';
        /* drain (m121) : « Collecte » met EP à un tronçon sans réseau ; « Infiltration » le laisse sans réseau (il disperse dans le sol) et
           masque les puces Réseau ; « Non » retire le drain et garde le réseau. Le drain d'infiltration (m122) n'est relié à aucun réseau : la
           tête dit « Dispersion dans le sol » ; l'analyse ne lit pas son sens : pas de puces « Sens d'écoulement » (p.sens reste au fichier) */
        h += champ('Drain', chipsHtml('drain', [['', 'Non'], ['collecte', 'Collecte'], ['infiltration', 'Infiltration']], dr, {a: 'drain', label: 'Drain'}), 'collecte : recueille l\'eau du sol ; infiltration : la disperse dans le sol');
        /* drain de collecte (m123) : il compte au constat comme un point « Drain », avec ses méthodes de test ; un point « Drain » du plan
           affiché, posé sur un de ses sommets, compte à sa place et porte les siennes (objets du plan affiché, comme l'analyse : un point
           « Projet » ne compte pas sur l'état des lieux, ni un point « À supprimer » sur l'avant-projet) */
        if (dr === 'collecte' && drainSource(e, S.an.objs)) h += champ('Méthode de test', chipsHtml('meth', METH.map(function(m){ return [m[0], m[1]]; }), e.p.meth || [], {label: 'Méthode de test'}), 'comment l\'écoulement a été établi');
        if (dr !== 'infiltration') h += champ('Réseau', chipsHtml('res', [['', 'Déduit'], ['EU', 'EU'], ['EP', 'EP'], ['UN', 'Unitaire']], e.p.res || '', {garder: true}), 'à indiquer seulement si le dessin ne va pas jusqu\'à l\'exutoire');
        h += champ('Statut', chipsHtml('st', STATUT, e.p.st || 'existant', {garder: true}));
        h += champ('Diamètre', chipsHtml('diam', DIAM.map(function(d){ return [d, 'Ø' + d]; }), e.p.diam) + saisie('diam', e.p.diam, {num: true, ph: 'autre diamètre (mm)', lab: 'Diamètre'}));
        h += champ('Matériau', chipsHtml('mat', MAT, e.p.mat));
        h += champ('Pose', chipsHtml('pose', [['enterre', 'Enterrée'], ['aerien', 'Aérienne'], ['encorbellement', 'En encorbellement']], e.p.pose));
        h += champ('Longueur mesurée (m)', saisie('long', e.p.long, {num: true, ph: 'sur le plan : ' + frNum(Math.round(L * 10) / 10), lab: 'Longueur mesurée'}), 'prioritaire sur la longueur du plan');
        if (dr !== 'infiltration') h += champ('Sens d\'écoulement', chipsHtml('sens', [['0', 'Déduit'], ['1', 'Sens du tracé'], ['-1', 'Sens inverse']], String(e.p.sens || 0), {garder: true}), 'la flèche du plan montre le sens retenu');
        if (e.v.length === 3 && !e.v[1].a) h += champ('Coude', '<button type="button" class="vc-chip" data-a="inverserCoude">Inverser le coude</button>', 'le tronçon passe par l\'autre angle');
        h += champ('Observation', zone('obs', e.p.obs, {ph: 'note libre'}));
      }
      if (S.sel.sommet != null && e.v[S.sel.sommet]){
        var v = e.v[S.sel.sommet];
        h += '<div class="vc-sommet"><strong>Point ' + (S.sel.sommet + 1) + ' sur ' + e.v.length + '</strong>' + (v.a ? ' · relié à ' + esc(libObj(el(v.a) || {t: ''})) : '')
          + '<div class="vc-chips">' + (e.v.length > 2 ? '<button type="button" class="vc-chip" data-a="sommetSuppr">Retirer ce point</button>' : '') + (v.a ? '<button type="button" class="vc-chip" data-a="sommetDetacher">Détacher</button>' : '') + '</div></div>';
      }
    } else if (e.k === 'tx'){
      h += '<div class="vc-ftete">' + ico('texte', 34) + '<div><strong>Texte libre</strong></div></div>';
      h += champ('Texte', zone('txt', e.txt, {a: 'texteLibre', lab: 'Texte'}));
      h += champ('Taille', chipsHtml('taille', [['2', 'Petit'], ['2.5', 'Moyen'], ['3.5', 'Grand']], String(e.taille || 2.5), {a: 'tailleTexte', garder: true}));
    }
    /* pas d'étiquette à saisir : texte libre, objet sans étiquette ou d'un type inconnu, complément du fond, escalier, tracé d'un type inconnu */
    if (e.k !== 'tx' && !(e.k === 'pt' && (!T[e.t] || T[e.t].sansEtiquette)) && !(e.k === 'ln' && !estCanalisation(e.t))){
      /* étiquette commune (m135 ; D7) : un membre a son champ, « Affichée » et « Replacer » grisés ; le texte indicatif du porteur tient sur
         une ligne (M3) ; un appareil EU seul (ni membre ni porteur, quel que soit son statut) a le bouton « Étiquette commune… » */
      var gEt = e.k === 'pt' ? groupeEtiquette(e, S.an) : null, membre = !!gEt && gEt.porteur !== e.id, auto = texteIndicatif(e), off = e.lab && e.lab.off, dis = membre ? ' disabled' : '';
      var inE = saisie('etiq', e.p.etiq || '', {ph: auto || 'pas d\'étiquette automatique', lab: 'Texte de l\'étiquette'});
      h += champ('Étiquette', (membre ? inE.replace(/^<input /, '<input disabled ') : inE)
        + '<div class="vc-chips"><button type="button" class="vc-chip" data-a="etiqOnOff" aria-pressed="' + !off + '"' + dis + '>' + (off ? 'Masquée' : 'Affichée') + '</button>' + (!off ? '<button type="button" class="vc-chip" data-a="etiqReplacer"' + dis + '>Replacer</button>' : '')
        + (e.k === 'pt' && sourceEU(e) && !gEt ? '<button type="button" class="vc-chip" data-a="etiqReunir" title="Une étiquette pour les appareils d\'une même pièce">Étiquette commune…</button>' : '') + '</div>',
        membre ? 'réunie : séparez-la pour la changer' : 'glissez-la sur le plan pour la déplacer');
      if (e.k === 'pt' && sourceEU(e)) h += etiqCommuneHtml(e, gEt);
    }
    if ((e.k === 'pt' && T[e.t]) || (e.k === 'ln' && e.t === 'tr')) h += anomsObjet(e);
    h += '<div class="vc-fact"><button type="button" class="vc-b vc-bt vc-danger" data-a="supprimer">' + ico('poubelle', 18) + 'Supprimer</button></div>';
    return h;
  }
  function numLib(a){ return a.num ? (INTEG ? 'A' : '') + a.num : ''; }
  function anomHtml(a, avecObjet){
    var cls = a.st === 'ecartee' ? 'ec' : a.st === 'arbitrer' ? 'arb' : 'ret', dos = INTEG && a.appId;
    /* texte : celui de l'anomalie du dossier quand elle existe, sinon la décision du croquis */
    var cible = dos ? 'data-a="recTxt" data-id="' + esc(a.appId) + '"' : 'data-a="decTxt" data-cle="' + esc(a.cle) + '"';
    var h = '<div class="vc-anom ' + cls + '">'
      + '<div class="vc-anum">' + (a.num ? '<b>' + numLib(a) + '</b>' : '<b class="vide">–</b>') + '</div><div class="vc-acorps">'
      + '<textarea class="vc-in" rows="2" ' + cible + ' data-k="obs" aria-label="Observation">' + esc(a.obs) + '</textarea>'
      + '<textarea class="vc-in vc-preco" rows="2" ' + cible + ' data-k="preco" placeholder="Préconisation" aria-label="Préconisation">' + esc(a.preco || '') + '</textarea>';
    if (!a.dossier) h += '<div class="vc-chips">' + [['retenue', 'Retenue'], ['arbitrer', 'À arbitrer'], ['ecartee', 'Écartée']].map(function(o){ return '<button type="button" class="vc-chip" data-a="dec" data-cle="' + esc(a.cle) + '" data-v="' + o[0] + '" aria-pressed="' + (a.st === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>';
    h += '<div class="vc-chips">' + [['1', 'Non-conformité'], ['0', 'Réserve']].map(function(o){ return '<button type="button" class="vc-chip" data-a="decNc" data-cle="' + esc(a.cle) + '" data-v="' + o[0] + '" aria-pressed="' + (!!a.nc === (o[0] === '1')) + '">' + o[1] + '</button>'; }).join('')
      + (avecObjet && a.objId ? '<button type="button" class="vc-chip" data-a="voir" data-id="' + esc(a.objId) + '">Voir</button>' : '')
      + (dos && a.dossier && !a.objId ? '<button type="button" class="vc-chip" data-a="recPlacer" data-id="' + esc(a.appId) + '">Placer sur le plan</button>' : '')
      + (dos && a.dossier && a.objId ? '<button type="button" class="vc-chip" data-a="recDeplacer" data-id="' + esc(a.appId) + '">Retirer du plan</button>' : '')
      + (dos && opts.ouvrirAnomalie ? '<button type="button" class="vc-chip" data-a="recOuvrir" data-id="' + esc(a.appId) + '">Ouvrir dans le dossier</button>' : '')
      + (a.manu || (!a.auto && !INTEG) ? '<button type="button" class="vc-chip" data-a="anomSuppr" data-cle="' + esc(a.cle) + '">Supprimer</button>' : '')
      + (a.dossier ? '<button type="button" class="vc-chip" data-a="recSuppr" data-id="' + esc(a.appId) + '">Supprimer du dossier</button>' : '') + '</div>';
    var orig = a.auto ? 'Déduite du dessin' : a.dossier ? (a.orpheline ? 'Le dessin ne la produit plus : gardée dans le dossier' : 'Anomalie du dossier') : INTEG ? 'Ajoutée sur le croquis' : 'Ajoutée à la main';
    if (INTEG && a.projet) orig = 'Produite par le projet · hors du dossier';
    else if (INTEG) orig += a.appId ? ' · dans le dossier' + (a.photos ? ' · ' + a.photos + ' photo' + (a.photos > 1 ? 's' : '') : '') + (a.brouillon ? ' · à valider' : '') : a.st === 'retenue' ? ' · ajoutée au dossier' : ' · hors du dossier';
    return h + '<small class="vc-auto">' + esc(orig) + '</small></div></div>';
  }
  function anomsObjet(e){
    var L = S.liste.filter(function(a){ return a.objId === e.id; }), h = '<div class="vc-champ"><div class="vc-lab">Anomalies</div>' + (L.length ? L.map(function(a){ return anomHtml(a, false); }).join('') : '<p class="vc-muet">Aucune anomalie sur cet objet.</p>');
    if (S.ajoutAnom === e.id){
      var lib = BIBLIO_MANU[famDe(e)] || [], nom = e.k === 'ln' ? 'Tronçon' : libObj(e);
      var np = INTEG ? S.liste.filter(function(a){ return a.dossier && !a.objId; }) : [];
      h += '<div class="vc-ajout">' + (np.length ? '<div class="vc-lab">Anomalies du dossier à placer ici</div><div class="vc-chips">' + np.map(function(a){ return '<button type="button" class="vc-chip" data-a="recIci" data-id="' + esc(a.appId) + '">' + esc(numLib(a) + ' : ' + coupe(a.obs, 60)) + '</button>'; }).join('') + '</div><div class="vc-lab">Ou une nouvelle anomalie</div>' : '')
        + '<div class="vc-chips">' + lib.map(function(b, i){ return '<button type="button" class="vc-chip" data-a="anomLib" data-i="' + i + '">' + esc(nom + ' : ' + b[0]) + '</button>'; }).join('') + '</div>'
        + '<input class="vc-in" id="vc-aobs" placeholder="Autre observation" aria-label="Autre observation"><input class="vc-in" id="vc-apreco" placeholder="Préconisation" aria-label="Préconisation">'
        + '<div class="vc-chips"><button type="button" class="vc-chip" data-a="anomLibre">Ajouter</button><button type="button" class="vc-chip" data-a="anomAjoutStop">Fermer</button></div></div>';
    } else h += '<button type="button" class="vc-b vc-bt" data-a="anomAjout">' + ico('plus', 18) + 'Ajouter une anomalie</button>';
    return h + '</div>';
  }
  function controlesHtml(){
    var c = conclusion(S.liste, S.an), ret = S.liste.filter(function(a){ return a.st === 'retenue'; }), autres = S.liste.filter(function(a){ return a.st !== 'retenue'; });
    var manque = S.an.controles.filter(function(x){ return x.niveau === 'manque'; }), info = S.an.controles.filter(function(x){ return x.niveau === 'info'; });
    var h = '<div class="vc-chips vc-mode">' + [['edl', 'État des lieux'], ['avp', 'Après l\'avant-projet']].map(function(m){ return '<button type="button" class="vc-chip" data-a="mode" data-v="' + m[0] + '" aria-pressed="' + (S.mode === m[0]) + '">' + m[1] + '</button>'; }).join('') + '</div>';
    if (S.mode === 'avp') h += '<p class="vc-muet">Contrôle du projet : les tracés « à supprimer » sont retirés, les objets et tracés « projet » sont pris en compte.</p>';
    h += '<div class="vc-concl ' + (c === 'non_conformes' ? 'ko' : c === 'conformes' || c === 'reserves' ? 'ok' : '') + '">Conclusion proposée : <strong>' + esc(CONCL[c] || 'aucun appareil sur le plan') + '</strong></div>';
    var prj = INTEG ? ret.filter(function(a){ return a.projet; }) : [];
    if (prj.length) ret = ret.filter(function(a){ return !a.projet; });
    if (INTEG){
      var np = ret.filter(function(a){ return !a.objId; });
      h += '<h4>Anomalies du dossier (' + ret.length + ')</h4><p class="vc-muet">Les anomalies retenues sont celles de la liste du dossier (mêmes numéros) : la fiche, le constat et les exports les reprennent.' + (np.length ? ' ' + np.length + ' n\'' + (np.length > 1 ? 'ont' : 'a') + ' pas de place sur le plan.' : '') + '</p>'
        + (ret.length ? ret.map(function(a){ return anomHtml(a, true); }).join('') : '<p class="vc-muet">Aucune.</p>');
    } else h += '<h4>Anomalies retenues (' + ret.length + ')</h4>' + (ret.length ? ret.map(function(a){ return anomHtml(a, true); }).join('') : '<p class="vc-muet">Aucune.</p>');
    if (prj.length) h += '<h4>Contrôle du projet (' + prj.length + ')</h4><p class="vc-muet">Produites par les tracés du projet : elles ne sont pas dans la liste du dossier.</p>' + prj.map(function(a){ return anomHtml(a, true); }).join('');
    if (autres.length) h += '<h4>À arbitrer ou écartées (' + autres.length + ')</h4>' + (INTEG ? '<p class="vc-muet">Hors du dossier tant qu\'elles ne sont pas retenues.</p>' : '') + autres.map(function(a){ return anomHtml(a, true); }).join('');
    h += '<h4>À compléter (' + manque.length + ')</h4>' + (manque.length ? '<ul class="vc-ctl">' + manque.map(function(x){ return '<li><button type="button" data-a="voir" data-id="' + esc(x.id) + '">' + esc(x.txt) + '</button></li>'; }).join('') + '</ul>' : '<p class="vc-muet">Rien : chaque appareil a sa méthode de test et son exutoire.</p>');
    if (info.length) h += '<h4>À vérifier (' + info.length + ')</h4><ul class="vc-ctl info">' + info.map(function(x){ return '<li><button type="button" data-a="voir" data-id="' + esc(x.id) + '">' + esc(x.txt) + '</button></li>'; }).join('') + '</ul>';
    return h;
  }
  function constatHtml(){
    /* m162 (DL21) : seules les installations dessinées (rangées qui ont un nombre) ; sans rangée, une phrase à la place du tableau,
       juste aussi quand une installation dessinée ne compte sur aucune ligne (descente EP sans façade, WC en projet) */
    var cd = constatDeduit(S.doc, S.an), rows = cd.rows.filter(function(r){ return r.nb; });
    var h = '<p class="vc-muet">Ce que le croquis permet de remplir dans le constat : nombre d\'installations, raccordement, conformité et méthodes. Seules les installations dessinées sont listées.</p>';
    if (!rows.length) h += '<p class="vc-muet">Aucune installation dessinée n\'est comptée au constat.</p>';
    else h += '<table class="vc-tab"><thead><tr><th>Installation</th><th>Nb</th><th>Raccordement</th><th>Conf.</th><th>Méthodes</th></tr></thead><tbody>' + rows.map(function(r){
      var rac = r.raccord === 'plusieurs' ? 'plusieurs : ' + r.libs.join(' ; ') : (r.libs.join(' ; ') || (r.nb ? 'à préciser' : ''));
      return '<tr><td><span class="vc-g ' + r.groupe + '">' + r.groupe + '</span> ' + esc(r.label) + '</td><td>' + (r.nb || '') + '</td><td>' + esc(rac) + '</td><td>' + (r.conforme === 'oui' ? 'Oui' : r.conforme === 'non' ? '<strong class="ko">Non</strong>' : '') + '</td><td>' + esc(r.meth.map(function(m){ for (var i = 0; i < METH.length; i++) if (METH[i][0] === m) return METH[i][2]; return m; }).join(' ')) + '</td></tr>';
    }).join('') + '</tbody></table>';
    var ms = METH.filter(function(m){ return cd.methodes[m[0]]; }).map(function(m){ return m[1].toLowerCase(); });
    h += '<p><strong>Méthodes de contrôle :</strong> ' + (ms.length ? esc(ms.join(', ')) : 'aucune indiquée') + '</p>';
    /* cases des ouvrages de récupération des EP d'après le croquis, dans l'ordre du formulaire (le puisard seul : le texte d'avant) */
    var ouv = RECUP_LIB.filter(function(q){ return cd.epRecup[q[0]]; }).map(function(q){ return q[1]; });
    if (ouv.length) h += '<p><strong>' + (ouv.length > 1 ? 'Ouvrages' : 'Ouvrage') + ' de récupération des EP :</strong> ' + esc(ouv.join(', ')) + '</p>';
    if (cd.sansCote.length) h += '<p class="vc-muet">' + (cd.sansCote.length > 1 ? cd.sansCote.length + ' descentes EP sans façade indiquée ne sont comptées' : 'Une descente EP sans façade indiquée n\'est comptée') + ' ni en façade avant ni en façade arrière.</p>';
    if (cd.rows.some(function(r){ return r.nb && !r.raccord && r.libs.length; })) h += '<p class="vc-muet">Un raccordement sans code du formulaire (réseau privé, puisard, infiltration ou autre destination des EP) reste à cocher à la main dans le constat.</p>';
    /* ligne EP sans conformité parce que son rejet a une règle EP (puits, m120 ; autre destination, m125) dont l'anomalie est retenue ou à arbitrer : le constat
       de l'application la juge par cette anomalie (décision D7) ; la case « Conf. » reste vide, la phrase dit pourquoi. Une réserve ne donne « oui »
       que si la ligne a un code que le constat juge (raccOk de l'application : milieu naturel, gargouille et, depuis m150, puits : la ligne
       que le croquis pose sur « Puits » y suit son anomalie, écartée « oui », retenue « non » ; une ligne mise à la main sur « Puits » n'y est
       jamais conforme) ; sans code (case des ouvrages de récupération des EP, la case par défaut d'une autre destination, ou rejets
       différents sur la ligne), la conformité reste à cocher à la main */
    var fixes = [], aMain = [];
    rows.forEach(function(r){
      if (r.groupe === 'EU' || r.conforme) return;
      var l = /^(EP|UN)_|^GARG$|^MILIEU$|^PUITS$/.test(r.raccord) ? fixes : aMain;
      r.objets.forEach(function(id){
        var rs = S.an.resObj[id]; if (!rs || rs.etat !== 'ok') return;
        /* m129 : aussi chaque exutoire que le drain d'infiltration ou le trop-plein (m145) atteint au-delà de lui */
        rejetsDe(rs).forEach(function(rj){ var xe = ligneExu(rj.res, S.an), et = xe && xe.ep ? etatAnomalie(S.doc, S.an, xe.ep.cle + ':' + id) : '';
          if ((et === 'retenue' || et === 'arbitrer') && l.indexOf(xe.ep.obs) < 0) l.push(xe.ep.obs); });
      });
    });
    /* un même rejet sur une ligne avec code et sur une ligne sans : la phrase prudente seule */
    fixes = fixes.filter(function(x){ return aMain.indexOf(x) < 0; });
    [[fixes, '« Non » si elle reste non conforme, « oui » si le dossier en fait une réserve.'], [aMain, '« Non » si elle reste non conforme ; sinon, la conformité reste à cocher à la main.']].forEach(function(q){
      if (!q[0].length) return;
      var fx = q[0].join(' ; ');
      h += '<p class="vc-muet">' + esc(fx.charAt(0).toUpperCase() + fx.slice(1)) + ' : au constat, la ligne EP suit son anomalie. ' + q[1] + '</p>';
    });
    h += '<p><strong>Conclusion proposée :</strong> ' + esc(CONCL[conclusion(S.liste, S.an)] || '—') + '</p>';
    return h;
  }
  function calquesHtml(){
    var f = S.fond, h = '<h4>Fond de plan</h4>';
    if (f){
      h += '<p><strong>' + esc(f.nom) + '</strong><br><span class="vc-muet">' + esc(f.stats.lignes) + ' traits, ' + esc(f.stats.textes) + ' textes · DXF ' + esc(f.version || '') + (f.u !== 1 ? ' · unités converties en mètres' : '') + '</span></p>';
      /* parcelle du dossier (m183) : adresse et référence cadastrale, puce « Aller au dossier » quand la référence se lit ; puis le
         nombre de textes reconnus du fond */
      var rc = S.cible ? String(S.cible.refCad == null ? '' : S.cible.refCad).trim() : '';
      if (rc){
        var its = lireRefCad(rc), adr = String(S.doc.adresse == null ? '' : S.doc.adresse).trim();
        h += '<p data-k="dossier">Dossier : ' + esc((adr ? adr + ' · ' : '') + (its.length ? listeRefCad(its) : coupe(rc, 40) + ' (référence non reconnue)')) + '</p>';
        if (its.length) h += '<div class="vc-chips"><button type="button" class="vc-chip" data-a="dossier">Aller au dossier</button></div>';
      }
      var tr = textesReconnus(f);
      h += '<p class="vc-muet" data-k="reconnus">Textes reconnus : ' + esc(tr.parcelles) + ' n° de parcelle, ' + esc(tr.numeros) + ' n° de voirie, ' + esc(tr.voies) + (tr.voies > 1 ? ' noms de voie' : ' nom de voie') + '</p>';
      h += '<div class="vc-chips"><button type="button" class="vc-chip" data-a="aff" data-k="fond" aria-pressed="' + S.aff.fond + '">Afficher</button><button type="button" class="vc-chip" data-a="aff" data-k="attenuer" aria-pressed="' + S.aff.attenuer + '">Atténuer</button><button type="button" class="vc-chip" data-a="fondRetirer">Retirer</button></div>';
      h += '<div class="vc-champ"><div class="vc-lab">Chercher sur le plan <small>n° de parcelle, n° de voirie, nom de voie</small></div><input class="vc-in" data-a="chercher" placeholder="ex. 112" aria-label="Chercher sur le plan"><div class="vc-res"></div></div>';
      var cal = f.calques.filter(function(c){ return c.nL || c.nT; });
      h += '<details><summary>Calques du fond (' + cal.length + ')</summary><div class="vc-cal">' + cal.map(function(c){ return '<label><input type="checkbox" data-a="calque" data-k="' + f.calques.indexOf(c) + '"' + (c.vis ? ' checked' : '') + '> ' + esc(c.nom) + ' <small>' + (c.nL ? esc(c.nL) + ' tr.' : '') + (c.nT ? ' ' + esc(c.nT) + ' txt' : '') + '</small></label>'; }).join('') + '</div></details>';
    } else h += '<p class="vc-muet">Aucun fond. Chargez le plan cadastral DXF de la rue : il reste sur l\'appareil.</p>';
    h += '<label class="vc-b vc-bt vc-fichier">' + ico('calques', 18) + (f ? 'Remplacer le fond (DXF)' : 'Charger un plan DXF') + '<input type="file" accept=".dxf,.DXF" data-a="fondFichier" hidden></label>';
    h += '<h4>Réseaux du Département</h4>';
    if (S.reseau) h += '<p><strong>' + esc(S.reseau.nom) + '</strong><br><span class="vc-muet">' + esc(S.reseau.stats.lignes) + ' traits, ' + esc(S.reseau.stats.textes) + ' textes</span></p><div class="vc-chips"><button type="button" class="vc-chip" data-a="aff" data-k="reseau" aria-pressed="' + S.aff.reseau + '">Afficher</button><button type="button" class="vc-chip" data-a="reseauRetirer">Retirer</button></div>';
    else h += '<p class="vc-muet">Couche des réseaux publics, en DXF ou en GeoJSON, affichée en couleur sous le croquis.</p>';
    h += '<label class="vc-b vc-bt vc-fichier">' + ico('pub', 18) + (S.reseau ? 'Remplacer les réseaux' : 'Charger les réseaux (DXF, GeoJSON)') + '<input type="file" accept=".dxf,.DXF,.geojson,.json" data-a="reseauFichier" hidden></label>';
    h += '<h4>Affichage</h4><div class="vc-chips"><button type="button" class="vc-chip" data-a="aff" data-k="etiquettes" aria-pressed="' + S.aff.etiquettes + '">Étiquettes</button><button type="button" class="vc-chip" data-a="aligner">' + ico('aligner', 18) + 'Aligner le plan sur une voie</button></div>';
    return h;
  }
  function sortiesHtml(){
    var manque = S.an.controles.filter(function(x){ return x.niveau === 'manque'; }).length, P = echellesPlans(S.doc);
    /* m174 (A21) : l'échelle de chaque plan quand l'avant-projet a la sienne, réglée dans l'aperçu du plan */
    var h = '<p class="vc-muet">' + (P.avpPropre ? 'Échelle du plan de l\'état des lieux : 1/' + P.edl + (P.autoEdl ? ' (automatique)' : '') + ' ; avant-projet : 1/' + P.avp + (P.autoAvp ? ' (automatique)' : '') + ', réglée dans l\'aperçu du plan'
      : 'Échelle du plan : 1/' + P.edl + (P.autoEdl ? ' (automatique' + (P.avp && P.avp !== P.edl ? ' ; avant-projet 1/' + P.avp : '') + ')' : '')) + ' · A4 paysage.' + (manque ? ' <strong>' + manque + ' point' + (manque > 1 ? 's' : '') + ' à compléter</strong> (voir Contrôles).' : '') + '</p>'
      + (P.coupeEdl || P.coupeAvp ? '<p class="vc-muet"><strong>' + avisCadre(P) + '</strong></p>' : '');
    h += '<div class="vc-sorties">'
      /* m170 (A6) : le sous-titre dit qu'on y déplace étiquettes, bulles et textes */
      + '<button type="button" class="vc-b vc-bt vc-grand" data-a="apercu">' + ico('chercher', 20) + '<span>Aperçu du plan<small>La page 1 du PDF, à l\'échelle du livrable : déplacez étiquettes, bulles et textes</small></span></button>'
      + '<button type="button" class="vc-b vc-bt vc-grand" data-a="pdfEdl">' + ico('sorties', 20) + '<span>Plan de l\'état des lieux<small>PDF : plan, légende, cartouche, anomalies et méthodes de test</small></span></button>'
      + '<button type="button" class="vc-b vc-bt vc-grand" data-a="pdfAvp">' + ico('sorties', 20) + '<span>Plan d\'avant-projet<small>PDF : tracés projet et préconisations</small></span></button>'
      + '<button type="button" class="vc-b vc-bt vc-grand" data-a="dxf">' + ico('sorties', 20) + '<span>Plan pour la DAO<small>DXF R12 en coordonnées du fond, calques VEDE-…, à ouvrir sur le cadastre</small></span></button>'
      + '<button type="button" class="vc-b vc-bt vc-grand" data-a="json">' + ico('sorties', 20) + '<span>Sauvegarde du croquis<small>fichier .json, sans le fond de plan</small></span></button>'
      + '</div>';
    return h;
  }
  /* plan coupé à son échelle (P : echellesPlans) : lequel, à quelle échelle, que faire (en automatique, seul le 1/5000 peut être coupé : un
     objet posé loin ?). m174 (A21) : chaque plan dit où se règle son échelle : aux Réglages du croquis, sauf celle propre à l'avant-projet,
     dans l'aperçu du plan ; ou : où l'avis se lit ('reglages', 'apercu' ; Sorties sans lui), qui tait le lieu où l'on est (« pour ce plan. »
     dans l'aperçu, qui ne montre qu'un plan). Une seule phrase pour les deux plans coupés à la même échelle, toutes deux automatiques ou
     toutes deux réglées au même lieu ; sinon une phrase par plan */
  function avisCadre(P, ou){
    var lieu = function(m){ return m === 'avp' && P.avpPropre ? 'apercu' : 'reglages'; };
    var auto = function(m){ return m === 'avp' ? P.autoAvp : P.autoEdl; };
    var E = function(m){ return m === 'avp' ? P.avp : P.edl; };
    var phrase = function(ms){
      var m = ms[0], qui = ms.length > 1 ? 'des plans de l\'état des lieux et d\'avant-projet' : m === 'edl' ? 'du plan de l\'état des lieux' : 'du plan d\'avant-projet';
      if (auto(m)) return 'Même au 1/' + E(m) + ', le dessin ne tient pas dans le cadre ' + qui + ' : une partie manquera au PDF. Vérifiez qu\'aucun objet n\'a été posé loin du branchement.';
      var fin = ou === 'apercu' ? ' pour ce plan.' : lieu(m) === ou ? '.' : lieu(m) === 'apercu' ? ' (aperçu du plan).' : ' (Réglages du croquis).';
      return 'À 1/' + E(m) + ', le dessin ne tient pas dans le cadre ' + qui + ' : une partie manquera au PDF. Choisissez « Auto » ou une échelle plus petite' + fin;
    };
    var ms = (P.coupeEdl ? ['edl'] : []).concat(P.coupeAvp ? ['avp'] : []);
    if (ms.length === 2 && P.edl === P.avp && auto('edl') === auto('avp') && (auto('edl') || lieu('edl') === lieu('avp'))) return phrase(ms);
    return ms.map(function(m){ return phrase([m]); }).join(' ');
  }
  function reglagesHtml(){
    /* m174 (A21) : eA et aA, échelles automatiques de la puce « Auto » (celle de l'avant-projet quand il suit l'échelle du dossier) */
    var d = S.doc, P = echellesPlans(d), eA = P.eAutoEdl, aA = P.avpPropre ? 0 : P.eAutoAvp, h = '';
    h += champ('Nom du croquis', saisie('nom', d.nom, {a: 'docTxt', lab: 'Nom du croquis'}));
    if (opts.cartoucheHote) h += champ('Dossier', '<p class="vc-fixe">' + esc([d.numero ? 'n° ' + d.numero : '', d.adresse, d.commune, d.date ? 'visite du ' + String(d.date).split('-').reverse().join('/') : ''].filter(Boolean).join(' · ') || '—') + '</p>', 'repris du dossier : numéro, adresse, commune et date de visite');
    else {
      h += champ('N° de dossier', saisie('numero', d.numero, {a: 'docTxt', lab: 'Numéro de dossier'}));
      h += champ('Adresse du branchement', saisie('adresse', d.adresse, {a: 'docTxt', lab: 'Adresse'}));
      h += champ('Commune', saisie('commune', d.commune, {a: 'docTxt', lab: 'Commune'}));
      h += champ('Date de visite', '<input class="vc-in" type="date" data-a="docTxt" data-k="date" value="' + esc(d.date || '') + '" aria-label="Date de visite">');
    }
    h += champ('Technicien', saisie('technicien', d.technicien, {a: 'docTxt', lab: 'Technicien'}));
    /* m174 (A21) : l'échelle du dossier est celle de l'état des lieux quand l'avant-projet a la sienne, réglée dans l'aperçu du plan (dite
       sous les puces) */
    h += champ(P.avpPropre ? 'Échelle du plan de l\'état des lieux' : 'Échelle du plan', chipsHtml('echelle', [['0', 'Auto (1/' + eA + (aA && aA !== eA ? ', avant-projet 1/' + aA : '') + ')'], ['100', '1/100'], ['150', '1/150'], ['200', '1/200'], ['250', '1/250'], ['500', '1/500']], String(d.echelle || 0), {a: 'docEchelle', garder: true})
      + (P.avpPropre ? '<p class="vc-muet">Avant-projet : 1/' + P.avp + (P.autoAvp ? ' (automatique)' : '') + ', réglée dans l\'aperçu du plan.</p>' : '')
      + (P.coupeEdl || P.coupeAvp ? '<p class="vc-muet"><strong>' + avisCadre(P, 'reglages') + '</strong></p>' : ''));
    h += champ('Gestionnaire par défaut', ['EU', 'EP', 'UN'].map(function(r){ return '<div class="vc-ligne"><span class="vc-g ' + r + '">' + (r === 'UN' ? 'UN' : r) + '</span>' + chipsHtml(r, [['D', 'Départemental'], ['T', 'Territorial']], (d.gest || {})[r] || 'D', {a: 'docGest', garder: true}) + '</div>'; }).join(''), 'quand le collecteur n\'est pas dessiné');
    h += champ('Orientation', '<div class="vc-chips"><span class="vc-val">' + frNum(Math.round(((d.rot || 0) * 180 / Math.PI) * 10) / 10) + '°</span><button type="button" class="vc-chip" data-a="aligner">' + ico('aligner', 18) + 'Aligner sur une voie</button><button type="button" class="vc-chip" data-a="nordHaut">Nord en haut</button></div>');
    h += champ('Étiquettes', '<button type="button" class="vc-b vc-bt" data-a="replacerTout">Replacer toutes les étiquettes</button>');
    function chAide(a){ return '<button type="button" class="vc-aidech" data-a="aide" data-k="' + a[0] + '" aria-pressed="' + accrocheOn(a[0]) + '"><strong>' + esc(a[1]) + '</strong><small>' + esc(a[2]) + '</small></button>'; }
    h += champ('Geste de tracé', '<div class="vc-aides">' + AIDES_LIB.filter(function(a){ return a[0] === 'glisser'; }).map(chAide).join('') + '</div>');
    h += champ('Aides au dessin', '<div class="vc-chips"><button type="button" class="vc-chip" data-a="aide" data-k="actives" aria-pressed="' + (S.aides.actives !== false) + '">' + (S.aides.actives !== false ? 'Activées' : 'Désactivées : tracé libre') + '</button></div>'
      + '<div class="vc-aides"' + (S.aides.actives === false ? ' hidden' : '') + '>' + AIDES_LIB.filter(function(a){ return a[0] !== 'glisser'; }).map(chAide).join('') + '</div>', 'aussi par le bouton aimant et la palette d\'accrochage, à droite du plan');
    if (opts.supprimer) h += '<div class="vc-fact"><button type="button" class="vc-b vc-bt vc-danger" data-a="docSuppr">' + ico('poubelle', 18) + 'Supprimer ce croquis</button></div>';
    return h;
  }
  var TITRES = {fiche: '', controles: 'Contrôles', constat: 'Constat déduit', calques: 'Fond et réseaux', sorties: 'Sorties', reglages: 'Réglages du croquis', cotes: 'Cotes'};
  /* saisie en cours dans le panneau (clavier ouvert) : enregistrée par son événement « change », sur l'élément que décrit la fiche */
  function quitterSaisie(){ var ae = document.activeElement; if (ae && ae !== pcorps && pcorps.contains(ae) && /^(INPUT|TEXTAREA)$/.test(ae.tagName)) ae.blur(); }
  /* après une saisie, la fiche n'est pas reconstruite pendant le toucher en cours sur le panneau (la puce, le champ ou le bouton touché
     disparaîtrait avant son clic : puce non appliquée, focus perdu, clavier fermé), mais aussitôt après ; si ce toucher a ouvert un autre
     champ de la fiche, elle l'est au prochain changement (la saisie, elle, est déjà enregistrée) */
  var panBas = false, panMajAttente = false;
  function majPanneauBientot(){ panMajAttente = true; setTimeout(majPanneauDifferee, 0); }
  function majPanneauDifferee(){
    if (!panMajAttente || panBas) return;
    var ae = document.activeElement; if (ae && pcorps.contains(ae) && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
    panMajAttente = false; majPanneau();
  }
  pan.addEventListener('pointerdown', function(){ panBas = true; }, true);
  /* dernier appui (garde de la fiche) et dernier clic sur la fiche, la palette, la barre d'aide ou le menu de poignée (m109 : un double clic
     sur l'un de ses boutons), qui peuvent disparaître ou se déplacer (garde du plan), en coordonnées du plan */
  function surPlan(ev){ var r = cv.getBoundingClientRect(); return {t: Date.now(), x: ev.clientX - r.left, y: ev.clientY - r.top}; }
  R.addEventListener('pointerdown', function(ev){ S.appui = surPlan(ev); }, true);
  R.addEventListener('pointerup', function(){ S.relache = Date.now(); }, true);
  R.addEventListener('click', function(ev){ if (ev.detail && (pan.contains(ev.target) || pal.contains(ev.target) || aide.contains(ev.target) || menuEl.contains(ev.target))) S.clicHors = surPlan(ev); }, true);
  ['pointerup', 'pointercancel'].forEach(function(t){ R.addEventListener(t, function(){ if (!panBas) return; panBas = false; if (panMajAttente) setTimeout(majPanneauDifferee, 0); }, true); });
  pcorps.addEventListener('focusout', function(){ if (panMajAttente) setTimeout(majPanneauDifferee, 0); });
  /* état montré par une puce au début du toucher (avant l'enregistrement d'une saisie voisine, qui peut le changer) */
  var pucePressee = null;
  pcorps.addEventListener('pointerdown', function(ev){ var c = ev.target.closest && ev.target.closest('[data-a="prop"]'); pucePressee = c ? {el: c, on: c.getAttribute('aria-pressed') === 'true', t: Date.now()} : null; }, true);
  /* en attendant, les puces de la caractéristique saisie et le texte proposé pour l'étiquette suivent la valeur enregistrée */
  function rafraichirFiche(e, k){
    /* Niveau (m130) : valeur composée des puces (valNiv) */
    var vk = k === 'niv' ? valNiv(e.p) : String(e.p[k] == null ? '' : e.p[k]);
    pcorps.querySelectorAll('[data-a="prop"][data-k="' + k + '"]').forEach(function(c){ if (!c.dataset.multi) c.setAttribute('aria-pressed', String(vk === c.dataset.v)); });
    var et = pcorps.querySelector('input[data-k="etiq"]'); if (et){ var auto = texteIndicatif(e); et.placeholder = auto || 'pas d\'étiquette automatique'; }
    /* autre appareil (m133) : puces des noms proposés et texte indicatif de l'abréviation, d'après le nom enregistré */
    if ((T[e.t] || {}).nomLibre){
      var nm = nomLibre(e.p), ia = pcorps.querySelector('input[data-k="ab"]');
      pcorps.querySelectorAll('[data-a="autreNom"]').forEach(function(c){ c.setAttribute('aria-pressed', String(c.dataset.v === nm)); });
      if (ia) ia.placeholder = abObj({t: e.t, p: Object.assign({}, e.p, {ab: ''})});
    }
  }
  function majPanneau(){
    /* saisie en cours : enregistrée avant que la fiche change ou se ferme (toucher sur le plan, « retour ») ; sans cela le champ disparaît
       sans événement « change » et la saisie est perdue */
    quitterSaisie(); panMajAttente = false;
    var n = S.panneau;
    /* mode « Réunir » (m135) : un panneau qui s'ouvre, ou son porteur disparu, le ferme sans rien écrire */
    if (S.reunir && (n || !el(S.reunir.porteur))){ S.reunir = null; majAide(); redessiner(); }
    if (n === 'fiche' && !(S.sel && el(S.sel.id))) n = S.panneau = null;
    /* objet existant (m102) supprimé, ou un choix fait pendant le mode (S.sel reste vide jusqu'à la fin) : fin du mode, rien n'est changé */
    if (S.cotes && S.cotes.pour.id && (S.sel || !el(S.cotes.pour.id))){ S.cotes = null; majAide(); redessiner(); }
    /* panneau « Cotes » (m101) : seulement à l'étape de saisie ; un autre panneau, ou sa fermeture, met fin au mode */
    if (n === 'cotes' && !(S.cotes && S.cotes.etape === 'saisie' && (S.cotes.c || S.cotes.deux))) n = S.panneau = null;
    if (S.cotes && S.cotes.etape === 'saisie' && n !== 'cotes'){ S.cotes = null; majAide(); redessiner(); }
    R.querySelectorAll('.vc-barre [data-p]').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.p === n ? 'true' : 'false'); });
    if (!n){ pan.hidden = true; pan.dataset.id = ''; R.classList.remove('vc-avecpanneau'); placerBarres(); return; }
    /* panneau qui s'ouvre, autre panneau ou fiche d'un autre élément : la palette d'accrochage se ferme (m111) */
    if (S.accroches && (pan.hidden || pan.dataset.n !== n + (S.sel ? S.sel.id : ''))) fermerAccroches();
    var top = pan.dataset.n === n + (S.sel ? S.sel.id : '') ? pcorps.scrollTop : 0;
    var e = n === 'fiche' ? el(S.sel.id) : null, tg = Date.now();
    /* fiche ouverte, ou d'un autre élément, par un toucher ou un clic qui vient de finir : elle a pu venir sous le doigt (second toucher d'un
       double toucher) ; de même le panneau « Cotes », qu'ouvre le toucher de l'endroit (m101) */
    var ouvre = e ? pan.hidden || pan.dataset.n !== n + e.id : n === 'cotes' && (pan.hidden || pan.dataset.n !== n);
    if (ouvre && S.appui && tg - S.appui.t < 700 && S.relache && tg - S.relache < 300 && !(S.finAuto && tg - S.finAuto.t < 100)) S.gardeFiche = {t: tg, tx: S.appui.x, ty: S.appui.y, r: 48, cotes: !e};
    ptitre.textContent = n === 'fiche' ? (e.k === 'pt' ? 'Objet' : e.k === 'ln' ? (e.t === 'col' ? 'Collecteur' : e.t === 'esc' ? 'Escalier' : 'Tracé') : 'Texte') : TITRES[n];
    var enCours = {}; if (pan.dataset.n === n + (S.sel ? S.sel.id : '')) pcorps.querySelectorAll('input[id], textarea[id]').forEach(function(i){ if (!i.dataset.a && i.value) enCours[i.id] = i.value; });
    pcorps.innerHTML = n === 'fiche' ? ficheHtml(e) : n === 'controles' ? controlesHtml() : n === 'constat' ? constatHtml() : n === 'calques' ? calquesHtml() : n === 'sorties' ? sortiesHtml() : n === 'cotes' ? cotesHtml() : reglagesHtml();
    Object.keys(enCours).forEach(function(id){ var i = document.getElementById(id); if (i && pcorps.contains(i) && !i.value) i.value = enCours[id]; });
    /* parcelle du dossier introuvable ou à plusieurs endroits (m182) : « Chercher sur le plan » prérempli de son numéro, avec sa liste */
    if (n === 'calques' && S.chercheInit && S.fond){ var ch = pcorps.querySelector('[data-a="chercher"]'); if (ch){ ch.value = S.chercheInit; chercherSurPlan(ch); } }
    pan.hidden = false; pan.dataset.n = n + (S.sel ? S.sel.id : ''); pan.dataset.id = e ? e.id : ''; pcorps.scrollTop = top; R.classList.add('vc-avecpanneau'); placerBarres();
  }
  function centrerSur(id){
    var e = el(id); if (!e) return;
    var a = e.k === 'ln' ? ancre(e, idx()) : {x: e.x, y: e.y}; S.vue.cx = a.x; S.vue.cy = a.y; if (S.vue.s < 25) S.vue.s = 40;
    selectionner(id);
  }
  pcorps.addEventListener('click', function(ev){
    var b = ev.target.closest('[data-a]'); if (!b || b.tagName === 'INPUT' && b.type !== 'checkbox' || b.tagName === 'TEXTAREA' || b.tagName === 'SELECT') return;
    var a = b.dataset.a, e = S.sel && el(S.sel.id);
    if (a === 'cotes' || a === 'cotesPoser' || a === 'cotesDeplacer' || a === 'cotesFermer'){ actionCotes(a, b); return; }
    /* fiche d'un objet ponctuel (m102) : « Déplacer par cotes » ou « Mesurer depuis une façade » */
    if (a === 'cotesObjet' && e){ entrerCotes(e.id, b.dataset.v === 'mesurer'); return; }
    if (a === 'prop' && e){
      var k = b.dataset.k, v = b.dataset.v;
      /* puce déjà choisie (réseau, statut, gestionnaire, sens ; ligne du constat d'un autre appareil, m133 : celle que montre la fiche,
         rowAutre) : rien ne change, pas de pas d'annulation */
      var vk = k === 'row' && (T[e.t] || {}).nomLibre ? rowAutre(e) : e.p[k];
      if (!b.dataset.multi && (k === 'sens' ? (parseInt(v, 10) || 0) === (e.p.sens || 0) : b.dataset.garder && vk === v)){ pucePressee = null; return; }
      /* titre d'une étiquette commune (m135 ; D7) : un code connu, sur la fiche du porteur seulement */
      if (k === 'etiqTitre' && (!aCle(TITRES_ETIQ, v) || !estPorteur(e))){ pucePressee = null; return; }
      instantane();
      if (b.dataset.multi){ var arr = (e.p[k] || []).slice(), i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); e.p[k] = arr; }
      else if (k === 'sens') e.p.sens = parseInt(v, 10) || 0;
      /* Niveau (m130 ; D7) : valeur composée lue par valNiv ; second toucher sur la puce pressée : niv et etage vidés */
      else if (k === 'niv'){ var pn = pucePressee, cour = valNiv(e.p), mn = pn && pn.el === b && Date.now() - pn.t < 2000 ? pn.on : cour === v; poserNiv(e.p, mn && cour === v ? '' : v); }
      /* lave-mains du WC (m131 ; D7) : 'oui' ; second toucher sur la puce pressée : la clé lm est retirée, jamais une valeur vide écrite */
      else if (k === 'lm'){ var pl = pucePressee, ml = pl && pl.el === b && Date.now() - pl.t < 2000 ? pl.on : e.p.lm === v; if (ml && e.p.lm === v) delete e.p.lm; else e.p.lm = v; }
      /* titre (m135) : second toucher sur la puce pressée, la clé etiqTitre est retirée (titre d'office), jamais une valeur vide écrite */
      else if (k === 'etiqTitre'){ var pq = pucePressee, mq = pq && pq.el === b && Date.now() - pq.t < 2000 ? pq.on : e.p.etiqTitre === v; if (mq && e.p.etiqTitre === v) delete e.p.etiqTitre; else e.p.etiqTitre = v; }
      else if (b.dataset.garder) e.p[k] = v;
      else { var pp = pucePressee, montree = pp && pp.el === b && Date.now() - pp.t < 2000 ? pp.on : e.p[k] === v; e.p[k] = montree && e.p[k] === v ? '' : v; }
      pucePressee = null; apresProp(e); return;
    }
    /* « Autre… » du Niveau (m130 ; D7) : numéro de 1 à 99 (« 05 » vaut 5), toast sinon et rien ne change ; le même étage ne fait aucun pas
       d'annulation */
    if (a === 'nivAutre' && e){
      var idn = e.id, n0 = e.p.niv === 'etage' ? etageDe(e.p) : '';
      demander('Étage', n0 === 'combles' ? '' : n0, function(txt){
        var en = el(idn), s = String(txt == null ? '' : txt).trim(), vn;
        if (!en) return;
        if (!/^[0-9]{1,2}$/.test(s) || +s < 1){ toast('Numéro d\'étage attendu, de 1 à 99'); return; }
        vn = 'etage:' + (+s);
        if (valNiv(en.p) === vn) return;
        instantane(); poserNiv(en.p, vn); apresProp(en);
      }, {texte: 'Numéro de l\'étage, de 1 à 99 : 1 pour le 1er, 5 pour le 5e.', num: true});
      return;
    }
    /* autre appareil (m133 ; D2) : nom touché parmi ceux proposés, un pas d'annulation ; le nom déjà choisi ne change rien [p] ; un nom
       refusé (aucun n'est proposé, garde) : toast, rien ne change */
    if (a === 'autreNom' && e && (T[e.t] || {}).nomLibre){
      var vN = String(b.dataset.v || '').replace(/\s+/g, ' ').trim().slice(0, 40).trim(), rN = nomRefuse(vN);
      if (rN){ toast(rN, 4000); return; }
      if (!vN || nomLibre(e.p) === vN) return;
      instantane(); e.p.nom = vN; apresProp(e); return;
    }
    /* réseau d'un autre appareil (m133 ; D2) : EU ou EP, l'autre générique (changerType : nom et abréviation suivent, la ligne du formulaire
       est vidée) ; le réseau déjà choisi ne change rien */
    if (a === 'autreNat' && e){
      var vT = b.dataset.v;
      if (vT !== e.t && Object.prototype.hasOwnProperty.call(T, vT) && T[vT].nomLibre && (T[e.t] || {}).nomLibre) changerType(e, vT);
      return;
    }
    /* autre destination (m127 ; D10) : article, jugement des EP, case du constat ; la puce déjà choisie ne change rien. Seul ce champ est
       écrit, avec le nom pour un article quand il manque (sans nom, l'article reste « l' ») : les autres champs gardent leur valeur, même
       inconnue de cette version (Q8 b). Le jugement changé retire, dans le même pas d'annulation, les décisions du croquis sur les rejets
       des EP qui y aboutissent (oublierJugement) */
    if (a === 'dest' && e && estDest(e.t)){
      var kD = b.dataset.k, vD = b.dataset.v, dD = destDe(e);
      if (!/^(art|ep|cst)$/.test(kD) || dD[kD] === vD) return;
      instantane(); e.p[kD] = vD;
      if (kD === 'art' && destDe(e).art !== vD) e.p.nom = dD.nom;
      if (kD === 'ep') oublierJugement(e.id);
      apresProp(e); return;
    }
    if (a === 'orienter' && e){ instantane(); e.p.a = (((e.p.a || 0) + parseFloat(b.dataset.v)) % 360 + 360) % 360; changement(); return; }
    if (a === 'rayon' && e){ var r0 = num(e.p.r) || 1.5, nr = clamp(r0 + parseFloat(b.dataset.v), .5, 30); if (nr === r0) return; instantane(); e.p.r = nr; changement(); return; }
    /* boîte en limite : mesure reprise du plan, ou boîte placée d'après la distance et le côté saisis (limitePlan revérifie la boîte) */
    if (a === 'limMesure' && e){ reprendreLimite(e); return; }
    if (a === 'limPlacer' && e){ placerLimite(e); return; }
    if (a === 'rejetSol' && e){ rejetAuSol(e); return; }
    /* puces « Drain » du tronçon (m121) : un pas d'annulation, aucun objet posé ni retiré ; « Collecte » met EP à un tronçon sans réseau et
       garde EU ou unitaire ; « Infiltration » met p.res '' ; « Non » retire p.drain et garde p.res ; la puce déjà choisie ne change rien */
    if (a === 'drain' && e && e.k === 'ln' && e.t === 'tr'){
      var dv = sorteDrain(b.dataset.v); if (drainDe(e) === dv && (dv || !('drain' in e.p))) return;
      instantane();
      if (!dv) delete e.p.drain;
      else { e.p.drain = dv; if (dv === 'infiltration') e.p.res = ''; else if (e.p.res !== 'EU' && e.p.res !== 'EP' && e.p.res !== 'UN') e.p.res = 'EP'; }
      apresProp(e); return;
    }
    if (a === 'tailleTexte' && e){ var tt = parseFloat(b.dataset.v) || 2.5; if ((num(e.taille) || 2.5) === tt) return; instantane(); e.taille = tt; changement(); return; }
    /* étiquette commune (m135 ; D7) : mode « Réunir » (nouveau groupe, avec les voisins du porteur choisis d'avance depuis m153, ou
       « Modifier le groupe » avec ses membres choisis, eux seuls), « Défaire », « Séparer » ; « Affichée » et « Replacer » ne font rien
       pour un membre (grisés) */
    if (a === 'etiqReunir' && e){
      if (e.k !== 'pt' || !sourceEU(e) || groupeEtiquette(e, S.an)) return;
      /* appareil absent du plan affiché (M7 de la relecture) : le mode n'y accepterait aucun appareil ; le message dit où le réunir */
      if (S.an && !aCle(S.an.objs, e.id)){ toast(horsPlan() + ' ; réunissez-le sur ' + (S.mode === 'avp' ? 'l\'état des lieux' : 'l\'avant-projet'), 4000); return; }
      entrerReunir(e.id, voisinsEtiquette(S.doc, S.an, e).map(function(o){ return o.id; }), false); return;
    }
    if (a === 'etiqModifier' && e){ var gM = e.k === 'pt' ? groupeEtiquette(e, S.an) : null; if (gM && gM.porteur === e.id) entrerReunir(e.id, gM.objets.slice(1).map(function(o){ return o.id; }), true); return; }
    if (a === 'etiqDefaire' && e){ if (e.k === 'pt') defaireGroupe(e); return; }
    if (a === 'etiqSeparer' && e){ if (e.k === 'pt') separerMembre(e); return; }
    if ((a === 'etiqOnOff' || a === 'etiqReplacer') && e && e.k === 'pt' && porteurEtiq(e, S.an)) return;
    if (a === 'etiqOnOff' && e){ instantane(); if (e.lab && e.lab.off) e.lab = placerEtiquette(S.doc, S.an, e, E(), idx()); else e.lab = {off: true}; oterEspacerProjet(S.doc, e); changement(); return; }
    if (a === 'etiqReplacer' && e){ instantane(); e.lab = null; e.lab = placerEtiquette(S.doc, S.an, e, E(), idx()); oterEspacerProjet(S.doc, e); changement(); return; }
    if (a === 'supprimer'){ supprimerSel(); return; }
    if (a === 'inverserCoude' && e && e.v.length === 3 && !e.v[1].a){ instantane(); var I3 = idx(), A3 = vpos(e.v[0], I3), B3 = vpos(e.v[2], I3); e.v[1] = {x: A3.x + B3.x - e.v[1].x, y: A3.y + B3.y - e.v[1].y, a: null}; changement(); return; }
    if (a === 'sommetSuppr' && e && S.sel.sommet != null){ retirerSommet(e); return; }
    if (a === 'sommetDetacher' && e && S.sel.sommet != null){ detacherSommet(e); return; }
    if (a === 'dec' || a === 'decNc'){
      var cle = b.dataset.cle, m = (S.doc.anomManu || []).filter(function(x){ return x.id === cle; })[0], cur = S.liste.filter(function(x){ return x.cle === cle; })[0];
      /* anomalie du dossier : la nature se règle sur l'enregistrement ; un retrait qui emporte des photos se confirme */
      if (a === 'decNc' && INTEG && cur && cur.appId){ var nv0 = b.dataset.v === '1'; if (!!cur.nc !== nv0){ majDossier({maj: [{id: cur.appId, champs: {nc: nv0}}]}); barriere(); apresDossier(); } return; }
      var rec0 = a === 'dec' && INTEG && cur && cur.appId && b.dataset.v !== 'retenue' ? recDe(cur.appId) : null;
      if (rec0 && (cur.photos || !recIntact(rec0))){
        var v0 = b.dataset.v, id0 = cur.appId;
        demander('Retirer l\'anomalie ' + numLib(cur) + ' du dossier ?', '', function(){ instantane(); if (m) m.st = v0; else (S.doc.decisions[cle] = S.doc.decisions[cle] || {}).st = v0; changement({forcer: [id0]}); },
          {confirmer: true, danger: true, ok: 'Retirer', texte: (cur.photos ? (cur.photos > 1 ? 'Ses ' + cur.photos + ' photos, dans le dossier, seront supprimées avec elle. ' : 'Sa photo, dans le dossier, sera supprimée avec elle. ') : 'Elle a été complétée dans le dossier. ')
            + 'Sa saisie est gardée dans le croquis : la retenir de nouveau la rend telle quelle, tant que le croquis existe.'});
        return;
      }
      /* décision (l'enregistrée, sinon celle par défaut) ou nature déjà choisies : rien ne change, pas de pas d'annulation */
      if (a === 'dec' ? ((m ? m.st : (S.doc.decisions[cle] || {}).st) || (!m && cur && cur.arbitrer ? 'arbitrer' : 'retenue')) === b.dataset.v : !!(cur && !!cur.nc === (b.dataset.v === '1'))) return;
      instantane();
      if (a === 'dec'){ if (m) m.st = b.dataset.v; else (S.doc.decisions[cle] = S.doc.decisions[cle] || {}).st = b.dataset.v; }
      else { var nv = b.dataset.v === '1'; var cibleN = m || (S.doc.decisions[cle] = S.doc.decisions[cle] || {}); cibleN.nc = nv; noterRetouche(cibleN, 'nc', cle); if (m && S.doc.decisions[cle]) delete S.doc.decisions[cle].nc; }
      changement(); return;
    }
    if (a === 'anomSuppr'){
      var cleS = b.dataset.cle, curS = S.liste.filter(function(x){ return x.cle === cleS; })[0];
      /* la suppression est notée dans le dessin (decisions) : « Annuler » l'efface, « Rétablir » la refait */
      var supprManu = function(){ instantane(); S.doc.anomManu = (S.doc.anomManu || []).filter(function(x){ return x.id !== cleS; }); (S.doc.decisions[cleS] = S.doc.decisions[cleS] || {}).supprimee = true; if (INTEG && curS && curS.appId){ var rS = recDe(curS.appId); if (rS) copieRetrait(S.doc, cleS, rS); majDossier({retirer: [curS.appId]}); } changement(); if (curS) libererRaccord(curS.objId); };
      if (INTEG && curS && curS.appId) demander('Supprimer l\'anomalie ' + numLib(curS) + ' ?', '', supprManu, {confirmer: true, danger: true, ok: 'Supprimer', texte: 'Elle est retirée du croquis et de la liste du dossier' + (curS.photos ? ', avec ' + (curS.photos > 1 ? 'ses ' + curS.photos + ' photos' : 'sa photo') : '') + '.'});
      else supprManu();
      return;
    }
    /* anomalies du dossier (mode intégré) */
    if (a === 'recPlacer'){ var idP = b.dataset.id; fermerPanneau(); choisirOutil({k: 'main'}); S.placer = idP; majAide(); return; }
    if (a === 'recIci' && e){ S.ajoutAnom = null; placerRec(b.dataset.id, e.id); return; }
    if (a === 'recDeplacer'){
      var rD = recDe(b.dataset.id); if (!rD) return;
      var oD = rD.croquis && typeof rD.croquis.objId === 'string' ? rD.croquis.objId : null;
      /* l'anomalie redevient telle qu'avant son placement : rappelée tant que le dessin ne la produit pas */
      var crD = Object.assign({}, rD.croquis || {}, {objId: null}), cA = crD.cleAvant;
      delete crD.confirmee; delete crD.place; delete crD.cleAvant;
      if (typeof cA === 'string' && !crD.cle && !S.liste.some(function(x){ return x.cle === cA; }) && !(ext() || []).some(function(x){ return x !== rD && x.croquis && x.croquis.cle === cA; })){ crD.cle = cA; delete crD.regle; }
      majDossier({maj: [{id: rD.id, champs: {croquis: crD}}]}); barriere(); apresDossier(); libererRaccord(oD); return;
    }
    if (a === 'recOuvrir' && opts.ouvrirAnomalie){ enregistrer(); opts.ouvrirAnomalie(b.dataset.id); return; }
    if (a === 'recSuppr'){
      var cs = S.liste.filter(function(x){ return x.appId === b.dataset.id; })[0]; if (!cs) return;
      demander('Supprimer l\'anomalie ' + numLib(cs) + ' du dossier ?', '', function(){ majDossier({retirer: [cs.appId]}); barriere(); apresDossier(); libererRaccord(cs.objId); },
        {confirmer: true, danger: true, ok: 'Supprimer', texte: 'Elle est effacée de la liste du dossier' + (cs.photos ? ' avec ' + (cs.photos > 1 ? 'ses ' + cs.photos + ' photos' : 'sa photo') : '') + '. Cette suppression ne s\'annule pas.'});
      return;
    }
    if (a === 'anomAjout' && e){ S.ajoutAnom = e.id; majPanneau(); return; }
    if (a === 'anomAjoutStop'){ S.ajoutAnom = null; majPanneau(); return; }
    if ((a === 'anomLib' || a === 'anomLibre') && e){
      var obs, preco, nom = e.k === 'ln' ? 'Tronçon' : libObj(e);
      if (a === 'anomLib'){ var bl = (BIBLIO_MANU[famDe(e)] || [])[+b.dataset.i]; if (!bl) return; obs = nom + ' : ' + bl[0]; preco = bl[1]; }
      else { obs = (pcorps.querySelector('#vc-aobs') || {}).value || ''; preco = (pcorps.querySelector('#vc-apreco') || {}).value || ''; if (!obs.trim()) { toast('Écrivez l\'observation'); return; } obs = obs.trim(); preco = preco.trim(); }
      instantane();
      var ty = e.k === 'pt' ? T[e.t] : null, net = ty && ty.nat ? ty.nat : (/^(EU|EP)$/.test(e.k === 'pt' ? S.an.resPt[e.id] : resLigne(e, S.an)) ? (e.k === 'pt' ? S.an.resPt[e.id] : resLigne(e, S.an)) : 'EU');
      (S.doc.anomManu = S.doc.anomManu || []).push({id: uid(), objId: e.id, reseau: net, obs: obs, preco: preco, nc: true, st: 'retenue'});
      S.ajoutAnom = null; changement(); return;
    }
    if (a === 'voir'){ centrerSur(b.dataset.id); return; }
    if (a === 'mode'){ S.mode = b.dataset.v === 'avp' ? 'avp' : 'edl'; analyse(); majBarre(); majPanneau(); redessiner(); return; }
    if (a === 'aff'){ S.aff[b.dataset.k] = !S.aff[b.dataset.k]; majPanneau(); redessiner(); return; }
    /* fond retiré : la parcelle du dossier est oubliée (m183) */
    if (a === 'fondRetirer'){ demander('Retirer le fond de plan ?', '', function(){ S.fond = null; S.doc.fondId = null; oublierDossier(); if (opts.fondRetire) opts.fondRetire(S.doc); changement(); majAide(); }, {confirmer: true, ok: 'Retirer', texte: 'Le croquis reste en place ; le fond peut être rechargé.'}); return; }
    if (a === 'reseauRetirer'){ S.reseau = null; S.doc.reseauId = null; changement(); return; }
    if (a === 'aligner'){ S.aligner = []; fermerPanneau(); choisirOutil({k: 'main'}); S.aligner = []; majAide(); return; }
    if (a === 'nordHaut'){ if (Math.abs(S.doc.rot || 0) < 1e-9) return; instantane(); var r0 = S.doc.rot || 0; S.doc.rot = 0; S.vue.rot = 0; replacerTraces(r0); changement(); return; }
    /* m170 (A7, A13) : les étiquettes placées dans l'aperçu de l'avant-projet (positions propres) ne sont pas replacées ; le toast le dit.
       m181 (M5 de sa seconde relecture) : la place posée par « Espacer » de l'étiquette d'un élément « Projet » (placeEspacer) en est une */
    if (a === 'replacerTout'){ instantane(); var I = idx(); S.doc.el.forEach(function(x){ if (x.k !== 'tx' && !(x.lab && x.lab.off)) x.lab = null; }); S.doc.el.forEach(function(x){ if (x.k !== 'tx' && x.lab === null && texteEtiquette(x, S.an)) x.lab = placerEtiquette(S.doc, S.an, x, E(), I); }); changement(); toast(S.doc.el.some(function(x){ if (!x || x.k === 'tx') return false; var v = propreAvp(S.doc, 'lab', x.id); return seulProjet(x) ? placeEspacer(v) : posOk(v); }) ? 'Étiquettes replacées ; celles réglées dans l\'aperçu de l\'avant-projet gardent leur place sur ce plan.' : 'Étiquettes replacées'); return; }
    if (a === 'aide'){ var k = b.dataset.k; S.aides[k] = !accrocheOn(k); majAides(); return; }
    if (a === 'docEchelle'){ var ve = parseInt(b.dataset.v, 10) || 0; if ((S.doc.echelle || 0) === ve) return; instantane(); S.doc.echelle = ve; changement(); return; }
    if (a === 'docGest'){ var g0 = Object.assign({EU: 'D', EP: 'D', UN: 'D'}, S.doc.gest); if (g0[b.dataset.k] === b.dataset.v) return; instantane(); S.doc.gest = g0; S.doc.gest[b.dataset.k] = b.dataset.v; changement(); return; }
    if (a === 'docSuppr'){
      /* texteSupprimer : texte, ou fonction qui rend un texte ou {texte, ok, autre} ; « ok » : opts.supprimer(doc, {anomalies: true}), « autre » : {anomalies: false} */
      var ts = typeof opts.texteSupprimer === 'function' ? opts.texteSupprimer(S.doc) : opts.texteSupprimer;
      if (!ts || typeof ts !== 'object') ts = {texte: ts || 'Le croquis sera effacé de cet appareil. Le fond de plan est conservé.'};
      demander('Supprimer ce croquis ?', '', function(){ if (opts.supprimer) opts.supprimer(S.doc, {anomalies: !!ts.autre}); },
        {confirmer: true, danger: true, ok: ts.ok || 'Supprimer', texte: ts.texte, autre: ts.autre || '', autreFn: function(){ if (opts.supprimer) opts.supprimer(S.doc, {anomalies: false}); }});
      return;
    }
    if (a === 'apercu'){ ouvrirApercu(); return; }
    if (a === 'pdfEdl' || a === 'pdfAvp' || a === 'dxf' || a === 'json'){ sortie(a); return; }
    /* m185 : le panneau ouvert, le texte au centre de la partie du canevas qu'il ne cache pas ; l'échelle comme avant */
    if (a === 'resultat'){ var w = {x: parseFloat(b.dataset.x), y: parseFloat(b.dataset.y)}, zo = zoneVue(); S.vue.cx = w.x; S.vue.cy = w.y; if (S.vue.s < 30) S.vue.s = 45; recentrerVue(zo); redessiner(); enregistrerVue(); return; }
    if (a === 'dossier'){ allerAuDossier(); return; }
  });
  /* fiche de l'escalier : bornes de ses champs, et toast d'une valeur refusée (hors bornes, négative ou non numérique) */
  var BORNES_ESC = {larg: [0.3, 10, 'Nombre attendu, de 0,30 à 10,00 m'], n: [1, 60, 'Nombre entier attendu, de 1 à 60'], long: [0.1, 50, 'Nombre attendu, de 0,10 à 50,00 m']};
  /* valeur montrée dans un champ de la fiche de l'escalier : largeur à deux décimales, marches en entier, longueur du plan (départ et fin
     confondus : 0,00) ; une valeur illisible ou hors bornes (croquis altéré) est montrée telle quelle */
  function valEscalier(e, k){
    if (k === 'long'){ var L = e.v.length === 2 && unite(e.v[0], e.v[1]) ? Math.hypot(e.v[1].x - e.v[0].x, e.v[1].y - e.v[0].y) : 0; return frNum(L, 2); }
    var B = BORNES_ESC[k], x = num(e.p[k]), brut = e.p[k] == null ? '' : String(e.p[k]);
    if (x == null || x < B[0] || x > B[1] || (k === 'n' && x !== Math.round(x))) return brut;
    return k === 'larg' ? frNum(x, 2) : String(x);
  }
  /* saisie d'un champ de la fiche de l'escalier (Largeur, Marches, Longueur) : valeur refusée, toast qui nomme les bornes et la valeur
     d'avant reste ; valeur acceptée, un seul instantane. Largeur et marches sont écrites en texte (« 1,20 », « 12 ») ; la longueur déplace
     la fin sur la ligne départ-fin (v[1] = v[0] + L·t : le départ reste, la fin n'est pas attachée) et n'est jamais écrite dans p */
  function saisieEscalier(b, e){
    var k = b.dataset.k, B = BORNES_ESC[k], x = num(String(b.value).trim()), t = e.v.length === 2 ? unite(e.v[0], e.v[1]) : null, avant, nv;
    if (!B) return;
    avant = valEscalier(e, k);
    /* départ et fin confondus : le champ Longueur est grisé, rien à changer */
    if (k === 'long' && !(t && Math.hypot(e.v[1].x - e.v[0].x, e.v[1].y - e.v[0].y) > GEO_EPS)){ b.value = avant; return; }
    if (x == null || x < B[0] || x > B[1] || (k === 'n' && x !== Math.round(x))){ toast(B[2]); b.value = avant; return; }
    if (k === 'long'){
      if (Math.abs(Math.hypot(e.v[1].x - e.v[0].x, e.v[1].y - e.v[0].y) - x) <= GEO_EPS){ b.value = avant; return; }
      instantane(); e.v[1].x = e.v[0].x + x * t.x; e.v[1].y = e.v[0].y + x * t.y;
    } else {
      nv = k === 'larg' ? frNum(x, 2) : String(x);
      if (e.p[k] === nv){ b.value = nv; return; }
      instantane(); e.p[k] = nv;
    }
    apresProp(e, {garderPanneau: true}); majPanneauBientot();
  }
  /* jugement des EP de la destination id changé (D10) : les décisions du croquis (écartée, nature) des rejets des EP (ep-exu) des sources qui
     y aboutissent, dans l'état des lieux comme dans l'avant-projet, sont retirées [p] : sinon un rejet écarté quand il était à arbitrer le
     resterait, non conforme. Textes retouchés et bulles restent ; une nature choisie au dossier aussi (l'enregistrement fait foi) */
  function oublierJugement(id){
    var dec = S.doc.decisions || {};
    ['edl', 'avp'].forEach(function(m){
      var an = analyser(S.doc, m);
      Object.keys(an.resObj).forEach(function(src){
        var cle = 'ep-exu:' + src, d = dec[cle];
        if (!d || typeof d !== 'object' || !(an.resObj[src].term || []).some(function(t){ return t.id === id; })) return;
        delete d.st; delete d.nc;
        if (d.surCopie && typeof d.surCopie === 'object'){ delete d.surCopie.nc; if (!Object.keys(d.surCopie).length) delete d.surCopie; }
        if (!Object.keys(d).length) delete dec[cle];
      });
    });
  }
  function apresProp(e, o){
    if (e.p.st === '') e.p.st = 'existant';
    /* passé au statut « Projet » : sa position propre de l'avant-projet devient son étiquette (m169) */
    reporterProjet(S.doc, e);
    if (!e.lab && texteEtiquette(e, S.an)){ analyse(); e.lab = placerEtiquette(S.doc, S.an, e, E(), idx()); }
    suivreCommun(e);
    changement(o);
  }
  /* nom ou abréviation d'une destination écrits depuis la fiche (m127), d0 : ses champs d'avant. m144 : rep, l'abréviation et l'article
     d'une autre destination écrite de même (refusNomDest) : repris, chacun seulement s'il diffère, sans le toast de l'article */
  function ecrireDestTxt(e, d0, kT, sT, rep){
    instantane(); e.p[kT] = sT;
    var artT = kT === 'nom' ? (rep ? rep.art : artDevant(d0.art, sT)) : d0.art;
    if (kT === 'nom'){
      if (rep){ if (destDe(e).ab !== rep.ab) e.p.ab = rep.ab; }
      else if (d0.ab === abDe(d0.nom) || d0.ab === d0.nom.slice(0, 2)) e.p.ab = abDe(sT);
      if (destDe(e).art !== artT) e.p.art = artT;
    }
    apresProp(e, {garderPanneau: true});
    if (!rep && d0.art === 'l\'' && artT === 'le') toast('Article « le » : touchez « la » s\'il le faut', 4000);
    majPanneauBientot();
  }
  /* « La même » (m144, S6 b) : la destination e reprend les cinq champs c d'une autre (nom, abréviation, article, jugement, case), d'où
     une seule clé de rejet ; un pas d'annulation, seuls les champs qui diffèrent sont écrits ; le jugement changé retire les décisions des
     rejets qui y aboutissent (oublierJugement) */
  function reprendreDest(e, c){
    var ep0 = destDe(e).ep; instantane();
    ['nom', 'ab', 'art', 'ep', 'cst'].forEach(function(k){ if (destDe(e)[k] !== c[k]) e.p[k] = c[k]; });
    if (destDe(e).ep !== ep0) oublierJugement(e.id);
    apresProp(e, {garderPanneau: true}); majPanneauBientot();
  }
  /* changement de type par le sélecteur Type de la fiche (extrait du gestionnaire en m130) : un pas d'annulation ; les champs du nouveau type
     reprennent la valeur qu'ils avaient ; meth, niv, obs, st et etiq sont gardés ; a suit le nouveau type (repris s'il est orienté ; m154 :
     repris aussi, quand il est donné, nombre fini, s'il se tourne au disque, sinon un regard tourné changé en boîte se remettrait droit sans
     le dire ; sinon effacé), sans toast ; tout autre champ non vide est effacé, avec un toast. m130 : p.etage, compagnon de niv, est gardé lui aussi quand
     il a une valeur (aucune clé vide écrite) et n'entre pas dans le toast. m131 : p.lm, le lave-mains du WC, n'est pas gardé : effacé
     hors du WC, avec ce toast (« Annuler » le rend). m134 : p.etiqAvec et p.etiqTitre (étiquette commune, D6) sont gardés de même, quel
     que soit le nouveau type : le groupe se refait au dessin suivant (un membre devenu ouvrage EP reprend son étiquette) */
  function changerType(e, v){
    instantane(); var ancien = e.p, nv = defautsPt(v), perdus = [];
    Object.keys(nv).forEach(function(k){ if (ancien[k] !== undefined) nv[k] = Array.isArray(ancien[k]) ? ancien[k].slice() : ancien[k]; });
    var gardes = {a: 1, meth: 1, niv: 1, obs: 1, st: 1, etiq: 1, etage: 1, etiqAvec: 1, etiqTitre: 1};
    Object.keys(ancien).forEach(function(k){ var x = ancien[k]; if (!(k in nv) && !gardes[k] && x != null && x !== '' && !(Array.isArray(x) && !x.length)) perdus.push(k); });
    /* m133 : d'un autre appareil à l'autre (EU ↔ EP), nom et abréviation suivent ; la ligne du formulaire, d'un autre réseau, est vidée et
       comptée dans le toast */
    var t0 = T[e.t], t1 = T[v];
    if (t0 && t1 && t0.nomLibre && t1.nomLibre && t0.nat !== t1.nat && ancien.row != null && ancien.row !== ''){ nv.row = ''; perdus.push('row'); }
    e.t = v; e.p = Object.assign(nv, {meth: ancien.meth || [], niv: ancien.niv || '', obs: ancien.obs || '', st: ancien.st || 'existant', etiq: ancien.etiq || ''});
    if (t1 && t1.pivot && typeof ancien.a === 'number' && isFinite(ancien.a)) e.p.a = ancien.a;
    if (ancien.etage != null && ancien.etage !== '') e.p.etage = ancien.etage;
    ['etiqAvec', 'etiqTitre'].forEach(function(k){ if (ancien[k] != null && ancien[k] !== '') e.p[k] = ancien[k]; });
    /* une zone suspecte ne tient aucun tuyau : un point de test qui reliait deux tuyaux laisse un raccord à sa place, comme à l'ouverture */
    if (v === 'zone') libererZones(S.doc, e.id);
    if (e.lab && !e.lab.off) e.lab = placerEtiquette(S.doc, S.an, e, E(), idx());
    /* positions propres de l'avant-projet (m169) : reposée d'office, comme l'étiquette */
    reposerPropre(S.doc, e.id);
    suivreCommun(e);
    changement();
    if (perdus.length) toast('Type changé : ' + (perdus.length > 1 ? perdus.length + ' caractéristiques ne s\'appliquent plus et sont effacées' : 'une caractéristique ne s\'applique plus et est effacée') + ' · « Annuler » les rétablit', 5000);
  }
  pcorps.addEventListener('change', function(ev){
    var b = ev.target.closest('[data-a]'); if (!b) return;
    /* l'élément que décrit la fiche affichée (le choix a pu changer : saisie enregistrée au moment où la fiche change) */
    var a = b.dataset.a, fid = pan.dataset.id, e = fid ? el(fid) : S.sel && el(S.sel.id), v = b.value;
    if (a === 'cotesNum'){ saisieCotes(b, true); return; }
    /* autre appareil (m133 ; D2) : nom (espaces réduits, 40 caractères au plus) et abréviation (1 à 3 caractères, dont un au moins que le PDF
       sait écrire ; vide : tirée du nom). Un nom refusé (nomRefuse : le toast nomme l'objet à poser) ou une abréviation illisible font un
       toast et rendent la valeur affichée ; rien ne change. Un nom refusé venu d'un fichier reste tel quel tant qu'on ne le retouche pas */
    if (a === 'propTxt' && e && (b.dataset.k === 'nom' || b.dataset.k === 'ab') && (T[e.t] || {}).nomLibre){
      var kA = b.dataset.k, sA = String(v == null ? '' : v).replace(/\s+/g, ' ').trim(), avA = kA === 'nom' ? nomLibre(e.p) : typeof e.p.ab === 'string' ? e.p.ab.replace(/\s+/g, ' ').trim() : '';
      if (kA === 'nom') sA = sA.slice(0, 40).trim();
      var refA = kA === 'nom' ? nomRefuse(sA) : sA && (sA.length > 3 || !pdfTxt(sA).trim()) ? 'Abréviation : 1 à 3 caractères que le PDF sait écrire ; vide, elle est tirée du nom' : '';
      if (refA){ toast(refA, 4000); b.value = avA; return; }
      if (sA === avA){ b.value = sA; return; }
      instantane(); e.p[kA] = sA; apresProp(e, {garderPanneau: true}); rafraichirFiche(e, kA); majPanneauBientot(); return;
    }
    if (a === 'propTxt' && e){
      /* nombres ; la distance à la limite de propriété ne peut pas être négative (0 : en limite) */
      var k = b.dataset.k; if (k === 'prof' || k === 'long' || k === 'diam' || k === 'limDist'){ v = String(v).trim(); if (v && (num(v) == null || k === 'limDist' && num(v) < 0)){ toast('Nombre attendu, par exemple 0,80'); b.value = e.p[k] || ''; if (k === 'limDist') etatPlacer(e, b.value); return; } }
      if ((e.p[k] || '') === v) return; instantane(); e.p[k] = v; apresProp(e, {garderPanneau: true}); rafraichirFiche(e, k); majPanneauBientot(); return;
    }
    /* autre destination (m127 ; D3) : nom (40 caractères au plus) et abréviation (2 ou 3). Est refusé un nom vide, qui contient « puits »
       (ou « puit », la faute courante, comme mot [p]) une fois normalisé comme la clé (casse, accents, espaces), ou dont le PDF ne sait pas
       écrire deux caractères (pdfTxt les vide : émoji, « Ω »). Est refusée une abréviation d'une autre longueur ou illisible au PDF. Le refus
       fait un toast et rend la valeur affichée ; rien ne change. L'abréviation vidée est tirée du nom (abDe) ; celle qui l'était suit le
       nouveau nom [p]. L'article se règle sur la première lettre du nouveau nom (artDevant) ; « le » mis à la place de « l' » est signalé.
       Seuls les champs changés sont écrits (Q8 b).
       m144 (D10, F9, S6 b, S7 a) : un nom changé est comparé à ceux des autres destinations du plan, des modèles et des objets de la palette
       (refusNomDest) : écrit comme une autre de mêmes jugements, il en reprend l'abréviation et l'article ; changé seulement par les
       accents, les majuscules ou les espaces (même clé de rejet) : accepté ; même nom autrement, « Fosse » ou un objet : refusé de même
       (toast, valeur rendue) ; nom proche : la question, dont la réponse ne vaut que si la destination n'a pas changé entre-temps ; « La
       même » reprend les cinq champs de l'autre, en un pas d'annulation ; Échap : la valeur rendue */
    if (a === 'destTxt' && e && estDest(e.t)){
      var kT = b.dataset.k, d0 = destDe(e);
      if (kT !== 'nom' && kT !== 'ab') return;
      /* refus et valeur retenue : ceux de la fiche courte et des Réglages (champDest, m128) */
      var rT = champDest(kT, v, d0.nom), sT = rT.v, refus = rT.refus;
      if (refus){ toast(refus, 4000); b.value = d0[kT]; return; }
      if (d0[kT] === sT){ b.value = sT; return; }
      var rq = kT === 'nom' ? refusNomDest(Object.assign({}, d0, {nom: sT}), listesDest('fiche', e)) : null;
      if (rq && rq.refus){ toast(rq.refus, 4000); b.value = d0.nom; return; }
      if (rq && rq.q){
        var eQ = e, docQ = S.doc;
        questionNom(rq.q, function(oui){
          if (S.doc !== docQ || S.doc.el.indexOf(eQ) < 0 || !estDest(eQ.t) || destDe(eQ).nom !== d0.nom) return;
          var x = reponseNomProche(rq, oui);
          if (x.refus){ toast(x.refus, 4000); if (b.isConnected) b.value = d0.nom; return; }
          if (x.m) reprendreDest(eQ, x.m); else ecrireDestTxt(eQ, d0, 'nom', sT);
        }, function(){ if (b.isConnected) b.value = d0.nom; });
        return;
      }
      ecrireDestTxt(e, d0, kT, sT, rq && rq.reprise); return;
    }
    if (a === 'texteLibre' && e){ if (!String(v).trim()){ toast('Le texte est vide'); b.value = e.txt; return; } instantane(); e.txt = String(v).trim(); changement({garderPanneau: true}); majPanneauBientot(); return; }
    if (a === 'escNum' && e && e.t === 'esc'){ saisieEscalier(b, e); return; }
    if (a === 'type' && e){ changerType(e, v); return; }
    if (a === 'recTxt'){
      var champ = b.dataset.k === 'preco' ? 'preconisation' : 'observation', ch = {};
      if (champ === 'observation' && !String(v).trim()){ toast('L\'observation ne peut pas être vide'); majPanneauBientot(); return; }
      ch[champ] = String(v); majDossier({maj: [{id: b.dataset.id, champs: ch}]}); barriere(); apresDossier(true); return;
    }
    if (a === 'decTxt'){
      instantane(); var cle = b.dataset.cle, m = (S.doc.anomManu || []).filter(function(x){ return x.id === cle; })[0], cibleT = m || (S.doc.decisions[cle] = S.doc.decisions[cle] || {});
      cibleT[b.dataset.k] = v; noterRetouche(cibleT, b.dataset.k, cle);
      if (m && S.doc.decisions[cle]) delete S.doc.decisions[cle][b.dataset.k];
      changement({garderPanneau: true}); return;
    }
    if (a === 'docTxt'){ instantane(); S.doc[b.dataset.k] = String(v).trim(); changement({garderPanneau: true}); majBarre(); return; }
    if (a === 'calque' && S.fond){ S.fond.calques[+b.dataset.k].vis = b.checked; if (opts.fondModifie) opts.fondModifie(S.fond); redessiner(); return; }
    if ((a === 'fondFichier' || a === 'reseauFichier') && b.files && b.files[0]){ chargerFichier(b.files[0], a === 'fondFichier' ? 'cadastre' : 'reseau'); b.value = ''; return; }
  });
  /* pose par cotes : aperçu en direct pendant la frappe */
  pcorps.addEventListener('input', function(ev){ var b = ev.target.closest('[data-a="cotesNum"]'); if (b) saisieCotes(b, false); });
  pcorps.addEventListener('input', function(ev){
    /* distance à la limite en cours de frappe : « Placer sur le plan » la suit (etatPlacer) */
    var li = ev.target.closest('input[data-k="limDist"]'); if (li){ var eL = pan.dataset.id ? el(pan.dataset.id) : null; if (eL) etatPlacer(eL, li.value); return; }
    var b = ev.target.closest('[data-a="chercher"]'); if (!b || !S.fond) return;
    /* une frappe oublie le préremplissage (m182) */
    S.chercheInit = null; chercherSurPlan(b);
  });
  /* « Chercher sur le plan » (panneau Fond) : jusqu'à 12 textes du fond ; un nombre se cherche comme un mot entier. Sorti du gestionnaire
     de frappe par m182, pour le préremplissage. */
  function chercherSurPlan(b){
    var out = pcorps.querySelector('.vc-res'), off = offFond(S.fond); if (!out) return;
    if (!norm(b.value).trim()){ out.innerHTML = ''; return; }
    /* textes trouvés par chercherFond : le filtre d'avant, puis une référence cadastrale (« AB 0104 ») quand il ne trouve rien (m183) */
    var res = chercherFond(S.fond, b.value);
    out.innerHTML = res.length ? res.map(function(t){ var st = S.fond.calques[t.c].style; return '<button type="button" class="vc-chip" data-a="resultat" data-x="' + (t.x + off.x) + '" data-y="' + (t.y + off.y) + '">' + esc(t.t) + ' <small>' + (st === 'parcelletex' ? 'parcelle' : st === 'numvoie' ? 'n° de voirie' : st === 'voie' ? 'voie' : 'texte') + '</small></button>'; }).join('') : '<p class="vc-muet">Aucun texte trouvé.</p>';
  }
  function chargerFichier(f, type){
    if (!opts.chargerFond){ toast('Chargement indisponible'); return; }
    toast('Lecture de « ' + f.name + ' »…', 8000);
    /* avis de l'hôte pendant le chargement (plan déjà dans l'étude, réseaux convertis) : joints au message du fond chargé (m184) ; un
       avis venu après la fin du chargement, ou suivi d'un refus ou d'une erreur, ne s'affiche pas */
    var avis = [], fini = false;
    Promise.resolve(opts.chargerFond(f, type, function(t){ if (!fini && t) avis.push(String(t)); })).then(function(fo){
      fini = true;
      if (!fo) return;
      var ud = S.doc.u || 1, cale = S.doc.origine && (S.doc.origine.x || S.doc.origine.y), recale = '', orig = S.doc.origine, horsPlan = false;
      if (type !== 'reseau' && cale){
        /* centre du dessin (l'origine, médiane de toute la rue, peut en être à des centaines de mètres), en mètres dans le système du croquis */
        var bP = emprisePlan(S.doc), c0 = bP ? depuisPlan((bP[0] + bP[2]) / 2, (bP[1] + bP[3]) / 2, S.doc.rot || 0) : {x: 0, y: 0};
        var Wx = S.doc.origine.x * ud + c0.x, Wy = S.doc.origine.y * ud + c0.y, k = caleSur(Wx, Wy, crsPossibles(Wx, Wy), fo);
        if (!k) horsPlan = true;
        else if (k.s){
          if (S.reseau){ toast('Ce plan est en ' + k.d + ', les réseaux chargés en ' + k.s + ' : retirez d\'abord les réseaux (Fond), chargez le plan, puis rechargez les réseaux : ils seront convertis.', 9000); return; }
          var q = convertir(Wx, Wy, k.s, k.d); orig = {x: (q[0] - c0.x) / ud, y: (q[1] - c0.y) / ud}; recale = k.s + ' vers ' + k.d;
        }
      }
      if (cale && !decalageFond(fo, {origine: orig, u: ud})){ toast('Ce plan est à plus de 10 000 km du croquis : il n\'est pas chargé.', 7000); return; }
      if (recale) S.doc.origine = orig;
      if (type === 'reseau'){ S.reseau = fo; S.doc.reseauId = fo.id; }
      else { S.fond = fo; S.doc.fondId = fo.id; }
      var cal = caler(fo, type);
      /* fond chargé dans un croquis commencé : le repérage du fond d'avant est oublié (bulle, préremplissage, vue du dossier), avant que
         changement() ne reconstruise le panneau (m183) */
      var commence = type !== 'reseau' && S.doc.el.length > 0; if (commence) oublierDossier();
      /* croquis vide : plan cadré sur la parcelle du dossier (m182), sinon la vue d'Ajuster */
      changement(); var rep = null; if (type !== 'reseau' && !S.doc.el.length){ if (S.cible) rep = reperage(true); else ajusterVue(); majAide(); }
      else if (commence) majAide();
      /* panneau Fond ouvert (le fond s'y charge) : reconstruit après le repérage, que changement() précède ; « Chercher sur le plan » y est
         prérempli (introuvable, aucun n° reconnu, plus de 4 endroits) ou vidé (S.chercheInit) */
      if (rep && S.panneau === 'calques') majPanneau();
      var ign = Object.keys(fo.stats.ignores || {}).filter(function(k){ return !/^(POINT|VIEWPORT|ATTDEF|SEQEND)$/.test(k); });
      var msgFond = (type === 'reseau' ? 'Réseaux chargés : ' : 'Fond chargé : ') + fo.stats.lignes + ' traits, ' + fo.stats.textes + ' textes' + (ign.length ? ' (non affiché : ' + ign.join(', ') + ')' : '') + (recale ? ' ; croquis recalé (' + recale + ')' : '')
        + (horsPlan ? '. Attention : ce plan ne couvre pas le croquis (aucun système de coordonnées ne l\'y ramène) ; vérifiez qu\'il s\'agit du bon plan.' : '');
      /* à la suite : les avis de l'hôte, le message du calage (m184), puis celui du repérage (m182) ; 9 s dès qu'une partie est jointe */
      var parts = avis.concat([cal, rep && rep.msg]).filter(Boolean), msg = msgFond;
      parts.forEach(function(t){ msg += (/\.$/.test(msg) ? ' ' : '. ') + t; });
      toast(msg, parts.length || recale || horsPlan ? 9000 : 5000);
    }).catch(function(err){ fini = true; toast('Chargement impossible : ' + (err && err.message ? err.message : err), 7000); });
  }
  /* Calage : un croquis sans origine prend celle du fond ; s'il contient déjà des objets, il est posé sur la parcelle du dossier quand
     le fond (pas des réseaux) la contient, sinon au centre du fond (m184). Rend le message du calage ('' sans message), que
     chargerFichier joint au sien */
  function caler(fo, type){
    var d = S.doc;
    if (d.origine && (d.origine.x || d.origine.y)) return '';
    var b = emprisePlan(d);
    d.u = fo.u || 1;
    if (!b){ d.origine = {x: fo.origine.x, y: fo.origine.y}; return ''; }
    var c = depuisPlan((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, d.rot || 0), dd = fo.bboxDense, cx = (dd[0] + dd[2]) / 2, cy = (dd[1] + dd[3]) / 2, sur = '';
    /* point visé : le centre du cadre de la parcelle trouvée, sinon sa marque */
    if (type !== 'reseau' && S.cible){
      try {
        var r = reperer(fo, S.cible, {x: 0, y: 0});
        if (r.etat === 'trouve'){
          var q = r.cadre ? {x: (r.cadre[0] + r.cadre[2]) / 2, y: (r.cadre[1] + r.cadre[3]) / 2} : r.marques[0], t = parcellesTrouvees(r);
          if (q && isFinite(q.x) && isFinite(q.y)){ cx = q.x; cy = q.y; sur = (t.length > 1 ? 'les parcelles ' : 'la parcelle ') + listeRefCad(t); }
        }
      } catch(e){}
    }
    d.origine = {x: fo.origine.x + (cx - c.x) / d.u, y: fo.origine.y + (cy - c.y) / d.u};
    return 'Le croquis n\'était pas calé : il est posé ' + (sur ? 'sur ' + sur : 'au centre du plan') + '.';
  }
  function telecharger(blob, nom){
    if (opts.telecharger) return opts.telecharger(blob, nom);
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nom; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }
  function nomFichier(base, ext){ var d = S.doc; return (base + (d.numero ? ' ' + d.numero : '') + (d.commune ? ' - ' + d.commune : '')).replace(/[\\\/:*?"<>|]+/g, '-').slice(0, 100) + '.' + ext; }
  /* options du plan PDF d'un mode (A5) : Sorties et l'aperçu du plan partagent les mêmes options, donc le même plan */
  function optsPlan(mode){ return {mode: mode, logo: opts.logo, reseau: S.reseau, anomalies: ext(), conclusionConstat: conclHote()}; }
  function sortie(a){
    enregistrer();
    try {
      /* un enregistrement asynchrone (hôte qui demande confirmation) annonce lui-même son résultat */
      var annoncer = function(r, msg){ if (!(r && r.then)) toast(msg); };
      if (a === 'json'){ annoncer(telecharger(new Blob([JSON.stringify(exportJson(S.doc), null, 1)], {type: 'application/json'}), nomFichier('Croquis', 'json')), 'Sauvegarde enregistrée'); return; }
      if (a === 'dxf'){ var an = analyser(S.doc, 'edl'); annoncer(telecharger(new Blob([ecrireDxf(S.doc, an, anomaliesDoc(S.doc, an, ext()))], {type: 'application/dxf'}), nomFichier('Croquis', 'dxf')), 'DXF enregistré'); return; }
      if (!global.jspdf){ toast('La bibliothèque PDF n\'est pas chargée'); return; }
      var mode = a === 'pdfAvp' ? 'avp' : 'edl';
      Promise.resolve(pdfPlan(S.doc, S.fond, optsPlan(mode))).then(function(blob){ annoncer(telecharger(blob, nomFichier(mode === 'avp' ? 'Avant-projet' : opts.cartoucheHote ? 'Plan' : 'État des lieux', 'pdf')), 'PDF enregistré'); }).catch(function(err){ toast('PDF impossible : ' + (err && err.message || err), 6000); });
    } catch(err){ toast('Sortie impossible : ' + (err && err.message || err), 6000); }
  }
  /* --- aperçu du plan (m168 ; déplacer : m170) ---
     La page 1 du PDF redessinée à l'échelle du livrable, par-dessus l'éditeur (A5, A6) : compteur des chevauchements et des coupés par le
     cadre, parcours de l'un à l'autre dans l'ordre de lecture (A6, A17), zoom et gestes (A8), repères, échelle et avis du cadre (A21). On y
     glisse une étiquette, une bulle ou un texte (m170 ; A8, A15) : le lâcher écrit sa place sur le plan montré (ecrirePos), en un pas
     d'annulation du croquis que « Annuler » et « Rétablir » de l'aperçu défont et refont (A19) ; l'aperçu n'écrit rien d'autre, ni la vue
     du croquis. S.pp : null hors de l'aperçu, sinon {mode, rel, chev, P, z, k, ox, oy, choix, iListe, reperes, calcul, jeton, pas, redo,
     pileU, pileR, saisie, flash, avisGel, E} (rel et chev : relevé et chevauchements du dernier calcul ; P : échelles des plans ; z : zoom,
     1 = la page entière ; k : pixels CSS par mm de page ; ox, oy : coin haut gauche de la page dans la zone, en pixels CSS ; choix : indice
     dans rel.marques de l'élément choisi (au toucher, ou le déplaçable de l'entrée parcourue), ou -1 ; iListe : rang dans la liste
     parcourue (ordre de lecture), ou -1 ; reperes : la bascule ; calcul : vrai pendant le calcul ; jeton : celui du calcul en cours ou du
     dernier ; m170 : pas et redo, les déplacements que « Annuler » et « Rétablir » de l'aperçu peuvent défaire et refaire ; pileU et
     pileR, les états que l'aperçu a laissés en haut de S.undo et de S.redo, du plus ancien au plus récent (toujours pas === pileU.length
     et redo === pileR.length) ; saisie : rang de la marque saisie pendant un déplacement (A23), -1 sinon ; flash : rangs des marques qui
     clignotent après un lâcher (A16), null sinon ; avisGel : le toast du gel déjà montré à cette ouverture (A13) ; E : l'échelle du plan
     du dernier calcul (A15) ; m172 (A7) : feuille, ce que montre la feuille voisine de la zone, un seul contenu à la fois [p] : null
     (fermée), {quoi: 'elem', id} (un élément ; id : son identité idApercu, 'etiq:<id>', 'tx:<id>' ou 'bulle:<clé>'), {quoi: 'masquees',
     vus: [{id, txt}]} (« Masquées (n) » : les étiquettes vues masquées depuis l'ouverture de la liste), {quoi: 'plus'} (« ⋯ ») ou, m174
     (A21), {quoi: 'echelle'} (la puce « Échelle » : l'échelle du plan affiché) ; fHtml, le HTML qu'elle montre ; m176 (A23) : cacheFond,
     le cache des ordres du fond de chaque plan, {edl, avp} (o.cacheFond de pdfPlan), perdu à la fermeture). Variables : ppEl, la
     surcouche ; ppJeton, le dernier calcul lancé ; ppVu, la vue du dernier rendu ; ppZone,
     la taille de la zone ; ppPtr et ppGeste, les pointeurs et le geste en cours ('attente', 'glisser', 'pince', 'fini' ; 'deplacer' en
     m170) ; ppTMolette, le rendu qui suit la molette ; ppTap, le dernier toucher ; pour la garde de la feuille (m173 : appuiFeuille),
     ppRelache, le dernier relâcher d'un toucher ou d'un clic de la zone {t, x, y} (t : la fin de son traitement, rendu compris), ppAppui, le
     dernier appui sur la surcouche {t, sur, ok, souris}, ppPlace, l'heure où la feuille s'est placée pour la dernière fois, et ppVueFeuille,
     sa place et son contenu notés (suivreFeuille) ; ppRefait, le calcul déjà redessiné une fois ; ppGarde, la garde de « Fermer » ;
     ppInertes, les parties de l'éditeur rendues inertes pendant l'aperçu. Au niveau du module (m170) : ppAstuce, le toast de la première
     ouverture déjà montré depuis le chargement (A7), et ppTFlash, la minuterie du clignotement */
  var PP_W = 297, PP_H = 210, ppEl = null, ppJeton = 0, ppVu = null, ppZone = null, ppPtr = {}, ppGeste = null, ppTMolette = null, ppTap = null, ppRefait = 0;
  var ppGarde = null, ppGardeEcoute = false, ppInertes = [], ppRelache = null, ppAppui = null, ppPlace = 0, ppVueFeuille = '';
  /* ouvre l'aperçu (A5, A6 ; premier bouton de Sorties) : surcouche .vc-pp sur tout l'éditeur (pas un dialogue .vc-modal : le panneau Sorties
     reste ouvert dessous), focus sur « Fermer », le reste de l'éditeur inerte, puis le calcul. Le plan de l'avant-projet s'ouvre si l'éditeur
     le montre */
  function ouvrirApercu(){
    if (!global.jspdf){ toast('La bibliothèque PDF n\'est pas chargée'); return; }
    if (S.pp || !S.doc) return;
    fermerMenu(); fermerBullePoint();
    var P = echellesPlans(S.doc);
    S.pp = {mode: S.mode === 'avp' && P.avp ? 'avp' : 'edl', rel: null, chev: null, P: P, z: 1, k: 0, ox: 0, oy: 0, choix: -1, iListe: -1, reperes: false, calcul: false, jeton: 0,
      /* m170 : déplacements à défaire et à refaire (A19), marque saisie (A23), clignotement (A16), toast du gel (A13), échelle du calcul (A15) */
      pas: 0, redo: 0, pileU: [], pileR: [], saisie: -1, flash: null, avisGel: false, E: 0,
      /* m172 (A7) : la feuille et son HTML ; m173 : sa place à refaire à la fin de majApercu ('coin' : sans glisser la vue, 'glisser' : la
         vue peut glisser), sinon null */
      feuille: null, fHtml: '', placer: null,
      /* m176, A23 : un cache par plan, perdu à la fermeture */
      cacheFond: {edl: {}, avp: {}}};
    ppVu = null; ppZone = null; ppPtr = {}; ppGeste = null; ppTap = null; ppRefait = 0; clearTimeout(ppTMolette); ppTMolette = null; clearTimeout(ppTFlash); ppTFlash = null;
    ppRelache = null; ppAppui = null; ppPlace = 0; ppVueFeuille = '';
    var puce = function(a, v, t){ return '<button type="button" class="vc-chip" data-pp="' + a + '" data-v="' + v + '" aria-pressed="false">' + t + '</button>'; };
    ppEl = document.createElement('div');
    ppEl.className = 'vc-pp'; ppEl.setAttribute('role', 'dialog'); ppEl.setAttribute('aria-modal', 'true'); ppEl.setAttribute('aria-label', 'Aperçu du plan'); ppEl.tabIndex = -1;
    ppEl.innerHTML = '<div class="vc-pp-haut">'
      + '<button type="button" class="vc-b vc-bt" data-pp="fermer" aria-label="Fermer l\'aperçu">' + ico('fermer') + '<span>Fermer</span></button>'
      + '<strong class="vc-pp-titre">Aperçu du plan</strong>'
      + (P.avp ? '<span class="vc-chips">' + puce('plan', 'edl', 'État des lieux') + puce('plan', 'avp', 'Avant-projet') + '</span>' : '')
      + '<span class="vc-pp-parcours"><button type="button" class="vc-b vc-bt" data-pp="prec" aria-label="Chevauchement précédent">‹</button>'
      + '<span class="vc-pp-compte" aria-live="polite"></span>'
      + '<button type="button" class="vc-b vc-bt" data-pp="suiv" aria-label="Chevauchement suivant">›</button></span>'
      /* m170 (A6, A19) : « Annuler » et « Rétablir » des déplacements de l'aperçu, juste avant « PDF » (m181 : avant « Espacer ») */
      + '<button type="button" class="vc-b vc-bt" data-pp="annuler" aria-label="Annuler" title="Annuler">' + ico('annuler') + '<span>Annuler</span></button>'
      + '<button type="button" class="vc-b vc-bt" data-pp="refaire" aria-label="Rétablir" title="Rétablir">' + ico('refaire') + '<span>Rétablir</span></button>'
      /* m181 (A18) : « Espacer », entre « Rétablir » et « PDF » ; grisé pendant un calcul, sans relevé compté ou sans chevauchement
         (majPasApercu) */
      + '<button type="button" class="vc-b vc-bt" data-pp="espacer" aria-label="Espacer les étiquettes et les bulles qui se chevauchent" title="Espacer les étiquettes et les bulles qui se chevauchent">' + ico('espacer') + '<span>Espacer</span></button>'
      + '<button type="button" class="vc-b vc-bt" data-pp="pdf" aria-label="Faire le PDF de ce plan" title="Faire le PDF de ce plan">' + ico('sorties') + '<span>PDF</span></button>'
      + '</div>'
      /* m170 (A23) : .vc-pp-saisie, la marque saisie pendant un déplacement, par-dessus la page (caché hors d'un déplacement) ; m172 (A7) :
         la zone et la feuille dans .vc-pp-milieu, la feuille voisine de la zone, jamais dedans (la zone garde sa taille) */
      + '<div class="vc-pp-milieu"><div class="vc-pp-zone"><canvas class="vc-pp-cv" aria-hidden="true"></canvas><canvas class="vc-pp-saisie" aria-hidden="true" hidden></canvas><div class="vc-pp-calcul">Calcul…</div></div>'
      + '<div class="vc-pp-feuille" role="region" hidden></div></div>'
      + '<div class="vc-pp-bandeau" hidden></div>'
      + '<div class="vc-pp-info" aria-live="polite"></div>'
      + '<div class="vc-pp-bas"><span class="vc-chips">' + puce('zoom', 1, 'Page') + puce('zoom', 2, '× 2') + puce('zoom', 4, '× 4') + '</span>'
      + '<button type="button" class="vc-chip" data-pp="reperes" aria-pressed="false">Repères</button>'
      /* m172 (A7) : « Masquées (n) » et « ⋯ », qui ouvrent la feuille ; m174 (A21) : la puce « Échelle » aussi, qui dit celle du plan affiché
         (majApercu) */
      + '<button type="button" class="vc-chip" data-pp="masquees" aria-expanded="false">Masquées (0)</button>'
      + '<button type="button" class="vc-chip" data-pp="plus" aria-label="Plus d\'actions" title="Plus d\'actions" aria-expanded="false">⋯</button>'
      + '<button type="button" class="vc-chip vc-pp-echelle" data-pp="echelle" aria-expanded="false"></button></div>';
    R.appendChild(ppEl);
    var zone = ppEl.querySelector('.vc-pp-zone');
    ppEl.addEventListener('click', clicApercu);
    zone.addEventListener('pointerdown', appuiApercu);
    zone.addEventListener('pointermove', bougerApercu);
    zone.addEventListener('pointerup', leverApercu);
    zone.addEventListener('pointercancel', annulerGesteApercu);
    zone.addEventListener('wheel', moletteApercu, {passive: false});
    zone.addEventListener('contextmenu', function(ev){ ev.preventDefault(); });
    /* m173 : garde de la feuille (appuiFeuille). Chaque appui sur la surcouche est jugé à son début, même pendant un calcul ; un mousedown
       sur la feuille est refusé comme le serait son clic (refusFeuille) ; une touche oublie l'appui (le clavier n'est jamais filtré).
       Les trois en capture */
    ppEl.addEventListener('pointerdown', appuiFeuille, true);
    ppEl.addEventListener('mousedown', function(ev){ if (refusFeuille(ev, ppAppui)) ev.preventDefault(); }, true);
    ppEl.addEventListener('keydown', function(){ ppAppui = null; }, true);
    /* m171 : un glissé dans la zone (page, pincement, étiquette, bulle ou texte) ne lance aucune glissade : le toucher qui le suit
       agit, même aussitôt */
    sansGlissade(zone);
    ppEl.querySelector('[data-pp="fermer"]').focus();
    /* le reste de l'éditeur, caché dessous, devient inerte (ni focus ni clic) ; le message (toast) reste lu */
    ppInertes = Array.prototype.filter.call(R.children, function(c){ return c !== ppEl && !c.inert && !c.classList.contains('vc-toast') && !c.classList.contains('vc-modal'); });
    ppInertes.forEach(function(c){ c.inert = true; });
    /* m170 (A7) : à la première ouverture depuis le chargement, l'astuce du déplacement */
    if (!ppAstuce){ ppAstuce = true; toast('Glissez une étiquette, une bulle ou un texte : le PDF l\'imprimera là.'); }
    majApercu(); rendreApercu(); calculerApercu();
  }
  /* ferme l'aperçu (« Fermer », fermerNiveau, ouvrir, échec du calcul) : surcouche ôtée, l'éditeur de nouveau actif, S.pp = null,
     panneau resté ouvert dessous (Sorties) redessiné, focus rendu au bouton « Aperçu du plan » de Sorties s'il est là, sinon à l'éditeur */
  function fermerApercu(){
    if (!S.pp && !ppEl) return;
    var el0 = ppEl;
    /* m170 : un déplacement en cours est abandonné avec la surcouche (ppGeste effacé, rien d'écrit) ; le clignotement s'arrête */
    clearTimeout(ppTMolette); ppTMolette = null; clearTimeout(ppTFlash); ppTFlash = null; ppEl = null; S.pp = null; ppVu = null; ppZone = null; ppPtr = {}; ppGeste = null; ppTap = null;
    ppRelache = null; ppAppui = null; ppPlace = 0; ppVueFeuille = '';
    ppInertes.forEach(function(c){ c.inert = false; }); ppInertes = [];
    if (el0 && el0.parentNode) el0.parentNode.removeChild(el0);
    /* m174 : un pas de l'aperçu garde le panneau tel quel (pasApercu, lacherApercu) ; redessiné ici, Sorties dit l'échelle choisie dans
       l'aperçu et l'avis du cadre. Le bouton cherché ensuite est le nouveau */
    if (S.panneau) majPanneau();
    var b = pan.hidden ? null : pcorps.querySelector('[data-a="apercu"]');
    if (b) b.focus(); else R.focus();
  }
  /* calcul (A23), à l'ouverture et à chaque changement de plan : après deux images (la surcouche est peinte), le plan est relevé
     (releveurPdf, pdfPlan avec les options de Sorties) et ses chevauchements comptés. pdfPlan lit une copie du croquis : il complète
     doc.ordre pour le plan demandé (anomaliesDoc), le même ordre que celui de Sorties, sans rien écrire au dossier. Un calcul est ignoré
     si l'aperçu a été fermé ou si un autre a été lancé (jeton) ; une erreur ferme l'aperçu. Le plan affiché reste celui du dernier calcul */
  /* m170 : suite, facultative, après un lâcher, « Annuler » ou « Rétablir » de l'aperçu : {suivre, lache} ; suivre, l'identité (idApercu)
     de la marque à garder choisie ; lache, le point lâché {X, Y}, en mm de page, avant d'être ramené dans le cadre. Avec elle, à la fin du
     calcul, la marque suivie est choisie, la liste parcourue quittée, et les marques qui ont bougé de plus de 0,3 mm clignotent (A16).
     Sans elle (ouverture, changement de plan), rien ne change. s.E : l'échelle du plan calculé, lue sur la copie que lit pdfPlan (A15) ;
     « Annuler » et « Rétablir » de l'aperçu sont grisés pendant le calcul (A19). m172 (A7) : une feuille d'élément ouverte suit la marque
     suivie (sans suivre donné, c'est son élément qui est suivi) ; la liste des masquées gagne celles qui manquent à la fin de vus ; la
     feuille est placée dans un coin qui laisse voir son élément, la vue glissant s'il le faut (m173 : S.pp.placer, placerFeuille).
     m176 (A23) : pdfPlan reçoit aussi le cache du fond du plan (s.cacheFond[mode]) : les ordres du fond, relevés au dernier calcul qui
     a dû les dessiner, sont repris tant que leur clé est la même (échelle, centre, rotation, cadre, origines, fond imprimé ou non, fond
     et réseau, avec leurs calques) */
  function calculerApercu(suite){
    var s = S.pp; if (!s || !ppEl) return;
    if (suite && suite.suivre === undefined && s.feuille && s.feuille.quoi === 'elem') suite.suivre = s.feuille.id;
    var j = s.jeton = ++ppJeton, mode = s.mode, vif = function(){ return S.pp === s && s.jeton === j; };
    var image = global.requestAnimationFrame ? function(f){ global.requestAnimationFrame(f); } : function(f){ setTimeout(f, 16); };
    /* places d'avant (m170, A16) : identité → [cx, cy] des étiquettes, textes et bulles de la page 1 de l'ancien relevé */
    var avant = null;
    if (suite && s.rel){ avant = {}; s.rel.marques.forEach(function(mq){ if (mq.page === 1 && (mq.k === 'etiq' || mq.k === 'tx' || mq.k === 'bulle') && mq.cx != null) avant[idApercu(mq)] = [mq.cx, mq.cy]; }); }
    s.calcul = true; ppEl.setAttribute('aria-busy', 'true'); majPasApercu();
    image(function(){ image(function(){
      if (!vif()) return;
      var rel = null, E0 = 0;
      new Promise(function(fin){
        rel = releveurPdf(global.jspdf.jsPDF);
        /* m170 (A15) : la copie lue par pdfPlan et l'échelle de son plan */
        var d0 = copie(S.doc); E0 = echellePlan(d0, mode);
        fin(pdfPlan(d0, S.fond, Object.assign(optsPlan(mode), {cible: rel, marque: rel.marque, cacheFond: s.cacheFond[mode]})));
      }).then(function(){
        if (!vif()) return;
        s.rel = rel; s.chev = chevauchementsPlan(rel); s.P = echellesPlans(S.doc); s.E = E0; s.calcul = false; ppEl.removeAttribute('aria-busy');
        if (suite){
          /* m170 (A16, A19) : la marque suivie choisie (-1 si elle n'est plus sur la page 1), la liste parcourue quittée ; clignotent les
             marques qui ont bougé de plus de 0,3 mm depuis le relevé d'avant (la marque suivie : depuis le point lâché, s'il est donné) */
          var fl = [];
          s.choix = -1; s.iListe = -1;
          rel.marques.forEach(function(mq, i){
            if (mq.page !== 1 || !(mq.k === 'etiq' || mq.k === 'tx' || mq.k === 'bulle') || mq.cx == null) return;
            var id = idApercu(mq), suivie = suite.suivre !== undefined && id === suite.suivre, ref = suivie && suite.lache ? [suite.lache.X, suite.lache.Y] : avant ? avant[id] : null;
            if (suivie && s.choix < 0) s.choix = i;
            if (ref && Math.hypot(mq.cx - ref[0], mq.cy - ref[1]) > 0.3) fl.push(i);
          });
          clearTimeout(ppTFlash); ppTFlash = null; s.flash = fl.length ? fl : null;
          if (fl.length) ppTFlash = setTimeout(function(){ ppTFlash = null; if (S.pp === s){ s.flash = null; rendreApercu(); } }, 300);
          /* m172 (A7) : la feuille d'élément suit la marque suivie */
          if (s.feuille && s.feuille.quoi === 'elem' && suite.suivre !== undefined) s.feuille.id = suite.suivre;
        }
        /* garde (m170) : un clignotement encore en cours désignait des rangs de l'ancien relevé */
        else if (s.flash){ clearTimeout(ppTFlash); ppTFlash = null; s.flash = null; }
        /* m172 (A7) : la liste des masquées garde ses lignes et gagne, à la fin, les masquées qu'elle n'a pas encore vues [p] */
        if (s.feuille && s.feuille.quoi === 'masquees') rel.masquees.forEach(function(x){
          if (!s.feuille.vus.some(function(v){ return v.id === x.id; })) s.feuille.vus.push({id: x.id, txt: x.txt});
        });
        /* m173 : la feuille placée par majApercu, la vue pouvant glisser (hors de « Page » et d'un geste) */
        s.placer = 'glisser';
        /* m170 (A23) : la marque saisie reparaît sur la page ; .vc-pp-saisie est caché par le rendu qui suit */
        if (!ppGeste || ppGeste.type !== 'deplacer') s.saisie = -1;
        majApercu(); rendreApercu();
      }).catch(function(e){
        if (!vif()) return;
        toast('Aperçu impossible : ' + (e && e.message || e), 6000); fermerApercu();
      });
    }); });
  }
  /* zone mesurée (getBoundingClientRect), canevas à sa taille × S.dpr ; une nouvelle taille garde z et le point de la page au centre de la
     zone (borné), la page centrée à z = 1 (A6, A8) */
  function mesurerApercu(){
    var s = S.pp, cvp = ppEl.querySelector('.vc-pp-cv'), r = ppEl.querySelector('.vc-pp-zone').getBoundingClientRect(), d = S.dpr;
    var w = Math.max(1, r.width), h = Math.max(1, r.height), pw = Math.max(1, Math.round(w * d)), ph = Math.max(1, Math.round(h * d));
    /* m170 (A23) : .vc-pp-saisie, le canevas de la marque saisie, à la même taille */
    [cvp, ppEl.querySelector('.vc-pp-saisie')].forEach(function(cv){
      if (!cv) return;
      if (cv.width !== pw || cv.height !== ph){ cv.width = pw; cv.height = ph; }
      cv.style.width = pw / d + 'px'; cv.style.height = ph / d + 'px';
    });
    if (ppZone && ppZone.w === w && ppZone.h === h) return;
    var c = ppZone && s.k > 0 ? {x: (ppZone.w / 2 - s.ox) / s.k, y: (ppZone.h / 2 - s.oy) / s.k} : {x: PP_W / 2, y: PP_H / 2};
    ppZone = {w: w, h: h, kP: Math.max(1e-6, Math.min((w - 24) / PP_W, (h - 24) / PP_H))};
    s.k = ppZone.kP * s.z; s.ox = w / 2 - c.x * s.k; s.oy = h / 2 - c.y * s.k; bornerApercu();
  }
  /* bornes de la vue (A8) : z de 1 à 8 ; le point de la page au centre de la zone reste sur la page ; à z = 1, la page est centrée */
  function bornerApercu(){
    var s = S.pp, t = ppZone; if (!s || !t) return;
    s.z = clamp(s.z, 1, 8); if (s.z < 1 + 1e-9) s.z = 1;
    s.k = t.kP * s.z;
    if (s.z === 1){ s.ox = (t.w - PP_W * s.k) / 2; s.oy = (t.h - PP_H * s.k) / 2; return; }
    var cx = clamp((t.w / 2 - s.ox) / s.k, 0, PP_W), cy = clamp((t.h / 2 - s.oy) / s.k, 0, PP_H);
    s.ox = t.w / 2 - cx * s.k; s.oy = t.h / 2 - cy * s.k;
  }
  /* zoom z autour du point (px, py) de la zone : le point de la page qui s'y trouve y reste, aux bornes près (A8) */
  function zoomerApercu(z, px, py){
    var s = S.pp, t = ppZone; if (!s || !t) return;
    var x = (px - s.ox) / s.k, y = (py - s.oy) / s.k;
    s.z = clamp(z, 1, 8); s.k = t.kP * s.z; s.ox = px - x * s.k; s.oy = py - y * s.k; bornerApercu();
  }
  /* rendu (A6) : la zone en gris, la page blanche et son ombre, la page 1 rejouée d'après le relevé (rejouerPage ; refaite une fois si une
     image manquait encore), puis les repères et le surlignage ; le canevas perd la transformation d'un geste dans la même tâche */
  function rendreApercu(){
    var s = S.pp; if (!s || !ppEl) return;
    mesurerApercu();
    var cvp = ppEl.querySelector('.vc-pp-cv'), c = cvp.getContext('2d'), d = S.dpr, x0 = s.ox * d, y0 = s.oy * d, W = PP_W * s.k * d, H = PP_H * s.k * d;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
    c.fillStyle = '#C9D0D5'; c.fillRect(0, 0, cvp.width, cvp.height);
    c.save(); c.shadowColor = 'rgba(9,18,24,.22)'; c.shadowBlur = 6 * d; c.shadowOffsetY = 1.5 * d; c.fillStyle = '#fff'; c.fillRect(x0, y0, W, H); c.restore();
    ppVu = {k: s.k, ox: s.ox, oy: s.oy}; cvp.style.transform = '';
    if (!s.rel) return;
    var j = s.jeton, r;
    c.save(); c.beginPath(); c.rect(x0, y0, W, H); c.clip();
    /* m170 (A23) : pendant un déplacement, la page sans la marque saisie (sauf), peinte à part sur .vc-pp-saisie */
    var vue = {k: s.k * d, x: x0, y: y0}; if (s.saisie >= 0) vue.sauf = s.saisie;
    try { r = rejouerPage(c, s.rel.pages[0], vue); } finally { c.restore(); }
    c.setTransform(1, 0, 0, 1, 0, 0);
    if (s.reperes) reperesApercu(c, d);
    surlignerApercu(c, d);
    /* m170 (A23) : hors d'un déplacement, et au rendu qui suit le calcul d'après un lâcher, .vc-pp-saisie caché */
    if (s.saisie < 0) cacherSaisie();
    Promise.resolve(r).then(function(ok){ if (ok === false && S.pp === s && s.jeton === j && ppRefait !== j){ ppRefait = j; rendreApercu(); } }, function(){});
  }
  /* repères (A6) : le cadre utile en tirets, les zones réservées (rose du nord, échelle graphique) en aplat léger ; pour chaque étiquette,
     texte libre et bulle de la page 1, son ancre (petit disque) et un trait fin jusqu'à son centre */
  function reperesApercu(c, d){
    var s = S.pp, q = s.chev.cadre, X = function(x){ return (s.ox + x * s.k) * d; }, Y = function(y){ return (s.oy + y * s.k) * d; }, k = s.k * d;
    var E0 = (s.mode === 'avp' ? s.P.avp : s.P.edl) || 200, m = E0 / 1000;
    c.save();
    c.fillStyle = 'rgba(12,133,153,.13)';
    zonesReservees({x: q[0], y: q[1], w: q[2] - q[0], h: q[3] - q[1]}, barreEchelle(m) / m).forEach(function(z){ c.fillRect(X(z[0]), Y(z[1]), (z[2] - z[0]) * k, (z[3] - z[1]) * k); });
    c.strokeStyle = '#0C8599'; c.lineWidth = 2 * d; c.setLineDash([8 * d, 5 * d]);
    c.strokeRect(X(q[0]), Y(q[1]), (q[2] - q[0]) * k, (q[3] - q[1]) * k);
    c.setLineDash([]); c.lineWidth = Math.max(1, d); c.fillStyle = '#0C8599';
    /* m170 (A23) : sans le repère de la marque saisie */
    s.rel.marques.forEach(function(mq, i){
      if (i === s.saisie || mq.page !== 1 || !(mq.k === 'etiq' || mq.k === 'tx' || mq.k === 'bulle') || !mq.A || mq.cx == null) return;
      c.beginPath(); c.moveTo(X(mq.A.x), Y(mq.A.y)); c.lineTo(X(mq.cx), Y(mq.cy)); c.stroke();
      c.beginPath(); c.arc(X(mq.A.x), Y(mq.A.y), 2.5 * d, 0, 2 * Math.PI); c.fill();
    });
    c.restore();
  }
  /* surlignage (A17, A8) : chaque élément en cause (les deux de chaque paire, chaque élément coupé) entouré d'orange, 2 px CSS, en pointillé
     s'il est coupé par le cadre ; le seul élément choisi (au toucher, ou le déplaçable de l'entrée parcourue), plus fort : 2,5 px sur un
     liseré blanc de 5 px ; l'autre marque de l'entrée parcourue garde le contour de base */
  function surlignerApercu(c, d){
    var s = S.pp, ch = s.chev; if (!ch) return;
    /* m170 (A23) : la marque saisie n'a pas de contour */
    var ids = s.choix >= 0 && s.choix !== s.saisie ? [s.choix] : [], X = function(x){ return (s.ox + x * s.k) * d; }, Y = function(y){ return (s.oy + y * s.k) * d; };
    var coupe = {}, vu = {}, tous = [];
    ch.coupes.forEach(function(q){ coupe[q.i] = true; });
    ch.paires.forEach(function(p){ [p.a, p.b].forEach(function(i){ if (!vu[i]){ vu[i] = true; tous.push(i); } }); });
    ch.coupes.forEach(function(q){ if (!vu[q.i]){ vu[q.i] = true; tous.push(q.i); } });
    /* le contour des formes de la marque i, w px CSS de large ; en pointillé si elle est coupée, sauf pour le liseré (plein). m180
       (question 11.4, option a) : un morceau {p, r} d'un symbole se dessine comme sa forme (cheminP), avec la même épaisseur et le même
       pointillé que les autres morceaux */
    function contour(i, w, plein){
      c.lineWidth = w * d; c.setLineDash(!plein && coupe[i] ? [4 * d, 3 * d] : []);
      (ch.formes[i] || []).forEach(function(f){
        c.beginPath();
        if (f.c) c.arc(X(f.c[0]), Y(f.c[1]), f.c[2] * s.k * d, 0, 2 * Math.PI);
        else if (f.p) cheminP(f);
        else c.rect(X(f.b[0]), Y(f.b[1]), (f.b[2] - f.b[0]) * s.k * d, (f.b[3] - f.b[1]) * s.k * d);
        c.stroke();
      });
    }
    /* m180 : chemin d'un morceau {p, r} : un sommet, le cercle de rayon r ; plusieurs et r > 0, leurs côtés écartés de r vers
       l'extérieur, reliés par des arcs de rayon r autour des sommets (une gélule pour deux sommets) ; r nul, le polygone (le segment pour
       deux sommets). Les sommets vont dans le sens horaire à l'écran : l'arc autour d'un sommet va, dans ce sens, de la normale
       extérieure du côté qui arrive, (dy, −dx), à celle du côté qui part ; le canevas relie chaque arc au suivant par le côté écarté */
    function cheminP(f){
      var K = f.p, n = K.length, r = f.r * s.k * d, q, pa, pb, pc;
      if (n === 1){ c.arc(X(K[0][0]), Y(K[0][1]), r, 0, 2 * Math.PI); return; }
      if (!(f.r > 0)){ c.moveTo(X(K[0][0]), Y(K[0][1])); for (q = 1; q < n; q++) c.lineTo(X(K[q][0]), Y(K[q][1])); if (n > 2) c.closePath(); return; }
      for (q = 0; q < n; q++){
        pa = K[(q + n - 1) % n]; pb = K[q]; pc = K[(q + 1) % n];
        c.arc(X(pb[0]), Y(pb[1]), r, Math.atan2(pa[0] - pb[0], pb[1] - pa[1]), Math.atan2(pb[0] - pc[0], pc[1] - pb[1]));
      }
      c.closePath();
    }
    c.save();
    c.strokeStyle = '#F76707'; tous.forEach(function(i){ if (i !== s.saisie) contour(i, 2); });
    if (ids.length){
      c.strokeStyle = '#fff'; ids.forEach(function(i){ contour(i, 5, true); });
      c.strokeStyle = '#F76707'; ids.forEach(function(i){ contour(i, 2.5); });
    }
    /* m170 (A16) : les marques qui ont bougé au dernier lâcher (s.flash) entourées de bleu, 2 px CSS, de la même forme, en plus de l'orange */
    if (s.flash){ c.strokeStyle = '#1971C2'; s.flash.forEach(function(i){ if (i !== s.saisie) contour(i, 2); }); }
    c.restore();
  }
  /* pendant un geste (A8) : le canevas suit la vue par une transformation CSS (translation et échelle), sans être redessiné */
  function suivreApercu(){
    var s = S.pp, v = ppVu, cvp = ppEl && ppEl.querySelector('.vc-pp-cv'); if (!s || !v || !cvp) return;
    var e = s.k / v.k;
    cvp.style.transform = 'translate(' + (s.ox - v.ox * e) + 'px,' + (s.oy - v.oy * e) + 'px) scale(' + e + ')';
  }
  /* redim() pendant l'aperçu (A8) : zone remesurée et redessinée, z et le point de la page au centre gardés ; un geste en cours est abandonné
     (m170 : un déplacement aussi, sans rien écrire ; abandonnerDeplacer redessine). m173 : une feuille ouverte est replacée dans la zone
     remesurée (placerFeuille, qui la remesure), la vue pouvant glisser, puis notée pour sa garde (suivreFeuille) */
  function redimApercu(){
    if (!S.pp || !ppEl) return;
    var dep = !!ppGeste && ppGeste.type === 'deplacer'; ppGeste = null; ppPtr = {}; clearTimeout(ppTMolette); ppTMolette = null;
    if (S.pp.feuille){ placerFeuille(true); suivreFeuille(); }
    if (dep) abandonnerDeplacer(); else rendreApercu();
  }
  /* liste parcourue (A6, A17) : paires et coupes mêlées, dans l'ordre de lecture : le centre de la boîte englobante de leurs formes
     (bornesApercu), arrondi à 0,1 mm, de haut en bas, puis de gauche à droite ; à égalité, les paires dans l'ordre de chev.paires, puis les
     coupes (départage explicite : le tri des moteurs anciens n'est pas stable) ; une entrée sans boîte va à la fin (simple garde : paires et
     coupes naissent des formes). Une entrée : les indices de ses marques, le déplaçable choisi d'abord : le seul déplaçable de la paire
     (étiquette, texte libre ou bulle), ou, s'il y en a deux, celui du dessus (b, l'indice le plus grand : le dernier dessiné) ; pour une
     coupe, l'élément coupé */
  function listeApercu(){
    var ch = S.pp.chev; if (!ch) return [];
    var M = S.pp.rel.marques, mob = function(m){ return m.k === 'etiq' || m.k === 'tx' || m.k === 'bulle'; };
    var E = ch.paires.map(function(p){ return mob(M[p.b]) ? [p.b, p.a] : [p.a, p.b]; }).concat(ch.coupes.map(function(q){ return [q.i]; }));
    return E.map(function(e, r){
      var b = bornesApercu(e);
      return {e: e, r: r, n: b ? 0 : 1, x: b ? Math.round((b[0] + b[2]) / 2 * 10) : 0, y: b ? Math.round((b[1] + b[3]) / 2 * 10) : 0};
    }).sort(function(u, v){ return u.n - v.n || u.y - v.y || u.x - v.x || u.r - v.r; }).map(function(u){ return u.e; });
  }
  /* boîte englobante (mm) des formes des marques ids, ou null */
  function bornesApercu(ids){
    var F = S.pp.chev.formes, b = null;
    ids.forEach(function(i){ (F[i] || []).forEach(function(f){
      /* m180 : la boîte d'un morceau {p, r} d'un symbole comprise (boiteMorceau) */
      var q = boiteMorceau(f);
      b = b ? [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])] : q.slice();
    }); });
    return b;
  }
  /* texte coupé pour l'aperçu (m172 ; A7 : titres et lignes de la feuille, A6 et A17 : ligne d'info) : les blancs réduits à une espace,
     40 caractères au plus, puis « … » */
  function coupeApercu(t){ t = String(t == null ? '' : t).replace(/\s+/g, ' ').trim(); return t.length > 40 ? t.slice(0, 40).replace(/\s+$/, '') + '…' : t; }
  /* texte d'une marque (A6, A17) : ses lignes écrites en plein (le halo, écrit en trait, ne compte pas), jointes par une espace,
     40 caractères au plus (m172 : coupé par coupeApercu, sans rien changer à son rendu) */
  function texteApercu(i){
    var s = S.pp, m = s.rel.marques[i], O = s.rel.pages[m.page - 1].ordres, L = [];
    m.ordres.forEach(function(j){ var o = O[j]; if (o && o.m === 'text' && o.mode !== 'trait') o.lignes.forEach(function(l){ if (l.t) L.push(l.t); }); });
    return coupeApercu(L.join(' '));
  }
  /* nom d'une marque dans la ligne d'info (A6, A17) ; maj : avec une majuscule. Le libellé d'un symbole est celui du type de l'objet, lu sans
     rien écrire */
  function nomApercu(i, maj){
    var m = S.pp.rel.marques[i], t;
    if (m.k === 'etiq') t = 'l\'étiquette « ' + texteApercu(i) + ' »';
    else if (m.k === 'tx') t = 'le texte « ' + texteApercu(i) + ' »';
    else if (m.k === 'bulle') t = 'la bulle' + (m.num != null ? ' ' + m.num : '');
    else if (m.k === 'symb'){
      var o = null; S.doc.el.forEach(function(e){ if (!o && e.id === m.id) o = e; });
      var L = o && T[o.t] && T[o.t].lib; t = L ? 'le symbole « ' + L + ' »' : 'le symbole';
    }
    else t = m.cle === 'nord' ? 'la rose du nord' : m.cle === 'echelle' ? 'l\'échelle graphique' : 'la mention « Schéma de principe »';
    return maj ? t.charAt(0).toUpperCase() + t.slice(1) : t;
  }
  /* textes et états (A6, A17, A21) : puces, compteur, « ‹ » et « › », ligne d'info (pendant le parcours, son entrée, le déplaçable choisi
     nommé d'abord ; sinon l'élément choisi ; sinon l'invite), échelle, bandeau du cadre. m174 (A21) : l'échelle est la puce « Échelle »,
     qui ouvre sa feuille et dit celle du plan affiché (« Auto (1/E) » ou « 1/E » ; sur l'avant-projet qui suit l'échelle du dossier, « comme
     l'état des lieux ») ; le bandeau dit « pour ce plan », dont l'échelle se règle ici */
  function majApercu(){
    var s = S.pp; if (!s || !ppEl) return;
    var q = function(sel){ return ppEl.querySelector(sel); }, ch = s.chev, L = listeApercu(), P = s.P, E0 = s.mode === 'avp' ? P.avp : P.edl, info = '';
    ppEl.querySelectorAll('[data-pp="plan"]').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.v === s.mode)); });
    ppEl.querySelectorAll('[data-pp="zoom"]').forEach(function(b){ b.setAttribute('aria-pressed', String(Math.abs(s.z - Number(b.dataset.v)) < 1e-9)); });
    q('[data-pp="reperes"]').setAttribute('aria-pressed', String(!!s.reperes));
    q('[data-pp="prec"]').disabled = !L.length; q('[data-pp="suiv"]').disabled = !L.length;
    majPasApercu();
    var n = ch ? ch.paires.length : 0, nc = ch ? ch.coupes.length : 0;
    q('.vc-pp-compte').textContent = !ch ? '' : (n >= 2 ? n + ' chevauchements' : n === 1 ? '1 chevauchement' : 'Aucun chevauchement')
      + (nc ? ' · ' + (nc === 1 ? '1 coupé' : nc + ' coupés') + ' par le cadre' : '');
    if (ch && s.iListe >= 0 && L[s.iListe]){
      var e = L[s.iListe];
      info = (s.iListe + 1) + '/' + L.length + ' · ' + (e.length > 1 ? nomApercu(e[0], true) + ' et ' + nomApercu(e[1]) + ' se chevauchent.' : nomApercu(e[0], true) + ' sort du cadre.');
    }
    else if (ch && s.choix >= 0){
      var m = s.rel.marques[s.choix], part = [];
      info = m.k === 'etiq' ? 'Étiquette « ' + texteApercu(s.choix) + ' »' : m.k === 'tx' ? 'Texte « ' + texteApercu(s.choix) + ' »' : 'Bulle' + (m.num != null ? ' ' + m.num : '');
      ch.paires.forEach(function(p){ if (p.a === s.choix) part.push(nomApercu(p.b)); else if (p.b === s.choix) part.push(nomApercu(p.a)); });
      if (part.length) info += ' · chevauche ' + (part.length > 1 ? part.slice(0, -1).join(', ') + ' et ' + part[part.length - 1] : part[0]);
      if (ch.coupes.some(function(x){ return x.i === s.choix; })) info += ' · sort du cadre';
      /* m178 (11.5 a) : une étiquette ou une bulle sans forme est posée d'office près d'un objet hors du cadre, qui la masque en entier
         (« Replacer », « Annuler » ou « Rétablir » l'y a remise ; la marque suivie est choisie sans regarder sa forme) : ni paire ni coupe */
      if ((m.k === 'etiq' || m.k === 'bulle') && !ch.formes[s.choix]) info += ' · hors du cadre, comme son objet';
    }
    else if (ch) info = 'Touchez une étiquette, une bulle ou un texte pour voir ses chevauchements.';
    q('.vc-pp-info').textContent = info;
    var be = q('[data-pp="echelle"]'), aE = s.mode === 'avp', auto = aE ? P.autoAvp : P.autoEdl, herite = aE && !P.avpPropre;
    var te = !E0 ? '' : 'Échelle : ' + (herite ? (auto ? 'Auto (1/' + E0 + '), comme l\'état des lieux' : '1/' + E0 + ' (comme l\'état des lieux)') : auto ? 'Auto (1/' + E0 + ')' : '1/' + E0);
    be.hidden = !E0; if (be.textContent !== te) be.textContent = te;
    var coupe = s.mode === 'avp' ? P.coupeAvp : P.coupeEdl, bd = q('.vc-pp-bandeau');
    bd.hidden = !coupe;
    bd.textContent = coupe ? avisCadre(Object.assign({}, P, {coupeEdl: s.mode === 'edl' && !!P.coupeEdl, coupeAvp: s.mode === 'avp' && !!P.coupeAvp}), 'apercu') : '';
    /* m172 (A7) : la feuille, « Masquées (n) » et « ⋯ » ; m173 : sa place, si un toucher, « ‹ › » ou la fin d'un calcul la demande */
    majFeuille();
    if (s.placer){ var g = s.placer === 'glisser'; s.placer = null; placerFeuille(g); }
    /* m173 : la feuille a pu bouger (placée, ou poussée par le compteur ou le bandeau écrits plus haut) : notée pour sa garde */
    suivreFeuille();
  }
  /* --- feuille de l'aperçu (m172 ; A7) ---
     Voisine de la zone, elle montre un seul contenu à la fois [p] : l'élément touché (étiquette, bulle ou texte : comment il est placé,
     « Replacer », « Affichée » ou « Masquée », sur l'avant-projet « Comme l'état des lieux »), la liste de « Masquées (n) » ou les actions
     de « ⋯ ». Chaque action qui écrit est un pas de l'aperçu (pasApercu), que « Annuler » et « Rétablir » de l'aperçu défont et refont */
  var ETATS_FEUILLE = {main: 'Placée à la main', office: 'Posée d\'office', collecteur: 'Posée d\'office', ecart: 'Placée par « Espacer »'};
  /* focus sur la surcouche, sans défilement (m172 ; A7) */
  function focusApercu(){ if (!ppEl) return; try { ppEl.focus({preventScroll: true}); } catch(e){ ppEl.focus(); } }
  /* élément de la feuille (m172 ; A7), d'après le relevé courant : sa marque de la page 1 d'identité s.feuille.id, sinon (étiquette) sa
     place dans rel.masquees. Rend {sorte : 'etiq', 'tx' ou 'bulle' (ce qui précède le premier « : »), id : l'id de l'élément (pour une
     bulle : la clé de son anomalie), i : le rang de sa marque (-1 sans), mq : sa marque (null sans), masquee : son entrée de rel.masquees
     (null sans), e : l'élément (null pour une bulle)} ; null sans l'une ni l'autre, ou sans feuille d'élément */
  function cibleFeuille(){
    var s = S.pp, f = s && s.feuille; if (!f || f.quoi !== 'elem' || !s.rel) return null;
    var k = f.id.indexOf(':'), sorte = f.id.slice(0, k), cle = f.id.slice(k + 1), i = -1, ms = null, e = null;
    s.rel.marques.forEach(function(mq, j){ if (i < 0 && mq.page === 1 && idApercu(mq) === f.id) i = j; });
    if (i < 0 && sorte === 'etiq') (s.rel.masquees || []).forEach(function(x){ if (!ms && String(x.id) === cle) ms = x; });
    if (i < 0 && !ms) return null;
    var mq = i >= 0 ? s.rel.marques[i] : null, id = mq ? (sorte === 'bulle' ? mq.cle : mq.id) : ms.id;
    if (sorte !== 'bulle') S.doc.el.forEach(function(x){ if (!e && x && x.id === id) e = x; });
    return {sorte: sorte, id: id, i: i, mq: mq, masquee: ms, e: e};
  }
  /* contenu de la feuille (m172 ; A7) d'après s.feuille et le relevé courant, textes par esc : {titre, html} ({'', ''} fermée) ; null pour
     une feuille d'élément qui a perdu son élément. En-tête : le titre, puis « × » ; boutons d'action : des puces .vc-chip. Élément : son
     état (sur l'avant-projet, « · comme l'état des lieux » s'il suit l'état des lieux, heriteAvp) ; « Replacer » (grisé s'il est déjà
     d'office ou à sa place du croquis [p] ; pas pour une étiquette masquée) ; la puce « Affichée » ou « Masquée » (étiquettes) ; sur
     l'avant-projet, « Comme l'état des lieux » (grisé s'il le suit déjà [p] ; jamais pour un « Projet »). Liste : une ligne par entrée
     de vus encore affichée ou masquée [p]. « ⋯ » : « Replacer toutes les étiquettes de ce plan » (grisé sans étiquette imprimée),
     sur l'avant-projet « Reprendre les positions de l'état des lieux » (grisé sans rien à reprendre, aReprendreEdl). m174 (A21) :
     l'échelle du plan affiché (S.pp.P, du dernier calcul) : titre du plan (« Échelle du plan » sans avant-projet), son état
     (« Automatique : 1/E » ou « Choisie : 1/E », « · comme l'état des lieux » pour l'avant-projet qui suit l'échelle du dossier), les
     puces « Auto (1/E) » (E : son échelle automatique) et 1/100 à 1/500, la réglée pressée (reglageEchelle ; « Auto » sans échelle
     choisie), puis sur l'avant-projet « Comme l'état des lieux » (grisé s'il la suit déjà) */
  function htmlFeuille(){
    var s = S.pp, f = s.feuille, avp = s.mode === 'avp', titre = '', corps = '';
    if (!f || !s.rel) return {titre: '', html: ''};
    var puce = function(a, t, dis, v, presse){ return '<button type="button" class="vc-chip" data-pp="' + a + '"' + (v != null ? ' data-v="' + esc(v) + '"' : '')
      + (presse != null ? ' aria-pressed="' + presse + '"' : '') + (dis ? ' disabled' : '') + '>' + esc(t) + '</button>'; };
    var vuEtiq = function(id){ return s.rel.marques.some(function(m){ return m.page === 1 && m.k === 'etiq' && m.id === id; }); };
    if (f.quoi === 'elem'){
      var c = cibleFeuille(), etat, bts = [];
      if (!c) return null;
      if (c.sorte === 'etiq'){ titre = 'Étiquette : ' + (c.mq ? texteApercu(c.i) : coupeApercu(c.masquee.txt)); etat = c.mq ? ETATS_FEUILLE[c.mq.statut] || ETATS_FEUILLE.office : 'Masquée : le PDF ne l\'imprime pas'; }
      else if (c.sorte === 'bulle'){ var ob = coupeApercu(c.mq.obs); titre = 'Bulle' + (c.mq.num != null ? ' ' + c.mq.num : '') + (ob ? ' : ' + ob : ''); etat = ETATS_FEUILLE[c.mq.statut] || ETATS_FEUILLE.office; }
      else { var dp = c.e ? decalPlan(S.doc, c.e, s.mode) : null; titre = 'Texte : ' + texteApercu(c.i); etat = !dp ? 'À sa place du croquis' : dp.ecart ? 'Placé par « Espacer »' : 'Déplacé dans l\'aperçu'; }
      var herite = avp && heriteAvp(S.doc, c.sorte === 'bulle' ? 'bulle' : 'lab', c.id);
      if (herite) etat += ' · comme l\'état des lieux';
      if (!c.masquee) bts.push(puce('replacer', 'Replacer', c.sorte === 'etiq' ? !c.e || !labPlan(S.doc, c.e, s.mode) : c.sorte === 'bulle' ? c.mq.statut === 'office' : !c.e || !decalPlan(S.doc, c.e, s.mode)));
      if (c.sorte === 'etiq') bts.push(puce('onoff', c.mq ? 'Affichée' : 'Masquée', false, c.id, !!c.mq));
      if (avp && !(c.e && seulProjet(c.e))) bts.push(puce('commeEdl', 'Comme l\'état des lieux', herite));
      corps = '<div class="vc-pp-fetat">' + esc(etat) + '</div><div class="vc-chips">' + bts.join('') + '</div>';
    }
    else if (f.quoi === 'masquees'){
      var L = [];
      titre = 'Étiquettes masquées';
      f.vus.forEach(function(x){
        var vu = vuEtiq(x.id), cache = (s.rel.masquees || []).some(function(m){ return m.id === x.id; });
        if (vu || cache) L.push('<div class="vc-pp-fligne"><span>' + esc(coupeApercu(x.txt)) + '</span>' + puce('onoff', vu ? 'Affichée' : 'Masquée', false, x.id, vu) + '</div>');
      });
      corps = L.length ? L.join('') : '<div class="vc-pp-fetat">Aucune étiquette masquée sur ce plan.</div>';
    }
    else if (f.quoi === 'echelle'){
      var P = s.P, auto = avp ? P.autoAvp : P.autoEdl, E0 = avp ? P.avp : P.edl, eAuto = avp ? P.eAutoAvp : P.eAutoEdl, suit = avp && !P.avpPropre, v0 = auto ? 0 : E0;
      titre = !P.avp ? 'Échelle du plan' : avp ? 'Échelle du plan d\'avant-projet' : 'Échelle du plan de l\'état des lieux';
      corps = '<div class="vc-pp-fetat">' + esc((auto ? 'Automatique : 1/' : 'Choisie : 1/') + E0 + (suit ? ' · comme l\'état des lieux' : '')) + '</div><div class="vc-chips">'
        + [0, 100, 150, 200, 250, 500].map(function(v){ return puce('echelleV', v ? '1/' + v : 'Auto (1/' + eAuto + ')', false, v, v === v0); }).join('')
        + (avp ? puce('echelleEdl', 'Comme l\'état des lieux', suit) : '') + '</div>';
    }
    else {
      titre = 'Plus d\'actions';
      corps = '<div class="vc-chips">' + puce('replacerTout', 'Replacer toutes les étiquettes de ce plan', !s.rel.marques.some(function(m){ return m.page === 1 && m.k === 'etiq'; }))
        + (avp ? puce('reprendreEdl', 'Reprendre les positions de l\'état des lieux', !aReprendreEdl(S.doc)) : '') + '</div>';
    }
    return {titre: titre, html: '<div class="vc-pp-fhaut"><strong class="vc-pp-ftitre">' + esc(titre) + '</strong>'
      + '<button type="button" class="vc-b vc-bt" data-pp="ffermer" aria-label="Fermer la feuille" title="Fermer la feuille">' + ico('fermer') + '</button></div>' + corps};
  }
  /* feuille écrite d'après s.feuille (m172 ; A7 ; appelée à la fin de majApercu), seulement si son HTML change (s.fHtml) ; le focus qui
     était dans la feuille réécrite revient au bouton de mêmes data-pp et data-v, sinon au « × ». Fermée : cachée, vide, sans nom ; une
     feuille d'élément qui a perdu son élément se ferme. Puis « Masquées (n) » (n : les masquées du relevé ; grisé sans masquée, la liste
     fermée [p]), « ⋯ » (jamais grisé [p]) et la puce « Échelle » (m174), avec leur aria-expanded */
  function majFeuille(){
    var s = S.pp; if (!s || !ppEl) return;
    var fe = ppEl.querySelector('.vc-pp-feuille'), r = htmlFeuille();
    if (!r){ fermerFeuille(); return; }
    if (fe && r.html !== s.fHtml){
      var a = document.activeElement, dedans = !!a && a !== fe && fe.contains(a), pp0 = dedans ? a.getAttribute('data-pp') : null, v0 = dedans ? a.getAttribute('data-v') : null;
      s.fHtml = r.html; fe.innerHTML = r.html; fe.hidden = !r.html;
      if (r.html) fe.setAttribute('aria-label', r.titre); else fe.removeAttribute('aria-label');
      if (dedans && r.html){
        var b0 = null;
        Array.prototype.forEach.call(fe.querySelectorAll('button'), function(b){ if (!b0 && !b.disabled && b.getAttribute('data-pp') === pp0 && b.getAttribute('data-v') === v0) b0 = b; });
        (b0 || fe.querySelector('[data-pp="ffermer"]')).focus();
      }
    }
    var f = s.feuille, n = s.rel && s.rel.masquees ? s.rel.masquees.length : 0, bm = ppEl.querySelector('[data-pp="masquees"]'), bp = ppEl.querySelector('[data-pp="plus"]');
    if (bm){
      var liste = !!f && f.quoi === 'masquees', t = 'Masquées (' + n + ')';
      if (bm.textContent !== t) bm.textContent = t;
      bm.setAttribute('aria-expanded', String(liste));
      bm.disabled = !n && !liste;
      if (bm.disabled && document.activeElement === bm) focusApercu();
    }
    if (bp) bp.setAttribute('aria-expanded', String(!!f && f.quoi === 'plus'));
    var be = ppEl.querySelector('[data-pp="echelle"]'); if (be) be.setAttribute('aria-expanded', String(!!f && f.quoi === 'echelle'));
    suivreFeuille();
  }
  /* ferme la feuille (m172 ; A7 : « × », second toucher de « Masquées (n) », de « ⋯ » ou de la puce « Échelle » (m174), toucher dans le
     vide, changement de plan, Échap par fermerNiveau, « ⋯ » avant son dialogue) ; si le focus y était, il va au bouton qui l'a ouverte
     (« Masquées (n) », « ⋯ » ou « Échelle », s'il est actif et visible), sinon à la surcouche [p] */
  function fermerFeuille(){
    var s = S.pp; if (!s || !ppEl) return;
    var fe = ppEl.querySelector('.vc-pp-feuille'), a = document.activeElement, dedans = !!fe && !!a && fe.contains(a), q = s.feuille && s.feuille.quoi;
    s.feuille = null; majFeuille();
    if (!dedans) return;
    var b = q === 'masquees' || q === 'plus' || q === 'echelle' ? ppEl.querySelector('[data-pp="' + q + '"]') : null;
    if (b && !b.disabled && b.offsetParent !== null) b.focus(); else focusApercu();
  }
  /* place de la feuille (m173 ; A7, A8 ; M5 de la relecture de m172) [p] : celle d'un élément dont la marque est en page 1 prend un coin de
     la zone qui laisse voir l'élément (sa boîte : celle de l'entrée parcourue qui le contient, sinon la sienne), le premier libre dans
     l'ordre de placeFeuille : en haut du côté opposé à l'élément (le côté de m172 : à gauche, classe gauche, quand la marque est dans la
     moitié droite de la zone), en haut de l'autre côté, puis en bas (classe bas). Si aucun ne l'est et que glisser le permet, hors de
     « Page » (z = 1) et de tout geste (doigts posés, molette), la vue glisse juste assez pour écarter l'élément d'un coin, le centre de la
     zone restant sur la page ; sinon, la feuille prend le coin qui le couvre le moins. Sans zone mesurée ou sans relevé, rien ne change ;
     sans marque (étiquette masquée), seule la zone est remesurée ; sans boîte, la feuille est en haut, du côté de m172 ; la liste, « ⋯ »
     et l'échelle (m174) sont en haut à droite. Appelée par majApercu quand S.pp.placer le demande (toucher : sans glisser, pour qu'un
     double toucher reste sur place ; « ‹ › » et fin d'un calcul : en glissant), à l'ouverture de la liste, de « ⋯ » ou de l'échelle, et
     par redimApercu ; jamais pendant un geste ni au zoom */
  function placerFeuille(glisser){
    var s = S.pp, f = s && s.feuille, fe = ppEl && ppEl.querySelector('.vc-pp-feuille'); if (!f || !fe) return;
    if (f.quoi !== 'elem'){ fe.classList.remove('gauche'); fe.classList.remove('bas'); return; }
    if (!ppZone || !s.rel || !s.chev) return;
    /* M1 de la relecture de m173 : le compteur que majApercu vient d'écrire (barres à plusieurs lignes) ou le bandeau qu'il montre ou cache
       peut changer la hauteur de la zone sans passer par redimApercu : la zone est remesurée avant le choix du coin (mesurerApercu peut
       vider les canevas : l'appelant rend ensuite) */
    mesurerApercu();
    var mq = null, i = -1; s.rel.marques.forEach(function(m, j){ if (!mq && m.page === 1 && idApercu(m) === f.id){ mq = m; i = j; } });
    if (!mq || mq.cx == null) return;
    var g0 = s.ox + mq.cx * s.k > ppZone.w / 2, e = s.iListe >= 0 ? listeApercu()[s.iListe] : null, X = bornesApercu(e && e.indexOf(i) >= 0 ? e : [i]);
    if (!X){ fe.classList[g0 ? 'add' : 'remove']('gauche'); fe.classList.remove('bas'); return; }
    var b = {x0: s.ox + X[0] * s.k, y0: s.oy + X[1] * s.k, x1: s.ox + X[2] * s.k, y1: s.oy + X[3] * s.k}, rf = fe.getBoundingClientRect();
    var lim = glisser && s.z > 1 && !ppGeste && !ppTMolette && !Object.keys(ppPtr).length
      ? {dx0: ppZone.w / 2 - s.ox - PP_W * s.k, dx1: ppZone.w / 2 - s.ox, dy0: ppZone.h / 2 - s.oy - PP_H * s.k, dy1: ppZone.h / 2 - s.oy} : null;
    var r = placeFeuille(b, ppZone.w, ppZone.h, rf.width, rf.height, g0, lim);
    fe.classList[r.gauche ? 'add' : 'remove']('gauche'); fe.classList[r.bas ? 'add' : 'remove']('bas');
    /* la vue glissée : le toucher suivant est un premier toucher (la vue n'est plus celle du précédent) */
    if (r.dx || r.dy){ s.ox += r.dx; s.oy += r.dy; bornerApercu(); ppTap = null; }
  }
  /* « Masquées (n) » et « ⋯ » (m172 ; A7), la puce « Échelle » (m174 ; A21) : un toucher ouvre la liste des étiquettes masquées (vus : une
     copie de rel.masquees), les actions de « ⋯ » ou l'échelle du plan affiché, à la place de ce que montrait la feuille, le focus sur son
     « × » [p] ; un second toucher la ferme */
  function basculerFeuille(q){
    var s = S.pp;
    if (s.feuille && s.feuille.quoi === q){ fermerFeuille(); return; }
    s.feuille = q === 'plus' ? {quoi: 'plus'} : q === 'echelle' ? {quoi: 'echelle'} : {quoi: 'masquees', vus: (s.rel.masquees || []).map(function(x){ return {id: x.id, txt: x.txt}; })};
    /* m173 : la liste et « ⋯ » en haut à droite (classes gauche et bas ôtées) ; m174 : l'échelle aussi */
    majFeuille(); placerFeuille(false); suivreFeuille();
    var x = ppEl.querySelector('.vc-pp-feuille [data-pp="ffermer"]'); if (x) x.focus();
  }
  /* un pas de l'aperçu (m172 ; A7, A19) pour une action de la feuille ou de « ⋯ », comme un lâcher : etat, l'état du croquis d'avant
     l'action (etatCourant). Sans changement : false, aucun pas. Sinon : un pas d'annulation du croquis (l'état d'avant, instantane),
     noté sur la pile de l'aperçu (la plus ancienne ôtée si S.undo l'a perdue ; plus rien à rétablir) ; le croquis prend le changement
     (sa fiche gardée), puis le plan est recalculé, la marque suivie (suivre : son identité, idApercu ; undefined : aucune) ; true */
  function pasApercu(etat, suivre){
    var s = S.pp;
    if (etatCourant() === etat) return false;
    instantane(etat);
    s.pileU.push(etat); if (s.pileU.length > S.undo.length) s.pileU.shift();
    s.pileR = []; s.pas = s.pileU.length; s.redo = s.pileR.length;
    changement({garderPanneau: true});
    calculerApercu({suivre: suivre});
    return true;
  }
  /* toast du gel (m172 ; A7, A13) : sur l'état des lieux d'un dossier à projet, la première action de la feuille qui écrit le dit, si le
     lâcher ne l'a pas déjà dit à cette ouverture (avisGel) ; fait : « Masquée », « Affichée », « Replacée », « Replacé » ou « Échelle
     changée » (m174) ; sien : « la sienne » ou « le sien » */
  function avisFeuille(fait, sien){
    var s = S.pp; if (!s || s.mode !== 'edl' || s.avisGel || !aProjet(S.doc)) return;
    s.avisGel = true;
    toast(fait + ' sur le plan de l\'état des lieux ; le plan d\'avant-projet garde ' + sien + '.');
  }
  /* actions de la feuille (m172 ; A7) sur l'élément de la feuille, ou sur celui de data-v pour la puce d'une ligne de la liste, d'après le
     relevé courant ; chacune est un seul pas de l'aperçu (pasApercu). « Replacer » : l'étiquette reposée d'office (replacerEtiquettes),
     la bulle posée d'office, le texte remis à son point du croquis ; sans effet, un toast [p]. La puce : « Affichée » masque
     l'étiquette ; « Masquée » l'affiche, posée d'office puis placée (replacerEtiquettes) ; rien pour un élément absent, un texte ou un
     membre d'une étiquette commune (comme dans la fiche). « Comme l'état des lieux » (avant-projet, jamais pour un « Projet ») ôte la
     valeur propre. La puce et « Comme l'état des lieux » sans effet : rien */
  function agirFeuille(a, b){
    var s = S.pp, etat = etatCourant(), c, e = null;
    if (a === 'onoff'){
      var v = b.getAttribute('data-v');
      S.doc.el.forEach(function(x){ if (!e && x && String(x.id) === v) e = x; });
      if (!e || e.k === 'tx' || porteurEtiq(e, analyser(S.doc, s.mode))) return;
      var vu = s.rel.marques.some(function(m){ return m.page === 1 && m.k === 'etiq' && m.id === e.id; });
      if (vu) ecrirePos(S.doc, s.mode, 'lab', e.id, {off: true});
      else if (ecrirePos(S.doc, s.mode, 'lab', e.id, {auto: true})) replacerEtiquettes(S.doc, s.mode, [e.id]);
      if (pasApercu(etat, s.feuille && s.feuille.quoi === 'elem' ? s.feuille.id : 'etiq:' + e.id)) avisFeuille(vu ? 'Masquée' : 'Affichée', 'la sienne');
      return;
    }
    c = cibleFeuille(); if (!c) return;
    if (a === 'replacer'){
      if (c.masquee) return;
      if (c.sorte === 'etiq') replacerEtiquettes(S.doc, s.mode, [c.id]);
      else ecrirePos(S.doc, s.mode, c.sorte === 'bulle' ? 'bulle' : 'lab', c.id, {auto: true});
      if (pasApercu(etat, s.feuille.id)) avisFeuille(c.sorte === 'tx' ? 'Replacé' : 'Replacée', c.sorte === 'tx' ? 'le sien' : 'la sienne');
      else toast(c.sorte === 'etiq' ? 'L\'étiquette est déjà à sa place d\'office.' : c.sorte === 'bulle' ? 'La bulle est déjà posée d\'office.' : 'Le texte est déjà à sa place du croquis.');
      return;
    }
    if (a === 'commeEdl' && s.mode === 'avp' && !(c.e && seulProjet(c.e))){
      ecrirePos(S.doc, 'avp', c.sorte === 'bulle' ? 'bulle' : 'lab', c.id, null);
      pasApercu(etat, s.feuille.id);
    }
  }
  /* actions de la feuille de l'échelle (m174 ; A21, A12, A19), chacune un seul pas de l'aperçu (pasApercu). Une puce (data-v : 0 pour
     « Auto », sinon l'échelle) règle celle du plan affiché, rien si c'est déjà la réglée (reglageEchelle ; un avant-projet qui suit
     l'échelle du dossier ne prend donc pas d'échelle propre égale [p]) : sur l'état des lieux, l'échelle du dossier (celle des Réglages du
     croquis) ; dans un dossier à projet, l'avant-projet gelé garde la sienne (gelerAvp par ecrirePos ; le toast du gel une fois par
     ouverture, avisFeuille) ; sur l'avant-projet, son échelle propre (doc.plans.avp.echelle). « Comme l'état des lieux » (avant-projet)
     ôte l'échelle propre ; rien sans elle. Toutes les marques bougent : aucune n'est suivie, la feuille reste ouverte */
  function agirEchelle(a, b){
    var s = S.pp, avp = s.mode === 'avp', etat = etatCourant();
    if (a === 'echelleEdl'){ if (avp && ecrirePos(S.doc, 'avp', 'echelle', null, null)) pasApercu(etat, undefined); return; }
    var v = parseInt(b.getAttribute('data-v'), 10) || 0;
    if (reglageEchelle(S.doc, s.mode) === v) return;
    if (ecrirePos(S.doc, s.mode, 'echelle', null, v) && pasApercu(etat, undefined)) avisFeuille('Échelle changée', 'la sienne');
  }
  /* actions de « ⋯ » (m172 ; A7), chacune après sa confirmation : la feuille se ferme, puis le dialogue ; sa réponse ou son abandon rend
     le focus à « ⋯ » si l'aperçu est le même ; rien n'est fait si l'aperçu a changé, pendant un calcul ou un déplacement. Un seul pas de
     l'aperçu (pasApercu, sans marque suivie). « Replacer toutes les étiquettes de ce plan » : celles imprimées sur la page 1 (marques
     'etiq') reposées d'office (replacerEtiquettes), un toast à chaque fois (sur l'état des lieux d'un dossier à projet, il dit le gel :
     avisGel posé) ; sans effet, un autre toast [p]. « Reprendre les positions de l'état des lieux » (avant-projet) : reprendreEdl */
  function demanderPlus(a){
    var s = S.pp, tout = a === 'replacerTout';
    if (!tout && s.mode !== 'avp') return;
    fermerFeuille();
    var rendre = function(){ if (S.pp === s && ppEl){ var bp = ppEl.querySelector('[data-pp="plus"]'); if (bp) bp.focus(); } };
    demander(tout ? 'Replacer toutes les étiquettes de ce plan ?' : 'Reprendre les positions de l\'état des lieux ?', '', function(){
      rendre();
      if (S.pp !== s || s.calcul || !s.rel || (ppGeste && ppGeste.type === 'deplacer')) return;
      var etat = etatCourant();
      if (!tout){ reprendreEdl(S.doc); if (pasApercu(etat, undefined)) toast('Positions de l\'état des lieux reprises sur le plan d\'avant-projet.'); return; }
      replacerEtiquettes(S.doc, s.mode, s.rel.marques.filter(function(m){ return m.page === 1 && m.k === 'etiq'; }).map(function(m){ return m.id; }));
      if (!pasApercu(etat, undefined)){ toast('Les étiquettes de ce plan sont déjà à leur place d\'office.'); return; }
      if (s.mode === 'avp') toast('Étiquettes replacées sur le plan d\'avant-projet.');
      else if (aProjet(S.doc)){ s.avisGel = true; toast('Étiquettes replacées sur le plan de l\'état des lieux ; le plan d\'avant-projet garde les siennes.'); }
      else toast('Étiquettes replacées sur ce plan.');
    }, {confirmer: true, ok: tout ? 'Replacer' : 'Reprendre', annulerFn: rendre,
      texte: tout ? 'Les étiquettes imprimées sur ce plan sont reposées d\'office, celles placées à la main comprises ; les masquées, les textes et les bulles ne bougent pas. « Annuler » de l\'aperçu le défait.'
        : 'Les étiquettes, les textes et les bulles du plan d\'avant-projet reprennent leur place de l\'état des lieux (les éléments au statut « Projet » gardent la leur) ; l\'échelle ne change pas. « Annuler » de l\'aperçu le défait.'});
  }
  /* « › » et « ‹ » (A6, A17) : entrée suivante ou précédente de la liste (ordre de lecture), en boucle (depuis aucune : la première ou la
     dernière). Quel que soit le zoom d'avant, la vue passe à « × 2 », centrée sur le point qui range l'entrée (le centre de la boîte de ses
     formes), aux bornes d'A8 près : la vue ne quitte pas la page, si bien qu'un élément qui en sort est montré au bord de la page, pas au
     centre de la zone ; son déplaçable est choisi ; le toucher suivant est un premier toucher (ppTap effacé). m172 (A7) : une feuille
     d'élément suit le choix */
  function parcourirApercu(dir){
    var s = S.pp, L = listeApercu(); if (!L.length) return;
    s.iListe = s.iListe < 0 ? (dir > 0 ? 0 : L.length - 1) : (s.iListe + dir + L.length) % L.length;
    var e = L[s.iListe], b = bornesApercu(e);
    s.choix = e[0]; ppTap = null;
    if (!ppZone || !b){ if (ppZone) zoomerApercu(2, ppZone.w / 2, ppZone.h / 2); else s.z = 2; }
    else { s.z = 2; s.k = ppZone.kP * 2; s.ox = ppZone.w / 2 - (b[0] + b[2]) / 2 * s.k; s.oy = ppZone.h / 2 - (b[1] + b[3]) / 2 * s.k; bornerApercu(); }
    /* m172 (A7) [p] : une feuille d'élément suit le choix (étiquette, texte ou bulle), sinon elle se ferme ; la liste et « ⋯ » restent
       ouvertes, comme l'échelle (m174) ; le parcours n'ouvre jamais la feuille */
    if (s.feuille && s.feuille.quoi === 'elem'){
      var mq = s.rel.marques[s.choix];
      /* m173 : placée par majApercu, la vue pouvant glisser si la feuille couvre l'entrée dans tous les coins */
      if (mq && (mq.k === 'etiq' || mq.k === 'tx' || mq.k === 'bulle')){ s.feuille.id = idApercu(mq); s.placer = 'glisser'; } else fermerFeuille();
    }
    majApercu(); rendreApercu();
  }
  /* Tab et Maj+Tab dans l'aperçu (A6) : le focus fait le tour des boutons actifs de la surcouche, sans passer sur l'éditeur caché dessous
     ni sortir vers l'hôte (aussi sur les tablettes qui ne connaissent pas inert) */
  function tabApercu(ev){
    var bs = Array.prototype.filter.call(ppEl.querySelectorAll('button'), function(b){ return !b.disabled && b.offsetParent !== null; });
    var n = bs.length, i = bs.indexOf(document.activeElement);
    ev.preventDefault();
    if (n) bs[i < 0 ? (ev.shiftKey ? n - 1 : 0) : (i + (ev.shiftKey ? n - 1 : 1)) % n].focus();
  }
  /* garde de la feuille (m173 : C1 de sa relecture, puis un appui commencé pendant un calcul, relevé par sa contre-vérification) : la
     feuille s'ouvre, change ou bouge sous un doigt ou un pointeur qui ne la visait pas. Le toucher qui choisit un élément l'ouvre avant que
     le navigateur n'envoie son clic, au point du doigt ; la fin d'un calcul la déplace sous un appui commencé pendant lui, ou fait pendant
     un écran figé et traité ensuite. Un appui (appuiFeuille, au pointerdown) ne peut presser un bouton de la feuille que s'il commence sur
     elle, après qu'elle s'est placée (ppPlace ; ev.timeStamp, l'heure de l'appui, est dans la base de performance.now() [p]), et s'il n'est
     pas le second appui d'un double toucher ou d'un double clic : moins de 600 ms après la fin du traitement du relâcher d'un toucher ou
     d'un clic de la zone (rendu compris, qui peut être long sur une tablette ; les 380 ms du double toucher d'A8 et la durée du second
     appui, comme S.gardeFiche dans l'éditeur), à moins de 24 px de lui (le rayon du double toucher d'A8 : plus loin, c'est un autre
     toucher). Le clic d'un appui refusé, ou commencé avant que la feuille ne se place, est écarté (refusFeuille), et son mousedown n'a pas
     d'effet par défaut (ni focus ni sélection) ; un message le dit quand l'appui était sur la feuille (sinon, c'est le clic du toucher qui
     l'a ouverte, ou celui d'un appui commencé dans la zone). Le clavier et les évènements programmés ne sont jamais filtrés. Limite [p] :
     un appui fait sur un écran qui n'a pas encore été repeint compte comme fait après le changement */
  function tempsApercu(){ return global.performance && global.performance.now ? global.performance.now() : Date.now(); }
  /* la feuille vient de se placer : ppPlace, maintenant, puis à la fin du traitement en cours (rendu compris : une microtâche) */
  function marquerFeuille(){
    ppPlace = tempsApercu(); var el = ppEl;
    Promise.resolve().then(function(){ if (ppEl === el) ppPlace = tempsApercu(); });
  }
  /* place de la feuille dans la fenêtre (son rectangle, au demi-pixel près) et son HTML, notés : un changement la marque (marquerFeuille).
     Appelée après chaque écriture ou placement de la feuille, et après ce qui peut la déplacer (compteur, bandeau, taille de la fenêtre) */
  function suivreFeuille(){
    var s = S.pp, fe = ppEl && ppEl.querySelector('.vc-pp-feuille'); if (!s || !fe) return;
    var r = fe.hidden ? null : fe.getBoundingClientRect();
    var v = r ? [r.left, r.top, r.right, r.bottom].map(function(x){ return Math.round(x * 2); }).join(',') + '|' + s.fHtml : '';
    if (v !== ppVueFeuille){ ppVueFeuille = v; marquerFeuille(); }
  }
  function appuiFeuille(ev){
    var fe = ppEl && ppEl.querySelector('.vc-pp-feuille'), r = ppRelache, sur = !!fe && fe.contains(ev.target);
    var second = !!r && ev.timeStamp - r.t < 600 && Math.hypot(ev.clientX - r.x, ev.clientY - r.y) < 24;
    ppAppui = {t: ev.timeStamp, sur: sur, ok: sur && ev.timeStamp >= ppPlace && !second, souris: ev.pointerType === 'mouse'};
    if (ev.isTrusted && sur && !ppAppui.ok) ev.preventDefault();
  }
  /* mousedown ou clic de l'utilisateur sur la feuille, après l'appui a : refusé si l'appui l'est, ou s'il a commencé avant que la feuille ne
     se place */
  function refusFeuille(ev, a){
    var fe = ppEl && ppEl.querySelector('.vc-pp-feuille');
    return !!ev.isTrusted && !!fe && fe.contains(ev.target) && !!a && (!a.ok || a.t < ppPlace);
  }
  /* boutons (A6) ; pendant le calcul, ou pendant un déplacement (m170), seul « Fermer » agit ; m172 (A7) : aussi ceux de la feuille,
     « Masquées (n) » et « ⋯ » ; m174 (A21) : la puce « Échelle » */
  function clicApercu(ev){
    /* m173 : le clic d'un appui refusé est écarté (garde de la feuille) ; tout clic de l'utilisateur oublie l'appui */
    var ap = ev.isTrusted ? ppAppui : null; if (ev.isTrusted) ppAppui = null;
    if (refusFeuille(ev, ap)){
      ev.preventDefault();
      if (ap.sur) toast(ap.souris ? 'La feuille vient de se placer sous le pointeur : cliquez de nouveau pour vous en servir.' : 'La feuille vient de se placer sous le doigt : touchez-la de nouveau pour vous en servir.', 3500);
      return;
    }
    var b = ev.target.closest ? ev.target.closest('[data-pp]') : null, s = S.pp; if (!b || !s || !ppEl || !ppEl.contains(b)) return;
    var a = b.dataset.pp;
    if (a === 'fermer'){ garderFermer(b); fermerApercu(); return; }
    if (s.calcul || !s.rel || (ppGeste && ppGeste.type === 'deplacer')) return;
    /* m181 (A18) : « Espacer » */
    if (a === 'espacer'){ espacerApercu(); return; }
    /* m170 (A19) : « Annuler » et « Rétablir » des déplacements de l'aperçu */
    if (a === 'annuler'){ annulerApercu(); return; }
    if (a === 'refaire'){ retablirApercu(); return; }
    /* m172 (A7) : changer de plan ferme la feuille [p] */
    if (a === 'plan'){ if (b.dataset.v !== s.mode){ s.mode = b.dataset.v === 'avp' ? 'avp' : 'edl'; s.z = 1; s.choix = -1; s.iListe = -1; fermerFeuille(); bornerApercu(); calculerApercu(); } return; }
    /* m172 (A7) : la feuille, « Masquées (n) » et « ⋯ » ; m174 (A21) : la puce « Échelle » et les puces de sa feuille */
    if (a === 'masquees' || a === 'plus' || a === 'echelle'){ basculerFeuille(a); return; }
    if (a === 'ffermer'){ fermerFeuille(); return; }
    if (a === 'replacer' || a === 'onoff' || a === 'commeEdl'){ agirFeuille(a, b); return; }
    if (a === 'echelleV' || a === 'echelleEdl'){ agirEchelle(a, b); return; }
    if (a === 'replacerTout' || a === 'reprendreEdl'){ demanderPlus(a); return; }
    if (a === 'prec' || a === 'suiv'){ parcourirApercu(a === 'suiv' ? 1 : -1); return; }
    if (a === 'pdf'){ sortie(s.mode === 'avp' ? 'pdfAvp' : 'pdfEdl'); return; }
    if (a === 'zoom'){ var z = Number(b.dataset.v); if (z === 1){ s.z = 1; bornerApercu(); } else zoomerApercu(z, ppZone.w / 2, ppZone.h / 2); majApercu(); rendreApercu(); return; }
    if (a === 'reperes'){ s.reperes = !s.reperes; majApercu(); rendreApercu(); }
  }
  /* garde de « Fermer » (A6) : il est au-dessus du bouton « Retour » ; pendant 400 ms après son toucher, un appui à moins de 48 px de lui
     est avalé, avec son relâcher et son clic (1 s au plus) ; un appui plus tardif ou plus loin lève la garde. Le clavier n'est pas filtré */
  function garderFermer(b){
    var r = b.getBoundingClientRect();
    ppGarde = {t: Date.now(), x: r.left + r.width / 2, y: r.top + r.height / 2, avale: 0};
    if (ppGardeEcoute) return;
    ppGardeEcoute = true;
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click'].forEach(function(t){ document.addEventListener(t, filtrerGarde, true); });
  }
  function filtrerGarde(ev){
    var g = ppGarde; if (!g) return;
    var t = Date.now();
    if (ev.type === 'pointerdown'){
      if (t - g.t < 400 && Math.hypot(ev.clientX - g.x, ev.clientY - g.y) < 48){ g.avale = t + 1000; ev.stopPropagation(); ev.preventDefault(); }
      else ppGarde = null;
      return;
    }
    if (g.avale && t < g.avale){ ev.stopPropagation(); ev.preventDefault(); if (ev.type === 'click') ppGarde = null; }
    else if (t - g.t > 1500) ppGarde = null;
  }
  /* gestes de la zone (A8) : un doigt, un stylet ou la souris (bouton gauche) déplace la page au-delà du seuil (9 px, 4 px à la souris),
     ou, s'il a pris une étiquette, une bulle ou un texte, cette marque (m170 : commencerDeplacer, bougerDeplacer, lacherApercu) ;
     deux doigts pincent (z de 1 à 8, autour de leur milieu, qui déplace aussi la page) ; un second doigt change le déplacement en pince ;
     lever un doigt de la pince la finit, même s'il en reste deux, et les doigts qui restent ne font rien ; un toucher choisit (un glissé
     ou une pince n'en est pas un : le double toucher repart de zéro). Pendant le geste, transformation CSS ; à la fin, un rendu */
  function posApercu(ev){ var r = ppEl.querySelector('.vc-pp-zone').getBoundingClientRect(); return {x: ev.clientX - r.left, y: ev.clientY - r.top}; }
  function appuiApercu(ev){
    var s = S.pp; if (!s || !ppEl) return;
    if (document.activeElement !== ppEl){ try { ppEl.focus({preventScroll: true}); } catch(e){ ppEl.focus(); } }
    if (s.calcul || !s.rel || !ppZone || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
    ev.preventDefault();
    try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch(e){}
    var p = posApercu(ev);
    ppPtr[ev.pointerId] = {x: p.x, y: p.y};
    var ids = Object.keys(ppPtr), g = ppGeste;
    /* m170 (A8) : prise, le rang de la marque que le geste déplacera s'il passe le seuil : l'élément choisi s'il est sous le point, sinon le
       premier candidat d'un toucher (candidatsApercu) ; -1 sans candidat (le geste déplace alors la page) ; rel, le relevé de la prise */
    if (ids.length === 1){ var C = candidatsApercu(p.x, p.y); ppGeste = {type: 'attente', id: ev.pointerId, x0: p.x, y0: p.y, t0: Date.now(), ox0: s.ox, oy0: s.oy, seuil: ev.pointerType === 'mouse' ? 4 : 9, prise: C.indexOf(s.choix) >= 0 ? s.choix : C.length ? C[0] : -1, rel: s.rel}; return; }
    if (ids.length === 2 && (!g || g.type !== 'pince')){
      /* m170 : un second doigt pendant un déplacement l'abandonne (rien d'écrit), puis la pince commence comme en m168 */
      if (g && g.type === 'deplacer') abandonnerDeplacer();
      var a = ppPtr[ids[0]], b = ppPtr[ids[1]];
      ppGeste = {type: 'pince', ids: ids, d0: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)), m0: {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2}, z0: s.z, k0: s.k, ox0: s.ox, oy0: s.oy};
      ppTap = null;
    }
  }
  function bougerApercu(ev){
    var s = S.pp, q = ppPtr[ev.pointerId], g = ppGeste; if (!s || !q || !g || !ppZone) return;
    var p = posApercu(ev); q.x = p.x; q.y = p.y;
    /* m170 (A8, A15) : au-delà du seuil, la marque prise se déplace ; sans prise, pendant un calcul ou si le relevé a changé depuis l'appui,
       la page, comme en m168 */
    if (g.type === 'attente' && g.id === ev.pointerId){
      if (Math.hypot(p.x - g.x0, p.y - g.y0) < g.seuil) return;
      ppTap = null;
      if (g.prise >= 0 && !s.calcul && s.rel && g.rel === s.rel){ commencerDeplacer(g); bougerDeplacer(g, p); return; }
      g.type = 'glisser';
    }
    if (g.type === 'deplacer' && g.id === ev.pointerId){ bougerDeplacer(g, p); return; }
    if (g.type === 'glisser' && g.id === ev.pointerId){ s.ox = g.ox0 + p.x - g.x0; s.oy = g.oy0 + p.y - g.y0; bornerApercu(); suivreApercu(); return; }
    if (g.type === 'pince'){
      var a = ppPtr[g.ids[0]], b = ppPtr[g.ids[1]]; if (!a || !b) return;
      var x = (g.m0.x - g.ox0) / g.k0, y = (g.m0.y - g.oy0) / g.k0, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      s.z = clamp(g.z0 * Math.hypot(b.x - a.x, b.y - a.y) / g.d0, 1, 8); s.k = ppZone.kP * s.z; s.ox = mx - x * s.k; s.oy = my - y * s.k; bornerApercu(); suivreApercu();
    }
  }
  function leverApercu(ev){
    var s = S.pp, q = ppPtr[ev.pointerId], g = ppGeste; if (!s || !q) return;
    delete ppPtr[ev.pointerId];
    var reste = Object.keys(ppPtr).length;
    if (!g) return;
    /* m173 : le relâcher noté après son traitement (rendu compris), pour la garde de la feuille (appuiFeuille) */
    if (g.type === 'attente' && g.id === ev.pointerId){ ppGeste = null; toucherApercu(g.x0, g.y0, g.t0); ppRelache = {t: tempsApercu(), x: ev.clientX, y: ev.clientY}; return; }
    if (g.type === 'glisser' && g.id === ev.pointerId){ ppGeste = null; majApercu(); rendreApercu(); return; }
    /* m170 (A15) : fin d'un déplacement, la place lâchée écrite (lacherApercu) */
    if (g.type === 'deplacer' && g.id === ev.pointerId){ ppGeste = null; lacherApercu(g); return; }
    /* un doigt de la pince levé la finit, même s'il en reste deux (un troisième doigt levé ne la finit pas) */
    if (g.type === 'pince'){ if (reste < 2 || g.ids.indexOf(String(ev.pointerId)) >= 0){ ppGeste = reste ? {type: 'fini'} : null; majApercu(); rendreApercu(); } return; }
    if (!reste) ppGeste = null;
  }
  /* pointercancel : fin du geste, sans choix */
  function annulerGesteApercu(ev){
    if (!S.pp || !ppPtr[ev.pointerId]) return;
    delete ppPtr[ev.pointerId];
    var g = ppGeste, reste = Object.keys(ppPtr).length;
    ppGeste = reste ? {type: 'fini'} : null;
    if (g && (g.type === 'glisser' || g.type === 'pince')){ majApercu(); rendreApercu(); }
    /* m170 : un déplacement est abandonné, sans rien écrire */
    if (g && g.type === 'deplacer') abandonnerDeplacer();
  }
  /* molette (A8) : z × 1,0018^(-deltaY), autour du pointeur, borné à 1 et 8 ; rendu 150 ms après le dernier cran */
  function moletteApercu(ev){
    ev.preventDefault();
    /* m170 (A8) : pendant un déplacement, la molette est sans effet */
    if (ppGeste && ppGeste.type === 'deplacer') return;
    var s = S.pp; if (!s || s.calcul || !s.rel || !ppZone) return;
    var dy = ev.deltaY * (ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? ppZone.h : 1), p = posApercu(ev);
    zoomerApercu(s.z * Math.pow(1.0018, -dy), p.x, p.y); suivreApercu(); majApercu();
    clearTimeout(ppTMolette); ppTMolette = setTimeout(function(){ ppTMolette = null; if (S.pp === s) rendreApercu(); }, 150);
  }
  /* clé de la vue de l'aperçu (A8), comme cleVue pour le croquis : échelle et coin de la page ; elle change avec un glissé, un zoom ou
     un parcours */
  function cleVueApercu(){ var s = S.pp; return [s.k, s.ox, s.oy].join(','); }
  /* un toucher (A8) : second appui d'un double toucher (moins de 380 ms et de 24 px) dans le vide : z = 2 autour du point (à z = 1), sinon
     z = 1 ; sur un élément, le choix est gardé. Sinon, le premier candidat est choisi ; un toucher plus tardif, à moins de 24 px du
     précédent, prend le candidat qui suit l'élément choisi, en boucle ; sans candidat, le choix et le parcours sont effacés. Deux touchers
     ne sont proches que si la vue n'a pas bougé entre eux (cleVueApercu) */
  function toucherApercu(px, py, t){
    var s = S.pp, prec = ppTap, cle = cleVueApercu(), pres = !!prec && prec.v === cle && Math.hypot(px - prec.x, py - prec.y) < 24, dbl = pres && t - prec.t < 380, C = candidatsApercu(px, py);
    /* après un double toucher, le toucher suivant n'en fait pas un autre, mais compte comme plus tardif s'il est proche (la vue du zoom notée) */
    ppTap = {t: dbl ? -Infinity : t, x: px, y: py, v: cle};
    if (dbl){
      if (C.length) return;
      if (s.z === 1) zoomerApercu(2, px, py); else { s.z = 1; bornerApercu(); }
      ppTap.v = cleVueApercu();
      majApercu(); rendreApercu(); return;
    }
    /* m172 (A7) : un toucher dans le vide ferme la feuille [p] ; celui qui choisit un élément ouvre sa feuille, à la place de la liste ou
       de « ⋯ », sans y porter le focus */
    if (!C.length){ s.choix = -1; s.iListe = -1; if (s.feuille) fermerFeuille(); }
    else { var j = pres && s.choix >= 0 ? C.indexOf(s.choix) : -2; s.choix = j === -2 || j < 0 ? C[0] : C[(j + 1) % C.length]; s.iListe = -1; s.feuille = {quoi: 'elem', id: idApercu(s.rel.marques[s.choix])}; s.placer = 'coin'; }
    /* m173 : la feuille placée par majApercu, sans glisser la vue (le second toucher d'un double toucher tombe sur la même vue) */
    majApercu(); rendreApercu();
  }
  /* candidats d'un toucher (A8) : étiquettes, textes libres et bulles de la page 1 dont la boîte d'encre, élargie autour de son centre à
     44 px CSS au moins de large et de haut, contient le point ; rangés par distance du point à la forme (0 dedans), puis l'indice le plus
     grand d'abord */
  function candidatsApercu(px, py){
    var s = S.pp, M = s.rel.marques, F = s.chev.formes, x = (px - s.ox) / s.k, y = (py - s.oy) / s.k, demi = 22 / s.k, L = [];
    M.forEach(function(m, i){
      if (!F[i] || m.page !== 1 || !(m.k === 'etiq' || m.k === 'tx' || m.k === 'bulle')) return;
      var b = bornesApercu([i]), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
      if (Math.abs(x - cx) > Math.max((b[2] - b[0]) / 2, demi) || Math.abs(y - cy) > Math.max((b[3] - b[1]) / 2, demi)) return;
      var dm = Infinity;
      F[i].forEach(function(f){ dm = Math.min(dm, f.c ? Math.max(0, Math.hypot(x - f.c[0], y - f.c[1]) - f.c[2]) : Math.hypot(Math.max(f.b[0] - x, 0, x - f.b[2]), Math.max(f.b[1] - y, 0, y - f.b[3]))); });
      L.push({i: i, d: dm});
    });
    L.sort(function(a, b){ return a.d - b.d || b.i - a.i; });
    return L.map(function(c){ return c.i; });
  }
  /* identité d'une marque, d'un relevé à l'autre (m170 ; A16, A19) : sa sorte, puis la clé de l'anomalie pour une bulle, l'id de
     l'élément sinon */
  function idApercu(mq){ return mq.k + ':' + (mq.k === 'bulle' ? mq.cle : mq.id); }
  /* .vc-pp-saisie caché, sa translation ôtée (m170, A23) */
  function cacherSaisie(){ var cv = ppEl && ppEl.querySelector('.vc-pp-saisie'); if (!cv) return; cv.hidden = true; cv.style.transform = ''; }
  /* début d'un déplacement (m170 ; A8, A15, A23) : le geste g, un appui qui a passé son seuil sur la marque prise (g.prise), devient
     'deplacer' ; la marque est saisie (s.saisie) : la page est redessinée une fois sans elle, sans son repère ni son contour, puis elle
     seule est peinte sur .vc-pp-saisie, vidé avant et découpé à la page comme dans rendreApercu, qui est montré. Le dernier toucher et le
     clignotement sont oubliés. g.mq : la marque ; g.X, g.Y : sa place en mm de page, que bougerDeplacer suit */
  function commencerDeplacer(g){
    var s = S.pp, mq = s.rel.marques[g.prise];
    g.type = 'deplacer'; g.mq = mq; g.X = mq.cx; g.Y = mq.cy;
    ppTap = null; clearTimeout(ppTFlash); ppTFlash = null; s.flash = null; s.saisie = g.prise;
    rendreApercu();
    var cv = ppEl.querySelector('.vc-pp-saisie'), c = cv.getContext('2d'), d = S.dpr, x0 = s.ox * d, y0 = s.oy * d, W = PP_W * s.k * d, H = PP_H * s.k * d;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, cv.width, cv.height);
    c.save(); c.beginPath(); c.rect(x0, y0, W, H); c.clip();
    try { rejouerPage(c, s.rel.pages[0], {k: s.k * d, x: x0, y: y0, seul: s.saisie}); } finally { c.restore(); }
    cv.style.transform = ''; cv.hidden = false;
  }
  /* pendant un déplacement (m170 ; A8, A15) : .vc-pp-saisie suit le pointeur par une translation CSS (l'écart depuis l'appui, en px CSS)
     et le geste note la place de la marque, en mm de page ; ni la page ni la vue ne bougent (pas de défilement) */
  function bougerDeplacer(g, p){
    var s = S.pp, dx = p.x - g.x0, dy = p.y - g.y0, cv = ppEl.querySelector('.vc-pp-saisie');
    if (cv) cv.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    g.X = g.mq.cx + dx / s.k; g.Y = g.mq.cy + dy / s.k;
  }
  /* lâcher (m170 ; A15, A16, A19) : la place lâchée, ramenée dans le cadre hors des places réservées à l'échelle du plan calculé
     (placeLachee), est écrite sur le plan montré (ecrirePos : 'lab' et l'id pour une étiquette ou un texte, 'bulle' et la clé pour une
     bulle). Refusée, ou sans effet (déjà à la main à cette place) : le déplacement est abandonné, sans aucun pas. Sinon : un pas
     d'annulation du croquis (l'état d'avant, instantane), noté sur la pile de l'aperçu (la plus ancienne ôtée si S.undo l'a perdue ;
     plus rien à rétablir) ; au premier lâcher de l'ouverture sur l'état des lieux d'un dossier à projet, le toast du gel (A13) ; le
     croquis prend le changement (sa fiche gardée), puis le plan est recalculé, la marque suivie et comparée au point lâché.
     .vc-pp-saisie reste translaté jusqu'au rendu qui suit ce calcul */
  function lacherApercu(g){
    var s = S.pp, mq = g.mq, bulle = mq.k === 'bulle', r = placeLachee(mq, g.X, g.Y, s.E), etat = etatCourant();
    if (!ecrirePos(S.doc, s.mode, bulle ? 'bulle' : 'lab', bulle ? mq.cle : mq.id, r.v) || etatCourant() === etat){ abandonnerDeplacer(); return; }
    instantane(etat);
    s.pileU.push(etat); if (s.pileU.length > S.undo.length) s.pileU.shift();
    s.pileR = []; s.pas = s.pileU.length; s.redo = s.pileR.length;
    if (s.mode === 'edl' && aProjet(S.doc) && !s.avisGel){
      s.avisGel = true;
      toast(mq.k === 'tx' ? 'Déplacé sur le plan de l\'état des lieux ; le plan d\'avant-projet garde le sien.' : 'Déplacée sur le plan de l\'état des lieux ; le plan d\'avant-projet garde la sienne.');
    }
    changement({garderPanneau: true});
    calculerApercu({suivre: idApercu(mq), lache: {X: g.X, Y: g.Y}});
  }
  /* abandon d'un déplacement (m170 ; A8) : rien d'écrit, aucun pas ; la marque reparaît à sa place sur la page, .vc-pp-saisie caché.
     L'appelant clôt le geste */
  function abandonnerDeplacer(){ var s = S.pp; if (!s) return; s.saisie = -1; cacherSaisie(); rendreApercu(); }
  /* « Espacer » de l'aperçu (m181 ; A18) : sur le plan montré, les étiquettes qui ne sont pas placées à la main et les bulles sans position
     ou déjà espacées qui chevauchent ou que le cadre coupe sont replacées (espacerPlan, sur le relevé du dernier calcul), puis écrites,
     les éléments posés d'office que le rendu déplacerait figés à leur place (appliquerEspacer, avec le relevé de calculerApercu : même
     plan, même fond, même cache du fond) : un seul pas (pasApercu), qu'un seul « Annuler » défait ; le recalcul fait clignoter les
     éléments déplacés. Toast : messageEspacer, suivi, sur l'état des lieux d'un dossier à projet, au premier pas de l'ouverture qui écrit
     (avisGel, A13), de « Le plan d'avant-projet garde ses places. » [p]. Rien à déplacer : le toast seul, rien d'écrit, aucun pas. Sans
     chevauchement ni coupe (bouton grisé), pendant un calcul ou sans relevé : rien */
  function espacerApercu(){
    var s = S.pp; if (!s || !s.rel || !s.chev || s.calcul) return;
    if (!(s.chev.paires.length + s.chev.coupes.length)) return;
    var mode = s.mode, res = espacerPlan(s.rel, s.E);
    if (!res.deplaces.length){ toast(messageEspacer(res), 4000); return; }
    var etat = etatCourant(), gel = mode === 'edl' && !s.avisGel && aProjet(S.doc), pas = false;
    var relever = function(doc){
      var r = releveurPdf(global.jspdf.jsPDF);
      pdfPlan(copie(doc), S.fond, Object.assign(optsPlan(mode), {cible: r, marque: r.marque, cacheFond: s.cacheFond[mode]}));
      return r;
    };
    /* le pas est fait même si un relevé échoue en route : le dossier a pu changer, « Annuler » le rend */
    try { appliquerEspacer(S.doc, mode, s.rel, s.E, res, relever); }
    finally { pas = pasApercu(etat); }
    if (!pas) return;
    if (gel) s.avisGel = true;
    toast(messageEspacer(res) + (gel ? ' Le plan d\'avant-projet garde ses places.' : ''), gel ? 5000 : 4000);
  }
  /* « Annuler » et « Rétablir » de l'aperçu (m170 ; A6, A19) : actifs s'il y a un déplacement à défaire ou à refaire, hors d'un calcul.
     m181 (A18) : « Espacer », grisé pendant un calcul, sans relevé compté (S.pp.chev) ou sans chevauchement ni coupe (T = 0) ; à T = 0,
     son nom (aria-label et title) le dit ; le texte normal dès que T > 0 */
  function majPasApercu(){
    var s = S.pp; if (!s || !ppEl) return;
    var a = ppEl.querySelector('[data-pp="annuler"]'), b = ppEl.querySelector('[data-pp="refaire"]'), e = ppEl.querySelector('[data-pp="espacer"]');
    if (a) a.disabled = !s.pas || s.calcul;
    if (b) b.disabled = !s.redo || s.calcul;
    if (e){
      var t = s.chev ? s.chev.paires.length + s.chev.coupes.length : 0, lib = s.chev && !t ? 'Aucun chevauchement à espacer' : 'Espacer les étiquettes et les bulles qui se chevauchent';
      e.disabled = !!s.calcul || !s.chev || !t;
      e.setAttribute('aria-label', lib); e.setAttribute('title', lib);
    }
  }
  /* « Annuler » de l'aperçu (m170 ; A6, A19) : défait le dernier déplacement de l'aperçu par « Annuler » du croquis, si le haut de S.undo
     est l'état que l'aperçu y a laissé ; sinon (garde d'identité), la pile de l'aperçu est oubliée et rien n'est défait. L'objet choisi et
     les saisies en cours du croquis sont gardés (garder ; relecture de m170). Le plan est recalculé, l'élément choisi suivi. Rien pendant
     un calcul ou un déplacement */
  function annulerApercu(){
    var s = S.pp; if (!s || s.calcul || (ppGeste && ppGeste.type === 'deplacer')) return;
    if (!s.pas){ toast('Rien à annuler dans l\'aperçu'); return; }
    if (S.undo[S.undo.length - 1] !== s.pileU[s.pileU.length - 1]){ s.pileU = []; s.pileR = []; s.pas = 0; s.redo = 0; toast('Rien à annuler dans l\'aperçu'); majApercu(); return; }
    var mq = s.choix >= 0 && s.rel ? s.rel.marques[s.choix] : null, suite = {suivre: mq ? idApercu(mq) : undefined};
    annuler(true);
    s.pileU.pop(); s.pileR.push(S.redo[S.redo.length - 1]); s.pas = s.pileU.length; s.redo = s.pileR.length;
    calculerApercu(suite);
  }
  /* « Rétablir » de l'aperçu (m170 ; A6, A19) : refait le dernier déplacement défait dans l'aperçu par « Rétablir » du croquis, si le haut
     de S.redo est l'état que l'aperçu y a laissé ; sinon (garde d'identité), la pile de l'aperçu est oubliée et rien n'est refait. L'objet
     choisi et les saisies en cours du croquis sont gardés, comme par « Annuler ». Le plan est recalculé, l'élément choisi suivi. Rien
     pendant un calcul ou un déplacement */
  function retablirApercu(){
    var s = S.pp; if (!s || s.calcul || (ppGeste && ppGeste.type === 'deplacer')) return;
    if (!s.redo){ toast('Rien à rétablir dans l\'aperçu'); return; }
    if (S.redo[S.redo.length - 1] !== s.pileR[s.pileR.length - 1]){ s.pileU = []; s.pileR = []; s.pas = 0; s.redo = 0; toast('Rien à rétablir dans l\'aperçu'); majApercu(); return; }
    var mq = s.choix >= 0 && s.rel ? s.rel.marques[s.choix] : null, suite = {suivre: mq ? idApercu(mq) : undefined};
    refaire(true);
    s.pileR.pop(); s.pileU.push(S.undo[S.undo.length - 1]); s.pas = s.pileU.length; s.redo = s.pileR.length;
    calculerApercu(suite);
  }

  /* ferme le niveau le plus haut : le menu de poignée d'abord (m109 : l'élément reste choisi), ce qui est affiché par-dessus (dialogue,
     palette, panneau), puis les modes, et le tracé en cours en dernier (l'abandonner perd des points) ; faux s'il n'y avait rien : l'hôte
     peut alors fermer l'éditeur. m154 : avant tout, un objet qu'on est en train de tourner au disque reprend son angle (geste annulé,
     comme par un second doigt) ; il reste choisi, sa fiche ouverte. m156 (EL1) : de même pour un appui sur la poignée ou l'anneau qui n'a
     pas encore passé le seuil du glissé (attente) : le geste est clos, sans rien changer (ni angle, ni pas d'annulation, ni « Rétablir ») ;
     le reste du glissé et le lever n'ont plus d'effet ; l'attente d'un autre geste n'est pas close */
  function fermerNiveau(){
    if (S.geste && (S.geste.type === 'glisser' || S.geste.type === 'attente') && S.geste.cible && S.geste.cible.k === 'tourner'){ finirGeste(true); return true; }
    /* m170 : un déplacement dans l'aperçu est abandonné, sans rien écrire ; l'aperçu reste ouvert (un second Échap le ferme) */
    if (S.pp && ppGeste && ppGeste.type === 'deplacer'){ abandonnerDeplacer(); ppGeste = null; return true; }
    if (fermerMenu()) return true;
    /* m144 : le dialogue du dessus (la question d'un nom proche passe avant la fiche courte qu'elle couvre), fermé comme par Échap */
    var ms = R.querySelectorAll('.vc-modal'), m = ms.length ? ms[ms.length - 1] : null; if (m){ if (m.vcFermer) m.vcFermer(); else m.remove(); return true; }
    /* m172 (A7) : la feuille de l'aperçu se ferme avant l'aperçu (un second Échap le ferme) */
    if (S.pp && S.pp.feuille){ fermerFeuille(); return true; }
    if (S.pp){ fermerApercu(); return true; }
    if (S.palette){ fermerPalette(); return true; }
    if (S.accroches){ fermerAccroches(); return true; }
    if (S.sel || S.panneau){ fermerPanneau(); return true; }
    if (S.relier || S.aligner || S.placer || S.cotes || S.reunir){ S.relier = null; S.aligner = null; S.placer = null; S.cotes = null; S.reunir = null; majAide(); redessiner(); return true; }
    if (S.brouillon){ annulerTrace(); return true; }
    return false;
  }

  /* --- ouverture --- */
  function ouvrir(doc, fond, reseau, o){
    o = o || {}; fermerMenu();
    if (o.aides) S.aides = Object.assign({}, AIDES_DEFAUT, o.aides);
    /* destinations ajoutées de la tablette (m128) : celles de l'hôte à chaque ouverture ; sans elles, celles déjà connues de l'éditeur */
    if (o.exutoires) S.exutoires = modelesDe(o.exutoires);
    S.placer = null; S.cotes = null; S.reunir = null; S.noteEtiq = null; R.querySelectorAll('.vc-modal').forEach(function(m0){ m0.remove(); });
    S.doc = doc; S.fond = fond || null; S.reseau = reseau || null; S.undo = []; S.redo = []; S.sel = null; S.brouillon = null; S.panneau = null; S.mode = 'edl'; S.ajoutAnom = null; S.aligner = null;
    S.ptr = {}; S.geste = null; S.apercu = null; S.accrocheVue = null; S.survol = null;
    /* parcelle du dossier (m182) : la référence cadastrale donnée par l'hôte ; repérage, cercle, barre « Où est … ? » et préremplissage oubliés ;
       vue du dossier oubliée (m183) */
    S.cible = o.cible ? {refCad: String(o.cible.refCad == null ? '' : o.cible.refCad)} : null; S.reperage = null; S.repere = null; S.ouEst = null; S.chercheInit = null; S.vueDossier = null; clearTimeout(tRepere);
    /* aperçu du plan fermé (m168) */
    fermerApercu();
    /* palette d'accrochage fermée, appuis avalés oubliés (m111) */
    ptrAvales = {}; fermerAccroches();
    clearTimeout(tToast); R.querySelector('.vc-toast').classList.remove('on');
    doc.el = doc.el || []; doc.decisions = doc.decisions || {}; doc.ordre = doc.ordre || []; doc.anomManu = doc.anomManu || []; doc.gest = doc.gest || {EU: 'D', EP: 'D', UN: 'D'};
    /* croquis d'avant la v1.6.1 : une zone suspecte ne tient aucun tuyau (raccord à sa place si elle en reliait plusieurs) */
    libererZones(doc);
    /* positions propres d'éléments absents ou conteneurs invalides (m169) */
    menagePlans(doc);
    S.vue.rot = doc.rot || 0;
    /* fond trop loin du croquis (sauvegarde altérée) : non affiché, plutôt que des calculs démesurés */
    var loin = [S.fond, S.reseau].filter(function(f){ return f && !decalageFond(f, doc); });
    if (loin.length){ if (loin.indexOf(S.fond) >= 0) S.fond = null; if (loin.indexOf(S.reseau) >= 0) S.reseau = null; setTimeout(function(){ toast('Fond de plan incohérent avec le croquis (trop éloigné) : il n\'est pas affiché.', 6000); }, 0); }
    analyse(); synchroniser(); redim();
    /* vue enregistrée gardée ; croquis vide sur un fond, avec une référence cadastrale : plan cadré sur la parcelle (m182) */
    if (doc.vue && isFinite(doc.vue.s)){ S.vue.cx = doc.vue.cx; S.vue.cy = doc.vue.cy; S.vue.s = doc.vue.s; } else if (S.fond && S.cible && !doc.el.length) reperage(); else ajusterVue();
    choisirOutil({k: 'main'}); majBarre(); majPanneau(); majAides(true); redessiner();
  }
  return {ouvrir: ouvrir, etat: S, redessiner: redessiner, redim: redim, doc: function(){ return S.doc; }, choisirOutil: choisirOutil, toast: toast, enregistrer: enregistrer,
    tap: tap, terminerTrace: function(m){ terminerTrace(m === 'discret' ? m : undefined); }, selectionner: selectionner, ouvrirPanneau: ouvrirPanneau, annuler: function(){ annuler(); }, refaire: function(){ refaire(); }, ajusterVue: ajusterVue, sortie: sortie,
    fermerNiveau: fermerNiveau, optsPlan: optsPlan, ouvrirApercu: ouvrirApercu, fermerApercu: fermerApercu, placerAnomalie: function(id){ if (!INTEG || !recDe(id)) return; fermerPanneau(); choisirOutil({k: 'main'}); S.placer = id; majAide(); }, synchroniser: function(){ if (S.doc){ analyse(); synchroniser(); majBarre(); majPanneau(); redessiner(); } }, liste: function(){ return S.liste; }};
}
VC.editeur = editeur;
function exportJson(doc){ var d = copie(doc); d.exporte = nowISO(); d.app = (VC.signature || 'Croquis de terrain') + ' · croquis ' + VC.version; return d; }
VC.exportJson = exportJson;

/* ---------- Style de l'éditeur (jetons de l'application, valeurs de repli) ---------- */
var CSS = [
'.vc{position:relative;width:100%;height:100%;overflow:hidden;background:#fbfbf8;font-family:Barlow,"Segoe UI",Roboto,Arial,sans-serif;color:var(--ink,#12202A);touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;outline:none}',
'.vc *{box-sizing:border-box}',
'.vc-cv{position:absolute;inset:0;display:block;touch-action:none}',
'.vc-barre{position:absolute;left:0;right:0;top:0;height:58px;display:flex;align-items:center;gap:2px;padding:6px 8px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#C7D1D8);z-index:6}',
'.vc-titre{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15;padding:0 6px}',
'.vc-titre strong{font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.vc-titre span{font-size:13px;color:var(--muted,#5C6C78);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.vc-b{position:relative;min-width:44px;min-height:44px;border:0;background:transparent;color:inherit;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;gap:6px;font:inherit;font-weight:600;font-size:15px;cursor:pointer;padding:0 8px;text-decoration:none}',
'.vc-b:hover{background:var(--surface-2,#F3F6F8)}',
'.vc-b[aria-pressed="true"]{background:var(--brand-soft,#D9ECEB);color:var(--brand,#0F5C63)}',
'.vc-b:disabled{opacity:.35;cursor:default}',
'.vc-b:focus-visible,.vc-o:focus-visible,.vc-chip:focus-visible,.vc-pitem:focus-visible{outline:3px solid var(--brand,#0F5C63);outline-offset:1px}',
'.vc-badge{white-space:nowrap;font-style:normal;background:#D4650A;color:#fff;border-radius:999px;font-size:12px;line-height:18px;padding:0 7px;min-width:20px;text-align:center}',
'.vc-sep{width:1px;height:28px;background:var(--line,#C7D1D8);margin:0 4px}',
'.vc-outils{position:absolute;left:0;top:58px;bottom:0;width:78px;display:flex;flex-direction:column;gap:3px;padding:6px;background:var(--surface,#fff);border-right:1px solid var(--line,#C7D1D8);z-index:5;overflow-y:auto}',
'.vc-o{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:58px;border:0;border-radius:12px;background:transparent;color:inherit;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;padding:4px 2px;flex:none}',
'.vc-o:hover{background:var(--surface-2,#F3F6F8)}',
'.vc-o[aria-pressed="true"],.vc-o.ouvert{background:var(--brand,#0F5C63);color:var(--on-brand,#fff)}',
'.vc-palette{position:absolute;left:84px;top:64px;max-height:calc(100% - 78px);overflow:auto;width:min(440px,calc(100% - 100px));background:var(--surface,#fff);border:1px solid var(--line,#C7D1D8);border-radius:14px;box-shadow:var(--shadow,0 18px 50px -22px rgba(9,18,24,.55));padding:10px;z-index:7;touch-action:pan-y}',
'.vc-palette[hidden],.vc-panneau[hidden],.vc-aide[hidden]{display:none}',
'.vc-palette h3{margin:2px 4px 8px;font-size:15px}',
'.vc-pgrille{display:grid;grid-template-columns:repeat(auto-fill,minmax(124px,1fr));gap:6px}',
'.vc-pitem{display:flex;align-items:center;gap:8px;min-height:56px;padding:6px 8px;border:1px solid var(--line-2,#DEE5EA);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;text-align:left;cursor:pointer;line-height:1.15}',
'.vc-pitem small{display:block;font-weight:500;color:var(--muted,#5C6C78);font-size:12px}',
'.vc-pitem[aria-pressed="true"]{border-color:var(--brand,#0F5C63);background:var(--brand-soft,#D9ECEB)}',
'.vc-pitem svg,.vc-ptx{flex:none;background:#fff;border-radius:8px;color:#222;display:inline-flex}',
'.vc-nav{position:absolute;right:10px;bottom:12px;display:flex;flex-direction:column;gap:6px;z-index:4}',
/* barre de navigation trop haute pour la place (m114, placerBarres) : plusieurs colonnes de même hauteur, lues de haut en bas, la première
   à gauche ; chaque colonne est calée en bas : l'aimant reste en bas à droite, le bouton de la palette juste au-dessus */
'.vc-nav.vc-colonnes{flex-wrap:wrap;justify-content:flex-end;align-content:flex-end}',
'.vc-nav .vc-b{background:var(--surface,#fff);border:1px solid var(--line,#C7D1D8);box-shadow:0 2px 8px rgba(0,0,0,.12)}',
/* palette d'accrochage (m111) : à gauche de la barre de navigation, à hauteur de son bouton, ou juste au-dessus de la barre d'aide
   qu'elle recouperait, et décalée avec les colonnes de la barre de navigation (placerBarres, m114) ; au-dessus du plan et des barres, sous
   le panneau, la palette des outils et le toast */
'.vc-accroches{position:absolute;right:64px;bottom:62px;width:min(300px,calc(100% - 160px));max-height:calc(100% - 140px);overflow:auto;background:var(--surface,#fff);border:1px solid var(--line,#C7D1D8);border-radius:14px;box-shadow:var(--shadow,0 18px 50px -22px rgba(9,18,24,.55));padding:10px;z-index:5;touch-action:pan-y}',
'.vc-accroches[hidden]{display:none}',
'.vc-accroches h3{margin:2px 4px 8px;font-size:15px}',
'.vc-accroches p{margin:8px 4px 2px}',
'.vc-nord svg{transition:transform .2s}',
'.vc-aide{position:absolute;left:90px;right:72px;bottom:12px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;background:var(--surface,#fff);border:1px solid var(--line,#C7D1D8);border-radius:12px;box-shadow:0 6px 18px -10px rgba(0,0,0,.35);z-index:4;font-size:15px;line-height:1.3}',
'.vc-aide>span{flex:1 1 220px}',
'.vc-bt{border:1px solid var(--line,#C7D1D8);background:var(--surface,#fff);padding:0 12px}',
'.vc-prim{background:var(--brand,#0F5C63);color:var(--on-brand,#fff);border-color:var(--brand,#0F5C63)}',
'.vc-prim:hover{background:var(--brand,#0F5C63);filter:brightness(1.1)}',
'.vc-danger{color:var(--danger,#B42318)}',
'.vc-prim.vc-danger{background:var(--danger,#B42318);border-color:var(--danger,#B42318);color:#fff}',
'.vc-panneau{position:absolute;right:0;top:58px;bottom:0;width:min(410px,100%);background:var(--surface,#fff);border-left:1px solid var(--line,#C7D1D8);z-index:6;display:flex;flex-direction:column;box-shadow:-10px 0 28px -18px rgba(0,0,0,.45)}',
'.vc-ptete{display:flex;align-items:center;padding:4px 4px 4px 14px;border-bottom:1px solid var(--line-2,#DEE5EA)}',
'.vc-ptete h2{flex:1;margin:0;font-size:18px}',
'.vc-pcorps{flex:1;overflow-y:auto;padding:10px 14px 28px;-webkit-user-select:text;user-select:text;touch-action:pan-y;font-size:15px}',
'.vc-pcorps h4{margin:16px 0 6px;font-size:15px}',
'.vc-pcorps p{margin:6px 0;line-height:1.35}',
'.vc-muet{color:var(--muted,#5C6C78);font-size:14px}',
'.vc-ftete{display:flex;gap:10px;align-items:center;margin:2px 0 10px}',
'.vc-ftete>svg{flex:none;background:#fff;border-radius:10px;border:1px solid var(--line-2,#DEE5EA)}',
'.vc-ftete strong{display:block;font-size:17px}',
'.vc-etat{display:block;font-size:13.5px;line-height:1.3;margin-top:2px}',
'.vc-etat.ok{color:var(--ok,#21704A)}.vc-etat.ko{color:var(--danger,#B42318);font-weight:600}.vc-etat.att{color:var(--warn,#8A5300)}',
'.vc-champ{margin:10px 0}',
'.vc-lab{font-weight:600;font-size:14px;margin-bottom:5px}',
'.vc-lab small{font-weight:500;color:var(--muted,#5C6C78)}',
'.vc-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
'.vc-chip{min-height:40px;padding:0 12px;border:1px solid var(--line,#C7D1D8);border-radius:999px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14.5px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:4px}',
'.vc-chip small{font-weight:500;color:var(--muted,#5C6C78)}',
'.vc-chip[aria-pressed="true"]{background:var(--brand,#0F5C63);border-color:var(--brand,#0F5C63);color:var(--on-brand,#fff)}',
'.vc-chip.vc-propose{border:2px dashed var(--brand,#0F5C63);padding:0 11px}',
'.vc-chip:disabled{opacity:.35;cursor:default}',
'.vc-val{min-width:54px;text-align:center;font-weight:600}',
'.vc-fixe{margin:2px 0 0;line-height:1.4}',
'.vc-limplan,.vc-limbt{margin-top:6px}',
'.vc-in{width:100%;min-height:42px;margin-top:6px;padding:8px 10px;border:1px solid var(--line,#C7D1D8);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:15px}',
'.vc-in:disabled{opacity:.5;cursor:default}',
'textarea.vc-in{resize:vertical}',
'.vc-sommet{margin:12px 0;padding:10px;border-radius:12px;background:var(--surface-2,#F3F6F8)}',
'.vc-fact{display:flex;gap:8px;margin-top:18px;padding-top:12px;border-top:1px solid var(--line-2,#DEE5EA)}',
'.vc-anom{display:flex;gap:8px;padding:8px;margin:6px 0;border-radius:12px;border:1px solid var(--line-2,#DEE5EA);background:var(--surface,#fff)}',
'.vc-anom.ec{opacity:.6}.vc-anom.arb{border-style:dashed}',
'.vc-anum b{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;border:2px solid #D4650A;color:#D4650A;font-size:15px}',
'.vc-anum b.vide{border-color:var(--line,#C7D1D8);color:var(--muted,#5C6C78)}',
'.vc-acorps{flex:1;min-width:0}',
'.vc-acorps .vc-in{margin:0 0 6px;min-height:38px;font-weight:600;resize:vertical}',
'.vc-acorps .vc-chips+.vc-chips{margin-top:6px}',
'.vc-acorps .vc-preco{font-weight:400}',
'.vc-auto{display:block;color:var(--muted,#5C6C78);font-size:12px;margin-top:4px}',
'.vc-ajout{padding:8px;border-radius:12px;background:var(--surface-2,#F3F6F8);margin:6px 0}',
'.vc-concl{padding:10px 12px;border-radius:12px;background:var(--surface-2,#F3F6F8);margin:10px 0}',
'.vc-concl.ko{background:#fdecea;color:#8c1d13}.vc-concl.ok{background:var(--ok-soft,#DBF0E4)}',
'.vc-ctl{list-style:none;margin:0;padding:0}',
'.vc-ctl button{display:block;width:100%;text-align:left;min-height:42px;margin:4px 0;padding:8px 10px;border:1px solid var(--warn-line,#EBC27A);background:var(--warn-soft,#FFF0D1);color:inherit;border-radius:10px;font:inherit;font-size:14.5px;cursor:pointer}',
'.vc-ctl.info button{border-color:var(--line-2,#DEE5EA);background:var(--surface-2,#F3F6F8)}',
'.vc-tab{width:100%;border-collapse:collapse;font-size:14px;margin:8px 0}',
'.vc-tab th,.vc-tab td{border-bottom:1px solid var(--line-2,#DEE5EA);padding:6px 4px;text-align:left;vertical-align:top}',
'.vc-tab .ko{color:var(--danger,#B42318)}',
'.vc-g{display:inline-block;min-width:26px;padding:0 4px;border-radius:6px;font-size:11.5px;font-weight:700;text-align:center;color:#fff}',
'.vc-g.EU{background:#c20000}.vc-g.EP{background:#00813b}.vc-g.UN{background:#9c0a7c}',
'.vc-ligne{display:flex;gap:8px;align-items:center;margin:4px 0}',
'.vc-cal{display:flex;flex-direction:column;gap:2px;max-height:260px;overflow:auto;margin-top:6px}',
'.vc-cal label{display:flex;gap:8px;align-items:center;min-height:34px;font-size:14px}',
'.vc-cal small{color:var(--muted,#5C6C78)}',
'.vc-res{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}',
'.vc-fichier{margin:8px 0;cursor:pointer}',
'.vc-sorties{display:flex;flex-direction:column;gap:8px;margin-top:10px}',
'.vc-grand{justify-content:flex-start;min-height:62px;text-align:left;padding:8px 12px}',
'.vc-grand span{display:flex;flex-direction:column}',
'.vc-grand small{font-weight:500;color:var(--muted,#5C6C78);font-size:13px}',
'.vc-mode{margin:2px 0 6px}',
'.vc-aides{display:flex;flex-direction:column;gap:6px;margin-top:8px}',
'.vc-aidech{display:flex;flex-direction:column;align-items:flex-start;gap:1px;width:100%;min-height:48px;padding:7px 12px;border:1px solid var(--line,#C7D1D8);border-radius:12px;background:var(--surface,#fff);color:inherit;font:inherit;text-align:left;cursor:pointer}',
'.vc-aidech small{color:var(--muted,#5C6C78);font-size:13px;font-weight:500}',
'.vc-aidech[aria-pressed="true"]{border-color:var(--brand,#0F5C63);background:var(--brand-soft,#D9ECEB)}',
'.vc-aidech[aria-pressed="true"] strong::before{content:"✓ ";color:var(--brand,#0F5C63)}',
'.vc-aimant[aria-pressed="false"]{opacity:.55}',
'.vc-menu{position:absolute;left:0;top:0;z-index:8;display:flex;flex-direction:column;gap:4px;min-width:200px;padding:6px;background:var(--surface,#fff);border:1px solid var(--line,#C7D1D8);border-radius:14px;box-shadow:var(--shadow,0 18px 50px -22px rgba(9,18,24,.55))}',
'.vc-menu[hidden]{display:none}',
'.vc-menu .vc-chip{min-height:44px;justify-content:flex-start;white-space:nowrap}',
/* toast au-dessus des fenêtres de l'éditeur (.vc-modal) : les refus de la fiche courte s'y lisent (m128) */
'.vc-toast{position:absolute;left:50%;top:70px;transform:translate(-50%,-12px);max-width:min(560px,calc(100% - 24px));padding:10px 16px;border-radius:12px;background:#1f2a31;color:#fff;font-size:15px;font-weight:600;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;z-index:11;text-align:center}',
'.vc-toast.on{opacity:1;transform:translate(-50%,0)}',
'.vc-modal{position:absolute;inset:0;background:var(--scrim,rgba(9,18,24,.5));display:flex;align-items:center;justify-content:center;z-index:10;padding:16px;-webkit-user-select:text;user-select:text;touch-action:auto}',
'.vc-mboite{width:min(460px,100%);background:var(--surface,#fff);border-radius:16px;padding:16px;box-shadow:var(--shadow,0 18px 50px -22px rgba(9,18,24,.55))}',
'.vc-mboite h3{margin:0 0 8px;font-size:18px}',
'.vc-mboite input,.vc-mboite textarea{width:100%;min-height:44px;padding:8px 10px;border:1px solid var(--line,#C7D1D8);border-radius:10px;font:inherit;font-size:16px;background:var(--surface,#fff);color:inherit}',
'.vc-mact{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin-top:14px}',
'.vc-mdest .vc-mboite{width:min(520px,100%);max-height:100%;overflow:auto}',
'.vc-mdest .vc-mboite p{margin:8px 0 0;font-size:13.5px;color:var(--muted,#5C6C78)}',
'.vc-bulle-point{position:absolute;left:0;top:0;z-index:8;min-width:44px;min-height:44px;padding:0 16px;border:0;border-radius:999px;background:var(--brand,#0F5C63);color:var(--on-brand,#fff);font:inherit;font-size:16px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;cursor:pointer;box-shadow:var(--shadow,0 18px 50px -22px rgba(9,18,24,.55))}',
'.vc-bulle-point[hidden]{display:none}',
'.vc-bulle-point i{position:absolute;top:100%;left:50%;width:0;height:0;margin-left:-8px;border-left:8px solid transparent;border-right:8px solid transparent;border-top:8px solid var(--brand,#0F5C63)}',
'.vc-bulle-point.vc-dessous i{top:auto;bottom:100%;border-top:0;border-bottom:8px solid var(--brand,#0F5C63)}',
'.vc-avecpanneau .vc-nav{right:420px}',
/* paysage, panneau ouvert : la barre d'aide s'arrête à gauche de la barre de navigation, avec le même écart qu'hors panneau (m114) */
'.vc-avecpanneau .vc-aide{right:482px}',
'.vc-avecpanneau .vc-accroches{right:474px;width:min(300px,calc(100% - 560px))}',
/* aperçu du plan (m168) : surcouche opaque sur tout l'éditeur, au-dessus des barres, du panneau et du menu, sous les dialogues et le
   toast ; une colonne ; les barres passent à la ligne ; « Calcul… » ne paraît qu'après 300 ms de calcul. m172 (A7) : la feuille, posée
   sur un coin de .vc-pp-milieu, à côté de la zone et jamais dedans (la zone garde sa taille) ; elle défile seule */
'.vc-pp{position:absolute;inset:0;z-index:9;display:flex;flex-direction:column;background:var(--surface,#fff);outline:none}',
'.vc-pp-haut,.vc-pp-bas{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 8px;background:var(--surface,#fff)}',
'.vc-pp-haut{min-height:58px;border-bottom:1px solid var(--line,#C7D1D8)}',
'.vc-pp-bas{border-top:1px solid var(--line,#C7D1D8)}',
'.vc-pp-titre{flex:1;min-width:120px;font-size:17px}',
'.vc-pp-parcours{display:inline-flex;align-items:center;gap:6px}',
'.vc-pp-compte{min-width:10em;text-align:center;font-weight:600;font-size:14.5px}',
'.vc-pp-zone{flex:1;min-height:0;min-width:0;position:relative;overflow:hidden;background:#C9D0D5;touch-action:none;-webkit-user-select:none;user-select:none}',
'.vc-pp-cv{position:absolute;left:0;top:0;display:block;transform-origin:0 0}',
/* m170 (A23) : la marque saisie pendant un déplacement, par-dessus la page ; les pointeurs passent au travers, vers la zone */
'.vc-pp-saisie{position:absolute;left:0;top:0;display:block;transform-origin:0 0;pointer-events:none}',
'.vc-pp-saisie[hidden]{display:none}',
'.vc-pp-calcul{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 16px;border-radius:12px;background:#1f2a31;color:#fff;font-weight:600;opacity:0;pointer-events:none}',
'.vc-pp[aria-busy="true"] .vc-pp-calcul{animation:vc-pp-calcul .01s linear .3s both}',
'@keyframes vc-pp-calcul{from{opacity:0}to{opacity:1}}',
'.vc-pp-bandeau{flex:none;padding:8px 12px;background:#FFF4E5;color:#5C3300;font-size:14px;font-weight:600;line-height:1.35;border-top:1px solid #F2C48D}',
'.vc-pp-bandeau[hidden]{display:none}',
/* la ligne d'info garde la hauteur de deux lignes (2 × 1,35 em, plus 12 px de marge intérieure et 1 px de bordure) : la page ne change pas
   d'échelle quand le texte s'allonge ; un texte plus long défile dans la case */
'.vc-pp-info{flex:none;padding:6px 12px;height:calc(2.7em + 13px);overflow-y:auto;font-size:14.5px;line-height:1.35;border-top:1px solid var(--line,#C7D1D8)}',
/* m174 (A21) : la puce « Échelle », au bout de la barre du bas */
'.vc-pp-echelle{margin-left:auto}', '.vc-pp-echelle[hidden]{display:none}',
'.vc-pp .vc-chip{min-height:44px}',
/* m172 (A7) : la zone et la feuille. m173 : la feuille d'un élément dans le coin que choisit placeFeuille (classe gauche pour un coin de
   gauche, classe bas pour un coin du bas) ; sans boîte, en haut, à gauche quand l'élément est dans la moitié droite de la zone (m172) ;
   la liste, « ⋯ » et l'échelle (m174) en haut à droite */
'.vc-pp-milieu{flex:1;min-height:0;position:relative;display:flex}',
'.vc-pp-feuille{position:absolute;top:8px;right:8px;z-index:1;width:min(340px,calc(100% - 16px));max-height:calc(100% - 16px);box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:8px;padding:10px 12px;background:var(--surface,#fff);border:1px solid var(--line,#C7D1D8);border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.18)}',
'.vc-pp-feuille.gauche{right:auto;left:8px}',
'.vc-pp-feuille.bas{top:auto;bottom:8px}',
'.vc-pp-feuille[hidden]{display:none}',
'.vc-pp-fhaut{display:flex;align-items:center;gap:8px}',
'.vc-pp-ftitre{flex:1;min-width:0;font-weight:600;font-size:15.5px;overflow-wrap:anywhere}',
'.vc-pp-fetat{color:var(--muted,#5C6C78);font-size:14px}',
'.vc-pp-fligne{display:flex;align-items:center;gap:8px}',
'.vc-pp-fligne>span{flex:1;min-width:0;overflow-wrap:anywhere}',
'@media (max-width:760px),(orientation:portrait){',
'  .vc-outils{top:auto;left:0;right:0;bottom:0;width:auto;height:70px;flex-direction:row;border-right:0;border-top:1px solid var(--line,#C7D1D8);overflow-x:auto;overflow-y:hidden}',
'  .vc-o{min-width:64px;min-height:56px}',
'  .vc-palette{left:8px;right:8px;width:auto;top:auto;bottom:78px;max-height:52%}',
'  .vc-nav{bottom:82px;flex-direction:column}',
'  .vc-aide{left:8px;right:64px;bottom:80px}',
'  .vc-panneau{top:auto;left:0;right:0;width:auto;height:min(56%,540px);bottom:0;border-left:0;border-top:1px solid var(--line,#C7D1D8);border-radius:16px 16px 0 0;box-shadow:0 -10px 28px -18px rgba(0,0,0,.45)}',
'  .vc-avecpanneau .vc-nav{right:10px;bottom:calc(min(56%,540px) + 10px)}',
'  .vc-avecpanneau .vc-aide{right:64px;bottom:calc(min(56%,540px) + 10px)}',
'  .vc-accroches{bottom:132px;width:min(300px,calc(100% - 72px))}',
/* panneau ouvert (en bas) : la largeur du portrait, pas celle du paysage, et jamais sous la barre du haut */
'  .vc-avecpanneau .vc-accroches{right:64px;bottom:calc(min(56%,540px) + 60px);width:min(300px,calc(100% - 72px));max-height:calc(100% - min(56%,540px) - 126px)}',
'  .vc-bl span{display:none}',
'  .vc-sep{display:none}',
'}',
'@media (max-width:420px){.vc-barre .vc-b{min-width:40px;padding:0 4px}.vc-titre strong{font-size:15px}}'
].join('\n');
function injecterStyle(){
  if (typeof document === 'undefined' || document.getElementById('vc-style')) return;
  var s = document.createElement('style'); s.id = 'vc-style'; s.textContent = CSS; document.head.appendChild(s);
}
VC.injecterStyle = injecterStyle;

/* ---------- PDF : plan A4 paysage (cadre, fond, croquis, nord, échelle, cartouche, légende) et page des tableaux ---------- */
var PDF_TRANS = {'≈': '~', '→': '->', '←': '<-', '↔': '<->', ' ': ' ', ' ': ' ', '−': '-', '‐': '-', '‑': '-', '×': 'x'};
function pdfTxt(s){
  return String(s == null ? '' : s).normalize('NFC').replace(/[≈→←↔  −‐‑]/g, function(c){ return PDF_TRANS[c]; })
    .replace(/[^\n -~ -ÿŒœŠšŸŽž–—‘’“”•…€]/g, function(c){
      var b = c.normalize('NFD').replace(/[̀-ͯ]/g, ''); return /^[ -~ -ÿ]+$/.test(b) ? b : '';
    });
}
VC.pdfTxt = pdfTxt;
function polyPdf(pdf, pts, style, ferme){ if (pts.length < 2) return; var d = []; for (var i = 1; i < pts.length; i++) d.push([pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y]); pdf.lines(d, pts[0].x, pts[0].y, [1, 1], style || 'S', !!ferme); }
function primsPdf(pdf, P, cx, cy, k){
  P.forEach(function(q){
    var st = q.fond && q.trait ? 'FD' : q.fond ? 'F' : 'S';
    if (q.trait){ pdf.setDrawColor(q.trait[0], q.trait[1], q.trait[2]); pdf.setLineWidth(Math.max(.08, (q.ep || .25) * k)); }
    if (q.fond) pdf.setFillColor(q.fond[0], q.fond[1], q.fond[2]);
    if (q.k === 'c') pdf.circle(cx + q.x * k, cy - q.y * k, q.r * k, st);
    else if (q.k === 'p'){ var pts = []; for (var i = 0; i < q.pts.length; i += 2) pts.push({x: cx + q.pts[i] * k, y: cy - q.pts[i + 1] * k}); polyPdf(pdf, pts, st, q.f); }
    else if (q.k === 't' && q.s){ pdf.setFont('helvetica', 'bold'); pdf.setFontSize(q.h * k / .3528); var c = q.coul || [0, 0, 0]; pdf.setTextColor(c[0], c[1], c[2]); var s = pdfTxt(q.s), w = pdf.getTextWidth(s); pdf.text(s, cx + q.x * k - w / 2, cy - q.y * k + q.h * k * .36); }
  });
}
/* Texte centré sur (cx, cy), angle en degrés (sens trigonométrique), halo blanc facultatif */
function textePdf(pdf, s, cx, cy, em, ang, o){
  o = o || {}; s = pdfTxt(s); if (!s) return;
  pdf.setFont('helvetica', o.gras ? 'bold' : o.italique ? 'italic' : 'normal'); pdf.setFontSize(em / .3528);
  var L = s.split('\n'), lh = em * 1.18, a = (ang || 0) * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a);
  L.forEach(function(l, i){
    var w = pdf.getTextWidth(l), off = ((L.length - 1) / 2 - i) * lh, bx = cx + nx * off, by = cy + ny * off;
    var x = bx - ux * w / 2 - nx * em * .36, y = by - uy * w / 2 - ny * em * .36;
    if (o.halo){ pdf.setDrawColor(255, 255, 255); pdf.setLineWidth(em * .28); pdf.text(l, x, y, {angle: ang || 0, renderingMode: 'stroke'}); }
    var c = o.coul || [0, 0, 0]; pdf.setTextColor(c[0], c[1], c[2]);
    pdf.text(l, x, y, {angle: ang || 0});
  });
}
function lisible(deg){ deg = deg % 360; if (deg > 180) deg -= 360; else if (deg <= -180) deg += 360; if (deg > 90.5) deg -= 180; else if (deg < -90.5) deg += 180; return deg; }
function couleurTexte(e, an){
  if (e.k === 'ln') return resLigne(e, an);
  var ty = T[e.t] || {};
  if (e.p && e.p.st === 'projet') return 'PRJ';
  if (ty.role === 'source') return ty.nat; if (ty.role === 'note') return 'ANN'; if (ty.exu) return 'EP';
  return (an && an.resPt[e.id]) || 'INC';
}
function hexRgb(h){ h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
/* Escalier sur le papier (G : VCroquis.geo.escalier, ou null : rien), en gris du complément ; papier : point du croquis vers le papier (mm) ;
   m : mètres par mm de papier. Marches omises sous 1 mm ; contour et flèche toujours. */
function escalierPdf(pdf, G, papier, m){
  if (!G) return;
  var pp = function(q){ return papier(q.x, q.y); }, g = RES.LIM.rgb, F = G.fleche.map(pp), P = G.pointe.map(pp);
  pdf.setDrawColor(g[0], g[1], g[2]); pdf.setLineWidth(.25); pdf.setLineDashPattern([], 0);
  polyPdf(pdf, G.contour.map(pp), 'S', true);
  if (G.pas / m >= 1) G.marches.forEach(function(s){ var a = pp(s[0]), b = pp(s[1]); pdf.line(a.x, a.y, b.x, b.y); });
  pdf.line(F[0].x, F[0].y, F[1].x, F[1].y); polyPdf(pdf, [P[0], F[1], P[1]], 'S', false);
}
/* boîte w × h centrée en (cx, cy), ramenée dans le cadre F du plan PDF (1 mm de marge) et hors des zones réservées (rose du nord, échelle
   graphique) : sortie de pdfPlan pour l'aperçu du plan, qui l'appellera au lâcher (A15 ; m169), corps tel quel */
function dansCadrePage(F, reserve, cx, cy, w, h){
  var x0 = F.x + 1 + w / 2, x1 = F.x + F.w - 1 - w / 2, y0 = F.y + 1 + h / 2, y1 = F.y + F.h - 1 - h / 2;
  if (x0 <= x1) cx = Math.min(Math.max(cx, x0), x1); if (y0 <= y1) cy = Math.min(Math.max(cy, y0), y1);
  reserve.forEach(function(z){
    if (cx + w / 2 <= z[0] || cx - w / 2 >= z[2] || cy + h / 2 <= z[1] || cy - h / 2 >= z[3]) return;
    var c = [{x: z[0] - .5 - w / 2, y: cy}, {x: z[2] + .5 + w / 2, y: cy}, {x: cx, y: z[1] - .5 - h / 2}, {x: cx, y: z[3] + .5 + h / 2}]
      .filter(function(q){ return q.x >= x0 - 1e-6 && q.x <= x1 + 1e-6 && q.y >= y0 - 1e-6 && q.y <= y1 + 1e-6; })
      .sort(function(p, q){ return Math.hypot(p.x - cx, p.y - cy) - Math.hypot(q.x - cx, q.y - cy); })[0];
    if (c){ cx = c.x; cy = c.y; }
  });
  return {x: cx, y: cy};
}
VC.dansCadrePage = dansCadrePage;
/* cadre du plan sur la page du PDF (mm) : celui de pdfPlan, que l'aperçu du plan reprend au lâcher (A15 ; m170) */
function cadrePlan(){ return {x: 7, y: 7, w: CADRE.w, h: CADRE.h}; }
/* lâcher d'une marque de l'aperçu du plan (A15 ; m170), sans rien écrire : le point lâché (X, Y, mm de page) ramené dans le cadre et hors
   des zones réservées, comme pdfPlan le fait (boîte de la marque : celle de son texte, ou 2 r + 0,6 pour une bulle), et la position à
   écrire, à la main, à l'échelle Ech du plan (sorte 'lab' et mq.id pour une étiquette ou un texte, 'bulle' et mq.cle pour une bulle) */
function placeLachee(mq, X, Y, Ech){
  var m = Ech / 1000, F = cadrePlan(), reserve = zonesReservees(F, barreEchelle(m) / m);
  var w = mq.k === 'bulle' ? 2 * mq.r + .6 : mq.w, h = mq.k === 'bulle' ? 2 * mq.r + .6 : mq.h, q = dansCadrePage(F, reserve, X, Y, w, h);
  return {x: q.x, y: q.y, v: {dx: (q.x - mq.A.x) * m, dy: (mq.A.y - q.y) * m, E: Ech, main: true}};
}
VC.cadrePlan = cadrePlan; VC.placeLachee = placeLachee;
function pdfPlan(doc, fond, o){
  o = o || {};
  /* o.cible : objet qui reçoit les ordres à la place de jsPDF (releveur de l'aperçu du plan, releveurPdf) ; pdfPlan rend alors ce que rend son
     output('blob') : le releveur lui-même. o.marque : fonction appelée avant les ordres d'un élément (symbole, étiquette, texte libre, bulle,
     nord, échelle, mention) avec sa description, puis avec null ; une fois avec {k: 'segs', liste}. m172 (A7) : une fois, sans null après,
     avec {k: 'masquee', id, txt} pour l'étiquette masquée d'un élément que ce plan montre (aucun ordre ne la suit) ; la description d'une
     bulle porte aussi obs, l'observation de son anomalie. m179 (question 13, option a) : celle d'une étiquette (pas d'un texte libre) ou
     d'une bulle porte aussi objHors, vrai quand son objet est hors du cadre de dessin : un point (tout objet qui n'est pas un tracé) dont
     le centre est au-delà du bord (bords compris dedans), même si son dessin y entre en partie (le bord de son symbole, le cercle d'une
     zone suspecte) ; un tracé dont aucun segment dessiné n'a un morceau de plus de 0,3 mm dans le cadre (traceVu). Sorties et index.html
     n'en passent pas. m176 (A23) : o.cacheFond, aperçu
     seulement, lu avec o.cible : le cache des ordres du fond, {cle, fond, reseau, releve, calculs, reprises}, que pdfPlan tient à jour ;
     Sorties et index.html n'en passent pas. */
  var mode = o.mode || 'edl', J = global.jspdf.jsPDF, pdf = o.cible || new J({orientation: 'landscape', unit: 'mm', format: 'a4', compress: true});
  /* o.anomalies : anomalies du dossier (mode intégré), pour des numéros et des textes identiques à ceux du dossier */
  var ext = o.anomalies || null, oL = {telQuel: !!o.telQuel}, an = analyser(doc, mode), liste = anomaliesDoc(doc, an, ext, oL), idx = indexDoc(doc), rot = doc.rot || 0, rotDeg = rot * 180 / Math.PI;
  /* échelle du plan : celle de l'avant-projet quand elle lui est propre (positions propres de l'avant-projet, m169) */
  var Ech = echellePlan(doc, mode), m = Ech / 1000;
  /* raccords non imprimés (raccordsCaches) : montrer() s'en sert dès le placement des étiquettes */
  var porteA = {}; liste.forEach(function(a){ if (a.objId) porteA[a.objId] = true; });
  var cachesJ = raccordsCaches(doc, mode, porteA);
  /* cadre du plan : cadrePlan (m170 ; mêmes valeurs) */
  var F = cadrePlan(), RC = [F.x, F.y, F.x + F.w, F.y + F.h];
  var b = emprisePlan(doc, idx, mode) || [-10, -10, 10, 10], cP = {x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2};
  function papier(x, y){ var p = versPlan(x, y, rot); return {x: F.x + F.w / 2 + (p.x - cP.x) / m, y: F.y + F.h / 2 - (p.y - cP.y) / m}; }
  /* étiquettes, textes et bulles (boîte w × h centrée en cx, cy) : ramenés dans le cadre, hors de la rose du nord et de l'échelle graphique */
  var reserve = zonesReservees(F, barreEchelle(m) / m);
  function dansRC(P){ return P.x >= RC[0] && P.x <= RC[2] && P.y >= RC[1] && P.y <= RC[3]; }
  /* m181 (A18) : découpe d'un segment du papier, de (x, y) à (x + dx, y + dy), par le cadre de dessin RC, bords compris (Liang et
     Barsky) : [t0, t1], la partie gardée en fractions du segment, ou null si rien n'en reste ; morceauVisible et appuiEtiquette s'en
     servent */
  function decoupeRC(x, y, dx, dy){
    var t0 = 0, t1 = 1, ok = true;
    [[-dx, x - RC[0]], [dx, RC[2] - x], [-dy, y - RC[1]], [dy, RC[3] - y]].forEach(function(c){
      if (!ok) return; var pp = c[0], qq = c[1];
      if (pp === 0){ if (qq < 0) ok = false; return; }
      var r = qq / pp; if (pp < 0){ if (r > t1) ok = false; else if (r > t0) t0 = r; } else { if (r < t0) ok = false; else if (r < t1) t1 = r; }
    });
    return ok ? [t0, t1] : null;
  }
  /* milieu et direction du plus long morceau visible d'un tracé (au moins 2 cm), sur le papier : null sinon */
  function morceauVisible(e){
    var W = lignePts(e, idx).map(function(q){ return papier(q.x, q.y); }), best = null;
    for (var i = 1; i < W.length; i++){
      var A0 = W[i - 1], B0 = W[i], dx = B0.x - A0.x, dy = B0.y - A0.y, t = decoupeRC(A0.x, A0.y, dx, dy);
      if (!t) continue;
      var t0 = t[0], t1 = t[1], L = Math.hypot(dx, dy) * (t1 - t0); if (!(L > 20) || !isFinite(L)) continue;
      if (!best || L > best.L){ var Ld = Math.hypot(dx, dy); best = {L: L, x: A0.x + dx * (t0 + t1) / 2, y: A0.y + dy * (t0 + t1) / 2, ux: dx / Ld, uy: dy / Ld, x0: A0.x + dx * t0, y0: A0.y + dy * t0, x1: A0.x + dx * t1, y1: A0.y + dy * t1}; }
    }
    return best;
  }
  /* m181 (A18) : appui de l'étiquette d'un tracé pour « Espacer » (espacerPlan), quel que soit son statut : ancre A hors du cadre, les
     bouts du plus long morceau visible (morceauVisible) ; sinon le segment de l'ancre (le premier des plus longs, comparés dans le repère
     du croquis, comme ancre), sur le papier, coupé par le cadre (decoupeRC, sans seuil de longueur). {x0, y0, x1, y1}, dans le sens du
     tracé, ou null : moins de deux points, rien dans le cadre, longueur nulle */
  function appuiEtiquette(e, A){
    var mv = dansRC(A) ? null : morceauVisible(e);
    if (mv) return {x0: mv.x0, y0: mv.y0, x1: mv.x1, y1: mv.y1};
    var P = lignePts(e, idx), best = null, bl = -1;
    for (var i = 1; i < P.length; i++){ var l = Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y); if (l > bl){ bl = l; best = i; } }
    if (best == null) return null;
    var a = papier(P[best - 1].x, P[best - 1].y), b = papier(P[best].x, P[best].y), dx = b.x - a.x, dy = b.y - a.y, t = decoupeRC(a.x, a.y, dx, dy);
    if (!t) return null;
    var r = {x0: a.x + dx * t[0], y0: a.y + dy * t[0], x1: a.x + dx * t[1], y1: a.y + dy * t[1]};
    return Math.hypot(r.x1 - r.x0, r.y1 - r.y0) > 0 ? r : null;
  }
  /* m179 (question 13, option a) : vrai quand le tracé se voit sur le plan, c'est-à-dire quand l'un de ses segments dessinés (segsPapier) a
     un morceau de plus de 0,3 mm de long dans le cadre de dessin, bords compris (même découpe que morceauVisible, sans son seuil de 2 cm) ;
     sinon le tracé est hors du cadre (champ objHors de ses marques, lu par chevauchementsPlan) */
  function traceVu(e){
    return segsPapier().some(function(sg){
      if (sg[4] !== e.id) return false;
      var dx = sg[2] - sg[0], dy = sg[3] - sg[1], t0 = 0, t1 = 1, ok = true;
      [[-dx, sg[0] - RC[0]], [dx, RC[2] - sg[0]], [-dy, sg[1] - RC[1]], [dy, RC[3] - sg[1]]].forEach(function(c){
        if (!ok) return; var pp = c[0], qq = c[1];
        if (pp === 0){ if (qq < 0) ok = false; return; }
        var r = qq / pp; if (pp < 0){ if (r > t1) ok = false; else if (r > t0) t0 = r; } else { if (r < t0) ok = false; else if (r < t1) t1 = r; }
      });
      var L = Math.hypot(dx, dy) * (t1 - t0); return ok && L > .3 && isFinite(L);
    });
  }
  /* encombrement du papier pour ces étiquettes : segments des traits (avec leur tracé), symboles, étiquettes déjà imprimées */
  var segsP = null, symbP = null, imprimees = [];
  function segsPapier(){
    if (segsP) return segsP; segsP = [];
    doc.el.forEach(function(l){ if (l.k !== 'ln' || l.v.length < 2 || !montrer(l)) return; segmentsTrace(l, idx).forEach(function(sg){ var a = papier(sg[0].x, sg[0].y), b = papier(sg[1].x, sg[1].y); segsP.push([a.x, a.y, b.x, b.y, l.id]); }); });
    return segsP;
  }
  function symbPapier(){
    if (symbP) return symbP; symbP = [];
    doc.el.forEach(function(o){ if (o.k !== 'pt' || o.t === 'zone' || !montrer(o)) return; var c = papier(o.x, o.y), r = rayonSymbole(o.t); symbP.push([c.x - r, c.y - r, c.x + r, c.y + r]); });
    return symbP;
  }
  /* ramener une boîte dans le cadre : dansCadrePage, sortie de pdfPlan pour l'aperçu (A15 ; m169) ; mêmes ordres */
  function dansCadre(cx, cy, w, h){ return dansCadrePage(F, reserve, cx, cy, w, h); }
  var titre = mode === 'avp' ? 'Plan d\'avant-projet' : 'Plan de l\'état des lieux';
  pdf.setProperties({title: pdfTxt(titre + (doc.numero ? ' ' + doc.numero : '')), creator: pdfTxt(VC.signature || 'Croquis de terrain')});
  pdf.setLineCap('round'); pdf.setLineJoin('round');
  /* zone de dessin : tout ce qui suit est découpé au cadre */
  pdf.saveGraphicsState(); pdf.rect(F.x, F.y, F.w, F.h, null); pdf.clip(); pdf.discardPath();
  function dedans(P){ var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; P.forEach(function(p){ if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.y < y0) y0 = p.y; if (p.y > y1) y1 = p.y; }); return x1 >= RC[0] && x0 <= RC[2] && y1 >= RC[1] && y0 <= RC[3]; }
  var offF = fond && decalageFond(fond, doc), offR = o.reseau && decalageFond(o.reseau, doc);
  /* m176 (A23) : o.cacheFond (aperçu seulement, avec o.cible) garde les ordres du fond et du réseau ; au calcul suivant de même clé, le
     releveur les reprend tels quels, avec l'état qu'ils laissent (pdf.reprise.reprendre). Clé : échelle, rotation, centre, cadre,
     origines (offF, offR), fond imprimé ou non, et pour le fond et le réseau, l'objet lui-même (cF.fond, cF.reseau) et ce qui peut
     changer sans lui (nombres de traits, de sommets, de textes et de calques ; vis et style de chaque calque). Compteurs : calculs,
     reprises */
  var rpF = o.cacheFond && typeof o.cacheFond === 'object' && o.cible ? pdf.reprise : null;
  var cF = rpF && typeof rpF.reprendre === 'function' && typeof rpF.repere === 'function' && typeof rpF.depuis === 'function' ? o.cacheFond : null;
  var reprisF = false, repF = null, cleF = null;
  if (cF){
    if (typeof cF.calculs !== 'number') cF.calculs = 0;
    if (typeof cF.reprises !== 'number') cF.reprises = 0;
    /* JSON.stringify écrit null pour NaN et l'infini : ils sont écrits en texte */
    cleF = JSON.stringify([Ech, rot, cP.x, cP.y, F.x, F.y, F.w, F.h, offF ? [offF.x, offF.y] : null, offR ? [offR.x, offR.y] : null, o.fond !== false, !!fond, !!o.reseau,
      revisionFond(fond), revisionFond(o.reseau)], function(k, v){ return typeof v === 'number' && !isFinite(v) ? String(v) : v; });
    reprisF = cF.cle === cleF && cF.fond === fond && cF.reseau === (o.reseau || null) && rpF.reprendre(cF.releve) === true;
    if (reprisF) cF.reprises++; else repF = rpF.repere();
  }
  if (!reprisF){
    if (fond && o.fond !== false && offF) fondPdf(fond, offF, false);
    if (o.reseau && offR) fondPdf(o.reseau, offR, true);
  }
  if (cF && !reprisF){ var rvF = rpF.depuis(repF); cF.cle = rvF ? cleF : null; cF.fond = fond; cF.reseau = o.reseau || null; cF.releve = rvF; cF.calculs++; }
  /* m176 (A23) : ce qui change dans un fond sans changer son identité (null sans fond) ; ne lève jamais */
  function revisionFond(f){
    if (!f) return null;
    var C = Array.isArray(f.calques) ? f.calques : [];
    return [f.L ? f.L.length : null, f.xy ? f.xy.length : null, f.T ? f.T.length : null, Array.isArray(f.calques) ? C.length : null,
      C.map(function(c){ return c ? [!!c.vis, typeof c.style === 'string' ? c.style : null] : null; })];
  }
  function fondPdf(f, off, reseau){
    for (var i = 0; i < f.L.length; i++){
      var l = f.L[i], cal = f.calques[l.c]; if (!cal.vis) continue;
      var P = []; for (var k = 0; k < l.n; k++) P.push(papier(f.xy[2 * (l.d + k)] + off.x, f.xy[2 * (l.d + k) + 1] + off.y));
      if (!dedans(P)) continue;
      var st = cal.style, plein = !reseau && l.f && (st === 'bati' || st === 'batileger');
      if (reseau){ var c = couleurEnt(l); pdf.setDrawColor(c[0], c[1], c[2]); pdf.setLineWidth(.25); }
      else { var g = st === 'bati' ? 125 : st === 'batileger' ? 150 : st === 'parcelle' ? 150 : 185; pdf.setDrawColor(g, g, g); pdf.setLineWidth(st === 'bati' ? .18 : .12); }
      if (plein){ var gf = st === 'bati' ? 236 : 244; pdf.setFillColor(gf, gf - 2, gf - 6); }
      polyPdf(pdf, P, plein ? 'FD' : 'S', !!l.f);
    }
    f.T.forEach(function(t){
      if (!f.calques[t.c].vis) return;
      var p = papier(t.x + off.x, t.y + off.y); if (p.x < RC[0] - 20 || p.x > RC[2] + 20 || p.y < RC[1] - 10 || p.y > RC[3] + 10) return;
      var em = Math.min(t.h / m / .72, 2.8); if (em < .9) return;
      var ang = (t.r - rot) * 180 / Math.PI, st = f.calques[t.c].style, gris = st === 'numvoie' ? 70 : st === 'voie' ? 60 : 130;
      /* centre du bloc à partir de l'ancrage et de l'alignement */
      pdf.setFont('helvetica', 'normal'); pdf.setFontSize(em / .3528);
      var w = pdf.getTextWidth(pdfTxt(String(t.t).split('\n')[0])) * (t.wf || 1), a = ang * Math.PI / 180, cx = t.ha === 1 ? 0 : t.ha === 2 ? -w / 2 : w / 2, cy = t.va === 3 ? -em * .36 : t.va === 2 ? 0 : em * .36;
      var px = p.x + cx * Math.cos(a) - cy * Math.sin(a), py = p.y - (cx * Math.sin(a) + cy * Math.cos(a));
      textePdf(pdf, t.t, px, py, em, lisible(ang), {coul: reseau ? couleurEnt(t) : [gris, gris, gris], italique: st === 'voie'});
    });
  }
  /* croquis */
  var parLigne = {}; an.pieces.forEach(function(p){ (parLigne[p.l.id] = parLigne[p.l.id] || []).push(p); });
  function montrer(e){ var st = e.p && e.p.st; if (cachesJ[e.id]) return false; if (mode === 'edl') return st !== 'projet'; return true; }
  doc.el.forEach(function(e){
    if (e.k !== 'pt' || e.t !== 'zone' || !montrer(e)) return;
    var c = papier(e.x, e.y), r = (num(e.p.r) || 1.5) / m; pdf.setDrawColor(212, 101, 10); pdf.setLineWidth(.25); pdf.setLineDashPattern([1.2, .9], 0); pdf.circle(c.x, c.y, r, 'S'); pdf.setLineDashPattern([], 0);
  });
  /* complément du fond, escalier et tracé d'un type inconnu dessous, puis collecteurs, puis tronçons */
  doc.el.filter(function(e){ return e.k === 'ln' && e.v.length >= 2 && montrer(e); }).sort(function(a, b2){ return rangTrace(a.t) - rangTrace(b2.t); }).forEach(function(e){
    if (e.t === 'esc'){ escalierPdf(pdf, geoEscalier(e, idx), papier, m); return; }
    var W = lignePts(e, idx).map(function(p){ return papier(p.x, p.y); }), st = e.p.st || 'existant';
    var morceaux = (parLigne[e.id] || []).map(function(p){ return {pts: W.slice(p.i0, p.i1 + 1), res: resMorceau(p, an), p: p}; });
    if (!morceaux.length || e.t !== 'tr') morceaux = [{pts: W, res: resLigne(e, an)}];
    /* complément du fond et tracé d'un type inconnu : trait neutre, fin, gris, plein */
    var neutre = !estCanalisation(e.t), larg = e.t === 'col' ? .7 : neutre ? .25 : .45, drain = drainDe(e);
    /* drain (m121) : peigne du tracé entier, une dent de 0,4 m par mètre réel, à droite (collecte) ou des deux côtés (infiltration) ; sur
       le papier, au moins 0,8 mm tous les 2 mm, sinon il se perd dans le trait au-delà du 1/500 */
    var dents = drain ? dentsPeigne(W, Math.max(1 / m, 2), Math.max(.4 / m, .8), drain === 'infiltration', true) : null;
    morceaux.forEach(function(mc){
      if (mc.pts.length < 2) return;
      var res = neutre ? 'LIM' : st === 'projet' ? 'PRJ' : mc.res, c = (RES[res] || RES.INC).rgb;
      pdf.setDrawColor(c[0], c[1], c[2]); pdf.setLineWidth(larg);
      pdf.setLineDashPattern(neutre ? [] : st === 'projet' ? [3, 1.8] : st === 'presume' || res === 'INC' ? [1.6, 1.2] : [], 0);
      polyPdf(pdf, mc.pts, 'S', false); pdf.setLineDashPattern([], 0);
      if (st === 'supprimer' && mode === 'avp' && !neutre){
        pdf.setLineWidth(.3); var reste = 1.5;
        for (var i = 1; i < mc.pts.length; i++){ var A = mc.pts[i - 1], B = mc.pts[i], L = Math.hypot(B.x - A.x, B.y - A.y); if (!L || !isFinite(L) || L > 5000) continue; var ux = (B.x - A.x) / L, uy = (B.y - A.y) / L, d = reste; while (d <= L){ var x = A.x + ux * d, y = A.y + uy * d; pdf.line(x - (uy - ux * .6) * 1.1, y + (ux + uy * .6) * 1.1, x + (uy - ux * .6) * 1.1, y - (ux + uy * .6) * 1.1); d += 3; } reste = d - L; }
      }
      /* drain : les dents de cette pièce, de la couleur de son trait */
      if (dents){ pdf.setLineWidth(.3); dentsPiece(dents, mc.p).forEach(function(q){ pdf.line(q[0].x, q[0].y, q[1].x, q[1].y); }); }
      if (mc.p && an.sensPiece[mc.p.id]){
        var mi = milieuChemin(mc.pts), sg = an.sensPiece[mc.p.id];
        if (mi && mi.L > 6){ var ux2 = mi.ux * sg, uy2 = mi.uy * sg, s = 1.3; pdf.setFillColor(c[0], c[1], c[2]); pdf.triangle(mi.x + ux2 * s, mi.y + uy2 * s, mi.x - ux2 * s - uy2 * s * .7, mi.y - uy2 * s + ux2 * s * .7, mi.x - ux2 * s + uy2 * s * .7, mi.y - uy2 * s - ux2 * s * .7, 'F'); }
      }
    });
  });
  doc.el.forEach(function(e){
    if (e.k !== 'pt' || e.t === 'zone' || !montrer(e)) return;
    var c = papier(e.x, e.y), rgb = couleurPt(e, an);
    if (o.marque) o.marque({k: 'symb', id: e.id, A: {x: c.x, y: c.y}, R: rayonSymbole(e.t), forme: formeSymbole(e.t)});
    primsPdf(pdf, primitives(e, rgb, angleSymbole(e.t, e.p.a, rot)), c.x, c.y, 1);
    if (mode === 'avp' && e.p.st === 'supprimer'){ var R = rayonSymbole(e.t); pdf.setDrawColor(rgb[0], rgb[1], rgb[2]); pdf.setLineWidth(.3); pdf.line(c.x - R, c.y - R, c.x + R, c.y + R); pdf.line(c.x - R, c.y + R, c.x + R, c.y - R); }
    if (o.marque) o.marque(null);
  });
  /* étiquettes et textes libres, horizontaux sur le papier */
  if (o.marque) o.marque({k: 'segs', liste: segsPapier()}); /* aperçu du plan : segments des traits, gardés à part */
  doc.el.forEach(function(e){
    if (!montrer(e) && e.k !== 'tx') return;
    var libre = e.k === 'tx', txt = libre ? e.txt : texteEtiquette(e, an);
    /* positions propres de l'avant-projet (m169) : étiquette du plan (labPlan), écart d'un texte libre (decalPlan) */
    var L = libre ? decalPlan(doc, e, mode) : labPlan(doc, e, mode);
    if (!txt) return;
    /* m172 (A7) : l'étiquette masquée d'un élément montré est notée pour « Masquées (n) » de l'aperçu (une marque 'masquee', sans null
       après), puis sautée ; jamais pour un texte libre ; un membre d'une étiquette commune (texte vide) est sauté plus haut */
    if (!libre && L && L.off){ if (o.marque) o.marque({k: 'masquee', id: e.id, txt: txt}); return; }
    var a = ancre(e, idx), A = papier(a.x, a.y), lab = L || (libre ? {dx: 0, dy: 0} : placerEtiquette(doc, an, e, Ech, idx, null, mode) || {dx: 0, dy: 0});
    var dl = decalLab(lab, Ech), cx = A.x + dl.dx / m, cy = A.y - dl.dy / m, em = libre ? (num(e.taille) || 2.5) : TAILLE_ETIQ, col = libre ? [25, 25, 25] : hexRgb(TXT_RES[couleurTexte(e, an)] || TXT_RES.INC);
    var bq = boiteTexte(txt, em), labDedans = cx >= RC[0] && cx <= RC[2] && cy >= RC[1] && cy <= RC[3];
    /* ancre hors du cadre : seule une étiquette placée à la main garde sa position (ramenée dans le cadre) ; posée d'office, elle se place
       le long de la partie visible de son trait */
    if (dansRC(A) || (labDedans && L && L.main)){ var q0 = dansCadre(cx, cy, bq.w, bq.h); cx = q0.x; cy = q0.y; }
    else if (labDedans && L && L.ecart){ /* place posée par « Espacer » : imprimée telle quelle (positions propres, m169) */ }
    else if (!libre && e.k === 'ln'){
      /* ancre et étiquette hors du cadre (collecteur de la rue) : le long du plus long morceau visible, d'un côté du trait, là où elle
         ne touche ni un autre trait, ni un symbole, ni une étiquette déjà posée ; à égalité, au milieu et du côté du centre du plan */
      var mv = morceauVisible(e);
      if (mv){
        var meil = null, sp = segsPapier(), sy = symbPapier();
        [.5, .35, .65, .2, .8].forEach(function(f){ [1, -1].forEach(function(sd){
          var px = mv.x0 + (mv.x1 - mv.x0) * f, py = mv.y0 + (mv.y1 - mv.y0) * f, nx = -mv.uy * sd, ny = mv.ux * sd, eT = Math.abs(nx) * bq.w / 2 + Math.abs(ny) * bq.h / 2;
          var q = dansCadre(px + nx * (1.4 + eT), py + ny * (1.4 + eT), bq.w, bq.h), bx = [q.x - bq.w / 2, q.y - bq.h / 2, q.x + bq.w / 2, q.y + bq.h / 2];
          var sc = Math.abs(f - .5) * .4 + ((F.x + F.w / 2 - px) * nx + (F.y + F.h / 2 - py) * ny < 0 ? .3 : 0);
          sp.forEach(function(sg){ if (segBoite(sg, bx)) sc += sg[4] === e.id ? 2 : 3; });
          sy.concat(imprimees).forEach(function(b){ if (bx[0] < b[2] && bx[2] > b[0] && bx[1] < b[3] && bx[3] > b[1]) sc += 4; });
          if (!meil || sc < meil.sc) meil = {sc: sc, x: q.x, y: q.y};
        }); });
        cx = meil.x; cy = meil.y;
      }
    }
    if (o.marque){ var stM = libre || (L && L.main) ? 'main' : L && L.ecart ? 'ecart' : mv ? 'collecteur' : 'office';
      var mqE = {k: libre ? 'tx' : 'etiq', id: e.id, A: {x: A.x, y: A.y}, cx: cx, cy: cy, w: bq.w, h: bq.h, em: em, statut: stM, support: stM === 'collecteur' ? mv : null};
      /* m179 (question 13, option a) : objHors, vrai quand l'objet de l'étiquette est hors du cadre : un point dont le centre (A) est
         au-delà du bord du cadre, même si son dessin y entre en partie (le cercle d'une zone suspecte) ; un tracé dont aucun segment
         dessiné n'a un morceau de plus de 0,3 mm dans le cadre (traceVu ; son ancre A peut être dehors alors qu'il se voit en partie). Un
         texte libre n'en a pas */
      if (!libre) mqE.objHors = e.k === 'ln' ? !traceVu(e) : !dansRC(A);
      /* m181 (A18) : pour « Espacer » (espacerPlan), R, le rayon du symbole de l'étiquette d'un point (rayonSymbole), ou appui, celui de
         l'étiquette d'un tracé (appuiEtiquette) ; jamais sur un texte libre */
      if (!libre && e.k === 'pt') mqE.R = rayonSymbole(e.t);
      else if (!libre && e.k === 'ln') mqE.appui = appuiEtiquette(e, A);
      o.marque(mqE); }
    imprimees.push([cx - bq.w / 2, cy - bq.h / 2, cx + bq.w / 2, cy + bq.h / 2]);
    if (!libre && e.k === 'pt'){
      var bt = boiteTexte(txt, em), bx = [cx - bt.w / 2, cy - bt.h / 2, cx + bt.w / 2, cy + bt.h / 2], R = departTrait(e.t), dd = Math.hypot(cx - A.x, cy - A.y), bord = boiteBord(bx, A.x, A.y, cx, cy);
      if (bord && dd > R + 3 && Math.hypot(bord.x - A.x, bord.y - A.y) > R + .8){ pdf.setDrawColor(col[0], col[1], col[2]); pdf.setLineWidth(.15); pdf.line(A.x + (cx - A.x) / dd * R, A.y + (cy - A.y) / dd * R, bord.x, bord.y); }
    }
    textePdf(pdf, txt, cx, cy, em, 0, {coul: col, halo: true, gras: !libre});
    if (o.marque) o.marque(null);
  });
  /* bulles : sur l'avant-projet, celles de l'état des lieux (une préconisation par anomalie) */
  /* bulles du plan (positions propres de l'avant-projet, m169) */
  var listeB = mode === 'avp' ? anomaliesDoc(doc, an.ref, ext, oL) : liste, posB = placerBulles(doc, an, listeB, Ech, idx, mode);
  listeB.forEach(function(an2){
    if (!an2.num || !an2.objId || !idx[an2.objId]) return;
    var ob = idx[an2.objId]; if (!montrer(ob)) return;
    var P0 = ancreBulle(ob, idx), A = papier(P0.x, P0.y), d = posB[an2.cle] || bulleDefaut(ob, Ech), cx = A.x + d.dx / m, cy = A.y - d.dy / m, r = TAILLE_BULLE, R = ob.k === 'pt' ? rayonSymbole(ob.t) : 1;
    if (dansRC(A)){ var qb = dansCadre(cx, cy, 2 * r + .6, 2 * r + .6); cx = qb.x; cy = qb.y; } var dd = Math.hypot(cx - A.x, cy - A.y);
    if (o.marque){ var bP = bullePlan(doc, an2, mode); o.marque({k: 'bulle', cle: an2.cle, id: an2.objId, num: an2.num, A: {x: A.x, y: A.y}, cx: cx, cy: cy, r: r, R: R, statut: bP ? (bP.ecart ? 'ecart' : 'main') : 'office',
      /* m172 (A7) : l'observation de l'anomalie, titre de la feuille de la bulle */
      obs: String(an2.obs || ''),
      /* m179 (question 13, option a) : objHors, comme pour une étiquette : le centre du point (A) au-delà du bord du cadre, ou aucun
         segment dessiné du tracé avec un morceau de plus de 0,3 mm dans le cadre (traceVu) */
      objHors: ob.k === 'ln' ? !traceVu(ob) : !dansRC(A)}); }
    pdf.setDrawColor(212, 101, 10); pdf.setLineWidth(.25);
    if (dd > R + r + .3) pdf.line(A.x + (cx - A.x) / dd * R, A.y + (cy - A.y) / dd * R, cx - (cx - A.x) / dd * r, cy - (cy - A.y) / dd * r);
    pdf.setFillColor(255, 255, 255); pdf.circle(cx, cy, r, 'FD');
    textePdf(pdf, String(an2.num), cx, cy, r * 1.05, 0, {coul: [212, 101, 10], gras: true});
    if (o.marque) o.marque(null);
  });
  pdf.restoreGraphicsState();
  /* cadre, nord, échelle, nota */
  pdf.setDrawColor(40, 40, 40); pdf.setLineWidth(.35); pdf.rect(F.x, F.y, F.w, F.h, 'S');
  var nx = F.x + F.w - 11, ny = F.y + 12, dn = versPlan(0, 1, rot), vx = dn.x, vy = -dn.y;
  if (o.marque) o.marque({k: 'fixe', cle: 'nord'});
  pdf.setFillColor(255, 255, 255); pdf.setDrawColor(40, 40, 40); pdf.setLineWidth(.25); pdf.circle(nx, ny, 7, 'FD');
  pdf.setFillColor(30, 30, 30); pdf.triangle(nx + vx * 6, ny + vy * 6, nx - vx * 3.5 - vy * 2.8, ny - vy * 3.5 + vx * 2.8, nx - vx * 1.5, ny - vy * 1.5, 'F');
  pdf.setFillColor(255, 255, 255); pdf.triangle(nx + vx * 6, ny + vy * 6, nx - vx * 3.5 + vy * 2.8, ny - vy * 3.5 - vx * 2.8, nx - vx * 1.5, ny - vy * 1.5, 'FD');
  textePdf(pdf, 'N', nx + vx * 9.5, ny + vy * 9.5, 2.6, 0, {gras: true, coul: [30, 30, 30], halo: true});
  if (o.marque) o.marque(null);
  var Lm = barreEchelle(m);
  var sx = F.x + 6, sy = F.y + F.h - 8, Lp = Lm / m;
  if (o.marque) o.marque({k: 'fixe', cle: 'echelle'});
  pdf.setFillColor(255, 255, 255); pdf.setDrawColor(255, 255, 255); pdf.rect(sx - 2, sy - 6, Lp + 34, 10, 'F');
  pdf.setDrawColor(30, 30, 30); pdf.setLineWidth(.2); pdf.setFillColor(30, 30, 30); pdf.rect(sx, sy, Lp / 2, 1.4, 'FD'); pdf.setFillColor(255, 255, 255); pdf.rect(sx + Lp / 2, sy, Lp / 2, 1.4, 'FD');
  textePdf(pdf, '0', sx, sy - 2, 2, 0, {coul: [30, 30, 30]}); textePdf(pdf, frNum(Lm) + ' m', sx + Lp, sy - 2, 2, 0, {coul: [30, 30, 30]});
  textePdf(pdf, 'Échelle 1/' + Ech, sx + Lp + 16, sy + .7, 2.3, 0, {gras: true, coul: [30, 30, 30]});
  if (o.marque) o.marque(null);
  if (o.marque) o.marque({k: 'fixe', cle: 'mention'});
  textePdf(pdf, 'Schéma de principe : limites et positions non garanties', F.x + F.w - 50, F.y + F.h - 3.2, 1.9, 0, {italique: true, coul: [90, 90, 90], halo: true});
  if (o.marque) o.marque(null);
  /* colonne de droite : cartouche et légende */
  var X = F.x + F.w + 4, W = 297 - 7 - X, y = 7;
  pdf.setDrawColor(40, 40, 40); pdf.setLineWidth(.35); pdf.rect(X, F.y, W, F.h, 'S');
  if (o.logo && o.logo.data){ try { var lh = 13, lw = Math.min(W - 6, lh * (o.logo.ratio || 1)); pdf.addImage(o.logo.data, o.logo.format || 'PNG', X + (W - lw) / 2, y + 3, lw, lh); y += lh + 4; } catch(e){ y += 2; } } else y += 2;
  pdf.setTextColor(15, 92, 99); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8.5); pdf.text(pdfTxt('CONTRÔLE DE BRANCHEMENT'), X + 3, y + 4);
  pdf.setFontSize(12.5); pdf.setTextColor(20, 20, 20); pdf.text(pdfTxt(titre), X + 3, y + 10); y += 13;
  pdf.setDrawColor(200, 200, 200); pdf.setLineWidth(.2); pdf.line(X + 3, y, X + W - 3, y); y += 4;
  var infos = [['Dossier', doc.numero], ['Adresse', doc.adresse], ['Commune', doc.commune], ['Visite du', doc.date ? doc.date.split('-').reverse().join('/') : ''], ['Technicien', doc.technicien], ['Échelle', '1/' + Ech + ' (A4)'], ['Établi le', new Date().toLocaleDateString('fr-FR')]];
  infos.forEach(function(r){
    if (!r[1]) return;
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(7.5); pdf.setTextColor(110, 110, 110); pdf.text(pdfTxt(r[0]), X + 3, y);
    pdf.setFont('helvetica', 'bold'); pdf.setTextColor(20, 20, 20); var lines = pdf.splitTextToSize(pdfTxt(r[1]), W - 24); pdf.text(lines, X + 21, y); y += 3.6 * lines.length + .8;
  });
  y += 1; pdf.line(X + 3, y, X + W - 3, y); y += 5;
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9); pdf.setTextColor(20, 20, 20); pdf.text('Légende', X + 3, y); y += 4;
  var leg = legende(doc, an, mode, ext, oL), hRow = clamp((F.y + F.h - 24 - y) / Math.max(1, leg.length), 3.6, 5.6);
  leg.forEach(function(it){
    var cy = y + hRow / 2 - .4;
    if (it.k === 'ln'){ var c = (RES[it.res] || RES.INC).rgb; pdf.setDrawColor(c[0], c[1], c[2]); pdf.setLineWidth(it.col ? .7 : .45); pdf.setLineDashPattern(it.st === 'projet' ? [3, 1.8] : it.st === 'presume' || (it.res === 'INC' && it.st !== 'supprimer') ? [1.6, 1.2] : [], 0); pdf.line(X + 3, cy, X + 11, cy); pdf.setLineDashPattern([], 0); if (it.st === 'supprimer'){ pdf.setLineWidth(.3); [5, 7.5, 10].forEach(function(dx){ pdf.line(X + dx - .8, cy + 1.1, X + dx + .4, cy - 1.1); }); } }
    else if (it.k === 'pt'){ primsPdf(pdf, primitives({k: 'pt', t: it.t, p: it.p || defautsPt(it.t)}, it.rgb, 0), X + 7, cy, Math.min(1, (hRow - .6) / (2 * rayonSymbole(it.t)))); }
    else if (it.k === 'bulle'){ pdf.setDrawColor(212, 101, 10); pdf.setFillColor(255, 255, 255); pdf.setLineWidth(.25); pdf.circle(X + 7, cy, 1.7, 'FD'); textePdf(pdf, '1', X + 7, cy, 1.8, 0, {gras: true, coul: [212, 101, 10]}); }
    else if (it.k === 'fleche'){ pdf.setFillColor(80, 80, 80); pdf.triangle(X + 9, cy, X + 6, cy - 1.2, X + 6, cy + 1.2, 'F'); }
    else if (it.k === 'drain'){
      /* échantillon d'un drain (m121) : trait gris de 8 mm et 3 dents de 1,2 mm, d'un côté (collecte) ou des deux (infiltration) */
      var gd = RES.INC.rgb, ld = [{x: X + 3, y: cy}, {x: X + 11, y: cy}]; pdf.setDrawColor(gd[0], gd[1], gd[2]); pdf.setLineWidth(.45); pdf.setLineDashPattern([], 0); pdf.line(X + 3, cy, X + 11, cy);
      pdf.setLineWidth(.3); dentsPeigne(ld, 2.5, 1.2, it.drain === 'infiltration', true).forEach(function(q){ pdf.line(q[0].x, q[0].y, q[1].x, q[1].y); });
    }
    else if (it.k === 'esc'){
      /* échantillon : escalier de 8 × 2,4 mm, 4 marches, flèche vers la droite */
      var g = RES.LIM.rgb; pdf.setDrawColor(g[0], g[1], g[2]); pdf.setLineWidth(.25); pdf.setLineDashPattern([], 0);
      polyPdf(pdf, [{x: X + 3, y: cy - 1.2}, {x: X + 11, y: cy - 1.2}, {x: X + 11, y: cy + 1.2}, {x: X + 3, y: cy + 1.2}], 'S', true);
      [5, 7, 9].forEach(function(dx){ pdf.line(X + dx, cy - 1.2, X + dx, cy + 1.2); });
      pdf.line(X + 3, cy, X + 11, cy); polyPdf(pdf, [{x: X + 9.8, y: cy - .7}, {x: X + 11, y: cy}, {x: X + 9.8, y: cy + .7}], 'S', false);
    }
    /* libellé en 7,2 pt, jusqu'à X + W - 3 comme les filets du cartouche. Plus long (nom d'une destination, m126) : taille réduite jusqu'à
       5,5 pt, puis nom coupé (« … »), abréviation gardée. Les libellés fixes tiennent tous en 7,2 pt */
    var lib = pdfTxt(it.lib), suf = it.p ? pdfTxt(it.lib.slice(it.p.nom.length)) : '', lw = W - 16, fs = 7.2;
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(fs); pdf.setTextColor(30, 30, 30);
    while (pdf.getTextWidth(lib) > lw && fs > 5.5){ fs = Math.max(5.5, fs - .25); pdf.setFontSize(fs); }
    if (pdf.getTextWidth(lib) > lw){
      var nm = lib.slice(0, lib.length - suf.length);
      while (nm.length > 1 && pdf.getTextWidth(nm + '…' + suf) > lw) nm = nm.slice(0, -1);
      lib = nm.replace(/\s+$/, '') + '…' + suf;
    }
    pdf.text(lib, X + 13, cy + 1);
    y += hRow;
  });
  var nota = 'Équipements déclarés par le propriétaire et accessibles visuellement. Chaque écoulement est établi par la méthode indiquée en page 2.';
  pdf.setFont('helvetica', 'italic'); pdf.setFontSize(6.6); pdf.setTextColor(90, 90, 90); var nl = pdf.splitTextToSize(pdfTxt(nota), W - 6); pdf.text(nl, X + 3, F.y + F.h - 4 - (nl.length - 1) * 2.8);
  pdf.setFont('helvetica', 'normal'); pdf.setFontSize(6.5); pdf.setTextColor(140, 140, 140); pdf.text(pdfTxt(VC.signature || ''), 290, 205, {align: 'right'});
  /* page 2 */
  pdf.addPage('a4', 'landscape');
  pageTableaux(pdf, doc, an, liste, mode, ext, oL, o.conclusionConstat);
  var nb = pdf.getNumberOfPages();
  for (var pg = 1; pg <= nb; pg++){ pdf.setPage(pg); pdf.setFont('helvetica', 'normal'); pdf.setFontSize(6.5); pdf.setTextColor(140, 140, 140); pdf.text('Page ' + pg + ' / ' + nb, 7, 205); }
  return pdf.output('blob');
}
function legende(doc, an, mode, ext, oL){
  var vus = {}, out = [], st = {};
  doc.el.forEach(function(e){
    if (mode === 'edl' && e.p && e.p.st === 'projet') return;
    if (e.k === 'ln'){
      if (e.t === 'col'){ var k = 'col' + e.p.res; if (!vus[k]){ vus[k] = 1; out.push({k: 'ln', res: e.p.res, col: true, lib: 'Collecteur ' + libRes(e.p.res), o: 0}); } return; }
      if (e.t === 'lim') { if (!vus.lim){ vus.lim = 1; out.push({k: 'ln', res: 'LIM', lib: 'Complément du fond', o: 9}); } return; }
      /* escalier : une ligne s'il est dessiné ; tracé d'un type inconnu : aucune ligne */
      if (e.t === 'esc'){ if (!vus.esc && geoEscalier(e, indexDoc(doc))){ vus.esc = 1; out.push({k: 'esc', lib: 'Escalier', o: 10}); } return; }
      if (!estCanalisation(e.t)) return;
      var r = e.p.st === 'projet' ? 'PRJ' : resLigne(e, an);
      if (e.p.st === 'presume') st.presume = 1; if (e.p.st === 'supprimer' && mode === 'avp') st.supprimer = 1;
      /* drain (m121) : sa sorte, s'il est dessiné ; il garde aussi la ligne de son réseau */
      var dr = drainDe(e); if (dr && e.v.length >= 2) st[dr] = 1;
      /* m165 : un tuyau dont une pièce est dessinée en rouge (resMorceau) sans être EU dans l'analyse a aussi la ligne de chaque couleur
         que dessinent ses pièces (m166, relecture d'ensemble de la v1.7.3, CL2 : la pièce verte d'un tuyau rouge donne la ligne EP), dans
         un ordre fixe, quel que soit le sens du tracé ; un autre tuyau, la seule ligne de resLigne */
      var rr = [r], pm = r !== 'PRJ' && an && an.pieces ? an.pieces.filter(function(p){ return p.l.id === e.id; }) : [], cm = pm.map(function(p){ return resMorceau(p, an); });
      if (pm.some(function(p, i){ return cm[i] === 'EU' && an.resPiece[p.id].res !== 'EU'; })) ['EU', 'EP', 'UN', 'INC', 'MIX'].forEach(function(k){ if (cm.indexOf(k) >= 0) rr.push(k); });
      rr.forEach(function(r){ if (/^(EU|EP|UN|INC|MIX|PRJ)$/.test(r) && !vus['l' + r]){ vus['l' + r] = 1; out.push({k: 'ln', res: r, lib: r === 'PRJ' ? 'Canalisation projetée' : r === 'INC' ? 'Réseau non déterminé' : r === 'MIX' ? 'Plusieurs réseaux atteints' : 'Canalisation ' + libRes(r) + (r === 'UN' ? '' : ' (' + RES[r].nom + ')'), o: 1}); } });
      return;
    }
    /* destination (m126, décision D8) : une ligne par nom et abréviation, « Étang (Ét) », comme « Rejet en milieu naturel (MN) » ; son
       échantillon porte l'abréviation (it.p) ; ni le jugement des EP ni la case du constat n'y paraissent */
    if (e.k === 'pt' && estDest(e.t)){
      var dd = destDe(e), kd = 'dest\n' + dd.nom + '\n' + dd.ab;
      if (!vus[kd]){ vus[kd] = 1; out.push({k: 'pt', t: e.t, p: dd, rgb: couleurPt(Object.assign({}, e, {p: Object.assign({}, e.p, {st: 'existant'})}), an), lib: dd.nom + (dd.ab !== dd.nom ? ' (' + dd.ab + ')' : ''), o: 3}); }
      return;
    }
    /* autre appareil (m132 ; D5) : une ligne par type, nom (casse, accents et espaces ignorés : au libellé du premier objet dessiné) et
       lettres du symbole, « Bidet (Bi) », « Autre appareil (?) » sans nom ; son échantillon porte ces lettres (it.p) */
    if (e.k === 'pt' && T[e.t] && T[e.t].nomLibre){
      var ng = libDe(e), ag = abObj(e), kg = 'gen\n' + e.t + '\n' + nomCle(ng) + '\n' + ag;
      if (!vus[kg]){ vus[kg] = 1; out.push({k: 'pt', t: e.t, p: {nom: ng, ab: ag}, rgb: couleurPt(Object.assign({}, e, {p: Object.assign({}, e.p, {st: 'existant'})}), an), lib: ng + (ag !== ng ? ' (' + ag + ')' : ''), o: 3}); }
      return;
    }
    if (e.k === 'pt' && e.t !== 'jonction' && T[e.t] && !vus[e.t]){ vus[e.t] = 1; out.push({k: 'pt', t: e.t, rgb: couleurPt(Object.assign({}, e, {p: Object.assign({}, e.p, {st: 'existant'})}), an), lib: T[e.t].lib + (T[e.t].ab && T[e.t].ab !== T[e.t].lib ? ' (' + T[e.t].ab + ')' : ''), o: 3}); }
  });
  if (st.presume) out.push({k: 'ln', res: 'INC', st: 'presume', lib: 'Tracé présumé (tirets)', o: 2});
  if (st.supprimer) out.push({k: 'ln', res: 'INC', st: 'supprimer', lib: 'Tracé barré : à supprimer', o: 2});
  if (st.collecte) out.push({k: 'drain', drain: 'collecte', lib: 'Drain', o: 2});
  if (st.infiltration) out.push({k: 'drain', drain: 'infiltration', lib: 'Drain d\'infiltration', o: 2});
  if (an.pieces.some(function(p){ return an.sensPiece[p.id]; })) out.push({k: 'fleche', lib: 'Sens d\'écoulement', o: 4});
  if (anomaliesDoc(doc, an, ext, oL).some(function(a){ return a.num && a.objId; })) out.push({k: 'bulle', lib: mode === 'avp' ? 'Préconisation, voir la page 2' : 'Anomalie, voir la page 2', o: 5});
  out.sort(function(a, b){ return a.o - b.o; });
  return out;
}
/* Tableau à lignes de hauteur variable, avec saut de page */
function tableauPdf(pdf, y, cols, lignes, titre){
  var X0 = 10, lh = 3.5, fs = 8;
  function entete(){
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(fs); pdf.setFillColor(232, 238, 240); pdf.setDrawColor(200, 205, 210); pdf.setLineWidth(.2);
    var x = X0; pdf.rect(X0, y, cols.reduce(function(s, c){ return s + c.w; }, 0), 6, 'F');
    cols.forEach(function(c){ pdf.setTextColor(30, 30, 30); pdf.text(pdfTxt(c.t), x + 1.5, y + 4.1); x += c.w; }); y += 6;
  }
  if (titre){ pdf.setFont('helvetica', 'bold'); pdf.setFontSize(11); pdf.setTextColor(15, 92, 99); pdf.text(pdfTxt(titre), X0, y + 4); y += 7; }
  entete();
  lignes.forEach(function(r){
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(fs);
    var cell = cols.map(function(c, i){ return pdf.splitTextToSize(pdfTxt(r.cells[i] == null ? '' : r.cells[i]), c.w - 3); });
    var h = Math.max.apply(null, cell.map(function(c){ return c.length; })) * lh + 2.2;
    if (y + h > 198){ pdf.addPage('a4', 'landscape'); y = 12; entete(); pdf.setFont('helvetica', 'normal'); pdf.setFontSize(fs); }
    var x = X0;
    cols.forEach(function(c, i){
      var col = (r.coul && r.coul[i]) || [30, 30, 30]; pdf.setTextColor(col[0], col[1], col[2]); pdf.setFont('helvetica', r.gras && r.gras[i] ? 'bold' : 'normal');
      pdf.text(cell[i], x + 1.5, y + 3.6); x += c.w;
    });
    y += h; pdf.setDrawColor(215, 220, 224); pdf.setLineWidth(.15); pdf.line(X0, y, X0 + cols.reduce(function(s, c){ return s + c.w; }, 0), y);
  });
  return y + 6;
}
/* libellé d'un équipement à la page 2 du plan PDF : libDe (m131 : « WC + lave-mains »), la descente avec sa façade et « visitable » */
function libEquipement(e){
  if (e.t !== 'descente') return libDe(e);
  return 'Descente EP' + (e.p.cote === 'arriere' ? ' arrière' : e.p.cote === 'avant' ? ' avant' : '') + (e.p.visitable === 'non' ? ', non visitable' : e.p.visitable === 'oui' ? ', visitable' : '');
}
/* ligne des plans PDF hors de l'éditeur quand le dessin retient n anomalies que la liste du dossier n'a pas encore (croquis à rouvrir) */
function texteAReprendre(n){ return 'À reprendre : le croquis retient ' + (n > 1 ? n + ' anomalies absentes' : 'une anomalie absente') + ' de la liste du dossier (rouvrir le croquis)'; }
function pageTableaux(pdf, doc, an, liste, mode, ext, oL, conclC){
  var y = 10, ret = liste.filter(function(a){ return a.st === 'retenue'; }), idx = indexDoc(doc);
  /* hors de l'éditeur : anomalies que le dessin retient et que la liste du dossier n'a pas encore (croquis à rouvrir), quelle que soit la
     conclusion (une NC déjà retenue n'en dispense pas) */
  var hors = liste.filter(function(a){ return a.st === 'horsdossier'; });
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(13); pdf.setTextColor(20, 20, 20);
  pdf.text(pdfTxt((mode === 'avp' ? 'Avant-projet' : 'État des lieux') + (doc.numero ? ' · dossier ' + doc.numero : '') + (doc.adresse ? ' · ' + doc.adresse : '') + (doc.commune ? ', ' + doc.commune : '')), 10, y + 4); y += 10;
  var O = [212, 101, 10];
  if (mode === 'avp'){
    /* le dessin du projet doit corriger les raccordements ; les défauts d'ouvrage (tampon, cunette, accès) le sont par la préconisation.
       Un rejet des EP dans un puits (catégorie « autre ») est un raccordement : il reste à corriger sur le dessin (m120) ; de même le rejet
       des EP dans une autre destination, non conforme ou en réserve (m125). Une anomalie de raccordement que le projet garde ou crée et
       qui reste à arbitrer a sa ligne à part : elle n'est jamais comptée corrigée (consigne du 13 nov. 2026 ; m136) */
    var raccA = anomaliesDoc(doc, analyser(doc, 'avp'), ext, oL).filter(function(a){ return a.auto && (a.cat === 'inversion' || /^(fosse|ep-puits|ep-exu):/.test(a.cle)); });
    var apres = raccA.filter(function(a){ return a.st === 'retenue' || a.st === 'horsdossier'; }), arbA = raccA.filter(function(a){ return a.st === 'arbitrer'; });
    var edlL = anomaliesDoc(doc, analyser(doc, 'edl'), ext, oL), edl = edlL.filter(function(a){ return a.st === 'retenue'; });
    y = tableauPdf(pdf, y, [{t: 'N°', w: 10}, {t: 'Préconisation', w: 120}, {t: 'Anomalie traitée', w: 120}, {t: 'Réseau', w: 26}],
      edl.map(function(a){ return {cells: [String(a.num), a.preco || 'à définir', a.obs, a.reseau], coul: [O], gras: [true, true]}; }), 'Préconisations');
    var anA = analyser(doc, 'avp'), idxA = indexDoc(doc);
    var orphelins = Object.keys(anA.resObj).filter(function(id){ return anA.resObj[id].etat !== 'ok'; }).map(function(id){ var e = anA.resObj[id]; return {cells: ['Après travaux : ' + libEquipement(srcObj(anA, id)) + (e.etat === 'nonrelie' ? ' n\'est plus relié' : e.etat === 'multiple' ? ' est relié à plusieurs réseaux' : ' n\'a pas d\'exutoire dessiné') + ' : raccordement à compléter dans le projet']}; });
    /* ancienne sortie d'un autre réseau laissée libre à côté du raccordement du projet */
    Object.keys(anA.resObj).forEach(function(id){ var e = anA.resObj[id]; if (e.etat === 'ok' && e.sortiesLibres) orphelins.push({cells: ['Après travaux : ' + libEquipement(srcObj(anA, id)) + (e.sortiesLibres.length > 1 ? ' garde des sorties ' + listeEt(e.sortiesLibres.map(libRes)) + ' laissées libres : les passer « À supprimer » ou les raccorder dans le projet' : ' garde une sortie ' + listeEt(e.sortiesLibres.map(libRes)) + ' laissée libre : la passer « À supprimer » ou la raccorder dans le projet')]}); });
    /* hors de l'éditeur : le dessin retient une anomalie que la liste du dossier n'a pas encore (croquis à rouvrir) */
    var nHors = edlL.filter(function(a){ return a.st === 'horsdossier'; }).length, aReprendre = nHors ? [{cells: [texteAReprendre(nHors)]}] : [];
    var lignesC = aReprendre.concat(apres.map(function(a){ return {cells: ['Reste après travaux : ' + a.obs]}; }))
      .concat(arbA.map(function(a){ return {cells: ['À arbitrer après travaux : ' + a.obs + ' (retenir ou écarter l\'anomalie dans Contrôles)']}; })).concat(orphelins);
    /* la phrase seulement quand le tableau n'a aucune autre ligne : aucune anomalie de raccordement ne reste à corriger ni à arbitrer
       (les défauts d'ouvrage et les anomalies saisies à la main n'entrent pas dans ce contrôle) */
    y = tableauPdf(pdf, y, [{t: 'Contrôle du projet', w: 276}], lignesC.length ? lignesC : [{cells: ['Après travaux, le dessin ne fait plus apparaître d\'anomalie de raccordement.']}], 'Contrôle de l\'avant-projet');
    return;
  }
  var lignesA = ret.map(function(a){ return {cells: [String(a.num), a.reseau, a.obs, a.preco || '', a.nc ? 'Non-conformité' : 'Réserve'], coul: [O], gras: [true]}; });
  if (hors.length) lignesA.push({cells: ['', '', texteAReprendre(hors.length), '', ''], coul: [null, null, [180, 35, 24]], gras: [false, false, true]});
  y = tableauPdf(pdf, y, [{t: 'N°', w: 10}, {t: 'Réseau', w: 16}, {t: 'Observation', w: 112}, {t: 'Préconisation', w: 112}, {t: 'Nature', w: 26}],
    lignesA.length ? lignesA : [{cells: ['', '', 'Aucune anomalie relevée.', '', '']}], 'Anomalies et préconisations');
  /* équipements dans l'ordre du dessin : les points sources et les drains de collecte comptés (m123, lus comme un point « Drain ») */
  var sources = doc.el.filter(function(e){ return an.resObj[e.id] && (e.k === 'pt' ? T[e.t] && T[e.t].role === 'source' : drainDe(e) === 'collecte'); });
  y = tableauPdf(pdf, y, [{t: 'Équipement', w: 62}, {t: 'Niveau', w: 22}, {t: 'Rejet constaté', w: 74}, {t: 'Méthode de contrôle', w: 58}, {t: 'Observation', w: 60}],
    sources.length ? sources.map(function(e0){
      var e = e0.k === 'pt' ? e0 : srcObj(an, e0.id), r = an.resObj[e.id], rej = r.etat === 'ok' ? libExu(r.res, an) + (/^(EU|EP|UN)$/.test(r.res) && r.gest ? ' ' + GEST_LIB[r.gest] : '') + (r.presume ? ' (présumé)' : '') + auDelaTxt(r, an) : r.etat === 'nonrelie' ? 'non relevé' : r.etat === 'multiple' ? 'à préciser' : 'exutoire non relevé';
      var nums = ret.filter(function(a){ return a.objId === e.id; }).map(function(a){ return a.num; }), hdObj = hors.some(function(a){ return a.objId === e.id; });
      return {cells: [libEquipement(e), libNiv(e), rej + (nums.length ? ' · anomalie n° ' + nums.join(', ') : '') + (hdObj ? ' · anomalie à reprendre' : ''), methLib(e.p.meth) || 'non indiquée', e.p.obs || ''], coul: [null, null, nums.length || hdObj ? [180, 35, 24] : null]};
    }) : [{cells: ['Aucun équipement dessiné.', '', '', '', '']}], 'Équipements, rejets et méthodes de contrôle');
  /* la conclusion que le technicien a choisie dans le constat du dossier, ou celle qu'atteste le constat signé (conclusionConstat de pdfPlan,
     donnée par l'hôte), sinon celle que le dessin propose (décision du 7 novembre 2026) */
  var c = conclusion(liste, an), cc = /^(conformes|non_conformes|reserves)$/.test(conclC || '') ? conclC : '';
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(10.5); pdf.setTextColor(20, 20, 20);
  if (y > 190){ pdf.addPage('a4', 'landscape'); y = 14; }
  pdf.text(pdfTxt(cc ? 'Conclusion du constat : ' + CONCL[cc] : 'Conclusion proposée : ' + (CONCL[c] || 'sans objet')), 10, y);
}
VC.pdfPlan = pdfPlan;

/* ---------- Aperçu du plan (m167, moteur) : relevé des ordres du plan PDF, rejeu sur un canevas, chevauchements ---------- */
/* Symboles comptés comme un carré par l'aperçu du plan (A17) ; les autres comptent comme un disque. Formes approchées, en attente d'une
   décision : le carré ne tourne pas avec le symbole (regard, boîte, grille, fosse ou clapet tourné en sort) ; caniveau, fosse et gargouille
   sont plus étroits que leur carré ; l'hexagone d'une destination tient dans son disque ; le drapeau du point de test monte à 3,4 mm
   (R = 2) ; la croix « à supprimer » de l'avant-projet va jusqu'aux coins du carré ± R. Depuis m180 (question 11.4, option a), l'aperçu
   lit la forme que le plan PDF dessine (chevauchementsPlan) ; ce carré ou ce disque ne sert plus qu'à une marque de symbole sans morceau */
var FORMES_CARREES = {grille: 1, caniveau: 1, regard: 1, boite: 1, clapet: 1, fosse: 1, exutoire: 1, gargouille: 1, test: 1, zone: 1};
/* Rend la forme d'un symbole pour l'aperçu du plan : 'carre' (côté 2 R) ou 'disque' (rayon R), R étant celui de rayonSymbole */
function formeSymbole(t){ var f = (T[t] || {forme: 'app'}).forme; return FORMES_CARREES[f] === 1 ? 'carre' : 'disque'; }
/* Rend une copie des arguments d'un ordre, pour le releveur de l'aperçu du plan : tableaux et objets simples sont copiés en profondeur ;
   nombres, textes, null, undefined et images restent tels quels */
function copiePdf(v){
  if (Array.isArray(v)) return v.map(copiePdf);
  if (v && typeof v === 'object' && Object.prototype.toString.call(v) === '[object Object]'){
    var r = {}; Object.keys(v).forEach(function(k){ r[k] = copiePdf(v[k]); }); return r;
  }
  return v;
}
/* Numéros PDF des bouts et des jonctions de trait (comme jsPDF), pour le releveur et le rejeu de l'aperçu du plan */
var CAPJOIN_PDF = {0: 0, butt: 0, but: 0, miter: 0, 1: 1, round: 1, rounded: 1, circle: 1, 2: 2, projecting: 2, project: 2, square: 2, bevel: 2};
/* Vraie instance de jsPDF qui fait les mesures du releveur (largeurs, découpe en lignes) : {J, pdf}, gardée */
var mesurePdf = null;
/* Rend le releveur du plan PDF, pour l'aperçu du plan (A2). pdfPlan le reçoit à la place de jsPDF (o.cible) : il note chaque ordre, page
   par page, sans rien imprimer. Il offre les 27 méthodes que pdfPlan appelle sur jsPDF : addImage addPage circle clip discardPath
   getNumberOfPages getTextWidth line lines output rect restoreGraphicsState saveGraphicsState setDrawColor setFillColor setFont
   setFontSize setLineCap setLineDashPattern setLineJoin setLineWidth setPage setProperties setTextColor splitTextToSize text triangle.
   rel.pages[i] = {n, ordres, etat, format, epFin} ; un ordre = {m : la méthode, a : une copie de ses arguments, mq : la marque ouverte,
   -1 sans marque}. addPage et setPage changent de page sans être notés ; les mesures et output ne sont pas notés. Un ordre text porte
   aussi lignes [{t, x, y, w, ang}] (texte imprimé, départ et ligne de base en mm, largeur imprimée sans crénage, angle en degrés),
   police {nom, style, pt}, coul (couleur du texte), mode ('plein' ou 'trait') et ep (épaisseur du trait en mode trait, sinon null).
   etat : épaisseur, couleur, bouts et jonctions du trait que jsPDF reporte sur une page ajoutée (null pour la page 1).
   rel.marques : les marques de pdfPlan (o.marque = rel.marque), chacune avec sa page et ses ordres (indices dans la page) ;
   rel.segs : les segments des traits sur le papier, [x0, y0, x1, y1, id] (null sans marques) ; rel.masquees (m172, A7) : les étiquettes
   masquées des éléments que le plan montre, [{id, txt}], dans l'ordre de doc.el (marques 'masquee' de pdfPlan, jamais dans rel.marques).
   rel.reprise (m176, A23 : pas une méthode de jsPDF) : {repere, depuis, reprendre}, la reprise des ordres du fond par pdfPlan
   (o.cacheFond) ; aucune de ses fonctions n'est notée.
   J : la classe jsPDF (celle du module par défaut). opt.strict : une méthode absente, une option de text() autre qu'angle, renderingMode
   ou align, ou un cas non pris en charge lèvent une erreur ; sans lui, une méthode absente est notée telle quelle. Avec ou sans strict,
   ce que jsPDF refuse pour un texte (coordonnée, type, alignement), un tracé, un pointillé, un bout, une jonction ou une image lève la
   même erreur que lui, sans rien noter ; une couleur donnée en texte n'est pas contrôlée (pdfPlan n'en donne pas). */
function releveurPdf(J, opt){
  opt = opt || {}; J = J || global.jspdf.jsPDF;
  var strict = !!opt.strict, MMPT = 25.4 / 72, tranche = Array.prototype.slice;
  if (!mesurePdf || mesurePdf.J !== J) mesurePdf = {J: J, pdf: new J({orientation: 'landscape', unit: 'mm', format: 'a4'})};
  var mes = mesurePdf.pdf;
  /* et : état que le PDF suit (police, taille, couleur du texte, épaisseur), repris par restoreGraphicsState ; jv : valeurs internes de
     jsPDF, jamais reprises, qu'il reporte sur une page ajoutée */
  var et = {police: 'helvetica', style: 'normal', pt: 16, coul: null, ep: .200025}, jv = {ep: .200025, trait: null, cap: 0, join: 0}, pile = [];
  var rel = {pages: [{n: 1, ordres: [], etat: null, format: null, epFin: null}], marques: [], segs: null, masquees: []}, cur = rel.pages[0], ouverte = -1, P = rel;
  /* m176 (A23) : tours, le nombre de changements de page (addPage, setPage), que rel.reprise compare */
  var tours = 0;
  function erreur(s){ throw new Error('releveurPdf : ' + s); }
  /* l'instance de mesure, mise à la police et à la taille du moment */
  function mesure(){ mes.setFont(et.police, et.style); mes.setFontSize(et.pt); return mes; }
  function noter(m, args){
    var o = {m: m, a: copiePdf(tranche.call(args)), mq: ouverte};
    if (ouverte >= 0){
      var mk = rel.marques[ouverte];
      if (mk.page !== cur.n){ if (strict) erreur('ordre ' + m + ' hors de la page de sa marque'); o.mq = -1; }
      else mk.ordres.push(cur.ordres.length);
    }
    cur.ordres.push(o);
    return o;
  }
  /* arguments que jsPDF 2.5.1 refuse pour un tracé (nombre manquant, style inconnu ; pour lines, jambes ou échelle hors d'un tableau,
     fermeture hors d'un booléen) ou un pointillé : la même erreur que lui, avant de rien noter, avec ou sans strict */
  var STYLES_PDF = [undefined, null, 'S', 'D', 'F', 'DF', 'FD', 'f', 'f*', 'B', 'B*', 'n'], NOMBRES_PDF = {circle: 3, line: 4, rect: 4, triangle: 6};
  function refus(m, a){
    var n = NOMBRES_PDF[m], bon = true, i, L, x, y;
    if (n){ for (i = 0; i < n; i++) if (isNaN(a[i])) bon = false; if (STYLES_PDF.indexOf(a[n]) < 0) bon = false; }
    else if (m === 'lines'){
      L = a[0]; x = a[1]; y = a[2]; if (typeof L === 'number'){ L = a[2]; x = a[0]; y = a[1]; }
      bon = !isNaN(x) && !isNaN(y) && Array.isArray(L) && Array.isArray(a[3] || [1, 1]) && STYLES_PDF.indexOf(a[4]) >= 0 && typeof (a[5] || false) === 'boolean';
    }
    else if (m === 'setLineDashPattern'){ bon = !isNaN(a[1] || 0) && Array.isArray(a[0] || []); m = 'setLineDash'; }
    if (!bon) throw new Error('Invalid arguments passed to jsPDF.' + m);
  }
  function simple(m){ return function(){ refus(m, arguments); noter(m, arguments); return P; }; }
  ['circle', 'clip', 'discardPath', 'line', 'lines', 'rect', 'setFillColor', 'setLineDashPattern', 'setProperties', 'triangle'].forEach(function(m){ rel[m] = simple(m); });
  /* l'image passe d'abord par une instance neuve de jsPDF : une erreur dans les mêmes cas que jsPDF (pdfPlan la rattrape et place la suite
     autrement), sans rien garder dans l'instance des mesures */
  rel.addImage = function(){ var essai = new J({orientation: 'landscape', unit: 'mm', format: 'a4'}); essai.addImage.apply(essai, arguments); noter('addImage', arguments); return P; };
  rel.addPage = function(){
    cur.epFin = et.ep;
    cur = {n: rel.pages.length + 1, ordres: [], etat: {ep: jv.ep, trait: copiePdf(jv.trait), cap: jv.cap, join: jv.join}, format: copiePdf(tranche.call(arguments)), epFin: null};
    rel.pages.push(cur); et.ep = jv.ep; tours++;
    return P;
  };
  /* page absente : ignorée, comme jsPDF (erreur en strict) ; la page reprise garde l'épaisseur qu'elle avait */
  rel.setPage = function(n){
    var pg = n > 0 && n <= rel.pages.length ? rel.pages[n - 1] : null;
    if (!pg){ if (strict) erreur('page ' + n + ' absente'); return P; }
    cur.epFin = et.ep; cur = pg; et.ep = pg.epFin; tours++;
    return P;
  };
  rel.getNumberOfPages = function(){ return rel.pages.length; };
  rel.getTextWidth = function(){ var m = mesure(); return m.getTextWidth.apply(m, arguments); };
  rel.splitTextToSize = function(){ var m = mesure(); return m.splitTextToSize.apply(m, arguments); };
  /* pdfPlan rend pdf.output('blob') : ici, le releveur lui-même */
  rel.output = function(){ return P; };
  rel.setFont = function(){
    var m = mesure(); m.setFont.apply(m, arguments); var f = m.getFont();
    noter('setFont', arguments); et.police = f.fontName; et.style = f.fontStyle;
    return P;
  };
  rel.setFontSize = function(s){ noter('setFontSize', arguments); et.pt = s; return P; };
  rel.setTextColor = function(){ noter('setTextColor', arguments); et.coul = copiePdf(tranche.call(arguments)); return P; };
  rel.setDrawColor = function(){ noter('setDrawColor', arguments); jv.trait = copiePdf(tranche.call(arguments)); return P; };
  rel.setLineWidth = function(w){ noter('setLineWidth', arguments); et.ep = w; jv.ep = w; return P; };
  /* bout ou jonction inconnus : la même erreur que jsPDF, avant de rien noter */
  function bout(s, quoi){ if (CAPJOIN_PDF[s] === undefined) throw new Error('Line ' + quoi + ' style of \'' + s + '\' is not recognized. See or extend .CapJoinStyles property for valid styles'); }
  rel.setLineCap = function(s){ bout(s, 'cap'); noter('setLineCap', arguments); if (typeof CAPJOIN_PDF[s] === 'number') jv.cap = CAPJOIN_PDF[s]; return P; };
  rel.setLineJoin = function(s){ bout(s, 'join'); noter('setLineJoin', arguments); if (typeof CAPJOIN_PDF[s] === 'number') jv.join = CAPJOIN_PDF[s]; return P; };
  rel.saveGraphicsState = function(){ noter('saveGraphicsState', arguments); pile.push({police: et.police, style: et.style, pt: et.pt, coul: et.coul, ep: et.ep}); return P; };
  rel.restoreGraphicsState = function(){
    if (strict && !pile.length) erreur('restoreGraphicsState sans saveGraphicsState');
    noter('restoreGraphicsState', arguments);
    var s = pile.pop(); if (s){ et.police = s.police; et.style = s.style; et.pt = s.pt; et.coul = s.coul; et.ep = s.ep; }
    return P;
  };
  /* text(t, x, y, options) : les lignes que jsPDF imprime, avec leur départ (alignement compris), leur ligne de base et leur largeur */
  rel.text = function(t, x, y, op){
    var args = arguments;
    if (strict && args.length > 4) erreur('text() à plus de quatre arguments');
    /* ancienne signature (x, y, texte), que jsPDF remet dans l'ordre */
    if (typeof t === 'number' && typeof x === 'number' && (typeof y === 'string' || Array.isArray(y))){
      if (strict) erreur('text() à l\'ancienne (x, y, texte)');
      var tmp = y; y = x; x = t; t = tmp;
    }
    /* options hors d'un objet : ancienne forme de jsPDF (angle en nombre, alignement en texte) */
    if (typeof op !== 'object' || op === null){
      if (strict && op !== undefined) erreur('options de text() hors d\'un objet');
      var an = args[4], al0 = args[5];
      if (typeof an === 'string'){ al0 = an; an = null; }
      if (typeof op === 'string') al0 = op; else if (typeof op === 'number') an = op;
      op = {angle: an, align: al0};
    }
    var rm = op.renderingMode !== undefined ? op.renderingMode : op.stroke;
    var mode = rm === undefined || rm === null || rm === 0 || rm === false || rm === 'fill' ? 'plein' : rm === 1 || rm === true || rm === 'stroke' ? 'trait' : 'autre';
    var ang = typeof op.angle === 'number' && op.angle ? op.angle : 0;
    if (strict){
      Object.keys(op).forEach(function(c){ if (c !== 'angle' && c !== 'renderingMode' && c !== 'align') erreur('option de text() non prise en charge (' + c + ')'); });
      if (op.angle !== undefined && typeof op.angle !== 'number') erreur('angle de text() hors d\'un nombre');
      if (mode === 'autre') erreur('renderingMode de text() non pris en charge (' + rm + ')');
    }
    if (isNaN(x) || isNaN(y) || t === undefined || t === null) throw new Error('Invalid arguments passed to jsPDF.text');
    var L = [], al = op.align || 'left';
    if (t.length !== 0){
      if (typeof t === 'string') L = t.split(/\r\n|\r|\n/g);
      else if (Array.isArray(t) && t.every(function(s){ return typeof s === 'string'; })) L = t.slice();
      else throw new Error('Type of text must be string or Array. "' + t + '" is not recognized.');
      if (al !== 'left' && al !== 'center' && al !== 'right' && al !== 'justify') throw new Error('Unrecognized alignment option, use "left", "center", "right" or "justify".');
      if (strict){
        if (al === 'justify') erreur('alignement justify non pris en charge');
        if (ang && L.length > 1) erreur('texte de plusieurs lignes tourné');
        if (ang && al !== 'left') erreur('texte tourné et aligné (' + al + ')');
      }
    }
    var m = mesure(), enc = (m.getFont() || {}).encoding, tab = enc === 'WinAnsiEncoding' || enc === 'StandardEncoding', espace = Array(op.TabLen || 9).join(' ');
    var lead = et.pt * (typeof op.lineHeightFactor === 'number' ? op.lineHeightFactor : 1.15) * MMPT, ar = ang * Math.PI / 180, sn = Math.sin(ar), cs = Math.cos(ar), x0 = Number(x), y0 = Number(y);
    function largeur(s){ return m.getStringUnitWidth(s, {doKerning: false}) * et.pt * MMPT; }
    /* jsPDF aligne d'après la ligne brute, puis développe les tabulations (polices WinAnsi et Standard) : la largeur imprimée est celle de
       la ligne développée */
    var lignes = L.map(function(l, i){
      var imp = tab ? l.split('\t').join(espace) : l, w = largeur(imp), wb = al === 'right' || al === 'center' ? (imp === l ? w : largeur(l)) : 0;
      var dx = al === 'right' ? -wb : al === 'center' ? -wb / 2 : 0;
      return {t: imp, x: x0 + dx + i * lead * sn, y: y0 + i * lead * cs, w: w, ang: ang};
    });
    var o = noter('text', args);
    o.lignes = lignes; o.police = {nom: et.police, style: et.style, pt: et.pt}; o.coul = copiePdf(et.coul); o.mode = mode; o.ep = mode === 'trait' ? et.ep : null;
    return P;
  };
  /* marque de pdfPlan : {k: 'segs', liste} garde les segments à part ; m172 (A7) : {k: 'masquee', id, txt} va dans rel.masquees, sans
     s'ouvrir ni se fermer (jamais une erreur stricte) ; une autre marque s'ouvre, null la ferme */
  rel.marque = function(mq){
    if (mq && mq.k === 'segs'){ rel.segs = copiePdf(mq.liste || []); return; }
    if (mq && mq.k === 'masquee'){ rel.masquees.push({id: mq.id, txt: String(mq.txt)}); return; }
    if (mq){
      if (strict && ouverte >= 0) erreur('marque ouverte dans une autre');
      var c = copiePdf(mq); c.page = cur.n; c.ordres = []; rel.marques.push(c); ouverte = rel.marques.length - 1;
    } else {
      if (strict && ouverte < 0) erreur('marque fermée sans être ouverte');
      ouverte = -1;
    }
  };
  /* m176 (A23) : rel.reprise, la reprise des ordres du fond par pdfPlan (o.cacheFond, aperçu seulement). Un objet, pas une méthode de
     jsPDF : aucune de ses trois fonctions n'est notée. repere() note où en est le relevé ; depuis(r) rend les ordres notés depuis le
     repère (les objets mêmes, dans un tableau neuf), avec l'état d'avant et d'après, ou null si autre chose a changé (pages, page,
     marques, segs, pile) ; reprendre(x) ajoute ces ordres et remet l'état d'après, seulement si la page, la pile et l'état sont ceux
     d'avant (sinon false, sans rien changer) ; x n'est jamais modifié. Gardes en plus (prudence) : depuis rend aussi null après un
     changement de page (tours) ou quand une entrée de la pile a été remplacée */
  function etatPdf(){ return {et: copiePdf(et), jv: copiePdf(jv)}; }
  function objetPdf(v){ return !!v && typeof v === 'object'; }
  function etatPdfOk(e){ return objetPdf(e) && objetPdf(e.et) && objetPdf(e.jv); }
  /* mêmes clés, valeurs égales (===), tableaux comparés élément par élément */
  function memesPdf(a, b){
    var ka = Object.keys(a), kb = Object.keys(b), i, j, x, y;
    if (ka.length !== kb.length) return false;
    for (i = 0; i < ka.length; i++){
      if (!Object.prototype.hasOwnProperty.call(b, ka[i])) return false;
      x = a[ka[i]]; y = b[ka[i]];
      if (Array.isArray(x) || Array.isArray(y)){
        if (!Array.isArray(x) || !Array.isArray(y) || x.length !== y.length) return false;
        for (j = 0; j < x.length; j++) if (x[j] !== y[j]) return false;
      } else if (x !== y) return false;
    }
    return true;
  }
  function memesClesPdf(a, b){ return objetPdf(b) && Object.keys(a).sort().join() === Object.keys(b).sort().join(); }
  rel.reprise = {
    repere: function(){
      return {pages: rel.pages.length, page: cur.n, n: cur.ordres.length, marques: rel.marques.length, masquees: rel.masquees.length, segs: rel.segs,
        ouverte: ouverte, prof: pile.length, avant: etatPdf(), tours: tours, etats: pile.slice()};
    },
    depuis: function(r){
      var i;
      if (!objetPdf(r) || !etatPdfOk(r.avant) || !Array.isArray(r.etats) || typeof r.n !== 'number' || !(r.n >= 0) || Math.floor(r.n) !== r.n) return null;
      if (r.pages !== rel.pages.length || r.page !== cur.n || r.tours !== tours || r.ouverte !== -1 || ouverte !== -1) return null;
      if (r.marques !== rel.marques.length || r.masquees !== rel.masquees.length || r.segs !== rel.segs) return null;
      if (r.prof !== pile.length || r.etats.length !== pile.length || cur.ordres.length < r.n) return null;
      for (i = 0; i < pile.length; i++) if (r.etats[i] !== pile[i]) return null;
      return {pages: r.pages, page: r.page, prof: r.prof, avant: copiePdf(r.avant), ordres: cur.ordres.slice(r.n), apres: etatPdf()};
    },
    reprendre: function(x){
      var ap, i;
      if (!objetPdf(x) || !Array.isArray(x.ordres) || !etatPdfOk(x.avant) || !etatPdfOk(x.apres)) return false;
      if (ouverte !== -1 || x.pages !== rel.pages.length || x.page !== cur.n || x.prof !== pile.length) return false;
      if (!memesPdf(et, x.avant.et) || !memesPdf(jv, x.avant.jv)) return false;
      ap = copiePdf(x.apres);
      if (!memesClesPdf(et, ap.et) || !memesClesPdf(jv, ap.jv)) return false;
      /* un par un : jamais push.apply (pile d'appel bornée) */
      for (i = 0; i < x.ordres.length; i++) cur.ordres.push(x.ordres[i]);
      Object.keys(et).forEach(function(k){ et[k] = ap.et[k]; });
      Object.keys(jv).forEach(function(k){ jv[k] = ap.jv[k]; });
      return true;
    }
  };
  if (typeof Proxy === 'function') P = new Proxy(rel, {get: function(cible, k){
    if (k in cible || typeof k !== 'string' || k === 'then' || k === 'toJSON') return cible[k];
    if (strict) erreur('méthode absente (' + k + ')');
    return function(){ noter(k, arguments); return P; };
  }});
  return P;
}
/* Polices du rejeu de l'aperçu du plan : Helvetica, ou la plus proche */
var POLICE_APERCU = 'Helvetica, Arial, "Liberation Sans", Roboto, sans-serif';
/* Images du rejeu de l'aperçu du plan, par donnée (data URL) : {img, pret, fini, attente} */
var imagesApercu = Object.create(null);
/* Rend la couleur CSS d'une couleur de jsPDF (arguments de setDrawColor, setFillColor ou setTextColor), pour le rejeu de l'aperçu du plan :
   gris ou RVB de 0 à 255, CMJN de 0 à 1, texte de couleur gardé tel quel ; noir sans couleur */
function couleurPdf(a){
  function v(x){ x = Math.round(Number(x)); return isFinite(x) ? Math.max(0, Math.min(255, x)) : 0; }
  if (!a || !a.length || a[0] === null || a[0] === undefined) return '#000000';
  var c1 = a[0], c2 = a[1], c3 = a[2], c4 = a[3];
  if (typeof c1 === 'string') return c1;
  if (c2 === undefined || (c4 === undefined && c1 === c2 && c2 === c3)) return 'rgb(' + v(c1) + ',' + v(c1) + ',' + v(c1) + ')';
  if (c4 === undefined || typeof c4 === 'object') return c4 && c4.a === 0 ? '#ffffff' : 'rgb(' + v(c1) + ',' + v(c2) + ',' + v(c3) + ')';
  return 'rgb(' + v(255 * (1 - c1) * (1 - c4)) + ',' + v(255 * (1 - c2) * (1 - c4)) + ',' + v(255 * (1 - c3) * (1 - c4)) + ')';
}
/* Rejoue une page relevée (rel.pages[i] de releveurPdf) sur un contexte 2D de canevas, pour l'aperçu du plan (A3). vue = {k, x, y} : pixels
   par mm, décalage en pixels ; vue.sauf et vue.seul (A23 ; m170), facultatifs, un nombre ≥ 0 : rang d'une marque (rel.marques) dont les
   ordres de peinture sont sautés (la page sans la marque saisie), ou les seuls peints (la marque saisie seule). Chaque ligne de texte est
   étirée à sa largeur imprimée. Rend une promesse : true quand tout est dessiné, false quand une image se chargeait encore (l'appelant
   rejoue alors la page). Le contexte retrouve son état d'avant. */
function rejouerPage(ctx, page, vue){
  vue = vue || {};
  var k = vue.k || 1, ox = vue.x || 0, oy = vue.y || 0, prof = 0, ouvert = false, attentes = [], ordres = (page && page.ordres) || [];
  var sauf = typeof vue.sauf === 'number' && vue.sauf >= 0 ? vue.sauf : -1, seul = typeof vue.seul === 'number' && vue.seul >= 0 ? vue.seul : -1;
  var BOUTS = ['butt', 'round', 'square'], JONCTIONS = ['miter', 'round', 'bevel'];
  function X(x){ return x * k + ox; }
  function Y(y){ return y * k + oy; }
  /* un chemin resté ouvert (style null) reçoit la suite, comme dans le PDF */
  function chemin(){ if (!ouvert){ ctx.beginPath(); ouvert = true; } }
  /* styles de jsPDF : null ne peint pas ; F, f, f* remplissent ; FD, DF, B, B* remplissent puis tracent ; les autres tracent */
  function peindre(st){
    if (st === null) return;
    if (st === 'F' || st === 'f') ctx.fill();
    else if (st === 'f*') ctx.fill('evenodd');
    else if (st === 'FD' || st === 'DF' || st === 'B'){ ctx.fill(); ctx.stroke(); }
    else if (st === 'B*'){ ctx.fill('evenodd'); ctx.stroke(); }
    else ctx.stroke();
    ouvert = false;
  }
  /* épaisseur nulle : le trait le plus fin, comme dans le PDF */
  function epaisseur(w){ return w > 0 ? w * k : 1; }
  function nom(v, noms){ return typeof CAPJOIN_PDF[v] === 'number' ? noms[CAPJOIN_PDF[v]] : null; }
  /* ordre de peinture (A23 ; m170) : rect, line, circle, triangle ou lines dont le style n'est pas null, text ou addImage */
  function peinture(o){
    var a = o.a || [], m = o.m;
    if (m === 'rect' || m === 'lines') return a[4] !== null;
    if (m === 'circle') return a[3] !== null;
    if (m === 'triangle') return a[6] !== null;
    return m === 'line' || m === 'text' || m === 'addImage';
  }
  /* police d'un ordre text, comme jsPDF l'imprime (A23 ; m170) */
  function police(o){ var pol = o.police || {}, sty = pol.style || 'normal';
    return (/italic|oblique/.test(sty) ? 'italic ' : '') + (/bold/.test(sty) ? 'bold ' : '') + (pol.pt || 16) * 25.4 / 72 * k + 'px ' + POLICE_APERCU; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#000000'; ctx.strokeStyle = '#000000'; ctx.lineWidth = .200025 * k; ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.miterLimit = 10;
  ctx.setLineDash([]); ctx.lineDashOffset = 0; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  var e0 = page && page.etat;
  if (e0){
    ctx.lineWidth = epaisseur(e0.ep);
    if (e0.trait) ctx.strokeStyle = couleurPdf(e0.trait);
    if (nom(e0.cap, BOUTS)) ctx.lineCap = nom(e0.cap, BOUTS);
    if (nom(e0.join, JONCTIONS)) ctx.lineJoin = nom(e0.join, JONCTIONS);
  }
  ordres.forEach(function(o){
    var a = o.a || [], m = o.m;
    /* ordre de peinture sauté (vue.sauf, vue.seul ; A23, m170) : il ne dessine rien et clôt le chemin comme s'il l'avait peint ; un texte
       garde ses effets d'état (couleur, police, épaisseur du trait), pour que les ordres suivants soient peints comme dans le rendu complet ;
       une image n'est pas chargée */
    if ((sauf >= 0 && o.mq === sauf) || (seul >= 0 && o.mq !== seul)){
      if (peinture(o)){
        var Ls = m === 'text' ? o.lignes || [] : [];
        if (Ls.length){
          ctx.fillStyle = couleurPdf(o.coul); ctx.font = police(o);
          if (o.mode === 'trait' && Ls.some(function(l){ return !!l.t; })) ctx.lineWidth = epaisseur(o.ep);
        }
        ctx.beginPath(); ouvert = false;
        return;
      }
    }
    if (m === 'rect'){ chemin(); ctx.rect(X(a[0]), Y(a[1]), a[2] * k, a[3] * k); peindre(a[4]); }
    else if (m === 'line'){ chemin(); ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(a[2]), Y(a[3])); peindre(a[4] || 'S'); }
    else if (m === 'circle'){ chemin(); ctx.moveTo(X(a[0]) + a[2] * k, Y(a[1])); ctx.arc(X(a[0]), Y(a[1]), a[2] * k, 0, 2 * Math.PI, true); peindre(a[3]); }
    else if (m === 'triangle'){ chemin(); ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(a[2]), Y(a[3])); ctx.lineTo(X(a[4]), Y(a[5])); ctx.lineTo(X(a[0]), Y(a[1])); ctx.closePath(); peindre(a[6]); }
    else if (m === 'lines'){
      /* jambes de 2 nombres (droite) ou de 6 (courbe de Bézier), relatives au point atteint ; ancien ordre (x, y, jambes) admis */
      var J0 = a[0], x = a[1], y = a[2], sc = a[3] || [1, 1];
      if (typeof J0 === 'number'){ var tmp = y; y = x; x = J0; J0 = tmp; }
      if (!Array.isArray(J0)) return;
      chemin(); ctx.moveTo(X(x), Y(y));
      J0.forEach(function(g){
        if (g.length === 2){ x += g[0] * sc[0]; y += g[1] * sc[1]; ctx.lineTo(X(x), Y(y)); return; }
        var x2 = x + g[0] * sc[0], y2 = y + g[1] * sc[1], x3 = x + g[2] * sc[0], y3 = y + g[3] * sc[1];
        x += g[4] * sc[0]; y += g[5] * sc[1]; ctx.bezierCurveTo(X(x2), Y(y2), X(x3), Y(y3), X(x), Y(y));
      });
      if (a[5]) ctx.closePath();
      peindre(a[4]);
    }
    else if (m === 'clip') ctx.clip(a[0] === 'evenodd' ? 'evenodd' : 'nonzero');
    else if (m === 'discardPath'){ ctx.beginPath(); ouvert = false; }
    else if (m === 'saveGraphicsState'){ ctx.save(); prof++; }
    else if (m === 'restoreGraphicsState'){ if (prof > 0){ ctx.restore(); prof--; } }
    else if (m === 'setDrawColor') ctx.strokeStyle = couleurPdf(a);
    else if (m === 'setFillColor') ctx.fillStyle = couleurPdf(a);
    else if (m === 'setLineWidth') ctx.lineWidth = epaisseur(a[0]);
    else if (m === 'setLineCap'){ if (nom(a[0], BOUTS)) ctx.lineCap = nom(a[0], BOUTS); }
    else if (m === 'setLineJoin'){ if (nom(a[0], JONCTIONS)) ctx.lineJoin = nom(a[0], JONCTIONS); }
    else if (m === 'setLineDashPattern'){ ctx.setLineDash((Array.isArray(a[0]) ? a[0] : []).map(function(v){ return v * k; })); ctx.lineDashOffset = (a[1] || 0) * k; }
    else if (m === 'text'){
      /* la couleur du texte devient celle du remplissage, comme dans le PDF ; un texte vide n'écrit rien */
      var L = o.lignes || [];
      if (!L.length) return;
      ctx.fillStyle = couleurPdf(o.coul);
      ctx.font = police(o);
      L.forEach(function(l){
        if (!l.t) return;
        var mw = ctx.measureText(l.t).width, sx = mw > 0 ? l.w * k / mw : 1, r = (l.ang || 0) * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
        ctx.setTransform(sx * c, -sx * s, s, c, X(l.x), Y(l.y));
        if (o.mode === 'trait'){ ctx.lineWidth = epaisseur(o.ep); ctx.strokeText(l.t, 0, 0); } else ctx.fillText(l.t, 0, 0);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      });
    }
    else if (m === 'addImage'){
      /* (donnée, format, x, y, l, h) ou (donnée, x, y, l, h) ; une image pas encore chargée est attendue, puis dessinée au rejeu suivant */
      var b = typeof a[1] === 'number' ? 1 : 2, ix = a[b], iy = a[b + 1], iw = a[b + 2], ih = a[b + 3], dat = a[0];
      if (!(isFinite(ix) && isFinite(iy) && isFinite(iw) && isFinite(ih))) return;
      if (dat && typeof dat === 'object'){ if (typeof dat.getContext === 'function' || /^img$/i.test(dat.nodeName || '')) ctx.drawImage(dat, X(ix), Y(iy), iw * k, ih * k); return; }
      if (typeof dat !== 'string' || !dat) return;
      var src = /^data:/.test(dat) ? dat : 'data:image/' + (typeof a[1] === 'string' ? a[1] : 'png').toLowerCase() + ';base64,' + dat, en = imagesApercu[src];
      if (!en){
        var Img = global.Image; if (typeof Img !== 'function') return;
        var img = new Img(); en = imagesApercu[src] = {img: img, pret: false, fini: false, attente: null};
        en.attente = new Promise(function(ok){ img.onload = function(){ en.pret = true; en.fini = true; ok(); }; img.onerror = function(){ en.fini = true; ok(); }; });
        img.src = src;
      }
      if (en.pret) ctx.drawImage(en.img, X(ix), Y(iy), iw * k, ih * k);
      else if (!en.fini) attentes.push(en.attente);
    }
  });
  while (prof > 0){ ctx.restore(); prof--; }
  ctx.restore();
  return attentes.length ? Promise.all(attentes).then(function(){ return false; }) : Promise.resolve(true);
}
/* Boîte englobante [x0, y0, x1, y1] (mm) d'un morceau de forme de l'aperçu du plan : disque {c: [x, y, r]}, boîte {b} (rendue telle
   quelle, à ne pas modifier) ou, depuis m180, cœur convexe élargi {p: [[x, y], …], r} (ses sommets ± r). chevauchementsPlan et
   l'interface de l'aperçu s'en servent */
function boiteMorceau(f){
  if (f.c) return [f.c[0] - f.c[2], f.c[1] - f.c[2], f.c[0] + f.c[2], f.c[1] + f.c[2]];
  if (!f.p) return f.b;
  var b = [Infinity, Infinity, -Infinity, -Infinity];
  f.p.forEach(function(v){ b = [Math.min(b[0], v[0]), Math.min(b[1], v[1]), Math.max(b[2], v[0]), Math.max(b[3], v[1])]; });
  return [b[0] - f.r, b[1] - f.r, b[2] + f.r, b[3] + f.r];
}
/* Rend les chevauchements du plan pour l'aperçu du plan (A17), d'après les marques et les ordres de la page 1 d'un relevé (releveurPdf) :
   {paires: [{a, b, p}], coupes: [{i, d}], cadre, formes}. a < b et i sont des indices de rel.marques. Une paire : une étiquette, un texte
   libre ou une bulle qui pénètre de plus de 0,3 mm (p, en mm) un autre de ceux-là, un symbole (centre dans le cadre) ou un élément fixe
   (nord, échelle, mention) ; symbole contre symbole ne compte pas. Une coupe : une étiquette, un texte libre ou une bulle qui sort du cadre
   de dessin de plus de 0,3 mm (d, en mm), sauf l'étiquette ou la bulle qui n'a pas été placée à la main (statut 'office', 'collecteur' ou
   'ecart') et que le cadre masque en entier près d'un objet hors du cadre (sa forme est null, voir formes). cadre : ce cadre de dessin
   [x0, y0, x1, y1] (mm). formes : pour chaque marque, sa forme (morceaux {c: [x, y, r]}, {b: [x0, y0, x1, y1]} ou, pour un symbole
   depuis m180, {p: [[x, y], …], r}), ou null (page 2 et
   suivantes, symbole dont le centre est hors du cadre, marque sans forme ; question 11.5, option a ; m178 : étiquette ou bulle au statut
   'office', 'collecteur' ou 'ecart', donc pas placée à la main, dont l'objet est hors du cadre (m179, question 13, option a : champ
   objHors posé par pdfPlan, vrai pour un point dont le centre est au-delà du bord, même si son dessin entre en partie dans le cadre, et
   pour un tracé dont aucun segment dessiné n'a un morceau de plus de 0,3 mm dans le cadre, traceVu) et dont aucun morceau n'entre dans
   le cadre de plus de 0,3 mm : le PDF n'en montre rien ; elle n'a alors ni coupe ni paire). L'interface de l'aperçu (m168) s'en sert
   pour ses repères, le choix au toucher et le surlignage. m180 (question 11.4, option a) : un symbole compte par sa forme réelle, telle
   que le plan PDF la dessine, lue dans les ordres de sa marque : avec son angle, son trait et, sur l'avant-projet, sa croix
   « à supprimer » ; un morceau {p, r} est un cœur convexe (un sommet, deux ou plus) élargi de r. Une marque de symbole sans morceau
   garde l'ancienne forme (disque de rayon R, ou carré ± R si sa forme est 'carre'). m181 (A18) : les règles sont dans moteurChev, qui
   suit, une seule fois pour chevauchementsPlan et « Espacer » (espacerPlan) ; chevauchementsPlan rend le même objet qu'avant. */
/* m181 (A18) : moteur des chevauchements d'un relevé (corps de chevauchementsPlan avant m181) : {RC, etat, paire, coupe}. RC : le cadre de
   dessin ; etat(m, x, y) : l'état d'une marque, sa forme comptée et ses boîtes, à sa place ou, avec x et y, son centre en (x, y) ;
   paire(a, b) et coupe(a) : les règles des paires et des coupes sur des états */
function moteurChev(rel){
  var O = (rel.pages[0] || {ordres: []}).ordres, RC = null, MMPT = 25.4 / 72, ACC = /[ÀÁÂÃÄÅÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝŠŽŸ]/;
  /* cadre de dessin : le rectangle sans peinture qui précède la découpe */
  for (var i = 0; i + 1 < O.length && !RC; i++){
    var a = O[i].a;
    if (O[i].m === 'rect' && a[4] === null && O[i + 1].m === 'clip') RC = [Math.min(a[0], a[0] + a[2]), Math.min(a[1], a[1] + a[3]), Math.max(a[0], a[0] + a[2]), Math.max(a[1], a[1] + a[3])];
  }
  if (!RC) RC = [7, 7, 7 + CADRE.w, 7 + CADRE.h];
  /* boîte d'une ligne de texte : de la ligne de base − 0,72 em (− 0,93 em avec une capitale accentuée) à + 0,21 em, élargie de 0,14 em
     avec un halo ; ligne tournée : sa boîte englobante */
  function boiteLigne(l, em, halo){
    var e = halo ? .14 * em : 0, s0 = -e, s1 = l.w + e, t0 = -(ACC.test(l.t) ? .93 : .72) * em - e, t1 = .21 * em + e;
    if (!l.ang) return [l.x + s0, l.y + t0, l.x + s1, l.y + t1];
    var r = l.ang * Math.PI / 180, ux = Math.cos(r), uy = -Math.sin(r), vx = Math.sin(r), vy = Math.cos(r), xs = [], ys = [];
    [[s0, t0], [s1, t0], [s0, t1], [s1, t1]].forEach(function(q){ xs.push(l.x + ux * q[0] + vx * q[1]); ys.push(l.y + uy * q[0] + vy * q[1]); });
    return [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)];
  }
  /* m180 (question 11.4, option a) : épaisseur du trait au moment de chaque ordre de la page 1 (EP[j]), en un seul passage : 0,200025 mm
     au départ (celle de jsPDF), changée par setLineWidth, empilée par saveGraphicsState et dépilée par restoreGraphicsState (sans effet
     sur une pile vide) */
  var EP = [], ep = .200025, pileEp = [];
  O.forEach(function(o, j){
    EP[j] = ep;
    if (o.m === 'setLineWidth') ep = o.a[0];
    else if (o.m === 'saveGraphicsState') pileEp.push(ep);
    else if (o.m === 'restoreGraphicsState' && pileEp.length) ep = pileEp.pop();
  });
  /* forme d'une marque : morceaux {c: [x, y, r]} (disque) ou {b: [x0, y0, x1, y1]} (boîte) ; m180 : un symbole, ses morceaux lus dans
     ses ordres (morceauxSymbole), dont des cœurs convexes élargis {p: [[x, y], …], r}. m181 (A18) : x, y (facultatifs), une autre place
     du centre (cx, cy) d'une étiquette ou d'une bulle, pour « Espacer » : la bulle y a son disque ; les lignes de texte, lues dans les
     ordres, y sont translatées de (x − cx, y − cy), comme textePdf les y poserait (il les place par rapport au centre) */
  function formes(m, x, y){
    var tr = x !== undefined;
    if (m.k === 'bulle') return [{c: [tr ? x : m.cx, tr ? y : m.cy, m.r + .125]}];
    var F = [], Om = (m.ordres || []).map(function(j){ return O[j]; }), L = [];
    Om.forEach(function(o){ if (o.m === 'text') o.lignes.forEach(function(l){ if (l.t) L.push({l: l, o: o}); }); });
    function boite(q){
      var halo = q.o.mode === 'trait' || L.some(function(r){ return r !== q && r.o.mode === 'trait' && r.l.t === q.l.t && r.l.x === q.l.x && r.l.y === q.l.y; });
      var b = boiteLigne(q.l, q.o.police.pt * MMPT, halo);
      return {b: tr ? [b[0] + (x - m.cx), b[1] + (y - m.cy), b[2] + (x - m.cx), b[3] + (y - m.cy)] : b};
    }
    if (m.k === 'symb') return morceauxSymbole(m, L, boite);
    L.forEach(function(q){ F.push(boite(q)); });
    if (m.k === 'fixe') Om.forEach(function(o){
      var a = o.a;
      if (o.m === 'circle') F.push({c: [a[0], a[1], a[2]]});
      else if (o.m === 'rect') F.push({b: [Math.min(a[0], a[0] + a[2]), Math.min(a[1], a[1] + a[3]), Math.max(a[0], a[0] + a[2]), Math.max(a[1], a[1] + a[3])]});
      else if (o.m === 'triangle') F.push({b: [Math.min(a[0], a[2], a[4]), Math.min(a[1], a[3], a[5]), Math.max(a[0], a[2], a[4]), Math.max(a[1], a[3], a[5])]});
    });
    return F;
  }
  /* m180 : peinture d'un tracé d'après son style, comme jsPDF : null ne peint rien ; 'F', 'f' ou 'f*' le fond seul ; 'FD', 'DF', 'B' ou
     'B*' le fond et le trait ; toute autre valeur (sans style, 'S', 'D', 'n') le trait seul */
  function peintureStyle(st){
    if (st === null) return {};
    if (st === 'F' || st === 'f' || st === 'f*') return {fond: true};
    if (st === 'FD' || st === 'DF' || st === 'B' || st === 'B*') return {fond: true, trait: true};
    return {trait: true};
  }
  /* m180 (question 11.4, option a) : morceaux d'un symbole, lus dans les ordres de sa marque, tels que le plan PDF les dessine ; e est la
     demi-épaisseur du trait au moment de l'ordre (EP). circle : {c: [x, y, r + e]} avec trait, {c: [x, y, r]} avec le fond seul. rect,
     triangle, line et lines sont des chemins : fermé, {p: son enveloppe, r: e avec trait, sinon 0} ; ouvert, avec trait, un morceau par
     jambe (une droite : ses deux bouts ; une courbe : ses quatre points), r: e, et avec fond, en plus, l'enveloppe de tous ses points,
     r: 0. L'enveloppe est le dessin exact d'un chemin convexe, parcouru une fois et sans courbe : c'est ce que pdfPlan trace pour chaque
     symbole (garde de (q) f dans tests/vm/apercu.js) ; un chemin concave ou une courbe compterait un peu plus large que son dessin (M6
     de la relecture de m180). line(…) est toujours tracée : jsPDF lui donne 'S' sans style ou avec null. text : la boîte de chaque ligne
     non vide, comme pour une étiquette (boite). Les autres ordres ne donnent rien. Puis un morceau contenu dans un autre de la même marque
     est ôté ; de deux qui se contiennent l'un l'autre, le premier est gardé. Sans aucun morceau : l'ancienne forme, disque de rayon R ou
     carré ± R */
  function morceauxSymbole(m, L, boite){
    var F = [];
    (m.ordres || []).forEach(function(j){
      var o = O[j], a = o.a, e = EP[j] / 2, st, ferme = false, pts, jambes = [], P;
      if (o.m === 'text'){ L.forEach(function(q){ if (q.o === o) F.push(boite(q)); }); return; }
      if (o.m === 'circle'){ P = peintureStyle(a[3]); if (P.trait || P.fond) F.push({c: [a[0], a[1], a[2] + (P.trait ? e : 0)]}); return; }
      if (o.m === 'rect'){ st = a[4]; ferme = true; pts = [[a[0], a[1]], [a[0] + a[2], a[1]], [a[0] + a[2], a[1] + a[3]], [a[0], a[1] + a[3]]]; }
      else if (o.m === 'triangle'){ st = a[6]; ferme = true; pts = [[a[0], a[1]], [a[2], a[3]], [a[4], a[5]]]; }
      else if (o.m === 'line'){ st = a[4] || 'S'; pts = [[a[0], a[1]], [a[2], a[3]]]; jambes = [pts]; }
      else if (o.m === 'lines'){
        /* jambes de 2 nombres (droite) ou de 6 (courbe de Bézier), relatives au point atteint et multipliées par l'échelle ([1, 1] par
           défaut) ; ancien ordre (x, y, jambes) admis, comme dans rejouerPage */
        var G = a[0], x = a[1], y = a[2], k = a[3] || [1, 1];
        if (typeof G === 'number'){ G = a[2]; x = a[0]; y = a[1]; }
        if (!Array.isArray(G)) return;
        st = a[4]; ferme = !!a[5]; pts = [[x, y]];
        G.forEach(function(g){
          var d0 = [x, y], c1, c2;
          if (g.length === 2){ x += g[0] * k[0]; y += g[1] * k[1]; jambes.push([d0, [x, y]]); pts.push([x, y]); return; }
          c1 = [x + g[0] * k[0], y + g[1] * k[1]]; c2 = [x + g[2] * k[0], y + g[3] * k[1]];
          x += g[4] * k[0]; y += g[5] * k[1]; jambes.push([d0, c1, c2, [x, y]]); pts.push(c1, c2, [x, y]);
        });
      }
      else return;
      P = peintureStyle(st);
      if (ferme){ if (P.trait || P.fond) F.push({p: enveloppe(pts), r: P.trait ? e : 0}); return; }
      if (P.trait) jambes.forEach(function(J){ F.push({p: enveloppe(J), r: e}); });
      if (P.fond) F.push({p: enveloppe(pts), r: 0});
    });
    var C = F.map(coeur);
    F = F.filter(function(f, i){ return !C.some(function(g, n){ return n !== i && contenu(C[i], g) && (n < i || !contenu(g, C[i])); }); });
    if (F.length) return F;
    return m.forme === 'carre' ? [{b: [m.A.x - m.R, m.A.y - m.R, m.A.x + m.R, m.A.y + m.R]}] : [{c: [m.A.x, m.A.y, m.R]}];
  }
  /* m180 : géométrie des cœurs convexes. Un morceau est un cœur élargi d'un rayon : un disque, son centre et r ; une boîte, ses quatre
     coins et 0 ; un {p, r}, tel quel. vect : produit vectoriel de (a − o) et (b − o) */
  function vect(o, a, b){ return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
  /* enveloppe convexe de points [x, y] (chaîne monotone d'Andrew) : sans doublon (à 1e-9 près) ni sommet aligné, rangée pour que
     Σ(x_i·y_{i+1} − x_{i+1}·y_i) soit positive (y vers le bas) ; la normale extérieure du côté (dx, dy) est alors (dy, −dx). Un sommet,
     deux ou plus */
  function enveloppe(P){
    var Q = [], bas = [], haut = [], n;
    P.forEach(function(p){ if (!Q.some(function(q){ return Math.abs(q[0] - p[0]) <= 1e-9 && Math.abs(q[1] - p[1]) <= 1e-9; })) Q.push([p[0], p[1]]); });
    if (Q.length < 3) return Q;
    Q.sort(function(p, q){ return p[0] - q[0] || p[1] - q[1]; });
    for (n = 0; n < Q.length; n++){ while (bas.length > 1 && vect(bas[bas.length - 2], bas[bas.length - 1], Q[n]) <= 1e-12) bas.pop(); bas.push(Q[n]); }
    for (n = Q.length - 1; n >= 0; n--){ while (haut.length > 1 && vect(haut[haut.length - 2], haut[haut.length - 1], Q[n]) <= 1e-12) haut.pop(); haut.push(Q[n]); }
    bas.pop(); haut.pop();
    return bas.concat(haut);
  }
  function coeur(f){
    if (f.p) return {K: f.p, r: f.r};
    if (f.c) return {K: [[f.c[0], f.c[1]]], r: f.c[2]};
    return {K: enveloppe([[f.b[0], f.b[1]], [f.b[2], f.b[1]], [f.b[2], f.b[3]], [f.b[0], f.b[3]]]), r: 0};
  }
  /* distance du point p au segment [a, b] */
  function distSeg(p, a, b){
    var dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2)) : 0;
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  }
  /* côtés d'un cœur : un sommet, un côté de longueur nulle ; deux, un côté ; plus, le tour fermé */
  function cotes(K){ return K.length < 3 ? [[K[0], K[K.length - 1]]] : K.map(function(v, i){ return [v, K[(i + 1) % K.length]]; }); }
  /* point dans un cœur d'au moins trois sommets, bords compris */
  function dansCoeur(p, K){
    if (K.length < 3) return false;
    for (var i = 0; i < K.length; i++) if (vect(K[i], K[(i + 1) % K.length], p) < -1e-12) return false;
    return true;
  }
  /* distance signée d'un point à un cœur : négative dedans (cœur d'au moins trois sommets) */
  function distSignee(p, K){ var d = Infinity; cotes(K).forEach(function(c){ d = Math.min(d, distSeg(p, c[0], c[1])); }); return dansCoeur(p, K) ? -d : d; }
  /* le morceau A (cœur et rayon) est contenu dans le morceau B : chaque sommet de A, élargi de rA, est dans B (exact pour des cœurs
     convexes : la distance signée à B est convexe) */
  function contenu(A, B){ return A.K.every(function(v){ return distSignee(v, B.K) + A.r <= B.r + 1e-9; }); }
  /* deux côtés qui se coupent en croix ; ceux qui se touchent ont un bout à distance nulle de l'autre */
  function croisent(s, t){
    var o1 = vect(s[0], s[1], t[0]), o2 = vect(s[0], s[1], t[1]), o3 = vect(t[0], t[1], s[0]), o4 = vect(t[0], t[1], s[1]);
    return ((o1 > 0 && o2 < 0) || (o1 < 0 && o2 > 0)) && ((o3 > 0 && o4 < 0) || (o3 < 0 && o4 > 0));
  }
  function distCotes(s, t){ return croisent(s, t) ? 0 : Math.min(distSeg(s[0], t[0], t[1]), distSeg(s[1], t[0], t[1]), distSeg(t[0], s[0], s[1]), distSeg(t[1], s[0], s[1])); }
  /* distance de deux cœurs : nulle s'ils se recouvrent ou se touchent (un sommet de l'un dans l'autre, ou deux côtés qui se coupent ou
     se touchent), sinon la plus petite distance d'un côté de l'un à un côté de l'autre */
  function distCoeurs(KA, KB){
    if (KA.some(function(v){ return dansCoeur(v, KB); }) || KB.some(function(v){ return dansCoeur(v, KA); })) return 0;
    var d = Infinity;
    cotes(KA).forEach(function(s){ cotes(KB).forEach(function(t){ d = Math.min(d, distCotes(s, t)); }); });
    return d;
  }
  /* projection d'un cœur sur la direction (nx, ny) : [min, max] */
  function projection(K, nx, ny){ var a = Infinity, b = -Infinity; K.forEach(function(v){ var t = v[0] * nx + v[1] * ny; a = Math.min(a, t); b = Math.max(b, t); }); return [a, b]; }
  function horsBoite(c, b){ return Math.hypot(Math.max(b[0] - c[0], 0, c[0] - b[2]), Math.max(b[1] - c[1], 0, c[1] - b[3])); }
  /* deux boîtes [x0, y0, x1, y1] disjointes (qui ne se touchent pas) */
  function disjointes(a, b){ return a[2] < b[0] || b[2] < a[0] || a[3] < b[1] || b[3] < a[1]; }
  /* pénétration de deux morceaux : r1 + r2 − D ; r moins la distance du centre à la boîte ; le moindre recouvrement de deux boîtes.
     m180 (question 11.4, option a) : dès qu'un des deux est un {p, r}, voie générale, chacun vu comme un cœur convexe élargi d'un rayon
     (disque : son centre et r ; boîte : ses quatre coins et 0). Des cœurs à la distance d > 0, ou deux points : r1 + r2 − d. Des cœurs
     qui se touchent ou se recouvrent : r1 + r2 plus leur moindre recouvrement, min(a1 − b0, b1 − a0), sur les normales des côtés des
     deux cœurs (un segment en a une, un point aucune) : la profondeur exacte, comme r1 + r2 − D pour deux disques. bf et bg
     (facultatifs) : les boîtes de f et de g (boiteMorceau), déjà calculées (BF ; M2 de la relecture de m180) */
  function penetre(f, g, bf, bg){
    if (f.p || g.p){
      var A, B, d, m = Infinity;
      bf = bf || boiteMorceau(f); bg = bg || boiteMorceau(g);
      /* préfiltre : deux boîtes disjointes, deux morceaux disjoints (p < 0) ; −Infinity au lieu de la valeur ne change aucune paire, qui
         demande p > 0,3 */
      if (disjointes(bf, bg)) return -Infinity;
      A = coeur(f); B = coeur(g); d = distCoeurs(A.K, B.K);
      if (d > 0 || (A.K.length === 1 && B.K.length === 1)) return A.r + B.r - d;
      [A.K, B.K].forEach(function(K){
        if (K.length > 1) cotes(K).forEach(function(c){
          var nx = c[1][1] - c[0][1], ny = c[0][0] - c[1][0], n = Math.hypot(nx, ny), pa, pb;
          if (!n) return;
          pa = projection(A.K, nx / n, ny / n); pb = projection(B.K, nx / n, ny / n);
          m = Math.min(m, pa[1] - pb[0], pb[1] - pa[0]);
        });
      });
      return A.r + B.r + (m < Infinity ? m : 0);
    }
    if (f.c && g.c) return f.c[2] + g.c[2] - Math.hypot(f.c[0] - g.c[0], f.c[1] - g.c[1]);
    if (f.c) return f.c[2] - horsBoite(f.c, g.b);
    if (g.c) return g.c[2] - horsBoite(g.c, f.b);
    return Math.min(Math.min(f.b[2], g.b[2]) - Math.max(f.b[0], g.b[0]), Math.min(f.b[3], g.b[3]) - Math.max(f.b[1], g.b[1]));
  }
  /* sortie du cadre de dessin : la plus grande avancée de la boîte d'un morceau au-delà d'un bord (m180 : boîte d'un {p, r} comprise) */
  function sortie(F){
    var d = -Infinity;
    F.forEach(function(f){ var b = boiteMorceau(f); d = Math.max(d, RC[0] - b[0], b[2] - RC[2], RC[1] - b[1], b[3] - RC[3]); });
    return d;
  }
  function mobile(m){ return m.k === 'etiq' || m.k === 'tx' || m.k === 'bulle'; }
  /* point dans le cadre de dessin, bords compris */
  function dansRC(P){ return P.x >= RC[0] && P.x <= RC[2] && P.y >= RC[1] && P.y <= RC[3]; }
  /* m178 (question 11.5, option a) : une étiquette ou une bulle posée d'office, le long d'un collecteur ou par « Espacer », près d'un
     objet hors du cadre, que le cadre masque en entier (aucun morceau n'y entre de plus de 0,3 mm), est ignorée comme son objet. Une
     marque placée à la main ('main') ou sans statut reste comptée. m179 (question 13, option a) : l'objet est hors du cadre quand
     pdfPlan le dit (objHors vrai), et non plus quand l'ancre est au-delà du bord : l'ancre d'un tracé, le milieu de son plus long
     segment, peut être dehors alors qu'il se voit en partie ; sa bulle ou son étiquette masquée par le cadre est alors comptée coupée,
     comme avant m178. Une marque sans objHors (relevé d'avant m179) ou avec objHors faux reste comptée */
  function ignoree(m, F){
    return (m.k === 'etiq' || m.k === 'bulle') && (m.statut === 'office' || m.statut === 'collecteur' || m.statut === 'ecart') && m.objHors === true
      && F.every(function(f){ return penetre(f, {b: RC}) <= .3; });
  }
  /* m181 (A18) : forme comptée d'une marque, ses morceaux (formes), ou null : page 2 et suivantes, symbole dont le centre est hors du
     cadre, marque sans morceau, marque ignorée (ignoree) ; x, y : une autre place de son centre (formes) */
  function forme(m, x, y){
    if (m.page !== 1 || (m.k === 'symb' && !dansRC(m.A))) return null;
    var F = formes(m, x, y); if (!F.length) return null;
    return ignoree(m, F) ? null : F;
  }
  /* m180 (M2 de sa relecture) : la boîte de chaque morceau (BF), calculée une fois, et celle de chaque marque (BM), qui réunit celles de
     ses morceaux. Deux marques aux boîtes disjointes ne se pénètrent pas : chaque paire de leurs morceaux a des boîtes disjointes, donc
     p < 0 (deux disques : D > r1 + r2 ; un disque et une boîte : le centre à plus de r de la boîte ; deux boîtes : un recouvrement
     négatif ; un {p, r} : le préfiltre de penetre). Sauter la paire ne change rien, une paire demandant p > 0,3 ; m181 (A18) : l'état
     d'une marque, {m, F, BF, BM} : sa forme comptée (forme ; x, y : à une autre place), ces boîtes BF et BM */
  function etat(m, x, y){
    var F = forme(m, x, y), BF = F && F.map(boiteMorceau);
    return {m: m, F: F, BF: BF, BM: BF && BF.reduce(function(b, q){ return [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])]; }, [Infinity, Infinity, -Infinity, -Infinity])};
  }
  /* m181 (A18) : règle des paires, pour les états a et b de deux marques (dans l'ordre de leurs indices) : leur pénétration p (mm) si elle
     compte (deux formes, au moins une marque mobile, boîtes non disjointes, p > 0,3 mm), sinon null */
  function paire(a, b){
    if (!a.F || !b.F || (!mobile(a.m) && !mobile(b.m)) || disjointes(a.BM, b.BM)) return null;
    var p = -Infinity; a.F.forEach(function(f, u){ b.F.forEach(function(g, v){ p = Math.max(p, penetre(f, g, a.BF[u], b.BF[v])); }); });
    return p > .3 ? p : null;
  }
  /* m181 (A18) : règle des coupes, pour l'état a d'une marque : sa sortie du cadre d (mm) si elle compte (une forme, une marque mobile,
     d > 0,3 mm), sinon null */
  function coupe(a){
    if (!a.F || !mobile(a.m)) return null;
    var d = sortie(a.F); return d > .3 ? d : null;
  }
  return {RC: RC, etat: etat, paire: paire, coupe: coupe};
}
/* chevauchementsPlan (m167 ; décrit avant moteurChev) : les états des marques à leur place, puis, dans l'ordre des indices, la coupe de
   chaque marque et ses paires avec les suivantes */
function chevauchementsPlan(rel){
  var X = moteurChev(rel), E = rel.marques.map(function(m){ return X.etat(m); }), paires = [], coupes = [];
  E.forEach(function(a, i){
    if (!a.F) return;
    var d = X.coupe(a); if (d !== null) coupes.push({i: i, d: d});
    for (var j = i + 1; j < E.length; j++){ var p = X.paire(a, E[j]); if (p !== null) paires.push({a: i, b: j, p: p}); }
  });
  return {paires: paires, coupes: coupes, cadre: X.RC, formes: E.map(function(a){ return a.F; })};
}
/* m181 (A18 ; P3 de l'aperçu) : « Espacer ». DIR16 : les 16 directions des places autour d'une ancre, u_k = (cos θ, −sin θ), θ = k × 22,5°
   (k = 0 : vers la droite de la page ; k = 4 : vers le haut), écrites en dur pour des places identiques d'une machine à l'autre */
var DIR16 = [[1, 0], [0.9238795325112867, -0.3826834323650898], [0.7071067811865476, -0.7071067811865476], [0.3826834323650898, -0.9238795325112867],
  [0, -1], [-0.3826834323650898, -0.9238795325112867], [-0.7071067811865476, -0.7071067811865476], [-0.9238795325112867, -0.3826834323650898],
  [-1, 0], [-0.9238795325112867, 0.3826834323650898], [-0.7071067811865476, 0.7071067811865476], [-0.3826834323650898, 0.9238795325112867],
  [0, 1], [0.3826834323650898, 0.9238795325112867], [0.7071067811865476, 0.7071067811865476], [0.9238795325112867, 0.3826834323650898]];
/* candidat d'« Espacer » (A18, 1) : une marque de la page 1, étiquette de statut office, collecteur ou ecart, ou bulle de statut office ou
   ecart (une bulle stockée sans ecart a le statut main) ; jamais un texte libre, un symbole, une marque fixe ni une marque sans statut */
function candidatEspacer(m){
  if (!m || m.page !== 1) return false;
  if (m.k === 'etiq') return m.statut === 'office' || m.statut === 'collecteur' || m.statut === 'ecart';
  return m.k === 'bulle' && (m.statut === 'office' || m.statut === 'ecart');
}
/* places essayées pour la marque M d'« Espacer » (A18, 3), son centre actuel en (cx, cy), sur le plan à l'échelle Ech, dans un ordre fixe :
   chaque centre est ramené dans le cadre et hors des zones réservées (dansCadrePage, comme placeLachee ; boîte d'une bulle : 2 r + 0,6) ;
   une place à 0,01 mm près, en x et en y, de la place actuelle ou d'une place déjà gardée est ôtée. Étiquette d'un point (R) : autour de
   l'ancre, à 1,1, 4, 8 puis 12 mm du symbole, dans les 16 directions (DIR16) ; étiquette d'un tracé (appui) : le long de l'appui, à des
   fractions fixes, d'un côté puis de l'autre, à 1,4, 4 puis 7 mm (la formule du collecteur de pdfPlan) ; bulle : autour de l'ancre, à
   R + r × f. Une étiquette sans R ni appui (relevé d'avant m181), ou d'appui nul : aucune place */
function placesMarque(M, cx, cy, Ech){
  var m = Ech / 1000, F = cadrePlan(), reserve = zonesReservees(F, barreEchelle(m) / m), out = [], bulle = M.k === 'bulle';
  var w = bulle ? 2 * M.r + .6 : M.w, h = bulle ? 2 * M.r + .6 : M.h;
  function poser(x, y){
    var q = dansCadrePage(F, reserve, x, y, w, h), i;
    if (Math.abs(q.x - cx) <= .01 && Math.abs(q.y - cy) <= .01) return;
    for (i = 0; i < out.length; i++) if (Math.abs(q.x - out[i].x) <= .01 && Math.abs(q.y - out[i].y) <= .01) return;
    out.push({x: q.x, y: q.y});
  }
  if (bulle) [1.15, 2.1, 3.1, 4.5, 6].forEach(function(f){ DIR16.forEach(function(u){ var d = M.R + M.r * f; poser(M.A.x + u[0] * d, M.A.y + u[1] * d); }); });
  else if (M.k === 'etiq' && typeof M.R === 'number') [1.1, 4, 8, 12].forEach(function(d){ DIR16.forEach(function(u){
    var e = M.R + d + Math.abs(u[0]) * w / 2 + Math.abs(u[1]) * h / 2; poser(M.A.x + u[0] * e, M.A.y + u[1] * e);
  }); });
  else if (M.k === 'etiq' && M.appui){
    var a = M.appui, dx = a.x1 - a.x0, dy = a.y1 - a.y0, L = Math.hypot(dx, dy);
    if (L >= 1e-9){
      var ux = dx / L, uy = dy / L;
      [.5, .35, .65, .2, .8, .1, .9].forEach(function(f){ [1, -1].forEach(function(sd){ [1.4, 4, 7].forEach(function(ec){
        var px = a.x0 + f * dx, py = a.y0 + f * dy, nx = -uy * sd, ny = ux * sd, eT = Math.abs(nx) * w / 2 + Math.abs(ny) * h / 2;
        poser(px + nx * (ec + eT), py + ny * (ec + eT));
      }); }); });
    }
  }
  return out;
}
/* places de la marque i du relevé rel pour « Espacer » (placesMarque, à sa place du relevé), sur le plan à l'échelle Ech : [{x, y}] */
function placesEspacer(rel, i, Ech){ var M = rel.marques[i]; return M ? placesMarque(M, M.cx, M.cy, Ech) : []; }
/* c d'une marque pour « Espacer » (A18, 2) : X, le moteur (moteurChev) ; E, les états du modèle ; a, l'état de la marque i à la place
   essayée (E[i] : à sa place). 0 si elle y est ignorée ou sans forme ; sinon le nombre de marques j ≠ i avec qui elle fait une paire (la
   règle des paires, appelée dans l'ordre des indices), plus 1 si le cadre la coupe (la règle des coupes) */
function cMarque(X, E, i, a){
  if (!a.F) return 0;
  var c = X.coupe(a) !== null ? 1 : 0;
  for (var j = 0; j < E.length; j++) if (j !== i && (j < i ? X.paire(E[j], a) : X.paire(a, E[j])) !== null) c++;
  return c;
}
/* c de la marque i du relevé rel (cMarque), à sa place ou, avec x et y, son centre en (x, y), les autres marques à leur place */
function cEspacer(rel, i, x, y){
  var X = moteurChev(rel), E = rel.marques.map(function(m){ return X.etat(m); });
  return cMarque(X, E, i, x === undefined ? E[i] : X.etat(rel.marques[i], x, y));
}
/* « Espacer » (m181 ; A18), sans DOM ni écriture, déterministe : rel, un relevé (celui de l'aperçu, qui n'est pas modifié) ; Ech, l'échelle
   de son plan. Modèle : les états des marques (moteurChev, comme chevauchementsPlan) ; T, le nombre de ses paires et de ses coupes ; T0,
   celui du départ. Par passes : les candidats (candidatEspacer) de c > 0, du plus grand c au plus petit, puis dans l'ordre de lecture
   (Math.round(cy × 10), puis Math.round(cx × 10)), puis par clé ; au tour de chacun, c est recalculé (un autre a pu bouger) : 0, il reste ;
   sinon il va à celle de ses places (placesMarque) de plus petit c, s'il est plus petit que le sien, et, parmi elles, de plus petite note
   (5 par segment de rel.segs que sa boîte y touche, plus la distance à son centre actuel ; à égalité, la première) : T baisse alors d'au
   moins 1. Ce qui ne chevauche rien et n'est pas coupé à son tour ne bouge pas. Une passe sans déplacement arrête ; garde : T0 + 1 passes
   (borne vrai si elle coupe une passe qui a bougé). Rend {T0, T, N, K (paires et coupes finales), deplaces: [{i, k, id, cle (bulle ;
   null pour une étiquette), cx, cy}] (une entrée par marque, à sa place finale, dans l'ordre de son premier déplacement), passes (la
   dernière, immobile, comprise), borne, enCause (un problème du départ touche un candidat), totaux (T0, puis T après chaque déplacement)} */
function espacerPlan(rel, Ech){
  var X = moteurChev(rel), Mq = rel.marques, E = Mq.map(function(m){ return X.etat(m); }), segs = rel.segs || [];
  var cur = Mq.map(function(m){ return {x: m.cx, y: m.cy}; }), deplaces = [], rang = {}, passes = 0, borne = false;
  function compte(){
    var N = 0, K = 0;
    E.forEach(function(a, i){
      if (!a.F) return;
      if (X.coupe(a) !== null) K++;
      for (var j = i + 1; j < E.length; j++) if (X.paire(a, E[j]) !== null) N++;
    });
    return {N: N, K: K};
  }
  function cle(i){ var m = Mq[i]; return m.k + ':' + (m.k === 'bulle' ? m.cle : m.id); }
  var fin = compte(), T0 = fin.N + fin.K, totaux = [T0];
  /* un problème touche un candidat si et seulement si ce candidat a c > 0 */
  var enCause = Mq.some(function(m, i){ return candidatEspacer(m) && cMarque(X, E, i, E[i]) > 0; });
  function passe(){
    var L = [], bouge = false;
    Mq.forEach(function(m, i){
      if (!candidatEspacer(m)) return;
      var c = cMarque(X, E, i, E[i]);
      if (c > 0) L.push({i: i, c: c, y: Math.round(cur[i].y * 10), x: Math.round(cur[i].x * 10), k: cle(i)});
    });
    L.sort(function(p, q){ return q.c - p.c || p.y - q.y || p.x - q.x || (p.k < q.k ? -1 : p.k > q.k ? 1 : 0); });
    L.forEach(function(t){
      var i = t.i, M = Mq[i], c = cMarque(X, E, i, E[i]), best = null;
      if (!c) return;
      placesMarque(M, cur[i].x, cur[i].y, Ech).forEach(function(p){
        var a = X.etat(M, p.x, p.y), cp = cMarque(X, E, i, a);
        if (best && cp > best.c) return;
        var b = M.k === 'bulle' ? [p.x - M.r, p.y - M.r, p.x + M.r, p.y + M.r] : [p.x - M.w / 2, p.y - M.h / 2, p.x + M.w / 2, p.y + M.h / 2];
        var note = 5 * segs.filter(function(s){ return segBoite(s, b); }).length + Math.hypot(p.x - cur[i].x, p.y - cur[i].y);
        if (!best || cp < best.c || note < best.note) best = {c: cp, note: note, x: p.x, y: p.y, a: a};
      });
      if (!best || best.c >= c) return;
      cur[i] = {x: best.x, y: best.y}; E[i] = best.a; bouge = true;
      if (rang[i] === undefined){ rang[i] = deplaces.length; deplaces.push({i: i, k: M.k, id: M.id, cle: M.k === 'bulle' ? M.cle : null, cx: best.x, cy: best.y}); }
      else { deplaces[rang[i]].cx = best.x; deplaces[rang[i]].cy = best.y; }
      fin = compte(); totaux.push(fin.N + fin.K);
    });
    return bouge;
  }
  for (;;){
    passes++;
    if (!passe()) break;
    if (passes >= T0 + 1){ borne = true; break; }
  }
  return {T0: T0, T: fin.N + fin.K, N: fin.N, K: fin.K, deplaces: deplaces, passes: passes, borne: borne, enCause: enCause, totaux: totaux};
}
/* écritures d'« Espacer » (m181 ; A18, 7) dans le dossier doc, sur le plan mode ('edl' ou 'avp'), d'après le relevé rel de ce plan, à
   l'échelle Ech, et le résultat res d'espacerPlan : chaque déplacé à sa place nouvelle, statut ecart (ecrirePos, qui gèle d'abord
   l'avant-projet sur l'état des lieux d'un dossier à projet ; sur l'avant-projet, l'étiquette d'un élément « Projet » y prend une valeur
   propre, placeEspacer, et l'état des lieux ne bouge pas). Puis le gel : relever(doc) rend un nouveau relevé du même plan ; une
   étiquette ou une bulle posée d'office (statut office ou collecteur) que ce rendu met à plus de 1e-3 mm de sa place du modèle (ses
   voisines stockées ont changé : obstaclesPlan, placerBulles, collecteurs) y est figée (ecart, avec l'ancre du relevé) ; on recommence
   jusqu'à l'égalité, au plus (nombre de marques du modèle + 1) relevés. Modèle : les étiquettes, textes et bulles de la page 1 de rel,
   par clé (k + ':' + cle ou id), à leur place, les déplacés à leur place nouvelle. Toute autre différence (marque manquante ou en trop,
   marque main, ecart ou texte qui bouge, écriture refusée) est une erreur notée. Rend {figes: [clés, dans l'ordre du gel], tours (les
   relevés faits), egal (le dernier relevé est le modèle, sans erreur), erreurs} */
function appliquerEspacer(doc, mode, rel, Ech, res, relever){
  var m = Ech / 1000, figes = [], erreurs = [], refus = {}, tours = 0, egal = false, mod = {}, cles = [], fin = [];
  function cleM(q){ return q.k + ':' + (q.k === 'bulle' ? q.cle : q.id); }
  function vue(q){ return q.page === 1 && (q.k === 'etiq' || q.k === 'tx' || q.k === 'bulle'); }
  rel.marques.forEach(function(q){ if (!vue(q)) return; var c = cleM(q); if (!(c in mod)) cles.push(c); mod[c] = {x: q.cx, y: q.cy}; });
  res.deplaces.forEach(function(d){ mod[cleM(rel.marques[d.i])] = {x: d.cx, y: d.cy}; });
  function ecrire(q, x, y){
    var c = cleM(q), ok = ecrirePos(doc, mode, q.k === 'bulle' ? 'bulle' : 'lab', q.k === 'bulle' ? q.cle : q.id, {dx: (x - q.A.x) * m, dy: (q.A.y - y) * m, E: Ech, ecart: true});
    if (!ok){ refus[c] = true; erreurs.push('écriture refusée : ' + c); }
    return ok;
  }
  res.deplaces.forEach(function(d){ ecrire(rel.marques[d.i], d.cx, d.cy); });
  while (tours < cles.length + 1){
    var r = relever(doc), R = {}, gel = [];
    tours++; fin = [];
    r.marques.forEach(function(q){ if (!vue(q)) return; var c = cleM(q); if (!(c in mod)) fin.push('en trop : ' + c); else R[c] = q; });
    cles.forEach(function(c){
      var q = R[c], p = mod[c];
      if (!q){ fin.push('manquante : ' + c); return; }
      if (Math.hypot(q.cx - p.x, q.cy - p.y) <= 1e-3) return;
      if (q.k !== 'tx' && (q.statut === 'office' || q.statut === 'collecteur') && !refus[c]) gel.push(q);
      else fin.push((q.k === 'tx' ? 'texte' : q.statut) + ' qui bouge : ' + c);
    });
    if (!gel.length){ egal = !fin.length && !erreurs.length; break; }
    gel.forEach(function(q){ var c = cleM(q); if (ecrire(q, mod[c].x, mod[c].y) && figes.indexOf(c) < 0) figes.push(c); });
  }
  return {figes: figes, tours: tours, egal: egal, erreurs: erreurs.concat(fin)};
}
/* toast d'« Espacer » (m181 ; A18, 8), d'après le résultat res d'espacerPlan */
function messageEspacer(res){
  var n = res.deplaces.length, N = res.N, K = res.K, p = [];
  if (n > 0){
    var t = n === 1 ? '1 élément espacé' : n + ' éléments espacés';
    if (N + K === 0) return t + '.';
    if (N) p.push(N === 1 ? '1 chevauchement' : N + ' chevauchements');
    if (K) p.push(K === 1 ? '1 coupé par le cadre' : K + ' coupés par le cadre');
    return t + ' ; ' + (N + K === 1 ? 'reste ' : 'restent ') + p.join(' · ') + (N === 0 && K === 1 ? ' : glissez-le du doigt.' : ' : glissez-les du doigt.');
  }
  if (res.T0 > 0) return res.enCause ? 'Aucune place ne réduit ces chevauchements : glissez-les du doigt.'
    : 'Ces chevauchements ne touchent que des éléments placés à la main ou des textes : glissez-les du doigt.';
  return 'Aucun chevauchement à espacer.';
}
/* Coin de la feuille de l'aperçu (m173 ; A7, A8 ; M5 de la relecture de m172), sans DOM : placerFeuille s'en sert. b : la boîte de
   l'élément {x0, y0, x1, y1} (px, dans le repère de la zone) ; w, h : la taille de la zone ; fw, fh : celle de la feuille ; gauche0 : le
   côté que lui donne m172 (vrai : à gauche) ; lim : null, ou les glissements de la vue permis {dx0, dx1, dy0, dy1} (px). Les quatre coins,
   à 8 px des bords, dans l'ordre : en haut du côté gauche0, en haut de l'autre côté, en bas du côté gauche0, en bas de l'autre côté.
   1) Le premier coin dont le rectangle ne couvre rien de la boîte (aire nulle). 2) Sinon, avec lim : pour chaque coin, dans l'ordre, le
   glissement horizontal, puis le vertical, qui met la boîte à 8 px du rectangle, du côté opposé au bord du coin, si la boîte reste alors
   à 8 px au moins du bord opposé de la zone et que le glissement tient dans lim (à 1e-6 près) ; le plus petit |dx| + |dy| l'emporte (à
   1e-6 près, le premier). 3) Sinon, le coin qui couvre le moins la boîte (à 1e-6 près, le premier). Rend un objet neuf {gauche, bas, dx,
   dy} : le coin, et le glissement de la vue (0 et 0 hors du cas 2) */
function placeFeuille(b, w, h, fw, fh, gauche0, lim){
  var E = 1e-6, i, c, dx, dy, m = null, k = 0;
  var C = [[gauche0, false], [!gauche0, false], [gauche0, true], [!gauche0, true]].map(function(q){
    var x0 = q[0] ? 8 : w - 8 - fw, y0 = q[1] ? h - 8 - fh : 8, x1 = x0 + fw, y1 = y0 + fh;
    return {gauche: q[0], bas: q[1], x0: x0, y0: y0, x1: x1, y1: y1,
      a: Math.max(0, Math.min(x1, b.x1) - Math.max(x0, b.x0)) * Math.max(0, Math.min(y1, b.y1) - Math.max(y0, b.y0))};
  });
  for (i = 0; i < 4; i++) if (C[i].a === 0) return {gauche: C[i].gauche, bas: C[i].bas, dx: 0, dy: 0};
  if (lim){
    var essai = function(c, dx, dy){
      var n = Math.abs(dx) + Math.abs(dy);
      if (dx >= lim.dx0 - E && dx <= lim.dx1 + E && dy >= lim.dy0 - E && dy <= lim.dy1 + E && (!m || n < m.n - E)) m = {gauche: c.gauche, bas: c.bas, dx: dx, dy: dy, n: n};
    };
    for (i = 0; i < 4; i++){
      c = C[i];
      /* à droite, la boîte passe à gauche du coin ; à gauche, à droite ; en haut, dessous ; en bas, dessus */
      dx = c.gauche ? c.x1 + 8 - b.x0 : c.x0 - 8 - b.x1;
      if (c.gauche ? b.x1 + dx <= w - 8 : b.x0 + dx >= 8) essai(c, dx, 0);
      dy = c.bas ? c.y0 - 8 - b.y1 : c.y1 + 8 - b.y0;
      if (c.bas ? b.y0 + dy >= 8 : b.y1 + dy <= h - 8) essai(c, 0, dy);
    }
    if (m) return {gauche: m.gauche, bas: m.bas, dx: m.dx, dy: m.dy};
  }
  for (i = 1; i < 4; i++) if (C[i].a < C[k].a - E) k = i;
  return {gauche: C[k].gauche, bas: C[k].bas, dx: 0, dy: 0};
}
VC.releveurPdf = releveurPdf; VC.rejouerPage = rejouerPage; VC.chevauchementsPlan = chevauchementsPlan; VC.placeFeuille = placeFeuille;
VC.espacerPlan = espacerPlan; VC.placesEspacer = placesEspacer; VC.cEspacer = cEspacer; VC.appliquerEspacer = appliquerEspacer; VC.messageEspacer = messageEspacer;

/* ---------- DXF R12 pour la DAO : coordonnées du fond, calques VEDE-*, symboles en blocs à l'échelle du plan ---------- */
var CP1252 = {0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E,
  0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B, 0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F};
function versCp1252(s){
  var out = new Uint8Array(s.length), n = 0;
  for (var i = 0; i < s.length; i++){
    var c = s.charCodeAt(i);
    if (c < 0x80 || (c >= 0xA0 && c <= 0xFF)) out[n++] = c;
    else if (CP1252[c]) out[n++] = CP1252[c];
    else { var b = s[i].normalize('NFD').replace(/[̀-ͯ]/g, ''); out[n++] = b && b.charCodeAt(0) < 0x80 ? b.charCodeAt(0) : 0x3F; }
  }
  return out.subarray(0, n);
}
function dxfTxtSortie(s){ return String(s == null ? '' : s).replace(/[\r\n]+/g, ' ').replace(/Ø/g, '%%c').replace(/°/g, '%%d').replace(/±/g, '%%p').replace(/ | /g, ' '); }
function ecrireDxf(doc, an, liste){
  an = an || analyser(doc, 'edl'); liste = liste || anomaliesDoc(doc, an);
  var Ech = echelleDoc(doc), m = Ech / 1000, u = doc.u || 1, O = doc.origine || {x: 0, y: 0}, idx = indexDoc(doc), rot = doc.rot || 0, rotDeg = rot * 180 / Math.PI;
  var L = [];
  function g(c, v){ var cs = String(c); L.push(cs.length < 3 ? ('   ' + cs).slice(-3) : cs, String(v)); }
  /* décimales selon l'unité du fichier : un dixième de millimètre au moins (4 en mètres, 7 en kilomètres, 8 en miles) */
  var dec = 4 + Math.max(0, Math.ceil(Math.log10(u))), pw = Math.pow(10, dec);
  function f(x){ return (Math.round(x * pw) / pw).toFixed(dec); }
  function X(x){ return f(x / u + O.x); } function Y(y){ return f(y / u + O.y); }
  var mu = m / u;
  var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  doc.el.forEach(function(e){ var P = e.k === 'ln' ? coinsTrace(e, idx) : [{x: e.x, y: e.y}]; P.forEach(function(p){ x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }); });
  if (x0 === Infinity){ x0 = y0 = 0; x1 = y1 = 1; }
  var CAL = {'VEDE-EU': 1, 'VEDE-EP': 3, 'VEDE-UNITAIRE': 6, 'VEDE-RESEAU-A-PRECISER': 8, 'VEDE-PROJET': 5, 'VEDE-A-SUPPRIMER': 8, 'VEDE-COLLECTEURS': 7, 'VEDE-SYMBOLES': 7, 'VEDE-ETIQUETTES': 7, 'VEDE-ANOMALIES': 30, 'VEDE-ANNOTATIONS': 30, 'VEDE-COMPLEMENT-FOND': 7, 'VEDE-ECOULEMENT': 8};
  /* calque des escaliers (gris 8), déclaré seulement s'il sert */
  if (doc.el.some(function(e){ return e.k === 'ln' && e.t === 'esc' && !!geoEscalier(e, idx); })) CAL['VEDE-ESCALIERS'] = 8;
  /* calque des drains (vert 3, m121), déclaré seulement s'il sert : un drain « projet » ou « à supprimer » reste sur le calque de son statut */
  if (doc.el.some(function(e){ var st = e.p && e.p.st; return !!drainDe(e) && e.v.length >= 2 && st !== 'projet' && st !== 'supprimer'; })) CAL['VEDE-DRAINS'] = 3;
  function calRes(r){ return r === 'EU' ? 'VEDE-EU' : r === 'EP' ? 'VEDE-EP' : r === 'UN' ? 'VEDE-UNITAIRE' : r === 'PRJ' ? 'VEDE-PROJET' : 'VEDE-RESEAU-A-PRECISER'; }
  /* en-tête */
  g(0, 'SECTION'); g(2, 'HEADER');
  g(9, '$ACADVER'); g(1, 'AC1009'); g(9, '$DWGCODEPAGE'); g(3, 'ANSI_1252');
  g(9, '$INSBASE'); g(10, '0.0'); g(20, '0.0'); g(30, '0.0');
  g(9, '$EXTMIN'); g(10, X(x0 - 5)); g(20, Y(y0 - 5)); g(30, '0.0'); g(9, '$EXTMAX'); g(10, X(x1 + 5)); g(20, Y(y1 + 5)); g(30, '0.0');
  g(9, '$LTSCALE'); g(40, '1.0'); g(9, '$TEXTSTYLE'); g(7, 'STANDARD');
  g(0, 'ENDSEC');
  /* tables : types de ligne, calques, style */
  g(0, 'SECTION'); g(2, 'TABLES');
  var LT = [['CONTINUOUS', 'Continu', []], ['VEDE_PRESUME', 'Tracé présumé', [2.2 * mu, -1.8 * mu]], ['VEDE_PROJET', 'Tracé projeté', [4 * mu, -2.5 * mu]]];
  g(0, 'TABLE'); g(2, 'LTYPE'); g(70, LT.length);
  LT.forEach(function(t){ g(0, 'LTYPE'); g(2, t[0]); g(70, 0); g(3, t[1]); g(72, 65); g(73, t[2].length); g(40, f(t[2].reduce(function(s, v){ return s + Math.abs(v); }, 0))); t[2].forEach(function(v){ g(49, f(v)); }); });
  g(0, 'ENDTAB');
  g(0, 'TABLE'); g(2, 'LAYER'); g(70, Object.keys(CAL).length + 1);
  g(0, 'LAYER'); g(2, '0'); g(70, 0); g(62, 7); g(6, 'CONTINUOUS');
  Object.keys(CAL).forEach(function(n){ g(0, 'LAYER'); g(2, n); g(70, 0); g(62, CAL[n]); g(6, n === 'VEDE-PROJET' ? 'VEDE_PROJET' : 'CONTINUOUS'); });
  g(0, 'ENDTAB');
  g(0, 'TABLE'); g(2, 'STYLE'); g(70, 1);
  g(0, 'STYLE'); g(2, 'STANDARD'); g(70, 0); g(40, '0.0'); g(41, '1.0'); g(50, '0.0'); g(71, 0); g(42, '2.5'); g(3, 'arial.ttf'); g(4, '');
  g(0, 'ENDTAB');
  g(0, 'ENDSEC');
  /* blocs : un par type de symbole utilisé, en millimètres papier, couleur « du bloc » */
  /* objet d'un type inconnu (croquis d'une version plus récente) : bloc neutre VEDE_OBJET (un cercle) */
  /* destination (m126, décision D9) : un bloc par abréviation, VEDE_EXUTOIRE_ + l'abréviation réduite à A-Z, 0-9 et _ (« Ét » :
     VEDE_EXUTOIRE_ET), 31 caractères au plus (R12) ; deux abréviations qui donnent le même nom : _2, _3… dans l'ordre du dessin */
  /* autre appareil (m132 ; D5) : de même, un bloc par type et lettres du symbole (abObj), VEDE_AUTRE_EU_ + les lettres réduites (« Bi » :
     VEDE_AUTRE_EU_BI ; « bi » ensuite : VEDE_AUTRE_EU_BI_2 [p]) ; celles du type (« ? », sans nom) : VEDE_AUTRE_EU */
  var blocs = [], nomBloc = Object.create(null), pris = Object.create(null);
  function cleBloc(e){ return estDest(e.t) ? 'dest\n' + destDe(e).ab : T[e.t] && T[e.t].nomLibre ? 'gen\n' + e.t + '\n' + abObj(e) : T[e.t] ? e.t : 'objet'; }
  doc.el.forEach(function(e){
    if (e.k !== 'pt' || e.t === 'zone') return;
    var c = cleBloc(e), ty = T[e.t], ag = ty && ty.nomLibre ? abObj(e) : '';
    if (!(c in nomBloc)){ nomBloc[c] = ''; blocs.push({cle: c, t: ty ? e.t : 'objet', p: estDest(e.t) ? destDe(e) : ty && ty.nomLibre && ag !== ty.ab ? {ab: ag} : null, gen: !!(ty && ty.nomLibre)}); }
  });
  blocs.forEach(function(b){ if (!b.p){ nomBloc[b.cle] = 'VEDE_' + b.t.toUpperCase(); pris[nomBloc[b.cle]] = 1; } });
  blocs.forEach(function(b){
    if (!b.p) return;
    var base = ((b.gen ? 'VEDE_' + b.t.toUpperCase() + '_' : 'VEDE_EXUTOIRE_') + norm(b.p.ab).toUpperCase().replace(/[^A-Z0-9_]/g, '_')).slice(0, 31), n = base, i = 1, suf;
    while (pris[n]){ suf = '_' + (++i); n = base.slice(0, 31 - suf.length) + suf; }
    pris[n] = 1; nomBloc[b.cle] = n;
  });
  g(0, 'SECTION'); g(2, 'BLOCKS');
  blocs.forEach(function(b){
    var t = b.t, nb = nomBloc[b.cle];
    g(0, 'BLOCK'); g(8, '0'); g(2, nb); g(70, 0); g(10, '0.0'); g(20, '0.0'); g(30, '0.0'); g(3, nb);
    primitives({k: 'pt', t: t, p: b.p || defautsPt(t)}, [0, 0, 0], 0).forEach(function(q){
      /* masque (infiltration au sol) : il cache le bout du tuyau sur le plan ; dans le bloc, il deviendrait un disque plein */
      if (q.masque) return;
      if (q.k === 'c'){
        if (q.fond && !q.trait || (q.fond && q.trait && q.fond[0] === q.trait[0] && q.fond[1] === q.trait[1] && q.fond[2] === q.trait[2] && q.fond[0] !== 255)){
          /* disque plein : polyligne épaisse fermée (anneau sans trou) */
          g(0, 'POLYLINE'); g(8, '0'); g(62, 0); g(66, 1); g(10, '0.0'); g(20, '0.0'); g(30, '0.0'); g(70, 1); g(40, f(q.r)); g(41, f(q.r));
          [[-q.r / 2, 0], [q.r / 2, 0]].forEach(function(v){ g(0, 'VERTEX'); g(8, '0'); g(10, f(q.x + v[0])); g(20, f(q.y + v[1])); g(30, '0.0'); g(42, '1.0'); });
          g(0, 'SEQEND'); g(8, '0');
        } else if (q.trait){ g(0, 'CIRCLE'); g(8, '0'); g(62, 0); g(10, f(q.x)); g(20, f(q.y)); g(30, '0.0'); g(40, f(q.r)); }
      } else if (q.k === 'p'){
        g(0, 'POLYLINE'); g(8, '0'); g(62, 0); g(66, 1); g(10, '0.0'); g(20, '0.0'); g(30, '0.0'); g(70, q.f ? 1 : 0);
        for (var i = 0; i < q.pts.length; i += 2){ g(0, 'VERTEX'); g(8, '0'); g(10, f(q.pts[i])); g(20, f(q.pts[i + 1])); g(30, '0.0'); }
        g(0, 'SEQEND'); g(8, '0');
      } else if (q.k === 't' && q.s){
        g(0, 'TEXT'); g(8, '0'); g(62, 0); g(10, f(q.x)); g(20, f(q.y)); g(30, '0.0'); g(40, f(q.h * .72)); g(1, dxfTxtSortie(q.s)); g(72, 1); g(73, 2); g(11, f(q.x)); g(21, f(q.y)); g(31, '0.0');
      }
    });
    g(0, 'ENDBLK'); g(8, '0');
  });
  g(0, 'ENDSEC');
  /* entités */
  g(0, 'SECTION'); g(2, 'ENTITIES');
  function poly(P, cal, o){
    o = o || {}; if (P.length < 2) return;
    g(0, 'POLYLINE'); g(8, cal); if (o.col != null) g(62, o.col); if (o.lt) g(6, o.lt); g(66, 1); g(10, '0.0'); g(20, '0.0'); g(30, '0.0'); g(70, o.ferme ? 1 : 0);
    if (o.larg){ g(40, f(o.larg)); g(41, f(o.larg)); }
    P.forEach(function(p){ g(0, 'VERTEX'); g(8, cal); g(10, X(p.x)); g(20, Y(p.y)); g(30, '0.0'); });
    g(0, 'SEQEND'); g(8, cal);
  }
  function ligne(a, b, cal, col, lt){ g(0, 'LINE'); g(8, cal); if (col != null) g(62, col); if (lt) g(6, lt); g(10, X(a.x)); g(20, Y(a.y)); g(30, '0.0'); g(11, X(b.x)); g(21, Y(b.y)); g(31, '0.0'); }
  /* dents d'un drain (m121) : une LINE par dent (D : dentsPeigne, en mètres du croquis) ; lt : type de ligne, CONTINUOUS sur le calque du
     projet, qui est en tirets */
  function dentsDxf(D, cal, col, lt){ D.forEach(function(q){ ligne(q[0], q[1], cal, col, lt); }); }
  function texte(s, x, y, h, cal, col, ang){
    String(s).split('\n').forEach(function(l, i, A){
      var dy = ((A.length - 1) / 2 - i) * h * 1.6, p = depuisPlan(0, dy, rot), px = x + p.x, py = y + p.y;
      g(0, 'TEXT'); g(8, cal); if (col != null) g(62, col); g(10, X(px)); g(20, Y(py)); g(30, '0.0'); g(40, f(h / u)); g(1, dxfTxtSortie(l)); if (ang) g(50, f(ang)); g(72, 1); g(73, 2); g(11, X(px)); g(21, Y(py)); g(31, '0.0');
    });
  }
  var parLigne = {}; an.pieces.forEach(function(p){ (parLigne[p.l.id] = parLigne[p.l.id] || []).push(p); });
  doc.el.forEach(function(e){
    if (e.k !== 'ln' || e.v.length < 2) return;
    var P = lignePts(e, idx), st = e.p.st || 'existant';
    /* escalier : contour en polyligne fermée, marches et flèche en lignes, à l'échelle réelle (toutes les marches) ; valeurs illisibles : rien */
    if (e.t === 'esc'){
      var G = geoEscalier(e, idx); if (!G) return;
      poly(G.contour, 'VEDE-ESCALIERS', {ferme: true});
      G.marches.concat([G.fleche, [G.fleche[1], G.pointe[0]], [G.fleche[1], G.pointe[1]]]).forEach(function(sg){ ligne(sg[0], sg[1], 'VEDE-ESCALIERS'); });
      return;
    }
    if (e.t === 'lim'){ poly(P, 'VEDE-COMPLEMENT-FOND'); return; }
    if (e.t === 'col'){ poly(P, 'VEDE-COLLECTEURS', {col: (RES[e.p.res] || RES.EU).aci, larg: .6 * m}); return; }
    /* tracé d'un type inconnu : trait neutre sur le calque 0 */
    if (!estCanalisation(e.t)){ poly(P, '0'); return; }
    /* drain (m121) : sur VEDE-DRAINS, chaque pièce de la couleur de son réseau, avec ses dents ; le statut prime (projet, à supprimer).
       Peigne du tracé entier : une dent de 0,4 m par mètre, à droite (collecte) ou des deux côtés (infiltration), aux mêmes places qu'à
       l'écran (et qu'au PDF jusqu'au 1/500) */
    var drain = drainDe(e), dents = drain ? dentsPeigne(P, 1, .4, drain === 'infiltration', false) : [];
    if (st === 'projet'){ poly(P, 'VEDE-PROJET', {lt: 'VEDE_PROJET'}); dentsDxf(dents, 'VEDE-PROJET', null, 'CONTINUOUS'); return; }
    var ms = (parLigne[e.id] || []).map(function(p){ return {pts: P.slice(p.i0, p.i1 + 1), res: resMorceau(p, an), p: p}; });
    if (!ms.length) ms = [{pts: P, res: resLigne(e, an)}];
    ms.forEach(function(mc){
      var cal = st === 'supprimer' ? 'VEDE-A-SUPPRIMER' : drain ? 'VEDE-DRAINS' : calRes(mc.res), aci = (RES[mc.res] || RES.INC).aci;
      poly(mc.pts, cal, {lt: st === 'presume' || mc.res === 'INC' ? 'VEDE_PRESUME' : null, col: st === 'supprimer' || drain ? aci : null});
      if (mc.pts.length >= 2) dentsDxf(dentsPiece(dents, mc.p), cal, aci);
      if (mc.p && an.sensPiece[mc.p.id]){
        var mi = milieuChemin(mc.pts), sg = an.sensPiece[mc.p.id];
        if (mi && mi.L > 1.5 * m * 4){ var ux = mi.ux * sg, uy = mi.uy * sg, s = 1.3 * m;
          g(0, 'SOLID'); g(8, 'VEDE-ECOULEMENT'); g(62, (RES[mc.res] || RES.INC).aci);
          var A = [mi.x + ux * s, mi.y + uy * s], B = [mi.x - ux * s - uy * s * .7, mi.y - uy * s + ux * s * .7], C = [mi.x - ux * s + uy * s * .7, mi.y - uy * s - ux * s * .7];
          g(10, X(A[0])); g(20, Y(A[1])); g(30, '0.0'); g(11, X(B[0])); g(21, Y(B[1])); g(31, '0.0'); g(12, X(C[0])); g(22, Y(C[1])); g(32, '0.0'); g(13, X(C[0])); g(23, Y(C[1])); g(33, '0.0'); }
      }
    });
  });
  doc.el.forEach(function(e){
    if (e.k !== 'pt') return;
    if (e.t === 'zone'){ g(0, 'CIRCLE'); g(8, 'VEDE-ANNOTATIONS'); g(10, X(e.x)); g(20, Y(e.y)); g(30, '0.0'); g(40, f((num(e.p.r) || 1.5) / u)); return; }
    var rgb = couleurPt(e, an), aci = 7; Object.keys(RES).forEach(function(k){ if (RES[k].rgb === rgb) aci = RES[k].aci; });
    g(0, 'INSERT'); g(8, e.p.st === 'projet' ? 'VEDE-PROJET' : e.p.st === 'supprimer' ? 'VEDE-A-SUPPRIMER' : 'VEDE-SYMBOLES'); g(62, aci); g(2, nomBloc[cleBloc(e)]);
    /* angle de l'INSERT : celui de l'objet pour un type orienté ; m154 : pour un type qu'on tourne au disque (pivot), son angle s'il est donné
       (nombre fini), sinon la rotation du plan, comme avant ; pour les autres, la rotation du plan */
    var tyD = T[e.t] || {}, angD = tyD.oriente ? (e.p.a || 0) : tyD.pivot && typeof e.p.a === 'number' && isFinite(e.p.a) ? e.p.a : rotDeg;
    g(10, X(e.x)); g(20, Y(e.y)); g(30, '0.0'); g(41, f(mu)); g(42, f(mu)); g(43, f(mu)); g(50, f(angD));
  });
  doc.el.forEach(function(e){
    var libre = e.k === 'tx', txt = libre ? e.txt : texteEtiquette(e, an);
    if (!txt || (!libre && e.lab && e.lab.off)) return;
    /* écart d'un texte libre depuis son point (e.decal : le DXF est l'état des lieux ; positions propres de l'avant-projet, m169) */
    var a = ancre(e, idx), lab = libre ? decalLab(decalPlan(doc, e, 'edl'), Ech) : decalLab(e.lab || placerEtiquette(doc, an, e, Ech, idx) || {dx: 0, dy: 0}, Ech), d = depuisPlan(lab.dx, lab.dy, rot);
    var r = couleurTexte(e, an), col = libre ? 7 : (RES[r] || RES.INC).aci;
    texte(txt, a.x + d.x, a.y + d.y, (libre ? (num(e.taille) || 2.5) : TAILLE_ETIQ) * .72 * m, libre ? 'VEDE-ANNOTATIONS' : 'VEDE-ETIQUETTES', col, rotDeg);
  });
  var posB = placerBulles(doc, an, liste, Ech, idx);
  liste.forEach(function(a){
    if (!a.num || !a.objId || !idx[a.objId]) return;
    var ob = idx[a.objId], P0 = ancreBulle(ob, idx), d = posB[a.cle] || bulleDefaut(ob, Ech), w = depuisPlan(d.dx, d.dy, rot), cx = P0.x + w.x, cy = P0.y + w.y, r = TAILLE_BULLE * m;
    g(0, 'CIRCLE'); g(8, 'VEDE-ANOMALIES'); g(10, X(cx)); g(20, Y(cy)); g(30, '0.0'); g(40, f(r / u));
    var dd = Math.hypot(cx - P0.x, cy - P0.y), R = (ob.k === 'pt' ? rayonSymbole(ob.t) : 1) * m;
    if (dd > R + r){ g(0, 'LINE'); g(8, 'VEDE-ANOMALIES'); g(10, X(P0.x + (cx - P0.x) / dd * R)); g(20, Y(P0.y + (cy - P0.y) / dd * R)); g(30, '0.0'); g(11, X(cx - (cx - P0.x) / dd * r)); g(21, Y(cy - (cy - P0.y) / dd * r)); g(31, '0.0'); }
    texte(String(a.num), cx, cy, r * .75, 'VEDE-ANOMALIES', null, rotDeg);
  });
  g(0, 'ENDSEC'); g(0, 'EOF');
  return versCp1252(L.join('\r\n') + '\r\n');
}
VC.ecrireDxf = ecrireDxf; VC.versCp1252 = versCp1252;

/* ---------- Systèmes de coordonnées : Lambert 93 et coniques conformes CC42 à CC50 (RGF93), WGS84 assimilé à RGF93 ---------- */
var GRS80 = {a: 6378137, e: Math.sqrt(2 / 298.257222101 - 1 / (298.257222101 * 298.257222101))};
function lcc(def){
  var a = GRS80.a, e = GRS80.e, rad = Math.PI / 180;
  function t(p){ var s = Math.sin(p); return Math.tan(Math.PI / 4 - p / 2) / Math.pow((1 - e * s) / (1 + e * s), e / 2); }
  function mm(p){ var s = Math.sin(p); return Math.cos(p) / Math.sqrt(1 - e * e * s * s); }
  var p1 = def.lat1 * rad, p2 = def.lat2 * rad, p0 = def.lat0 * rad, l0 = def.lon0 * rad;
  var n = (Math.log(mm(p1)) - Math.log(mm(p2))) / (Math.log(t(p1)) - Math.log(t(p2))), F = mm(p1) / (n * Math.pow(t(p1), n)), r0 = a * F * Math.pow(t(p0), n);
  return {
    vers: function(lon, lat){ var r = a * F * Math.pow(t(lat * rad), n), th = n * (lon * rad - l0); return [def.x0 + r * Math.sin(th), def.y0 + r0 - r * Math.cos(th)]; },
    depuis: function(x, y){
      var dx = x - def.x0, dy = r0 - (y - def.y0), r = (n > 0 ? 1 : -1) * Math.hypot(dx, dy), th = Math.atan2(dx, dy), tt = Math.pow(r / (a * F), 1 / n);
      var p = Math.PI / 2 - 2 * Math.atan(tt);
      for (var i = 0; i < 12; i++){ var s = Math.sin(p); p = Math.PI / 2 - 2 * Math.atan(tt * Math.pow((1 - e * s) / (1 + e * s), e / 2)); }
      return [(th / n + l0) / rad, p / rad];
    }
  };
}
var CRS = {L93: lcc({lat1: 44, lat2: 49, lat0: 46.5, lon0: 3, x0: 700000, y0: 6600000})};
for (var zz = 42; zz <= 50; zz++) CRS['CC' + zz] = lcc({lat1: zz - .75, lat2: zz + .75, lat0: zz, lon0: 3, x0: 1700000, y0: (zz - 41) * 1000000 + 200000});
/* Devine le système d'un point (coordonnées du fichier) */
/* systèmes de coordonnées possibles d'un point en mètres (Lambert 93, zone CC tirée de y), sans départager */
function crsPossibles(x, y){
  if (Math.abs(x) <= 180 && Math.abs(y) <= 90) return ['WGS84'];
  var c = [];
  if (x > 1000000 && x < 2400000){ var z = Math.round((y - 200000) / 1000000) + 41; if (z >= 42 && z <= 50 && Math.abs(y - ((z - 41) * 1000000 + 200000)) < 650000) c.push('CC' + z); }
  if (x > -400000 && x < 1400000 && y > 6000000 && y < 7200000) c.push('L93');
  return c;
}
/* point (x, y en mètres) à ramener sur un plan dont l'emprise est connue : déjà dans son système ({s: null}), ou la seule lecture
   (système de départ, système du plan) qui le fait tomber à moins de 50 km du plan ; null si aucune ou plusieurs */
function caleSur(x, y, srcs, f){
  var uf = f.u || 1, ox = f.origine.x * uf, oy = f.origine.y * uf, b = f.bboxDense || f.bbox || [0, 0, 0, 0], M = 50000;
  var pres = function(X, Y){ var lx = X - ox, ly = Y - oy; return lx > b[0] - M && lx < b[2] + M && ly > b[1] - M && ly < b[3] + M; };
  if (pres(x, y)) return {s: null, d: null};
  var ds = crsPossibles(ox, oy), out = [];
  srcs.forEach(function(sc){ ds.forEach(function(d){ if (sc === d || !(sc === 'WGS84' || CRS[sc]) || !CRS[d]) return; var q = convertir(x, y, sc, d); if (pres(q[0], q[1])) out.push({s: sc, d: d}); }); });
  return out.length === 1 ? out[0] : null;
}
VC.caleSur = caleSur;
function crsDe(x, y){
  var c = crsPossibles(x, y);
  if (c.length < 2) return c[0] || null;
  /* lecture ambiguë (est de la France en Lambert 93, ou zone CC) : celle qui retombe en France, dans la bande de latitude de sa zone, l'emporte */
  var ok = c.filter(function(k){ var ll = CRS[k].depuis(x, y); return ll[0] > -5.5 && ll[0] < 10 && ll[1] > 41 && ll[1] < 51.5 && (k === 'L93' || Math.abs(ll[1] - +k.slice(2)) <= 1); });
  return ok.length === 1 ? ok[0] : null;
}
function convertir(x, y, de, vers){
  if (de === vers || !de || !vers) return [x, y];
  var ll = de === 'WGS84' ? [x, y] : CRS[de].depuis(x, y);
  return vers === 'WGS84' ? ll : CRS[vers].vers(ll[0], ll[1]);
}
VC.crsDe = crsDe; VC.convertir = convertir;
/* Lecture brute d'un GeoJSON (lignes, polygones, points) ; couleur selon le réseau lu dans les propriétés */
function lireGeojson(txt){
  var j = typeof txt === 'string' ? JSON.parse(txt) : txt, lignes = [], textes = [], calques = {}, ordre = [];
  var crsNom = j && j.crs && j.crs.properties && String(j.crs.properties.name || ''), m = /EPSG:{1,2}(\d+)/i.exec(crsNom || ''), declare = null;
  if (m){ var c = +m[1]; declare = c === 2154 ? 'L93' : c >= 3942 && c <= 3950 ? 'CC' + (c - 3900) : c === 4326 || c === 4171 ? 'WGS84' : null; }
  function reseauDe(p){
    var s = norm(Object.keys(p || {}).map(function(k){ return k + ' ' + p[k]; }).join(' '));
    if (/unitaire|\bun\b|\buni\b/.test(s)) return ['UNITAIRE', 6]; if (/pluvia|\bep\b|eaux? de pluie/.test(s)) return ['EP', 3]; if (/usee|\beu\b|vanne|menager/.test(s)) return ['EU', 1]; return ['RESEAU', 7];
  }
  function calque(n, aci){ if (!calques[n]){ calques[n] = {nom: n, aci: aci, rgb: null, visible: true, lt: ''}; ordre.push(n); } return n; }
  (j.type === 'FeatureCollection' ? j.features : j.type === 'Feature' ? [j] : [{type: 'Feature', geometry: j, properties: {}}]).forEach(function(ft){
    var gm = ft && ft.geometry; if (!gm) return;
    var r = reseauDe(ft.properties), lay = calque(r[0], r[1]);
    function ligne(cs, ferme){ var pts = []; cs.forEach(function(c){ pts.push(+c[0], +c[1]); }); if (pts.length >= 4) lignes.push({lay: lay, aci: r[1], rgb: null, pts: pts, ferme: !!ferme}); }
    function point(c){ var pts = arcPts(+c[0], +c[1], .45, 0, 2 * Math.PI, []); lignes.push({lay: lay, aci: r[1], rgb: null, pts: pts, ferme: true, point: true}); }
    var T2 = gm.type, C = gm.coordinates;
    if (T2 === 'LineString') ligne(C); else if (T2 === 'MultiLineString') C.forEach(function(l){ ligne(l); });
    else if (T2 === 'Polygon') C.forEach(function(l){ ligne(l, true); }); else if (T2 === 'MultiPolygon') C.forEach(function(p){ p.forEach(function(l){ ligne(l, true); }); });
    else if (T2 === 'Point') point(C); else if (T2 === 'MultiPoint') C.forEach(point);
  });
  return {version: 'GeoJSON', encodage: 'UTF-8', insunits: 6, u: 1, calques: ordre.map(function(n){ return calques[n]; }), lignes: lignes, textes: textes, ignores: {}, nEnt: lignes.length, crs: declare};
}
/* Réseaux du Département : DXF ou GeoJSON, ramenés dans le système du fond (Lambert 93, CC ou degrés) */
function lireReseau(buf, nom, fondRef){
  var u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf), debut = new TextDecoder('utf-8').decode(u8.subarray(0, 200)).trim(), brut;
  brut = /^[\[{]/.test(debut) ? lireGeojson(new TextDecoder('utf-8').decode(u8)) : lireDxf(u8);
  var conv = null;
  if (fondRef){
    var cible = crsDe(fondRef.origine.x * (fondRef.u || 1), fondRef.origine.y * (fondRef.u || 1)), src = brut.crs, k, n = 0, sx = 0, sy = 0, ub = brut.u || 1;
    brut.lignes.slice(0, 50).forEach(function(l){ sx += l.pts[0]; sy += l.pts[1]; n++; });
    var mx = n ? sx / n * ub : 0, my = n ? sy / n * ub : 0;
    if (!src && n) src = crsDe(mx, my);
    /* système d'un côté ou de l'autre impossible à départager (Haute-Corse…) : la lecture qui fait tomber les réseaux sur le cadastre */
    if (!(src && cible) && n){ var ch = caleSur(mx, my, src ? [src] : crsPossibles(mx, my), fondRef); if (ch){ src = ch.s; cible = ch.d; } }
    if (src && cible && src !== cible && CRS[cible] && (src === 'WGS84' || CRS[src])){
      /* lus en unités du fichier (kilomètres, millimètres…) : passés en mètres, puis dans le système du cadastre */
      brut.lignes.forEach(function(l){ for (k = 0; k < l.pts.length; k += 2){ var q = convertir(l.pts[k] * ub, l.pts[k + 1] * ub, src, cible); l.pts[k] = q[0]; l.pts[k + 1] = q[1]; } if (l.point){ var c0 = [0, 0]; for (k = 0; k < l.pts.length; k += 2){ c0[0] += l.pts[k]; c0[1] += l.pts[k + 1]; } c0[0] /= l.pts.length / 2; c0[1] /= l.pts.length / 2; l.pts = arcPts(c0[0], c0[1], .45, 0, 2 * Math.PI, []); } });
      brut.textes.forEach(function(t){ var q = convertir(t.x * ub, t.y * ub, src, cible); t.x = q[0]; t.y = q[1]; t.h = (t.h || 0) * ub; });
      brut.u = 1; conv = src + ' vers ' + cible;
    }
  }
  var f = preparerFond(brut, nom, 'reseau'); f.conversion = conv;
  return f;
}
VC.lireReseau = lireReseau; VC.lireGeojson = lireGeojson;

/* ---------- Démonstration : cadastre fictif (DXF R12) et croquis d'exemple, sans aucune donnée réelle ---------- */
var DEMO = {x: 1700000, y: 8200000, th: 12 * Math.PI / 180};
function demoPt(u, v){ var c = Math.cos(DEMO.th), s = Math.sin(DEMO.th); return {x: DEMO.x + u * c - v * s, y: DEMO.y + u * s + v * c}; }
function demoDxf(){
  var L = [];
  function g(c, v){ L.push(('   ' + c).slice(-3), String(v)); }
  function f(x){ return x.toFixed(3); }
  function poly(lay, uv, ferme){ g(0, 'POLYLINE'); g(8, lay); g(66, 1); g(10, '0.0'); g(20, '0.0'); g(30, '0.0'); g(70, ferme ? 1 : 0); uv.forEach(function(q){ var p = demoPt(q[0], q[1]); g(0, 'VERTEX'); g(8, lay); g(10, f(p.x)); g(20, f(p.y)); g(30, '0.0'); }); g(0, 'SEQEND'); g(8, lay); }
  function rect(lay, u0, v0, u1, v1){ poly(lay, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], true); }
  function texte(lay, s, u, v, h, deg, centre){ var p = demoPt(u, v); g(0, 'TEXT'); g(8, lay); g(10, f(p.x)); g(20, f(p.y)); g(30, '0.0'); g(40, f(h)); g(1, s); g(50, f(deg || 0)); if (centre){ g(72, 1); g(73, 2); g(11, f(p.x)); g(21, f(p.y)); g(31, '0.0'); } }
  var deg = DEMO.th * 180 / Math.PI;
  g(0, 'SECTION'); g(2, 'HEADER'); g(9, '$ACADVER'); g(1, 'AC1009'); g(9, '$DWGCODEPAGE'); g(3, 'ANSI_1252'); g(0, 'ENDSEC');
  g(0, 'SECTION'); g(2, 'TABLES'); g(0, 'TABLE'); g(2, 'LAYER'); g(70, 8);
  ['1PARCELLE', '3BATIDUR', '3BATILEGER', '3PARCELLETEX', '3NUMVOIE', '3ZONCOMMTEX', '1ZONCOMM', '3MURMI'].forEach(function(n){ g(0, 'LAYER'); g(2, n); g(70, 0); g(62, 7); g(6, 'CONTINUOUS'); });
  g(0, 'ENDTAB'); g(0, 'ENDSEC');
  g(0, 'SECTION'); g(2, 'BLOCKS'); g(0, 'BLOCK'); g(8, '0'); g(2, 'MURMI'); g(70, 0); g(10, '0.0'); g(20, '0.0'); g(30, '0.0');
  g(0, 'LINE'); g(8, '0'); g(10, '-0.6'); g(20, '0.0'); g(30, '0.0'); g(11, '0.6'); g(21, '0.0'); g(31, '0.0');
  g(0, 'LINE'); g(8, '0'); g(10, '0.0'); g(20, '0.0'); g(30, '0.0'); g(11, '0.0'); g(21, '0.8'); g(31, '0.0');
  g(0, 'ENDBLK'); g(8, '0'); g(0, 'ENDSEC');
  g(0, 'SECTION'); g(2, 'ENTITIES');
  var nord = [13, 12, 14, 12, 13, 12, 15, 12, 13], sud = [14, 12, 13, 12, 14, 13, 12, 14, 12], u0 = 0;
  nord.forEach(function(w, i){
    rect('1PARCELLE', u0, 0, u0 + w, 34);
    var mit = i % 3 === 1;
    rect('3BATIDUR', mit ? u0 : u0 + 1.5, 4, u0 + w - 1.5, 14);
    if (i % 2 === 0) rect('3BATILEGER', u0 + w - 5, 24, u0 + w - 1.5, 28);
    texte('3PARCELLETEX', String(101 + i), u0 + w / 2 - 1.5, 20, 2, 0, false);
    texte('3NUMVOIE', String(2 + 2 * i), u0 + w / 2, 1.6, 1.1, deg, true);
    if (mit){ var pm = demoPt(u0, 18); g(0, 'INSERT'); g(8, '3MURMI'); g(2, 'MURMI'); g(10, f(pm.x)); g(20, f(pm.y)); g(30, '0.0'); g(50, f(deg + 90)); }
    u0 += w;
  });
  var fin = u0; u0 = 0;
  sud.forEach(function(w, i){
    rect('1PARCELLE', u0, -10, u0 + w, -42);
    rect('3BATIDUR', u0 + 1.5, -14, u0 + w - 1.5, -25);
    texte('3PARCELLETEX', String(201 + i), u0 + w / 2 - 1.5, -33, 2, 0, false);
    texte('3NUMVOIE', String(1 + 2 * i), u0 + w / 2, -11.6, 1.1, deg, true);
    u0 += w;
  });
  poly('1ZONCOMM', [[-20, 0], [fin, 0]], false); poly('1ZONCOMM', [[-20, -10], [fin, -10]], false);
  poly('1ZONCOMM', [[fin, 60], [fin, 0]], false); poly('1ZONCOMM', [[fin + 8, 60], [fin + 8, -60]], false); poly('1ZONCOMM', [[fin, -10], [fin, -60]], false);
  texte('3ZONCOMMTEX', 'RUE FICTIVE', 40, -5, 2.5, deg, true);
  texte('3ZONCOMMTEX', 'ALLÉE DES ESSAIS', fin + 4, 30, 2.2, deg + 90, true);
  g(0, 'ENDSEC'); g(0, 'EOF');
  return L.join('\r\n') + '\r\n';
}
function demoCroquis(fond){
  var d = nouveauDoc({nom: 'Démonstration', numero: 'D-0012', adresse: '12 rue Fictive', commune: 'Ville-Exemple', technicien: 'Technicien A'});
  d.fondId = fond ? fond.id : null; d.origine = fond ? {x: fond.origine.x, y: fond.origine.y} : {x: DEMO.x, y: DEMO.y}; d.u = 1; d.rot = DEMO.th;
  function L(u, v){ var p = demoPt(u, v); return {x: p.x - d.origine.x, y: p.y - d.origine.y}; }
  function pt(t, u, v, p){ var q = L(u, v), e = {id: uid(), k: 'pt', t: t, x: q.x, y: q.y, p: Object.assign(defautsPt(t), p || {}), lab: null}; d.el.push(e); return e; }
  function ln(t, pts, p){ var e = {id: uid(), k: 'ln', t: t, v: pts.map(function(q){ if (q.k) return {x: q.x, y: q.y, a: q.id}; var w = L(q[0], q[1]); return {x: w.x, y: w.y, a: null}; }), p: Object.assign(defautsLn(t), p || {}), lab: null}; d.el.push(e); return e; }
  var jEU = pt('jonction', 67, -3.5), jEP = pt('jonction', 73, -6.5);
  ln('col', [[-20, -3.5], jEU, [130, -3.5]], {res: 'EU', gest: 'D', diam: '300'});
  ln('col', [[-20, -6.5], jEP, [130, -6.5]], {res: 'EP', gest: 'D', diam: '400'});
  var bEU = pt('boite', 67, .8, {res: 'EU', tampon: 'fonte', dim: '40×40'}), bEP = pt('boite', 73, .8, {res: 'EP', tampon: 'fonte', dim: '40×40'});
  ln('tr', [bEU, jEU], {diam: '160', mat: 'PVC'}); ln('tr', [bEP, jEP], {diam: '160', mat: 'PVC'});
  var R1 = pt('regard', 67, 2.8, {tampon: 'beton', cunette: 'non', acces: 'oui', dim: '40×40', prof: '0,80'});
  ln('tr', [R1, bEU], {diam: '100', mat: 'PVC'});
  var wc = pt('wc', 66.8, 9, {meth: ['visuel', 'eau'], niv: 'rdc'}), ll = pt('lavelinge', 69.5, 12.5, {meth: ['fluo'], niv: 'rdc'}), dch = pt('douche', 66, 12.6, {meth: ['eau'], niv: 'etage'});
  ln('tr', [wc, R1]); ln('tr', [ll, [69.5, 6], R1]); ln('tr', [dch, [66, 5.6], R1]);
  var ev = pt('evier', 72.8, 11.5, {meth: ['fluo'], niv: 'rdc'});
  ln('tr', [ev, [72.8, 5.5], bEP], {st: 'supprimer'});
  ln('tr', [ev, [71, 9.5], [68.6, 4.4], R1], {st: 'projet', diam: '100'});
  var d1 = pt('descente', 65.5, 4, {visitable: 'non', cote: 'avant', meth: ['visuel']}), d2 = pt('descente', 74.5, 4, {visitable: 'oui', cote: 'avant', meth: ['visuel']}), d3 = pt('descente', 74.5, 14, {visitable: 'oui', cote: 'arriere'});
  ln('tr', [d1, [65.5, 3], R1], {st: 'supprimer'});
  ln('tr', [d1, [65.2, 2], [65.2, 1.6], [71.2, 1.6], bEP], {st: 'projet', diam: '100'});
  ln('tr', [d2, [74.5, 2.2], bEP]);
  var pu = pt('puisard', 74, 22); ln('tr', [d3, pu]);
  pt('test', 71.4, 10.3, {meth: ['fluo'], resultat: 'colorant en boîte EP'});
  d.el.push({id: uid(), k: 'tx', x: L(68, 26).x, y: L(68, 26).y, txt: 'Jardin', taille: 2.5});
  var an = analyser(d, 'edl'), idx = indexDoc(d), Ech = echelleDoc(d);
  d.el.forEach(function(e){ if (e.k !== 'tx' && !(e.k === 'pt' && T[e.t].sansEtiquette) && texteEtiquette(e, an)) e.lab = placerEtiquette(d, an, e, Ech, idx); else if (e.k === 'pt' && T[e.t].sansEtiquette) e.lab = {off: true}; });
  var c = L(70, 6); d.vue = {cx: c.x, cy: c.y, s: 22};
  return d;
}
VC.demoDxf = demoDxf; VC.demoCroquis = demoCroquis;
})(typeof window !== 'undefined' ? window : globalThis);
