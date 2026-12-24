// Rendu d'un tuyau coupé (m188, souhait 6 de la v1.7.0 ; .claude/conception-coupe.md, S27 à S35, S47, S48), sans navigateur. Un tuyau
// coupé par VC.couper (m187) se dessine comme le tuyau d'avant la coupe, à l'écran, au plan PDF et au DXF : couleurs des pièces du tracé
// virtuel (morceauxDe, S27), réseau de la référence (resLigne, S28), une seule étiquette, celle de la tête, avec la longueur de la chaîne
// (S29), ancrée sur le tracé virtuel sans le sommet inséré par la coupe (ancreDe, S30), une flèche par pièce virtuelle et les dents du
// peigne d'un drain, lues sur les sommets d'avant la coupe du tracé virtuel (S31, S32, S34 : même peigne, même flèche, au cumul flottant
// près), partie « À supprimer » d'un tuyau présumé en trait plein, comme un tuyau entier « À supprimer » (réponse 18 b du 8 déc., m192),
// et point de coupe caché sur les plans quand il ne relie que les deux parties (S47), sans être un obstacle (S48).
// Oracle : le dossier juste avant la coupe (le sommet d'un « + point » compris, aucun sommet au pied de la coupe), ses étiquettes et ses
// bulles placées à la main avant la coupe, identiques des deux côtés ; puis les mêmes dossiers, étiquettes non masquées et bulles posées
// d'office des deux côtés, comparés au plan PDF seulement (C1 de la relecture : le tuyau coupé compte une fois parmi les obstacles, S48 ;
// l'écran et le DXF montrent le point de coupe, dont la boîte y est alors un obstacle). On compare par ensembles, hors symbole du point de
// coupe (et sa marque) : à l'écran (contexte espion) les segments (couleur, tirets, épaisseur, opacité), les flèches, les dents, les arcs,
// les remplissages et les textes (police, couleur, place) ; au plan PDF (releveurPdf strict, date figée) les mêmes, rejoués ordre par ordre
// avec l'état du trait, plus les marques (étiquettes, bulles, symboles), « Masquées (n) » (rel.masquees), la légende et les segments du
// papier (rel.segs : le tuyau coupé une fois, sous l'id de la tête, S48) ; au DXF les entités par calque (polylignes en segments, LINE
// des dents, SOLID des flèches, TEXT, CIRCLE des bulles, INSERT), la table des calques et
// l'étendue ; resLigne de chaque partie. Les segments de l'oracle sont coupés au point de coupe (écran, PDF, DXF), et ce qui tient entier
// dans le symbole du point de coupe est écarté à l'écran des deux côtés. Aux côtés 1 et 2, à l'état des lieux, la partie retirée reçoit en
// plus ses hachures à l'écran (copie de hachures, sur sa seule plage, couleur de chaque pièce de l'oracle) et, au DXF, le calque
// VEDE-A-SUPPRIMER à l'aci de son morceau et le type de ligne d'un tuyau entier « À supprimer » (rendu de l'oracle avec le tuyau « À
// supprimer » et l'analyse de l'oracle) ; d'un tuyau présumé, ses segments perdent à l'écran et au plan PDF les tirets de « présumé »
// (18 b ; une pièce au réseau non déterminé les garde, comme un tuyau entier « À supprimer »). Le PDF ne hachure pas un tracé « À
// supprimer ». Une dent du peigne juste au point de coupe, dessinée par l'une ou l'autre
// partie selon l'arrondi du pas, s'y compare au DXF sans type de ligne, calque ni couleur ; ces dents sont comptées (auX), au plus une pour
// 100 cas comparés (5 au moins), sinon échec. Les sommets de l'oracle se rangent en chaînant les parties sur leurs points de coupe (un tuyau
// qui repasse sur lui-même compris) ; au DXF, un morceau ou une dent va à la partie retirée selon son abscisse le long du tuyau d'avant la
// coupe (le pied d'une dent, sur un segment qui lui est perpendiculaire) ; au PDF, une forme seulement remplie (style F) se compare sans
// l'état du trait, invisible (S56).
// Croquis aléatoires fictifs (generateur.js, drains des deux genres) : dix cas par graine, coupés au milieu d'un segment (raccord neuf
// marqué ins), sur un sommet libre, sur un « + point », sur un ouvrage existant, sur un raccord nœud ou de passage (posé à la main, gris
// avant la coupe, de la couleur du tuyau après : un second, gris, garde la ligne de la légende, m239), avec un troisième
// tracé tiré du point de coupe, ou recoupés (partie gardée ou neuve) ; côtés 0, 1 et 2. Modes : état des lieux à tous les côtés ;
// avant-projet (graine % 3 === 0) comparé à l'oracle sans retrait ; après un retrait, sa structure : partie retirée absente du plan (ni
// segment, ni marque, ni « Masquées »), étiquette propre de la partie gardée (sa longueur l1, son ancre), et resLigne de la partie retirée
// (majorité des pièces de l'oracle sur sa plage, à égalité la plus longue, m232 ; un drain d'infiltration, celui de l'état des lieux).
// Cas construits : (a) tuyau sans réseau EU/MIX/MIX (étiquette « L 18 m » de la tête, légende avec « Canalisation EU », m233, réseau MIX de
// la partie retirée) ; (b) statuts échangés sur l'avant-projet (la partie présente porte l'étiquette de la référence, texte personnalisé
// ou calculé avec sa longueur, à la place de la référence ou à la sienne, la même à l'écran et au plan : M2 de la relecture ; trois
// parties) ; (c) ancre d'un tuyau droit coupé sur un regard, sur un « + point », au pied d'un segment ; (d) point de coupe sur les plans
// (« Couper seulement », retrait puis tuyau projeté, troisième tracé, anomalie : sa boîte est un obstacle au plan PDF, M3 de la relecture ;
// ouvrage apparié), emprisePlan, pointsPlan et obstaclesPlan ; (e) placement d'office (C1 de la relecture) : bulle d'office d'un tuyau
// coupé à sa place d'avant la coupe (côtés 0 à 2), obstacles d'un raccord de passage coupé et d'un point de coupe d'où part un tuyau
// projeté (S41), comme ceux du même raccord sans coupe ; tuyau en zigzag coupé, plan coupé à 1/100 : son étiquette d'office, ancre hors
// du cadre, se note le long du morceau visible contre les segments du papier (rel.segs), ceux du tuyau d'avant la coupe sous l'id de la
// tête, et la bulle d'une anomalie posée sur sa partie neuve reste vue dans le cadre ; (f) peigne et flèche sur les sommets d'avant la
// coupe : drain d'infiltration de 6,5 m coupé côté 2 (dent juste au bout), aller-retour de deux segments égaux coupé puis recoupé (milieu
// de la pièce juste sur le sommet du retour), drain de collecte en équerre coupé avant le coude (dent juste sur le coude) ; (g) partie
// « À supprimer » d'un tuyau présumé coupé (18 b) : à l'écran, au plan PDF et au DXF, le motif de la partie retirée égale celui du tuyau
// entier « À supprimer », celui du reste celui du tuyau entier présumé ; au réseau non déterminé, des tirets dans les deux cas ;
// (h) démonstration coupée (S50) : tuyau de l'évier existant coupé au sommet, partie côté boîte EP « À supprimer », tuyau projeté du
// point de coupe au regard, point de coupe caché à l'état des lieux et vu sur l'avant-projet (S47) ; (i) tuyau sans réseau d'une pièce EU et
// d'une pièce EP (m232, D3), coupé, tracé dans les deux sens : à l'état des lieux, chaque partie a le réseau du tuyau entier, celui de sa plus
// longue pièce ; sur l'avant-projet, la partie retirée a celui de la plus longue pièce sur sa seule plage ; de même avec une pièce EU et une
// plus longue au réseau non déterminé, qui n'efface pas l'EU.
// Graines fixes, rejouées à chaque lancement, chacune avec l'empreinte de son cas (lieu, côtés, tuyau, ses sommets et les points de coupe ;
// une graine périmée échoue) : 42 cas du rendu (dent ou flèche juste sur un sommet, dent au bout du tuyau) et 25 de l'oracle (tuyau qui
// repasse sur lui-même, disque rempli, dent des deux côtés qui touche l'autre branche d'un V aigu).
// Défauts reproduits, chacun par ses cas, qui échouent sur une version qui a le défaut (--app=<copie>) : passage d'office en écart ;
// étiquette propre de la partie (b) ; bulle d'office de l'anomalie du point de coupe (d) ; placement d'office (e), dont l'étiquette du
// zigzag et ses segments du papier ; peigne et flèche juste sur un sommet ou au bout du tuyau ((f) et graines fixes du rendu) ; tirets
// de « présumé » sur la partie retirée ((g) et cas aléatoires, m188 à m191) ; démonstration sans tuyau coupé ((h), avant m192).
// --contre=<dossier> : les mêmes croquis, coupés par VC.couper de cette version, rendus par la version de ce dossier (celle d'avant m188) ;
// on compte les écarts à l'oracle par sorte (flèche en trop ou en moins, partie grise, étiquette déplacée, point de coupe visible sur le
// plan de l'état des lieux ; défaut reproduit : au moins un de chaque sorte, sans exception). Sans --contre, aucun écart.
// usage : node tests/vm/coupe-rendu.js [n=300] [graine=1] [-v] [--app=<dossier>] [--contre=<dossier>]
'use strict';
const {charger, doc, copie, rapport} = require('./charger.js');
const G = require('./generateur.js');
const R = rapport('coupe-rendu'), debut = Date.now();
const optContre = process.argv.find(x => /^--contre=/.test(x)), bavard = process.argv.indexOf('-v') >= 0;
const args = process.argv.slice(2).filter(x => !/^-/.test(x)), N = +(args[0] || 300), S0 = +(args[1] || 1), VARIANTES = 10;
const EXUS = G.EXUTOIRES.concat(['infiltration', 'puits', 'exutoire']), SOURCES = G.SOURCES.concat(G.GENERIQUES);
const T0 = Date.UTC(2026, 10, 1, 12), GRIS = [110, 118, 129];

/* ---------- arrondis et géométrie ---------- */
const r3 = v => (Math.round(v * 1e3) || 0), r6 = v => (Math.round(v * 1e6) || 0);
const p3 = p => r3(p.x) + ',' + r3(p.y);
const seg3 = (a, b) => { const u = p3(a), v = p3(b); return u <= v ? u + ';' + v : v + ';' + u; };
const frNum = x => String(x).replace('.', ',');
const numFr = s => { if (typeof s === 'number') return isFinite(s) ? s : null; const t = String(s == null ? '' : s).replace(/\s/g, '').replace(',', '.'); return /^-?\d*\.?\d+$/.test(t) ? parseFloat(t) : null; };
const fx = x => Math.round(x * 1e4) / 1e4;
/* t (0 < t < 1) si p est sur le segment ab, à moins de tol, sans en être un bout ; sinon null */
function surSeg(p, a, b, tol){
  const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy; if (!L2) return null;
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2; if (t <= 1e-9 || t >= 1 - 1e-9) return null;
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy)) <= tol ? t : null;
}
/* segment ab coupé à chaque point de coupe qu'il contient */
function couperSeg(a, b, Xs, tol){
  let s = [[a, b]];
  Xs.forEach(X => { const n = []; s.forEach(q => { if (surSeg(X, q[0], q[1], tol) == null) n.push(q); else n.push([q[0], {x: X.x, y: X.y}], [{x: X.x, y: X.y}, q[1]]); }); s = n; });
  return s;
}
const distSeg = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2)) : 0; return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy); };
/* multiensembles : manque (dans a, pas dans b), trop (dans b, pas dans a) */
function ecartListes(a, b){
  const m = new Map(); a.forEach(k => m.set(k, (m.get(k) || 0) + 1)); b.forEach(k => m.set(k, (m.get(k) || 0) - 1));
  const manque = [], trop = []; m.forEach((v, k) => { for (let i = 0; i < v; i++) manque.push(k); for (let i = 0; i < -v; i++) trop.push(k); });
  return {manque, trop, n: manque.length + trop.length};
}
/* m192 : dans la liste a, chaque clé de « de » (multiensemble) remplacée une fois par celle de même rang de « vers » ; absents : les clés
   de « de » que a n'a pas */
function remplacer(a, de, vers){
  const m = new Map(), out = a.slice(), absents = [];
  a.forEach((k, i) => { if (!m.has(k)) m.set(k, []); m.get(k).push(i); });
  de.forEach((k, j) => { const l = m.get(k); if (l && l.length) out[l.pop()] = vers[j]; else absents.push(k); });
  return {out, absents};
}
const tirage = (g, j, s) => { let a = (g * 2654435761 + j * 40503 + (s || 0) * 9973) >>> 0; a = Math.imul(a ^ (a >>> 15), 2246822507) >>> 0; return ((a ^ (a >>> 13)) >>> 0) / 4294967296; };
const hache = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h / 4294967296; };

/* ---------- moteurs : l'écran (contexte espion), le PDF (releveur), le DXF ---------- */
/* contexte 2D espion : chemins tracés (segments, arcs) ou remplis (polygones, arcs) et textes, chacun avec l'état du moment ; une méthode
   absente lève une erreur */
function espion(){
  const ops = [], pile = [];
  let st = {strokeStyle: '#000000', fillStyle: '#000000', lineWidth: 1, globalAlpha: 1, dash: [], font: '10px sans-serif', textAlign: 'start', textBaseline: 'alphabetic'};
  let chemin = [], sp = null;
  const cleS = () => 'S|' + st.strokeStyle + '|' + r6(st.lineWidth) + '|' + st.dash.map(r6).join(',') + '|' + r6(st.globalAlpha);
  const cleF = () => 'F|' + st.fillStyle + '|' + r6(st.globalAlpha);
  const m = {
    save(){ pile.push(Object.assign({}, st, {dash: st.dash.slice()})); },
    restore(){ if (pile.length) st = pile.pop(); },
    setTransform(){},
    beginPath(){ chemin = []; sp = null; },
    moveTo(x, y){ sp = [{x, y}]; chemin.push(sp); },
    lineTo(x, y){ if (!sp){ sp = [{x, y}]; chemin.push(sp); } else sp.push({x, y}); },
    closePath(){ if (!sp || !sp.length) return; const p0 = sp[0]; if (sp.length > 1) sp.push({x: p0.x, y: p0.y}); sp = [{x: p0.x, y: p0.y}]; chemin.push(sp); },
    arc(x, y, r, a0, a1, ccw){ chemin.push({arc: [x, y, r, a0, a1, ccw ? 1 : 0]}); sp = null; },
    stroke(){ const k = cleS(); chemin.forEach(s => { if (s.arc) ops.push({k: 'A', cle: k, c: {x: s.arc[0], y: s.arc[1]}, r: s.arc[2], an: s.arc.slice(3)}); else for (let i = 1; i < s.length; i++) ops.push({k: 'S', cle: k, a: s[i - 1], b: s[i]}); }); },
    fill(){ const k = cleF(); chemin.forEach(s => { if (s.arc) ops.push({k: 'A', cle: k, c: {x: s.arc[0], y: s.arc[1]}, r: s.arc[2], an: s.arc.slice(3)}); else if (s.length > 2) ops.push({k: 'P', cle: k, pts: s.slice()}); }); },
    setLineDash(d){ st.dash = Array.from(d || []); },
    fillText(t, x, y){ ops.push({k: 'T', cle: 'TF|' + st.font + '|' + st.fillStyle + '|' + r6(st.globalAlpha) + '|' + st.textAlign + '|' + st.textBaseline + '|' + t, a: {x, y}}); },
    strokeText(t, x, y){ ops.push({k: 'T', cle: 'TS|' + st.font + '|' + st.strokeStyle + '|' + r6(st.lineWidth) + '|' + r6(st.globalAlpha) + '|' + t, a: {x, y}}); },
    measureText(){ return {width: 10}; }
  };
  return {ops, ctx: new Proxy({}, {get: (o, k) => k in m ? m[k] : st[k], set: (o, k, v) => { st[k] = v; return true; }})};
}
/* DXF lu en paires code/valeur (comme rendus().dxf de charger.js) : calques, entités (codes du premier exemplaire ; sommets d'une
   polyligne), étendue */
