// Second toucher rapide au même endroit, dans tout l'éditeur du croquis (m236 ; points 27 et 33 de .claude/conception-mineurs.md ; Q52 a du 23 déc.
// 2026 : « Un second toucher au même endroit, dans les 0,6 seconde, est ignoré. » ; « Le clavier, et un toucher ailleurs, agissent toujours. »),
// dans Chromium : données fictives (dossier « 12 rue Fictive », dessins posés par le test, fond de VCroquis.demoDxf()), sur tablette
// (1 280 × 800) et sur téléphone (390 × 844). Le défaut : le premier toucher change la fiche, la barre d'aide ou ferme un dialogue ; une autre
// commande vient sous le doigt et le second toucher d'un double toucher involontaire l'actionne. L'état comparé, juste avant et juste après le
// second toucher : dessin, décisions, dossier, vue, outil, choix, panneau, mode, réglages, calques, dialogue, annulations, sélecteur de fichier.
// T2 : « Détacher » (fiche, menu de la poignée), « Couper ici », « Couper », « Rejoindre », « Retirer ce point », « Supprimer » d'un tracé dont un
//      point est choisi (le second supprimait tout le tracé), « Séparer », croix de la fiche : à 0,1 s, le second toucher ne change rien, avec un
//      message quand une commande est venue sous le doigt ; à 0,7 s, il agit. « Voir » (Contrôles) : la fiche ouverte garde son message d'avant ;
//      à 1 s, il agit.
// T3 : réponses des dialogues (« Retirer », « Annuler », « Valider »…), puis les mêmes avec une barre amenée exprès sous le doigt : ni zoom, ni
//      sélecteur de fichier, ni autre action ; le fond d'un dialogue ouvert sur un autre ne ferme que le premier (l'autre, où un nom est tapé,
//      ne se ferme plus à côté depuis m254, même à 0,7 s).
// T4, témoins : zoom, rotations, « Annuler », « Rétablir », « + 0,5 m » du rayon d'une zone, touchés trois fois à 0,1 s : chaque toucher compte ;
//      bascule touchée deux fois, même si elle se déplace : revenue à son état ; commande voisine (moins de 48 px) déjà en place : elle agit ;
//      « même endroit » : ignoré à 46 px, agit à 50 px ; Entrée et Espace : jamais filtrés, même sur la commande venue sous le doigt.
//      Depuis m259 : grille posée puis supprimée, « Annuler » deux fois et « Rétablir » deux fois, à 0,1 s et à 1 s : la pastille de « Contrôles »,
//      qui paraît ou s'efface à chaque pas, ne met plus le bouton d'à côté sous le doigt.
// T5 : chaque commande des fiches de tous les objets, des tracés, de Contrôles, des Réglages, des autres panneaux, des palettes, des barres, du
//      menu de la poignée, des dialogues et de l'aperçu, touchée deux fois au même point : événements posés dans la page pour toutes, vrais
//      touchers à 0,1 s pour chaque paire différente (commande touchée, commande ou zone venue sous le doigt). Seules les commandes de REPETES,
//      restées sous le doigt, agissent deux fois.
// T6 (m259) : la barre du haut à douze tailles, de 360 × 640 à 1 280 × 800, debout et couché, pour cinq comptes de cette pastille (vide, « 1 »,
//      « 0 · 2 », « 12 », « 12 · 22 ») : rien ne bouge, aucun bouton hors de la barre ni couvert ; vide, elle n'est ni vue, ni touchée, ni lue ;
//      pleine, elle est vue en entier et lue. Avant m259 : 155/166 (huit de T4, trois de T6) ; après : 166/166.
// Le cas de Contrôles (T1) est dans reprendre.js (31). Quatre pages à la fois. Options : --vue=large ou tel, --partie=gestes (T2 à T4, T6) ou
// scenes (T5), --scenes=<expression> (T5, noms des scènes), --sonde (relevé de T5).
'use strict';
const C = require('./commun.js');
const R = C.rapport('second-toucher'), JS = JSON.stringify, PAN = '.vc .vc-panneau', DLG = '.vc .vc-modal';
const VUES = {large: {width: 1280, height: 800}, tel: {width: 390, height: 844}};
const arg = n => (process.argv.find(x => x.indexOf('--' + n + '=') === 0) || '').slice(n.length + 3), SONDE = process.argv.indexOf('--sonde') >= 0;
/* commandes qui agissent à chaque toucher, restées sous le doigt : zoom, rotations, annuler et rétablir, pas (rayon, orientation, point retiré d'un
   tracé en cours), bascules (barres, palettes, réglages, calques, aperçu), puces d'une fiche, champs de fichier */
const REPETES = ('zoomp zoomm rotg rotd annuler refaire orienter rayon retirerPoint etiqOnOff inverserCoude aide aides aff accr accroches calque fichier summary pal p prop replacerTout'
  + ' onoff masquees plus echelle reperes zoom prec suiv').split(' ');
