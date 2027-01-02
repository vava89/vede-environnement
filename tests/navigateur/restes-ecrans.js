// Dossier, constat et exports : petits restes de la relecture d'ensemble (m261 ; défauts et décisions B1 à D3 de sa section,
// .claude/conception-mineurs.md), dans Chromium, sur des données fictives. Parties, lançables seules par --partie=… :
//   voisins    D2 : « Dossier suivant » et « Dossier précédent » à la même place sur chaque dossier, numéros longs et courts, à 390, 800,
//              960 et 1 280 px ; au premier et au dernier dossier, la place du voisin absent est gardée, grisée, sans lien ; six touchers.
//   recherche  C4 : œ et oe, æ et ae dans les deux sens, dans la liste des dossiers et dans les anomalies types.
//   types      C3 : catégorie « Automatique, d'après le libellé » d'une anomalie type, recalculée quand on la modifie ; choisie à la main, elle reste.
//   photos     C2 : une photo en cours d'enregistrement est attendue par les fiches PDF, le classeur, le CSV et la fiche d'un dossier ;
//              rien de plus sans photo en cours ; un enregistrement refusé ne bloque rien.
//   tableau    B1 : étude importée avant m250 dont deux colonnes portent le même nom : « Mettre à jour » les retrouve.
//   repetition B2 : une localisation qui répète l'installation du texte (« WC de l'étage descellé. », « WC ») ne range plus l'anomalie sur deux lignes ;
//              dans le doute (« Les deux WC », « WC et WC 2 », mot de plus), les deux lignes, comme avant.
//   clavier    D3 : après Entrée ou la barre d'espace, le focus revient au même bouton du constat ; au doigt et à la souris, rien ne change.
//   frappe     C1 : 300 ms après la dernière touche, l'écran du constat est celui d'un affichage complet, champ par champ ; une case touchée par
//              son libellé pendant l'attente prend l'état voulu ; l'appareil tourné ne laisse pas de vide au bas de la page.
//   liste      m263 (D1, D4 de sa section), écran large : chaque dossier évalué une fois par affichage de la liste de gauche, filtre et recherche
//              compris ; pendant la frappe au constat ou à la fiche contact, aucun voisin évalué, sauf après une autre écriture en base, et la
//              liste reste celle d'un affichage complet : photo du voisin refusée, enregistrée ou introuvable, réglage changé, second
//              affichage ; la frappe de la fiche contact la met à jour, champ, curseur, défilement et recherche gardés, sans remplacer une
//              ligne ni rien bouger sous un appui. Seule, sur 3cb8f41 (avant m263) : 13/26 ; après : 26/26.
// usage : node tests/navigateur/restes-ecrans.js [-v] [--partie=voisins,types…] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('restes-ecrans');
const CHOIX = (process.argv.find(a => /^--partie=/.test(a)) || '').slice(9).split(',').filter(Boolean);
const J = JSON.stringify, dort = ms => new Promise(f => setTimeout(f, Math.max(0, ms)));
const egal = (nom, vu, att) => R.ok(J(vu) === J(att), nom + (J(vu) === J(att) ? '' : ' : ' + J(vu) + ' au lieu de ' + J(att)));
async function cas(nom, fn){ try { await fn(); } catch (e){ R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0]); } }

/* Étude fictive « e1 » écrite dans la base : dossiers v0, v1… (o.v : champs de chacun), anomalies a0, a1… (o.a : [dossier, champs]), o.e :
   champs de l'étude ; relue au prochain affichage */
const semer = (p, o) => p.evaluate(async o => {
  const T = window.__VT, t = '2026-12-10T08:00:00.000Z';
  await T.DB.put('etudes', Object.assign({id: 'e1', nom: 'Étude fictive', createdAt: t, updatedAt: t, lastExportAt: null, fiche: {}, source: null}, o.e));
  await T.DB.putMany('visites', o.v.map((x, i) => Object.assign({id: 'v' + i, etudeId: 'e1', ordre: i, numero: String(i + 1), adresse: (12 + 2 * i) + ' rue Fictive', commune: '99000 Ville-Exemple', nom: 'Nom Fictif', tel: '', mail: '', domicile: '', domVille: '',
    rdv: '', refCad: '', demande: '', typeProp: '', nbLog: '', excel: [], statut: 'a_visiter', dateVisite: '', aucuneAnomalie: false, obsEP: '', obsEU: '', observations: '', createdAt: t, updatedAt: t}, x)));
  await T.DB.putMany('anomalies', (o.a || []).map(([vi, x], i) => Object.assign({id: 'a' + i, etudeId: 'e1', visiteId: 'v' + vi, reseau: 'EU', observation: 'Observation fictive ' + i, preconisation: 'Travaux fictifs ' + i, localisation: '', photos: [], photoNonRequise: true,
    brouillon: false, createdAt: '2026-12-10T08:' + String(i).padStart(2, '0') + ':00.000Z', updatedAt: t}, x)));
  T.S.etude = null;
}, o);
const E = '#/e/e1', V = n => E + '/v/v' + n;
/* écran h affiché par l'application, fenêtres d'avant fermées */
const aller = (p, h) => p.evaluate(async h => {
  const T = window.__VT, att = ms => new Promise(f => setTimeout(f, ms));
  for (let k = 0; k < 20 && document.querySelector('#modal-root .modal-back'); k++){ document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape'})); await att(60); }
  T.S.shownHash = ''; const a = document.createElement('a'); a.href = h; document.body.appendChild(a); a.click(); a.remove();
  for (let k = 0; k < 200 && T.S.shownHash !== h; k++) await att(25);
  if (T.S.shownHash !== h) throw new Error('écran ' + h + ' non affiché (' + T.S.shownHash + ')');
  await att(60);
}, h);

/* ---------- voisins : D2 ---------- */
const NUMEROS = ['1', '2', '14', '15', '100', '1024', '2026-0117', 'A-12 bis', '12/3-4', '16', 'LOT-2026-000123', '19', '20'];
const ADRESSES = ['12 rue Fictive', '3 allée des Tilleuls Fictifs, bâtiment B, escalier 2, porte gauche au fond du couloir', '5 rue Fictive', '', '7 bis impasse du Très Long Nom de Rue Fictive', '9 rue'];
async function voisins(l, h){
  const N = await C.ouvrir({viewport: {width: l, height: h}, fuseau: 'Europe/Paris'}), p = N.p, T = 'voisins ' + l + ' px, ';
  try {
    await semer(p, {v: NUMEROS.map((n, i) => ({numero: n, adresse: ADRESSES[i % ADRESSES.length]}))});
    /* les deux places de la barre, celle d'un voisin absent comprise */
    const vus = [];
    for (let i = 0; i < NUMEROS.length; i++){ await aller(p, V(i)); vus.push(await p.evaluate(() => { const a = [...document.querySelectorAll('nav.pn > *')], q = document.querySelector('#dp') || document.querySelector('#main');
      const r = e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round); };
      return {places: a.map(r), noms: a.map(e => e.getAttribute('aria-label')), liens: a.map(e => e.getAttribute('href')), large: q.scrollWidth <= q.clientWidth, dehors: a.some(e => { const b = r(e), k = q.getBoundingClientRect(); return b[0] < k.left || b[2] > k.right + 1; }),
        texte: a.map(e => e.textContent), graisse: a.map(e => getComputedStyle(e.querySelector('b') || e).fontWeight === getComputedStyle(e).fontWeight), couvre: a.length === 2 && r(a[0])[2] > r(a[1])[0], titre: Math.round(document.querySelector('.vtitle').getBoundingClientRect().width)}; })); }
    const places = [...new Set(vus.map(x => J(x.places)))];
    R.ok(places.length === 1 && vus[0].places.length === 2, T + '« précédent » et « suivant » à la même place sur les ' + NUMEROS.length + ' dossiers' + (places.length === 1 ? '' : ' : ' + places.length + ' places, ' + places.slice(0, 4).join(' ')));
    R.ok(vus.every(x => x.large && !x.dehors && !x.couvre), T + 'les deux boutons entiers à l\'écran, l\'un à côté de l\'autre');
    const place = Math.max(...vus.map(x => x.titre)); R.ok(place >= 340, T + 'une adresse longue garde au moins 340 px de large (' + place + ')');
    egal(T + 'au milieu, deux liens nommés, le numéro sans gras de plus', [vus[2].noms, vus[2].liens, vus[2].texte, vus[2].graisse], [['Dossier précédent, 2', 'Dossier suivant, 15'], [V(1), V(3)], ['2', '15'], [true, true]]);
    const n = NUMEROS.length - 1; egal(T + 'au premier et au dernier dossier, un seul lien', [vus[0].noms.filter(Boolean), vus[n].noms.filter(Boolean), vus[0].liens.filter(Boolean), vus[n].liens.filter(Boolean)], [['Dossier suivant, 2'], ['Dossier précédent, 19'], [V(1)], [V(n - 1)]]);
    /* six touchers au même endroit, à 0,9 s, depuis l'avant-dernier, puis depuis le deuxième : jamais en arrière */
    const suite = async (i, nom) => { await aller(p, V(i)); const b = await p.locator('nav.pn a[aria-label^="Dossier ' + nom + '"]').boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2, o = [];
      for (let k = 0; k < 6; k++){ await p.mouse.click(x, y); await dort(900); o.push(await p.evaluate(() => window.__VT.S.visites.find(v => v.id === window.__VT.S.route.vid).numero)); } return o; };
    if (l !== 960){
      egal(T + 'six touchers sur « suivant »', await suite(n - 2, 'suivant'), ['19', '20', '20', '20', '20', '20']);
      egal(T + 'six touchers sur « précédent »', await suite(2, 'précédent'), ['2', '1', '1', '1', '1', '1']);
    }
    if (l === 800){
      /* le voisin absent : ni lien, ni commande, ni élément annoncé ; grisé */
      const absent = async i => { await aller(p, V(i)); return p.evaluate(() => { const e = [...document.querySelectorAll('nav.pn > *')].find(x => !x.getAttribute('href')); return e ? [e.tagName, e.tabIndex, e.getAttribute('aria-hidden'), +getComputedStyle(e).opacity < .6, !!e.closest('a,button,[data-act]')] : null; }); };
      egal(T + 'voisin absent, au premier et au dernier dossier : ni lien, ni bouton, ni arrêt de la touche Tab, caché au lecteur d\'écran, grisé', [await absent(0), await absent(n)], Array(2).fill(['SPAN', -1, 'true', true, false]));
      egal(T + 'liens annoncés au dernier dossier', await p.getByRole('navigation', {name: 'Dossiers voisins'}).getByRole('link').evaluateAll(x => x.map(e => e.getAttribute('aria-label'))), ['Dossier précédent, 19']);
      /* le cas relevé : seize dossiers aux numéros courts, depuis le treizième */
      const refaire = async v => { await aller(p, '#/'); await p.evaluate(async () => { await window.__VT.deleteEtudeData('e1'); window.__VT.S.etude = null; }); await semer(p, {v}); };
      await refaire(Array(16).fill({})); egal(T + 'seize dossiers, six touchers sur « suivant » depuis le 13', await suite(12, 'suivant'), ['14', '15', '16', '16', '16', '16']);
      /* étude d'un seul dossier : pas de barre */
      await refaire([{}]); await aller(p, V(0));
      egal(T + 'étude d\'un seul dossier : ni barre ni place vide', await p.evaluate(() => [document.querySelectorAll('nav.pn').length, document.querySelectorAll('.vhead > *').length, document.querySelector('.bignum').textContent]), [0, 1, '1']);
    }
    egal(T + 'aucune erreur de la page', N.erreurs, []);
  } finally { await N.fermer(); }
}

/* une page pour une partie (800 × 1 280 px, ou l × h), erreurs de la page contrôlées */
const page = (nom, fn, l, h) => async () => { const N = await C.ouvrir({viewport: {width: l || 800, height: h || 1280}, fuseau: 'Europe/Paris'}); try { await fn(N.p); egal(nom + ', aucune erreur de la page', N.erreurs.filter(e => !/place insuffisante/.test(e)), []); } finally { await N.fermer(); } };

/* ---------- recherche : C4 ---------- */
async function recherche(p){
  const A = ['12 allée des Œillets Fictifs', '14 rue du Sacré-Cœur Fictif', '16 RUE DU SACRE COEUR FICTIF', '18 rue Lætitia Fictive', '20 rue LAETITIA FICTIVE', '22 rue Fictive', '24 rue du Poète Fictif'];
  await semer(p, {v: A.map(adresse => ({adresse, commune: '', nom: ''})), a: [[0, {brouillon: true, observation: '', preconisation: ''}]]}); await aller(p, E);
  const cherche = async q => { await p.fill('#q', q); return p.evaluate(() => [...document.querySelectorAll('#vlist .vnum')].map(e => e.textContent).join(' ')); };
  for (const [l, att] of [[['oeillets', 'œillets', 'OEILLETS', 'ŒILLETS', 'Œillet', 'oeil'], '1'], [['coeur', 'cœur', 'COEUR', 'CŒUR', 'sacré cœur', 'Sacré-Coeur', 'sacre coeur'], '2 3'], [['laetitia', 'lætitia', 'LAETITIA', 'LÆTITIA'], '4 5'],
    [['fictif', 'FICTIF'], '1 2 3 7'], [['22 rue'], '6'], [['poete', 'poète', 'poe'], '7'], [['poele'], ''], [['oe', 'œ'], '1 2 3 7']]){
    const vus = []; for (const q of l) vus.push(await cherche(q)); egal('recherche, liste des dossiers : ' + l.map(q => '« ' + q + ' »').join(', '), vus, l.map(() => att)); }
  await p.fill('#q', '');
  /* anomalies types : même recherche, dans le libellé, la préconisation et le nom de la catégorie */
  await p.evaluate(async () => { const T = window.__VT, t = '2026-12-10T08:00:00.000Z', l = await T.DB.all('biblio'); await T.DB.delMany('biblio', l.map(x => x.id));
    await T.DB.putMany('biblio', [['Œillet fictif du tampon cassé', 'Remplacer l’œillet fictif'], ['COEUR FICTIF de la grille bouché', 'Curage fictif'], ['Cæcum fictif sur le réseau d\'essai', 'Travaux fictifs'], ['Descente fictive cassée', 'Reprise fictive']]
      .map((x, i) => ({id: 't' + i, reseau: 'EU', observation: x[0], preconisation: x[1], categorie: ['regard', 'grille', 'canal', 'descente'][i], usage: 0, createdAt: t, updatedAt: t}))); });
  await aller(p, V(0) + '/a/a0'); await p.click('[data-act="pick-type"]'); await p.waitForSelector('#m-q');
  const type = async q => { await p.fill('#m-q', q); return p.evaluate(() => [...document.querySelectorAll('#m-list [data-m="pick"]')].map(e => e.dataset.id).join(' ')); };
  for (const [l, att] of [[['oeillet', 'œillet', 'ŒILLET', 'OEILLET', 'l\'oeillet', 'l’œillet'], 't0'], [['coeur', 'cœur', 'Cœur fictif'], 't1'], [['caecum', 'cæcum'], 't2'], [['descente fictive', 'reprise', 'DESCENTE'], 't3'], [['d’essai', 'd\'essai'], 't2'], [['néant'], '']]){
    const vus = []; for (const q of l) vus.push(await type(q)); egal('recherche, anomalies types : ' + l.map(q => '« ' + q + ' »').join(', '), vus, l.map(() => att)); }
  await p.fill('#m-q', ''); egal('recherche, anomalies types : champ vidé, toutes', await p.evaluate(() => document.querySelectorAll('#m-list [data-m="pick"]').length), 4);
}

