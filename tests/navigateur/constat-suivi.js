// m258 (section m258 de .claude/conception-mineurs.md, D1 à D8) : au constat, les observations et les réserves écrites ou reprises par
// l'opérateur ne suivent plus le dossier. Un point à vérifier, qui ne bloque rien, dit l'anomalie ajoutée, changée ou retirée depuis, et un
// constat signé dont les observations sont remplies dit lui aussi que le dossier a changé. Données fictives seulement, dans Chromium.
// A, par l'écran, jusqu'au PDF délesté et complet : 1 anomalie ajoutée après « Reprendre les anomalies pour les modifier » ; 2 anomalie
//   supprimée et raccordement corrigé ; 3 constat signé, puis anomalie ajoutée ; 17 anomalie supprimée, puis refaite avec un autre lieu.
// B, décisions : 4 texte tapé ; 5 anomalie changée (texte, lieu, suite, nature) ; 6 anomalie retirée ; 7 plusieurs anomalies, texte long ;
//   8 pas de rappel inutile (D3) ; 9 « Réserves » ; 10 constat rempli avant m258 (D5) ; 11 après la signature (D6) ; 12 visite non effectuée
//   (D8), anomalie non validée ; 13 note abîmée, exports (D1) ; 17 anomalie supprimée puis refaite, à l'identique ou non ; 18 phrases laissées
//   telles quelles dans un texte mis en forme (puces, numéros, phrase à la suite), puis lieu ou nature corrigés.
// C, croquis (D7) : 14 anomalie du croquis à arbitrer, retenue, objet effacé puis reposé, écartée ; 15 croquis désactivé, absent. D : 16 sauvegarde rendue ailleurs (D1).
// m255 (section m255, D1 à D9 ; Q58 a et Q59 a) : E, « Valider » quand le constat a changé depuis la signature du propriétaire : T1 chaque champ, les trois choix, les
//   façons de fermer la fenêtre, « Refaire » (tracé ou non), nom du signataire devenu vide ; T2 ce qui ne compte pas ; T3 signature d'avant la mise à jour, sauvegarde
//   rendue ailleurs, « Modifier », visite non effectuée, second toucher rapide, autre affichage ; T4 croquis. F, points à vérifier : T5 anomalie saisie à la main rangée
//   sur aucune ligne, ou sur une ligne sans nombre, ouvrage dans une pièce, « branchement de… », anomalie type au réseau changé ; T5 bis visite non effectuée sans
//   adresse ou sans nom.
// Usage : node constat-suivi.js [-v] [--seul=m255] [--app=<dossier de l'application>]
'use strict';
const C = require('./commun');
const JS = x => JSON.stringify(x), R0 = C.rapport('constat-suivi');
const R = {ok: (bon, t, d) => R0.ok(bon, t + (bon || d === undefined ? '' : ' : ' + JS(d))), fin: () => R0.fin()};
/* signature fictive (image PNG d'un point), comme dans arbitrer.js */
const SIG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
const DESCENTE = 'Descente EP arrière non visitable', WC = 'WC raccordé sur le réseau EP', CLAPET = 'Clapet anti-retour absent', TAMPON = 'Tampon fonte manquant', GRILLE = 'Grille fictive encombrée', REGARD = 'Regard fictif cassé';
const OBS = '[data-cf="observations"]', RES = '[data-cf="reserves"]', PRET = 'Constat complet, prêt à signer';
/* rappels attendus : A n « texte », énumérés */
const A = (n, t) => 'A' + n + ' « ' + t + ' »', liste = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1] : l[0];
const ajoutee = (...l) => 'Observations : ' + liste(l) + (l.length > 1 ? ' ont été ajoutées' : ' a été ajoutée') + ' depuis que vous les avez écrites.';
const changee = (...l) => 'Observations : ' + liste(l) + (l.length > 1 ? ' ont été changées' : ' a été changée') + ' depuis que vous les avez écrites.';
const retiree = (...l) => 'Observations : ' + (l.length > 1 ? 'des anomalies retirées' : 'une anomalie retirée') + ' du dossier, ' + liste(l.map(t => '« ' + t + ' »')) + ', y ' + (l.length > 1 ? 'sont' : 'est') + ' peut-être encore.';
const enRes = t => t.replace('Observations', 'Réserves').replace(' du dossier,', ' du dossier ou des réserves,');

/* ---------- outils ---------- */
/* anomalie fictive n du dossier ouvert, validée ; o : son texte, ou ses champs */
const ajouter = (p, n, o) => p.evaluate(async ([n, o]) => {
  const T = window.__VT, v = T.S.visites[0], t = '2026-12-10T10:' + (10 + n) + ':00.000Z';
  const a = Object.assign({id: 'anom-fictive-' + n, etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: '', preconisation: '', localisation: '', photos: [], photoNonRequise: true,
    brouillon: false, createdAt: t, updatedAt: t}, typeof o === 'string' ? {observation: o} : o);
  T.S.anoms.push(a); await T.DB.put('anomalies', a);
}, [n, o]);
/* champs changés (null : clé retirée) ; anomalie supprimée */
const changer = (p, n, o) => p.evaluate(async ([n, o]) => { const T = window.__VT, a = T.S.anoms.find(x => x.id === 'anom-fictive-' + n);
  Object.keys(o).forEach(k => { if (o[k] === null) delete a[k]; else a[k] = o[k]; }); await T.DB.put('anomalies', a); }, [n, o]);
const retirer = (p, n) => p.evaluate(async n => { const T = window.__VT, i = T.S.anoms.findIndex(a => a.id === 'anom-fictive-' + n); T.S.anoms.splice(i, 1); await T.DB.del('anomalies', 'anom-fictive-' + n); }, n);
/* dossier ouvert remis à neuf : visité, un WC sur le réseau EU, constat sans autre point à vérifier, anomalies l (A1, A2…) ; champs du constat en
   plus ; page du constat affichée */
const poser = async (p, l, champs) => {
  await p.evaluate(async champs => {
    const T = window.__VT, v = T.S.visites[0]; for (const a of T.S.anoms.splice(0)) await T.DB.del('anomalies', a.id);
    Object.assign(v, {statut: 'visitee', dateVisite: '2026-12-10', nom: 'Nom Fictif'}); delete v.constat;
    const c = v.constat = T.constatEval(v, []).c; Object.assign(c.rows.find(r => r.id === 'wc'), {nb: '1', raccord: 'EU_D', methodes: ['visuel']});
    Object.assign(c, {reseau: 'departemental', soussigne: 'Nom Fictif'}, champs); await T.DB.put('visites', v); await T.flushSaves();
  }, champs || {});
  for (let n = 0; n < l.length; n++) await ajouter(p, n + 1, l[n]);
  await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0], h = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; if (location.hash !== h) location.hash = h; else await T.render(); });
  await p.waitForSelector(OBS); await C.pause(p, 120);
};
const statut = (p, s) => p.evaluate(async s => { const T = window.__VT; T.S.visites[0].statut = s; await T.render(); }, s);
/* points à vérifier affichés : ceux de m258, ou tous (o.tous) ; l'écran est rendu de nouveau, sauf o.direct (après une frappe, 300 ms) */
const lus = async (p, o) => { o = o || {}; if (o.direct) await C.pause(p, 450);
  return p.evaluate(async o => { if (!o.direct) await window.__VT.render();
    return [...document.querySelectorAll('#c-rappels li')].map(x => x.textContent).filter(t => o.tous || /^(Observations|Réserves) : /.test(t)); }, o); };
const voir = async (p, texte, attendu, o) => { const l = await lus(p, o); R.ok(JS(l) === JS([].concat(attendu)), texte, l); };
/* « Reprendre les anomalies pour les modifier », puis la réponse à la question si elle vient ; rend la question */
const reprendre = async (p, reponse) => {
  await p.click('[data-act="c-obs-fill"]'); await C.pause(p, 200);
  const m = p.locator('#modal-root .modal-back'), q = await m.count() ? (await m.innerText()).replace(/\s+/g, ' ') : '';
  if (q){ await p.locator('#modal-root button', {hasText: reponse || 'Remplacer'}).last().click(); await p.waitForFunction(() => !document.querySelector('#modal-root .modal-back')); await C.pause(p, 200); }
  return q;
};
const champ = (p, sel) => p.evaluate(s => document.querySelector(s).value, sel);
/* textes imprimés : PDF délesté, puis formulaire complet */
const imprime = async p => { const l = [];
  for (const f of ['', 'complet']){ await C.formeConstat(p, f); l.push((await C.relevePdf(p)).filter(x => x[0] === 't').map(x => x[4]).join(' ').replace(/\s+/g, ' ')); }
  await C.formeConstat(p, ''); return l; };
const dans = (l, t) => l.every(x => x.indexOf(t) >= 0), nullePart = (l, t) => l.every(x => x.indexOf(t) < 0);
/* constat validé par son geste, signatures fictives ; ce qu'il dit du dossier depuis la signature */
const signer = p => p.evaluate(async s => { const T = window.__VT, c = T.S.visites[0].constat; c.sigTech = s; c.sigProp = s; await T.ACTIONS['c-lock'](); await T.flushSaves(); return !!c.signeLe; }, SIG);
const depuis = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.render(); return (T.constatEval(v, T.anomsOf(v.id)).changeWhy || []).join(', '); });
const constatJson = p => p.evaluate(() => JSON.stringify(window.__VT.S.visites[0].constat));