const MOT = /(vient de se placer|vient de s'ouvrir) sous le doigt/;

/* Outils posés dans la page (window.__doigt) : nom d'une commande, état comparé, remise du dessin, du dossier et de l'éditeur entre deux essais,
   touchers */
function outilsPage(){
  const T = window.__VT, D = window.__doigt = {n: 0, cibles: [], t: [], av: null, fich: 0, snaps: []}, q = s => document.querySelector(s), J = JSON.stringify;
  const vc = () => q('#modal-root .vc') || q('.vc'), etat = () => window.__vcEd.etat, sousPt = z => document.elementFromPoint(z.x, z.y), mot = () => { const t = q('.vc .vc-toast'); return t ? t.textContent : ''; }, taire = () => { const t = q('.vc .vc-toast'); if (t){ t.classList.remove('on'); t.textContent = ''; } };
  const commande = x => x && x.closest('.vc') ? x.closest('button,summary,label') : null;
  /* une commande : son panneau (objet et point choisis) ou son dialogue, sa classe et ses attributs, sans son texte ni son état, qui changent sur
     place (texte : en plus) ; sinon la zone */
  D.nom = (x, texte) => { if (!x) return 'rien'; if (!x.closest('.vc')) return 'hors du croquis'; const m = x.closest('.vc-modal'), b = commande(x), P = x.closest('.vc-panneau'), S = etat();
    if (b){ const i = b.querySelector('input'), d = Object.assign({}, b.dataset, i ? i.dataset : {});
      return (m ? 'dialogue ' : P ? P.dataset.n + (S.sel && S.sel.sommet != null ? '/' + S.sel.sommet : '') + ' ' : '') + (b.className || b.tagName).split(' ')[0].toLowerCase() + ' ' + Object.keys(d).map(k => k + '=' + String(d[k]).slice(0, 24)).join(' ') + (texte ? ' « ' + b.textContent.trim().replace(/\s+/g, ' ').slice(0, 26) + ' »' : ''); }
    return x.closest('.vc-pp') ? 'aperçu' : m ? 'dialogue' : x.closest('.vc-cv') ? 'plan' : /^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName) ? 'champ' : P ? 'panneau' : 'barre'; };
  D.etat = () => { const e = {fich: D.fich, fichiers: (window.__fichiers || []).length, dossier: J(T.S.anoms.map(a => { const b = Object.assign({}, a); delete b.updatedAt; delete b.createdAt; return b; }))}, r = vc(); if (!r){ e.quitte = J(T.S.route) + document.querySelectorAll('#modal-root > *').length; return e; }
    const S = etat(), d = Object.assign({}, S.doc); ['vue', 'maj', 'updatedAt', 'modifie'].forEach(k => { delete d[k]; }); const cp = S.couper ? Object.assign({}, S.couper, {t0: 0, eclaire: 0}) : null;
    Object.assign(e, {dessin: J(d), vue: [S.vue.cx, S.vue.cy, S.vue.s, S.vue.rot].map(x => Math.round((x || 0) * 1e6) / 1e6).join(' '), outil: J(S.outil), choix: J(S.sel), panneau: S.panneau, mode: S.mode, palette: S.palette, accroches: S.accroches, aides: J(S.aides), aff: J(S.aff), ajout: S.ajoutAnom,
      trace: J(S.brouillon), modes: J([S.relier, S.reunir, cp, S.placer, S.aligner, S.ouEst && S.ouEst.choisi, S.cotes && Object.assign({}, S.cotes, {t0: 0})]), calques: S.fond ? S.fond.calques.map(c => c.vis ? 1 : 0).join('') : 'aucun', reseau: !!S.reseau,
      dialogue: [...r.querySelectorAll('.vc-modal')].map(m => m.textContent.slice(0, 60) + [...m.querySelectorAll('[aria-pressed="true"]')].map(b => b.dataset.v).join()).join(' | '), menu: !r.querySelector('.vc-menu').hidden, apercu: S.pp ? J([S.pp.mode, S.pp.masquees, S.pp.reperes, S.pp.feuille, S.pp.z]) : '', pas: S.undo.length + '/' + S.redo.length,
      replis: [...r.querySelectorAll('.vc-pcorps details')].map(x => x.open ? 1 : 0).join('')});
    return e; };
  D.ecart = (a, b) => Object.keys(Object.assign({}, a, b)).filter(k => a[k] !== b[k]);
  /* instantané : ce qu'un essai peut changer */
  D.noter = () => { const S = etat(), s = {doc: J(S.doc), anoms: J(T.S.anoms), vue: {cx: S.vue.cx, cy: S.vue.cy, s: S.vue.s, rot: S.vue.rot}, sel: J(S.sel), panneau: S.panneau, mode: S.mode, aff: J(S.aff), aides: J(S.aides), ajout: S.ajoutAnom, fond: S.fond, reseau: S.reseau, vis: S.fond ? S.fond.calques.map(c => c.vis) : [], undo: S.undo.slice(), redo: S.redo.slice(), ouEst: S.ouEst, exu: S.exutoires.slice()};
    D.snaps.push(s); D.neuf = -1; return D.snaps.length - 1; };
  D.remettre = i => { D.fich = 0; const s = D.snaps[i], ed = window.__vcEd, S = ed.etat; if (D.neuf === i && !D.ecart(D.ref, D.etat()).length){ D.lever(); return; }
    document.querySelectorAll('.vc .vc-modal').forEach(m => m.remove()); if (S.pp) ed.fermerApercu();
    ed.ouvrirPanneau('reglages'); Object.keys(S.doc).forEach(k => { delete S.doc[k]; }); Object.assign(S.doc, JSON.parse(s.doc)); T.S.anoms.splice(0); JSON.parse(s.anoms).forEach(a => T.S.anoms.push(a));
    ['brouillon', 'relier', 'placer', 'aligner', 'cotes', 'copieAv', 'copiesAv', 'pileAv'].forEach(k => { S[k] = null; }); S.dosDe = {}; S.nDos = 0; S.ajoutAnom = s.ajout; S.fond = s.fond; S.reseau = s.reseau; S.exutoires = s.exu.slice(); if (s.fond) s.fond.calques.forEach((c, k) => { c.vis = s.vis[k]; });
    Object.assign(S.aff, JSON.parse(s.aff)); Object.assign(S.aides, JSON.parse(s.aides)); S.mode = s.mode; S.ouEst = s.ouEst; Object.assign(S.vue, s.vue);
    ed.choisirOutil({k: 'main'}); S.sel = null; S.panneau = null; ed.synchroniser(); S.sel = JSON.parse(s.sel); S.panneau = s.panneau; S.undo = s.undo.slice(); S.redo = s.redo.slice(); ed.synchroniser(); S.undo = s.undo.slice(); S.redo = s.redo.slice();
    Object.assign(S.vue, s.vue); ed.redessiner(); const c = q('.vc .vc-pcorps'); if (c) c.scrollTop = 0; D.lever(); D.neuf = i; D.ref = D.etat(); };
  /* gardes des essais d'avant levées, comme par un toucher ailleurs, plus tard (dans le menu de la poignée ouvert : un appui dehors le ferme) */
  D.lever = () => { const S = etat(), r = vc(); ['gardeFiche', 'finAuto', 'avaleRepete', 'clicHors', 'gardeAnom', 'dernierTap', 'dernierePose'].forEach(k => { S[k] = null; }); if (r) r.querySelector(S.menu ? '.vc-menu' : '.vc-titre').dispatchEvent(new PointerEvent('pointerdown', {bubbles: true, clientX: -9999, clientY: -9999})); taire(); };
  D.boutons = sel => [...document.querySelectorAll(sel)].map((b, i) => [i, b]).filter(([i, b]) => b.offsetWidth && !b.disabled).map(([i, b]) => [i, D.nom(b, true), b.dataset.a || b.dataset.pp || (b.dataset.pal ? 'pal' : b.dataset.p ? 'p' : b.dataset.item ? 'item' : b.dataset.m ? 'm' : b.dataset.r ? 'r' : b.dataset.accr ? 'accr' : b.dataset.outil ? 'outil' : b.tagName === 'LABEL' ? (b.querySelector('[type="file"]') ? 'fichier' : 'calque') : b.tagName.toLowerCase())]);
  /* commande n° i du sélecteur amenée sous le doigt : son milieu, vérifié (ou couvert par le fond d'un dialogue) */
  D.viser = (sel, i) => { const b = document.querySelectorAll(sel)[i || 0]; if (!b) return null; if (b.closest('.vc-pcorps,.vc-palette,.vc-accroches,.vc-mboite,.vc-outils') && !(b.closest('.vc-mboite') || {style: {}}).style.transform) b.scrollIntoView({block: 'center', inline: 'nearest'}); const r = b.getBoundingClientRect(), c = b.closest('.vc-pcorps'), z = c ? c.getBoundingClientRect() : {top: 0, bottom: innerHeight};
    const p = {x: Math.round(r.left + r.width / 2), y: Math.round((Math.max(r.top, z.top) + Math.min(r.bottom, z.bottom, innerHeight)) / 2)}, x = sousPt(p); return x && (b.contains(x) || x.matches('.vc-modal')) ? p : null; };
  /* ce qu'un doigt touche : une commande à moins de 16 px du point, quand il n'y en a pas dessous (hors du plan), comme Chromium */
  const doigt = z => { const x = sousPt(z); if (!x || commande(x) || !x.closest('.vc') || x.closest('.vc-cv') || /^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName)) return x; let m = 16, r = x;
    vc().querySelectorAll('button,summary,label').forEach(b => { if (b.disabled) return; const c = b.getBoundingClientRect(), dx = Math.max(c.left + 1 - z.x, 0, z.x - c.right + 1), dy = Math.max(c.top + 1 - z.y, 0, z.y - c.bottom + 1), d = Math.hypot(dx, dy); if (c.width && d < m){ const y = document.elementFromPoint(Math.max(c.left + 1, Math.min(z.x, c.right - 1)), Math.max(c.top + 1, Math.min(z.y, c.bottom - 1))); if (y && b.contains(y)){ m = d; r = y; } } }); return r; };
  /* toucher posé dans la page : appui, lever et clic (un appui compté) sur ce qui est sous le point, ou sur x */
  D.coup = (z, x) => { x = x || sousPt(z); if (x) ['pointerdown', 'pointerup', 'click'].forEach(t => x.dispatchEvent(new (t === 'click' ? MouseEvent : PointerEvent)(t, {bubbles: true, cancelable: true, view: window, clientX: z.x, clientY: z.y, detail: t === 'click' ? 1 : 0, pointerId: 9, pointerType: 'touch', isPrimary: true}))); return x; };
  const releve = (r, x, av) => { const b = commande(x); return Object.assign(r, {sous: D.nom(x), sousT: D.nom(x, true), cmd: !!b && !b.disabled, dialogue: av.dialogue || ''}); };
  /* deux touchers de la page à la suite ; sur le plan venu sous le doigt, le second est laissé aux vrais touchers */
  D.deux = (sel, i) => { const z = D.viser(sel, i); if (!z) return {absent: true}; D.lever(); const dep = D.etat(), r = {touche: D.nom(sousPt(z))}; D.coup(z); const x = doigt(z), av = D.etat(); releve(r, x, av); r.depuis = D.ecart(dep, av); r.change = []; r.message = '';
    if (!/^(plan|hors du croquis|rien)$/.test(r.sous)){ taire(); D.coup(z, x); r.change = D.ecart(av, D.etat()); r.message = mot(); } return r; };
  /* dialogue ouvert : sa réponse amenée au-dessus d'une commande de l'éditeur, comme sur un écran où elles se superposent */
  /* la réponse amenée au-dessus de la commande, puis vérifiée à chaque image ; d'abord, le curseur est posé dans la boîte : posé après, il ferait glisser l'écran avec elle */
  D.poserSur = (rep, cible) => new Promise(ok => { let n = 0, m = 0, bon = 0, x = 0, y = 0; const pas = () => { if (!n && !q('.vc .vc-mboite').contains(document.activeElement) && ++m < 90) return requestAnimationFrame(pas); if (!n && q(cible).closest('.vc-pcorps')) q(cible).scrollIntoView({block: 'nearest'});
    const a = q(rep).getBoundingClientRect(), c = q(cible).getBoundingClientRect(), dx = Math.round(c.left + c.width / 2 - a.left - a.width / 2), dy = Math.round(c.top + c.height / 2 - a.top - a.height / 2);
    bon = dx || dy ? 0 : bon + 1; if (bon > 2 || ++n > 90) return ok(); if (!bon){ x += dx; y += dy; q('.vc .vc-mboite').style.transform = 'translate(' + x + 'px,' + y + 'px)'; } requestAnimationFrame(pas); }; requestAnimationFrame(pas); });
  /* suite de clics de programme sur les mêmes commandes (jamais filtrés) : l'état attendu */
  D.clics = L => { L.forEach(([s, k]) => document.querySelectorAll(s)[k || 0].click()); return D.etat(); };
  /* vrais touchers : état juste avant le dernier, cible de chaque clic */
  D.armer = z => { D.n = 0; D.cibles = []; D.t = []; D.tc = []; D.av = null; D.touche = D.nom(sousPt(z)); D.dep = D.etat(); taire(); };
  window.addEventListener('pointerdown', ev => { if (!ev.isTrusted) return; D.n++; D.t.push(ev.timeStamp); if (D.n >= 2){ const x = document.elementFromPoint(ev.clientX, ev.clientY); D.av = D.etat(); D.r2 = releve({}, x, D.av); taire(); } }, true);
  window.addEventListener('click', ev => { if (!ev.isTrusted) return; D.tc.push(ev.timeStamp); D.cibles.push(D.nom(ev.target)); if (D.cibles.length >= 2 && ev.detail) Object.assign(D.r2 || {}, {sous: D.nom(ev.target), sousT: D.nom(ev.target, true), cmd: !!commande(ev.target)}); }, true);
  window.addEventListener('click', ev => { if (ev.target.type === 'file' && !ev.defaultPrevented){ D.fich++; ev.preventDefault(); } });
  D.finir = n => new Promise(ok => { const t0 = performance.now(), f = () => { if (D.cibles.length >= n || performance.now() - t0 > 160) setTimeout(() => { const ap = D.etat(); ok(Object.assign({touche: D.touche, change: D.ecart(D.av || D.dep, ap), depuis: D.ecart(D.dep, D.av || ap), total: D.ecart(D.dep, ap), message: mot(), ms: D.t.length > 1 ? Math.round(D.t[D.t.length - 1] - D.t[0]) : 0, clics: D.tc.length > 1 ? D.tc[D.tc.length - 1] - D.tc[0] : 1e4}, D.r2 || {})); }, 25); else setTimeout(f, 8); }; f(); });
}