/* ---------- types : C3 ---------- */
async function types(p){
  await semer(p, {v: [{}], a: [[0, {observation: 'Regard fictif sans cunette', preconisation: 'Reprise fictive', categorie: 'regard'}]]});
  const vider = () => p.evaluate(async () => { const T = window.__VT; await T.DB.delMany('biblio', (await T.DB.all('biblio')).map(x => x.id)); });
  const lire = () => p.evaluate(async () => (await window.__VT.DB.all('biblio')).map(x => [x.observation, x.categorie]));
  const poser = x => p.evaluate(async x => { const t = '2026-12-10T08:00:00.000Z'; await window.__VT.DB.put('biblio', Object.assign({id: 't0', reseau: 'EU', preconisation: 'Reprise fictive', usage: 0, createdAt: t, updatedAt: t}, x)); }, x);
  /* fenêtre du type : la catégorie qu'elle montre à l'ouverture ; puis o.cat, o.obs, o.net ; « Enregistrer » ou « Annuler » */
  const fenetre = async (sel, o) => { await aller(p, '#/bibliotheque'); await dort(500); await p.click(sel); await p.waitForSelector('#m-cat'); await dort(500); const vue = await p.evaluate(() => document.querySelector('#m-cat').value);
    if (o.net) await p.click('#modal-root [data-m="net"][data-v="' + o.net + '"]'); if ('cat' in o) await p.selectOption('#m-cat', o.cat); if ('obs' in o) await p.fill('#m-obs', o.obs);
    await p.click('#modal-root .m-foot .btn:has-text("' + (o.fin || 'Enregistrer') + '")'); await p.waitForSelector('#m-cat', {state: 'detached'}); await dort(120); return vue; };
  const NEUF = '[data-act="biblio-new"][data-net="EU"]', MODIF = '[data-act="biblio-edit"]';
  /* le cas relevé : créé « Automatique », puis changé de libellé */
  await vider(); await fenetre(NEUF, {obs: 'Regard fictif sans cunette'}); egal('types, créé « Automatique » : rangé d\'après le libellé', await lire(), [['Regard fictif sans cunette', 'regard']]);
  egal('types, rouvert : « Automatique » est montrée', await fenetre(MODIF, {obs: 'Descente fictive cassée'}), ''); egal('types, libellé changé : catégorie recalculée', await lire(), [['Descente fictive cassée', 'descente']]);
  egal('types, rouvert encore : « Automatique »', await fenetre(MODIF, {}), ''); egal('types, enregistré sans rien changer : même catégorie', await lire(), [['Descente fictive cassée', 'descente']]);
  /* choisie à la main : elle reste (m250, D5) */
  egal('types, « Automatique » avant le choix', await fenetre(MODIF, {cat: 'drainage'}), ''); egal('types, catégorie choisie à la main : rangée', await lire(), [['Descente fictive cassée', 'drainage']]);
  egal('types, choisie à la main : montrée', await fenetre(MODIF, {obs: 'Grille fictive bouchée'}), 'drainage'); egal('types, choisie à la main : gardée quand le libellé change', await lire(), [['Grille fictive bouchée', 'drainage']]);
  /* rendue à « Automatique », puis « Annuler » */
  await fenetre(MODIF, {cat: ''}); egal('types, « Automatique » rechoisie : recalculée', await lire(), [['Grille fictive bouchée', 'grille']]);
  await fenetre(MODIF, {obs: 'Regard fictif sans cunette', fin: 'Annuler'}); egal('types, « Annuler » : rien ne change', await lire(), [['Grille fictive bouchée', 'grille']]);
  /* types d'avant : sans catégorie ; « autre » d'origine ; réseau changé */
  await vider(); await poser({observation: 'Siphon fictif cassé'}); egal('types, type ancien sans catégorie : « Automatique »', await fenetre(MODIF, {obs: 'Tampon fictif cassé et regard fictif'}), '');
  egal('types, type ancien : catégorie du nouveau libellé', await lire(), [['Tampon fictif cassé et regard fictif', await p.evaluate(() => window.__VT.autoCat('EU', 'Tampon fictif cassé et regard fictif'))]]);
  await vider(); await poser({observation: 'Constat fictif sans mot connu', categorie: 'autre'}); egal('types, « Autre » venue du libellé : « Automatique »', await fenetre(MODIF, {obs: 'Drain fictif colmaté'}), ''); egal('types, « Autre » venue du libellé : recalculée', await lire(), [['Drain fictif colmaté', 'drainage']]);
  await vider(); await poser({observation: 'Évacuation fictive vers le réseau EP', categorie: 'inversion'}); await fenetre(MODIF, {net: 'EP'}); egal('types, réseau changé : catégorie du nouveau réseau', await lire(), [['Évacuation fictive vers le réseau EP', await p.evaluate(() => window.__VT.autoCat('EP', 'Évacuation fictive vers le réseau EP'))]]);
  await vider(); const EU = 'Évacuation fictive vers le réseau EU', [ep, eu] = await p.evaluate(x => ['EP', 'EU'].map(r => window.__VT.autoCat(r, x)), EU); await poser({reseau: 'EP', observation: EU, categorie: ep});
  egal('types, type du réseau EP : « Automatique » se juge avec son réseau', [await fenetre(MODIF, {fin: 'Annuler'}), ep !== eu], ['', true]);
  egal('types, l\'anomalie déjà posée ne change pas', await p.evaluate(async () => { const a = await window.__VT.DB.get('anomalies', 'a0'); return [a.observation, a.categorie, a.updatedAt]; }), ['Regard fictif sans cunette', 'regard', '2026-12-10T08:00:00.000Z']);
}

/* ---------- photos : C2 ---------- */
/* image fictive tirée d'un canevas ; dans la page : « __tenir » garde ouvert le traitement de l'image choisie jusqu'à « __lacher » ; « __refus » :
   la base refuse la photo ; fichiers enregistrés, images et textes de chaque PDF, textes des fenêtres montrées, messages */
const photosCrochet = p => p.evaluate(() => {
  const tb = HTMLCanvasElement.prototype.toBlob, J0 = window.jspdf.jsPDF, put = window.__VT.DB.put, file = []; window.__sorties = []; window.__pdf = []; window.__fen = []; window.__msg = [];
  HTMLCanvasElement.prototype.toBlob = function(){ const f = () => tb.apply(this, arguments); if (window.__tenir) file.push(f); else f(); };
  window.__lacher = () => { window.__tenir = false; file.splice(0).forEach(f => f()); }; window.__enAttente = () => file.length;
  window.__VT.DB.put = function(st){ return st === 'photos' && window.__refus ? Promise.reject(new Error('place insuffisante')) : put.apply(this, arguments); };
  const W = function(){ const d = new J0(...arguments), o = {img: 0, pages: 1}; let vu = false; [['addImage', () => { o.img++; }], ['addPage', () => { o.pages++; }], ['output', () => { if (!vu){ vu = true; window.__pdf.push(o); } }]]
    .forEach(([n, f]) => { const g = d[n]; d[n] = function(){ f(); return g.apply(d, arguments); }; }); return d; }; W.API = J0.API; window.jspdf.jsPDF = W;
  window.__VT_SAVE = async (b, n) => { window.__sorties.push([n, new Uint8Array(await b.arrayBuffer())]); return true; };
  const r = document.getElementById('modal-root'), t = document.getElementById('toast');
  new MutationObserver(() => r.querySelectorAll('.modal').forEach(m => { const x = m.querySelector('.m-title').textContent + ' : ' + ((m.querySelector('[data-b="t"]') || {}).textContent || ''); if (window.__fen.indexOf(x) < 0) window.__fen.push(x); })).observe(r, {childList: true, characterData: true, subtree: true});
  new MutationObserver(() => { if (t.textContent) window.__msg.push(t.textContent); }).observe(t, {childList: true, characterData: true, subtree: true});
});
async function photos(p){
  await photosCrochet(p);
  const FINIT = 'Préparation de l\'export : Une photo finit de s\'enregistrer…';
  const b64 = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 90; c.height = 60; const g = c.getContext('2d'); g.fillStyle = '#48a'; g.fillRect(0, 0, 90, 60); return c.toDataURL('image/png').split(',')[1]; });
  const image = {name: 'image-fictive.png', mimeType: 'image/png', buffer: Buffer.from(b64, 'base64')};
  const neuf = async () => { await dort(1000); await aller(p, '#/'); await p.evaluate(async () => { window.__tenir = window.__refus = false; await window.__VT.deleteEtudeData('e1'); window.__VT.S.etude = null; });
    await semer(p, {v: [{statut: 'visitee', dateVisite: '2026-12-10'}], a: [[0, {photoNonRequise: false}]]}); };
  /* photo choisie par le vrai bouton (l'anomalie ou la façade), dont le traitement est tenu si « tenir » */
  const choisir = async (facade, tenir) => { await aller(p, V(0) + (facade ? '' : '/a/a0')); await dort(480); await p.evaluate(x => { window.__tenir = x; window.__msg.length = 0; }, tenir);
    const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('[data-act="' + (facade ? 'facade-gal' : 'photo-gal') + '"]')]); await fc.setFiles([image]);
    if (tenir) await p.waitForFunction(() => window.__enAttente() > 0); else await p.waitForFunction(() => window.__msg.some(m => /^Photo (ajoutée|de la façade enregistrée)/.test(m))); };
  const remise = () => p.evaluate(() => { window.__fen.length = window.__sorties.length = window.__pdf.length = window.__msg.length = 0; });
  const SORTIES = {
    'fiches PDF avec photos en annexe': {menu: 'pdf', fenetre: true}, 'fiches PDF sans annexe (façade)': {menu: 'pdf', fenetre: true, facade: true}, 'tableau Excel': {menu: 'xlsx'}, 'CSV': {menu: 'csv'}, 'étude complète': {menu: 'export'}, 'fiche d\'un dossier (façade)': {fiche: true, facade: true}
  };
  const demander = async o => {
    if (o.fiche){ await aller(p, V(0) + '/fiche'); await dort(480); await p.click('[data-act="dl-fiche"]'); return; }
    await aller(p, E); await dort(480); await p.click('[data-act="etude-menu"]'); await p.waitForSelector('#modal-root [data-m="ch"]'); await dort(480); await p.click('#modal-root [data-m="ch"][data-v="' + o.menu + '"]'); };
  const choix = async o => { if (!o.fenetre) return; await p.waitForSelector('#modal-root #m-ph'); await dort(480); if (!o.facade) await p.check('#m-ph'); await p.check('#modal-root input[name="pf"][value="un"]'); await p.click('#modal-root .btn.primary'); };
  /* ce que porte la sortie : images du PDF, nom de la photo dans le tableau ou le ZIP, nombre du CSV */
  const porte = o => p.evaluate(async o => { const [nom, u] = window.__sorties[0], X = window.XLSX, tab = u => { const w = X.read(u, {type: 'array'}); return w.SheetNames.map(n => J(X.utils.sheet_to_json(w.Sheets[n], {header: 1, defval: ''}))).join(' '); }, J = JSON.stringify, photo = s => (s.match(/1_A1_\d\.\w+/g) || []).length > 0;
    if (/\.pdf$/.test(nom)) return window.__pdf[0].img; if (/\.csv$/.test(nom)){ const l = new TextDecoder().decode(u).split('\r\n').map(x => x.split(';')); return +l[1][l[0].indexOf('Photos')]; } if (/\.xlsx$/.test(nom)) return photo(tab(u)); const z = await window.JSZip.loadAsync(u); return Object.keys(z.files).some(n => /_A1_1\.\w+$/.test(n)); }, o);
  const fini = async () => { await p.waitForFunction(() => window.__sorties.length, null, {timeout: 30000}); await dort(150); };
  for (const nom in SORTIES) await cas('photos, ' + nom, async () => { const o = SORTIES[nom], T = 'photos, ' + nom + ' : ';
    /* témoin : la photo est enregistrée avant ; aucune fenêtre d'attente */
    await neuf(); await choisir(o.facade, false); await remise(); await demander(o); await choix(o); await fini(); const plein = await porte(o), fen = await p.evaluate(() => window.__fen.filter(x => /finit/.test(x)));
    egal(T + 'témoin, photo déjà enregistrée : pas d\'attente', [fen, !!plein], [[], true]);
    await neuf(); await remise(); await demander(o); await choix(o); await fini(); const vide = await porte(o); R.ok(J(vide) !== J(plein), T + 'témoin, sans photo : ' + J(vide) + ', avec : ' + J(plein));
    /* photo en cours : la fenêtre le dit, rien ne sort ; la photo finie, la sortie la porte */
    await neuf(); await choisir(o.facade, true); await remise(); await demander(o); await dort(900);
    egal(T + 'photo en cours : attendue, et l\'écran le dit', await p.evaluate(() => [window.__fen.filter(x => /finit/.test(x)), window.__sorties.length, !!document.querySelector('#modal-root #m-ph')]), [[FINIT], 0, false]);
    /* fenêtre de choix déjà là, sans attente (avant m261) : on y répond d'abord */
    const avant = await p.evaluate(() => !!document.querySelector('#modal-root #m-ph')); if (avant){ await choix(o); await dort(1500); } await p.evaluate(() => window.__lacher()); if (!avant) await choix(o); await fini(); egal(T + 'la photo y est', await porte(o), plein); egal(T + 'fenêtre d\'attente refermée', await p.evaluate(() => document.querySelectorAll('#modal-root .modal-back').length), 0);
    /* enregistrement refusé pendant l'attente : la sortie se fait, sans elle */
    await neuf(); await choisir(o.facade, true); await remise(); await demander(o); await dort(500); await p.evaluate(() => { window.__refus = true; window.__lacher(); }); await choix(o); await fini(); egal(T + 'enregistrement refusé : la sortie se fait sans elle', await porte(o), vide);
  });
  /* constat PDF : il ne porte aucune photo, rien n'est attendu */
  await cas('photos, constat PDF', async () => { await neuf(); await choisir(true, true); await remise(); await aller(p, V(0) + '/constat'); await dort(480); await p.click('[data-act="dl-constat"]'); await fini();
    const L = [await p.evaluate(() => [window.__fen.filter(x => /finit/.test(x)).length, window.__enAttente(), window.__pdf[0].img])]; await p.evaluate(() => window.__lacher()); await p.waitForFunction(() => window.__msg.some(m => /façade enregistrée/.test(m)));
    await dort(1000); await remise(); await p.click('[data-act="dl-constat"]'); await fini(); L.push(await p.evaluate(() => window.__pdf[0].img)); egal('photos, constat PDF : aucune attente, et il ne porte pas la photo, avant comme après', [L[0].slice(0, 2), L[0][2] === L[1]], [[0, 1], true]); });
}

