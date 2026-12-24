// Double toucher d'une sortie (m201 ; défaut ID1 de la relecture d'ensemble de la v1.7.4, .claude/conception-v173.md ; m202), dans Chromium,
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
// m202 (l'heure d'un toucher est celle de son évènement ; « Plan PDF » de la page du dossier gardé). Préparation lente : attente active
//   de 1,5 s dans le premier output('blob') de la bibliothèque PDF, enregistrement aussitôt (comme dans la PWA). q « Constat PDF », second
//   toucher fait 120 ms après le début de l'attente (clic créé alors, distribué une fois le premier fichier enregistré) : un fichier ; r de
//   même à 1,2 s, avant la fin : un ; s vrais touchers, le second mis en file par le navigateur 120 ms après le début (heures relevées :
//   fait avant la fin, traité après) : un ; t second toucher 2 s après la fin : deux ; s2 (reprise) vrais touchers, le premier fait
//   pendant un gel sans rapport de 1,5 s et traité après lui, le second 300 ms après le premier fichier (plus d'une seconde après le
//   premier toucher, moins d'une seconde après le début de la sortie) : un ; b2 « Fiche PDF » comme q ; u heure d'évènement
//   invraisemblable (nulle, absente, d'une autre base : heure du jour, ou 2 min de retard) : celle du traitement, comme m201 (un fichier
//   à chaque temps) ; Sorties : z0 sauvegarde JSON jamais touchée, la page ramenée à 20 s, une sortie puis, 2 s après, un clic d'heure
//   nulle : deux fichiers (un si 0 était pris pour l'heure du toucher : la règle de l'heure nulle seule) ; « Plan de l'état des lieux » :
//   w comme q et r, x comme s, y comme t, x2 comme s2 ; z comme u, sur la sauvegarde JSON ; n2 « PDF » de l'aperçu comme q ; « Plan PDF »
//   du dossier : v1 double toucher : un ; v2 second toucher 2 s après : deux ; v3 comme q. Sur 78b18c9 (avant m202) : 27/37 (échouent q,
//   r, s, b2, w deux fois, x, n2, v1, v3 : deux fichiers) ; sur la première version de m202 (début gardé : l'heure du toucher) : 35/37
//   (s2, x2 : deux) ; après : 37/37.
// m249 (T5, D6) : « Noter une absence aujourd'hui » de la page du constat, jour de la page fixé (Date seulement). A : second toucher à la
//   même place du bouton, 150 ou 600 ms après le premier : une seule absence, du jour (sur la tablette, le bouton « Retirer la dernière »
//   paraît sous le doigt : le second toucher l'effaçait) ; B : 2 s après, sur « Noter une absence » : une seconde, comme avant ; C : minuit
//   entre les deux touchers, à 300 ms puis à 2 s ; D : « Retirer la dernière » touché deux fois de même : une seule retirée, et rien n'est
//   noté ; E : « Retirer la dernière » 2 s après. Sur c1f3e96 (avant m249) :
//   40/48 (T5 seul : 4/12) ; après : 48/48.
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

/* ---------- m202 : l'heure d'un toucher est celle de son évènement, non celle de son traitement ---------- */
/* préparation lente : le premier output('blob') de la bibliothèque PDF (constat, fiche, plan) fait d'abord une attente active de « ms » ; la
   préparation d'un PDF est synchrone : un toucher fait pendant elle est mis en file et traité après. window.__prep : début et fin de
   l'attente (performance.now) ; à son début, la console reçoit « vt-prep » (Playwright la lit pendant la tâche longue) ; « a » : un clic
   créé pendant l'attente, « a » ms après son début (window.__clic ; son timeStamp est l'heure de sa création), distribué plus tard.
   L'enregistrement se fait aussitôt (window.__VT_SAVE synchrone, comme dans la PWA) : la sortie est finie avant que le toucher mis en
   file soit traité. window.__retablir remet la bibliothèque et l'enregistrement d'avant. */