/* ---------- A : par l'écran ---------- */
/* anomalie écrite et validée par l'écran, depuis le dossier ; la première, supprimée de même */
async function anomalie(p, net, texte, lieu){
  await p.click('[data-act="new-anom"][data-net="' + net + '"]'); await p.waitForSelector('#modal-root #m-list'); await p.click('#modal-root button:has-text("Saisie libre")');
  await p.waitForFunction(() => !document.querySelector('#modal-root .modal-back')); await p.fill('[data-af="observation"]', texte); if (lieu) await p.fill('[data-af="localisation"]', lieu); await p.click('[data-act="validate-anom"]');
  await p.waitForSelector('[data-act="new-anom"]'); await C.pause(p, 150);
}
async function supprimer(p){
  await p.click('a.anom'); await p.waitForSelector('[data-act="del-anom"]'); await C.pause(p, 200); await p.click('[data-act="del-anom"]');
  await p.locator('#modal-root button', {hasText: 'Supprimer'}).last().click(); await p.waitForSelector('[data-act="new-anom"]'); await C.pause(p, 200);
}
const auDossier = async p => { await p.click('a.btn:has-text("Retour au dossier")'); await p.waitForSelector('[data-act="new-anom"]'); await C.pause(p, 200); };
const auConstat = async p => { await p.click('.cst-card a.btn.primary'); await p.waitForSelector(OBS); await C.pause(p, 300); };
/* signature tracée dans son cadre (y : hauteur du trait, 0 à 1), puis « Valider » */
async function tracer(p, y){
  await p.waitForSelector('#modal-root canvas.sigpad'); await C.pause(p, 500);   /* m256 : le cadre n'écrit rien dans les 450 ms de son ouverture */
  const r = await p.locator('#modal-root canvas.sigpad').boundingBox();
  await p.mouse.move(r.x + r.width * .2, r.y + r.height * (y || .6)); await p.mouse.down(); await p.mouse.move(r.x + r.width * .5, r.y + r.height * .3, {steps: 5}); await p.mouse.move(r.x + r.width * .8, r.y + r.height * .7, {steps: 5}); await p.mouse.up();
  await p.click('#modal-root button:has-text("Valider")'); await p.waitForFunction(() => !document.querySelector('#modal-root .modal-back')); await C.pause(p, 250);
}
/* « Faire signer » le propriétaire : rend la question posée avant, '' sans question ; signature tracée, puis « Valider » */
async function proprietaire(p){
  await p.click('[data-act="c-sign"][data-who="prop"]'); await p.waitForSelector('#modal-root .modal-back'); await C.pause(p, 250);
  const b = p.locator('#modal-root button:has-text("Faire signer")'), q = await b.count() ? (await p.locator('#modal-root .modal-back').innerText()).replace(/\s+/g, ' ') : '';
  if (q) await b.click();
  await tracer(p); return q;
}
async function parEcran(){
  const N = await C.ouvrir({fuseau: 'Europe/Paris'}), p = N.p, LIGNE = () => p.evaluate(() => document.querySelector('#c-rappels').textContent), T = 'A. ';
  /* dossier neuf, A1 « WC… » ajoutée par l'écran ; au constat, WC raccordé sur EP ; observations reprises par le bouton */
  const debut = async () => {
    await poser(p, []); await auDossier(p); await anomalie(p, 'EU', WC); await auConstat(p);
    await p.selectOption('select[data-cr="raccord"][data-row="wc"]', 'EP_D'); await C.pause(p, 200); await reprendre(p);
  };
  try {
    await C.etudeEtDossier(p);
    await debut(); const c0 = await champ(p, OBS), l0 = await LIGNE();
    R.ok(c0 === WC && l0 === PRET, T + '1 « Reprendre les anomalies pour les modifier » : A1 au champ, « ' + PRET + ' »', [c0, l0]);
    await auDossier(p); await anomalie(p, 'EU', TAMPON); await auConstat(p);
    const l1 = await lus(p, {tous: true, direct: true}), i1 = await imprime(p);
    R.ok(JS(l1) === JS(['Observations : A2 « Tampon fonte manquant » a été ajoutée depuis que vous les avez écrites.']), T + '1 A2 ajoutée depuis : le constat le dit, seul point à vérifier', [l1, await LIGNE()]);
    R.ok(dans(i1, WC) && nullePart(i1, TAMPON), T + '1 les deux PDF impriment le texte de l\'opérateur, sans A2 (le constat ne change rien de lui-même)');
    await p.evaluate(s => { const T = window.__VT; T.S.visites[0].constat.sigTech = s; T.render(); }, SIG);
    const q1 = await proprietaire(p);
    R.ok(/Faire signer malgré tout \? 1 point reste à vérifier : Observations : A2 « Tampon fonte manquant » a été ajoutée depuis que vous les avez écrites\./.test(q1) && await p.evaluate(() => !!window.__VT.S.visites[0].constat.sigProp),
      T + '1 « Faire signer » : la question cite le rappel, et la signature reste possible', q1);
    const q2 = await reprendre(p, 'Annuler'), c2 = await champ(p, OBS), l2 = await lus(p);
    R.ok(/Remplacer vos observations \?/.test(q2) && c2 === WC && l2.length === 1, T + '1 « Reprendre » sur un champ rempli : la question de m249 ; « Annuler » garde le texte et le rappel (D4)', [q2, c2, l2]);
    const q3 = await reprendre(p), c3 = await champ(p, OBS), l3 = await LIGNE(), i3 = await imprime(p);
    R.ok(!!q3 && c3 === WC + ' ; ' + TAMPON && l3 === PRET && dans(i3, WC) && dans(i3, TAMPON), T + '1 « Remplacer » : A2 au champ et dans les deux PDF, plus de rappel', [q3, c3, l3]);

    await debut(); await auDossier(p); await supprimer(p); await auConstat(p);
    await p.selectOption('select[data-cr="raccord"][data-row="wc"]', 'EU_D'); await C.pause(p, 300);
    const l4 = await lus(p, {tous: true, direct: true}), i4 = await imprime(p), e4 = await p.evaluate(() => { const T = window.__VT, E = T.constatEval(T.S.visites[0], T.S.anoms); return E.conclusion + ' ' + E.rows.find(x => x.r.id === 'wc').conf; });
    R.ok(e4 === 'conformes oui' && dans(i4, WC) && JS(l4) === JS(['Observations : une anomalie retirée du dossier, « WC raccordé sur le réseau EP », y est peut-être encore.']),
      T + '2 A1 supprimée, raccordement corrigé : « Conformes », WC « Oui », et le constat dit que A1 est restée dans les observations', [e4, l4]);
    await p.fill(OBS, 'Rien à signaler.'); const l5 = await lus(p, {direct: true}), i5 = await imprime(p);
    R.ok(!l5.length && await LIGNE() === PRET && nullePart(i5, WC), T + '2 texte corrigé au clavier : plus de rappel, sans nouveau rendu de la page', l5);

    await debut(); await p.evaluate(s => { const T = window.__VT; T.S.visites[0].constat.sigTech = s; T.render(); }, SIG);
    const q6 = await proprietaire(p); await p.click('[data-act="c-lock"]'); await p.waitForSelector('[data-act="c-unlock"]'); await C.pause(p, 200);
    const j6 = await constatJson(p), i6 = await imprime(p); await auDossier(p); const k6 = await p.evaluate(() => document.querySelector('.cst-card').textContent);
    await anomalie(p, 'EU', TAMPON); const k7 = await p.evaluate(() => document.querySelector('.cst-card').textContent), n7 = await p.evaluate(() => window.__VT.issuesOf(window.__VT.S.visites[0], window.__VT.S.anoms).map(x => x.msg).filter(t => /depuis la signature/.test(t)));
    await auConstat(p); const a7 = await p.evaluate(() => [...document.querySelectorAll('.inline-warn')].map(x => x.textContent).join(' | ')), j7 = await constatJson(p), i7 = await imprime(p);
    R.ok(q6 === '' && !/changé/.test(k6) && /Le dossier a changé depuis la signature\./.test(k7), T + '3 constat signé, puis A2 ajoutée : la carte du dossier dit « changé », comme avec le champ vide', [q6, k6.slice(0, 120), k7.slice(0, 120)]);
    R.ok(/^Le dossier a changé depuis la signature \(observations\)\. Le constat reste tel qu'il a été signé/.test(a7) && JS(n7) === JS(['Le dossier a changé depuis la signature du constat (observations).']), T + '3 l\'écran du constat et la liste « à compléter » aussi', [a7, n7]);
    R.ok(j7 === j6 && JS(i7) === JS(i6) && nullePart(i7, TAMPON), T + '3 le constat signé et ses PDF ne changent pas');
    await p.click('[data-act="c-unlock"]'); await C.pause(p, 200); await p.locator('#modal-root button', {hasText: 'Modifier'}).last().click(); await p.waitForSelector('[data-act="c-obs-fill"]:not([disabled])'); await C.pause(p, 200);
    await voir(p, T + '3 « Modifier » : le rappel dit A2', ajoutee(A(2, TAMPON)));

    /* 17 : même anomalie type saisie de nouveau, au bon lieu cette fois : les observations reprises disent toujours l'ancien */
    await poser(p, []); await auDossier(p); await anomalie(p, 'EP', DESCENTE, 'Côté gauche'); await auConstat(p); await reprendre(p); const c8 = await champ(p, OBS), l8 = await LIGNE();
    await auDossier(p); await supprimer(p); await anomalie(p, 'EP', DESCENTE, 'Côté droit'); await auConstat(p); const l9 = await lus(p, {tous: true, direct: true}), i9 = await imprime(p);
    R.ok(c8 === DESCENTE + ' (Côté gauche)' && l8 === PRET && dans(i9, '(Côté gauche)') && nullePart(i9, 'Côté droit') && JS(l9) === JS([changee(A(1, DESCENTE))]),
      T + '17 A1 supprimée, puis refaite avec un autre lieu : les deux PDF impriment l\'ancien, et le constat dit « changée »', [c8, l8, l9]);
    await reprendre(p); const l10 = await LIGNE(), i10 = await imprime(p); R.ok(l10 === PRET && dans(i10, '(Côté droit)') && nullePart(i10, 'Côté gauche'), T + '17 observations reprises : le bon lieu dans les deux PDF, plus de rappel', l10);
  } catch (err){ R.ok(false, 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!N.erreurs.length, 'par l\'écran : aucune erreur dans la console', N.erreurs.slice(0, 2)); await N.fermer(); }
}