/* ---------- tableau : B1 ---------- */
/* étude importée par une version d'avant m250 : ses colonnes de même nom s'appelaient deux fois « Remarque (2) » ; l'export et un nouveau tableau
   les nomment « Remarque (2) » et « Remarque (2) (2) » */
async function tableau(p){
  const BASE = ['N° de dossier', 'Adresse', 'Commune', 'Nom'], fixe = i => [String(i + 1), (12 + 2 * i) + ' rue Fictive', '99000 Ville-Exemple', 'Nom Fictif'];
  /* noms : ceux de l'étude ; vals(i, j) : valeur de la colonne j du dossier i ; champs : champs de chaque dossier ; carte : champs pris dans ces colonnes */
  const etude = async (noms, vals, carte, champs) => { await aller(p, '#/'); await p.evaluate(async () => { await window.__VT.deleteEtudeData('e1'); window.__VT.S.etude = null; window.__VT.S.imp = null; });
    const H = BASE.concat(noms), map = Object.assign({numero: 0, adr1: 1, adr2: -1, commune: 2, nom: 3, tel: -1, mail: -1, dom1: -1, dom2: -1, domVille: -1, rdv: -1, refSec: -1, refCad: -1, demande: -1, typeProp: -1, nbLog: -1}, carte);
    await semer(p, {v: [0, 1, 2].map(i => Object.assign({excel: H.map((h, j) => [h, j < 4 ? fixe(i)[j] : vals(i, j - 4)])}, champs ? champs(i) : {})), e: {source: {fileName: 'essai.xlsx', sheet: 'Feuil1', headerRow: 0, headers: H, map, importedAt: '2026-12-10T08:00:00.000Z'}}}); await aller(p, E); };
  /* tableau de l'export (feuille des dossiers) tel qu'un tableur le lit */
  const exporter = () => p.evaluate(() => { const T = window.__VT, w = window.XLSX.read(T.recapXlsx(T.S.etude, T.S.visites, T.S.anoms, new Map()), {type: 'array'}); return window.XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames.find(n => J(w.Sheets[n]).indexOf('Tableau : ') >= 0)], {header: 1, defval: ''}); function J(x){ return JSON.stringify(x); } });
  const colonnes = L => L[0].filter(h => /^Tableau : /.test(h)).map(h => h.slice(10)).filter(h => BASE.indexOf(h) < 0), de = (L, i, nom) => L[i + 1][L[0].indexOf('Tableau : ' + nom)];
  /* « Mettre à jour » avec ces lignes, champs de « carte » pris ailleurs ; rend le texte de l'aperçu */
  const maj = async (L, carte) => { await aller(p, E + '/maj'); const vu = await p.evaluate(async ([L, carte]) => { const T = window.__VT, w = window.XLSX.utils.book_new(); window.XLSX.utils.book_append_sheet(w, window.XLSX.utils.aoa_to_sheet(L.map(l => l.map(c => c === '#N/A' ? {t: 'e', v: 42, w: '#N/A'} : c))), 'Feuil1');
      T.startImport('nouveau.xlsx', window.XLSX.write(w, {type: 'array', bookType: 'xlsx'}), 'update'); Object.assign(T.S.imp.map, carte); await T.render(); const t = document.querySelector('#main .page').textContent; await T.applyUpdate(); return t; }, [L, carte || {}]);
    await p.waitForFunction(h => window.__VT.S.shownHash === h, E); await dort(100); return vu; };
  const base = () => p.evaluate(async () => { const T = window.__VT, l = (await T.DB.byIndex('visites', 'etudeId', 'e1')).sort((a, b) => a.ordre - b.ordre), e = await T.DB.get('etudes', 'e1'); return {v: l.map(v => v.excel.slice(4).map(x => x[1])), t: l.map(v => v.updatedAt > '2026-12-11'), tel: l.map(v => v.tel), H: e.source.headers.slice(4)}; });
  const DEUX = ['Remarque', 'Remarque (2)', 'Remarque (2)'], VUS = ['Remarque', 'Remarque (2)', 'Remarque (2) (2)'], val = (i, j) => ['une', 'deux', 'trois'][j] + ' fictive ' + (i + 1), tout = i => [0, 1, 2].map(j => val(i, j));
  await cas('tableau, export corrigé au bureau', async () => {
    await etude(DEUX, val); let L = await exporter(); egal('tableau, export : trois noms différents', [colonnes(L), de(L, 0, 'Remarque (2) (2)')], [VUS, 'trois fictive 1']);
    await maj(L); let b = await base(); egal('tableau, témoin, export redonné tel quel : aucun dossier réécrit', [b.v, b.t], [[tout(0), tout(1), tout(2)], [false, false, false]]);
    L[1][L[0].indexOf('Tableau : Remarque (2) (2)')] = 'corrigée au bureau'; await maj(L); b = await base();
    egal('tableau, case de la troisième colonne corrigée : au dossier, à sa place, et lui seul', [b.v, b.t], [[['une fictive 1', 'deux fictive 1', 'corrigée au bureau'], tout(1), tout(2)], [true, false, false]]);
    L = await exporter(); egal('tableau, export suivant : la correction, dans la même colonne', [colonnes(L), [0, 1, 2].map(i => VUS.map(n => de(L, i, n)))], [VUS, [['une fictive 1', 'deux fictive 1', 'corrigée au bureau'], tout(1), tout(2)]]);
    L[2][L[0].indexOf('Tableau : Remarque (2)')] = 'deuxième corrigée'; await maj(L); L = await exporter(); egal('tableau, correction de la deuxième colonne', [colonnes(L), VUS.map(n => de(L, 1, n))], [VUS, ['une fictive 2', 'deuxième corrigée', 'trois fictive 2']]);
  });
  await cas('tableau, colonne ajoutée au bureau', async () => {
    await etude(DEUX, val); let L = await exporter(); L.forEach((l, i) => l.push(['Avis fictif', 'avis 1', '', ''][i])); await maj(L); const b = await base(); L = await exporter();
    egal('tableau, colonne ajoutée : elle seule', [colonnes(L), b.H.length, de(L, 0, 'Avis fictif'), VUS.map(n => de(L, 0, n))], [VUS.concat('Avis fictif'), 4, 'avis 1', tout(0)]);
  });
  await cas('tableau, nouveau tableau de la commune', async () => {
    await etude(DEUX, val); await maj([BASE.concat(['Remarque', 'Remarque', 'Remarque (2)'])].concat([0, 1, 2].map(i => fixe(i).concat(['nouvelle ' + (i + 1), val(i, 1), i ? val(i, 2) : '#N/A'])))); const b = await base(), L = await exporter();
    egal('tableau, case en erreur de la troisième colonne : la valeur d\'avant est gardée', [b.v, colonnes(L)], [[['nouvelle 1', 'deux fictive 1', 'trois fictive 1'], ['nouvelle 2', 'deux fictive 2', 'trois fictive 2'], ['nouvelle 3', 'deux fictive 3', 'trois fictive 3']], VUS]);
  });
  await cas('tableau, colonne prise pour un champ', async () => {
    const T3 = ['Téléphone', 'Téléphone (2)', 'Téléphone (2)'], tel = (i, j) => '06 39 98 0' + j + ' 0' + (i + 1);
    await etude(T3, tel, {tel: 6}, i => ({tel: tel(i, 2)})); const vu = await maj([BASE.concat(['Téléphone', 'Téléphone', 'Téléphone (2)'])].concat([0, 1, 2].map(i => fixe(i).concat([0, 1, 2].map(j => tel(i, j)))))); const b = await base();
    egal('tableau, champ pris dans la troisième colonne : elle est retrouvée, sans avis', [b.tel, /à la place/.test(vu)], [[0, 1, 2].map(i => tel(i, 2)), false]);
    /* la troisième colonne n'est plus dans le tableau : une autre est prise, et l'aperçu le dit */
    await etude(T3, tel, {tel: 6}, i => ({tel: tel(i, 2)})); const dit = await maj([BASE.concat(['Téléphone', 'Téléphone'])].concat([0, 1, 2].map(i => fixe(i).concat([0, 1].map(j => tel(i, j))))));
    egal('tableau, troisième colonne absente du nouveau tableau : l\'aperçu dit laquelle est prise à sa place', (dit.match(/« [^»]*» est pris à la place de « [^»]* », absent de ce tableau\./) || [''])[0], '« Téléphone » est pris à la place de « Téléphone (2) (2) », absent de ce tableau.');
    /* l'opérateur ôte la colonne du champ (« Aucune ») : le téléphone est gardé, et la colonne retenue comme celle qui le donnait */
    await etude(T3, tel, {tel: 6}, i => ({tel: tel(i, 2)})); await maj([BASE.concat(['Téléphone', 'Téléphone', 'Téléphone (2)'])].concat([0, 1, 2].map(i => fixe(i).concat([0, 1, 2].map(j => tel(i, j))))), {tel: -1});
    egal('tableau, troisième colonne ôtée du champ : téléphone gardé, colonne retenue', await p.evaluate(async () => { const v = await window.__VT.DB.get('visites', 'v0'); return [v.tel, v.excel[6]]; }), ['06 39 98 02 01', ['Téléphone (2) (2)', '06 39 98 02 01', 'tel']]);
  });
  await cas('tableau, témoin de noms distincts', async () => {
    const N = ['Remarque', 'Avis', 'Étage']; await etude(N, val); let L = await exporter(); L[1][L[0].indexOf('Tableau : Étage')] = 'corrigée au bureau'; await maj(L); const b = await base(); L = await exporter();
    egal('tableau, témoin, noms distincts : comme avant', [b.v[0], b.t, colonnes(L), b.H], [['une fictive 1', 'deux fictive 1', 'corrigée au bureau'], [true, false, false], N, N]);
  });
}

/* ---------- repetition : B2 ---------- */
/* WC, lave-linge, évier, salle de bain, cuisine et grilles comptés, et une ligne ajoutée à la main (r1) : lignes où constatEval range l'anomalie. [ligne ajoutée, observation,
   localisation, lignes attendues, lignes d'avant m240 et m261, seules lignes du formulaire comptées] ; sans cinquième terme, témoin : rien ne change */
