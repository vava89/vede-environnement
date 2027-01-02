// Avant-projet (sans navigateur ; plan PDF par la bibliothèque PDF de l'application ; croquis fictifs, 12 rue Fictive, Ville-Exemple).
// usage : node tests/vm/avant-projet.js [-v] [--app=<dossier>] [--empreintes]
// s1 à s6 (m80b) : WC « Tronçon EU » > R1, ancienne sortie de R1, tuyau « Projet » de R1 au collecteur EU : sortie « Tronçon EP » gardée
// laissée libre (signalée : Contrôles et « Contrôle de l'avant-projet » du plan ; avant : « Après travaux, le dessin ne fait plus apparaître
// d'anomalie de raccordement »), passée « À supprimer », « Tronçon EU », sans réseau, arrivée EP orientée vers R1 (rien de signalé), arrivée
// EP non orientée (lue comme une sortie : signalée).
// l1, l2 (m80d) : fosse « À supprimer » entre deux tuyaux (raccordement direct) : pas d'« extrémité libre » ; tuyau seul sur la fosse
// supprimée : l'extrémité libre reste signalée.
// s7 (m82) : deux anciennes sorties (EP et unitaire) : textes au pluriel, dans les Contrôles et sur le plan.
// p1 (m82) : boîte « Projet » où se rejoignent des tuyaux existants (WC, douche, branchement) : sur l'état des lieux, ils restent raccordés
// au collecteur et ne sont pas des extrémités libres.
// p2 (m83) : tuyau existant « Tronçon EP » d'un WC fini seul sur un regard « Projet » : sur l'état des lieux, une extrémité libre (EP présumé,
// NC). p3 (m83) : regard « Projet » au milieu d'un tuyau existant : l'état des lieux est celui du même dessin sans lui (même boîte, même
// « pas de boîte », le message « le dessin le relie à » une seule fois). p4 (m84) : attente « Tronçon EU » vers un lavabo « Projet » : sur
// l'état des lieux, une arrivée, pas une sortie : la fosse en série reste comptée.
// p5, p6 (m95) : raccord au milieu d'un tuyau existant, d'où part un tuyau « Projet » (état des lieux) ou une branche « À supprimer »
// (avant-projet) : même analyse que sans le raccord (échouent sur ba2d32a).
// c1 à c4 (m97) : conclusion choisie dans le constat, donnée par l'hôte (conclusionConstat) : le plan de l'état des lieux l'imprime
// (« Conclusion du constat : … », échouent sur 0a317cc) ; une valeur que le constat ne peut pas choisir (« À compléter ») ou rien :
// « Conclusion proposée : … » d'après le dessin (témoins) ; l'avant-projet n'imprime pas de conclusion (témoin).
// a1 à a12 (m136, défaut J1 de la relecture de la v1.7.1 ; consigne du 13 nov. 2026 : une anomalie à arbitrer n'est jamais comptée
// conforme) : tableau « Contrôle de l'avant-projet » du plan PDF quand le projet garde (ou crée, a11) une anomalie de raccordement restée
// « à arbitrer ».
// a1 : descente vers une destination « Fossé » aux EP à arbitrer, sans décision : « À arbitrer après travaux : Descente EP : rejet dans
// le fossé (retenir ou écarter l'anomalie dans Contrôles) », pas « ne fait plus apparaître d'anomalie de raccordement ». a2 : écartée,
// la phrase seule (témoin). a3 : retenue, « Reste après travaux » seul (témoin). a4 : fosse septique peut-être traversée (à arbitrer
// d'office), vers un WC (fosse:F) ou une descente (ep-fosse). a5 : anomalie mise « À arbitrer » à la main : WC vers une boîte EP
// (eu-ep), descente vers un puits (ep-puits). a6 : WC vers l'EP retenu et corrigé par le projet, descente vers le fossé à arbitrer
// gardée : la seule ligne « À arbitrer après travaux », aussi en mode intégré (dossier tiré de reconcilier). a7 (témoin) : le projet
// supprime le rejet à arbitrer : la phrase. a8 : mode intégré hors de l'éditeur, dossier vide : comme a1 ; enregistrement créé quand
// l'anomalie était retenue, puis remise à arbitrer : hors de l'éditeur, elle reste retenue (« Reste après travaux », inchangé, témoin) ;
// dans l'éditeur, « À arbitrer après travaux ». a9 : ordre des lignes : « Reste après travaux », « À arbitrer après travaux », puis
// « Après travaux » des équipements ; en mode intégré, dossier vide : « À reprendre » d'abord. a10 (garde) : boîte de branchement
// manquante et regard sans tampon (défauts d'ouvrage, à arbitrer d'office), anomalie saisie à la main à arbitrer : la phrase seule.
// a11 : descente et destination ajoutées par le seul projet (l'anomalie n'existe qu'après travaux), seule et en mode intégré hors de
// l'éditeur, dossier vide. a12 : destination sans aucun champ (« Autre destination », EP à arbitrer).
// Échouent sur af9c776 (la ligne « À arbitrer après travaux » manque : la phrase la remplace, sauf en a9 où les autres lignes restent
// seules) : a1, a4, a5, a6, a9, a11, a12, et a8 dossier vide et dans l'éditeur. Y passent : les témoins a2, a3, a7, a8 hors de
// l'éditeur avec l'enregistrement, et la garde a10.
// p7 à p12 (m186, souhait 5 de la v1.7.0 ; réponses du 7 nov. 2026 au cadrage) : le plan PDF d'avant-projet ne montre plus les éléments
// « À supprimer » ; seule reste la bulle d'un ouvrage retiré qui porte une préconisation. Les tests lisent les ordres relevés du plan
// (releveurPdf), jamais une image.
// p7 : fosse traversée par un tuyau, fossé, puits (étiquette masquée), autre appareil, WC + lave-mains, membres et porteurs d'étiquettes
// communes, ancienne sortie et drain d'infiltration, tous « À supprimer » : sur l'avant-projet, ni symbole, ni étiquette (même masquée),
// ni texte, ni segment, ni trait à leur place ; ni « À supprimer » ni « Tracé barré » ; aucune ligne de légende qui ne vaut que pour eux.
// Témoins : ces lignes à l'état des lieux ; les éléments gardés (raccord du tuyau projeté compris) ; les étiquettes du porteur et du
// membre gardés ; le tuyau continu au centre de la fosse retirée ; tout à l'état des lieux ; le DXF (calque VEDE-A-SUPPRIMER ; ni
// « À supprimer : » ni « à supprimer » dans ses textes, que seule l'analyse de l'avant-projet donne à texteEtiquette : relecture de m186) ;
// l'empreinte du plan de l'état des lieux et celle de l'avant-projet du même croquis sans « À supprimer ».
// p8 : bulle seule sur une fosse « À supprimer » (préconisation calculée), sur un WC et sur un tuyau « À supprimer » (anomalies saisies à
// la main). Posée d'office : centrée sur l'emplacement, R 0, sans trait, objHors faux (m212 : sur la fosse, où passent deux tuyaux
// gardés, à côté, avec un trait : fauteD1) ; déplacée (place propre de l'avant-projet ou héritée de l'état des lieux) : place gardée,
// trait de rappel parti de l'emplacement ; état des lieux déplacé après le gel de l'avant-projet : elle reste à sa place. Témoin :
// l'empreinte des plans de l'état des lieux.
// p9 : raccord montré ou caché, posé d'office ou à la main, sur les deux plans. Sur l'avant-projet, un raccord posé d'office est caché
// quand il ne relie plus deux tracés gardés (un tuyau gardé et un retiré, deux retirés, piquage retiré sur le collecteur, un seul tuyau
// retiré) ; un raccord posé à la main, quand tous ses tracés sont retirés (deux retirés, un seul tuyau retiré). Témoins : deux tuyaux
// gardés et un retiré ; un tuyau gardé, un « Projet » et un retiré ; piquage « Projet ».
// p10 : un regard « À supprimer » lointain ne compte plus pour l'emprise ni pour l'échelle automatique de l'avant-projet (cartouche
// compris). Témoin : l'état des lieux, l'emprise sans mode et echelleDoc.
// p11 : ligne « Préconisation, voir la page 2 » de l'avant-projet seulement quand une bulle touche le cadre : bulle seule (la ligne),
// WC « Projet » vers une boîte EP (aucune bulle : pas de ligne), seule bulle hors du cadre (pas de ligne ; depuis m233, à l'état des lieux
// non plus : « Anomalie, voir la page 2 »). Témoins : bulle ordinaire (deux plans), cas de a11.
// p12 : générateur, graines 1 à 120 (réglages d'aleatoire, avant-projet pour toutes, étiquettes posées d'office) : aucune marque d'un
// élément retiré ; bulle d'un objet non dessiné de rayon R 0, centrée si posée d'office, à côté si un tuyau toucherait son disque (m212,
// fauteD1) ; légende sans « Tracé barré » ni ligne de bulle sans bulle qui touche le cadre. Témoins : l'empreinte des plans de l'état des
// lieux ; m212 : celle des avant-projets sans les ordres des bulles seules touchées (empreinteHors, relevée sur b62a3a0). m219 : celle
// des plans de l'état des lieux relevée de nouveau (voir p15) ; hors de leurs étiquettes et bulles posées d'office, ceux de 1392438.
// Échouent sur eebfaf3 (avant m186 : 56/98) : p7, p8, p9 (un tuyau gardé et un retiré, deux retirés, piquage retiré, un seul tuyau
// retiré), p10, p11 (bulle seule, WC « Projet », bulle hors du cadre) et p12, sauf leurs témoins. Les empreintes des témoins ont été
// relevées sur eebfaf3 ; --empreintes les affiche. m211 : celle du témoin de p12 a été relevée de nouveau ; seul change, sur les plans des
// graines 31, 89 et 93, l'ordre « triangle » de la flèche du trop-plein d'une infiltration au sol, qui va désormais de l'ouvrage vers ce
// que le trop-plein atteint (elle allait vers l'ouvrage). m231 : quatre empreintes relevées de nouveau (p12, trois ; p15 T3, générateur) :
// seule s'y ajoute, et décale les suivantes, la ligne « Plusieurs réseaux atteints » de la légende (sans elle, les empreintes d'avant).
// m239 : treize de nouveau (p8, p12, trois, p13, p15 T3, trois, p16 T3, cinq) : à la légende seule, les lignes des couleurs de symbole
// qu'aucun tuyau ne montre et l'échantillon d'un type dont le premier objet est « Projet » (les 774 plans du test comparés à c1f3e96).
// m251 : six de nouveau (p7, p8, p12, trois, p15 T3, générateur), les 483 plans comparés à ceux d'avant : page 2, le numéro de l'anomalie
// d'une fosse sur l'appareil dont l'eau la traverse (p7, p8 ; p15, graine 55) ; tampon béton d'un regard au réseau inconnu qui ne reçoit que
// des eaux pluviales, en réserve (p12, graine 19) ; ce qui suit une boîte au réseau indiqué (p12, graines 79, 81 et 89 ; p15, 34 et 47).
// m262 : quatre de nouveau (p12, trois ; p15 T3, générateur), les 480 plans comparés à ceux d'avant : onze changent (p12, graines 36, 95 et
// 111 ; p15, 34, 36 et 56) par la seule couleur d'un té, d'un raccord, d'un regard ou d'un poste posé sur un tuyau qui va vers un drain
// d'infiltration, celle de son étiquette et les lignes de couleur de la légende (sans resDuTuyau, les empreintes d'avant).
// m265 : quatre de nouveau (p12, trois ; p15 T3, générateur), les 480 plans comparés à ceux d'avant : huit changent (p12, graine 34 ; p15,
// graines 5, 34 et 47) par les seules flèches (ordre « triangle ») d'une boîte au réseau indiqué sans collecteur, qui vont vers l'aval : le
// regard public (34), la seule extrémité libre (5, 47).
// p13 (m191, relecture de la v1.7.5) : l'emplacement d'une bulle seule (objet retiré qui porte une préconisation, rayon 0) compte pour
// l'emprise, l'échelle automatique et le dépassement du cadre de l'avant-projet. Regard « À supprimer » à 25 m, échelle automatique : sa
// bulle entière dans le cadre, la ligne « Préconisation, voir la page 2 », comptée par l'aperçu ; l'emprise sans le puisard retiré sans
// préconisation. À l'échelle choisie (1/300, 1/100) : chaque bulle touche le cadre, sinon coupeAvp. Fosse « À supprimer » seule au fond
// du jardin : sa bulle et la ligne. p12 y ajoute la même garde sur le générateur (passe aussi avant m191). Témoin : p10. Échouent sur
// 4655aa0 : p13 (a), (b) aux deux échelles et (c). Témoin de m212 : ces plans d'avant-projet, où aucun tuyau ne touche une bulle seule
// (empreinte relevée sur b62a3a0).
// p14 (m212, limite 3 de m186 ; .claude/conception-mineurs.md, D1 à D3, T1 à T3) : sur l'avant-projet, la bulle seule posée d'office
// dont le disque toucherait un tuyau ou un collecteur dessiné (gardé ou « Projet ») se pose à côté de l'emplacement : aucun tuyau
// touché, bulle entière dans le cadre, trait de rappel parti de l'emplacement, place libre d'« Espacer » la plus proche parmi celles
// qui ne touchent ni étiquette, ni texte, ni symbole, ni bulle, à défaut la plus proche (fauteD1, nRecD1). T1 :
// regard « À supprimer » au milieu d'un tuyau gardé, même place dans l'ordre du disque, la marque de l'aperçu, la forme du compteur de
// chevauchements et d'un relevé à l'autre ; T2 : deux tuyaux en croix, emplacement à 2 mm du cadre (1/100), tuyau « Projet » ; texte
// libre voisin (à égale distance, la place qui ne le touche pas) ; bulle du WC dessiné ; « Espacer » puis le gel. Reprise : deux textes
// libres « Cuisine » de part et d'autre de R (1/100 et 1/200) : le premier anneau sans tuyau les touche, la bulle va à 6,51 mm, aucun
// chevauchement compté par l'aperçu ; « Espacer » puis le gel. Témoins (T3) : tuyau
// « Projet » loin (au centre, sans trait), bulle placée à la main sur le tuyau (gardée), ordres des avant-projets sans la bulle de R et
// plans de l'état des lieux (empreintes relevées sur b62a3a0 ; m243 : celle des plans de l'état des lieux relevée de nouveau, seul y
// change le plan du texte libre « Fictif », que l'étiquette de R, posée d'office, évite).
// Échouent sur b62a3a0 (avant m212 : 112/124) : p8 (a) posée d'office et
// après le gel, p12 (bulles seules) et p14, sauf ses témoins ; sur la première version de m212 (122/124) : les deux textes libres.
// p15 (m219, Q23 a ; .claude/conception-mineurs.md, D1 à D3, T1 à T4) : sur le plan de l'état des lieux, qui ne les dessine pas, les
// éléments « Projet » ne gênent plus les étiquettes ni les bulles posées d'office (obstaclesPlan, placerBulles). T1, regard existant R :
// regard « Projet » tout près, boîte et tuyau « Projet », étiquette d'un « Projet » écrite par l'aperçu de l'avant-projet, bulle posée
// ou d'office d'une anomalie sur un « Projet » : l'étiquette de R et la bulle de m2 (sur R) ont les places du croquis sans ses
// « Projet ». T2 : étiquette d'un regard « Projet » lâchée dans l'aperçu de l'avant-projet, puis « Replacer toutes les étiquettes de
// ce plan » : plan de l'état des lieux inchangé. Témoins (T3, empreintes relevées sur 1392438) : plans d'avant-projet de ces croquis ;
// étiquette de R posée à la main sur le symbole d'un « Projet » (gardée) ; générateur (graines 1 à 60) sans « Projet », ou avec des
// « À supprimer » seuls, plans des deux modes. p12 : l'empreinte des plans de l'état des lieux change (D3 : 44 plans sur 120, par
// leurs seules étiquettes et bulles posées d'office). T4 (reprise, défaut 1 ; D2, voie b) : une place écrite dans e.lab depuis l'aperçu
// de l'état des lieux (« Replacer », gel d'« Espacer ») est prise sans les « Projet » ; l'écran du croquis et le DXF, qui la lisent, la
// montrent sur le symbole d'un « Projet » voisin (accepté). Sur 1392438 (avant m219) : 128/139 ; p15 T1 (5), T2 (2), T4 (3) et le
// témoin de p12 échouent ; sur la première version de m219, 139/139 (T4 fixe son comportement : aucun code changé) ; après : 139/139.
// p16 (m230 ; .claude/conception-mineurs.md, D1 à D4, T1 à T4) : sur le plan de l'état des lieux, la bulle d'une anomalie posée sur un
// raccord que ce plan ne montre pas (raccordsCaches : posé d'office, relié à un second tracé par le seul projet) n'est plus ni posée ni
// un obstacle (placerBulles). T1 (bulle posée d'office ; piquage, prolongement, deux tuyaux « Projet », mode intégré, générateur) et T2
// (bulle placée à la main, par « Espacer », en mode intégré) : la bulle d'un regard voisin est à la place qu'elle a sans elle. Témoins
// (T3, empreintes relevées sur 17de7c6) : état des lieux sans cette anomalie (le raccord caché y reste un obstacle, D4), avant-projet,
// raccord que le plan montre, écran et DXF. T4 (reprise ; D2, voie b de m219) : une place de bulle écrite depuis l'aperçu de l'état des
// lieux (gel d'« Espacer ») est prise sans la bulle que ce plan n'imprime pas ; l'écran du croquis et le DXF, qui dessinent les deux, les
// montrent l'une sur l'autre (accepté ; les deux notices le disent). Sur 17de7c6 (avant m230) : 150/161 ; T1 (5), T2 (3) et T4 (3)
// échouent ; sur la première version de m230, 160/161 (les notices : T4 fixe son comportement, aucun code changé) ; après : 161/161.
// p17 (m265, Q61 a) : WC > boîte « EU » > regard public « EP », et le projet mène la boîte à un regard public « EU ». Ancienne sortie « À
// supprimer » : les deux préconisations au tableau, et rien ne reste après travaux ; gardée : « Reste après travaux : Boîte de branchement
// EU : rejet au réseau EP ». Échouent sur 407b301 (avant m265), qui ne dit rien de la boîte : 157/163 (p17 et les quatre empreintes).
'use strict';
const {charger, rapport, rendus, doc: docSpec, copie} = require('./charger.js');
const {V, ctx, dir} = charger({pdf: true}), R = rapport('avant-projet');
async function textesPdf(doc, o){
  const J0 = ctx.jspdf.jsPDF, txt = [];
  const W = function(){ const d = new J0(...arguments); const ot = d.text; d.text = function(t){ try { txt.push([].concat(t).join(' ')); } catch (e){} return ot.apply(d, arguments); }; return d; };
  W.API = J0.API; ctx.jspdf.jsPDF = W;
  try { await V.pdfPlan(JSON.parse(JSON.stringify(doc)), null, o || {}); } catch (e){ txt.push('ERR ' + e.message); } finally { ctx.jspdf.jsPDF = J0; }
  return txt;
}
function nouveau(){ return V.nouveauDoc({numero: 'F-001', adresse: '12 rue Fictive', commune: 'Ville-Exemple'}); }
function pt(d, id, t, x, y, p, st){ const e = {id, k: 'pt', t, x, y, p: Object.assign(V.defautsPt(t), {meth: ['eau']}, p || {}), lab: null}; if (t === 'jonction'){ e.lab = {off: true}; e.auto = false; } if (st) e.p.st = st; d.el.push(e); return e; }
function ln(d, id, t, res, v, st, sens){ const pos = {}; d.el.forEach(e => { if (e.k === 'pt') pos[e.id] = e; }); const p = Object.assign(V.defautsLn(t, {res: res || ''}), st ? {st} : {}, sens ? {sens} : {}); p.res = t === 'col' ? (res || 'EU') : (res || ''); d.el.push({id, k: 'ln', t, v: v.map(q => typeof q === 'string' ? {x: pos[q].x, y: pos[q].y, a: q} : {x: q[0], y: q[1], a: null}), p, lab: null}); }
function maison(variante){
  const d = nouveau(); pt(d, 'wc', 'wc', 0, 10); pt(d, 'R1', 'regard', 0, 6, {tampon: 'fonte'}); pt(d, 'j', 'jonction', -6, 0, {});
  ln(d, 'tW', 'tr', 'EU', ['wc', 'R1']); ln(d, 'C', 'col', 'EU', [[-12, 0], 'j', [0, 0]]);
  if (variante === 's1' || variante === 's2') ln(d, 'sor', 'tr', 'EP', ['R1', [6, 4]], variante === 's2' ? 'supprimer' : null);
  if (variante === 's3') ln(d, 'sor', 'tr', 'EU', ['R1', [6, 4]]);
  if (variante === 's4') ln(d, 'sor', 'tr', '', ['R1', [6, 4]]);
  if (variante === 's5') ln(d, 'sor', 'tr', 'EP', [[6, 4], 'R1'], null, 1);
  if (variante === 's6') ln(d, 'sor', 'tr', 'EP', [[6, 4], 'R1']);
  if (variante === 's7'){ ln(d, 'sor', 'tr', 'EP', ['R1', [6, 4]]); ln(d, 'sor2', 'tr', 'UN', ['R1', [6, 8]]); }
  ln(d, 'pj', 'tr', '', ['R1', 'j'], 'projet');
  return d;
}
function fosseSupprimee(seul){
  const d = nouveau(); pt(d, 'wc', 'wc', 0, 10); pt(d, 'F', 'fosse', 0, 6, {}, 'supprimer'); pt(d, 'RP', 'regard_pub', 0, 0, {}); pt(d, 'j', 'jonction', 0, 0, {});
  ln(d, 'tW', 'tr', 'EU', ['wc', 'F']);
  if (!seul) ln(d, 'tF', 'tr', 'EU', ['F', 'RP']);
  ln(d, 'C', 'col', 'EU', [[-10, 0], 'RP', [10, 0]]);
  return d;
}
const SORTIE = 'WC : sortie EP laissée libre à côté de l\'exutoire dessiné (la passer « À supprimer », la prolonger, ou indiquer le sens du tracé d\'une arrivée)';
const PDF_S = 'Après travaux : WC garde une sortie EP laissée libre : la passer « À supprimer » ou la raccorder dans le projet', PDF_OK = 'Après travaux, le dessin ne fait plus apparaître d\'anomalie de raccordement.';
/* a1 à a12 (m136) : lignes du tableau « Contrôle de l'avant-projet » (après son en-tête « Contrôle du projet », sans les numéros de page) */
function tableC(txt){ const i = txt.indexOf('Contrôle du projet'); return i < 0 ? ['tableau absent'].concat(txt.filter(t => /^ERR/.test(t))) : txt.slice(i + 1).filter(t => !/^Page \d+ \/ \d+$/.test(t)); }
const ARB = obs => 'À arbitrer après travaux : ' + obs + ' (retenir ou écarter l\'anomalie dans Contrôles)', RESTE = obs => 'Reste après travaux : ' + obs;
const FOSSE = {nom: 'Fossé', ab: 'Fo', art: 'le', ep: 'arbitrer', cst: 'autre'}, FO = 'Descente EP : rejet dans le fossé';
/* descente d reliée à une destination « Fossé » aux EP à arbitrer (le jugement que proposent la palette et « + Nouvelle destination ») ;
   corrige : le projet la raccorde à une boîte EP « Projet » et passe l'ancien tracé « À supprimer » */
