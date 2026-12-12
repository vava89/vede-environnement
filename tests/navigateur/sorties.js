// Double toucher d'une sortie (m201 ; défaut ID1 de la relecture d'ensemble de la v1.7.4, .claude/conception-v173.md), dans Chromium,
// sur des données fictives (« Étude fictive », dossiers « 12 rue Fictive » et « 14 rue Fictive », 99000 Ville-Exemple ; fond fictif et
// croquis de démonstration). Les fichiers sont comptés par window.__VT_SAVE (commun.js), où aboutit aussi le croquis (son telecharger
// est saveFile). Double toucher : deux touchers du doigt sur le même bouton, à 120 ms d'écart.
// Application : a « Constat PDF » (page du constat) : un fichier ; b « Fiche PDF » (page du dossier) : un fichier ; c « Constat PDF » puis
//   « Fiche PDF » à 120 ms : deux ; d « Constat PDF » de deux dossiers à 120 ms (le bouton du second, tel que l'application l'écrit, posé
//   dans la page : aucun écran ne montre les deux) : deux ; e second toucher 2 s après, le premier fichier enregistré : deux ; o de même,
//   l'heure de la tablette (Date.now de la page) reculée de 5 min après le premier fichier (mise à l'heure) : deux ; f enregistrement
//   lent (1,8 s, comme une sortie lourde), second toucher à 1,3 s, la sortie encore en cours : un ; g module PDF absent : aucun fichier,
//   puis, remis, un toucher 1,2 s après le premier : un.
// Croquis : h panneau Sorties, « Plan de l'état des lieux » : un fichier ; i de même « Plan d'avant-projet », « Plan pour la DAO » (DXF)
//   et « Sauvegarde du croquis » (JSON) ; j état des lieux puis DXF à 120 ms : deux ; k second toucher 2 s après : deux ; p de même,
//   l'heure reculée de 5 min : deux ; l enregistrement lent : un ; m bibliothèque PDF absente : rien, puis, remise, un toucher 1,2 s
//   après le premier : un ; n « PDF » de l'aperçu du plan : un fichier.
// Sur b8ccc5c (avant m201) : 10/19 (échouent a, b, f, h, i trois fois, l, n) ; sur la première version de m201, gardes sur Date.now :
// 17/19 (o, p) ; après : 19/19. Gardes essayées à la place, sur les 17 autres contrôles : une seconde seule, 15/17 (f, l) ; « en cours »
// seule, 10/17 (les sept doubles touchers : ici, chaque sortie est finie avant le second toucher).
// usage : node tests/navigateur/sorties.js [-v] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('sorties');
const ATT = 15000, ECART = 120;
const PDF = /\.pdf$/, DXF = /\.dxf$/, JSN = /\.json$/;

async function cas(nom, fn){ try { await fn(); } catch (e){ R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0]); } }
const compte = p => p.evaluate(() => window.__fichiers.length);
const noms = (p, n0) => p.evaluate(n0 => window.__fichiers.slice(n0).map(f => f.nom), n0);
/* centre d'un bouton visible, où un toucher lui arrive ; sinon null */
const place = (p, sel) => p.evaluate(s => {
  const e = document.querySelector(s); if (!e) return null;
  const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, h = document.elementFromPoint(x, y);
  return h && (h === e || e.contains(h)) ? {x, y} : null;
}, sel);
/* toucher du doigt sur sel, puis, ms plus tard, sur sel2 (le même bouton par défaut) ; les deux places lues avant le premier toucher */
async function deuxTouchers(p, sel, ms, sel2){
  sel2 = sel2 || sel;
  await p.evaluate(([s, s2]) => { const e = document.querySelector(s), e2 = document.querySelector(s2); if (e2) e2.scrollIntoView({block: 'center'}); if (e) e.scrollIntoView({block: 'nearest'}); }, [sel, sel2]);
  const a = await place(p, sel), b = await place(p, sel2);
  if (!a || !b) throw new Error('bouton absent ou caché : ' + (a ? sel2 : sel));
  await p.touchscreen.tap(a.x, a.y); await C.pause(p, ms); await p.touchscreen.tap(b.x, b.y);
}
async function unToucher(p, sel){
  await p.evaluate(s => { const e = document.querySelector(s); if (e) e.scrollIntoView({block: 'nearest'}); }, sel);
  const a = await place(p, sel); if (!a) throw new Error('bouton absent ou caché : ' + sel);
  await p.touchscreen.tap(a.x, a.y);
}
/* fichiers enregistrés depuis n0 : le n-ième attendu (ATT au plus), puis « reste » ms, le temps qu'un fichier de trop arrive */
async function apres(p, n0, n, reste){
  await p.waitForFunction(([n0, n]) => window.__fichiers.length >= n0 + n, [n0, n], {timeout: ATT}).catch(() => {});
  await C.pause(p, reste == null ? 1500 : reste);
  return noms(p, n0);
}
const dit = f => f.length + ' fichier(s) ' + JSON.stringify(f);