async function repetition(p){
  const W = 'WC à l\'étage', L = [
    [W, 'WC de l\'étage descellé.', 'WC', 'r1', 'wc+r1'], [W, 'WC descellé à l\'étage.', 'WC', 'r1', 'wc+r1'], [W, 'WC descellé.', 'Étage, WC', 'r1', 'wc+r1'], [W, 'WC descellé.', 'WC, étage', 'r1', 'wc+r1'],
    ['Évier à la cave', 'Évier de la cave bouché', 'Évier', 'r1', 'evier+r1'], ['Salle de bain à l\'étage', 'Salle de bain de l\'étage sur EP', 'Salle de bain', 'r1', 'sdb+r1'], ['WC 2', 'WC 2 descellé', 'WC', 'r1', 'wc+r1'],
    /* témoins : aucun lieu, un autre lieu, deux lieux, plusieurs lieux, une autre installation, localisation vide, texte déjà rangé, texte en tête de phrase */
    ['WC à la cave', 'WC descellé à la cave', 'Extérieur, WC', 'wc+r1'], ['Salle de bain du RDC', 'SDB RDC raccordée EP', 'Salle de bain', 'r1'],
    [W, 'WC descellé', 'WC', 'wc'], [W, 'WC descellé', 'WC du RDC', 'wc'], [W, 'WC de l\'étage descellé.', 'WC du RDC', 'wc+r1'], [W, 'WC descellé', 'WC RDC, WC étage', 'wc+r1'], [W, 'WC descellé', 'Étage et RDC, WC', 'wc+r1'],
    [W, 'WC raccordés au réseau EP', 'Tous les étages', 'wc+r1'], ['Évier à l\'étage', 'Évier de l\'étage bouché', 'WC', 'wc+r1'], [W, 'WC de l\'étage descellé.', '', 'r1'], [W, 'RDC : évier bouché. Étage : WC descellé.', 'WC', 'evier+r1', 'wc+evier'],
    ['Grille 2', 'Grille 2 bouchée', 'Grille', 'r1', 'grilles+r1'], [W, 'WC de l\'étage descellé.', 'WC', 'r1', 'wc+r1', 'wc'],
    /* témoins : deux installations du même genre, celle du formulaire et la ligne ajoutée ; aucune des deux lignes n'est perdue. La localisation les énumère, */
    ['WC 2', 'WC bouchés', 'WC et WC 2', 'wc+r1'], ['WC 2', 'WC fuyards', 'WC et WC 2', 'wc+r1'], [W, 'WC raccordés au réseau EP', 'WC, WC de l\'étage', 'wc+r1'], ['Évier 2', 'Éviers bouchés', 'Évier et évier 2', 'evier+r1'], ['Grille 2', 'Grilles bouchées', 'Grille et Grille 2', 'grilles+r1'],
    [W, 'WC et évier sur EP', 'WC, évier étage', 'wc+evier+r1'], [W, 'WC descellé', 'WC, évier étage', 'wc+evier+r1'], [W, 'WC descellé', 'WC, évier étage', 'wc+r1', , 'wc'], [W, 'WC descellé', 'WC et étage', 'wc+r1'], [W, 'WC descellé', 'WC + étage', 'wc+r1'], [W, 'WC descellé', 'WC, étage compris', 'wc+r1'],
    /* le texte les énumère, */
    [W, 'WC bouché. WC à l\'étage descellé.', 'WC, étage', 'wc+r1'], [W, 'WC et à l\'étage bouchés', 'WC, étage', 'wc+r1'], [W, 'WC sur EP surtout à l\'étage', 'WC, étage', 'wc+r1'], ['WC et salle de bain à l\'étage', 'WC, salle de bain bouchés', 'WC, étage', 'wc+r1'],
    /* ou les dit d'un seul mot ; et ce qui part de l'une */
    [W, 'Les deux WC bouchés', 'WC, étage', 'wc+r1'], [W, 'Tous les WC bouchés', 'WC, étage', 'wc+r1'], [W, '2 WC sur EP', 'Étage, WC', 'wc+r1'], ['Lavabo à l\'étage', 'Lavabos bouchés', 'Lavabo, étage', 'evier+r1'], ['Lave-linge à la cave', 'Les lave-linges sont raccordés sur EP', 'Lave-linge, cave', 'lavelinge+r1'],
    ['Lave-linge à la cave', 'Machines à laver raccordées sur EP', 'Lave-linge, cave', 'lavelinge+r1'], [W, 'WCs bouchés', 'WC, étage', 'wc+r1'], ['Lave-linge à la cave', 'Lave-linge de la cave bouché', 'Lave-linge', 'r1', 'lavelinge+r1'],
    /* un état pour chacune, la seconde dite par son seul lieu ; deux états d'une seule */
    [W, 'WC bouché, étage descellé', 'WC, étage', 'wc+r1'], [W, 'WC bouché. Étage sur EP.', 'Étage, WC', 'wc+r1'], [W, 'WC non raccordé, étage sur EP', 'WC, étage', 'wc+r1'], [W, 'WC de l\'étage descellé, bouché', 'WC', 'r1', 'wc+r1'],
    [W, 'WC de l\'étage bouché aussi', 'WC', 'wc+r1'], ['WC à la cave', 'Évacuation du WC percée à la cave', 'WC', 'wc+r1']];
  await constat(p); const lies = (l, mots) => p.evaluate(([[aj, obs, loc, , , seules], mots]) => { const T = window.__VT, v = Object.assign({}, T.S.visites[0], {constat: null}), c = v.constat = T.constatEval(v, []).c, g = /^Grille/.test(aj) ? 'EP' : 'EU';
    c.rows.forEach(x => { x.nb = ''; if ((seules || 'wc lavelinge evier sdb cuisine grilles').split(' ').includes(x.id)){ x.nb = '1'; x.raccord = x.groupe + '_D'; } }); c.rows.push({id: 'r1', groupe: g, label: aj, std: false, nb: '1', raccord: g + '_D', conforme: '', methodes: []});
    if (mots){ c.signeLe = '2026-12-10T08:00:00.000Z'; c.fige = {mep: 3, mots, conf: {}}; }
    return T.constatEval(v, [{id: 'a0', etudeId: 'e1', visiteId: 'v0', reseau: g, observation: obs, localisation: loc, installation: '', categorie: 'autre'}]).rows.filter(x => x.anoms.length).map(x => x.r.id).join('+') || 'aucune'; }, [l, mots]);
  for (const [nom, mots, k] of [['constat non signé', 0, 3], ['constat signé avec la marque 5', 5, 3], ['constat signé avec la marque 4 (v1.7.9) : la règle d\'avant', 4, 4]]){
    const vu = []; for (const l of L) vu.push(await lies(l, mots)); const faux = L.map((l, i) => [l[1] + ' » / « ' + l[2], vu[i], l[k] || l[3]]).filter(x => x[1] !== x[2]);
    R.ok(!faux.length, 'répétition, ' + nom + ', ' + L.length + ' textes' + faux.map(x => ' ; « ' + x[0] + ' » : ' + x[1] + ' au lieu de ' + x[2]).join('')); }
}

/* ---------- constat fictif, pour clavier et frappe ---------- */
/* étude remise à neuf, constat du dossier 0 commencé et affiché : réseau départemental, un WC sur le réseau EU ; o.l : champs d'autres lignes {id : {…}} ;
   o.c : champs du constat ; o.a : anomalies ; o.v : champs du dossier ; o.n : nombre de dossiers ; o.vierge : aucun constat commencé */
async function constat(p, o){
  o = o || {}; await aller(p, '#/'); await p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); await T.deleteEtudeData('e1'); T.S.etude = null; });
  await semer(p, {v: Array.from({length: o.n || 1}, (x, i) => i ? {} : Object.assign({statut: 'visitee', dateVisite: '2026-12-10', aucuneAnomalie: !(o.a || []).length}, o.v)), a: o.a});
  await aller(p, V(0) + '/constat');
  if (!o.vierge) await p.evaluate(async ([l, champs]) => {
    const T = window.__VT, v = T.S.visites.find(x => x.id === 'v0'), c = v.constat = T.constatEval(v, []).c; Object.assign(c, {reseau: 'departemental'}, champs);
    (l.plus || []).forEach(r => c.rows.push(Object.assign({groupe: 'EU', std: false, nb: '', raccord: '', conforme: '', methodes: []}, r))); delete l.plus;
    Object.keys(l).forEach(k => Object.assign(c.rows.find(r => r.id === k), l[k])); await T.DB.put('visites', v); await T.render();
  }, [Object.assign({wc: {nb: '1', raccord: 'EU_D', methodes: ['visuel']}}, o.l), o.c || {}]);
  await dort(250);
}
const donnee = (p, f) => p.evaluate(f => new Function('c', 'v', 'return ' + f)(window.__VT.S.visites.find(x => x.id === 'v0').constat, window.__VT.S.visites.find(x => x.id === 'v0')), f);
const SIG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

/* ---------- clavier : D3 ---------- */
/* ce qui a le focus : 'rien', ou la commande (balise et data-), avec son rang parmi ses pareilles s'il n'est pas le premier */
const actif = p => p.evaluate(() => { const a = document.activeElement, nom = x => [x.tagName.toLowerCase()].concat(Object.keys(x.dataset).map(k => x.dataset[k])).join(' '); if (!a || a === document.body) return 'rien';
  const n = [...document.querySelectorAll('#app ' + a.tagName)].filter(x => nom(x) === nom(a)).indexOf(a); return (a.closest('#modal-root') ? 'fenêtre, ' + a.textContent : nom(a)) + (n > 0 ? ' n° ' + (n + 1) : ''); });
const haut = p => p.evaluate(() => (document.querySelector('#dp') || document.querySelector('#main')).scrollTop);
async function clavier(p){
  const t = async (k, ms) => { await p.keyboard.press(k); await dort(ms || 170); };
  const sur = async (s, n) => { await p.evaluate(([s, n]) => { const e = document.querySelectorAll(s)[n || 0]; e.scrollIntoView({block: 'center'}); e.focus(); if (document.activeElement !== e) throw new Error('focus refusé : ' + s); }, [s, n]); await dort(60); };
  const PLUS = '[data-act="c-nb"][data-row="wc"][data-d="1"]', nb = () => donnee(p, 'c.rows.find(r => r.id === "wc").nb');
  await cas('clavier, « + »', async () => {
    await constat(p, {a: [[0, {observation: 'WC raccordé au réseau EP'}]], c: {observations: 'Observation fictive'}, l: {plus: [{id: 'r1', label: 'Appareil fictif', nb: '1'}]}});
    await sur(PLUS); const h = await haut(p); for (let k = 0; k < 3; k++) await t('Enter');
    egal('clavier, Entrée trois fois sur « + » des WC : nombre, focus, défilement', [await nb(), await actif(p), await haut(p) === h], ['4', 'button c-nb wc 1', true]);
    await t('Tab'); const a = await actif(p); await t('Shift+Tab'); egal('clavier, puis Tab et Maj + Tab : la liste d\'à côté, et retour', [a, await actif(p)], ['select raccord wc', 'button c-nb wc 1']);
    await t('Tab'); await p.evaluate(() => window.__VT.render()); await dort(100); egal('clavier, Tab, puis écran redessiné de lui-même : le focus est à la commande atteinte', await actif(p), 'select raccord wc');
    /* page défilée à la molette, le bouton hors de l'écran */
    await sur(PLUS); await t('Enter'); await p.mouse.move(900, 400); await p.mouse.wheel(0, -4000); await dort(200); const loin = await haut(p); await t('Enter', 300);
    egal('clavier, page défilée loin du bouton, puis Entrée : le nombre change, la page ne bouge pas', [h - loin > 300, await nb(), await actif(p), await haut(p) === loin], [true, '6', 'button c-nb wc 1', true]);
  });
  await cas('clavier, commandes', async () => {
    const L = ['[data-act="c-nb"][data-row="wc"][data-d="-1"]', '[data-act="c-conf"][data-row="wc"][data-v="oui"]', '[data-act="c-meth"][data-row="wc"][data-m="eau"]', '[data-act="c-gmeth"][data-m="fumee"]', '[data-act="c-toggle"][data-k="epRecup.recup"]',
      '[data-act="c-set"][data-k="boite.coteEU"][data-v="intérieur"]', '[data-act="c-concl"][data-v="reserves"]', '[data-act="c-motif"][data-v="refus"]'], vus = [], att = [];
    for (const s of L) for (const k of ['Enter', 'Space']){ await sur(s); const nom = await actif(p); await t(k, 260); vus.push(await actif(p)); att.push(nom); }
    egal('clavier, Entrée et barre d\'espace : le focus reste sur chaque commande', vus, att);
    await sur('[data-cp="sepEU"]'); await t('Space'); const x = await donnee(p, 'c.precos.sepEU'); await t('Space');
    egal('clavier, case cochée puis décochée à la barre d\'espace', [x, await donnee(p, 'c.precos.sepEU'), await actif(p)], [true, false, 'input sepEU']);
  });
  await cas('clavier, fenêtre', async () => {
    await sur('[data-act="c-obs-fill"]'); await t('Enter', 300); const a = await actif(p); await p.evaluate(() => window.__VT.render()); await dort(100); const b = await actif(p); await t('Enter', 400);
    egal('clavier, fenêtre ouverte : elle garde son focus quand l\'écran est redessiné dessous ; fermée, il revient au bouton', [a, b, await actif(p), await donnee(p, 'c.observations')], ['fenêtre, Remplacer', 'fenêtre, Remplacer', 'button c-obs-fill', await p.evaluate(() => document.querySelector('[data-cf="observations"]').value)]);
    await sur('[data-act="c-delrow"]'); await t('Enter', 300); await t('Enter', 400); egal('clavier, bouton disparu avec sa ligne : aucun focus', [await actif(p), await donnee(p, 'c.rows.some(r => r.id === "r1")')], ['rien', false]);
    await sur('[data-act="etude-menu"]'); await t('Enter', 300); await p.evaluate(() => window.__VT.render()); await dort(100); const c = [await actif(p), await p.evaluate(() => document.querySelectorAll('#modal-root .modal').length)]; await t('Escape', 400);
    egal('clavier, fenêtre qui ne prend pas le focus, écran redessiné dessous : aucun focus derrière elle', c, ['rien', 1]);
  });
  await cas('clavier, témoins', async () => {
    await sur('[data-cr="nb"][data-row="wc"]'); await p.keyboard.type('7'); await p.evaluate(() => window.__VT.render()); await dort(100); egal('clavier, témoin : champ de saisie actif, écran redessiné : comme avant', await actif(p), 'rien');
    await sur('[data-cr="raccord"][data-row="wc"]'); await t('ArrowDown', 260); await t('ArrowDown', 260);
    egal('clavier, liste changée aux flèches, deux fois : le focus y reste', [await actif(p), await donnee(p, 'c.rows.find(r => r.id === "wc").raccord')], ['select raccord wc', 'EP_D']);
    /* au doigt et à la souris : ni focus ni défilement, même après un geste du clavier */
    const point = s => p.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({block: 'center'}); const r = e.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2}; }, s);
    const vus = []; await sur(PLUS); await t('Enter');
    for (const [s, f] of [[PLUS, q => p.touchscreen.tap(q.x, q.y)], [PLUS, q => p.mouse.click(q.x, q.y)], ['.check.pc input[data-cp="sepEP"] + span', q => p.touchscreen.tap(q.x, q.y)], ['.check.pc input[data-cp="sepEP"] + span', q => p.mouse.click(q.x, q.y)]]){
      const q = await point(s), h = await haut(p); await dort(500); await f(q); await dort(260); vus.push([await actif(p), await haut(p) === h]); }
    egal('clavier, témoin : doigt et souris, sur un bouton et sur l\'étiquette d\'une case', vus, Array(4).fill(['rien', true]));
    await sur('.btnrow.sec a.btn'); await t('Enter', 400); egal('clavier, témoin : nouvel écran : comme avant', [await actif(p), await p.evaluate(() => window.__VT.S.shownHash)], ['rien', V(0)]);
    await constat(p, {n: 2}); await sur('#lp a[href="' + V(1) + '"]'); await t('Enter', 400); egal('clavier, témoin : autre dossier ouvert depuis la liste de gauche : comme avant', [await actif(p), await p.evaluate(() => window.__VT.S.shownHash)], ['rien', V(1)]);
  });
  await cas('clavier, autres écrans', async () => {
    const vus = []; for (const [h, s, k] of [[V(0), '[data-act="statut"][data-v="a_revoir"]', 'Enter'], [V(0), '[data-act="filter"][data-v="avec"]', 'Enter'], ['#/reglages', '[data-act="nat-type"][data-v="reserve"]', 'Space'], ['#/reglages', '[data-act="bar-nat"][data-v="reserve"]', 'Enter']]){
      await aller(p, h); await p.evaluate(() => document.querySelectorAll('#app details').forEach(d => { d.open = true; })); await sur(s); const n = await actif(p); await t(k, 400); vus.push([s.split('"')[1], await actif(p) === n, await p.evaluate(s => document.activeElement === document.querySelector(s), s)]); }
    egal('clavier, dossier, liste, anomalies types et Réglages : de même', vus, ['statut', 'filter', 'nat-type', 'bar-nat'].map(a => [a, true, true]));
    await p.evaluate(() => { window.__VT.S.filter = 'toutes'; });
    /* étude sans dossier : trois boutons pareils (« Dossier », « Ajouter un dossier » à gauche et à droite) */
    await aller(p, '#/'); await p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); await T.deleteEtudeData('e1'); T.S.etude = null; }); await semer(p, {v: []}); await aller(p, E);
    await sur('[data-act="v-new"]', 2); await t('Enter', 300); await t('Escape', 300); await p.evaluate(() => window.__VT.render()); await dort(100); egal('clavier, trois boutons pareils : le focus revient au même', await actif(p), 'button v-new n° 3');
  });
}

