// m207 (souhait 13, correctif 13.4, première moitié : D9 de .claude/conception-bareme.md ; Q18 a du 12 déc. 2026) : « Reprendre le barème
// des Réglages », dans les Réglages du croquis. Cas 0 (test qui reproduit) : croquis créé avec la cunette d'origine (NC), cunette réglée
// ensuite en Réserve dans les Réglages de la tablette : « Reprendre » met la cunette non décidée en réserve, et son enregistrement intact
// suit ; avant m207 : pas de bouton. Scénario 13.4.1 (cas 1 à 4) : confirmation qui nomme les entrées, les sorties et les natures qui
// changent ; boîte manquante réglée NC qui entre au dossier ; décision de Contrôles (cunette écartée) et enregistrement retouché (nature
// mise à arbitrer dans le dossier) gardés ; « obstrué ou encombré » posé avant le réglage : il suit si son texte est celui de sa ligne et si
// sa nature et son statut sont ceux de l'ancien barème, sinon il les garde (B5) ; retrait qui emporte une photo, dit par la confirmation
// (forcer) ; « Annuler » et « Rétablir » (S-N6). Cas 5 : bouton inactif quand le croquis juge déjà comme la tablette ; croquis sans
// doc.bareme : « Reprendre » le lui pose. Scénario 13.4.2 (cas 6) : pas de bouton dans le module seul (croquis/index.html).
// Reprise (relecture de m207), page B : croquis d'avant m206 (sans doc.bareme), liste rapide posée comme en v1.7.6 (NC, retenue). Cas 7
// (défaut 1) : « Regard : cassé ou fissuré » réglé « À arbitrer » ; les entrées dont la nature a été choisie au dossier (« Réserve » de
// Contrôles ; « À arbitrer » dans l'anomalie du dossier) la gardent et restent au dossier ; l'entrée intacte suit et en sort. Cas 8
// (défaut 2) : « obstrué ou encombré » posé sur un regard EP en v1.7.6 suit le barème (réserve), et la confirmation le nomme. Cas 9
// (défauts 4 et 5) : retour à l'étude pendant la lecture du barème de la tablette : le croquis ne s'ouvre pas.
// m208 (13.4, D10 ; Q16 a), page C, cas 10 : « Reprendre » vers un barème où le rejet au réseau EP est en réserve : la confirmation dit
// « Change de nature : …, non-conformité → réserve », puis la ligne « WC » du constat passe de « non » à « oui », « Conformes avec réserves ».
// m220 (Q25 a du 20 déc. 2026), page D, cas 11 à 14 : une nature que l'opérateur choisit lui-même, même égale à celle du barème (« Réserve »
// de Contrôles et de l'anomalie du dossier sur un « obstrué ou encombré » EP, « Non-conformité » de Contrôles sur une cunette et sur une
// boîte manquante hors du dossier), est marquée (natFixe) et « Reprendre » la garde, sans la nommer ; témoins : choix différent (m208)
// gardé, choix identique d'avant m220 (sans la marque) et puce touchée croquis désactivé (rien d'écrit) : ils suivent ; un type la remplace.
// Reprise de m220 : cas 15, anomalie saisie à la main au dossier, sans lien avec le croquis : la puce allumée de Contrôles n'écrit rien
// (passée en EU, elle est non conforme), une autre puce écrit la nature sans la marque ; cas 16, nature fixée égale à celle du dessin noté,
// mise « Écartée » : « Supprimer ce croquis » annonce la perte de sa saisie.
// m227 (Q42 a du 22 déc. 2026), pages E et F, cas 17 à 25 : dans Contrôles ou la fiche de l'objet, « Non-conformité » ou « Réserve » touchée sur
// une anomalie « À arbitrer » la retient aussi : elle entre au dossier. Cas 17 (test qui reproduit) : cunette réglée « à arbitrer », conclusion
// du croquis et du constat, « Annuler » et « Rétablir » ; 18 : boîte manquante, tampon absent (fiche du regard) ; 19 : liste rapide, anomalie
// remise « À arbitrer » (sa saisie revient) ; 20 : croquis de m220 à m226, nature choisie sans statut : rien ne change à l'ouverture ; 21 :
// « Reprendre » n'y touche plus ; 22, témoins : fosse peut-être traversée, « Écartée », déjà retenue ; 23 : anomalie du seul projet ; 24 :
// double toucher, le second n'agit pas sur l'anomalie amenée sous le doigt ; 25 (et 22, fosse) : « Annuler » et « Rétablir » après une action sur
// une autre anomalie du dossier, ou après un changement du dessin. Cas 11 à 13 : la décision sans statut y est écrite telle quelle.
// m234 (volet gestes), page F, cas 26 : double toucher (120 ms) sur un bouton de la fiche, de Contrôles ou d'un dialogue qui fait venir autre
// chose sous le doigt : seul le premier agit, avec un message ; le toucher voulu qui suit agit. Tests qui reproduisent : « Supprimer » d'une
// anomalie saisie (l'anomalie voisine était retenue ou supprimée), « Ajouter une anomalie » (la première de la liste était posée), « Fermer » et
// « Retirer du plan » (l'objet était supprimé), une ligne de la liste rapide (la nature posée changeait), « Annuler » d'un dialogue (un objet
// était dessiné dessous, ou le croquis quitté pour le dossier) ; « Supprimer du dossier » (la question était validée sans être lue : anomalie
// et photos perdues) ; « Nouvelle destination » (la fiche se refermait aussitôt) ; case d'un calque (décochée malgré le message) ; texte de la
// page choisi (Ctrl+A), objet glissé au stylet : le geste restait ouvert. Témoins : le clavier, un toucher à plus de 48 px, une anomalie du
// dossier placée depuis la liste (seule, ou la première de trois). T9 et T10 : question ouverte sous le doigt, au vrai toucher, puis avec
// des événements fabriqués d'un seul trait (aucun délai n'y joue) : elle attend un toucher voulu.
// m237 (point 31 de la liste triée ; Q42 a), page G, cas 27 à 30, au doigt : croquis supprimé (l'anomalie reste au dossier, sans lien), puis
// refait à l'identique : un seul toucher retient l'anomalie « À arbitrer » et la gardée est reprise avec la nature touchée. Cas 27 (test qui
// reproduit) : descente vers « Mare », « Réserve » puis « Non-conformité » : puce, dossier, constat, croquis rouvert ; « Annuler » et
// « Rétablir », deux fois ; 28 : l'inverse sur une boîte manquante, texte et préconisation saisis dans Contrôles avant le toucher ; 29 :
// seconde suppression, troisième croquis, « Retenue » seule, puis « Reprendre » ; 30 : reprise en « Non-conformité », remise en « Réserve »,
// tuyau effacé, placée à la main deux fois sur un appareil effacé ensuite, tuyau retracé : la « Réserve » reste. Sur c1f3e96 (v1.7.8, avant
// m237), page G : 1/7 (l'anomalie reprise gardait sa nature et son texte ; seule la console sans erreur passe) ; sur la première version de
// m237 : 6/7 (cas 30 : non conforme de nouveau).
// m236 (Q52 a du 23 déc. 2026), page F, cas 31 : « Retenue » touchée deux fois (0,1 s) sur une anomalie à arbitrer dont la carte remonte : le
// second toucher tombait sur « Non-conformité » de la même anomalie et fixait sa nature, sans message ; il est ignoré ; à 0,7 s, ou au clavier,
// il agit. Témoins : les puces d'une carte restée en place. La même règle dans le reste de l'éditeur : second-toucher.js.
// m252 (E), page G, cas 32 à 35 : croquis supprimé puis refait, ligne du constat de l'anomalie gardée ; constat créé après, par « Reprendre du
// croquis ». Cas 32 : descente avant aux EU, localisée au dossier, refaite conforme, l'arrière aux EU : « Gouttières arrière » non conforme,
// l'avant conforme ; 33 : descente avant vers « Mare », « Réserve », refaite à l'arrière, « Non-conformité » au doigt ; « Annuler » et
// « Rétablir » : la ligne d'avant, puis la neuve ; 34, témoins : ligne choisie par le technicien, même façade ; 35 : appareil d'une ligne
// « Autres » : l'anomalie gardée y est rangée. Ces quatre cas seuls, sur b616998 (avant m252) : 32, 33 et 35 échouent.
// Plan fictif injecté ; données fictives seulement.
'use strict';
const C = require('./commun');
const R = C.rapport('reprendre');
const JS = x => JSON.stringify(x);
const PAN = '.vc .vc-panneau:not([hidden]) .vc-pcorps', BTN = PAN + ' button[data-a="baremeReprendre"]', OE = 'reg|obstrué ou encombré:autres';
const OBS = 'Regard : obstrué ou encombré', PRECO = 'Curage du regard', CF = 'Regard : cassé ou fissuré', RCF = 'Réhabilitation du regard';
const Pv = (id, t, x, y, q) => C.P(id, t, x, y, Object.assign({meth: ['eau'], visitable: 'oui', cote: 'avant', tampon: 'fonte'}, q || {}));

/* route (« #/… » telle quelle ; sinon celle du dossier ouvert) */
const aller = async (p, quoi) => {
  await p.evaluate(async quoi => { const T = window.__VT, v = T.S.visites[0], h = quoi.charAt(0) === '#' ? quoi : '#/e/' + v.etudeId + '/v/' + v.id + (quoi ? '/' + quoi : '');
    if (location.hash !== h){ location.hash = h; await new Promise(r => setTimeout(r, 350)); } else T.render(); }, quoi);
  await C.pause(p, 300);
};
/* Réglages de la tablette : lignes [q, clé, valeur] du barème du croquis (q : 'regles' ou 'manu'), par leurs puces ; 500 ms entre deux : plus vite,
   la page défilée amène la suivante sous le même point et ce second toucher est ignoré (m250) */
const reglerTablette = async (p, lignes) => {
  await aller(p, '#/reglages'); await p.waitForSelector('#nat-regles', {state: 'attached', timeout: 5000});
  await p.evaluate(() => ['nat-manu', 'nat-regles'].forEach(id => { document.getElementById(id).open = true; })); await C.pause(p, 150);
  for (const [q, k, v] of lignes){ await p.click('[data-bar="' + q + '|' + k + '"] [data-act="bar-nat"][data-v="' + v + '"]'); await C.pause(p, 500); }
};
/* croquis du dossier rouvert */
const rouvrir = async p => {
  await aller(p, ''); await C.ouvrirCroquis(p, {dejaCommence: true});
  await p.waitForFunction(() => !!document.querySelector('#modal-root .vc'), null, {timeout: 8000}); await C.pause(p, 300);
};
/* Réglages du croquis ouverts : bouton « Reprendre le barème des Réglages » (absent, actif ou inactif) et texte qui le suit */
const bouton = async p => {
  await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(p, 250);
  return p.evaluate(BTN => { const b = document.querySelector(BTN); if (!b) return 'absent';
    const m = b.parentElement.querySelector('.vc-muet'); return (b.disabled ? 'inactif' : 'actif') + (m ? ' | ' + m.textContent : ''); }, BTN);
};
/* dialogue de l'éditeur ouvert : titre, texte, lignes, bouton principal (« danger » s'il l'est) */
const dialogue = p => p.evaluate(() => { const m = [...document.querySelectorAll('.vc .vc-modal')].pop(); if (!m) return null;
  const ok = m.querySelector('[data-r="1"]');
  return {titre: m.querySelector('h3').textContent, texte: (m.querySelector('p') || {}).textContent || '', lignes: [...m.querySelectorAll('li')].map(l => l.textContent),
    ok: ok.textContent + (ok.classList.contains('vc-danger') ? ' (danger)' : '')}; });
const repondre = async (p, r) => { await C.pause(p, 450); await p.click('.vc .vc-modal [data-r="' + r + '"]'); await C.pause(p, 800); };
/* état : doc.bareme ; anomalies du dessin (clé, NC ou R, « bar » : natBareme, statut), sans le dossier ; décisions ; pas d'annulation ;
   anomalies du dossier (clé du croquis, natureAnom), leurs photos et leurs identifiants */
const etat = p => p.evaluate(async () => {
  const T = window.__VT, V = window.VCroquis, ed = window.__vcEd, cp = x => JSON.parse(JSON.stringify(x)); await T.flushSaves();
  const d = ed.doc(), L = V.anomaliesDoc(cp(d), V.analyser(cp(d), 'edl')), v = T.S.visites[0], A = T.S.anoms.filter(a => a.visiteId === v.id), cle = a => a.croquis ? a.croquis.cle : 'saisie';
  return {bareme: 'bareme' in d ? JSON.stringify(d.bareme) : 'absent', croquis: L.map(a => a.cle + ':' + (a.nc ? 'NC' : 'R') + (a.natBareme ? ':bar' : '') + ':' + a.st).sort().join(', '),
    decisions: JSON.stringify(d.decisions), undo: ed.etat.undo.length, redo: ed.etat.redo.length, manu: JSON.stringify(d.anomManu.map(m => [m.id, m.nc, m.st, !!m.natBareme])),
    dossier: A.map(a => cle(a) + ':' + T.natureAnom(a)).sort().join(', '), photos: A.filter(a => (a.photos || []).length).map(a => cle(a) + ':' + a.photos.length).join(', '),
    ids: A.reduce((o, a) => { o[cle(a)] = a.id; return o; }, {})};
});
/* barème complet attendu : l'origine, avec les écarts e ({clé de règle ou de ligne: valeur}) */
const complet = (p, e) => p.evaluate(e => { const B = window.VCroquis.BAREME, o = {v: 1, regles: {}, manu: {}};
  B.regles.forEach(g => { if (!g.verrou) o.regles[g.cle] = e[g.cle] || g.origine; }); B.manu.forEach(l => { o.manu[l.cle] = e[l.cle] || l.origine; }); return JSON.stringify(o); }, e);

