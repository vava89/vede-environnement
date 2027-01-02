// Mode sombre lisible (m280 ; D1 à D8 de sa section, .claude/conception-mineurs.md), dans Chromium, sur des données fictives. Tablette en
// sombre, sur chaque écran choisi, tout ce qui se lit est relevé, encre et fond composés (opacité et fond de chaque ancêtre) : 4,5 au moins
// pour un mot, un champ ou son texte gris ; 3 pour une icône, un contour de couleur, la barre d'attente et le contour du clavier. Parties,
// lançables seules par --partie=… :
//   application  D1 à D4, D7 : accueil, suppression d'une étude, mise à jour, dossier, anomalie, contact, aperçu de la fiche, constat à signer et
//                signé, position du branchement (étiquettes et réseaux, téléphone à l'horizontale aussi), réglages, attente.
//   editeur      D1 à D3, D7 : croquis : Contrôles, palette, aides, fiches, question, aperçu ; puis le dossier et le constat qui en viennent.
//   livrables    D8 : constat, fiche, plan, DXF et ZIP d'un même dossier, à la même heure simulée, les mêmes à l'octet, tablette en sombre ou en clair.
// Dans les deux premières, D5 : les mêmes éléments ont en clair les couleurs d'avant m280, écrites ici ; et les deux palettes sombres (réglage de
// la tablette, data-theme) disent la même chose.
// usage : node tests/navigateur/sombre.js [-v] [--partie=application,editeur…] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('sombre');
const CHOIX = (process.argv.find(a => /^--partie=/.test(a)) || '').slice(9).split(',').filter(Boolean);
const J = JSON.stringify;
const egal = (nom, vu, att) => R.ok(J(vu) === J(att), nom + (J(vu) === J(att) ? '' : ' : ' + J(vu) + ' au lieu de ' + J(att)));
const OUVERTS = [];
async function cas(nom, fn){ try { await fn(); } catch (e){ R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0]); } }

/* Exceptions, nommées une à une : [sorte, sélecteur]. Sans règle, partout : un bouton ou un champ inactif, un bord de la couleur de son propre
   fond, un message effacé. */
const EXCEPTIONS = [
  ['mot', '.vc-badge'],                       // pastille « 0 · 2 » du bouton « Contrôles » : la même en clair
  ['mot', 'article.fiche *'],                 // aperçu de la fiche : les couleurs du papier, celles du PDF
  ['contour', '.issues,.vc-ctl button'],      // cadre d'un encadré déjà teinté ; plus pâle encore en clair
];

/* Dans la page : ce qui se lit mal sur l'écran affiché (fenêtre ouverte : elle seule, pas la page qu'elle recouvre), et le nombre de relevés ;
   clavier : chaque élément qui prend le focus, l'un après l'autre */