function lireDxf(texte){
  const x = texte.split('\r\n'), ents = []; let sec = null, e = null;
  for (let i = 0; i + 1 < x.length; i += 2){
    const c = x[i].trim(), v = x[i + 1];
    if (c === '0'){ e = {sec, type: v, c: {}}; ents.push(e); continue; }
    if (!e) continue;
    if (e.type === 'SECTION' && c === '2'){ sec = e.sec = v; continue; }
    if (sec === 'HEADER' && c === '9'){ e = {sec, type: 'VAR', nom: v, c: {}}; ents.push(e); continue; }
    if (!(c in e.c)) e.c[c] = v;
  }
  const out = {calques: {}, ents: [], ext: {}}; let pl = null;
  ents.forEach(q => {
    if (q.type === 'VAR') out.ext[q.nom] = (q.c['10'] || '') + ',' + (q.c['20'] || '');
    if (q.sec === 'TABLES' && q.type === 'LAYER') out.calques[q.c['2']] = q.c['62'] + '|' + (q.c['6'] || '');
    if (q.sec !== 'ENTITIES') return;
    if (q.type === 'POLYLINE'){ pl = {type: 'POLYLINE', c: q.c, sommets: []}; out.ents.push(pl); return; }
    if (q.type === 'VERTEX'){ if (pl) pl.sommets.push({x: +q.c['10'], y: +q.c['20']}); return; }
    if (q.type === 'SEQEND'){ pl = null; return; }
    out.ents.push({type: q.type, c: q.c});
  });
  return out;
}
function moteur(ch){
  const V = ch.V, ctx = ch.ctx, J0 = ctx.jspdf.jsPDF;
  class Df extends Date { constructor(...a){ if (a.length) super(...a); else super(T0); } static now(){ return T0; } }
  const fige = fn => { const D = ctx.Date; ctx.Date = Df; try { return fn(); } finally { ctx.Date = D; } };
  return {
    V, dir: ch.dir,
    ecran(d, mode, fleches){
      const an = V.analyser(copie(d), mode), vue = new V.Vue(800, 600), sp = espion(); vue.s = 20;
      const zones = V.dessinerCroquis(sp.ctx, copie(d), an, vue, 1, {mode, anomalies: V.anomaliesDoc(copie(d), an), fleches});
      return {ops: sp.ops, zones, vue};
    },
    pdf(d, mode){ const rel = V.releveurPdf(J0, {strict: true}); fige(() => V.pdfPlan(copie(d), null, {mode, cible: rel, marque: rel.marque})); return rel; },
    dxf(d, an){ return lireDxf(Buffer.from(V.ecrireDxf(copie(d), an)).toString('latin1')); }
  };
}
const M = moteur(charger({pdf: true})), V = M.V;
const Mc = optContre ? moteur(charger({dir: optContre.slice(9), pdf: true})) : null;
const rgbCss = c => 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')';
/* papier d'un plan (comme papier() de pdfPlan) */
function papierDe(Vx, d, mode){
  const dd = copie(d), idx = Vx.indexDoc(dd), F = Vx.cadrePlan(), b = Vx.emprisePlan(dd, idx, mode) || [-10, -10, 10, 10], cP = {x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2};
  const m = Vx.echellePlan(dd, mode) / 1000, rot = dd.rot || 0;
  return (x, y) => { const p = Vx.versPlan(x, y, rot); return {x: F.x + F.w / 2 + (p.x - cP.x) / m, y: F.y + F.h / 2 - (p.y - cP.y) / m}; };
}

/* ---------- normalisation ---------- */
/* écran : segments coupés aux points de coupe, ce qui tient entier dans le symbole d'un point de coupe écarté */
function normEcran(ops, Xe){
  const out = [], pres = (p, X) => Math.hypot(p.x - X.x, p.y - X.y) <= X.rho;
  ops.forEach(o => {
    if (o.k === 'S') couperSeg(o.a, o.b, Xe, 1e-6).forEach(q => { if (!Xe.some(X => pres(q[0], X) && pres(q[1], X))) out.push(o.cle + '|' + seg3(q[0], q[1])); });
    else if (o.k === 'A'){ if (!Xe.some(X => Math.hypot(o.c.x - X.x, o.c.y - X.y) + o.r <= X.rho)) out.push(o.cle + '|A|' + p3(o.c) + '|' + r3(o.r) + '|' + o.an.map(r6).join(',')); }
    else if (o.k === 'P'){ if (!Xe.some(X => o.pts.every(p => pres(p, X)))) out.push(o.cle + '|P|' + o.pts.map(p3).join(';')); }
    else if (o.k === 'T'){ if (!Xe.some(X => pres(o.a, X))) out.push(o.cle + '|' + p3(o.a)); }
  });
  return out;
}
/* PDF : ordres rejoués avec l'état du trait (couleurs, épaisseur, tirets ; save/restore) ; traits en segments coupés aux points de coupe ;
   ordres des marques d'un élément exclu (symbole du point de coupe) écartés, leur état gardé */
const FORMES = new Set(['circle', 'ellipse', 'rect', 'roundedRect', 'triangle']);
function normPdf(rel, Xp, excl){
  const out = [];
  rel.pages.forEach(pg => {
    let s = {dc: '', fc: '', lw: '', dash: ''}; const pile = [];
    pg.ordres.forEach(o => {
      const a = o.a, mk = o.mq >= 0 ? rel.marques[o.mq] : null;
      switch (o.m){
        case 'setDrawColor': s.dc = a.join(','); return;
        case 'setFillColor': s.fc = a.join(','); return;
        case 'setLineWidth': s.lw = r6(a[0]); return;
        case 'setLineDashPattern': s.dash = (a[0] || []).map(r6).join(',') + '/' + r6(a[1] || 0); return;
        case 'saveGraphicsState': pile.push(Object.assign({}, s)); return;
        case 'restoreGraphicsState': if (pile.length) s = pile.pop(); return;
        case 'setFont': case 'setFontSize': case 'setTextColor': case 'setLineCap': case 'setLineJoin': case 'setProperties': return;
      }
      if (mk && excl.has(mk.id)) return;
      /* une forme seulement remplie (style F) ne montre pas le trait : sa clé n'en garde ni la couleur, ni l'épaisseur, ni les tirets,
         restes de l'ordre de dessin, que la comparaison par ensembles ne compare pas (S56 ; 20845/4 : disque d'un raccord dessiné après la
         partie neuve, tracée la dernière) */
      const sty = o.m === 'lines' ? a[4] : FORMES.has(o.m) && typeof a[a.length - 1] === 'string' ? a[a.length - 1] : null;
      const pre = pg.n + '|' + o.m + '|', etat = sty === 'F' ? '|' + s.fc + '||' : s.dc + '|' + s.fc + '|' + s.lw + '|' + s.dash;
      if (o.m === 'text'){ (o.lignes || []).forEach(l => out.push(pre + JSON.stringify(o.police) + '|' + o.coul + '|' + o.mode + '|' + o.ep + '|' + l.t + '|' + r3(l.x) + ',' + r3(l.y) + '|' + r3(l.w) + '|' + r3(l.ang || 0))); return; }
      if (o.m === 'lines'){
        let L = a[0], x = a[1], y = a[2]; if (typeof L === 'number'){ L = a[2]; x = a[0]; y = a[1]; }
        const k = a[3] || [1, 1], pts = [{x, y}], droit = L.every(q => q.length === 2);
        L.forEach(q => { const z = pts[pts.length - 1]; pts.push({x: z.x + k[0] * q[q.length - 2], y: z.y + k[1] * q[q.length - 1]}); });
        if (droit && !a[5] && (a[4] == null || a[4] === 'S' || a[4] === 'D')){
          for (let i = 1; i < pts.length; i++) couperSeg(pts[i - 1], pts[i], Xp, 1e-6).forEach(q => out.push(pre + 'L|' + s.dc + '|' + s.lw + '|' + s.dash + '|' + seg3(q[0], q[1])));
          return;
        }
        out.push(pre + a[4] + '|' + !!a[5] + '|' + etat + '|' + pts.map(p3).join(';') + (droit ? '' : '|' + JSON.stringify(L.map(q => q.map(r3)))));
        return;
      }
      if (o.m === 'line'){ couperSeg({x: a[0], y: a[1]}, {x: a[2], y: a[3]}, Xp, 1e-6).forEach(q => out.push(pre + 'L|' + s.dc + '|' + s.lw + '|' + s.dash + '|' + seg3(q[0], q[1]))); return; }
      out.push(pre + etat + '|' + JSON.stringify(a.map(v => typeof v === 'number' ? r3(v) : v)));
    });
  });
  return out;
}
/* marques du PDF (hors segs et éléments exclus), nombres arrondis */
function cleMarque(mk){
  const ar = v => Array.isArray(v) ? v.map(ar) : v && typeof v === 'object' ? Object.keys(v).sort().filter(k => k !== 'ordres' && k !== 'liste').reduce((o, k) => { o[k] = ar(v[k]); return o; }, {}) : typeof v === 'number' ? r3(v) : v;
  return JSON.stringify(ar(mk));
}
/* texte imprimé dans une marque */
const texteMarque = (rel, mk) => { const pg = rel.pages[mk.page - 1] || rel.pages[0]; return (mk.ordres || []).map(i => pg.ordres[i]).filter(o => o && o.m === 'text').map(o => (o.lignes || []).map(l => l.t).join(' ')).join(' '); };
/* DXF : polylignes en segments coupés aux points de coupe (coordonnées écrites), INSERT d'un point de coupe écarté ; subst : rendu de
   l'oracle avec le tuyau « À supprimer » (même analyse), dont on prend calque, couleur et type de ligne (18 b, m192) pour ce qui est sur
   une partie retirée. Partie
   retirée lue à l'abscisse le long du tuyau de l'oracle (S56) : subst.O, ses sommets (repère du DXF), subst.s, leurs abscisses, subst.ret,
   les plages retirées ; la géométrie seule se tromperait sur un tuyau qui repasse sur lui-même (5108/6, 5400/5, 10976/3). Les polylignes
   du tuyau (celles que le rendu « À supprimer » change) se suivent le long du tuyau, chacune sur sa fenêtre de subst.O ; ses dents (LINE)
   la suivent, une par mètre à partir de 0,5 m (peigne du DXF, S34) : parmi les segments auxquels elle est perpendiculaire et qui portent
   son pied (son premier point, peigne d'un côté, ou son milieu, des deux côtés), une dent prend l'abscisse la plus proche de la sienne au
   peigne (M2 de la relecture de la reprise : le bout d'une dent des deux côtés peut toucher l'autre branche d'un V aigu, 50461/1). cpt
   (côté de l'oracle) : compte en auX les dents au point de coupe, comparées sans type de ligne, calque ni couleur (M3) */
function normDxf(dx, Xd, subst, cpt){
  const out = [], tete = c => { const h = {}; Object.keys(c).sort().forEach(k => { if (!/^(5|330|10|20|30)$/.test(k)) h[k] = c[k]; }); return h; };
  let cur = 0, pl = null, nd = 0;
  /* plages fermées : une dent au bout du tuyau est sur sa partie ; au point de coupe, elle ne se compare pas (auX) */
  const retire = s => subst.ret.some(r => s >= r[0] - 1e-6 && s <= r[1] + 1e-6);
  const absc = (k, p) => subst.s[pl.t + k - 1] + Math.hypot(p.x - subst.O[pl.t + k - 1].x, p.y - subst.O[pl.t + k - 1].y);
  const fenetre = P => { for (let t = cur; t + P.length <= subst.O.length; t++) if (P.every((p, j) => Math.abs(p.x - subst.O[t + j].x) < 2e-4 && Math.abs(p.y - subst.O[t + j].y) < 2e-4)) return t; return -1; };
  dx.ents.forEach((e, i) => {
    const b = subst && subst.bis.ents[i], change = b && JSON.stringify(tete(b.c)) !== JSON.stringify(tete(e.c));
    if (e.type !== 'LINE' && e.type !== 'SOLID') pl = null;
    if (e.type === 'POLYLINE'){
      const P = e.sommets.slice(); if ((+e.c['70'] & 1) === 1 && P.length > 1) P.push(P[0]);
      if (change){ const t = fenetre(P); if (t >= 0){ pl = {P, t}; cur = t + P.length - 1; } }
      for (let k = 1; k < P.length; k++) couperSeg(P[k - 1], P[k], Xd, 2e-4).forEach(q => {
        let h = tete(e.c);
        if (pl && retire(absc(k, {x: (q[0].x + q[1].x) / 2, y: (q[0].y + q[1].y) / 2}))) h = tete(b.c);
        const f = p => p.x.toFixed(4) + ',' + p.y.toFixed(4), u = f(q[0]), v = f(q[1]);
        out.push('POLYLINE|' + JSON.stringify(h) + '|' + (u <= v ? u + ';' + v : v + ';' + u));
      });
      return;
    }
    if (e.type === 'INSERT' && Xd.some(X => Math.abs(+e.c['10'] - X.x) < 1e-3 && Math.abs(+e.c['20'] - X.y) < 1e-3)) return;
    let c = e.c, auX = false;
    if (e.type === 'LINE'){
      /* pied de la dent : son premier point (peigne d'un côté) ou son milieu (des deux côtés), sur un segment du tuyau auquel elle est
         perpendiculaire (|cos| ≤ 1e-2). Une dent juste au point de coupe est à la limite des deux parties (peigneVirtuel la range au bout
         d'avant, à l'arrondi près de sa distance) : son type de ligne, son calque et sa couleur ne se comparent pas (comptée : cpt.auX) */
      const A = {x: +e.c['10'], y: +e.c['20']}, B = {x: +e.c['11'], y: +e.c['21']}, M = {x: (A.x + B.x) / 2, y: (A.y + B.y) / 2};
      const pres = (p, q) => Math.abs(p.x - q.x) < 1e-3 && Math.abs(p.y - q.y) < 1e-3;
      auX = Xd.some(X => pres(X, A) || pres(X, M));
      if (auX && cpt) cpt.auX = (cpt.auX || 0) + 1;
      if (change && pl){
        const att = .5 + nd++, Lt = Math.hypot(B.x - A.x, B.y - A.y); let s = null;
        for (let k = 1; k < pl.P.length; k++){
          const ux = pl.P[k].x - pl.P[k - 1].x, uy = pl.P[k].y - pl.P[k - 1].y, Lk = Math.hypot(ux, uy);
          if (!Lk || !Lt || Math.abs((ux * (B.x - A.x) + uy * (B.y - A.y)) / Lk / Lt) > 1e-2) continue;
          [A, M].forEach(pied => { if (distSeg(pied, pl.P[k - 1], pl.P[k]) <= 1e-3){ const sk = absc(k, pied); if (s == null || Math.abs(sk - att) < Math.abs(s - att)) s = sk; } });
        }
        if (!auX && s != null && retire(s)) c = b.c;
      }
    }
    const h = {}; Object.keys(c).sort().forEach(k => { if (k !== '5' && k !== '330' && !(auX && /^(6|8|62)$/.test(k))) h[k] = c[k]; });
    out.push(e.type + '|' + JSON.stringify(h) + (auX ? '|au point de coupe' : ''));
  });
  return out;
}