/* ---------- B : décisions ---------- */
async function decisions(){
  const N = await C.ouvrir({fuseau: 'Europe/Paris'}), p = N.p;
  try {
    await C.etudeEtDossier(p);
    /* 4 : texte tapé */
    await poser(p, [WC]); await p.fill(OBS, 'Regard fictif de la cour à reprendre.');
    await voir(p, '4 texte tapé, qui ne redit pas A1 : elle était au dossier, aucun rappel', []);
    await ajouter(p, 2, CLAPET); await voir(p, '4 A2 ajoutée depuis', ajoutee(A(2, CLAPET)));
    await p.fill(OBS, 'Regard fictif de la cour à reprendre. Pas de clapet.'); await voir(p, '4 texte retouché : le rappel part, sans nouveau rendu de la page', [], {direct: true});
    await p.fill(OBS, ''); await ajouter(p, 3, REGARD); await voir(p, '4 champ vidé : il suit le dossier, aucun rappel', []);
    const i0 = await imprime(p); R.ok([WC, CLAPET, REGARD].every(t => dans(i0, t)), '4 champ vide : les trois anomalies dans les deux PDF');

    /* 5 : anomalie changée */
    const cas5 = async (t, a, o, attendu) => { await poser(p, [a]); await reprendre(p); await changer(p, 1, o); await voir(p, '5 ' + t, attendu); };
    await cas5('texte changé', WC, {observation: 'Évier raccordé sur le réseau EP'}, changee(A(1, 'Évier raccordé sur le réseau EP')));
    await cas5('casse, espaces et point final changés : rien', WC, {observation: 'wc  raccordé sur le réseau EP.'}, []);
    await cas5('lieu corrigé', {observation: REGARD, localisation: 'Cour'}, {localisation: 'Garage'}, changee(A(1, REGARD)));
    await cas5('lieu ajouté : la phrase reste juste, rien', REGARD, {localisation: 'Garage'}, []);
    await cas5('lieu ajouté à une réserve : « (réserve) » reste juste, rien', {observation: GRILLE, nc: false}, {localisation: 'Garage'}, []);
    await cas5('seconde ligne ajoutée, lieu inchangé : rien', {observation: REGARD, localisation: 'Cour'}, {observation: REGARD + '\nÀ droite du portail'}, []);
    await cas5('lieu corrigé, un chiffre de plus', {observation: REGARD, localisation: 'Lot 1'}, {localisation: 'Lot 12'}, changee(A(1, REGARD)));
    await cas5('seconde ligne changée', REGARD + '\nÀ droite du portail', {observation: REGARD + '\nÀ gauche du portail'}, changee(A(1, REGARD)));
    await cas5('réserve devenue non-conformité : « (réserve) » est faux', {observation: GRILLE, nc: false}, {nc: true}, changee(A(1, GRILLE)));
    await cas5('« à arbitrer » devenue réserve : « (à arbitrer) » est faux', {observation: GRILLE, arbitrer: true}, {arbitrer: null, nc: false}, changee(A(1, GRILLE)));
    await cas5('non-conformité devenue réserve : la phrase reste juste, rien', GRILLE, {nc: false}, []);
    for (const [t, a] of [['non-conformité', GRILLE], ['réserve', {observation: GRILLE, nc: false}]]) await cas5(t + ' devenue « à arbitrer » : pas de rappel de plus (D7)', a, {nc: null, arbitrer: true}, []);
    await poser(p, [GRILLE]); await p.fill(OBS, 'Texte fictif.'); await changer(p, 1, {nc: null, arbitrer: true}); await voir(p, '5 texte tapé, anomalie devenue « à arbitrer » : pas de rappel de plus (D7)', []);

    /* 6 : anomalie retirée */
    await poser(p, [WC, CLAPET]); await reprendre(p); await retirer(p, 1); await voir(p, '6 A1 retirée', retiree(WC)); await retirer(p, 2); await voir(p, '6 deux anomalies retirées : une seule phrase', retiree(WC, CLAPET));
    await poser(p, [WC]); await p.fill(OBS, 'Texte fictif.'); await retirer(p, 1); await voir(p, '6 anomalie retirée que le texte ne dit pas : rien', []);
    /* reprise retouchée au clavier, ce à quoi sert le bouton, puis A1 retirée */
    const EVIER = 'Évier raccordé sur le réseau EP', cas6 = async (t, l, texte, attendu) => { await poser(p, l); await reprendre(p); await p.fill(OBS, texte); await voir(p, '6 ' + t + ' : rien tant que A1 est au dossier', [], {direct: true});
      await retirer(p, 1); await voir(p, '6 ' + t + ', A1 retirée', attendu); };
    await cas6('un mot ajouté', [WC, EVIER], 'WC du rez-de-chaussée raccordé sur le réseau EP ; ' + EVIER, retiree(WC));
    await cas6('un mot remplacé', [WC, EVIER], 'WC branché sur le réseau EP ; ' + EVIER, retiree(WC));
    await cas6('sa phrase effacée du champ, l\'autre lui ressemble', [WC, EVIER], EVIER, []);
    await cas6('deux au même texte, retouchées', [REGARD, REGARD], 'Regard fictif de la cour cassé ; Regard fictif de l\'allée cassé', retiree(REGARD));

    /* 7 : plusieurs anomalies ; 80 caractères au plus par texte */
    const LONG = 'Anomalie fictive décrite sur une seule ligne très longue, bien au-delà de ce qu\'un rappel peut montrer d\'un seul coup';
    await poser(p, [WC, REGARD, GRILLE]); await reprendre(p); await ajouter(p, 4, CLAPET); await ajouter(p, 5, LONG);
    await voir(p, '7 deux ajoutées, dont un texte long, coupé à 80 caractères', ajoutee(A(4, CLAPET), A(5, LONG.slice(0, 80))));
    await ajouter(p, 6, 'Fuite fictive au garage'); await ajouter(p, 7, 'Fuite fictive à la cave');
    await voir(p, '7 quatre ajoutées : trois noms « et 1 autre »', 'Observations : ' + [A(4, CLAPET), A(5, LONG.slice(0, 80)), A(6, 'Fuite fictive au garage')].join(', ') + ' et 1 autre ont été ajoutées depuis que vous les avez écrites.');
    const NOMBRE = 'Anomalie fictive décrite sur une seule ligne, au pied du mur : tampon fendu, 1250 mm';
    await poser(p, [WC]); await reprendre(p); await ajouter(p, 2, NOMBRE); await voir(p, '7 une ajoutée, son texte coupé au milieu d\'un nombre', ajoutee(A(2, NOMBRE.slice(0, 80))));
    await poser(p, [WC, REGARD, GRILLE]); await reprendre(p); await ajouter(p, 4, CLAPET); await changer(p, 2, {observation: 'Regard fictif fissuré'}); await retirer(p, 1);
    await voir(p, '7 une ajoutée, une changée, une retirée : une phrase par sorte, numéros du jour', [ajoutee(A(3, CLAPET)), changee(A(1, 'Regard fictif fissuré')), retiree(WC)]);

    /* 8 : pas de rappel inutile (D3) */
    await poser(p, []); await p.fill(OBS, 'Le wc  RACCORDE sur le réseau  EP est à reprendre.'); await ajouter(p, 1, WC); await voir(p, '8 anomalie ajoutée que le texte disait déjà, casse, accents et espaces mis à part : rien', []);
    await poser(p, []); await p.fill(OBS, 'Clapet anti-retour absent'); await ajouter(p, 1, 'Clapet anti-retour absent. À poser en limite de propriété.'); await voir(p, '8 sa première phrase y est : rien', []);
    await poser(p, [{observation: REGARD, localisation: 'Cour'}]); await reprendre(p); await ajouter(p, 2, {observation: REGARD, localisation: 'Allée'}); await voir(p, '8 seconde anomalie au même texte : le champ n\'en dit qu\'une', ajoutee(A(2, REGARD)));
    await poser(p, [WC]); await reprendre(p); await retirer(p, 1); await ajouter(p, 2, WC); await voir(p, '8 anomalie retirée, puis refaite avec le même texte : rien', []);

    /* 9 : « Réserves », imprimées avec la seule conclusion « Conformes avec réserves » */
    await poser(p, [{observation: GRILLE, nc: false}]); await p.fill(RES, GRILLE); await ajouter(p, 2, {observation: REGARD, nc: false});
    await voir(p, '9 « Réserves » rempli, une réserve ajoutée', enRes(ajoutee(A(2, REGARD))));
    const i9 = await imprime(p); R.ok(dans(i9, REGARD + ' (réserve)'), '9 les observations, restées vides, impriment la réserve ajoutée (deux PDF), comme avant');
    await changer(p, 1, {observation: 'Grille fictive bouchée'}); await voir(p, '9 une réserve changée aussi', [enRes(ajoutee(A(2, REGARD))), enRes(changee(A(1, 'Grille fictive bouchée')))]);
    await retirer(p, 1); await voir(p, '9 une réserve retirée du dossier', [enRes(ajoutee(A(1, REGARD))), enRes(retiree(GRILLE))]);
    await reprendre(p); await p.fill(RES, GRILLE + ' ; ' + REGARD); await voir(p, '9 les deux champs repris : rien', [], {direct: true});
    await ajouter(p, 3, {observation: CLAPET, nc: false}); await voir(p, '9 les deux champs remplis, une réserve ajoutée : un rappel par champ', [ajoutee(A(2, CLAPET)), enRes(ajoutee(A(2, CLAPET)))]);
    await changer(p, 3, {nc: true}); await voir(p, '9 devenue non-conformité, « Non conformes » : les réserves ne s\'impriment plus, leur rappel part', ajoutee(A(2, CLAPET)));
    await poser(p, [{observation: GRILLE, nc: false}, {observation: REGARD, nc: false}], {conclusion: 'reserves'}); await p.fill(RES, GRILLE + ' ; ' + REGARD); await changer(p, 2, {nc: true});
    await voir(p, '9 réserve devenue non-conformité, « Conformes avec réserves » choisi : le champ la dit encore', enRes(retiree(REGARD)));
    await changer(p, 2, {nc: null, arbitrer: true}); await voir(p, '9 réserve devenue « à arbitrer » : pas de rappel de plus (D7)', []);

    /* 10 : constat rempli avant m258, rien de noté (D5) */
    await poser(p, [WC, CLAPET], {observations: 'Texte fictif d\'avant.'}); await voir(p, '10 constat rempli avant la mise à jour : aucun rappel', []);
    await p.fill(OBS, 'Texte fictif d\'avant, relu.'); await ajouter(p, 3, REGARD); await voir(p, '10 texte retouché, puis A3 ajoutée : A3 seule', ajoutee(A(3, REGARD)));

    /* 11 : après la signature (D6) ; o : ce qui change ensuite */
    const cas11 = async (t, l, champs, geste, attendu) => {
      await poser(p, l, champs); if (!champs) await reprendre(p); const s = await signer(p), d0 = await depuis(p), j = await constatJson(p); await geste(); const d = await depuis(p), n = await lus(p);
      R.ok(s && d0 === '' && d === attendu && await constatJson(p) === j && !n.length, '11 ' + t, [s, d0, d, n]); };
    const DEUX = [WC, REGARD];
    await cas11('observations reprises, rien ne change : rien', DEUX, null, async () => {}, '');
    await cas11('observations reprises, anomalie ajoutée', DEUX, null, () => ajouter(p, 3, CLAPET), 'observations');
    await cas11('observations reprises, anomalie changée', DEUX, null, () => changer(p, 2, {localisation: 'Cour'}), 'observations');
    await cas11('observations reprises, anomalie retirée', DEUX, null, () => retirer(p, 2), 'observations');
    await cas11('observations tapées, anomalie ajoutée', DEUX, {observations: 'Texte fictif.'}, () => ajouter(p, 3, CLAPET), 'observations');
    await cas11('témoin : champ vide, anomalie ajoutée', DEUX, {observations: ''}, () => ajouter(p, 3, CLAPET), 'observations');
    await cas11('observations et réserves tapées, réserve ajoutée', [{observation: GRILLE, nc: false}], {observations: 'Texte fictif.', reserves: 'Texte fictif.'}, () => ajouter(p, 2, {observation: REGARD, nc: false}), 'observations');
    await cas11('constat signé avant la mise à jour : il ne change pas d\'état', DEUX, {observations: 'Texte fictif.'}, async () => { await ajouter(p, 3, CLAPET);
      await p.evaluate(() => { const c = window.__VT.S.visites[0].constat; window.__avant = c.fige; c.fige = JSON.parse(JSON.stringify(c.fige)); delete c.fige.obsAuto; }); R0.ok(await depuis(p) === '', '11 sans la marque de la signature : rien'); await p.evaluate(() => { window.__VT.S.visites[0].constat.fige = window.__avant; }); }, 'observations');

    /* 12 : visite non effectuée (D8) ; anomalie non validée */
    await poser(p, [WC]); await reprendre(p); await ajouter(p, 2, CLAPET);
    for (const s of ['absent', 'refus', 'hors_zone']){ await statut(p, s); await voir(p, '12 visite non effectuée (' + s + ') : aucun rappel', []); }
    await statut(p, 'visitee'); await voir(p, '12 dossier passé en « Visitée » : le rappel vient', ajoutee(A(2, CLAPET)));
    await poser(p, [WC]); await statut(p, 'absent'); await p.fill(OBS, 'Absent, avis de passage fictif.'); await statut(p, 'visitee'); await voir(p, '12 texte tapé visite non effectuée, puis « Visitée » : l\'anomalie qu\'il ne dit pas', ajoutee(A(1, WC)));
    await poser(p, [WC]); await reprendre(p); await ajouter(p, 2, {observation: CLAPET, brouillon: true}); const l12 = await lus(p, {tous: true});
    R.ok(JS(l12) === JS(['Anomalie A2 non validée.']), '12 anomalie non validée : son rappel d\'avant, seul', l12); await changer(p, 2, {brouillon: false}); await voir(p, '12 validée : « ajoutée »', ajoutee(A(2, CLAPET)));

    /* 13 : note abîmée ; jamais imprimée ni exportée */
    const casse = [];
    for (const note of ['texte', 5, [], {observations: 'texte', reserves: 3}, {observations: [null, 5, 'abc', ['anom-fictive-1'], ['x', 1, 2], {a: 1}]}]){
      await p.evaluate(n => { window.__VT.S.visites[0].constat.obsVu = n; }, note); casse.push((await lus(p)).filter(t => t !== ajoutee(A(2, CLAPET)))); }
    R.ok(casse.every(l => !l.length), '13 note abîmée : ni erreur ni faux rappel', casse);
    await reprendre(p); const fuite = await p.evaluate(async () => { const T = window.__VT, S = T.S, n = S.visites[0].constat.obsVu, X = window.XLSX, x = T.recapXlsx(S.etude, S.visites, S.anoms), w = X.read(x instanceof Blob ? await x.arrayBuffer() : x, {type: 'array'});
      const t = T.etudeCsv(S.etude, S.visites, S.anoms) + w.SheetNames.map(k => X.utils.sheet_to_csv(w.Sheets[k])).join('\n'); return {dit: [].concat(n && Array.isArray(n.observations) ? n.observations.map(y => y && y[1]) : [], 'obsVu', 'anom-fictive').filter(y => t.indexOf(y) >= 0), n: t.length}; });
    const pdf13 = await imprime(p), marques = await p.evaluate(() => { const n = (window.__VT.S.visites[0].constat.obsVu || {}).observations; return Array.isArray(n) ? n.filter(Array.isArray).map(y => y[1]) : []; });
    R.ok(fuite.n > 200 && !fuite.dit.length && marques.length === 2 && marques.concat('obsVu').every(m => nullePart(pdf13, m)), '13 la note n\'est ni au CSV, ni au classeur, ni aux PDF', [fuite, marques]);

    /* 17 : anomalie supprimée, puis refaite (autre identifiant) : c'est la même. o : A1 refaite ; texte : champ retouché au clavier après la reprise */
    const cas17 = async (t, l, o, attendu, texte) => { await poser(p, l); await reprendre(p); if (texte) await p.fill(OBS, texte); await retirer(p, 1); await ajouter(p, l.length + 1, o); await voir(p, '17 refaite ' + t, attendu); };
    await cas17('avec un autre lieu', [{observation: REGARD, localisation: 'Cour'}], {observation: REGARD, localisation: 'Garage'}, changee(A(1, REGARD)));
    await cas17('avec une autre suite', [REGARD + '\nTampon fendu'], REGARD + '\nTampon absent', changee(A(1, REGARD)));
    await cas17('en non-conformité : « (réserve) » est faux', [{observation: GRILLE, nc: false}], GRILLE, changee(A(1, GRILLE)));
    await cas17('ailleurs, une autre au même texte restant au dossier', [{observation: REGARD, localisation: 'Cour'}, {observation: REGARD, localisation: 'Allée'}], {observation: REGARD, localisation: 'Garage'}, changee(A(2, REGARD)));
    await cas17('ailleurs, sa phrase retouchée', [{observation: REGARD, localisation: 'Cour'}], {observation: REGARD, localisation: 'Garage'}, changee(A(1, REGARD)), 'Regard de la cour cassé');
    await cas17('avec un lieu en plus : la phrase reste juste, rien', [REGARD], {observation: REGARD, localisation: 'Garage'}, []);
    await cas17('« à arbitrer » : pas de rappel de plus (D7)', [{observation: GRILLE, nc: false}], {observation: GRILLE, arbitrer: true}, []);
    await cas17('à l\'identique, sa phrase retouchée : le texte la dit déjà, rien', [WC, REGARD], WC, [], 'WC du rez-de-chaussée raccordé sur le réseau EP ; ' + REGARD);
    await ajouter(p, 4, WC); await voir(p, '17 puis une seconde au même texte : elle seule est ajoutée', ajoutee(A(3, WC)));
    await poser(p, [{observation: REGARD, localisation: 'Cour'}, {observation: REGARD, localisation: 'Allée'}]); await p.fill(OBS, REGARD + ' (Cour)'); await retirer(p, 1);
    await voir(p, '17 supprimée, pas refaite, une autre au même texte que le champ ne dit pas', retiree(REGARD));
    await poser(p, [{observation: GRILLE, localisation: 'Cour', nc: false}]); await p.fill(RES, GRILLE + ' (Cour)'); await retirer(p, 1); await ajouter(p, 2, {observation: GRILLE, localisation: 'Garage', nc: false});
    const l17 = await lus(p), i17 = await imprime(p); R.ok(JS(l17) === JS([enRes(changee(A(1, GRILLE)))]) && dans(i17, GRILLE + ' (Cour)') && dans(i17, GRILLE + ' (Garage)'), '17 « Réserves » rempli, réserve refaite ailleurs : les deux PDF impriment les deux lieux, et le constat le dit', l17);

    /* 18 : reprise mise en forme, les phrases des anomalies laissées telles quelles, puis lieu et nature corrigés au dossier */
    const TROIS = [{observation: DESCENTE, localisation: 'Côté gauche'}, {observation: GRILLE, nc: false}, WC], PH = [DESCENTE + ' (Côté gauche)', GRILLE + ' (réserve)', WC];
    for (const [t, x] of [['puces', PH.map(y => '- ' + y).join('\n')], ['numéros', PH.map((y, i) => (i + 1) + ') ' + y).join('\n')], ['phrases', PH.join('. ') + '.'], ['virgules', PH.join(', ')], ['une phrase devant, une à la suite', 'Visite en présence du locataire. ' + PH.join(' ; ') + '. Voir photos.']]){
      await poser(p, TROIS); await reprendre(p); await p.fill(OBS, x); await voir(p, '18 ' + t + ' : rien tant que le dossier ne change pas', [], {direct: true});
      await changer(p, 1, {localisation: 'Côté droit'}); await changer(p, 2, {nc: true}); await voir(p, '18 ' + t + ', lieu et nature corrigés', changee(A(1, DESCENTE), A(2, GRILLE)));
    }
    await poser(p, [{observation: GRILLE, nc: false}]); await reprendre(p); await p.fill(OBS, GRILLE + ' (réserve). Voir photos.'); await changer(p, 1, {nc: true}); const i18 = await imprime(p), l18 = await lus(p);
    R.ok(dans(i18, GRILLE + ' (réserve). Voir photos.') && JS(l18) === JS([changee(A(1, GRILLE))]), '18 « (réserve) » imprimé pour une non-conformité, une phrase à la suite : le constat le dit', l18);
  } catch (err){ R.ok(false, 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!N.erreurs.length, 'décisions : aucune erreur dans la console', N.erreurs.slice(0, 2)); await N.fermer(); }
}

