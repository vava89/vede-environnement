// Règles du constat (sans navigateur), sur des croquis fictifs : nature des eaux de chaque équipement (siphon de garage en EU, siphon de sol
// en EP), rejets interdits (EU vers l'EP, un puisard, la gargouille ou le milieu naturel ; EP vers l'EU), descente non visitable (NC),
// tampon béton (NC en EU, réserve en EP), fosse septique traversée (NC), en cul-de-sac ou hors fonction grâce à un by-pass (rien), fosses
// en parallèle (une fosse d'un chemin qui en traverse le moins), boîte sur le mauvais collecteur, et la conclusion proposée qui en découle
// (by-pass sous toutes ses formes : fosse-contournee.js ; fosse désignée comparée à un oracle : fosse-oracle.js).
// Infiltration au sol (m117) : descente conforme, WC non conforme (eu-sol), par un regard au tampon béton (réserve en EP), et une descente
// vers une infiltration et un puisard (deux exutoires : état « multiple »). Ces cinq cas échouent sur 2f3faa1 (type inconnu : bout libre).
// Arbitrage (m119, consigne du 13 nov. 2026 : une anomalie à arbitrer n'est jamais comptée conforme) : WC vers le collecteur EU sans boîte,
// anomalie « à arbitrer » d'office : conclusion « boite » (« À compléter : absence de boîte de branchement à arbitrer »), et non plus
// « conformes ». Ce cas échoue sur e728d76.
// Puits (m120, décision du 13 nov. 2026 : un rejet EP dans un puits est une non-conformité) : descente non conforme (ep-puits), WC non
// conforme (eu-puits), et l'un et l'autre par un regard au tampon béton (le regard suit l'exutoire : réserve en EP). Ces quatre cas
// échouent sur 7df0996 (type inconnu : bout libre).
// Autre destination (m125, décisions D3, D5 et D6 : le jugement des EP vient de la fiche de l'objet) : descente vers un
// étang aux EP conformes (aucune anomalie), en réserve (ep-exu en réserve), non conformes (ep-exu NC), à arbitrer (ep-exu NC à arbitrer,
// conclusion « exu ») ; WC et descente vers une destination sans champ (« l'autre destination », EP à arbitrer) ; descente vers un regard au
// tampon béton et sans cunette, puis un étang aux EP conformes, en Tronçon, en Tronçon EP, puis en avant-projet avec un Tronçon EP laissé
// libre au regard : regard et pièces EP, aucune contredite, seule anomalie « Regard EP : tampon béton » en réserve, ni « contredit » ni
// « sortielibre » (témoin : vers un puisard) ; un WC sur ce regard : la même réserve et eu-exu NC. Champs facultatifs d'un cas : mode
// (d'analyse), pt (réseau attendu des objets), pc (réseau attendu de chaque pièce, aucune contredite), sans (contrôles absents). Ces cas
// échouent sur ebd5589 (type inconnu : bout libre, aucun rejet établi), sauf le témoin.
// Destination nommée comme un puits, venue d'un fichier fait à la main (m151, décision D19 : la fiche refuse ce nom ; un rejet des EP dans
// un puits est toujours non conforme) : « Puits » sans jugement ou aux EP conformes, « Puit » et « Ancien puits » aux EP conformes, jugés
// comme un puits (ep-puits NC, conclusion « Non conformes ») avec le rappel « À vérifier » ; un WC vers « Puits » : eu-puits ; « Puits
// perdu » aux EP conformes : le jugement de sa fiche, avec son rappel ; « Puisard » aux EP conformes (témoin) : le jugement de sa fiche,
// sans rappel. Champ facultatif info : textes des rappels attendus (contrôles « destpuits » de niveau « info », aucun autre). Ces cas
// échouent sur 93bbb5f (rejet dans « le puits » à arbitrer, ou conforme ; aucun rappel), sauf le témoin.
// m251, regard ou boîte au réseau non déterminé (D2) : quand il ne reçoit que des eaux pluviales, tampon béton en réserve et cunette sans
// objet, comme en EP ; comme avant s'il reçoit des eaux usées (fosse septique sans appareil comprise), les deux, ou rien. Une nature
// choisie par l'opérateur ou réglée reste ; l'enregistrement du dossier suit, sauf nature fixée. Exutoire non dessiné (D3) : le contrôle et
// la fiche conseillent d'indiquer le réseau de la boîte (« réseau à indiquer » est alors là), ou seulement de prolonger le tracé, selon le
// bout du tracé, même quand il finit sur un ouvrage que l'analyse ne lit pas (« Projet », « À supprimer »). Boîte « EP » sur le collecteur
// EU : l'eau est jugée au collecteur (Q61 a ; vm/analyse.js). Ces cas échouent avant m251, sauf les témoins.
// m265 (Q61 a ; fin du fichier), boîte au réseau indiqué suivie, sans collecteur, d'un regard public à l'autre réseau : tampon béton et cunette
// d'un regard du branchement jugés au réseau de la boîte, comme avant ; ceux d'un regard au réseau non déterminé qui ne reçoit que des eaux
// pluviales, comme en EP ; rejet au-delà d'un puisard ou d'un drain « (présumé) » quand seul un tuyau le dit. Sur 407b301 (avant m265) : 61/64
// (rien n'y est dit de la boîte ni de ce rejet).
// usage : node tests/vm/regles.js [-v] [--app=<dossier>]
'use strict';
const {charger, doc, copie, rapport} = require('./charger.js');
const {V} = charger(), R = rapport('regles');

/* source s (type, propriétés) reliée par un tuyau sans réseau à une boîte de branchement du réseau r, ou à un autre aval */
const vers = (s, r, p) => doc({o: [['s', s, 0, 8, p], ['B', 'boite', 0, 0, {res: r}]], l: [['L', 'tr', '', '', ['s', 'B']]]});
/* autre destination (m125) : un étang aux EP jugées ep, à la case cst du constat ; source s reliée à la destination X aux champs p ; source s
   reliée par un regard R au tampon béton et sans cunette à l'exutoire X de type t, en tronçons de réseau res ; libre : un Tronçon EP laissé
   libre au regard. REG : regard et exutoire EP, chaque pièce EP et aucune contredite, ni « contredit » ni « sortielibre » */
const etang = (ep, cst) => ({nom: 'Étang', ab: 'Ét', art: 'l\'', ep, cst: cst || 'autre'});
const versDest = (s, p) => doc({o: [['s', s, 0, 8], ['X', 'exutoire', 0, 0, p]], l: [['L', 'tr', '', '', ['s', 'X']]]});
const parRegard = (s, t, p, res, libre) => doc({o: [['s', s, 0, 8], ['R', 'regard', 0, 4, {tampon: 'beton', cunette: 'non'}], ['X', t, 0, 0, p]],
  l: [['L1', 'tr', res, '', ['s', 'R']], ['L2', 'tr', res, '', ['R', 'X']]].concat(libre ? [['L3', 'tr', 'EP', '', ['R', [4, 4]]]] : [])});