/* ---------- un cas : rendus de la coupe et de l'oracle ---------- */
const sortes = {fleche: 0, grise: 0, etiquette: 0, pointCoupe: 0, masquees: 0, autre: 0};
/* hachures attendues d'une partie « À supprimer » (copie de hachures, à pas de 12 px, traits de 9 px) */
function hachuresCopie(pts, pas, long){
  const s = []; let reste = pas / 2;
  for (let i = 1; i < pts.length; i++){
    const a = pts[i - 1], b = pts[i], L = Math.hypot(b.x - a.x, b.y - a.y); if (!L || !isFinite(L) || L / pas > 20000) continue;
    const ux = (b.x - a.x) / L, uy = (b.y - a.y) / L; let d = reste;
    while (d <= L){ const x = a.x + ux * d, y = a.y + uy * d; s.push([{x: x - (uy - ux * .6) * long / 2, y: y + (ux + uy * .6) * long / 2}, {x: x + (uy - ux * .6) * long / 2, y: y - (ux + uy * .6) * long / 2}]); d += pas; }
    reste = d - L;
  }
  return s;
}
/* points du tuyau de l'oracle, avec chaque pied de coupe inséré (Pp), pièces de l'oracle ramenées sur Pp, plage d'une partie dans Pp */
/* Pp suit les parties du dossier coupé dC, bout à bout sur leurs points de coupe (chacun une fois) : un point de coupe posé au milieu d'un
   segment (ins, S5) y est inséré (o : null) ; les autres sommets prennent dans l'ordre les rangs du tuyau de l'oracle (S56 : le tuyau
   d'avant la coupe). Chercher le segment d'un pied par la géométrie se tromperait sur un tuyau qui repasse sur lui-même (5415/2 : le pied
   est aussi sur le segment d'avant ; 20502/3 : l'ouvrage coupé, sommet de l'oracle, y était inséré une seconde fois). Une suite qui ne
   redonne pas le tuyau de l'oracle laisse Pp vide : plages introuvables */
function surOracle(Vx, dO, id, Xs, anO, dC, parts){
  const idxO = Vx.indexDoc(dO), O = Vx.lignePts(idxO[id], idxO), idxC = Vx.indexDoc(dC), Xid = new Set(Xs.map(X => X.id));
  const Ls = parts.map(p => idxC[p]).filter(Boolean).map(l => Vx.lignePts(l, idxC).map((q, i) => ({x: q.x, y: q.y, a: l.v[i].a || null})));
  const bout = q => Xid.has(q.a), ins = q => bout(q) && typeof idxC[q.a].ins === 'string';
  const L0 = Ls.find(L => !bout(L[0]) || !bout(L[L.length - 1])), vus = new Set([L0]);
  let S = !L0 ? [] : bout(L0[0]) ? L0.slice().reverse() : L0.slice();
  for (let z = S[S.length - 1]; z && bout(z); z = S[S.length - 1]){
    const L = Ls.find(T => !vus.has(T) && (T[0].a === z.a || T[T.length - 1].a === z.a)); if (!L) break;
    vus.add(L); (L[0].a === z.a ? L : L.slice().reverse()).slice(1).forEach(q => S.push(q));
  }
  const egal = P => P.length === O.length && P.every((p, i) => Math.hypot(p.x - O[i].x, p.y - O[i].y) < 1e-9);
  if (!egal(S.filter(q => !ins(q)))) S = egal(S.filter(q => !ins(q)).reverse()) ? S.reverse() : [];
  let k = 0; const Pp = S.map(q => ({x: q.x, y: q.y, o: ins(q) ? null : k++}));
  const pos = []; Pp.forEach((q, i) => { if (q.o != null) pos[q.o] = i; });
  const pieces = anO.pieces.filter(q => q.l.id === id).map(q => ({q, a: pos[q.i0], b: pos[q.i1]}));
  const plage = W => { for (let t = 0; t + W.length <= Pp.length; t++) if (W.every((w, i) => Math.hypot(w.x - Pp[t + i].x, w.y - Pp[t + i].y) < 1e-9)) return [t, t + W.length - 1]; return null; };
  return {Pp, pieces, plage};
}
/* comme majoriteRes de croquis.js : à égalité du nombre de morceaux [{q, a, b}] (sommets a..b de P), le réseau connu des plus longs en tout,
   à 1 mm près EU, UN, EP, MIX (m232, D1) ; INC s'il est seul en tête ; EP, ou MIX depuis m218 (Q27 a), passe en EU quand les pièces rouges
   sont les plus nombreuses ; MIX, en EP quand ce sont les vertes (m224, Q30 a) */
function majorite(mcs, P, A, Vx){
  const vu = {}, vm = {}, lg = {};
  mcs.forEach(c => {
    const r = A.resPiece[c.q.id].res, m = Vx.resMorceau(c.q, A); vu[r] = (vu[r] || 0) + 1; vm[m] = (vm[m] || 0) + 1;
    for (let i = c.a + 1; i <= c.b; i++) lg[r] = (lg[r] || 0) + Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y);
  });
  const n = Math.max(0, ...Object.values(vu)), tete = Object.keys(vu).filter(r => vu[r] === n && r !== 'INC'), lm = Math.max(...tete.map(r => lg[r]));
  const k = ['EU', 'UN', 'EP', 'MIX'].find(r => tete.includes(r) && lm - lg[r] < .001001) || (vu.INC ? 'INC' : null);
  const plus = c => vm[c] && Object.keys(vm).every(r => r === c || vm[r] < vm[c]);
  if ((k === 'EP' || k === 'MIX') && plus('EU')) return 'EU';
  return k === 'MIX' && plus('EP') ? 'EP' : k;
}
/* compare le rendu de la coupe dC à celui de l'oracle dO dans un mode ; cas : {id (tuyau d'origine), Xs (points de coupe), parts} ;
   seulPdf : le plan PDF et les réseaux seulement (étiquettes et bulles d'office). Rend les écarts [{sorte, sortie, det}] */
function comparer(Mx, dC, dO, mode, cas, seulPdf){
  const Vx = Mx.V, ec = [], ko = (sorte, sortie, det) => ec.push({sorte, sortie, det});
  const idxC = Vx.indexDoc(dC), Xs = cas.Xs.map(X => ({id: X.id, x: X.x, y: X.y, t: X.t})), excl = new Set(Xs.map(X => X.id));
  const retires = mode === 'edl' ? cas.parts.map(id => idxC[id]).filter(l => l && l.p.st === 'supprimer') : [];
  const anO = Vx.analyser(copie(dO), mode), anC = Vx.analyser(copie(dC), mode), so = retires.length ? surOracle(Vx, dO, cas.id, Xs, anO, dC, cas.parts) : null;
  /* morceaux de chaque partie retirée, sur les sommets de l'oracle (so.Pp) : les pièces de l'oracle sur sa plage ; sans pièce (drain
     d'infiltration), la partie entière, à la couleur du tuyau d'origine (S28). m192 (18 b) : un morceau d'un tuyau d'origine présumé
     (plein), sauf au réseau non déterminé, se dessine en trait plein, comme un tuyau entier « À supprimer » */
  const lO = Vx.indexDoc(dO)[cas.id], presume = !!(lO && lO.p && lO.p.st === 'presume'), morcR = [];
  retires.forEach(l => {
    const pl = so.plage(Vx.lignePts(l, idxC)); if (!pl){ ko('autre', 'oracle', 'plage de ' + l.id + ' introuvable'); return; }
    let mcx = so.pieces.map(pc => ({a: Math.max(pc.a, pl[0]), b: Math.min(pc.b, pl[1]), res: Vx.resMorceau(pc.q, anO)})).filter(m => m.a < m.b);
    if (!mcx.length) mcx = [{a: pl[0], b: pl[1], res: Vx.resLigne(Vx.indexDoc(dO)[cas.id], anO)}];
    mcx.forEach(m => morcR.push({pts: so.Pp.slice(m.a, m.b + 1), res: m.res, plein: presume && m.res !== 'INC'}));
  });
  /* écran */
  if (!seulPdf){
    const eC = Mx.ecran(dC, mode, true), eO = Mx.ecran(dO, mode, true), vue = eC.vue, k = vue.s * 200 / 1000;
    const Xe = Xs.map(X => { const c = vue.ecran(X.x, X.y), Rs = Vx.rayonSymbole(X.t), kk = Math.max(k, (X.t === 'jonction' ? 4 : 8.5) / Rs); return {x: c.x, y: c.y, rho: 1.4 * Rs * kk + 2}; });
    /* hachures de chaque morceau retiré ; m192 (18 b) : les segments d'un morceau plein perdent les tirets de « présumé » (comme
       dessinerCroquis : trait de 0,5 mm, 2 à 9 px ; tirets de 2,2 et 1,8 mm, au moins 6 et 5 px) */
    const plusO = [], tirO = [], tirC = [], larg = r6(Math.min(Math.max(.5 * k, 2), 9)), tP = [Math.max(2.2 * k, 6), Math.max(1.8 * k, 5)].map(r6).join(',');
    morcR.forEach(m => {
      const pts = m.pts.map(q => vue.ecran(q.x, q.y)), col = rgbCss((Vx.RES[m.res] || Vx.RES.INC).rgb);
      hachuresCopie(pts, 12, 9).forEach(q => plusO.push({k: 'S', cle: 'S|' + col + '|' + r6(1.2) + '||' + r6(1), a: q[0], b: q[1]}));
      cas.st.hachures++;
      if (m.plein) for (let i = 1; i < pts.length; i++){
        tirO.push({k: 'S', cle: 'S|' + col + '|' + larg + '|' + tP + '|' + r6(1), a: pts[i - 1], b: pts[i]});
        tirC.push({k: 'S', cle: 'S|' + col + '|' + larg + '||' + r6(1), a: pts[i - 1], b: pts[i]});
      }
    });
    const tE = [normEcran(tirO, Xe), normEcran(tirC, Xe)], oE = ops => remplacer(normEcran(ops.concat(plusO), Xe), tE[0], tE[1]), nE = oE(eO.ops);
    if (nE.absents.length) ko('autre', 'écran', nE.absents.length + ' segment(s) présumé(s) d\'une partie retirée absent(s) de l\'oracle : ' + nE.absents[0]);
    const lE = ecartListes(nE.out, normEcran(eC.ops, Xe));
    if (lE.n){
      /* sortes : flèches (rendus sans flèches), partie grise (segments gris en trop), étiquette de la tête déplacée, autre */
      const sC = Mx.ecran(dC, mode, false), sO = Mx.ecran(dO, mode, false), nC = normEcran(sC.ops, Xe), nO = oE(sO.ops).out;
      const fC = ecartListes(nC, normEcran(eC.ops, Xe)).trop, fO = ecartListes(nO, nE.out).trop, lF = ecartListes(fO, fC), lS = ecartListes(nO, nC);
      if (lF.n) ko('fleche', 'écran', lF.manque.length + ' flèche(s) en moins, ' + lF.trop.length + ' en trop');
      if (lS.trop.some(t => t.indexOf(rgbCss(GRIS)) >= 0 && /^S\|/.test(t))) ko('grise', 'écran', 'segments gris en trop : ' + lS.trop.filter(t => t.indexOf(rgbCss(GRIS)) >= 0).length);
      const zE = (z, id) => JSON.stringify((z.find(q => q.type === 'etiq' && q.id === id) || {}).b || null);
      if (zE(sO.zones, cas.id) !== zE(sC.zones, cas.id)) ko('etiquette', 'écran', 'étiquette de ' + cas.id + ' : ' + zE(sO.zones, cas.id) + ' / ' + zE(sC.zones, cas.id));
      if (!ec.length) ko('autre', 'écran', lE.n + ' écarts : ' + lE.manque.slice(0, 2).concat(lE.trop.slice(0, 2)).join(' ¦ '));
    }
  }
  /* plan PDF */
  const rC = Mx.pdf(dC, mode), rO = Mx.pdf(dO, mode), pap = papierDe(Vx, dO, mode), Xp = Xs.map(X => pap(X.x, X.y));
  /* m192 (18 b) : segments d'un morceau plein (comme pdfPlan : un ordre lines par morceau, page 1, trait de 0,45 mm, tirets de « présumé »
     de 1,6 et 1,2 mm), en trait plein */
  const tO = [], tC = [];
  morcR.filter(m => m.plein).forEach(m => {
    const pts = m.pts.map(q => pap(q.x, q.y)), t = '1|lines|L|' + (Vx.RES[m.res] || Vx.RES.INC).rgb.join(',') + '|' + r6(.45) + '|';
    for (let i = 1; i < pts.length; i++) couperSeg(pts[i - 1], pts[i], Xp, 1e-6).forEach(q => { tO.push(t + [1.6, 1.2].map(r6).join(',') + '/0|' + seg3(q[0], q[1])); tC.push(t + '/0|' + seg3(q[0], q[1])); });
  });
  const nP = remplacer(normPdf(rO, Xp, excl), tO, tC);
  if (nP.absents.length) ko('autre', 'PDF', nP.absents.length + ' segment(s) présumé(s) d\'une partie retirée absent(s) de l\'oracle : ' + nP.absents[0]);
  const lP = ecartListes(nP.out, normPdf(rC, Xp, excl));
  const mq = rel => rel.marques.filter(m => m.k !== 'segs' && !excl.has(m.id)).map(cleMarque);
  const lM = ecartListes(mq(rO), mq(rC)), lQ = ecartListes(rO.masquees.filter(q => !excl.has(q.id)).map(q => q.id + '|' + q.txt), rC.masquees.filter(q => !excl.has(q.id)).map(q => q.id + '|' + q.txt));
  if (lP.n || lM.n){
    const avant = ec.length;
    if (lP.manque.concat(lP.trop).some(t => /\|triangle\|/.test(t) && /"F"\]$/.test(t))) ko('fleche', 'PDF', 'flèches : ' + lP.manque.filter(t => /\|triangle\|/.test(t)).length + ' en moins, ' + lP.trop.filter(t => /\|triangle\|/.test(t)).length + ' en trop');
    if (lP.trop.some(t => t.indexOf('|L|' + GRIS.join(',') + '|') >= 0 || /Réseau non déterminé/.test(t))) ko('grise', 'PDF', 'traits gris ou « Réseau non déterminé » en trop');
    const eQ = (rel, id) => JSON.stringify(rel.marques.filter(m => m.k === 'etiq' && m.id === id).map(m => [r3(m.cx), r3(m.cy), m.A ? p3(m.A) : null]));
    if (eQ(rO, cas.id) !== eQ(rC, cas.id)) ko('etiquette', 'PDF', 'étiquette de ' + cas.id + ' : ' + eQ(rO, cas.id) + ' / ' + eQ(rC, cas.id));
    if (ec.length === avant) ko('autre', 'PDF', (lP.n + lM.n) + ' écarts : ' + lP.manque.slice(0, 2).concat(lP.trop.slice(0, 2), lM.manque.slice(0, 1), lM.trop.slice(0, 1)).join(' ¦ '));
  }
  if (lQ.n) ko('masquees', 'PDF', '« Masquées » : ' + lQ.manque.concat(lQ.trop).join(', '));
  /* segments du papier (rel.segs : place d'office d'une étiquette dont l'ancre sort du cadre, « Espacer », traceVu) : ceux de l'oracle, le
     tuyau coupé une fois, sous l'id de la tête (S48, S56 ; M1 de la relecture de la reprise) */
  const sgP = rel => (rel.segs || []).filter(q => !excl.has(q[4])).map(q => seg3({x: q[0], y: q[1]}, {x: q[2], y: q[3]}) + ' ' + q[4]);
  const lG = ecartListes(sgP(rO), sgP(rC));
  if (lG.n) ko('autre', 'PDF', 'segments du papier (rel.segs) : ' + lG.manque.length + ' en moins, ' + lG.trop.length + ' en trop : ' + lG.manque.slice(0, 1).concat(lG.trop.slice(0, 1)).join(' ¦ '));
  /* point de coupe sur le plan : caché quand l'oracle ne le montre pas (raccord neuf, ou caché dans l'oracle) */
  Xs.forEach(X => {
    const vuC = rC.marques.some(m => m.k === 'symb' && m.id === X.id), vuO = rO.marques.some(m => m.k === 'symb' && m.id === X.id);
    if (vuC !== vuO) ko(vuC && mode === 'edl' ? 'pointCoupe' : 'autre', 'PDF', 'point de coupe ' + X.id + (vuC ? ' visible' : ' caché') + ' sur le plan ' + mode);
    if (!vuC) cas.st.caches++;
  });
  /* DXF (état des lieux) */
  if (mode === 'edl' && !seulPdf){
    let subst = null;
    if (retires.length){
      /* le tuyau d'origine « À supprimer », avec le texte de son étiquette dans l'oracle (le statut « présumé » ne s'y lit plus) */
      const bis = copie(dO), Pb = Vx.indexDoc(bis)[cas.id], tO = Vx.texteEtiquette(Vx.indexDoc(dO)[cas.id], anO); Pb.p.st = 'supprimer'; if (tO) Pb.p.etiq = tO;
      const db = Mx.dxf(bis, Vx.analyser(copie(dO), 'edl'));
      /* sommets du tuyau de l'oracle et pieds de coupe (Pp) au repère du DXF, avec leurs abscisses ; plages retirées en abscisses */
      const Pd = so.Pp.map(q => ({x: fx(q.x), y: fx(q.y), o: q.o})), sP = Pd.map(() => 0);
      for (let k = 1; k < Pd.length; k++) sP[k] = sP[k - 1] + Math.hypot(Pd[k].x - Pd[k - 1].x, Pd[k].y - Pd[k - 1].y);
      const ret = retires.map(l => so.plage(Vx.lignePts(l, idxC))).filter(Boolean).map(pl => [sP[pl[0]], sP[pl[1]]]);
      subst = {bis: db, O: Pd.filter(q => q.o != null), s: sP.filter((v, k) => Pd[k].o != null), ret};
      cas.st.calques++;
    }
    const xC = Mx.dxf(dC), xO = Mx.dxf(dO), Xd = Xs.map(X => ({x: fx(X.x), y: fx(X.y)}));
    if (subst && (subst.bis.ents.length !== xO.ents.length || subst.bis.ents.some((e, i) => e.type !== xO.ents[i].type))) ko('autre', 'DXF', 'rendu de l\'oracle « À supprimer » incomparable');
    const lD = ecartListes(normDxf(xO, Xd, subst, cas.st), normDxf(xC, Xd, null));
    const lC = ecartListes(Object.keys(xO.calques).sort().map(k => k + '=' + xO.calques[k]).concat(Object.keys(xO.ext).sort().map(k => k + '=' + xO.ext[k])),
      Object.keys(xC.calques).sort().map(k => k + '=' + xC.calques[k]).concat(Object.keys(xC.ext).sort().map(k => k + '=' + xC.ext[k])));
    if (lD.n || lC.n){
      const avant = ec.length;
      if (lD.manque.concat(lD.trop).some(t => /^SOLID\|/.test(t))) ko('fleche', 'DXF', 'SOLID : ' + lD.manque.filter(t => /^SOLID/.test(t)).length + ' en moins, ' + lD.trop.filter(t => /^SOLID/.test(t)).length + ' en trop');
      if (lD.trop.some(t => /^POLYLINE\|.*VEDE-RESEAU-A-PRECISER/.test(t))) ko('grise', 'DXF', 'polylignes « à préciser » en trop');
      if (ec.length === avant) ko('autre', 'DXF', (lD.n + lC.n) + ' écarts : ' + lD.manque.slice(0, 2).concat(lD.trop.slice(0, 2), lC.manque, lC.trop).join(' ¦ '));
    }
    /* INSERT du point de coupe gardé, à la couleur de son resPt (couleurPt) */
    Xs.forEach(X => {
      const ob = idxC[X.id], rgb = Vx.couleurPt(ob, anC), aci = Object.keys(Vx.RES).map(k => Vx.RES[k]).filter(r => r.rgb === rgb).map(r => r.aci)[0] || 7;
      if (!xC.ents.some(e => e.type === 'INSERT' && Math.abs(+e.c['10'] - fx(X.x)) < 1e-3 && Math.abs(+e.c['20'] - fx(X.y)) < 1e-3 && +e.c['62'] === aci)) ko('autre', 'DXF', 'INSERT du point de coupe ' + X.id + ' absent, ou d\'une autre couleur');
    });
  }
  /* réseau de chaque partie (S28) : celui du tuyau d'origine */
  const rO2 = Vx.resLigne(Vx.indexDoc(dO)[cas.id], anO);
  cas.parts.forEach(id => { const l = idxC[id]; if (!l || (mode === 'avp' && l.p.st === 'supprimer')) return; const r = Vx.resLigne(l, anC); if (r !== rO2) ko(r === 'INC' ? 'grise' : 'autre', 'resLigne', id + ' : ' + r + ' au lieu de ' + rO2); });
  return ec;
}
/* avant-projet après un retrait : partie retirée absente du plan, étiquette propre de la partie gardée (S16, S29) ; resLigne de la partie
   retirée (S28 : majorité des pièces de l'oracle sur sa plage, longueurs prises sur elle ; un drain d'infiltration, celui de l'état des lieux) */
