// m204 (souhait 13, correctif 13.2 ; conception : .claude/conception-bareme.md, D2 à D4, D6, D11, D12 et scénarios 13.2 n° 3 à 12) :
// nature des anomalies types, réglée dans les Réglages et la bibliothèque, écrite dans l'anomalie quand on choisit le type (pickType) ;
// elle vaut croquis désactivé, activé ou absent. Q15 a (réponse du 12 déc. 2026) : un type qui nomme un puits, EP ou EU, est verrouillé
// NC. Le cas 0 (scénario 7) reproduit le défaut : « Descente EP obstruée » (SEEDS 9) choisie, croquis désactivé, la conclusion proposée
// doit être « Conformes avec réserves » ; avant m204 : « Non conformes ». Données fictives seulement.
// Reprise de m204 (défauts de la relecture), cas R1 à R6 : texte retouché sous un verrou (R1) ; réseau changé par le croquis, maj {reseau}
// seul (R2) ; type de même nature que la règle sur un jugement du dessin (R3) ; copie d'un retrait (R4) ; puce allumée touchée (R5) ;
// estompage des seules puces de nature inactives (R6). R2 à R4 aussi sur un plan fictif réconcilié par VCroquis.reconcilier (page B).
// Seconde reprise : la règle imposée suit le texte du moment, a.natType gardé : texte tapé au clavier (R7) ; enregistrement relié au
// croquis, tampon béton et réseau (R8) ; texte changé par le croquis, maj {observation} seul (R9).
// m206 (correctif 13.3, scénarios 13.3 n° 6 à 8), page C : replis « Liste rapide du croquis » et « Règles du croquis » des Réglages (C7) ;
// nouveau croquis : doc.bareme, barème complet de la tablette, gardé quand les Réglages changent ensuite ; liste rapide posée par le
// panneau (C6) ; sauvegarde restaurée : doc.bareme gardé, retiré s'il n'est pas un objet, valeurs inconnues lues comme l'origine (C8) ;
// « Revenir au barème d'origine » (C10). Avant m206 : exception (#nat-regles absent). Reprise : bande EP et « (ouvrage EP) » sur les lignes
// de la liste rapide propres aux ouvrages EP (C7b ; avant : bande EU et aucune mention pour la famille « Ouvrages EP »). Depuis m208 (13.4,
// D10 ; Q16 a) : les règles de rejet offrent « Réserve » (C7 : trois puces, réserve écrite puis retirée) ; « reserve » n'est plus une
// valeur inconnue pour elles (C8 : « aucune » à la place).
'use strict';
const C = require('./commun');
const R = C.rapport('bareme');
const JS = x => JSON.stringify(x);
/* anomalies types d'origine (SEEDS, numérotées à partir de 1) */
const S1 = 'Absence de cunette', S6 = 'Descente EP (abri) apporte de l\'humidité', S7 = 'Descente EP arrière non visitable', S9 = 'Descente EP obstruée',
  S10 = 'Grille arrière bouchée (peinture)', S16 = 'Regard EP non visitable', S26 = 'Réseau secondaire (grille arrière) encombré',
  S28 = 'Absence de regard de visite EU en limite de propriété';

/* ---------- outils ---------- */

/* route (« #/… » telle quelle ; sinon celle du dossier ouvert : '', 'constat' ou 'a/<id>') ; déjà sur la route : rendue de nouveau */
const aller = async (p, quoi) => {
  await p.evaluate(async quoi => { const T = window.__VT, v = T.S.visites[0], h = quoi.charAt(0) === '#' ? quoi : '#/e/' + v.etudeId + '/v/' + v.id + (quoi ? '/' + quoi : '');
    if (location.hash !== h){ location.hash = h; await new Promise(r => setTimeout(r, 350)); } else T.render(); }, quoi);
  await C.pause(p, 300);
};
/* éditeur de l'anomalie id, rendu de nouveau (son texte affiché) */
const versAnomalie = async (p, id) => {
  await aller(p, 'a/' + id);
  await p.waitForFunction(id => { const a = window.__VT.S.anoms.find(x => x.id === id), t = document.querySelector('[data-af="observation"]'); return !!a && !!t && t.value === (a.observation || ''); }, id, {timeout: 5000});
  await C.pause(p, 150);
};
/* puces de la nature de l'anomalie (« * » : pressée) */
const puces = p => p.evaluate(() => [...document.querySelectorAll('[data-act="set-nat"]')].map(b => b.dataset.v + (b.getAttribute('aria-pressed') === 'true' ? '*' : '')).join(' '));
const choisir = async (p, v) => { await p.click('[data-act="set-nat"][data-v="' + v + '"]'); await C.pause(p, 250); };
/* réseau de l'anomalie changé dans l'éditeur (set-net rend la page de nouveau) */
const reseau = async (p, r) => {
  await p.click('[data-act="set-net"][data-v="' + r + '"]');
  await p.waitForFunction(r => { const b = document.querySelector('[data-act="set-net"][data-v="' + r + '"]'); return !!b && b.getAttribute('aria-pressed') === 'true'; }, r, {timeout: 5000});
  await C.pause(p, 250);
};
/* dossier visité le 12 déc. 2026, signataire « Nom Fictif » ; lignes WC et évier (EU_D), gouttières avant (EP_D), méthode visuelle */
const preparer = p => p.evaluate(async () => {
  const T = window.__VT, v = T.S.visites[0];
  Object.assign(v, {statut: 'visitee', dateVisite: '2026-12-12', nom: 'Nom Fictif'});
  delete v.constat; v.constat = T.constatEval(v, []).c;
  const c = v.constat, L = (id, x) => Object.assign(c.rows.find(r => r.id === id), x);
  L('wc', {nb: '1', raccord: 'EU_D', methodes: ['visuel']}); L('evier', {nb: '1', raccord: 'EU_D', methodes: ['visuel']}); L('gout_av', {nb: '2', raccord: 'EP_D', methodes: ['visuel']});
  c.soussigne = 'Nom Fictif';
  await T.DB.put('visites', v); await T.flushSaves();
});
/* anomalie fictive du dossier, validée, sans photo requise ; o : champs en plus */
const creer = (p, id, o) => p.evaluate(async ([id, o]) => {
  const T = window.__VT, v = T.S.visites[0], t = '2026-12-12T10:00:00.000Z';
  const a = Object.assign({id, etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: '', preconisation: '', localisation: '', photos: [], photoNonRequise: true, brouillon: false,
    createdAt: t, updatedAt: t}, o);
  await T.DB.put('anomalies', a); T.S.anoms.push(a); await T.flushSaves();
}, [id, o || {}]);
/* nature écrite d'une anomalie (nc, arbitrer, natType ; « absente » sans la clé) en mémoire, celle de la base si elle diffère, puis natureAnom */
const lireAnom = (p, id) => p.evaluate(async id => {
  const T = window.__VT; await T.flushSaves();
  const a = T.S.anoms.find(x => x.id === id), b = await T.DB.get('anomalies', id);
  const f = x => x ? ['nc', 'arbitrer', 'natType'].map(k => k + ' ' + (k in x ? JSON.stringify(x[k]) : 'absente')).join(', ') : 'introuvable';
  return f(a) + (f(b) === f(a) ? '' : ' (base : ' + f(b) + ')') + ' → ' + (a ? T.natureAnom(a) : '?');
}, id);
const texteAnom = (p, id) => p.evaluate(id => { const a = window.__VT.S.anoms.find(x => x.id === id); return a ? a.observation : 'introuvable'; }, id);
/* conclusion proposée du constat du dossier (toutes ses anomalies) */
const conclusion = p => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; return T.constatEval(v, T.S.anoms.filter(a => a.visiteId === v.id)).auto; });
/* conclusion proposée avec les seules anomalies ids */
const conclusionDe = (p, ids) => p.evaluate(ids => { const T = window.__VT, v = T.S.visites[0]; return T.constatEval(v, T.S.anoms.filter(a => ids.indexOf(a.id) >= 0)).auto; }, ids);
/* texte de l'anomalie ouverte retouché (saisie : événement input), puis sa nature */
const retoucher = async (p, aid, t) => { await p.fill('[data-af="observation"]', t); await C.pause(p, 250); return lireAnom(p, aid); };
/* texte de l'anomalie ouverte complété au clavier, touche après touche (un événement input par caractère), puis sa nature */
const taper = async (p, aid, t) => {
  await p.focus('[data-af="observation"]');
  await p.evaluate(() => { const e = document.querySelector('[data-af="observation"]'); e.selectionStart = e.selectionEnd = e.value.length; });
  await p.keyboard.type(t); await C.pause(p, 250); return lireAnom(p, aid);
};
/* identifiant d'un type par son réseau et son texte */
const typeId = (p, r, o) => p.evaluate(async ([r, o]) => { const b = (await window.__VT.DB.all('biblio')).find(x => x.reseau === r && x.observation === o); return b ? b.id : ''; }, [r, o]);
/* type de la base : réseau, b.nature (« sans nature » : clé absente), puis natureType */
const lireType = (p, id) => p.evaluate(async id => { const T = window.__VT, b = await T.DB.get('biblio', id);
  return b ? b.reseau + ' ' + ('nature' in b ? JSON.stringify(b.nature) : 'sans nature') + ' → ' + (T.natureType ? T.natureType(b) : 'natureType absente') : 'introuvable'; }, id);
const nouveauType = (p, b) => p.evaluate(async b => { const t = '2026-12-12T10:00:00.000Z';
  await window.__VT.DB.put('biblio', Object.assign({preconisation: 'Préconisation fictive', usage: 0, exemple: false, createdAt: t, updatedAt: t}, b)); }, b);