/* ---------- C : croquis ; D : sauvegarde ---------- */
/* décision prise dans le croquis (null : d'office), croquis enregistré et refermé, puis retour au constat ; id : nom de la descente ; s'il est neuf, elle et son tuyau
   sont d'abord effacés, puis reposés sous ce nom */
async function decider(p, st, deja, id){
  await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]'); await C.pause(p, 200);
  await C.ouvrirCroquis(p, deja ? {dejaCommence: true} : {fond: false});
  if (!deja){ const v = await C.vue(p), x = v.cx, y = v.cy, els = [C.P('d', 'descente', x + 4, y + 6, {visitable: 'non', cote: 'avant'}), C.P('BP', 'boite', x + 4, y + 2, {res: 'EP'})];
    els.push(C.L('td', 'tr', ['d', 'BP'], C.index(els))); await C.injecter(p, {el: els}); }
  await p.evaluate(([st, id]) => { const ed = window.__vcEd, S = ed.etat, cle = 'dep-nv:' + (id || 'd');
    if (id && !S.doc.el.some(x => x.id === id)){ const l = S.doc.el.filter(x => x.id === 'd' || x.id === 'td'); S.doc.el = S.doc.el.filter(x => l.indexOf(x) < 0); ed.synchroniser();
      S.doc.el.push(...JSON.parse(JSON.stringify(l).replace(/"(t?)d"(?=[,}\]])/g, '"$1' + id + '"'))); ed.synchroniser(); }
    if (st) S.doc.decisions[cle] = {st}; else delete S.doc.decisions[cle]; ed.synchroniser(); S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }, [st, id]);
  await C.pause(p, 500); await C.fermerCroquis(p);
}
const versConstat = async p => { await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; }); await p.waitForSelector(OBS);
  await p.waitForFunction(() => window.__VT.VC_RESUMES.has(window.__VT.S.visites[0].id)); await C.pause(p, 500); };
async function croquis(){
  const N = await C.ouvrir({fuseau: 'Europe/Paris'}), p = N.p; let sauvegarde = '', lieu = '';
  try {
    await C.etudeEtDossier(p); await decider(p, 'arbitrer');
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; Object.assign(v, {statut: 'visitee', dateVisite: '2026-12-10', nom: 'Nom Fictif'}); T.constatDepuisCroquis(v, await T.vcResume(v), false);
      Object.assign(v.constat, {reseau: 'departemental', soussigne: 'Nom Fictif'}); await T.DB.put('visites', v); await T.flushSaves(); });
    await ajouter(p, 1, WC); await versConstat(p); await reprendre(p); const t0 = await lus(p, {tous: true});
    R.ok(t0.some(t => /« à arbitrer »/.test(t)) && !t0.some(t => /^Observations : /.test(t)), '14 anomalie du croquis à arbitrer, hors du dossier : ses rappels d\'avant, aucun de plus', t0);
    await decider(p, null, true); await versConstat(p);
    const D = await p.evaluate(() => (window.__VT.S.anoms.find(a => a.croquis && a.croquis.cle === 'dep-nv:d') || {observation: 'absente'}).observation.split('\n')[0].slice(0, 80));
    await voir(p, '14 retenue par le croquis, elle entre au dossier : « ajoutée »', ajoutee(A(2, D)));
    await reprendre(p); await voir(p, '14 observations reprises : rien', []);
    const ids = () => p.evaluate(() => window.__VT.S.anoms.filter(a => a.croquis).map(a => a.croquis.cle + ' ' + a.id).join()), x0 = await ids(); await p.fill(OBS, (await champ(p, OBS)).replace(D, 'Façade avant : ' + D.replace(' ', ' fictive ')));
    await decider(p, null, true, 'e'); await versConstat(p); const x1 = await ids(); R.ok(/^dep-nv:d \S+$/.test(x0) && /^dep-nv:e \S+$/.test(x1) && x0.split(' ')[1] !== x1.split(' ')[1], '14 descente effacée, puis reposée : une autre anomalie au dossier', [x0, x1]);
    await voir(p, '14 et le texte retouché la dit déjà : rien', []); await reprendre(p);
    await decider(p, 'ecartee', true, 'e'); await versConstat(p); await voir(p, '14 écartée dans le croquis, elle sort du dossier : « retirée »', retiree(D));
    await ajouter(p, 3, CLAPET); const DEUX = [ajoutee(A(2, CLAPET)), retiree(D)];
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: false}); }); await versPageConstat(p); await voir(p, '15 croquis désactivé : même règle', DEUX);
    await p.evaluate(() => { window.__module = Object.getOwnPropertyDescriptor(window, 'VCroquis'); Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true}); }); await voir(p, '15 croquis absent : même règle', DEUX);
    await p.evaluate(async () => { Object.defineProperty(window, 'VCroquis', window.__module); await window.__VT.ACTIONS['vc-actif']({checked: true}); });
    /* 16 : sauvegarde de l'étude, rendue sur une autre tablette (profil neuf) */
    lieu = await p.evaluate(() => { const v = window.__VT.S.visites[0]; return '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
    sauvegarde = await exporter(p);
    const M = await C.ouvrir({fuseau: 'Europe/Paris'}), q = M.p;
    try {
      const ok = await rendre(q, sauvegarde, lieu);
      const l = await lus(q); R.ok(ok === true && JS(l) === JS(DEUX), '16 sauvegarde rendue sur une autre tablette : les mêmes rappels', [ok, l]);
    } finally { R.ok(!M.erreurs.length, 'sauvegarde : aucune erreur dans la console', M.erreurs.slice(0, 2)); await M.fermer(); }
  } catch (err){ R.ok(false, 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!N.erreurs.length, 'croquis : aucune erreur dans la console', N.erreurs.slice(0, 2)); await N.fermer(); }
}
/* sauvegarde de l'étude, en base 64 ; rendue sur la page q, au lieu donné */
const exporter = p => p.evaluate(async () => { const T = window.__VT, S0 = window.__VT_SAVE; let b = null; await T.flushSaves(); window.__VT_SAVE = async x => { b = x; return true; }; try { await T.exportEtude(); } finally { window.__VT_SAVE = S0; }
  const u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); });
const rendre = async (q, s, lieu) => { const ok = await q.evaluate(async s => window.__VT.restoreZip(new Blob([Uint8Array.from(atob(s), x => x.charCodeAt(0))])), s);
  await q.evaluate(h => { location.hash = h; }, lieu); await q.waitForSelector(OBS); await C.pause(q, 600); return ok; };