async function page(vue){
  const A = await C.ouvrir({viewport: VUES[vue]}), p = A.p;
  await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false}); await p.evaluate(outilsPage);
  /* m257 : barème des Réglages dans la base aussi, où le panneau « Réglages du croquis » le relit (scène « Réglages ») */
  await p.evaluate(() => window.__VT.DB.put('meta', {k: 'anomBareme', v: {regles: {cunette: 'reserve'}, manu: {}}}));
  const s = await p.context().newCDPSession(p);
  /* sans réponse du navigateur en 20 s (vu une fois, machine très chargée), l'essai échoue au lieu d'attendre toujours */
  const envoyer = (m, o) => { let h; return Promise.race([s.send(m, o), new Promise((ok, non) => { h = setTimeout(() => non(new Error(m + ' : aucune réponse en 20 s')), 20000); })]).finally(() => clearTimeout(h)); };
  const taper = async q => { await envoyer('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x: q.x, y: q.y, id: 1}]}); await envoyer('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []}); };
  /* scène dessinée une fois, puis remise avant chaque essai */
  const poser = async sc => { if (sc.i != null) return;
    await p.evaluate(() => { document.querySelectorAll('.vc .vc-modal').forEach(m => m.remove()); window.__VT.S.anoms.splice(0); });
    await C.injecter(p, Object.assign({el: sc.el, mode: 'edl'}, sc.plus || {}));
    await p.evaluate(sc => { const ed = window.__vcEd; document.querySelector('.vc [data-a="ajuster"]').click(); if (sc.sel) ed.selectionner(sc.sel); if (sc.sommet != null){ ed.etat.sel.sommet = sc.sommet; ed.synchroniser(); } if (sc.panneau) ed.ouvrirPanneau(sc.panneau); }, {sel: sc.sel, sommet: sc.sommet, panneau: sc.panneau});
    if (sc.prep) await sc.prep(A);
    sc.i = await p.evaluate(() => window.__doigt.noter()); };
  const remettre = async sc => { await p.evaluate(i => window.__doigt.remettre(i), sc.i); if (sc.avant) await sc.avant(A); };
  /* n vrais touchers au même point, à ms l'un de l'autre (0,1 s) ; recommencé si la machine a trop tardé entre deux (ou, à 0,7 s, si elle les a rapprochés) */
  const toucher = async (sc, sel, k, n, ms, faire) => { await poser(sc); for (let essai = 0; ; essai++){
    await remettre(sc); const q = await p.evaluate(([sel, k]) => { const D = window.__doigt, z = D.viser(sel, k); if (z){ D.lever(); D.armer(z); } return z; }, [sel, k || 0]); if (!q) return {absent: true};
    for (let j = 0; j < n; j++){ const t0 = Date.now(); await (faire || taper)(q); if (j < n - 1) await p.waitForTimeout(Math.max(20, (ms || 100) - (Date.now() - t0))); }
    const r = await p.evaluate(n => window.__doigt.finir(n), n); if (essai > 2 || (ms > 600 ? r.clics > 620 : r.ms < 450 * (n - 1))) return r; } };
  const souris = q => p.mouse.click(q.x, q.y), stylet = async q => { for (const type of ['mousePressed', 'mouseReleased']) await envoyer('Input.dispatchMouseEvent', {type, x: q.x, y: q.y, button: 'left', clickCount: 1, pointerType: 'pen'}); };
  return Object.assign(A, {vue, taper, souris, stylet, poser, remettre, toucher});
}

/* --- scènes : {nom, el, plus (spécification de C.injecter), sel, sommet, panneau, prep (dans la page, une fois), avant (à chaque essai), dans (sélecteur des boutons)} --- */
const Pt = C.P, clic = s => A => A.p.evaluate(s => { const b = document.querySelector(s); if (!b) throw new Error('absent : ' + s); b.click(); }, s);
const B_PAN = PAN + ' button,' + PAN + ' summary,' + PAN + ' label';
/* x, relié au regard, à la boîte et au collecteur EU */
function chaine(x, plus){ const o = [x, Pt('R1', 'regard', 0, 6), Pt('B', 'boite', 0, 2, {res: 'EU'}), C.J('j', 0, 0)], I = C.index(o); return o.concat([C.L('T1', 'tr', [x.id, 'R1'], I), C.L('T2', 'tr', ['R1', 'B'], I), C.L('T3', 'tr', ['B', 'j'], I), C.L('K', 'col', [[-6, 0], 'j', [6, 0]], I)], plus ? plus(I) : []); }
const scenesObjets = types => types.map(t => ({nom: t, el: chaine(Pt('X', t, 0, 12)), sel: 'X', dans: B_PAN, sauf: a => a === 'recOuvrir'}));