function structure(Mx, dC, dO, cas){
  const Vx = Mx.V, ec = [], ko = det => ec.push({sorte: 'autre', sortie: 'structure', det});
  const idxC = Vx.indexDoc(dC), ret = cas.parts.filter(id => idxC[id] && idxC[id].p.st === 'supprimer'), retS = new Set(ret);
  const rel = Mx.pdf(dC, 'avp'), anC = Vx.analyser(copie(dC), 'avp'), pap = papierDe(Vx, dC, 'avp');
  if ((rel.segs || []).some(s => retS.has(s[4])) || rel.marques.some(m => retS.has(m.id)) || rel.masquees.some(q => retS.has(q.id))) ko('partie retirée présente au plan d\'avant-projet');
  /* parties présentes : une seule étiquette par chaîne de l'avant-projet (S29), celle de sa tête, avec la longueur des parties de cette
     chaîne (S14 : leur somme ; rien si l'une n'en a pas de lisible) ; hors chaîne, la sienne (l1). Ancre (S30) : milieu du plus long
     segment du tuyau d'origine sur la plage de ces parties, sans les pieds de coupe insérés (alignés) */
  const anE = Vx.analyser(copie(dO), 'edl'), so = surOracle(Vx, dO, cas.id, cas.Xs, anE, dC, cas.parts), Po = Vx.indexDoc(dO)[cas.id];
  cas.parts.filter(id => !retS.has(id) && idxC[id]).forEach(id => {
    const l = idxC[id], mk = rel.marques.find(m => m.k === 'etiq' && m.id === id), txt = Vx.texteEtiquette(l, anC), pcA = anC.partDe && anC.partDe[id];
    if (pcA && pcA.ref !== id){ if (txt) ko(id + ' : partie d\'une chaîne de l\'avant-projet avec une étiquette « ' + txt + ' »'); return; }
    if (!txt) return;
    const ids = pcA && anC.chaines && anC.chaines[id] ? anC.chaines[id].parts : [id], ls = ids.map(i => numFr(idxC[i].p.long));
    const L = ls.some(x => x == null) ? null : Math.round(ls.reduce((a, x) => a + x, 0) * 1e6) / 1e6;
    if (L != null && !l.p.etiq && txt.indexOf('L ' + frNum(L) + ' m') < 0) ko(id + ' : « ' + txt + ' » sans la longueur ' + frNum(L) + ' (' + ids.length + ' partie(s))');
    if (mk){
      const pls = ids.map(i => so.plage(Vx.lignePts(idxC[i], idxC)));
      if (pls.some(p => !p)){ ko(id + ' : plage introuvable'); return; }
      const a = Math.min.apply(null, pls.map(p => p[0])), b = Math.max.apply(null, pls.map(p => p[1]));
      const pts = so.Pp.slice(a, b + 1).filter((q, i, t) => q.o != null || i === 0 || i === t.length - 1);
      const A = Vx.ancre({id: 'ancreOracle', k: 'ln', t: 'tr', v: pts.map(q => ({x: q.x, y: q.y, a: null})), p: {res: '', st: 'existant'}}, idxC), q = pap(A.x, A.y);
      if (Math.abs(mk.A.x - q.x) > 1e-6 || Math.abs(mk.A.y - q.y) > 1e-6) ko(id + ' : ancre ' + p3(mk.A) + ' au lieu de ' + p3(q));
      if (texteMarque(rel, mk).replace(/\s+/g, ' ').indexOf(txt.replace(/\s+/g, ' ').trim()) < 0 && txt.indexOf('\n') < 0) ko(id + ' : texte imprimé « ' + texteMarque(rel, mk) + ' »');
      cas.st.etiqAvp++;
    }
  });
  /* réseau d'une partie retirée, absente de l'analyse de l'avant-projet */
  ret.forEach(id => {
    const l = idxC[id], pl = so.plage(Vx.lignePts(l, idxC)); if (!pl){ ko('plage de ' + id + ' introuvable'); return; }
    const att = Vx.drainDe(l) === 'infiltration' ? Vx.resLigne(Po, anE) : majorite(so.pieces.map(pc => ({q: pc.q, a: Math.max(pc.a, pl[0]), b: Math.min(pc.b, pl[1])})).filter(c => c.a < c.b), so.Pp, anE, Vx);
    const r = Vx.resLigne(l, anC); if (att != null && r !== att) ko('resLigne(' + id + ') = ' + r + ' au lieu de ' + att); else cas.st.resRetires++;
  });
  return ec;
}

/* ---------- croquis tirés ---------- */
const LIEUX = ['milieu', 'libre', 'plus', 'ouvrage', 'noeud', 'passage', 'troisieme', 'recoupe', 'recoupeN'];
const OUVRAGES = ['regard', 'boite', 'fosse', 'te', 'regard_pub', 'clapet', 'pr', 'puisard', 'test'];
const st = {croquis: 0, cas: 0, sautes: 0, refus: 0, comparaisons: 0, avp: 0, structures: 0, ecarts: 0, exceptions: 0, cotes: [0, 0, 0], drains: {collecte: 0, infiltration: 0},
  presumes: 0, hachures: 0, calques: 0, caches: 0, etiqAvp: 0, resRetires: 0, recoupes: 0, troisiemes: 0, contre: 0, contreExceptions: 0,
  office: 0, officeAvp: 0, ecartsOffice: 0, auX: 0};
const parLieu = {}, ex = {}, note = (k, t) => { (ex[k] = ex[k] || []); if (bavard || ex[k].length < 3) ex[k].push(t); };
/* empreinte du dernier cas coupé par traiter (graines fixes ; M5 de la relecture de la reprise) : lieu, côtés, tuyau d'origine (id, réseau,
   statut, drain, sommets) et points de coupe, nombres arrondis à 1e-6 ; null tant que rien n'est coupé */
let dernier = null;
const empreinte = s => Math.floor(hache(s) * 4294967296).toString(36);
const contre = {fleche: 0, grise: 0, etiquette: 0, pointCoupe: 0, masquees: 0, autre: 0, cas: 0, casEcart: 0};
function segMilieu(d, l, r){
  const P = V.lignePts(l, V.indexDoc(d)), segs = [];
  for (let i = 1; i < P.length; i++) if (Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y) >= .05) segs.push(i);
  if (!segs.length) return null;
  const i = segs[Math.floor(r * segs.length) % segs.length], t = .3 + .4 * ((r * 13) % 1);
  return {i, x: P[i - 1].x + t * (P[i].x - P[i - 1].x), y: P[i - 1].y + t * (P[i].y - P[i - 1].y)};
}
const libres = l => l.v.map((q, i) => i).filter(i => i > 0 && i < l.v.length - 1 && !l.v[i].a);
/* étiquettes et bulles placées à la main (avant la coupe), quelques étiquettes masquées ; celles d'un point de coupe existant restent
   masquées */