async function pageA(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await C.ouvrirCroquis(p);
    /* 5 (début) : croquis neuf, barème de la tablette d'origine : bouton inactif ; de même sans doc.bareme (plan d'avant m206) */
    const b5a = await bouton(p);
    await p.evaluate(() => { const d = window.__vcEd.doc(); window.__m207 = d.bareme; delete d.bareme; }); const b5b = await bouton(p);
    await p.evaluate(() => { window.__vcEd.doc().bareme = window.__m207; });
    R.ok(b5a === 'inactif | Le croquis suit déjà le barème des Réglages.' && b5b === b5a,
      '5 barème de la tablette d\'origine : bouton visible mais inactif, « Le croquis suit déjà le barème des Réglages. », avec ou sans doc.bareme (' + JS({b5a, b5b}) + ')');

    /* plan fictif : WC → R1 → R2 → R3 → R4 → boîte EU (regards R1 à R3 sans cunette, R4 non accessible) ; évier → collecteur EU sans boîte
       (boîte manquante, à arbitrer d'origine). Cunette de R3 écartée dans Contrôles. Liste rapide « obstrué ou encombré » : sur R1 telle que
       posée (NC, retenue), sur R2 au texte retouché, sur R3 mise « À arbitrer » dans Contrôles */
    const s = Pv('s', 'wc', 0, 20), r1 = Pv('R1', 'regard', 0, 16, {cunette: 'non'}), r2 = Pv('R2', 'regard', 0, 12, {cunette: 'non'}), r3 = Pv('R3', 'regard', 0, 8, {cunette: 'non'});
    const r4 = Pv('R4', 'regard', 0, 4, {acces: 'non'}), b = Pv('B', 'boite', 0, 0, {res: 'EU'}), e = Pv('e', 'evier', 12, 8), j = C.J('j', 12, 0), I = C.index([s, r1, r2, r3, r4, b, e, j]);
    const el = [s, r1, r2, r3, r4, b, e, j, C.L('L1', 'tr', ['s', 'R1'], I), C.L('L2', 'tr', ['R1', 'R2'], I), C.L('L3', 'tr', ['R2', 'R3'], I), C.L('L4', 'tr', ['R3', 'R4'], I),
      C.L('L5', 'tr', ['R4', 'B'], I), C.L('L6', 'tr', ['e', 'j'], I), C.L('K', 'col', [[6, 0], 'j', [18, 0]], I)];
    const manu = [{id: 'm-r1', objId: 'R1', reseau: 'EU', obs: OBS, preco: PRECO, nc: true, st: 'retenue'}, {id: 'm-r2', objId: 'R2', reseau: 'EU', obs: OBS + ' (racines, fictif)', preco: PRECO, nc: true, st: 'retenue'},
      {id: 'm-r3', objId: 'R3', reseau: 'EU', obs: OBS, preco: PRECO, nc: true, st: 'arbitrer'}];
    await p.evaluate(([el, manu]) => { const ed = window.__vcEd, S = ed.etat;
      S.doc.el = el; S.doc.anomManu = manu; S.doc.decisions = {'cunette:R3': {st: 'ecartee'}}; S.doc.ordre = []; S.doc.rev = (S.doc.rev || 0) + 1;
      S.undo = []; S.redo = []; S.sel = null; S.panneau = null; ed.synchroniser(); }, [el, manu]);
    await p.waitForFunction(() => window.__VT.S.anoms.filter(a => a.croquis).length >= 5, null, {timeout: 8000}).catch(() => {});
    /* dossier : nature de la cunette de R2 mise « À arbitrer » ; une photo (fictive) sur l'anomalie du regard non accessible */
    await p.evaluate(async () => { const T = window.__VT, ed = window.__vcEd, de = c => T.S.anoms.find(a => a.croquis && a.croquis.cle === c);
      const a2 = de('cunette:R2'), a4 = de('acces:R4'); a2.arbitrer = true; delete a2.nc; a4.photos = ['ph-fictive-m207'];
      await T.DB.put('anomalies', a2); await T.DB.put('anomalies', a4); ed.synchroniser(); });
    const e0 = await etat(p);
    await C.fermerCroquis(p);
    /* Réglages de la tablette : cunette en réserve, boîte manquante NC, regard non accessible à arbitrer, « obstrué ou encombré » des
       autres réseaux en réserve */
    await reglerTablette(p, [['regles', 'cunette', 'reserve'], ['regles', 'sansboite', 'nc'], ['regles', 'acces', 'arbitrer'], ['manu', OE, 'reserve']]);
    await rouvrir(p);
    const e1 = await etat(p), orig = await complet(p, {}), tab = await complet(p, {cunette: 'reserve', sansboite: 'nc', acces: 'arbitrer', [OE]: 'reserve'});
    const AV = 'acces:R4:NC:retenue, cunette:R1:NC:retenue, cunette:R2:NC:retenue, cunette:R3:NC:ecartee, m-r1:NC:retenue, m-r2:NC:retenue, m-r3:NC:arbitrer, sansboite:K:EU:NC:arbitrer';
    const DAV = 'acces:R4:nc, cunette:R1:nc, cunette:R2:arbitrer, m-r1:nc, m-r2:nc';
    if (!R.ok(e0.croquis === AV && e0.dossier === DAV && e0.photos === 'acces:R4:1' && e1.croquis === AV && e1.dossier === DAV && e1.bareme === orig && e1.undo === 0,
      'préparation : croquis créé au barème d\'origine (cunette NC), rouvert après le réglage de la tablette sans changer ; dossier : cunettes de R1 et R2 (celle-ci à arbitrer), '
      + 'regard non accessible avec sa photo, deux « obstrué ou encombré » (' + JS({e0: e0.croquis, d0: e0.dossier, e1: e1.croquis, d1: e1.dossier, bareme: e1.bareme === orig ? 'origine' : e1.bareme}) + ')')) return;

    /* 0 et 1 : bouton actif ; la confirmation nomme ce qui entre au dossier, ce qui en sort (avec la photo) et les natures qui changent */
    const b0 = await bouton(p);
    if (!R.ok(b0 === 'actif', '0 Réglages du croquis : bouton « Reprendre le barème des Réglages » actif (' + b0 + ')')) return;
    const L0 = await p.evaluate(() => window.__vcEd.liste().map(a => ({cle: a.cle, num: a.num ? 'A' + a.num : '', obs: a.obs})));
    const de = k => L0.find(a => a.cle === k) || {}, ord = l => l.slice().sort((x, y) => parseInt(x.replace(/^\D+/, ''), 10) - parseInt(y.replace(/^\D+/, ''), 10));
    const att1 = ['Entre au dossier : ' + de('sansboite:K:EU').obs + ' (non-conformité)',
      'Sort du dossier : ' + de('acces:R4').num + ' ' + de('acces:R4').obs + ' ; sa photo, dans le dossier, sera supprimée avec elle']
      .concat(ord(['cunette:R1', 'm-r1'].map(k => de(k).num + ' ' + de(k).obs + ', non-conformité → réserve')).map(x => 'Change de nature : ' + x));
    await p.click(BTN); await C.pause(p, 300);
    const d1 = await dialogue(p);
    /* « Annuler » de la confirmation : rien ne change */
    await repondre(p, '0'); const e1b = await etat(p);
    R.ok(!!d1 && d1.titre === 'Reprendre le barème des Réglages ?' && JS(d1.lignes) === JS(att1) && d1.ok === 'Reprendre (danger)'
      && /décisions de Contrôles/.test(d1.texte) && /photos supprimées/.test(d1.texte) && JS(e1b) === JS(e1),
      '1 confirmation : la boîte manquante entre au dossier, le regard non accessible en sort avec sa photo, la cunette de R1 et son « obstrué ou encombré » changent de nature ; '
      + 'rien sur R2 ni R3 ; « Annuler » ne change rien (' + JS(d1) + (JS(e1b) === JS(e1) ? '' : ' ; après Annuler : ' + JS(e1b)) + ')');

    /* « Reprendre » confirmé */
    await p.click(BTN); await C.pause(p, 300); await repondre(p, '1');
    await p.waitForFunction(() => !window.__VT.S.anoms.some(a => a.croquis && a.croquis.cle === 'acces:R4'), null, {timeout: 8000}).catch(() => {});
    const e2 = await etat(p), b2 = await bouton(p);
    const AP = 'acces:R4:NC:bar:arbitrer, cunette:R1:R:bar:retenue, cunette:R2:R:bar:retenue, cunette:R3:R:bar:ecartee, m-r1:R:bar:retenue, m-r2:NC:retenue, m-r3:NC:arbitrer, sansboite:K:EU:NC:bar:retenue';
    const DAP = 'cunette:R1:reserve, cunette:R2:arbitrer, m-r1:reserve, m-r2:nc, sansboite:K:EU:nc';
    R.ok(/cunette:R1:R:bar:retenue/.test(e2.croquis) && /cunette:R1:reserve/.test(e2.dossier) && e2.ids['cunette:R1'] === e1.ids['cunette:R1'],
      '0 « Reprendre » : la cunette non décidée de R1 passe en réserve, et son enregistrement intact suit (' + JS({croquis: e2.croquis, dossier: e2.dossier}) + ')');
    R.ok(e2.bareme === tab && e2.croquis === AP && e2.dossier === DAP && e2.photos === '' && e2.decisions === e1.decisions && e2.undo === 1
      && e2.manu === JS([['m-r1', false, 'retenue', true], ['m-r2', true, 'retenue', false], ['m-r3', true, 'arbitrer', false]]) && b2 === 'inactif | Le croquis suit déjà le barème des Réglages.',
      '2 doc.bareme = barème complet de la tablette ; boîte manquante retenue, entrée au dossier (NC) ; regard non accessible à arbitrer, sorti avec sa photo ; cunette écartée '
      + 'gardée (décisions inchangées), cunette de R2 gardée à arbitrer dans le dossier ; « obstrué ou encombré » : R1 suit (réserve), R2 (texte retouché) et R3 (à arbitrer) '
      + 'gardent leur nature et leur statut ; un pas d\'annulation ; bouton inactif (' + JS({bareme: e2.bareme === tab ? 'tablette' : e2.bareme, croquis: e2.croquis, dossier: e2.dossier,
        photos: e2.photos, decisions: e2.decisions, undo: e2.undo, manu: e2.manu, b2}) + ')');

    /* 3 : « Annuler » remet le croquis, le dossier et doc.bareme (la photo supprimée ne revient pas) ; 4 : « Rétablir » refait le tout */
    await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 800);
    await p.waitForFunction(() => window.__VT.S.anoms.some(a => a.croquis && a.croquis.cle === 'acces:R4'), null, {timeout: 8000}).catch(() => {});
    const e3 = await etat(p);
    R.ok(e3.bareme === e1.bareme && e3.croquis === AV && e3.dossier === DAV && e3.manu === e1.manu && e3.photos === '' && e3.ids['acces:R4'] === e1.ids['acces:R4'] && e3.undo === 0 && e3.redo === 1,
      '3 « Annuler » : doc.bareme, anomalies du croquis et du dossier d\'avant ; le regard non accessible revient (même identifiant), sans sa photo ('
      + JS({bareme: e3.bareme === e1.bareme ? 'avant' : e3.bareme, croquis: e3.croquis, dossier: e3.dossier, photos: e3.photos, manu: e3.manu}) + ')');
    await p.evaluate(() => window.__vcEd.refaire()); await C.pause(p, 800);
    await p.waitForFunction(() => !window.__VT.S.anoms.some(a => a.croquis && a.croquis.cle === 'acces:R4'), null, {timeout: 8000}).catch(() => {});
    const e4 = await etat(p);
    R.ok(e4.bareme === tab && e4.croquis === AP && e4.dossier === DAP && e4.manu === e2.manu && e4.ids['sansboite:K:EU'] === e2.ids['sansboite:K:EU'] && e4.undo === 1 && e4.redo === 0,
      '4 « Rétablir » : barème de la tablette, anomalies du croquis et du dossier d\'après « Reprendre » (boîte manquante revenue avec son identifiant) ('
      + JS({bareme: e4.bareme === tab ? 'tablette' : e4.bareme, croquis: e4.croquis, dossier: e4.dossier, manu: e4.manu}) + ')');

    /* 5 (fin) : croquis sans doc.bareme (plan d'avant m206), qui suit l'origine : bouton actif ; « Reprendre » lui pose le barème complet */
    await p.evaluate(() => { const ed = window.__vcEd; delete ed.doc().bareme; ed.synchroniser(); }); await C.pause(p, 500);
    const e5a = await etat(p), b5c = await bouton(p);
    await p.click(BTN); await C.pause(p, 300); const d5 = await dialogue(p); await repondre(p, '1');
    const e5 = await etat(p);
    R.ok(e5a.bareme === 'absent' && /cunette:R1:NC:retenue/.test(e5a.croquis) && b5c === 'actif' && !!d5 && e5.bareme === tab && e5.croquis === AP && e5.dossier === DAP,
      '5 croquis sans doc.bareme (cunette d\'origine) : bouton actif ; « Reprendre » lui pose le barème complet de la tablette (' + JS({b5c, avant: e5a.croquis, apres: e5.croquis, dossier: e5.dossier}) + ')');

    /* 6 (scénario 13.4.2) : module seul (croquis/index.html), sans le barème de l'application : pas de bouton */
    const q = await A.ctx.newPage(); q.on('pageerror', x => A.erreurs.push('exception (module) : ' + x.message));
    await q.goto(A.url + 'croquis/index.html'); await q.waitForFunction(() => window.__VCL && window.__VCL.demo, null, {timeout: 8000});
    await q.evaluate(() => window.__VCL.demo()); await q.waitForFunction(() => window.__vcEd && window.__vcEd.doc(), null, {timeout: 8000}); await C.pause(q, 400);
    const m6 = await bouton(q), r6 = await q.evaluate(PAN => !!document.querySelector(PAN + ' [data-a="replacerTout"]'), PAN);
    R.ok(m6 === 'absent' && r6, '6 module seul : Réglages du croquis ouverts, sans bouton « Reprendre le barème des Réglages » (' + JS({m6, reglages: r6}) + ')');
  } finally { R.ok(!A.erreurs.length, 'A : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* page B (reprise de m207) : croquis d'avant m206, sans doc.bareme ; liste rapide posée comme en v1.7.6 (NC, retenue) */
async function pageB(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await C.ouvrirCroquis(p);
    /* plan fictif : WC → R1 (sans cunette) → R2 → R3 → boîte EU → collecteur EU ; descente → R5 → collecteur EP. « Regard : cassé ou
       fissuré » sur R1 (intacte), R2 (« Réserve » choisie dans Contrôles) et R3 (« À arbitrer » choisi dans l'anomalie du dossier) ;
       « Regard : obstrué ou encombré » sur R5 (EP) */
    const s = Pv('s', 'wc', 0, 26), r1 = Pv('R1', 'regard', 0, 20, {cunette: 'non'}), r2 = Pv('R2', 'regard', 0, 14, {cunette: 'oui'}), r3 = Pv('R3', 'regard', 0, 8, {cunette: 'oui'});
    const b = Pv('B', 'boite', 0, 2, {res: 'EU'}), jE = C.J('jE', 0, 0), dp = Pv('dEP', 'descente', 14, 26), r5 = Pv('R5', 'regard', 14, 14), jP = C.J('jP', 14, 0), I = C.index([s, r1, r2, r3, b, jE, dp, r5, jP]);
    const el = [s, r1, r2, r3, b, jE, dp, r5, jP, C.L('L1', 'tr', ['s', 'R1'], I), C.L('L2', 'tr', ['R1', 'R2'], I), C.L('L3', 'tr', ['R2', 'R3'], I), C.L('L4', 'tr', ['R3', 'B'], I),
      C.L('L5', 'tr', ['B', 'jE'], I), C.L('KE', 'col', [[-6, 0], 'jE', [6, 0]], I), C.L('L6', 'tr', ['dEP', 'R5'], I), C.L('L7', 'tr', ['R5', 'jP'], I), C.L('KP', 'col', [[8, 0], 'jP', [20, 0]], I, {res: 'EP'})];
    const v176 = (id, o, res, obs, preco) => ({id, objId: o, reseau: res, obs, preco, nc: true, st: 'retenue'});
    const manu = [v176('m-ep', 'R5', 'EP', OBS, PRECO), v176('m-int', 'R1', 'EU', CF, RCF), v176('m-ctl', 'R2', 'EU', CF, RCF), v176('m-dos', 'R3', 'EU', CF, RCF)];
    await p.evaluate(([el, manu]) => { const ed = window.__vcEd, S = ed.etat; delete S.doc.bareme;
      S.doc.el = el; S.doc.anomManu = manu; S.doc.decisions = {}; S.doc.ordre = []; S.doc.rev = (S.doc.rev || 0) + 1;
      S.undo = []; S.redo = []; S.sel = null; S.panneau = null; ed.synchroniser(); }, [el, manu]);
    await p.waitForFunction(() => window.__VT.S.anoms.filter(a => a.croquis).length >= 5, null, {timeout: 8000}).catch(() => {});
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 400);
    await p.click('.vc-chip[data-a="decNc"][data-cle="m-ctl"][data-v="0"]'); await C.pause(p, 600);
    await p.evaluate(async () => { const T = window.__VT, a = T.S.anoms.find(x => x.croquis && x.croquis.cle === 'm-dos'); a.arbitrer = true; delete a.nc;
      await T.DB.put('anomalies', a); window.__vcEd.synchroniser(); });
    const e0 = await etat(p);
    await C.fermerCroquis(p);
    /* Réglages de la tablette : cunette en réserve, « Regard : cassé ou fissuré » à arbitrer, le reste d'origine */
    await reglerTablette(p, [['regles', 'cunette', 'reserve'], ['manu', 'reg|cassé ou fissuré', 'arbitrer']]);
    await rouvrir(p);
    const e1 = await etat(p), tab = await complet(p, {cunette: 'reserve', 'reg|cassé ou fissuré': 'arbitrer'});
    const DAV = 'cunette:R1:nc, m-ctl:reserve, m-dos:arbitrer, m-ep:nc, m-int:nc', MAV = JS(manu.map(m => [m.id, true, 'retenue', false]));
    if (!R.ok(e0.bareme === 'absent' && e0.dossier === DAV && e0.manu === MAV && e1.bareme === 'absent' && e1.dossier === DAV && e1.manu === MAV && e1.undo === 0,
      'B préparation : croquis sans doc.bareme, liste rapide posée NC et retenue ; dossier : R2 en réserve (Contrôles), R3 à arbitrer (anomalie du dossier) ; rouvert sans changer ('
      + JS({e0: e0.dossier, e1: e1.dossier, bareme: e1.bareme, manu: e1.manu}) + ')')) return;

    /* 7 et 8 : confirmation, puis « Reprendre » */
    const b1 = await bouton(p);
    const L0 = await p.evaluate(() => window.__vcEd.liste().map(a => ({cle: a.cle, num: a.num ? 'A' + a.num : '', obs: a.obs})));
    const nm = k => { const a = L0.find(x => x.cle === k) || {}; return a.num + ' ' + a.obs; }, ord = l => l.slice().sort((x, y) => parseInt(x.replace(/^\D+/, ''), 10) - parseInt(y.replace(/^\D+/, ''), 10));
    const att = ['Sort du dossier : ' + nm('m-int')].concat(ord(['cunette:R1', 'm-ep'].map(k => nm(k) + ', non-conformité → réserve')).map(x => 'Change de nature : ' + x));
    await p.click(BTN); await C.pause(p, 300); const d1 = await dialogue(p); await repondre(p, '1');
    await p.waitForFunction(() => !window.__VT.S.anoms.some(a => a.croquis && a.croquis.cle === 'm-int'), null, {timeout: 8000}).catch(() => {});
    const e2 = await etat(p), L = (d1 && d1.lignes) || [], dit = k => L.some(x => x.indexOf(nm(k)) >= 0);
    const mn = k => (JSON.parse(e2.manu).find(x => x[0] === k) || []).slice(1).join(':');
    R.ok(b1 === 'actif' && !!d1 && !dit('m-ctl') && !dit('m-dos') && mn('m-ctl') === 'true:retenue:false' && mn('m-dos') === 'true:retenue:false'
      && /m-ctl:reserve/.test(e2.dossier) && /m-dos:arbitrer/.test(e2.dossier) && e2.ids['m-ctl'] === e1.ids['m-ctl'] && e2.ids['m-dos'] === e1.ids['m-dos']
      && mn('m-int') === 'true:arbitrer:true' && !/m-int/.test(e2.dossier),
      '7 « Regard : cassé ou fissuré » réglé à arbitrer : les entrées dont la nature a été choisie au dossier (« Réserve » de Contrôles, « À arbitrer » '
      + 'dans l\'anomalie) gardent leur nature et leur statut et restent au dossier, sans ligne dans la confirmation ; l\'entrée intacte suit et sort du dossier ('
      + JS({b1, lignes: L, manu: e2.manu, dossier: e2.dossier}) + ')');
    R.ok(L.indexOf('Change de nature : ' + nm('m-ep') + ', non-conformité → réserve') >= 0 && mn('m-ep') === 'false:retenue:false' && /m-ep:reserve/.test(e2.dossier),
      '8 croquis sans doc.bareme : « obstrué ou encombré » posé sur un regard EP comme en v1.7.6 (NC, retenue) suit le barème : réserve au croquis et au dossier, '
      + 'nommé par la confirmation (' + JS({lignes: L, manu: e2.manu, dossier: e2.dossier}) + ')');
    R.ok(JS(L) === JS(att) && e2.bareme === tab && e2.dossier === 'cunette:R1:reserve, m-ctl:reserve, m-dos:arbitrer, m-ep:reserve' && e2.undo === 1,
      '7 et 8 confirmation : l\'entrée intacte qui sort, les natures de la cunette de R1 et de l\'entrée EP qui changent, rien d\'autre ; doc.bareme posé ('
      + JS({lignes: L, att, bareme: e2.bareme === tab ? 'tablette' : e2.bareme, dossier: e2.dossier}) + ')');

    /* 9 (défauts 4 et 5) : lecture du barème de la tablette retenue, retour à l'étude pendant ce temps : le croquis ne s'ouvre pas */
    await C.fermerCroquis(p);
    await p.evaluate(() => { const T = window.__VT, g = T.DB.get; window.__m207g = g;
      T.DB.get = function(st, k){ if (st === 'meta' && k === 'anomBareme') return new Promise(r => { window.__m207l = () => r(g.call(T.DB, st, k)); }); return g.apply(T.DB, arguments); }; });
    await p.click('[data-act="vc-ouvrir"]');
    const lu = await p.waitForFunction(() => !!window.__m207l, null, {timeout: 8000}).then(() => true, () => false);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; location.hash = '#/e/' + v.etudeId; await new Promise(r => setTimeout(r, 350));
      if (window.__m207l) window.__m207l(); T.DB.get = window.__m207g; });
    await C.pause(p, 1200);
    const o9 = await p.evaluate(() => ({vc: !!document.querySelector('#modal-root .vc'), ctx: !!window.__VT.VC.ctx, route: location.hash.split('/').length}));
    R.ok(lu && !o9.vc && !o9.ctx, '9 retour à l\'étude pendant la lecture du barème de la tablette : le croquis ne s\'ouvre pas (' + JS({lu, o9}) + ')');
  } finally { R.ok(!A.erreurs.length, 'B : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- C (m208, D10 ; Q16 a) : « Reprendre » vers un barème où le rejet au réseau EP est en réserve ---------- */
async function pageC(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const w = C.P('w', 'wc', 0, 10), b = C.P('BP', 'boite', 0, 4, {res: 'EP'}), I = C.index([w, b]);
    await C.injecter(p, {el: [w, b, C.L('t1', 'tr', ['w', 'BP'], I)]});
    await p.waitForFunction(() => window.__VT.S.anoms.some(a => a.croquis && a.croquis.cle === 'eu-ep:w'), null, {timeout: 8000}).catch(() => {});
    await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 500);
    await C.fermerCroquis(p);
    /* constat repris du croquis ; puis conformité de la ligne « WC » et conclusion proposée, résumé du croquis recalculé */
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; Object.assign(v, {statut: 'visitee', dateVisite: '2026-11-18', nom: 'Nom Fictif'}); delete v.constat;
      T.constatDepuisCroquis(v, await T.vcResume(v), false); await T.DB.put('visites', v); await T.flushSaves(); });
    const ligne = () => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); await T.vcResume(v);
      const E = T.constatEval(v, T.S.anoms.filter(a => a.visiteId === v.id)), x = E.rows.find(r => r.r.id === 'wc'); return (x ? x.conf : 'sans ligne') + ' ' + E.auto; });
    const l0 = await ligne();
    await reglerTablette(p, [['regles', 'eu-ep', 'reserve']]);
    await rouvrir(p);
    const b0 = await bouton(p), nm = await p.evaluate(() => { const a = window.__vcEd.liste().find(x => x.cle === 'eu-ep:w') || {}; return (a.num ? 'A' + a.num : '') + ' ' + a.obs; });
    await p.click(BTN); await C.pause(p, 300); const d = await dialogue(p); await repondre(p, '1');
    const e = await etat(p); await C.fermerCroquis(p); const l1 = await ligne();
    R.ok(l0 === 'non non_conformes' && b0 === 'actif' && !!d && JS(d.lignes) === JS(['Change de nature : ' + nm + ', non-conformité → réserve']) && /eu-ep:w:reserve/.test(e.dossier)
      && l1 === 'oui reserves',
      '10 (m208) « Reprendre » vers un barème où le rejet au réseau EP est en réserve : « Change de nature : …, non-conformité → réserve » ; ligne « WC » : '
      + '« non » puis « oui », « Conformes avec réserves » (' + JS({l0, b0, lignes: d && d.lignes, dossier: e.dossier, l1}) + ')');
  } finally { R.ok(!A.erreurs.length, 'C : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- D (m220 ; Q25 a) : nature choisie par l'opérateur, même égale à celle du barème : « Reprendre » la garde ---------- */
/* anomalie du dossier ouverte, puce de nature de son éditeur, croquis activé ou désactivé dans les Réglages (comme reserves.js) */
const versAnomalie = async (p, id) => {
  await aller(p, 'a/' + id);
  await p.waitForFunction(id => { const a = window.__VT.S.anoms.find(x => x.id === id), t = document.querySelector('[data-af="observation"]'); return !!a && !!t && t.value === (a.observation || ''); }, id, {timeout: 5000});
  await C.pause(p, 150);
};
const choisir = async (p, v) => { await p.click('[data-act="set-nat"][data-v="' + v + '"]'); await C.pause(p, 300); };
const reglageCroquis = (p, actif) => p.evaluate(a => { const T = window.__VT; T.S.croq.actif = a; T.VC_RESUMES.clear(); T.render(); }, actif).then(() => C.pause(p, 600));
/* enregistrements reliés du dossier, tels qu'en base : clé du croquis, nature écrite (NC, R ; « - » : la règle ; arb), marques natChoix et natFixe */
const marques = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0], o = []; await T.flushSaves();
  for (const a of T.S.anoms.filter(x => x.visiteId === v.id && x.croquis)){ const b = (await T.DB.get('anomalies', a.id)) || {};
    o.push(a.croquis.cle + ':' + (b.arbitrer === true ? 'arb' : typeof b.nc === 'boolean' ? (b.nc ? 'NC' : 'R') : '-') + (b.natChoix ? ':choix' : '') + (b.natFixe ? ':fixe' : '')); }
  return o.sort().join(', '); });
