// Événements pendant un geste du plan (m222 ; cas rare n° 15 de .claude/conception-mineurs.md, Q20 a), dans Chromium : données fictives,
// fond fictif de VCroquis.demoDxf(), tablette en paysage (1024 × 768). Scène : deux regards fictifs, R1 et B1 ; avant chaque geste, un pas
// d'annulation (B1 glissé d'un mètre vers la gauche). Échouent sur ea4e5a4, sauf les témoins et « aucune erreur » de k1 et k6 :
// k1 (T1) : R1 choisi, glissé au doigt, Ctrl+Z au milieu : rien n'est défait pendant le geste, aucun message ; au lever, R1 au point du
//     lever, un pas de plus, « Rétablir » vide ; « Annuler » une fois rend R1 à son départ et laisse B1 glissé ; aucune erreur.
// k2 (T2) : Ctrl+Maj+Z au milieu d'un glissé : rien, sans le message « Rien à rétablir » ; d'un tracé au doigt, B1 annulé avant
//     (« Rétablir » non vide) : rien n'est rétabli, le tracé continue (deux points au lever) ; du disque de rotation ramené à son départ
//     (aucun changement), B1 annulé avant : rien pendant le geste, sans message ; après le lever, « Rétablir » rend B1 glissé (m154).
// k3 (T3) : disque de rotation, Ctrl+Z au milieu : rien n'est défait ; angle du lever (80°), un pas ; « Annuler » rend l'angle d'avant
//     (absent) et laisse B1 glissé.
// k4 (T4) : tracé au doigt, Ctrl+Z au milieu : B1 reste glissé, le tracé a ses deux points au lever ; Entrée ensuite : un tronçon de deux
//     sommets.
// k5 (T5) : au milieu d'un glissé de R1 choisi : Suppr ou Retour arrière ne suppriment rien (avant : R1 supprimé, une exception à chaque
//     pas) ; « Annuler » de la barre cliqué à la souris (second pointeur) ne défait rien ; au milieu d'un tracé au doigt, « Rétablir »
//     cliqué à la souris, B1 annulé avant, ne rétablit rien, et Entrée ne termine rien : le tracé continue. Témoins : Entrée au milieu d'un glissé ; « Annuler » touché d'un second doigt (Chromium n'en fait
//     aucun clic) : rien, comme avant.
// k5, complément : « Supprimer » de la fiche cliqué à la souris au milieu du glissé de R1 choisi : rien (avant : R1 supprimé, une exception
//     à chaque pas, deux pas) ; témoin : hors d'un geste, il supprime R1.
// k6 (T6) : éditeur passé de 1024 × 768 à 768 × 1024 au milieu d'un geste (taille de .vc : l'émulation tactile de Chromium ne survit pas
//     à un changement de fenêtre), doigt immobile, puis un pas de 0,5 px et le lever : pas de saut. Glissé : R1 reste sous le doigt (écart
//     changé de moins de 2 px) et finit au point du lever (x + 3 m, y − 1,5 m) ; disque (pas le long du rayon) : angle changé de moins de 1° ; tracé : son départ et le point sous le
//     doigt restent (moins de 2 px) ; vue déplacée et pince : le point sous le doigt reste (moins de 2 px). À la souris, fenêtre passée
//     de 1024 × 768 à 768 × 1024 (événement resize) au milieu du glissé de R1 : de même. Avant : 181 px, 73°. Au lever (reprise), vue
//     recentrée comme hors d'un geste : R1 choisi près du bord de sa fiche, tourné au disque, éditeur passé en portrait : centre gardé, R1
//     en 234, 512, à gauche de sa fiche (première version : resté en 362, 384, sous elle) ; éditeur en portrait, R1 choisi (fiche ouverte)
//     glissé, éditeur repassé en paysage, R1 mené à x = 600 (fiche dès 614) : recentrée, puis glissée juste assez pour garder R1 à 70 px
//     de sa fiche (rendreVisible) ; sans cette garde, R1 en 728, sous sa fiche.
// k6, complément : disque mené à -90° (bulle de l'angle à droite de l'anneau), fiche ouverte, éditeur passé en portrait au milieu : la
//     bulle reste hors de la fiche, dans la place libre reprise (avant : place libre d'avant gardée, bulle sous la fiche).
// k7 (T7, témoins) : hors d'un geste, Ctrl+Z défait, Ctrl+Maj+Z rétablit, Suppr supprime l'objet choisi ; éditeur redimensionné hors d'un
//     geste : le centre de la vue reste au centre ; aperçu du plan ouvert : Ctrl+Z ne défait que ses déplacements (« Rien à annuler dans
//     l'aperçu »), comme avant (m170).
// usage : node tests/navigateur/pendant-geste.js [-v] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('pendant-geste'), V = process.argv.indexOf('-v') >= 0;
const O = {x: -42.2, y: 7}, S0 = 40, BA = '.vc .vc-barre [data-a="annuler"]', TR = {k: 'ln', id: 'tr', pal: 'trace'};
const r2 = v => Math.round(v * 100) / 100, mod360 = a => ((a % 360) + 360) % 360, ecartDeg = (a, b) => Math.abs(mod360(a - b + 180) - 180);
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/* État du croquis : R1 et B1 (mètres, au centimètre ; angle de R1), éléments, sommets des tracés, piles, objet choisi, geste, points du
   tracé en cours, message affiché. */