const REG = {pt: {R: 'EP', X: 'EP'}, pc: 'EP', sans: ['contredit', 'sortielibre']}, TB = ['tampon:R', false, 'Regard EP : tampon béton'];
/* m151 : rappels « À vérifier » d'une destination nommée comme un puits (nom écrit comme sur l'objet), anomalies du puits */
const RPU = n => 'Autre destination « ' + n + ' » : jugée comme un puits (rejet des EP non conforme). Pour un puits, posez l\'objet Puits ; pour un puits perdu, un Puisard.';
const RPP = n => 'Autre destination « ' + n + ' » : jugée d\'après sa fiche. Un puits perdu (qui infiltre les eaux) se dessine en Puisard.';
const EPU = ['ep-puits:s', true, 'Descente EP : rejet dans un puits'];
const cas = [
  {n: 'siphon de garage vers la boîte EU', d: vers('siphon_garage', 'EU'), et: 's=ok:EU', a: [], c: 'conformes'},
  {n: 'siphon de garage vers la boîte EP', d: vers('siphon_garage', 'EP'), et: 's=ok:EP', a: [['eu-ep:s', true, 'Siphon de garage : rejet au réseau EP']], c: 'non_conformes'},
  {n: 'siphon de sol vers la boîte EP', d: vers('siphon_sol', 'EP'), et: 's=ok:EP', a: [], c: 'conformes'},
  {n: 'siphon de sol vers la boîte EU', d: vers('siphon_sol', 'EU'), et: 's=ok:EU', a: [['ep-eu:s', true, 'Siphon de sol : rejet au réseau EU']], c: 'non_conformes'},
  {n: 'WC vers un puisard', d: doc({o: [['s', 'wc', 0, 8], ['P', 'puisard', 0, 0]], l: [['L', 'tr', '', '', ['s', 'P']]]}), et: 's=ok:INF', a: [['eu-inf:s', true, 'WC : rejet dans un puisard']], c: 'non_conformes'},
  {n: 'évier vers la gargouille', d: doc({o: [['s', 'evier', 0, 8], ['G', 'gargouille', 0, 0]], l: [['L', 'tr', '', '', ['s', 'G']]]}), et: 's=ok:GARG', a: [['eu-garg:s', true, 'Évier : rejet à la gargouille']], c: 'non_conformes'},
  {n: 'lave-linge vers le milieu naturel', d: doc({o: [['s', 'lavelinge', 0, 8], ['M', 'milieu', 0, 0]], l: [['L', 'tr', '', '', ['s', 'M']]]}), et: 's=ok:MILIEU', a: [['eu-milieu:s', true, 'Lave-linge : rejet en milieu naturel']], c: 'non_conformes'},
  {n: 'descente vers un puisard (gestion à la parcelle)', d: doc({o: [['s', 'descente', 0, 8], ['P', 'puisard', 0, 0]], l: [['L', 'tr', '', '', ['s', 'P']]]}), et: 's=ok:INF', a: [], c: 'conformes'},
  {n: 'descente vers une infiltration au sol', d: doc({o: [['s', 'descente', 0, 8], ['I', 'infiltration', 0, 0]], l: [['L', 'tr', '', '', ['s', 'I']]]}), et: 's=ok:SOL', a: [], c: 'conformes'},
  {n: 'WC vers une infiltration au sol', d: doc({o: [['s', 'wc', 0, 8], ['I', 'infiltration', 0, 0]], l: [['L', 'tr', '', '', ['s', 'I']]]}), et: 's=ok:SOL', a: [['eu-sol:s', true, 'WC : rejet au sol (infiltration)']], c: 'non_conformes'},
  {n: 'descente vers une infiltration au sol et un puisard (deux exutoires)', d: doc({o: [['s', 'descente', 0, 8], ['R', 'regard', 0, 4], ['I', 'infiltration', -3, 0], ['P', 'puisard', 3, 0]],
    l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'I']], ['L3', 'tr', '', '', ['R', 'P']]]}), et: 's=multiple', a: [], c: 'incomplet'},
  {n: 'descente vers une infiltration au sol par un regard au tampon béton (réserve)', d: doc({o: [['s', 'descente', 0, 8], ['R', 'regard', 0, 4, {tampon: 'beton'}], ['I', 'infiltration', 0, 0]],
    l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'I']]]}), et: 's=ok:SOL', a: [['tampon:R', false, 'Regard EP : tampon béton']], c: 'reserves'},
  {n: 'WC vers une infiltration au sol par un regard au tampon béton', d: doc({o: [['s', 'wc', 0, 8], ['R', 'regard', 0, 4, {tampon: 'beton'}], ['I', 'infiltration', 0, 0]],
    l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'I']]]}), et: 's=ok:SOL',
    a: [['tampon:R', false, 'Regard EP : tampon béton'], ['eu-sol:s', true, 'WC : rejet au sol (infiltration)']], c: 'non_conformes'},
  {n: 'descente vers un puits (non conforme)', d: doc({o: [['s', 'descente', 0, 8], ['W', 'puits', 0, 0]], l: [['L', 'tr', '', '', ['s', 'W']]]}),
    et: 's=ok:PUITS', a: [['ep-puits:s', true, 'Descente EP : rejet dans un puits']], c: 'non_conformes'},
  {n: 'WC vers un puits', d: doc({o: [['s', 'wc', 0, 8], ['W', 'puits', 0, 0]], l: [['L', 'tr', '', '', ['s', 'W']]]}),
    et: 's=ok:PUITS', a: [['eu-puits:s', true, 'WC : rejet dans un puits']], c: 'non_conformes'},
  {n: 'descente vers un puits par un regard au tampon béton (réserve et NC)', d: doc({o: [['s', 'descente', 0, 8], ['R', 'regard', 0, 4, {tampon: 'beton'}], ['W', 'puits', 0, 0]],
    l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'W']]]}), et: 's=ok:PUITS',
    a: [['tampon:R', false, 'Regard EP : tampon béton'], ['ep-puits:s', true, 'Descente EP : rejet dans un puits']], c: 'non_conformes'},
  {n: 'WC vers un puits par un regard au tampon béton', d: doc({o: [['s', 'wc', 0, 8], ['R', 'regard', 0, 4, {tampon: 'beton'}], ['W', 'puits', 0, 0]],
    l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'W']]]}), et: 's=ok:PUITS',
    a: [['tampon:R', false, 'Regard EP : tampon béton'], ['eu-puits:s', true, 'WC : rejet dans un puits']], c: 'non_conformes'},
  {n: 'descente non visitable, côté avant', d: vers('descente', 'EP', {visitable: 'non', cote: 'avant'}), et: 's=ok:EP', a: [['dep-nv:s', true, 'Descente EP avant : non visitable']], c: 'non_conformes'},
  {n: 'descente non visitable, côté arrière', d: vers('descente', 'EP', {visitable: 'non', cote: 'arriere'}), et: 's=ok:EP', a: [['dep-nv:s', true, 'Descente EP arrière : non visitable']], c: 'non_conformes'},
  {n: 'descente visitable', d: vers('descente', 'EP'), et: 's=ok:EP', a: [], c: 'conformes'},
  {n: 'regard EU au tampon béton (NC)', d: doc({o: [['s', 'wc', 0, 8], ['R', 'regard', 0, 4, {tampon: 'beton'}], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'B']]]}),
    et: 's=ok:EU', a: [['tampon:R', true, 'Regard EU : tampon béton']], c: 'non_conformes'},
  {n: 'regard EP au tampon béton (réserve)', d: doc({o: [['s', 'descente', 0, 8], ['R', 'regard', 0, 4, {tampon: 'beton'}], ['B', 'boite', 0, 0, {res: 'EP'}]], l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'B']]]}),
    et: 's=ok:EP', a: [['tampon:R', false, 'Regard EP : tampon béton']], c: 'reserves'},
  {n: 'fosse septique traversée par les eaux usées', d: doc({o: [['s', 'wc', 0, 8], ['F', 'fosse', 0, 4], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'F']], ['L2', 'tr', '', '', ['F', 'B']]]}),
    et: 's=ok:EU', a: [['fosse:F', true, 'Fosse septique : eaux usées traversant la fosse']], c: 'non_conformes'},
  {n: 'fosse septique en cul-de-sac à côté du chemin de l\'eau', d: doc({o: [['s', 'wc', 0, 8], ['R', 'regard', 0, 4], ['F', 'fosse', 4, 4], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'B']], ['L3', 'tr', '', '', ['R', 'F']]]}),
    et: 's=ok:EU', a: [], c: 'conformes'},
  {n: 'fosse septique hors fonction grâce à un by-pass', d: doc({o: [['s', 'wc', 0, 10], ['R1', 'regard', 0, 7], ['F', 'fosse', -3, 4], ['R3', 'regard', 0, 2], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'R1']], ['Lf1', 'tr', '', '', ['R1', 'F']], ['Lf2', 'tr', '', '', ['F', 'R3']], ['Lb', 'tr', '', '', ['R1', [2, 4.5], 'R3']], ['L2', 'tr', '', '', ['R3', 'B']]]}),
    et: 's=ok:EU', a: [], c: 'conformes'},
  {n: 'deux fosses en parallèle : l\'eau en traverse forcément une', d: doc({o: [['s', 'wc', 0, 10], ['R1', 'regard', 0, 7], ['F1', 'fosse', -3, 4], ['F2', 'fosse', 3, 4], ['R3', 'regard', 0, 2], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'R1']], ['a1', 'tr', '', '', ['R1', 'F1']], ['a2', 'tr', '', '', ['F1', 'R3']], ['b1', 'tr', '', '', ['R1', 'F2']], ['b2', 'tr', '', '', ['F2', 'R3']], ['L2', 'tr', '', '', ['R3', 'B']]]}),
    et: 's=ok:EU', a: [['fosse:F1', true, 'Fosse septique : eaux usées traversant la fosse']], c: 'non_conformes'},
  {n: 'deux fosses en parallèle puis une fosse contournée en aval : la NC va à une fosse que l\'eau ne peut pas éviter', d: doc({o: [['s', 'wc', 0, 12], ['R1', 'regard', 0, 10], ['F1', 'fosse', -3, 8], ['F2', 'fosse', 3, 8], ['R2', 'regard', 0, 6], ['F3', 'fosse', -3, 4], ['Rb', 'regard', 3, 4], ['R3', 'regard', 0, 2], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'R1']], ['a1', 'tr', '', '', ['R1', 'F1']], ['a2', 'tr', '', '', ['F1', 'R2']], ['b1', 'tr', '', '', ['R1', 'F2']], ['b2', 'tr', '', '', ['F2', 'R2']], ['c1', 'tr', '', '', ['R2', 'F3']], ['c2', 'tr', '', '', ['F3', 'R3']], ['d1', 'tr', '', '', ['R2', 'Rb']], ['d2', 'tr', '', '', ['Rb', 'R3']], ['L2', 'tr', '', '', ['R3', 'B']]]}),
    et: 's=ok:EU', a: [['fosse:F1', true, 'Fosse septique : eaux usées traversant la fosse']], c: 'non_conformes'},
  {n: 'deux fosses en série sur chacune de deux branches parallèles, puis une fosse contournée en aval : la NC va à une fosse d\'un chemin qui en traverse le moins, jamais à la fosse contournée',
    d: doc({o: [['s', 'wc', 0, 14], ['R1', 'regard', 0, 12], ['F1', 'fosse', -3, 10], ['F2', 'fosse', -3, 8], ['F3', 'fosse', 3, 10], ['F4', 'fosse', 3, 8], ['R2', 'regard', 0, 6],
      ['F5', 'fosse', -3, 4], ['Rb', 'regard', 3, 4], ['R3', 'regard', 0, 2], ['B', 'boite', 0, 0, {res: 'EU'}]],
      l: [['L1', 'tr', '', '', ['s', 'R1']], ['a1', 'tr', '', '', ['R1', 'F1']], ['a2', 'tr', '', '', ['F1', 'F2']], ['a3', 'tr', '', '', ['F2', 'R2']], ['b1', 'tr', '', '', ['R1', 'F3']], ['b2', 'tr', '', '', ['F3', 'F4']],
        ['b3', 'tr', '', '', ['F4', 'R2']], ['c1', 'tr', '', '', ['R2', 'F5']], ['c2', 'tr', '', '', ['F5', 'R3']], ['d1', 'tr', '', '', ['R2', 'Rb']], ['d2', 'tr', '', '', ['Rb', 'R3']], ['L2', 'tr', '', '', ['R3', 'B']]]}),
    et: 's=ok:EU', a: [['fosse:F2', true, 'Fosse septique : eaux usées traversant la fosse']], c: 'non_conformes'},
  {n: 'by-pass de la fosse vers un autre exutoire dessiné du même réseau', d: doc({o: [['s', 'wc', 0, 10], ['R1', 'regard', 0, 7], ['F', 'fosse', -3, 4], ['Ba', 'boite', -3, 0, {res: 'EU'}], ['Bb', 'boite', 3, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'R1']], ['a1', 'tr', '', '', ['R1', 'F']], ['a2', 'tr', '', '', ['F', 'Ba']], ['b1', 'tr', '', '', ['R1', 'Bb']]]}),
    et: 's=ok:EU', a: [], c: 'conformes'},
  {n: 'descente vers la fosse puis le réseau EU', d: doc({o: [['s', 'descente', 0, 8], ['F', 'fosse', 0, 4], ['B', 'boite', 0, 0, {res: 'EU'}]], l: [['L1', 'tr', '', '', ['s', 'F']], ['L2', 'tr', '', '', ['F', 'B']]]}),
    et: 's=ok:EU', a: [['ep-eu:s', true, 'Descente EP : rejet au réseau EU'], ['ep-fosse:s', true, 'Descente EP : rejet dans la fosse septique']], c: 'non_conformes'},
  {n: 'boîte EP sur le collecteur EU', d: doc({o: [['s', 'descente', 0, 8], ['B', 'boite', 0, 4, {res: 'EP'}], ['j', 'jonction', 0, 0, {}]], l: [['L1', 'tr', '', '', ['s', 'B']], ['L2', 'tr', '', '', ['B', 'j']], ['C', 'col', 'EU', '', [[-10, 0], 'j', [10, 0]]]]}),
    et: 's=ok:EU', a: [['ep-eu:s', true, 'Descente EP : rejet au réseau EU'], ['boite-col:B:C', true, 'Boîte de branchement EP : rejet au collecteur EU']], c: 'non_conformes'},
  {n: 'WC vers le collecteur EU sans boîte (à arbitrer)', d: doc({o: [['s', 'wc', 0, 8], ['j', 'jonction', 0, 0, {}]], l: [['L1', 'tr', '', '', ['s', 'j']], ['C', 'col', 'EU', '', [[-10, 0], 'j', [10, 0]]]]}),
    et: 's=ok:EU', a: [['sansboite:C:EU', true, 'Branchement EU : pas de boîte de branchement en limite de propriété', 'arbitrer']], c: 'boite'},
  {n: 'WC sans exutoire dessiné', d: doc({o: [['s', 'wc', 0, 8]], l: [['L1', 'tr', '', '', ['s', [0, 0]]]]}), et: 's=sansexu', a: [], c: 'incomplet'},
  /* autre destination (m125) : le jugement des EP de sa fiche ; un WC y est toujours non conforme */
  {n: 'descente vers un étang aux EP conformes', d: versDest('descente', etang('conforme')), et: 's=ok:X:ETANG:conforme:autre', a: [], c: 'conformes'},
  {n: 'descente vers un étang aux EP en réserve', d: versDest('descente', etang('reserve')), et: 's=ok:X:ETANG:reserve:autre',
    a: [['ep-exu:s', false, 'Descente EP : rejet dans l\'étang']], c: 'reserves'},
  {n: 'descente vers un étang aux EP non conformes', d: versDest('descente', etang('nc')), et: 's=ok:X:ETANG:nc:autre',
    a: [['ep-exu:s', true, 'Descente EP : rejet dans l\'étang']], c: 'non_conformes'},
  {n: 'descente vers un étang aux EP à arbitrer', d: versDest('descente', etang('arbitrer')), et: 's=ok:X:ETANG:arbitrer:autre',
    a: [['ep-exu:s', true, 'Descente EP : rejet dans l\'étang', 'arbitrer']], c: 'exu'},
  {n: 'WC vers une destination sans champ', d: versDest('wc', {}), et: 's=ok:X:AUTRE DESTINATION:arbitrer:autre',
    a: [['eu-exu:s', true, 'WC : rejet dans l\'autre destination']], c: 'non_conformes'},
  {n: 'descente vers une destination sans champ (EP à arbitrer)', d: versDest('descente', {}), et: 's=ok:X:AUTRE DESTINATION:arbitrer:autre',
    a: [['ep-exu:s', true, 'Descente EP : rejet dans l\'autre destination', 'arbitrer']], c: 'exu'},
  /* destination nommée comme un puits, d'un fichier fait à la main (m151, D19) : jugée comme un puits ; un puits perdu, d'après sa fiche */
  {n: 'descente vers une destination nommée « Puits » sans jugement (fichier fait à la main) : comme un puits (ep-puits)', d: versDest('descente', {nom: 'Puits'}),
    et: 's=ok:PUITS', a: [EPU], c: 'non_conformes', info: [RPU('Puits')]},
  {n: 'descente vers une destination nommée « Puits » aux EP conformes (fichier fait à la main) : comme un puits, malgré sa fiche', d: versDest('descente', {nom: 'Puits', ep: 'conforme'}),
    et: 's=ok:PUITS', a: [EPU], c: 'non_conformes', info: [RPU('Puits')]},
  {n: 'descente vers une destination nommée « Puit » aux EP conformes : comme un puits', d: versDest('descente', {nom: 'Puit', ep: 'conforme'}),
    et: 's=ok:PUITS', a: [EPU], c: 'non_conformes', info: [RPU('Puit')]},
  {n: 'descente vers une destination nommée « Ancien puits » aux EP conformes : comme un puits', d: versDest('descente', {nom: 'Ancien puits', ep: 'conforme'}),
    et: 's=ok:PUITS', a: [EPU], c: 'non_conformes', info: [RPU('Ancien puits')]},
  {n: 'WC vers une destination nommée « Puits » : eu-puits', d: versDest('wc', {nom: 'Puits'}),
    et: 's=ok:PUITS', a: [['eu-puits:s', true, 'WC : rejet dans un puits']], c: 'non_conformes', info: [RPU('Puits')]},
  {n: 'descente vers une destination nommée « Puits perdu » aux EP conformes : le jugement de sa fiche, avec son rappel', d: versDest('descente', {nom: 'Puits perdu', ep: 'conforme'}),
    et: 's=ok:X:PUITS PERDU:conforme:autre', a: [], c: 'conformes', info: [RPP('Puits perdu')]},
  {n: 'descente vers une destination nommée « Puisard » aux EP conformes (témoin) : le jugement de sa fiche, sans rappel', d: versDest('descente', {nom: 'Puisard', ep: 'conforme'}),
    et: 's=ok:X:PUISARD:conforme:autre', a: [], c: 'conformes'},
  {n: 'descente vers un puisard par un regard au tampon béton et sans cunette (témoin)', d: parRegard('descente', 'puisard', {}, ''), et: 's=ok:INF', a: [TB], c: 'reserves', ...REG},
  {n: 'descente vers un étang aux EP conformes par un regard au tampon béton et sans cunette, en Tronçon', d: parRegard('descente', 'exutoire', etang('conforme'), ''),
    et: 's=ok:X:ETANG:conforme:autre', a: [TB], c: 'reserves', ...REG},
  {n: 'descente vers un étang aux EP conformes par un regard au tampon béton et sans cunette, en Tronçon EP', d: parRegard('descente', 'exutoire', etang('conforme'), 'EP'),
    et: 's=ok:X:ETANG:conforme:autre', a: [TB], c: 'reserves', ...REG},
  {n: 'descente vers un étang aux EP conformes par un regard au tampon béton et sans cunette, en avant-projet, un Tronçon EP laissé libre au regard',
    d: parRegard('descente', 'exutoire', etang('conforme'), '', true), mode: 'avp', et: 's=ok:X:ETANG:conforme:autre', a: [TB], c: 'reserves', ...REG},
  {n: 'WC vers un étang aux EP conformes par un regard au tampon béton et sans cunette', d: parRegard('wc', 'exutoire', etang('conforme'), ''),
    et: 's=ok:X:ETANG:conforme:autre', a: [TB, ['eu-exu:s', true, 'WC : rejet dans l\'étang']], c: 'non_conformes', ...REG},
];
const FAM = /^(eu-|ep-|fosse|dep-nv|tampon|cunette|boite-col|sansboite)/;
cas.forEach(k => {
  const an = V.analyser(copie(k.d), k.mode || 'edl'), L = V.anomaliesDoc(copie(k.d), an), c = V.conclusion(L, an);
  const et = Object.keys(an.resObj).map(id => id + '=' + an.resObj[id].etat + (an.resObj[id].res ? ':' + an.resObj[id].res : '')).join(' ');
  const vus = L.filter(a => FAM.test(a.cle)), ecarts = [];
  k.a.forEach(([cle, nc, obs, st]) => { const a = vus.find(x => x.cle === cle);
    if (!a) ecarts.push('absente : ' + cle); else if (!!a.nc !== nc || a.obs !== obs || a.st !== (st || 'retenue')) ecarts.push(cle + ' : ' + JSON.stringify({nc: !!a.nc, obs: a.obs, st: a.st})); });
  vus.forEach(a => { if (!k.a.some(e => e[0] === a.cle)) ecarts.push('en trop : ' + a.cle + ' « ' + a.obs + ' »'); });
  /* champs facultatifs (m125) : réseau des objets (resPt), de chaque pièce (aucune contredite), contrôles absents */
  Object.keys(k.pt || {}).forEach(id => { if (an.resPt[id] !== k.pt[id]) ecarts.push('réseau de ' + id + ' : ' + an.resPt[id]); });
  if (k.pc) an.pieces.forEach(p => { const rp = an.resPiece[p.id] || {}; if (rp.res !== k.pc || rp.contredit) ecarts.push('pièce ' + p.id + ' : ' + rp.res + (rp.contredit ? ', contredite' : '')); });
  (an.controles || []).forEach(x => { if ((k.sans || []).indexOf(x.cle.split(':')[0]) >= 0) ecarts.push('contrôle ' + x.cle); });
  /* m151 : rappels d'une destination nommée comme un puits (contrôles « destpuits »), mot pour mot, de niveau « info », aucun autre */
  const rap = (an.controles || []).filter(x => x.cle.split(':')[0] === 'destpuits').map(x => x.niveau + ' ' + x.txt);
  if (JSON.stringify(rap) !== JSON.stringify((k.info || []).map(t => 'info ' + t))) ecarts.push('rappels : ' + (rap.length ? rap.join(' / ') : 'aucun'));
  R.ok(et === k.et && !ecarts.length && c === k.c, k.n + ' : ' + et + ' | ' + c + (ecarts.length ? ' | ' + ecarts.join(' ; ') : ''));
});