async function pageD(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await C.ouvrirCroquis(p);
    /* plan fictif, barème d'origine : WC → R1 (sans cunette) → R2 → R3 → boîte EU → collecteur EU ; descente → R5 → R6 → R7 → R8 →
       collecteur EP ; évier → collecteur EU sans boîte (boîte manquante, à arbitrer d'origine). « Regard : obstrué ou encombré » de la liste
       rapide sur R5 à R8 (EP : réserve d'origine) et sur R2 (EU : non-conformité d'origine). Boîte manquante aussi sur le collecteur EP,
       jamais choisie (témoin) */
    const s = Pv('s', 'wc', 0, 26), r1 = Pv('R1', 'regard', 0, 20, {cunette: 'non'}), r2 = Pv('R2', 'regard', 0, 14, {cunette: 'oui'}), r3 = Pv('R3', 'regard', 0, 8, {cunette: 'oui'});
    const b = Pv('B', 'boite', 0, 2, {res: 'EU'}), jE = C.J('jE', 0, 0), dp = Pv('dEP', 'descente', 14, 26), r5 = Pv('R5', 'regard', 14, 21), r6 = Pv('R6', 'regard', 14, 16);
    const r7 = Pv('R7', 'regard', 14, 11), r8 = Pv('R8', 'regard', 14, 6), jP = C.J('jP', 14, 0), ev = Pv('e', 'evier', -14, 10), j2 = C.J('j2', -14, -6);
    const I = C.index([s, r1, r2, r3, b, jE, dp, r5, r6, r7, r8, jP, ev, j2]);
    const el = [s, r1, r2, r3, b, jE, dp, r5, r6, r7, r8, jP, ev, j2, C.L('L1', 'tr', ['s', 'R1'], I), C.L('L2', 'tr', ['R1', 'R2'], I), C.L('L3', 'tr', ['R2', 'R3'], I),
      C.L('L4', 'tr', ['R3', 'B'], I), C.L('L5', 'tr', ['B', 'jE'], I), C.L('KE', 'col', [[-6, 0], 'jE', [6, 0]], I), C.L('L6', 'tr', ['dEP', 'R5'], I), C.L('L7', 'tr', ['R5', 'R6'], I),
      C.L('L8', 'tr', ['R6', 'R7'], I), C.L('L9', 'tr', ['R7', 'R8'], I), C.L('L10', 'tr', ['R8', 'jP'], I), C.L('KP', 'col', [[8, 0], 'jP', [20, 0]], I, {res: 'EP'}),
      C.L('L11', 'tr', ['e', 'j2'], I), C.L('K2', 'col', [[-20, -6], 'j2', [-8, -6]], I)];
    const oe = (id, o, res, nc) => ({id, objId: o, reseau: res, obs: OBS, preco: PRECO, nc, st: 'retenue'});
    const manu = [oe('m-ctl', 'R5', 'EP', false), oe('m-dos', 'R6', 'EP', false), oe('m-int', 'R7', 'EP', false), oe('m-old', 'R8', 'EP', false), oe('m-dif', 'R2', 'EU', true)];
    await p.evaluate(([el, manu]) => { const ed = window.__vcEd, S = ed.etat;
      S.doc.el = el; S.doc.anomManu = manu; S.doc.decisions = {}; S.doc.ordre = []; S.doc.rev = (S.doc.rev || 0) + 1;
      S.undo = []; S.redo = []; S.sel = null; S.panneau = null; ed.synchroniser(); }, [el, manu]);
    await p.waitForFunction(() => window.__VT.S.anoms.filter(a => a.croquis).length >= 6, null, {timeout: 8000}).catch(() => {});
    /* dossier d'avant m220 : « Réserve » choisie sur R8, égale au barème (natChoix, sans natFixe) ; sur R2, différente (m208) */
    await p.evaluate(async () => { const T = window.__VT, de = c => T.S.anoms.find(a => a.croquis && a.croquis.cle === c);
      for (const c of ['m-old', 'm-dif']){ const a = de(c); a.nc = false; a.natChoix = true; await T.DB.put('anomalies', a); }
      window.__vcEd.synchroniser(); });
    /* Contrôles : « Réserve » sur R5, « Non-conformité » sur la cunette de R1 (puces déjà allumées). Boîte manquante, hors du dossier :
       « Non-conformité » choisie sans statut, écrite telle quelle, comme en laissent les croquis de m220 à m226 (m227 : la puce la retient) */
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 400);
    const SB = 'sansboite:K2:EU', SP = 'sansboite:KP:EP';
    const puce = (c, v) => '.vc-chip[data-a="decNc"][data-cle="' + c + '"][data-v="' + v + '"]', undo = () => p.evaluate(() => window.__vcEd.etat.undo.length);
    await p.click(puce('m-ctl', '0')); await C.pause(p, 600);
    await p.click(puce('cunette:R1', '1')); await C.pause(p, 600);
    await p.evaluate(SB => { const ed = window.__vcEd, S = ed.etat; S.doc.decisions[SB] = {nc: true, natChoix: true, natFixe: true}; S.doc.rev = (S.doc.rev || 0) + 1; ed.synchroniser(); ed.enregistrer(); }, SB);
    const e0 = await etat(p), k0 = await marques(p);
    await C.fermerCroquis(p);
    /* croquis désactivé : « Réserve », déjà en vigueur, touchée dans l'anomalie de R7 (rien n'est écrit) ; croquis activé : sur celle de R6 */
    await reglageCroquis(p, false); await versAnomalie(p, e0.ids['m-int']); await choisir(p, 'reserve'); const k1 = await marques(p);
    await reglageCroquis(p, true); await versAnomalie(p, e0.ids['m-dos']); await choisir(p, 'reserve'); const k2 = await marques(p);
    const K0 = 'cunette:R1:NC:choix:fixe, m-ctl:R:choix:fixe, m-dif:R:choix, m-dos:R, m-int:R, m-old:R:choix', K2 = K0.replace('m-dos:R,', 'm-dos:R:choix:fixe,');
    const dSB = JS(JSON.parse(e0.decisions)[SB] || 'aucune');
    R.ok(e0.dossier === 'cunette:R1:nc, m-ctl:reserve, m-dif:reserve, m-dos:reserve, m-int:reserve, m-old:reserve' && k0 === K0 && dSB === JS({nc: true, natChoix: true, natFixe: true})
      && k1 === K0 && k2 === K2,
      '11 nature choisie, égale à celle du barème : marquée (natFixe) dans Contrôles (R5, cunette de R1 ; boîte manquante : décision sans statut, '
      + 'toujours hors du dossier) et dans l\'anomalie du dossier (R6) ; croquis désactivé, rien d\'écrit (R7) ('
      + JS({dossier: e0.dossier, k0, dSB, k1, k2}) + ')');

    /* Réglages de la tablette : « obstrué ou encombré » EP en non-conformité, des autres réseaux à arbitrer ; cunette et boîte manquante en réserve */
    await reglerTablette(p, [['manu', 'reg|obstrué ou encombré:EP', 'nc'], ['manu', OE, 'arbitrer'], ['regles', 'cunette', 'reserve'], ['regles', 'sansboite', 'reserve']]);
    await rouvrir(p);
    const b1 = await bouton(p), L0 = await p.evaluate(() => window.__vcEd.liste().map(a => ({cle: a.cle, num: a.num ? 'A' + a.num : '', obs: a.obs})));
    const nm = k => { const a = L0.find(x => x.cle === k) || {}; return a.num + ' ' + a.obs; }, ord = l => l.slice().sort((x, y) => parseInt(x.replace(/^\D+/, ''), 10) - parseInt(y.replace(/^\D+/, ''), 10));
    const ob = k => (L0.find(x => x.cle === k) || {}).obs, att = ['Entre au dossier : ' + ob(SB) + ' (non-conformité)', 'Entre au dossier : ' + ob(SP) + ' (réserve)'].sort()
      .concat(ord(['m-int', 'm-old'].map(k => nm(k) + ', réserve → non-conformité')).map(x => 'Change de nature : ' + x));
    await p.click(BTN); await C.pause(p, 300); const d1 = await dialogue(p); await repondre(p, '1');
    await p.waitForFunction(c => window.__VT.S.anoms.some(a => a.croquis && a.croquis.cle === c), SB, {timeout: 8000}).catch(() => {});
    const e2 = await etat(p), k3 = await marques(p), L = (d1 && d1.lignes) || [], dit = k => L.some(x => x.indexOf(nm(k)) >= 0);
    R.ok(b1 === 'actif' && !!d1 && !dit('m-ctl') && !dit('m-dos') && !dit('cunette:R1') && /cunette:R1:nc/.test(e2.dossier) && /m-ctl:reserve/.test(e2.dossier) && /m-dos:reserve/.test(e2.dossier)
      && L.indexOf('Entre au dossier : ' + ob(SB) + ' (non-conformité)') >= 0 && e2.dossier.indexOf(SB + ':nc') >= 0,
      '12 (T1, T2) « Reprendre » : les natures choisies égales au barème restent les leurs (R5, R6 en réserve, cunette de R1 non conforme) '
      + 'sans ligne « Change de nature » ; la boîte manquante entre au dossier en non-conformité (' + JS({lignes: L, dossier: e2.dossier}) + ')');
    R.ok(L.indexOf('Change de nature : ' + nm('m-int') + ', réserve → non-conformité') >= 0 && L.indexOf('Change de nature : ' + nm('m-old') + ', réserve → non-conformité') >= 0
      && !dit('m-dif') && /m-dif:reserve/.test(e2.dossier) && /m-int:nc/.test(e2.dossier) && /m-old:nc/.test(e2.dossier)
      && L.indexOf('Entre au dossier : ' + ob(SP) + ' (réserve)') >= 0 && e2.dossier.indexOf(SP + ':reserve') >= 0,
      '13 (T3) témoins : la réserve jamais choisie (R7, puce touchée croquis désactivé) et celle choisie avant m220 (R8, sans la marque) suivent, '
      + 'nommées ; la boîte manquante EP jamais choisie entre en réserve ; le choix différent du barème (R2, m208) reste réserve ('
      + JS({lignes: L, dossier: e2.dossier}) + ')');
    const L2 = L.filter(x => /^Entre/.test(x)).sort().concat(L.filter(x => !/^Entre/.test(x)));
    R.ok(JS(L2) === JS(att) && e2.dossier === 'cunette:R1:nc, m-ctl:reserve, m-dif:reserve, m-dos:reserve, m-int:nc, m-old:nc, ' + SB + ':nc, ' + SP + ':reserve'
      && k3 === 'cunette:R1:NC:choix:fixe, m-ctl:R:choix:fixe, m-dif:R:choix, m-dos:R:choix:fixe, m-int:-, m-old:-:choix, ' + SB + ':NC:choix:fixe, ' + SP + ':R'
      && e2.manu === JS([['m-ctl', false, 'retenue', false], ['m-dos', false, 'retenue', false], ['m-int', true, 'retenue', true], ['m-old', true, 'retenue', true], ['m-dif', true, 'retenue', false]]),
      '11 à 13 confirmation complète, dossier, marques et liste rapide après « Reprendre » (' + JS({lignes: L, att, dossier: e2.dossier, k3, manu: e2.manu}) + ')');

    /* 14 (D3) : une anomalie type choisie dans l'anomalie du dossier remplace la nature fixée (le type donne la sienne) */
    await C.fermerCroquis(p);
    const tid = await p.evaluate(async () => { const b = (await window.__VT.DB.all('biblio')).find(x => x.reseau === 'EP' && x.observation === 'Descente EP obstruée'); return b ? b.id : ''; });
    await versAnomalie(p, e2.ids['m-ctl']); await p.click('[data-act="pick-type"]');
    await p.waitForSelector('#modal-root [data-m="cat"][data-v="all"]'); await p.click('#modal-root [data-m="cat"][data-v="all"]'); await C.pause(p, 150);
    await p.click('#modal-root [data-m="pick"][data-id="' + tid + '"]'); await C.pause(p, 600);
    await p.evaluate(() => { const b = [...document.querySelectorAll('#modal-root .m-foot button')].reverse().find(x => x.textContent.trim() === 'Remplacer'); if (b) b.click(); }); await C.pause(p, 450);
    const k4 = await marques(p), m4 = (k4.split(', ').find(x => /^m-ctl:/.test(x)) || '');
    R.ok(/m-ctl:R:choix:fixe/.test(k3) && m4 === 'm-ctl:R:choix', '14 anomalie type choisie sur l\'anomalie de R5 : la marque natFixe est retirée (' + JS({tid: !!tid, avant: k3, m4}) + ')');

    /* 15 (reprise de m220, défaut 1) : anomalies saisies à la main au dossier, sans lien avec le croquis (EP, « Tampon béton… » : réserve de la
       règle). Dans Contrôles, la puce « Réserve », déjà allumée, n'écrit rien et n'ajoute pas de pas d'annulation, comme dans l'anomalie du
       dossier ; passée ensuite en EU, l'anomalie est non conforme (tampon béton : NC en EU). « Non-conformité » touchée sur l'autre : nature
       écrite et choisie, sans la marque natFixe (comme m219) */
    const H1 = 'anom-fictive-saisie-1', H2 = 'anom-fictive-saisie-2', SANS = 'nc absente, natChoix absente, natFixe absente';
    const saisir = (id, n) => p.evaluate(async ([id, n]) => { const T = window.__VT, v = T.S.visites[0], t = '2026-12-20T10:0' + n + ':00.000Z';
      const a = {id, etudeId: v.etudeId, visiteId: v.id, reseau: 'EP', observation: 'Tampon béton sur le regard de façade', preconisation: 'Préconisation fictive',
        localisation: '', photos: [], photoNonRequise: true, brouillon: false, createdAt: t, updatedAt: t};
      await T.DB.put('anomalies', a); T.S.anoms.push(a); await T.flushSaves(); }, [id, n]);
    const lire = id => p.evaluate(async id => { const T = window.__VT; await T.flushSaves(); const b = (await T.DB.get('anomalies', id)) || {};
      return ['nc', 'natChoix', 'natFixe'].map(k => k + ' ' + (k in b ? JSON.stringify(b[k]) : 'absente')).join(', ') + ' | ' + T.natureAnom(b); }, id);
    await saisir(H1, 1); await saisir(H2, 2); await rouvrir(p);
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 400);
    const al = await p.evaluate(s => { const b = document.querySelector(s); return b ? b.getAttribute('aria-pressed') : 'absente'; }, puce('app:' + H1, '0'));
    const u3 = await undo(); await p.click(puce('app:' + H1, '0')); await C.pause(p, 600); const u4 = await undo(), h1 = await lire(H1);
    await p.click(puce('app:' + H2, '1')); await C.pause(p, 600); const h2 = await lire(H2);

    /* 16 (reprise de m220, défaut 2) : R6, nature fixée égale à celle que le dessin a notée, mise « Écartée » : la confirmation dit sa saisie
       gardée dans le croquis (copie : nature fixée) et « Supprimer ce croquis » en annonce la perte */
    const mod = () => p.evaluate(() => { const d = [...document.querySelectorAll('.vc .vc-modal')].pop(); return d ? d.textContent : ''; });
    await p.click('.vc-chip[data-a="dec"][data-cle="m-dos"][data-v="ecartee"]'); await C.pause(p, 300);
    const d16 = await mod(); if (d16) await repondre(p, '1');
    const c16 = await p.evaluate(() => { const s = (window.__vcEd.doc().sauvegardes || {})['m-dos']; return s ? [s.nc, s.natFixe, s.auto ? s.auto.nc : 'sans auto'].join(' ') : 'aucune'; });
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(p, 300);
    await p.click('[data-a="docSuppr"]'); await C.pause(p, 300); const s16 = await mod(); if (s16) await repondre(p, '0');
    const perte = /Une anomalie écartée ou à arbitrer garde, dans le croquis seulement, la saisie faite dans le dossier : elle sera perdue\./.test(s16);
    await C.fermerCroquis(p);
    await versAnomalie(p, H1); await p.click('[data-act="set-net"][data-v="EU"]');
    await p.waitForFunction(() => { const b = document.querySelector('[data-act="set-net"][data-v="EU"]'); return !!b && b.getAttribute('aria-pressed') === 'true'; }, null, {timeout: 5000}).catch(() => {});
    await C.pause(p, 250); const h3 = await lire(H1);
    R.ok(al === 'true' && u4 === u3 && h1 === SANS + ' | reserve' && h3 === SANS + ' | nc' && h2 === 'nc true, natChoix true, natFixe absente | nc',
      '15 anomalie saisie à la main, sans lien : « Réserve » allumée touchée dans Contrôles, rien d\'écrit ni de pas d\'annulation ; passée en EU, '
      + 'non conforme ; « Non-conformité » sur l\'autre : choisie, sans la marque (' + JS({al, undo: [u3, u4], h1, h3, h2}) + ')');
    R.ok(/complétée dans le dossier\. Sa saisie est gardée dans le croquis/.test(d16) && c16 === 'false true false' && perte,
      '16 R6, nature fixée égale à celle du dessin noté, « Écartée » : saisie dite gardée, copie marquée, perte annoncée par « Supprimer ce croquis » ('
      + JS({d16: d16.slice(0, 90), c16, perte}) + ')');
  } finally { R.ok(!A.erreurs.length, 'D : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- E, F (m227 ; Q42 a) : dans Contrôles ou la fiche de l'objet, choisir la nature d'une anomalie « À arbitrer » la retient ---------- */
const chip = (a, c, v) => '.vc .vc-chip[data-a="' + a + '"][data-cle="' + c + '"][data-v="' + v + '"]';
const toucherPuce = async (p, a, c, v) => { await p.click(chip(a, c, v)); await C.pause(p, 650); };
/* anomalie c : puces allumées | enregistrement du dossier (nature écrite, marques, localisation) | conclusion du croquis | pas à annuler /
   à rétablir | copie gardée d'un retrait (localisation) | dialogue ouvert */
const vu = (p, c) => p.evaluate(async c => {
  const T = window.__VT, ed = window.__vcEd, S = ed.etat, v = T.S.visites[0]; await T.flushSaves();
  const on = a => [...document.querySelectorAll('.vc .vc-chip[data-a="' + a + '"][data-cle="' + c + '"][aria-pressed="true"]')].map(b => b.textContent).join('+') || 'aucune';
  const r = T.S.anoms.find(x => x.visiteId === v.id && x.croquis && x.croquis.cle === c), b = r ? (await T.DB.get('anomalies', r.id)) || {} : null, s = (S.doc.sauvegardes || {})[c];
  return on('dec') + ', ' + on('decNc') + ' | ' + (b ? (b.arbitrer === true ? 'arb' : b.nc === true ? 'NC' : b.nc === false ? 'R' : '-') + (b.natChoix ? ':choix' : '') + (b.natFixe ? ':fixe' : '') + (b.localisation ? ' ' + b.localisation : '') : 'hors')
    + ' | ' + window.VCroquis.conclusion(ed.liste(), S.an) + ' | ' + S.undo.length + '/' + S.redo.length + (s ? ' | copie ' + (s.localisation || '') : '') + (document.querySelector('.vc .vc-modal') ? ' | dialogue' : '');
}, c);
/* identifiant de l'enregistrement de l'anomalie c au dossier, '' sans enregistrement */
const idRec = (p, c) => p.evaluate(c => (window.__VT.S.anoms.find(x => x.croquis && x.croquis.cle === c) || {}).id || '', c);
const annuler = async p => { await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 500); }, retablir = async p => { await p.evaluate(() => window.__vcEd.refaire()); await C.pause(p, 500); };
const controles = async p => { await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 300); };
const ferme = async p => { await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400); await C.fermerCroquis(p); };
/* conclusion proposée au constat, croquis fermé, constat repris du croquis */
const conclusionConstat = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; Object.assign(v, {statut: 'visitee', dateVisite: '2026-11-18', nom: 'Nom Fictif'}); delete v.constat;
  T.constatDepuisCroquis(v, await T.vcResume(v), false); await T.DB.put('visites', v); await T.flushSaves(); return T.constatEval(v, T.S.anoms.filter(a => a.visiteId === v.id)).auto; });