/* ---------- frappe : C1 ---------- */
/* window.__plat : ce que montre l'application, à plat (balises, attributs, textes ; d'un champ, sa valeur montrée, ni son attribut « value » ni son texte
   d'origine) ; window.__ecart : premier écart avec un rendu complet, fait aussitôt ('' : aucun) ; window.__cmd : commandes et champs d'avant la frappe */
const outils = p => p.evaluate(() => {
  window.__plat = () => { const l = []; (function voir(e, n){
    if (e.nodeType === 3){ l.push(n + ' « ' + e.nodeValue + ' »'); return; } if (e.nodeType !== 1) return; const champ = /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName);
    l.push(n + ' ' + e.tagName + ' ' + [...e.attributes].filter(k => !(champ && /^(value|checked)$/.test(k.name)) && !(e.tagName === 'OPTION' && k.name === 'selected') && !(k.name === 'style' && e.classList.contains('page'))).map(k => k.name + '=' + (k.value.length > 300 ? k.value.length + ' signes' : k.value)).sort().join(' ') + (champ ? ' : ' + (e.type === 'checkbox' ? e.checked : e.value) : ''));
    if (e.tagName !== 'TEXTAREA') e.childNodes.forEach(c => voir(c, n + 1)); })(document.querySelector('#app'), 0); return l; };
  window.__ecart = async () => { const a = window.__plat(); await window.__VT.render(); await new Promise(f => setTimeout(f, 40)); const b = window.__plat(), i = a.findIndex((x, k) => x !== b[k]), k = i < 0 ? Math.min(a.length, b.length) : i;
    return a.length === b.length && i < 0 ? '' : [a[k], b[k]].map(x => String(x).trim().slice(0, 90)).join(' / '); };
  window.__garder = () => { window.__cmd = [...document.querySelectorAll('#app button,#app a,#app input,#app select,#app textarea')]; };
  window.__perdues = () => window.__cmd.filter(e => !e.isConnected).map(e => [e.tagName, e.dataset.act || e.dataset.cf || e.dataset.cr || e.dataset.vid || '', e.dataset.row || ''].join(' ').trim());
});
/* chaque champ de texte de l'écran : tapé, puis effacé. 300 ms après, l'écran est celui d'un rendu complet ; aucune commande n'a été remplacée ; le champ garde le focus
   et sa place. « Réserves » peut paraître ou disparaître avec la conclusion */