const page1 = (js, x) => A => A.p.evaluate(([js, x]) => new Function('x', 'ed', 'S', js)(x, window.__vcEd, window.__vcEd.etat), [js, x]);
/* tuyau de l'évier au collecteur : W, sommet libre (3, 12), regard R1 (relié), sommet libre (3, 2), raccord j */
function tuyau(p, v){ const o = [Pt('W', 'evier', 0, 12), Pt('R1', 'regard', 3, 7), C.J('j', 0, 0)], I = C.index(o); return o.concat([C.L('T', 'tr', v || ['W', [3, 12], 'R1', [3, 2], 'j'], I, p), C.L('K', 'col', [[-6, 0], 'j', [6, 0]], I)]); }
const coupe = som => async A => { await page1('ed.selectionner(x.id || "T"); S.sel.sommet = x.som; ed.synchroniser(); document.querySelector(".vc .vc-panneau [data-a=sommetCouper]").click(); S.couper.t0 = 0; document.querySelector(".vc .vc-aide [data-a=couperSeul]").click();', {som})(A); };
/* seconde coupe : sur la partie qui garde un sommet libre au milieu */
const coupe2 = page1('const l = S.doc.el.find(e => e.k === "ln" && e.t === "tr" && e.v.length > 2 && e.v.slice(1, -1).some(v => !v.a)), i = l.v.findIndex((v, i) => i > 0 && i < l.v.length - 1 && !v.a); ed.selectionner(l.id); S.sel.sommet = i; ed.synchroniser(); document.querySelector(".vc .vc-panneau [data-a=sommetCouper]").click(); S.couper.t0 = 0; document.querySelector(".vc .vc-aide [data-a=couperSeul]").click();');
const saisie = (id, o, st, nc) => ({id, objId: o, reseau: 'EU', obs: 'Défaut fictif ' + id, preco: 'Travaux fictifs', nc: nc !== false, st});
/* anomalies du dossier : placées (objId) ou non */
const auDossier = L => page1('const T = window.__VT, v = T.VC.ctx.v, d = "2026-01-01T00:00:00.000Z"; x.forEach((o, i) => T.S.anoms.push({id: "fic-" + i, etudeId: v.etudeId, visiteId: v.id, reseau: "EU", observation: "Défaut fictif du dossier " + i, preconisation: "Travaux fictifs", localisation: "", nc: true, photos: [], valide: true, createdAt: d, updatedAt: d, croquis: {objId: o}})); ed.synchroniser();', L);
const bareme = page1('S.doc.bareme = {v: 1, regles: {cunette: "arbitrer"}, manu: {}}; ed.synchroniser();');
/* regards à anomalies : cunette à arbitrer (R1, R2), tampon absent (R3), inaccessible (A1), une écartée, deux saisies, deux au dossier */
function regards(){ const Pv = (id, t, x, y, q) => Pt(id, t, x, y, Object.assign({meth: ['eau'], tampon: 'fonte'}, q || {})), o = [Pv('W', 'wc', 0, 40), Pv('A1', 'regard', 0, 36, {acces: 'non'}), Pv('R1', 'regard', 0, 32, {cunette: 'non'}), Pv('R2', 'regard', 0, 28, {cunette: 'non'}), Pv('R3', 'regard', 0, 24, {tampon: 'absent'}), Pv('B', 'boite', 0, 20, {res: 'EU'}), C.J('j', 0, 14), Pv('E', 'evier', 6, 40)], I = C.index(o);
  return o.concat(o.slice(0, 6).map((x, i) => C.L('L' + i, 'tr', [x.id, o[i + 1].id], I)), [C.L('K', 'col', [[-6, 14], 'j', [6, 14]], I)]); }
const manu = [saisie('m1', 'R3', 'arbitrer'), saisie('m2', 'R1', 'ecartee'), saisie('m3', 'B', 'retenue', false)];
const suite = (...f) => async A => { for (const g of f) await g(A); };
const fond = async A => { const p = A.p; await p.evaluate(() => window.__vcEd.ouvrirPanneau('calques')); const dxf = await p.evaluate(() => window.VCroquis.demoDxf()), F = {name: 'plan-fictif.dxf', mimeType: 'application/octet-stream', buffer: Buffer.from(dxf, 'utf8')};
  await p.setInputFiles(PAN + ' input[data-a="fondFichier"]', F); await p.waitForSelector(PAN + ' [data-a="fondRetirer"]', {state: 'attached'}); await C.pause(p, 300); await p.setInputFiles(PAN + ' input[data-a="reseauFichier"]', F); await p.waitForSelector(PAN + ' [data-a="reseauRetirer"]', {state: 'attached'}); await C.pause(p, 300); };