function ajoutFosse(d, x, corrige){
  pt(d, 'd', 'descente', x, 10, {cote: 'avant', visitable: 'oui'}); pt(d, 'X', 'exutoire', x, 4, FOSSE);
  ln(d, 'tX', 'tr', '', ['d', 'X'], corrige ? 'supprimer' : null);
  if (corrige){ pt(d, 'BP', 'boite', x + 6, 4, {res: 'EP', tampon: 'fonte'}, 'projet'); ln(d, 'tB', 'tr', '', ['d', 'BP'], 'projet'); }
  return d;
}
function versFosse(dec, corrige){ const d = ajoutFosse(nouveau(), 0, corrige); if (dec) d.decisions['ep-exu:d'] = {st: dec}; return d; }
/* WC w2 relié à une boîte EP (eu-ep, retenue d'office) ; corrige : le projet le raccorde à une boîte EU « Projet » */
function ajoutWcEP(d, x, corrige){
  pt(d, 'w2', 'wc', x, 8); pt(d, 'B2', 'boite', x, 0, {res: 'EP', tampon: 'fonte'});
  ln(d, 'L1', 'tr', '', ['w2', 'B2'], corrige ? 'supprimer' : null);
  if (corrige){ pt(d, 'BU', 'boite', x + 6, 0, {res: 'EU', tampon: 'fonte'}, 'projet'); ln(d, 'L2', 'tr', '', ['w2', 'BU'], 'projet'); }
  return d;
}
/* source s (WC ou descente) → regard R1 → fosse F → regard R3 → sortie laissée libre, avec une arrivée laissée libre dans R1 : la fosse est
   peut-être traversée, « à arbitrer » d'office (fosse:F pour un WC, ep-fosse:s pour une descente) */
function fosseDouteuse(t){
  const r = t === 'wc' ? 'EU' : 'EP', d = nouveau();
  pt(d, 's', t, 0, 12, t === 'wc' ? {} : {cote: 'avant', visitable: 'oui'}); pt(d, 'R1', 'regard', 0, 8, {tampon: 'fonte'}); pt(d, 'F', 'fosse', 0, 5); pt(d, 'R3', 'regard', 0, 2, {tampon: 'fonte'});
  ln(d, 'L1', 'tr', r, ['s', 'R1']); ln(d, 'A', 'tr', r, ['R1', 'F']); ln(d, 'B', 'tr', r, ['F', 'R3']); ln(d, 'S', 'tr', r, ['R3', [0, -2]]); ln(d, 'Arr', 'tr', r, [[-5, 8], 'R1']);
  return d;
}
/* dossier de l'application (mode intégré) : les enregistrements que reconcilier crée pour ce croquis, numérotés A1, A2… */
const dossier = d => V.reconcilier(JSON.parse(JSON.stringify(d)), null, []).creer.map((c, i) => Object.assign({id: 'A' + (i + 1)}, c));
/* p7 à p12 (m186) : ordres du plan PDF relevés par le releveur de l'aperçu (V.releveurPdf, avec les marques de pdfPlan), date du jour
   figée au 1er novembre 2026 (« Établi le »), date de visite fixée (fige). Empreinte : sha256 des ordres (méthode et arguments) de toutes
   les pages, 16 caractères. Les empreintes des témoins ont été relevées sur eebfaf3 (avant m186) ; --empreintes les affiche */
const crypto = require('crypto');
const J0 = ctx.jspdf.jsPDF, T0 = Date.UTC(2026, 10, 1, 12), EMPREINTES = process.argv.indexOf('--empreintes') >= 0, RD = rendus({V, ctx});
class Df extends Date { constructor(...a){ if (a.length) super(...a); else super(T0); } static now(){ return T0; } }
const fige = d => { d.date = '2026-11-01'; return d; };
function releve(d, mode, o){
  const rel = V.releveurPdf(J0, {strict: true}), D = ctx.Date; ctx.Date = Df;
  try { V.pdfPlan(copie(d), null, Object.assign({mode, cible: rel, marque: rel.marque}, o)); } finally { ctx.Date = D; }
  return rel;
}
/* m239 : dit d'un témoin relevé de nouveau pour la légende seule (voir l'en-tête) */
const L239 = ', à la légende près (m239)';
/* suites de m254 : trois témoins relevés de nouveau pour la page 2 de l'avant-projet seule (« Aucune préconisation. » sans anomalie retenue, et une
   préconisation, en gras, pliée à la mesure du gras) ; sans les deux lignes de croquis.js qui font cela, les empreintes d'avant reviennent */
const L254 = ' et au tableau des préconisations près (m254)';
/* m251 : dit d'un témoin relevé de nouveau pour les règles du croquis (voir l'en-tête) */
const L251 = ', aux règles de m251 près';
/* m262 : dit d'un témoin relevé de nouveau pour la couleur d'un ouvrage posé sur un tuyau vers un drain d'infiltration (voir l'en-tête) */
const L262 = ', à la couleur de l\'ouvrage d\'un tuyau vers un drain près (m262)';
/* m265 : dit d'un témoin relevé de nouveau pour les flèches d'une boîte sans collecteur (voir l'en-tête) */
const L265 = ', aux flèches d\'une boîte sans collecteur près (m265)';
const empreinte = rels => crypto.createHash('sha256').update(JSON.stringify([].concat(rels).map(r => r.pages.map(p => p.ordres.map(o => [o.m, o.a]))))).digest('hex').slice(0, 16);
function temoin(nom, rels, attendue, ref){
  const e = empreinte(rels); if (EMPREINTES) R.info(nom + ' : ' + e);
  return R.ok(e === attendue, nom + ' (témoin : mêmes ordres que sur ' + (ref || 'eebfaf3') + ' ; empreinte ' + e + (e === attendue ? '' : ', attendue ' + attendue) + ')');
}
/* textes de la page p (0, la première, d'office ; une entrée par ligne imprimée) ; traits : segments des ordres line et lines de la page 1 (d'une courbe, de son
   départ à son arrivée) ; dSeg : distance d'un point à un segment */
const textes = (rel, p) => { const t = []; rel.pages[p || 0].ordres.forEach(o => { if (o.m === 'text') o.lignes.forEach(l => t.push(l.t)); }); return t; };
function traits(rel){
  const s = [];
  rel.pages[0].ordres.forEach(o => {
    if (o.m === 'line') s.push(o.a.slice(0, 4));
    if (o.m !== 'lines') return;
    const k = o.a[3] || [1, 1]; let x = o.a[1], y = o.a[2];
    (o.a[0] || []).forEach(q => { const nx = x + k[0] * q[q.length - 2], ny = y + k[1] * q[q.length - 1]; s.push([x, y, nx, ny]); x = nx; y = ny; });
  });
  return s;
}
function dSeg(p, s){
  const dx = s[2] - s[0], dy = s[3] - s[1], L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((p.x - s[0]) * dx + (p.y - s[1]) * dy) / L2)) : 0;
  return Math.hypot(s[0] + t * dx - p.x, s[1] + t * dy - p.y);
}
/* marques d'une sorte, par id d'élément (par clé pour une bulle) ; place de la première, depuis son ancre, en mm ; ordres line d'une marque ;
   égalité à 1e-9 près */
const marques = (rel, k, id) => rel.marques.filter(m => m.k === k && (k === 'bulle' ? m.cle : m.id) === id);
const place = (rel, k, id) => { const m = marques(rel, k, id)[0]; return m ? m.statut + ' ' + (m.cx - m.A.x).toFixed(3) + ' ' + (m.cy - m.A.y).toFixed(3) : 'aucune'; };
const lignesDe = (rel, m) => m.ordres.map(i => rel.pages[m.page - 1].ordres[i]).filter(o => o.m === 'line');
const pres = (a, b) => Math.abs(a - b) <= 1e-9;
const manuel = (id, objId, bulle) => Object.assign({id, objId, reseau: 'EU', obs: 'Anomalie fictive', preco: 'Préconisation fictive', nc: true, st: 'retenue'}, bulle ? {bulle} : {});
/* p8, p12, p14 (m212) : le disque d'une bulle de centre (x, y), son trait compris (2,1 + 0,125 mm), toucherait-il le trait d'un tuyau ou
   d'un collecteur dessiné du croquis d (rel.segs ; 0,45 mm d'épaisseur, 0,7 mm pour un collecteur) ? */
function toucheTuyau(rel, d, x, y){
  const t = {}; d.el.forEach(e => { t[e.id] = e.t; });
  return (rel.segs || []).some(s => (t[s[4]] === 'tr' || t[s[4]] === 'col') && dSeg({x, y}, s) < 2.1 + .125 + (t[s[4]] === 'col' ? .35 : .225));
}
const RCP = [7, 7, 212, 199], dansRCP = P => P.x >= RCP[0] && P.x <= RCP[2] && P.y >= RCP[1] && P.y <= RCP[3];
/* m212 (reprise) : nRec(x, y), le nombre de boîtes que touche le carré (rayon + 0,3 mm) de la bulle seule rel.marques[i] centrée en
   (x, y), comme pdfPlan les compte à son tour : symboles montrés (± R), étiquettes et textes libres (w × h), carrés des autres bulles,
   sauf celles posées sur un morceau de leur tracé (m198, support) ; une bulle seule posée d'office qu'un tuyau toucherait, et qui vient
   après elle, y est encore à sa place d'avant m212 (placeLachee) */
function nRecD1(rel, d, i, Ech){
  const B = [], carre = (x, y, r) => [x - r - .3, y - r - .3, x + r + .3, y + r + .3], bulles = rel.marques.filter(m => m.k === 'bulle'), rang = bulles.indexOf(rel.marques[i]);
  rel.marques.forEach(m => {
    if (m.k === 'symb') B.push([m.A.x - m.R, m.A.y - m.R, m.A.x + m.R, m.A.y + m.R]);
    else if (m.k === 'etiq' || m.k === 'tx') B.push([m.cx - m.w / 2, m.cy - m.h / 2, m.cx + m.w / 2, m.cy + m.h / 2]);
    else if (m.k === 'bulle' && m !== rel.marques[i] && !m.support){
      const q = bulles.indexOf(m) > rang && m.R === 0 && m.statut === 'office' && dansRCP(m.A) ? V.placeLachee(m, m.A.x, m.A.y, Ech) : null;
      B.push(q && toucheTuyau(rel, d, q.x, q.y) ? carre(q.x, q.y, m.r) : carre(m.cx, m.cy, m.r));
    }
  });
  const r = rel.marques[i].r;
  return (x, y) => { const b = carre(x, y, r); return B.filter(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]).length; };
}
/* m212 : {faute, decale} de la bulle seule posée d'office rel.marques[i] (croquis d, échelle Ech) ; faute '' sans faute. Place d'avant m212 : q,
   l'emplacement A ramené dans le cadre (placeLachee, A dans le cadre), sinon A. Quand le disque n'y touche aucun tuyau, ou A hors du
   cadre : q, sans trait. Sinon à côté : aucun tuyau touché, entière dans le cadre, un trait de rappel de A au bord du disque ; parmi les
   places libres d'« Espacer » (placesEspacer, sans tuyau), aucune plus proche de A qui ne touche rien (nRecD1) ; quand toutes touchent
   quelque chose (reprise de m212), aucune plus proche de A ; ou en q, sans trait, quand aucune n'est libre. decale : vrai à côté */