async function champs(p, nom){
  await outils(p); const l = await p.evaluate(() => [...document.querySelectorAll('#app [data-cf],#app [data-cr]')].filter(e => e.tagName !== 'SELECT' && !e.disabled).map(e => [e.dataset.cf || '', e.dataset.row || ''])), ec = [], pe = [], pl = [];
  for (const [cf, row] of l){ const s = cf ? '[data-cf="' + cf + '"]' : '[data-cr="nb"][data-row="' + row + '"]', qui = cf || 'nombre ' + row;
    if (!await p.$(s)) continue;
    for (const texte of [cf ? 'Autre Nom Fictif' : '3', '']){
      await p.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({block: 'center'}); e.focus(); e.select(); window.__garder(); window.__y = e.getBoundingClientRect().top; }, s);
      if (texte) await p.keyboard.type(texte); else await p.keyboard.press('Backspace'); await dort(400);
      const r = await p.evaluate(async s => { const e = document.querySelector(s), y = e.getBoundingClientRect().top, o = {pe: window.__perdues().filter(x => !/reserves/.test(x)), pl: document.activeElement === e && Math.abs(y - window.__y) < 1.5 ? '' : (document.activeElement === e ? 'bouge de ' + (y - window.__y).toFixed(1) : 'focus perdu')}; o.ec = await window.__ecart(); return o; }, s);
      const q = qui + (texte ? '' : ' effacé'); if (r.ec) ec.push(q + ' : ' + r.ec); if (r.pe.length) pe.push(q + ' : ' + r.pe.slice(0, 3)); if (r.pl) pl.push(q + ' : ' + r.pl); }
  }
  const dire = x => x.length ? ' : ' + x.length + ' sur ' + 2 * l.length + ' ; ' + x.slice(0, 3).join(' | ') : ''; R.ok(l.length > 12 && !ec.length, nom + ', ' + l.length + ' champs : l\'écran suit la frappe, comme un rendu complet' + dire(ec));
  R.ok(!pe.length, nom + ' : aucune commande remplacée' + dire(pe)); R.ok(!pl.length, nom + ' : le champ garde le focus et sa place' + dire(pl));
}
/* lignes d'un mauvais raccordement, sans nombre : un nombre tapé les rend non conformes */
const FAUX = {wc: {nb: '', raccord: 'EP_D'}, lavelinge: {raccord: 'EP_T'}, evier: {raccord: 'EP_D'}, sdb: {raccord: 'GARG'}, cuisine: {raccord: 'FOSSE'}, siphon: {raccord: 'MILIEU'}, gout_av: {raccord: 'EU_D'}, gout_ar: {raccord: 'EU_T'}, grilles: {raccord: 'PUITS'}, siphon_sol: {raccord: 'EU_D'}};
const ANOMS = [[0, {observation: 'WC descellé', localisation: 'RDC'}], [0, {reseau: 'EP', observation: 'Descente EP obstruée', nc: false}]];
/* réponse de l'évier, conclusion, préconisations cochées ; et ce que le PDF imprime de la conclusion et de la séparation */
const lu = p => p.evaluate(() => { const b = s => [...document.querySelectorAll(s + '[aria-pressed="true"]')].map(x => x.textContent.trim()).join('+'); return [b('[data-act="c-conf"][data-row="evier"]'), b('[data-act="c-concl"]'), [...document.querySelectorAll('[data-cp]')].filter(x => x.checked).map(x => x.dataset.cp).join('+')]; });
const imprime = async (p, re) => (await C.relevePdf(p)).filter(x => x[0] === 't').map(x => String(x[4]).replace(/\s+/g, ' ').trim()).filter(x => re.test(x));
const sel = async (p, s) => { await p.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({block: 'center'}); e.focus(); e.select(); }, s); };
async function frappeScenarios(p){
  await outils(p); const CONCL = /conformes|séparation/i;
  await cas('frappe, a', async () => {
    await constat(p, {l: {evier: {raccord: 'EP_D'}}}); const a = await lu(p); await sel(p, '[data-cr="nb"][data-row="evier"]'); await p.keyboard.type('1'); await dort(400);
    egal('frappe, a : évier sur le réseau EP, nombre tapé en dernier : réponse, conclusion et séparation à l\'écran', [a, await lu(p)], [['', 'Conformes', ''], ['Non', 'Non conformes', 'sepEU+raccEUsep']]);
    egal('frappe, a : le PDF imprime la même chose', await imprime(p, CONCL), ['non conformes', '* séparation']);
  });
  await cas('frappe, b', async () => {
    await p.keyboard.press('Backspace'); await dort(400); egal('frappe, b : nombre effacé : l\'écran et le PDF reviennent', [await lu(p), await imprime(p, CONCL)], [['', 'Conformes', ''], ['conformes']]);
    await p.keyboard.type('2 fois'); await dort(400); const tape = await p.evaluate(() => document.activeElement.value); await p.keyboard.press('Tab'); await dort(400);
    egal('frappe, « 2 fois » tapé dans « Nombre » : laissé tel quel pendant la frappe ; champ quitté, il montre le 2 gardé', [tape].concat(await p.evaluate(() => [document.querySelector('[data-cr="nb"][data-row="evier"]').value, document.activeElement.dataset.d])), ['2 fois', '2', '1']);
  });
  await cas('frappe, c', async () => {
    await constat(p); const phrase = () => p.evaluate(() => [document.querySelector('[data-cf="soussigne"]').value, ([...document.querySelectorAll('p.muted')].find(x => /^Champ vide/.test(x.textContent)) || {textContent: ''}).textContent]), P = 'Champ vide : « Nom Fictif » sera imprimé, d\'après la fiche contact.';
    const a = await phrase(); await sel(p, '[data-cf="soussigne"]'); await p.keyboard.type('Autre Nom Fictif'); await dort(400); const b = await phrase(), pdf = await imprime(p, /Nom Fictif/); await sel(p, '[data-cf="soussigne"]'); await p.keyboard.press('Backspace'); await dort(400);
    egal('frappe, c : « Je, soussigné » : la phrase du champ vide part quand un nom est tapé, et revient', [a, b, await phrase()], [['', P], ['Autre Nom Fictif', ''], ['', P]]); R.ok(pdf.some(x => /Autre Nom Fictif/.test(x)), 'frappe, c : le PDF imprime le nom tapé');
  });
  await cas('frappe, points à vérifier', async () => {
    /* « Constat complet » (un paragraphe) devient une liste, puis redevient un paragraphe, la phrase du champ vide restant dessous : rien d'autre n'est remplacé */
    await constat(p); await sel(p, '[data-cr="nb"][data-row="evier"]'); await p.evaluate(() => window.__garder()); const vu = async () => { await dort(400); return [await p.evaluate(() => [document.querySelector('#c-rappels').tagName, document.querySelectorAll('#c-rappels li').length, window.__perdues()]), await p.evaluate(() => window.__plat().filter(x => /Champ vide/.test(x)).length)]; };
    const a = await vu(); await p.keyboard.type('1'); const b = await vu(); await p.keyboard.press('Backspace'); const c = await vu();
    egal('frappe, points à vérifier : de « Constat complet » à une liste, et retour, aucune commande remplacée', [a, b, c, await p.evaluate(() => window.__ecart())], [[['P', 0, []], 1], [['DIV', 2, []], 1], [['P', 0, []], 1], '']);
  });
  await cas('frappe, curseur', async () => {
    await constat(p, {l: {evier: {raccord: 'EP_D'}}, c: {observations: 'Observation fictive du jour'}});
    const ou = async (s, i, f) => { await p.evaluate(([s, i]) => { const e = document.querySelector(s); e.focus(); e.setSelectionRange(i, i); }, [s, i]); await p.keyboard.type('X'); if (f) await p.evaluate(([s, f]) => document.querySelector(s).setSelectionRange(f[0], f[1]), [s, f]); await dort(400);
      return p.evaluate(s => { const e = document.querySelector(s); return [document.activeElement === e, e.selectionStart, e.selectionEnd, e.value]; }, s); };
    egal('frappe : curseur au milieu du texte, puis texte choisi juste après la frappe', [await ou('[data-cf="observations"]', 4), await ou('[data-cf="observations"]', 2, [3, 9])], [[true, 5, 5, 'ObseXrvation fictive du jour'], [true, 3, 9, 'ObXseXrvation fictive du jour']]);
    /* mise à jour au plus juste : un texte réécrit à l'identique serait relu par la synthèse vocale (zone « status ») ; le contenu du champ actif, où un accent peut être en attente, n'est pas touché */
    await p.evaluate(() => { const e = document.querySelector('[data-cf="observations"]'), n = window.__touches = [0, 0, 0]; e.style.height = '222px'; e.setSelectionRange(5, 5); setTimeout(() => new MutationObserver(l => l.forEach(m => { if (m.target.classList && m.target.classList.contains('page')) return; n[0]++;
      if (m.type === 'characterData' ? m.target.data === m.oldValue : m.type === 'attributes' && m.target.getAttribute(m.attributeName) === m.oldValue) n[1]++; if (e.contains(m.target) && m.type !== 'attributes') n[2]++; })).observe(document.querySelector('.page'), {subtree: true, childList: true, characterData: true, characterDataOldValue: true, attributes: true, attributeOldValue: true})); });
    await p.keyboard.type('Y'); await dort(400); await p.keyboard.press('Backspace'); await dort(400); await sel(p, '[data-cr="nb"][data-row="evier"]'); await p.keyboard.type('1'); await dort(400);
    egal('frappe : zone de texte agrandie à la main : elle garde sa taille', await p.evaluate(() => [document.querySelector('[data-cf="observations"]').style.height, document.querySelector('[data-cf="observations"]').value]), ['222px', 'ObXseXrvation fictive du jour']);
    egal('frappe : rien n\'est réécrit sans changer, le contenu du champ actif n\'est pas touché', await p.evaluate(() => [window.__touches[0] > 5].concat(window.__touches.slice(1))), [true, 0, 0]);
  });
  await cas('frappe, champ marqué', async () => {
    /* un correcteur ou un gestionnaire de mots de passe pose son attribut sur le champ où l'on entre : après une pause, c'est le même champ, et la suite de la frappe y va (m264) */
    await constat(p); await p.evaluate(() => { window.__marque = e => { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) e.target.setAttribute('data-ms-editor', 'true'); }; document.addEventListener('focusin', window.__marque, true); });
    const suite = async (s, mots) => { await sel(p, s); await p.evaluate(s => { document.querySelector(s).__meme = true; }, s); for (const m of mots){ await p.keyboard.type(m); await dort(400); }
      return p.evaluate(s => { const e = document.querySelector(s); return [e.value, !!e.__meme, document.activeElement === e]; }, s); };
    egal('frappe : champ marqué par une extension du navigateur, tapé en plusieurs fois : même champ, focus et texte gardés', [await suite('[data-cf="observations"]', ['Accès par', ' la cour,', ' chien fictif']), await suite('[data-cf="reseauRue"]', ['rue', ' Fictive']), await suite('[data-cr="nb"][data-row="evier"]', ['1', '2'])],
      [['Accès par la cour, chien fictif', true, true], ['rue Fictive', true, true], ['12', true, true]]);
    await p.evaluate(() => document.removeEventListener('focusin', window.__marque, true));
  });
  await cas('frappe, élément ajouté', async () => {
    /* la même extension pose aussi un élément à elle, avec ou sans classe, devant le champ, ou derrière : après une pause, c'est le même champ, les champs voisins gardent leur
       texte (m264) ; « ! » : sans data-, comme un bloc de l'écran ; « + » : avec un champ à elle ; btn : une classe de l'écran */
    for (const [ou, noms] of [['before', ['div', 'span', 'x-ajout', 'span.ext-fictive', 'div!', 'span.ext-fictive!', 'div.btn', 'div+']], ['after', ['div', 'span', 'x-ajout', 'span.ext-fictive']]]) for (const nom of noms){
      await constat(p, {c: {observations: 'Observation fictive', boite: {distEU: '3', distEP: '4', profEU: '5', profEP: '6'}}});
      await p.evaluate(([ou, nom]) => { window.__pose = e => { const t = e.target; if (!/^(INPUT|TEXTAREA)$/.test(t.tagName) || t.__pose) return; t.__pose = true; const [b, cl] = nom.replace(/[!+]/, '').split('.'), d = document.createElement(b); if (cl) d.className = cl; if (!/!/.test(nom)) d.setAttribute('data-ajout-fictif', ''); if (/[+]/.test(nom)) d.appendChild(document.createElement('input')); d.style.cssText = 'position:relative;height:0;width:0;overflow:hidden'; t[ou](d); }; document.addEventListener('focusin', window.__pose, true); }, [ou, nom]);
      const suite = async (s, mots) => { await sel(p, s); await p.evaluate(s => { document.querySelector(s).__meme = true; }, s); for (const m of mots){ await p.keyboard.type(m); await dort(400); }
        return p.evaluate(s => { const e = document.querySelector(s); return [document.querySelectorAll(s).length, e.value, !!e.__meme, document.activeElement === e]; }, s); };
      egal('frappe : ' + nom + ' ajouté ' + (ou === 'before' ? 'devant' : 'derrière') + ' le champ par une extension : même champ, focus et texte gardés', [await suite('[data-cf="boite.distEP"]', ['7', '8']), await suite('[data-cf="boite.profEU"]', ['9', '1']), await suite('[data-cr="nb"][data-row="evier"]', ['1', '2']), await suite('[data-cf="observations"]', ['Accès par', ' la cour'])],
        [[1, '78', true, true], [1, '91', true, true], [1, '12', true, true], [1, 'Accès par la cour', true, true]]);
      egal('frappe : ' + nom + ' ajouté, champs voisins', await p.evaluate(() => ['distEU', 'distEP', 'profEU', 'profEP'].map(k => document.querySelector('[data-cf="boite.' + k + '"]').value)), ['3', '78', '91', '6']);
      await p.evaluate(() => document.removeEventListener('focusin', window.__pose, true));
    }
  });
  await cas('frappe, croquis', async () => {
    /* croquis refermé : un WC sur le réseau EU repris au constat ; un autre nombre tapé : l'écart avec le croquis se dit aussitôt */
    await constat(p); await aller(p, V(0)); await C.ouvrirCroquis(p, {fond: false}); const v = await C.vue(p), l = [C.P('w', 'wc', v.cx, v.cy), C.P('BE', 'boite', v.cx + 4, v.cy + 2, {res: 'EU'}), C.P('BP', 'boite', v.cx + 4, v.cy - 2, {res: 'EP'})];
    await C.injecter(p, {el: l.concat([C.L('t1', 'tr', ['w', 'BE'], C.index(l))])}); await p.evaluate(() => { const ed = window.__vcEd; ed.etat.doc.rev = (ed.etat.doc.rev || 0) + 1; ed.enregistrer(); }); await dort(400); await C.fermerCroquis(p); await aller(p, V(0) + '/constat'); await p.click('[data-act="c-croq-fill"]'); await dort(500);
    const ec = () => p.evaluate(() => [...document.querySelectorAll('.croq-ec li')].map(x => x.textContent).filter(x => /WC/.test(x)).length), a = await ec(); await sel(p, '[data-cr="nb"][data-row="wc"]'); await p.keyboard.type('4'); await dort(400); const b = await ec(); await p.keyboard.press('Backspace'); await p.keyboard.type('1'); await dort(400);
    egal('frappe, écart avec le croquis : dit dès que le nombre s\'en écarte, retiré quand il y revient', [a, b, await ec()], [0, 1, 0]);
    /* nombre effacé : l'écran montre la donnée, comme le PDF ; l'affichage suivant reprend une fois le nombre du croquis (constatDepuisCroquis), comme avant */
    await sel(p, '[data-cr="nb"][data-row="wc"]'); await p.keyboard.press('Backspace'); await dort(400); const nb = () => donnee(p, 'c.rows.find(r => r.id === "wc").nb'), d = [await nb(), await ec()]; await p.evaluate(() => window.__VT.render()); await dort(150);
    egal('frappe, nombre du croquis effacé : l\'écart se dit ; l\'affichage suivant reprend le nombre du croquis, comme avant', [d, await nb(), await ec()], [['', 1], '1', 0]);
    await p.evaluate(async () => { const T = window.__VT, c = T.S.visites[0].constat; ['lavelinge', 'evier', 'gout_av'].forEach(k => { c.rows.find(r => r.id === k).raccord = k === 'gout_av' ? 'EU_D' : 'EP_D'; }); await T.render(); }); await champs(p, 'frappe, dossier avec croquis');
  });
}
async function frappeGestes(p){
  await outils(p); const cdp = await p.context().newCDPSession(p), doigt = (type, q) => cdp.send('Input.dispatchTouchEvent', {type, touchPoints: q ? [{x: q.x, y: q.y, id: 1}] : []});
  const centre = s => p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2, top: r.top}; }, s), NUM = '[data-cr="nb"][data-row="evier"]', NOM = '[data-cf="soussigne"]';
  /* état de l'écran au moment du clic, après l'application et avant toute action qui attend */
  const auClic = () => p.evaluate(() => { window.__clic = null; window.addEventListener('click', ev => { const b = document.querySelector('[data-act="c-concl"][aria-pressed="true"]'); window.__clic = [b && b.textContent, [...document.querySelectorAll('p.muted')].some(x => /^Champ vide/.test(x.textContent)), Math.round(ev.target.closest('[data-act]').getBoundingClientRect().top)]; }, {once: true}); });
  await cas('frappe, toucher', async () => {
    for (const [s, nom, fin] of [['[data-act="dl-constat"]', 'Constat PDF', async () => { await dort(900); return p.evaluate(() => window.__fichiers.length); }], ['[data-act="c-sign"][data-who="tech"]', 'Signature', async () => { await dort(500); const n = await p.evaluate(() => document.querySelectorAll('#modal-root canvas').length); await p.keyboard.press('Escape'); await dort(400); return n; }],
      ['[data-act="c-lock"]', 'Valider', async () => { await dort(700); return p.evaluate(() => { const b = [...document.querySelectorAll('#modal-root button')].length; return b ? 1 : +!!window.__VT.S.visites[0].constat.signeLe; }); }]]){
      await constat(p, {c: {soussigne: 'Autre Nom Fictif', sigTech: SIG, sigProp: SIG}}); await p.evaluate(() => { window.__fichiers.length = 0; }); await sel(p, NOM); await dort(400); const q = await centre(s); await auClic(); await p.keyboard.press('Backspace'); await p.touchscreen.tap(q.x, q.y); await dort(40);
      const vu = await p.evaluate(() => window.__clic), n = await fin(); egal('frappe, « ' + nom + ' » touché aussitôt : l\'écran a suivi au geste, le bouton touché n\'a pas bougé, son action part', [vu && vu.slice(1).map((x, i) => i ? Math.abs(x - q.top) < 2 : x), n], [[true, true], 1]);
      await p.keyboard.press('Escape'); await dort(300); }
  });
  await cas('frappe, case', async () => {
    /* la case, loin du champ, est amenée à l'écran après la touche, puis cliquée aussitôt */
    await constat(p, {l: {evier: {raccord: 'EP_D'}}}); await p.evaluate(s => { const e = document.querySelector(s); e.focus({preventScroll: true}); }, NUM); await p.keyboard.type('1');
    const q = await p.evaluate(() => { const e = document.querySelector('[data-cp="boite_EU"]'); e.scrollIntoView({block: 'center'}); const r = e.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2}; }); await p.mouse.click(q.x, q.y); await dort(500);
    egal('frappe, case touchée aussitôt : cochée et gardée', [await donnee(p, 'c.precos.boite_EU'), await p.evaluate(() => document.querySelector('[data-cp="boite_EU"]').checked), (await lu(p))[1]], [true, true, 'Non conformes']);
    /* Safari ne donne pas le focus à la case touchée : elle est déjà cochée quand son clic arrive, et le champ est encore actif */
    await constat(p, {l: {evier: {raccord: 'EP_D'}}}); await sel(p, NUM); await p.keyboard.type('1'); await p.evaluate(() => { document.querySelector('[data-cp="boite_EU"]').click(); }); await dort(500);
    egal('frappe, case touchée aussitôt sans prendre le focus (Safari) : cochée et gardée', [await donnee(p, 'c.precos.boite_EU'), await p.evaluate(() => document.querySelector('[data-cp="boite_EU"]').checked)], [true, true]);
    /* « Réserves » part au-dessus de l'étiquette touchée aussitôt : elle ne bouge pas sous le doigt */
    const E = '.check.pc input[data-cp="boite_EU"] + span'; await constat(p, {a: [ANOMS[1]], l: {evier: {raccord: 'EP_D'}, gout_av: {nb: '1', raccord: 'EP_D'}}}); await p.evaluate(s => document.querySelector(s).focus({preventScroll: true}), NUM); await p.keyboard.type('1');
    const y = await p.evaluate(s => { const e = document.querySelector(s), r = document.querySelector('[data-cf="reserves"]'); e.scrollIntoView({block: 'center'}); window.addEventListener('click', ev => { window.__y = [document.querySelector(s).getBoundingClientRect().top, !!document.querySelector('[data-cf="reserves"]')]; }, {once: true}); return [e.getBoundingClientRect().top, !!r && r.getBoundingClientRect().top < e.getBoundingClientRect().top]; }, E), z = await centre(E);
    await p.touchscreen.tap(z.x, z.y); await dort(500); const f = await p.evaluate(() => window.__y);
    egal('frappe, étiquette d\'une case touchée aussitôt, « Réserves » ôtée au-dessus : elle ne bouge pas, la case est cochée', [y[1], f[1], Math.abs(f[0] - y[0]) < 2, await donnee(p, 'c.precos.boite_EU')], [true, false, true, true]);
    /* mise à jour faite : un clic ne la refait pas (repère posé dans la page) */
    await sel(p, NOM); await p.keyboard.type('N'); await dort(500); await p.evaluate(() => { document.querySelector('.page p.muted').textContent = 'repère fictif'; }); await p.mouse.click(790, 700); await dort(100);
    egal('frappe, clic une fois l\'écran à jour : rien n\'est refait', await p.evaluate(() => [...document.querySelectorAll('.page p.muted')].filter(x => x.textContent === 'repère fictif').length), 1);
  });
  await cas('frappe, libellé d\'une case', async () => {
    /* « séparation » est proposée dès qu'un nombre rend l'évier non conforme : la mise à jour faite au clic la coche, ou la décoche, sous le doigt. Touchée par son libellé comme par la case, au doigt comme à la
       souris, l'inverse de ce que l'écran montrait est gardé, montré et imprimé. Minuterie allongée le temps du geste : une machine lente ne la laisse pas passer devant lui */
    const CASE = '.check.pc input[data-cp="sepEU"]', coche = () => p.evaluate(s => document.querySelector(s).checked, CASE), vus = [], att = [];
    for (const [nb, avant] of [['', false], ['1', true]]) for (const [s, qui] of [[CASE + ' + span', 'libellé'], [CASE, 'case']]) for (const g of ['doigt', 'souris']){
      await constat(p, {l: {evier: {raccord: 'EP_D', nb}}}); await p.evaluate(s => { const f = window.setTimeout, e = document.querySelector(s); window.__minuterie = f; window.setTimeout = (a, ms, ...r) => f(a, ms === 300 ? 4000 : ms, ...r); e.focus({preventScroll: true}); e.select(); }, NUM);
      if (nb) await p.keyboard.press('Backspace'); else await p.keyboard.type('1');
      await p.evaluate(s => document.querySelector(s).scrollIntoView({block: 'center'}), s); const q = await centre(s), montre = await coche(); await (g === 'doigt' ? p.touchscreen.tap(q.x, q.y) : p.mouse.click(q.x, q.y));
      await p.evaluate(() => { window.setTimeout = window.__minuterie; }); await dort(400); const nom = [avant ? 'décocher' : 'cocher', qui, g].join(', ');
      vus.push([nom, montre, await donnee(p, 'c.precos.sepEU'), await coche(), (await imprime(p, /séparation/i)).length]); att.push([nom, avant, !avant, !avant, +!avant]); }
    const faux = vus.filter((x, i) => J(x) !== J(att[i])); R.ok(!faux.length, 'frappe, case proposée touchée aussitôt par son libellé ou elle-même, ' + vus.length + ' gestes : l\'inverse de ce que l\'écran montrait' + faux.map(x => ' ; ' + J(x)).join(''));
  });
  await cas('frappe, doigt posé', async () => {
    const S = '[data-act="c-sign"][data-who="tech"]', phrase = () => p.evaluate(() => [...document.querySelectorAll('p.muted')].some(x => /^Champ vide/.test(x.textContent)));
    await constat(p, {c: {soussigne: 'Autre Nom Fictif'}}); await sel(p, NOM); await dort(400); const q = await centre(S); await p.keyboard.press('Backspace'); await dort(60); await doigt('touchStart', q); await dort(420); const r = await centre(S), a = await phrase(); await doigt('touchEnd'); await dort(500);
    egal('frappe, doigt posé sur « Signer » : rien ne bouge dessous ; levé, l\'écran suit et le bouton agit', [a, Math.abs(r.top - q.top) < 1, await phrase(), await p.evaluate(() => document.querySelectorAll('#modal-root canvas').length)], [false, true, true, 1]); await p.keyboard.press('Escape'); await dort(400);
    await constat(p, {c: {soussigne: 'Autre Nom Fictif'}}); await sel(p, NOM); await dort(400); const z = await p.evaluate(() => { const r = document.querySelector('.sig-box').getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2}; }); await p.keyboard.press('Backspace'); await doigt('touchStart', z); await dort(1200); const b = await phrase(); await dort(1700); const c = await phrase(); await doigt('touchEnd');
    egal('frappe, doigt laissé posé : l\'écran attend, deux secondes au plus', [b, c], [false, true]);
  });
  await cas('frappe, écran quitté', async () => {
    await constat(p, {l: {evier: {raccord: 'EP_D'}}}); await sel(p, NUM); await p.keyboard.type('1'); await p.evaluate(() => history.back()); await dort(700); egal('frappe, écran quitté aussitôt : le dossier affiché reste le sien', [await p.evaluate(() => window.__VT.S.shownHash), await p.evaluate(() => window.__ecart()), await p.evaluate(() => !!document.querySelector('[data-act="statut"]')), await donnee(p, 'c.rows.find(r => r.id === "evier").nb')], [V(0), '', true, '1']);
    /* anomalie en réserve : « Réserves » est à l'écran ; le nombre tapé rend le constat non conforme, le champ touché disparaît : rien ne saute */
    await constat(p, {a: [ANOMS[1]], l: {evier: {raccord: 'EP_D'}, gout_av: {nb: '1', raccord: 'EP_D'}}}); const ici = !!await p.$('[data-cf="reserves"]'); await p.evaluate(s => document.querySelector(s).focus({preventScroll: true}), NUM); await p.keyboard.type('1');
    const q = await p.evaluate(() => { const e = document.querySelector('[data-cf="reserves"]'); e.scrollIntoView({block: 'center'}); window.__touche = 0; e.addEventListener('pointerdown', () => { window.__touche++; }); const r = e.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2}; }), h = await haut(p); await p.touchscreen.tap(q.x, q.y); await dort(300);
    egal('frappe, champ « Réserves » touché quand la conclusion vient de l\'ôter : la page ne saute pas', [ici, await p.evaluate(() => window.__touche), q.y > 300, !!await p.$('[data-cf="reserves"]'), Math.abs(await haut(p) - h) < 100], [true, 1, true, false, true]);
  });
  await cas('frappe, signé', async () => {
    await constat(p, {c: {soussigne: 'Autre Nom Fictif', sigTech: SIG, sigProp: SIG}}); await p.evaluate(async () => { await window.__VT.ACTIONS['c-lock'](); await window.__VT.render(); }); await dort(300); await outils(p);
    egal('frappe, constat signé : aucun champ ouvert, rien ne bouge', await p.evaluate(async () => { const a = window.__plat(), n = [...document.querySelectorAll('#app [data-cf],#app [data-cr],#app [data-cp]')].filter(e => !e.disabled).length, s = !!window.__VT.S.visites[0].constat.signeLe; await new Promise(f => setTimeout(f, 500)); return [s, n, JSON.stringify(a) === JSON.stringify(window.__plat()), await window.__ecart()]; }), [true, 0, true, '']);
  });
}
async function frappeLarge(p){
  await cas('frappe, écran large', async () => {
    /* premier caractère d'un constat pas encore commencé : à gauche, « à compléter » et « modifications non exportées » ; en bas, « Supprimer le constat » */
    await constat(p, {n: 3, vierge: true}); await p.evaluate(async () => { const T = window.__VT, e = T.S.etude; e.lastExportAt = new Date().toISOString(); await T.DB.put('etudes', e); await T.render(); }); await outils(p); await dort(100);
    const etat = () => p.evaluate(() => [document.querySelectorAll('#lp .vrow .flag').length, !!document.querySelector('#lp .st-warn'), /non exportées/.test(document.querySelector('#lp .exp-state').textContent), !!document.querySelector('[data-act="c-delete"]')]), a = await etat();
    await sel(p, '[data-cf="demande"]'); await p.evaluate(() => window.__garder()); await p.keyboard.type('1'); await dort(400); egal('frappe, écran large : la liste de gauche et le bas de la page suivent la première touche', [a, await etat(), await p.evaluate(() => window.__perdues()), await p.evaluate(() => window.__ecart())], [[0, false, false, false], [0, false, true, true], [], '']);
    await sel(p, '[data-cr="nb"][data-row="wc"]'); const q = await p.evaluate(() => { const r = document.querySelector('#lp .vrow[data-vid="v1"]').getBoundingClientRect(); return {x: r.left + 40, y: r.top + r.height / 2}; }); await p.keyboard.type('2'); await p.touchscreen.tap(q.x, q.y); await dort(500);
    egal('frappe, écran large : un autre dossier touché aussitôt s\'ouvre', [await p.evaluate(() => window.__VT.S.shownHash), await donnee(p, 'c.rows[0].nb')], [V(1), '2']);
  });
}
/* hauteur gardée pendant la frappe (page raccourcie) : elle ne vaut que pour la largeur de la page. Appareil tourné sans passer de l'écran étroit au large (960 px) : aucun blanc de plus en bas qu'après
   un affichage complet ; clavier de la tablette ouvert ou refermé (hauteur seule) : elle reste, la page ne remonte pas */