/* ---------- m251 : ouvrage au réseau non déterminé (D2), conseil d'un exutoire non dessiné (D3) ----------
   lu : l'ouvrage id (réseau, puis ses anomalies : texte, nature, réseau, état s'il n'est pas « retenue ») et la conclusion ; juge un lot :
   [légende, croquis, attendu, ouvrage (O), mode] ; un résultat, avec le premier écart */
const lu = (d, id, mode) => { const an = V.analyser(d, mode || 'edl'), L = V.anomaliesDoc(d, an);
  return an.resPt[id] + ' | ' + (L.filter(a => a.objId === id).map(a => a.obs + (a.nc ? ' NC ' : ' réserve ') + a.reseau + (a.st === 'retenue' ? '' : ' ' + a.st)).sort().join(', ') || '-') + ' | ' + V.conclusion(L, an); };
const lot = (n, l, f) => { const mal = []; l.forEach(x => { const v = (f || (y => lu(copie(y[1]), y[3] || 'O', y[4])))(x); if (v !== x[2]) mal.push(x[0] + ' : ' + v + ' au lieu de ' + x[2]); });
  R.ok(l.length && !mal.length, n + ' (' + l.length + ' croquis)' + (mal.length ? ' : ' + mal.length + ' écarts ; ' + mal[0].slice(0, 420) : '')); };