function poser(d0, g, j, garder){
  d0.el.forEach(e => {
    if (e.k === 'tx' || garder.has(e.id)) return;
    const h = hache(e.id + '|' + g + '|' + j);
    e.lab = h < .15 ? {off: true} : {dx: Math.round((hache(e.id + 'x' + g) - .5) * 60) / 10, dy: Math.round((hache(e.id + 'y' + j) - .5) * 60) / 10};
  });
  ['edl', 'avp'].forEach(mode => {
    V.anomaliesDoc(copie(d0), V.analyser(copie(d0), mode)).forEach(a => {
      if (!a.num || !a.objId) return;
      const b = {dx: Math.round((hache(a.cle + 'bx') - .5) * 80) / 10, dy: Math.round((hache(a.cle + 'by') - .5) * 80) / 10}, m = (d0.anomManu || []).find(q => q.id === a.cle);
      if (m){ if (!m.bulle) m.bulle = b; } else if (!(d0.decisions[a.cle] && d0.decisions[a.cle].bulle)) d0.decisions[a.cle] = Object.assign({}, d0.decisions[a.cle] || {}, {bulle: b});
    });
  });
}
/* le même dossier, étiquettes non masquées et bulles posées d'office, sur les deux plans (C1 de la relecture) */
function dOffice(d){
  const o = copie(d);
  o.el.forEach(e => { if (e.k !== 'tx' && !(e.lab && e.lab.off)) e.lab = null; });
  (o.anomManu || []).forEach(m => { delete m.bulle; });
  Object.keys(o.decisions || {}).forEach(k => { delete o.decisions[k].bulle; });
  if (o.plans && o.plans.avp){ if (o.plans.avp.lab) o.plans.avp.lab = {}; if (o.plans.avp.bulle) o.plans.avp.bulle = {}; }
  return o;
}
/* rend {d0, id, o, lieu, suite} ou null (coupe.js, sans les lieux zone, tenu et pres) */
function preparer(d, lieu, g, j, cote){
  const d0 = copie(d), r = tirage(g, j);
  d0.anomManu = [{id: 'm1', objId: null, reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'}];
  d0.decisions = {'cle:fictive': {st: 'ecartee'}}; d0.plans = {avp: {lab: {}}};
  const cands = d0.el.filter(e => e.k === 'ln' && e.t === 'tr' && e.v.length >= 2 && e.p.st !== 'projet' && e.p.st !== 'supprimer');
  if (!cands.length) return null;
  const drains = cands.filter(l => V.drainDe(l)), pref = (g + j) % 4 === 0 && drains.length ? drains : cands, P = pref[Math.floor(r * pref.length)];
  if ((g + j) % 7 === 3) P.p.st = 'presume';
  const tl = tirage(g, j, 3); if (tl < .5) P.p.long = frNum(Math.round(5 + tirage(g, j, 4) * 4000) / 100); else if (tl < .6) P.p.long = 'env. 12';
  d0.anomManu[0].objId = P.id; d0.plans.avp.lab[P.id] = {dx: 1, dy: -1};
  const cas = {d0, id: P.id, lieu, o: null, suite: null, garder: new Set()};
  const m = segMilieu(d0, P, tirage(g, j, 1)), ins = (a, x) => { P.v.splice(m.i, 0, {x: m.x, y: m.y, a}); if (x) d0.el.push(x); return m.i; };
  if (!m) return null;
  switch (lieu){
    case 'milieu': case 'recoupe': case 'recoupeN': {
      const P2 = V.lignePts(P, V.indexDoc(d0)), a = P2[m.i - 1], b = P2[m.i], L = Math.hypot(b.x - a.x, b.y - a.y), e = j % 2 ? .03 : 0;
      cas.o = {seg: {x: m.x - e * (b.y - a.y) / L, y: m.y + e * (b.x - a.x) / L}, cote: lieu === 'recoupeN' ? 0 : cote};
      if (lieu !== 'milieu') cas.suite = lieu; break;
    }
    case 'libre': { const ks = libres(P); cas.o = {som: ks.length ? ks[Math.floor(r * ks.length)] : ins(null), cote}; break; }
    case 'plus': cas.o = {som: ins(null), cote}; break;
    /* troisième tracé : coupe sur un sommet (libre, sinon « + point »), sans ins ; l'oracle y a un raccord de même id */
    case 'troisieme': { const ks = libres(P); cas.o = {som: ks.length ? ks[Math.floor(r * ks.length)] : ins(null), cote}; cas.suite = 'troisieme'; break; }
    case 'ouvrage': {
      const t = OUVRAGES[(g + j) % OUVRAGES.length], p = Object.assign(V.defautsPt(t), {st: 'existant'}); if (t === 'boite') p.res = g % 2 ? 'EU' : '';
      cas.o = {som: ins('Rc', {id: 'Rc', k: 'pt', t, x: m.x, y: m.y, p, lab: {off: true}}), cote}; cas.garder.add('Rc'); break;
    }
    case 'noeud': case 'passage': {
      const main = lieu === 'passage' && (g + j) % 2 === 1;
      cas.o = {som: ins('Jc', {id: 'Jc', k: 'pt', t: 'jonction', x: m.x, y: m.y, p: V.defautsPt('jonction'), lab: {off: true}, auto: !main}), cote}; cas.garder.add('Jc');
      /* m239 : Jc posé à la main sur le passage du tuyau est gris ; coupé, il prend la couleur du tuyau (« Couleur du tuyau », m187) : un second,
         libre, au même endroit, garde des deux côtés la ligne « Réseau non déterminé » de la légende (drain.js, d25 T1, voit Jc seul) */
      if (main) d0.el.push(Object.assign(copie(d0.el[d0.el.length - 1]), {id: 'Gc'}));
      if (!main) d0.el.push({id: 'Bc', k: 'ln', t: 'tr', v: [{x: m.x, y: m.y, a: 'Jc'}, {x: m.x + 1.3, y: m.y - .9, a: null}],
        p: {res: g % 3 === 1 ? 'EP' : '', st: lieu === 'noeud' ? 'existant' : 'projet', sens: 0, obs: ''}, lab: {off: true}});
      break;
    }
  }
  return cas;
}
/* compare un cas avec un moteur ; rend les écarts */
function casComplet(Mx, cas, dc, dO, avp, retrait){
  let ec = comparer(Mx, dc, dO, 'edl', cas);
  if (avp) ec = ec.concat(retrait ? structure(Mx, dc, dO, cas) : comparer(Mx, dc, dO, 'avp', cas));
  return ec;
}
function traiter(d, g, j, avp){
  const lieu = LIEUX[Math.floor(tirage(g, j, 5) * LIEUX.length)], cote = Math.floor(tirage(g, j, 6) * 3), cote2 = Math.floor(tirage(g, j, 7) * 3);
  const cas = preparer(d, lieu, g, j, cote);
  if (!cas){ st.sautes++; return; }
  poser(cas.d0, g, j, cas.garder);
  const dc = copie(cas.d0), dO = copie(cas.d0), r1 = V.couper(dc, cas.id, cas.o);
  if (!r1 || !r1.ok){ st.refus++; return; }
  const Xs = [r1.raccord], parts = [r1.garde.id, r1.neuve.id];
  if (cas.suite === 'troisieme'){
    /* troisième tracé tiré du point de coupe ; l'oracle a un raccord de même id, sur le sommet du tuyau d'origine */
    const X = r1.raccord, T3 = {id: 'T3c', k: 'ln', t: 'tr', v: [{x: X.x, y: X.y, a: X.id}, {x: X.x + .9, y: X.y + 1.1, a: null}],
      p: {res: '', st: (g + j) % 2 ? 'existant' : 'projet', sens: 0, obs: ''}, lab: {dx: 1.2, dy: .8}};
    dc.el.push(T3); dO.el.push({id: X.id, k: 'pt', t: 'jonction', x: X.x, y: X.y, p: copie(X.p), lab: {off: true}, auto: true}, copie(T3));
    const Po = V.indexDoc(dO)[cas.id], kv = Po.v.findIndex(q => Math.hypot(q.x - X.x, q.y - X.y) < 1e-9 && !q.a);
    if (kv < 0){ st.sautes++; return; }
    Po.v[kv].a = X.id; st.troisiemes++;
  }
  if (cas.suite === 'recoupe' || cas.suite === 'recoupeN'){
    const Q = cas.suite === 'recoupe' ? r1.garde : r1.neuve, m2 = segMilieu(dc, Q, tirage(g, j, 2));
    if (m2 && Q.p.st !== 'supprimer'){ const r2 = V.couper(dc, Q.id, {seg: {x: m2.x, y: m2.y}, cote: cote2}); if (r2 && r2.ok){ Xs.push(r2.raccord); parts.push(r2.neuve.id); st.recoupes++; } }
  }
  st.cas++; st.cotes[cas.o.cote]++; const pl = parLieu[cas.lieu] = parLieu[cas.lieu] || {cas: 0, ecarts: 0}; pl.cas++;
  const P0 = V.indexDoc(cas.d0)[cas.id], dr = V.drainDe(P0); if (dr) st.drains[dr]++; if (P0.p.st === 'presume') st.presumes++;
  dernier = [cas.lieu, cas.o.cote, Xs.length > 1 ? cote2 : '-', cas.id, P0.p.res || '-', P0.p.st || '-', dr || '-',
    V.lignePts(P0, V.indexDoc(cas.d0)).map(q => r6(q.x) + ',' + r6(q.y)).join(' '), Xs.map(X => r6(X.x) + ',' + r6(X.y)).join(' ')].join('|');
  const retrait = parts.some(id => V.indexDoc(dc)[id].p.st === 'supprimer'), c = {id: cas.id, Xs, parts, st};
  const lieuDe = 'graine ' + g + '/' + j + ' ' + cas.lieu + ' côté ' + cas.o.cote + (Xs.length > 1 ? ' puis ' + cote2 : '') + ' ';
  let ec;
  try { ec = casComplet(M, c, dc, dO, avp, retrait); st.comparaisons++; if (avp){ if (retrait) st.structures++; else st.avp++; } }
  catch (e){ st.exceptions++; note('exception', lieuDe + e.message + ' ' + (e.stack || '').split('\n')[1]); return; }
  if (ec.length){ st.ecarts++; pl.ecarts++; note('écart avec l\'oracle', lieuDe + ec.slice(0, bavard ? ec.length : 3).map(q => q.sortie + ' (' + q.sorte + ') : ' + q.det).join(' ; ')); }
  /* passage d'office (C1 de la relecture) : les mêmes dossiers, étiquettes non masquées et bulles posées d'office des deux côtés ; plan PDF
     seulement (l'écran et le DXF montrent le point de coupe, dont la boîte y est un obstacle) */
  try {
    const co = {id: cas.id, Xs, parts, st: {hachures: 0, calques: 0, caches: 0, etiqAvp: 0, resRetires: 0}}, oc = dOffice(dc), oO = dOffice(dO);
    let eo = comparer(M, oc, oO, 'edl', co, true);
    if (avp && !retrait){ eo = eo.concat(comparer(M, oc, oO, 'avp', co, true)); st.officeAvp++; }
    st.office++;
    if (eo.length){ st.ecartsOffice++; note('écart d\'office', lieuDe + eo.slice(0, bavard ? eo.length : 2).map(q => q.sortie + ' (' + q.sorte + ') : ' + q.det).join(' ; ')); }
  } catch (e){ st.exceptions++; note('exception (office)', lieuDe + e.message + ' ' + (e.stack || '').split('\n')[1]); }
  /* --contre : rendu par la version d'avant ; écarts comptés par sorte */
  if (Mc){
    const cc = {id: cas.id, Xs, parts, st: {hachures: 0, calques: 0, caches: 0, etiqAvp: 0, resRetires: 0}};
    try {
      const e2 = casComplet(Mc, cc, dc, dO, avp, retrait); contre.cas++;
      if (e2.length){ contre.casEcart++; const vu = new Set(e2.map(q => q.sorte)); vu.forEach(s => { contre[s]++; if (bavard) note('contre ' + s, lieuDe + e2.filter(q => q.sorte === s)[0].det); }); }
    } catch (e){ st.contreExceptions++; note('exception (--contre)', lieuDe + e.message); }
  }
}

/* ---------- cas construits ---------- */
const P = (id, res, st0, v, props) => [id, 'tr', res, st0 || '', v, 0, props];
/* rendu d'un cas construit, comparé à l'oracle (aucun écart) */
function sansEcart(dc, dO, r, modes, titre, seulPdf){
  const c = {id: r.garde.id, Xs: [r.raccord], parts: [r.garde.id, r.neuve.id], st: {hachures: 0, calques: 0, caches: 0, etiqAvp: 0, resRetires: 0}};
  let ec = []; modes.forEach(mode => { ec = ec.concat(comparer(M, dc, dO, mode, c, seulPdf)); });
  R.ok(!ec.length, titre + (ec.length ? ' : ' + ec.slice(0, 3).map(q => q.sortie + ' (' + q.sorte + ') ' + q.det).join(' ; ') : ''));
  return c;
}
/* un cas construit : une exception (fonction absente d'une autre version, --app=<dossier>) compte pour un échec, sans arrêter les autres */
function bloc(nom, f){ try { f(); } catch (e){ R.ok(false, nom + ' : exception du test : ' + e.message); } }
/* (a) tuyau sans réseau EU/MIX/MIX (S28, S29, S33) */
bloc('(a)', function(){
  const base = () => {
    /* WC → boîte EU → jonction (une descente y arrive) → boîte EP : la 1re pièce ne mène qu'à la boîte EU, les deux autres à la boîte EU et
       à la boîte EP (« Plusieurs réseaux atteints ») */
    const d = doc({o: [['W', 'wc', 0, 0], ['R', 'boite', 6, 0, {res: 'EU'}], ['J', 'jonction', 12, 0], ['BP', 'boite', 18, 0, {res: 'EP'}], ['D2', 'descente', 12, 3]],
      l: [P('P', '', '', ['W', 'R', 'J', 'BP'], {long: '18'}), P('T2', '', '', ['D2', 'J'])]});
    d.el.forEach(e => { if (e.t === 'jonction'){ e.p = V.defautsPt('jonction'); e.auto = true; } });
    d.el.find(e => e.id === 'P').lab = {dx: 0, dy: 2}; return d;
  };
  const d0 = base(), an0 = V.analyser(copie(d0), 'edl'), pcs = an0.pieces.filter(q => q.l.id === 'P').map(q => V.resMorceau(q, an0)).join('/');
  R.ok(pcs === 'EU/MIX/MIX' && V.resLigne(d0.el.find(e => e.id === 'P'), an0) === 'MIX', '(a) cas construit : pièces ' + pcs + ', tuyau MIX');
  [0, 1].forEach(cote => {
    const dc = base(), r = V.couper(dc, 'P', {seg: {x: 3, y: 0}, cote});
    sansEcart(dc, d0, r, ['edl', 'avp'].slice(0, cote ? 1 : 2), '(a) côté ' + cote + ' : écran, PDF, DXF et réseaux comme l\'oracle');
    const an = V.analyser(copie(dc), 'edl'), Gd = V.indexDoc(dc).P, Nn = V.indexDoc(dc)[r.neuve.id], rel = M.pdf(dc, 'edl');
    const leg = rel.pages.map(pg => pg.ordres.filter(o => o.m === 'text').map(o => (o.lignes || []).map(l => l.t).join(' ')).join('\n')).join('\n');
    if (cote === 0) R.ok(V.texteEtiquette(Gd, an).indexOf('L 18 m') >= 0 && V.texteEtiquette(Nn, an) === '' && /Canalisation EU/.test(leg) && /Plusieurs r/.test(leg),
      '(a) côté 0 : la tête porte « L 18 m », l\'autre partie rien ; légende : « Plusieurs réseaux atteints » et « Canalisation EU » (S29, S33 ; m233, une ligne par couleur dessinée)');
    else R.ok(V.resLigne(Nn, an) === 'MIX' && V.resLigne(Gd, an) === 'MIX' && r.neuve.p.st === 'supprimer', '(a) côté 1 : la partie retirée (pièce EU seule) est MIX, comme sa référence (S28)');
  });
});
/* (b) statuts échangés sur l'avant-projet (S29) : la partie présente porte l'étiquette de la référence retirée */
bloc('(b)', function(){
  const base = (trois) => {
    const d = doc({o: [['S', 'wc', 0, 15], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P('P', '', '', ['S', [0, 10], [0, 5], 'E'], {long: '15'})]});
    d.el.find(e => e.id === 'P').lab = {dx: 2, dy: 1}; d.plans = {avp: {lab: {}}};
    const r = V.couper(d, 'P', {som: 1, cote: 1}); let r2 = null;
    if (trois) r2 = V.couper(d, 'P', {som: 1, cote: 0});
    /* statuts échangés : la référence « À supprimer », les autres parties existantes */
    d.el.find(e => e.id === 'P').p.st = 'supprimer'; d.el.forEach(e => { if (e.k === 'ln' && e.id !== 'P') e.p.st = 'existant'; });
    return {d, r, r2};
  };
  /* oracle : la même partie, tuyau ordinaire (sans marque), avec l'étiquette de la référence (p.etiq, lab) */
  /* au plan d'avant-projet, la place propre de la partie (plans.avp) ; sinon, au plan comme à l'écran (M2 de la relecture), la sienne si
     elle n'est pas masquée, sinon celle de la référence */
  const oracleB = (d, id) => {
    const o = copie(d), ix = V.indexDoc(o), Gd = ix.P, Nn = ix[id];
    o.el.forEach(e => { delete e.coupe; delete e.ins; delete e.coupeDe; });
    if (Gd.p.etiq) Nn.p.etiq = Gd.p.etiq; if (Nn.lab && Nn.lab.off) Nn.lab = copie(Gd.lab);
    return o;
  };
  const etiq = (rel, id) => { const mk = rel.marques.find(m => m.k === 'etiq' && m.id === id); return mk ? JSON.stringify([r3(mk.cx), r3(mk.cy), p3(mk.A), texteMarque(rel, mk)]) : null; };
  [['texte de la référence', true, false, false], ['texte calculé avec sa longueur', false, false, false], ['place propre de la partie', false, true, false], ['étiquette propre de la partie', false, false, true]].forEach(([nom, perso, propre, lab]) => {
    const {d, r} = base(false), Nid = r.neuve.id, ix = V.indexDoc(d);
    if (perso) ix.P.p.etiq = 'Texte fictif';
    if (propre) d.plans.avp.lab[Nid] = {dx: -2, dy: 1.5};
    if (lab) ix[Nid].lab = {dx: -1.5, dy: -2};
    const an = V.analyser(copie(d), 'avp'), txt = V.texteEtiquette(ix[Nid], an), o = oracleB(d, Nid), oE = o, ao = V.analyser(copie(o), 'avp');
    const attendu = perso ? 'Texte fictif' : V.texteEtiquette(V.indexDoc(o)[Nid], ao);
    const relC = M.pdf(d, 'avp'), relO = M.pdf(o, 'avp'), zC = M.ecran(d, 'avp', true).zones.find(z => z.type === 'etiq' && z.id === Nid), zO = M.ecran(oE, 'avp', true).zones.find(z => z.type === 'etiq' && z.id === Nid);
    R.ok(txt === attendu && (perso || txt.indexOf('L ' + ix[Nid].p.long + ' m') >= 0) && etiq(relC, Nid) != null && etiq(relC, Nid) === etiq(relO, Nid)
      && !relC.marques.some(m => m.id === 'P') && JSON.stringify(zC && zC.b) === JSON.stringify(zO && zO.b) && !!zC,
      '(b) statuts échangés, ' + nom + ' : « ' + txt + ' », au plan d\'avant-projet et à l\'écran comme un tuyau qui porterait l\'étiquette de la référence'
      + (etiq(relC, Nid) === etiq(relO, Nid) ? '' : ' (' + etiq(relC, Nid) + ' / ' + etiq(relO, Nid) + ')'));
    /* M2 : l'étiquette propre de la partie, posée et non masquée, est celle que le plan imprime, comme l'écran la montre */
    if (lab){
      const mk = relC.marques.find(m => m.k === 'etiq' && m.id === Nid), mm = V.echellePlan(copie(d), 'avp') / 1000;
      R.ok(!!mk && Math.abs((mk.cx - mk.A.x) * mm + 1.5) < 1e-6 && Math.abs((mk.A.y - mk.cy) * mm + 2) < 1e-6,
        '(b) statuts échangés, étiquette propre de la partie : imprimée à sa place (-1,5 ; -2), celle de l\'écran (M2)' + (mk ? ' (' + ((mk.cx - mk.A.x) * mm).toFixed(3) + ' ; ' + ((mk.A.y - mk.cy) * mm).toFixed(3) + ')' : ''));
    }
  });
  /* trois parties, la référence au milieu retirée : la première partie présente de la chaîne (an.ref.chaines[ref].parts) porte l'étiquette de
     la référence (son texte personnalisé) ; l'autre, séparée d'elle sur l'avant-projet, garde la sienne (texte calculé avec sa longueur) [p] */
  const {d} = base(true), ix = V.indexDoc(d); ix.P.p.etiq = 'Texte fictif';
  const an = V.analyser(copie(d), 'avp'), ch = an.ref && an.ref.chaines && an.ref.chaines.P;
  const pres = ch ? ch.parts.filter(id => an.lignes[id]) : [], txts = pres.map(id => V.texteEtiquette(ix[id], an));
  R.ok(ch && ch.parts.length === 3 && pres.length === 2 && txts[0] === 'Texte fictif' && txts[1] !== 'Texte fictif' && txts[1].indexOf('L ' + ix[pres[1]].p.long + ' m') >= 0,
    '(b) trois parties, référence retirée : la première partie présente (' + pres[0] + ') porte l\'étiquette de la référence, l\'autre la sienne (' + JSON.stringify(txts) + ')');
});
/* (c) ancre de l'étiquette de la tête (S30) : tuyau droit coupé sur un regard, sur un « + point », au pied d'un segment */
bloc('(c)', function(){
  const essai = (nom, d, o, A) => {
    const dO = copie(d), r = V.couper(d, 'P', o), an = V.analyser(copie(d), 'edl'), a = V.ancreDe(V.indexDoc(d).P, V.indexDoc(d), an);
    const rel = M.pdf(d, 'edl'), mk = rel.marques.find(m => m.k === 'etiq' && m.id === 'P'), q = papierDe(V, dO, 'edl')(A[0], A[1]);
    R.ok(r && r.ok && Math.abs(a.x - A[0]) < 1e-9 && Math.abs(a.y - A[1]) < 1e-9 && mk && Math.abs(mk.A.x - q.x) < 1e-6 && Math.abs(mk.A.y - q.y) < 1e-6,
      '(c) ' + nom + ' : ancre de la tête en (' + A.join(', ') + '), à l\'écran et au plan (' + (a ? p3(a) : '?') + ')');
    sansEcart(d, dO, r, ['edl'], '(c) ' + nom + ' : rendu comme l\'oracle');
  };
  const droit = (pts) => { const d = doc({o: [['S', 'wc', 0, 12], ['Rg', 'regard', 0, 8], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P('P', '', '', pts, {long: '12'})]}); d.el.find(e => e.id === 'P').lab = {dx: 2, dy: 0}; return d; };
  essai('coupe sur un regard', droit(['S', 'Rg', 'E']), {som: 1, cote: 0}, [0, 4]);
  const dP = droit(['S', 'E']); dP.el = dP.el.filter(e => e.id !== 'Rg'); dP.el.find(e => e.id === 'P').v.splice(1, 0, {x: 0, y: 3, a: null});
  essai('« + point » en (0, 3) puis coupe sur ce sommet', dP, {som: 1, cote: 1}, [0, 7.5]);
  const dF = droit(['S', 'E']); dF.el = dF.el.filter(e => e.id !== 'Rg');
  essai('coupe au pied en (0, 3)', dF, {seg: {x: .02, y: 3}, cote: 2}, [0, 6]);
});
/* (d) point de coupe sur les plans (S47) ; emprisePlan, pointsPlan, obstaclesPlan (S48) */
bloc('(d)', function(){
  const base = () => { const d = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P('P', '', '', ['S', 'E'], {long: '10'})]}); d.el.find(e => e.id === 'P').lab = {dx: 2, dy: 0}; return d; };
  const vu = (d, mode, id) => M.pdf(d, mode).marques.some(m => m.k === 'symb' && m.id === id);
  const caches = (d, mode) => { const an = V.analyser(copie(d), mode), porte = {}; V.anomaliesDoc(copie(d), an).forEach(a => { if (a.objId) porte[a.objId] = true; }); return V.raccordsCaches(copie(d), mode, porte); };
  /* « Couper seulement » */
  const d1 = base(), o1 = copie(d1), r1 = V.couper(d1, 'P', {seg: {x: 0, y: 4}, cote: 0}), X1 = r1.raccord.id;
  R.ok(!vu(d1, 'edl', X1) && !vu(d1, 'avp', X1) && caches(d1, 'edl')[X1] && caches(d1, 'avp')[X1], '(d) « Couper seulement » : point de coupe caché sur les deux plans');
  const E = 200, ix1 = V.indexDoc(d1), an1 = V.analyser(copie(d1), 'edl'), ob = V.obstaclesPlan(copie(d1), an1, E, ix1, null, 'edl'), m = E / 1000, rj = V.rayonSymbole('jonction') * m;
  const boiteX = b => Math.abs((b[0] + b[2]) / 2 - r1.raccord.x) < 1e-9 && Math.abs((b[1] + b[3]) / 2 - r1.raccord.y) < 1e-9 && Math.abs(b[2] - b[0] - 2 * rj) < 1e-9;
  const pp = V.pointsPlan(copie(d1), 'edl'), ppO = V.pointsPlan(copie(o1), 'edl');
  R.ok(!ob.boites.some(boiteX) && JSON.stringify(V.emprisePlan(copie(d1), null, 'edl')) === JSON.stringify(V.emprisePlan(copie(o1), null, 'edl'))
    && !pp.l.some(q => q.masque && Math.abs(q.x) < 1e-9 && Math.abs(q.y - 4) < 1e-9) && pp.l.filter(q => q.masque).length === ppO.l.filter(q => q.masque).length,
    '(d) point de coupe caché : ni obstacle (obstaclesPlan), ni point masqué (pointsPlan) ; emprise de l\'oracle (emprisePlan)');
  sansEcart(d1, o1, r1, ['edl', 'avp'], '(d) « Couper seulement » : rendu comme l\'oracle');
  /* retrait puis tuyau projeté depuis le point de coupe */
  const d2 = base(), r2 = V.couper(d2, 'P', {seg: {x: 0, y: 4}, cote: 1}), X2 = r2.raccord;
  R.ok(!vu(d2, 'edl', X2.id) && !vu(d2, 'avp', X2.id), '(d) retrait : point de coupe caché sur les deux plans');
  d2.el.push({id: 'Tp', k: 'ln', t: 'tr', v: [{x: X2.x, y: X2.y, a: X2.id}, {x: 3, y: 4, a: null}], p: {res: '', st: 'projet', sens: 0, obs: ''}, lab: {off: true}});
  R.ok(!vu(d2, 'edl', X2.id) && vu(d2, 'avp', X2.id), '(d) retrait puis tuyau projeté depuis le point de coupe : caché à l\'état des lieux, visible sur l\'avant-projet');
  /* troisième tracé existant */
  const d3 = base(), r3b = V.couper(d3, 'P', {seg: {x: 0, y: 4}, cote: 0}), X3 = r3b.raccord;
  d3.el.push({id: 'T3', k: 'ln', t: 'tr', v: [{x: X3.x, y: X3.y, a: X3.id}, {x: 3, y: 4, a: null}], p: {res: '', st: 'existant', sens: 0, obs: ''}, lab: {off: true}});
  R.ok(vu(d3, 'edl', X3.id) && vu(d3, 'avp', X3.id), '(d) troisième tracé existant : point de coupe visible sur les deux plans');
  /* anomalie sur le point de coupe : visible, avec sa bulle ; au plan PDF (raccords cachés de pdfPlan, avec les anomalies), sa boîte est un
     obstacle (M3 de la relecture) ; sans eux (« Replacer » de l'aperçu), elle n'en est pas un [p] */
  const d4 = base(), r4 = V.couper(d4, 'P', {seg: {x: 0, y: 4}, cote: 0}), X4 = r4.raccord;
  d4.anomManu = [{id: 'm9', objId: X4.id, reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue', bulle: {dx: 2, dy: 2}}];
  const rel4 = M.pdf(d4, 'edl'), an4 = V.analyser(copie(d4), 'edl'), ob4 = V.obstaclesPlan(copie(d4), an4, E, V.indexDoc(d4), null, 'edl');
  R.ok(rel4.marques.some(q => q.k === 'symb' && q.id === X4.id) && rel4.marques.some(q => q.k === 'bulle' && q.id === X4.id) && !caches(d4, 'edl')[X4.id],
    '(d) anomalie sur le point de coupe : visible, avec sa bulle');
  const bX4 = b => Math.abs((b[0] + b[2]) / 2 - X4.x) < 1e-9 && Math.abs((b[1] + b[3]) / 2 - X4.y) < 1e-9 && Math.abs(b[2] - b[0] - 2 * rj) < 1e-9;
  const ob4c = V.obstaclesPlan(copie(d4), an4, E, V.indexDoc(d4), null, 'edl', caches(d4, 'edl'));
  R.ok(ob4c.boites.some(bX4) && !ob4.boites.some(bX4),
    '(d) anomalie sur le point de coupe : sa boîte est un obstacle avec les raccords cachés du plan (pdfPlan) ; sans eux (« Replacer »), non [p]');
  /* la bulle d'office de cette anomalie s'écarte de la boîte du point de coupe au plan PDF */
  const d4o = copie(d4); delete d4o.anomManu[0].bulle;
  const an4o = V.analyser(copie(d4o), 'edl'), l4 = V.anomaliesDoc(copie(d4o), an4o), E4 = V.echellePlan(copie(d4o), 'edl'), m4 = E4 / 1000, ix4 = V.indexDoc(d4o);
  const avec4 = V.placerBulles(copie(d4o), an4o, l4, E4, ix4, 'edl', caches(d4o, 'edl')).m9, sans4 = V.placerBulles(copie(d4o), an4o, l4, E4, ix4, 'edl', null).m9;
  const mk4 = M.pdf(d4o, 'edl').marques.find(q => q.k === 'bulle' && q.cle === 'm9');
  R.ok(!!mk4 && !!avec4 && !!sans4 && JSON.stringify(avec4) !== JSON.stringify(sans4) && Math.abs((mk4.cx - mk4.A.x) * m4 - avec4.dx) < 1e-6 && Math.abs((mk4.A.y - mk4.cy) * m4 - avec4.dy) < 1e-6,
    '(d) anomalie sur le point de coupe : sa bulle d\'office est posée au plan PDF en tenant compte de la boîte du point (M3)'
    + (mk4 && avec4 ? ' (' + r3((mk4.cx - mk4.A.x) * m4) + ', ' + r3((mk4.A.y - mk4.cy) * m4) + ' mm ; attendu ' + r3(avec4.dx) + ', ' + r3(avec4.dy)
      + (sans4 ? ' ; sans les raccords cachés ' + r3(sans4.dx) + ', ' + r3(sans4.dy) + ', qui doit différer' : '') + ')' : ''));
  /* ouvrage apparié : un regard pris comme point de coupe reste visible */
  const d5 = doc({o: [['S', 'wc', 0, 10], ['Rg', 'regard', 0, 4], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P('P', '', '', ['S', 'Rg', 'E'], {long: '10'})]}), o5 = copie(d5), r5 = V.couper(d5, 'P', {som: 1, cote: 0});
  R.ok(r5.raccord.id === 'Rg' && vu(d5, 'edl', 'Rg') && vu(d5, 'avp', 'Rg') && V.obstaclesPlan(copie(d5), V.analyser(copie(d5), 'edl'), E, V.indexDoc(d5), null, 'edl').boites.some(b => Math.abs((b[0] + b[2]) / 2) < 1e-9 && Math.abs((b[1] + b[3]) / 2 - 4) < 1e-9),
    '(d) ouvrage apparié : visible sur les deux plans, et obstacle');
  sansEcart(d5, o5, r5, ['edl', 'avp'], '(d) ouvrage apparié : rendu comme l\'oracle');
});
/* (e) placement d'office (C1 de la relecture ; S3, S30, S48) : un tuyau coupé compte une fois parmi les obstacles, par le tracé virtuel de
   sa tête ; un point de coupe qui tient un autre tracé garde sa boîte, comme le même raccord sans coupe ; une étiquette d'office dont
   l'ancre sort du cadre se pose le long du morceau visible du tuyau d'avant la coupe (M1 de la relecture de la reprise) */
bloc('(e)', function(){
  /* tuyau EU vertical, boîtes B1 et B2 de part et d'autre, leurs étiquettes posées à la main à 0,25 m du tuyau : elles bouchent les places
     non axiales du premier anneau de la bulle d'office du tuyau (anomalie m1), qui se pose alors contre le segment coupé */
  const taille = (t, h) => { const L = String(t).split('\n'); let w = 0; L.forEach(l => { w = Math.max(w, l.length); }); return {w: Math.max(1, w) * h * .56 + h * .3, h: L.length * h * 1.22 + h * .2}; };
  const base = () => {
    const d = doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}], ['B1', 'boite', 3, 5, {res: 'EU'}], ['B2', 'boite', -3, 5, {res: 'EU'}]], l: [P('P', 'EU', '', ['S', 'E'])]});
    d.echelle = 100; d.anomManu = [{id: 'm1', objId: 'P', reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'}];
    const an = V.analyser(copie(d), 'edl'), ix = V.indexDoc(d);
    ['B1', 'B2'].forEach(id => { const e = ix[id], b = taille(V.texteEtiquette(e, an), 2.1 * .1), sg = Math.sign(e.x); e.lab = {dx: sg * (.25 + b.w / 2) - e.x, dy: 0}; });
    return d;
  };
  const bulles = rel => JSON.stringify(rel.marques.filter(m => m.k === 'bulle').map(m => m.cle + '@' + r3(m.cx) + ',' + r3(m.cy) + ' ' + m.statut));
  const d0 = base(), b0 = bulles(M.pdf(d0, 'edl'));
  [0, 1, 2].forEach(cote => {
    const dc = base(), r = V.couper(dc, 'P', {seg: {x: 0, y: 5.3}, cote}), bc = bulles(M.pdf(dc, 'edl'));
    R.ok(r.ok && / office"/.test(b0) && bc === b0, '(e) côté ' + cote + ' : bulle d\'office du tuyau coupé à sa place d\'avant la coupe, au plan de l\'état des lieux (' + b0 + (bc === b0 ? '' : ' / ' + bc) + ')');
    sansEcart(dc, d0, r, cote ? ['edl'] : ['edl', 'avp'], '(e) côté ' + cote + ' : étiquettes et bulles d\'office, plan PDF comme l\'oracle', true);
  });
  /* raccord de passage posé d'office Jc, d'où part un branchement projeté (absent de l'état des lieux) : coupé sur Jc, il garde sa boîte
     d'obstacle (S48 : la même que sans coupe) ; les segments du tuyau ne changent pas */
  const jonc = (id, x, y) => ({id, k: 'pt', t: 'jonction', x, y, p: V.defautsPt('jonction'), lab: {off: true}, auto: true});
  const seul = () => doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P('P', 'EU', '', ['S', 'E'])]});
  const proj = (id, a, x, y) => ({id, k: 'ln', t: 'tr', v: [{x, y, a}, {x: 1.3, y: 4.4, a: null}], p: {res: 'EU', st: 'projet', sens: 0, obs: ''}, lab: {off: true}});
  const passage = () => { const d = seul(); d.el.unshift(jonc('Jc', 0, 5.3)); d.el.find(e => e.id === 'P').v.splice(1, 0, {x: 0, y: 5.3, a: 'Jc'}); d.el.push(proj('Bc', 'Jc', 0, 5.3)); return d; };
  const obst = (d, mode) => {
    const ob = V.obstaclesPlan(copie(d), V.analyser(copie(d), mode), 100, V.indexDoc(d), null, mode);
    return {b: JSON.stringify(ob.boites.map(q => q.map(r3).join(',')).sort()), s: JSON.stringify(ob.segs.map(q => seg3({x: q[0], y: q[1]}, {x: q[2], y: q[3]})).sort())};
  };
  const A = passage(), oA = obst(A, 'edl'), oAv = obst(A, 'avp');
  [0, 1].forEach(cote => {
    const dA = passage(), r = V.couper(dA, 'P', {som: 1, cote}), o1 = obst(dA, 'edl'), o2 = cote ? null : obst(dA, 'avp');
    R.ok(r.ok && r.raccord.id === 'Jc' && o1.b === oA.b && o1.s === oA.s && (cote || (o2.b === oAv.b && o2.s === oAv.s)),
      '(e) raccord de passage d\'office (branchement projeté) coupé sur lui, côté ' + cote + ' : obstacles du plan comme avant la coupe, sa boîte comprise');
  });
  /* retrait puis tuyau projeté T depuis le point de coupe (S41) : la boîte du point de coupe compte, comme celle du raccord du même dessin
     sans coupe (A) ; le tuyau compte une fois, par son tracé d'avant la coupe */
  [1, 2].forEach(cote => {
    const dB = seul(), r = V.couper(dB, 'P', {seg: {x: 0, y: 5.3}, cote}), X = r.raccord; dB.el.push(proj('T', X.id, X.x, X.y));
    const sT = seul(); sT.el.push(proj('T', null, 0, 5.3));
    const oB = obst(dB, 'edl'), oS = obst(sT, 'edl');
    R.ok(r.ok && oB.b === oA.b && oB.s === oS.s, '(e) retrait côté ' + cote + ', puis tuyau projeté depuis le point de coupe : sa boîte compte comme celle du raccord du même dessin sans coupe, le tuyau une fois (S41, S48)');
  });
  /* M1 de la relecture de la reprise (S3, S48, S56) : tuyau EU en zigzag, plan coupé à 1/100 (regards lointains) ; l'ancre de son étiquette
     d'office est hors du cadre (statut « collecteur ») : la place se note le long du plus long morceau visible, contre les segments du
     papier (segsPapier, aussi rel.segs lu par « Espacer », et traceVu) ; ce sont ceux du tuyau d'avant la coupe, sous l'id de la tête,
     une fois chacun (non coupés au point de coupe). Coupé au milieu d'un segment, l'étiquette reste à sa place d'avant la coupe */
  const zigzag = () => {
    const d = doc({o: [['G1', 'regard', -60, -5], ['G2', 'regard', 60, -5]], l: [['Z', 'tr', 'EU', '', [[60, .9], [-9.5, .9], [-11, .6], [11, .6], [11, .3], [-9.8, .3]], 0, {diam: '100', long: 115}]]});
    d.echelle = 100; d.el.find(e => e.id === 'Z').lab = null; return d;
  };
  const segsDe = rel => JSON.stringify((rel.segs || []).map(q => seg3({x: q[0], y: q[1]}, {x: q[2], y: q[3]}) + ' ' + q[4]).sort());
  const z0 = zigzag(), rz0 = M.pdf(z0, 'edl'), stZ = (rz0.marques.find(m => m.k === 'etiq' && m.id === 'Z') || {}).statut;
  [[3, .6], [0, .3]].forEach(pt => [0, 1, 2].forEach(cote => {
    const dz = zigzag(), r = V.couper(dz, 'Z', {seg: {x: pt[0], y: pt[1]}, cote}), sz = segsDe(M.pdf(dz, 'edl')), ok = r.ok && stZ === 'collecteur' && sz === segsDe(rz0);
    R.ok(ok, '(e) zigzag coupé en (' + pt.join(' ; ') + '), côté ' + cote + ' : segments du papier (rel.segs) du tuyau d\'avant la coupe, sous l\'id de la tête'
      + (ok ? '' : ' (' + stZ + ' ; ' + segsDe(rz0).slice(0, 160) + ' / ' + sz.slice(0, 160) + ')'));
    sansEcart(dz, z0, r, cote ? ['edl'] : ['edl', 'avp'], '(e) zigzag coupé en (' + pt.join(' ; ') + '), côté ' + cote + ' : étiquette d\'office le long du morceau visible, plan PDF comme l\'oracle', true);
  }));
  /* une autre partie de la chaîne (la bulle d'une anomalie posée sur elle) se voit par ses propres segments (traceVu ; objHors faux) */
  const dn = zigzag(), rn = V.couper(dn, 'Z', {seg: {x: 3, y: .6}, cote: 0});
  dn.anomManu = [{id: 'm2', objId: rn.neuve.id, reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'}];
  const bn = M.pdf(dn, 'edl').marques.filter(m => m.k === 'bulle' && m.id === rn.neuve.id);
  R.ok(bn.length === 1 && bn[0].objHors === false, '(e) bulle d\'une anomalie posée sur la partie neuve du zigzag : partie vue dans le cadre (objHors faux)');
});
/* (f) peigne et flèche sur les sommets d'avant la coupe (S31, S32, S34 ; reprise de m188) : le point de coupe inséré change au dernier
   chiffre le cumul des longueurs du tracé virtuel. f1 : drain d'infiltration de 6,5 m (au DXF, une dent tous les mètres à partir de 0,5 m :
   la dernière juste au bout), coupé côté 2 (comme la graine 30123/5) ; f2 : tuyau en aller-retour de deux segments égaux, sens -1, coupé
   puis recoupé : le milieu de sa pièce tombe juste sur le sommet du retour, la flèche ne change pas de segment (comme la graine 5235/2) ;
   f3 : dent juste sur un sommet, après un point de coupe inséré plus haut (comme la plupart des graines fixes du rendu) */