const etat = p => p.evaluate(() => {
  const S = window.__vcEd.etat, d = S.doc, t = document.querySelector('.vc .vc-toast');
  const f = id => { const e = d.el.find(x => x.id === id); return e ? {x: Math.round(e.x * 100) / 100, y: Math.round(e.y * 100) / 100, a: e.p.a} : null; };
  return {R1: f('R1'), B1: f('B1'), n: d.el.length, lns: d.el.filter(e => e.k === 'ln').map(e => e.v.length).join('+'), u: S.undo.length, r: S.redo.length,
    sel: S.sel ? S.sel.id : null, g: S.geste ? S.geste.type : null, br: S.brouillon ? S.brouillon.pts.length : 0, msg: t && t.classList.contains('on') ? t.textContent : ''};
});
const voir = e => 'R1 ' + (e.R1 ? e.R1.x + ', ' + e.R1.y + (e.R1.a != null ? ' à ' + e.R1.a + '°' : '') : 'absent') + ' ; B1 ' + (e.B1 ? e.B1.x : 'absent') + ' ; ' + e.n + ' éléments'
  + (e.lns ? ', tracés ' + e.lns : '') + ' ; ' + e.u + ' pas à annuler, ' + e.r + ' à rétablir ; choix ' + e.sel + ' ; geste ' + e.g + ' ; tracé en cours ' + e.br + (e.msg ? ' ; « ' + e.msg + ' »' : '');
const effacerMessage = p => p.evaluate(() => { const t = document.querySelector('.vc .vc-toast'); t.classList.remove('on'); t.textContent = ''; });

/* Scène : R1 et B1, vue à 40 px/m, aimant coupé ; le pas d'avant : B1 choisi, glissé d'un mètre vers la gauche. Puis o.sel choisi (sans
   fiche), focus sur l'éditeur ; o.annulerB1 : ce pas annulé (« Rétablir » non vide) ; o.outil. */
async function scene(p, o){
  o = o || {};
  await p.evaluate(() => { window.__vcEd.etat.brouillon = null; }); // tracé laissé en cours par le cas d'avant : abandonné
  await C.injecter(p, {el: [C.P('R1', 'regard', O.x, O.y), C.P('B1', 'regard', O.x, O.y - 3)], echelle: 200});
  await C.regler(p, O.x + 240 / S0, O.y, S0); await C.outil(p, {k: 'main'});
  await p.evaluate(() => { const S = window.__vcEd.etat; S.aides.actives = false; S.sel = {id: 'B1', sommet: null}; });
  const b = await C.ecranCv(p, O.x, O.y - 3); await C.glisserDoigtCv(p, b, {x: b.x - S0, y: b.y});
  await p.evaluate(sel => { const S = window.__vcEd.etat; S.sel = sel ? {id: sel, sommet: null} : null; S.panneau = null; window.__vcEd.redessiner(); document.querySelector('.vc').focus(); }, o.sel || null);
  if (o.annulerB1){ await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 100); }
  if (o.outil) await C.outil(p, o.outil);
  const e = await etat(p);
  if (!e.B1 || e.B1.x !== r2(o.annulerB1 ? O.x : O.x - 1) || e.u !== (o.annulerB1 ? 0 : 1) || e.r !== (o.annulerB1 ? 1 : 0)) throw new Error('mise en place : B1 glissé d\'un mètre en un pas (' + voir(e) + ')');
  await effacerMessage(p);
}

/* Geste au doigt (événements tactiles de Chromium) : appui en pts[0], puis six pas vers chaque point suivant (pixels du canevas) ; à la fin
   du pas vers pts[im], milieu(o) est appelée, le doigt posé (o.T : événement tactile ; o.q : point du canevas ; o.brut : glissé des points
   de la page donnés, un doigt de plus ou de moins) ; puis le lever. deux :
   second doigt immobile (pince). Rend ce que rend milieu. */
async function geste(p, pts, im, milieu, deux){
  const r = await p.evaluate(() => { const b = document.querySelector('.vc .vc-cv').getBoundingClientRect(); return {l: b.left, t: b.top}; });
  const pg = (q, id) => ({x: r.l + q.x, y: r.t + q.y, id: id || 1}), tp = q => deux ? [pg(q), pg(deux, 2)] : [pg(q)];
  for (const q of pts) await C.surLePlan(p, pg(q), 'le geste');
  const s = await p.context().newCDPSession(p), T = (type, q) => s.send('Input.dispatchTouchEvent', {type, touchPoints: q ? tp(q) : []});
  let rendu;
  try {
    await T('touchStart', pts[0]);
    for (let i = 1; i < pts.length; i++){
      for (let k = 1; k <= 6; k++) await T('touchMove', {x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k / 6, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k / 6});
      if (i === im && milieu) rendu = await milieu({T, q: pts[i], pg, brut: q => s.send('Input.dispatchTouchEvent', {type: 'touchMove', touchPoints: q})});
    }
    await T('touchEnd');
  } finally { await s.detach(); }
  await C.pause(p, 450); return rendu;
}
const touche = (p, k) => async () => { await p.keyboard.press(k); await C.pause(p, 100); return etat(p); };
/* Chemins (pixels du canevas) : glissé de R1 (60, 30 px puis 60, 30 px : R1 en x + 3 m, y − 1,5 m au lever), tracé (deux fois 70 px sous R1),
   vue (zone vide), pince (premier doigt ; le second immobile en d2). */
const centre = p => C.ecranCv(p, O.x, O.y);
const glisse = q => [q, {x: q.x + 60, y: q.y + 30}, {x: q.x + 120, y: q.y + 60}];
const trace = q => [{x: q.x, y: q.y + 80}, {x: q.x + 70, y: q.y + 80}, {x: q.x + 140, y: q.y + 80}];
const vide = q => [{x: q.x + 200, y: q.y + 150}, {x: q.x + 260, y: q.y + 180}, {x: q.x + 320, y: q.y + 210}];
const pince = q => [{x: q.x + 200, y: q.y + 150}, {x: q.x + 180, y: q.y + 130}, {x: q.x + 160, y: q.y + 110}], d2 = q => ({x: q.x + 320, y: q.y + 270});
/* Disque de rotation : R1 choisi par un toucher en son centre (fiche ouverte, focus sur l'éditeur) ; rend le point de l'anneau à deg degrés
   de la poignée (au-dessus de R1), dans le sens contraire des aiguilles d'une montre (0 : la poignée). */