/* double toucher : un fichier, d'extension ext */
async function double(p, nom, sel, ext){
  const n0 = await compte(p);
  await deuxTouchers(p, sel, ECART);
  const f = await apres(p, n0, 1);
  R.ok(f.length === 1 && ext.test(f[0]), nom + ' : double toucher (' + ECART + ' ms), un fichier : ' + dit(f));
}
/* deux sorties différentes touchées à 120 ms : deux fichiers, l'un selon e1, l'autre selon e2, quel que soit leur ordre d'arrivée */
async function deuxSorties(p, nom, sel, sel2, e1, e2){
  const n0 = await compte(p);
  await deuxTouchers(p, sel, ECART, sel2);
  const f = await apres(p, n0, 2);
  R.ok(f.length === 2 && f[0] !== f[1] && (e1.test(f[0]) && e2.test(f[1]) || e1.test(f[1]) && e2.test(f[0])), nom + ' : deux sorties à ' + ECART + ' ms, deux fichiers : ' + dit(f));
}
/* second toucher 2 s après le premier, le premier fichier enregistré : deux fichiers (geste voulu) ; recul (ms) : l'heure de la tablette
   (Date.now de la page) recule d'autant après le premier fichier (mise à l'heure), ce qui n'y change rien (la garde suit une horloge qui
   ne recule pas) */
async function deuxSecondes(p, nom, sel, ext, recul){
  const n0 = await compte(p), t0 = Date.now();
  await unToucher(p, sel);
  await p.waitForFunction(n0 => window.__fichiers.length > n0, n0, {timeout: ATT}).catch(() => {});
  if (recul) await p.evaluate(r => { const n = Date.now; window.__dateNow = n; Date.now = () => n.call(Date) - r; }, recul);
  try {
    await C.pause(p, Math.max(0, 2000 - (Date.now() - t0)));
    await unToucher(p, sel);
    const f = await apres(p, n0, 2);
    const h = recul ? ', l\'heure de la tablette reculée de ' + recul / 60000 + ' min entre les deux' : '';
    R.ok(f.length === 2 && f.every(x => ext.test(x)), nom + ' : second toucher 2 s après, le premier fichier enregistré' + h + ', deux fichiers : ' + dit(f));
  } finally { if (recul) await p.evaluate(() => { if (window.__dateNow) Date.now = window.__dateNow; }); }
}
/* enregistrement lent (« lent » ms : sortie lourde, ou confirmation de l'enregistrement) : second toucher à 1,3 s, la sortie encore en
   cours : un fichier (une seconde seule ne suffit pas) */
async function pendant(p, nom, sel, ext, lent){
  await p.evaluate(lent => { const f = window.__VT_SAVE; window.__saveVite = f; window.__VT_SAVE = (b, n) => new Promise(ok => setTimeout(ok, lent)).then(() => f(b, n)); }, lent);
  try {
    const n0 = await compte(p);
    await deuxTouchers(p, sel, 1300);
    const f = await apres(p, n0, 1, lent + 1500);
    R.ok(f.length === 1 && ext.test(f[0]), nom + ' : enregistrement de ' + lent + ' ms, second toucher à 1,3 s, pendant la sortie, un fichier : ' + dit(f));
  } finally { await p.evaluate(() => { if (window.__saveVite) window.__VT_SAVE = window.__saveVite; }); }
}
/* bibliothèque PDF absente : le toucher n'enregistre rien ; remise, un toucher 1,2 s après le premier enregistre le fichier (une sortie qui
   échoue ne bloque pas la suivante au-delà de la seconde) */
async function sansBibliotheque(p, nom, sel){
  const n0 = await compte(p), t0 = Date.now();
  let f0 = null;
  await p.evaluate(() => { window.__jspdf = window.jspdf; window.jspdf = undefined; });
  try { await unToucher(p, sel); await C.pause(p, 500); f0 = await noms(p, n0); }
  finally { await p.evaluate(() => { window.jspdf = window.__jspdf; }); }
  await C.pause(p, Math.max(0, 1200 - (Date.now() - t0)));
  await unToucher(p, sel);
  const f = await apres(p, n0, 1);
  R.ok(f0.length === 0 && f.length === 1 && PDF.test(f[0]), nom + ' : bibliothèque PDF absente, aucun fichier (' + f0.length + ') ; remise, un toucher 1,2 s après le premier, un fichier : ' + dit(f));
}