function relever(exc){
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const ecart = (a, b) => (Math.max(lum(a), lum(b)) + .05) / (Math.min(lum(a), lum(b)) + .05);
  const lire = s => { const m = /rgba?\(([^)]+)\)/.exec(s), q = m ? m[1].split(/[ ,/]+/).map(Number) : [0, 0, 0, 0]; return q.length > 3 ? q : q.concat(1); };
  const pm = c => [c[0] * c[3], c[1] * c[3], c[2] * c[3], c[3]], sur = (a, b) => a.map((v, i) => v + b[i] * (1 - a[3]));
  const styles = new Map(), st = e => { let s = styles.get(e); if (!s){ const c = getComputedStyle(e); s = {fond: lire(c.backgroundColor), op: +c.opacity, vis: c.visibility !== 'hidden'}; styles.set(e, s); } return s; };
  /* couleur vue à la place de e : une encre, ou rien, sur son fond (sauf hors de lui : le contour), puis sur ses ancêtres, chacun avec son opacité */
  const vu = (e, encre, hors) => { let r = encre ? pm(encre) : [0, 0, 0, 0]; for (; e; e = e.parentElement){ if (!hors) r = sur(r, pm(st(e).fond)); hors = 0; r = r.map(v => v * st(e).op); } return sur(r, [255, 255, 255, 1]); };
  const dessous = document.querySelector('#modal-root > *') ? document.querySelector('#app') : null;
  const rendu = (e, b) => { if (b.width < 2 || b.height < 2 || !st(e).vis || dessous && dessous.contains(e)) return false; for (; e; e = e.parentElement) if (!st(e).op) return false; return true; };
  const nom = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + String(typeof e.className === 'string' ? e.className : '').trim().split(/\s+/).filter(Boolean).map(x => '.' + x).join('');
  const ko = new Map(), couleur = q => q.slice(0, 3).map(Math.round).join(','); let n = 0;
  const juger = (sorte, seuil, e, encre, fond, mot) => { n++; const r = ecart(encre, fond);
    if (r >= seuil || e.closest('button:disabled,input:disabled,select:disabled,textarea:disabled,.off') || exc.some(x => x[0] === sorte && e.matches(x[1]))) return;
    const t = sorte + ' « ' + String(mot || '').replace(/\s+/g, ' ').trim().slice(0, 30) + ' » ' + r.toFixed(2).replace('.', ',') + ' (' + nom(e.parentElement || e) + ' > ' + nom(e) + ', ' + couleur(encre) + ' sur ' + couleur(fond) + ')'; ko.set(t, 1); };
  const dedans = (sorte, seuil, e, encre, mot) => juger(sorte, seuil, e, vu(e, encre), vu(e), mot);
  const W = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), z = document.createRange();
  while (W.nextNode()){ const t = W.currentNode, e = t.parentElement; if (!t.nodeValue.trim() || /^(SCRIPT|STYLE|OPTION)$/.test(e.tagName) || e.closest('svg')) continue;
    z.selectNode(t); if (rendu(e, z.getBoundingClientRect())) dedans('mot', 4.5, e, lire(getComputedStyle(e).color), t.nodeValue); }
  document.querySelectorAll('body *').forEach(e => { if (e.closest('svg') || /^(SCRIPT|STYLE|OPTION)$/.test(e.tagName) || !rendu(e, e.getBoundingClientRect())) return; const s = getComputedStyle(e);
    ['::before', '::after'].forEach(x => { const p = getComputedStyle(e, x); if (!/^(none|normal)$/.test(p.content) && /[^"'\s]/.test(p.content)) dedans('mot', 4.5, e, lire(p.color), p.content); });
    /* contour : bord de couleur (un bord gris sépare, et un bord de la couleur de son fond ne dit rien de plus), bande de gauche, filet intérieur, qui
       se lit sur le seul fond de l'élément */
    const f = vu(e), g = vu(e.parentElement || e); [[parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none' && s.borderTopColor, g, 50], [parseFloat(s.borderLeftWidth) > 4 && s.borderLeftColor, g, 0], [/inset/.test(s.boxShadow) && s.boxShadow, f, 0]].forEach(([x, h, gris]) => {
      const c = lire(x || ''); if (c[3] < .5 || Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) < gris) return; const t = vu(e, c); if (!gris || couleur(t) !== couleur(f)) juger('contour', 3, e, t, ecart(t, h) > ecart(t, f) ? h : f, e.innerText); }); });
  document.querySelectorAll('input,textarea,select').forEach(e => { if (/checkbox|radio|file/.test(e.type) || !rendu(e, e.getBoundingClientRect())) return;
    if (e.tagName === 'SELECT' || e.value) dedans('mot', 4.5, e, lire(getComputedStyle(e).color), e.tagName === 'SELECT' ? (e.selectedOptions[0] || {}).text : e.value);
    else if (e.placeholder){ const p = getComputedStyle(e, '::placeholder'), c = lire(p.color); c[3] *= +p.opacity; dedans('texte gris', 4.5, e, c, e.placeholder); } });
  /* icône : la plus lisible de ses encres */
  document.querySelectorAll('svg').forEach(v => { const q = v.parentElement, l = []; if (!q || !rendu(v, v.getBoundingClientRect())) return;
    v.querySelectorAll('path,circle,rect,line,polyline,polygon,ellipse,text').forEach(x => { const s = getComputedStyle(x); [parseFloat(s.strokeWidth) && s.stroke, s.fill].forEach(c => { if (c && c !== 'none' && lire(c)[3]) l.push(lire(c)); }); });
    const f = vu(v); l.sort((a, b) => ecart(vu(v, b), f) - ecart(vu(v, a), f)); if (l.length) dedans('icône', 3, v, l[0], q.getAttribute('aria-label') || q.innerText); });
  document.querySelectorAll('.busy-bar i').forEach(e => juger('barre d\'attente', 3, e, vu(e), vu(e.parentElement), ''));
  /* contour du clavier, posé hors de l'élément ou de son parent, donc sur le fond de ce qui l'entoure */
  const av = document.activeElement;
  document.querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex]').forEach(e => { if (e.disabled || e.type === 'file' || !rendu(e, e.getBoundingClientRect())) return;
    e.focus({preventScroll: true}); if (document.activeElement !== e) return;
    for (let q = e, i = 0; q && i < 4; i++, q = q.parentElement){ const s = getComputedStyle(q); if (s.outlineStyle === 'none' || !parseFloat(s.outlineWidth) || !+s.opacity) continue;
      const g = vu(q.parentElement || q); juger('clavier', 3, q, vu(q, lire(s.outlineColor), 1), g, e.getAttribute('aria-label') || e.innerText || e.type); break; } });
  if (av && av !== document.body && av.isConnected) av.focus({preventScroll: true}); else if (document.activeElement) document.activeElement.blur();
  return {n, ko: Array.from(ko.keys())};
}
/* Dans la page : valeurs calculées de [[sélecteur, propriété, ::pseudo ou :focus]…] ; « absent » si rien n'est affiché */
const valeurs = l => l.map(([sel, k, x]) => { const e = Array.from(document.querySelectorAll(sel)).find(q => q.getClientRects().length); if (!e) return 'absent';
  if (x === ':focus') e.focus({preventScroll: true}); const v = getComputedStyle(e, /^::/.test(x || '') ? x : null)[k]; if (x === ':focus') e.blur(); return k === 'boxShadow' ? (/rgba?\([^)]+\)/.exec(v) || [v])[0] : v; });