async function disque(p){
  const q = await centre(p); await C.toucherCv(p, {x: Math.round(q.x), y: Math.round(q.y)});
  const z = await p.evaluate(() => { const S = window.__vcEd.etat, e = S.doc.el.find(x => x.id === 'R1'), c = S.vue.ecran(e.x, e.y), z = S.zones.find(z => z.type === 'pt' && z.id === 'R1');
    return {x: c.x, y: c.y, r: z.r + 22, sel: S.sel && S.sel.id, dq: !!S.disque}; });
  if (z.sel !== 'R1' || !z.dq) throw new Error('mise en place : R1 choisi avec son disque (' + z.sel + ', disque ' + z.dq + ')');
  await effacerMessage(p);
  return deg => deg ? {x: Math.round(z.x + (z.r + 4) * Math.cos((90 + deg) * Math.PI / 180)), y: Math.round(z.y - (z.r + 4) * Math.sin((90 + deg) * Math.PI / 180))} : {x: Math.round(z.x), y: Math.round(z.y - z.r)};
}

async function clavier(A){
  const p = A.p, n0 = () => A.erreurs.length;
  /* k1 */
  { await scene(p, {sel: 'R1'}); const n = n0(), q = await centre(p);
    const mi = await geste(p, glisse(q), 1, touche(p, 'Control+z')), e1 = await etat(p);
    await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 120); const e2 = await etat(p);
    R.ok(mi.R1 && mi.R1.x === -40.7 && mi.R1.y === 6.25 && mi.B1.x === -43.2 && mi.u === 2 && mi.r === 0 && mi.g === 'glisser' && !mi.msg,
      'k1 : Ctrl+Z au milieu du glissé de R1 : rien n\'est défait, aucun message (' + voir(mi) + ' ; avant : R1 ramené à son départ, B1 annulé avec lui au lever)');
    R.ok(e1.R1.x === -39.2 && e1.R1.y === 5.5 && e1.B1.x === -43.2 && e1.u === 2 && e1.r === 0 && e1.sel === 'R1',
      'k1 : au lever, R1 au point du lever, B1 glissé, un pas de plus, « Rétablir » vide (' + voir(e1) + ')');
    R.ok(e2.R1.x === -42.2 && e2.R1.y === 7 && e2.B1.x === -43.2 && e2.u === 1 && e2.r === 1,
      'k1 : « Annuler » une fois : R1 à son départ, B1 toujours glissé (' + voir(e2) + ')');
    R.ok(A.erreurs.length === n, 'k1 : aucune erreur' + (A.erreurs.length > n ? ' : ' + A.erreurs.slice(n, n + 2).join(' | ') : '')); }
  /* k2 : glissé */
  { await scene(p, {sel: 'R1'}); const q = await centre(p);
    const mi = await geste(p, glisse(q), 1, touche(p, 'Control+Shift+z')), e1 = await etat(p);
    R.ok(mi.R1.x === -40.7 && mi.u === 2 && mi.r === 0 && !mi.msg && e1.R1.x === -39.2 && e1.u === 2 && e1.r === 0,
      'k2 : Ctrl+Maj+Z au milieu du glissé : rien, sans message (' + voir(mi) + ' ; au lever : ' + voir(e1) + ')'); }
  /* k2 : tracé, « Rétablir » non vide */
  { await scene(p, {annulerB1: true, outil: TR}); const q = await centre(p);
    const mi = await geste(p, trace(q), 1, touche(p, 'Control+Shift+z')), e1 = await etat(p);
    R.ok(mi.B1.x === -42.2 && mi.r === 1 && mi.br === 1 && mi.g === 'trace' && !mi.msg && e1.B1.x === -42.2 && e1.r === 1 && e1.br === 2 && e1.lns === '',
      'k2 : Ctrl+Maj+Z au milieu d\'un tracé au doigt, B1 annulé avant : rien n\'est rétabli, le tracé continue (' + voir(mi) + ' ; au lever : ' + voir(e1) + ' ; avant : B1 rétabli, le tracé perdu)'); }
  /* k2 : disque ramené à son départ */
  { await scene(p, {annulerB1: true}); const at = await disque(p);
    const mi = await geste(p, [at(0), at(20), at(40), at(20), at(0)], 2, touche(p, 'Control+Shift+z')), e1 = await etat(p);
    await p.evaluate(() => window.__vcEd.refaire()); await C.pause(p, 120); const e2 = await etat(p);
    R.ok(mi.R1.a === 40 && mi.B1.x === -42.2 && !mi.msg && e1.R1.a == null && e1.u === 0 && e1.r === 1 && e2.B1.x === -43.2 && e2.u === 1,
      'k2 : Ctrl+Maj+Z au milieu du disque ramené à son départ, B1 annulé avant : rien, sans message ; au lever, « Rétablir » rend B1 glissé (' + voir(mi) + ' ; au lever : ' + voir(e1) + ' ; Rétablir : ' + voir(e2) + ')'); }
  /* k3 */
  { await scene(p); const at = await disque(p), n = n0();
    const mi = await geste(p, [at(0), at(20), at(40), at(60), at(80)], 2, touche(p, 'Control+z')), e1 = await etat(p);
    await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 120); const e2 = await etat(p);
    R.ok(mi.R1.a === 40 && mi.u === 2 && mi.r === 0 && !mi.msg && e1.R1.a === 80 && e1.u === 2 && e1.r === 0,
      'k3 : Ctrl+Z au milieu du disque : rien n\'est défait ; angle du lever, un pas (' + voir(mi) + ' ; au lever : ' + voir(e1) + ')');
    R.ok(e2.R1.a == null && e2.B1.x === -43.2 && e2.u === 1 && A.erreurs.length === n,
      'k3 : « Annuler » rend l\'angle d\'avant (absent) et laisse B1 glissé, aucune erreur (' + voir(e2) + ' ; avant : angle de 80° gardé, B1 annulé)'); }
  /* k4 */
  { await scene(p, {outil: TR}); const q = await centre(p);
    const mi = await geste(p, trace(q), 1, touche(p, 'Control+z')), e1 = await etat(p);
    await p.keyboard.press('Enter'); await C.pause(p, 200); const e2 = await etat(p);
    R.ok(mi.B1.x === -43.2 && mi.u === 1 && mi.br === 1 && !mi.msg && e1.B1.x === -43.2 && e1.br === 2,
      'k4 : Ctrl+Z au milieu d\'un tracé au doigt : B1 reste glissé, le tracé a ses deux points au lever (' + voir(mi) + ' ; au lever : ' + voir(e1) + ' ; avant : B1 annulé, le tracé perdu)');
    R.ok(e2.lns === '2' && e2.br === 0 && e2.u === 2, 'k4 : Entrée ensuite : un tronçon de deux sommets (' + voir(e2) + ')'); }
  /* k5 : Suppr, Retour arrière */
  for (const k of ['Delete', 'Backspace']){
    await scene(p, {sel: 'R1'}); const q = await centre(p), n = n0();
    const mi = await geste(p, glisse(q), 1, touche(p, k)), e1 = await etat(p);
    R.ok(mi.R1 && mi.R1.x === -40.7 && mi.u === 2 && e1.R1 && e1.R1.x === -39.2 && e1.R1.y === 5.5 && e1.n === 2 && e1.u === 2 && A.erreurs.length === n,
      'k5 : ' + (k === 'Delete' ? 'Suppr' : 'Retour arrière') + ' au milieu du glissé de R1 choisi : rien n\'est supprimé, R1 au point du lever, un pas, aucune erreur (' + voir(e1)
      + (A.erreurs.length > n ? ' ; ' + (A.erreurs.length - n) + ' erreurs : ' + A.erreurs[n] : '') + ')');
  }
  /* k5 : « Annuler » de la barre cliqué à la souris */
  { await scene(p, {sel: 'R1'}); const q = await centre(p);
    const b = await p.evaluate(s => { const e = document.querySelector(s), r = e.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2, actif: !e.disabled}; }, BA);
    const mi = await geste(p, glisse(q), 1, async () => { await p.mouse.click(b.x, b.y); await C.pause(p, 150); return etat(p); }), e1 = await etat(p);
    await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 120); const e2 = await etat(p);
    R.ok(b.actif && mi.R1.x === -40.7 && mi.u === 2 && !mi.msg && e1.R1.x === -39.2 && e1.u === 2 && e1.r === 0 && e2.R1.x === -42.2 && e2.B1.x === -43.2,
      'k5 : « Annuler » de la barre (' + (b.actif ? 'actif' : 'grisé') + ') cliqué à la souris au milieu du glissé : rien n\'est défait (' + voir(mi) + ' ; au lever : ' + voir(e1) + ' ; Annuler : ' + voir(e2) + ')'); }
  /* k5, complément : « Supprimer » de la fiche cliqué à la souris au milieu du glissé de R1 choisi d'un toucher (fiche ouverte) ; avant :
     R1 supprimé en plein geste, une exception à chaque pas, deux pas. Témoin : hors d'un geste, le même bouton supprime R1 */
  { await scene(p); const q = await centre(p); await C.toucherCv(p, {x: Math.round(q.x), y: Math.round(q.y)}); await C.pause(p, 400); await effacerMessage(p);
    const bs = () => p.evaluate(() => { const e = document.querySelector('.vc .vc-panneau [data-a="supprimer"]'); if (!e) return null; e.scrollIntoView({block: 'center'});
      const r = e.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2}; });
    const b = await bs(), n = n0();
    const mi = await geste(p, glisse(q), 1, async () => { if (b){ await p.mouse.click(b.x, b.y); await C.pause(p, 150); } return etat(p); }), e1 = await etat(p), ne = A.erreurs.length - n;
    R.ok(b && mi.R1 && mi.R1.x === -40.7 && mi.u === 2 && e1.R1 && e1.R1.x === -39.2 && e1.R1.y === 5.5 && e1.n === 2 && e1.u === 2 && !ne,
      'k5 : « Supprimer » de la fiche cliqué à la souris au milieu du glissé de R1 choisi : rien n\'est supprimé, R1 au point du lever, un pas, aucune erreur (' + voir(e1)
      + (ne ? ' ; ' + ne + ' erreurs : ' + A.erreurs[n] : '') + ')');
    await scene(p); const q3 = await centre(p); await C.toucherCv(p, {x: Math.round(q3.x), y: Math.round(q3.y)}); await C.pause(p, 400); await effacerMessage(p);
    const b2 = await bs(); if (b2){ await p.mouse.click(b2.x, b2.y); await C.pause(p, 150); } const e2 = await etat(p);
    R.ok(b2 && !e2.R1 && e2.n === 1 && e2.u === 2, 'k5 : témoin (scène neuve) : hors d\'un geste, « Supprimer » de la fiche supprime R1 (' + voir(e2) + ')'); }
  /* k5 : « Rétablir » de la barre cliqué à la souris au milieu d'un tracé au doigt, B1 annulé avant */
  { await scene(p, {annulerB1: true, outil: TR}); const q = await centre(p);
    const b = await p.evaluate(() => { const e = document.querySelector('.vc .vc-barre [data-a="refaire"]'), r = e.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2, actif: !e.disabled}; });
    const mi = await geste(p, trace(q), 1, async () => { await p.mouse.click(b.x, b.y); await C.pause(p, 150); return etat(p); }), e1 = await etat(p);
    R.ok(b.actif && mi.B1.x === -42.2 && mi.r === 1 && mi.br === 1 && mi.g === 'trace' && e1.B1.x === -42.2 && e1.r === 1 && e1.br === 2 && e1.lns === '',
      'k5 : « Rétablir » de la barre (' + (b.actif ? 'actif' : 'grisé') + ') cliqué à la souris au milieu d\'un tracé au doigt, B1 annulé avant : rien n\'est rétabli, le tracé continue (' + voir(mi) + ' ; au lever : ' + voir(e1) + ' ; avant : B1 rétabli, le tracé perdu)'); }
  /* k5 : Entrée au milieu d'un tracé */
  { await scene(p, {outil: TR}); const q = await centre(p);
    const mi = await geste(p, trace(q), 1, touche(p, 'Enter')), e1 = await etat(p);
    R.ok(mi.br === 1 && e1.br === 2 && e1.lns === '', 'k5 : Entrée au milieu d\'un tracé au doigt : rien n\'est terminé, le tracé continue (' + voir(mi) + ' ; au lever : ' + voir(e1) + ' ; avant : le tracé perdu)'); }
  /* k5 : témoins */
  { await scene(p, {sel: 'R1'}); const q = await centre(p);
    const mi = await geste(p, glisse(q), 1, touche(p, 'Enter')), e1 = await etat(p);
    R.ok(mi.u === 2 && e1.R1.x === -39.2 && e1.u === 2 && e1.n === 2, 'k5 : témoin, Entrée au milieu d\'un glissé : rien (' + voir(e1) + ')'); }
  { await scene(p, {sel: 'R1'}); const q = await centre(p);
    const b = await p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2}; }, BA);
    await p.evaluate(() => { window.__clics = 0; document.querySelector('.vc .vc-barre [data-a="annuler"]').addEventListener('click', () => { window.__clics++; }); });
    /* second doigt posé sur le bouton puis levé, le premier immobile */
    const mi = await geste(p, glisse(q), 1, async o => { await o.brut([o.pg(o.q), {x: b.x, y: b.y, id: 3}]); await C.pause(p, 60); await o.brut([o.pg(o.q)]);
      await C.pause(p, 150); return etat(p); }), e1 = await etat(p), clics = await p.evaluate(() => window.__clics);
    R.ok(mi.u === 2 && mi.R1.x === -40.7 && e1.R1.x === -39.2 && e1.u === 2 && clics === 0,
      'k5 : témoin, « Annuler » touché d\'un second doigt au milieu du glissé : aucun clic (' + clics + '), rien n\'est défait (' + voir(mi) + ' ; au lever : ' + voir(e1) + ')'); }
}