(async () => {
  const A = await C.ouvrir(), p = A.p;
  const ids = {};
  const vers = async (h, sel) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForSelector(sel, {timeout: ATT}); await C.pause(p, 500); };
  try {
    await C.etudeEtDossier(p);
    Object.assign(ids, await p.evaluate(() => { const v = window.__VT.S.visites[0]; return {e: v.etudeId, v: v.id}; }));
    const CST = '[data-act="dl-constat"][data-vid="' + ids.v + '"]', FICHE = '[data-act="dl-fiche"][data-vid="' + ids.v + '"]';

    /* ---------- application : page du constat (constat commencé, comme les autres tests : la page du dossier montre alors son PDF) ---------- */
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.constat = T.constatEval(v, []).c; v.updatedAt = new Date().toISOString(); await T.DB.put('visites', v); });
    await vers('#/e/' + ids.e + '/v/' + ids.v + '/constat', CST);
    await cas('a', () => double(p, 'a « Constat PDF »', CST, PDF));
    await cas('e', () => deuxSecondes(p, 'e « Constat PDF »', CST, PDF));
    await cas('o', () => deuxSecondes(p, 'o « Constat PDF »', CST, PDF, 300000));
    await cas('f', () => pendant(p, 'f « Constat PDF »', CST, PDF, 1800));
    await cas('g', () => sansBibliotheque(p, 'g « Constat PDF »', CST));

    /* ---------- application : page du dossier ---------- */
    await vers('#/e/' + ids.e + '/v/' + ids.v, FICHE);
    await cas('b', () => double(p, 'b « Fiche PDF »', FICHE, PDF));
    await cas('c', () => deuxSorties(p, 'c « Constat PDF » puis « Fiche PDF »', CST, FICHE, /^Constat /, /^(?!Constat ).*\.pdf$/));
    await cas('d', async () => {
      /* second dossier, copie du premier (« 14 rue Fictive », n° 2) ; son bouton « Constat PDF », tel que l'application l'écrit, posé à part
         dans la page (aucun écran ne montre les boutons de deux dossiers) : les deux touchers passent par l'écouteur des data-act */
      ids.v2 = await p.evaluate(async vid => {
        const T = window.__VT, v1 = T.S.visites.find(x => x.id === vid), t = new Date().toISOString(), v2 = JSON.parse(JSON.stringify(v1));
        Object.assign(v2, {id: 'v-sorties-fictif-2', numero: '2', adresse: '14 rue Fictive', ordre: (v1.ordre || 0) + 1, createdAt: t, updatedAt: t});
        await T.DB.put('visites', v2); T.S.visites.push(v2);
        const b = document.querySelector('[data-act="dl-constat"][data-vid="' + vid + '"]').cloneNode(true), d = document.createElement('div');
        b.dataset.vid = v2.id; d.id = 'sorties-second'; d.style.cssText = 'position:fixed;right:12px;top:45%;z-index:50'; d.appendChild(b); document.body.appendChild(d);
        return v2.id;
      }, ids.v);
      try { await deuxSorties(p, 'd « Constat PDF » de deux dossiers', CST, '#sorties-second [data-act="dl-constat"]', /^Constat 1\b/, /^Constat 2\b/); }
      finally { await p.evaluate(() => { const d = document.getElementById('sorties-second'); if (d) d.remove(); }); }
    });

    /* ---------- croquis : panneau Sorties ---------- */
    await C.ouvrirCroquis(p);
    await p.evaluate(() => {
      const ed = window.__vcEd, S = ed.etat, d = window.VCroquis.demoCroquis(S.fond);
      S.doc.el = d.el; S.doc.anomManu = d.anomManu || []; S.doc.decisions = d.decisions || {}; S.doc.ordre = d.ordre || []; S.doc.rot = d.rot || 0; S.doc.echelle = 0;
      S.undo = []; S.redo = []; S.sel = null; S.panneau = null; S.mode = 'edl'; ed.synchroniser();
    });
    await C.pause(p, 300);
    await p.click('.vc .vc-barre [data-p="sorties"]');
    await p.waitForSelector('.vc .vc-pcorps [data-a="pdfEdl"]', {timeout: ATT}); await C.pause(p, 500);
    const SO = a => '.vc .vc-pcorps [data-a="' + a + '"]';
    await cas('h', () => double(p, 'h Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF));
    await cas('i1', () => double(p, 'i Sorties, « Plan d\'avant-projet »', SO('pdfAvp'), PDF));
    await cas('i2', () => double(p, 'i Sorties, « Plan pour la DAO » (DXF)', SO('dxf'), DXF));
    await cas('i3', () => double(p, 'i Sorties, « Sauvegarde du croquis » (JSON)', SO('json'), JSN));
    await cas('j', () => deuxSorties(p, 'j Sorties, état des lieux puis DXF', SO('pdfEdl'), SO('dxf'), PDF, DXF));
    await cas('k', () => deuxSecondes(p, 'k Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF));
    await cas('p', () => deuxSecondes(p, 'p Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF, 300000));
    await cas('l', () => pendant(p, 'l Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF, 1800));
    await cas('m', () => sansBibliotheque(p, 'm Sorties, « Plan de l\'état des lieux »', SO('pdfEdl')));

    /* ---------- croquis : aperçu du plan ---------- */
    await cas('n', async () => {
      await unToucher(p, SO('apercu'));
      await p.waitForFunction(() => { const S = window.__vcEd.etat, o = document.querySelector('.vc .vc-pp'); return !!S.pp && !S.pp.calcul && !!S.pp.rel && !!o && o.getAttribute('aria-busy') !== 'true'; }, null, {timeout: ATT});
      await C.pause(p, 500);
      await double(p, 'n aperçu du plan, « PDF »', '.vc .vc-pp [data-pp="pdf"]', PDF);
    });
    R.ok(!A.erreurs.length, 'aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 3).join(' | ') : ''));
  } catch (e){ R.ok(false, 'exception du test : ' + (e && e.stack || e)); }
  finally { await A.fermer(); R.fin(); }
})();