/* appareils app reliés à l'ouvrage O (type t, champs p) par des tuyaux sans réseau, puis les objets o et les tracés l de la suite */
const TR = (n, v, res, sens, p) => [n, 'tr', res || '', '', v, sens || 0, p], COL = r => ['C', 'col', r, '', [[-10, 0], 'J', [10, 0]]], J = ['J', 'jonction', 0, 0, {}];
const ouv = (t, app, p, o, l) => doc({o: app.map((a, i) => ['s' + i, a, i * 4, 8]).concat([['O', t, 0, 4, p]], o || []), l: app.map((a, i) => TR('L' + i, ['s' + i, 'O'])).concat(l || [])});
const DEF = {tampon: 'beton', cunette: 'non'}, DEF2 = {tampon: 'absent', acces: 'non'}, LIB = {regard: 'Regard', boite: 'Boîte de branchement'};
/* attendus des défauts DEF et DEF2 : jugés comme en EP, ou comme en EU (avant ce correctif, pour toutes les eaux) */
const eEP = (l, r) => (r || 'INC') + ' | ' + l + ' : tampon béton réserve EP | ', eEU = (l, r) => (r || 'INC') + ' | ' + l + ' : sans cunette NC EU, ' + l + ' : tampon béton NC EU | non_conformes';
const e2 = (l, r) => 'INC | ' + l + ' : non accessible NC ' + r + ', ' + l + ' : sans tampon NC ' + r + ' arbitrer | non_conformes';
(function(){
  const EAUX = [['descente', ['descente'], 1], ['grille et siphon de sol', ['grille', 'siphon_sol'], 1], ['WC', ['wc'], 0], ['WC et descente', ['wc', 'descente'], 0], ['aucune eau', [], 0]];
  const SUITE = [['sans suite', [], []], ['extrémité libre', [], [TR('S', ['O', [0, 0]])]], ['second regard sans suite', [['O2', 'regard', 0, 0]], [TR('S', ['O', 'O2'])]]], cas = [], cas2 = [];
  ['regard', 'boite'].forEach(t => EAUX.forEach(([n, app, ep]) => SUITE.forEach(([ns, o, l]) => ['edl', 'avp'].forEach(m => { const g = LIB[t] + ', ' + n + ', ' + ns + ', ' + m;
    cas.push([g, ouv(t, app, DEF, o, l), ep ? eEP(LIB[t]) + 'incomplet' : eEU(LIB[t]), 'O', m]); cas2.push([g, ouv(t, app, DEF2, o, l), e2(LIB[t], ep ? 'EP' : 'EU'), 'O', m]); }))));
  lot('réseau non déterminé, tampon béton et sans cunette : réserve et rien si l\'ouvrage ne reçoit que des EP (« À compléter »), non conformes s\'il reçoit des EU, les deux ou rien', cas);
  lot('réseau non déterminé, sans tampon (à arbitrer) et non accessible (NC) : en EP s\'il ne reçoit que des EP, en EU sinon', cas2);
  /* exutoire trouvé ensuite : la nature suit le réseau trouvé, quelles que soient les eaux */
  lot('exutoire dessiné ensuite : la nature suit le réseau trouvé', ['regard', 'boite'].reduce((c, t) => c.concat([['descente'], ['wc']].reduce((k, app) => k.concat(['EU', 'EP'].map(r => {
    const l = LIB[t] + ' ' + r, fin = (app[0] === 'wc') === (r === 'EU') && r === 'EP' ? (t === 'boite' ? 'reserves' : 'boite') : 'non_conformes';
    return [app[0] + ', ' + l, ouv(t, app, DEF, [J], [TR('S', ['O', 'J']), COL(r)]), r === 'EP' ? eEP(l, 'EP') + fin : eEU(l, 'EU')]; })), [])), []));
  /* ce qui arrive à l'ouvrage, en remontant les tuyaux : dans leur sens quand il est indiqué, sinon partout */
  const R1 = (x, y, id) => [id || 'O1', 'regard', x, y, DEF], EU = eEU('Regard'), EP = eEP('Regard');
  lot('réseau non déterminé : les eaux que l\'ouvrage reçoit, en remontant les tuyaux', [
    ['descente par un premier regard', doc({o: [['s', 'descente', 0, 12], R1(0, 8), ['O', 'regard', 0, 4, DEF]], l: [TR('a', ['s', 'O1']), TR('b', ['O1', 'O'])]}), EP + 'incomplet'],
    ['le premier regard lui-même', doc({o: [['s', 'descente', 0, 12], R1(0, 8), ['O', 'regard', 0, 4, DEF]], l: [TR('a', ['s', 'O1']), TR('b', ['O1', 'O'])]}), EP + 'incomplet', 'O1'],
    ['drain de collecte seul', doc({o: [['O', 'regard', 0, 4, DEF]], l: [TR('T', [[8, 4], 'O'], '', 1, {drain: 'collecte', meth: ['eau']})]}), EP + 'incomplet'],
    ['WC d\'un second regard, tuyau sans sens', ouv('regard', ['descente'], DEF, [R1(4, 4), ['w', 'wc', 4, 8]], [TR('a', ['O', 'O1']), TR('b', ['w', 'O1'])]), EU],
    ['WC d\'un second regard en aval (sens indiqué)', ouv('regard', ['descente'], DEF, [R1(4, 4), ['w', 'wc', 4, 8]], [TR('a', ['O', 'O1'], '', 1), TR('b', ['w', 'O1'])]), EP + 'non_conformes'],
    ['ce second regard, qui reçoit les deux', ouv('regard', ['descente'], DEF, [R1(4, 4), ['w', 'wc', 4, 8]], [TR('a', ['O', 'O1'], '', 1), TR('b', ['w', 'O1'])]), EU, 'O1'],
    ['regard public « EU » au bout, tuyau sans sens', ouv('regard', ['descente'], DEF, [['P', 'regard_pub', 0, 0, {res: 'EU'}]], [TR('a', ['O', 'P'])]), EP + 'incomplet'],
    ['regard public au bout, où arrive aussi un WC, tuyaux sans sens', ouv('regard', ['descente'], DEF, [['P', 'regard_pub', 0, 0], ['w', 'wc', 4, 4]], [TR('a', ['O', 'P']), TR('b', ['w', 'P'])]), EP + 'incomplet'],
    ['arrivée « Tronçon EU » d\'un voisin par un second regard', ouv('regard', ['descente'], DEF, [R1(4, 4)], [TR('a', ['O1', 'O']), TR('b', [[8, 4], 'O1'], 'EU', 1)]), EU],
    ['réseau présumé EU (« Tronçon EU » en aval, sens indiqué)', ouv('regard', ['descente'], DEF, [['P', 'regard', 0, 2]], [TR('a', ['O', 'P'], '', 1), TR('b', ['P', [0, 0]], 'EU', 1)]), EU],
    ['réseau présumé EP (« Tronçon EP » en aval)', ouv('regard', ['descente'], DEF, [['P', 'regard', 0, 2]], [TR('a', ['O', 'P']), TR('b', ['P', [0, 0]], 'EP')]), EP + 'reserves'],
    ['trop-plein d\'un puisard qui reçoit une descente', doc({o: [['s', 'descente', 0, 8], ['P', 'puisard', 0, 6], ['O', 'regard', 0, 4, DEF]], l: [TR('a', ['s', 'P']), TR('b', ['P', 'O'], '', 1)]}), EP + 'reserves'],
    ['trop-plein d\'un puisard qui reçoit un WC', doc({o: [['s', 'wc', 0, 8], ['P', 'puisard', 0, 6], ['O', 'regard', 0, 4, DEF]], l: [TR('a', ['s', 'P']), TR('b', ['P', 'O'], '', 1)]}), EU],
    ['sortie d\'une boîte unitaire, sans autre appareil', ouv('regard', ['descente'], DEF, [['B', 'boite', 4, 4, {res: 'UN'}]], [TR('a', ['B', 'O'], '', 1)]), EU],
    ['tuyau venu d\'un regard de collecteur EP, où un WC se jette plus loin', ouv('regard', ['descente'], DEF, [['P', 'regard_pub', 4, 0], ['J', 'jonction', 0, 0, {}], ['w', 'wc', 0, 2]], [TR('a', ['P', 'O'], '', 1), TR('b', ['w', 'J']), ['C', 'col', 'EP', '', [[-10, 0], 'J', 'P', [10, 0]]]]), EP + 'non_conformes'],
    /* une fosse septique en amont, ses appareils non dessinés : des eaux usées (constat relevé pendant les relectures) */
    ['fosse septique sans appareil', ouv('regard', ['descente'], DEF, [['F', 'fosse', 4, 8]], [TR('a', ['F', 'O'])]), EU],
    ['fosse septique sans appareil, sens indiqué', ouv('regard', ['descente'], DEF, [['F', 'fosse', 4, 8]], [TR('a', ['F', 'O'], '', 1)]), EU],
    ['fosse septique sans appareil, par un second regard', ouv('regard', ['descente'], DEF, [R1(4, 4), ['F', 'fosse', 4, 8]], [TR('a', ['O1', 'O']), TR('b', ['F', 'O1'])]), EU],
    ['descente par une fosse septique', doc({o: [['s', 'descente', 0, 12], ['F', 'fosse', 0, 8], ['O', 'regard', 0, 4, DEF]], l: [TR('a', ['s', 'F']), TR('b', ['F', 'O'])]}), EU],
    ['fosse septique en aval (sens indiqué, témoin)', ouv('regard', ['descente'], DEF, [['F', 'fosse', 0, 0]], [TR('a', ['O', 'F'], '', 1)]), EP + 'incomplet'],
    ['sortie d\'une boîte « EU » qui reçoit une descente', doc({o: [['s', 'descente', 0, 8], ['B', 'boite', 0, 6, {res: 'EU'}], ['O', 'regard', 0, 4, DEF]], l: [TR('a', ['s', 'B']), TR('b', ['B', 'O'], '', 1)]}), EU],
  ]);
  /* nature choisie par l'opérateur ou réglée dans le barème du croquis : gardée ; le tampon béton est imposé, son réglage est ignoré */
  const avec = (d, o) => Object.assign(d, o), D1 = () => ouv('regard', ['descente'], DEF), D3 = () => ouv('regard', ['descente'], DEF2), bar = regles => ({bareme: {v: 1, regles, manu: {}}});
  lot('réseau non déterminé, descente seule : nature choisie ou réglée gardée', [
    ['tampon béton choisi NC, cunette choisie NC', avec(D1(), {decisions: {'tampon:O': {nc: true}, 'cunette:O': {nc: true}}}), 'INC | Regard : sans cunette NC EP, Regard : tampon béton NC EP | non_conformes'],
    ['cunette choisie en réserve', avec(D1(), {decisions: {'cunette:O': {nc: false, natFixe: true}}}), 'INC | Regard : sans cunette réserve EP, Regard : tampon béton réserve EP | incomplet'],
    ['cunette choisie NC, puis collecteur EP dessiné : rien, comme avant (témoin)', avec(ouv('regard', ['descente'], {cunette: 'non'}, [J], [TR('S', ['O', 'J']), COL('EP')]), {decisions: {'cunette:O': {nc: true}}}), 'EP | - | boite'],
    ['WC, tampon béton choisi en réserve (témoin)', avec(ouv('regard', ['wc'], {tampon: 'beton'}), {decisions: {'tampon:O': {nc: false}}}), 'INC | Regard : tampon béton réserve EU | incomplet'],
    ['barème : tampon béton (imposé), sans cunette en réserve', avec(D1(), bar({tampon: 'nc', cunette: 'reserve'})), EP + 'incomplet'],
    ['barème : sans tampon NC, non accessible en réserve', avec(D3(), bar({sanstampon: 'nc', acces: 'reserve'})), 'INC | Regard : non accessible réserve EP, Regard : sans tampon NC EP | non_conformes'],
  ]);
  /* dossier : l'enregistrement que le croquis avait créé NC en EU suit (tampon : EP, réserve, nature laissée à la règle de l'application ;
     cunette : retiré) ; une nature fixée par l'opérateur reste */
  const rec = (cle, obs, preco, o) => Object.assign({id: 'r1', reseau: 'EU', observation: obs, preconisation: preco, nc: true, installation: '', photos: [], croquis: {cle, objId: 'O', auto: {obs, preco, reseau: 'EU', nc: true, installation: ''}}}, o);
  const tamp = o => rec('tampon:O', 'Regard : tampon béton', 'Remplacement du tampon béton par un tampon fonte', o), cun = o => rec('cunette:O', 'Regard : sans cunette', 'Création d\'une cunette', o);
  const suivi = x => { const r = x[1], ops = V.reconcilier(ouv('regard', ['descente'], /^cun/.test(r.croquis.cle) ? {cunette: 'non'} : {tampon: 'beton'}), null, [r]); ops.maj.forEach(m => Object.assign(r, m.champs));
    return ops.retirer.length ? 'retiré' : r.reseau + ' ' + (V.ncAnomalie(r) ? 'NC' : 'réserve') + (r.croquis.orpheline ? ', gardé hors du dessin' : '') + ' ; créées ' + ops.creer.length; };
  lot('dossier repris : tampon béton ou cunette d\'un regard au réseau non déterminé qui ne reçoit qu\'une descente', [['tampon béton, enregistrement intact', tamp({}), 'EP réserve ; créées 0'], ['tampon béton, nature fixée par l\'opérateur', tamp({natFixe: true}), 'EP NC ; créées 0'],
    ['cunette, enregistrement intact', cun({}), 'retiré'], ['cunette, nature fixée par l\'opérateur', cun({natFixe: true}), 'EU NC, gardé hors du dessin ; créées 0']], suivi);
})();