/* Dans la page : toutes les couleurs calculées, élément par élément */
const couleurs = () => Array.from(document.querySelectorAll('body,body *')).map(e => { const s = getComputedStyle(e), p = getComputedStyle(e, '::placeholder');
  return [e.tagName, s.color, s.backgroundColor, s.borderTopColor, s.borderLeftColor, s.boxShadow, s.opacity, s.fill, s.stroke, e.placeholder ? p.color + p.opacity : ''].join(); }).join('\n');

const BLANC = 'rgb(255, 255, 255)', MARQUE = 'rgb(15, 92, 99)', ROUGE = 'rgb(180, 35, 24)', VERT = 'rgb(33, 112, 74)', BLEU = 'rgb(29, 84, 196)', GRIS = 'rgb(117, 117, 117)', ORANGE = 'rgb(212, 101, 10)';
const RESEAUX = [['UN', 'rgb(192, 16, 154)'], ['PRJ', BLEU], ['BATI', 'rgb(17, 17, 17)']];   /* position du branchement : ceux dont la teinte change en sombre */

/* page en sombre ; lire(nom, clair) : relevé de l'écran affiché, puis, tablette en clair, les valeurs d'avant m280 */
async function ouvrir(){
  const A = await C.ouvrir({fuseau: 'Europe/Paris'}), p = A.p, pause = ms => C.pause(p, ms || 250); OUVERTS.push(A);
  await p.emulateMedia({colorScheme: 'dark'}); await p.addStyleTag({content: '*,*::before,*::after{transition:none!important;animation-duration:0s!important}'});
  const lire = async (nom, clair) => {
    await p.keyboard.press('Shift');   /* dernier geste au clavier : le contour paraît avec le focus */
    const l = await p.evaluate(relever, EXCEPTIONS); R.ok(l.n > 3 && !l.ko.length, 'sombre, ' + nom + ' : ' + l.n + ' relevés' + (l.ko.length ? ', ' + l.ko.length + ' illisibles : ' + l.ko.slice(0, 6).join(' ; ') : ''));
    if (!clair) return;
    await p.emulateMedia({colorScheme: 'light'}); await p.keyboard.press('Shift'); egal('clair, ' + nom + ', couleurs d\'avant', await p.evaluate(valeurs, clair), clair.map(x => x[3])); await p.emulateMedia({colorScheme: 'dark'}); };
  /* data-theme, que rien ne pose aujourd'hui : mêmes déclarations et mêmes couleurs que le réglage de la tablette, dans les deux sens */
  const palettes = async nom => {
    const d = await p.evaluate(() => { const l = [[], []], lire = r => Array.from(r).forEach(x => { if (x.media) lire(x.cssRules); const t = /^:root(:not\(\[data-theme="light"\]\)|\[data-theme="dark"\])/.exec(x.selectorText || ''); if (t) l[/not/.test(t[1]) ? 0 : 1].push(x.style.cssText); });
      Array.from(document.styleSheets).forEach(f => lire(f.cssRules)); return l; });
    R.ok(d[0].length && J(d[0]) === J(d[1]), 'les deux palettes sombres ont les mêmes déclarations');
    const voir = async (m, t) => { await p.emulateMedia({colorScheme: m}); await p.evaluate(t => { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }, t); return p.evaluate(couleurs); };
    const s = await voir('dark'), c = await voir('light'), s2 = await voir('light', 'dark'), c2 = await voir('dark', 'light'); await voir('dark'); R.ok(s === s2 && c === c2 && s !== c, nom + ' : data-theme="dark" et "light" donnent les couleurs du réglage de la tablette'); };
  /* écran ou commande, puis ce qui doit paraître */
  const aller = async (h, s) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForSelector(s); await pause(); };
  const clic = async (c, s) => { await p.click(c, {timeout: 15000}); if (s) await p.waitForSelector(s); await pause(); };
  return {A, p, pause, lire, palettes, aller, clic, fin: nom => egal(nom + ' : aucune erreur dans la page', A.erreurs, [])};
}