const versPageConstat = async p => { await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; }); await p.waitForSelector(OBS); await C.pause(p, 300); };

/* ---------- E : m255, « Valider » quand le constat a changé depuis la signature du propriétaire ---------- */
const CHANGE = 'Le constat a changé depuis la signature du propriétaire', CHOIX = ['Annuler', 'Valider quand même', 'Faire signer à nouveau'];
const conclusion = (a, b) => 'Conclusion : « ' + a + ' » devient « ' + b + ' »', OUI = 'Conformes', NON = 'Non conformes';
/* fenêtre ouverte (titre, points de sa liste, boutons), ou null ; choix d'un bouton ; fenêtre refermée */
const fenetre = p => p.evaluate(() => { const m = document.querySelector('#modal-root .modal-back'), T = s => [...m.querySelectorAll(s)].map(x => x.textContent); return m && {t: T('.m-title')[0], l: T('.m-body li'), b: T('.m-foot button')}; });
const choisir = (p, b) => p.locator('#modal-root button', {hasText: b}).last().click();
const fermee = async p => { await p.waitForFunction(() => !document.querySelector('#modal-root .modal-back')); await C.pause(p, 120); };
/* « Valider le constat signé » touché : la fenêtre ouverte, ou null, constat validé sans elle */
const valider = async p => { await p.click('[data-act="c-lock"]'); await p.waitForSelector('#modal-root .modal-back, [data-act="c-unlock"]'); await C.pause(p, 60); return fenetre(p); };
const constat = p => p.evaluate(() => window.__VT.S.visites[0].constat), valide = async p => !!(await constat(p)).signeLe;
/* dossier (visite et anomalies) gardé tel que le propriétaire l'a signé, puis remis avant chaque cas */
const garder = p => p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); return JSON.stringify([T.S.visites[0], T.S.anoms]); });
const remettre = (p, x) => p.evaluate(async x => { const T = window.__VT, [v1, l] = JSON.parse(x), v = T.S.visites[0]; await T.flushSaves(); for (const a of T.S.anoms.splice(0)) await T.DB.del('anomalies', a.id);
  Object.keys(v).forEach(k => { delete v[k]; }); Object.assign(v, v1); for (const a of l){ T.S.anoms.push(a); await T.DB.put('anomalies', a); } await T.DB.put('visites', v); await T.render(); }, x);
/* deux touchers au doigt au même endroit, à 0,1 s */
const deuxFois = async (p, sel) => { const l = p.locator(sel).last(); await l.scrollIntoViewIfNeeded(); await C.pause(p, 700); const b = await l.boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2;
  await p.touchscreen.tap(x, y); await C.pause(p, 90); await p.touchscreen.tap(x, y); await C.pause(p, 700); };