async function ralentir(p, ms, a){
  await p.evaluate(([ms, a]) => {
    const J0 = window.jspdf.jsPDF, S0 = window.__VT_SAVE;
    window.__prep = null; window.__clic = null;
    window.__retablir = () => { window.jspdf.jsPDF = J0; window.__VT_SAVE = S0; window.__retablir = null; };
    window.__VT_SAVE = (b, n) => { window.__fichiers.push({nom: n, taille: b.size, debut: ''}); return true; };
    const W = function(){
      const d = new J0(...arguments), o = d.output;
      d.output = function(type){
        if (type === 'blob' && !window.__prep){
          const r = window.__prep = {debut: performance.now(), fin: 0};
          console.log('vt-prep');
          for (let t = r.debut; t - r.debut < ms; t = performance.now()) if (a != null && !window.__clic && t - r.debut >= a) window.__clic = new MouseEvent('click', {bubbles: true, cancelable: true});
          r.fin = performance.now();
        }
        return o.apply(d, arguments);
      };
      return d;
    };
    W.API = J0.API; window.jspdf.jsPDF = W;
  }, [ms, a == null ? null : a]);
}
const retablir = p => p.evaluate(() => { if (window.__retablir) window.__retablir(); });
/* préparation lente (1,5 s) ; second toucher fait pendant elle, « a » ms après son début : le clic créé alors est distribué une fois le
   premier fichier enregistré, comme le navigateur le traite après la tâche longue : un fichier (avant m202, l'heure du traitement, plus
   d'une seconde après le premier toucher, la sortie finie, passait la garde : deux) */
async function pendantPreparation(p, nom, sel, ext, a){
  const n0 = await compte(p);
  let c = null;
  await ralentir(p, 1500, a);
  try {
    await unToucher(p, sel);
    await p.waitForFunction(n0 => window.__fichiers.length > n0, n0, {timeout: ATT});
    c = await p.evaluate(s => {
      const e = window.__clic, r = window.__prep; window.__retablir();
      if (!e || !r) return null;
      document.querySelector(s).dispatchEvent(e);
      return {a: Math.round(e.timeStamp - r.debut), fin: Math.round(r.fin - r.debut)};
    }, sel);
  } finally { await retablir(p); }
  const f = await apres(p, n0, 1);
  R.ok(!!c && c.a < c.fin && f.length === 1 && ext.test(f[0]), nom + ' : préparation de 1,5 s, second toucher fait ' + a + ' ms après son début ('
    + (c ? c.a + ' ms ; fin à ' + c.fin + ' ms' : 'clic non créé') + '), traité après le premier fichier, un fichier : ' + dit(f));
}
/* vrais touchers du doigt (Playwright) : le second 120 ms après le début de la préparation lente (signal « vt-prep »), mis en file par le
   navigateur ; l'heure (timeStamp) et le moment du traitement de chaque clic sont relevés : le second est fait avant la fin, traité après */
async function enFile(p, nom, sel, ext){
  const n0 = await compte(p);
  await p.evaluate(s => { const e = document.querySelector(s); if (e) e.scrollIntoView({block: 'nearest'}); }, sel);
  const a = await place(p, sel); if (!a) throw new Error('bouton absent ou caché : ' + sel);
  await p.evaluate(s => { window.__vus = []; window.__vu = e => { if (e.target.closest && e.target.closest(s)) window.__vus.push({ts: e.timeStamp, vu: performance.now()}); }; document.addEventListener('click', window.__vu, true); }, sel);
  let v = null;
  await ralentir(p, 1500);
  try {
    const signal = p.waitForEvent('console', {predicate: m => m.text() === 'vt-prep', timeout: ATT});
    const t1 = p.touchscreen.tap(a.x, a.y);
    await signal; await new Promise(f => setTimeout(f, ECART));
    await Promise.all([t1, p.touchscreen.tap(a.x, a.y)]);
    await p.waitForFunction(n0 => window.__fichiers.length > n0, n0, {timeout: ATT});
    v = await p.evaluate(() => { const r = window.__prep, d = x => Math.round(x - r.debut); return {clics: window.__vus.map(c => d(c.ts) + ' → ' + d(c.vu)), ts: window.__vus.map(c => d(c.ts)), vu: window.__vus.map(c => d(c.vu)), fin: d(r.fin)}; });
  } finally { await p.evaluate(() => { document.removeEventListener('click', window.__vu, true); }); await retablir(p); }
  const f = await apres(p, n0, 1);
  const file = !!v && v.ts.length === 2 && v.ts[1] > 0 && v.ts[1] < v.fin && v.vu[1] >= v.fin;
  R.ok(file && f.length === 1 && ext.test(f[0]), nom + ' : vrais touchers, le second ' + ECART + ' ms après le début d\'une préparation de 1,5 s, mis en file (clics, en ms du début, fait → traité : '
    + (v ? v.clics.join(', ') + ' ; fin à ' + v.fin : '?') + '), un fichier : ' + dit(f));
}
/* préparation lente (1,5 s) ; second toucher 2 s après la fin de la première sortie : deux fichiers (pas de refus abusif) */
async function apresLaFin(p, nom, sel, ext){
  const n0 = await compte(p);
  await ralentir(p, 1500);
  try {
    await unToucher(p, sel);
    await p.waitForFunction(n0 => window.__fichiers.length > n0, n0, {timeout: ATT});
  } finally { await retablir(p); }
  await C.pause(p, 2000);
  await unToucher(p, sel);
  const f = await apres(p, n0, 2);
  R.ok(f.length === 2 && f.every(x => ext.test(x)), nom + ' : préparation de 1,5 s, second toucher 2 s après la fin de la sortie, deux fichiers : ' + dit(f));
}
/* clic distribué d'heure choisie : 0, 'absente' (sans heure) ou 'jour' (Date.now(), heure d'une autre base, en avance) */
const clicA = (p, sel, ts) => p.evaluate(([s, ts]) => {
  const e = new MouseEvent('click', {bubbles: true, cancelable: true});
  Object.defineProperty(e, 'timeStamp', {value: ts === 'jour' ? Date.now() : ts === 'absente' ? undefined : ts});
  document.querySelector(s).dispatchEvent(e);
}, [sel, ts]);
/* performance.now() de la page décalé de d ms ('jeune' : ramené à 20 s) ; 0 le remet */
const horloge = (p, d) => p.evaluate(d => {
  const n = window.__pnow || performance.now.bind(performance), e = d === 'jeune' ? 20000 - n() : d;
  window.__pnow = e ? n : null; performance.now = e ? () => n() + e : n;
}, d);