async function frappeTourne(p){
  const taille = (l, h) => p.setViewportSize({width: l, height: h}), blanc = () => p.evaluate(() => { const x = document.querySelector('.page'); return Math.round(x.getBoundingClientRect().bottom - x.lastElementChild.getBoundingClientRect().bottom); });
  const rendu = async () => { await p.evaluate(() => window.__VT.render()); await dort(100); return blanc(); };
  await cas('frappe, appareil tourné', async () => {
    for (const [a, b] of [[[390, 844], [844, 390]], [[844, 390], [390, 844]], [[600, 1024], [900, 600]]]){
      await taille(...a); await constat(p); await sel(p, '[data-cf="demande"]'); await p.keyboard.type('10/12/2026'); await dort(400); const v = [await blanc()]; await taille(...b); await dort(400); v.push(await blanc()); await p.keyboard.type('1'); await dort(400); v.push(await blanc()); const r = await rendu();
      egal('frappe, page de ' + a.join(' × ') + ' tournée en ' + b.join(' × ') + ' : le bas de la page est celui d\'un affichage complet', v, [r, r, r]); }
  });
  await cas('frappe, clavier de la tablette', async () => {
    await taille(390, 844); await constat(p, {a: [ANOMS[1]], l: {evier: {raccord: 'EP_D'}, gout_av: {nb: '1', raccord: 'EP_D'}}}); await sel(p, '[data-cr="nb"][data-row="evier"]'); const a = await blanc(); await p.keyboard.type('1'); await dort(400); const b = await blanc();
    await taille(390, 500); await dort(400); const c = await blanc(); await taille(390, 844); await dort(400);
    egal('frappe, « Réserves » ôtée, clavier de la tablette ouvert puis refermé : la hauteur de la page reste', [b > a + 60, c, await blanc(), await rendu()], [true, b, b, a]);
  });
}
const frappeChamps = (nom, o, avant) => async p => { await constat(p, o); if (avant) await avant(p); await champs(p, 'frappe, ' + nom); };

/* ---------- liste : D1 et D4 de m263 ---------- */
/* six dossiers : 0 affiché ; 1 et 2 au constat signé, l'adresse du 2 changée depuis ; 3 visité sans constat ; 4 absent, une anomalie ; 5 visité, une anomalie sans photo.
   « compter » : un accesseur sur « aucuneAnomalie », que l'évaluation d'un dossier visité sans anomalie lit une fois ; « evalues » : dossiers 1, 2 et 3, depuis la dernière lecture */