const replis = page1('document.querySelectorAll(".vc .vc-pcorps details").forEach(d => { d.open = true; });');
/* menu de la poignée du sommet x.i, ou du milieu du segment x.i (k : 'milieu'), au clic droit, comme coupe.js */
const menu = (i, milieu) => async A => { const p = A.p, q = await p.evaluate(([i, m]) => { const S = window.__vcEd.etat, e = S.doc.el.find(x => x.id === S.sel.id), a = e.v[i], b = m ? e.v[i - 1] : a; return S.vue.ecran((a.x + b.x) / 2, (a.y + b.y) / 2); }, [i, milieu]); await C.cliquerCv(p, q, 'right', 20); if (!(await p.$('.vc .vc-menu:not([hidden])'))) throw new Error('menu fermé'); };
const outil = o => page1('ed.choisirOutil(x);', o);
const trace = (o, pts) => page1('ed.choisirOutil(x.o); S.brouillon = {pts: x.pts.map(q => ({x: q[0], y: q[1], a: null}))}; ed.redessiner(); ed.synchroniser(); document.querySelector(".vc [data-a=accroches]").click(); document.querySelector(".vc [data-a=accroches]").click();', {o, pts});
const B_AIDE = '.vc .vc-aide button', B_BAR = '.vc .vc-barre button:not([data-a="retour"]),.vc .vc-outils button,.vc .vc-nav button', B_PAL = '.vc .vc-palette button', B_ACC = '.vc .vc-accroches button', B_MENU = '.vc .vc-menu button';
const sortent = a => a === 'recOuvrir';
function scenesEtats(){
  const L = [], ad = (nom, el, o) => L.push(Object.assign({nom, el, dans: B_PAN, sauf: sortent}, o));
  /* objets : états particuliers */
  ad('descente seule', [Pt('X', 'descente', 0, 12)], {sel: 'X'});
  ad('descente non visitable', chaine(Pt('X', 'descente', 0, 12, {visitable: 'non', cote: 'avant'})), {sel: 'X'});
  const eq = [Pt('X', 'wc', 0, 12), Pt('Y', 'douche', 1.5, 12), Pt('Z', 'lavabo', 0, 13.5)];
  ad('wc et voisins', eq, {sel: 'X'}); ad('wc porteur', eq.map((e, i) => i ? Object.assign({}, e, {p: Object.assign({}, e.p, {etiqAvec: 'X'})}) : e), {sel: 'X'}); ad('douche réunie', eq.map((e, i) => i ? Object.assign({}, e, {p: Object.assign({}, e.p, {etiqAvec: 'X'})}) : e), {sel: 'Y'});
  ad('type inconnu', [Object.assign(Pt('X', 'wc', 0, 12), {t: 'inconnu'})], {sel: 'X'});
  for (const q of ['R1', 'R3', 'B', 'A1']) ad('regards ' + q, regards(), {sel: q, plus: {anomManu: manu}, prep: suite(bareme, auDossier(['R3', null, null, 'B']))});
  for (const q of ['R1', 'B', 'L2']) ad('liste rapide ' + q, regards(), {sel: q, plus: {anomManu: manu}, prep: suite(bareme, auDossier(['R3', null, null, 'B']), page1('ed.selectionner(x); S.ajoutAnom = x; ed.synchroniser();', q))});
  /* tracés */
  for (const i of [null, 0, 1, 2, 3, 4]) ad('tuyau, sommet ' + i, tuyau(), {sel: 'T', sommet: i});
  for (const i of [null, 1]) ad('tuyau en équerre, sommet ' + i, tuyau(null, ['W', [0, 5], 'j']), {sel: 'T', sommet: i});
  ad('drain', tuyau({drain: 'collecte', res: 'EP'}), {sel: 'T'});
  for (const i of [null, 0]) ad('tuyau coupé, bout ' + i, tuyau(), {prep: suite(coupe(1), page1('const l = S.doc.el.find(e => e.id === "T"), f = window.VCroquis; ed.selectionner(l.id); S.sel.sommet = x === null ? null : l.v[0].a === "W" ? l.v.length - 1 : 0; ed.synchroniser();', i))});
  for (const i of [null, 0, 9]) ad('tuyau coupé deux fois, bout ' + i, tuyau(null, ['W', [3, 12], [3, 8], [3, 2], 'j']), {prep: suite(coupe(1), coupe2, page1('const l = S.doc.el.filter(e => e.k === "ln" && e.t === "tr").find(e => e.v.every(v => v.a && v.a !== "W" && v.a !== "j")); ed.selectionner(l.id); S.sel.sommet = x === null ? null : x ? l.v.length - 1 : 0; ed.synchroniser();', i))});
  ad('point de coupe', tuyau(), {prep: suite(coupe(1), page1('const l = S.doc.el.find(e => e.id === "T"), v = l.v.find(v => v.a && v.a !== "W" && v.a !== "R1" && v.a !== "j"); ed.selectionner(v.a);'))});
  for (const i of [null, 1]){ ad('collecteur, sommet ' + i, tuyau(), {sel: 'K', sommet: i}); ad('complément, sommet ' + i, [C.L('X', 'lim', [[0, 0], [4, 0], [4, 4]], {})], {sel: 'X', sommet: i}); }
  ad('escalier', [Object.assign(C.L('X', 'esc', [[0, 0], [4, 0]], {}), {p: {larg: 1, n: 6, cote: 'g', monte: 'fin', st: 'existant'}})], {sel: 'X'});
  ad('texte', [{id: 'X', k: 'tx', x: 0, y: 5, txt: 'Texte fictif', taille: 2.5}], {sel: 'X'});
  /* panneaux */
  for (const m of ['edl', 'avp']) ad('Contrôles ' + m, regards(), {plus: {anomManu: manu, mode: m}, prep: suite(bareme, auDossier(['R3', null, null, 'B']), page1('S.doc.decisions["cunette:R2"] = {st: "ecartee"}; ed.synchroniser(); ed.ouvrirPanneau("controles");'))});
  ad('Constat', regards(), {panneau: 'constat'}); ad('Réglages', regards(), {prep: suite(page1('S.baremeApp = {v: 1, regles: {cunette: "reserve"}, manu: {}}; S.doc.rot = S.vue.rot = .3; ed.synchroniser(); ed.ouvrirPanneau("reglages");'))});
  ad('Sorties', regards(), {panneau: 'sorties'}); ad('Fond, sans fond', regards(), {panneau: 'calques'});
  /* barres, palettes, accrochages, sans et avec panneau */
  const pasDe = page1('const J = JSON.stringify; ed.selectionner("W"); S.undo = []; ["a", "b", "c", "d"].forEach(n => { document.querySelector(".vc .vc-panneau [data-a=prop][data-k=meth]").click(); }); ed.annuler(); ed.annuler();');
  for (const n of [null, 'controles', 'reglages']) ad('barres, panneau ' + n, regards(), {dans: B_BAR, prep: suite(pasDe, page1('S.sel = null; S.panneau = null; ed.synchroniser(); if (x) ed.ouvrirPanneau(x);', n))});
  ad('barres, fiche', regards(), {dans: B_BAR, prep: suite(pasDe, page1('ed.selectionner("R1");'))});
  /* grille posée (une fois l'image du dessin à jour : le toucher lit ses zones), puis supprimée (m259) : chaque pas défait ou refait montre ou efface
     la pastille de « Contrôles » (« 0 · 2 ») */
  const grille = page1('return new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok))).then(() => { ed.choisirOutil({k: "pt", t: "grille", pal: "ep"}); const q = S.vue.ecran(0, 0); ed.tap(q.x, q.y); document.querySelector(".vc .vc-panneau [data-a=supprimer]").click(); });'), PAS = BAR('annuler') + ',' + BAR('refaire');
  ad('grille supprimée', [], {dans: PAS, prep: grille}); ad('grille supprimée, tout défait', [], {dans: PAS, prep: suite(grille, page1('ed.annuler(); ed.annuler();'))});
  for (const k of ['tr', 'eu', 'ep', 'reg', 'equ', 'pub', 'ann']) ad('palette ' + k, regards(), {dans: B_PAL, avant: clic('.vc .vc-o[data-pal="' + k + '"]')});
  ad('accrochages', regards(), {dans: B_ACC, avant: clic('.vc .vc-nav [data-a="accroches"]')});
  /* barre d'aide des modes */
  const ln = {k: 'ln', id: 'tr', pal: 'tr'};
  for (const n of [1, 2, 3]) ad('tracé en cours, ' + n + ' points', regards(), {dans: B_AIDE, avant: trace(ln, [[10, 30], [12, 30], [12, 26]].slice(0, n))});
  ad('réunir', eq, {dans: B_AIDE, sel: 'X', avant: clic(PAN + ' [data-a="etiqReunir"]')});
  ad('couper, toucher', tuyau(), {dans: B_AIDE, sel: 'T', avant: clic(PAN + ' [data-a="couper"]')});
  ad('couper, choix', tuyau(), {dans: B_AIDE, sel: 'T', sommet: 1, avant: suite(clic(PAN + ' [data-a="sommetCouper"]'), page1('S.couper.t0 = 0;'))});
  ad('aligner', regards(), {dans: B_AIDE, panneau: 'calques', avant: clic(PAN + ' [data-a="aligner"]')});
  ad('outil regard', regards(), {dans: B_AIDE, avant: outil({k: 'pt', t: 'regard', pal: 'reg'})});
  ad('cotes, pose', regards(), {dans: B_AIDE, avant: suite(outil({k: 'pt', t: 'regard', pal: 'reg'}), clic('.vc .vc-aide [data-a="cotes"]'))});
  ad('Cotes, mesure', [Pt('X', 'regard', 3, 3), C.L('M', 'lim', [[0, 0], [8, 0]], {})], {sel: 'X', avant: suite(clic(PAN + ' [data-a="cotesObjet"][data-v="mesurer"]'), page1('const q = S.vue.ecran(4, 0); ed.tap(q.x, q.y); if (S.panneau !== "cotes") throw new Error("panneau Cotes absent");'))});
  ad('placer', regards(), {dans: B_AIDE, prep: auDossier([null]), avant: page1('ed.placerAnomalie("fic-0");')});
  /* menu de poignée */
  for (const i of [0, 1, 2]) ad('menu, sommet ' + i, tuyau(), {dans: B_MENU, sel: 'T', avant: menu(i)});
  ad('menu, milieu', tuyau(), {dans: B_MENU, sel: 'T', avant: menu(3, true)});
  ad('menu, bout de coupe', tuyau(), {dans: B_MENU, prep: suite(coupe(1), page1('ed.selectionner("T");')), avant: async A => { const i = await A.p.evaluate(() => { const l = window.__vcEd.etat.doc.el.find(e => e.id === 'T'); return l.v[0].a === 'W' ? l.v.length - 1 : 0; }); await menu(i)(A); }});
  /* aperçu du plan : ses barres, puis sa feuille (« ⋯ », « Masquées », « Échelle ») */
  const pp = async A => { await clic('.vc .vc-pcorps [data-a="apercu"]')(A); await A.p.waitForFunction(() => { const S = window.__vcEd.etat, o = document.querySelector('.vc .vc-pp'); return !!S.pp && !S.pp.calcul && !!S.pp.rel && o.getAttribute('aria-busy') !== 'true'; }, null, {timeout: 15000}); await C.pause(A.p, 60); };
  for (const f of ['', 'plus', 'masquees', 'echelle']) ad('aperçu ' + f, regards(), {dans: '.vc .vc-pp button', panneau: 'sorties', avant: suite(pp, f ? clic('.vc .vc-pp [data-pp="' + f + '"]') : async () => {})});
  /* fond chargé : en dernier (le fond est dans l'instantané) */
  ad('Fond', regards(), {prep: suite(fond, replis), avant: replis}); ad('Fond, calques repliés', regards(), {prep: suite(fond)});
  return L;
}

/* défaut d'un double toucher, '' s'il n'y en a pas : le second n'agit que sur la même commande, restée sous le doigt, si elle est de celles qui se
   répètent ; ignoré sur une commande venue là, il le dit, sauf dans un dialogue que le premier vient d'ouvrir et après l'aperçu (gardes d'avant) */
function juger(r, a){
  /* « La feuille vient de se placer » : garde propre à la feuille de l'aperçu (m172), qu'une machine chargée peut déclencher (elle se replace plus tard que le second toucher) */
  if (r.touche === r.sous) return MOT.test(r.message) && !/^La feuille/.test(r.message) ? 'le second toucher est refusé' : r.change.length && REPETES.indexOf(a) < 0 ? 'agit deux fois (' + r.change.join(', ') + ')' : '';
  return r.change.length ? 'le second toucher agit (' + r.change.join(', ') + ')' : r.cmd && !r.dialogue && !/ pp=/.test(r.touche) && !MOT.test(r.message) ? 'le second toucher est ignoré sans message' : '';
}
const genre = nom => (nom.match(/(^dialogue)|\b(a|k|pal|p|item|m|r|accr|pp|outil)=[^ ]*/g) || [nom]).map(x => /^(a|k|pp|r)=/.test(x) ? x : x.split('=')[0]).join(' ');