async function signature(){
  const N = await C.ouvrir({fuseau: 'Europe/Paris'}), p = N.p, T1 = 'm255 T1 ', T2 = 'm255 T2 ', T3 = 'm255 T3 ', T4 = 'm255 T4 '; let signe = '', w;
  /* un bouton, un menu : l'écran se refait ensuite ; on l'attend, sinon la frappe qui suit peut tomber dans l'ancien */
  const rendu = () => p.evaluate(() => window.__VT.render()), act = async (a, o) => { await p.click('[data-act="' + a + '"]' + Object.keys(o || {}).map(k => '[data-' + k + '="' + o[k] + '"]').join('')); await rendu(); }, mettre = (k, x) => p.fill('[data-cf="' + k + '"]', x);
  const nb = (r, x) => p.fill('[data-cr="nb"][data-row="' + r + '"]', x), racc = async (r, x) => { await p.selectOption('select[data-cr="raccord"][data-row="' + r + '"]', x); await rendu(); };
  const visite = o => p.evaluate(async o => { const T = window.__VT; Object.assign(T.S.visites[0], o); await T.render(); }, o);
  /* constat signé à l'écran par le propriétaire (le technicien avant lui, sauf tech : false) ; un changement f, par l'écran, à partir de là */
  const debut = async (l, champs, tech) => { await poser(p, l, Object.assign({sigTech: tech === false ? '' : SIG}, champs)); await proprietaire(p); signe = await garder(p); };
  const geste = async f => { await remettre(p, signe); await f(); await p.evaluate(() => document.activeElement.blur()); await C.pause(p, 120); };
  const change = async (t, f, attendu) => { await geste(f); const j = await constatJson(p), w = await valider(p); if (w){ await choisir(p, 'Annuler'); await fermee(p); }
    R.ok(!!w && w.t === CHANGE && JS(w.l) === JS([].concat(attendu)) && JS(w.b) === JS(CHOIX) && await constatJson(p) === j, T1 + t + ' : la fenêtre le nomme ; « Annuler », rien n\'est validé', w || 'aucune fenêtre'); };
  const rien = async (t, f) => { await geste(f); const w = await valider(p); if (w){ await p.keyboard.press('Escape'); await fermee(p); } R.ok(!w && await valide(p), t + ' : aucune fenêtre, constat validé', w); };
  try {
    await C.etudeEtDossier(p);
    /* T1 : chaque champ */
    await debut([]);
    await change('conclusion choisie', () => act('c-concl', {v: 'non_conformes'}), conclusion(OUI, NON));
    await change('observations tapées', () => mettre('observations', 'Texte fictif.'), 'Observations');
    await change('raccordement', () => racc('wc', 'EP_D'), [conclusion(OUI, NON), 'Préconisations', 'Installations : WC']);
    await change('nombre', () => nb('wc', '2'), 'Installations : WC');
    await change('méthode d\'une ligne', () => act('c-meth', {row: 'wc', m: 'eau'}), ['Installations : WC', 'Méthodes de contrôle']);
    await change('conformité', () => act('c-conf', {row: 'wc', v: 'non'}), [conclusion(OUI, NON), 'Installations : WC']);
    await change('deux lignes, dont une ajoutée', async () => { await nb('gout_av', '1'); await nb('wc', '3'); }, 'Installations : WC, Gouttière(s) avant');
    await change('ligne vidée', () => nb('wc', ''), [conclusion(OUI, 'non précisée'), 'Installations : WC', 'Méthodes de contrôle']);
    await change('préconisation cochée', () => p.check('[data-cp="boite_EU"]'), 'Préconisations');
    await change('méthode cochée à la main', () => act('c-gmeth', {m: 'fumee'}), 'Méthodes de contrôle');
    await change('boîte', () => mettre('boite.distEU', '1,20 m'), 'Boîte de branchement');
    await change('réseau', () => act('c-set', {k: 'reseau', v: 'territorial'}), 'Réseau desservant');
    await change('rue du réseau', () => mettre('reseauRue', 'rue Fictive'), 'Réseau desservant');
    await change('récupération', () => act('c-toggle', {k: 'epRecup.recup'}), 'Récupération des EP');
    await change('désagréments', () => act('c-set', {k: 'desagr', v: 'oui'}), 'Désagréments déjà subis');
    await change('signataire', () => mettre('soussigne', 'Autre Nom Fictif'), 'Nom du signataire');
    await change('nom du propriétaire', () => visite({nom: 'Autre Nom Fictif'}), 'Nom du propriétaire');
    await change('adresse', () => visite({adresse: '14 rue Fictive'}), 'Adresse du branchement');
    await change('commune', () => visite({commune: '99000 Ville-Voisine'}), 'Adresse du branchement');
    await change('anomalie ajoutée au dossier', async () => { await ajouter(p, 1, WC); await visite({}); }, [conclusion(OUI, NON), 'Observations', 'Installations : WC']);
    await change('tout à la fois, dans l\'ordre du constat noté', async () => { await act('c-concl', {v: 'non_conformes'}); await mettre('soussigne', 'Autre Nom Fictif'); await mettre('boite.profEU', '0,80 m'); await mettre('observations', 'Texte fictif.'); await visite({nom: 'Autre Nom Fictif', adresse: '14 rue Fictive'}); },
      [conclusion(OUI, NON), 'Observations', 'Boîte de branchement', 'Nom du signataire', 'Adresse du branchement', 'Nom du propriétaire']);
    /* T1 : les façons de fermer la fenêtre, puis ses choix */
    for (const [t, f] of [['« Annuler »', () => choisir(p, 'Annuler')], ['Échap', () => p.keyboard.press('Escape')], ['le retour de l\'appareil', () => p.evaluate(() => history.back())], ['un toucher à côté', async () => { await C.pause(p, 450); await p.mouse.click(8, 400); }]]){
      await geste(() => mettre('observations', 'Texte fictif.')); const j = await constatJson(p); w = await valider(p); if (w){ await f(); await fermee(p); }
      const j1 = await constatJson(p); await C.pause(p, 500); const w2 = w && await valider(p); if (w2){ await choisir(p, 'Annuler'); await fermee(p); }
      R.ok(!!w && j1 === j && !!w2 && JS(w2.l) === JS(w.l), T1 + t + ' : rien n\'est validé ni perdu ; « Valider » prévient encore', [w, j1 === j, w2]);
    }
    const TEXTE = () => mettre('observations', 'Texte fictif.'), S0 = JSON.parse(signe)[0].constat.sigProp;
    await geste(TEXTE); w = await valider(p); if (w){ await choisir(p, 'Valider quand même'); await p.waitForSelector('[data-act="c-unlock"]'); } let c = await constat(p); const i1 = await imprime(p);
    R.ok(!!w && !!c.signeLe && c.sigProp === S0 && c.fige.observations === 'Texte fictif.' && dans(i1, 'Texte fictif.') && !(await fenetre(p)), T1 + '« Valider quand même » : validé avec la signature d\'avant', [w, c.signeLe]);
    await geste(TEXTE); w = await valider(p); let vide = null;
    if (w){ await choisir(p, 'Faire signer à nouveau'); await p.waitForSelector('#modal-root canvas.sigpad'); await C.pause(p, 300);
      vide = await p.evaluate(() => { const x = document.querySelector('#modal-root canvas.sigpad'); return [document.querySelector('#modal-root .m-title').textContent, x.getContext('2d').getImageData(0, 0, x.width, x.height).data.every(y => !y)]; });
      await choisir(p, 'Valider'); await C.pause(p, 200); vide.push(!!(await p.locator('#modal-root canvas.sigpad').count()), await valide(p)); await tracer(p, .85); await p.waitForSelector('[data-act="c-unlock"]'); }
    c = await constat(p); await C.pause(p, 700); const c2 = await constat(p);
    R.ok(JS(vide) === JS(['Signature du propriétaire', true, true, false]), T1 + '« Faire signer à nouveau » : la signature du propriétaire, cadre vide ; « Valider » sans rien tracer ne valide rien', vide);
    R.ok(!!w && !!c.signeLe && /^data:image\/png/.test(c.sigProp) && c.sigProp !== S0 && c2.signeLe === c.signeLe && !(await fenetre(p)), T1 + 'signée, la validation reprend : signature neuve, constat validé une seule fois', [w, c.signeLe, c.sigProp === S0]);
    await geste(TEXTE); const j3 = await constatJson(p); w = await valider(p); if (w){ await choisir(p, 'Faire signer à nouveau'); await p.waitForSelector('#modal-root canvas.sigpad'); await C.pause(p, 200); await choisir(p, 'Annuler'); await fermee(p); }
    const j4 = await constatJson(p); await C.pause(p, 500); const w4 = w && await valider(p); if (w4){ await choisir(p, 'Annuler'); await fermee(p); }
    R.ok(!!w && j4 === j3 && !!w4, T1 + 'signature annulée : l\'ancienne reste, rien n\'est validé ; « Valider » prévient encore', [w, j4 === j3, w4]);
    /* « Refaire », ou une seconde signature : ce que le propriétaire vient de voir devient la référence */
    await geste(TEXTE); await proprietaire(p); w = await valider(p); R.ok(!w && await valide(p), T1 + 'le propriétaire signe de nouveau par « Refaire », puis « Valider » : aucune fenêtre', w);
    /* le cadre rouvert montre la signature d'avant ; validé sans rien tracer, c'est encore elle, et ce qu'elle a vu */
    const sansTracer = async () => { await p.click('[data-act="c-sign"][data-who="prop"]'); await p.waitForFunction(() => { const x = document.querySelector('#modal-root canvas.sigpad'); return x && x.getContext('2d').getImageData(0, 0, x.width, x.height).data.some(y => y); }); await C.pause(p, 500); await choisir(p, 'Valider'); await fermee(p); };
    await geste(async () => { await TEXTE(); await sansTracer(); }); c = await constat(p); w = await valider(p); if (w){ await choisir(p, 'Annuler'); await fermee(p); }
    R.ok(c.sigProp === S0 && !!w && w.t === CHANGE && JS(w.l) === JS(['Observations']), T1 + '« Refaire », puis « Valider » dans le cadre sans rien tracer : la même signature, la fenêtre vient encore', [c.sigProp === S0, w]);
    /* nom rempli d'office, devenu vide à la nouvelle signature (« Une autre personne », sans son nom) : dit avant de valider ; « Valider » encore passe outre */
    const SANS_NOM = 'Nom du signataire manquant (« Je, soussigné ») : renseignez la fiche contact ou le champ du constat.', AUTRE = () => visite({contact: {rencontre: 'autre'}}), encore = async () => { w = await valider(p); if (w){ await choisir(p, 'Faire signer à nouveau'); await tracer(p, .85); await rendu(); await C.pause(p, 200); } };
    await debut([], {soussigne: ''}); const S1 = (await constat(p)).sigProp; await geste(async () => { await AUTRE(); await act('c-concl', {v: 'non_conformes'}); }); const r1 = await lus(p, {tous: true}); await encore(); c = await constat(p);
    const r2 = await p.evaluate(() => ['#c-rappels', '#toast'].map(x => (document.querySelector(x) || {textContent: ''}).textContent));
    R.ok(r1.indexOf(SANS_NOM) < 0 && !!w && !c.signeLe && /^data:image\/png/.test(c.sigProp) && c.sigProp !== S1 && r2[0].indexOf(SANS_NOM) >= 0 && /nom du signataire/i.test(r2[1]), T1 + 'signé de nouveau, le nom d\'office devenu vide : la signature est gardée, le nom manquant est dit, rien n\'est validé', [r1, w, c.signeLe, r2]);
    if (!c.signeLe){ w = await valider(p); c = await constat(p); } R.ok(!w && !!c.signeLe && c.sigProp !== S1, T1 + 'puis « Valider » : aucune fenêtre, constat validé', [w, c.signeLe]);
    await remettre(p, signe); await debut([], {soussigne: ''}); await AUTRE(); await proprietaire(p); signe = await garder(p); await geste(TEXTE); await encore(); R.ok(!!w && await valide(p), T1 + 'nom déjà manquant à la première signature : la validation reprend', w);
    await visite({contact: {}}); await debut([]);

    /* T2 : ce qui ne compte pas */
    await rien(T2 + 'rien ne change', async () => {});
    await rien(T2 + 'observations faites d\'espaces', () => mettre('observations', '  \n '));
    await rien(T2 + 'conclusion changée, puis remise', async () => { await act('c-concl', {v: 'non_conformes'}); await act('c-concl', {v: 'conformes'}); });
    await rien(T2 + 'raccordement et méthode changés, puis remis', async () => { await racc('wc', 'EP_D'); await racc('wc', 'EU_D'); await act('c-meth', {row: 'wc', m: 'visuel'}); await act('c-meth', {row: 'wc', m: 'visuel'}); });
    await rien(T2 + 'champ rouvert et quitté, texte tapé puis effacé', async () => { await p.focus(OBS); await p.focus(RES.replace('reserves', 'soussigne')); await mettre('observations', 'Texte fictif.'); await mettre('observations', ''); });
    await rien(T2 + 'coordonnées, date, logo', async () => { await p.evaluate(() => { const e = window.__VT.S.etude; e.fiche = Object.assign({}, e.fiche, {constatLogo: 'formulaire'}); }); await visite({dateVisite: '2026-12-11', tel: '06 39 98 00 01', contact: {mail: 'nom@exemple.org', domicile: '1 place Fictive', domVille: '99000 Ville-Voisine', tel2: '06 39 98 00 02'}}); });
    await p.evaluate(() => { const e = window.__VT.S.etude; if (e.fiche) delete e.fiche.constatLogo; });
    await rien(T2 + 'adresse et nom écrits autrement (casse, virgule)', () => visite({adresse: '12, RUE FICTIVE', nom: 'NOM Fictif'}));
    await debut([], {observations: 'Regard fictif à revoir, puis tampon fictif.', boite: {distEU: '1,20 m'}, reseau: 'territorial', reseauGest: 'Gestionnaire fictif', desagr: 'oui', desagrLoc: 'cave fictive'});
    await rien(T2 + 'espaces et fins de ligne', async () => { await mettre('observations', ' Regard fictif  à revoir,\npuis tampon fictif. '); await mettre('boite.distEU', '1,20  m '); await mettre('reseauGest', ' Gestionnaire  fictif'); await mettre('desagrLoc', 'cave  fictive '); });
    await change('gestionnaire et lieu des désagréments', async () => { await mettre('reseauGest', 'Autre gestionnaire'); await mettre('desagrLoc', 'garage fictif'); }, ['Réseau desservant', 'Désagréments déjà subis']);
    await debut([], {}, false); await geste(async () => { await p.click('[data-act="c-sign"][data-who="tech"]'); await tracer(p); });
    w = await valider(p); R.ok(!w && await valide(p), T2 + 'le propriétaire signe, puis le technicien : aucune fenêtre, constat validé', w);
    /* réserves : imprimées avec « Conformes avec réserves » seulement */
    await debut([{observation: GRILLE, nc: false}]);
    await change('réserves', () => mettre('reserves', 'Texte fictif.'), 'Réserves');
    await change('réserve devenue non-conformité : la conclusion dit les réserves ôtées', async () => { await changer(p, 1, {nc: true}); await visite({}); }, [conclusion('Conformes avec réserves', NON), 'Observations']);
    await rien(T2 + 'texte d\'office repris dans le champ, une fin de ligne en plus', () => mettre('observations', GRILLE + '\n(réserve)'));

    /* T3 : note absente ou d'une autre signature ; abîmée */
    await debut([]);
    await rien(T3 + 'signé par le propriétaire avant la mise à jour, puis conclusion changée', async () => { await p.evaluate(() => { delete window.__VT.S.visites[0].constat.propVu; }); await act('c-concl', {v: 'non_conformes'}); });
    await rien(T3 + 'de même, puis « Refaire » sans rien tracer', async () => { await p.evaluate(() => { delete window.__VT.S.visites[0].constat.propVu; }); await TEXTE(); await sansTracer(); });
    await rien(T3 + 'signature refaite par une version d\'avant (la note est celle d\'une autre)', async () => { await p.evaluate(s => { window.__VT.S.visites[0].constat.sigProp = s; }, SIG); await act('c-concl', {v: 'non_conformes'}); });
    const casse = []; for (const n of ['texte', 5, [], {}, {conclusion: 3, rows: 'x', e: 5}, {rows: [null, 5, ['WC'], [1, 2]], e: null}, {rows: {}, e: {boite: 4, nom: null}}]){
      await remettre(p, signe); await p.evaluate(n => { const c = window.__VT.S.visites[0].constat, s = (c.propVu || {}).sig; c.propVu = n && typeof n === 'object' && !Array.isArray(n) ? Object.assign({}, n, {sig: s}) : n; }, n); w = await valider(p); casse.push(!w && await valide(p)); if (w){ await p.keyboard.press('Escape'); await fermee(p); } }
    R.ok(casse.every(Boolean), T3 + 'note abîmée : ni erreur ni fausse fenêtre', casse);
    /* visite non effectuée, puis de nouveau « Visitée » */
    for (const s of ['absent', 'refus', 'hors_zone']) await rien(T3 + 'visite non effectuée (' + s + ')', async () => { await TEXTE(); await statut(p, s); });
    await change('visite passée « Absent », puis « Visitée »', async () => { await TEXTE(); await statut(p, 'absent'); await statut(p, 'visitee'); }, 'Observations');
    /* « Modifier » */
    await geste(async () => {}); await valider(p); const n1 = (await constat(p)).propVu; await p.click('[data-act="c-unlock"]'); await C.pause(p, 200); await choisir(p, 'Modifier'); await p.waitForSelector('[data-act="c-sign"][data-who="prop"]:not([disabled])'); await C.pause(p, 200);
    c = await constat(p); R.ok(!!n1 && !c.sigProp && !('propVu' in c), T3 + '« Modifier » : la note part avec la signature', [!!n1, 'propVu' in c]);
    await p.evaluate(s => { const T = window.__VT; T.S.visites[0].constat.sigTech = s; T.render(); }, SIG); await proprietaire(p); await TEXTE(); await p.evaluate(() => document.activeElement.blur()); await C.pause(p, 150); w = await valider(p); if (w){ await choisir(p, 'Annuler'); await fermee(p); }
    R.ok(!!w && JS(w.l) === JS(['Observations']), T3 + '« Modifier », nouvelle signature du propriétaire, puis changement : la fenêtre', w);
    /* note : courte, jamais imprimée ni exportée ; un constat validé avec elle ne paraît pas changé */
    await geste(async () => {}); const n2 = (await constat(p)).propVu || {}, marques = [].concat(n2.rows || []).map(x => x[1]).concat(Object.values(n2.e || {}));
    const csv = await p.evaluate(async () => { const T = window.__VT, S = T.S, X = window.XLSX, x = T.recapXlsx(S.etude, S.visites, S.anoms), k = X.read(x instanceof Blob ? await x.arrayBuffer() : x, {type: 'array'}); return T.etudeCsv(S.etude, S.visites, S.anoms) + k.SheetNames.map(n => X.utils.sheet_to_csv(k.Sheets[n])).join('\n'); });
    await valider(p); const i2 = await imprime(p); R.ok(marques.length > 9 && JS(n2).length < 1500 && !JS(n2).includes('data:image') && marques.concat('propVu').every(m => csv.indexOf(m) < 0 && nullePart(i2, m)) && await depuis(p) === '',
      T3 + 'la note est courte, sans image, ni imprimée ni exportée, et le constat validé ne paraît pas changé', [marques.length, JS(n2).length, await depuis(p)]);
    /* second toucher rapide : « Valider le constat signé », puis chaque bouton de la fenêtre */
    await geste(TEXTE); const j5 = await constatJson(p); await deuxFois(p, '[data-act="c-lock"]'); w = await fenetre(p); const n5 = await p.locator('#modal-root .modal-back').count();
    R.ok(!!w && w.t === CHANGE && n5 === 1 && await constatJson(p) === j5, T3 + '« Valider » touché deux fois vite : une seule fenêtre, rien n\'est validé', [w, n5]); if (w){ await choisir(p, 'Annuler'); await fermee(p); }
    await geste(TEXTE); if (await valider(p)) await deuxFois(p, '#modal-root button:has-text("Annuler")'); R.ok(!(await fenetre(p)) && await constatJson(p) === j5, T3 + '« Annuler » touché deux fois : refermée, rien n\'est validé', await fenetre(p));
    await geste(TEXTE); w = await valider(p); if (w) await deuxFois(p, '#modal-root button:has-text("Valider quand même")'); c = await constat(p); R.ok(!!w && !!c.signeLe && c.sigProp === S0 && !(await fenetre(p)), T3 + '« Valider quand même » touché deux fois : validé, rien d\'autre', [w, c.signeLe]);
    await geste(TEXTE); w = await valider(p); if (w) await deuxFois(p, '#modal-root button:has-text("Faire signer à nouveau")'); const w6 = await fenetre(p), n6 = await p.locator('#modal-root .modal-back').count();
    R.ok(!!w && !!w6 && w6.t === 'Signature du propriétaire' && n6 === 1 && await constatJson(p) === j5, T3 + '« Faire signer à nouveau » touché deux fois : le cadre de signature, ouvert une fois', [w6, n6]); if (w6){ await choisir(p, 'Annuler'); await fermee(p); }
    /* appel direct pendant que la fenêtre est ouverte : sans effet */
    await geste(TEXTE); w = await valider(p); await p.evaluate(() => { window.__VT.ACTIONS['c-lock'](); }); await C.pause(p, 300); const n7 = await p.locator('#modal-root .modal-back').count(); R.ok(!!w && n7 === 1 && !(await valide(p)), T3 + 'une seconde validation, fenêtre ouverte : sans effet', n7);
    /* autre affichage, même tablette : il valide pendant que la fenêtre est ouverte ici */
    if (w){ const q = await N.ctx.newPage(); q.on('pageerror', e => N.erreurs.push('second affichage : ' + e.message)); await q.goto(await p.evaluate(() => location.href)); await q.waitForSelector('[data-act="c-lock"]'); await C.pause(q, 400);
      const x = await valider(q); await choisir(q, 'Valider quand même'); await q.waitForSelector('[data-act="c-unlock"]'); const s1 = (await constat(q)).signeLe; await C.pause(p, 600); await p.bringToFront(); if (await fenetre(p)) await choisir(p, 'Valider quand même').catch(() => {}); await C.pause(p, 2500);
      const s2 = await p.evaluate(async () => { const T = window.__VT; return [T.S.visites[0].constat.signeLe, (await T.DB.get('visites', T.S.visites[0].id)).constat.signeLe]; });
      R.ok(!!x && !!s1 && s2[0] === s1 && s2[1] === s1, T3 + 'validé entre-temps par l\'autre affichage : pas une seconde fois', [!!x, s1, s2]); await q.close(); await C.pause(p, 300); }
    /* sauvegarde entre la signature et « Valider », rendue sur une autre tablette */
    await geste(async () => {}); const lieu = await p.evaluate(() => location.hash), s = await exporter(p), M = await C.ouvrir({fuseau: 'Europe/Paris'}), q = M.p;
    try {
      const ok = await rendre(q, s, lieu); await q.fill(OBS, 'Texte fictif.'); await q.evaluate(() => document.activeElement.blur()); await C.pause(q, 200); w = await valider(q);
      R.ok(ok === true && !!w && w.t === CHANGE && JS(w.l) === JS(['Observations']), T3 + 'sauvegarde rendue sur une autre tablette, puis observations changées : la fenêtre', [ok, w]);
    } finally { R.ok(!M.erreurs.length, 'm255, sauvegarde : aucune erreur dans la console', M.erreurs.slice(0, 2)); await M.fermer(); }

    /* T4 : croquis. Descente dont l'anomalie est « à arbitrer » : sa ligne n'est ni conforme ni non conforme ; croquis pas encore relu à la signature, ou à « Valider » : même lecture */
    const repris = async () => { await poser(p, [], {sigTech: SIG}); await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; Object.assign(v.constat.rows.find(r => r.id === 'wc'), {nb: '', raccord: '', methodes: []}); T.constatDepuisCroquis(v, await T.vcResume(v), false); await T.flushSaves(); await T.render(); }); }, oublier = () => p.evaluate(() => { window.__VT.VC_RESUMES.clear(); });
    await decider(p, 'arbitrer'); await versConstat(p); await repris();
    for (const s of [true, false]){ if (s) await oublier(); await proprietaire(p); signe = await garder(p); if (!s) await oublier(); w = await valider(p); R.ok(!w && await valide(p), T4 + 'anomalie à arbitrer, croquis pas encore relu à ' + (s ? 'la signature' : '« Valider »') + ' : aucune fenêtre', w); if (w){ await choisir(p, 'Annuler'); await fermee(p); } await remettre(p, signe); }
    await decider(p, null, true); await versConstat(p); w = await valider(p);
    R.ok(!!w && /^Conclusion : « non précisée » devient « Non conformes »$/.test(w.l[0]) && w.l.indexOf('Observations') > 0 && w.l.indexOf('Installations : Gouttière(s) avant') > 0, T4 + 'l\'anomalie retenue ensuite dans le croquis : la fenêtre', w); if (w){ await choisir(p, 'Annuler'); await fermee(p); }
    /* un WC relié à la boîte EU, repris au constat ; le propriétaire signe, puis le dessin change */
    await dessiner(p, async () => { const v = await C.vue(p), x = v.cx, y = v.cy, els = [C.P('w', 'wc', x - 4, y + 6), C.P('B', 'boite', x - 4, y + 2, {res: 'EU'})]; els.push(C.L('t', 'tr', ['w', 'B'], C.index(els))); await C.injecter(p, {el: els}); });
    await repris(); await proprietaire(p); signe = await garder(p); const l0 = await p.evaluate(() => { const r = window.__VT.S.visites[0].constat.rows.find(x => x.id === 'wc'); return [r.nb, r.raccord]; });
    await dessiner(p, () => p.evaluate(() => { const e = window.__vcEd.etat.doc.el.find(x => x.id === 'w'); e.lab = {dx: 1.5, dy: 1}; e.x += .3; })); w = await valider(p);
    R.ok(JS(l0) === JS(['1', 'EU_D']) && !w && await valide(p), T4 + 'étiquette et objet déplacés sur le croquis : aucune fenêtre, constat validé', [l0, w]);
    await remettre(p, signe); await dessiner(p, () => p.evaluate(() => { const S = window.__vcEd.etat, c = x => JSON.parse(JSON.stringify(S.doc.el.find(e => e.id === x))), w = c('w'), t = c('t'); w.id = 'w2'; w.x += 2; t.id = 't2'; t.v[0].a = 'w2'; t.v[0].x += 2; S.doc.el.push(w, t); })); w = await valider(p);
    R.ok(!!w && w.t === CHANGE && JS(w.l) === JS(['Installations : WC']) && JS(w.b) === JS(CHOIX), T4 + 'un second WC dessiné : la fenêtre nomme la ligne', w); if (w){ await choisir(p, 'Annuler'); await fermee(p); }
  } catch (err){ R.ok(false, 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!N.erreurs.length, 'm255, signature : aucune erreur dans la console', N.erreurs.slice(0, 2)); await N.fermer(); }
}
/* dessin du croquis déjà commencé changé par f, enregistré et refermé, puis retour au constat */
async function dessiner(p, f){
  await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]'); await C.pause(p, 200); await C.ouvrirCroquis(p, {dejaCommence: true}); await f();
  await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; ed.synchroniser(); S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 500); await C.fermerCroquis(p); await versConstat(p);
}