/* heure d'évènement invraisemblable : la garde prend l'heure du traitement, comme m201. Cinq temps, à 1,5 s d'écart : (1) clic distribué
   d'heure nulle (0), puis 120 ms après un clic sans heure (refusé) ; (2) clic d'une autre base, l'heure du jour (Date.now(), en avance) ;
   (3) vrai toucher (l'heure du jour n'a pas été gardée comme début) ; (4) performance.now() de la page avancé de 2 min (les heures des
   évènements, d'une autre base, ont alors 2 min de retard), vrai toucher ; (5) de même, deux vrais touchers à 120 ms (le second refusé).
   Un fichier à chaque temps. Les heures gardées par la garde restent en avance de 2 min : la sortie touchée ne sert plus ensuite. */
async function invraisemblable(p, nom, sel, ext){
  const temps = [
    ['nulle, puis absente à 120 ms', async () => { await clicA(p, sel, 0); await C.pause(p, ECART); await clicA(p, sel, 'absente'); }],
    ['heure du jour', () => clicA(p, sel, 'jour')],
    ['vrai toucher', () => unToucher(p, sel)],
    ['2 min de retard', async () => { await horloge(p, 120000); await unToucher(p, sel); }],
    ['2 min de retard, deux touchers à 120 ms', () => deuxTouchers(p, sel, ECART)],
  ];
  const n0 = await compte(p), par = [];
  let n = n0;
  try {
    for (const [, fn] of temps){
      await C.pause(p, 1500); await fn(); await C.pause(p, 600);
      const m = await compte(p); par.push(m - n); n = m;
    }
    await C.pause(p, 900);
  } finally { await horloge(p, 0); }
  const f = await noms(p, n0);
  R.ok(par.join() === '1,1,1,1,1' && f.length === 5 && f.every(x => ext.test(x)), nom + ' : heure d\'évènement invraisemblable, celle du traitement (comme m201), un fichier à chaque temps ('
    + temps.map((t, i) => t[0] + ' : ' + (par[i] == null ? '?' : par[i])).join(' ; ') + ') : ' + dit(f));
}

/* heure nulle, sur une sortie rapide encore jamais touchée (rien de gardé), la page ramenée à 20 s, où seule la règle de l'heure nulle
   écarte 0 (la règle des 60 s le laisse) : une sortie (clic sans heure), puis 2 s après le fichier un clic d'heure nulle, daté de son
   traitement : deux fichiers (un seul si 0 était pris pour l'heure du toucher : avant la fin de la sortie précédente) */