bloc('(f)', function(){
  const sansEcartC = (dc, dO, Xs, parts, titre) => {
    const c = {id: parts[0], Xs, parts, st: {hachures: 0, calques: 0, caches: 0, etiqAvp: 0, resRetires: 0}}, ec = comparer(M, dc, dO, 'edl', c);
    R.ok(!ec.length, titre + (ec.length ? ' : ' + ec.slice(0, 3).map(q => q.sortie + ' (' + q.sorte + ') ' + q.det).join(' ; ') : ''));
  };
  const d1 = doc({l: [P('L7', '', '', [[5, 5.5], [-1, 3]], {drain: 'infiltration'})]}), c1 = copie(d1);
  const r1 = V.couper(c1, 'L7', {seg: {x: 1.7259340723403374, y: 4.10330586347514}, cote: 2});
  sansEcartC(c1, d1, [r1.raccord], [r1.garde.id, r1.neuve.id], '(f1) drain d\'infiltration de 6,5 m coupé côté 2 : dent du bout à l\'écran, au plan PDF et au DXF comme l\'oracle');
  const d2 = doc({l: [['L1', 'tr', '', '', [[-8, 4], [8, 2], [-8, 0]], -1]]}), c2 = copie(d2);
  const ra = V.couper(c2, 'L1', {seg: {x: 1.54995995759964, y: 2.806255005300045}, cote: 0});
  const rb = V.couper(c2, ra.neuve.id, {seg: {x: 0.6405679494142529, y: 1.0800709936767816}, cote: 1});
  sansEcartC(c2, d2, [ra.raccord, rb.raccord], [ra.garde.id, ra.neuve.id, rb.neuve.id], '(f2) aller-retour coupé puis recoupé : flèche à l\'écran, au plan PDF et au DXF comme l\'oracle');
  /* f3 : drain de collecte en équerre, premier segment de 6,5 m (au DXF, une dent juste sur le coude), coupé au milieu de ce segment : la
     dent du coude reste perpendiculaire au premier segment (M8 de la relecture de la reprise ; le cas des graines fixes, sans le générateur) */
  [0, 2].forEach(cote => {
    const d3 = doc({l: [P('L9', '', '', [[5, 5.5], [-1, 3], [-1, .3]], {drain: 'collecte'})]}), c3 = copie(d3);
    const rc = V.couper(c3, 'L9', {seg: {x: 3.2, y: 4.75}, cote});
    sansEcartC(c3, d3, [rc.raccord], [rc.garde.id, rc.neuve.id], '(f3) drain de collecte coupé côté ' + cote + ' : dent juste sur le coude à l\'écran, au plan PDF et au DXF comme l\'oracle');
  });
});
/* (g) partie « À supprimer » d'un tuyau présumé coupé (réponse 18 b du 8 déc., m192) : en trait plein, comme un tuyau entier « À supprimer »,
   à l'écran, au plan PDF et au DXF ; le reste garde les tirets de « présumé ». Motif en un point du tuyau : les états des traits droits
   posés sur sa droite qui passent par ce point (écran : couleur, épaisseur, tirets, opacité ; PDF : couleur, épaisseur, tirets ; DXF :
   calque, type de ligne, couleur). Tuyau vertical de 10 m coupé à 4 m du bas : partie retirée en haut (côté 1, point à 7 m) ou en bas
   (côté 2, point à 2 m). Défaut reproduit (m188 à m191) : la partie retirée gardait les tirets de « présumé » (VEDE_PRESUME au DXF) */