/* k6 : mesures avant le redimensionnement, juste après (doigt immobile), puis après un pas de 0,5 px. */
const mesure = (p, q) => p.evaluate(q => { const S = window.__vcEd.etat, e = S.doc.el.find(x => x.id === 'R1'), o = S.vue.ecran(e.x, e.y), w = S.vue.monde(q.x, q.y), b = S.brouillon && S.brouillon.pts[0];
  return {o, a: e.p.a, w, bs: b ? S.vue.ecran(b.x, b.y) : null, g: S.geste ? S.geste.type : null, s: S.vue.s, cv: {w: S.vue.w, h: S.vue.h}}; }, q);
/* k6, reprise : R1 à l'écran et son angle, centre de la vue, taille du canevas, bord gauche de la fiche (px du canevas ; null : fermée),
   choix, geste. */
const cadre = p => p.evaluate(() => { const S = window.__vcEd.etat, e = S.doc.el.find(x => x.id === 'R1'), o = S.vue.ecran(e.x, e.y);
  const rc = document.querySelector('.vc .vc-cv').getBoundingClientRect(), pn = document.querySelector('.vc .vc-panneau'), rp = pn && !pn.hidden ? pn.getBoundingClientRect() : null;
  return {o: {x: o.x, y: o.y}, a: e.p.a, cx: S.vue.cx, cy: S.vue.cy, w: S.vue.w, h: S.vue.h, f: rp ? rp.left - rc.left : null, sel: S.sel ? S.sel.id : null, g: S.geste ? S.geste.type : null}; });