/* Étude fictive « e1 » : v0 visitée (deux anomalies), v1 à photo, v2 à visiter, sans rien, v3 visitée ; relue au prochain affichage */
const semer = p => p.evaluate(async () => {
  const T = window.__VT, t = '2026-12-10T08:00:00.000Z', cv = document.createElement('canvas'); cv.width = 60; cv.height = 40; const g = cv.getContext('2d'); g.fillStyle = '#88aa99'; g.fillRect(0, 0, 60, 40);
  const jpg = atob(cv.toDataURL('image/jpeg').split(',')[1]), u = new Uint8Array(jpg.length); for (let i = 0; i < jpg.length; i++) u[i] = jpg.charCodeAt(i);
  await T.DB.put('etudes', {id: 'e1', nom: 'Étude fictive', createdAt: t, updatedAt: t, lastExportAt: null, fiche: {}, source: {fileName: 'fictif.csv', sheet: '', headerRow: 0, headers: ['N°', 'Adresse', 'Commune', 'Nom'], map: {numero: 0, adresse: 1, commune: 2, nom: 3}, importedAt: t}});
  await T.DB.putMany('visites', [0, 1, 2, 3].map(i => ({id: 'v' + i, etudeId: 'e1', ordre: i, numero: String(i + 1), adresse: (12 + 2 * i) + ' rue Fictive', commune: '99000 Ville-Exemple', nom: 'Nom Fictif', tel: '', mail: '', domicile: '', domVille: '',
    rdv: '', refCad: '', demande: '', typeProp: '', nbLog: '', excel: [], statut: i === 2 ? 'a_visiter' : 'visitee', dateVisite: i === 2 ? '' : '2026-12-10', aucuneAnomalie: false, obsEP: '', obsEU: '', observations: '', createdAt: t, updatedAt: t})));
  await T.DB.putMany('anomalies', [['v0', 'EU'], ['v0', 'EP'], ['v1', 'EU']].map(([v, r], i) => ({id: 'a' + i, etudeId: 'e1', visiteId: v, reseau: r, observation: 'Observation fictive ' + i, preconisation: 'Travaux fictifs ' + i, localisation: '', photos: i === 2 ? ['p0'] : [], photoNonRequise: true,
    brouillon: false, createdAt: '2026-12-10T08:0' + i + ':00.000Z', updatedAt: t})));
  await T.DB.put('photos', {id: 'p0', anomalieId: 'a2', visiteId: 'v1', etudeId: 'e1', data: u.buffer, type: 'image/jpeg', w: 60, h: 40, createdAt: t}); T.S.etude = null; window.__png = cv.toDataURL('image/png');
});
const V = n => '#/e/e1/v/v' + n;
/* constat du dossier n, à l'écran : réseau choisi, trois lignes remplies ; signe : signé des deux, puis validé */
const constat = (p, n, signe) => p.evaluate(async ([n, signe]) => { const T = window.__VT; await T.ACTIONS['c-set'](document.querySelector('[data-act="c-set"][data-k="reseau"][data-v="departemental"]')); const v = T.S.visites.find(x => x.id === 'v' + n), c = v.constat;
  c.rows.slice(0, 3).forEach(r => { r.nb = '1'; r.raccord = r.groupe === 'EP' ? 'EP_D' : 'EU_D'; r.methodes = ['visuel', 'eau']; }); if (signe) c.sigTech = c.sigProp = window.__png; await T.DB.put('visites', v); if (signe) await T.ACTIONS['c-lock'](); else await T.render(); }, [n, signe]);