/* bouton d'une fenêtre ouverte, par son libellé */
const bouton = async (p, t) => { await p.evaluate(t => { const b = [...document.querySelectorAll('#modal-root .m-foot button')].reverse().find(x => x.textContent.trim() === t); if (b) b.click(); }, t); await C.pause(p, 450); };
const fenetre = p => p.evaluate(() => { const m = [...document.querySelectorAll('#modal-root .modal')].pop(); if (!m) return '';
  const t = m.querySelector('.m-title'); return (t ? t.textContent : '') + ' | ' + m.querySelector('.m-body').textContent.replace(/\s+/g, ' ').trim(); });
/* type choisi par le sélecteur de l'anomalie (« Toutes », puis le type) ; la fenêtre « Remplacer… » qui s'ouvre est relevée, puis fermée
   par rep (« Remplacer » par défaut, ou « Annuler ») ; rend son titre et son texte, ou '' */
const prendreType = async (p, id, rep) => {
  await p.click('[data-act="pick-type"]');
  await p.waitForSelector('#modal-root [data-m="cat"][data-v="all"]');
  await p.click('#modal-root [data-m="cat"][data-v="all"]'); await C.pause(p, 150);
  await p.click('#modal-root [data-m="pick"][data-id="' + id + '"]'); await C.pause(p, 600);
  const f = await fenetre(p);
  if (f) await bouton(p, rep || 'Remplacer');
  return f;
};
/* ligne d'un type dans la carte « Nature des anomalies » des Réglages : puces (« * » pressée, « - » inactive), « modifiée », « imposée » */
const ligneReglages = (p, id) => p.evaluate(id => { const r = document.querySelector('[data-nat-id="' + id + '"]'); if (!r) return 'absente';
  const B = [...r.querySelectorAll('[data-act="nat-type"]')];
  return B.map(b => b.dataset.v + (b.getAttribute('aria-pressed') === 'true' ? '*' : '') + (b.disabled ? '-' : '')).join(' ') + (r.querySelector('.nat-mod') ? ' modifiée' : '')
    + (/Règle imposée/.test(r.textContent) && r.querySelector('svg') ? ' imposée' : ''); }, id);
const natReglages = async (p, id, v) => { await p.click('[data-nat-id="' + id + '"] [data-act="nat-type"][data-v="' + v + '"]'); await C.pause(p, 500); };   /* m250 : plus vite au même endroit, ignoré */
/* fiche d'un type (biblioForm) : puces de la nature, cadenas « Règle imposée » visible */
const pucesFiche = p => p.evaluate(() => [...document.querySelectorAll('#modal-root [data-m="nat"]')].map(b => b.dataset.v + (b.getAttribute('aria-pressed') === 'true' ? '*' : '') + (b.disabled ? '-' : '')).join(' ')
  + (document.querySelector('#modal-root #m-lock:not([hidden])') ? ' imposée' : ''));
const ouvrirFiche = async (p, id) => { await p.click('[data-act="biblio-edit"][data-id="' + id + '"]'); await p.waitForSelector('#modal-root #m-obs'); await C.pause(p, 200); };
/* étiquettes de nature des types dans la bibliothèque (« - » : aucune) */
const etiquettes = (p, ids) => p.evaluate(ids => ids.map(id => { const b = document.querySelector('[data-act="biblio-edit"][data-id="' + id + '"]'), it = b && b.closest('.bitem'), t = it && it.querySelector('.tag-auto');
  return !it ? 'absente' : t ? t.textContent.trim() : '-'; }).join(', '), ids);
/* plan fictif de la page B (12 rue Fictive, Ville-Exemple), écrit dans le test : regards r1 et r2, accès « non », sur les collecteurs EP C1
   et C2 ; descente S3 qui rejette vers l'exutoire « Fossé », jugé « Réserve » */
const planB = p => p.evaluate(() => {
  const d = {format: 'vede-croquis', v: 1, id: 'plan-fictif-b', nom: 'Croquis fictif', numero: 'F-1', adresse: '12 rue Fictive', commune: 'Ville-Exemple', date: '2026-12-12',
    technicien: 'Nom Fictif', fondId: null, reseauId: null, origine: {x: 0, y: 0}, u: 1, rot: 0, echelle: 0, vue: null, gest: {EU: 'D', EP: 'D', UN: 'D'}, el: [], decisions: {},
    ordre: [], anomManu: [], cree: '', modifie: '', rev: 0};
  const pos = {}, pt = (id, t, x, y, q) => ({id, k: 'pt', t, x, y, p: Object.assign({st: 'existant', obs: '', meth: ['eau'], visitable: 'oui', cote: 'avant', tampon: 'fonte'}, q || {}), lab: {off: true}});
  const ln = (id, t, res, vv) => ({id, k: 'ln', t, v: vv.map(q => typeof q === 'string' ? {x: pos[q].x, y: pos[q].y, a: q} : {x: q[0], y: q[1], a: null}),
    p: t === 'col' ? {res, gest: 'D', st: 'existant'} : {res: '', st: 'existant', sens: 0, obs: ''}, lab: {off: true}});
  [pt('r1', 'regard', 0, 4, {acces: 'non'}), pt('j1', 'jonction', 0, 0), pt('r2', 'regard', 40, 4, {acces: 'non'}), pt('j2', 'jonction', 40, 0), pt('S3', 'descente', 80, 10),
    pt('F', 'exutoire', 80, 4, {nom: 'Fossé', ab: 'Fo', art: 'le', ep: 'reserve', cst: 'MILIEU'})].forEach(e => { pos[e.id] = e; d.el.push(e); });
  d.el.push(ln('b1', 'tr', '', ['r1', 'j1']), ln('C1', 'col', 'EP', [[-10, 0], 'j1', [10, 0]]), ln('b2', 'tr', '', ['r2', 'j2']), ln('C2', 'col', 'EP', [[30, 0], 'j2', [50, 0]]),
    ln('t3', 'tr', '', ['S3', 'F']));
  window.__planB = d;
});
/* plan B réconcilié avec le dossier, comme à la réouverture du croquis ; rend les champs des maj (hors croquis) */
const reconcilierB = p => p.evaluate(async () => {
  const T = window.__VT, v = T.S.visites[0], d = window.__planB;
  const ops = window.VCroquis.reconcilier(d, null, T.S.anoms.filter(a => a.visiteId === v.id)); T.vcAppliquer(v, ops); await T.flushSaves();
  return ops.maj.map(m => Object.keys(m.champs).filter(k => k !== 'croquis').map(k => k + '=' + JSON.stringify(m.champs[k])).join(' ')).filter(Boolean).join(', ');
});
/* collecteur du plan B passé sur un réseau ; décision de Contrôles sur une anomalie du plan B (null : retirée) */
const collecteurB = (p, id, res) => p.evaluate(([id, res]) => { window.__planB.el.find(e => e.id === id).p.res = res; }, [id, res]);
const decisionB = (p, cle, d) => p.evaluate(([cle, d]) => { const D = window.__planB.decisions; if (d) D[cle] = d; else delete D[cle]; }, [cle, d]);
/* enregistrement relié à la clé du croquis */
const recDe = (p, cle) => p.evaluate(cle => { const a = window.__VT.S.anoms.find(x => x.croquis && x.croquis.cle === cle); return a ? a.id : ''; }, cle);

