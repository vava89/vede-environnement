// Plan centré sur la parcelle du dossier à l'ouverture du croquis (m182 ; souhait 14 de la v1.7.0), dans Chromium. Données fictives :
// étude et dossier de C.etudeEtDossier (« 12 rue Fictive », « 99000 Ville-Exemple »), référence cadastrale posée comme l'import la pose
// (o.refCad), fond fictif de VCroquis.demoDxf() et fonds écrits ici (deux ou cinq parcelles « 106 », voies « … FICTIVE »).
// n1 : dossier « AB 106 », première ouverture sur le fond fictif : repérage trouvé ; vue = vueRepere calculé dans la page, entre 8 et
//      60 px/m ; marque du 106 dans le canevas ; message exact ; cercle orange autour de la marque (pixels lus dans la page), effacé
//      après 3,5 s ; aucune erreur ;
// n2 : constat « AB 107 », dossier « AB 106 » : cadré sur la 107 ;
// n3 : un trait dessiné, la vue changée, fermé puis rouvert : la vue enregistrée, aucun repérage, aucun message ;
// n4 : « AB 999 » : vue d'ajusterVue (calculée dans la page), message exact ; panneau Fond : « Chercher sur le plan » vaut « 999 », sa
//      liste est celle d'une frappe ; après une frappe, le panneau rouvert a son champ vide ;
// n5 : dossier sans référence : vue d'ajusterVue, aucun message ;
// n6 : deux « 106 » dans deux contours : barre « Où est la parcelle AB 106 ? » (deux pastilles aux textes exacts, « Tout le plan »,
//      « Fermer »), aucun message ; la pastille 2 cadre (vueRepere) et passe à aria-pressed true ; « Tout le plan » : vue d'ajusterVue,
//      barre gardée ; « Fermer » : barre effacée ; rouvert, la barre revient, un autre outil l'efface, le retour à la main ne la rend pas ;
// n7 : cinq « 106 » : « La parcelle AB 106 figure à 5 endroits du plan : Fond > Chercher sur le plan » et « Fermer » ; « Chercher »
//      prérempli « 106 », avec la liste d'une frappe (cinq résultats) ;
// n8 : « Sans fond », puis le fond chargé par le panneau Fond : message « Fond chargé : … textes. Plan centré sur la parcelle AB 106 »,
//      vue cadrée ;
// n8 bis : « AB 999 », « Sans fond », puis le fond chargé par le panneau Fond, resté ouvert : message « Fond chargé : … textes.
//      Parcelle AB 999 introuvable sur ce plan : Fond > Chercher sur le plan », vue d'ajusterVue ; « Chercher sur le plan » vaut « 999 »
//      sans rouvrir le panneau, sa liste est celle d'une frappe ;
// n8 ter : cinq « 106 » chargés par le panneau Fond, resté ouvert : barre de renvoi, « Chercher » prérempli « 106 » (cinq résultats)
//      sans rouvrir le panneau ; puis le fond fictif, où la parcelle est trouvée : plan cadré, champ vidé, barre effacée ;
// n9 : constat signé, dossier « AB 106 » : le message du repérage d'abord, l'avis « Constat signé… » ensuite, pas avant 4,25 s (4,3 s,
//      moins 50 ms de tolérance : les instants des messages sont relevés par un MutationObserver) ;
// n10 : aucune erreur dans la console, toutes sections comprises.
// Sur a3b9c90 (avant m182) : 6/27 (seules les gardes passent : l'« aucune erreur » de n1, n3, le champ vide de n4, n5, l'« aucun
// message » de n6 et n10) ; après : 27/27.
// Ni capture ni image : les pixels se lisent dans la page.
// usage : node tests/navigateur/cadrage.js [-v] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('cadrage');
const J = x => JSON.stringify(x);
const erreursToutes = [];
/* signature du technicien fictive : une image vide d'un pixel (comme tests/navigateur/apercu.js) */
const SIG_FICTIVE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