async function heureNulle(p, nom, sel, ext){
  const n0 = await compte(p);
  await horloge(p, 'jeune');
  try {
    await clicA(p, sel, 'absente');
    await p.waitForFunction(n0 => window.__fichiers.length > n0, n0, {timeout: ATT}).catch(() => {});
    await C.pause(p, 2000); await clicA(p, sel, 0); await C.pause(p, 600);
  } finally { await horloge(p, 0); }
  const f = await apres(p, n0, 2, 600);
  R.ok(f.length === 2 && f.every(x => ext.test(x)), nom + ' : la page ramenée à 20 s, une sortie, puis 2 s après un clic d\'heure nulle : deux fichiers : ' + dit(f));
}

/* m202, reprise : premier toucher fait pendant un gel sans rapport (une autre tâche longue : attente active de 1,5 s ; toucher 150 ms
   après son début), traité après lui ; second toucher 300 ms après le premier fichier : plus d'une seconde après le premier toucher et
   après la fin de la sortie, mais moins d'une seconde après son vrai début (le traitement du premier) : un fichier (la première version
   de m202 comptait la seconde depuis le toucher : deux). Heures relevées, en ms du début du gel : chaque clic fait → traité, fin du gel,
   premier fichier enregistré */
async function apresGel(p, nom, sel, ext){
  const n0 = await compte(p);
  await p.evaluate(s => { const e = document.querySelector(s); if (e) e.scrollIntoView({block: 'nearest'}); }, sel);
  const a = await place(p, sel); if (!a) throw new Error('bouton absent ou caché : ' + sel);
  await p.evaluate(s => {
    const S0 = window.__VT_SAVE;
    window.__vus = []; window.__tFichier = 0;
    window.__vu = e => { if (e.target.closest && e.target.closest(s)) window.__vus.push({ts: e.timeStamp, vu: performance.now()}); };
    document.addEventListener('click', window.__vu, true);
    window.__VT_SAVE = function(){ return Promise.resolve(S0.apply(this, arguments)).then(r => { if (!window.__tFichier) window.__tFichier = performance.now(); return r; }); };
    window.__retablir = () => { document.removeEventListener('click', window.__vu, true); window.__VT_SAVE = S0; window.__retablir = null; };
  }, sel);
  let v = null;
  try {
    const gel = p.evaluate(() => { const g = window.__gel = {debut: performance.now(), fin: 0}; while (performance.now() - g.debut < 1500); g.fin = performance.now(); });
    await new Promise(f => setTimeout(f, 150));
    const t1 = p.touchscreen.tap(a.x, a.y);
    await gel; await t1;
    await p.waitForFunction(n0 => window.__fichiers.length > n0, n0, {timeout: ATT});
    await C.pause(p, 300);
    await p.touchscreen.tap(a.x, a.y); await C.pause(p, 100);
    v = await p.evaluate(() => { const g = window.__gel, d = x => Math.round(x - g.debut); return {clics: window.__vus.map(c => d(c.ts) + ' → ' + d(c.vu)), ts: window.__vus.map(c => d(c.ts)), vu: window.__vus.map(c => d(c.vu)), fin: d(g.fin), fichier: d(window.__tFichier)}; });
  } finally { await retablir(p); }
  const f = await apres(p, n0, 1);
  const cadre = !!v && v.ts.length === 2 && v.ts[0] < v.fin && v.vu[0] >= v.fin && v.ts[1] > v.fichier && v.ts[1] - v.ts[0] > 1000 && v.ts[1] - v.vu[0] < 1000;
  R.ok(cadre && f.length === 1 && ext.test(f[0]), nom + ' : premier toucher fait pendant un gel de 1,5 s sans rapport, traité après lui ; second 300 ms après le premier fichier, moins d\'une seconde après le début de la sortie (clics, en ms du début du gel, fait → traité : '
    + (v ? v.clics.join(', ') + ' ; fin du gel à ' + v.fin + ', fichier à ' + v.fichier : '?') + '), un fichier : ' + dit(f));
}

/* m249 (T5) : jour et heure de la page, pour Date seulement (performance.now() continue) ; '' : les vrais */
const jourPage = (p, iso) => p.evaluate(iso => { const D = window.__D0 || (window.__D0 = window.Date); if (!iso){ window.Date = D; return; }
  const d = new D(iso).getTime() - D.now(), F = function(...a){ return a.length ? new D(...a) : new D(D.now() + d); };
  F.prototype = D.prototype; F.now = () => D.now() + d; F.parse = D.parse; F.UTC = D.UTC; window.Date = F; }, iso);