/* m251 (D3) : le conseil suit le bout du tracé. dits : « exutoire non dessiné » de la source s (contrôle, puis fiche ; « - » sinon), puis les
   boîtes au réseau à indiquer */
const BO = 'boîte', TRC = 'tracé', TRO = 'tronçon', DIT = {[BO]: ['prolonger le tracé ou indiquer le réseau de la boîte', 'prolongez le tracé ou indiquez le réseau de la boîte'],
  [TRC]: ['prolonger le tracé', 'prolongez le tracé'], [TRO]: ['prolonger le tracé ou indiquer le réseau du tronçon', 'prolongez le tracé ou indiquez le réseau du tronçon']};
const dits = (d, mode, id) => { const an = V.analyser(d, mode || 'edl'), L = V.anomaliesDoc(d, an), s = id || 's', c = an.controles.filter(x => x.cle === 'exu:' + s), f = V.etatSource(d, an, L, mode || 'edl', s);
  const k = c.length === 1 && c[0].niveau === 'manque' ? Object.keys(DIT).find(q => c[0].txt.endsWith(' : exutoire non dessiné (' + DIT[q][0] + ')')) || c[0].txt : c.length ? c.length + ' messages' : '-';
  const g = /^Exutoire non dessiné/.test(f.txt) ? Object.keys(DIT).find(q => f.txt === 'Exutoire non dessiné : ' + DIT[q][1] && f.cls === 'att') || f.txt : '-';
  return (k === g ? k : k + ' / fiche ' + g) + ' ; ' + (an.controles.filter(x => /^boiteres:/.test(x.cle)).map(x => x.cle.slice(9)).join(' ') || '-') + (an.resObj[s].etat === 'ok' ? ' ; ' + an.resObj[s].res : ''); };