/* ---------- F : m255, points à vérifier ---------- */
const sansLigne = (n, t) => 'A' + n + ' « ' + t + ' » n\'est rangée sur aucune ligne du constat : vérifiez la conformité de l\'installation concernée, ou choisissez l\'installation dans l\'anomalie.';
const sansNombre = (n, l) => 'A' + n + ' : la ligne « ' + l + ' » n\'a pas de nombre.';
async function rappels(){
  const N = await C.ouvrir({fuseau: 'Europe/Paris'}), p = N.p, T5 = 'm255 T5 ', T9 = 'm255 T5 bis ', ODEUR = 'Odeur persistante', LL = 'Lave-linge raccordé sur le réseau EP';
  /* tous les points à vérifier d'un dossier dont le constat est complet, anomalies l ; f : ce qui est fait avant de lire */
  const cas = async (t, l, attendu, f) => { await poser(p, [].concat(l)); if (f) await f(); await voir(p, T5 + t, attendu, {tous: true}); };
  const ligne = (r, o) => p.evaluate(([r, o]) => { Object.assign(window.__VT.S.visites[0].constat.rows.find(x => x.id === r), o); }, [r, o]);
  const visite = o => p.evaluate(async o => { const T = window.__VT; Object.assign(T.S.visites[0], o); await T.render(); }, o);
  try {
    await C.etudeEtDossier(p);
    /* D6 */
    for (const t of [ODEUR, 'Raccord fissuré', 'Clapet anti-retour absent', 'Écoulement fictif lent']) await cas('« ' + t + ' »', t, sansLigne(1, t));
    await cas('en EP', {observation: ODEUR, reseau: 'EP'}, sansLigne(1, ODEUR)); await cas('réserve', {observation: ODEUR, nc: false}, sansLigne(1, ODEUR));
    await cas('à arbitrer : après les rappels de l\'arbitrage', {observation: ODEUR, arbitrer: true}, ['Conclusion non précisée.', sansLigne(1, ODEUR)]);
    await cas('texte long, à puce, sur deux lignes : son début, comme les rappels voisins', '- ' + 'Écoulement fictif '.repeat(8) + '\nSuite', sansLigne(1, 'Écoulement fictif '.repeat(8).slice(0, 80)));
    await cas('A1 sur sa ligne, A2 sur aucune : son numéro au dossier', [WC, ODEUR], sansLigne(2, ODEUR)); await cas('A1 sur sa ligne : rien', WC, []);
    await cas('deux anomalies', [ODEUR, 'Raccord fissuré'], [sansLigne(1, ODEUR), sansLigne(2, 'Raccord fissuré')]);
    await cas('réseau EP comme destination : l\'appareil n\'est pas nommé au tableau', 'Urinoir raccordé au réseau EP', sansLigne(1, 'Urinoir raccordé au réseau EP'));
    /* D7 */
    for (const t of ['Regard fictif cassé', 'Boîte de branchement non étanche', 'Tampon fonte manquant', 'Cunette absente', 'Fosse septique hors service', 'Puisard bouché', 'Rejet dans un puits', 'Collecteur fictif encombré', 'Canalisation fissurée', 'Réseau EU obstrué', 'Tronçon effondré', 'Branchement EU & EP cassé']) await cas('« ' + t + ' » : rien', t, []);
    await cas('le regard dit par la localisation : rien', {observation: 'Joint fictif absent', localisation: 'Regard de la cour'}, []);
    /* la pièce, non comptée, ne dit que le lieu de l'ouvrage ; un appareil nommé, ou la pièce elle-même en défaut : c'est son nombre qui manque */
    const CUISINE = 'Cuisine (évier, lave-vaisselle)', SDB = 'Salle de bain (douche ou baignoire et lavabo)';
    for (const [t, l] of [['Canalisation percée', 'Cuisine'], ['Regard non étanche', 'Salle de bain'], ['Regard EU cassé sous la cuisine', '']]) await cas('« ' + t + ' », ' + (l || 'sans lieu') + ', pièce non comptée : rien', {observation: t, localisation: l}, []);
    for (const [t, l, q] of [['Regard bouché, refoulement dans la douche', 'Salle de bain', SDB], ['Canalisation percée sous le lave-linge', 'Cuisine', 'Lave-linge'], ['Canalisation de la cuisine raccordée sur EP', '', CUISINE], ['Mauvais branchement cuisine', '', CUISINE], ['Regard cassé. Cuisine sur EP.', '', CUISINE], [ODEUR, 'Cuisine', CUISINE]]) await cas('« ' + t + ' », ' + (l || 'sans lieu') + ', non compté', {observation: t, localisation: l}, sansNombre(1, q));
    /* « branchement de… » : celui d'une installation, ou l'ouvrage */
    for (const t of ['Mauvais branchement de la chaudière', 'Branchement non conforme de l\'urinoir', 'Branchement de la climatisation sur EP', 'Urinoir qui se jette dans le regard']) await cas('« ' + t + ' »', t, sansLigne(1, t));
    await cas('« Branchement des gouttières sur EU », en EP', {observation: 'Branchement des gouttières sur EU', reseau: 'EP'}, sansLigne(1, 'Branchement des gouttières sur EU'));
    for (const t of ['Branchement cassé', 'Branchement de la maison cassé', 'Branchement d\'eaux usées obstrué', 'Puit perdu']) await cas('« ' + t + ' » : rien', t, []);
    await cas('« Aucune » choisie : rien', {observation: ODEUR, installation: 'aucune'}, []); await cas('« WC » choisi : rien', {observation: ODEUR, installation: 'wc'}, []);
    await cas('lave-linge sans nombre', LL, sansNombre(1, 'Lave-linge')); await cas('lave-linge sans nombre, choisi : le rappel d\'avant suffit', {observation: ODEUR, installation: 'lavelinge'}, 'Lave-linge : nombre non précisé.');
    await p.fill('[data-cr="nb"][data-row="lavelinge"]', '1'); await voir(p, T5 + 'nombre tapé : le rappel s\'en va pendant la frappe', ['Lave-linge : raccordement non précisé.', 'Lave-linge : méthode de contrôle non précisée.'], {tous: true, direct: true});
    await cas('nombre tapé à 0', LL, 'A1 : la ligne « Lave-linge » est à 0.', () => ligne('lavelinge', {nb: '0'}));
    await cas('« Lave-linge : nombre non précisé. » le dit déjà', LL, 'Lave-linge : nombre non précisé.', () => ligne('lavelinge', {raccord: 'EP_D'}));
    await cas('aucune installation comptée : dit une fois', LL, ['Aucune méthode de contrôle (visuel, eau, fluorescéine, fumée, résonance).', 'Aucune installation décrite : indiquez au moins un nombre.'], () => ligne('wc', {nb: '', raccord: '', methodes: []}));
    await cas('ligne ajoutée sans nombre, une autre sans nom', 'Urinoir raccordé au réseau EP', sansNombre(1, 'Urinoir'), () => p.evaluate(() => { const c = window.__VT.S.visites[0].constat; c.rows.push({id: 'x1', groupe: 'EU', label: '', std: false, nb: '', raccord: '', conforme: '', methodes: []}, {id: 'x2', groupe: 'EU', label: 'Urinoir', std: false, nb: '', raccord: '', conforme: '', methodes: []}); }));
    await cas('constat pas encore commencé', ODEUR, ['Aucune méthode de contrôle (visuel, eau, fluorescéine, fumée, résonance).', 'Aucune installation décrite : indiquez au moins un nombre.', 'Réseau desservant non précisé : départemental ou territorial.', sansLigne(1, ODEUR)], () => p.evaluate(() => { delete window.__VT.S.visites[0].constat; }));
    await cas('lieu par lieu, un lieu au moins rangé : rien', 'RDC : WC bouché. Étage : odeur fictive.', []);
    /* anomalie type, par l'écran : telle quelle (lieu ajouté compris), puis retouchée ; toutes les types ; texte d'une type choisie avant m250 */
    const type = async (q, suite, net) => { await auDossier(p); await p.click('[data-act="new-anom"][data-net="' + (net || 'EU') + '"]'); await p.waitForSelector('#modal-root #m-list'); await p.fill('#m-q', q); await p.click('#modal-root [data-m="pick"]'); await fermee(p); await p.waitForSelector('[data-af="observation"]');
      if (suite) await p.fill('[data-af="observation"]', suite); if (net) await p.click('[data-act="set-net"][data-v="' + (net === 'EP' ? 'EU' : 'EP') + '"]'); await p.fill('[data-af="localisation"]', 'Jardin fictif'); await p.click('[data-act="validate-anom"]'); await p.waitForSelector('[data-act="new-anom"]'); await C.pause(p, 150); await auConstat(p); };
    await poser(p, []); await type('fontaine'); await voir(p, T5 + 'anomalie type telle quelle, son lieu ajouté : rien', [], {tous: true});
    await poser(p, []); await type('fontaine', 'Rejet de la fontaine du jardin sur le réseau EP'); await voir(p, T5 + 'anomalie type retouchée', sansLigne(1, 'Rejet de la fontaine du jardin sur le réseau EP'), {tous: true});
    const AVANT = 'Rejet de la descente EP avant sur le réseau EU'; await poser(p, []); await type('descente EP avant sur le réseau', '', 'EP'); const a3 = await p.evaluate(() => { const a = window.__VT.S.anoms[0]; return [a.reseau, a.observation, a.catTexte]; }), l3 = await lus(p, {tous: true});
    R.ok(JS(a3) === JS(['EU', AVANT, AVANT]) && JS(l3) === JS([sansLigne(1, AVANT)]), T5 + 'anomalie type EP dont on touche ensuite « EU » : le rappel, comme pour le même texte tapé', [a3, l3]);
    const changees = await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0], l = await T.DB.all('biblio'), lire = (b, o) => T.constatIssues(v, [Object.assign({id: 't', reseau: b.reseau === 'EP' ? 'EU' : 'EP', observation: b.observation, photos: []}, o)]).join(' ');
      return [l.length, l.filter(b => lire(b, {catTexte: b.observation}) !== lire(b, {})).map(b => b.observation)]; });
    R.ok(changees[0] === 56 && !changees[1].length, T5 + 'les 56 types, réseau changé : les rappels du même texte tapé à la main', changees);
    const types = await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0], l = await T.DB.all('biblio'); return [l.length, l.filter(b => [{catTexte: b.observation}, {}].some(o => T.constatIssues(v, [Object.assign({id: 't', reseau: b.reseau, observation: b.observation, photos: []}, o)]).some(t => /aucune ligne/.test(t)))).map(b => b.observation)]; });
    R.ok(types[0] === 56 && !types[1].length, T5 + 'les 56 anomalies types laissées telles quelles, choisies avant m250 comprises : aucun rappel', types);
    /* anomalie du croquis, reliée ou déliée (croquis supprimé) ; saisie à la main et placée sur le plan */
    await cas('anomalie du croquis : rien', [{observation: ODEUR, croquis: {cle: 'fictive:1', objId: 'x'}}, {observation: 'Raccord fissuré', croquis: {codes: [], regle: 'fictive'}}], []);
    await cas('saisie à la main, placée sur le plan', {observation: ODEUR, croquis: {objId: 'x'}}, sansLigne(1, ODEUR));
    await cas('brouillon : le seul rappel d\'avant', {observation: ODEUR, brouillon: true}, 'Anomalie A1 non validée.');
    /* après les rappels d'avant : liste, puis question « Faire signer malgré tout ? » (quatre points) ; il n'empêche pas de signer */
    await poser(p, [WC]); await reprendre(p); await ajouter(p, 2, ODEUR); await ajouter(p, 3, {observation: CLAPET, brouillon: true}); await voir(p, T5 + 'après les autres rappels', [ajoutee(A(2, ODEUR)), 'Anomalie A3 non validée.', sansLigne(2, ODEUR)], {tous: true});
    await poser(p, [ODEUR], {reseau: '', soussigne: '', sigTech: SIG}); await ligne('wc', {raccord: '', methodes: []}); await visite({nom: ''}); const q5 = await proprietaire(p);
    R.ok(/^Faire signer malgré tout \? 7 points restent à vérifier : /.test(q5) && q5.indexOf('aucune ligne') < 0, T5 + 'question avant la signature : les quatre points d\'avant y restent', q5);
    await poser(p, [ODEUR], {sigTech: SIG}); const q6 = await proprietaire(p), w = await valider(p), l6 = await lus(p, {tous: true}), i6 = await imprime(p);
    R.ok(q6.indexOf('1 point reste à vérifier : ' + sansLigne(1, ODEUR)) > 0 && !w && await valide(p), T5 + 'seul point à vérifier : dit dans la question, il n\'empêche ni de signer ni de valider', [q6, w]);
    R.ok(!l6.length && nullePart(i6, 'aucune ligne') && dans(i6, ODEUR), T5 + 'constat signé : aucun rappel, ni à l\'écran ni au PDF', l6);
    /* croquis désactivé, absent */
    await poser(p, [ODEUR, LL]); const deux = [sansLigne(1, ODEUR), sansNombre(2, 'Lave-linge')]; await voir(p, T5 + 'une ligne manque, un nombre manque', deux, {tous: true});
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: false}); }); await versPageConstat(p); await voir(p, T5 + 'croquis désactivé : mêmes rappels', deux, {tous: true});
    await p.evaluate(() => { window.__module = Object.getOwnPropertyDescriptor(window, 'VCroquis'); Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true}); }); await voir(p, T5 + 'croquis absent : mêmes rappels', deux, {tous: true});
    await p.evaluate(async () => { Object.defineProperty(window, 'VCroquis', window.__module); await window.__VT.ACTIONS['vc-actif']({checked: true}); });

    /* T5 bis (D9) : visite non effectuée ; ce que son constat imprime, adresse et nom, et rien d'autre */
    const ADR = 'Adresse du branchement manquante : « Modifier le numéro ou l\'adresse », dans le dossier.', NOM = 'Nom du propriétaire manquant : renseignez la fiche contact.', DIT = () => p.evaluate(() => (document.querySelector('#c-rappels') || {}).textContent);
    for (const s of ['absent', 'refus', 'hors_zone']){
      const nu = async (t, o, attendu) => { await poser(p, []); await p.evaluate(() => { delete window.__VT.S.visites[0].constat; }); await visite(Object.assign({statut: s, adresse: '12 rue Fictive'}, o)); const l = await lus(p, {tous: true}); R.ok(JS(l) === JS(attendu) && (attendu.length || await DIT() === PRET), T9 + s + ', ' + t, [l, await DIT()]); };
      await nu('sans adresse', {adresse: ''}, [ADR]); await nu('sans nom', {nom: ''}, [NOM]); await nu('ni l\'un ni l\'autre', {adresse: ' ', nom: ' '}, [ADR, NOM]); await nu('sans date (jamais imprimée) : rien', {dateVisite: ''}, []); await nu('complète', {}, []);
      const i9 = await imprime(p); R.ok(dans(i9, '12 rue Fictive') && dans(i9, 'Nom Fictif') && nullePart(i9, '10/12/2026'), T9 + s + ' : le PDF imprime l\'adresse et le nom, pas la date');
    }
    await poser(p, [ODEUR, LL]); await visite({statut: 'absent', adresse: ''}); const l9 = await lus(p, {tous: true}); R.ok(l9.length === 2 && /^Dossier au statut « Absent » alors que/.test(l9[0]) && l9[1] === ADR, T9 + 'anomalies saisies : la phrase d\'avant (m252), l\'adresse, aucun rappel de rangement', l9);
    await poser(p, [], {sigTech: SIG}); await visite({statut: 'absent', adresse: ''}); const w9 = await valider(p), n9 = await lus(p, {tous: true}); R.ok(!w9 && await valide(p) && !n9.length, T9 + 'validé quand même ; constat signé : aucun rappel', [w9, n9]);
  } catch (err){ R.ok(false, 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!N.erreurs.length, 'm255, points à vérifier : aucune erreur dans la console', N.erreurs.slice(0, 2)); await N.fermer(); }
}

(async () => { if (process.argv.indexOf('--seul=m255') < 0){ await parEcran(); await decisions(); await croquis(); } await signature(); await rappels(); R.fin(); })().catch(e => { console.log('ÉCHEC', e && e.stack || e); process.exit(1); });