const PARTIES = {
  async application(){
    const {p, pause, lire, palettes, aller, clic, fin} = await ouvrir(); await semer(p); await aller('#/e/e1', '.vrow'); await aller('#/', '.ecard'); await p.hover('.ecard'); await pause();
    await lire('accueil, carte survolée', [['.ecard', 'borderTopColor', '', MARQUE]]);
    await aller('#/e/e1', '.vrow'); await clic('[data-act="etude-menu"]', '#modal-root [data-v="delete"]'); await clic('#modal-root [data-v="delete"]', '.btn.danger-solid');
    await lire('supprimer l\'étude', [['.btn.danger-solid', 'color', '', BLANC], ['.btn.danger-solid', 'backgroundColor', '', ROUGE]]);
    await p.keyboard.press('Escape'); await pause(); await aller('#/e/e1/maj', '#app [data-act="pick-excel"]');
    await p.setInputFiles('#in-excel', {name: 'fictif.csv', mimeType: 'text/csv', buffer: Buffer.from('\ufeffN°;Adresse;Commune;Nom\r\n1;90 rue Fictive;99000 Ville-Exemple;Nom Fictif\r\n77;91 rue Fictive;99000 Ville-Exemple;Nom Fictif', 'utf8')});
    await p.waitForSelector('[data-act="apply-update"]'); await pause(); await lire('mise à jour, avant de confirmer');
    await aller(V(0), '.vrow.active'); await lire('dossier', [['.vrow.active', 'boxShadow', '', MARQUE], ['.bar button', 'outlineColor', ':focus', BLEU], ['#q', 'color', '::placeholder', GRIS], ['#q', 'opacity', '::placeholder', '1'], ['#app textarea', 'color', '::placeholder', GRIS]]); await aller(V(0) + '/a/a0', '.page.ed'); await lire('anomalie');
    await aller(V(0) + '/contact', '.page.narrow input'); await lire('contact'); await aller(V(0) + '/fiche', 'article.fiche'); await lire('aperçu de la fiche');
    await aller(V(0) + '/constat', '[data-cf="demande"]'); await constat(p, 0); await pause();
    for (const v of ['oui', 'non']) await p.evaluate(v => document.querySelectorAll('.inst-c button.' + v)[v === 'oui' ? 0 : 1].click(), v), await pause(150);
    await lire('constat à signer', [['.inst-c button.oui[aria-pressed="true"]', 'color', '', BLANC], ['.inst-c button.oui[aria-pressed="true"]', 'backgroundColor', '', VERT], ['.inst-c button.non[aria-pressed="true"]', 'color', '', BLANC], ['.inst-c button.non[aria-pressed="true"]', 'backgroundColor', '', ROUGE],
      ['.croq-vide', 'color', '', 'rgb(51, 67, 78)'], ['.sig-box .muted', 'color', '', 'rgb(92, 108, 120)']]); await palettes('constat à signer');
    await clic('#app [data-act="c-croquis"]', '.ce .ce-chip.lab'); await lire('position du branchement', [['.ce-res button svg', 'backgroundColor', '', 'rgba(0, 0, 0, 0)']]);
    /* bande des étiquettes de chaque réseau ; téléphone à l'horizontale, le filet des réseaux aussi, sur fond clair pour celui qui est choisi (EP choisi, 2,9 : limites de la section) */
    for (const tel of [0, 1]){ if (tel) await p.setViewportSize({width: 844, height: 390}); for (const [k, c] of RESEAUX){ await clic('.ce-res .r-' + k, '.ce-chip.r-' + k);
      await lire('position du branchement, réseau ' + k + (tel ? ', téléphone à l\'horizontale' : ''), [['.ce-chip.r-' + k, 'borderLeftColor', '', c]].concat(tel ? RESEAUX.map(x => ['.ce-res .r-' + x[0], 'boxShadow', '', x[1]]) : [])); } }
    await p.setViewportSize({width: 1280, height: 800}); await clic('.ce [data-ce="done"]'); await p.waitForSelector('.ce', {state: 'detached'});
    await aller(V(3) + '/constat', '[data-vid="v3"].active'); await constat(p, 3, true); await p.waitForSelector('.lockbar'); await pause(); await lire('constat signé');
    await aller('#/reglages', '#app details'); await p.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; })); await lire('réglages');
    /* fiches PDF, photo du deuxième dossier retenue : la barre d'attente au tiers */
    await aller('#/e/e1', '.vrow'); await p.evaluate(() => { const T = window.__VT, get = T.DB.get; T.DB.get = function(s){ const r = get.apply(this, arguments); return s === 'photos' ? new Promise(f => { window.__rendre = () => { T.DB.get = get; f(r); }; }) : r; }; window.__fiches = T.exportFichesPdf({quels: 'tous', format: 'un', constatMode: 'non', photos: true}); });
    await p.waitForFunction(() => window.__rendre && parseFloat((document.querySelector('.busy-bar i') || {style: {}}).style.width) > 10, null, {timeout: 15000});
    await lire('attente, fiches PDF', [['.busy-bar i', 'backgroundColor', '', MARQUE]]); await p.evaluate(() => { window.__rendre(); return window.__fiches; });
    fin('application');
  },

  async editeur(){
    const {p, pause, lire, aller, clic, fin} = await ouvrir(), ed = (f, a) => p.evaluate(f, a); await semer(p); await aller(V(2), '[data-act="vc-ouvrir"]'); await clic('[data-act="vc-ouvrir"]', '#modal-root button[data-m="sans"]'); await clic('#modal-root button[data-m="sans"]', '.vc .vc-cv'); await p.waitForFunction(() => window.__vcEd && window.__vcEd.doc());
    await dessiner(p); await pause(300);
    await ed(() => window.__vcEd.ouvrirPanneau('controles')); await pause(); await clic('.vc [data-a="dec"][data-v="ecartee"]', '.vc-anom.ec');
    await lire('Contrôles, une anomalie écartée', [['.vc-barre .vc-b[aria-pressed="true"]', 'color', '', MARQUE], ['.vc-barre .vc-b[aria-pressed="true"]', 'backgroundColor', '', 'rgb(217, 236, 235)'], ['.vc-barre .vc-b', 'outlineColor', ':focus', MARQUE], ['.vc-nav .vc-b', 'outlineColor', ':focus', MARQUE],
      ['.vc-anum b:not(.vide)', 'color', '', ORANGE], ['.vc-anum b:not(.vide)', 'borderTopColor', '', ORANGE], ['.vc-anom.ec', 'opacity', '', '0.6']]);
    await clic('.vc [data-a="fermerPanneau"]'); await ed(() => window.__vcEd.choisirOutil({k: 'ln', id: 'tr'})); await clic('.vc-o[data-pal="tr"]', '.vc-pitem[aria-pressed="true"]'); await lire('palette, un outil choisi', [['.vc-pitem[aria-pressed="true"]', 'borderTopColor', '', MARQUE]]);
    await ed(() => window.__vcEd.choisirOutil({k: 'main'})); await clic('.vc-accr', '.vc-accroches .vc-chip'); await lire('accrochages', [['.vc-aimant[aria-pressed="true"]', 'color', '', MARQUE]]); await clic('.vc-accr');
    await ed(() => window.__vcEd.selectionner('x')); await pause(); await lire('fiche d\'un texte libre', [['.vc-ftete > svg', 'color', '', 'rgb(18, 32, 42)'], ['.vc-ftete > svg', 'backgroundColor', '', BLANC]]);
    /* côté proposé : la classe seule ; la proposition demande un fond de plan (boite.js) */
    await ed(() => window.__vcEd.selectionner('b')); await pause(); await ed(() => document.querySelector('.vc [data-k="limCote"]').classList.add('vc-propose')); await lire('fiche d\'une boîte, côté proposé', [['.vc-chip.vc-propose', 'borderTopColor', '', MARQUE]]);
    await ed(() => window.__vcEd.selectionner('B')); await pause(); await C.toucherCv(p, await C.ecranCv(p, 10.5, 12.7)); await p.waitForSelector('.vc-bulle-point:not([hidden])'); await lire('fiche d\'un tracé, « + point »', [['.vc-bulle-point', 'outlineColor', ':focus', BLEU]]);
    await ed(() => window.__vcEd.ouvrirPanneau('reglages')); await pause(); await lire('Réglages du croquis, aides au dessin', [['.vc-aidech[aria-pressed="true"]', 'borderTopColor', '', MARQUE], ['.vc-aidech[aria-pressed="true"] strong', 'color', '::before', MARQUE]]);
    await clic('.vc [data-a="docSuppr"]', '.vc-prim.vc-danger'); await lire('question, supprimer ce croquis', [['.vc-prim.vc-danger', 'color', '', BLANC], ['.vc-prim.vc-danger', 'backgroundColor', '', ROUGE]]);
    await ed(() => document.querySelectorAll('.vc-modal').forEach(m => m.vcFermer ? m.vcFermer() : m.remove())); await pause(200); await ed(() => window.__vcEd.ouvrirApercu()); await p.waitForFunction(() => { const e = document.querySelector('.vc-pp'); return e && e.getAttribute('aria-busy') !== 'true'; }, null, {timeout: 20000}); await lire('aperçu du plan');
    await p.keyboard.press('Escape'); await pause(); await C.fermerCroquis(p); await p.waitForSelector('.aplan'); await pause(); await lire('dossier d\'un croquis', [['.aplan', 'color', '', MARQUE]]);
    await aller(V(2) + '/constat', '.croq-fill'); await lire('constat d\'un croquis', [['.croq-fill', 'borderLeftColor', '', MARQUE]]);
    fin('editeur');
  },

  async livrables(){
    const [S, K] = await Promise.all(['dark', 'light'].map(produire));
    egal('D8 : tablette en sombre, puis en clair', [S.sombre, K.sombre], [true, false]); egal('D8 : six fichiers, aucun vide', S.s.map(x => x[0]), ['constat', 'fiche', 'plan', 'DXF', 'position du branchement', 'ZIP']);
    S.s.forEach((x, i) => { const y = K.s[i] || []; R.ok(x[1] > 2000 && x[1] === y[1] && x[2] === y[2], 'D8 : ' + x[0] + ', le même à l\'octet, tablette en sombre ou en clair (' + x[1] + ' octets' + (x[2] === y[2] ? ')' : ' ; en clair ' + y[1] + ')')); });
  },
};
/* Dessin fictif, trois anomalies (fosse dans le circuit, descente sur la boîte EU, descente dans un puisard) et un texte ; enregistré au dossier */
const dessiner = async p => { const O = [C.P('w', 'wc', 4, 4), C.P('f', 'fosse', 9, 4), C.P('b', 'boite', 14, 4, {res: 'EU'}), C.P('d', 'descente', 4, 8), C.P('e', 'descente', 4, 12), C.P('q', 'puisard', 14, 12)], I = C.index(O);
  await C.injecter(p, {el: O.concat([C.L('A', 'tr', ['w', 'f', 'b'], I), C.L('D', 'tr', ['d', 'b'], I), C.L('B', 'tr', ['e', [9, 13], 'q'], I), {id: 'x', k: 'tx', x: 6, y: 10, txt: 'Texte fictif', taille: 2.5}]), anomManu: []});
  await p.evaluate(() => { const E = window.__vcEd, d = E.etat.doc; d.rev = (d.rev || 0) + 1; E.ajusterVue(); E.enregistrer(); }); };