/* ---------- A : croquis désactivé (scénarios 3 à 12), puis activé et module absent (7) ---------- */
async function pageA(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: false}); });
    await preparer(p);
    const id = {};
    for (const [k, r, o] of [['s1', 'EP', S1], ['s6', 'EP', S6], ['s7', 'EP', S7], ['s9', 'EP', S9], ['s10', 'EP', S10], ['s16', 'EP', S16], ['s26', 'EP', S26], ['s28', 'EU', S28]]) id[k] = await typeId(p, r, o);
    if (!R.ok(Object.keys(id).every(k => id[k]), 'anomalies types d\'origine présentes (' + JS(Object.keys(id).filter(k => !id[k])) + ')')) return;

    /* 0 (scénario 7) : reproduit le défaut */
    await creer(p, 'anom-a', {reseau: 'EP'});
    await versAnomalie(p, 'anom-a');
    await p.evaluate(() => { document.querySelector('[data-af="observation"]').dataset.temoin = '1'; });
    const c0 = await conclusion(p), f0 = await prendreType(p, id.s9), c1 = await conclusion(p), l0 = await lireAnom(p, 'anom-a');
    if (!R.ok(c0 === 'non_conformes' && c1 === 'reserves', '0 croquis désactivé, « Descente EP obstruée » (SEEDS 9) choisie : conclusion proposée « Conformes avec réserves » (avant m204 : « Non conformes ») ('
      + JS({avant: c0, apres: c1, anomalie: l0, fenetre: f0}) + ')')) return;
    const pu0 = await puces(p), memeRendu = await p.evaluate(() => { const o = document.querySelector('[data-af="observation"]'); return !!o && o.dataset.temoin === '1'; });
    R.ok(l0 === 'nc false, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → reserve' && !f0 && pu0 === 'nc reserve* arbitrer' && memeRendu,
      '5 SEEDS 9 choisie : a.nc false et a.natType écrits, sans fenêtre ; puces à jour sans nouveau rendu (' + JS({l0, puces: pu0, memeRendu}) + ')');
    await creer(p, 'anom-b', {reseau: 'EP'});
    await versAnomalie(p, 'anom-b'); await prendreType(p, id.s6);
    const lb = await lireAnom(p, 'anom-b'), cb = await conclusion(p);
    R.ok(lb === 'nc absente, arbitrer absente, natType absente → nc' && cb === 'non_conformes', '7 et 5 SEEDS 6 (apport d\'humidité) choisie : rien d\'écrit, NC ; « Non conformes » (' + JS({lb, cb}) + ')');

    /* 5 : type à arbitrer ; sur un enregistrement relié au croquis, texte seul ; fenêtre « Remplacer le texte et la nature ? » (S-N9) */
    await nouveauType(p, {id: 'type-fictif-arbitrer', reseau: 'EU', observation: 'Anomalie fictive à arbitrer', nature: 'arbitrer'});
    await creer(p, 'anom-c', {});
    await versAnomalie(p, 'anom-c'); await prendreType(p, 'type-fictif-arbitrer');
    const lc = await lireAnom(p, 'anom-c'), pc = await puces(p);
    R.ok(lc === 'nc absente, arbitrer true, natType {"reseau":"EU","nature":"arbitrer"} → arbitrer' && pc === 'nc reserve arbitrer*', '5 type à arbitrer choisi : a.arbitrer et a.natType (' + JS({lc, pc}) + ')');
    await creer(p, 'anom-d', {croquis: {cle: 'x:R', objId: 'R', codes: []}});
    await versAnomalie(p, 'anom-d'); await prendreType(p, 'type-fictif-arbitrer');
    const ld = await lireAnom(p, 'anom-d'), pd = await puces(p), td = await texteAnom(p, 'anom-d');
    R.ok(ld === 'nc absente, arbitrer absente, natType absente → nc' && pd === 'nc* reserve' && td === 'Anomalie fictive à arbitrer',
      '5 le même type sur un enregistrement relié au croquis : texte seul, deux puces (' + JS({ld, pd, td}) + ')');
    await creer(p, 'anom-e', {observation: 'Anomalie fictive saisie'});
    await versAnomalie(p, 'anom-e'); await choisir(p, 'reserve');
    const fe = await prendreType(p, id.s28, 'Annuler'), le = await lireAnom(p, 'anom-e'), te = await texteAnom(p, 'anom-e');
    R.ok(/^Remplacer le texte et la nature \? \| .*Nature : Réserve → Non-conformité/.test(fe) && le === 'nc false, arbitrer absente, natType absente → reserve' && te === 'Anomalie fictive saisie',
      '5 réserve choisie aux puces, puis SEEDS 28 (EU, NC) : « Remplacer le texte et la nature ? », « Nature : Réserve → Non-conformité » ; annulée, rien ne change (' + JS({fe, le, te}) + ')');
    const fe2 = await prendreType(p, id.s28), le2 = await lireAnom(p, 'anom-e'), pe2 = await puces(p);
    R.ok(!!fe2 && le2 === 'nc absente, arbitrer absente, natType absente → nc' && pe2 === 'nc* reserve arbitrer' && (await texteAnom(p, 'anom-e')) === S28,
      '5 puis « Remplacer » : texte du type, nature écrite retirée (NC, comme le type) (' + JS({le2, pe2}) + ')');
    await creer(p, 'anom-f', {});
    await versAnomalie(p, 'anom-f'); await choisir(p, 'reserve');
    const ff = await prendreType(p, id.s28, 'Annuler'), lf = await lireAnom(p, 'anom-f');
    await creer(p, 'anom-g', {observation: 'Autre anomalie fictive'});
    await versAnomalie(p, 'anom-g');
    const fg = await prendreType(p, id.s28, 'Annuler');
    R.ok(/Nature : Réserve → Non-conformité/.test(ff) && lf === 'nc false, arbitrer absente, natType absente → reserve' && /^Remplacer le texte \? \| /.test(fg) && !/Nature :/.test(fg),
      '5 sans texte, seule une nature choisie serait remplacée : la fenêtre s\'ouvre ; texte saisi sans nature choisie : « Remplacer le texte ? » (' + JS({ff, lf, fg}) + ')');

    /* 3 : type EP « Puits : tampon béton » (le puits passe avant le tampon) */
    await nouveauType(p, {id: 'type-fictif-puits', reseau: 'EP', observation: 'Puits : tampon béton'});
    await nouveauType(p, {id: 'type-fictif-puits-eu', reseau: 'EU', observation: 'Rejet des EU dans un puits', nature: 'reserve'});
    await creer(p, 'anom-h', {reseau: 'EP'});
    await versAnomalie(p, 'anom-h'); await prendreType(p, 'type-fictif-puits');
    const lh = await lireAnom(p, 'anom-h');
    R.ok(lh === 'nc true, arbitrer absente, natType {"reseau":"EP","nature":"nc"} → nc', '3 type EP « Puits : tampon béton » choisi : a.nc true et a.natType (' + lh + ')');

    /* 6 : la nature venue d'un type suit le réseau tant qu'elle n'est pas choisie */
    await reseau(p, 'EU'); const lh1 = await lireAnom(p, 'anom-h');
    await reseau(p, 'EP'); const lh2 = await lireAnom(p, 'anom-h');
    R.ok(lh1 === 'nc absente, arbitrer absente, natType {"reseau":"EP","nature":"nc"} → nc' && lh2 === lh,
      '6 « Puits : tampon béton » passé en EU : NC (anomNC), puis de nouveau en EP : nature du type (' + JS([lh1, lh2]) + ')');
    await creer(p, 'anom-i', {reseau: 'EP'});
    await versAnomalie(p, 'anom-i'); await prendreType(p, id.s26);
    const li0 = await lireAnom(p, 'anom-i'); await reseau(p, 'EU');
    const li1 = await lireAnom(p, 'anom-i'), pi1 = await puces(p); await reseau(p, 'EP');
    const li2 = await lireAnom(p, 'anom-i'), pi2 = await puces(p);
    R.ok(li0 === 'nc false, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → reserve' && li1 === 'nc absente, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → nc'
      && li2 === li0 && pi1 === 'nc* reserve arbitrer' && pi2 === 'nc reserve* arbitrer', '6 SEEDS 26 en EP : réserve ; en EU : NC ; de nouveau en EP : réserve (' + JS({li0, li1, li2, pi1, pi2}) + ')');
    await choisir(p, 'nc'); await reseau(p, 'EU'); const li3 = await lireAnom(p, 'anom-i'); await reseau(p, 'EP'); const li4 = await lireAnom(p, 'anom-i');
    await creer(p, 'anom-j', {reseau: 'EP'});
    await versAnomalie(p, 'anom-j'); await prendreType(p, id.s26); await choisir(p, 'arbitrer'); await reseau(p, 'EU'); const lj = await lireAnom(p, 'anom-j');
    R.ok(li3 === 'nc true, arbitrer absente, natType absente → nc' && li4 === li3 && lj === 'nc absente, arbitrer true, natType absente → arbitrer',
      '6 nature choisie aux puces (NC, puis à arbitrer), puis réseau changé : nature gardée, a.natType retiré (' + JS({li3, li4, lj}) + ')');
    await creer(p, 'anom-k', {reseau: 'EP'});
    await versAnomalie(p, 'anom-k'); await prendreType(p, id.s26);
    await p.evaluate(() => { const T = window.__VT; T.vcAppliquer(T.S.visites[0], {maj: [{id: 'anom-k', champs: {nc: false}}]}); });
    await versAnomalie(p, 'anom-k'); await reseau(p, 'EU'); const lk = await lireAnom(p, 'anom-k');
    R.ok(lk === 'nc false, arbitrer absente, natType absente → reserve', '6 réserve choisie dans Contrôles (vcAppliquer, maj), puis passée en EU : nature gardée (S-N4) (' + lk + ')');

    /* R1 : texte retouché qui tombe sous un verrou (D2 ; CLAUDE.md : descente non visitable, rejet dans un puits, tampon béton en EU) : la
       nature venue d'un type cède à la règle imposée tant que le texte la porte (a.natType gardé) ; une nature choisie aux puces reste libre */
    await creer(p, 'anom-q', {reseau: 'EP'});
    await versAnomalie(p, 'anom-q'); await prendreType(p, id.s9);
    const lq = await retoucher(p, 'anom-q', S9 + ' et non visitable'), pq = await puces(p), cq = await conclusionDe(p, ['anom-q']);
    await reseau(p, 'EU'); await reseau(p, 'EP'); const lq2 = await lireAnom(p, 'anom-q');
    R.ok(lq === 'nc absente, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → nc' && pq === 'nc* reserve arbitrer' && cq === 'non_conformes' && lq2 === lq,
      'R1 SEEDS 9 choisie, texte complété par « non visitable » : NC (descente non visitable), « Non conformes » ; réseau changé puis rendu : NC (' + JS({lq, pq, cq, lq2}) + ')');
    await creer(p, 'anom-r', {reseau: 'EP'}); await versAnomalie(p, 'anom-r'); await prendreType(p, id.s10);
    const lr = await retoucher(p, 'anom-r', S10 + ' : rejet dans le puits');
    await creer(p, 'anom-s', {reseau: 'EP'}); await versAnomalie(p, 'anom-s'); await prendreType(p, id.s9);
    const ls = await retoucher(p, 'anom-s', 'Puits : tampon béton');
    await nouveauType(p, {id: 'type-fictif-eu-reserve', reseau: 'EU', observation: 'Regard EU fictif fissuré', nature: 'reserve'});
    await creer(p, 'anom-t', {}); await versAnomalie(p, 'anom-t'); await prendreType(p, 'type-fictif-eu-reserve');
    const lt0 = await lireAnom(p, 'anom-t'), lt = await retoucher(p, 'anom-t', 'Regard EU fictif fissuré, tampon béton');
    await creer(p, 'anom-u', {reseau: 'EP', observation: 'Descente EP fictive'}); await versAnomalie(p, 'anom-u'); await choisir(p, 'reserve');
    const lu = await retoucher(p, 'anom-u', 'Descente EP fictive non visitable');
    R.ok(lr === 'nc absente, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → nc' && ls === 'nc true, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → nc'
      && lt0 === 'nc false, arbitrer absente, natType {"reseau":"EU","nature":"reserve"} → reserve' && lt === 'nc absente, arbitrer absente, natType {"reseau":"EU","nature":"reserve"} → nc'
      && lu === 'nc false, arbitrer absente, natType absente → reserve',
      'R1 SEEDS 10 complétée par « rejet dans le puits » : NC ; SEEDS 9 devenue « Puits : tampon béton » (EP) : a.nc true ; type EU réglé en réserve complété par « tampon béton » : NC ; '
      + 'réserve choisie aux puces, texte complété par « non visitable » : réserve gardée (' + JS({lr, ls, lt0, lt, lu}) + ')');

    /* R7 : texte complété au clavier : une règle imposée lue en passant (« … puits » avant « perdu ») ne fixe pas la nature ; le texte
       final, réglable, garde celle du type ; de nouveau sous la règle, elle revient */
    await creer(p, 'anom-x', {reseau: 'EP'}); await versAnomalie(p, 'anom-x'); await prendreType(p, id.s9);
    const lx = await taper(p, 'anom-x', ' ; rejet dans un puits perdu'), tx = await texteAnom(p, 'anom-x'), cx = await conclusionDe(p, ['anom-x']);
    const lx2 = await retoucher(p, 'anom-x', S9 + ' ; rejet dans un puits');
    R.ok(lx === 'nc false, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → reserve' && tx === S9 + ' ; rejet dans un puits perdu' && cx === 'reserves'
      && lx2 === 'nc absente, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → nc',
      'R7 SEEDS 9 complétée au clavier par « ; rejet dans un puits perdu » : réserve du type gardée, « Conformes avec réserves » ; « … rejet dans un puits » : NC ('
      + JS({lx, tx, cx, lx2}) + ')');
    /* R8 : enregistrement relié au croquis : la règle imposée du tampon béton, écrite, suit encore le réseau (EP : réserve ; EU : NC) ;
       « Tampon béton cassé » tapé au clavier : NC, la réserve lue en passant sur « Tampon béton » ne reste pas */
    await creer(p, 'anom-y', {reseau: 'EP', croquis: {cle: 'x:Y', objId: 'Y', codes: []}}); await versAnomalie(p, 'anom-y'); await prendreType(p, id.s9);
    const ly0 = await retoucher(p, 'anom-y', 'Tampon béton'); await reseau(p, 'EU'); const ly1 = await lireAnom(p, 'anom-y');
    await reseau(p, 'EP'); const ly2 = await lireAnom(p, 'anom-y');
    await retoucher(p, 'anom-y', ''); const ly3 = await taper(p, 'anom-y', 'Tampon béton cassé');
    R.ok(ly0 === 'nc false, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → reserve' && ly1 === 'nc true, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → nc'
      && ly2 === ly0 && ly3 === ly1,
      'R8 anomalie reliée au croquis, SEEDS 9 devenue « Tampon béton » : réserve en EP, NC en EU, de nouveau réserve en EP ; « Tampon béton cassé » tapé : NC ('
      + JS({ly0, ly1, ly2, ly3}) + ')');
    /* R9 : texte changé par le croquis sans nature (vcAppliquer, maj {observation} seul) : la règle imposée du texte s'applique ; le texte
       du type rendu, sa nature revient */
    await creer(p, 'anom-z', {reseau: 'EP'}); await versAnomalie(p, 'anom-z'); await prendreType(p, id.s9);
    const majObs = o => p.evaluate(o => { const T = window.__VT; T.vcAppliquer(T.S.visites[0], {maj: [{id: 'anom-z', champs: {observation: o}}]}); }, o);
    await majObs('Descente EP non visitable'); const lz1 = await lireAnom(p, 'anom-z'), cz = await conclusionDe(p, ['anom-z']);
    await majObs(S9); const lz2 = await lireAnom(p, 'anom-z');
    R.ok(lz1 === 'nc absente, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → nc' && cz === 'non_conformes' && lz2 === 'nc false, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → reserve',
      'R9 SEEDS 9 choisie, puis maj {observation: « Descente EP non visitable »} du croquis : NC, « Non conformes » ; texte du type rendu : réserve ('
      + JS({lz1, cz, lz2}) + ')');
    /* R2 : réseau changé par le croquis sans nature (vcAppliquer, maj {reseau} seul) : la nature venue d'un type le suit, comme set-net */
    await creer(p, 'anom-w', {reseau: 'EP'}); await versAnomalie(p, 'anom-w'); await prendreType(p, id.s26);
    const majRes = r => p.evaluate(r => { const T = window.__VT; T.vcAppliquer(T.S.visites[0], {maj: [{id: 'anom-w', champs: {reseau: r}}]}); }, r);
    await majRes('EU'); const lw1 = await lireAnom(p, 'anom-w'); await majRes('EP'); const lw2 = await lireAnom(p, 'anom-w');
    R.ok(lw1 === 'nc absente, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → nc' && lw2 === 'nc false, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → reserve',
      'R2 SEEDS 26 choisie, puis maj {reseau: EU} du croquis : NC ; maj {reseau: EP} : réserve du type (' + JS({lw1, lw2}) + ')');

    /* R5 : la puce allumée de la nature venue d'un type, touchée, la fixe : a.natType retiré, elle ne suit plus le réseau (D4, scénario 6) */
    await creer(p, 'anom-v', {reseau: 'EP'}); await versAnomalie(p, 'anom-v'); await prendreType(p, id.s26);
    await choisir(p, 'reserve'); const lv0 = await lireAnom(p, 'anom-v'); await reseau(p, 'EU'); const lv = await lireAnom(p, 'anom-v');
    R.ok(lv0 === 'nc false, arbitrer absente, natType absente → reserve' && lv === lv0,
      'R5 SEEDS 26 choisie, puce « Réserve » allumée touchée : a.natType retiré ; passée en EU : réserve gardée (' + JS({lv0, lv}) + ')');

    /* R6 : seules les puces de nature inactives (Réglages, fiche du type) sont estompées ; pas les puces inactives d'un constat signé */
    const opac = await p.evaluate(() => { const d = document.createElement('div'); d.className = 'seg';
      d.innerHTML = '<button type="button" disabled>a</button><button type="button" data-m="nat" disabled>b</button><button type="button" data-act="nat-type" disabled>c</button>';
      document.body.appendChild(d); const r = [...d.children].map(b => getComputedStyle(b).opacity).join(' '); d.remove(); return r; });
    R.ok(opac === '1 0.6 0.6', 'R6 opacité d\'une puce inactive : constat signé 1 ; nature (fiche, Réglages) 0,6 (' + opac + ')');

    /* 4 : carte « Nature des anomalies » des Réglages */
    await aller(p, '#/reglages'); await p.waitForSelector('#nat-types', {timeout: 5000});
    const carte = await p.evaluate(() => { const d = document.querySelector('#nat-types'); d.open = true;
      return {titre: (d.closest('.card').querySelector('.h2') || {}).textContent, resume: d.querySelector('summary').textContent.trim(), reseaux: [...d.querySelectorAll('.h3')].map(x => x.textContent.trim()).join(', '),
        cats: d.querySelectorAll('.pick-cat').length, lignes: d.querySelectorAll('[data-nat-id]').length,
        h: Math.min(...[...d.querySelectorAll('[data-act="nat-type"]')].slice(0, 30).map(b => Math.round(b.getBoundingClientRect().height)))}; });
    R.ok(carte.titre === 'Nature des anomalies' && carte.resume === 'Anomalies types' && carte.reseaux === 'Réseau EU, Réseau EP' && carte.cats >= 4 && carte.lignes >= 59 && carte.h >= 44,
      '4 Réglages : carte « Nature des anomalies », repli « Anomalies types » groupé EU / EP puis par catégorie, puces de 44 px (' + JS(carte) + ')');
    const g0 = await ligneReglages(p, id.s1); await natReglages(p, id.s1, 'reserve');
    const g1 = await ligneReglages(p, id.s1), t1 = await lireType(p, id.s1);
    R.ok(g0 === 'nc* reserve arbitrer' && g1 === 'nc reserve* arbitrer modifiée' && t1 === 'EP "reserve" → reserve',
      '4 « Réserve » sur SEEDS 1 (Absence de cunette) : b.nature \'reserve\', marque « modifiée » (' + JS({g0, g1, t1}) + ')');
    const g9 = await ligneReglages(p, id.s9); await natReglages(p, id.s9, 'nc'); const g9a = await ligneReglages(p, id.s9), t9a = await lireType(p, id.s9);
    await natReglages(p, id.s9, 'reserve'); const g9b = await ligneReglages(p, id.s9), t9b = await lireType(p, id.s9);
    R.ok(g9 === 'nc reserve* arbitrer' && g9a === 'nc* reserve arbitrer modifiée' && t9a === 'EP "nc" → nc' && g9b === g9 && t9b === 'EP sans nature → reserve',
      '4 SEEDS 9 : réserve d\'origine ; NC : modifiée ; de nouveau réserve : b.nature retiré (' + JS({g9, g9a, t9a, g9b, t9b}) + ')');
    const verr = [await ligneReglages(p, id.s7), await ligneReglages(p, 'type-fictif-puits'), await ligneReglages(p, 'type-fictif-puits-eu')];
    await p.evaluate(() => { const b = document.querySelector('[data-nat-id="type-fictif-puits-eu"] [data-v="arbitrer"]'); b.disabled = false; b.click(); }); await C.pause(p, 300);
    const tpe = await lireType(p, 'type-fictif-puits-eu');
    R.ok(verr.every(x => x === 'nc*- reserve- arbitrer- imposée') && tpe === 'EU "reserve" → nc',
      '4 types verrouillés (SEEDS 7, « Puits : tampon béton » en EP, « Rejet des EU dans un puits », Q15 a) : puces inactives, NC, « Règle imposée » ; touchée quand même : rien d\'écrit ('
      + JS({verr, tpe}) + ')');
    await aller(p, 'a/anom-a'); await creer(p, 'anom-l', {reseau: 'EP'});
    await versAnomalie(p, 'anom-l'); await prendreType(p, id.s1); const ll = await lireAnom(p, 'anom-l');
    R.ok(ll === 'nc false, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → reserve', '4 puis SEEDS 1 choisie : réserve (' + ll + ')');

    /* 9 : « Ajouter à mes anomalies types » garde la nature de l'anomalie */
    const ajouter = async (aid, o, nat) => {
      await creer(p, aid, Object.assign({brouillon: true, preconisation: 'Préconisation fictive'}, o)); await versAnomalie(p, aid);
      if (nat) await choisir(p, nat);
      await p.check('#save-type'); await p.click('[data-act="validate-anom"]'); await C.pause(p, 600);
      return p.evaluate(async o => { const T = window.__VT, b = (await T.DB.all('biblio')).find(x => x.observation === o.observation && x.reseau === o.reseau);
        return b ? ('nature' in b ? JSON.stringify(b.nature) : 'sans nature') + ' → ' + T.natureType(b) : 'non ajoutée'; }, Object.assign({reseau: 'EU'}, o));
    };
    const aj1 = await ajouter('anom-m', {observation: 'Anomalie fictive à ajouter'}, 'arbitrer'), aj2 = await ajouter('anom-n', {observation: 'Autre anomalie fictive à ajouter'});
    const aj3 = await ajouter('anom-o', {reseau: 'EP', observation: 'Anomalie EP fictive à ajouter'}, 'reserve');
    R.ok(aj1 === '"arbitrer" → arbitrer' && aj2 === 'sans nature → nc' && aj3 === '"reserve" → reserve',
      '9 « Ajouter à mes anomalies types » : à arbitrer, NC de la règle (rien d\'écrit), réserve choisie (' + JS([aj1, aj2, aj3]) + ')');

    /* 11 : sauvegarde d'une autre tablette : aucun doublon des types d'origine, nature locale gardée, type nouveau ajouté avec sa nature */
    const rs = await p.evaluate(async ids => {
      const T = window.__VT, s16 = await T.DB.get('biblio', ids.s16), s9 = await T.DB.get('biblio', ids.s9);
      s16.nature = 'reserve'; await T.DB.put('biblio', s16);
      const e = JSON.parse(JSON.stringify(T.S.etude)), v = JSON.parse(JSON.stringify(T.S.visites[0])), t = '2026-12-12T10:00:00.000Z';
      e.id = 'etude-sauvegarde-fictive'; e.nom = 'Étude fictive restaurée'; Object.assign(v, {id: 'visite-sauvegarde-fictive', etudeId: e.id}); delete v.constat;
      const bib = [Object.assign({}, s16, {id: 'autre-tablette-16', nature: 'arbitrer'}), Object.assign({}, s9, {id: 'autre-tablette-9', observation: '  DESCENTE EP OBSTRUÉE ', nature: 'nc'}),
        {id: 'autre-tablette-neuf', reseau: 'EU', observation: 'Type fictif d\'une autre tablette', preconisation: 'Préconisation fictive', usage: 0, exemple: false, createdAt: t, updatedAt: t, nature: 'reserve'}];
      const zip = new window.JSZip();
      zip.file('Sauvegarde fictive/_sauvegarde/vede-terrain-sauvegarde.json', JSON.stringify({format: 'vede-terrain', version: 1, app: 'test', exportedAt: new Date().toISOString(),
        etude: e, visites: [v], anomalies: [], photos: [], biblio: bib, plans: [], fonds: []}));
      const nz = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
      const ok = await T.restoreZip(await zip.generateAsync({type: 'blob'})), all = await T.DB.all('biblio'), n = o => all.filter(b => b.reseau === 'EP' && nz(b.observation) === nz(o)).length;
      const neuf = all.find(b => b.id === 'autre-tablette-neuf'), l16 = all.find(b => b.id === ids.s16);
      return {ok: !!ok, s16: n(s16.observation), s9: n(s9.observation), nature16: l16 && l16.nature, neuf: neuf ? neuf.nature + ' → ' + T.natureType(neuf) : 'absent',
        autres: all.filter(b => /^autre-tablette-(16|9)$/.test(b.id)).length};
    }, id);
    R.ok(rs.ok && rs.s16 === 1 && rs.s9 === 1 && rs.autres === 0 && rs.nature16 === 'reserve' && rs.neuf === 'reserve → reserve',
      '11 sauvegarde d\'une autre tablette restaurée : SEEDS 9 et 16 sans doublon, nature locale gardée, type nouveau ajouté avec sa nature (' + JS(rs) + ')');

    /* 8 : bibliothèque, étiquettes et fiche du type */
    await aller(p, '#/bibliotheque'); await p.waitForSelector('[data-act="biblio-edit"]');
    const et = await etiquettes(p, [id.s9, id.s10, id.s26, id.s1, id.s16, id.s6, id.s7, 'type-fictif-arbitrer', 'type-fictif-puits']);
    R.ok(et === 'Réserve, Réserve, Réserve, Réserve, Réserve, -, -, À arbitrer, -', '8 bibliothèque : étiquette « Réserve » ou « À arbitrer » ; aucune pour NC (' + et + ')');
    await ouvrirFiche(p, id.s9); const f9 = await pucesFiche(p);
    await p.fill('#modal-root #m-obs', 'Descente EP obstruée (fictive)'); const f9b = await pucesFiche(p);
    await bouton(p, 'Enregistrer'); const t9 = await lireType(p, id.s9);
    await ouvrirFiche(p, id.s10); const f10 = await pucesFiche(p);
    await p.click('#modal-root [data-m="net"][data-v="EU"]'); const f10b = await pucesFiche(p);
    await bouton(p, 'Enregistrer'); const t10 = await lireType(p, id.s10);
    await ouvrirFiche(p, id.s26); await p.fill('#modal-root #m-pre', 'Curage fictif du réseau'); await bouton(p, 'Enregistrer'); const t26 = await lireType(p, id.s26);
    R.ok(f9 === 'nc reserve* arbitrer' && f9b === f9 && t9 === 'EP "reserve" → reserve' && f10 === f9 && f10b === 'nc* reserve arbitrer' && t10 === 'EU sans nature → nc' && t26 === 'EP sans nature → reserve',
      '8 fiche : SEEDS 9 au texte retouché : réserve gardée, b.nature écrit ; SEEDS 10 passée en EU : NC, sans b.nature ; SEEDS 26 à la préconisation retouchée : réserve, sans b.nature ('
      + JS({f9, f9b, t9, f10, f10b, t10, t26}) + ')');
    await ouvrirFiche(p, 'type-fictif-puits'); const fp = await pucesFiche(p);
    await p.fill('#modal-root #m-obs', 'Regard fictif : fissure'); const fp2 = await pucesFiche(p);
    await p.fill('#modal-root #m-obs', 'Regard fictif : tampon béton'); const fp3 = await pucesFiche(p);
    await bouton(p, 'Annuler');
    await ouvrirFiche(p, 'type-fictif-arbitrer'); const fa = await pucesFiche(p); await p.click('#modal-root [data-m="nat"][data-v="reserve"]');
    await p.click('#modal-root [data-m="net"][data-v="EP"]'); const fa2 = await pucesFiche(p); await bouton(p, 'Enregistrer'); const ta = await lireType(p, 'type-fictif-arbitrer');
    R.ok(fp === 'nc*- reserve- arbitrer- imposée' && fp2 === 'nc* reserve arbitrer' && fp3 === 'nc- reserve*- arbitrer- imposée' && fa === 'nc reserve arbitrer*' && fa2 === 'nc reserve* arbitrer'
      && ta === 'EP "reserve" → reserve', '8 fiche : cadenas « Règle imposée » d\'un type verrouillé, mis à jour à la saisie ; puce touchée : le réseau ne la change plus ('
      + JS({fp, fp2, fp3, fa, fa2, ta}) + ')');

    /* 10 : « Revenir au barème d'origine » */
    const nbNat = () => p.evaluate(async () => (await window.__VT.DB.all('biblio')).filter(b => 'nature' in b).length);
    await aller(p, '#/reglages'); await p.waitForSelector('[data-act="nat-origine"]');
    const n0 = await nbNat(); await p.click('[data-act="nat-origine"]'); await C.pause(p, 300); const fo = await fenetre(p); await bouton(p, 'Annuler'); const n1 = await nbNat();
    await p.click('[data-act="nat-origine"]'); await C.pause(p, 300); await bouton(p, 'Revenir'); const n2 = await nbNat();
    R.ok(n0 >= 5 && n1 === n0 && n2 === 0 && /^Revenir au barème d'origine \?/.test(fo), '10 « Revenir au barème d\'origine » : annulé, rien ne change ; confirmé, les b.nature sont retirés (' + JS({n0, n1, n2, fo}) + ')');

    /* 7 : croquis activé, puis module absent */
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: true}); }); await C.pause(p, 300);
    await creer(p, 'anom-p', {reseau: 'EP'});
    await versAnomalie(p, 'anom-p'); await prendreType(p, id.s26); const lp = await lireAnom(p, 'anom-p');
    const sm = await p.evaluate(async () => {
      const T = window.__VT, all = await T.DB.all('biblio'), M = Object.getOwnPropertyDescriptor(window, 'VCroquis'), X = [];
      ['Descente EP obstruée', 'Regard EP non visitable', 'Regard EP sous escalier, non accessible, non visitable'].forEach(o => X.push(all.find(b => b.reseau === 'EP' && b.observation === o) || {reseau: 'EP', observation: o}));
      ['Rejet des EP dans un puits perdu', 'Rejet des EP dans un puits d\'infiltration', 'Rejet des EP dans un puits canadien', 'Rejet des EP dans un puits'].forEach(o => X.push({reseau: 'EP', observation: o, nature: 'reserve'}));
      const lire = () => X.map(b => T.natureType(b)).join(',');
      const avec = lire(); let sans;
      Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true});
      try { sans = lire(); } finally { if (M) Object.defineProperty(window, 'VCroquis', M); else delete window.VCroquis; }
      return {avec, sans};
    });
    R.ok(lp === 'nc false, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → reserve' && sm.avec === 'reserve,nc,nc,reserve,reserve,reserve,nc' && sm.sans === sm.avec,
      '7 croquis activé : SEEDS 26 choisie, réserve ; natureType identique module chargé et absent (SEEDS 9, 16, 17 ; puits perdu, d\'infiltration, canadien réglés en réserve ; puits : NC) ('
      + JS({lp, sm}) + ')');

    /* 12 : anomalie d'avant (sans a.nc) : nature et constat inchangés, même après un nouveau chargement ; seedVersion inchangée */
    await creer(p, 'anom-avant', {reseau: 'EP', observation: S9});
    await p.reload(); await p.waitForFunction(() => !!(window.__VT && window.__VT.S && window.__VT.DB));
    await C.pause(p, 800);
    const av = await p.evaluate(async () => { const T = window.__VT, a = await T.DB.get('anomalies', 'anom-avant'), m = await T.DB.get('meta', 'seedVersion'), v = await T.DB.get('visites', a.visiteId);
      return {cles: ['nc', 'arbitrer', 'natType'].filter(k => k in a).join(','), nature: T.natureAnom(a), auto: T.constatEval(v, [a]).auto, seed: m && m.v}; });
    R.ok(av.cles === '' && av.nature === 'nc' && av.auto === 'non_conformes' && av.seed === 3,
      '12 anomalie d\'avant « Descente EP obstruée » sans a.nc : rien d\'écrit, NC, « Non conformes » ; seedVersion 3 (' + JS(av) + ')');
  } finally { R.ok(!A.erreurs.length, 'A : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- B : enregistrements reliés au croquis (plan fictif, VCroquis.reconcilier), type « Regard EP non visitable » réglé en réserve ---------- */
async function pageB(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await preparer(p);
    const s16 = await typeId(p, 'EP', S16);
    await p.evaluate(async id => { const T = window.__VT, b = await T.DB.get('biblio', id); b.nature = 'reserve'; await T.DB.put('biblio', b); }, s16);
    await nouveauType(p, {id: 'type-fictif-fosse', reseau: 'EP', observation: 'Rejet des EP dans le fossé fictif'});
    await planB(p); await reconcilierB(p);
    const r1 = await recDe(p, 'acces:r1'), r2 = await recDe(p, 'acces:r2'), r3 = await recDe(p, 'ep-exu:S3');
    if (!R.ok(!!(s16 && r1 && r2 && r3), 'B plan fictif réconcilié : enregistrements des regards r1 et r2 et de la descente S3 (' + JS({s16, r1, r2, r3}) + ')')) return;

    /* R2 : collecteur passé en EU dans le croquis (maj {reseau} seul) : la nature venue du type suit le réseau */
    await versAnomalie(p, r1); await prendreType(p, s16);
    const b0 = await lireAnom(p, r1), c0 = await conclusionDe(p, [r1]);
    await collecteurB(p, 'C1', 'EU'); const m1 = await reconcilierB(p); const b1 = await lireAnom(p, r1), c1 = await conclusionDe(p, [r1]);
    await collecteurB(p, 'C1', 'EP'); const m2 = await reconcilierB(p); const b2 = await lireAnom(p, r1), c2 = await conclusionDe(p, [r1]);
    R.ok(b0 === 'nc false, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → reserve' && c0 === 'reserves' && /reseau="EU"/.test(m1) && !/nc=/.test(m1)
      && b1 === 'nc absente, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → nc' && c1 === 'non_conformes' && b2 === b0 && c2 === 'reserves',
      'R2 type réglé en réserve sur « Regard EP : non accessible », collecteur passé en EU dans le croquis : NC, « Non conformes » ; de nouveau en EP : réserve ('
      + JS({b0, c0, m1, b1, c1, m2, b2, c2}) + ')');

    /* R3 : jugement du dessin (destination « Fossé » en réserve) remplacé par un type NC, comme la règle : la nature annoncée reste */
    await versAnomalie(p, r3); const f3 = await prendreType(p, 'type-fictif-fosse');
    const d0 = await lireAnom(p, r3), m3 = await reconcilierB(p), d1 = await lireAnom(p, r3), c3 = await conclusionDe(p, [r3]);
    R.ok(/Nature : Réserve → Non-conformité/.test(f3) && d0 === 'nc true, arbitrer absente, natType {"reseau":"EP","nature":"nc"} → nc' && !/nc=/.test(m3) && d1 === d0 && c3 === 'non_conformes',
      'R3 « Descente EP : rejet dans le fossé » (réserve jugée par le dessin), type NC choisi : NC écrite, gardée à la réconciliation, « Non conformes » (' + JS({f3, d0, m3, d1, c3}) + ')');

    /* R4 : écartée dans Contrôles puis retenue de nouveau : la copie rend la nature venue du type, qui suit encore le réseau */
    await versAnomalie(p, r2); await prendreType(p, s16); const e0 = await lireAnom(p, r2);
    await decisionB(p, 'acces:r2', {st: 'ecartee'}); await reconcilierB(p);
    const copie = await p.evaluate(() => { const sv = (window.__planB.sauvegardes || {})['acces:r2']; return sv ? JSON.stringify(sv.natType) : 'sans copie'; });
    await decisionB(p, 'acces:r2', null); await reconcilierB(p); const e1 = await lireAnom(p, r2);
    await versAnomalie(p, r2); await reseau(p, 'EU'); const e2 = await lireAnom(p, r2), c4 = await conclusionDe(p, [r2]);
    R.ok(e0 === 'nc false, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → reserve' && copie === '{"reseau":"EP","nature":"reserve"}' && e1 === e0
      && e2 === 'nc absente, arbitrer absente, natType {"reseau":"EP","nature":"reserve"} → nc' && c4 === 'non_conformes',
      'R4 type réglé en réserve, anomalie écartée puis retenue : a.natType rendu par la copie ; passée en EU : NC, « Non conformes » (' + JS({e0, copie, e1, e2, c4}) + ')');
    /* témoin (S-N4) : écartée de nouveau, sa nature choisie dans Contrôles (Non-conformité, puis Réserve : retouche notée sur la copie), puis
       retenue : nature choisie, a.natType non rendu ; passée en EU, elle reste une réserve */
    await reseau(p, 'EP'); const e3 = await lireAnom(p, r2);
    await decisionB(p, 'acces:r2', {st: 'ecartee'}); await reconcilierB(p);
    await p.evaluate(() => { const d = window.__planB, sv = d.sauvegardes['acces:r2']; d.decisions['acces:r2'] = {nc: false, surCopie: {nc: sv.seq || 0}}; });
    await reconcilierB(p); const e4 = await lireAnom(p, r2);
    await versAnomalie(p, r2); await reseau(p, 'EU'); const e5 = await lireAnom(p, r2);
    R.ok(e3 === e0 && e4 === 'nc false, arbitrer absente, natType absente → reserve' && e5 === e4,
      'R4 témoin : réserve choisie dans Contrôles sur l\'anomalie écartée, puis retenue : a.natType non rendu ; passée en EU : réserve gardée (' + JS({e3, e4, e5}) + ')');
  } finally { R.ok(!A.erreurs.length, 'B : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- C (m206) : liste rapide et règles du croquis dans les Réglages (scénario 7), nouveau croquis (6), restauration (8) ---------- */
const PAN = '.vc .vc-panneau:not([hidden]) .vc-pcorps', OE = 'reg|obstrué ou encombré:autres';
/* ligne d'un réglage du croquis (q : 'regles' ou 'manu') : puces (« * » pressée), « modifiée », « imposée » (cadenas) */
const ligneBar = (p, q, k) => p.evaluate(([q, k]) => { const r = document.querySelector('[data-bar="' + q + '|' + k + '"]'); if (!r) return 'absente';
  return [...r.querySelectorAll('[data-act="bar-nat"]')].map(b => b.dataset.v + (b.getAttribute('aria-pressed') === 'true' ? '*' : '')).join(' ')
    + (r.querySelector('.nat-mod') ? ' modifiée' : '') + (/Règle imposée/.test(r.textContent) && r.querySelector('.nat-lock svg') ? ' imposée' : ''); }, [q, k]);
const barNat = async (p, q, k, v) => { await p.click('[data-bar="' + q + '|' + k + '"] [data-act="bar-nat"][data-v="' + v + '"]'); await C.pause(p, 500); };
/* Réglages ouverts, replis du croquis dépliés */
const reglagesBar = async p => {
  await aller(p, '#/reglages'); await p.waitForSelector('#nat-regles', {state: 'attached', timeout: 5000});
  await p.evaluate(() => ['nat-manu', 'nat-regles'].forEach(id => { document.getElementById(id).open = true; })); await C.pause(p, 150);
};
/* écarts gardés sur la tablette (meta anomBareme) ; replis des Réglages présents ou non */
const metaBar = p => p.evaluate(async () => { const r = await window.__VT.DB.get('meta', 'anomBareme'); return r ? JSON.stringify(r.v) : 'absente'; });
const replis = p => p.evaluate(() => ['nat-types', 'nat-manu', 'nat-regles'].map(id => id + (document.getElementById(id) ? '' : ' absent')).join(', '));
/* plan rangé du dossier vid (vid '' : croquis de l'éditeur ouvert) : forme de doc.bareme et son texte ; anomalies du croquis (préfixe de la
   clé, « manu » pour la liste rapide ; NC ou R ; « bar » : natBareme ; statut) et conclusion ; les mêmes pour ce plan sans doc.bareme */
const sigPlan = (p, vid) => p.evaluate(async vid => {
  const T = window.__VT, V = window.VCroquis, cp = x => JSON.parse(JSON.stringify(x)); await T.flushSaves();
  const d = vid ? await T.DB.get('plans', vid) : window.__vcEd.doc(); if (!d) return {bareme: 'plan absent'};
  const sig = x => { const an = V.analyser(cp(x), 'edl'), L = V.anomaliesDoc(cp(x), an);
    return L.map(a => (a.auto === false ? 'manu' : a.cle.replace(/:.*/, '')) + ':' + (a.nc ? 'NC' : 'R') + (a.natBareme ? ':bar' : '') + ':' + a.st).sort().join(',') + ' | ' + V.conclusion(L, an); };
  const o = cp(d); delete o.bareme;
  return {bareme: !('bareme' in d) ? 'absent' : Array.isArray(d.bareme) ? 'tableau' : typeof d.bareme, b: JSON.stringify(d.bareme), sig: sig(d), origine: sig(o)};
}, vid || '');
/* anomalies du dossier vid (le premier par défaut), dans la base : clé du croquis (préfixe ; « manu » : liste rapide), nc écrit, nature */
const natDossier = (p, vid) => p.evaluate(async vid => {
  const T = window.__VT; await T.flushSaves(); const id = vid || T.S.visites[0].id;
  return (await T.DB.all('anomalies')).filter(a => a.visiteId === id).map(a => (!a.croquis ? 'saisie' : /^[a-z-]+:/.test(a.croquis.cle) ? a.croquis.cle.replace(/:.*/, '') : 'manu')
    + ':' + ('nc' in a ? a.nc : 'absente') + ':' + T.natureAnom(a)).sort().join(', ');
}, vid || '');
/* export de l'étude affichée : le zip, capté au crochet __VT_SAVE, en base 64 (comme facade.js) */
const exporter = p => p.evaluate(async () => {
  const T = window.__VT, S0 = window.__VT_SAVE; let blob = null;
  window.__VT_SAVE = async b => { blob = b; return true; };
  try { await T.exportEtude(); } finally { window.__VT_SAVE = S0; }
  if (!blob) return null;
  const u = new Uint8Array(await blob.arrayBuffer()); let s = '';
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, Array.from(u.subarray(i, i + 0x8000)));
  return btoa(s);
});
/* sauvegarde refaite : un dossier de plus par forme f de doc.bareme, copie du premier dossier et de son plan, qui porte bareme = f */
const refaire = (p, b64, formes) => p.evaluate(async ([b64, formes]) => {
  const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  const z = await window.JSZip.loadAsync(u), nj = Object.keys(z.files).find(n => /_sauvegarde\/vede-terrain-sauvegarde\.json$/.test(n)), js = JSON.parse(await z.file(nj).async('string'));
  const v0 = js.visites[0], pl0 = (js.plans || []).find(x => x.visiteId === v0.id), cp = x => JSON.parse(JSON.stringify(x));
  if (!pl0) return null;
  formes.forEach((f, k) => { const id = 'visite-bareme-' + k; js.visites.push(Object.assign(cp(v0), {id, numero: String(k + 2)})); js.plans.push(Object.assign(cp(pl0), {visiteId: id, bareme: f})); });
  z.file(nj, JSON.stringify(js));
  const b = await z.generateAsync({type: 'uint8array'}); let t = '';
  for (let i = 0; i < b.length; i += 0x8000) t += String.fromCharCode.apply(null, Array.from(b.subarray(i, i + 0x8000)));
  return btoa(t);
}, [b64, formes]);
/* sauvegarde restaurée, « Remplacer l'étude ? » confirmé ; rend le résultat de restoreZip */
const remplacer = async (p, b64) => {
  await p.evaluate(b64 => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    window.__m206 = window.__VT.restoreZip(new Blob([u], {type: 'application/zip'})); }, b64);
  await p.waitForFunction(() => [...document.querySelectorAll('#modal-root .modal .m-title')].some(t => t.textContent === 'Remplacer l\'étude ?'), null, {timeout: 10000});
  await C.pause(p, 400); await p.click('#modal-root .danger-solid');
  const ok = await p.evaluate(() => window.__m206); await C.pause(p, 800);
  return ok;
};
async function pageC(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);

    /* 7 : Réglages, croquis activé : replis, cadenas des règles imposées, règles de rejet à trois puces (m208), réserves d'origine de la liste rapide */
    await reglagesBar(p);
    const r7 = await p.evaluate(() => {
      const M = document.getElementById('nat-manu'), G = document.getElementById('nat-regles'), rows = q => [...document.querySelectorAll('[data-bar^="' + q + '|"]')];
      const nb = r => r.querySelectorAll('[data-act="bar-nat"]').length, cle = r => r.dataset.bar.replace(/^[a-z]+\|/, '');
      return {resumes: M.querySelector('summary').textContent + ' | ' + G.querySelector('summary').textContent, regles: rows('regles').length,
        imposees: rows('regles').filter(r => !nb(r) && !!r.querySelector('.nat-lock svg') && /Règle imposée/.test(r.textContent)).map(cle).sort().join(','),
        deux: rows('regles').filter(r => nb(r) === 2 && !r.querySelector('[data-v="reserve"]')).map(cle).sort().join(','),
        trois: rows('regles').filter(r => nb(r) === 3).map(cle).sort().join(','),
        manu: rows('manu').length + ' lignes, ' + rows('manu').filter(r => nb(r) === 3).length + ' à trois puces',
        reserves: rows('manu').filter(r => r.querySelector('[data-v="reserve"][aria-pressed="true"]')).map(cle).join(','),
        h: Math.min(...[...document.querySelectorAll('[data-act="bar-nat"]')].map(b => Math.round(b.getBoundingClientRect().height)))};
    });
    R.ok(r7.resumes === 'Liste rapide du croquis | Règles du croquis' && r7.regles === 21 && r7.imposees === 'by-pass,dep-nv,ep-fosse-douteuse,ep-puits,eu-puits,fosse-douteuse,tampon'
      && r7.deux === '' && r7.trois === 'acces,boite-col,cunette,ep-eu,ep-fosse,eu-ep,eu-exu,eu-garg,eu-inf,eu-milieu,eu-sol,fosse,sansboite,sanstampon'
      && r7.manu === '18 lignes, 18 à trois puces' && r7.reserves === 'reg|obstrué ou encombré:EP,tr|racines:EP' && r7.h >= 44,
      'C7 Réglages, croquis activé : replis « Liste rapide du croquis » (18 lignes) et « Règles du croquis » (21) ; cadenas « Règle imposée » sans puce ; règles de rejet '
      + 'à trois puces, « Réserve » comprise (m208) ; réserves d\'origine de la liste rapide ; puces de 44 px (' + JS(r7) + ')');
    /* C7b (reprise) : liste rapide, bande EP et mention « (ouvrage EP) » sur chaque ligne propre aux ouvrages EP, famille « Ouvrages EP »
       comprise ; ni l'une ni l'autre ailleurs. Avant : les deux lignes de cette famille avaient la bande EU, sans mention */
    const r7b = await p.evaluate(() => [...document.querySelectorAll('[data-bar^="manu|"]')].map(r => ({r, ep: r.classList.contains('ep'), m: /\(ouvrage EP\)/.test(r.querySelector('.bo').textContent)}))
      .filter(x => x.ep || x.m).map(x => x.r.dataset.bar.slice(5) + (x.ep ? ' ep' : ' eu') + (x.m ? ' (ouvrage EP)' : '')).join(', '));
    R.ok(r7b === 'reg|obstrué ou encombré:EP ep (ouvrage EP), tr|racines:EP ep (ouvrage EP), ep|té de visite cassé ep (ouvrage EP), ep|rejet en pied de façade ep (ouvrage EP)',
      'C7b liste rapide : bande EP et « (ouvrage EP) » sur les lignes des ouvrages EP, famille « Ouvrages EP » comprise ; bande EU ailleurs (' + r7b + ')');
    await barNat(p, 'regles', 'cunette', 'reserve'); await barNat(p, 'manu', OE, 'reserve'); await barNat(p, 'regles', 'eu-ep', 'arbitrer');
    const m1 = await metaBar(p), l1 = [await ligneBar(p, 'regles', 'cunette'), await ligneBar(p, 'manu', OE), await ligneBar(p, 'regles', 'eu-ep')].join(' / ');
    await barNat(p, 'regles', 'eu-ep', 'nc'); const m2 = await metaBar(p), l2 = await ligneBar(p, 'regles', 'eu-ep');
    /* gardes du geste, appelé sans puce : règle imposée, ligne, table ou nature inconnue : rien d'écrit */
    const m3 = await p.evaluate(async () => { const T = window.__VT;
      for (const d of [{q: 'regles', k: 'eu-puits', v: 'reserve'}, {q: 'regles', k: 'tampon', v: 'arbitrer'}, {q: 'manu', k: 'reg|inconnue', v: 'reserve'},
        {q: 'biblio', k: 'cunette', v: 'nc'}, {q: 'regles', k: 'cunette', v: 'aucune'}]) await T.ACTIONS['bar-nat']({dataset: d, closest: () => null});
      const r = await T.DB.get('meta', 'anomBareme'); return r ? JSON.stringify(r.v) : 'absente'; });
    /* m208 : la réserve d'une règle de rejet s'écrit ; revenue à l'origine, elle est retirée */
    await barNat(p, 'regles', 'eu-ep', 'reserve'); const m4 = await metaBar(p), l4 = await ligneBar(p, 'regles', 'eu-ep');
    await barNat(p, 'regles', 'eu-ep', 'nc'); const m5 = await metaBar(p);
    R.ok(m1 === '{"regles":{"cunette":"reserve","eu-ep":"arbitrer"},"manu":{"' + OE + '":"reserve"}}' && l1 === 'nc reserve* arbitrer modifiée / nc reserve* arbitrer modifiée / nc reserve arbitrer* modifiée'
      && m2 === '{"regles":{"cunette":"reserve"},"manu":{"' + OE + '":"reserve"}}' && l2 === 'nc* reserve arbitrer' && m3 === m2
      && m4 === '{"regles":{"cunette":"reserve","eu-ep":"reserve"},"manu":{"' + OE + '":"reserve"}}' && l4 === 'nc reserve* arbitrer modifiée' && m5 === m2,
      'C7 puce touchée : écart seul gardé (meta anomBareme), ligne « modifiée » ; retour à l\'origine : écart retiré ; geste sur une règle imposée, '
      + 'une ligne inconnue : rien d\'écrit ; réserve d\'une règle de rejet écrite, puis retirée (m208) (' + JS({m1, l1, m2, l2, m3, m4, l4, m5}) + ')');
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: false}); }); await C.pause(p, 400); const rd = await replis(p);
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: true}); }); await C.pause(p, 400); const ra = await replis(p);
    const rm = await p.evaluate(async () => { const T = window.__VT, M = Object.getOwnPropertyDescriptor(window, 'VCroquis');
      Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true});
      try { await T.render(); return ['nat-types', 'nat-manu', 'nat-regles'].map(id => id + (document.getElementById(id) ? '' : ' absent')).join(', '); }
      finally { if (M) Object.defineProperty(window, 'VCroquis', M); else delete window.VCroquis; await T.render(); } });
    R.ok(rd === 'nat-types, nat-manu absent, nat-regles absent' && ra === 'nat-types, nat-manu, nat-regles' && rm === rd,
      'C7 replis du croquis absents, croquis désactivé ou module absent ; « Anomalies types » reste (' + JS({rd, ra, rm}) + ')');

    /* 6 : nouveau croquis : doc.bareme, copie complète du barème de la tablette, posée à sa création */
    await aller(p, ''); await C.ouvrirCroquis(p);
    const b6 = await p.evaluate(() => JSON.stringify(window.__vcEd.doc().bareme || null));
    const att6 = await p.evaluate(OE => { const B = window.VCroquis.BAREME, o = {v: 1, regles: {}, manu: {}};
      B.regles.forEach(g => { if (!g.verrou) o.regles[g.cle] = g.cle === 'cunette' ? 'reserve' : g.origine; });
      B.manu.forEach(l => { o.manu[l.cle] = l.cle === OE ? 'reserve' : l.origine; }); return JSON.stringify(o); }, OE);
    const d6 = JSON.parse(b6) || {}, g6 = d6.regles || {}, u6 = d6.manu || {};
    const r6 = {regles: Object.keys(g6).length, manu: Object.keys(u6).length, cunette: g6.cunette, 'eu-ep': g6['eu-ep'], sansboite: g6.sansboite, autres: u6[OE],
      ep: u6['reg|obstrué ou encombré:EP'], verrous: ['eu-puits', 'ep-puits', 'dep-nv', 'tampon', 'by-pass', 'fosse-douteuse'].filter(k => k in g6).join(',')};
    R.ok(b6 === att6 && JS(r6) === JS({regles: 14, manu: 18, cunette: 'reserve', 'eu-ep': 'nc', sansboite: 'arbitrer', autres: 'reserve', ep: 'reserve', verrous: ''}),
      'C6 nouveau croquis : doc.bareme = barème complet de la tablette (14 règles réglables, 18 lignes ; cunette et « obstrué ou encombré » des autres réseaux réglés '
      + 'en réserve ; aucune règle imposée) (' + JS(r6) + (b6 === att6 ? '' : ' ; doc.bareme ' + b6) + ')');
    /* WC, regard sans cunette, boîte EU ; puis « obstrué ou encombré » posé sur le regard par la liste rapide du panneau (réseau EU : ligne
       « autres réseaux », réglée en réserve) */
    const Pv = (id, t, x, y, q) => C.P(id, t, x, y, Object.assign({meth: ['eau'], visitable: 'oui', cote: 'avant', tampon: 'fonte'}, q || {}));
    const ws = Pv('s', 'wc', 0, 8), rr = Pv('R', 'regard', 0, 4, {cunette: 'non'}), bb = Pv('B', 'boite', 0, 0, {res: 'EU'}), I = C.index([ws, rr, bb]);
    await C.injecter(p, {el: [ws, rr, bb, C.L('L1', 'tr', ['s', 'R'], I), C.L('L2', 'tr', ['R', 'B'], I)]});
    await p.evaluate(() => window.__vcEd.selectionner('R')); await C.pause(p, 250);
    const k1 = await p.$(PAN + ' button[data-a="anomAjout"]'); if (k1){ await k1.click(); await C.pause(p, 250); }
    const k2 = await p.$(PAN + ' button[data-a="anomLib"][data-i="1"]'); if (k2){ await k2.click(); await C.pause(p, 500); }
    const m6 = await p.evaluate(() => JSON.stringify((window.__vcEd.doc().anomManu || []).map(m => ({objId: m.objId, reseau: m.reseau, obs: m.obs, nc: m.nc, st: m.st, natBareme: m.natBareme}))));
    await p.waitForFunction(() => window.__VT.S.anoms.filter(a => a.croquis).length >= 2, null, {timeout: 8000}).catch(() => {});
    const s6 = await sigPlan(p, ''), n6 = await natDossier(p);
    await C.fermerCroquis(p);
    R.ok(m6 === JS([{objId: 'R', reseau: 'EU', obs: 'Regard : obstrué ou encombré', nc: false, st: 'retenue', natBareme: true}]) && s6.sig === 'cunette:R:bar:retenue,manu:R:bar:retenue | reserves'
      && s6.origine === 'cunette:NC:retenue,manu:R:bar:retenue | non_conformes' && n6 === 'cunette:false:reserve, manu:false:reserve',
      'C6 cunette réglée en réserve : réserve au croquis (natBareme) et au dossier ; « obstrué ou encombré » posé sur un regard EU : réserve (nc false, natBareme), au croquis '
      + 'et au dossier ; sans doc.bareme, la cunette serait NC (' + JS({m6, s6, n6}) + ')');
    /* Réglages changés ensuite : le croquis rouvert garde son barème */
    await reglagesBar(p); await barNat(p, 'regles', 'cunette', 'nc'); await barNat(p, 'regles', 'sansboite', 'nc'); const m6b = await metaBar(p);
    await aller(p, ''); await C.ouvrirCroquis(p, {dejaCommence: true});
    const b6b = await p.evaluate(() => JSON.stringify(window.__vcEd.doc().bareme || null)), s6b = await sigPlan(p, '');
    await C.fermerCroquis(p); const n6b = await natDossier(p);
    R.ok(m6b === '{"regles":{"sansboite":"nc"},"manu":{"' + OE + '":"reserve"}}' && b6b === b6 && s6b.sig === s6.sig && n6b === n6,
      'C6 Réglages changés ensuite (cunette d\'origine, boîte manquante NC), croquis rouvert : doc.bareme inchangé, mêmes anomalies au croquis et au dossier ('
      + JS({m6b, bareme: b6b === b6 ? 'inchangé' : b6b, s6b: s6b.sig, n6b}) + ')');

    /* 8 : sauvegarde de l'étude restaurée (« Remplacer ») ; elle porte trois dossiers de plus, copies du premier, dont le plan a doc.bareme en
       tableau, en chaîne ou à valeurs inconnues */
    const vid = await p.evaluate(() => window.__VT.S.visites[0].id), pdf0 = await C.relevePdf(p, {plan: true}), s8 = await sigPlan(p, vid), n8 = await natDossier(p, vid);
    const INC = {v: 1, regles: {cunette: 'peut-être', 'eu-ep': 'aucune', sansboite: 7}, manu: {[OE]: 'zz'}};
    const z0 = await exporter(p), z1 = z0 ? await refaire(p, z0, [[], 'nc', INC]) : null;
    if (!R.ok(!!z1, 'C8 étude exportée, sauvegarde refaite avec trois dossiers de plus')) return;
    const ok8 = await remplacer(p, z1);
    await p.waitForFunction(() => window.__VT.S.visites.length === 4, null, {timeout: 10000}).catch(() => {});
    const i0 = await p.evaluate(vid => window.__VT.S.visites.findIndex(v => v.id === vid), vid), pdf1 = i0 >= 0 ? await C.relevePdf(p, {plan: true, i: i0}) : [];
    const s8b = await sigPlan(p, vid), n8b = await natDossier(p, vid), ecart = C.premierEcart(pdf1, pdf0);
    const sT = await sigPlan(p, 'visite-bareme-0'), sC = await sigPlan(p, 'visite-bareme-1'), sI = await sigPlan(p, 'visite-bareme-2');
    R.ok(ok8 === true && s8.bareme === 'object' && s8b.bareme === 'object' && s8b.b === s8.b && s8b.sig === s8.sig && n8b === n8 && pdf0.length > 0 && !ecart,
      'C8 sauvegarde restaurée : doc.bareme revient tel quel, mêmes anomalies au croquis et au dossier, même plan PDF (' + JS({ok8, s8b: s8b.sig, n8b, appels: pdf0.length})
      + (ecart ? ' ; ' + ecart : '') + ')');
    R.ok(sT.bareme === 'absent' && sC.bareme === 'absent' && sI.bareme === 'object' && sI.b === JS(INC) && sT.sig === s8.origine && sC.sig === s8.origine && sI.sig === s8.origine
      && /^cunette:NC:retenue,.* \| non_conformes$/.test(sI.sig),
      'C8 doc.bareme en tableau ou en chaîne : retiré ; à valeurs inconnues : gardé, lu comme l\'origine (cunette NC, « Non conformes ») (' + JS({sT, sC, sI}) + ')');

    /* « Revenir au barème d'origine » : écarts effacés ; un croquis déjà commencé garde son barème */
    await aller(p, '#/reglages'); await p.waitForSelector('[data-act="nat-origine"]');
    await p.click('[data-act="nat-origine"]'); await C.pause(p, 300); const fo = await fenetre(p); await bouton(p, 'Revenir');
    const m9 = await metaBar(p), s9 = await sigPlan(p, vid);
    R.ok(m9 === 'absente' && s9.b === s8.b && /la liste rapide et les règles du croquis reprennent leur nature d'origine/.test(fo),
      'C10 « Revenir au barème d\'origine » : écarts de la liste rapide et des règles effacés ; le croquis déjà commencé garde son barème (' + JS({m9, fo}) + ')');
  } finally { R.ok(!A.erreurs.length, 'C : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

(async () => {
  try { await pageA(); } catch (e){ R.ok(false, 'pageA : exception : ' + (e && e.message || e)); }
  try { await pageB(); } catch (e){ R.ok(false, 'pageB : exception : ' + (e && e.message || e)); }
  try { await pageC(); } catch (e){ R.ok(false, 'pageC : exception : ' + (e && e.message || e)); }
  R.fin();
})();