/* ---------- fonds écrits ici : DXF R12, coordonnées en mètres depuis l'origine fictive de la démonstration ---------- */
const ORIG = {x: 1700000, y: 8200000};
const f3 = v => v.toFixed(3);
function groupes(L){ return (c, v) => L.push(('   ' + c).slice(-3), String(v)); }
function parc(x0, y0, x1, y1){
  const L = [], g = groupes(L);
  g(0, 'POLYLINE'); g(8, 'PARCELLE'); g(66, 1); g(10, '0.0'); g(20, '0.0'); g(30, '0.0'); g(70, 1);
  [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(([x, y]) => { g(0, 'VERTEX'); g(8, 'PARCELLE'); g(10, f3(ORIG.x + x)); g(20, f3(ORIG.y + y)); g(30, '0.0'); });
  g(0, 'SEQEND'); g(8, 'PARCELLE');
  return L.join('\r\n') + '\r\n';
}
function texte(lay, s, x, y, h, centre){
  const L = [], g = groupes(L);
  g(0, 'TEXT'); g(8, lay); g(10, f3(ORIG.x + x)); g(20, f3(ORIG.y + y)); g(30, '0.0'); g(40, f3(h)); g(1, s);
  if (centre){ g(72, 1); g(73, 2); g(11, f3(ORIG.x + x)); g(21, f3(ORIG.y + y)); g(31, '0.0'); }
  return L.join('\r\n') + '\r\n';
}
const dxf = ents => '  0\r\nSECTION\r\n  2\r\nENTITIES\r\n' + ents.join('') + '  0\r\nENDSEC\r\n  0\r\nEOF\r\n';
/* deux « 106 », au nord et au sud (400 m) ; une voie près de chacun */
const DOUTE = dxf([parc(0, 0, 20, 30), texte('PARCELLETEX', '106', 8, 15, 2), parc(0, 400, 20, 430), texte('PARCELLETEX', '106', 8, 415, 2),
  texte('VOIETEX', 'RUE DU SUD FICTIVE', 10, -10, 2, true), texte('VOIETEX', 'RUE DU NORD FICTIVE', 10, 440, 2, true)]);
/* cinq « 106 » */
const CINQ = dxf([[100, 400], [0, 400], [0, 200], [50, 0], [0, 100]].map(([x, y]) => parc(x, y, x + 20, y + 30) + texte('PARCELLETEX', '106', x + 8, y + 15, 2)));

/* ---------- outils ---------- */
/* journal des messages de l'éditeur (.vc-toast) : texte et instant (performance.now) de chacun, relevés dès que l'éditeur est dans la
   page ; posé avant l'ouverture du croquis */
async function journal(p){
  await p.evaluate(() => {
    if (window.__msgs) return;
    window.__msgs = [];
    new MutationObserver(recs => {
      const t = performance.now();
      recs.forEach(r => { if (r.type === 'childList' && r.target.classList && r.target.classList.contains('vc-toast')) r.addedNodes.forEach(n => { if (n.nodeType === 3 && n.data) window.__msgs.push({t, msg: n.data}); }); });
    }).observe(document.documentElement, {childList: true, subtree: true});
  });
}
const msgs = p => p.evaluate(() => (window.__msgs || []).slice());
const viderMsgs = p => p.evaluate(() => { if (window.__msgs) window.__msgs.length = 0; });
/* croquis neuf du dossier, sur un fond DXF donné (texte) */
async function ouvrirSur(p, texteDxf){
  await p.click('[data-act="vc-ouvrir"]');
  await p.waitForSelector('#modal-root input[data-m="dxf"]', {state: 'attached', timeout: 8000});
  await p.setInputFiles('#modal-root input[data-m="dxf"]', {name: 'plan-fictif.dxf', mimeType: 'application/octet-stream', buffer: Buffer.from(texteDxf, 'utf8')});
  await p.waitForSelector('#modal-root .vc', {timeout: 10000});
  await C.pause(p, 500);
}
/* clic sur un élément s'il existe (sur une version sans lui, rien) */
async function clic(p, sel, ms){ const e = await p.$(sel); if (!e) return false; await e.click(); await C.pause(p, ms == null ? 300 : ms); return true; }
/* état du repérage et vue ; vues attendues calculées dans la page : base (celle d'ajusterVue sur le fond, croquis vide) et, pour une
   référence ref, celle de vueRepere sur le repérage de ref, avec ses marques à l'écran */
const etat = (p, ref) => p.evaluate(ref => {
  const S = window.__vcEd.etat, VC = window.VCroquis, v = S.vue;
  const o = {rep: S.reperage === undefined ? 'absent' : S.reperage, repere: !!S.repere, ouEst: !!S.ouEst, vue: {cx: v.cx, cy: v.cy, s: v.s}, w: v.w, h: v.h};
  const off = VC.decalageFond(S.fond, S.doc) || {x: 0, y: 0};
  if (S.fond){ const a = new VC.Vue(v.w, v.h), d = S.fond.bboxDense; a.rot = v.rot; a.ajuster([d[0] + off.x, d[1] + off.y, d[2] + off.x, d[3] + off.y], 40); o.base = {cx: a.cx, cy: a.cy, s: a.s}; }
  if (ref != null){
    try {
      const r = VC.reperer(S.fond, {refCad: ref}, off); o.etatRef = r.etat;
      if (r.etat === 'trouve'){ o.attendue = VC.vueRepere(r, v.w, v.h, v.rot); o.ecran = r.marques.map(m => v.ecran(m.x, m.y)); }
    } catch (e){ o.err = String(e && e.message || e); }
  }
  return o;
}, ref);
const memeVue = (a, b) => !!a && !!b && Math.abs(a.cx - b.cx) <= 1e-6 && Math.abs(a.cy - b.cy) <= 1e-6 && Math.abs(a.s - b.s) <= 1e-9 * Math.max(1, b.s);
const dansCanevas = (q, e) => !!q && q.x >= 0 && q.x <= e.w && q.y >= 0 && q.y <= e.h;
/* points orange (#d4650a) sur le cercle de rayon 22 px autour du point q du canevas : 8 points lus dans la page */
const orange = (p, q) => p.evaluate(q => {
  const cv = document.querySelector('.vc .vc-cv'), d = window.__vcEd.etat.dpr || 1, c = cv.getContext('2d'); let n = 0;
  for (let k = 0; k < 8; k++){
    const a = k * Math.PI / 4, px = c.getImageData(Math.round((q.x + 22 * Math.cos(a)) * d), Math.round((q.y + 22 * Math.sin(a)) * d), 1, 1).data;
    if (Math.abs(px[0] - 212) < 40 && Math.abs(px[1] - 101) < 40 && px[2] < 70) n++;
  }
  return n;
}, q);
/* barre d'aide de l'éditeur */
const barre = p => p.evaluate(() => {
  const a = document.querySelector('.vc .vc-aide'); if (!a) return {visible: false, titre: '', texte: '', pastilles: [], tout: '', fermer: ''};
  const st = a.querySelector('span strong'), sp = a.querySelector('span'), btn = s => { const b = a.querySelector('[data-a="' + s + '"]'); return b ? b.textContent.trim() : ''; };
  return {visible: !a.hidden, titre: st ? st.textContent : '', texte: sp ? sp.textContent : '', tout: btn('ouEstTout'), fermer: btn('ouEstFermer'),
    pastilles: Array.from(a.querySelectorAll('[data-a="ouEst"]')).map(b => ({t: b.textContent.trim(), pressed: b.getAttribute('aria-pressed')}))};
});
/* champ « Chercher sur le plan » du panneau Fond et sa liste */
const champ = p => p.evaluate(() => { const i = document.querySelector('.vc [data-a="chercher"]'), r = document.querySelector('.vc .vc-res'); return {val: i ? i.value : null, html: r ? r.innerHTML : null}; });
async function frappe(p, s){ await p.fill('.vc [data-a="chercher"]', ''); await p.fill('.vc [data-a="chercher"]', s); await C.pause(p, 200); }
/* page du constat du dossier, et retour au dossier */
async function versConstat(p){
  await p.evaluate(() => { const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid); v.statut = 'visitee'; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
  await p.waitForSelector('input[data-cf="refCad"]'); await C.pause(p, 400);
}
async function versDossier(p){
  await p.evaluate(() => { const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid); location.hash = '#/e/' + v.etudeId + '/v/' + v.id; });
  await p.waitForSelector('[data-act="vc-ouvrir"]'); await C.pause(p, 300);
}

/* ---------- n1 et n3 ---------- */
async function premiereOuverture(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await C.ouvrirCroquis(p);
    const e = await etat(p, 'AB 106'), m = await msgs(p), q = e.ecran && e.ecran[0];
    R.ok(!!e.rep && e.rep.etat === 'trouve' && e.repere, 'n1 : dossier « AB 106 », première ouverture : repérage trouvé, repère affiché (' + J(e.rep) + ', repère ' + e.repere + ')');
    R.ok(memeVue(e.vue, e.attendue) && e.vue.s >= 8 && e.vue.s <= 60, 'n1 : vue = vueRepere calculé dans la page, entre 8 et 60 px/m (' + J(e.vue) + ' ; attendue ' + (e.attendue ? J(e.attendue) : e.err || 'aucune') + ')');
    R.ok(dansCanevas(q, e), 'n1 : la marque du 106 est dans le canevas (' + J(q) + ', canevas ' + e.w + ' × ' + e.h + ')');
    R.ok(m.length === 1 && m[0].msg === 'Plan centré sur la parcelle AB 106', 'n1 : message exact « Plan centré sur la parcelle AB 106 » (' + J(m.map(x => x.msg)) + ')');
    const o1 = q ? await orange(p, q) : 0;
    const reste = m.length ? 3500 - (await p.evaluate(() => performance.now()) - m[0].t) : 3500;
    if (reste > 0) await C.pause(p, reste);
    const e2 = await etat(p, null), o2 = q ? await orange(p, q) : 8;
    R.ok(o1 >= 6 && !e2.repere && o2 <= 2, 'n1 : cercle orange autour de la marque (' + o1 + ' points sur 8), effacé après 3,5 s (repère ' + e2.repere + ', ' + o2 + ' points)');
    R.ok(!A.erreurs.length, 'n1 : aucune erreur (' + A.erreurs.slice(0, 2).join(' | ') + ')');
    /* n3 : un trait, la vue changée (zoom arrière), fermé puis rouvert */
    await C.outil(p, {k: 'ln', id: 'tr', pal: 'tr'});
    await C.toucherCv(p, {x: e.w / 2 - 60, y: e.h / 2 + 40}, 600); await C.toucherCv(p, {x: e.w / 2 + 60, y: e.h / 2 + 40}, 600);
    await p.evaluate(() => window.__vcEd.terminerTrace()); await C.pause(p, 300);
    await C.outil(p, {k: 'main'});
    await p.click('.vc [data-a="zoomm"]'); await C.pause(p, 900);
    await C.fermerCroquis(p);
    const enr = await p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); const d = await T.DB.get('plans', T.S.route.vid); return d ? {n: d.el.length, vue: d.vue} : null; });
    await viderMsgs(p);
    await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 1000);
    const e3 = await etat(p, null), m3 = await msgs(p);
    R.ok(!!enr && enr.n >= 1 && !!enr.vue && memeVue(e3.vue, enr.vue) && (e3.rep === 'absent' || e3.rep === null) && !e3.repere && !e3.ouEst && !m3.length,
      'n3 : un trait dessiné, la vue changée, fermé puis rouvert : la vue enregistrée, aucun repérage, aucun message (' + J({enr, vue: e3.vue, rep: e3.rep, msgs: m3.map(x => x.msg)}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n2 ---------- */
async function constatAutre(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'});
    await versConstat(p);
    await p.fill('input[data-cf="refCad"]', 'AB 107'); await C.pause(p, 300);
    const rc = await p.evaluate(() => { const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid); return {constat: v.constat && v.constat.refCad, dossier: v.refCad}; });
    await versDossier(p); await journal(p);
    await C.ouvrirCroquis(p);
    const e = await etat(p, 'AB 107'), m = await msgs(p), q = e.ecran && e.ecran[0];
    R.ok(rc.constat === 'AB 107' && rc.dossier === 'AB 106' && !!e.rep && e.rep.etat === 'trouve' && memeVue(e.vue, e.attendue) && dansCanevas(q, e) && m.length === 1 && m[0].msg === 'Plan centré sur la parcelle AB 107',
      'n2 : constat « AB 107 », dossier « AB 106 » : cadré sur la 107, message exact (' + J({rc, rep: e.rep, vue: e.vue, attendue: e.attendue, msgs: m.map(x => x.msg)}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n4 ---------- */
async function absente(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 999'}); await journal(p);
    await C.ouvrirCroquis(p);
    const e = await etat(p, null), m = await msgs(p);
    R.ok(memeVue(e.vue, e.base) && m.length === 1 && m[0].msg === 'Parcelle AB 999 introuvable sur ce plan : Fond > Chercher sur le plan',
      'n4 : « AB 999 » : vue d\'ajusterVue, message exact (' + J({vue: e.vue, base: e.base, msgs: m.map(x => x.msg)}) + ')');
    await clic(p, '.vc [data-p="calques"]', 400);
    const ch1 = await champ(p); await frappe(p, '999'); const ch2 = await champ(p);
    R.ok(ch1.val === '999' && ch1.html === ch2.html && !!ch2.html, 'n4 : panneau Fond : « Chercher sur le plan » vaut « 999 », sa liste est celle d\'une frappe (' + J({ch1, ch2}) + ')');
    await clic(p, '.vc [data-p="calques"]', 300); await clic(p, '.vc [data-p="calques"]', 300);
    const ch3 = await champ(p);
    R.ok(ch3.val === '', 'n4 : après une frappe, le panneau rouvert a son champ vide (« ' + ch3.val + ' »)');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n5 ---------- */
async function sansReference(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await journal(p);
    await C.ouvrirCroquis(p); await C.pause(p, 600);
    const e = await etat(p, null), m = await msgs(p);
    R.ok(memeVue(e.vue, e.base) && !m.length && !e.repere && !e.ouEst, 'n5 : dossier sans référence : vue d\'ajusterVue, aucun message (' + J({vue: e.vue, base: e.base, msgs: m.map(x => x.msg)}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n6 ---------- */
async function doute(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await ouvrirSur(p, DOUTE);
    const b = await barre(p), m = await msgs(p);
    R.ok(b.visible && b.titre === 'Où est la parcelle AB 106 ?' && J(b.pastilles) === J([{t: '1 · près de RUE DU NORD FICTIVE', pressed: 'false'}, {t: '2 · près de RUE DU SUD FICTIVE', pressed: 'false'}])
      && b.tout === 'Tout le plan' && b.fermer === 'Fermer', 'n6 : deux « 106 » : barre « Où est la parcelle AB 106 ? », deux pastilles (nord puis sud, voie la plus proche), « Tout le plan », « Fermer » (' + J(b) + ')');
    R.ok(!m.length, 'n6 : aucun message (' + J(m.map(x => x.msg)) + ')');
    await clic(p, '.vc .vc-aide [data-a="ouEst"][data-i="1"]');
    const v2 = await p.evaluate(() => {
      const S = window.__vcEd.etat, VC = window.VCroquis, v = S.vue, off = VC.decalageFond(S.fond, S.doc) || {x: 0, y: 0}, o = {vue: {cx: v.cx, cy: v.cy, s: v.s}};
      try { const c = VC.reperer(S.fond, {refCad: 'AB 106'}, off).candidats[1]; o.attendue = VC.vueRepere({cadre: c.cadre, marques: [{x: c.x, y: c.y}]}, v.w, v.h, v.rot); } catch (e){ o.err = String(e.message); }
      return o;
    });
    const b2 = await barre(p);
    R.ok(memeVue(v2.vue, v2.attendue) && J(b2.pastilles.map(x => x.pressed)) === J(['false', 'true']), 'n6 : pastille 2 : vue de vueRepere sur ce candidat, aria-pressed true (' + J({v2, pressed: b2.pastilles.map(x => x.pressed)}) + ')');
    await clic(p, '.vc .vc-aide [data-a="ouEstTout"]');
    const e3 = await etat(p, null), b3 = await barre(p);
    R.ok(memeVue(e3.vue, e3.base) && b3.visible && J(b3.pastilles.map(x => x.pressed)) === J(['false', 'false']), 'n6 : « Tout le plan » : vue d\'ajusterVue, barre gardée (' + J({vue: e3.vue, base: e3.base, b3}) + ')');
    await clic(p, '.vc .vc-aide [data-a="ouEstFermer"]');
    const b4 = await barre(p);
    R.ok(b3.visible && !b4.visible && !b4.pastilles.length && !b4.titre, 'n6 : « Fermer » : la barre affichée s\'efface (' + J(b4) + ')');
    /* rouvert : le croquis vide n'a pas été enregistré, son fond est choisi de nouveau ; la barre revient */
    await C.fermerCroquis(p); await ouvrirSur(p, DOUTE);
    const b5 = await barre(p);
    await C.outil(p, {k: 'tx'}); await C.pause(p, 200); const b6 = await barre(p);
    await C.outil(p, {k: 'main'}); await C.pause(p, 200); const b7 = await barre(p);
    R.ok(b5.visible && b5.titre === 'Où est la parcelle AB 106 ?' && b5.pastilles.length === 2 && !b6.pastilles.length && b6.titre !== b5.titre && !b7.visible && !b7.pastilles.length,
      'n6 : rouvert : la barre revient ; l\'outil Texte l\'efface ; le retour à la main ne la rend pas (' + J({b5: b5.titre, b6: b6.texte, b7}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n7 ---------- */
async function cinqEndroits(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await ouvrirSur(p, CINQ);
    const b = await barre(p);
    R.ok(b.visible && b.texte === 'La parcelle AB 106 figure à 5 endroits du plan : Fond > Chercher sur le plan' && !b.pastilles.length && !b.tout && b.fermer === 'Fermer',
      'n7 : cinq « 106 » : « La parcelle AB 106 figure à 5 endroits du plan : Fond > Chercher sur le plan » et « Fermer » (' + J(b) + ')');
    await clic(p, '.vc [data-p="calques"]', 400);
    const ch1 = await champ(p); await frappe(p, '106'); const ch2 = await champ(p);
    R.ok(ch1.val === '106' && ch1.html === ch2.html && (String(ch2.html).match(/data-a="resultat"/g) || []).length === 5,
      'n7 : « Chercher sur le plan » prérempli « 106 », liste d\'une frappe (cinq résultats) (' + J({val: ch1.val, memeListe: ch1.html === ch2.html}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n8, n8 bis et n8 ter ---------- */
/* fond chargé par le panneau Fond, déjà ouvert : un DXF donné (texte) ; journal des messages vidé avant, message « Fond chargé… » attendu */
async function chargerParPanneau(p, texteDxf){
  await viderMsgs(p);
  await p.setInputFiles('.vc input[data-a="fondFichier"]', {name: 'plan-fictif.dxf', mimeType: 'application/octet-stream', buffer: Buffer.from(texteDxf, 'utf8')});
  await p.waitForFunction(() => (window.__msgs || []).some(x => /^Fond chargé/.test(x.msg)), null, {timeout: 10000}).catch(() => {});
  await C.pause(p, 400);
}
const demoDxf = p => p.evaluate(() => window.VCroquis.demoDxf());
/* message attendu après le chargement : celui de la base (traits, textes, entités non affichées), puis la suite donnée */
const msgFond = (p, suite) => p.evaluate(suite => {
  const f = window.__vcEd.etat.fond; if (!f) return '(aucun fond chargé)';
  const st = f.stats, ign = Object.keys(st.ignores || {}).filter(k => !/^(POINT|VIEWPORT|ATTDEF|SEQEND)$/.test(k));
  return 'Fond chargé : ' + st.lignes + ' traits, ' + st.textes + ' textes' + (ign.length ? ' (non affiché : ' + ign.join(', ') + ')' : '') + suite;
}, suite);
const dernier = m => m.length ? m[m.length - 1].msg : '';
const nbResultats = html => (String(html).match(/data-a="resultat"/g) || []).length;
async function fondCharge(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'});
    await C.ouvrirCroquis(p, {fond: false}); await journal(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, await demoDxf(p));
    const e = await etat(p, 'AB 106'), der = dernier(await msgs(p)), att = await msgFond(p, '. Plan centré sur la parcelle AB 106');
    R.ok(der === att && !!e.rep && e.rep.etat === 'trouve' && memeVue(e.vue, e.attendue), 'n8 : « Sans fond », fond chargé par le panneau Fond : message « ' + att + ' », vue cadrée (' + J({der, rep: e.rep, vue: e.vue, attendue: e.attendue}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n8 bis : le panneau Fond, où le fond se charge, est reconstruit après le repérage : « Chercher sur le plan » y est prérempli tout de
   suite, sans le fermer ni le rouvrir */
async function fondChargeIntrouvable(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 999'});
    await C.ouvrirCroquis(p, {fond: false}); await journal(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, await demoDxf(p));
    const e = await etat(p, null), der = dernier(await msgs(p)), att = await msgFond(p, '. Parcelle AB 999 introuvable sur ce plan : Fond > Chercher sur le plan');
    R.ok(der === att && memeVue(e.vue, e.base), 'n8 bis : « AB 999 », fond chargé par le panneau Fond : message « ' + att + ' », vue d\'ajusterVue (' + J({der, vue: e.vue, base: e.base}) + ')');
    const ch1 = await champ(p); await frappe(p, '999'); const ch2 = await champ(p);
    R.ok(ch1.val === '999' && ch1.html === ch2.html && !!ch2.html, 'n8 bis : « Chercher sur le plan » vaut « 999 » sans rouvrir le panneau, sa liste est celle d\'une frappe (' + J({ch1, ch2}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n8 ter : préremplissage d'un doute à plus de 4 endroits, sans rouvrir le panneau ; puis vidé quand un autre fond donne la parcelle */
async function fondRemplace(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'});
    await C.ouvrirCroquis(p, {fond: false}); await journal(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, CINQ);
    const ch1 = await champ(p), b1 = await barre(p);
    R.ok(ch1.val === '106' && nbResultats(ch1.html) === 5 && b1.texte === 'La parcelle AB 106 figure à 5 endroits du plan : Fond > Chercher sur le plan',
      'n8 ter : cinq « 106 » chargés par le panneau Fond : barre de renvoi, « Chercher sur le plan » prérempli « 106 » (cinq résultats) sans rouvrir le panneau (' + J({val: ch1.val, n: nbResultats(ch1.html), barre: b1.texte}) + ')');
    await chargerParPanneau(p, await demoDxf(p));
    const e = await etat(p, 'AB 106'), ch2 = await champ(p), b2 = await barre(p);
    R.ok(!!e.rep && e.rep.etat === 'trouve' && memeVue(e.vue, e.attendue) && ch2.val === '' && ch2.html === '' && !b2.visible,
      'n8 ter : puis le fond fictif, où la parcelle est trouvée : plan cadré, champ vidé, barre effacée (' + J({rep: e.rep, vue: e.vue, attendue: e.attendue, ch2, barre: b2.visible}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n9 ---------- */
async function constatSigne(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'});
    await versConstat(p);
    await p.fill('input[data-cf="refCad"]', ''); await p.fill('input[data-cf="refCad"]', 'AB 106'); await C.pause(p, 300);
    const sig = await p.evaluate(async s => { const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid), c = v.constat; if (!c) return {signe: false}; c.sigTech = s; await T.ACTIONS['c-lock'](); return {signe: !!c.signeLe}; }, SIG_FICTIVE);
    await versDossier(p); await journal(p);
    await C.ouvrirCroquis(p);
    await p.waitForFunction(() => (window.__msgs || []).length >= 2, null, {timeout: 9000}).catch(() => {});
    const m = await msgs(p), ecart = m.length >= 2 ? m[1].t - m[0].t : -1;
    R.ok(sig.signe && m.length === 2 && m[0].msg === 'Plan centré sur la parcelle AB 106' && /^Constat signé/.test(m[1].msg) && ecart >= 4250,
      'n9 : constat signé : le message du repérage d\'abord, l\'avis « Constat signé… » ensuite, pas avant 4,25 s (4,3 s, moins 50 ms de tolérance de l\'horodatage) (' + J({signe: sig.signe, msgs: m.map(x => x.msg.slice(0, 40)), ecart: Math.round(ecart)}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

(async () => {
  for (const f of [premiereOuverture, constatAutre, absente, sansReference, doute, cinqEndroits, fondCharge, fondChargeIntrouvable, fondRemplace, constatSigne]){
    try { await f(); } catch (e){ R.ok(false, f.name + ' : exception du test : ' + String(e && e.stack || e).split('\n').slice(0, 2).join(' ')); }
  }
  R.ok(!erreursToutes.length, 'n10 : aucune erreur dans la console, toutes sections comprises (' + erreursToutes.slice(0, 3).join(' | ') + ')');
  R.fin();
})();