async function pageE(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    /* Réglages de la tablette : cunette et « obstrué ou encombré » (autres réseaux) à arbitrer ; le croquis neuf les prend */
    await reglerTablette(p, [['regles', 'cunette', 'arbitrer'], ['manu', OE, 'arbitrer']]);
    await aller(p, ''); await C.ouvrirCroquis(p, {fond: false});
    /* plan fictif : WC → regards R1 à R6 → boîte EU → collecteur EU ; R1 sans cunette, rien d'autre à redire */
    const nb = 6, noms = ['s'], obj = [Pv('s', 'wc', 0, 40)];
    for (let i = 1; i <= nb; i++){ noms.push('R' + i); obj.push(Pv('R' + i, 'regard', 0, 40 - 4 * i, {cunette: i === 1 ? 'non' : 'oui'})); }
    noms.push('B', 'j'); obj.push(Pv('B', 'boite', 0, 10, {res: 'EU'}), C.J('j', 0, 4));
    const I = C.index(obj);
    await C.injecter(p, {el: obj.concat(noms.slice(1).map((n, i) => C.L('L' + i, 'tr', [noms[i], n], I)), [C.L('K', 'col', [[-6, 4], 'j', [6, 4]], I)])});

    /* 17 (T1) : « Réserve » touchée seule dans Contrôles */
    const R1 = 'cunette:R1', AV = 'À arbitrer, Non-conformité | hors | arbitrer | 0/', AP = 'Retenue, Réserve | R:choix:fixe | reserves | 1/0';
    await controles(p); const a0 = await vu(p, R1);
    await toucherPuce(p, 'decNc', R1, '0'); const a1 = await vu(p, R1), t1 = await p.evaluate(() => [...document.querySelectorAll('.vc .vc-pcorps h4')].map(h => h.textContent).slice(0, 2).join(' ; '));
    R.ok(a0 === AV + '0' && a1 === AP && /^Anomalies du dossier \(1\) ; À compléter/.test(t1),
      '17 (T1) cunette réglée « à arbitrer », « Réserve » seule touchée dans Contrôles : « Retenue », au dossier en réserve (choisie et fixée), « Conformes avec réserves » (' + JS({a0, a1, t1}) + ')');
    const h = [], ids = [await idRec(p, R1)]; for (let k = 0; k < 2; k++){ await annuler(p); h.push(await vu(p, R1)); await retablir(p); h.push(await vu(p, R1)); ids.push(await idRec(p, R1)); }
    R.ok(a1 === AP && JS(h) === JS([AV + '1', AP, AV + '1', AP]) && !!ids[0] && ids.every(x => x === ids[0]),
      '17 (T1) un seul pas : « Annuler » rend le statut et la nature d\'avant, hors du dossier, sans question ni copie ; « Rétablir » les refait, deux fois de suite, même enregistrement ('
      + JS({h, memeId: ids.every(x => x === ids[0])}) + ')');
    await ferme(p); const c1 = await conclusionConstat(p);
    R.ok(c1 === 'reserves', '17 (T1) constat : conclusion proposée « Conformes avec réserves » (' + JS(c1) + ')');

    /* 18 (T2) : boîte manquante (évier → second collecteur EU, sans boîte) et tampon absent (R2), à arbitrer d'origine : « Non-conformité », déjà
       allumée. Autres défauts du plan pour la suite : R4 non accessible, R5 et R6 sans cunette */
    await rouvrir(p);
    await p.evaluate(plus => { const ed = window.__vcEd, S = ed.etat, de = id => S.doc.el.find(x => x.id === id); S.doc.el = S.doc.el.concat(plus);
      de('R2').p.tampon = 'absent'; de('R4').p.acces = 'non'; de('R5').p.cunette = 'non'; de('R6').p.cunette = 'non'; S.doc.rev = (S.doc.rev || 0) + 1; ed.synchroniser(); },
      (() => { const e = Pv('e', 'evier', 14, 16), j = C.J('j2', 14, 4), I2 = C.index([e, j]); return [e, j, C.L('Le', 'tr', ['e', 'j2'], I2), C.L('K2', 'col', [[8, 4], 'j2', [20, 4]], I2)]; })());
    await C.pause(p, 400); await controles(p);
    const SB = 'sansboite:K2:EU', ST = 'sanstampon:R2', b0 = [await vu(p, SB)], NCF = 'Retenue, Non-conformité | NC:choix:fixe | non_conformes | ';
    await toucherPuce(p, 'decNc', SB, '1'); b0.push(await vu(p, SB)); await toucherPuce(p, 'decNc', SB, '1'); b0.push(await vu(p, SB));
    await p.evaluate(() => window.__vcEd.selectionner('R2')); await C.pause(p, 400); b0.push(await vu(p, ST));
    await toucherPuce(p, 'decNc', ST, '1'); b0.push(await vu(p, ST)); const f2 = await p.evaluate(() => document.querySelector('.vc .vc-panneau').dataset.id);
    R.ok(JS(b0) === JS(['À arbitrer, Non-conformité | hors | non_conformes | 0/0', NCF + '1/0', NCF + '1/0', 'À arbitrer, Non-conformité | hors | non_conformes | 1/0', NCF + '2/0']) && f2 === 'R2',
      '18 (T2) « Non-conformité », déjà allumée : boîte manquante (touchée deux fois : un seul pas), puis tampon absent dans la fiche du regard : retenus, non conformes au dossier (' + JS(b0) + ')');

    /* 19 (T3) : liste rapide posée « à arbitrer » par la fiche de R3, « Réserve » */
    await p.evaluate(() => window.__vcEd.selectionner('R3')); await C.pause(p, 350);
    await p.click(PAN + ' button[data-a="anomAjout"]'); await C.pause(p, 250); await p.click(PAN + ' button[data-a="anomLib"]:has-text("obstrué ou encombré")'); await C.pause(p, 600);
    const m1 = await p.evaluate(() => (window.__vcEd.doc().anomManu[0] || {}).id || ''), l0 = [await vu(p, m1)]; await toucherPuce(p, 'decNc', m1, '0'); l0.push(await vu(p, m1));
    await annuler(p); await p.evaluate(() => window.__vcEd.selectionner('R3')); await C.pause(p, 300); l0.push(await vu(p, m1)); await retablir(p);
    await p.evaluate(() => window.__vcEd.selectionner('R3')); await C.pause(p, 300); l0.push(await vu(p, m1));
    const LA = 'À arbitrer, Non-conformité | hors | non_conformes | 3/', LR = 'Retenue, Réserve | R:fixe | non_conformes | 4/0';
    R.ok(JS(l0) === JS([LA + '0', LR, LA + '1', LR]), '19 (T3) liste rapide posée « à arbitrer », « Réserve » dans la fiche : retenue et au dossier ; « Annuler », « Rétablir » (' + JS(l0) + ')');
    /* R4 : en réserve et complétée au dossier, puis remise « À arbitrer » (confirmé) ; « Réserve », encore allumée ; puis l'autre nature */
    const N4 = 'acces:R4', lu4 = () => idRec(p, N4);
    await controles(p); await toucherPuce(p, 'decNc', N4, '0');
    await p.evaluate(async c => { const T = window.__VT, a = T.S.anoms.find(x => x.croquis && x.croquis.cle === c); a.localisation = 'Jardin (fictif)'; await T.DB.put('anomalies', a); window.__vcEd.synchroniser(); }, N4);
    const id4 = await lu4(); await controles(p); await p.click(chip('dec', N4, 'arbitrer')); await C.pause(p, 300); const d4 = await dialogue(p); if (d4) await repondre(p, '1');
    const cours = x => x.replace(/ \| non_conformes \| [\d/]+/, ''), g = [cours(await vu(p, N4))];
    await toucherPuce(p, 'decNc', N4, '0'); g.push(cours(await vu(p, N4))); const id5 = await lu4(); await annuler(p); await controles(p); g.push(cours(await vu(p, N4)));
    await toucherPuce(p, 'decNc', N4, '1'); g.push(cours(await vu(p, N4))); const id6 = await lu4(); await annuler(p); await controles(p); g.push(cours(await vu(p, N4))); await retablir(p); await controles(p); g.push(cours(await vu(p, N4)));
    for (const pas of [annuler, retablir]){ await pas(p); await pas(p); await controles(p); g.push(cours(await vu(p, N4))); }
    const A4 = 'À arbitrer, Réserve | hors | copie Jardin (fictif)', N4R = 'Retenue, Réserve | R:choix:fixe Jardin (fictif)', N4F = 'Retenue, Non-conformité | NC:choix:fixe Jardin (fictif)';
    R.ok(!!d4 && /complétée dans le dossier/.test(d4.texte) && JS(g) === JS([A4, N4R, A4, N4F, A4, N4F, N4R, N4F]) && !!id4 && id5 === id4 && id6 === id4,
      '19 (T3) retenue puis remise « À arbitrer » : la nature encore allumée, touchée, la retient (D3) ; de même l\'autre ; saisie du dossier rendue, même identifiant ; « Annuler » la remet « À arbitrer », copie gardée ; '
      + 'le retrait confirmé annulé, puis rétabli avec elle : nature choisie ('
      + JS({dialogue: !!d4, g, ids: [id4, id5, id6].map(x => x === id4)}) + ')');

    /* 20 (T5) : croquis de m220 à m226 : nature choisie sans statut, écrite telle quelle */
    const R5 = 'cunette:R5'; await p.evaluate(c => { window.__vcEd.doc().decisions[c] = {nc: false, natChoix: true, natFixe: true}; }, R5); await ferme(p); await rouvrir(p); await controles(p);
    const k0 = [await vu(p, R5)]; await toucherPuce(p, 'decNc', R5, '0'); k0.push(await vu(p, R5));
    R.ok(JS(k0) === JS(['À arbitrer, Réserve | hors | non_conformes | 0/0', 'Retenue, Réserve | R:choix:fixe | non_conformes | 1/0']),
      '20 (T5) croquis de m220 à m226, « Réserve » choisie sans statut : toujours « À arbitrer » et hors du dossier à l\'ouverture ; la puce allumée, touchée, la retient (' + JS(k0) + ')');

    /* 21 (T7) : Réglages revenus à l'origine, « Reprendre » : seule R6, jamais décidée, entre au dossier */
    await ferme(p); await reglerTablette(p, [['regles', 'cunette', 'nc'], ['manu', OE, 'nc']]); await rouvrir(p);
    const r0 = await bouton(p), o6 = await p.evaluate(() => (window.__vcEd.liste().find(a => a.cle === 'cunette:R6') || {}).obs), k1 = await marques(p);
    await p.click(BTN); await C.pause(p, 300); const d7 = await dialogue(p); await repondre(p, '1'); const e7 = await etat(p), k2 = await marques(p);
    const K7 = [N4 + ':NC:choix:fixe', R1 + ':R:choix:fixe', R5 + ':R:choix:fixe', m1 + ':R:fixe', SB + ':NC:choix:fixe', ST + ':NC:choix:fixe'];
    R.ok(r0 === 'actif' && !!d7 && JS(d7.lignes) === JS(['Entre au dossier : ' + o6 + ' (non-conformité)']) && k1 === K7.slice().sort().join(', ') && k2 === K7.concat('cunette:R6:-').sort().join(', '),
      '21 (T7) Réglages à l\'origine puis « Reprendre » : les anomalies ainsi retenues le restent, avec la nature choisie ; seule la cunette de R6, jamais décidée, entre au dossier ('
      + JS({r0, lignes: d7 && d7.lignes, k1, k2, dossier: e7.dossier}) + ')');
  } finally { R.ok(!A.erreurs.length, 'E : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

async function pageF(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    /* plan fictif neuf (dossier vidé de ses anomalies), croquis au barème « cunette à arbitrer » ; croquis rouvert s'il a été quitté */
    const neuf = async (el, quoi, anomManu) => {
      if (!(await p.$('#modal-root .vc'))) await rouvrir(p);
      await p.evaluate(async () => { const T = window.__VT, S = window.__vcEd.etat; for (const a of T.S.anoms.splice(0)) await T.DB.del('anomalies', a.id); S.doc.bareme = {v: 1, regles: {cunette: 'arbitrer'}, manu: {}}; S.doc.sauvegardes = {}; S.ajoutAnom = null; });
      await C.injecter(p, {el, mode: 'edl', anomManu}); await C.pause(p, 150); if (quoi) await p.evaluate(id => window.__vcEd.selectionner(id), quoi); else await controles(p); await C.pause(p, 150);
    };
    /* suite d'objets reliés, du premier au collecteur EU (K, à y = y0) */
    const chaine = (objs, y0, plus) => { const o = objs.concat([C.J('j', 0, y0)]), I = C.index(o); return o.concat(objs.map((x, i) => C.L('L' + i, 'tr', [x.id, o[i + 1].id], I)), [C.L('K', 'col', [[-6, y0], 'j', [6, y0]], I)], plus ? plus(I) : []); };
    const w = y => Pv('s', 'wc', 0, y), bEU = y => Pv('B', 'boite', 0, y, {res: 'EU'});

    /* 22 (T4), témoins. Fosse peut-être traversée (une arrivée laissée libre) : c'est son existence qui est en question ; de même sur le plan
       d'avant-projet, où l'arrivée est supprimée (le doute reste celui de l'état des lieux) */
    const F = [w(20), Pv('R1', 'regard', 0, 16), Pv('F', 'fosse', 0, 13), Pv('R3', 'regard', 0, 10)], IF = C.index(F), tr = (id, v, q) => C.L(id, 'tr', v, IF, Object.assign({res: 'EU'}, q || {}));
    const fosse = F.concat([tr('L1', ['s', 'R1']), tr('A', ['R1', 'F']), tr('BB', ['F', 'R3']), tr('S', ['R3', [0, 6]]), tr('Arr', [[-5, 16], 'R1'], {st: 'supprimer'})]), FO = 'fosse:F';
    await neuf(fosse); const f0 = [await vu(p, FO)]; await toucherPuce(p, 'decNc', FO, '0'); f0.push(await vu(p, FO));
    await neuf(fosse); await p.click(PAN + ' [data-a="mode"][data-v="avp"]'); await C.pause(p, 300);
    const dt = await p.evaluate(c => { const S = window.__vcEd.etat, de = L => (L.find(a => a.cle === c) || {}).douteuse === true; return [!!S.an.ref && de(S.an.ref.anomalies), de(S.an.anomalies)].join(' '); }, FO);
    await toucherPuce(p, 'decNc', FO, '0'); f0.push((await vu(p, FO)).split(' | ').slice(0, 2).join(' | '));
    R.ok(JS(f0) === JS(['À arbitrer, Non-conformité | hors | fosse | 0/0', 'À arbitrer, Réserve | hors | fosse | 1/0', 'À arbitrer, Réserve | hors']) && dt === 'true false',
      '22 (T4) fosse peut-être traversée : « Réserve » note la nature, elle reste « À arbitrer », hors du dossier, conclusion inchangée ; de même après l\'avant-projet (' + JS({f0, dt}) + ')');
    /* reprise : arrivée supprimée, l'anomalie n'est plus douteuse et entre au dossier ; les deux « Annuler » rendent aussi la nature d'avant la puce */
    await neuf(fosse); await toucherPuce(p, 'decNc', FO, '0'); await p.evaluate(() => window.__vcEd.selectionner('Arr')); await C.pause(p, 250); await p.click(PAN + ' [data-a="supprimer"]'); await C.pause(p, 500);
    await controles(p); const f1 = [await vu(p, FO)]; await annuler(p); await annuler(p); await controles(p); f1.push(await vu(p, FO)); await toucherPuce(p, 'decNc', FO, '0'); f1.push(await vu(p, FO));
    R.ok(JS(f1) === JS(['Retenue, Réserve | R:choix:fixe | reserves | 2/0', 'À arbitrer, Non-conformité | hors | fosse | 0/2', 'À arbitrer, Réserve | hors | fosse | 1/0']),
      '22 (T4) fosse : « Réserve », puis arrivée supprimée (au dossier, en réserve), puis deux « Annuler » : « Non-conformité » de nouveau allumée ; « Réserve » touchée agit (' + JS(f1) + ')');
    const N1 = 'acces:R1', acc = chaine([w(20), Pv('R1', 'regard', 0, 14, {acces: 'non'}), bEU(8)], 4);
    await neuf(acc); await toucherPuce(p, 'dec', N1, 'ecartee'); await toucherPuce(p, 'decNc', N1, '1'); const e0 = [await vu(p, N1)];
    await toucherPuce(p, 'dec', N1, 'retenue'); e0.push(await vu(p, N1)); await toucherPuce(p, 'decNc', N1, '1'); e0.push(await vu(p, N1));
    R.ok(JS(e0) === JS(['Écartée, Non-conformité | hors | conformes | 2/0 | copie ', 'Retenue, Non-conformité | NC:choix:fixe | non_conformes | 3/0', 'Retenue, Non-conformité | NC:choix:fixe | non_conformes | 3/0']),
      '22 (T4) « Écartée » : « Non-conformité » note la nature, elle reste écartée, hors du dossier ; déjà retenue, puce allumée et fixée : aucun pas d\'annulation (' + JS(e0) + ')');

    /* 23 (T6) : « Après l'avant-projet », anomalie du seul projet (évier en projet → second collecteur EU, sans boîte) */
    const prj = chaine([w(20), Pv('R1', 'regard', 0, 14), bEU(8)], 4, () => { const e = Pv('e', 'evier', 14, 16, {st: 'projet'}), j = Object.assign(C.J('j2', 14, 4), {}), I = C.index([e, j]); j.p.st = 'projet';
      return [e, j, C.L('Le', 'tr', ['e', 'j2'], I, {st: 'projet'}), C.L('K2', 'col', [[8, 4], 'j2', [20, 4]], I)]; }), SP = 'sansboite:K2:EU';
    await neuf(prj); await p.click(PAN + ' [data-a="mode"][data-v="avp"]'); await C.pause(p, 300); const g0 = [await vu(p, SP)];
    await toucherPuce(p, 'decNc', SP, '0'); g0.push(await vu(p, SP)); const t6 = await p.evaluate(c => [...document.querySelectorAll('.vc .vc-pcorps h4')].map(h => h.textContent).slice(0, 2).join(' ; ') + ' ; ' + !!(window.__vcEd.liste().find(a => a.cle === c) || {}).projet, SP);
    await annuler(p); await controles(p); g0.push(await vu(p, SP));
    R.ok(JS(g0.map(x => x.split(' | ').filter((y, i) => i !== 2).join(' | '))) === JS(['À arbitrer, Non-conformité | hors | 0/0', 'Retenue, Réserve | hors | 1/0', 'À arbitrer, Non-conformité | hors | 0/1'])
      && t6 === 'Anomalies du dossier (0) ; Contrôle du projet (1) ; true',
      '23 (T6) anomalie du seul projet « À arbitrer », « Réserve » : retenue, dans « Contrôle du projet », sans enregistrement au dossier (' + JS({g0, t6}) + ')');

    /* 24 (T8 ; D6) : double toucher. Trois regards sans cunette, à arbitrer (n0 : avant eux, des regards non accessibles, déjà retenus). Les deux
       touchers partent d'affilée, au même point de l'écran ; suite : autre geste fait après le premier, à la place du second. Rend les
       anomalies changées, le message et « quitté » si le croquis s'est fermé */
    const trois = n0 => { const o = [w(40)]; let y = 36; for (let i = 1; i <= n0; i++, y -= 4) o.push(Pv('A' + i, 'regard', 0, y, {acces: 'non'})); for (let i = 1; i <= 3; i++, y -= 4) o.push(Pv('R' + i, 'regard', 0, y, {cunette: 'non'})); return chaine(o.concat([bEU(y)]), y - 4); };
    const unSeul = chaine([w(20), Pv('R1', 'regard', 0, 14, {cunette: 'non', tampon: 'absent'}), bEU(8)], 4);
    const doublet = async (el, quoi, [a, c, v, part], type, suite) => {
      await neuf(el, quoi);
      const lire = () => p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); return window.__vcEd.liste().map(a => { const r = T.S.anoms.find(x => x.id === a.appId); return a.cle + ' ' + a.st + ' ' + (a.nc ? 'NC' : 'R') + (r && r.natFixe ? ' fixe' : ''); }); });
      const e = await p.$(chip(a, c, v)); await e.scrollIntoViewIfNeeded(); await C.pause(p, 120); const b = await e.boundingBox(), x = Math.round(b.x + b.width * (part || .5)), y = Math.round(b.y + b.height / 2), av = await lire();
      await p.evaluate(() => { document.querySelector('.vc .vc-toast').textContent = ''; });
      const s = await p.context().newCDPSession(p), coup = n => type === 'mouse'
        ? [s.send('Input.dispatchMouseEvent', {type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: n}), s.send('Input.dispatchMouseEvent', {type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: n})]
        : [s.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x, y, id: 1}]}), s.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []})];
      if (suite){ await Promise.all(coup(1)); await suite(x, y, () => Promise.all(coup(1))); } else await Promise.all(coup(1).concat(coup(2)));
      await C.pause(p, 700); await s.detach();
      const parti = !(await p.$('#modal-root .vc')), ap = await lire(), mot = parti ? '' : await p.evaluate(() => document.querySelector('.vc .vc-toast').textContent);
      return ap.filter(z => av.indexOf(z) < 0).join(', ') + (/vient de se placer sous le doigt/.test(mot) ? ' ; message' : '') + (parti ? ' ; quitté' : '');
    };
    const seule = 'cunette:R3 retenue ', M = ' ; message', u = [
      await doublet(trois(0), '', ['decNc', 'cunette:R3', '0'], 'touch'), await doublet(trois(0), '', ['dec', 'cunette:R3', 'retenue'], 'touch'),
      await doublet(trois(0), '', ['decNc', 'cunette:R3', '1'], 'mouse'), await doublet(unSeul, 'R1', ['decNc', 'cunette:R1', '1'], 'touch')];
    R.ok(JS(u) === JS([seule + 'R fixe' + M, seule + 'NC' + M, seule + 'NC fixe' + M, 'cunette:R1 retenue NC fixe' + M]),
      '24 (T8) double toucher sur « Réserve », sur « Retenue », double clic sur « Non-conformité » dans Contrôles, double toucher dans la fiche : une seule anomalie change, message (' + JS(u) + ')');
    const apres = ms => async (x, y, encore) => { await C.pause(p, ms); await encore(); };
    const clavier = async (x, y) => { await p.evaluate(([x, y]) => { const b = document.elementFromPoint(x, y).closest('button'); if (b) b.focus(); }, [x, y]); await p.keyboard.press('Enter'); };
    const z = [await doublet(trois(0), '', ['decNc', 'cunette:R3', '0'], 'touch', apres(750)), await doublet(trois(0), '', ['decNc', 'cunette:R3', '0'], 'touch', clavier)];
    R.ok(z[0].split(', ').length === 2 && z[1].split(', ').length === 2 && !/message|quitté/.test(z.join()),
      '24 (T8) 750 ms plus tard, le toucher agit ; le clavier n\'est jamais filtré (' + JS(z) + ')');
    const o1 = [await doublet(trois(0), '', ['dec', 'cunette:R1', 'retenue'], 'touch'), await doublet(trois(1), '', ['decNc', 'cunette:R1', '1'], 'touch')];
    R.ok(JS(o1) === JS(['cunette:R1 retenue NC' + M, 'cunette:R1 retenue NC fixe' + M]),
      '24 (T8) « Ouvrir dans le dossier » venu sous le doigt au second toucher : le croquis n\'est pas quitté (' + JS(o1) + ')');

    /* 31 (m236 ; Q52 a) : la même anomalie. « Retenue » fait remonter la carte de R1 d'une rangée : « Non-conformité » vient sous le doigt. A1, déjà
       retenue, ne bouge pas : ses deux puces de nature, touchées à 0,1 s à moins de 48 px l'une de l'autre, puis « Réserve » touchée deux fois */
    const r1 = ['dec', 'cunette:R1', 'retenue'], c31 = [];
    for (const suite of [apres(100), apres(700), clavier]) c31.push(await doublet(trois(1), '', r1, 'touch', suite));
    R.ok(JS(c31) === JS(['cunette:R1 retenue NC' + M, 'cunette:R1 retenue NC fixe', 'cunette:R1 retenue NC fixe']),
      '31 (T1) « Retenue » touchée deux fois : la nature de l\'anomalie, dont la carte est remontée, n\'est pas choisie, message ; à 0,7 s et au clavier, elle l\'est (' + JS(c31) + ')');
    let d31 = 0; const voisine = async (x, y) => { await C.pause(p, 100); const b = await (await p.$(chip('decNc', 'acces:A1', '1'))).boundingBox(), x2 = Math.round(Math.max(b.x + 6, Math.min(b.x + b.width - 6, x))); d31 = Math.hypot(x2 - x, b.y + b.height / 2 - y); await p.touchscreen.tap(x2, Math.round(b.y + b.height / 2)); };
    const e31 = [await doublet(trois(1), '', ['decNc', 'acces:A1', '0', .2], 'touch', voisine), await doublet(trois(1), '', ['decNc', 'acces:A1', '0'], 'touch', apres(100))];
    R.ok(JS(e31) === JS(['acces:A1 retenue NC fixe', 'acces:A1 retenue R fixe']) && d31 > 4 && d31 < 46,
      '31 (T1), témoins : puces restées en place, les deux touchers agissent, sans message (' + JS([e31, Math.round(d31)]) + ')');

    /* 25 (D5 ; reprise) : entre la puce et « Annuler », ou entre « Annuler » et « Rétablir », l'observation d'une autre anomalie du dossier (R2, non
       accessible) est retouchée dans Contrôles : la cunette de R1 est rendue comme sans elle. Témoin : retouchée elle-même, elle garde sa saisie */
    const deux = chaine([w(28), Pv('R1', 'regard', 0, 22, {cunette: 'non'}), Pv('R2', 'regard', 0, 16, {acces: 'non'}), bEU(8)], 4), X1 = 'cunette:R1', X2 = 'acces:R2';
    const HAIE = 'Regard non accessible (fictif, haie)', VUE = 'Regard sans cunette (fictif, vu sur place)', APX = 'Retenue, Réserve | R:choix:fixe | non_conformes | ';
    const retoucher = async (c, v) => { await controles(p); const z = await p.$(PAN + ' textarea[data-a="recTxt"][data-k="obs"][data-id="' + await idRec(p, c) + '"]'); if (z){ await z.fill(v); await z.evaluate(x => x.blur()); await C.pause(p, 400); } };
    const obsRec = c => p.evaluate(c => (window.__VT.S.anoms.find(x => x.croquis && x.croquis.cle === c) || {}).observation || '', c), lire = async () => { await controles(p); return [await vu(p, X1), await obsRec(X2)]; };
    await neuf(deux); await toucherPuce(p, 'decNc', X1, '0'); await retoucher(X2, HAIE); await annuler(p); await annuler(p); const j1 = await lire();
    R.ok(JS(j1) === JS(['À arbitrer, Non-conformité | hors | non_conformes | 0/1', HAIE]),
      '25 (D5) « Réserve », puis une autre anomalie retouchée au dossier, puis « Annuler » : statut et nature d\'avant rendus, sans copie (' + JS(j1) + ')');
    await neuf(deux); await toucherPuce(p, 'decNc', X1, '0'); const n1 = await idRec(p, X1); await annuler(p); await retoucher(X2, HAIE); await retablir(p); const j2 = await lire(), n2 = await idRec(p, X1);
    R.ok(JS(j2) === JS([APX + '2/0', HAIE]) && !!n1 && n2 === n1, '25 (D5) « Réserve », « Annuler », une autre anomalie retouchée au dossier, « Rétablir » : même enregistrement (' + JS({j2, memeId: n2 === n1}) + ')');
    await neuf(deux); await toucherPuce(p, 'decNc', X1, '0'); await retoucher(X1, VUE); await annuler(p); await annuler(p); const j3 = [(await lire())[0]];
    await toucherPuce(p, 'dec', X1, 'retenue'); j3.push(await vu(p, X1), await obsRec(X1));
    R.ok(JS(j3) === JS(['À arbitrer, Réserve | hors | non_conformes | 0/1 | copie ', APX + '1/0', VUE]),
      '25 (D5), témoin : l\'anomalie elle-même retouchée au dossier, puis « Annuler » : hors du dossier, sa saisie est gardée et revient avec elle (' + JS(j3) + ')');

    /* 26 (m234) : double toucher (120 ms) sur un bouton de la fiche, de Contrôles ou d'un dialogue qui fait venir autre chose sous le doigt :
       le second n'agit pas, et un message invite à toucher de nouveau. Chaque cas est posé deux fois : un seul toucher, pour relever ce qui vient
       sous le doigt (témoin de la mise en page), puis deux. double rend [sous le doigt, anomalies changées, objets en plus ou en moins, pas
       d'annulation, message], puis, avec suite, ce que change un toucher voulu 700 ms plus tard ; bas : défilement, en px depuis le bas */
    const saisie = (id, o, st) => ({id, objId: o, reseau: 'EU', obs: 'Défaut fictif ' + id, preco: 'Travaux fictifs', nc: true, st});
    const plat = chaine([w(40), Pv('E', 'evier', 6, 40), Pv('R1', 'regard', 0, 34), Pv('R3', 'regard', 0, 28, {tampon: 'absent'}), bEU(20)], 14);
    const etat = () => p.evaluate(async () => { if (!document.querySelector('.vc')) return null; const T = window.__VT, ed = window.__vcEd, S = ed.etat; await T.flushSaves();
      return {a: ed.liste().map(a => a.obs + ' ' + a.st + ' ' + (a.nc ? 'NC' : 'R') + (a.dossier ? (a.objId ? ' placée' : ' hors du plan') : '')), o: S.doc.el.filter(e => e.k === 'pt' && !e.auto).map(e => e.id), u: S.undo.length, m: document.querySelector('.vc .vc-toast').textContent}; });
    const ecart = (x, y) => x.filter(z => y.indexOf(z) < 0).map(z => '-' + z).concat(y.filter(z => x.indexOf(z) < 0).map(z => '+' + z)).join(', ');
    const s26 = await p.context().newCDPSession(p), taper = async q => { await s26.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x: q.x, y: q.y, id: 1}]}); await s26.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []}); };
    const viser = (sel, part, bloc, bas) => p.evaluate(([sel, part, bloc, bas]) => { const b = document.querySelector(sel); if (!b) throw new Error('absent : ' + sel); const c = b.closest('.vc-pcorps'); if (c) c.scrollTop = bas == null ? 0 : c.scrollHeight - c.clientHeight - bas; if (bas == null) b.scrollIntoView({block: bloc}); const r = b.getBoundingClientRect(); return {x: Math.round(r.left + r.width * part), y: Math.round(r.top + r.height / 2)}; }, [sel, part, bloc, bas]);
    const sousDoigt = q => p.evaluate(q => { const x = document.elementFromPoint(q.x, q.y), b = x && x.closest('button'); return b ? [b.dataset.a || b.dataset.r || '?', (b.dataset.cle || b.dataset.i || '').replace(/^[a-z0-9]{10,}$/, 'neuve'), b.dataset.v || ''].join(' ').trim() : x && x.closest('.vc-pcorps') ? 'fiche' : 'plan'; }, q);
    const double = async (sel, o) => { const r = []; o = o || {};
      for (const n of [1, 2]){
        await neuf(o.el || plat, o.quoi || '', o.manu || []); if (o.avant) await o.avant(); await C.pause(p, 700);
        const q = o.viser ? await o.viser(sel) : await viser(sel, o.part || .5, o.bloc || 'nearest', o.bas); await p.evaluate(() => { document.querySelector('.vc .vc-toast').textContent = ''; }); const av = await etat();
        await taper(q); if (n === 2){ await p.waitForTimeout(120); await taper(q); } await C.pause(p, 550);
        if (n === 1){ r.push(await sousDoigt(q)); continue; }
        const ap = await etat(); if (!ap){ r.push('croquis quitté'); return r; } r.push(ecart(av.a, ap.a), ecart(av.o, ap.o).replace(/\+\w+/g, '+1'), ap.u - av.u, /vient de se placer sous le doigt|vient de disparaître/.test(ap.m) ? 'message' : '');
        if (o.suite){ await C.pause(p, 200); await taper(q); await C.pause(p, 550); const s = await etat(); r.push(ecart(ap.a, s.a), ecart(ap.o, s.o).replace(/\+\w+/g, '+1')); }
      } return r; };
    const verif = async (nom, sel, o, att) => { let r; await C.pause(p, 650); try { r = await double(sel, o); } catch (e){ r = ['exception : ' + String(e && e.message || e).slice(0, 160)]; } return R.ok(JS(r) === JS(att), '26, ' + nom + (JS(r) === JS(att) ? '' : ' : ' + JS(r) + ' au lieu de ' + JS(att))); };
    const SUP = PAN + ' [data-a="anomSuppr"][data-cle="m1"]', AJ = PAN + ' [data-a="anomAjout"]', LIB = PAN + ' [data-a="anomLib"][data-i="4"]', liste = () => p.click(AJ);
    const R3nc = '-Regard EU : sans tampon arbitrer NC, +Regard EU : sans tampon retenue NC', horsPlan = '-Défaut fictif du dossier retenue NC placée, +Défaut fictif du dossier retenue NC hors du plan', m1 = '-Défaut fictif m1 arbitrer NC';
    const auDossier = (place, nb) => p.evaluate(async ([place, nb]) => { const T = window.__VT, v = T.VC.ctx.v, d = '2026-01-01T00:00:00.000Z'; for (let i = 1; i <= nb; i++){ const a = {id: 'fic-' + i, etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: 'Défaut fictif du dossier' + (i > 1 ? ' ' + i : ''), preconisation: 'Travaux fictifs', localisation: '', nc: true, photos: [], valide: true, createdAt: d, updatedAt: d, croquis: {objId: place}};
      await T.DB.put('anomalies', a); T.S.anoms.push(a); } window.__vcEd.synchroniser(); window.__vcEd.selectionner('R1'); }, [place, nb || 1]);
    /* T1, T2 : « Supprimer » d'une anomalie saisie ; une autre anomalie prend sa place */
    for (const part of [.2, .8]) await verif('« Supprimer » d\'une anomalie saisie, touché deux fois : elle seule est supprimée, l\'anomalie venue sous le doigt n\'est pas retenue ; un toucher voulu la retient', SUP, {manu: [saisie('m1', 'R3', 'arbitrer')], part, bloc: 'center', suite: true}, ['decNc sanstampon:R3 1', m1, '', 1, 'message', R3nc, '']);
    await verif('« Supprimer » de deux anomalies saisies qui se suivent : la première seule', SUP, {manu: [saisie('m1', 'R1', 'arbitrer'), saisie('m2', 'R1', 'ecartee')], suite: true}, ['anomSuppr m2', m1, '', 1, 'message', '-Défaut fictif m2 ecartee NC', '']);
    /* T3, T5 : « Ajouter une anomalie », la liste rapide, son « Fermer » et son « Ajouter » */
    await verif('« Ajouter une anomalie » : rien n\'est choisi dans la liste venue sous le doigt', AJ, {quoi: 'B', suite: true}, ['anomLib 0', '', '', 0, 'message', '+Boîte de branchement : cassé ou fissuré retenue NC', '']);
    await verif('« Fermer » de la liste rapide : l\'objet n\'est pas supprimé', PAN + ' [data-a="anomAjoutStop"]', {quoi: 'R1', part: .2, bas: 80, avant: liste, suite: true}, ['supprimer', '', '', 0, 'message', '', '-R1']);
    await verif('une ligne de la liste rapide : une seule anomalie', LIB, {quoi: 'B', part: .8, bas: 0, avant: liste}, ['decNc neuve 0', '+Boîte de branchement : non étanche retenue NC', '', 1, 'message']);
    await verif('« Ajouter » de la saisie libre : une seule anomalie', PAN + ' [data-a="anomLibre"]', {quoi: 'B', part: .5, bas: 0, avant: async () => { await liste(); await p.fill('#vc-aobs', 'Observation fictive'); }}, ['anomAjout', '+Observation fictive retenue NC', '', 1, 'message']);
    /* T4 : anomalie du dossier, « Retirer du plan », puis placée depuis la liste (témoin : rien ne vient sous le doigt ; puis trois à placer) */
    await verif('« Retirer du plan » : l\'anomalie sort du plan, l\'objet n\'est pas supprimé', PAN + ' [data-a="recDeplacer"]', {part: .3, bas: 200, avant: () => auDossier('R1'), suite: true}, ['supprimer', horsPlan, '', 1, 'message', '', '-R1']);
    await verif('témoin : anomalie du dossier placée ici depuis la liste, touchée deux fois : une seule action', PAN + ' [data-a="recIci"]', {quoi: 'R1', part: .5, bas: 320, avant: async () => { await auDossier(null); await liste(); }}, ['fiche', '-Défaut fictif du dossier retenue NC hors du plan, +Défaut fictif du dossier retenue NC placée', '', 1, '']);
    await verif('trois anomalies du dossier à placer, la première placée ici : l\'étiquette de l\'objet, venue sous le doigt, n\'est pas masquée', PAN + ' [data-a="recIci"]', {quoi: 'R1', part: .3, bas: 32, avant: async () => { await auDossier(null, 3); await liste(); }}, ['etiqOnOff', '-Défaut fictif du dossier retenue NC hors du plan, +Défaut fictif du dossier retenue NC placée', '', 1, 'message']);
    /* T6 : dialogue refermé, au-dessus du plan (outil « Regard ») et au-dessus de Contrôles (tablette tenue droite : le doigt tombe à côté
       d'« Ouvrir dans le dossier », que le navigateur choisit) */
    const dialogue = outil => async () => { await p.evaluate(async outil => { const T = window.__VT; for (const a of T.S.anoms){ a.localisation = 'Jardin (fictif)'; await T.DB.put('anomalies', a); } window.__vcEd.synchroniser(); window.__vcEd.choisirOutil(outil); window.__vcEd.ouvrirPanneau('controles'); }, outil); await C.pause(p, 300);
      await taper(await viser(chip('dec', 'acces:A3', 'arbitrer'), .5, 'center')); await C.pause(p, 300); };
    await verif('« Annuler » d\'un dialogue, au-dessus du plan, outil « Regard » : rien n\'est posé ; un toucher voulu pose', '.vc .vc-modal [data-r="0"]', {el: trois(5), avant: dialogue({k: 'pt', t: 'regard'}), suite: true}, ['plan', '', '', 0, 'message', '', '+1']);
    await p.setViewportSize({width: 810, height: 1080}); await C.pause(p, 300);
    await verif('« Annuler » d\'un dialogue, au-dessus de Contrôles : le croquis n\'est pas quitté pour le dossier', '.vc .vc-modal [data-r="0"]', {el: trois(5), avant: dialogue({k: 'main'})}, ['fiche', '', '', 0, 'message']);
    await p.setViewportSize({width: 1280, height: 800}); await C.pause(p, 300);
    /* T9 (tablette de 1 024 × 768) : question ouverte sous le doigt. amener : la question est posée une fois (ouvre) pour relever la place de sa réponse
       rep, refermée au clavier, puis le bouton cible est amené à cette place en faisant défiler le panneau */
    await p.setViewportSize({width: 1024, height: 768}); await C.pause(p, 300);
    const amener = async (ouvre, rep, cible) => { await p.evaluate(s => { document.querySelectorAll('.vc .vc-modal').forEach(d => d.vcFermer()); document.querySelector(s).click(); }, ouvre); await C.pause(p, 200);
      const q = await p.evaluate(r => { const b = document.querySelector('.vc .vc-modal [data-r="' + r + '"]').getBoundingClientRect(); return {l: b.left, r: b.right, y: b.top + b.height / 2}; }, rep); await p.keyboard.press('Escape'); await C.pause(p, 750);
      return p.evaluate(([s, q]) => { const ds = document.querySelectorAll(s); for (const b of ds){ const c = b.closest('.vc-pcorps'), r = b.getBoundingClientRect(); c.scrollTop += r.top + r.height / 2 - q.y; const r2 = b.getBoundingClientRect(), g = Math.max(r2.left, q.l), d = Math.min(r2.right, q.r);
        if (Math.abs(r2.top + r2.height / 2 - q.y) < 6 && d - g > 6) return {x: Math.round((g + d) / 2), y: Math.round(q.y)}; } throw new Error('jamais sous la réponse : ' + s + ' ' + ds.length); }, [cible, q]); };
    const SDD = PAN + ' [data-a="recSuppr"]';
    await verif('« Supprimer du dossier » : la question reste posée, l\'anomalie n\'est pas supprimée ; un toucher voulu la supprime', SDD, {el: trois(5), avant: async () => { await auDossier(null); await controles(p); await C.pause(p, 200); }, viser: () => amener(SDD, 1, SDD), suite: true},
      ['1', '', '', 0, '', '-Défaut fictif du dossier retenue NC hors du plan', '']);
    /* case d'un calque venue sous le doigt : ni cochée ni décochée ; un toucher voulu la change */
    const calques = () => p.evaluate(() => window.__vcEd.etat.fond.calques.map(c => c.vis ? 1 : 0).join('')), cases = () => p.evaluate(s => [...document.querySelectorAll(s)].map(b => b.checked ? 1 : 0).join(''), PAN + ' [data-a="calque"]');
    await neuf(plat, '', []); await p.evaluate(() => window.__vcEd.ouvrirPanneau('calques')); const dxf = await p.evaluate(() => window.VCroquis.demoDxf());
    await p.setInputFiles(PAN + ' input[data-a="fondFichier"]', {name: 'plan-fictif.dxf', mimeType: 'application/octet-stream', buffer: Buffer.from(dxf, 'utf8')}); await p.waitForSelector(PAN + ' [data-a="fondRetirer"]', {state: 'attached'}); await C.pause(p, 400);
    await p.evaluate(pan => { window.__vcEd.ouvrirPanneau('calques'); document.querySelectorAll(pan + ' details').forEach(d => { d.open = true; }); }, PAN); await C.pause(p, 300);
    const RF = PAN + ' [data-a="fondRetirer"]', q10 = await amener(RF, 0, PAN + ' [data-a="calque"]'), v0 = await calques(), k0 = await cases();
    await p.evaluate(s => document.querySelector(s).click(), RF); await C.pause(p, 700); await taper(q10); await p.waitForTimeout(120); await taper(q10); await C.pause(p, 700); const v1 = await calques(), k1 = await cases(), m1c = await p.evaluate(() => document.querySelector('.vc .vc-toast').textContent);
    await taper(q10); await C.pause(p, 400); const v2 = await calques(), k2 = await cases();
    R.ok(v0.length > 0 && v1 === v0 && k1 === k0 && /vient de se placer sous le doigt/.test(m1c) && v2 !== v0 && k2 !== k0, '26, case d\'un calque venue sous le doigt quand « Annuler » ferme une question : ni cochée ni décochée ; un toucher voulu la change : ' + JS([v0, v1, v2, k0, k1, k2, m1c]));
    await p.setViewportSize({width: 1280, height: 800}); await C.pause(p, 300);
    /* « Nouvelle destination » de la palette : la fiche ouverte par le premier toucher reste ouverte */
    await neuf(plat, '', []); await p.evaluate(() => { window.__vcEd.fermerPanneau && window.__vcEd.fermerPanneau(); }); await C.pause(p, 700);
    const nd = await p.evaluate(async () => { if (window.__vcEd.etat.palette !== 'equ') document.querySelector('.vc .vc-o[data-pal="equ"]').click(); await new Promise(r => setTimeout(r, 300)); const b = document.querySelector('.vc .vc-pitem[data-item="nv:exutoire"]'); if (!b) return null; b.scrollIntoView({block: 'nearest', inline: 'center'}); const r = b.getBoundingClientRect(); return {x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2)}; });
    if (nd){ await C.pause(p, 700); await taper(nd); await p.waitForTimeout(120); await taper(nd); await C.pause(p, 500); } const nf = await p.evaluate(() => document.querySelectorAll('.vc .vc-modal').length);
    R.ok(!!nd && nf === 1, '26, « Nouvelle destination » touchée deux fois : la fiche reste ouverte : ' + JS([nd, nf])); await p.keyboard.press('Escape'); await C.pause(p, 300);
    /* T10 : la même question, événements fabriqués d'un seul trait (aucun délai ne joue) : clic sans appui sur elle (celui que le navigateur produit
       à la fin du toucher qui l'a ouverte), second toucher là où le premier l'a ouverte, toucher à 60 px de là. Par essai : ouverte encore,
       clic annulé ; puis, pour le premier, ouverte encore après un vrai toucher */
    await neuf(trois(5), '', []); await C.pause(p, 700); await auDossier(null); await controles(p); await C.pause(p, 700);
    const g10 = await p.evaluate(sdd => { const S = window.__vcEd.etat, nb = () => document.querySelectorAll('.vc .vc-modal').length;
      const ev = (el, type, x, y) => { const e = new (type === 'click' ? MouseEvent : PointerEvent)(type, {bubbles: true, cancelable: true, clientX: x, clientY: y, detail: type === 'click' ? 1 : 0}); el.dispatchEvent(e); return e.defaultPrevented; };
      const poser = () => { document.querySelector(sdd).click(); const b = document.querySelector('.vc .vc-modal [data-r="0"]'), r = b.getBoundingClientRect(); return {b, x: r.left + r.width / 2, y: r.top + r.height / 2}; };
      S.appui = null; const q = poser(), r = [[nb(), ev(q.b, 'click', q.x, q.y), nb()]]; ev(q.b, 'pointerdown', q.x, q.y); ev(q.b, 'click', q.x, q.y); r[0].push(nb());
      for (const dx of [0, 60]){ ev(document.querySelector(sdd), 'pointerdown', q.x - dx, q.y); const n = poser(); ev(n.b, 'pointerdown', n.x, n.y); r.push([nb(), ev(n.b, 'click', n.x, n.y), nb()]); if (nb()) document.querySelector('.vc .vc-modal').vcFermer(); }
      return r; }, SDD);
    R.ok(JS(g10) === JS([[1, true, 1, 0], [1, true, 1], [1, false, 0]]), '26, question ouverte : le clic de fin du toucher et le second toucher au même endroit sont ignorés, un toucher ailleurs agit : ' + JS(g10)); await C.pause(p, 700);
    /* T8, témoins : le clavier et un toucher plus loin (plus de 48 px) agissent aussitôt */
    await neuf(plat, '', [saisie('m1', 'R3', 'arbitrer')]); await C.pause(p, 700); const av8 = await etat(); await taper(await viser(SUP, .2, 'center')); await p.focus(chip('decNc', 'sanstampon:R3', 1)); await p.keyboard.press('Enter'); await C.pause(p, 400); const ap8 = await etat();
    R.ok(ecart(av8.a, ap8.a) === '-Regard EU : sans tampon arbitrer NC, ' + m1 + ', +Regard EU : sans tampon retenue NC' && ap8.u === av8.u + 2, '26, témoin : le clavier n\'est jamais filtré : ' + ecart(av8.a, ap8.a));
    await neuf(plat, 'B', []); await C.pause(p, 700); const av9 = await etat(); const q9 = await viser(AJ, .5, 'center'); await taper(q9); await p.waitForTimeout(120);
    const loin = await p.evaluate(([pan, q]) => { const c = document.querySelector(pan).getBoundingClientRect(); for (const b of document.querySelectorAll(pan + ' [data-a="anomLib"]')){ const r = b.getBoundingClientRect(), x = Math.round(r.left + r.width / 2), y = Math.round(r.top + r.height / 2); if (y > c.top + 12 && y < c.bottom - 12 && Math.hypot(x - q.x, y - q.y) > 60) return {x, y}; } return {x: 0, y: 0}; }, [PAN, q9]); await taper(loin); await C.pause(p, 400); const ap9 = await etat();
    R.ok(/^\+Boîte de branchement : [^,]+ retenue NC$/.test(ecart(av9.a, ap9.a)) && ap9.u === av9.u + 1, '26, témoin : un toucher plus loin agit aussitôt : ' + JS([q9, loin, ecart(av9.a, ap9.a)]));
    /* T7 : texte de la page choisi en entier (Ctrl+A), puis objet glissé au stylet : le geste finit, « Annuler » le défait */
    await neuf(plat, '', []); await p.evaluate(() => { getSelection().removeAllRanges(); document.querySelector('.vc [data-a="ajuster"]').click(); window.__vcEd.choisirOutil({k: 'main'}); window.__vcEd.selectionner('R1'); }); await C.pause(p, 900); await p.evaluate(() => { if (document.activeElement) document.activeElement.blur(); }); await p.keyboard.press('Control+a'); await C.pause(p, 200);
    const ouR1 = () => p.evaluate(() => { const S = window.__vcEd.etat, e = S.doc.el.find(x => x.id === 'R1'), v = S.vue.ecran(e.x, e.y), r = document.querySelector('.vc .vc-cv').getBoundingClientRect(); return {x: Math.round(r.left + v.x), y: Math.round(r.top + v.y), pos: e.x.toFixed(2) + ' ' + e.y.toFixed(2), geste: S.geste ? S.geste.type || 'ouvert' : null, u: S.undo.length, texte: String(getSelection()).length > 0}; });
    const stylet = (type, x, y, appuye) => s26.send('Input.dispatchMouseEvent', {type, x, y, button: appuye ? 'left' : 'none', buttons: appuye && type !== 'mouseReleased' ? 1 : 0, clickCount: appuye ? 1 : 0, pointerType: 'pen'});
    const a7 = await ouR1(); await stylet('mouseMoved', a7.x, a7.y); await stylet('mousePressed', a7.x, a7.y, true); for (let i = 1; i <= 5; i++) await stylet('mouseMoved', a7.x + 14 * i, a7.y + 8 * i, true); await stylet('mouseReleased', a7.x + 70, a7.y + 40, true); await C.pause(p, 500); const b7 = await ouR1();
    R.ok(a7.texte && b7.geste === null && b7.pos !== a7.pos && b7.u === a7.u + 1, '26, texte de la page choisi, objet glissé au stylet : le geste finit : ' + JS([a7, b7]));
    await p.evaluate(() => document.querySelector('.vc .vc-barre [data-a="annuler"]').click()); await C.pause(p, 400); const c7 = await ouR1(); R.ok(c7.geste === null && c7.pos === a7.pos && c7.u === a7.u, '26, « Annuler » le défait : ' + JS(c7)); await p.evaluate(() => getSelection().removeAllRanges());
  } finally { R.ok(!A.erreurs.length, 'F : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- G (m237 ; Q42 a) : croquis supprimé puis refait, l'anomalie « À arbitrer » reprend celle que le dossier a gardée ---------- */
async function pageG(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    const doigt = async (s, ms) => { const q = await p.evaluate(s => { const b = document.querySelector(s); if (!b) return null; b.scrollIntoView({block: 'center'}); const r = b.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2}; }, s);
      if (!q) throw new Error('absent de la page : ' + s); await p.touchscreen.tap(q.x, q.y); await C.pause(p, ms || 700); };
    /* croquis neuf, sans fond, au dessin el, panneau Contrôles ouvert ; « Supprimer ce croquis », confirmé */
    const neuf = async el => { await aller(p, ''); await C.ouvrirCroquis(p, {fond: false}); await C.injecter(p, {el}); await controles(p); };
    const supprimer = async () => { await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); ed.ouvrirPanneau('reglages'); }); await C.pause(p, 400);
      await doigt('.vc [data-a="docSuppr"]', 500); await doigt('.vc .vc-modal [data-r="1"]', 300); await p.waitForFunction(() => !document.querySelector('#modal-root .vc'), null, {timeout: 10000}); await C.pause(p, 500); };
    /* anomalies du dossier : nature écrite et marques, clé du croquis, observation, préconisation */
    const dossier = () => p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); return T.S.anoms.map(a => (a.arbitrer === true ? 'arb' : a.nc === true ? 'NC' : a.nc === false ? 'R' : '-') + (a.natChoix ? ':choix' : '') + (a.natFixe ? ':fixe' : '')
      + ' ' + ((a.croquis || {}).cle || 'sans lien') + ' | ' + a.observation + ' | ' + a.preconisation).join(' + '); });
    const seule = () => p.evaluate(() => window.__VT.S.anoms.map(a => a.id).join());

    /* 27 (T2, test qui reproduit) : descente vers « Mare », rejet à arbitrer ; identifiants neufs à chaque dessin (z) */
    const mare = z => { const o = [Pv('D' + z, 'descente', 0, 20), Pv('E' + z, 'exutoire', 0, 4, {nom: 'Mare', ab: 'Ma', art: 'la', ep: 'arbitrer', cst: 'autre'})]; return o.concat([C.L('T' + z, 'tr', ['D' + z, 'E' + z], C.index(o), {res: 'EP'})]); };
    const M1 = 'ep-exu:Da', M2 = 'ep-exu:Db', OM = 'Descente EP : rejet dans la mare', PM = 'Raccordement au branchement EP ou gestion à la parcelle', NCF = 'Retenue, Non-conformité | NC:choix:fixe | non_conformes | 1/0';
    await neuf(mare('a')); await doigt(chip('decNc', M1, '0')); const a0 = await vu(p, M1), id0 = await seule();
    await supprimer(); const a1 = await dossier();
    await neuf(mare('b')); const a2 = await vu(p, M2);
    await doigt(chip('decNc', M2, '1')); const a3 = await vu(p, M2), d3 = await dossier();
    R.ok(a0 === 'Retenue, Réserve | R:choix:fixe | reserves | 1/0' && a1 === 'R:choix:fixe sans lien | ' + OM + ' | ' + PM && a2 === 'À arbitrer, Non-conformité | hors | exu | 0/0' && a3 === NCF
      && d3 === 'NC:choix:fixe ' + M2 + ' | ' + OM + ' | ' + PM && await seule() === id0,
      '27 (T2) « Réserve », croquis supprimé (l\'anomalie reste au dossier), refait à l\'identique : un seul toucher sur « Non-conformité » : puce allumée, « Retenue », la même anomalie non conforme au dossier ('
      + JS({a0, a1, a2, a3, d3}) + ')');
    /* « Annuler », « Rétablir », deux fois */
    const h = [], ids = []; for (let k = 0; k < 2; k++){ await annuler(p); h.push((await vu(p, M2)).split(' | ')[0]); await retablir(p); h.push(await vu(p, M2), await dossier()); ids.push(await seule()); }
    R.ok(a3 === NCF && JS(h) === JS(['À arbitrer, Non-conformité', NCF, d3, 'À arbitrer, Non-conformité', NCF, d3]) && ids.every(x => x === id0),
      '27 (T2) « Annuler » la remet « À arbitrer » ; « Rétablir » rend le dossier du premier toucher, même identifiant, deux fois de suite (' + JS({h, memeId: ids.every(x => x === id0)}) + ')');
    await ferme(p); const c1 = await conclusionConstat(p); await rouvrir(p); await controles(p); const a4 = await vu(p, M2);
    R.ok(c1 === 'non_conformes' && a4 === NCF.replace('1/0', '0/0'), '27 (T2) constat : conclusion proposée « Non conformes » ; croquis rouvert : la même (' + JS({c1, a4}) + ')');

    /* 28 (T2, l'inverse ; D4) : boîte de branchement manquante gardée « Non-conformité » ; texte et préconisation saisis avant « Réserve » */
    const vider = () => p.evaluate(async () => { const T = window.__VT; for (const a of T.S.anoms) await T.DB.del('anomalies', a.id); T.S.anoms = []; await T.flushSaves(); });
    await supprimer(); await vider();
    const boite = z => { const o = [Pv('W' + z, 'wc', 0, 20), C.J('J' + z, 0, 4)], I = C.index(o); return o.concat([C.L('T' + z, 'tr', ['W' + z, 'J' + z], I), C.L('K' + z, 'col', [[-6, 4], 'J' + z, [6, 4]], I)]); };
    const B = z => 'sansboite:K' + z + ':EU', TX = 'Texte fictif saisi au croquis', PX = 'Travaux fictifs saisis au croquis', RF = 'Retenue, Réserve | R:choix:fixe | reserves | ';
    const saisir = async (k, v) => { const s = PAN + ' [data-a="decTxt"][data-cle="' + B('b') + '"][data-k="' + k + '"]'; await p.fill(s, v); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await C.pause(p, 500); };
    await neuf(boite('a')); await doigt(chip('decNc', B('a'), '1')); const b0 = await vu(p, B('a')), id1 = await seule(); await supprimer(); await neuf(boite('b'));
    await saisir('obs', TX); await saisir('preco', PX); const b1 = await vu(p, B('b')); await doigt(chip('decNc', B('b'), '0')); const b2 = await vu(p, B('b')), d5 = await dossier(), lu = await p.evaluate(([PAN, c]) => ['obs', 'preco'].map(k => (document.querySelector(PAN + ' [data-a="recTxt"][data-k="' + k + '"]') || {}).value), [PAN, B('b')]);
    R.ok(b0 === 'Retenue, Non-conformité | NC:choix:fixe | non_conformes | 1/0' && b1 === 'À arbitrer, Non-conformité | hors | non_conformes | 2/0' && b2 === RF + '3/0' && d5 === 'R:choix:fixe ' + B('b') + ' | ' + TX + ' | ' + PX && JS(lu) === JS([TX, PX]) && await seule() === id1,
      '28 (T2, D4) boîte manquante, « Non-conformité » puis croquis refait : texte et préconisation saisis dans Contrôles, un toucher sur « Réserve » : la même anomalie, en réserve, avec ce texte et cette préconisation (' + JS({b0, b1, b2, d5, lu}) + ')');

    /* 29 (T3) : seconde suppression, troisième croquis : « Retenue » seule ; puis « Reprendre le barème des Réglages » (boîte manquante NC) */
    await supprimer(); await neuf(boite('c')); const e0 = await vu(p, B('c')); await doigt(chip('dec', B('c'), 'retenue')); const e1 = await vu(p, B('c')); await ferme(p);
    await reglerTablette(p, [['regles', 'sansboite', 'nc']]); await rouvrir(p); const e2 = await bouton(p); await doigt(BTN, 400); const m = await dialogue(p); if (m) await repondre(p, '1'); await controles(p); const e3 = await vu(p, B('c')), d6 = await dossier();
    R.ok(e0 === 'À arbitrer, Non-conformité | hors | boite | 0/0' && e1 === RF + '1/0' && e2 === 'actif' && JS(m && m.lignes) === '[]' && e3 === RF + '1/0' && d6 === d5.replace(B('b'), B('c')) && await seule() === id1,
      '29 (T3) seconde suppression, troisième croquis, « Retenue » seule : la nature choisie, le texte et la préconisation restent ; « Reprendre le barème des Réglages » (boîte manquante non conforme) n\'y change rien ('
      + JS({e0, e1, e2, lignes: m && m.lignes, e3, d6}) + ')');

    /* 30 (D2) : reprise en « Non-conformité », remise en « Réserve » sur sa carte ; tuyau effacé, elle est placée à la main sur le WC, puis,
       celui-ci effacé, sur l'évier, effacé aussi ; tuyau retracé : la nature du dossier reste, la décision de Contrôles a déjà servi */
    const avec = z => mare(z).concat([Pv('W' + z, 'wc', 14, 14), Pv('V' + z, 'evier', 24, 14)]), M4 = 'ep-exu:De', lien = () => p.evaluate(() => JSON.stringify(window.__VT.S.anoms.map(a => [(a.croquis || {}).objId || null, (a.croquis || {}).cle || null])));
    const planSeul = async () => { if (await p.$(PAN)) await doigt('.vc .vc-panneau [data-a="fermerPanneau"]'); await p.evaluate(() => { const ed = window.__vcEd; ed.ajusterVue(); ed.redessiner(); }); await C.pause(p, 300); };
    const effacer = async (x, y) => { await planSeul(); await C.outil(p, {k: 'main'}); await C.toucher(p, x, y, 600); await doigt('.vc [data-a="supprimer"]'); if (await p.$('.vc .vc-modal [data-r="1"]')) await repondre(p, '1'); await controles(p); };
    const placer = async (x, y) => { await doigt(PAN + ' [data-a="recPlacer"]'); await C.toucher(p, x, y, 700); };
    await supprimer(); await vider(); await neuf(avec('d')); await doigt(chip('decNc', 'ep-exu:Dd', '0')); await supprimer(); await neuf(avec('e'));
    await doigt(chip('decNc', M4, '1')); const f0 = await vu(p, M4); await doigt(chip('decNc', M4, '0')); const f1 = await vu(p, M4), id2 = await seule();
    await effacer(0, 12); await doigt(PAN + ' [data-a="recDeplacer"]'); await placer(14, 14); const g1 = await lien(); await effacer(14, 14); await placer(24, 14); const g2 = await lien(); await effacer(24, 14); const g3 = await lien();
    await planSeul(); await C.outil(p, {k: 'ln', id: 'tr', pal: 'tr'}); await C.toucher(p, 0, 20, 600); await C.toucher(p, 0, 4, 600); await p.evaluate(() => { const ed = window.__vcEd; if (ed.etat.brouillon) ed.terminerTrace(); }); await C.pause(p, 500); await controles(p);
    const f2 = (await vu(p, M4)).split(' | ').slice(0, 3).join(' | '), d7 = await dossier();
    R.ok(f0.indexOf('Retenue, Non-conformité | NC:choix:fixe | non_conformes') === 0 && f1.indexOf('Retenue, Réserve | R:choix:fixe | incomplet') === 0 && JS([g1, g2, g3]) === JS(['[["We",null]]', '[["Ve",null]]', '[[null,null]]'])
      && f2 === 'Retenue, Réserve | R:choix:fixe | reserves' && d7 === 'R:choix:fixe ' + M4 + ' | ' + OM + ' | ' + PM && await seule() === id2,
      '30 (D2) reprise en « Non-conformité », remise en « Réserve », tuyau effacé, placée à la main deux fois sur un appareil effacé ensuite, tuyau retracé : la « Réserve » du dossier reste (' + JS({f0, f1, g1, g2, g3, f2, d7}) + ')');

    /* 32 à 35 (m252, E) : la ligne du constat d'une anomalie gardée suit le croquis refait. lignes : installation de chaque anomalie et clé du croquis ;
       auConstat : constat neuf, « Reprendre du croquis », lignes comptées (conformité calculée et réponse de l'écran) et conclusion proposée */
    const rue = (z, x) => { const o = [Pv('A' + z, 'descente', x ? 12 : 0, 10), Pv('W' + z, 'wc', 4, 10), Pv('R' + z, 'regard', 0, 4)].concat(x ? [Pv('B' + z, 'descente', 0, 10, {cote: 'arriere'}), Pv('P' + z, 'regard', 12, 4)] : []), I = C.index(o), L = (n, v, r) => C.L(n + z, 'tr', v, I, {res: r});
      return o.concat([L('w', ['W' + z, 'R' + z], 'EU'), L('r', ['R' + z, [0, -2]], 'EU')], x ? [L('a', ['A' + z, 'P' + z], 'EP'), L('p', ['P' + z, [12, -2]], 'EP'), L('b', ['B' + z, 'R' + z], 'EU')] : [L('a', ['A' + z, 'R' + z], 'EU')]); };
    const mareA = (z, f) => { const o = mare(z); o[0].p.cote = f; return o; }, lignes = () => p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); return T.S.anoms.map(a => (a.installation || 'aucune') + ' ' + ((a.croquis || {}).cle || 'sans lien')).join(' + '); });
    const poser = q => p.evaluate(async q => { const T = window.__VT; for (const a of T.S.anoms){ Object.assign(a, q); await T.DB.put('anomalies', a); } }, q);
    const auConstat = async () => { await ferme(p); await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; Object.assign(v, {statut: 'visitee', dateVisite: '2026-12-02', nom: 'Nom Fictif', constat: null}); await T.DB.put('visites', v); });
      await aller(p, 'constat'); await p.waitForSelector('[data-act="c-croq-fill"]'); await doigt('[data-act="c-croq-fill"]', 900);
      return p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], E = T.constatEval(v, T.S.anoms), ecran = id => [...document.querySelectorAll('[data-act="c-conf"][data-row="' + id + '"][aria-pressed="true"]')].map(b => b.dataset.v).join('') || '-';
        return E.rows.filter(x => String(x.r.nb || '').trim()).map(x => (x.r.std ? x.r.id : x.r.label) + ' ' + (x.conf || '-') + (ecran(x.r.id) === (x.conf || '-') ? '' : ' (écran : ' + ecran(x.r.id) + ')')).join(', ') + ' ; ' + E.auto; }); };
    await supprimer(); await vider(); await neuf(rue('f')); await poser({localisation: 'Façade fictive'}); const i0 = await lignes(), id3 = await seule(); await supprimer(); await neuf(rue('g', true)); const i1 = await lignes(), c32 = await auConstat();
    R.ok(i0 === 'gout_av ep-eu:Af' && i1 === 'gout_ar ep-eu:Bg' && await seule() === id3 && c32 === 'wc oui, gout_av oui, gout_ar non ; non_conformes',
      '32 (m252, E) descente avant aux EU, localisée, gardée ; refaite conforme, l\'arrière aux EU : l\'anomalie est sur « Gouttières arrière » (' + JS({i0, i1, c32}) + ')');

    await rouvrir(p); await supprimer(); await vider(); await neuf(mareA('h', 'avant')); await doigt(chip('decNc', 'ep-exu:Dh', '0')); const k0 = await lignes(); await supprimer(); await neuf(mareA('i', 'arriere')); const k1 = await lignes();
    await doigt(chip('decNc', 'ep-exu:Di', '1')); const k2 = await lignes(), kh = []; for (let k = 0; k < 2; k++){ await annuler(p); kh.push(await lignes()); await retablir(p); kh.push(await lignes()); } const c33 = await auConstat();
    R.ok(k0 === 'gout_av ep-exu:Dh' && k1 === 'gout_av sans lien' && k2 === 'gout_ar ep-exu:Di' && JS(kh) === JS([k1, k2, k1, k2]) && c33 === 'gout_ar non ; non_conformes',
      '33 (m252, E) descente avant vers « Mare », « Réserve » ; refaite à l\'arrière, « Non-conformité » : sur « Gouttières arrière » ; « Annuler », « Rétablir », deux fois : la ligne d\'avant, puis celle-ci (' + JS({k0, k1, k2, kh, c33}) + ')');

    /* témoins : ligne choisie par le technicien pendant que l'anomalie est sans lien ; même façade */
    await rouvrir(p); await supprimer(); await vider(); await neuf(rue('k')); await poser({localisation: 'Façade fictive'}); await supprimer(); await poser({installation: 'evier'}); await neuf(rue('l', true)); const l0 = await lignes(); await supprimer(); await vider(); await neuf(rue('n')); await poser({localisation: 'Façade fictive'}); await supprimer(); await neuf(rue('o')); const l2 = await lignes(), c34 = await auConstat();
    R.ok(l0 === 'evier ep-eu:Bl' && l2 === 'gout_av ep-eu:Ao' && c34 === 'wc oui, gout_av non ; non_conformes', '34 (m252, témoins) ligne choisie par le technicien : gardée ; même façade redessinée : la même ligne (' + JS({l0, l2, c34}) + ')');

    /* appareil d'une ligne « Autres » : l'application range l'anomalie sur la ligne que « Reprendre du croquis » crée (vcRangerAutres) */
    const bidet = z => { const o = [Pv('X' + z, 'autre_eu', 0, 10, {nom: 'Bidet'}), Pv('W' + z, 'wc', 6, 10), Pv('R' + z, 'regard', 6, 4)], I = C.index(o); return o.concat([C.L('x' + z, 'tr', ['X' + z, [0, -2]], I, {res: 'EP'}), C.L('w' + z, 'tr', ['W' + z, 'R' + z], I, {res: 'EU'}), C.L('r' + z, 'tr', ['R' + z, [6, -2]], I, {res: 'EU'})]); };
    const surBidet = () => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], r = v.constat.rows.find(x => x.label === 'Bidet'); return T.S.anoms.map(a => (r && a.installation === r.id ? 'sur « Bidet »' : a.installation || 'aucune') + ' ' + ((a.croquis || {}).cle || 'sans lien')).join(' + '); });
    await rouvrir(p); await supprimer(); await vider(); await neuf(bidet('q')); await poser({localisation: 'Salle fictive'}); await supprimer(); await neuf(bidet('s')); const n0 = await lignes(), c35 = await auConstat(), n1 = await surBidet();
    R.ok(n0 === 'aucune eu-ep:Xs' && c35 === 'wc oui, Bidet non ; non_conformes' && n1 === 'sur « Bidet » eu-ep:Xs', '35 (m252, E) « Bidet » au réseau EP, gardé, refait : l\'anomalie est rangée sur la ligne « Bidet » que « Reprendre du croquis » crée (' + JS({n0, c35, n1}) + ')');
  } finally { R.ok(!A.erreurs.length, 'G : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

(async () => {
  try { await pageA(); } catch (e){ R.ok(false, 'pageA : exception : ' + (e && e.message || e)); }
  try { await pageB(); } catch (e){ R.ok(false, 'pageB : exception : ' + (e && e.message || e)); }
  try { await pageC(); } catch (e){ R.ok(false, 'pageC : exception : ' + (e && e.message || e)); }
  try { await pageD(); } catch (e){ R.ok(false, 'pageD : exception : ' + (e && e.message || e)); }
  try { await pageE(); } catch (e){ R.ok(false, 'pageE : exception : ' + (e && e.message || e)); }
  try { await pageF(); } catch (e){ R.ok(false, 'pageF : exception : ' + (e && e.message || e)); }
  try { await pageG(); } catch (e){ R.ok(false, 'pageG : exception : ' + (e && e.message || e)); }
  R.fin();
})();