/* absences de départ l, plus d'une seconde après le dernier toucher ; puis un toucher à la fraction fx de la largeur du bouton sel, le
   second, ms plus tard, à la même place (sel2 : au milieu de ce bouton, là où il est alors) ; jour2 : jour de la page au second ; rend
   « absences ; statut » */
async function deuxAbsences(p, l, sel, fx, ms, o){
  o = o || {}; await C.pause(p, 1100); await jourPage(p, '2026-11-30T' + (o.jour2 ? '23:59:50' : '10:00:00'));
  await p.evaluate(async ([l, sel]) => { const T = window.__VT, v = T.S.visites[0]; v.absences = l; v.statut = l.length ? 'absent' : 'a_visiter'; if (l.length) v.statutAvantMotif = 'a_visiter'; else delete v.statutAvantMotif;
    await T.flushSaves(); await T.render(); document.querySelector(sel).scrollIntoView({block: 'center'}); }, [l, sel]);
  await C.pause(p, 200);
  const r = await p.evaluate(s => { const b = document.querySelector(s).getBoundingClientRect(); return {x: b.left, l: b.width, y: b.top + b.height / 2}; }, sel);
  let q = {x: r.x + r.l * fx, y: r.y};
  await p.touchscreen.tap(q.x, q.y); await C.pause(p, ms);
  if (o.jour2) await jourPage(p, o.jour2);
  if (o.sel2){ q = await place(p, o.sel2); if (!q) throw new Error('bouton absent ou caché : ' + o.sel2); }
  await p.touchscreen.tap(q.x, q.y); await C.pause(p, 500);
  return p.evaluate(async () => { await window.__VT.flushSaves(); const v = window.__VT.S.visites[0]; return ((v.absences || []).join(', ') || 'aucune') + ' ; ' + v.statut; });
}
async function absences(p){
  const N = '[data-act="c-absence"]', R0 = '[data-act="c-absence-undo"]', J = '2026-11-30', K = '2026-12-01';
  const vu = (nom, e, att) => R.ok(e === att, 'm249 T5 ' + nom + ' : absences ' + e + (e === att ? '' : ' (attendu ' + att + ')'));
  try {
    for (const [fx, ou] of [[0.5, 'au milieu'], [0.08, 'à gauche'], [0.92, 'à droite']]) for (const ms of fx === 0.92 ? [600] : [150, 600])
      vu('A « Noter une absence » touché deux fois ' + ou + ', à ' + ms + ' ms', await deuxAbsences(p, [], N, fx, ms), J + ' ; absent');
    vu('B (témoin) « Noter une absence » touché de nouveau 2 s après', await deuxAbsences(p, [], N, 0.5, 2000, {sel2: N}), J + ', ' + J + ' ; absent');
    vu('C « Noter une absence » touché deux fois à gauche, à 300 ms, minuit entre les deux', await deuxAbsences(p, [], N, 0.08, 300, {jour2: K + 'T00:00:01'}), J + ' ; absent');
    vu('C (témoin) de même 2 s après', await deuxAbsences(p, [], N, 0.5, 2000, {sel2: N, jour2: K + 'T00:00:01'}), J + ', ' + K + ' ; absent');
    vu('D « Retirer la dernière » touché deux fois à 150 ms, deux absences notées', await deuxAbsences(p, ['2026-11-28', J], R0, 0.5, 150), '2026-11-28 ; absent');
    vu('D « Retirer la dernière » touché deux fois à 150 ms, une absence notée', await deuxAbsences(p, [J], R0, 0.5, 150), 'aucune ; a_visiter');
    vu('E (témoin) « Retirer la dernière » 2 s après « Noter une absence »', await deuxAbsences(p, [], N, 0.5, 2000, {sel2: R0}), 'aucune ; a_visiter');
  } finally { await jourPage(p, ''); }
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
    await cas('q', () => pendantPreparation(p, 'q « Constat PDF »', CST, PDF, ECART));
    await cas('r', () => pendantPreparation(p, 'r « Constat PDF »', CST, PDF, 1200));
    await cas('s', () => enFile(p, 's « Constat PDF »', CST, PDF));
    await cas('t', () => apresLaFin(p, 't « Constat PDF »', CST, PDF));
    await cas('s2', () => apresGel(p, 's2 « Constat PDF »', CST, PDF));
    await cas('m249 T5', () => absences(p));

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
    await cas('b2', () => pendantPreparation(p, 'b2 « Fiche PDF »', FICHE, PDF, ECART));
    /* la garde de « Fiche PDF » garde ensuite des heures en avance de 2 min : plus de fiche après u */
    await cas('u', () => invraisemblable(p, 'u « Fiche PDF »', FICHE, PDF));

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
    /* m202 : la sauvegarde JSON, rapide, encore jamais touchée dans ce croquis */
    await cas('z0', () => heureNulle(p, 'z0 Sorties, « Sauvegarde du croquis » (JSON)', SO('json'), JSN));
    await cas('h', () => double(p, 'h Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF));
    await cas('i1', () => double(p, 'i Sorties, « Plan d\'avant-projet »', SO('pdfAvp'), PDF));
    await cas('i2', () => double(p, 'i Sorties, « Plan pour la DAO » (DXF)', SO('dxf'), DXF));
    await cas('i3', () => double(p, 'i Sorties, « Sauvegarde du croquis » (JSON)', SO('json'), JSN));
    await cas('j', () => deuxSorties(p, 'j Sorties, état des lieux puis DXF', SO('pdfEdl'), SO('dxf'), PDF, DXF));
    await cas('k', () => deuxSecondes(p, 'k Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF));
    await cas('p', () => deuxSecondes(p, 'p Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF, 300000));
    await cas('l', () => pendant(p, 'l Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF, 1800));
    await cas('m', () => sansBibliotheque(p, 'm Sorties, « Plan de l\'état des lieux »', SO('pdfEdl')));
    await cas('w1', () => pendantPreparation(p, 'w Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF, ECART));
    await cas('w2', () => pendantPreparation(p, 'w Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF, 1200));
    await cas('x', () => enFile(p, 'x Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF));
    await cas('y', () => apresLaFin(p, 'y Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF));
    await cas('x2', () => apresGel(p, 'x2 Sorties, « Plan de l\'état des lieux »', SO('pdfEdl'), PDF));
    /* sur la sauvegarde JSON, qui ne sert plus ensuite (heures gardées en avance de 2 min) */
    await cas('z', () => invraisemblable(p, 'z Sorties, « Sauvegarde du croquis » (JSON)', SO('json'), JSN));

    /* ---------- croquis : aperçu du plan ---------- */
    await cas('n', async () => {
      await unToucher(p, SO('apercu'));
      await p.waitForFunction(() => { const S = window.__vcEd.etat, o = document.querySelector('.vc .vc-pp'); return !!S.pp && !S.pp.calcul && !!S.pp.rel && !!o && o.getAttribute('aria-busy') !== 'true'; }, null, {timeout: ATT});
      await C.pause(p, 500);
      await double(p, 'n aperçu du plan, « PDF »', '.vc .vc-pp [data-pp="pdf"]', PDF);
    });
    await cas('n2', () => pendantPreparation(p, 'n2 aperçu du plan, « PDF »', '.vc .vc-pp [data-pp="pdf"]', PDF, ECART));

    /* ---------- m202 : « Plan PDF » de la page du dossier (le croquis enregistré comme après un geste, puis fermé) ---------- */
    const VCP = '[data-act="vc-pdf"][data-vid="' + ids.v + '"]';
    let ferme = '';
    try {
      if (await p.$('.vc .vc-pp')){ await p.click('.vc .vc-pp [data-pp="fermer"]'); await p.waitForFunction(() => !document.querySelector('.vc .vc-pp'), null, {timeout: ATT}); await C.pause(p, 450); }
      await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
      await C.fermerCroquis(p); await p.waitForSelector(VCP, {timeout: ATT}); await C.pause(p, 500);
    } catch (e){ ferme = 'croquis non fermé : ' + String(e && e.message || e).split('\n')[0]; }
    const plan = fn => async () => { if (ferme) throw new Error(ferme); await fn(); };
    await cas('v1', plan(() => double(p, 'v1 « Plan PDF » du dossier', VCP, PDF)));
    await cas('v2', plan(() => deuxSecondes(p, 'v2 « Plan PDF » du dossier', VCP, PDF)));
    await cas('v3', plan(() => pendantPreparation(p, 'v3 « Plan PDF » du dossier', VCP, PDF, ECART)));
    R.ok(!A.erreurs.length, 'aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 3).join(' | ') : ''));
  } catch (e){ R.ok(false, 'exception du test : ' + (e && e.stack || e)); }
  finally { await A.fermer(); R.fin(); }
})();