/* complément de k6 : bulle de l'angle (px du canevas), fiche (px du canevas ; null : fermée), taille du canevas, geste */
const bulle = p => p.evaluate(() => { const S = window.__vcEd.etat, b = S.disque && S.disque.bulle, rc = document.querySelector('.vc .vc-cv').getBoundingClientRect(),
  pn = document.querySelector('.vc .vc-panneau'), rp = pn && !pn.hidden ? pn.getBoundingClientRect() : null;
  return {b: b ? {x: b.x, y: b.y, w: b.w, h: b.h} : null, f: rp ? {l: rp.left - rc.left, t: rp.top - rc.top, r: rp.right - rc.left, bas: rp.bottom - rc.top} : null,
    w: S.vue.w, h: S.vue.h, g: S.geste ? S.geste.type : null}; });
async function redim(A){
  const p = A.p, n = A.erreurs.length;
  const taille = (w, h) => p.evaluate(([w, h]) => { const v = document.querySelector('.vc'); v.style.width = w ? w + 'px' : ''; v.style.height = h ? h + 'px' : ''; }, [w, h]);
  const cas = async (nom, sc, chemin, im, deux, type, juge, pas) => {
    await scene(p, sc); const at = nom === 'disque' ? await disque(p) : null, q = await centre(p), pts = at ? chemin(at) : chemin(q);
    let m0, m1, m2;
    await geste(p, pts, im, async o => {
      m0 = await mesure(p, o.q);
      await taille(768, 1024); await C.pause(p, 300); m1 = await mesure(p, o.q);
      const q2 = pas ? pas(o.q, q) : {x: o.q.x + 0.5, y: o.q.y}; await o.T('touchMove', q2); await C.pause(p, 80); m2 = await mesure(p, q2);
      if (V) R.info('k6 ' + nom + ' : ' + JSON.stringify({m0, m1, m2}));
    }, deux ? deux(q) : null);
    const e1 = await etat(p); await taille(0, 0); await C.pause(p, 300);
    const ok = m1.cv.w === 768 && m1.cv.h === 1024 && m0.g === type && m1.g === type && m2.g === type, j = juge(m0, m1, m2, e1);
    R.ok(ok && j.ok, 'k6 : ' + nom + ', éditeur passé de 1024 × 768 à 768 × 1024 au milieu du geste (' + m0.cv.w + ' × ' + m0.cv.h + ' → ' + m1.cv.w + ' × ' + m1.cv.h + ', geste ' + m0.g + ', ' + m1.g + ', ' + m2.g + ') : ' + j.t);
  };
  const px = (a, b) => dist(a, b).toFixed(1) + ' px', mpx = (a, b) => (dist(a, b) * S0).toFixed(1) + ' px';
  /* R1 sous le doigt : écart doigt − R1 inchangé (le doigt a fait 0,5 px de plus après) */
  await cas('glissé de R1', {sel: 'R1'}, glisse, 1, null, 'glisser', (m0, m1, m2, e) => {
    const d1 = dist(m0.o, m1.o), d2 = Math.abs(dist(m0.o, m2.o) - 0.5);
    return {ok: d1 < 2 && d2 < 2 && Math.abs(e.R1.x - (-39.2)) < 0.05 && Math.abs(e.R1.y - 5.5) < 0.05,
      t: 'R1 déplacé à l\'écran de ' + d1.toFixed(1) + ' px, puis ' + d2.toFixed(1) + ' px de l\'écart d\'avant ; au lever en ' + e.R1.x + ', ' + e.R1.y + ' (attendu −39,2, 5,5)'};
  });
  await cas('disque', {}, at => [at(0), at(20), at(40)], 2, null, 'glisser', (m0, m1, m2, e) => {
    const d1 = ecartDeg(m1.a, m0.a), d2 = ecartDeg(m2.a, m0.a);
    return {ok: d1 < 1 && d2 < 1 && ecartDeg(e.R1.a, m0.a) < 1, t: 'angle ' + m0.a + '° puis ' + m1.a + '°, ' + m2.a + '° après le pas, ' + e.R1.a + '° au lever'};
  }, (f, c) => { const d = dist(f, c); return {x: f.x + 0.5 * (f.x - c.x) / d, y: f.y + 0.5 * (f.y - c.y) / d}; });
  await cas('tracé au doigt', {outil: TR}, trace, 1, null, 'trace', (m0, m1, m2) => ({ok: dist(m0.bs, m1.bs) < 2 && dist(m0.bs, m2.bs) < 2 && dist(m0.w, m1.w) * S0 < 2 && dist(m0.w, m2.w) * S0 < 2.5,
    t: 'départ du tracé déplacé de ' + px(m0.bs, m1.bs) + ', puis ' + px(m0.bs, m2.bs) + ' ; point sous le doigt de ' + mpx(m0.w, m1.w) + ', puis ' + mpx(m0.w, m2.w)}));
  await cas('vue déplacée', {}, vide, 1, null, 'pan', (m0, m1, m2) => ({ok: dist(m0.w, m1.w) * S0 < 2 && dist(m0.w, m2.w) * S0 < 2,
    t: 'point sous le doigt déplacé de ' + mpx(m0.w, m1.w) + ', puis ' + mpx(m0.w, m2.w)}));
  await cas('pince', {}, pince, 1, d2, 'pince', (m0, m1, m2) => ({ok: dist(m0.w, m1.w) * m0.s < 2 && dist(m0.w, m2.w) * m0.s < 2.5,
    t: 'point sous le premier doigt déplacé de ' + (dist(m0.w, m1.w) * m0.s).toFixed(1) + ' px, puis ' + (dist(m0.w, m2.w) * m0.s).toFixed(1) + ' px ; échelle ' + m0.s.toFixed(1) + ', ' + m2.s.toFixed(1)}));
  /* souris, fenêtre redimensionnée (événement resize) */
  { await scene(p, {sel: 'R1'}); const q = await C.pageCv(p, await centre(p));
    await p.mouse.move(q.x, q.y); await p.mouse.down(); await p.mouse.move(q.x + 60, q.y + 30, {steps: 6});
    const qc = await p.evaluate(([x, y]) => { const b = document.querySelector('.vc .vc-cv').getBoundingClientRect(); return {x: x - b.left, y: y - b.top}; }, [q.x + 60, q.y + 30]);
    const m0 = await mesure(p, qc); await p.setViewportSize({width: 768, height: 1024}); await C.pause(p, 400); const m1 = await mesure(p, qc);
    await p.mouse.move(q.x + 60.5, q.y + 30); await C.pause(p, 80); const m2 = await mesure(p, {x: qc.x + 0.5, y: qc.y});
    await p.mouse.up(); await C.pause(p, 450); const e1 = await etat(p);
    await p.setViewportSize({width: 1024, height: 768}); await C.pause(p, 400);
    const d1 = dist(m0.o, m1.o), d2 = Math.abs(dist(m0.o, m2.o) - 0.5);
    R.ok(m1.cv.w === 768 && m1.cv.h === 1024 && m2.g === 'glisser' && d1 < 2 && d2 < 2 && Math.abs(e1.R1.x - (-40.69)) < 0.05 && e1.u === 2,
      'k6 : glissé de R1 à la souris, fenêtre passée de 1024 × 768 à 768 × 1024 au milieu : R1 déplacé à l\'écran de ' + d1.toFixed(1) + ' px, puis ' + d2.toFixed(1)
      + ' px de l\'écart d\'avant ; au lever en ' + e1.R1.x + ', ' + e1.R1.y + ', ' + e1.u + ' pas (canevas ' + m1.cv.w + ' × ' + m1.cv.h + ')'); }
  /* reprise : au lever, vue d'un redimensionnement hors geste (centre gardé). R1 à 150 px à gauche du centre, choisi d'un toucher (fiche
     ouverte à droite), tourné au disque, éditeur passé en portrait au milieu. Première version : R1 resté en 362, 384, sous sa fiche */
  { await scene(p); await C.regler(p, O.x + 150 / S0, O.y, S0); const at = await disque(p); let c0, c1;
    await geste(p, [at(0), at(20), at(40), at(60), at(80)], 2, async () => { c0 = await cadre(p); await taille(768, 1024); await C.pause(p, 300); c1 = await cadre(p); });
    const c2 = await cadre(p); await taille(0, 0); await C.pause(p, 300);
    const att = {x: c0.o.x - 128, y: c0.o.y + 128}, dc = Math.hypot(c2.cx - c0.cx, c2.cy - c0.cy) * S0;
    R.ok(c1.w === 768 && c1.g === 'glisser' && dist(c0.o, c1.o) < 2 && !c2.g && dc < 0.01 && dist(c2.o, att) < 1 && c2.f != null && c2.o.x <= c2.f - 70 && c2.a === 80 && c2.sel === 'R1',
      'k6 : disque, fiche ouverte, R1 près de son bord, éditeur passé en portrait au milieu : R1 immobile pendant le geste (' + px(c0.o, c1.o) + ') ; au lever, centre de la vue gardé (écart '
      + dc.toFixed(2) + ' px), R1 en ' + Math.round(c2.o.x) + ', ' + Math.round(c2.o.y) + ' (attendu ' + att.x.toFixed(0) + ', ' + att.y.toFixed(0) + '), fiche dès x = '
      + (c2.f == null ? '(fermée)' : Math.round(c2.f)) + ', ' + c2.a + '°, choix ' + c2.sel); }
  /* complément : bulle de l'angle. R1 à 150 px à gauche du centre, choisi d'un toucher (fiche ouverte à droite), tourné au disque jusqu'à
     -90° (poignée à droite de l'anneau, bulle de son côté), éditeur passé en portrait au milieu : la bulle reste hors de la fiche, dans la
     place libre reprise. Avant : place libre d'avant gardée, bulle sous la fiche */
  { await scene(p); await C.regler(p, O.x + 150 / S0, O.y, S0); const at = await disque(p); let b0, b1;
    await geste(p, [at(0), at(-30), at(-60), at(-90), at(-90)], 3, async o => { b0 = await bulle(p); await taille(768, 1024); await C.pause(p, 300);
      const q2 = {x: o.q.x + 0.5, y: o.q.y}; await o.T('touchMove', q2); await C.pause(p, 80); b1 = await bulle(p); });
    await taille(0, 0); await C.pause(p, 300);
    const lib = c => !!(c.b && c.f && c.b.x >= 0 && c.b.y >= 0 && c.b.x + c.b.w <= c.w && c.b.y + c.b.h <= c.h
      && !(c.b.x < c.f.r && c.b.x + c.b.w > c.f.l && c.b.y < c.f.bas && c.b.y + c.b.h > c.f.t));
    const t = c => !c ? '(non mesurée)' : c.b ? 'x de ' + Math.round(c.b.x) + ' à ' + Math.round(c.b.x + c.b.w) + ', y de ' + Math.round(c.b.y) + ' à ' + Math.round(c.b.y + c.b.h)
      + ', fiche dès x = ' + (c.f ? Math.round(c.f.l) : '(fermée)') : '(aucune bulle)';
    R.ok(b0 && b1 && b1.w === 768 && b1.g === 'glisser' && lib(b0) && lib(b1),
      'k6 : bulle de l\'angle, disque mené à -90°, fiche ouverte, éditeur passé en portrait au milieu : bulle hors de la fiche, en paysage (' + t(b0) + ') puis en portrait (' + t(b1) + ')'); }
  /* reprise : éditeur en portrait, R1 choisi d'un toucher (fiche ouverte) puis glissé ; éditeur repassé en paysage au milieu, R1 mené à
     x = 600 (fiche dès 614) : au lever, vue recentrée (R1 128 px plus haut), puis glissée juste assez pour garder R1 à 70 px de sa fiche
     (rendreVisible, D5 de m213) ; R1 au point du lever. Recentrée sans garde : R1 en 728, sous sa fiche ; première version : en 600, 512 */
  { await taille(768, 1024); await C.pause(p, 300); await scene(p); const q = await centre(p), q0 = {x: Math.round(q.x), y: Math.round(q.y)};
    await C.toucherCv(p, q0); await effacerMessage(p); const c0 = await cadre(p); let c1, wl;
    await geste(p, [q0, {x: q0.x + 60, y: q0.y}, {x: q0.x + 120, y: q0.y}], 2, async o => {
      await taille(0, 0); await C.pause(p, 300); c1 = await cadre(p);
      for (let k = 1; k <= 8; k++) await o.T('touchMove', {x: q0.x + 120 + (600 - q0.x - 120) * k / 8, y: q0.y});
      await C.pause(p, 80); wl = await p.evaluate(y => window.__vcEd.etat.vue.monde(600, y), q0.y);
    });
    const c2 = await cadre(p), e2 = await etat(p), dw = Math.hypot(e2.R1.x - wl.x, e2.R1.y - wl.y) * S0;
    R.ok(c0.w === 768 && c0.f != null && c1.w === 1024 && c1.g === 'glisser' && !c2.g && c2.sel === 'R1' && c2.f != null && Math.abs(c2.o.x - (c2.f - 70)) < 1 && Math.abs(c2.o.y - (q0.y - 128)) < 1 && dw < 2,
      'k6 : glissé de R1, fiche ouverte, éditeur repassé en paysage au milieu, R1 mené près de sa fiche : au lever, R1 en ' + Math.round(c2.o.x) + ', ' + Math.round(c2.o.y) + ' (attendu '
      + (c2.f == null ? '?' : Math.round(c2.f - 70)) + ', ' + (q0.y - 128) + ' : 70 px avant la fiche, dès x = ' + (c2.f == null ? '(fermée)' : Math.round(c2.f)) + '), à ' + dw.toFixed(1)
      + ' px du point du lever (canevas ' + c0.w + ' puis ' + c1.w + ' de large, fiche portrait dès ' + (c0.f == null ? '(fermée)' : Math.round(c0.f)) + ')'); }
  R.ok(A.erreurs.length === n, 'k6 : aucune erreur' + (A.erreurs.length > n ? ' : ' + A.erreurs.slice(n, n + 2).join(' | ') : ''));
}