function fauteD1(rel, d, i, Ech){
  const m = rel.marques[i], dans = dansRCP(m.A), q = dans ? V.placeLachee(m, m.A.x, m.A.y, Ech) : m.A, L = lignesDe(rel, m);
  const centre = pres(m.cx, q.x) && pres(m.cy, q.y), f = t => ({faute: t, decale: !centre});
  if (!dans || !toucheTuyau(rel, d, q.x, q.y)) return f(centre && !L.length ? '' : 'déplacée sans tuyau touché');
  const libres = V.placesEspacer(rel, i, Ech).filter(p => !toucheTuyau(rel, d, p.x, p.y)), dd = Math.hypot(m.cx - m.A.x, m.cy - m.A.y);
  if (centre) return f(libres.length || L.length ? 'au centre, sur un tuyau, malgré ' + libres.length + ' place(s) libre(s)' : '');
  if (toucheTuyau(rel, d, m.cx, m.cy)) return f('touche un tuyau');
  if (!(m.cx - m.r >= RCP[0] && m.cx + m.r <= RCP[2] && m.cy - m.r >= RCP[1] && m.cy + m.r <= RCP[3])) return f('pas entière dans le cadre');
  if (L.length !== 1 || !pres(L[0].a[0], m.A.x) || !pres(L[0].a[1], m.A.y) || Math.abs(Math.hypot(L[0].a[2] - m.cx, L[0].a[3] - m.cy) - m.r) > 1e-9) return f('trait de rappel (' + L.length + ')');
  const n = nRecD1(rel, d, i, Ech), nm = n(m.cx, m.cy), vides = libres.filter(p => !n(p.x, p.y));
  if (nm && vides.length) return f('touche ' + nm + ' marque(s), malgré ' + vides.length + ' place(s) libre(s) qui ne touche(nt) rien');
  const pp = (nm ? libres : vides).filter(p => Math.hypot(p.x - m.A.x, p.y - m.A.y) < dd - 1e-9);
  return f(pp.length ? pp.length + ' place(s) libre(s)' + (nm ? '' : ' qui ne touche(nt) rien') + ' plus proche(s)' : '');
}
/* m212 : empreinte des ordres de toutes les pages, sans ceux des marques que hors(marque, rang du relevé) écarte */
const empreinteHors = (rels, hors) => crypto.createHash('sha256').update(JSON.stringify([].concat(rels).map((r, k) => {
  const ex = new Set(); r.marques.forEach(m => { if (hors(m, k)) m.ordres.forEach(i => ex.add(m.page + ':' + i)); });
  return r.pages.map((p, n) => p.ordres.filter((o, i) => !ex.has((n + 1) + ':' + i)).map(o => [o.m, o.a]));
}))).digest('hex').slice(0, 16);
/* p7 : collecteur EU (raccord Jc posé d'office, regard public RP) ; évier > regard R1 > ancienne sortie tOld « À supprimer », remplacée
   par tNew (« Projet ») jusqu'à Jc ; WC > fosse F « À supprimer » entre deux tuyaux gardés > RP ; drain d'infiltration dr, destination
   « Fossé » X, puits Pz (étiquette masquée), autre appareil Ap, WC + lave-mains Wl ; étiquette commune : membre Lv1 retiré (porteur Do1
   gardé), porteur Do2 retiré (membre Lv2 gardé), groupe Do3 + Lv3 retiré ; à 1/200. S : statut des retirés ('' : existants) */