const jug = x => dits(copie(x[1]), x[3], x[4]);
(function(){
  const bout = (o, res, sens, src) => doc({o: [['s', src || 'wc', 0, 8]].concat(o), l: o.length ? [TR('L', ['s', 'E'], res, sens)] : [TR('L', ['s', [0, 0]], res, sens)]}), E = (t, p) => [['E', t, 0, 0, p]];
  const main = d => { d.el.forEach(e => { if (e.t === 'jonction') e.auto = false; }); return d; }, cas = [];
  ['wc', 'descente'].forEach(src => { const r0 = src === 'wc' ? 'EU' : 'EP'; ['', 'EU', 'EP'].forEach(res => [0, 1].forEach(sens => ['edl', 'avp'].forEach(m => {
    const g = src + ', « ' + (res ? 'Tronçon ' + res : 'Déduit') + ' », sens ' + sens + ', ' + m + ', bout : ', obj = (res ? TRC : TRO) + ' ; -';
    cas.push([g + 'boîte', bout(E('boite'), res, sens, src), BO + ' ; E', m], [g + 'regard', bout(E('regard'), res, sens, src), obj, m], [g + 'regard public', bout(E('regard_pub'), res, sens, src), obj, m],
      [g + 'regard public « EU »', bout(E('regard_pub', {res: 'EU'}), res, sens, src), obj, m], [g + 'raccord posé à la main', main(bout(E('jonction', {}), res, sens, src)), obj, m], [g + 'fosse', bout(E('fosse'), res, sens, src), obj, m],
      [g + 'extrémité libre', bout([], res, sens, src), res ? '- ; - ; ' + res : TRO + ' ; -', m], [g + 'boîte « ' + r0 + ' »', bout(E('boite', {res: r0}), res, sens, src), '- ; - ; ' + r0, m]);
  }))); });
  lot('exutoire non dessiné : le contrôle et la fiche conseillent ce qui aide, d\'après le bout du tracé, et la boîte au réseau à indiquer est dite', cas, jug);
  /* bout absent de l'analyse : ouvrage « À supprimer » sur l'avant-projet, appareil « Projet » sur l'état des lieux */
  lot('exutoire non dessiné, ouvrage du bout absent de l\'analyse : le conseil suit le tuyau', [].concat(...['regard', 'boite', 'puits'].map(t => ['', 'EU'].map(q => [t + ' « À supprimer », avant-projet, « ' + q + ' »', bout(E(t, {st: 'supprimer'}), q), (q ? TRC : TRO) + ' ; -', 'avp'])))
    .concat(['', 'EU'].map(q => ['évier « Projet », état des lieux, « ' + q + ' »', bout(E('evier', {st: 'projet'}), q), (q ? TRC : TRO) + ' ; -', 'edl'])), jug);
  const deux = (l, o) => doc({o: [['s', 'wc', 0, 8], ['s2', 'evier', 4, 8], ['B', 'boite', 0, 2]].concat(o || []), l});
  const partage = q => deux([TR('a', ['s', 'B'], q), TR('b', ['s2', 'B'], q)]), amont = q => deux([TR('a', ['s', 'B'], q), TR('b', ['s2', 'R2'], q), TR('c', ['R2', 'B'], q)], [['R2', 'regard', 4, 4]]);
  const voisine = (q, t) => deux([TR('a', ['s', 'R'], q), TR('b', ['s2', 'B'], q), TR('c', ['B', 'R'], q), TR('d', ['R', 'P'], q)], [['R', 'regard', 0, 1], ['P', t, 0, 0]]);
  const passe = (q, fin) => doc({o: [['s', 'wc', 0, 8], ['B', 'boite', 0, 4]].concat(fin ? [['R', fin, 0, 0]] : []), l: [TR('a', ['s', 'B'], q), TR('b', ['B', fin ? 'R' : [0, 0]], q)]});
  const fourche = (q1, q2, o) => doc({o: [['s', 'wc', 0, 8], ['R', 'regard', 0, 4], ['E', o || 'regard', 3, 0]], l: [TR('a', ['s', 'R'], q1), TR('b', ['R', 'E'], q2), TR('c', ['R', [-3, 0]], '')]});
  lot('exutoire non dessiné : appareils, boîtes et branches', [
    ['boîte partagée par deux appareils, « Tronçon EU »', partage('EU'), BO + ' ; B'], ['la même, le second appareil', partage('EU'), BO + ' ; B', 'edl', 's2'], ['la même, « Déduit »', partage(''), BO + ' ; B'],
    ['second appareil par un regard', amont('EU'), BO + ' ; B'], ['ce second appareil', amont('EU'), BO + ' ; B', 'edl', 's2'],
    ['appareils en chaîne', deux([TR('a', ['s', 's2'], 'EU'), TR('b', ['s2', 'B'], 'EU')]), BO + ' ; B'],
    ['boîte du voisin en amont, regard public au bout, « Tronçon EU »', voisine('EU', 'regard_pub'), TRC + ' ; -'], ['le voisin', voisine('EU', 'regard_pub'), TRC + ' ; -', 'edl', 's2'],
    ['boîte du voisin en amont, « Déduit » (contrôle de sa boîte, comme avant)', voisine('', 'regard_pub'), TRO + ' ; B'],
    ['boîte puis regard, « Tronçon EU »', passe('EU', 'regard'), TRC + ' ; -'], ['boîte puis regard, « Déduit »', passe('', 'regard'), TRO + ' ; B'], ['boîte puis extrémité libre, « Déduit »', passe(''), TRO + ' ; B'],
    ['boîte puis extrémité libre, « Tronçon EU »', passe('EU'), '- ; - ; EU'],
    ['regard au bout d\'un « Tronçon EU », seconde branche libre « Déduit »', fourche('', 'EU'), TRO + ' ; -'], ['boîte au bout d\'un « Tronçon EU », seconde branche libre', fourche('', 'EU', 'boite'), BO + ' ; E'],
    ['drain de collecte jusqu\'à une boîte', doc({o: [['s', 'descente', 0, 8], ['B', 'boite', 0, 0]], l: [TR('a', ['s', [0, 6]], 'EP'), TR('T', [[8, 0], 'B'], 'EP', 1, {drain: 'collecte', meth: ['eau']})]}), BO + ' ; B', 'edl', 'T'],
    ['drain de collecte jusqu\'à un regard', doc({o: [['B', 'regard', 0, 0]], l: [TR('T', [[8, 0], 'B'], 'EP', 1, {drain: 'collecte', meth: ['eau']})]}), TRC + ' ; -', 'edl', 'T'],
  ], jug);
  /* suivre le conseil : plus de message, ni de boîte au réseau à indiquer */
  const col = (d, a) => { d.el.push({id: 'J', k: 'pt', t: 'jonction', x: 0, y: -4, p: {st: 'existant'}, lab: {off: true}}); [['N', 'tr', [{x: 0, y: 0, a}, {x: 0, y: -4, a: 'J'}]], ['C', 'col', [{x: -9, y: -4, a: null}, {x: 0, y: -4, a: 'J'}, {x: 9, y: -4, a: null}]]]
    .forEach(([id, t, v]) => d.el.push({id, k: 'ln', t, v, p: t === 'col' ? {res: 'EU', gest: 'D', st: 'existant'} : {res: '', st: 'existant', sens: 0, obs: ''}, lab: {off: true}})); return d; };
  const nomme = d => { d.el.find(e => e.t === 'boite').p.res = 'EU'; return d; }, indique = d => { d.el.find(e => e.id === 'L').p.res = 'EU'; return d; }, OK = '- ; - ; EU';
  lot('suivre le conseil règle le contrôle', [].concat(...['', 'EU'].map(q => [['boîte, réseau indiqué, « ' + q + ' »', nomme(bout(E('boite'), q)), OK], ['boîte, tracé prolongé, « ' + q + ' »', col(bout(E('boite'), q), 'E'), OK], ['regard, tracé prolongé, « ' + q + ' »', col(bout(E('regard'), q), 'E'), OK],
    ['regard public, tracé prolongé, « ' + q + ' »', col(bout(E('regard_pub'), q), 'E'), OK], ['boîte partagée, réseau indiqué, « ' + q + ' »', nomme(partage(q)), OK]]), [['extrémité libre, réseau du tronçon indiqué', indique(bout([], '')), OK]]), jug);
})();