/* D8 : un profil neuf, heure, tirages et identifiants fixés avant le premier chargement gardé ; empreinte de chaque fichier */
async function produire(mode){
  const A = await C.ouvrir({fuseau: 'Europe/Paris'}), p = A.p, pause = ms => C.pause(p, ms); OUVERTS.push(A);
  await A.ctx.addInitScript(() => { let g = 123456789, n = 0; Math.random = () => { g = (Math.imul(g, 1664525) + 1013904223) >>> 0; return g / 4294967296; }; crypto.randomUUID = () => 'fictif-' + (++n); });
  await p.evaluate(async () => { for (const d of await indexedDB.databases()) indexedDB.deleteDatabase(d.name); }); await p.emulateMedia({colorScheme: mode}); await p.clock.setFixedTime(new Date('2026-12-11T09:00:00Z')); await p.reload(); await p.waitForSelector('[data-act="etude-new"]');
  await p.evaluate(() => { window.__s = []; window.__VT_SAVE = async (b, n) => { const u = await b.arrayBuffer(), h = new Uint8Array(await crypto.subtle.digest('SHA-256', u)); window.__s.push([window.__nom || n, u.byteLength, Array.from(h.slice(0, 8)).join('.')]); return true; }; });
  await semer(p); await p.evaluate(h => { location.hash = h; }, V(2)); await p.click('[data-act="vc-ouvrir"]'); await p.click('#modal-root button[data-m="sans"]'); await p.waitForFunction(() => window.__vcEd && window.__vcEd.doc()); await pause(400); await dessiner(p); await pause(300);
  await p.evaluate(() => { window.__nom = 'DXF'; window.__vcEd.ouvrirPanneau('sorties'); }); await pause(200); await p.click('.vc [data-a="dxf"]'); await p.waitForFunction(() => window.__s.length === 1); await C.fermerCroquis(p);
  await p.evaluate(h => { location.hash = h; }, V(2) + '/constat'); await p.waitForSelector('[data-cf="demande"]'); await constat(p, 2); await p.click('[data-act="c-croq-fill"]'); await pause(500);
  const s = await p.evaluate(async () => { const T = window.__VT, v = n => T.S.visites.find(x => x.id === 'v' + n), mettre = (n, b) => { window.__nom = n; return window.__VT_SAVE(b); }, dxf = window.__s.pop(); await T.flushSaves();
    await mettre('constat', await T.constatPdfBlob(v(2))); await mettre('fiche', await T.fichePdfBlob(v(1), {photos: true})); window.__nom = 'plan'; await T.vcPdf(v(2)); window.__s.push(dxf);
    await mettre('position du branchement', new Blob([await T.croqPng({items: [{t: 'p', res: 'EU', pts: [100, 40, 200, 60, 300, 50], fl: 1}, {t: 's', res: 'EP', k: 'boite', x: 150, y: 70}, {t: 'x', res: 'EU', s: 'Rue Fictive', x: 250, y: 90, sz: 2}]})])); window.__nom = 'ZIP'; await T.exportEtude(); return window.__s; });
  const sombre = await p.evaluate(() => matchMedia('(prefers-color-scheme:dark)').matches); return {sombre, s};
}
(async () => {
  await Promise.all(Object.keys(PARTIES).filter(k => !CHOIX.length || CHOIX.includes(k)).map(k => cas(k, PARTIES[k])));
  await Promise.all(OUVERTS.map(A => A.fermer())); R.fin();
})();