/* T5 : toutes les commandes des scènes ; rend les défauts, les paires vues et ce que les commandes restées sous le doigt font deux fois */
async function jouer(A, scenes){
  const p = A.p, B = {n: 0, absentes: 0, reels: 0, fautes: [], paires: {}, repete: {}}, vus = {}, t0 = Date.now();
  while (scenes.length){
    const sc = scenes.shift(), t1 = Date.now(); let nb = 0;
    try { await A.poser(sc); await A.remettre(sc); } catch (e){ B.fautes.push(sc.nom + ' : scène impossible : ' + String(e && e.message || e).slice(0, 160)); continue; }
    for (const [k, nom, a] of await p.evaluate(s => window.__doigt.boutons(s), sc.dans)){
      if (sc.sauf && sc.sauf(a, nom)) continue;
      const dire = (r, quoi, vrai) => B.fautes.push(sc.nom + (vrai ? ', vrai toucher' : '') + ' : ' + nom + ' > ' + (r.sousT || r.sous || '') + ' : ' + quoi); let r;
      if (sc.avant){ await A.remettre(sc); r = await p.evaluate(([s, k]) => window.__doigt.deux(s, k), [sc.dans, k]); } else r = await p.evaluate(([i, s, k]) => { window.__doigt.remettre(i); return window.__doigt.deux(s, k); }, [sc.i, sc.dans, k]);
      nb++; B.n++; if (r.absent){ B.absentes++; continue; } if (r.sous === 'hors du croquis') return Object.assign(B, {quitte: sc.nom + ' : ' + nom}); let q = juger(r, a); if (q) dire(r, q);
      const meme = r.touche === r.sous, paire = meme ? genre(r.touche).split(' ')[0] + ' > idem' : genre(r.touche) + ' > ' + genre(r.sous); if (meme && r.change.length) B.repete[a] = 1;
      if (!B.paires[paire]){ B.paires[paire] = 1; B.reels++; const v = await A.toucher(sc, sc.dans, k, 2); if (!(await p.$('.vc'))) return Object.assign(B, {quitte: sc.nom + ' : ' + nom}); q = juger(v, a); if (q) dire(v, q, true); if (v.sous !== r.sous && SONDE) console.log('  ' + sc.nom + ' : ' + nom + ' > ' + r.sousT + ', vrai toucher : ' + v.sousT); }
      /* dialogue ouvert par cette commande : ses réponses, une fois par question */
      const d = (r.dialogue || '').slice(0, 24); if (d && !sc.dialogue && !vus[d]){ vus[d] = 1; scenes.unshift({nom: sc.nom + ' > ' + nom, dialogue: true, i: sc.i, dans: DLG + ' button', sauf: (b, n) => a === 'docSuppr' && / r=[12]/.test(n), avant: async A => { if (sc.avant) await sc.avant(A); await A.p.evaluate(([s, k]) => document.querySelectorAll(s)[k].click(), [sc.dans, k]); }}); }
    }
    if (SONDE) console.log('# ' + A.vue + ' ' + sc.nom + ' : ' + nb + ' commandes, ' + (Date.now() - t1) / 1000 + ' s');
  }
  return Object.assign(B, {s: Math.round((Date.now() - t0) / 100) / 10});
}

const PA = a => PAN + ' [data-a="' + a + '"]', ME = m => '.vc .vc-menu [data-m="' + m + '"]', NAV = a => '.vc .vc-nav [data-a="' + a + '"]', BAR = a => '.vc .vc-barre [data-a="' + a + '"]';
const dit = r => r.absent ? 'bouton absent' : r.touche + ' > ' + r.sousT + ' ; avant : ' + (r.depuis.join(' ') || 'rien') + ' ; au second : ' + (r.change.join(' ') || 'rien') + (r.message ? ' ; « ' + r.message.slice(0, 60) + '… »' : '');