/* ---------- m265 (Q61 a du 23 déc. 2026) : une boîte B au réseau indiqué, puis un regard public V au réseau contraire ----------
   Les ouvrages du même branchement (O) restent jugés au réseau de la boîte : aucune de leurs non-conformités ne disparaît, aucune ne s'ajoute.
   rejet : ce que dit la source s (ses anomalies, puis sa fiche) ; « présumé » quand seul un tuyau dit le réseau qui suit le regard public */
(function(){
  const B = (res, id, x) => [id || 'B', 'boite', x || 0, 0, {res}], P = res => ['V', 'regard_pub', 0, -4, res ? {res} : {}], LIBRE = res => TR('Q', ['V', [0, -8]], res, 1);
  const suite = (app, res, pub, sens, l) => ouv('regard', [app], DEF, [B(res), P(pub)], [TR('M', ['O', 'B'], '', sens), TR('N', ['B', 'V'], '', sens)].concat(l || []));
  const EU = eEU('Regard EU', 'EU'), EP = eEP('Regard EP', 'EP') + 'non_conformes', RES2 = {bareme: {v: 1, regles: {'boite-col': 'reserve', 'eu-ep': 'reserve'}, manu: {}}};
  lot('regard du branchement, tampon béton et sans cunette, boîte suivie d\'un regard public à l\'autre réseau : jugé au réseau de la boîte, comme avant', [
    ['WC, boîte « EU », regard public « EP »', suite('wc', 'EU', 'EP'), EU], ['même dessin, avant-projet', suite('wc', 'EU', 'EP'), EU, 'O', 'avp'], ['même dessin, tuyaux orientés', suite('wc', 'EU', 'EP', 1), EU],
    ['même dessin, « boite-col » et « eu-ep » réglées en réserve', Object.assign(suite('wc', 'EU', 'EP'), RES2), EU], ['tuyau « EP » après le regard public', suite('wc', 'EU', '', 0, [LIBRE('EP')]), EU],
    ['regard entre la boîte et le regard public', doc({o: [['s', 'wc', 0, 8], ['B', 'boite', 0, 4, {res: 'EU'}], ['O', 'regard', 0, 0, DEF], P('EP')], l: [TR('a', ['s', 'B']), TR('b', ['B', 'O']), TR('c', ['O', 'V'])]}), EU],
    ['deux boîtes « EU », une seule au regard public « EP »', ouv('regard', ['wc'], DEF, [B('EU'), B('EU', 'B2', 4), P('EP')], [TR('M', ['O', 'B']), TR('M2', ['O', 'B2']), TR('N', ['B', 'V'])]), EU],
    ['descente, boîte « EP », regard public « EU »', suite('descente', 'EP', 'EU'), EP], ['même dessin, tuyau « EU » après le regard public', suite('descente', 'EP', '', 0, [LIBRE('EU')]), EP],
    ['témoin, collecteur EP après la boîte (m251)', ouv('regard', ['wc'], DEF, [B('EU'), ['J', 'jonction', 0, -4, {}]], [TR('M', ['O', 'B']), TR('N', ['B', 'J']), ['C', 'col', 'EP', '', [[-10, -4], 'J', [10, -4]]]]), EP],
  ]);
  /* regard O sans suite, au réseau non déterminé : la descente s seule y vient (sens indiqué), sa boîte « EP » est plus loin (m251, D2) */
  const seul = (pub, l, par) => doc({o: [['s', 'descente', 0, 8], ['O', 'regard', 8, 4, DEF], B('EP'), P(pub)].concat(par ? [['R3', 'regard', 0, 4]] : []),
    l: (par ? [TR('a', ['s', 'R3']), TR('b', ['R3', 'B']), TR('c', ['R3', 'O'], '', 1)] : [TR('b', ['s', 'B']), TR('c', ['s', 'O'], '', 1)]).concat([TR('d', ['B', 'V'])], l || [])}), INC = eEP('Regard') + 'non_conformes';
  lot('regard au réseau non déterminé qui ne reçoit qu\'une descente, dont la boîte « EP » va au réseau EU : ses défauts restent jugés comme en EP', [
    ['tuyau « EU » après le regard public', seul('', [LIBRE('EU')]), INC], ['regard public « EU »', seul('EU'), INC], ['par un premier regard, regard public « EU »', seul('EU', [], true), INC], ['par un premier regard, tuyau « EU » après le regard public', seul('', [LIBRE('EU')], true), INC],
  ]);
  const rejet = y => { const d = copie(y[1]), an = V.analyser(d, 'edl'), L = V.anomaliesDoc(d, an); return L.filter(a => a.objId === 's').map(a => a.obs).join(', ') + ' | ' + V.etatSource(d, an, L, 'edl', 's').txt; };
  const tp = (pub, l, o) => doc({o: [['s', 'descente', 0, 8], ['I', 'puisard', 0, 4], B('EP'), P(pub)].concat(o || []), l: [TR('a', ['s', 'I']), TR('b', ['I', 'B']), TR('c', ['B', 'V'])].concat(l || [])});
  const INF = {drain: 'infiltration'}, dr = doc({o: [['s', 'descente', 0, 8], ['J', 'jonction', 0, 4, {}], ['K', 'jonction', 4, 4, {}], B('EP', 'B', 4), ['V', 'regard_pub', 4, -4]],
    l: [TR('a', ['s', 'J']), TR('T', ['J', 'K'], '', 0, INF), TR('b', ['K', 'B']), TR('c', ['B', 'V']), TR('Q', ['V', [4, -8]], 'EU', 1)]});
  const DN = 'Descente EP : rejet au réseau EU', FI = (p, o) => 'Rejet : ' + (o || 'puisard (infiltration) et, par le trop-plein') + ', réseau EU départemental' + (p ? ' (d\'après le tronçon)' : '') + ' · anomalie n° 1';
  lot('rejet atteint au-delà d\'un puisard ou d\'un drain d\'infiltration, après une boîte « EP » : « (présumé) » quand seul un tuyau le dit', [
    ['trop-plein, tuyau « EU » après le regard public', tp('', [LIBRE('EU')]), DN + ' (présumé) | ' + FI(1)], ['trop-plein, regard public « EU »', tp('EU'), DN + ' | ' + FI()],
    ['trop-plein, deux boîtes « EP » : un tuyau « EU », un regard public « EU »', tp('', [LIBRE('EU'), TR('e', ['I', 'B2']), TR('f', ['B2', 'V2'])], [B('EP', 'B2', 6), ['V2', 'regard_pub', 6, -4, {res: 'EU'}]]), DN + ' | ' + FI()],
    ['drain d\'infiltration, tuyau « EU » après le regard public', dr, DN + ' (présumé) | ' + FI(1, 'dispersion dans le sol et, au-delà du drain')],
  ], rejet);
})();
R.fin();