async function listeSemer(p){
  await constat(p, {c: {soussigne: 'Autre Nom Fictif', sigTech: SIG, sigProp: SIG}}); const signe = await p.evaluate(async () => { await window.__VT.ACTIONS['c-lock'](); await window.__VT.flushSaves(); return JSON.stringify(window.__VT.S.visites[0].constat); });
  await constat(p, {n: 6, a: [[4, {photoNonRequise: false}], [5, {photoNonRequise: false}]]});
  await p.evaluate(async s => { const T = window.__VT, V = T.S.visites; V.slice(1).forEach((v, i) => Object.assign(v, i === 3 ? {statut: 'absent'} : {statut: 'visitee', dateVisite: '2026-12-10', aucuneAnomalie: i < 3})); V[1].adresse = V[0].adresse; V[1].constat = JSON.parse(s); V[2].constat = JSON.parse(s);
    T.S.etude.lastExportAt = new Date(Date.now() + 100).toISOString(); await T.DB.put('etudes', T.S.etude); await T.DB.putMany('visites', V); await T.render(); }, signe);
  await outils(p); await dort(500);
}
const compter = p => p.evaluate(() => { window.__ev = {}; window.__VT.S.visites.forEach(v => { let x = v.aucuneAnomalie; Object.defineProperty(v, 'aucuneAnomalie', {configurable: true, enumerable: true, get(){ window.__ev[v.id] = (window.__ev[v.id] || 0) + 1; return x; }, set(y){ x = y; }}); }); });
const evalues = p => p.evaluate(() => { const e = window.__ev; window.__ev = {}; return ['v1', 'v2', 'v3'].map(k => e[k] || 0); });
const drapeaux = p => p.evaluate(() => [...document.querySelectorAll('#vlist .vrow')].filter(x => x.querySelector('.flag')).map(x => x.dataset.vid).join(' '));
async function liste(p){
  const OBS = '[data-cf="observations"]', taper = async (s, t, ms) => { await p.focus(s); await p.keyboard.press('End'); await p.keyboard.type(t); await dort(ms || 450); };
  /* frappe au constat : la mise à jour est attendue. « template » : le HTML relu pour être comparé à l'écran ; la page du constat, une fois par mise à jour ; la liste, seulement si elle change */
  const attendre = async (geste, ms) => { const n = await p.evaluate(() => window.__tpl); await geste(); await p.waitForFunction(n => window.__tpl > n, n, {timeout: 9000}).catch(() => 0); await dort(ms || 100); }, maj = (t, ms) => attendre(() => taper(OBS, t, 1), ms);
  await listeSemer(p); await compter(p); await p.evaluate(() => { const f = document.createElement; window.__tpl = 0; document.createElement = function(n){ if (n === 'template') window.__tpl++; return f.apply(document, arguments); }; });
  await cas('liste, évaluations', async () => {
    await p.evaluate(() => window.__VT.render()); await dort(60);
    egal('liste, affichage complet : chaque voisin évalué une fois', [await evalues(p), await drapeaux(p)], [[1, 1, 1], 'v0 v2 v4 v5']);
    await maj('a'); await evalues(p); await p.evaluate(() => { window.__tpl = 0; }); for (const t of 'bcd') await maj(t, 350);   /* 350 ms : dossier enregistré */
    egal('liste, trois mises à jour pendant la frappe au constat, dossier enregistré entre-temps : aucun voisin évalué, la liste, restée la même, n\'est pas relue', [await evalues(p), await p.evaluate(() => window.__tpl), await p.evaluate(() => window.__VT.S.visites[0].constat.observations)], [[0, 0, 0], 3, 'abcd']);
    egal('liste, frappe au constat : l\'écran est celui d\'un affichage complet', await p.evaluate(() => window.__ecart()), '');
    /* toute autre écriture que celle du dossier affiché fait réévaluer les voisins ; une écriture retenue (« __tenir »), dès son départ, puis à sa fin : un refus l'aurait défaite */
    const vus = []; for (const k of ['ce dossier', 'un voisin', 'une anomalie', 'une photo', 'un réglage']){
      await p.evaluate(async k => { const T = window.__VT, V = T.S.visites; await (k === 'une photo' ? T.DB.del('photos', 'fictive') : k === 'un réglage' ? T.DB.put('meta', {k: 'fictif', v: 1}) : k === 'une anomalie' ? T.DB.put('anomalies', T.S.anoms[1]) : T.DB.put('visites', V[k === 'un voisin' ? 5 : 0])); }, k);
      await evalues(p); await maj('e'); vus.push([k, ...await evalues(p)].join(' ')); }
    egal('liste, écriture en base entre deux frappes : les voisins réévalués une fois, sauf pour le dossier affiché', vus, ['ce dossier 0 0 0', 'un voisin 1 1 1', 'une anomalie 1 1 1', 'une photo 1 1 1', 'un réglage 1 1 1']);
    await p.evaluate(() => { const O = IDBObjectStore.prototype, put = O.put; O.put = function(){ const s = this, r = put.apply(s, arguments); if (s.name === 'anomalies') (function tenir(){ if (window.__tenir) s.count().onsuccess = tenir; })(); return r; }; window.__tenir = 1; window.__fin = window.__VT.DB.put('anomalies', window.__VT.S.anoms[1]); });
    const w = []; await maj('f'); w.push(await evalues(p)); await maj('f'); w.push(await evalues(p)); await p.evaluate(async () => { window.__tenir = 0; await window.__fin; }); await maj('f'); w.push(await evalues(p)); await maj('f'); w.push(await evalues(p));
    egal('liste, anomalie d\'un voisin en cours d\'écriture : réévalués à son départ, puis à sa fin', w, [[1, 1, 1], [0, 0, 0], [1, 1, 1], [0, 0, 0]]);
    await evalues(p); await p.click('[data-act="filter"][data-v="a_completer"]'); await dort(60); egal('liste, filtre « À compléter » : chaque voisin évalué une fois', [await evalues(p), (await drapeaux(p)).split(' ').length], [[1, 1, 1], 4]);
    await maj('e'); egal('liste, frappe au constat, filtre posé : aucun voisin évalué', await evalues(p), [0, 0, 0]);
    await taper('#q', 'rue', 100); const q = await evalues(p); R.ok(q.every(n => n === 3), 'liste, trois lettres cherchées, filtre posé : chaque voisin évalué une fois par lettre' + (q.every(n => n === 3) ? '' : ' : ' + J(q)));
    await p.evaluate(() => { const e = document.querySelector('#q'); e.value = ''; e.dispatchEvent(new Event('input', {bubbles: true})); }); await p.click('[data-act="filter"][data-v="toutes"]');
    await aller(p, V(5) + '/a/a1'); await dort(500); await evalues(p); await taper('[data-af="observation"]', ' relue', 650); egal('liste, frappe d\'une anomalie : chaque voisin évalué une fois, à la fin', await evalues(p), [1, 1, 1]);
  });
  /* le dossier affiché est complet, sans constat ; un premier nombre le commence. « − » : un affichage complet entre deux frappes, dont la seconde rend la liste de la première */
  await cas('liste, dossier affiché', async () => {
    await constat(p, {n: 2, vierge: true}); const NB = '[data-row="wc"]', v = [await drapeaux(p)], suite = async f => { await f(); v.push(await drapeaux(p)); }, un = () => attendre(() => taper('[data-cr="nb"]' + NB, '1', 1));
    await suite(un); await suite(() => attendre(() => p.keyboard.press('Backspace'))); await suite(un); await suite(async () => { await p.click('[data-act="c-nb"][data-d="-1"]' + NB); await dort(100); }); await suite(un);
    egal('liste, premier nombre tapé au constat : le dossier affiché devient à compléter ; effacé, ou ôté par « − » : il ne l\'est plus ; retapé : il l\'est', v, ['', 'v0', '', 'v0', '', 'v0']);
    /* la fin d'une photo de la façade met la liste à jour par morceaux, 400 ms après, entre deux frappes ; la seconde rend la liste d'avant la première */
    egal('liste, photo de la façade enregistrée entre deux frappes au constat : la liste suit la dernière', await p.evaluate(async s => {
      const dort = ms => new Promise(f => setTimeout(f, ms)), nb = x => { const e = document.querySelector(s); e.value = x; e.dispatchEvent(new Event('input', {bubbles: true})); }, c = document.createElement('canvas'); c.width = c.height = 30; c.getContext('2d').fillRect(0, 0, 9, 9); const b = await new Promise(f => c.toBlob(f, 'image/png'));
      await window.__VT.addPhotos([new File([b], 'facade-fictive.png', {type: 'image/png'})], {facade: 'v0'}); nb(''); document.body.click(); await dort(200); nb('1'); await dort(260); nb(''); await dort(500); return [!!window.__VT.S.visites[0].facade, document.querySelectorAll('#vlist .flag').length]; }, '[data-cr="nb"]' + NB), [true, 0]);
  });
  /* pendant la frappe au constat, ce qui change un voisin paraît à la mise à jour suivante. « __refus » : l'anomalie du 5 est refusée par la base (place pleine) */
  await cas('liste, voisin changé pendant la frappe', async () => {
    await listeSemer(p); await p.evaluate(() => { const O = IDBObjectStore.prototype, put = O.put, tb = HTMLCanvasElement.prototype.toBlob; window.__refus = 0;
      O.put = function(o){ if (this.name === 'anomalies' && window.__refus){ window.__refus--; throw new DOMException('place insuffisante (essai)', 'QuotaExceededError'); } return put.apply(this, arguments); };
      window.__photo = () => new Promise(f => { const c = document.createElement('canvas'); c.width = c.height = 40; c.getContext('2d').fillRect(0, 0, 20, 20); tb.call(c, b => f(window.__VT.addPhotos([new File([b], 'image-fictive.png', {type: 'image/png'})], {anom: 'a1'})), 'image/png'); }); });
    const suivre = async () => { await maj('x'); return [await drapeaux(p), await p.evaluate(() => window.__ecart())]; };
    await maj('a'); await p.evaluate(async () => { window.__refus = 1; await window.__photo(); }); egal('liste, photo du dossier 5 refusée par la base : il reste à compléter', await suivre(), ['v0 v2 v4 v5', '']);
    await maj('a'); await p.evaluate(() => window.__photo()); await maj('b'); egal('liste, photo du dossier 5 enregistrée : il n\'est plus à compléter', await suivre(), ['v0 v2 v4', '']);
    /* la base n'a plus la photo (effacée hors de l'application) : cherchée, elle est dite introuvable */
    await p.evaluate(async () => { const T = window.__VT, a = T.S.anoms.find(x => x.id === 'a1'); await T.DB.del('photos', a.photos[0]); }); await maj('c'); await aller(p, V(5) + '/a/a1'); await dort(300); await aller(p, V(0) + '/constat'); await dort(300); egal('liste, photo du dossier 5 introuvable : de nouveau à compléter', await suivre(), ['v0 v2 v4 v5', '']);
    /* croquis désactivé, puis second affichage : le dossier 3 perd sa date de visite */
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: false}); }); await dort(200); egal('liste, réglage du croquis changé', await suivre(), ['v0 v2 v4 v5', '']);
    const w = await p.context().newPage(); await w.goto(await p.evaluate(() => location.href)); await w.waitForFunction(() => window.__VT && window.__VT.S.visites.length === 6); await w.evaluate(async () => { const T = window.__VT, v = T.S.visites[3]; v.dateVisite = ''; v.updatedAt = new Date().toISOString(); await T.DB.put('visites', v); });
    await p.waitForFunction(() => document.querySelector('#vlist .vrow[data-vid="v3"] .flag'), null, {timeout: 15000}); await dort(400); egal('liste, dossier 3 changé dans un second affichage', await suivre(), ['v0 v2 v3 v4 v5', '']); await w.close();
  });
}
/* D4 : la ligne de gauche suit le nom de la fiche contact, sans que le champ, son curseur, le défilement ou la recherche bougent */
async function listeContact(p){
  await cas('liste, fiche contact', async () => {
    await listeSemer(p); await aller(p, V(0) + '/contact'); await dort(300); const NOM = '[data-ctf="nom"]', ligne = () => p.evaluate(() => { const x = document.querySelector('#vlist .vrow[data-vid="v0"] .vsub'); return x && x.textContent; }), place = () => p.evaluate(s => { const e = document.querySelector(s); return [document.activeElement === e, e.selectionStart, Math.round(e.getBoundingClientRect().top), document.querySelector('#lp').scrollTop, document.querySelector('#dp').scrollTop]; }, NOM);
    await p.focus(NOM); await p.evaluate(s => { const e = document.querySelector(s); e.setSelectionRange(3, 3); }, NOM); await p.keyboard.type(' Tout'); const a = await place(); await dort(700);
    egal('liste, nom tapé dans la fiche contact : la ligne de gauche le montre, le champ, son curseur et le défilement ne bougent pas', [await ligne(), J(await place()) === J(a), a[0], a[1]], ['99000 Ville-Exemple, Nom Tout Fictif', true, true, 8]);
    egal('liste, fiche contact : l\'écran est celui d\'un affichage complet', await p.evaluate(() => window.__ecart()), '');
    await p.focus('#q'); await p.keyboard.type('tout fic'); await dort(100); const l = () => p.evaluate(() => [...document.querySelectorAll('#vlist .vrow')].map(x => x.dataset.vid).join(' ') + ' / ' + document.querySelector('#q').value), b = await l();
    await p.focus(NOM); await p.keyboard.press('End'); await p.keyboard.type(' Neuf'); await dort(700); const c = await l(); await p.evaluate(s => { const e = document.querySelector(s); e.value = 'Autre'; e.dispatchEvent(new Event('input', {bubbles: true})); }, NOM); await dort(700);
    egal('liste, recherche en cours pendant la frappe de la fiche contact : gardée, et la liste la suit', [b, c, await l()], ['v0 / tout fic', 'v0 / tout fic', ' / tout fic']);
  });
  /* chaque pause met la liste à jour : les voisins n'y sont réévalués qu'après une autre écriture, aucun élément n'est remplacé, et rien ne bouge sous un appui :
     la recherche « 18 » ne montre que le dossier 3, le nom tapé fait entrer le dossier affiché au-dessus de lui */
  await cas('liste, fiche contact, pauses', async () => {
    await listeSemer(p); await compter(p); await aller(p, V(0) + '/contact'); await dort(300); const NOM = '[data-ctf="nom"]', w = [], ids = () => p.evaluate(() => [...document.querySelectorAll('#vlist .vrow')].map(x => x.dataset.vid).join(' '));
    const pause = async t => { await p.focus(NOM); await p.keyboard.press('End'); await p.keyboard.type(t); await p.waitForFunction(s => document.querySelector('#vlist .vrow[data-vid="v0"] .vsub').textContent === '99000 Ville-Exemple, ' + document.querySelector(s).value, NOM, {timeout: 3000}).catch(() => 0); };
    await p.evaluate(() => { window.__l = [...document.querySelectorAll('#lp *')]; }); await evalues(p); for (const t of 'abc') await pause(t); w.push(await evalues(p));
    await p.evaluate(() => window.__VT.DB.put('visites', window.__VT.S.visites[5])); await evalues(p); for (const t of 'de'){ await pause(t); w.push(await evalues(p)); }
    egal('liste, trois pauses dans la frappe de la fiche contact : aucun voisin évalué ; un autre dossier écrit : une fois chacun, à la suivante', w, [[0, 0, 0], [1, 1, 1], [0, 0, 0]]);
    egal('liste, ces cinq pauses : aucun élément de la liste n\'est remplacé', await p.evaluate(() => window.__l.filter(x => !x.isConnected).length), 0);
    await p.fill('#q', '18'); await dort(100); const b = await p.locator('#vlist .vrow[data-vid="v3"]').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down();
    await p.evaluate(s => { const e = document.querySelector(s); e.value = 'Nom Fictif 18'; e.dispatchEvent(new Event('input', {bubbles: true})); }, NOM); await dort(700); const q = await ids(); await p.mouse.up(); await dort(700);
    egal('liste, appui sur un dossier quand le nom tapé en fait entrer un autre au-dessus : rien ne bouge, et c\'est lui qui s\'ouvre', [q, await ids(), await p.evaluate(() => location.hash)], ['v3', 'v0 v3', V(3)]);
  });
}
/* téléphone : la liste occupe l'écran, chaque dossier y est évalué une fois */
async function listeEtroite(p){
  await cas('liste, écran étroit', async () => { await listeSemer(p); await compter(p); await aller(p, E); await dort(200); egal('liste, écran étroit : chaque dossier évalué une fois par affichage', [await evalues(p), await drapeaux(p)], [[1, 1, 1], 'v0 v2 v4 v5']); });
}

const PARTIES = {
  voisins: () => [[390, 844], [800, 1280], [960, 700], [1280, 800]].map(t => () => voisins(t[0], t[1])),
  recherche: () => [page('recherche', recherche)],
  types: () => [page('types', types)],
  photos: () => [page('photos', photos)],
  tableau: () => [page('tableau', tableau)],
  repetition: () => [page('répétition', repetition)],
  clavier: () => [page('clavier', clavier, 1280, 800)],
  frappe: () => [page('frappe, scénarios', frappeScenarios), page('frappe, gestes', frappeGestes), page('frappe, écran large', frappeLarge, 1280, 800), page('frappe, appareil tourné', frappeTourne, 390, 844),
    page('frappe, sans croquis', frappeChamps('dossier sans croquis', {l: FAUX, a: ANOMS})),
    page('frappe, croquis désactivé', frappeChamps('croquis désactivé', {l: FAUX, c: {desagr: 'oui', reseau: 'territorial', conclusion: 'reserves'}}, async p => { await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: false}); await window.__VT.render(); }); await dort(200); })),
    page('frappe, croquis absent', frappeChamps('croquis absent', {l: FAUX, a: ANOMS}, async p => { await p.evaluate(async () => { Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true}); await window.__VT.render(); }); await dort(200); })),
    page('frappe, visite non effectuée', frappeChamps('visite non effectuée', {l: FAUX, v: {statut: 'absent', absences: ['2026-12-10']}, a: ANOMS}))],
  liste: () => [page('liste', liste, 1280, 800), page('liste, fiche contact', listeContact, 1280, 800), page('liste, écran étroit', listeEtroite)]
};
(async () => {
  const file = [];
  Object.keys(PARTIES).forEach(k => { if (!CHOIX.length || CHOIX.includes(k)) PARTIES[k]().forEach(f => file.push(() => cas(k, f))); });
  await Promise.all([0, 1, 2].map(async () => { while (file.length) await file.shift()(); }));   /* trois pages à la fois */
  R.fin();
})();