bloc('(g)', function(){
  /* WC → boîte EU ; inc : tuyau sans ouvrage, au réseau non déterminé (un tuyau entier « À supprimer » y garde ses tirets) */
  const base = (st0, inc) => inc ? doc({l: [P('P', '', st0, [[0, 10], [0, 0]])]}) : doc({o: [['S', 'wc', 0, 10], ['E', 'boite', 0, 0, {res: 'EU'}]], l: [P('P', '', st0, ['S', 'E'], {long: '10'})]});
  const droite = (p, A, B) => Math.abs((B.x - A.x) * (p.y - A.y) - (B.y - A.y) * (p.x - A.x)) / Math.hypot(B.x - A.x, B.y - A.y);
  /* traits {cle, a, b} et transformation des coordonnées du croquis, par sortie */
  const sorties = {
    'écran': d => { const e = M.ecran(d, 'edl', true); return {tr: (x, y) => e.vue.ecran(x, y), tol: 1e-6, segs: e.ops.filter(o => o.k === 'S').map(o => ({cle: o.cle, a: o.a, b: o.b}))}; },
    'PDF': d => {
      const pap = papierDe(V, d, 'edl'), un = s => { const q = s.split(','); return {x: q[0] / 1e3, y: q[1] / 1e3}; };
      return {tr: pap, tol: 2e-3, segs: normPdf(M.pdf(d, 'edl'), [], new Set()).map(t => t.split('|')).filter(q => q[2] === 'L').map(q => ({cle: q.slice(3, 6).join('|'), a: un(q[6].split(';')[0]), b: un(q[6].split(';')[1])}))};
    },
    'DXF': d => {
      const segs = []; M.dxf(d).ents.filter(e => e.type === 'POLYLINE').forEach(e => { for (let k = 1; k < e.sommets.length; k++) segs.push({cle: [e.c['8'], e.c['6'] || '', e.c['62'] || ''].join('|'), a: e.sommets[k - 1], b: e.sommets[k]}); });
      return {tr: (x, y) => ({x, y}), tol: 1e-3, segs};
    }
  };
  const motif = (r, y) => {
    const A = r.tr(0, 0), B = r.tr(0, 10), T = r.tr(0, y);
    return [...new Set(r.segs.filter(s => droite(s.a, A, B) <= r.tol && droite(s.b, A, B) <= r.tol && distSeg(T, s.a, s.b) <= r.tol).map(s => s.cle))].sort().join(' ¦ ');
  };
  [false, true].forEach(inc => [1, 2].forEach(cote => {
    const dc = base('presume', inc), r = V.couper(dc, 'P', {seg: {x: 0, y: 4}, cote}), yR = cote === 1 ? 7 : 2, yG = cote === 1 ? 2 : 7, det = [];
    let ok = r.ok;
    Object.keys(sorties).forEach(so => {
      const c = sorties[so](dc), s = sorties[so](base('supprimer', inc)), p = sorties[so](base('presume', inc));
      const mR = motif(c, yR), mS = motif(s, yR), mG = motif(c, yG), mP = motif(p, yG);
      if (!mR || mR !== mS || !mG || mG !== mP || (!inc && mS === motif(p, yR))) { ok = false; det.push(so + ' : partie retirée « ' + mR + ' », tuyau entier « À supprimer » « ' + mS + ' » ; reste « ' + mG + ' », tuyau entier présumé « ' + mP + ' »'); }
    });
    R.ok(ok, '(g) tuyau présumé ' + (inc ? 'au réseau non déterminé ' : '') + 'coupé côté ' + cote + ' : partie retirée ' + (inc ? 'en tirets' : 'en trait plein')
      + ', comme un tuyau entier « À supprimer », le reste en tirets, à l\'écran, au plan PDF et au DXF (18 b)' + (det.length ? ' : ' + det.join(' ; ') : ''));
  }));
});
/* (h) démonstration coupée (S50, S47) : le tuyau de l'évier, existant, coupé au sommet de son coude, partie côté boîte EP « À supprimer » ;
   tuyau projeté du point de coupe au regard, aucun de l'évier ; une chaîne de deux parties ; point de coupe caché à l'état des lieux, vu
   sur l'avant-projet. Défaut reproduit (avant m192) : démonstration sans tuyau coupé */