const P7_PTS = ['F', 'X', 'Pz', 'Ap', 'Wl', 'Lv1', 'Do2', 'Do3', 'Lv3'], P7_LNS = ['tOld', 'dr'];
function croquisP7(S){
  const d = fige(nouveau()), dernier = () => d.el[d.el.length - 1]; d.echelle = 200;
  pt(d, 'Jc', 'jonction', -14, -6, {}).auto = true; pt(d, 'RP', 'regard_pub', 0, -6, {});
  ln(d, 'C', 'col', 'EU', [[-20, -6], 'Jc', 'RP', [20, -6]]);
  pt(d, 'Ev', 'evier', -14, 8); pt(d, 'R1', 'regard', -14, 2, {tampon: 'fonte'});
  ln(d, 'tEv', 'tr', 'EU', ['Ev', 'R1']); ln(d, 'tOld', 'tr', 'EU', ['R1', [-20, 2]], S); ln(d, 'tNew', 'tr', '', ['R1', 'Jc'], 'projet');
  pt(d, 'W', 'wc', 0, 10); pt(d, 'F', 'fosse', 0, 4, {}, S); ln(d, 'tW', 'tr', 'EU', ['W', 'F']); ln(d, 'tF', 'tr', 'EU', ['F', 'RP']);
  ln(d, 'dr', 'tr', 'EP', [[8, 2], [16, 2]], S); dernier().p.drain = 'infiltration';
  pt(d, 'X', 'exutoire', 10, 8, FOSSE, S); pt(d, 'Pz', 'puits', 16, 8, {}, S).lab = {off: true};
  pt(d, 'Ap', 'autre_eu', 10, 14, {nom: 'Machine fictive'}, S); pt(d, 'Wl', 'wc', 16, 14, {lm: 'oui'}, S);
  pt(d, 'Do1', 'douche', -8, 14); pt(d, 'Lv1', 'lavabo', -6, 14, {etiqAvec: 'Do1'}, S);
  pt(d, 'Do2', 'douche', -8, 18, {}, S); pt(d, 'Lv2', 'lavabo', -6, 18, {etiqAvec: 'Do2'});
  pt(d, 'Do3', 'douche', -8, 22, {}, S); pt(d, 'Lv3', 'lavabo', -6, 22, {etiqAvec: 'Do3'}, S);
  return d;
}
/* p8, p11 : WC > regard R1 > regard public RP sur un collecteur EU, sans anomalie numérotée */
function propre(xc){
  const d = fige(nouveau()); pt(d, 'wc', 'wc', 0, 10); pt(d, 'R1', 'regard', 0, 6, {tampon: 'fonte'}); pt(d, 'RP', 'regard_pub', 0, 0, {});
  ln(d, 'tW', 'tr', 'EU', ['wc', 'R1']); ln(d, 'tR', 'tr', 'EU', ['R1', 'RP']); ln(d, 'C', 'col', 'EU', [[-(xc || 10), 0], 'RP', [xc || 10, 0]]);
  return d;
}
(async () => {
  for (const [v, signale] of [['s1', true], ['s2', false], ['s3', false], ['s4', false], ['s5', false], ['s6', true]]){
    const d = maison(v), an = V.analyser(JSON.parse(JSON.stringify(d)), 'avp'), mq = an.controles.filter(c => c.niveau === 'manque').map(c => c.txt);
    const txt = await textesPdf(d, {mode: 'avp'}), i = txt.indexOf('Contrôle du projet'), ctrl = i < 0 ? [] : txt.slice(i + 1).filter(t => /Après travaux|Reste après travaux/.test(t));
    const bon = an.resObj.wc.etat === 'ok' && (signale ? mq.indexOf(SORTIE) >= 0 && ctrl.indexOf(PDF_S) >= 0 && ctrl.indexOf(PDF_OK) < 0 : mq.indexOf(SORTIE) < 0 && ctrl.length === 1 && ctrl[0] === PDF_OK) && !txt.some(t => /^ERR/.test(t));
    R.ok(bon, v + (signale ? ' (signalée)' : ' (rien)') + ' : manques ' + JSON.stringify(mq) + ' | plan ' + JSON.stringify(ctrl));
  }
  for (const [v, seul] of [['l1', false], ['l2', true]]){
    const d = fosseSupprimee(seul), an = V.analyser(JSON.parse(JSON.stringify(d)), 'avp'), lib = an.controles.filter(c => /extrémités? libres?, non reliées? à un objet/.test(c.txt));
    const bon = seul ? lib.length === 1 : lib.length === 0;
    R.ok(bon, v + ' : ' + (seul ? 'tuyau seul sur la fosse supprimée' : 'fosse supprimée entre deux tuyaux') + ', wc=' + an.resObj.wc.etat + (an.resObj.wc.res ? ':' + an.resObj.wc.res : '') + ' | contrôles « libre » ' + JSON.stringify(lib.map(c => c.txt)));
  }
  {
    const d = maison('s7'), an = V.analyser(JSON.parse(JSON.stringify(d)), 'avp'), mq = an.controles.filter(c => c.niveau === 'manque').map(c => c.txt);
    const txt = await textesPdf(d, {mode: 'avp'}), i = txt.indexOf('Contrôle du projet'), ctrl = i < 0 ? [] : txt.slice(i + 1).filter(t => /Après travaux|Reste après travaux/.test(t));
    const M = 'WC : sorties EP et unitaire laissées libres à côté de l\'exutoire dessiné (les passer « À supprimer », les prolonger, ou indiquer le sens du tracé d\'une arrivée)';
    const Pd = 'Après travaux : WC garde des sorties EP et unitaire laissées libres : les passer « À supprimer » ou les raccorder dans le projet';
    R.ok(mq.indexOf(M) >= 0 && ctrl.indexOf(Pd) >= 0, 's7 (deux sorties, pluriel) : manques ' + JSON.stringify(mq) + ' | plan ' + JSON.stringify(ctrl));
  }
  {
    const d = nouveau(); pt(d, 'wc', 'wc', -3, 6); pt(d, 'do', 'douche', 0, 9); pt(d, 'B', 'boite', 0, 6, {res: 'EU'}, 'projet'); pt(d, 'jK', 'jonction', 4, 6, {});
    ln(d, 'A', 'tr', '', ['wc', 'B']); ln(d, 'Bd', 'tr', '', ['do', 'B']); ln(d, 'C', 'tr', '', ['B', 'jK']); ln(d, 'K', 'col', 'EU', [[4, -2], 'jK', [4, 14]]);
    const an = V.analyser(JSON.parse(JSON.stringify(d)), 'edl'), et = ['wc', 'do'].map(id => id + '=' + an.resObj[id].etat + ':' + (an.resObj[id].res || '')).join(' ');
    const lib = an.controles.filter(c => /extrémités? libres?, non reliées? à un objet/.test(c.txt));
    R.ok(et === 'wc=ok:EU do=ok:EU' && !lib.length, 'p1 (boîte « Projet » à la jonction, état des lieux) : ' + et + ' | contrôles « libre » ' + JSON.stringify(lib.map(c => c.txt)));
  }
  {
    const d = nouveau(); pt(d, 'wc', 'wc', 0, 8); pt(d, 'R', 'regard', 0, 2, {tampon: 'fonte'}, 'projet'); ln(d, 'A', 'tr', 'EP', ['wc', 'R']);
    const an = V.analyser(JSON.parse(JSON.stringify(d)), 'edl'), L = V.anomaliesDoc(JSON.parse(JSON.stringify(d)), an), r = an.resObj.wc;
    R.ok(r.etat === 'ok' && r.res === 'EP' && r.presume && L.some(a => a.cle === 'eu-ep:wc' && a.st === 'retenue'), 'p2 (tuyau existant fini seul sur un regard « Projet ») : wc=' + r.etat + ':' + r.res + (r.presume ? '(p)' : '') + ' | ' + L.map(a => a.cle).join(','));
  }
  {
    const dessin = avec => { const d = nouveau(); pt(d, 'wc', 'wc', 0, 10); pt(d, 'R1', 'regard', 0, 7, {tampon: 'fonte'}); pt(d, 'B', 'boite', -3, 4, {res: ''}); pt(d, 'Rx', 'regard', 3, 4, {tampon: 'fonte'}); pt(d, 'R3', 'regard', 0, 1, {tampon: 'fonte'}); pt(d, 'j', 'jonction', 0, -2, {});
      if (avec) pt(d, 'RP', 'regard', 1.5, 5.5, {tampon: 'fonte'}, 'projet');
      ln(d, 'L1', 'tr', 'EU', ['wc', 'R1']); ln(d, 'a1', 'tr', '', ['R1', 'B']); ln(d, 'a2', 'tr', '', ['B', 'R3']); ln(d, 'b1', 'tr', 'EP', avec ? ['R1', 'RP', 'Rx'] : ['R1', [1.5, 5.5], 'Rx']); ln(d, 'b2', 'tr', '', ['Rx', 'R3']); ln(d, 'S', 'tr', '', ['R3', 'j']); ln(d, 'C', 'col', 'EU', [[-10, -2], 'j', [10, -2]]); return d; };
    const sig = d => { const an = V.analyser(JSON.parse(JSON.stringify(d)), 'edl'), L = V.anomaliesDoc(JSON.parse(JSON.stringify(d)), an), r = an.resObj.wc;
      return 'wc=' + r.etat + ':' + r.res + (r.boite ? ' boite=' + r.boite : '') + ' | ' + L.map(a => a.cle + '@' + a.objId).sort().join(',') + ' | ' + an.controles.filter(c => /le dessin le relie/.test(c.txt)).map(c => c.txt).join(' ; '); };
    const avec = sig(dessin(true)), sans = sig(dessin(false));
    R.ok(avec === sans && (avec.match(/le dessin le relie/g) || []).length === 1, 'p3 (regard « Projet » au milieu d\'un tuyau existant) : ' + avec + (avec === sans ? '' : ' | sans lui : ' + sans));
  }
  {
    /* p5, p6 (m95) : raccord au milieu d'un tuyau existant (le même dessin que p3, sans le regard « Projet ») ; p5 : l'outil Projet part du
       milieu du tuyau (raccord posé d'office, tuyau « Projet » vers un regard « Projet ») : l'état des lieux est celui du dessin sans eux ;
       p6 : sur l'avant-projet, une branche « À supprimer » part du milieu du tuyau (raccord posé à la main) : l'avant-projet est celui du dessin
       sans elle. Avant, le raccord coupait le tuyau en deux pièces : la boîte B devenait le seul plus court chemin et le réseau présumé changeait */
    const base = () => { const d = nouveau(); pt(d, 'wc', 'wc', 0, 10); pt(d, 'R1', 'regard', 0, 7, {tampon: 'fonte'}); pt(d, 'B', 'boite', -3, 4, {res: ''}); pt(d, 'Rx', 'regard', 3, 4, {tampon: 'fonte'}); pt(d, 'R3', 'regard', 0, 1, {tampon: 'fonte'}); pt(d, 'j', 'jonction', 0, -2, {});
      ln(d, 'L1', 'tr', 'EU', ['wc', 'R1']); ln(d, 'a1', 'tr', '', ['R1', 'B']); ln(d, 'a2', 'tr', '', ['B', 'R3']); ln(d, 'b2', 'tr', '', ['Rx', 'R3']); ln(d, 'S', 'tr', '', ['R3', 'j']); ln(d, 'C', 'col', 'EU', [[-10, -2], 'j', [10, -2]]); return d; };
    const avecRaccord = (auto, branche) => { const d = base(); pt(d, 'J', 'jonction', 1.5, 5.5, {}).auto = auto; ln(d, 'b1', 'tr', 'EP', ['R1', 'J', 'Rx']); branche(d); return d; };
    const sansRaccord = () => { const d = base(); ln(d, 'b1', 'tr', 'EP', ['R1', [1.5, 5.5], 'Rx']); return d; };
    const sigM = (d, mode) => { const an = V.analyser(JSON.parse(JSON.stringify(d)), mode), L = V.anomaliesDoc(JSON.parse(JSON.stringify(d)), an), r = an.resObj.wc;
      return 'wc=' + r.etat + ':' + r.res + (r.presume ? '(p)' : '') + (r.boite ? ' boite=' + r.boite : '') + ' | ' + L.map(a => a.cle + '@' + a.objId + ':' + a.st).sort().join(',') + ' | ' + V.conclusion(L, an)
        + ' | ' + an.controles.map(c => c.niveau + ':' + c.txt).sort().join(' ; '); };
    const p5 = avecRaccord(true, d => { pt(d, 'RQ', 'regard', 5, 7, {tampon: 'fonte'}, 'projet'); ln(d, 'pj', 'tr', '', ['J', 'RQ'], 'projet'); });
    const p6 = avecRaccord(false, d => { pt(d, 'Rz', 'regard', 5, 7, {tampon: 'fonte'}, 'supprimer'); ln(d, 'bz', 'tr', 'EP', ['J', 'Rz'], 'supprimer'); });
    for (const [n, d, mode, txt] of [['p5', p5, 'edl', 'outil Projet parti du milieu d\'un tuyau existant, état des lieux'], ['p6', p6, 'avp', 'branche « À supprimer » partie du milieu d\'un tuyau, avant-projet']]){
      const vu = sigM(d, mode), att = sigM(sansRaccord(), mode);
      R.ok(vu === att, n + ' (' + txt + ') : ' + vu + (vu === att ? '' : ' | sans le raccord : ' + att));
    }
  }
  {
    const d = nouveau(); pt(d, 'wc', 'wc', 0, 10); pt(d, 'R1', 'regard', 0, 7, {tampon: 'fonte'}); pt(d, 'F', 'fosse', 0, 4, {}); pt(d, 'la', 'lavabo', 4, 7, {}, 'projet');
    ln(d, 'L1', 'tr', 'EU', ['wc', 'R1']); ln(d, 'A', 'tr', '', ['R1', 'F']); ln(d, 'S', 'tr', 'EU', ['F', [0, 0]]); ln(d, 'At', 'tr', 'EU', ['R1', 'la']);
    const an = V.analyser(JSON.parse(JSON.stringify(d)), 'edl'), L = V.anomaliesDoc(JSON.parse(JSON.stringify(d)), an), r = an.resObj.wc;
    R.ok(r.etat === 'ok' && r.fosse === 'F' && L.some(a => a.cle === 'fosse:F' && a.st === 'retenue'), 'p4 (attente vers un lavabo « Projet ») : wc=' + r.etat + ':' + r.res + (r.presume ? '(p)' : '') + (r.fosse ? ' fosse=' + r.fosse : '') + ' | ' + L.map(a => a.cle).join(','));
  }
  {
    const d = maison('s3'), concl = async o => (await textesPdf(d, o)).filter(t => /^Conclusion|^ERR/.test(t)).join(' | ') || 'aucune';
    for (const [n, o, re] of [['c1 conclusion du constat « reserves »', {mode: 'edl', conclusionConstat: 'reserves'}, /^Conclusion du constat : Conformes avec réserves$/],
      ['c2 conclusion du constat « non_conformes »', {mode: 'edl', conclusionConstat: 'non_conformes'}, /^Conclusion du constat : Non conformes$/],
      ['c3 valeur que le constat ne peut pas choisir (« incomplet », témoin)', {mode: 'edl', conclusionConstat: 'incomplet'}, /^Conclusion proposée : /],
      ['c3b aucune conclusion donnée (témoin)', {mode: 'edl'}, /^Conclusion proposée : /],
      ['c4 avant-projet (témoin)', {mode: 'avp', conclusionConstat: 'reserves'}, /^aucune$/]]){
      const vu = await concl(o); R.ok(re.test(vu), n + ' : ' + vu);
    }
  }
  {
    /* a1 à a12 (m136) : le projet garde (ou crée) une anomalie de raccordement restée « à arbitrer » ; att : les lignes attendues du tableau ; pre :
       ce que le cas suppose du croquis (faux : le cas échoue) */
    const j = x => JSON.stringify(x);
    const cas = async (n, d, att, o, pre) => {
      const t = tableC(await textesPdf(d, Object.assign({mode: 'avp'}, o || {}))), bon = j(t) === j(att) && pre !== false;
      R.ok(bon, n + ' : ' + j(att) + (bon ? '' : ' (obtenu ' + j(t) + (pre === false ? ' ; croquis inattendu' : '') + ')'));
    };
    await cas('a1 descente vers une destination « Fossé » aux EP à arbitrer, gardée par le projet, sans décision', versFosse(), [ARB(FO)]);
    await cas('a2 la même, anomalie écartée (témoin)', versFosse('ecartee'), [PDF_OK]);
    await cas('a3 la même, anomalie retenue (témoin)', versFosse('retenue'), [RESTE(FO)]);
    await cas('a4 WC vers une fosse septique peut-être traversée (à arbitrer d\'office), gardée par le projet', fosseDouteuse('wc'),
      [ARB('Fosse septique : eaux usées traversant la fosse')]);
    await cas('a4 descente vers la même fosse (ep-fosse, à arbitrer d\'office)', fosseDouteuse('descente'), [ARB('Descente EP : rejet dans la fosse septique')]);
    const wcEP = ajoutWcEP(nouveau(), 0); wcEP.decisions['eu-ep:w2'] = {st: 'arbitrer'};
    await cas('a5 WC vers une boîte EP, anomalie mise « À arbitrer » à la main, gardée par le projet', wcEP, [ARB('WC : rejet au réseau EP')]);
    const pu = nouveau(); pt(pu, 'd', 'descente', 0, 8, {cote: 'avant', visitable: 'oui'}); pt(pu, 'W', 'puits', 0, 0); ln(pu, 't', 'tr', '', ['d', 'W']);
    pu.decisions['ep-puits:d'] = {st: 'arbitrer'};
    await cas('a5 descente vers un puits, anomalie mise « À arbitrer » à la main', pu, [ARB('Descente EP : rejet dans un puits')]);
    const mx = ajoutFosse(ajoutWcEP(nouveau(), 0, true), 20), dMx = dossier(mx);
    await cas('a6 WC vers l\'EP (retenue d\'office) corrigé par le projet, descente vers le fossé à arbitrer gardée', mx, [ARB(FO)]);
    await cas('a6 le même, mode intégré hors de l\'éditeur, dossier ' + j(dMx.map(r => r.croquis.cle)), mx, [ARB(FO)], {anomalies: dMx, telQuel: true},
      j(dMx.map(r => r.croquis.cle)) === j(['eu-ep:w2']));
    await cas('a7 témoin : le projet raccorde la descente à une boîte EP et passe l\'ancien tracé vers le fossé « À supprimer »', versFosse(null, true), [PDF_OK]);
    await cas('a8 mode intégré hors de l\'éditeur, dossier vide : comme a1', versFosse(), [ARB(FO)], {anomalies: [], telQuel: true});
    const dR = dossier(versFosse('retenue')), okR = j(dR.map(r => r.croquis.cle)) === j(['ep-exu:d']);
    await cas('a8 enregistrement ' + j(dR.map(r => r.croquis.cle)) + ' créé quand l\'anomalie était retenue, puis remise « À arbitrer » : hors de l\'éditeur, '
      + 'elle reste retenue (inchangé, témoin)', versFosse('arbitrer'), [RESTE(FO)], {anomalies: dR, telQuel: true}, okR);
    await cas('a8 le même dans l\'éditeur (l\'enregistrement sera retiré du dossier)', versFosse('arbitrer'), [ARB(FO)], {anomalies: dR}, okR);
    const ord = ajoutFosse(ajoutWcEP(maison('s1'), 30), 40);
    await cas('a9 ordre des lignes : « Reste après travaux », « À arbitrer après travaux », puis « Après travaux » des équipements', ord,
      [RESTE('WC : rejet au réseau EP'), ARB(FO), PDF_S]);
    await cas('a9 le même, mode intégré hors de l\'éditeur, dossier vide : « À reprendre » d\'abord', ord,
      ['À reprendre : le croquis retient 2 anomalies absentes de la liste du dossier (rouvrir le croquis)', RESTE('WC : rejet au réseau EP'), ARB(FO), PDF_S],
      {anomalies: [], telQuel: true});
    const gd = maison('s3'); gd.el.find(e => e.id === 'R1').p.tampon = 'absent';
    gd.anomManu = [{id: 'm1', objId: 'wc', reseau: 'EU', obs: 'Anomalie fictive saisie à la main', preco: '', nc: true, st: 'arbitrer'}];
    const aG = V.anomaliesDoc(JSON.parse(JSON.stringify(gd)), V.analyser(JSON.parse(JSON.stringify(gd)), 'avp')).filter(a => a.st === 'arbitrer').map(a => a.cle).sort();
    await cas('a10 garde : boîte de branchement manquante, regard sans tampon et saisie à la main, à arbitrer, gardés par le projet (' + aG.join(', ') + ')', gd, [PDF_OK],
      null, j(aG) === j(['m1', 'sansboite:C:EU', 'sanstampon:R1']));
    /* a11 : descente et destination « Projet » : l'anomalie n'existe qu'après travaux (l'état des lieux n'en a aucune) */
    const pj = nouveau(); pt(pj, 'd', 'descente', 0, 10, {cote: 'avant', visitable: 'oui'}, 'projet'); pt(pj, 'X', 'exutoire', 0, 4, FOSSE, 'projet');
    ln(pj, 't', 'tr', '', ['d', 'X'], 'projet');
    const okP = j(V.anomaliesDoc(JSON.parse(JSON.stringify(pj)), V.analyser(JSON.parse(JSON.stringify(pj)), 'edl')).map(a => a.cle)) === '[]';
    await cas('a11 descente et destination « Fossé » ajoutées par le seul projet (à arbitrer, absente de l\'état des lieux)', pj, [ARB(FO)], null, okP);
    await cas('a11 le même, mode intégré hors de l\'éditeur, dossier vide', pj, [ARB(FO)], {anomalies: [], telQuel: true}, okP);
    /* a12 : destination sans aucun champ : « Autre destination », EP à arbitrer (repli de la lecture des champs) */
    const sc = nouveau(); pt(sc, 'd', 'descente', 0, 10, {cote: 'avant', visitable: 'oui'}); const xs = pt(sc, 'X', 'exutoire', 0, 4);
    ['nom', 'ab', 'art', 'ep', 'cst'].forEach(k => { delete xs.p[k]; }); ln(sc, 't', 'tr', '', ['d', 'X']);
    await cas('a12 destination sans aucun champ (« Autre destination », EP à arbitrer), gardée par le projet', sc,
      [ARB('Descente EP : rejet dans l\'autre destination')]);
  }
  /* p7 (m186) : les éléments « À supprimer » sont absents du plan d'avant-projet, ceux venus depuis le cadrage compris ; témoins : le plan de
     l'état des lieux et le DXF les gardent, un croquis sans « À supprimer » garde le même avant-projet */
  {
    const d = croquisP7('supprimer'), ra = releve(d, 'avp'), re = releve(d, 'edl'), ta = textes(ra), te = textes(re);
    const vu = (rel, id) => rel.marques.filter(m => m.id === id && (m.k === 'symb' || m.k === 'etiq' || m.k === 'tx')).map(m => m.k)
      .concat((rel.masquees || []).some(x => x.id === id) ? ['masquee'] : [], (rel.segs || []).some(s => s[4] === id) ? ['segs'] : []);
    P7_PTS.concat(P7_LNS).forEach(id => { const v = vu(ra, id);
      R.ok(!v.length, 'p7 ' + id + ' « À supprimer » absent du plan d\'avant-projet : ni symbole, ni étiquette, ni étiquette masquée, ni texte, ni segment (' + (v.join(', ') || 'rien') + ')'); });
    /* aucun trait sur les tracés retirés : points de tOld et du drain, sur le papier (à 1/200, 1 m = 5 mm, depuis le centre de R1) */
    const a1 = marques(ra, 'symb', 'R1')[0], tr = traits(ra), P = (x, y) => ({x: a1.A.x + (x + 14) * 5, y: a1.A.y - (y - 2) * 5});
    [['tOld', -17, 2], ['tOld', -19, 2], ['dr', 12, 2], ['dr', 9, 2]].forEach(([id, x, y]) => { const p = P(x, y), dm = Math.min(...tr.map(s => dSeg(p, s)));
      R.ok(dm > .15, 'p7 aucun trait sur ' + id + ' en (' + x + ', ' + y + ') (le plus proche à ' + dm.toFixed(3) + ' mm)'); });
    const sup = ta.filter(t => /supprimer|barré/i.test(t));
    R.ok(!sup.length, 'p7 aucun texte « À supprimer » ni « Tracé barré » sur le plan d\'avant-projet (' + (sup.join(' | ') || 'aucun') + ')');
    const SEULS = ['Fosse septique (FS)', 'Fossé (Fo)', 'Puits', 'Machine fictive (Ma)', 'Drain d\'infiltration'], lg = SEULS.filter(t => ta.includes(t));
    R.ok(!lg.length, 'p7 aucune ligne de légende d\'un type présent seulement « À supprimer » (fosse, destination, puits, autre appareil, drain) (' + (lg.join(' | ') || 'aucune') + ')');
    R.ok(SEULS.every(t => te.includes(t)), 'p7 ces lignes restent dans la légende de l\'état des lieux (témoin)');
    const gardes = ['Jc', 'RP', 'Ev', 'R1', 'W', 'Do1', 'Lv2'].filter(id => !marques(ra, 'symb', id).length).concat(['tEv', 'tNew', 'tW', 'tF', 'C'].filter(id => !(ra.segs || []).some(s => s[4] === id)));
    R.ok(!gardes.length, 'p7 les éléments gardés restent sur l\'avant-projet, le raccord Jc du tuyau projeté compris (témoin ; manquent : ' + (gardes.join(', ') || 'aucun') + ')');
    R.ok(marques(ra, 'etiq', 'Do1').length === 1 && marques(ra, 'etiq', 'Lv2').length === 1 && ta.includes('Douche') && ta.includes('Lavabo'),
      'p7 étiquette commune défaite par un retrait : le porteur gardé Do1 et le membre gardé Lv2 gardent chacun leur étiquette (témoin)');
    const sW = (ra.segs || []).filter(s => s[4] === 'tW'), sF = (ra.segs || []).filter(s => s[4] === 'tF'), pF = P(0, 4), fin = sW[sW.length - 1], deb = sF[0];
    R.ok(!!fin && !!deb && Math.hypot(fin[2] - pF.x, fin[3] - pF.y) < 1e-6 && Math.hypot(deb[0] - pF.x, deb[1] - pF.y) < 1e-6 && !marques(ra, 'symb', 'F').length,
      'p7 tuyau qui traverse la fosse « À supprimer » : continu, sans symbole par-dessus (tW finit et tF part en son centre)');
    const manque = P7_PTS.filter(id => !marques(re, 'symb', id).length).concat(P7_LNS.filter(id => !(re.segs || []).some(s => s[4] === id)), (re.masquees || []).some(x => x.id === 'Pz') ? [] : ['Pz masquée']);
    R.ok(!manque.length, 'p7 tous les « À supprimer » restent sur le plan de l\'état des lieux (témoin ; manquent : ' + (manque.join(', ') || 'aucun') + ')');
    temoin('p7 plan de l\'état des lieux', re, '25b7fdd30c2d7931', 'eebfaf3' + L251);
    const x = RD.dxf(d), ins = x.ents.filter(e => e.type === 'INSERT' && e.cal === 'VEDE-A-SUPPRIMER').map(e => e.a.x + ',' + e.a.y).sort().join(' ');
    const attI = P7_PTS.map(id => { const o = d.el.find(e => e.id === id); return o.x + ',' + o.y; }).sort().join(' '), nPl = x.ents.filter(e => e.type === 'POLYLINE' && e.cal === 'VEDE-A-SUPPRIMER').length;
    R.ok(ins === attI && nPl === 2, 'p7 DXF : les « À supprimer » restent sur le calque VEDE-A-SUPPRIMER, 9 symboles et 2 tracés (témoin ; ' + nPl + ' polylignes)');
    /* relecture de m186 (M2, M5) : le préfixe « À supprimer : » d'un symbole et le suffixe « à supprimer » d'un tracé ne viennent qu'avec
       l'analyse de l'avant-projet (texteEtiquette) : ils ne servent plus qu'à l'écran « Après l'avant-projet ». Le DXF, tiré de l'analyse
       de l'état des lieux, ne les porte pas : ses textes gardent l'étiquette de l'état des lieux (« Fosse septique » ; aucune pour le
       tuyau tOld, sans détail) (témoin ; de même sur eebfaf3) */
    const etq = (mode, id) => { const dc = copie(d); return V.texteEtiquette(dc.el.find(e => e.id === id), V.analyser(dc, mode)); };
    const eA = [etq('avp', 'F'), etq('avp', 'tOld')], eE = [etq('edl', 'F'), etq('edl', 'tOld')];
    R.ok(/^À supprimer : /.test(eA[0]) && / à supprimer$/.test(eA[1]) && !/supprimer/.test(eE.join(' ')) && !/supprimer/.test(x.texte)
      && !!eE[0] && x.texte.split('\n').includes(eE[0]),
      'p7 DXF : ni « À supprimer : » ni « à supprimer » dans ses textes, qui gardent les étiquettes de l\'état des lieux ; seule l\'analyse de l\'avant-projet les donne (témoin ; avant-projet : « ' + eA.join(' » et « ') + ' » ; état des lieux : « ' + eE.join(' » et « ') + ' »)');
    temoin('p7 plan d\'avant-projet du même croquis sans « À supprimer »', releve(croquisP7(''), 'avp'), '658c476b6ee85b50');
  }
  /* p8 (m186) : bulle seule, à l'emplacement d'un ouvrage retiré qui porte une préconisation : (a) fosse « À supprimer » (préconisation
     calculée) ; (b), (c) anomalies saisies à la main sur un WC « À supprimer » (m1) et sur son tuyau « À supprimer » (m2) */
  {
    const da = fige(fosseSupprimee()), db = propre();
    pt(db, 'Wr', 'wc', 6, 10, {}, 'supprimer'); ln(db, 'tWr', 'tr', 'EU', ['Wr', 'R1'], 'supprimer'); db.anomManu = [manuel('m1', 'Wr'), manuel('m2', 'tWr')];
    const cleF = V.anomaliesDoc(copie(da), V.analyser(copie(da), 'edl')).filter(a => a.objId === 'F' && a.num).map(a => a.cle)[0];
    const POS = {dx: 1.5, dy: 1, E: 200, main: true};
    const desc = m => m ? 'R ' + m.R + ', centre à ' + Math.hypot(m.cx - m.A.x, m.cy - m.A.y).toFixed(3) + ' mm de l\'emplacement, ' + m.statut + ', objHors ' + m.objHors : 'aucune bulle';
    const herite = (d, cle) => { const m = (d.anomManu || []).find(q => q.id === cle); if (m) m.bulle = Object.assign({}, POS); else d.decisions[cle] = Object.assign({}, d.decisions[cle], {bulle: Object.assign({}, POS)}); };
    /* m212 : (a) les tuyaux gardés tW et tF passent par l'emplacement de la fosse : sa bulle posée d'office est à côté (fauteD1) */
    [['(a) préconisation sur une fosse « À supprimer »', da, cleF, true], ['(b) anomalie saisie à la main sur un WC « À supprimer »', db, 'm1', false],
      ['(c) anomalie saisie à la main sur un tuyau « À supprimer »', db, 'm2', false]].forEach(([nom, d, cle, cote]) => {
      const r = releve(d, 'avp'), b = marques(r, 'bulle', cle), f = b.length === 1 ? fauteD1(r, d, r.marques.indexOf(b[0]), V.echellePlan(copie(d), 'avp')) : {faute: 'pas une bulle'};
      R.ok(b.length === 1 && b[0].R === 0 && !f.faute && f.decale === cote && b[0].objHors === false && b[0].statut === 'office',
        'p8 ' + nom + ' : sur l\'avant-projet, une bulle seule ' + (cote ? 'à côté de l\'emplacement, où passent deux tuyaux gardés (m212), trait de rappel parti de l\'emplacement'
        : 'centrée sur l\'emplacement, sans trait') + ', R 0, objHors faux (' + b.length + ' bulle, ' + desc(b[0]) + (f.faute ? ' ; ' + f.faute : '') + ')');
      [['place propre de l\'avant-projet', q => { V.ecrirePos(q, 'avp', 'bulle', cle, Object.assign({}, POS)); }], ['place héritée de l\'état des lieux', q => herite(q, cle)]].forEach(([qn, f]) => {
        const q = copie(d); f(q); const r2 = releve(q, 'avp'), b2 = marques(r2, 'bulle', cle)[0], L = b2 ? lignesDe(r2, b2) : [];
        R.ok(!!b2 && b2.R === 0 && b2.statut === 'main' && pres(b2.cx, b2.A.x + 7.5) && pres(b2.cy, b2.A.y - 5) && L.length === 1 && pres(L[0].a[0], b2.A.x) && pres(L[0].a[1], b2.A.y),
          'p8 ' + nom + ', bulle déplacée (' + qn + ') : place gardée, trait de rappel parti de l\'emplacement (' + desc(b2) + ', ' + L.length + ' trait)');
      });
      const g = copie(d), okG = V.ecrirePos(g, 'edl', 'bulle', cle, {dx: 2, dy: 2, E: 200, main: true}), v = g.plans && g.plans.avp && g.plans.avp.bulle ? g.plans.avp.bulle[cle] : null;
      const r3 = releve(g, 'avp'), b3 = marques(r3, 'bulle', cle);
      R.ok(okG && !!v && v.auto === true && b3.length === 1 && b3[0].R === 0 && b3[0].statut === 'office' && b.length === 1 && pres(b3[0].cx, b[0].cx) && pres(b3[0].cy, b[0].cy)
        && lignesDe(r3, b3[0]).length === (cote ? 1 : 0),
        'p8 ' + nom + ', bulle déplacée sur l\'état des lieux (gel de l\'avant-projet) : celle de l\'avant-projet, posée d\'office, reste à sa place (' + (cote ? 'à côté, m212' : 'centrée') + ' ; ' + desc(b3[0]) + ')');
    });
    temoin('p8 plans de l\'état des lieux (bulles de la base)', [releve(da, 'edl'), releve(db, 'edl')], '44910fa25749a0bd', 'eebfaf3' + L239 + L251);
  }
  /* p9 (m186) : raccord J en (0, 0), posé d'office (auto) ou à la main : montré (1) ou caché (0) sur l'état des lieux et l'avant-projet,
     d'office puis à la main ; tuyaux EU vers des bouts libres */
  {
    const t = (d, id, v, st) => ln(d, id, 'tr', 'EU', v, st), col = d => ln(d, 'C', 'col', 'EU', [[-10, 0], 'J', [10, 0]]);
    [['un tuyau gardé et un « À supprimer »', d => { t(d, 'a', [[-6, 4], 'J']); t(d, 'b', ['J', [6, 4]], 'supprimer'); }, '1 0 1 1'],
      ['deux tuyaux gardés et un « À supprimer » (témoin)', d => { t(d, 'a', [[-6, 4], 'J']); t(d, 'b', ['J', [6, 4]]); t(d, 'c', ['J', [0, 6]], 'supprimer'); }, '1 1 1 1'],
      ['deux tuyaux « À supprimer »', d => { t(d, 'a', [[-6, 4], 'J'], 'supprimer'); t(d, 'b', ['J', [6, 4]], 'supprimer'); }, '1 0 1 0'],
      ['un tuyau gardé, un « Projet » et un « À supprimer » (témoin)', d => { t(d, 'a', [[-6, 4], 'J']); t(d, 'p', ['J', [6, 4]], 'projet'); t(d, 'c', ['J', [0, 6]], 'supprimer'); }, '1 1 1 1'],
      ['piquage « À supprimer » sur le collecteur', d => { col(d); t(d, 'b', [[0, 6], 'J'], 'supprimer'); }, '1 0 1 1'],
      ['un seul tuyau, « À supprimer »', d => { t(d, 'b', [[0, 6], 'J'], 'supprimer'); }, '0 0 1 0'],
      ['piquage « Projet » sur le collecteur (témoin)', d => { col(d); t(d, 'p', [[0, 6], 'J'], 'projet'); }, '0 1 1 1']
    ].forEach(([nom, f, att]) => {
      const lu = [true, false].map(auto => { const d = fige(nouveau()); pt(d, 'J', 'jonction', 0, 0, {}).auto = auto; f(d);
        return ['edl', 'avp'].map(mode => marques(releve(d, mode), 'symb', 'J').length ? 1 : 0).join(' '); }).join(' ');
      R.ok(lu === att, 'p9 raccord, ' + nom + ' : montré (1) ou caché (0), d\'office sur l\'état des lieux et l\'avant-projet, puis à la main : ' + lu + (lu === att ? '' : ' (attendu ' + att + ')'));
    });
  }
  /* p10 (m186) : un regard « À supprimer » lointain (et son tuyau) ne compte plus pour l'emprise ni pour l'échelle automatique de
     l'avant-projet ; état des lieux, emprise sans mode et echelleDoc inchangés */
  {
    const loin = (d, st) => { pt(d, 'Rf', 'regard', 90, 0, {tampon: 'fonte'}, st); ln(d, 'tf', 'tr', 'EU', ['Rf', [96, 0]], st); return d; };
    const d1 = fige(maison('s1')), d2 = loin(fige(maison('s1')), 'supprimer'), d3 = loin(fige(maison('s1')), null);
    const emp = (d, mode) => JSON.stringify(V.emprisePlan(copie(d), null, mode)), ech = (d, mode) => V.echelleAuto(copie(d), mode);
    const echPdf = d => textes(releve(d, 'avp')).filter(q => /^1\/\d+ \(A4\)$/.test(q)).join();
    R.ok(emp(d2, 'avp') === emp(d1, 'avp') && emp(d3, 'avp') !== emp(d1, 'avp'),
      'p10 emprise de l\'avant-projet : le regard « À supprimer » lointain n\'y compte plus (' + emp(d2, 'avp') + ' ; sans lui ' + emp(d1, 'avp') + ' ; existant ' + emp(d3, 'avp') + ')');
    R.ok(ech(d2, 'avp') === ech(d1, 'avp') && ech(d3, 'avp') !== ech(d1, 'avp') && echPdf(d2) === echPdf(d1),
      'p10 échelle automatique de l\'avant-projet : celle du croquis sans lui, aussi au cartouche (1/' + ech(d2, 'avp') + ', ' + echPdf(d2) + ' ; sans lui 1/' + ech(d1, 'avp') + ' ; existant 1/' + ech(d3, 'avp') + ')');
    R.ok(emp(d2, 'edl') === emp(d3, 'edl') && emp(d2) === emp(d3) && ech(d2, 'edl') === ech(d3, 'edl') && V.echelleDoc(copie(d2)) === V.echelleDoc(copie(d3)) && ech(d3, 'edl') !== ech(d1, 'edl'),
      'p10 état des lieux, emprise sans mode et echelleDoc : le regard y compte toujours (témoin ; 1/' + ech(d2, 'edl') + ', echelleDoc 1/' + V.echelleDoc(copie(d2)) + ')');
  }
  /* p11 (m186) : ligne « Préconisation, voir la page 2 » de la légende de l'avant-projet : seulement quand une bulle touche le cadre */
  {
    const LB = 'Préconisation, voir la page 2', LA = 'Anomalie, voir la page 2', RC = [7, 7, 212, 199];
    R.ok(textes(releve(fige(fosseSupprimee()), 'avp')).includes(LB), 'p11 bulle seule (préconisation sur une fosse « À supprimer ») : la ligne « ' + LB + ' »');
    const d2 = propre(); d2.anomManu = [manuel('m1', 'wc')];
    R.ok(textes(releve(d2, 'avp')).includes(LB) && textes(releve(d2, 'edl')).includes(LA), 'p11 bulle ordinaire (anomalie saisie à la main sur un WC gardé) : la ligne, « ' + LA + ' » à l\'état des lieux (témoin)');
    const pj = fige(nouveau()); pt(pj, 'd', 'descente', 0, 10, {cote: 'avant', visitable: 'oui'}, 'projet'); pt(pj, 'X', 'exutoire', 0, 4, FOSSE, 'projet');
    ln(pj, 't', 'tr', '', ['d', 'X'], 'projet');
    R.ok(!textes(releve(pj, 'avp')).includes(LB), 'p11 aucune bulle (anomalie à arbitrer après travaux seulement, comme a11) : pas de ligne « ' + LB + ' » (témoin)');
    /* WC « Projet » raccordé à une boîte EP : anomalie retenue (numérotée) après travaux seulement, aucune bulle */
    const pe = fige(nouveau()); pt(pe, 'w2', 'wc', 0, 8, {}, 'projet'); pt(pe, 'B2', 'boite', 0, 0, {res: 'EP', tampon: 'fonte'}); ln(pe, 'L1', 'tr', '', ['w2', 'B2'], 'projet');
    const re = releve(pe, 'avp');
    R.ok(!re.marques.some(m => m.k === 'bulle') && !textes(re).includes(LB), 'p11 aucune bulle (WC « Projet » vers une boîte EP : anomalie retenue après travaux seulement) : pas de ligne « ' + LB + ' »');
    /* WC Wf, seul porteur d'une anomalie, à 60 m du croquis, contrebalancé par un regard public à 60 m de l'autre côté : à 1/100 (échelle
       choisie), sa bulle est hors du cadre */
    const d4 = fige(nouveau()); pt(d4, 'wc', 'wc', 0, 10); pt(d4, 'R1', 'regard', 0, 6, {tampon: 'fonte'}); pt(d4, 'RP', 'regard_pub', 0, 0, {}); pt(d4, 'Rg', 'regard_pub', -60, 0, {});
    ln(d4, 'tW', 'tr', 'EU', ['wc', 'R1']); ln(d4, 'tR', 'tr', 'EU', ['R1', 'RP']); ln(d4, 'C', 'col', 'EU', [[-62, 0], 'Rg', 'RP', [62, 0]]);
    pt(d4, 'Wf', 'wc', 60, 4); d4.anomManu = [manuel('m1', 'Wf')]; d4.echelle = 100;
    const r4 = releve(d4, 'avp'), bs = r4.marques.filter(m => m.k === 'bulle'), hors = bs.every(m => !(m.cx + m.r > RC[0] && m.cx - m.r < RC[2] && m.cy + m.r > RC[1] && m.cy - m.r < RC[3]));
    R.ok(bs.length > 0 && hors && !textes(r4).includes(LB), 'p11 seule bulle hors du cadre (1/100 choisi) : pas de ligne « ' + LB + ' » (' + bs.length + ' bulle(s), hors du cadre : ' + hors + ')');
    R.ok(!textes(releve(d4, 'edl')).includes(LA), 'p11 état des lieux du même croquis : pas de ligne « ' + LA + ' » (m233 ; jusqu\'à m231, la ligne)');
  }
  /* p12 (m186) : propriétés sur le générateur (graines 1 à 120, réglages d'aleatoire, avant-projet tiré pour toutes, étiquettes posées
     d'office) : sur l'avant-projet, aucune marque d'un élément « À supprimer » ; une bulle d'un objet non dessiné a R 0 et, posée d'office,
     est centrée sur l'emplacement (ou ramenée dans le cadre par dansCadre, comme placeLachee) ; la légende n'a ni « Tracé barré » ni ligne
     de bulle sans bulle qui touche le cadre ; témoin : les plans de l'état des lieux */
  {
    const G = require('./generateur.js'), TOUS = G.EXUTOIRES.concat(['infiltration', 'puits', 'exutoire']), RC = [7, 7, 212, 199], LB = 'Préconisation, voir la page 2';
    const rels = [], relsA = [], horsA = [], fautes = {inactif: [], bulle: [], legende: [], cadre: []}; let nSeules = 0, nTouchees = 0, nDecal = 0;
    for (let g = 1; g <= 120; g++){
      const d = fige(docSpec(G.gen(g, {avp: true, pLoop: (g % 10) / 10, maxN: 2 + g % 7, maxS: 1 + g % 4, maxC: g % 3, exutoires: TOUS, drains: true, sources: G.SOURCES.concat(G.GENERIQUES), champs: true})));
      d.el.forEach(e => { e.lab = null; });
      const idx = {}; d.el.forEach(e => { idx[e.id] = e; });
      const ra = releve(d, 'avp'), Ech = V.echellePlan(d, 'avp'), symb = new Set(ra.marques.filter(m => m.k === 'symb').map(m => m.id)); rels.push(releve(d, 'edl'));
      const inactif = id => !!idx[id] && !!idx[id].p && idx[id].p.st === 'supprimer';
      ra.marques.filter(m => (m.k === 'symb' || m.k === 'etiq') && inactif(m.id)).map(m => m.k + ' ' + m.id)
        .concat((ra.masquees || []).filter(q => inactif(q.id)).map(q => 'masquee ' + q.id), (ra.segs || []).filter(s => inactif(s[4])).map(s => 'segs ' + s[4]))
        .forEach(q => fautes.inactif.push(g + ' ' + q));
      const touchees = new Set();
      ra.marques.forEach((m, i) => {
        if (m.k !== 'bulle') return;
        const ob = idx[m.id]; if (!ob || !(inactif(m.id) || (ob.k === 'pt' && ob.t !== 'zone' && !symb.has(m.id)))) return;
        nSeules++;
        /* m212 : posée d'office, au centre (ramenée dans le cadre comme placeLachee), sauf quand un tuyau toucherait son disque (fauteD1) */
        const dans = dansRCP(m.A), q = dans ? V.placeLachee(m, m.A.x, m.A.y, Ech) : m.A, f = m.statut === 'office' ? fauteD1(ra, d, i, Ech) : {faute: ''};
        if (m.statut === 'office' && dans && toucheTuyau(ra, d, q.x, q.y)){ touchees.add(m); nTouchees++; if (f.decale) nDecal++; }
        if (m.R !== 0 || f.faute) fautes.bulle.push(g + ' ' + m.cle + ' (R ' + m.R + (f.faute ? ' ; ' + f.faute : '') + ')');
      });
      relsA.push(ra); horsA.push(touchees);
      const tx = textes(ra), touche = ra.marques.some(m => m.k === 'bulle' && m.cx + m.r > RC[0] && m.cx - m.r < RC[2] && m.cy + m.r > RC[1] && m.cy - m.r < RC[3]);
      if (tx.some(q => /barré/.test(q)) || tx.includes(LB) !== touche) fautes.legende.push(g);
      /* m191 : une bulle qui ne touche pas le cadre va avec un plan dit coupé */
      if (ra.marques.some(m => m.k === 'bulle' && !(m.cx + m.r > RC[0] && m.cx - m.r < RC[2] && m.cy + m.r > RC[1] && m.cy - m.r < RC[3])) && !V.echellesPlans(copie(d)).coupeAvp) fautes.cadre.push(g);
    }
    const dit = l => l.length + (l.length ? ' : ' + l.slice(0, 4).join(', ') : '');
    R.ok(!fautes.inactif.length, 'p12 générateur, avant-projet : aucune marque d\'un élément « À supprimer » (' + dit(fautes.inactif) + ')');
    R.ok(nSeules > 0 && !fautes.bulle.length, 'p12 générateur, avant-projet : bulles des objets non dessinés de rayon R 0, centrées si posées d\'office, à côté quand un tuyau toucherait leur disque (m212 ; '
      + nSeules + ' bulles, ' + nTouchees + ' touchées, ' + nDecal + ' à côté ; fautes ' + dit(fautes.bulle) + ')');
    /* m212 (T3) : hors des bulles seules posées d'office qu'un tuyau toucherait au centre, les ordres des plans d'avant-projet sont ceux de b62a3a0 */
    const eA = empreinteHors(relsA, (m, k) => horsA[k].has(m)); if (EMPREINTES) R.info('p12 avant-projet hors bulles touchées : ' + eA);
    R.ok(eA === '5fd5674c02817878', 'p12 générateur, plans d\'avant-projet : hors des bulles seules qu\'un tuyau toucherait (' + nTouchees + '), mêmes ordres que sur b62a3a0, la ligne du brun de la légende en plus (m231)' + L239 + L251 + L262 + L265 + L254 + ' (témoin ; empreinte ' + eA + ')');
    R.ok(!fautes.legende.length, 'p12 générateur, avant-projet : ni « Tracé barré » ni ligne « ' + LB + ' » sans bulle qui touche le cadre (graines en faute ' + dit(fautes.legende) + ')');
    R.ok(!fautes.cadre.length, 'p12 générateur, avant-projet (m191, garde) : chaque bulle touche le cadre, sinon le plan est dit coupé (coupeAvp ; graines en faute ' + dit(fautes.cadre) + ')');
    /* m219 (D3) : sur l'état des lieux, les « Projet » ne gênent plus les étiquettes ni les bulles posées d'office (44 plans changent ;
       avant m219 : 7350558e681887e7) ; hors d'elles (statut office ou collecteur), les ordres sont ceux de 1392438 */
    const hE = empreinteHors(rels, m => (m.k === 'etiq' || m.k === 'bulle') && (m.statut === 'office' || m.statut === 'collecteur'));
    if (EMPREINTES) R.info('p12 état des lieux hors étiquettes et bulles posées d\'office : ' + hE);
    R.ok(hE === 'b641509ad4b05363', 'p12 générateur, plans de l\'état des lieux : hors des étiquettes et des bulles posées d\'office, mêmes ordres que sur 1392438, la ligne du brun de la légende en plus (m231)' + L239 + L251 + L262 + L265 + ' (témoin de m219 ; empreinte ' + hE + ')');
    temoin('p12 générateur, plans de l\'état des lieux', rels, '9bd7e2ade2fdfdbe', 'eebfaf3, sauf la flèche du trop-plein (m211), les étiquettes et bulles posées d\'office des croquis à « Projet » (m219) et la ligne du brun de la légende (m231)' + L239 + L251 + L262 + L265);
  }
  /* p13 (m191, relecture de la v1.7.5 : défaut majeur né de m186) : l'emplacement d'une bulle seule (ancreBulle de l'objet retiré, rayon 0)
     compte pour l'emprise, l'échelle automatique et le dépassement du cadre de l'avant-projet. WC W > regard R « À supprimer » (tampon béton :
     préconisation n° 2) à Y m > puisard Pu « À supprimer », sans préconisation ; le projet relie W à une boîte B, puis au regard public Q */
  {
    const LB = 'Préconisation, voir la page 2', RC = [7, 7, 212, 199], bulles = rel => rel.marques.filter(m => m.k === 'bulle');
    const touche = m => m.cx + m.r > RC[0] && m.cx - m.r < RC[2] && m.cy + m.r > RC[1] && m.cy - m.r < RC[3];
    const entiere = m => m.cx - m.r >= RC[0] && m.cx + m.r <= RC[2] && m.cy - m.r >= RC[1] && m.cy + m.r <= RC[3];
    const desc = m => m ? 'n° ' + m.num + ' en (' + m.cx.toFixed(1) + ' ; ' + m.cy.toFixed(1) + '), R ' + m.R + ', objHors ' + m.objHors : 'aucune bulle';
    const ancien = (Y, ech) => {
      const d = fige(nouveau()); pt(d, 'W', 'wc', 0, 10); pt(d, 'R', 'regard', 1, Y, {tampon: 'beton'}, 'supprimer'); pt(d, 'Pu', 'puisard', 2, Y + 8, {}, 'supprimer');
      ln(d, 'a1', 'tr', 'EU', ['W', 'R'], 'supprimer'); ln(d, 'a2', 'tr', 'EU', ['R', 'Pu'], 'supprimer');
      pt(d, 'B', 'boite', 0, -3, {tampon: 'fonte'}); pt(d, 'Q', 'regard_pub', 0, -7, {}); ln(d, 'n1', 'tr', 'EU', ['W', 'B'], 'projet'); ln(d, 'n2', 'tr', 'EU', ['B', 'Q']);
      d.echelle = ech || 0; return d;
    };
    /* (a) Y = 25, échelle automatique : la bulle n° 2 dans le cadre, la ligne de légende, l'aperçu la compte ; emprise sans le puisard */
    const da = ancien(25), ra = releve(da, 'avp'), b2 = bulles(ra).find(m => m.id === 'R'), i2 = ra.marques.indexOf(b2), ch = V.chevauchementsPlan(ra);
    const nums = V.anomaliesDoc(copie(da), V.analyser(copie(da), 'edl')).filter(a => a.num).map(a => a.num + ':' + a.objId).join(' ');
    R.ok(nums === '1:W 2:R' && !!b2 && b2.num === 2 && b2.R === 0 && b2.objHors === false && entiere(b2) && textes(ra).includes(LB),
      'p13 (a) regard « À supprimer » à 25 m, échelle automatique : sa bulle seule entière dans le cadre, la ligne « ' + LB + ' » (' + nums + ' ; ' + desc(b2) + ')');
    const fo = !!b2 && !!ch.formes[i2], co = !!b2 && ch.coupes.some(q => q.i === i2);
    R.ok(fo && !co, 'p13 (a) aperçu : la bulle n° 2 compte, ni ignorée ni coupée par le cadre (forme ' + (fo ? 'présente' : 'absente') + ', ' + (co ? 'coupée' : 'non coupée') + ')');
    const emp = JSON.stringify(V.emprisePlan(copie(da), null, 'avp'));
    R.ok(emp === '[0,-7,1,25]', 'p13 (a) emprise de l\'avant-projet : jusqu\'à l\'emplacement de la bulle seule (1 ; 25), sans le puisard retiré sans préconisation (' + emp + ')');
    /* (b) échelle choisie : 1/300 (regard à 32 m, la bulle entre dans le cadre), 1/100 (regard à 60 m : le plan est coupé) */
    [[32, 300], [60, 100]].forEach(([Y, ech]) => {
      const d = ancien(Y, ech), bs = bulles(releve(d, 'avp')), cp = V.echellesPlans(copie(d)).coupeAvp;
      R.ok(bs.length === 2 && (bs.every(touche) || cp === true), 'p13 (b) regard à ' + Y + ' m, 1/' + ech + ' choisi : chaque bulle touche le cadre, sinon l\'avant-projet est dit coupé ('
        + bs.map(desc).join(' ; ') + ' ; coupeAvp ' + cp + ')');
    });
    /* (c) fosse F « À supprimer » seule au fond du jardin (30 m), seule préconisation ; le projet relie le WC au regard public par une boîte */
    const dc = fige(nouveau()); pt(dc, 'W', 'wc', 0, 10); pt(dc, 'F', 'fosse', 0, 30, {}, 'supprimer'); pt(dc, 'RP', 'regard_pub', 0, -7, {});
    ln(dc, 'f1', 'tr', 'EU', ['W', 'F'], 'supprimer'); ln(dc, 'f2', 'tr', 'EU', ['F', [6, 30], [6, -7], 'RP'], 'supprimer');
    pt(dc, 'B', 'boite', 0, -3, {tampon: 'fonte'}, 'projet'); ln(dc, 'n1', 'tr', 'EU', ['W', 'B'], 'projet'); ln(dc, 'n2', 'tr', 'EU', ['B', 'RP'], 'projet');
    ln(dc, 'C', 'col', 'EU', [[-10, -7], 'RP', [10, -7]]);
    const rc = releve(dc, 'avp'), bF = bulles(rc);
    R.ok(bF.length === 1 && bF[0].id === 'F' && bF[0].R === 0 && entiere(bF[0]) && textes(rc).includes(LB),
      'p13 (c) fosse « À supprimer » seule au fond du jardin : sa bulle seule dans le cadre, la ligne « ' + LB + ' » (' + bF.map(desc).join(' ; ') + ')');
    temoin('p13 plans d\'avant-projet (aucun tuyau ne touche leurs bulles seules : m212 n\'y change rien)', [ra, releve(ancien(32, 300), 'avp'), releve(ancien(60, 100), 'avp'), rc], 'f509511e430497b0', 'b62a3a0' + L239);
  }
  /* p14 (m212 ; .claude/conception-mineurs.md, D1 à D3, T1 à T3) : la bulle seule posée d'office d'un ouvrage retiré qui porte une
     préconisation, dont le disque toucherait un tuyau dessiné sur l'avant-projet (gardé ou « Projet »), se pose à côté de l'emplacement
     (fauteD1). Regard R « À supprimer » (tampon béton : préconisation) au milieu du tuyau gardé t, du WC W au regard public RP ; croix : un
     second tuyau gardé h, de l'évier E, traverse R ; texte : un texte libre « Fictif » à l'est de R ; cadre : R à 2 mm du haut du cadre,
     1/100 choisi, t à l'horizontale ; Projet : t retiré, le tuyau « Projet » n1 passe sur R (témoin : il passe par la boîte B, loin) */
  {
    const surTuyau = v => {
      const d = fige(nouveau()), c = v === 'cadre', y = c ? 18.8 : 5;
      pt(d, 'W', 'wc', c ? -6 : 0, c ? y : 10); pt(d, 'R', 'regard', 0, y, {tampon: 'beton'}, 'supprimer'); pt(d, 'RP', 'regard_pub', c ? 6 : 0, 0, {});
      ln(d, 't', 'tr', 'EU', c ? ['W', 'R', [6, y], 'RP'] : ['W', 'R', 'RP'], v === 'projet' || v === 'loin' ? 'supprimer' : null); ln(d, 'C', 'col', 'EU', [[-10, 0], 'RP', [16, 0]]);
      if (c) d.echelle = 100;
      if (v === 'croix'){ pt(d, 'E', 'evier', -5, 5); ln(d, 'h', 'tr', 'EU', ['E', 'R', [5, 5]]); }
      if (v === 'texte') d.el.push({id: 'X1', k: 'tx', x: .6, y: 5, txt: 'Fictif', taille: 2.5});
      if (v === 'projet') ln(d, 'n1', 'tr', 'EU', ['W', 'RP'], 'projet');
      if (v === 'loin'){ pt(d, 'B', 'boite', -4, 5, {tampon: 'fonte'}, 'projet'); ln(d, 'n1', 'tr', 'EU', ['W', 'B', 'RP'], 'projet'); }
      if (v === 'objet') d.anomManu = [manuel('m1', 'W')];
      return d;
    };
    const bulleR = rel => rel.marques.findIndex(m => m.k === 'bulle' && m.id === 'R');
    const desc = (rel, i) => { const m = rel.marques[i]; return m ? 'centre à ' + Math.hypot(m.cx - m.A.x, m.cy - m.A.y).toFixed(3) + ' mm de l\'emplacement, ' + m.statut + ', R ' + m.R + ', '
      + lignesDe(rel, m).length + ' trait' : 'aucune bulle'; };
    const cas = {}, VAR = [['', 'T1 regard « À supprimer » au milieu d\'un tuyau gardé'], ['croix', 'T2 deux tuyaux gardés en croix sur l\'emplacement'],
      ['cadre', 'T2 emplacement à 2 mm du haut du cadre (1/100 choisi)'], ['projet', 'T2 tuyau « Projet » qui passe sur l\'emplacement'],
      ['texte', 'T1 avec un texte libre à l\'est'], ['objet', 'T1 avec la bulle du WC dessiné']];
    VAR.forEach(([v, nom]) => {
      const d = surTuyau(v), rel = releve(d, 'avp'), i = bulleR(rel), Ech = V.echellePlan(copie(d), 'avp'), m = rel.marques[i], f = m ? fauteD1(rel, d, i, Ech) : {faute: 'aucune bulle'};
      cas[v] = {d, rel, i, Ech, m};
      R.ok(!!m && m.R === 0 && m.statut === 'office' && !f.faute && f.decale, 'p14 ' + nom + ' : la bulle seule de R à côté de l\'emplacement, sans toucher de tuyau, entière dans le cadre, trait '
        + 'de rappel parti de l\'emplacement, la place libre d\'« Espacer » la plus proche qui ne touche rien (' + desc(rel, i) + (f.faute ? ' ; ' + f.faute : '') + ')');
    });
    {
      const {d, rel, i, Ech, m} = cas[''], O = m ? m.ordres.map(j => rel.pages[m.page - 1].ordres[j]).filter(o => o.m === 'circle') : [], fo = m ? V.chevauchementsPlan(rel).formes[i] : null;
      const r2 = releve(d, 'avp'), m2 = r2.marques[bulleR(r2)];
      R.ok(!!m && O.length === 1 && pres(O[0].a[0], m.cx) && pres(O[0].a[1], m.cy) && JSON.stringify(fo) === JSON.stringify([{c: [m.cx, m.cy, m.r + .125]}])
        && !!m2 && m2.cx === m.cx && m2.cy === m.cy && V.echellePlan(copie(d), 'avp') === Ech,
        'p14 T1 même place dans les ordres du PDF (disque), dans le modèle de l\'aperçu (marque et forme du compteur de chevauchements) et d\'un relevé à l\'autre (' + desc(rel, i) + ')');
      /* texte libre à l'est : à égale distance, la place qui ne le touche pas */
      const t = cas.texte, mt = t.m, x1 = t.rel.marques.find(q => q.k === 'tx' && q.id === 'X1');
      const dT = mt ? Math.hypot(mt.cx - mt.A.x, mt.cy - mt.A.y) : NaN, dU = m ? Math.hypot(m.cx - m.A.x, m.cy - m.A.y) : NaN;
      const bx = mt ? [mt.cx - mt.r - .3, mt.cy - mt.r - .3, mt.cx + mt.r + .3, mt.cy + mt.r + .3] : null;
      const libre = !!bx && !!x1 && !(bx[0] < x1.cx + x1.w / 2 && bx[2] > x1.cx - x1.w / 2 && bx[1] < x1.cy + x1.h / 2 && bx[3] > x1.cy - x1.h / 2);
      R.ok(libre && Math.abs(dT - dU) < 1e-9, 'p14 T1 avec un texte libre à l\'est : à la même distance (' + dT.toFixed(3) + ' mm ; sans le texte ' + dU.toFixed(3) + '), la place qui ne touche pas le texte');
      /* « Espacer » et son gel : le relevé qui suit est le modèle, sans erreur, sur chaque croquis */
      const esp = VAR.map(([v]) => { const c = cas[v], dc = copie(c.d), res = V.espacerPlan(c.rel, c.Ech), ap = V.appliquerEspacer(dc, 'avp', c.rel, c.Ech, res, x => releve(x, 'avp'));
        return (v || 'T1') + ' ' + res.deplaces.length + (ap.egal && !ap.erreurs.length ? '' : ' faute ' + ap.erreurs.join(', ')); });
      R.ok(!esp.some(s => / faute/.test(s)), 'p14 « Espacer » puis le gel : le relevé suivant est le modèle, sans erreur (déplacés : ' + esp.join(' ; ') + ')');
    }
    /* T3 : bulle seule qu'aucun tuyau ne touche (« Projet » loin de R) : au centre, sans trait ; bulle placée à la main sur le tuyau : gardée */
    {
      const d = surTuyau('loin'), rel = releve(d, 'avp'), i = bulleR(rel), f = i >= 0 ? fauteD1(rel, d, i, V.echellePlan(copie(d), 'avp')) : {faute: 'aucune bulle'};
      R.ok(i >= 0 && !f.faute && !f.decale && !lignesDe(rel, rel.marques[i]).length, 'p14 T3 tuyau « Projet » loin de R : la bulle seule reste au centre, sans trait (témoin ; ' + desc(rel, i) + ')');
      const dm = surTuyau(''); V.ecrirePos(dm, 'avp', 'bulle', 'tampon:R', {dx: 0, dy: .2, E: 100, main: true});
      const rm = releve(dm, 'avp'), im = bulleR(rm), mm = rm.marques[im];
      R.ok(!!mm && mm.statut === 'main' && pres(mm.cx, mm.A.x) && pres(mm.cy, mm.A.y - 2) && toucheTuyau(rm, dm, mm.cx, mm.cy),
        'p14 T3 bulle placée à la main sur le tuyau : gardée à sa place (témoin ; ' + desc(rm, im) + ')');
    }
    /* T3 : hors des bulles seules touchées, les ordres des plans d'avant-projet sont ceux de b62a3a0 (bulle du WC dessiné, légende, page 2
       compris) ; les plans de l'état des lieux, entiers (m243 : sauf celui du texte libre « Fictif », que l'étiquette de R évite) */
    const hors = empreinteHors(VAR.map(([v]) => cas[v].rel), m => m.k === 'bulle' && m.id === 'R');
    if (EMPREINTES) R.info('p14 hors bulle de R : ' + hors);
    R.ok(hors === '72a4226ebf63ac7b', 'p14 T3 plans d\'avant-projet : hors de la bulle seule de R, mêmes ordres que sur b62a3a0 (bulle du WC dessiné, légende et page 2 compris ; empreinte ' + hors + ')');
    temoin('p14 T3 plans de l\'état des lieux des mêmes croquis', VAR.map(([v]) => releve(cas[v].d, 'edl')), '0345e4214041028a', 'b62a3a0, sauf l\'étiquette de R qui évite le texte libre (m243)');
    /* reprise de m212 (défaut 2 de la relecture) : deux textes libres « Cuisine » de part et d'autre de R, à 1/100 (± 0,65 m ; échelle
       automatique) et à 1/200 choisi (± 1,3 m) : chaque place libre du premier anneau sans tuyau (4,41 mm) touche un texte ; la bulle
       prend la plus proche qui ne touche rien (6,51 mm) : aucun chevauchement compté par l'aperçu, comme avant m212 (au centre). Échoue
       sur la première version de m212 (bulle sur le texte de l'est, un chevauchement) et sur b62a3a0 (au centre, sur le tuyau). Témoins :
       hors de la bulle de R, mêmes ordres que sur b62a3a0 ; « Espacer » puis le gel, sans erreur */
    {
      const rels = [], esp = [];
      [[.65, 0, '1/100, échelle automatique'], [1.3, 200, '1/200 choisi']].forEach(([xT, ech, nomE]) => {
        const d = surTuyau(''); if (ech) d.echelle = ech;
        [xT, -xT].forEach((x, k) => d.el.push({id: 'K' + (k + 1), k: 'tx', x, y: 5, txt: 'Cuisine', taille: 2.5}));
        const rel = releve(d, 'avp'), i = bulleR(rel), Ech = V.echellePlan(copie(d), 'avp'), m = rel.marques[i], f = m ? fauteD1(rel, d, i, Ech) : {faute: 'aucune bulle'};
        const ch = V.chevauchementsPlan(rel), dA = m ? Math.hypot(m.cx - m.A.x, m.cy - m.A.y) : NaN;
        rels.push(rel);
        R.ok(!!m && m.statut === 'office' && !f.faute && f.decale && dA > 4.5 && V.cEspacer(rel, i) === 0 && !ch.paires.length && !ch.coupes.length,
          'p14 T1 avec deux textes libres « Cuisine » de part et d\'autre de R (' + nomE + ') : la bulle seule à la place libre la plus proche qui ne touche rien, '
          + 'au-delà du premier anneau sans tuyau, aucun chevauchement compté par l\'aperçu (' + desc(rel, i) + ' ; ' + ch.paires.length + ' paire(s), ' + ch.coupes.length
          + ' coupe(s)' + (f.faute ? ' ; ' + f.faute : '') + ')');
        const res = V.espacerPlan(rel, Ech), ap = V.appliquerEspacer(copie(d), 'avp', rel, Ech, res, x => releve(x, 'avp'));
        esp.push(nomE + ' ' + res.deplaces.length + (ap.egal && !ap.erreurs.length ? '' : ' faute ' + ap.erreurs.join(', ')));
      });
      R.ok(!esp.some(s => / faute/.test(s)), 'p14 deux textes libres, « Espacer » puis le gel : le relevé suivant est le modèle, sans erreur (déplacés : ' + esp.join(' ; ') + ')');
      const h2 = empreinteHors(rels, m => m.k === 'bulle' && m.id === 'R'); if (EMPREINTES) R.info('p14 deux textes libres, hors bulle de R : ' + h2);
      R.ok(h2 === '04b07e390a59beb6', 'p14 deux textes libres : hors de la bulle seule de R, mêmes ordres que sur b62a3a0 (témoin ; empreinte ' + h2 + ')');
    }
  }
  /* p15 (m219, Q23 a ; .claude/conception-mineurs.md, D1 à D3, T1 à T3) : sur le plan de l'état des lieux, qui ne les dessine pas, les
     éléments « Projet » ne gênent plus les étiquettes ni les bulles posées d'office. Regard existant R en (0, 0), 1/100 choisi. T1 : un
     regard « Projet » P tout près (symbole) ; une boîte « Projet » B et le tuyau « Projet » n1 de R à B (tronçon) ; l'étiquette de P
     écrite par l'aperçu de l'avant-projet à l'est de R (e.lab) ; la bulle d'une anomalie sur P posée à l'est de R, ou posée d'office :
     l'étiquette de R (la bulle de l'anomalie m2 sur R) a la place qu'elle a sur le même croquis sans ses « Projet » (avant : elle les
     évitait). T2 : regard « Projet » P en (-1 ; 0,5), avant R dans le croquis : son étiquette lâchée dans l'aperçu de l'avant-projet sur
     la place de celle de R à l'état des lieux, puis « Replacer toutes les étiquettes de ce plan » : le plan de l'état des lieux ne change
     pas (avant : il changeait aux deux gestes). Témoins (T3, empreintes relevées sur 1392438) : les plans d'avant-projet de ces croquis ;
     l'étiquette de R posée à la main sur le symbole de P, gardée ; le générateur sans « Projet », ou avec des « À supprimer » seuls */
  {
    const sansProjet = d => { const c = copie(d), P = new Set(c.el.filter(e => e.p && e.p.st === 'projet').map(e => e.id)); c.el = c.el.filter(e => !P.has(e.id)); c.anomManu = (c.anomManu || []).filter(a => !P.has(a.objId)); return c; };
    const regards = v => {
      const d = fige(nouveau()); d.echelle = 100; pt(d, 'R', 'regard', 0, 0, {tampon: 'fonte'});
      if (v === 'symbole') pt(d, 'P', 'regard', 1, 0, {tampon: 'fonte'}, 'projet');
      if (v === 'tronçon'){ pt(d, 'B', 'boite', 4, 0, {res: 'EU', tampon: 'fonte'}, 'projet'); ln(d, 'n1', 'tr', 'EU', ['R', 'B'], 'projet'); }
      if (v === 'étiquette'){ pt(d, 'P', 'regard', 0, -3, {tampon: 'fonte'}, 'projet'); V.ecrirePos(d, 'avp', 'lab', 'P', {dx: 1.017, dy: 3, E: 100, main: true}); }
      if (v === 'bulle posée'){ pt(d, 'P', 'regard', 0, -3, {tampon: 'fonte'}, 'projet'); d.anomManu = [manuel('m1', 'P', {dx: -.41, dy: 3, E: 100}), manuel('m2', 'R')]; }
      if (v === 'bulle d\'office'){ pt(d, 'P', 'regard', .3, -.4, {tampon: 'fonte'}, 'projet'); d.anomManu = [manuel('m1', 'P'), manuel('m2', 'R')]; }
      return d;
    };
    const relsA = [];
    ['symbole', 'tronçon', 'étiquette', 'bulle posée', 'bulle d\'office'].forEach(v => {
      const d = regards(v), e = releve(d, 'edl'), s = releve(sansProjet(d), 'edl'), b = /bulle/.test(v);
      const de = rel => 'étiquette de R ' + place(rel, 'etiq', 'R') + (b ? ', bulle de m2 ' + place(rel, 'bulle', 'm2') : '');
      /* sans bulle, le plan entier est celui du croquis sans ses « Projet » ; avec, seule la numérotation des anomalies diffère */
      const entier = b || empreinte(e) === empreinte(s);
      R.ok(de(e) === de(s) && entier && !marques(e, 'bulle', 'm1').length, 'p15 T1 ' + v + ' « Projet » près de R, plan de l\'état des lieux : places '
        + 'posées d\'office comme sans les « Projet »' + (b ? ', ni la bulle de m1' : ', plan entier') + ' (' + de(e) + ' ; sans : ' + de(s) + (entier ? '' : ' ; plans différents') + ')');
      relsA.push(releve(d, 'avp'));
    });
    {
      const d = fige(nouveau()); d.echelle = 100; pt(d, 'P', 'regard', -1, .5, {tampon: 'fonte'}, 'projet'); pt(d, 'R', 'regard', 0, 0, {tampon: 'fonte'});
      const r0 = releve(d, 'edl'), e0 = empreinte(r0), a0 = releve(d, 'avp'), Ech = V.echellePlan(copie(d), 'avp');
      const lr = marques(r0, 'etiq', 'R')[0], ar = marques(a0, 'etiq', 'R')[0], ap = marques(a0, 'etiq', 'P')[0];
      const q = V.placeLachee(ap, ar.A.x + lr.cx - lr.A.x, ar.A.y + lr.cy - lr.A.y, Ech), ecrit = V.ecrirePos(d, 'avp', 'lab', 'P', q.v);
      const r1 = releve(d, 'edl'), a1 = releve(d, 'avp'), mp = marques(a1, 'etiq', 'P')[0];
      V.replacerEtiquettes(d, 'avp', a1.marques.filter(m => m.page === 1 && m.k === 'etiq').map(m => m.id));
      const r2 = releve(d, 'edl'); relsA.push(a0, a1, releve(d, 'avp'));
      R.ok(ecrit && !!mp && mp.statut === 'main' && empreinte(r1) === e0, 'p15 T2 étiquette du regard « Projet » P lâchée dans l\'aperçu de l\'avant-projet '
        + 'sur la place de celle de R à l\'état des lieux : plan de l\'état des lieux inchangé (P ' + place(a1, 'etiq', 'P') + ' sur l\'avant-projet ; R '
        + place(r0, 'etiq', 'R') + ' puis ' + place(r1, 'etiq', 'R') + ' à l\'état des lieux)');
      R.ok(empreinte(r2) === e0, 'p15 T2 puis « Replacer toutes les étiquettes de ce plan » (avant-projet) : plan de l\'état des lieux inchangé (R '
        + place(r2, 'etiq', 'R') + ')');
    }
    /* T3 : témoins */
    temoin('p15 T3 plans d\'avant-projet des croquis de T1 et T2', relsA, '42fc015e7edfebbf', '1392438' + L239 + L254);
    {
      const d = regards('symbole'), ecrit = V.ecrirePos(d, 'edl', 'lab', 'R', {dx: 1, dy: 0, E: 100, main: true}), rel = releve(d, 'edl'), m = marques(rel, 'etiq', 'R')[0];
      R.ok(ecrit && !!m && m.statut === 'main', 'p15 T3 étiquette de R posée à la main sur le symbole du regard « Projet » P : gardée (' + place(rel, 'etiq', 'R') + ')');
      temoin('p15 T3 étiquette de R posée à la main, plan de l\'état des lieux', rel, 'c60d8c0842cd9362', '1392438' + L239);
    }
    {
      const G = require('./generateur.js'), TOUS = G.EXUTOIRES.concat(['infiltration', 'puits', 'exutoire']), rels = [];
      for (let g = 1; g <= 60; g++){
        const o = {pLoop: (g % 10) / 10, maxN: 2 + g % 7, maxS: 1 + g % 4, maxC: g % 3, exutoires: TOUS, drains: true, sources: G.SOURCES.concat(G.GENERIQUES), champs: true};
        const d = fige(docSpec(G.gen(g, Object.assign({avp: false}, o)))), d2 = fige(docSpec(G.gen(g, Object.assign({avp: true}, o))));
        d.el.forEach(e => { e.lab = null; }); d2.el.forEach(e => { e.lab = null; if (e.p && e.p.st === 'projet') e.p.st = 'supprimer'; });
        /* m232 : trois tuyaux d'une pièce au réseau non déterminé et d'une autre au réseau connu, tracés dans l'autre sens : 1392438, qui
           prenait le réseau de la première pièce tracée, y prend aussi le réseau connu (sans cette ligne, sur 1392438 : 99ada9b091d1ddc2) */
        const inv = {17: 'L11', 33: 'L8', 45: 'L6'}[g], l = d.el.find(e => e.id === inv); if (l){ l.v.reverse(); l.p.sens = -l.p.sens; }
        [d, d2].forEach(x => rels.push(releve(x, 'edl'), releve(x, 'avp')));
      }
      temoin('p15 T3 générateur (graines 1 à 60) sans « Projet », ou avec des « À supprimer » seuls : plans des deux modes', rels, 'df812e67efe1e1e7', '1392438, sauf, à la légende, la ligne du brun (m231) et celle du bout gris de ces trois tuyaux (m233)' + L239 + L251 + L262 + L265 + L254);
    }
    /* T4 (reprise de m219, défaut 1 ; D2, voie b) : une place écrite dans e.lab depuis l'aperçu de l'état des lieux est prise sans les
       « Projet », comme la pose d'office de ce plan ; l'écran du croquis et le DXF, qui les dessinent, la lisent aussi (accepté). R en
       (0 ; 0), regard « Projet » P en (1 ; 0), 1/100. « Replacer » l'étiquette de R (posée d'office) : e.lab reçoit sa place de l'état des
       lieux, (1,0171 ; 0) (avant m219 : (0,9471 ; 0,4872), hors de P) ; les plans de l'état des lieux et d'avant-projet (gel) ne bougent
       pas ; à l'écran (o.E 100, comme l'éditeur) et dans le DXF, l'étiquette de R est sur le symbole de P (rayon : 0,17 m à 1/100). Gel
       d'« Espacer » : l'étiquette d'un regard X en (0 ; 2) poussée sur la place de celle de R ; e.lab de R reçoit la place affichée */
    {
      const labR = d => d.el.filter(e => e.id === 'R')[0].lab, dit = L => L ? '(' + L.dx.toFixed(4) + ' ; ' + L.dy.toFixed(4) + ')' : 'aucune';
      const ici = (L, ecart) => !!L && Math.abs(L.dx - 1.0171) < 1e-4 && Math.abs(L.dy) < 1e-9 && L.E === 100 && !L.main && !!L.ecart === ecart;
      const d = regards('symbole'), e0 = releve(d, 'edl'), a0 = releve(d, 'avp'), n = V.replacerEtiquettes(d, 'edl', ['R']), e1 = releve(d, 'edl'), a1 = releve(d, 'avp');
      const memes = empreinte(e1) === empreinte(e0) && empreinte(a1) === empreinte(a0);
      R.ok(n === 1 && ici(labR(d), false) && memes, 'p15 T4 « Replacer » l\'étiquette de R sur l\'état des lieux : e.lab reçoit sa place de ce plan, prise sans le regard « Projet » P, '
        + '(1,0171 ; 0) ; plans de l\'état des lieux et d\'avant-projet inchangés (e.lab ' + dit(labR(d)) + (memes ? '' : ' ; un plan a changé') + ')');
      const vue = new V.Vue(800, 600); vue.s = 100; vue.cx = 0; vue.cy = 0;
      const zs = V.dessinerCroquis(RD.canevas().ctx, d, V.analyser(copie(d), 'edl'), vue, 1, {E: 100});
      const zR = zs.filter(z => z.type === 'etiq' && z.id === 'R')[0], zP = zs.filter(z => z.type === 'pt' && z.id === 'P')[0];
      const ecran = !!zR && !!zP && Math.hypot((zR.b[0] + zR.b[2]) / 2 - zP.x, (zR.b[1] + zR.b[3]) / 2 - zP.y) < zP.r;
      const x = RD.dxf(d), iP = x.ents.filter(q => q.type === 'INSERT' && q.cal === 'VEDE-PROJET')[0], tR = x.ents.filter(q => q.type === 'TEXT' && q.cal === 'VEDE-ETIQUETTES').slice(0, 2);
      const dxf = !!iP && tR.length === 2 && tR[0].c['1'] === 'Regard' && tR.every(q => Math.abs(q.a.x - iP.a.x) < .17 && Math.abs(q.a.y - iP.a.y) < .17);
      R.ok(ecran && dxf, 'p15 T4 l\'écran du croquis et le DXF lisent e.lab : l\'étiquette de R y est sur le symbole de P, qu\'ils dessinent (accepté ; écran '
        + (ecran ? 'oui' : 'non') + ', DXF ' + tR.map(q => q.c['1'] + ' (' + q.a.x.toFixed(4) + ' ; ' + q.a.y.toFixed(4) + ')').join(', ') + ')');
      const g = regards('symbole'); pt(g, 'X', 'regard', 0, 2, {tampon: 'fonte'});
      const rel = releve(g, 'edl'), iX = rel.marques.findIndex(m => m.k === 'etiq' && m.id === 'X'), mR = marques(rel, 'etiq', 'R')[0];
      const ap = iX >= 0 && mR ? V.appliquerEspacer(g, 'edl', rel, 100, {deplaces: [{i: iX, cx: mR.cx, cy: mR.cy}]}, y => releve(y, 'edl')) : null;
      R.ok(!!ap && ap.egal && ap.figes.indexOf('etiq:R') >= 0 && ici(labR(g), true), 'p15 T4 gel d\'« Espacer » sur l\'état des lieux (étiquette de X poussée sur la place '
        + 'de celle de R) : e.lab de R reçoit sa place affichée, prise sans P (e.lab ' + dit(labR(g)) + (ap ? ', figées ' + ap.figes.join(' ') : '') + ')');
    }
  }
  /* p16 (m230 ; .claude/conception-mineurs.md, D1 à D4, T1 à T3) : le plan de l'état des lieux ne montre pas un raccord posé d'office que
     seul le projet relie à un second tracé (raccordsCaches), même s'il porte une anomalie, et n'imprime pas la bulle de celle-ci : elle
     n'est plus ni posée ni un obstacle. Raccord J en (0, 0), regard existant R en (0,5 ; 0,4), 1/100 choisi ; m1 sur J, m2 sur R. T1, m1
     posée d'office : J est le piquage d'un tuyau « Projet » sur un collecteur existant (seul, et en mode intégré), le bout d'un tuyau
     existant que prolonge un tuyau « Projet », ou relie deux tuyaux « Projet ». T2, m1 à une place enregistrée : à la main (R en (0 ;
     0,3)), par « Espacer », à la main en mode intégré. La bulle de m2 est à la place qu'elle a sans m1, et les deux pages sont celles du
     même croquis où m1 n'est reliée à aucun objet ; m1 garde son numéro au tableau de la page 2. Avant : bulle de m2 de l'autre côté de R
     (T1, « Espacer »), ou à 6,11 mm de lui au lieu de 4,11 (à la main). Générateur : regard et m2 à (0,5 ; 0,5) de chaque raccord caché
     (avant : 17 plans changés sur 40). Témoins (T3, empreintes relevées sur 17de7c6) : les mêmes croquis sans m1, ou m1 sans objet ; leurs
     plans d'avant-projet, qui montrent J ; J qui tient deux tracés existants, ou posé à la main (état des lieux), et piquage « À
     supprimer » (avant-projet ; bulle seule) : la bulle de m1 est posée et compte ; J caché, sans m1, reste un obstacle (D4, limite de
     m186 ; R en (0 ; -0,2)) ; écran et DXF ; générateur : aucune anomalie déduite sur un raccord caché */
  {
    /* tracés que tient J : [type, points, statut] */
    const COL = ['col', [[-6, 0], 'J', [6, 0]]], piq = st => [COL, ['tr', ['J', [0, -4]], st]], suite = st => [['tr', [[-6, 0], 'J'], st], ['tr', ['J', [6, 0]], 'projet']];
    const TRACES = {piquage: piq('projet'), prolongement: suite(''), 'deux projets': suite('projet'), existant: piq(''), retiré: piq('supprimer')};
    const OBS = 'Anomalie fictive du raccord', A_LA_MAIN = {R: [0, .3], bulle: {dx: 0, dy: .4, E: 100, main: true}};
    /* anomalies du dossier (mode intégré) : A1 (m1) sur l'objet obj, sauf sans ; A2 (m2) sur R */
    const fiche = (id, objId, obs) => ({id, createdAt: '2026-11-01', reseau: 'EU', observation: obs, preconisation: 'Préconisation fictive', nc: true, installation: '', categorie: 'autre', croquis: {objId}});
    const ext = (app, obj, sans) => app ? {anomalies: (sans ? [] : [fiche('A1', obj, OBS)]).concat([fiche('A2', 'R', 'Anomalie fictive')])} : {};
    /* o : R, place de R ; bulle, place enregistrée de m1 ; app, mode intégré ; main, raccord posé à la main. Relevés du plan mode : tel quel
       (e), sans m1 (s), m1 reliée à aucun objet (n) ; c1 et c2, les clés de m1 et m2 */
    const raccord = (v, mode, o) => {
      o = Object.assign({R: [.5, .4]}, o);
      const d = fige(nouveau()), j = pt(d, 'J', 'jonction', 0, 0), app = !!o.app; d.echelle = 100; j.auto = !o.main; pt(d, 'R', 'regard', o.R[0], o.R[1], {tampon: 'fonte'});
      TRACES[v].forEach((t, i) => ln(d, 'n' + i, t[0], 'EU', t[1], t[2]));
      if (!app) d.anomManu = [Object.assign(manuel('m1', 'J', o.bulle), {obs: OBS}), manuel('m2', 'R')]; else if (o.bulle) d.decisions['app:A1'] = {bulle: o.bulle};
      const s = copie(d), n = copie(d); if (!app){ s.anomManu.shift(); n.anomManu[0].objId = null; }
      return {d, e: releve(d, mode, ext(app, 'J')), s: releve(s, mode, ext(app, 'J', true)), n: releve(n, mode, ext(app, null)), c1: app ? 'app:A1' : 'm1', c2: app ? 'app:A2' : 'm2'};
    };
    /* zones de l'écran du croquis d (état des lieux, 1/100, comme l'éditeur), dessiné sur le canevas factice cv */
    const ecran = (d, cv) => { const an = V.analyser(copie(d), 'edl'), vue = new V.Vue(800, 600); vue.s = 100; vue.cx = 0; vue.cy = 0; return V.dessinerCroquis(cv.ctx, d, an, vue, 1, {E: 100, anomalies: V.anomaliesDoc(d, an)}); };
    const relsS = [], relsA = [];
    [['T1 piquage « Projet » sur un collecteur existant', 'piquage'], ['T1 le même, mode intégré', 'piquage', {app: true}], ['T1 tuyau existant prolongé par un tuyau « Projet »', 'prolongement'],
      ['T1 raccord de deux tuyaux « Projet »', 'deux projets'], ['T2 bulle de m1 placée à la main', 'piquage', A_LA_MAIN], ['T2 bulle de m1 placée par « Espacer »', 'piquage', {bulle: {dx: .09, dy: .4, E: 100, ecart: true}}],
      ['T2 bulle de m1 placée à la main, mode intégré', 'piquage', Object.assign({app: true}, A_LA_MAIN)]].forEach(([nom, v, o]) => {
      const t = raccord(v, 'edl', o), a = place(t.e, 'bulle', t.c2), b = place(t.s, 'bulle', t.c2), memes = empreinte(t.e) === empreinte(t.n), cache = !!V.raccordsCaches(t.d, 'edl', {J: true}).J;
      const p2 = textes(t.e, 1), num = p2.slice(0, Math.max(0, p2.indexOf(OBS))).filter(x => /^\d+$/.test(x)).pop();
      R.ok(cache && a !== 'aucune' && a === b && memes && !marques(t.e, 'bulle', t.c1).length && num === '1', 'p16 ' + nom + ', plan de l\'état des lieux, qui ne montre pas J : la bulle de m1 ne gêne pas celle de m2 ('
        + a + ' ; sans m1 : ' + b + (memes ? '' : ' ; plan changé') + ' ; m1 au tableau : n° ' + num + ')');
      relsS.push(t.s, t.n); relsA.push(raccord(v, 'avp', o).e);
    });
    const G = require('./generateur.js'), TOUS = G.EXUTOIRES.concat(['infiltration', 'puits', 'exutoire']), changes = [], surCache = []; let nJ = 0, nD = 0;
    for (let g = 1; g <= 120; g++){
      const d = fige(docSpec(G.gen(g, {avp: true, pLoop: (g % 10) / 10, maxN: 2 + g % 7, maxS: 1 + g % 4, maxC: g % 3, exutoires: TOUS, drains: true, sources: G.SOURCES.concat(G.GENERIQUES), champs: true})));
      const porte = {}, l = V.anomaliesDoc(d, V.analyser(d, 'edl')).filter(a => a.objId); l.forEach(a => { porte[a.objId] = true; });
      const caches = V.raccordsCaches(d, 'edl', porte); nD += l.length; l.forEach(a => { if (caches[a.objId]) surCache.push(g + ' ' + a.cle); });
      d.el.filter(j => j.t === 'jonction' && V.raccordsCaches(d, 'edl', {[j.id]: true})[j.id]).forEach(j => {
        const x = [j.id, null].map(objId => { const c = copie(d); pt(c, 'RV', 'regard', j.x + .5, j.y + .5, {tampon: 'fonte'}); c.anomManu = [manuel('m1', objId), manuel('m2', 'RV')]; return empreinte(releve(c, 'edl')); });
        nJ++; if (x[0] !== x[1]) changes.push(g + ' ' + j.id);
      });
    }
    R.ok(nJ > 0 && !changes.length, 'p16 T1 générateur (graines 1 à 120), regard et m2 à (0,5 ; 0,5) de chaque raccord caché : même plan de l\'état des lieux que si m1 n\'est reliée à aucun objet ('
      + changes.length + ' changés sur ' + nJ + (changes.length ? ' : ' + changes.slice(0, 6).join(', ') + '…' : '') + ')');
    /* T3 : témoins */
    temoin('p16 T3 croquis de T1 et T2 sans m1, ou m1 sans objet, plans de l\'état des lieux', relsS, '521e457afcc36d21', '17de7c6' + L239);
    temoin('p16 T3 croquis de T1 et T2, plans d\'avant-projet (J y est dessiné)', relsA, '2d89623a9a11542c', '17de7c6' + L239);
    [['J tient deux tracés existants, état des lieux', 'existant', 'edl', null, '28600004c6e9b628'], ['J posé à la main, état des lieux', 'piquage', 'edl', {main: true}, '4ab6b4b2ec89bf3b'],
      ['piquage « À supprimer », avant-projet (bulle seule)', 'retiré', 'avp', null, '6071fcaf4e2f0186']].forEach(([nom, v, mode, o, attendue]) => {
      const t = raccord(v, mode, o), m = marques(t.e, 'bulle', 'm1')[0], a = place(t.e, 'bulle', 'm2'), b = place(t.s, 'bulle', 'm2');
      R.ok(!!m && (m.R === 0) === (mode === 'avp') && a !== b, 'p16 T3 ' + nom + ' : la bulle de m1 est posée et compte pour celle de m2 (m1 ' + place(t.e, 'bulle', 'm1') + ' ; m2 ' + a + ' ; sans m1 : ' + b + ')');
      temoin('p16 T3 ' + nom, t.e, attendue, '17de7c6' + L239);
    });
    {
      const d = raccord('piquage', 'edl', {R: [0, -.2]}).d; d.anomManu.shift(); const s = copie(d);
      s.el = s.el.filter(e => e.id !== 'J' && e.id !== 'n1'); s.el.forEach(e => (e.v || []).forEach(v => { v.a = null; }));
      const a = place(releve(d, 'edl'), 'bulle', 'm2'), b = place(releve(s, 'edl'), 'bulle', 'm2');
      R.ok(a !== 'aucune' && b !== 'aucune' && a !== b, 'p16 T3 J caché, sans m1, reste un obstacle (D4 ; limite de m186) : bulle de m2 ' + a + ' ; sans J ni son tuyau « Projet » : ' + b);
    }
    {
      const d = raccord('piquage', 'edl').d, cv = RD.canevas(), zones = ecran(d, cv), sha = x => crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 16);
      /* DXF sans ses traits de rappel (LINE du calque des étiquettes, m253) */
      const e = sha([zones, cv.traits, cv.textes]) + ' ' + sha(RD.dxf(d).texte.replace(/ {2}0\r?\nLINE\r?\n {2}8\r?\nVEDE-ETIQUETTES\r?\n(?:(?! {2}0\r?\n).*\n.*\n)*/g, '')); if (EMPREINTES) R.info('p16 T3 écran et DXF : ' + e);
      R.ok(zones.some(z => z.type === 'bulle' && z.id === 'm1') && e === '889df772e8b367c6 b0f70142d728853c', 'p16 T3 écran du croquis et DXF (hors traits de rappel, m253), qui dessinent J et la bulle de m1 (témoin : comme sur 17de7c6 ; empreintes ' + e + ')');
    }
    R.ok(nD > 0 && !surCache.length, 'p16 T3 générateur (graines 1 à 120) : aucune des ' + nD + ' anomalies déduites n\'est sur un raccord caché' + (surCache.length ? ' (' + surCache.join(', ') + ')' : ''));
    /* T4 (reprise ; D2, voie b de m219) : une place de bulle écrite depuis l'aperçu de l'état des lieux est celle de ce plan, prise sans la
       bulle de m1, qu'il n'imprime pas ; l'écran du croquis et le DXF, qui dessinent les deux, la lisent aussi (accepté ; les notices le
       disent). m1 placée à la main en (0 ; 0,4) ; regards existants X (1 ; 0,5) et Y (1,3 ; 0,65), un chevauchement compté : « Espacer »
       déplace l'étiquette de R et fige la bulle de m2 à sa place affichée, 4,11 mm à l'ouest de R ; l'avant-projet ne bouge pas (gel). À
       l'écran et dans le DXF, les centres des deux bulles, de 2,1 mm de rayon, sont à 0,89 mm (avant m230 : à 6,48, bulle de m2 non figée) */
    {
      const d = raccord('piquage', 'edl', {bulle: A_LA_MAIN.bulle}).d; pt(d, 'X', 'regard', 1, .5, {tampon: 'fonte'}); pt(d, 'Y', 'regard', 1.3, .65, {tampon: 'fonte'});
      const r0 = releve(d, 'edl'), a0 = empreinte(releve(d, 'avp')), ap = V.appliquerEspacer(d, 'edl', r0, 100, V.espacerPlan(r0, 100), y => releve(y, 'edl')), r1 = releve(d, 'edl');
      const b = d.anomManu[1].bulle, p0 = place(r0, 'bulle', 'm2'), p1 = place(r1, 'bulle', 'm2'), n = [r0, r1].map(r => V.chevauchementsPlan(r).paires.length), avp = empreinte(releve(d, 'avp')) === a0;
      R.ok(ap.egal && ap.figes.indexOf('bulle:m2') >= 0 && !!b && Math.abs(b.dx + .4115) < 1e-4 && Math.abs(b.dy) < 1e-9 && b.ecart && p1.replace('ecart', 'office') === p0 && n.join() === '1,0' && avp,
        'p16 T4 « Espacer » sur l\'état des lieux, bulle de m1 placée à la main sur J caché : la bulle de m2 est figée à sa place affichée, prise sans elle (' + p0 + ' puis ' + p1 + ' ; figées '
        + ap.figes.join(' ') + ' ; chevauchements ' + n.join(' puis ') + (avp ? '' : ' ; avant-projet changé') + ')');
      const z = ecran(d, RD.canevas()).filter(q => q.type === 'bulle'), x = RD.dxf(d).ents.filter(q => q.type === 'CIRCLE' && q.cal === 'VEDE-ANOMALIES').map(q => ({x: q.a.x, y: q.a.y, r: +q.c['40']}));
      const ec = l => l.length === 2 ? Math.hypot(l[0].x - l[1].x, l[0].y - l[1].y) / l[0].r * 2.1 : NaN;
      R.ok(ec(z) < 1 && ec(x) < 1, 'p16 T4 l\'écran du croquis et le DXF lisent cette place : la bulle de m2 y est sur celle de m1, qu\'ils dessinent (accepté ; centres à ' + ec(z).toFixed(2) + ' et '
        + ec(x).toFixed(2) + ' mm)');
      const NOTICE = /l'étiquette ou la bulle peut (alors|y) couvrir un (élément )?« Projet », sa bulle ou celle d'un raccord que ce plan ne montre pas/;
      const muettes = ['croquis/LISEZMOI.txt', 'LISEZMOI.txt'].filter(f => !NOTICE.test(require('fs').readFileSync(require('path').join(dir, f), 'utf8').replace(/\s+/g, ' ')));
      R.ok(!muettes.length, 'p16 T4 croquis/LISEZMOI.txt et LISEZMOI.txt le disent' + (muettes.length ? ' (muettes : ' + muettes.join(', ') + ')' : ''));
    }
  }
  /* p17 (m265) : WC > boîte « EU » B1 > regard public V « EP » ; le projet mène B1 à un regard public V2 « EU » ; page 2 de l'avant-projet */
  for (const garde of [false, true]){
    const d = nouveau(), BC = 'Boîte de branchement EU : rejet au réseau EP'; pt(d, 'wc', 'wc', 0, 10); pt(d, 'B1', 'boite', 0, 6, {res: 'EU', tampon: 'fonte'}); pt(d, 'V', 'regard_pub', 0, 2, {res: 'EP'}); pt(d, 'V2', 'regard_pub', 5, 2, {res: 'EU'}, 'projet');
    ln(d, 'L1', 'tr', '', ['wc', 'B1']); ln(d, 'L2', 'tr', '', ['B1', 'V'], garde ? null : 'supprimer'); ln(d, 'L3', 'tr', '', ['B1', 'V2'], 'projet');
    const L = ['edl', 'avp'].map(m => V.anomaliesDoc(copie(d), V.analyser(copie(d), m)).map(a => a.cle + ' ' + a.st).sort().join(', ')), txt = await textesPdf(d, {mode: 'avp'}), c = tableC(txt);
    const tab = [[BC, 'Reprise du branchement sur le réseau EU'], ['WC : rejet au réseau EP', 'Déconnexion du réseau EP et raccordement au branchement EU']].every(([o, p]) => { const i = txt.indexOf(o); return i > 0 && txt[i - 1] === p; });
    R.ok(L[0] === 'boite-col:B1:V retenue, eu-ep:wc retenue' && L[1] === (garde ? 'boite-col:B1:V retenue' : '') && tab && c.length === 1 && c[0] === (garde ? RESTE(BC) : PDF_OK),
      'p17 boîte « EU » vers un regard public « EP », reprise au projet, ancienne sortie ' + (garde ? 'gardée : la boîte reste dite après travaux' : '« À supprimer » : rien ne reste') + ' (' + L.map(x => x || 'rien').join(' | ') + ' ; page 2 : ' + c.join(' ; ') + (tab ? '' : ' ; préconisations absentes du tableau') + ')');
  }
  R.fin();
})().catch(e => { console.log('ERREUR ' + (e && e.stack || e)); process.exitCode = 1; });