/* k7 : témoins */
async function temoins(A){
  const p = A.p;
  await scene(p, {sel: 'R1'});
  await p.keyboard.press('Control+z'); await C.pause(p, 120); const e1 = await etat(p);
  await p.keyboard.press('Control+Shift+z'); await C.pause(p, 120); const e2 = await etat(p);
  await p.evaluate(() => { window.__vcEd.etat.sel = {id: 'R1', sommet: null}; document.querySelector('.vc').focus(); });
  await p.keyboard.press('Delete'); await C.pause(p, 120); const e3 = await etat(p);
  R.ok(e1.B1.x === -42.2 && e1.u === 0 && e1.r === 1 && e2.B1.x === -43.2 && e2.u === 1 && e2.r === 0 && !e3.R1 && e3.u === 2 && /^Supprimé/.test(e3.msg),
    'k7 : témoin, hors d\'un geste : Ctrl+Z défait (' + voir(e1) + '), Ctrl+Maj+Z rétablit (' + voir(e2) + '), Suppr supprime l\'objet choisi (' + voir(e3) + ')');
  /* éditeur redimensionné hors d'un geste : la vue garde son centre */
  const v0 = await C.vue(p);
  await p.evaluate(() => { const v = document.querySelector('.vc'); v.style.width = '768px'; v.style.height = '1024px'; }); await C.pause(p, 300); const v1 = await C.vue(p);
  await p.evaluate(() => { const v = document.querySelector('.vc'); v.style.width = ''; v.style.height = ''; }); await C.pause(p, 300); const v2 = await C.vue(p);
  R.ok(v1.w === 768 && v1.h === 1024 && v1.cx === v0.cx && v1.cy === v0.cy && v2.cx === v0.cx && v2.cy === v0.cy && v2.w === v0.w,
    'k7 : témoin, éditeur redimensionné hors d\'un geste : le centre de la vue reste au centre (' + [v0, v1, v2].map(v => v.w + ' × ' + v.h + ' en ' + v.cx.toFixed(2) + ', ' + v.cy.toFixed(2)).join(' ; ') + ')');
  /* aperçu du plan ouvert : Ctrl+Z ne défait que ses déplacements (m170) */
  await scene(p); await effacerMessage(p);
  await p.evaluate(() => window.__vcEd.ouvrirApercu());
  await p.waitForFunction(() => { const S = window.__vcEd.etat, o = document.querySelector('.vc .vc-pp'); return !!S.pp && !S.pp.calcul && !!S.pp.rel && !!o && o.getAttribute('aria-busy') !== 'true'; }, null, {timeout: 15000});
  await p.keyboard.press('Control+z'); await C.pause(p, 150); const e4 = await etat(p);
  await p.keyboard.press('Escape'); await C.pause(p, 300); const ferme = await p.evaluate(() => !window.__vcEd.etat.pp);
  R.ok(e4.B1.x === -43.2 && e4.u === 1 && /Rien à annuler dans l'aperçu/.test(e4.msg) && ferme,
    'k7 : témoin, aperçu du plan ouvert : Ctrl+Z ne défait rien du croquis (« ' + e4.msg + ' »), Échap le ferme (' + (ferme ? 'fermé' : 'ouvert') + ')');
}

(async () => {
  const A = await C.ouvrir({viewport: {width: 1024, height: 768}});
  try {
    await C.etudeEtDossier(A.p); await C.ouvrirCroquis(A.p);
    for (const f of [clavier, redim, temoins]){
      try { await f(A); } catch (e){ R.ok(false, f.name + ' : exception du test : ' + (e && e.stack || e)); }
    }
  } finally { await A.fermer(); }
  R.fin();
})();