/* T2 : [scène, bouton, commande venue sous le doigt sur les deux vues, façon de toucher (le doigt), message] */
const GESTES = [['tuyau, sommet 2', PA('sommetDetacher'), 'sommetCouper'], ['tuyau, sommet 2', PA('sommetDetacher'), 'sommetCouper', 'souris'], ['tuyau, sommet 2', PA('sommetDetacher'), 'sommetCouper', 'stylet'], ['menu, sommet 2', ME('detacher')],
  ['tuyau, sommet 1', PA('sommetCouper')], ['tuyau, sommet 1', PA('sommetSuppr')], ['tuyau, sommet 1', PA('supprimer'), 'supprimer'], ['menu, sommet 1', ME('couper')], ['menu, sommet 1', ME('retirer')], ['tuyau, sommet null', PA('couper')],
  ['tuyau coupé, bout null', PA('rejoindre'), 'supprimer'], ['tuyau coupé, bout 0', PA('sommetRejoindre')], ['menu, bout de coupe', ME('rejoindre')], ['complément, sommet 1', PA('sommetSuppr'), 'supprimer'],
  ['douche réunie', PA('etiqSeparer')], ['wc porteur', PA('etiqDefaire'), 'etiqReunir'], ['wc', PA('fermerPanneau')], ['wc', PA('supprimer')],
  /* fiche ouverte : la garde des touchers du plan la protégeait déjà, elle garde son message ; elle compte ses 0,6 s depuis l'ouverture de la fiche,
     jusqu'à 0,1 s après le toucher : le second attend 1 s */
  ['Contrôles edl', PA('voir') + '[data-id="A1"]', '', '', /^La fiche vient de s'ouvrir sous le doigt/]];
async function gestes(A, sc){
  for (const [nom, sel, venu, main, mot] of GESTES){
    const r = await A.toucher(sc(nom), sel, 0, 2, 100, A[main]), t = 'T2 ' + A.vue + ', ' + nom + (main ? ' (' + main + ')' : '') + ' : ';
    R.ok(!r.absent && r.depuis.length && !r.change.length && (!r.cmd || MOT.test(r.message)) && (!mot || mot.test(r.message)) && (!venu || r.cmd && r.sous.indexOf('a=' + venu) > 0), t + dit(r));
    if (r.cmd && !main){ const u = await A.toucher(sc(nom), sel, 0, 2, mot ? 1000 : 700); R.ok(!u.absent && u.change.length && !MOT.test(u.message), t + (mot ? 'à 1 s' : 'à 0,7 s') + ', il agit : ' + dit(u)); }
  }
}

/* T3 : [scène, bouton qui ouvre le dialogue, réponse, commande sous cette réponse] ; la boîte du dialogue est amenée au-dessus d'elle */
const QUESTIONS = [['Fond', PA('fondRetirer'), 1, NAV('zoomm')], ['Fond', PA('fondRetirer'), 0, PAN + ' label:has(input[data-a="fondFichier"])'], ['Fond', PA('fondRetirer'), 0, PAN + ' label:has(input[data-a="calque"])'], ['wc', PA('nivAutre'), 0, NAV('zoomp')], ['wc', PA('nivAutre'), 1, NAV('zoomm')], ['Contrôles edl', PA('recSuppr'), 1, NAV('zoomm')],
  ['Contrôles edl', PA('recSuppr'), 0, PA('dec') + '[data-v="ecartee"]'], ['Réglages', PA('docSuppr'), 0, NAV('rotd')], ['Réglages', PA('baremeReprendre'), 1, NAV('zoomm')]];
async function dialogues(A, sc){
  for (const [nom, bouton, rep, cible] of QUESTIONS){
    const s = sc(nom), b = DLG + ' [data-r="' + rep + '"]'; await A.poser(s);
    const d = Object.assign({}, s, {avant: suite(s.avant || (async () => {}), clic(bouton), A => A.p.evaluate(([b, c]) => window.__doigt.poserSur(b, c), [b, cible]))});
    const r = await A.toucher(d, b, 0, 2), t = 'T3 ' + A.vue + ', ' + nom + ', réponse ' + rep + ' : ';
    R.ok(!r.absent && r.depuis.indexOf('dialogue') >= 0 && r.cmd && !r.change.length && MOT.test(r.message), t + dit(r));
    const u = await A.toucher(d, b, 0, 2, 700); R.ok(!u.absent && u.change.length && !MOT.test(u.message), t + 'à 0,7 s, il agit : ' + dit(u));
  }
  /* le fond du dialogue le ferme aussi : touché au-dessus de « Contrôles » */
  const c = '.vc .vc-barre [data-p="controles"]', s = sc('Fond'), t = 'T3 ' + A.vue + ', fond du dialogue : '; await A.poser(s); const d = Object.assign({}, s, {avant: clic(PA('fondRetirer'))}), r = await A.toucher(d, c, 0, 2), u = await A.toucher(d, c, 0, 2, 700);
  R.ok(!r.absent && r.touche === 'dialogue' && r.depuis.indexOf('dialogue') >= 0 && r.cmd && !r.change.length && MOT.test(r.message), t + dit(r)); R.ok(!u.absent && u.touche === 'dialogue' && u.change.indexOf('panneau') >= 0 && !MOT.test(u.message), t + 'à 0,7 s, « Contrôles » s\'ouvre : ' + dit(u));
  /* deux dialogues : le fond de « Nom proche », qui la ferme, découvre celui de « Nouvelle destination », qui perdrait le nom tapé */
  const n = sc('barres, panneau null'), v = 'T3 ' + A.vue + ', fond de « Nom proche » au-dessus de « Nouvelle destination » : '; await A.poser(n);
  const e = Object.assign({}, n, {avant: suite(page1('S.exutoires = [{id: "fic1", nom: "Fossé de la route", ab: "Fo", art: "le", ep: "arbitrer", cst: "autre"}];'), clic('.vc .vc-o[data-pal="equ"]'), clic('.vc .vc-palette [data-item^="nv:"]'),
    page1('const i = document.querySelector(".vc .vc-mdest input[data-k=nom]"); i.value = "Fossé de la rue"; i.dispatchEvent(new Event("input", {bubbles: true})); document.querySelector(".vc .vc-mdest [data-r=\\"1\\"]").click();'))});
  const nom = () => A.p.evaluate(() => [...document.querySelectorAll('.vc .vc-modal')].map(m => m.querySelector('h3').textContent + ' ' + (m.querySelector('input') || {value: ''}).value).join(' | '));
  const f = await A.toucher(e, '.vc .vc-barre', 0, 2), reste = await nom(), w = await A.toucher(e, '.vc .vc-barre', 0, 2, 700);
  R.ok(!f.absent && f.touche === 'dialogue' && f.depuis.indexOf('dialogue') >= 0 && !f.change.length && reste === 'Nouvelle destination Fossé de la rue', v + 'le second toucher ne ferme pas celui-ci : ' + dit(f) + ' ; reste : ' + (reste || 'rien'));
  const garde = await nom(); R.ok(!w.absent && w.touche === 'dialogue' && w.depuis.indexOf('dialogue') >= 0 && !w.change.length && garde === reste, v + 'à 0,7 s non plus, un nom y est tapé (m254) : ' + dit(w) + ' ; reste : ' + (garde || 'rien'));
}

/* T4 : témoins, comparés aux mêmes commandes actionnées par programme (clics sans appui, jamais filtrés) */
const FOIS = [['barres, panneau null', NAV('zoomp'), 3], ['barres, panneau null', NAV('zoomm'), 3], ['barres, panneau null', NAV('rotg'), 3], ['barres, panneau null', NAV('rotd'), 3], ['barres, panneau null', BAR('annuler'), 2], ['barres, panneau null', BAR('refaire'), 2],
  ['zone', PA('rayon') + '[data-v=".5"]', 3],
  /* la pastille de « Contrôles » paraît, puis s'efface (m259) : à une seconde, rien n'arrêtait un toucher tombé sur le bouton d'à côté */
  ['grille supprimée', BAR('annuler'), 2, 1000], ['grille supprimée', BAR('annuler'), 2], ['grille supprimée, tout défait', BAR('refaire'), 2, 1000], ['grille supprimée, tout défait', BAR('refaire'), 2]];
const BASCULES = [['wc', PA('etiqOnOff')], ['Réglages', PA('aide') + '[data-k="angles"]'], ['Fond', PAN + ' label:has(input[data-a="calque"])'], ['barres, panneau null', '.vc .vc-o[data-pal="tr"]'], ['barres, panneau null', '.vc .vc-barre [data-p="controles"]'],
  /* le panneau redessiné replie la liste des calques : elle monte de 23 px, et le second toucher, 18 px plus haut, la trouve où elle n'était pas */
  ['Fond', PA('aff') + '[data-k="etiquettes"]', [14, 32], 'large']];
const VOISINS = [['barres, panneau null', NAV('zoomp'), NAV('zoomm')], ['barres, panneau null', BAR('annuler'), BAR('refaire')], ['barres, panneau null', '.vc .vc-o[data-pal="tr"]', '.vc .vc-o[data-pal="eu"]'], ['wc', PA('prop') + '[data-k="meth"][data-v="visuel"]', PA('prop') + '[data-k="meth"][data-v="eau"]'],
  /* en biais (coins arrondis), et dont le premier toucher change le texte */
  ['wc', PA('fermerPanneau'), '.vc .vc-barre [data-p="sorties"]', 'large'], ['wc', '.vc .vc-barre [data-p="sorties"]', PA('fermerPanneau'), 'large'], ['Réglages', '.vc .vc-barre [data-p="sorties"]', PA('fermerPanneau'), 'large'],
  ['Fond, calques repliés', PA('reseauRetirer'), PAN + ' label:has([data-a="reseauFichier"])', 'tel']];
async function temoins(A, sc){
  const p = A.p, attendu = async (s, L) => { await A.remettre(s); return p.evaluate(L => window.__doigt.clics(L), L); }, etat = () => p.evaluate(() => window.__doigt.etat()), mot = () => p.evaluate(() => document.querySelector('.vc .vc-toast').textContent), ecart = (a, b) => Object.keys(a).filter(k => a[k] !== b[k]);
  for (const [nom, sel, n, ms] of FOIS){ const r = await A.toucher(sc(nom), sel, 0, n, ms), e = await etat(), x = ecart(e, await attendu(sc(nom), Array(n).fill([sel])));
    R.ok(!r.absent && r.total.length && !x.length && !MOT.test(r.message), 'T4 ' + A.vue + ', ' + nom + ', ' + n + ' touchers' + (ms ? ' à ' + ms / 1000 + ' s' : '') + ', chacun compte : ' + dit(r) + (x.length ? ' ; écart : ' + x.join(' ') : '')); }
  const enfoncee = sel => p.evaluate(s => { const b = document.querySelector(s), i = b.querySelector('input'); return i ? i.checked : b.getAttribute('aria-pressed'); }, sel);
  for (const [nom, sel, haut, vue] of BASCULES){ if (vue && vue !== A.vue) continue; let i = 0; await A.poser(sc(nom)); await A.remettre(sc(nom)); const av = await enfoncee(sel), r = await A.toucher(sc(nom), sel, 0, 2, 100, haut && (q => A.taper({x: q.x, y: q.y - haut[i++ % 2]}))), ap = await enfoncee(sel), e = await etat(), x = ecart(e, await attendu(sc(nom), [[sel], [sel]]));
    R.ok(!r.absent && r.depuis.length && r.change.length && av === ap && !x.length && !MOT.test(r.message), 'T4 ' + A.vue + ', bascule touchée deux fois, revenue à son état (' + av + ', ' + ap + ') : ' + dit(r) + (x.length ? ' ; écart : ' + x.join(' ') : '')); }
  /* deux commandes voisines, déjà en place, touchées près de leur bord commun */
  for (const [nom, a, b, vue] of VOISINS){ if (vue && vue !== A.vue) continue; const s = sc(nom); await A.poser(s); await A.remettre(s);
    const q = await p.evaluate(([a, b]) => { const r = document.querySelector(a), u = document.querySelector(b); r.scrollIntoView({block: 'center'}); const A = r.getBoundingClientRect(), B = u.getBoundingClientRect(), pres = (c, x, y) => ({x: Math.max(c.left + 4, Math.min(x, c.right - 4)), y: Math.max(c.top + 4, Math.min(y, c.bottom - 4))}), P = pres(A, (B.left + B.right) / 2, (B.top + B.bottom) / 2), Q = pres(B, P.x, P.y); window.__doigt.lever(); return [P, Q]; }, [a, b]);
    await A.taper(q[0]); await p.waitForTimeout(60); await A.taper(q[1]); await C.pause(p, 60); const e = await etat(), m = await mot(), x = ecart(e, await attendu(s, [[a], [b]])), d = Math.round(Math.hypot(q[0].x - q[1].x, q[0].y - q[1].y));
    R.ok(d < 46 && !x.length && !MOT.test(m), 'T4 ' + A.vue + ', ' + nom + ' : commande voisine déjà en place, à ' + d + ' px, elle agit' + (x.length ? ' ; écart : ' + x.join(' ') : '')); }
  /* « même endroit » : moins de 48 px ; le premier « Supprimer » retire le point choisi, le second viserait le tracé entier */
  for (const d of [46, 50]){ const s = sc('tuyau, sommet 1'); await A.poser(s); await A.remettre(s); const q = await p.evaluate(b => { const z = window.__doigt.viser(b, 0); window.__doigt.lever(); return z; }, PA('supprimer'));
    await A.taper(q); await p.waitForTimeout(60); const av = await etat(); await A.taper({x: q.x + d, y: q.y}); await C.pause(p, 60); const x = ecart(av, await etat()), m = await mot();
    R.ok(ecart(av, await attendu(s, [])).length && (d < 48 ? !x.length && MOT.test(m) : x.indexOf('dessin') >= 0 && !MOT.test(m)), 'T4 ' + A.vue + ', « Supprimer », ' + (d < 48 ? 'ignoré' : 'agit') + ' à ' + d + ' px du premier toucher : ' + (x.join(' ') || 'rien') + (m ? ' ; « ' + m.slice(0, 50) + '… »' : '')); }
  /* clavier */
  const Z = sc('barres, panneau null'), D = sc('tuyau, sommet 2'), S2 = PA('sommetCouper');
  for (const t of ['Enter', 'Space']){
    await A.remettre(Z); await p.focus(NAV('zoomp')); await p.keyboard.press(t); await p.keyboard.press(t); const e = await etat(), x = ecart(e, await attendu(Z, [[NAV('zoomp')], [NAV('zoomp')]])); R.ok(!x.length, 'T4 ' + A.vue + ', clavier (' + t + ') deux fois de suite sur « + » : les deux comptent' + (x.length ? ' ; écart : ' + x.join(' ') : ''));
    await A.poser(D); await A.remettre(D); const q = await p.evaluate(s => { const z = window.__doigt.viser(s, 0); window.__doigt.lever(); return z; }, PA('sommetDetacher')); await A.taper(q); await p.waitForTimeout(60);
    const av = await etat(); await p.focus(S2); await p.keyboard.press(t); const ap = await etat(); R.ok(ecart(av, ap).indexOf('modes') >= 0 && !MOT.test(await mot()), 'T4 ' + A.vue + ', « Détacher » au doigt puis « Couper ici » au clavier (' + t + '), aussitôt : elle agit (' + ecart(av, ap).join(' ') + ')');
  }
}

/* T6 (m259) : la barre du haut à douze tailles, debout et couché, pour cinq comptes de la pastille de « Contrôles » (anomalies retenues, points à
   compléter) ; la mesure de référence est celle de la pastille vide */
const TAILLES = [[360, 640], [390, 844], [420, 900], [421, 900], [480, 900], [800, 1280], [1024, 1366], [640, 360], [760, 412], [844, 390], [1024, 768], [1280, 800]], COMPTES = [[0, 0], [1, 0], [0, 2], [12, 0], [12, 22]];
async function barre(A){
  const p = A.p, s = await p.context().newCDPSession(p), ref = {}, F = {bouge: [], couvre: [], vide: [], pleine: []}, zone = Pt('Z', 'zone', 0, 9, {r: '1'}); let n = 0;
  /* ce que dit un lecteur d'écran sur « Contrôles » */
  const lu = async () => { const o = await s.send('Runtime.evaluate', {expression: 'document.querySelector(".vc .vc-barre [data-p=controles]")'}), a = await s.send('Accessibility.getPartialAXTree', {objectId: o.result.objectId, fetchRelatives: false}); return (a.nodes[0].name || {}).value || ''; };
  for (const [na, nb] of COMPTES){
    await C.injecter(p, {el: [zone].concat(Array.from({length: nb / 2}, (x, i) => Pt('G' + i, 'grille', 30 * i, 0))), anomManu: Array.from({length: na}, (x, i) => saisie('m' + i, 'Z', 'retenue'))});
    for (const [w, h] of TAILLES){
      await p.setViewportSize({width: w, height: h}); await C.pause(p, 50);
      const m = await p.evaluate(() => { const B = document.querySelector('.vc .vc-barre'), g = B.querySelector('.vc-badge'), c = r => [r.left, r.right, r.top, r.bottom].map(x => Math.round(x * 10) / 10), b = [...B.querySelectorAll('button')], r = g.getBoundingClientRect(), touche = [[.5, .5], [.1, .5], [.9, .5]].some(([x, y]) => r.width && document.elementsFromPoint(r.left + r.width * x, r.top + r.height * y).includes(g));
        /* dessin de l'icône de « Contrôles », et son mot quand il se voit (le haut de sa ligne, un septième, est vide) */
        const svg = g.parentNode.querySelector('svg'), mot = document.createRange(); mot.selectNodeContents(g.parentNode.querySelector('span')); const q = mot.getBoundingClientRect();
        return {ico: Math.round(svg.getBoundingClientRect().width), libre: [...svg.querySelectorAll('*')].map(x => c(x.getBoundingClientRect())).concat([c({left: q.left, right: q.right, top: q.top + q.height / 7, bottom: q.bottom})]), barre: c(B.getBoundingClientRect()), b: b.map(x => [x.dataset.a || x.dataset.p].concat(c(x.getBoundingClientRect()))), t: g.textContent, g: c(r), vue: g.checkVisibility({visibilityProperty: true}), touche, coupe: g.scrollWidth > g.clientWidth + 1}; });
      const t = w + ' × ' + h + (na + nb ? ' (« ' + m.t + ' »)' : ''), z = ref[w + 'x' + h] = ref[w + 'x' + h] || m, dx = Math.max(...m.b.map((x, i) => Math.abs(x[1] - z.b[i][1]))), croise = (x, y) => Math.min(x[1], y[1]) - Math.max(x[0], y[0]) > .5 && Math.min(x[3], y[3]) - Math.max(x[2], y[2]) > .5, nom = await lu(); n++;
      if (dx > .1) F.bouge.push(t + ' : ' + dx.toFixed(0) + ' px');
      m.b.forEach((x, i) => { if (x[1] < m.barre[0] || x[2] > m.barre[1]) F.couvre.push(t + ' : ' + x[0] + ' hors de la barre'); m.b.slice(i + 1).forEach(y => { if (croise(x.slice(1), y.slice(1))) F.couvre.push(t + ' : ' + x[0] + ' sur ' + y[0]); }); if (m.vue && x[0] !== 'controles' && croise(m.g, x.slice(1))) F.couvre.push(t + ' : la pastille sur ' + x[0]); });
      if (m.vue && (m.libre.some(x => croise(m.g, x)) || Math.abs(m.g[1] - m.b.find(x => x[0] === 'controles')[2]) > 1)) F.couvre.push(t + ' : la pastille sur l\'icône ou le mot de « Contrôles », ou loin de son coin');
      if (!(na + nb)){ if (m.vue || m.touche || /\d/.test(nom)) F.vide.push(t + ' : ' + (m.vue ? 'vue ' : '') + (m.touche ? 'touchée ' : '') + 'lue « ' + nom + ' »'); }
      else if (!m.vue || !m.touche || m.coupe || m.t !== na + (nb ? ' · ' + nb : '') || nom.indexOf(m.t) < 0 || m.g[2] < m.barre[2] || m.g[3] > m.barre[3] || m.ico !== 22) F.pleine.push(t + ' : ' + JS([m.vue, m.touche, m.coupe, m.g, nom, m.ico]));
    }
  }
  await p.setViewportSize(VUES[A.vue]);
  const dire = (L, bon) => bon + (L.length ? ' ; ' + L.length + ' mesure(s) fausse(s) sur ' + n + ' : ' + L.slice(0, 6).join(' ; ') : '');
  R.ok(!F.bouge.length, 'T6 ' + dire(F.bouge, 'la barre ne bouge pas quand la pastille change')); R.ok(!F.couvre.length, 'T6 ' + dire(F.couvre, 'aucun bouton hors de la barre ni couvert'));
  R.ok(!F.vide.length, 'T6 ' + dire(F.vide, 'pastille vide : ni vue, ni touchée, ni lue')); R.ok(n === 60 && !F.pleine.length, 'T6 ' + dire(F.pleine, 'pastille pleine : vue en entier dans la barre, et lue ; l\'icône garde sa taille'));
}

(async () => {
  const vues = (arg('vue') || 'large,tel').split(','), filtre = arg('scenes') && new RegExp(arg('scenes'));
  const ouvrir = async (vue, f) => { const A = await page(vue); try { await f(A); R.ok(!A.erreurs.length, vue + ' : aucune erreur dans la page' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); } finally { await A.fermer(); } };
  const scenes = async A => scenesObjets(await A.p.evaluate(() => Object.keys(window.VCroquis.TYPES))).concat(scenesEtats());
  const nommes = async A => { const L = await scenes(A); return n => { const s = L.find(x => x.nom === n); if (!s) throw new Error('scène inconnue : ' + n); return s; }; };
  const partie = arg('partie') || (filtre ? 'scenes' : '');
  await Promise.all(vues.map(vue => Promise.all([
    partie === 'scenes' ? null : ouvrir(vue, async A => { const sc = await nommes(A); await gestes(A, sc); await temoins(A, sc); await dialogues(A, sc); if (vue === vues[0]) await barre(A); }),
    partie === 'gestes' ? null : ouvrir(vue, async A => { const B = await jouer(A, (await scenes(A)).filter(x => !filtre || filtre.test(x.nom)));
      R.ok(!B.quitte && !B.fautes.length && (filtre || B.n - B.absentes > 2000), 'T5 ' + vue + ' : ' + (B.n - B.absentes) + ' commandes touchées deux fois (' + B.reels + ' par de vrais touchers) en ' + B.s + ' s, ' + B.fautes.length + ' défaut(s)' + (B.quitte ? ' ; éditeur quitté : ' + B.quitte : ''));
      B.fautes.slice(0, SONDE ? 999 : 12).forEach(x => R.info(vue + ' ! ' + x)); if (SONDE) R.info(vue + ', agissent deux fois : ' + Object.keys(B.repete).join(' ')); }),
  ])));
  R.fin();
})().catch(e => { console.log('exception : ' + (e && e.stack || e)); process.exit(1); });