bloc('(h)', function(){
  const dm = V.demoCroquis(null), ix = V.indexDoc(dm), ev = dm.el.find(e => e.t === 'evier'), dl = l => l.v[l.v.length - 1];
  const deEv = dm.el.filter(e => e.k === 'ln' && e.v.some(v => v.a === ev.id)), Gd = deEv[0], X = Gd && ix[dl(Gd).a];
  const Nn = Gd && dm.el.find(e => e.coupeDe === Gd.id), paires = X && X.coupe ? (typeof X.coupe[0] === 'string' ? [X.coupe] : X.coupe) : [];
  const ok1 = deEv.length === 1 && (Gd.p.st || 'existant') === 'existant' && Gd.v[0].a === ev.id && !!X && X.t === 'jonction' && !!Nn && Nn.p.st === 'supprimer'
    && Nn.v[0].a === X.id && ix[dl(Nn).a] && ix[dl(Nn).a].t === 'boite' && ix[dl(Nn).a].p.res === 'EP' && paires.length === 1 && paires[0][0] === Gd.id && paires[0][1] === Nn.id;
  const Tp = X && dm.el.filter(e => e.k === 'ln' && e.p.st === 'projet' && e.v.some(v => v.a === X.id));
  const ok2 = !!Tp && Tp.length === 1 && Tp[0].v.length === 2 && Tp[0].v[0].a === X.id && ix[dl(Tp[0]).a] && ix[dl(Tp[0]).a].t === 'regard';
  const an = V.analyser(copie(dm), 'edl'), ch = Object.keys(an.chaines || {}).map(k => an.chaines[k].parts.map(p => typeof p === 'string' ? p : p.id).sort().join(','));
  const ok3 = !!Nn && ch.length === 1 && ch[0] === [Gd.id, Nn.id].sort().join(',');
  const vu = mode => M.pdf(dm, mode).marques.some(m => m.k === 'symb' && m.id === X.id), ok4 = !!X && !vu('edl') && vu('avp');
  R.ok(ok1 && ok2 && ok3 && ok4, '(h) démonstration : tuyau de l\'évier existant coupé au sommet, partie côté boîte EP « À supprimer », tuyau projeté du point de coupe au regard, une chaîne de deux parties, point de coupe caché à l\'état des lieux et vu sur l\'avant-projet (S47, S50)'
    + (ok1 && ok2 && ok3 && ok4 ? '' : ' : ' + [ok1 ? '' : 'tuyau de l\'évier (' + deEv.length + ' tuyau(x), statuts ' + deEv.map(e => e.p.st).join('/') + ')', ok2 ? '' : 'tuyau projeté', ok3 ? '' : 'chaînes ' + JSON.stringify(ch), ok4 ? '' : 'point de coupe sur les plans'].filter(Boolean).join(', ')));
});
/* (i) tuyau sans réseau d'une pièce EU (a m, du WC à la boîte EU) et d'une autre (b m, jusqu'à la boîte EP, ou jusqu'à un bout libre : réseau
   non déterminé), coupé à x m du WC, tracé dans les deux sens, la partie neuve aussi retournée après la coupe (m232, D3). Défaut reproduit :
   le réseau de la première pièce tracée */
bloc('(i)', function(){
  const base = (a, b, inv, libre) => {
    const bout = libre ? [a + b, 0] : 'BP', d = doc({o: [['W', 'wc', 0, 0], ['B', 'boite', a, 0, {res: 'EU'}]].concat(libre ? [] : [['BP', 'boite', a + b, 0, {res: 'EP'}]]),
      l: [['P', 'tr', '', '', inv ? [bout, 'B', 'W'] : ['W', 'B', bout], inv ? -1 : 1, {diam: '100', long: String(a + b)}]]});
    d.el.find(e => e.id === 'P').lab = {dx: 0, dy: 2}; return d;
  };
  /* [a, b, x, réseau du tuyau entier, de la plage côté WC, de l'autre plage, bout libre] */
  [[3, 2, 2, 'EU', 'EU', 'EP'], [2, 3, 3, 'EP', 'EU', 'EP'], [2, 6, 4, 'EU', 'EU', 'INC', true]].forEach(([a, b, x, tout, cW, cP, libre]) => [false, true].forEach(inv => {
    const n = '(i) EU ' + a + ' m, ' + (libre ? 'bout libre ' + b + ' m plus loin' : 'EP ' + b + ' m') + ', coupé à ' + x + ' m' + (inv ? ', tracé vers le WC' : '') + ' : ', det = [];
    const d0 = base(a, b, inv, libre), an0 = V.analyser(copie(d0), 'edl'), P0 = V.indexDoc(d0).P, r0 = V.resLigne(P0, an0);
    if (r0 !== tout) det.push('tuyau entier ' + r0);
    [0, 1, 2].forEach(cote => [false, true].forEach(ret => {
      const dc = base(a, b, inv, libre), r = V.couper(dc, 'P', {seg: {x, y: 0}, cote}), ix = V.indexDoc(dc), Nn = ix[r.neuve.id], lieu = 'côté ' + cote + (ret ? ', partie neuve retournée' : '');
      if (ret){ Nn.v.reverse(); Nn.p.sens = -Nn.p.sens; }
      const an = V.analyser(copie(dc), 'edl'), aa = V.analyser(copie(dc), 'avp'), parts = [ix.P, Nn], rs = parts.map(l => V.resLigne(l, an));
      if (rs.join() !== [tout, tout].join() || V.texteEtiquette(ix.P, an) !== V.texteEtiquette(P0, an0)) det.push(lieu + ' : ' + rs.join('/') + ' « ' + V.texteEtiquette(ix.P, an) + ' »');
      parts.filter(l => l.p.st === 'supprimer').forEach(l => {
        const att = l.v.some(q => q.a === 'W') ? cW : cP, lu = V.resLigne(l, aa); if (lu !== att) det.push(lieu + ', avant-projet, partie retirée ' + lu + ' au lieu de ' + att);
      });
      if (!cote && !ret) sansEcart(dc, d0, r, ['edl', 'avp'], n + 'écran, PDF, DXF et réseaux comme l\'oracle');
    }));
    R.ok(!det.length, n + 'chaque partie ' + tout + ' à l\'état des lieux, comme le tuyau entier ; sur l\'avant-projet, la partie retirée côté WC ' + cW + ', de l\'autre ' + cP + (det.length ? ' ; en écart : ' + det.join(' ; ') : ''));
  }));
});

/* ---------- croquis tirés ---------- */
const optsGen = (g, avp) => ({avp, pLoop: (g % 10) / 10, maxN: 2 + g % 7, maxS: 1 + g % 4, maxC: g % 3, exutoires: EXUS, drains: true, sources: SOURCES, champs: true});
for (let it = 0; it < N; it++){
  const g = S0 + it, avp = g % 3 === 0;
  const d = doc(G.gen(g, optsGen(g, avp))); st.croquis++;
  for (let j = 0; j < VARIANTES; j++){
    try { traiter(d, g, j, avp); }
    catch (e){ st.exceptions++; note('exception', 'graine ' + g + ' variante ' + j + ' : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); }
  }
}
const duree = Math.round((Date.now() - debut) / 100) / 10;
console.log(JSON.stringify(st)); console.log('par lieu : ' + JSON.stringify(parLieu) + (Mc ? ' ; --contre : ' + JSON.stringify(contre) : '') + ' ; durée : ' + duree + ' s');
Object.keys(ex).forEach(k => ex[k].forEach(t => console.log('[' + k + '] ' + t)));
R.ok(st.exceptions === 0, 'aucune exception (' + st.croquis + ' croquis, ' + st.cas + ' cas coupés ; ' + st.sautes + ' sans tuyau à couper, ' + st.refus + ' coupes refusées)');
/* dents au point de coupe comparées au DXF sans type de ligne, calque ni couleur (auX, côté de l'oracle ; M3 de la relecture de la reprise) :
   une dent n'y tombe que par hasard (environ 3 pour 1 000 cas) ; au-delà d'une pour 100 cas comparés, l'exclusion cacherait une dérive */
const plafondAuX = Math.max(5, Math.ceil(st.comparaisons / 100));
R.ok(st.ecarts === 0 && st.cotes.every(x => x > 0) && LIEUX.every(l => parLieu[l] && parLieu[l].cas > 0) && st.drains.collecte > 0 && st.drains.infiltration > 0 && st.presumes > 0
  && st.hachures > 0 && st.calques > 0 && st.caches > 0 && st.avp > 0 && st.auX <= plafondAuX,
  'écran, plan PDF, DXF et réseaux comme l\'oracle (' + st.comparaisons + ' cas ; côtés ' + st.cotes.join('/') + ' ; ' + st.recoupes + ' recoupes, ' + st.troisiemes
  + ' troisièmes tracés ; drains coupés : ' + st.drains.collecte + ' de collecte, ' + st.drains.infiltration + ' d\'infiltration ; ' + st.presumes + ' présumés ; '
  + st.hachures + ' morceaux hachurés, ' + st.calques + ' DXF avec une partie retirée ; ' + st.caches + ' points de coupe cachés ; ' + st.avp + ' avant-projets comparés ; '
  + st.auX + ' dents au point de coupe comparées sans calque ni couleur, au plus ' + plafondAuX + (st.ecarts ? ' ; ' + st.ecarts + ' cas en écart' : '') + ')');
R.ok(st.office > 0 && st.officeAvp > 0 && st.ecartsOffice === 0, 'étiquettes et bulles posées d\'office : plan PDF comme l\'oracle (C1 de la relecture ; ' + st.office
  + ' cas à l\'état des lieux, dont ' + st.officeAvp + ' aussi à l\'avant-projet' + (st.ecartsOffice ? ' ; ' + st.ecartsOffice + ' cas en écart' : '') + ')');
R.ok(st.structures > 0 && st.etiqAvp > 0 && st.resRetires > 0, 'avant-projet après un retrait : partie retirée absente du plan, étiquette propre de la partie gardée, réseau de la partie retirée ('
  + st.structures + ' cas, ' + st.etiqAvp + ' étiquettes, ' + st.resRetires + ' réseaux)');
if (Mc){
  const vues = ['fleche', 'grise', 'etiquette', 'pointCoupe'].filter(s => contre[s] > 0);
  R.ok(st.contreExceptions === 0 && vues.length === 4, 'défaut reproduit : la version de ' + optContre.slice(9) + ' rend autrement ' + contre.casEcart + ' cas sur ' + contre.cas
    + ' (flèche en trop ou en moins : ' + contre.fleche + ' ; partie grise : ' + contre.grise + ' ; étiquette déplacée : ' + contre.etiquette + ' ; point de coupe visible sur le plan de l\'état des lieux : '
    + contre.pointCoupe + ' ; « Masquées » : ' + contre.masquees + ' ; autres : ' + contre.autre + ') ; sans exception');
}

/* ---------- graines fixes (reprise de m188) ---------- */
/* cas tirés en écart lors de la reprise (graine/variante, mêmes options que la boucle), rejoués à chaque lancement, quelle que soit la plage.
   RENDU : peigne ou flèche lus sur le tracé virtuel, qui porte le point de coupe : au cumul flottant près, une dent ou la flèche juste sur un
   sommet change de segment, une dent juste au bout du tuyau naît ou disparaît (défaut du rendu ; S31, S32, S34) ; ils échouent sur la version
   d'avant la correction (--app=<copie>). ORACLE : défauts du test, tuyau qui repasse sur lui-même (S56 ; surOracle et normDxf), disque
   rempli (S56 ; normPdf) et dent des deux côtés dont le bout touche l'autre branche d'un V aigu (50461/1 ; normDxf, M2 de la relecture de
   la reprise). Chaque graine porte l'empreinte de son cas (« graine/variante:empreinte » ; M5) : une graine qui ne coupe plus rien, ou plus
   le même tuyau au même point (générateur ou tirage changé : graine périmée), compte pour un échec ; sans empreinte, elle échoue et
   imprime la sienne */
const FIXES = {
  rendu: ('5052/7:grnj79 5203/9:1dguz94 5235/2:wsljtu 5254/3:1f8sois 5287/1:bwkfrn 5329/0:8chvch 5329/3:o9612r 5503/7:dgswjc 5561/7:7tq18n '
    + '5564/4:4r43sk 5570/4:q0dwz1 10259/1:sc5wkw 10313/1:x6ysg6 10322/7:15f4eh0 10487/0:acdo89 10487/5:1bqejml 10672/8:7ql3sy '
    + '10816/9:nf6kdg 10875/5:fuevwa 20021/0:bmajkc 20219/8:s0lhh8 20380/0:ssezrc 20392/4:1twpc5x 20409/7:k935cr 20475/2:1yu4ig0 '
    + '20478/5:30mdeo 20514/2:1omd044 20514/9:snivym 20568/4:1e9rkvw 20851/5:l3unlq 20851/9:1oj52it 30123/5:1ue9mip 30220/1:43fzw5 '
    + '30249/7:1b1rh0s 30330/5:1m1jmfg 30532/5:aesqgt 30804/0:1iexric 30804/6:4ls26k 30804/9:1lqntty 30888/8:rmopj0 30946/2:1yti1ze '
    + '30959/9:101s7kr').split(' '),
  oracle: ('5108/6:1ot3taj 5159/7:1a7oyqj 5400/5:17j1xed 5415/2:6rkb3p 5415/3:ij1nc0 10222/0:18s7fpk 10481/1:7u0w7i 10481/7:ltm2on '
    + '10791/8:8u0yw5 10976/3:gsbe56 20243/9:ak95ah 20256/2:1rxh4zb 20502/3:7vqia4 20583/2:1muhaay 20824/6:4l03ku 30247/1:oykhad '
    + '30323/0:t99uox 30414/6:hp3920 30533/6:vmizak 30533/8:uhwjqo 20524/4:1sg4gk8 20668/0:amq1a5 20845/4:1krp9md 20845/7:162vg8d '
    + '50461/1:1slnkii').split(' ')};
/* rend les cas en échec (écart avec l'oracle, écart d'office, exception, rien de coupé, ou graine périmée) */
function rejouer(liste){
  return liste.filter(gjh => {
    const gj = gjh.split(':')[0], h = gjh.split(':')[1], g = +gj.split('/')[0], j = +gj.split('/')[1], avp = g % 3 === 0, a = [st.cas, st.ecarts, st.ecartsOffice, st.exceptions];
    dernier = null;
    try { traiter(doc(G.gen(g, optsGen(g, avp))), g, j, avp); }
    catch (e){ st.exceptions++; note('exception', 'graine fixe ' + gj + ' : ' + e.message); }
    const hd = dernier == null ? null : empreinte(dernier);
    if (hd !== h) note('graine périmée', gj + ' : empreinte ' + hd + (h ? ' au lieu de ' + h : ' (absente de la liste)') + (dernier ? ' ; cas : ' + dernier.slice(0, 160) : ' ; rien de coupé'));
    return st.cas === a[0] || st.ecarts > a[1] || st.ecartsOffice > a[2] || st.exceptions > a[3] || hd !== h;
  });
}
Object.keys(ex).forEach(k => { delete ex[k]; });
const koR = rejouer(FIXES.rendu), koO = rejouer(FIXES.oracle);
Object.keys(ex).forEach(k => ex[k].forEach(t => console.log('[graines fixes, ' + k + '] ' + t)));
R.ok(!koR.length, 'graines fixes du rendu (peigne et flèche sur les sommets d\'avant la coupe ; S31, S32, S34) : ' + (FIXES.rendu.length - koR.length) + '/'
  + FIXES.rendu.length + ' comme l\'oracle, empreinte vérifiée' + (koR.length ? ' ; en échec : ' + koR.map(x => x.split(':')[0]).join(' ') : ''));
R.ok(!koO.length, 'graines fixes de l\'oracle (tuyau qui repasse sur lui-même, disque rempli, dent touchant l\'autre branche ; S56) : ' + (FIXES.oracle.length - koO.length) + '/'
  + FIXES.oracle.length + ' comme l\'oracle, empreinte vérifiée' + (koO.length ? ' ; en échec : ' + koO.map(x => x.split(':')[0]).join(' ') : ''));
R.info('durée : ' + Math.round((Date.now() - debut) / 100) / 10 + ' s');
R.fin();
