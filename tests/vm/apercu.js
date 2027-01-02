// Moteur de l'aperçu du plan (m167 ; A1 à A4 et A17 de la conception de l'aperçu) : pdfPlan dessine sur un releveur (o.cible) qui note
// chaque ordre du plan PDF sur sa page, avec des marques (o.marque) autour des étiquettes, textes libres, bulles, symboles et éléments fixes ;
// rejouerPage rejoue une page sur un contexte 2D ; chevauchementsPlan compte les recouvrements de la page 1. Contrôles :
// (a) témoins du livrable : les ordres du releveur sont ceux du vrai jsPDF (espion du premier niveau), toutes pages, avec et sans marques,
// logo illisible compris ;
// (b) flux : départ et ligne de base de chaque ligne de texte, lus dans le PDF non compressé, égaux à ceux du releveur ; largeur imprimée ;
// (c) rejeu sur un faux contexte 2D (textes, halo, découpe au cadre, tracés et leur peinture, logo) ; (d) marques et leurs statuts
// (« ecart » compris) ; (e) chevauchements de plans construits : recouvrement exact, boîte d'une ligne, seuils de 0,3 mm ;
// (f) mode strict du releveur ; arguments que jsPDF refuse : la même erreur que lui, avec ou sans strict ;
// (g) ce que chevauchementsPlan rend aussi pour l'interface de l'aperçu (m168) : le cadre de dessin et la forme de chaque marque.
// (h) positions propres à chaque plan (m169 ; P2, 1re partie) : lectures (posOk, propreAvp, labPlan, decalPlan, bullePlan, echellePlan) ;
// l'avant-projet à ses places propres (étiquettes, textes libres, bulles, échelle), l'état des lieux inchangé ; obstacles ; ecrirePos (gel
// à la première écriture sur l'état des lieux, refus) ; menagePlans, reporterProjet, tournerPlans, reposerPropre ; DXF d'un texte décalé ;
// dansCadrePage (idempotente, la même que dans pdfPlan). Sur 0e3a9e8 (avant m169) : 47/64 ; des dix-huit contrôles nouveaux de (h),
// seule la garde de (h) i passe ; après : 64/64.
// (i) déplacer (m170 ; P2, 2e partie) : placeLachee (la place, ramenée dans le cadre et hors des zones réservées, et la position
// {dx, dy, E, main} à écrire) puis ecrirePos, pour chaque sorte, onze lâchers et les deux plans ; plans indépendants ; idempotence ;
// changement d'échelle ; M1 (echelleOk) et M4 (lirePropre) de la relecture de m169, avec le gel d'un off propre, reporterProjet et
// tournerPlans (relecture de m170) ; rejouerPage avec sauf et seul ; garde. (h) a et (h) f suivent M1 et M4. Sur fb184ea (avant m170) :
// 63/73 ; des neuf contrôles nouveaux de (i), seule la garde de (i) h passe, et (h) a et (h) f échouent ; après : 73/73.
// (j) feuille (m172 ; P2, 3e partie) : marques « masquee » (rel.masquees, jamais dans rel.marques) ; observation de la marque d'une bulle ;
// replacerEtiquettes (la pose séquentielle, gel par clé, idempotente) ; heriteAvp, reprendreEdl et aReprendreEdl ; garde. Sur a73eea3
// (avant m172) : 74/78 ; des cinq contrôles nouveaux de (j), seule la garde de (j) e passe ; après : 78/78.
// (k) place de la feuille (m173 ; P2, suite de m172) : placeFeuille, sur des cas construits comparés exactement : le premier coin libre
// (celui de m172, l'autre coin du haut, puis ceux du bas, le côté de m172 d'abord) ; sinon, quand la vue peut glisser, le plus petit
// glissement qui met l'élément à 8 px de la feuille et des bords, dans les bornes de la vue ; sinon le coin qui couvre le moins l'élément ;
// égalités, refus, cas limites, entrées inchangées. Sur ae1286c (avant m173) : 78/86 ; aucun des huit contrôles de (k) ne passe ; après :
// 86/86.
// (l) réglage de l'échelle (m174 ; P2, suite de m173 ; A21) : reglageEchelle (l'échelle choisie du plan, 0 en automatique : celle propre
// de l'avant-projet si elle est lisible, sinon celle du dossier, lue telle quelle ; conteneurs étrangers), que lit echellePlan ;
// echellesPlans à ses clés exactes (edl, avp, autoEdl, autoAvp, avpPropre, eAutoEdl, eAutoAvp, coupeEdl, coupeAvp ; plus de auto), de
// vrais booléens ; (h) f suit ces clés. Sur 1d10df9 (avant m174) : 85/88 ; (h) f et les deux contrôles de (l) échouent ; après : 88/88.
// (m) cache du fond (m176 ; P2, suite de m175 ; A23) : rel.reprise du releveur (repere, depuis, reprendre : rien de noté ; depuis rend
// null quand autre chose a changé ; refus de reprendre sans rien changer ; les ordres mêmes et l'état remis ; x figé) ; pdfPlan avec
// o.cacheFond : relevé égal à celui d'un releveur sans cache, au calcul et à la reprise (ordres du fond : les objets mêmes), compteurs ;
// chaque élément de la clé fait recalculer (révision du fond et origine du réseau seule comprises), une étiquette déplacée est reprise ;
// garde sur le vrai jsPDF (mêmes ordres, reprise jamais lue, cache sans clé). Sur 4c44867 (avant m176) : 89/94 ; (m) a, les trois contrôles de (m) b et (m) c échouent, la garde (m) d passe ;
// après : 94/94.
// (n) notice du croquis (m177) : tant que croquis.js n'a pas le libellé Espacer seul, entre guillemets droits ou entre balises (le bouton
// de P3), croquis/LISEZMOI.txt ne nomme pas « Espacer ». Sur 21fdb91 (avant m177) : 94/95 ; (n) échoue ; après : 95/95. Depuis m181,
// croquis.js a le libellé (le bouton « Espacer » de l'aperçu) et la notice le nomme : (n) exige aussi qu'elle le nomme quand croquis.js
// a le libellé (sur ce code avec la notice d'avant m181, (n) échoue).
// (o) objet hors du cadre (m178 ; question 11.5, option a) : une étiquette ou une bulle posée d'office (statut office, collecteur ou
// ecart), dont l'ancre est hors du cadre (bords compris dedans) et dont aucun morceau n'entre dans le cadre de plus de 0,3 mm, est ignorée
// comme son objet (forme null, ni coupe ni paire) : relevés écrits à la main (trois statuts, ancre à 1e-6 mm du bord, seuil à 0,25 et
// 0,35 mm, aucune paire) et plans construits (étiquette de « Lo », horsPage, bulles office et ecart) ; restent comptés un morceau qui se
// voit, une étiquette tombée en entier dans le cadre, ce qui est placé à la main, sans statut ou sans ancre, un texte libre, une ancre sur
// le bord ; comptes des témoins et des plans construits. (g) formes et (g) étiquettes suivent la liste écrite en dur des marques ignorées
// des témoins (IGNOREES : l'étiquette de « Lo » de TEMOINS[3]). Sur 484fcbe (avant m178) : 100/107 ; (g) formes, les deux contrôles
// de (o) a, (o) d, (o) e à 0,25 mm, (o) f sans paire et (o) g des comptes qui changent échouent ; après : 107/107. Depuis m179, ses
// relevés écrits à la main (aLaMain) portent le champ objHors, celui que pdfPlan donnerait à la marque d'un point (!dansCadre(A)) ; ses
// attentes ne changent pas.
// (p) objet hors du cadre, lu pour un tracé (m179 ; M1 de la relecture de m178 ; question 13, option a) : pdfPlan pose sur chaque
// étiquette et chaque bulle un champ objHors (un point : centre au-delà du bord ; un tracé : aucun segment dessiné n'a un morceau de plus
// de 0,3 mm dans le cadre, découpe recalculée ici), que la règle de (o) lit au lieu de l'ancre. La bulle ou l'étiquette posée d'office
// d'un tracé qui se voit en partie, ancre dehors (sonde de M1, collecteur, tronçon vu sur 17,5 ou 0,35 mm, escalier dont seuls le contour
// et les marches entrent dans le cadre), est de nouveau comptée coupée (depuis m198, la bulle de la sonde et celle du collecteur, posées
// sur leur morceau visible, ne le sont plus : (p) b, (p) c et (p) g suivent (s)) ; restent ignorées celles d'un tracé vu sur 0,25 mm ou pas du
// tout ; un relevé écrit à la main avec objHors faux ou sans le champ (d'avant m179) est compté, avec objHors vrai ignoré, sauf à la
// main ; comptes des plans construits. Sur 9cd7187 (avant m179) : 112/121 ; les deux contrôles de (p) a, (p) b, les trois de (p) c,
// (p) d à 0,35 mm, (p) e avec objHors faux ou absent et (p) g des comptes qui changent échouent ; après : 121/121. Le test de 9cd7187
// sur ce code : 103/107 ; (o) a, (o) d, (o) e à 0,25 mm et (o) f sans paire échouent (relevés écrits à la main sans objHors).
// (q) forme réelle des symboles (m180 ; question 11.4, option a) : chevauchementsPlan lit la forme d'une marque de symbole dans ses
// ordres de la page 1, telle que le plan PDF la dessine (avec son angle, son trait et, de m180 à m186, sur l'avant-projet, sa croix
// « à supprimer ») ;
// disques, cœurs convexes élargis et segments ; un morceau contenu dans un autre de la même marque est ôté ; une marque sans
// morceau garde l'ancienne forme. (a) chaque forme égale à celle qu'un oracle indépendant tire de V.primitives (36 types, cinq angles
// par e.p.a puis par la rotation du plan, état des lieux et avant-projet « projet », « supprimer » avant m186 ; les cinq témoins) ;
// (b) nombre de morceaux ; (c) les cas de la question (caniveau, fosse, gargouille, exutoire, pied et drapeau du point de test, regard
// tourné de 45°, bulle au bout du mât d'un point de test, appareil ; la croix avant m186) ; (d) relevés écrits à la main (segment,
// carré plein, texte, épaisseur de départ, pile de l'état graphique ; lines à
// l'ordre ancien, mis à l'échelle ou en courbe ; triangle sans style ; texte d'un symbole ; simplification) ; (e) repli ; (f) gardes
// par rejeu (bouts ronds, trait plein, style non nul ; chemins fermés ou peints convexes, parcourus une fois, sans courbe) ; (g) comptes.
// (o) g suit les nouveaux comptes des témoins (TEMOINS[0] et TEMOINS[2] : 3 paires, TEMOINS[3] : 2, TEMOINS[4] : 6). Sur 1a30c94
// (avant m180) : 123/149 ; les deux contrôles de (q) a, (q) b, les sept de (q) c, les onze de (q) d, les trois de (q) g et les deux de
// (o) g échouent ; (q) e et (q) f passent ; après : 149/149.
// Le test de 1a30c94 sur ce code : 119/121 ; ses deux contrôles de (o) g échouent (comptes des témoins, voir (q) g).
// (r) « Espacer » (m181 ; A18, P3) : pdfPlan pose sur la marque de l'étiquette d'un point R (rayonSymbole), sur celle d'un tracé son
// appui (morceau visible, ou segment de l'ancre coupé au cadre), jamais rien sur un texte ; espacerPlan (pur : relevé inchangé, même
// résultat sur deux copies) déplace, par passes, les étiquettes non placées à la main et les bulles sans position ou déjà espacées qui
// chevauchent ou que le cadre coupe, chacune vers celle de ses places (placesEspacer, égales à celles calculées ici) de plus petit c,
// puis de plus petite note (recalculée ici pour le collecteur) ; le compteur ne monte jamais ; c (cEspacer) égale le nombre de paires et
// de coupes de chevauchementsPlan où figure la marque ; ni main ni texte ne bougent ; appliquerEspacer écrit les déplacés, fige ce que
// le rendu déplacerait (gel), et le relevé suivant est le modèle à 1e-3 mm, N et K compris ; l'autre plan ne change pas ; un second
// appel ne déplace plus rien ; messageEspacer, textes exacts. Cas : les cinq témoins, des croquis construits (une paire, collecteur
// couvert par un texte, trois symboles, coins, main et ecart, bulles) et trois cas tirés, gardés en dur (zone dense de 66 étiquettes et
// bulles, quatre passes, gel). « Ce qui ne chevauche rien ne bouge pas » s'entend au moment de son tour (c y est recalculé : un élément
// qu'un autre vient chevaucher devient candidat) [p] ; (r) a le vérifie là où chaque déplacement règle tout (T final 0, un total par
// déplacé). (r) l suit aussi C1 de la relecture de m181 : sur l'avant-projet d'un dossier à projet, « Espacer » ne change pas le relevé
// de l'état des lieux (tracé « Projet », trois cas à 1/100) ; la place qu'il pose pour l'étiquette d'un élément « Projet » est une
// valeur propre de l'avant-projet (placeEspacer). Les écritures de cette seule étiquette l'ôtent : ecrirePos (aperçu), reposerPropre
// (changement de type), oterEspacerProjet (glisser, « Affichée » ou « Masquée » et « Replacer » de l'écran du croquis, que le test
// navigateur joue), « Reprendre les positions de l'état des lieux » ; les reposes d'office la gardent, comme les autres valeurs propres
// (A13 : « Replacer toutes les étiquettes », que le test navigateur joue aussi, et replacerEtiq ; M5 de la seconde relecture) ;
// reporterProjet la garde, sauf pour une étiquette masquée, qui la reçoit dans e.lab (A14 bis ; M3 de la seconde relecture de m181). Sur
// 39634d3 (avant m181) : 149/171 ; les vingt-deux contrôles de (r) échouent (espacerPlan, appliquerEspacer et messageEspacer absents) ;
// avant la correction de C1 : 168/171 (cas 1 et 2, place de l'élément « Projet ») ; avant celle de M3 : 170/171 (place de l'élément
// « Projet ») ; après : 171/171. Le test de 39634d3 sur ce code : 149/149.
// m186 (souhait 5 de la v1.7.0) : le plan PDF d'avant-projet n'imprime plus les éléments « à supprimer » (ni symbole, ni croix, ni
// étiquette ; à leur place, la bulle seule d'une anomalie). (d) attend la fosse Fs du croquis construit sur l'état des lieux, sans croix,
// et plus sur l'avant-projet ; (q) a et (q) f prennent l'avant-projet au statut « projet » ; (q) b n'y voit plus de marque au statut
// « supprimer » ; (q) c remplace la croix par le bout du mât d'un point de test et suit la bulle seule (placée à la main : sa place et
// son trait de rappel ; d'office : centrée, sans trait ; aucune paire) ; (o) g, (q) g et (r) o suivent les comptes des témoins
// d'avant-projet (TEMOINS[1] : 2 paires au lieu de 3 ; TEMOINS[4] : 5 au lieu de 6 ; « Espacer » y déplace 2 étiquettes au lieu de 3).
// Sur eebfaf3 (avant m186) : 163/172 ; (d) symboles et étiquettes, (o) g, (q) a sur les témoins, (q) b, (q) c de la bulle seule, les deux
// contrôles de (q) g et (r) o échouent ; après : 172/172. Le test de eebfaf3 sur ce code : 161/171 ; échouent (d) symboles et
// étiquettes, (o) g, (q) a des 36 types (aucun symbole « supprimer » sur l'avant-projet), (q) b, (q) c de la croix, (q) f (370 chemins),
// les deux contrôles de (q) g et (r) o.
// m192 (démonstration coupée, S50) : (o) g et (q) g suivent les comptes des témoins de la démonstration (TEMOINS[0] et TEMOINS[2] : 1 paire
// au lieu de 3 ; TEMOINS[1] : aucune au lieu de 2) ; (r) l prend sur l'avant-projet le témoin 1 « serré » (CAS_R : une étiquette à sa place
// d'avant m192), où « Espacer » a de quoi faire. Sur 9176097 (avant m192) : 170/172, (o) g et (q) g échouent ; après : 172/172.
// (s) bulle d'un tracé dont l'ancre sort du cadre (m198 ; réponse 13 b du 8 déc. au formulaire du 7 déc.) : la bulle posée d'office d'un
// tronçon ou d'un collecteur vu sur 2 cm au moins, ancre dehors, se pose sur ce morceau, comme son étiquette : dans le cadre, à 3,8 mm du
// trait, son trait de rappel parti du trait, ni coupe ni paire, même place sur l'avant-projet ; deux bulles sur le même tronçon ne se
// chevauchent pas ; le collecteur de la rue garde son étiquette, sans chevauchement avec sa bulle ; « Espacer » n'a rien à faire. Restent
// comme avec m179 : un morceau visible de moins de 2 cm (15 et 19,5 mm ; 20,5 mm passe dans le cadre), l'escalier [p], une bulle placée
// à la main ou par « Espacer » ; empreintes (sha256 des relevés : ordres, marques, segments, étiquettes masquées) de 72 plans relevées
// sur 0df5d14. (p) b, (p) c du collecteur et (p) g en suivent les comptes (champ, sondeM1 et colVu : 0/0 au lieu de 0/1). Reprise de
// m198 : (s) h, « Espacer » + gel (un texte recouvre l'étiquette de C, puis de U ; la bulle du morceau n'est pas figée, le modèle la suit ;
// son trait de rappel reste à 1 mm au plus dans le cadre) ; (s) i, une bulle posée d'office numérotée après l'évite (regard B, trois
// places). Sur 0df5d14 (avant m198) : 171/181 ; (p) b, (p) c du collecteur, (p) g des comptes qui changent, (s) a, (s) b (20,5 mm), (s) e
// à (s) i échouent ; (s) c et (s) d passent. Sur la première version de m198 : 179/181 ; (s) h (trait de rappel de 85 mm, puis 38 mm,
// parti de l'ancre) et (s) i (carrés qui se touchent) échouent ; après : 181/181. Le test de 0df5d14 sur ce code : 169/172 ; (p) b, (p) c
// et (p) g échouent.
// m219 (Q23 a) : sur l'état des lieux, le tuyau L7 « Projet » du croquis construit, que le plan ne dessine pas, ne gêne plus l'étiquette
// de R1, posée d'office : TEMOINS[3] 1 paire au lieu de 2 ((o) g, (q) g) ; empreintes de T3, r T3 et r T3 espacé relevées de nouveau
// ((s) d). Sur 1392438 (avant m219) : 178/181, ces trois contrôles échouent ; après : 181/181.
// m231 : le regard R1 du croquis construit est « plusieurs réseaux », sans tuyau brun : la légende de ses plans (T3, T4, r T3, r T4, avant et
// après « Espacer ») a la ligne « Plusieurs réseaux atteints » en plus ; leurs six empreintes ((s) d) relevées de nouveau, rien d'autre n'y
// change. Sur 17de7c6 (avant m231) : 180/181, (s) d échoue ; après : 181/181.
// m233 : la légende de l'état des lieux n'a plus la ligne « Anomalie, voir la page 2 » quand aucune bulle ne touche le cadre ; les empreintes
// ((s) d) des treize plans dont la seule bulle est dehors relevées de nouveau, rien d'autre n'y change (avec la règle d'avant pour cette seule
// ligne, celles d'avant). Sur c6d9870 (avant m233) : 180/181, (s) d échoue ; après : 181/181.
// m239 : la légende a une ligne pour la couleur d'un symbole qu'aucun tuyau ne montre (un regard gris, le plus souvent) ; 57 des 72
// empreintes ((s) d) relevées de nouveau, rien d'autre n'y change (les 652 plans du test comparés à ceux de c1f3e96, ordre par ordre). Sur
// c1f3e96 (avant m239) : 180/181, (s) d échoue ; après : 181/181.
// (t) textes libres (m243, H15 ; .claude/conception-mineurs.md, D6, T6 et T7) : un texte libre (« Garage ») est un obstacle des étiquettes et
// des bulles posées d'office, à sa taille et à sa place sur le plan demandé (écart propre compris) ; l'attendu vient des marques du plan, des
// zones de l'écran et des entités du DXF. (t) e, garde : texte vide, texte et étiquette placés à la main. Le croquis construit porte le texte
// « Jardin fictif » : l'étiquette de sa descente, posée d'office, s'en écarte ; (o) g, (q) g et (r) o en suivent les comptes (TEMOINS[4] :
// 3 paires au lieu de 5, « Espacer » y déplace 1 étiquette au lieu de 2 ; TEMOINS[3] : 1 paire, une autre) ; six empreintes relevées de
// nouveau ((s) d : T3, T4, r T3 et r T4, avant et après « Espacer ») ; sans ce texte, ces plans sont ceux de la v1.7.9. Sur 92826f7 (v1.7.9,
// avant m243) : 178/186 ; (t) a à (t) d, (o) g, (q) g, (r) o et (s) d échouent ; après : 186/186. Le test de la v1.7.9 sur ce code :
// 177/181 ; les quatre derniers échouent.
// (u) m254 : a à c, la note d'un ouvrage que rien d'autre n'imprime sort au tableau « Ouvrages annotés » de la page 2 (37 types, trois
// statuts, tuyaux, parties d'un tuyau coupé) ; d et e, l'observation d'une zone suspecte sort en entier, sur plusieurs lignes, dans le
// cadre ; f, le titre de la page 2 tient dans la page ; g, jamais un titre ni un en-tête de tableau seul en bas de page, ni une ligne hors
// de la page, de 0 à 60 anomalies ; h et i, un signe que la police n'a pas sort par son équivalent, le même qu'au constat ; j, la légende
// ne touche plus la note du bas, au-delà de 28 lignes ; k, témoins : 190 plans que rien de cela ne concerne, relevés sur b616998 (même
// empreinte, appels de dessin dans le même ordre) ; l, au tableau, le réseau d'un exutoire est celui des eaux qu'il reçoit (147 tableaux) ;
// m, une note faite de seuls signes que le plan retire n'a pas de ligne ; n, une abréviation n'est jamais écrite en mots (symbole, légende,
// étiquette commune). Sur b616998 (avant m254) : 183/195, (u) a à h, j, l, m et n échouent ; après : 195/195.
// (u) o et g (suites de m254) : à l'avant-projet, une préconisation, en gras, ne touche plus la colonne suivante, et le tableau des
// préconisations a toujours une ligne (« Aucune préconisation. ») ; avant ces suites, o et g échouent. Empreintes de k relevées de nouveau
// (trois sur cinq) : sans les deux lignes de croquis.js qui font cela, les précédentes reviennent.
// (u) p, q et r (m259) : une étiquette personnalisée ou un texte libre en capitales, plus large imprimé que ne le dit son nombre de signes,
// près d'un bord. p, posé à la main, par « Espacer », d'office ou le long d'un collecteur : entier dans le cadre, et seul un texte qui en
// sortait bouge, du nécessaire ; témoin : 8 plans où rien ne touche le bord, ou dont l'objet est hors du cadre, relevés sur 10c7e48 (même
// empreinte). q, rangé par « Espacer » : le plan obtenu est celui qu'il a calculé, et son message en dit les chevauchements et les coupes.
// r, lâché du doigt dans l'aperçu : dessiné là où il est lâché. Sur 10c7e48 (avant m259) : 201/204 ; après : 204/204.
// Croquis fictifs seulement (« 12 rue Fictive », « Ville-Exemple », fond VCroquis.demoDxf()) ; le logo est un PNG fabriqué ici.
// usage : node tests/vm/apercu.js [-v] [--app=<dossier>] [--empreintes] (--empreintes : affiche les empreintes de (s) d)
'use strict';
const zlib = require('zlib');
const {charger, doc, copie, rapport} = require('./charger.js');
const {V, ctx} = charger({pdf: true}), R = rapport('apercu');
const J0 = ctx.jspdf.jsPDF, MM = 25.4 / 72, TOL = 1e-9;

/* date figée (cartouche « Établi le ») : le 1er novembre 2026 à midi UTC, le même jour dans tous les fuseaux d'Europe et d'Amérique */
const T0 = Date.UTC(2026, 10, 1, 12);
class Df extends Date { constructor(...a){ if (a.length) super(...a); else super(T0); } static now(){ return T0; } }
function fige(fn){ const D = ctx.Date; ctx.Date = Df; try { return fn(); } finally { ctx.Date = D; } }

/* logo : PNG de 4 × 2 pixels fabriqué ici (jamais celui de l'application) */
function crc32(b){ let c = ~0; for (let i = 0; i < b.length; i++){ c ^= b[i]; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1)); } return ~c >>> 0; }
function bloc(t, d){ const l = Buffer.alloc(4), c = Buffer.alloc(4), td = Buffer.concat([Buffer.from(t, 'latin1'), d]); l.writeUInt32BE(d.length); c.writeUInt32BE(crc32(td)); return Buffer.concat([l, td, c]); }
function png(){
  const w = 4, h = 2, raw = Buffer.alloc((w * 3 + 1) * h), ih = Buffer.alloc(13);
  for (let i = 0; i < raw.length; i++) raw[i] = i % (w * 3 + 1) ? 40 + (i * 37) % 200 : 0;
  ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 2;
  return 'data:image/png;base64,' + Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bloc('IHDR', ih), bloc('IDAT', zlib.deflateSync(raw)), bloc('IEND', Buffer.alloc(0))]).toString('base64');
}
const LOGO = {data: png(), ratio: 2, format: 'PNG'}, SIG = 'AVAV Signature fictive, exemple.org';

/* copie profonde qui garde undefined et NaN (les arguments tels que pdfPlan les passe) */
const cp = v => Array.isArray(v) ? v.map(cp) : v && typeof v === 'object' && Object.prototype.toString.call(v) === '[object Object]'
  ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cp(x)])) : v;

/* Espion du premier niveau : le vrai jsPDF, enveloppé par un Proxy qui note les appels de pdfPlan (pas ceux de jsPDF lui-même), par page
   (addPage, setPage), sans les mesures (get…, splitTextToSize) ni output ; noms : tout ce que pdfPlan lit sur l'objet ; o.sansCompression :
   compress: false (lecture du flux) ; inst : la vraie instance. */
const MESURES = /^(get|splitTextToSize$|output$)/;
function espion(fn, o){
  o = o || {};
  const pages = [[]], noms = new Set(), insts = [];
  let cur = 0;
  const W = function(opts){
    const t = new J0(Object.assign({}, opts, o.sansCompression ? {compress: false} : {}));
    insts.push(t);
    const P = new Proxy(t, {get(tt, k){
      if (typeof k === 'string') noms.add(k);
      const v = tt[k];
      if (typeof v !== 'function') return v;
      return function(...a){
        /* arguments notés avant l'appel : jsPDF écrit dans l'objet d'options de text() (isInputVisual) */
        const ac = cp(a), r = v.apply(tt, a);
        if (k === 'addPage'){ pages.push([]); cur = pages.length - 1; }
        else if (k === 'setPage') cur = a[0] - 1;
        else if (!MESURES.test(k)) pages[cur].push({m: k, a: ac});
        return r === tt ? P : r;
      };
    }});
    return P;
  };
  W.API = J0.API; ctx.jspdf.jsPDF = W;
  let res;
  try { res = fige(fn); } finally { ctx.jspdf.jsPDF = J0; }
  return {pages, noms, inst: insts[0], n: insts.length, res};
}
function signe(s, fn){ const a = V.signature; V.signature = s; try { return fn(); } finally { V.signature = a; } }

/* ---------- témoins du livrable ---------- */
const lab = (d, id, l) => { d.el.find(e => e.id === id).lab = l; };
function construit(ech){
  const d = doc({
    o: [['W', 'wc', 0, 6], ['Ev', 'evier', 3, 6], ['De', 'descente', -2, 8], ['R1', 'regard', 2, 2, {etiq: 'AVAVAV Tampon fonte'}],
      ['B1', 'boite', 6, 2, {res: 'EU', etiq: 'ÉCOLE ÎLE ÀÉÈ\nsur deux lignes'}], ['Fs', 'fosse', 8, 5, {st: 'supprimer'}],
      ['Rp', 'regard_pub', 6, -3, {res: 'EU'}], ['Lo', 'regard', 4, 40, {etiq: 'Objet hors du cadre'}], ['Lb', 'regard', 4, -35]],
    l: [['L1', 'tr', 'EU', '', ['W', [0, 2], 'R1']], ['L2', 'tr', 'EU', '', ['Ev', 'R1']], ['L3', 'tr', 'EU', '', ['R1', 'B1']],
      ['L4', 'tr', '', '', ['B1', 'Rp']], ['L5', 'tr', 'EP', '', ['De', [-2, 2], 'R1']], ['L6', 'tr', 'EU', 'supprimer', ['Fs', 'B1']],
      ['L7', 'tr', 'EU', 'projet', ['Ev', [3, 4], 'B1']], ['C1', 'col', 'EU', '', [[-150, -3], 'Rp', [12, -3], [12, -60]]]]});
  d.el.forEach(e => { e.lab = null; });
  lab(d, 'Ev', {dx: 2, dy: 1.5, main: true}); lab(d, 'Lb', {off: true});
  d.el.push({id: 'X1', k: 'tx', x: 1, y: 10, txt: 'Jardin fictif', taille: 3});
  d.anomManu = [{id: 'm1', objId: 'W', reseau: 'EU', obs: 'Anomalie fictive', preco: 'Préconisation fictive', nc: true, st: 'retenue', bulle: {dx: 1.2, dy: 1.6}}];
  return Object.assign(d, {id: 'construit', rot: 0.5, echelle: ech});
}
const FOND = V.lireFondDxf(Buffer.from(V.demoDxf(), 'utf8'), 'Plan fictif');
const demoF = fige(() => copie(V.demoCroquis(FOND))), demoN = fige(() => copie(V.demoCroquis(null)));
const TEMOINS = [
  {nom: 'démonstration, état des lieux, échelle auto, fond', d: demoF, fond: FOND, o: {mode: 'edl'}},
  {nom: 'démonstration, avant-projet, 1/200, fond, logo, signature', d: Object.assign(copie(demoF), {echelle: 200}), fond: FOND, o: {mode: 'avp', logo: LOGO}, sig: SIG},
  {nom: 'démonstration, état des lieux, échelle auto, sans fond', d: demoN, fond: null, o: {mode: 'edl'}},
  {nom: 'construit, état des lieux, 1/200, plan tourné, logo, signature', d: construit(200), fond: null, o: {mode: 'edl', logo: LOGO}, sig: SIG},
  {nom: 'construit, avant-projet, échelle auto, plan tourné, signature', d: construit(0), fond: null, o: {mode: 'avp'}, sig: SIG}
];

/* plan d'un témoin sur le vrai jsPDF (espion) ou sur le releveur (strict), avec ou sans marques ; mémorisé */
const memo = new Map();
function une(cle, fn){ if (!memo.has(cle)){ try { memo.set(cle, {v: fn()}); } catch (e){ memo.set(cle, {e}); } } const r = memo.get(cle); if (r.e) throw r.e; return r.v; }
function surJsPDF(t, marque, sansCompression){
  return une('j|' + t.nom + '|' + !!marque + '|' + !!sansCompression, () => espion(() => signe(t.sig, () =>
    V.pdfPlan(copie(t.d), t.fond, Object.assign({}, t.o, marque ? {marque(){}} : {}))), {sansCompression}));
}
function surReleveur(t, marque){
  return une('r|' + t.nom + '|' + !!marque, () => {
    const rel = V.releveurPdf(J0, {strict: true});
    const res = fige(() => signe(t.sig, () => V.pdfPlan(copie(t.d), t.fond, Object.assign({}, t.o, {cible: rel}, marque ? {marque: rel.marque} : {}))));
    return {rel, res, pages: rel.pages.map(p => p.ordres.map(o => ({m: o.m, a: o.a})))};
  });
}

/* égalité à TOL près pour les nombres */
function egal(x, y){
  if (typeof x === 'number' && typeof y === 'number') return Math.abs(x - y) <= TOL || (isNaN(x) && isNaN(y));
  if (Array.isArray(x)) return Array.isArray(y) && x.length === y.length && x.every((v, i) => egal(v, y[i]));
  if (x && typeof x === 'object'){
    if (!y || typeof y !== 'object' || Array.isArray(y)) return false;
    const kx = Object.keys(x).filter(k => x[k] !== undefined).sort(), ky = Object.keys(y).filter(k => y[k] !== undefined).sort();
    return kx.join() === ky.join() && kx.every(k => egal(x[k], y[k]));
  }
  return x === y;
}
const court = v => { const s = JSON.stringify(v); return s && s.length > 160 ? s.slice(0, 160) + '…' : s; };
function ecartOrdres(A, B){
  if (A.length !== B.length) return A.length + ' pages contre ' + B.length;
  for (let p = 0; p < A.length; p++){
    const n = Math.max(A[p].length, B[p].length);
    for (let i = 0; i < n; i++){
      const a = A[p][i], b = B[p][i];
      if (!a || !b || a.m !== b.m || !egal(a.a, b.a)) return 'page ' + (p + 1) + ', ordre ' + i + ' : ' + court(a) + ' / ' + court(b) + ' (' + A[p].length + ' et ' + B[p].length + ' ordres)';
    }
  }
  return '';
}

/* ---------- lecture du flux d'un PDF non compressé ---------- */
const CP1252 = {0x80: '€', 0x82: '‚', 0x83: 'ƒ', 0x84: '„', 0x85: '…', 0x86: '†', 0x87: '‡', 0x88: 'ˆ', 0x89: '‰', 0x8A: 'Š', 0x8B: '‹', 0x8C: 'Œ', 0x8E: 'Ž',
  0x91: '‘', 0x92: '’', 0x93: '“', 0x94: '”', 0x95: '•', 0x96: '–', 0x97: '—', 0x98: '˜', 0x99: '™', 0x9A: 'š', 0x9B: '›', 0x9C: 'œ', 0x9E: 'ž', 0x9F: 'Ÿ'};
const dec = s => Array.from(s, c => CP1252[c.charCodeAt(0)] || c).join('');
function pagesPdf(s){
  const obj = {}, re = /(\d+) 0 obj\r?\n([\s\S]*?)\r?\nendobj/g; let m;
  while ((m = re.exec(s))) obj[m[1]] = m[2];
  const racine = Object.values(obj).find(o => /\/Type \/Pages\b/.test(o));
  return /\/Kids \[([^\]]*)\]/.exec(racine)[1].match(/\d+ 0 R/g).map(r => {
    const pg = obj[r.split(' ')[0]], mb = /\/MediaBox \[([^\]]*)\]/.exec(pg) || /\/MediaBox \[([^\]]*)\]/.exec(racine);
    const c = /\/Contents (\d+) 0 R/.exec(pg)[1];
    return {H: +mb[1].trim().split(/\s+/)[3], filtre: /\/Filter/.test(obj[c].split('stream')[0]), flux: /stream\r?\n([\s\S]*?)\r?\nendstream/.exec(obj[c])[1]};
  });
}
function jetons(s){
  const out = [], ESC = {n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', '(': '(', ')': ')', '\\': '\\'};
  let i = 0;
  while (i < s.length){
    const c = s[i];
    if (/\s/.test(c)){ i++; continue; }
    if (c === '('){
      let p = 1, j = i + 1, t = '';
      while (j < s.length){
        const d = s[j];
        if (d === '\\'){
          const e = s[j + 1];
          if (e in ESC){ t += ESC[e]; j += 2; }
          else if (/[0-7]/.test(e)){ let o = ''; j++; while (o.length < 3 && /[0-7]/.test(s[j])) o += s[j++]; t += String.fromCharCode(parseInt(o, 8)); }
          else j += 2;
          continue;
        }
        if (d === '(') p++;
        if (d === ')' && !--p) break;
        t += d; j++;
      }
      out.push({s: t}); i = j + 1; continue;
    }
    if (c === '[' || c === ']'){ out.push({x: c}); i++; continue; }
    if (c === '/'){ let j = i + 1; while (j < s.length && !/[\s\/\[\]()<>]/.test(s[j])) j++; out.push({n: s.slice(i + 1, j)}); i = j; continue; }
    let j = i; while (j < s.length && !/[\s\/\[\]()<>%]/.test(s[j])) j++;
    if (j === i){ out.push({x: c}); i++; continue; }
    const w = s.slice(i, j); out.push(/^[+-]?(\d+\.?\d*|\.\d+)$/.test(w) ? {v: parseFloat(w)} : {op: w}); i = j;
  }
  return out;
}
/* lignes de texte d'une page du flux : départ, ligne de base (mm, y du papier), angle, taille, mode ; err : opérateur de texte non lu */
function lignesFlux(pg){
  const L = []; let pile = [], bt = false, tf = null, tl = 0, tr = 0, M = null, cm = 0;
  const qs = [];
  for (const j of jetons(pg.flux)){
    if (!('op' in j)){ pile.push(j); continue; }
    const op = j.op, n = pile.map(x => x.v);
    if (op === 'q') qs.push(cm);
    else if (op === 'Q') cm = qs.length ? qs.pop() : 0;
    else if (op === 'cm') cm++;
    else if (op === 'BT'){ if (cm) return {err: 'texte sous une transformation (cm)'}; bt = true; M = [1, 0, 0, 1, 0, 0]; }
    else if (op === 'ET') bt = false;
    else if (bt){
      if (op === 'Tf') tf = {pt: n[1]};
      else if (op === 'TL') tl = n[0];
      else if (op === 'Tr') tr = n[0];
      else if (op === 'Td') M = [M[0], M[1], M[2], M[3], M[4] + n[0] * M[0] + n[1] * M[2], M[5] + n[0] * M[1] + n[1] * M[3]];
      else if (op === 'Tm') M = n.slice(0, 6);
      else if (op === 'T*') M = [M[0], M[1], M[2], M[3], M[4] - tl * M[2], M[5] - tl * M[3]];
      else if (op === 'Tj') L.push({t: dec(pile[0].s), x: M[4] * MM, y: (pg.H - M[5]) * MM, ang: Math.atan2(M[1], M[0]) * 180 / Math.PI, pt: tf.pt, mode: tr === 1 ? 'trait' : tr === 0 ? 'plein' : 'autre'});
      else if (!/^(g|rg|k|G|RG|K)$/.test(op)) return {err: 'opérateur de texte non lu : ' + op};
    }
    pile = [];
  }
  return {L};
}
const lignesReleveur = page => [].concat(...page.ordres.filter(o => o.m === 'text').map(o => o.lignes.map(l => Object.assign({pt: o.police.pt, mode: o.mode}, l))));
function ecartLignes(A, B){
  const n = Math.max(A.length, B.length);
  for (let i = 0; i < n; i++){
    const a = A[i], b = B[i];
    if (!a || !b || a.t !== b.t || a.mode !== b.mode || Math.abs(a.x - b.x) > TOL || Math.abs(a.y - b.y) > TOL || Math.abs((a.ang || 0) - (b.ang || 0)) > TOL || Math.abs(a.pt - b.pt) > TOL)
      return 'ligne ' + i + ' : ' + court(a) + ' / ' + court(b) + ' (' + A.length + ' et ' + B.length + ' lignes)';
  }
  return '';
}

/* ---------- faux contexte 2D : note ses appels (avec l'état du moment) et les valeurs données ---------- */
const largeurCtx = t => t.length * 1.7 + 0.5;
function fauxCtx(){
  const j = [], etat = {};
  const P = new Proxy(etat, {
    get(t, k){
      if (k === 'measureText') return s => { j.push({f: k, a: [s]}); return {width: largeurCtx(String(s))}; };
      if (k in t) return t[k];
      if (typeof k !== 'string') return undefined;
      return (...a) => { j.push({f: k, a, e: Object.assign({}, t)}); };
    },
    set(t, k, v){ t[k] = v; j.push({f: '=' + k, a: [v]}); return true; }
  });
  return {ctx: P, j};
}
const VUE = {k: 3.7, x: 12.5, y: -8.25};
function ecartRejeu(page, j, vue){
  const L = lignesReleveur(page).filter(l => l.t), D = j.filter(c => c.f === 'fillText' || c.f === 'strokeText');
  if (L.length !== D.length) return L.length + ' lignes notées, ' + D.length + ' dessinées';
  let tr = null, k = 0;
  for (const c of j){
    if (c.f === 'setTransform') tr = c.a;
    if (c.f !== 'fillText' && c.f !== 'strokeText') continue;
    const l = L[k++], e = l.x * vue.k + vue.x, f = l.y * vue.k + vue.y, sx = Math.hypot(tr[0], tr[1]), ang = Math.atan2(-tr[1], tr[0]) * 180 / Math.PI;
    if (c.a[0] !== l.t || Math.abs(tr[4] - e) > TOL || Math.abs(tr[5] - f) > TOL || Math.abs(sx * largeurCtx(l.t) - l.w * vue.k) > TOL || Math.abs(ang - (l.ang || 0)) > 1e-7)
      return 'ligne ' + (k - 1) + ' « ' + l.t + ' » : transformation ' + court(tr) + ', attendu départ ' + e + ', ' + f + ', largeur ' + l.w * vue.k;
    if ((c.f === 'strokeText') !== (l.mode === 'trait')) return 'ligne ' + (k - 1) + ' « ' + l.t + ' » : ' + c.f + ' pour le mode ' + l.mode;
  }
  return '';
}

/* ---------- contrôles ---------- */
const controles = [];
const ctrl = (nom, fn) => controles.push({nom, fn});

/* (a) ordres du releveur = ordres du vrai jsPDF, toutes pages, dans l'ordre, avec et sans marques */
TEMOINS.forEach(t => ctrl('(a) ' + t.nom + ' : ordres du releveur = ordres de jsPDF, avec et sans marques', () => {
  const s0 = surJsPDF(t, false), s1 = surJsPDF(t, true), r0 = surReleveur(t, false), r1 = surReleveur(t, true);
  const e = ecartOrdres(r0.pages, s0.pages) || ecartOrdres(r1.pages, s0.pages) || ecartOrdres(s1.pages, s0.pages);
  if (e) return [false, e];
  if (r0.res !== r0.rel || r1.res !== r1.rel) return [false, 'pdfPlan ne rend pas le releveur'];
  if (s0.n !== 1) return [false, s0.n + ' documents jsPDF créés'];
  return [true, s0.pages.map(p => p.length).join(' + ') + ' ordres'];
}));
/* le releveur offre exactement ce que pdfPlan lit sur le vrai jsPDF (Proxy, tous les témoins) */
ctrl('(a) le releveur offre exactement les méthodes que pdfPlan appelle sur jsPDF (relevées sur tous les témoins)', () => {
  const lus = new Set();
  TEMOINS.forEach(t => surJsPDF(t, false).noms.forEach(n => lus.add(n)));
  const rel = V.releveurPdf(J0), offre = Object.keys(rel).filter(k => typeof rel[k] === 'function' && k !== 'marque').sort(), lu = [...lus].sort();
  return [offre.join() === lu.join() && lu.length === 27, 'lues : ' + lu.join(' ') + ' ; offertes : ' + offre.join(' ')];
});
ctrl('(a) logo illisible : le releveur lève l\'erreur de jsPDF, que pdfPlan rattrape (mêmes ordres, aucun addImage)', () => {
  const t = {nom: 'logo illisible', d: construit(200), fond: null, o: {mode: 'edl', logo: {data: 'data:image/png;base64,AAAA', ratio: 2, format: 'PNG'}}, sig: SIG};
  const s = surJsPDF(t, false), r = surReleveur(t, true), e = ecartOrdres(r.pages, s.pages), n = r.pages[0].filter(o => o.m === 'addImage').length;
  return [!e && n === 0 && s.pages[0].length > 0, e || n + ' addImage'];
});

/* (b) flux : départ et ligne de base de chaque ligne de texte = ceux du releveur ; largeur imprimée */
TEMOINS.forEach(t => ctrl('(b) ' + t.nom + ' : lignes du flux non compressé = lignes du releveur', () => {
  const s = surJsPDF(t, false, true), r = surReleveur(t, false), P = pagesPdf(s.inst.output());
  if (!P.length || P.some(p => p.filtre)) return [false, 'flux compressé'];
  if (P.length !== r.rel.pages.length) return [false, P.length + ' pages lues, ' + r.rel.pages.length + ' notées'];
  let n = 0;
  for (let i = 0; i < P.length; i++){
    const f = lignesFlux(P[i]);
    if (f.err) return [false, 'page ' + (i + 1) + ' : ' + f.err];
    const e = ecartLignes(f.L, lignesReleveur(r.rel.pages[i]));
    if (e) return [false, 'page ' + (i + 1) + ', ' + e];
    n += f.L.length;
  }
  return [true, n + ' lignes'];
}));
ctrl('(b) largeur imprimée : getStringUnitWidth sans crénage, « AVAVAV » plus large que getTextWidth', () => {
  const r = surReleveur(TEMOINS[3], false), o = r.rel.pages[0].ordres.find(x => x.m === 'text' && x.lignes.some(l => /^AVAVAV/.test(l.t)));
  if (!o) return [false, 'ligne « AVAVAV » absente'];
  const l = o.lignes[0], p = new J0({orientation: 'landscape', unit: 'mm', format: 'a4'});
  p.setFont(o.police.nom, o.police.style); p.setFontSize(o.police.pt);
  const w = p.getStringUnitWidth(l.t, {doKerning: false}) * o.police.pt * MM, g = p.getTextWidth(l.t);
  return [Math.abs(l.w - w) <= TOL && l.w > g + 0.1, 'largeur notée ' + l.w + ', sans crénage ' + w + ', getTextWidth ' + g];
});
ctrl('(b) signature alignée à droite : départ du flux = 290 − largeur imprimée (et non 290 − getTextWidth)', () => {
  const t = TEMOINS[3], s = surJsPDF(t, false, true), r = surReleveur(t, false);
  const l = lignesReleveur(r.rel.pages[0]).find(x => x.t === SIG), f = (lignesFlux(pagesPdf(s.inst.output())[0]).L || []).find(x => x.t === SIG);
  if (!l || !f) return [false, 'signature absente'];
  const p = new J0({orientation: 'landscape', unit: 'mm', format: 'a4'}); p.setFontSize(6.5);
  return [Math.abs(f.x + l.w - 290) <= TOL && Math.abs(f.x + p.getTextWidth(SIG) - 290) > 0.05, 'départ ' + f.x + ', largeur ' + l.w + ', getTextWidth ' + p.getTextWidth(SIG)];
});

/* (c) rejeu sur un faux contexte 2D */
ctrl('(c) rejeu des pages 1 et 2 : départ, ligne de base et largeur dessinée = releveur × k + décalage, halo en strokeText', () => {
  const r = surReleveur(TEMOINS[3], false), msg = [];
  for (const i of [0, 1]){
    const f = fauxCtx(); V.rejouerPage(f.ctx, r.rel.pages[i], VUE);
    const e = ecartRejeu(r.rel.pages[i], f.j, VUE); if (e) return [false, 'page ' + (i + 1) + ', ' + e];
    msg.push(f.j.filter(c => c.f === 'fillText' || c.f === 'strokeText').length + ' textes');
  }
  return [true, msg.join(', ')];
});
ctrl('(c) halo : épaisseur notée × k au moment du strokeText, un par ligne en mode trait', () => {
  const r = surReleveur(TEMOINS[3], false), pg = r.rel.pages[0], f = fauxCtx(); V.rejouerPage(f.ctx, pg, VUE);
  const T = pg.ordres.filter(o => o.m === 'text' && o.mode === 'trait'), S = f.j.filter(c => c.f === 'strokeText');
  const L = [].concat(...T.map(o => o.lignes.filter(l => l.t).map(() => o.ep)));
  if (!L.length || L.length !== S.length) return [false, L.length + ' lignes en trait, ' + S.length + ' strokeText'];
  const k = S.findIndex((c, i) => Math.abs(c.e.lineWidth - L[i] * VUE.k) > TOL);
  return [k < 0, k < 0 ? S.length + ' halos' : 'halo ' + k + ' : épaisseur ' + S[k].e.lineWidth + ' au lieu de ' + L[k] * VUE.k];
});
ctrl('(c) découpe au cadre (rect, clip, chemin vidé) et save/restore appariés', () => {
  const r = surReleveur(TEMOINS[3], false), pg = r.rel.pages[0], f = fauxCtx(); V.rejouerPage(f.ctx, pg, VUE);
  const i = f.j.findIndex(c => c.f === 'clip'), rc = f.j.slice(0, i).reverse().find(c => c.f === 'rect');
  const bon = rc && egal(rc.a, [7 * VUE.k + VUE.x, 7 * VUE.k + VUE.y, 205 * VUE.k, 192 * VUE.k]) && f.j[i + 1] && f.j[i + 1].f === 'beginPath';
  let p = 0, neg = false; f.j.forEach(c => { if (c.f === 'save') p++; if (c.f === 'restore'){ p--; if (p < 0) neg = true; } });
  const nS = f.j.filter(c => c.f === 'save').length, nG = pg.ordres.filter(o => o.m === 'saveGraphicsState').length;
  const nC = f.j.filter(c => c.f === 'clip').length, nCo = pg.ordres.filter(o => o.m === 'clip').length;
  return [!!bon && !neg && p === 0 && nS === nG + 1 && nC === nCo && nC > 0, 'rect ' + court(rc && rc.a) + ', profondeur finale ' + p + ', save ' + nS + ' pour ' + nG + ' ordres, clip ' + nC + '/' + nCo];
});
/* tracés attendus d'une page : appels de chemin et de peinture (beginPath à part), coordonnées × k + décalage ; styles de jsPDF : null ne
   peint pas, F et f remplissent, f* en pair-impair, FD, DF et B remplissent puis tracent, B* aussi en pair-impair, les autres tracent */
function tracesAttendus(page, v){
  const X = x => x * v.k + v.x, Y = y => y * v.k + v.y, out = [];
  const peindre = st => {
    if (st === null) return;
    if (st === 'F' || st === 'f') out.push(['fill']);
    else if (st === 'f*') out.push(['fill', 'evenodd']);
    else if (st === 'FD' || st === 'DF' || st === 'B') out.push(['fill'], ['stroke']);
    else if (st === 'B*') out.push(['fill', 'evenodd'], ['stroke']);
    else out.push(['stroke']);
  };
  page.ordres.forEach(({m, a}) => {
    if (m === 'rect'){ out.push(['rect', X(a[0]), Y(a[1]), a[2] * v.k, a[3] * v.k]); peindre(a[4]); }
    else if (m === 'line'){ out.push(['moveTo', X(a[0]), Y(a[1])], ['lineTo', X(a[2]), Y(a[3])]); peindre(a[4] || 'S'); }
    else if (m === 'circle'){ out.push(['moveTo', X(a[0]) + a[2] * v.k, Y(a[1])], ['arc', X(a[0]), Y(a[1]), a[2] * v.k, 0, 2 * Math.PI, true]); peindre(a[3]); }
    else if (m === 'triangle'){ out.push(['moveTo', X(a[0]), Y(a[1])], ['lineTo', X(a[2]), Y(a[3])], ['lineTo', X(a[4]), Y(a[5])], ['lineTo', X(a[0]), Y(a[1])], ['closePath']); peindre(a[6]); }
    else if (m === 'lines'){
      let [L, x, y, s] = a; s = s || [1, 1];
      out.push(['moveTo', X(x), Y(y)]);
      L.forEach(g => {
        if (g.length === 2){ x = g[0] * s[0] + x; y = g[1] * s[1] + y; out.push(['lineTo', X(x), Y(y)]); return; }
        const x2 = g[0] * s[0] + x, y2 = g[1] * s[1] + y, x3 = g[2] * s[0] + x, y3 = g[3] * s[1] + y;
        x = g[4] * s[0] + x; y = g[5] * s[1] + y; out.push(['bezierCurveTo', X(x2), Y(y2), X(x3), Y(y3), X(x), Y(y)]);
      });
      if (a[5]) out.push(['closePath']);
      peindre(a[4]);
    }
    else if (m === 'clip') out.push(['clip', a[0] === 'evenodd' ? 'evenodd' : 'nonzero']);
  });
  return out;
}
const TRACES = new Set(['rect', 'moveTo', 'lineTo', 'arc', 'bezierCurveTo', 'closePath', 'fill', 'stroke', 'clip']);
ctrl('(c) tracés rejoués : rect, line, circle, triangle et lines aux coordonnées × k + décalage, peints selon leur style', () => {
  const vus = {}, msg = [];
  for (const t of [TEMOINS[1], TEMOINS[3]]){
    const r = surReleveur(t, false);
    for (let i = 0; i < r.rel.pages.length; i++){
      const pg = r.rel.pages[i], f = fauxCtx(); V.rejouerPage(f.ctx, pg, VUE);
      const A = tracesAttendus(pg, VUE), D = f.j.filter(c => TRACES.has(c.f)).map(c => [c.f, ...c.a]);
      const k = A.findIndex((x, j) => !egal(x, D[j]));
      if (k >= 0 || A.length !== D.length) return [false, t.nom + ', page ' + (i + 1) + ', appel ' + (k >= 0 ? k : A.length) + ' : attendu ' + court(A[k >= 0 ? k : A.length]) + ', rejoué ' + court(D[k >= 0 ? k : A.length])];
      pg.ordres.forEach(o => { vus[o.m] = (vus[o.m] || 0) + 1; });
      msg.push(A.length);
    }
  }
  const sortes = ['rect', 'line', 'circle', 'triangle', 'lines'], manque = sortes.filter(s => !vus[s]);
  return [!manque.length, manque.length ? 'sortes absentes des témoins : ' + manque.join(', ') : msg.join(' + ') + ' appels ; ' + sortes.map(s => s + ' ' + vus[s]).join(', ')];
});
ctrl('(c) logo : rien tant que l\'image n\'est pas chargée (promesse : false), puis drawImage à sa place (promesse : true)', async () => {
  const r = surReleveur(TEMOINS[3], false), pg = r.rel.pages[0], o = pg.ordres.find(x => x.m === 'addImage');
  if (!o) return [false, 'aucun addImage noté'];
  class FausseImage { set src(v){ this.s = v; setTimeout(() => { this.width = 4; this.height = 2; if (this.onload) this.onload(); }, 5); } get src(){ return this.s; } }
  const I0 = ctx.Image; ctx.Image = FausseImage;
  try {
    const f1 = fauxCtx(), p1 = await V.rejouerPage(f1.ctx, pg, VUE), d1 = f1.j.filter(c => c.f === 'drawImage').length;
    const f2 = fauxCtx(), p2 = await V.rejouerPage(f2.ctx, pg, VUE), d2 = f2.j.filter(c => c.f === 'drawImage');
    const a = o.a, bon = p1 === false && d1 === 0 && p2 === true && d2.length === 1 && d2[0].a[0].src === LOGO.data
      && egal(d2[0].a.slice(1), [a[2] * VUE.k + VUE.x, a[3] * VUE.k + VUE.y, a[4] * VUE.k, a[5] * VUE.k]);
    return [bon, 'premier rejeu : ' + p1 + ', ' + d1 + ' image ; second : ' + p2 + ', ' + court(d2.map(c => c.a.slice(1)))];
  } finally { ctx.Image = I0; }
});

/* (d) marques */
const CONS = [TEMOINS[3], TEMOINS[4]];
const marquesDe = t => surReleveur(t, true).rel.marques;
ctrl('(d) sans o.marque : aucune marque, aucun ordre marqué, pas de segments', () => {
  const bon = TEMOINS.every(t => { const r = surReleveur(t, false).rel; return r.marques.length === 0 && r.segs == null && r.pages.every(p => p.ordres.every(o => o.mq === -1)); });
  return [bon, ''];
});
ctrl('(d) une seule marque par étiquette, texte libre, symbole et bulle ; ses ordres sont ceux qui la citent, d\'un seul tenant', () => {
  for (const t of TEMOINS){
    const rel = surReleveur(t, true).rel, vus = new Set();
    for (const [i, m] of rel.marques.entries()){
      const c = m.k + '|' + (m.k === 'bulle' ? m.cle : m.k === 'fixe' ? m.cle : m.id);
      if (vus.has(c)) return [false, t.nom + ' : marque en double ' + c];
      vus.add(c);
      const pg = rel.pages[m.page - 1], cit = pg.ordres.map((o, j) => o.mq === i ? j : -1).filter(j => j >= 0);
      if (!m.ordres.length || m.ordres.join() !== cit.join() || m.ordres[m.ordres.length - 1] - m.ordres[0] !== m.ordres.length - 1)
        return [false, t.nom + ' : ordres de la marque ' + c + ' : ' + m.ordres.join(',') + ' / ' + cit.join(',')];
    }
    if (!['nord', 'echelle', 'mention'].every(k => vus.has('fixe|' + k))) return [false, t.nom + ' : éléments fixes sans marque'];
  }
  return [true, ''];
});
/* m186 : le plan d'avant-projet n'imprime plus un élément « à supprimer » (la fosse Fs du croquis construit) ; l'état des lieux
   l'imprime, sans croix, comme avant */
ctrl('(d) symboles : une marque par objet dessiné, centre, rayon et forme ; la fosse « à supprimer » sans croix sur l\'état des lieux, absente de l\'avant-projet (m186 ; avant, croisée)', () => {
  for (const t of CONS){
    const M = marquesDe(t).filter(m => m.k === 'symb'), avp = t.o.mode === 'avp';
    const attendus = t.d.el.filter(e => e.k === 'pt' && e.t !== 'zone' && (avp ? e.p.st !== 'supprimer' : e.p.st !== 'projet')).map(e => e.id).sort();
    if (M.map(m => m.id).sort().join() !== attendus.join()) return [false, t.nom + ' : ' + M.map(m => m.id).sort().join() + ' / ' + attendus.join()];
    const w = M.find(m => m.id === 'W'), b = M.find(m => m.id === 'B1');
    if (!w || w.forme !== 'disque' || Math.abs(w.R - 1.9) > TOL || !b || b.forme !== 'carre' || Math.abs(b.R - 1.9) > TOL) return [false, t.nom + ' : forme ou rayon ' + court([w, b])];
    const fs = M.find(m => m.id === 'Fs');
    if (avp === !!fs) return [false, t.nom + ' : fosse « à supprimer » ' + (fs ? 'imprimée' : 'absente')];
    if (fs){
      const pg = surReleveur(t, true).rel.pages[0], der = fs.ordres.slice(-2).map(j => pg.ordres[j].m);
      if (der.join() === 'line,line' && pg.ordres[fs.ordres[fs.ordres.length - 3]].m === 'setLineWidth') return [false, t.nom + ' : croix sur la fosse ' + der.join()];
    }
  }
  return [true, ''];
});
ctrl('(d) étiquettes et textes libres : une marque par élément imprimé, son texte, sa boîte et sa taille', () => {
  for (const t of CONS){
    const d = copie(t.d), an = V.analyser(d, t.o.mode), rel = surReleveur(t, true).rel, M = rel.marques.filter(m => m.k === 'etiq' || m.k === 'tx');
    /* m186 : rien pour un élément « à supprimer » sur l'avant-projet (ni « Projet » sur l'état des lieux, comme avant) */
    const vis = e => e.k === 'tx' || (t.o.mode === 'avp' ? e.p.st !== 'supprimer' : e.p.st !== 'projet');
    const attendus = d.el.filter(e => vis(e) && V.texteEtiquette(e, an) && !(e.k !== 'tx' && e.lab && e.lab.off)).map(e => e.id).sort();
    if (M.map(m => m.id).sort().join() !== attendus.join()) return [false, t.nom + ' : ' + M.map(m => m.id).sort().join() + ' / ' + attendus.join()];
    for (const m of M){
      const e = d.el.find(x => x.id === m.id), pg = rel.pages[m.page - 1], T = m.ordres.map(j => pg.ordres[j]).filter(o => o.m === 'text');
      const plein = [].concat(...T.filter(o => o.mode === 'plein').map(o => o.lignes.map(l => l.t))).join('\n');
      if (plein !== V.pdfTxt(V.texteEtiquette(e, an))) return [false, t.nom + ' : texte de ' + m.id + ' « ' + plein + ' »'];
      if (m.k !== (e.k === 'tx' ? 'tx' : 'etiq') || !(m.w > 0 && m.h > 0 && m.em > 0) || T.some(o => Math.abs(o.police.pt * MM - m.em) > 1e-3)) return [false, t.nom + ' : boîte ou taille de ' + m.id + ' ' + court(m)];
      if (T.filter(o => o.mode === 'trait').length !== T.filter(o => o.mode === 'plein').length) return [false, t.nom + ' : halo de ' + m.id];
    }
  }
  return [true, ''];
});
ctrl('(d) bulles : une marque par anomalie numérotée, disque de TAILLE_BULLE et numéro', () => {
  for (const t of CONS){
    const d = copie(t.d), an = V.analyser(d, t.o.mode), L = t.o.mode === 'avp' ? V.anomaliesDoc(d, an.ref) : V.anomaliesDoc(d, an), rel = surReleveur(t, true).rel;
    const att = L.filter(a => a.num && a.objId).map(a => a.cle).sort(), M = rel.marques.filter(m => m.k === 'bulle');
    if (!att.length || M.map(m => m.cle).sort().join() !== att.join()) return [false, t.nom + ' : ' + M.map(m => m.cle).sort().join() + ' / ' + att.join()];
    for (const m of M){
      const pg = rel.pages[m.page - 1], O = m.ordres.map(j => pg.ordres[j]), c = O.filter(o => o.m === 'circle'), x = O.filter(o => o.m === 'text');
      if (c.length !== 1 || Math.abs(c[0].a[2] - 2.1) > TOL || c[0].a[3] !== 'FD' || Math.abs(c[0].a[0] - m.cx) > TOL || x.length !== 1 || x[0].lignes[0].t !== String(m.num))
        return [false, t.nom + ' : bulle ' + m.cle + ' ' + court(O.map(o => o.m))];
    }
  }
  return [true, ''];
});
ctrl('(d) statuts : « main » (étiquette déplacée, texte libre, bulle gardée), « office », « collecteur » avec son morceau visible', () => {
  const M = marquesDe(TEMOINS[3]), q = (k, id) => M.find(m => m.k === k && (m.id === id || m.cle === id));
  const w = q('etiq', 'Ev'), x = q('tx', 'X1'), r1 = q('etiq', 'R1'), c1 = q('etiq', 'C1'), b1 = q('bulle', 'm1'), bo = M.filter(m => m.k === 'bulle' && m.cle !== 'm1');
  const bon = w && w.statut === 'main' && x && x.statut === 'main' && r1 && r1.statut === 'office' && r1.support === null && c1 && c1.statut === 'collecteur'
    && c1.support && ['x0', 'y0', 'x1', 'y1', 'ux', 'uy'].every(k => typeof c1.support[k] === 'number') && b1 && b1.statut === 'main' && bo.length > 0 && bo.every(m => m.statut === 'office');
  return [!!bon, court([w, x, r1, c1, b1].map(m => m && m.statut)) + ' ; autres bulles ' + court(bo.map(m => m.statut))];
});
ctrl('(d) statut « ecart » (champ écrit à partir de P3) : étiquette et bulle qui le portent ; « main » l\'emporte ; aucun ordre ne change', () => {
  /* plan construit de (e) : A garde sa place sans main, B avec main ; une bulle gardée sur chacun ; ecart sur toutes ou sur aucune */
  const o = [['A', 'regard', -5, 0, {etiq: 'Regard A fictif'}], ['B', 'regard', 5, 0, {etiq: 'Regard B fictif'}]];
  const pose = ec => d => {
    const e = ec ? {ecart: true} : {};
    lab(d, 'A', Object.assign({dx: 0, dy: 1.5}, e)); lab(d, 'B', Object.assign({dx: 0, dy: 1.5, main: true}, e));
    d.anomManu = [manu('A', Object.assign({dx: 0.6, dy: -0.6}, e)), Object.assign(manu('B', {dx: -0.6, dy: -0.6}), {id: 'm2'})];
  };
  const p = plan(o, pose(true)), q = plan(o, pose(false)), st = (P, k, id) => (P.rel.marques[P.i(k, id)] || {}).statut;
  const vus = [st(p, 'etiq', 'A'), st(p, 'etiq', 'B'), st(p, 'bulle', 'm1'), st(p, 'bulle', 'm2'), st(q, 'etiq', 'A'), st(q, 'etiq', 'B'), st(q, 'bulle', 'm1')];
  const ord = P => P.rel.pages.map(g => g.ordres.map(x => ({m: x.m, a: x.a}))), e = ecartOrdres(ord(p), ord(q));
  return [vus.join() === 'ecart,main,ecart,main,office,main,main' && !e, vus.join() + (e ? ' ; ' + e : '')];
});
ctrl('(d) segments des traits gardés à part (rel.segs), sans ouvrir de marque', () => {
  const rel = surReleveur(TEMOINS[3], true).rel, ids = new Set(TEMOINS[3].d.el.filter(e => e.k === 'ln' && e.p.st !== 'projet').map(e => e.id));
  const bon = Array.isArray(rel.segs) && rel.segs.length > 0 && rel.segs.every(s => s.length === 5 && ids.has(s[4]) && s.slice(0, 4).every(Number.isFinite))
    && !rel.marques.some(m => m.k === 'segs');
  return [bon, (rel.segs || []).length + ' segments'];
});

/* (e) chevauchements de plans construits (1/200, sans rotation, état des lieux) ; m179 : l (facultatif), les tracés, comme doc({o, l}) ;
   d, le croquis dessiné. m180 : q (facultatif), {mode, rot}, le plan dessiné ('edl' par défaut) et sa rotation (0 par défaut, en
   radians), posés après prep */
function plan(o, prep, l, q){
  q = q || {};
  const d = doc({o, l}); prep && prep(d); Object.assign(d, {echelle: 200, rot: q.rot || 0});
  const rel = V.releveurPdf(J0, {strict: true});
  fige(() => V.pdfPlan(d, null, {mode: q.mode || 'edl', cible: rel, marque: rel.marque}));
  return {rel, c: V.chevauchementsPlan(rel), i: (k, id) => rel.marques.findIndex(m => m.k === k && (m.id === id || m.cle === id)), d};
}
const manu = (objId, bulle) => ({id: 'm1', objId, reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue', bulle});
const dit = c => court(c.paires) + ' ; coupes ' + court(c.coupes);
/* taille du texte d'une marque en mm (em d'A17) : celle que pdfPlan donne à la bibliothèque (pt × 25,4 / 72) */
const emDe = (p, i) => { const m = p.rel.marques[i], pg = p.rel.pages[m.page - 1]; return m.ordres.map(j => pg.ordres[j]).find(o => o.m === 'text').police.pt * MM; };
/* deux regards à 2 mm l'un de l'autre, étiquettes placées à la main au-dessus, celle de B à dyB (en m ; celle de A à 1,5 m) */
const deux = (ta, tb, dyB) => plan([['A', 'regard', 0, 0, {etiq: ta}], ['B', 'regard', 0.4, 0, {etiq: tb}]],
  d => { lab(d, 'A', {dx: 0, dy: 1.5, main: true}); lab(d, 'B', {dx: 0, dy: dyB, main: true}); });
/* une seule paire, entre les étiquettes de A et de B, de pénétration attendue (h × em, à 1e-9), et aucune coupe */
function paireAB(p, h){
  const a = p.i('etiq', 'A'), b = p.i('etiq', 'B'), pr = p.c.paires.filter(x => x.a === a && x.b === b), em = a >= 0 ? emDe(p, a) : NaN;
  return [a >= 0 && b > a && pr.length === 1 && Math.abs(pr[0].p - h * em) < 1e-9 && p.c.paires.length === 1 && !p.c.coupes.length, dit(p.c) + ' ; em ' + em];
}
ctrl('(e) deux étiquettes qui se chevauchent : une paire, p = 1,21 em (ligne de 0,72 + 0,21 em, halo de 0,14 em de chaque côté)', () =>
  paireAB(deux('Regard A fictif', 'Regard B fictif', 1.5), 1.21));
ctrl('(e) deux étiquettes à capitale accentuée qui se chevauchent : p = 1,42 em (0,93 + 0,21 em et le halo)', () =>
  paireAB(deux('École A fictive', 'École B fictive', 1.5), 1.42));
ctrl('(e) seuil de 0,3 mm entre deux étiquettes : 0,25 mm de recouvrement ne compte pas, 0,35 mm compte', () => {
  /* l'étiquette de B plus bas de 1,21 em − q (au 1/200, 0,2 m par mm de papier) : les deux boîtes se recouvrent de q en hauteur */
  const p0 = deux('Regard A fictif', 'Regard B fictif', 1.5), em = emDe(p0, p0.i('etiq', 'A'));
  const r = [0.25, 0.35].map(q => deux('Regard A fictif', 'Regard B fictif', 1.5 - (1.21 * em - q) * 0.2));
  const ab = p => p.c.paires.filter(x => x.a === p.i('etiq', 'A') && x.b === p.i('etiq', 'B'));
  return [ab(r[0]).length === 0 && ab(r[1]).length === 1 && Math.abs(ab(r[1])[0].p - 0.35) < 1e-9 && r.every(p => p.c.paires.length === ab(p).length && !p.c.coupes.length),
    r.map(p => dit(p.c)).join(' / ')];
});
ctrl('(e) boîte d\'une ligne : de la ligne de base − 0,72 em (− 0,93 em avec une capitale accentuée) à + 0,21 em, de x à x + largeur imprimée, 0,14 em de plus avec le halo', () => {
  /* sur un releveur, une ligne écrite à la main (8 pt) et quatre sondes (bulles : disques de 2,225 mm) qui y entrent de 0,6 mm par le
     haut, le bas, la gauche et la droite */
  const ecarts = [];
  for (const [t, haut, halo] of [['Texte fictif', .72, false], ['Été fictif', .93, false], ['Texte fictif', .72, true]]){
    const r = V.releveurPdf(J0, {strict: true}), em = 8 * MM, h = halo ? .14 * em : 0, q = 0.6, D = 2.225 - q;
    r.marque({k: 'etiq', id: 'T'}); r.setFontSize(8);
    if (halo){ r.setLineWidth(.28 * em); r.text(t, 60, 100, {renderingMode: 'stroke'}); }
    r.text(t, 60, 100); r.marque(null);
    const l = r.pages[0].ordres.filter(o => o.m === 'text').pop().lignes[0];
    [[l.x + l.w / 2, l.y - haut * em - h - D], [l.x + l.w / 2, l.y + .21 * em + h + D], [l.x - h - D, l.y - .25 * em], [l.x + l.w + h + D, l.y - .25 * em]]
      .forEach(([cx, cy], k) => { r.marque({k: 'bulle', cle: 's' + k, cx, cy, r: 2.1}); r.marque(null); });
    const c = V.chevauchementsPlan(r);
    if (c.paires.length !== 4 || c.paires.some((x, k) => x.a !== 0 || x.b !== k + 1 || Math.abs(x.p - q) > 1e-9) || c.coupes.length) ecarts.push(t + (halo ? ' (halo)' : '') + ' : ' + dit(c));
  }
  return [!ecarts.length, ecarts.join(' ; ')];
});
ctrl('(e) une étiquette sur le « N » : une paire avec la rose du nord ; symbole hors du cadre ignoré', () => {
  const p = plan([['Hn', 'regard', 21.1, 18.7, {etiq: 'Regard N'}], ['Hs', 'regard', -21.1, -18.7]], d => lab(d, 'Hn', {dx: -2.8, dy: 0}));
  const a = p.i('etiq', 'Hn'), b = p.i('fixe', 'nord');
  return [a >= 0 && b > a && p.c.paires.length === 1 && p.c.paires[0].a === a && p.c.paires[0].b === b && p.c.paires[0].p > 0.3 && !p.c.coupes.length, dit(p.c)];
});
ctrl('(e) une bulle coupée par le cadre : comptée à part ; le symbole hors du cadre ne compte pas', () => {
  const p = plan([['Bc', 'regard', 20.6, 0.6], ['Bs', 'regard', -20.6, -0.6]], d => { d.anomManu = [manu('Bc', {dx: -0.3, dy: 0})]; });
  const b = p.i('bulle', 'm1'), cp1 = p.c.coupes.filter(x => x.i === b);
  return [b >= 0 && cp1.length === 1 && Math.abs(cp1[0].d - 1.225) < 1e-6 && !p.c.paires.some(x => x.a === b || x.b === b), dit(p.c)];
});
ctrl('(e) seuil de 0,3 mm au cadre : une bulle qui en sort de 0,25 mm ne compte pas, de 0,35 mm elle est coupée', () => {
  /* le regard est à 0,5 mm au-delà du bord droit : la bulle (2,225 mm de rayon) sort du cadre de 2,725 + dx / 0,2 mm */
  const r = [-0.495, -0.475].map(dx => {
    const p = plan([['Bc', 'regard', 20.6, 0.6], ['Bs', 'regard', -20.6, -0.6]], d => { d.anomManu = [manu('Bc', {dx, dy: 0})]; }), b = p.i('bulle', 'm1');
    return {p, b, cp: p.c.coupes.filter(x => x.i === b)};
  });
  return [r.every(x => x.b >= 0 && !x.p.c.paires.some(y => y.a === x.b || y.b === x.b)) && r[0].cp.length === 0 && r[1].cp.length === 1 && Math.abs(r[1].cp[0].d - 0.35) < 1e-9,
    r.map(x => dit(x.p.c)).join(' / ')];
});
ctrl('(e) une bulle en diagonale d\'un appareil proche, sans le toucher : ne compte pas', () => {
  const p = plan([['Wc', 'wc', 0, 0]], d => { d.anomManu = [manu('Wc', {dx: 0.608, dy: -0.608})]; });
  const b = p.i('bulle', 'm1'), s = p.i('symb', 'Wc'), m = p.rel.marques[b];
  const D = m && Math.hypot(m.cx - m.A.x, m.cy - m.A.y);
  return [b >= 0 && s >= 0 && D > 4.2 && D < 1.9 + 2.225 + 0.3 && !p.c.paires.some(x => x.a === s || x.b === s), 'distance ' + D + ' ; ' + dit(p.c)];
});
ctrl('(e) un plan sans chevauchement : rien', () => {
  const p = plan([['A', 'regard', -5, 0, {etiq: 'Regard fictif'}], ['B', 'regard', 5, 0, {etiq: 'Regard fictif'}]], d => { lab(d, 'A', null); lab(d, 'B', null); });
  return [p.i('etiq', 'A') >= 0 && p.i('etiq', 'B') >= 0 && !p.c.paires.length && !p.c.coupes.length, dit(p.c)];
});
ctrl('(e) deux symboles qui se touchent : ne comptent pas', () => {
  const p = plan([['A', 'regard', 0, 0], ['B', 'regard', 0.5, 0]]), a = p.i('symb', 'A'), b = p.i('symb', 'B');
  return [a >= 0 && b >= 0 && !p.c.paires.some(x => (x.a === a || x.a === b) && (x.b === a || x.b === b)), dit(p.c)];
});

/* (f) mode strict */
const leve = fn => { try { fn(); return false; } catch (e){ return true; } };
ctrl('(f) strict : une option de text() inconnue lève une erreur (angle, renderingMode, align admis)', () => {
  const r = V.releveurPdf(J0, {strict: true});
  return [leve(() => r.text('a', 1, 2, {maxWidth: 5})) && !leve(() => r.text('a', 1, 2, {angle: 0, renderingMode: 'stroke', align: 'right'})), ''];
});
ctrl('(f) strict : une méthode absente lève une erreur ; sans strict, l\'appel est noté tel quel', () => {
  const r = V.releveurPdf(J0, {strict: true}), s = V.releveurPdf(J0);
  const bon = leve(() => r.ellipse(1, 2, 3, 4)) && !leve(() => s.ellipse(1, 2, 3, 4)) && egal(s.pages[0].ordres.map(o => [o.m, o.a]), [['ellipse', [1, 2, 3, 4]]]);
  return [bon, ''];
});
ctrl('(f) strict : plusieurs lignes tournées, un alignement inconnu, une marque dans une marque lèvent une erreur', () => {
  const r = V.releveurPdf(J0, {strict: true});
  const bon = leve(() => r.text(['a', 'b'], 1, 2, {angle: 30})) && leve(() => r.text('a', 1, 2, {align: 'justify'})) && leve(() => { r.marque({k: 'tx', id: 'x'}); r.marque({k: 'tx', id: 'y'}); });
  return [bon, ''];
});
ctrl('(f) arguments que jsPDF refuse (tracés, pointillé, bouts, jonctions) : la même erreur que lui, avec ou sans strict, sans rien noter', () => {
  const REFUS = [['rect', [1, 2, NaN, 4, 'S']], ['rect', [1, 2, 3, 4, 'X']], ['circle', [1, undefined, 3]], ['line', [1, 2, 3, 4, 'Z']],
    ['triangle', [1, 2, 3, 4, 5, NaN, 'F']], ['lines', [[[1, 2]], 1, 2, [1, 1], 'S', 1]], ['lines', ['x', 1, 2]], ['lines', [1, 2, [[1, 2]], 'n']],
    ['setLineDashPattern', ['a', 0]], ['setLineDashPattern', [[1], 'b']], ['setLineCap', ['pointu']], ['setLineJoin', [7]]];
  const ADMIS = [['rect', [1, 2, 3, 4, null]], ['circle', [1, 2, 3]], ['line', ['1', 2, 3, 4, 'D']], ['triangle', [1, 2, 3, 4, 5, 6, 'f*']],
    ['lines', [[[1, 2], [1, 2, 3, 4, 5, 6]], 1, 2]], ['lines', [1, 2, [[1, 2]], [1, 1], 'B*', true]], ['setLineDashPattern', []], ['setLineCap', ['round']], ['setLineJoin', [2]]];
  const msg = fn => { try { fn(); return null; } catch (e){ return e.message; } };
  for (const strict of [true, false]) for (const c of REFUS.concat(ADMIS)){
    const [m, a] = c, j = new J0({orientation: 'landscape', unit: 'mm', format: 'a4'}), r = V.releveurPdf(J0, {strict}), refuse = REFUS.includes(c);
    const ej = msg(() => j[m](...a)), er = msg(() => r[m](...a)), n = r.pages[0].ordres.length;
    if (ej !== er || !!ej !== refuse || n !== (refuse ? 0 : 1)) return [false, (strict ? 'strict, ' : '') + m + ' ' + court(a) + ' : jsPDF « ' + ej + ' », releveur « ' + er + ' », ' + n + ' ordre(s)'];
  }
  return [true, REFUS.length + ' refus et ' + ADMIS.length + ' cas admis'];
});

/* (g) ce que l'interface de l'aperçu lit dans le retour de chevauchementsPlan (m168) : cadre (repères) et formes (choix, surlignage,
   centrage du parcours) */
const CADRE_PDF = [7, 7, 212, 199];
/* boîte englobante des morceaux d'une forme ({c: [x, y, r]} ou {b: [x0, y0, x1, y1]}) */
const bornes = F => F.reduce((b, f) => { const q = f.c ? [f.c[0] - f.c[2], f.c[1] - f.c[2], f.c[0] + f.c[2], f.c[1] + f.c[2]] : f.b;
  return [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])]; }, [Infinity, Infinity, -Infinity, -Infinity]);
const chevDe = t => { const rel = surReleveur(t, true).rel; return {rel, c: V.chevauchementsPlan(rel)}; };
/* m178 (question 11.5, option a) : parmi les étiquettes, textes et bulles des cinq témoins, celles que le moteur ignore, écrites en dur (la
   règle n'est pas recalculée ici) : sur TEMOINS[3] (construit(200), état des lieux), l'étiquette de « Lo », posée d'office près de son
   objet hors du cadre, que le cadre masque en entier ; TEMOINS[4] et la démonstration n'en ont pas */
const IGNOREES = [{t: 3, k: 'etiq', id: 'Lo'}];
const ignoree = (t, m) => IGNOREES.some(x => TEMOINS[x.t] === t && x.k === m.k && x.id === m.id);
ctrl('(g) cadre : [7, 7, 212, 199] sur la démonstration et sur le croquis construit, et faute de découpe (releveur écrit à la main)', () => {
  const r = TEMOINS.map(t => chevDe(t).c.cadre), m = V.releveurPdf(J0, {strict: true});
  m.setFontSize(8); m.marque({k: 'etiq', id: 'T'}); m.text('Texte fictif', 60, 100); m.marque(null);
  r.push(V.chevauchementsPlan(m).cadre);
  return [r.every(c => egal(c, CADRE_PDF)), court(r)];
});
ctrl('(g) formes : une entrée par marque ; null en page 2, pour un symbole dont le centre est hors du cadre (« Lo ») et pour l\'étiquette de « Lo », posée d\'office et masquée en entier par le cadre (11.5 a ; m178), présente sinon', () => {
  const ecarts = [];
  /* une étiquette en page 1, une en page 2 */
  const r = V.releveurPdf(J0, {strict: true});
  r.setFontSize(8); r.marque({k: 'etiq', id: 'T'}); r.text('Texte fictif', 60, 100); r.marque(null);
  r.addPage(); r.setFontSize(8); r.marque({k: 'etiq', id: 'U'}); r.text('Texte fictif', 60, 100); r.marque(null);
  const c = V.chevauchementsPlan(r);
  if (!Array.isArray(c.formes) || c.formes.length !== 2 || !c.formes[0] || c.formes[1] !== null || r.marques[1].page !== 2) ecarts.push('page 2 : ' + court(c.formes));
  for (const t of TEMOINS){
    const {rel, c: cc} = chevDe(t);
    if (!Array.isArray(cc.formes) || cc.formes.length !== rel.marques.length){ ecarts.push(t.nom + ' : ' + (cc.formes ? cc.formes.length : 'aucune') + ' formes pour ' + rel.marques.length + ' marques'); continue; }
    rel.marques.forEach((m, i) => {
      const attendue = m.page === 1 && (m.k !== 'symb' || (m.A.x >= 7 && m.A.x <= 212 && m.A.y >= 7 && m.A.y <= 199)) && !ignoree(t, m);
      if (attendue !== (Array.isArray(cc.formes[i]) && cc.formes[i].length > 0) || (!attendue && cc.formes[i] !== null)) ecarts.push(t.nom + ', marque ' + i + ' (' + m.k + ' ' + (m.id || m.cle) + ') : ' + court(cc.formes[i]));
    });
  }
  const {rel: r3, c: c3} = chevDe(TEMOINS[3]), lo = r3.marques.findIndex(m => m.k === 'symb' && m.id === 'Lo');
  if (lo < 0 || !c3.formes || c3.formes[lo] !== null) ecarts.push('symbole « Lo » : ' + (lo < 0 ? 'sans marque' : court(c3.formes && c3.formes[lo])));
  /* m178 (11.5 a) : l'étiquette de « Lo », en page 1, posée d'office (statut 'office'), son ancre hors du cadre : sans forme */
  const le = r3.marques.findIndex(m => m.k === 'etiq' && m.id === 'Lo'), me = r3.marques[le];
  if (le < 0 || me.page !== 1 || me.statut !== 'office' || !me.A || (me.A.x >= 7 && me.A.x <= 212 && me.A.y >= 7 && me.A.y <= 199) || !c3.formes || c3.formes[le] !== null)
    ecarts.push('étiquette de « Lo » : ' + (le < 0 ? 'sans marque' : court([me.page, me.statut, me.A, c3.formes && c3.formes[le]])));
  return [!ecarts.length, ecarts.slice(0, 4).join(' ; ')];
});
ctrl('(g) chaque paire et chaque coupe désigne des marques dont la forme existe (témoins et plans construits)', () => {
  const ecarts = [], cas = TEMOINS.map(t => Object.assign({nom: t.nom}, chevDe(t)));
  cas.push(Object.assign({nom: 'étiquette sur le « N »'}, plan([['Hn', 'regard', 21.1, 18.7, {etiq: 'Regard N'}], ['Hs', 'regard', -21.1, -18.7]], d => lab(d, 'Hn', {dx: -2.8, dy: 0}))));
  cas.push(Object.assign({nom: 'bulle coupée'}, plan([['Bc', 'regard', 20.6, 0.6], ['Bs', 'regard', -20.6, -0.6]], d => { d.anomManu = [manu('Bc', {dx: -0.3, dy: 0})]; })));
  let np = 0, nc = 0;
  cas.forEach(k => {
    const idx = k.c.paires.reduce((a, x) => a.concat([x.a, x.b]), []).concat(k.c.coupes.map(x => x.i));
    np += k.c.paires.length; nc += k.c.coupes.length;
    if (!Array.isArray(k.c.formes) || idx.some(i => !k.c.formes[i])) ecarts.push(k.nom + ' : ' + dit(k.c));
  });
  return [!ecarts.length && np > 0 && nc > 0, np + ' paires et ' + nc + ' coupes' + (ecarts.length ? ' ; ' + ecarts.join(' ; ') : '')];
});
ctrl('(g) forme d\'une bulle : le disque de centre (cx, cy) et de rayon 2,225 mm (TAILLE_BULLE + 0,125)', () => {
  const ecarts = []; let n = 0;
  for (const t of [TEMOINS[0], TEMOINS[3]]){
    const {rel, c} = chevDe(t);
    rel.marques.forEach((m, i) => {
      if (m.k !== 'bulle') return; n++;
      if (!c.formes || !egal(c.formes[i], [{c: [m.cx, m.cy, 2.225]}])) ecarts.push(t.nom + ', bulle ' + m.num + ' : ' + court(c.formes && c.formes[i]));
    });
  }
  return [!ecarts.length && n >= 2, n + ' bulles' + (ecarts.length ? ' ; ' + ecarts.join(' ; ') : '')];
});
ctrl('(g) étiquettes et textes libres : départ et ligne de base de chaque ligne de texte dans la boîte englobante de leur forme', () => {
  const ecarts = []; let n = 0;
  for (const t of TEMOINS){
    const {rel, c} = chevDe(t), O = rel.pages[0].ordres;
    rel.marques.forEach((m, i) => {
      if (m.page !== 1 || (m.k !== 'etiq' && m.k !== 'tx')) return;
      /* m178 (11.5 a) : l'étiquette de « Lo » de TEMOINS[3] (liste écrite en dur) n'a pas de forme, ce que contrôle (g) formes */
      if (ignoree(t, m)) return;
      const F = c.formes && c.formes[i];
      if (!F){ ecarts.push(t.nom + ', ' + m.k + ' ' + m.id + ' : sans forme'); return; }
      const b = bornes(F);
      m.ordres.map(j => O[j]).filter(o => o.m === 'text').forEach(o => o.lignes.forEach(l => {
        if (!l.t) return; n++;
        if (!(l.x >= b[0] - TOL && l.x <= b[2] + TOL && l.y >= b[1] - TOL && l.y <= b[3] + TOL)) ecarts.push(t.nom + ', ' + m.k + ' ' + m.id + ' : ' + court([l.x, l.y]) + ' hors de ' + court(b));
      }));
    });
  }
  return [!ecarts.length && n > 20, n + ' lignes' + (ecarts.length ? ' ; ' + ecarts.slice(0, 3).join(' ; ') : '')];
});

/* ---------- (h) P2, positions propres (m169 ; A11 à A14 bis et A19 à A22 de la conception de l'aperçu) ----------
   Chaque plan garde ses positions : doc.plans.avp.lab (étiquettes et textes libres de l'avant-projet), .bulle (bulles), .echelle ; e.decal,
   écart d'un texte libre depuis son point. L'état des lieux lit e.lab tel quel ; une valeur nouvelle invalide se lit comme absente. */
{
  const RD = require('./charger.js').rendus({V, ctx});
  const releve = (d, mode) => { const rel = V.releveurPdf(J0, {strict: true}); fige(() => V.pdfPlan(copie(d), null, {mode, cible: rel, marque: rel.marque})); return rel; };
  const ordres = rel => rel.pages.map(g => g.ordres.map(x => ({m: x.m, a: x.a})));
  const mq = (rel, k, id) => rel.marques.find(x => x.k === k && (x.id === id || x.cle === id));
  const el = (d, id) => d.el.find(e => e.id === id);
  /* croquis construit au 1/200, avec une étiquette sur le tracé L3 (sans texte, un tracé n'en a pas) */
  const base = () => { const d = construit(200); el(d, 'L3').p.etiq = 'Tuyau fictif L3'; return d; };
  const M = 0.2;
  /* écart (m) qui met le centre d'une marque d'ancre A au point T du papier (mm), à m mètres par mm */
  const vers = (A, T, m) => ({dx: (T[0] - A.x) * m, dy: (A.y - T[1]) * m});
  /* centre attendu d'une marque : A + decalLab(v, Ech) / m (y vers le bas) */
  const attendu = (A, v, Ech) => { const dl = V.decalLab(v, Ech), m = Ech / 1000; return {x: A.x + dl.dx / m, y: A.y - dl.dy / m}; };
  const pres = (q, c, tol) => !!q && Math.abs(q.cx - c.x) <= (tol || 1e-3) && Math.abs(q.cy - c.y) <= (tol || 1e-3);
  const texteDe = (rel, re) => rel.pages[0].ordres.some(o => o.m === 'text' && (o.lignes || []).some(l => re.test(l.t)));
  const st = (rel, k, id) => (mq(rel, k, id) || {}).statut;
  const P2 = d => (d.plans && d.plans.avp) || {};
  const sansProjet = d => { ['L6', 'L7', 'Fs'].forEach(id => { el(d, id).p.st = 'existant'; }); return d; };

  ctrl('(h) a. lectures : posOk, propreAvp (valeur ou conteneur invalide = absent), labPlan (e.lab tel quel à l\'état des lieux), seulProjet, decalPlan, bullePlan, echellePlan', () => {
    const ko = [], vrai = (c, quoi) => { if (!c) ko.push(quoi); }, d = construit(200);
    [[{dx: 0, dy: 0}, true], [{dx: 1.5, dy: -2, E: 200, main: true}, true], [null, false], [undefined, false], [{}, false], [{dx: 1}, false],
      [{dx: NaN, dy: 0}, false], [{dx: 0, dy: Infinity}, false], [{dx: '1', dy: 2}, false], [[1, 2], false], [5, false], ['dx', false]]
      .forEach(([v, att]) => vrai(V.posOk(v) === att, 'posOk(' + String(JSON.stringify(v)) + ')'));
    const pa = (plans, sorte, cle) => { d.plans = plans; return V.propreAvp(d, sorte, cle); };
    const A1 = {auto: true}, O1 = {off: true}, P1 = {dx: 1, dy: 2, E: 500, main: true};
    vrai(pa(undefined, 'lab', 'R1') === undefined && pa(null, 'lab', 'R1') === undefined && pa('x', 'lab', 'R1') === undefined && pa({avp: 'x'}, 'lab', 'R1') === undefined
      && pa({avp: {lab: [A1]}}, 'lab', 'R1') === undefined && pa({avp: {lab: null}}, 'lab', 'R1') === undefined && pa({avp: {lab: {}}}, 'lab', 'toString') === undefined, 'propreAvp : conteneurs invalides');
    /* M4 de m170 : propreAvp rend une copie sous la forme stricte (lirePropre), non plus la valeur elle-même */
    vrai(egal(pa({avp: {lab: {R1: A1}}}, 'lab', 'R1'), A1) && egal(pa({avp: {lab: {R1: O1}}}, 'lab', 'R1'), O1) && egal(pa({avp: {lab: {R1: P1}}}, 'lab', 'R1'), P1)
      && egal(pa({avp: {bulle: {m1: P1}}}, 'bulle', 'm1'), P1) && pa({avp: {bulle: {m1: P1}}}, 'lab', 'm1') === undefined, 'propreAvp : valeurs valides');
    [null, 0, 5, 'auto', [], {}, {auto: 'oui'}, {off: 1}, {dx: NaN, dy: 0}, {dx: 1, dy: Infinity}, {dx: '1', dy: 2}].forEach(v =>
      vrai(pa({avp: {lab: {R1: v}}}, 'lab', 'R1') === undefined, 'propreAvp(' + String(JSON.stringify(v)) + ')'));
    const r1 = el(d, 'R1'), bizarre = {dx: 'x'};
    d.plans = undefined; r1.lab = bizarre;
    vrai(V.labPlan(d, r1, 'edl') === bizarre && V.labPlan(d, r1, 'avp') === bizarre && V.labPlan(d, r1) === bizarre, 'labPlan : e.lab tel quel, même invalide');
    r1.lab = undefined; vrai(V.labPlan(d, r1, 'edl') === null, 'labPlan : e.lab absent');
    r1.lab = {dx: 3, dy: 3};
    /* M4 de m170 : la valeur propre est lue sous sa forme stricte (une copie) */
    d.plans = {avp: {lab: {R1: P1}}}; vrai(egal(V.labPlan(d, r1, 'avp'), P1) && V.labPlan(d, r1, 'edl') === r1.lab, 'labPlan : Pos propre');
    d.plans = {avp: {lab: {R1: A1}}}; vrai(V.labPlan(d, r1, 'avp') === null, 'labPlan : auto');
    d.plans = {avp: {lab: {R1: O1}}}; vrai(egal(V.labPlan(d, r1, 'avp'), O1), 'labPlan : off'); // M4 de m170
    d.plans = {avp: {lab: {R1: {dx: NaN, dy: 0}}}}; vrai(V.labPlan(d, r1, 'avp') === r1.lab, 'labPlan : valeur propre invalide');
    const l7 = el(d, 'L7'); l7.lab = {dx: 1, dy: 1};
    d.plans = {avp: {lab: {L7: P1}}}; vrai(V.labPlan(d, l7, 'avp') === l7.lab && V.decalPlan(d, l7, 'avp') === null, 'seulProjet : valeur propre ignorée');
    const x1 = el(d, 'X1'); d.plans = undefined;
    vrai(V.decalPlan(d, x1, 'edl') === null, 'decalPlan : sans écart');
    x1.decal = {dx: 1, dy: 2}; vrai(V.decalPlan(d, x1, 'edl') === x1.decal && V.decalPlan(d, x1, 'avp') === x1.decal, 'decalPlan : e.decal');
    [{dx: NaN, dy: 0}, {dx: 1}, 'x', 5, {auto: true}].forEach(v => { x1.decal = v; vrai(V.decalPlan(d, x1, 'edl') === null, 'decalPlan(' + String(JSON.stringify(v)) + ')'); });
    x1.decal = {dx: 1, dy: 2};
    d.plans = {avp: {lab: {X1: P1}}}; vrai(egal(V.decalPlan(d, x1, 'avp'), P1) && V.decalPlan(d, x1, 'edl') === x1.decal, 'decalPlan : Pos propre'); // M4 de m170
    d.plans = {avp: {lab: {X1: A1}}}; vrai(V.decalPlan(d, x1, 'avp') === null, 'decalPlan : auto');
    d.plans = {avp: {lab: {X1: {dx: 'a', dy: 0}}}}; vrai(V.decalPlan(d, x1, 'avp') === x1.decal, 'decalPlan : valeur propre invalide');
    const a = {cle: 'm1', bulle: {dx: 1.2, dy: 1.6}}, b0 = {cle: 'k2', bulle: null}, inv = {cle: 'm1', bulle: {dx: 'x'}};
    d.plans = undefined;
    vrai(V.bullePlan(d, a, 'edl') === a.bulle && V.bullePlan(d, a, 'avp') === a.bulle && V.bullePlan(d, b0, 'avp') === null && V.bullePlan(d, inv, 'edl') === inv.bulle, 'bullePlan : bulle du dossier');
    d.plans = {avp: {bulle: {m1: P1}}}; vrai(egal(V.bullePlan(d, a, 'avp'), P1) && V.bullePlan(d, a, 'edl') === a.bulle, 'bullePlan : Pos propre'); // M4 de m170
    d.plans = {avp: {bulle: {m1: A1}}}; vrai(V.bullePlan(d, a, 'avp') === null, 'bullePlan : auto');
    d.plans = {avp: {bulle: {m1: {dx: Infinity, dy: 0}}}}; vrai(V.bullePlan(d, a, 'avp') === a.bulle, 'bullePlan : valeur propre invalide');
    d.plans = undefined; const eA = V.echelleAuto(d, 'avp');
    vrai(V.echellePlan(d, 'edl') === 200 && V.echellePlan(d, 'avp') === 200, 'echellePlan : échelle du dossier');
    d.plans = {avp: {echelle: 500}}; vrai(V.echellePlan(d, 'avp') === 500 && V.echellePlan(d, 'edl') === 200, 'echellePlan : 500 propre');
    d.plans = {avp: {echelle: 0}}; vrai(V.echellePlan(d, 'avp') === eA && eA !== 200 && V.echellePlan(d, 'edl') === 200, 'echellePlan : 0 propre (Auto, 1/' + eA + ')');
    /* M1 de m170 : une échelle propre se lit de 0 à 100 000 (echelleOk), 30 comprise ; les autres valeurs sont ignorées */
    d.plans = {avp: {echelle: 30}}; vrai(V.echellePlan(d, 'avp') === 30 && V.echellePlan(d, 'edl') === 200, 'echellePlan : 30 propre');
    ['500', NaN, Infinity, -200, null, 200000].forEach(v => { d.plans = {avp: {echelle: v}}; vrai(V.echellePlan(d, 'avp') === 200, 'echellePlan : ' + String(v) + ' ignorée'); });
    d.echelle = 0; d.plans = {avp: {echelle: 250}}; vrai(V.echellePlan(d, 'avp') === 250 && V.echellePlan(d, 'edl') === V.echelleAuto(d, 'edl'), 'echellePlan : dossier en Auto');
    return [!ko.length, ko.slice(0, 6).join(' ; ')];
  });

  ctrl('(h) b. plans indépendants : une valeur propre de chaque sorte (symbole, tracé, collecteur placé à la main, texte, bulle) imprimée à l\'avant-projet à sa place ; état des lieux identique avec et sans doc.plans ; e.lab ne change que l\'avant-projet des éléments sans valeur propre', () => {
    const d0 = base(), r0 = releve(d0, 'avp'), ko = [];
    const A = {R1: mq(r0, 'etiq', 'R1').A, L3: mq(r0, 'etiq', 'L3').A, C1: mq(r0, 'etiq', 'C1').A, X1: mq(r0, 'tx', 'X1').A, m1: mq(r0, 'bulle', 'm1').A};
    /* L3 : écart noté au 1/100 (E), ramené au 1/200 ; C1 : ancre hors du cadre, placée à la main dans le cadre */
    const v = {R1: vers(A.R1, [60, 60], M), L3: Object.assign(vers(A.L3, [100, 160], M / 2), {E: 100}), C1: Object.assign(vers(A.C1, [150, 40], M), {E: 200, main: true}),
      X1: vers(A.X1, [60, 130], M), m1: vers(A.m1, [160, 150], M)};
    const d = base(); d.plans = {avp: {lab: {R1: v.R1, L3: v.L3, C1: v.C1, X1: v.X1}, bulle: {m1: v.m1}}};
    const r = releve(d, 'avp');
    [['etiq', 'R1'], ['etiq', 'L3'], ['etiq', 'C1'], ['tx', 'X1'], ['bulle', 'm1']].forEach(([k, id]) => {
      const q = mq(r, k, id), c = attendu(A[id], v[id], 200);
      if (!pres(q, c)) ko.push(id + ' en ' + court(q && [q.cx, q.cy]) + ' au lieu de ' + court([c.x, c.y]));
    });
    const eE = ecartOrdres(ordres(releve(d, 'edl')), ordres(releve(d0, 'edl')));
    if (eE) ko.push('état des lieux changé par doc.plans : ' + eE);
    const d1 = copie(d); el(d1, 'R1').lab = {dx: 0, dy: -3, main: true};
    const e1 = ecartOrdres(ordres(releve(d1, 'avp')), ordres(r));
    if (e1) ko.push('e.lab de R1 change l\'avant-projet : ' + e1);
    const d2 = copie(d); el(d2, 'B1').lab = {dx: 0, dy: 3, main: true};
    const qB = mq(releve(d2, 'avp'), 'etiq', 'B1'), cB = attendu(mq(r, 'etiq', 'B1').A, {dx: 0, dy: 3}, 200);
    if (!pres(qB, cB)) ko.push('e.lab de B1 sans effet à l\'avant-projet : ' + court(qB && [qB.cx, qB.cy]));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) c. off et auto propres : étiquette masquée à l\'avant-projet ; Ev placée à la main, auto à l\'avant-projet : posée d\'office (statut « office ») ; bulle auto d\'office ; statuts « main » et « ecart » ; texte auto à son point', () => {
    const d = base(), ko = [];
    el(d, 'X1').decal = {dx: 4, dy: -3};
    d.plans = {avp: {lab: {R1: {off: true}, Ev: {auto: true}, X1: {auto: true}}, bulle: {m1: {auto: true}}}};
    const a = releve(d, 'avp'), e = releve(d, 'edl');
    if (mq(a, 'etiq', 'R1') || !mq(e, 'etiq', 'R1')) ko.push('R1 : marque ' + !!mq(a, 'etiq', 'R1') + ' à l\'avant-projet, ' + !!mq(e, 'etiq', 'R1') + ' à l\'état des lieux');
    /* même avant-projet qu'un dossier où R1 est masquée, Ev et la bulle de m1 posées d'office, X1 sans écart */
    const t = base(); el(t, 'R1').lab = {off: true}; el(t, 'Ev').lab = null; t.anomManu[0].bulle = null;
    const ea = ecartOrdres(ordres(a), ordres(releve(t, 'avp')));
    if (ea) ko.push('avant-projet : ' + ea);
    if (st(a, 'etiq', 'Ev') !== 'office' || st(e, 'etiq', 'Ev') !== 'main' || st(a, 'bulle', 'm1') !== 'office' || st(e, 'bulle', 'm1') !== 'main')
      ko.push('statuts Ev ' + st(a, 'etiq', 'Ev') + '/' + st(e, 'etiq', 'Ev') + ', m1 ' + st(a, 'bulle', 'm1') + '/' + st(e, 'bulle', 'm1'));
    const xa = mq(a, 'tx', 'X1'), xe = mq(e, 'tx', 'X1');
    if (!xa || !pres(xa, xa.A, TOL) || !xe || !pres(xe, attendu(xe.A, {dx: 4, dy: -3}, 200))) ko.push('X1 ' + court(xa && [xa.cx - xa.A.x, xa.cy - xa.A.y]) + ' / ' + court(xe && [xe.cx - xe.A.x, xe.cy - xe.A.y]));
    const d3 = base(); d3.plans = {avp: {lab: {R1: {dx: 2, dy: 2, main: true}, B1: {dx: 0, dy: 3, ecart: true}}, bulle: {m1: {dx: 1, dy: -1, ecart: true}, 'ep-eu:De': {dx: -1, dy: 1, main: true}}}};
    const c = releve(d3, 'avp'), vus = [st(c, 'etiq', 'R1'), st(c, 'etiq', 'B1'), st(c, 'bulle', 'm1'), st(c, 'bulle', 'ep-eu:De')].join();
    if (vus !== 'main,ecart,ecart,main') ko.push('statuts propres ' + vus);
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) d. obstacles de l\'avant-projet : la boîte d\'une étiquette à sa place propre (pas à celle de e.lab) ; aucune étiquette posée d\'office dessus', () => {
    const d = base(), ko = [], r1 = el(d, 'R1');
    r1.lab = {dx: 0, dy: 3}; d.plans = {avp: {lab: {R1: {dx: 6, dy: -4, E: 100}}}};
    const idx = V.indexDoc(d), a = V.ancre(r1, idx), A2 = V.versPlan(a.x, a.y, d.rot);
    const centres = mode => V.obstaclesPlan(d, V.analyser(d, mode), 200, idx, null, mode).boites.map(b => [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]);
    const y = (C, x, yy) => C.some(c => Math.abs(c[0] - x) < 1e-9 && Math.abs(c[1] - yy) < 1e-9);
    const ca = centres('avp'), ce = centres('edl');
    if (!y(ca, A2.x + 12, A2.y - 8) || y(ca, A2.x, A2.y + 3)) ko.push('avant-projet : ' + court(ca));
    if (!y(ce, A2.x, A2.y + 3) || y(ce, A2.x + 12, A2.y - 8)) ko.push('état des lieux : ' + court(ce));
    /* A et B à 2 mm l'un de l'autre : la place d'office de B (A masquée) devient la place propre de l'étiquette de A */
    const o = [['A', 'regard', 0, 0, {etiq: 'Regard A fictif'}], ['B', 'regard', 0.4, 0, {etiq: 'Regard B fictif'}]];
    const prep = pa => { const x = doc({o}); lab(x, 'A', {off: true}); lab(x, 'B', null); Object.assign(x, {echelle: 200, rot: 0}); if (pa) x.plans = {avp: {lab: {A: pa}}}; return x; };
    const r0 = releve(prep(), 'avp'), qB = mq(r0, 'etiq', 'B'), sA = mq(r0, 'symb', 'A');
    const d2 = prep(Object.assign(vers(sA.A, [qB.cx, qB.cy], M), {E: 200, main: true})), r2 = releve(d2, 'avp'), qA2 = mq(r2, 'etiq', 'A'), qB2 = mq(r2, 'etiq', 'B');
    const recouvre = (p, q) => Math.abs(p.cx - q.cx) < (p.w + q.w) / 2 && Math.abs(p.cy - q.cy) < (p.h + q.h) / 2;
    if (!pres(qA2, {x: qB.cx, y: qB.cy})) ko.push('A pas à sa place propre : ' + court(qA2 && [qA2.cx, qA2.cy]));
    else if (!qB2 || recouvre(qA2, qB2)) ko.push('B posée sur A : ' + court(qB2 && [qB2.cx, qB2.cy]));
    if (!pres(mq(releve(d2, 'edl'), 'etiq', 'B'), {x: qB.cx, y: qB.cy})) ko.push('B a bougé à l\'état des lieux');
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) e. bulle propre {dx, dy, E: 200} sur un avant-projet au 1/500 propre : même écart sur le papier qu\'au 1/200 (sans E : même écart en mètres)', () => {
    const d = base(); d.plans = {avp: {echelle: 500, bulle: {m1: {dx: 1, dy: -1.5, E: 200}, 'ep-eu:De': {dx: 1, dy: -1.5}}}};
    const r = releve(d, 'avp'), q = mq(r, 'bulle', 'm1'), q2 = mq(r, 'bulle', 'ep-eu:De');
    const ok = q && Math.abs(q.cx - q.A.x - 5) < 1e-3 && Math.abs(q.cy - q.A.y - 7.5) < 1e-3 && q2 && Math.abs(q2.cx - q2.A.x - 2) < 1e-3 && Math.abs(q2.cy - q2.A.y - 3) < 1e-3;
    return [!!ok && texteDe(r, /chelle 1\/500\b/), court(q && [q.cx - q.A.x, q.cy - q.A.y]) + ' ; ' + court(q2 && [q2.cx - q2.A.x, q2.cy - q2.A.y])];
  });

  ctrl('(h) f. échelle propre de l\'avant-projet : 1/500 (distances et cartouche), état des lieux au 1/200 ; 0 = Auto ; valeur invalide ignorée ; depasseCadre, echellesPlans.avp et .coupeAvp suivent ; .edl inchangé ; clés exactes de m174 (autoEdl, autoAvp, avpPropre, eAutoEdl, eAutoAvp ; plus de .auto)', () => {
    const ko = [], p = v => { const x = base(); if (v !== undefined) x.plans = {avp: {echelle: v}}; return x; }, eA = V.echelleAuto(base(), 'avp');
    const dist = rel => { const w = mq(rel, 'symb', 'W'), v = mq(rel, 'symb', 'Ev'); return Math.hypot(w.A.x - v.A.x, w.A.y - v.A.y); };
    const ra = releve(p(500), 'avp'), re = releve(p(500), 'edl');
    if (Math.abs(dist(ra) - 6) > 1e-6 || !texteDe(ra, /chelle 1\/500\b/)) ko.push('avant-projet : ' + dist(ra));
    if (Math.abs(dist(re) - 15) > 1e-6 || !texteDe(re, /chelle 1\/200\b/)) ko.push('état des lieux : ' + dist(re));
    if (!texteDe(releve(p(0), 'avp'), new RegExp('chelle 1/' + eA + '\\b')) || eA === 200) ko.push('0 : Auto (1/' + eA + ') attendu');
    /* M1 de m170 : 30 est une échelle propre lisible (de 0 à 100 000) ; 200 000 reste ignorée */
    if (!texteDe(releve(p(30), 'avp'), /chelle 1\/30\b/)) ko.push('30 non lue');
    if (!texteDe(releve(p(200000), 'avp'), /chelle 1\/200\b/)) ko.push('200 000 non ignorée');
    const vus = [V.depasseCadre(p(), 'avp'), V.depasseCadre(p(500), 'avp'), V.depasseCadre(p(0), 'avp'), V.depasseCadre(p(30), 'avp'), V.depasseCadre(p(500), 'edl')];
    if (vus.join() !== 'true,false,false,true,true') ko.push('depasseCadre ' + vus.join());
    /* m174 : clés exactes ; eAutoEdl et eAutoAvp, les échelles automatiques des deux plans, même quand l'échelle est choisie */
    const e5 = V.echellesPlans(p(500)), e0 = V.echellesPlans(p(0)), eE = V.echelleAuto(p(500), 'edl');
    if (!egal(e5, {edl: 200, avp: 500, autoEdl: false, autoAvp: false, avpPropre: true, eAutoEdl: eE, eAutoAvp: eA, coupeEdl: true, coupeAvp: false})
      || !egal(e0, {edl: 200, avp: eA, autoEdl: false, autoAvp: true, avpPropre: true, eAutoEdl: eE, eAutoAvp: eA, coupeEdl: true, coupeAvp: false})) ko.push('echellesPlans ' + court([e5, e0]));
    const da = p(200); da.echelle = 0; const ea = V.echellesPlans(da), aE = V.echelleAuto(da, 'edl');
    if (!egal(ea, {edl: aE, avp: 200, autoEdl: true, autoAvp: false, avpPropre: true, eAutoEdl: aE, eAutoAvp: V.echelleAuto(da, 'avp'), coupeEdl: false, coupeAvp: true})) ko.push('echellesPlans, dossier en Auto ' + court(ea));
    const es = V.echellesPlans(sansProjet(p(500)));
    if (es.avp !== 0 || es.coupeAvp !== false || es.autoAvp !== false || es.avpPropre !== false || es.eAutoAvp !== 0) ko.push('sans projet ' + court(es));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) g. ecrirePos sur l\'état des lieux d\'un dossier à projet : gel de chaque sorte (R1 sans étiquette → auto, Ev → copie non partagée, Lb → off, X1 → auto, m1 → copie, échelle → 200 ou 0 en Auto), puis écriture ; la deuxième écriture ne recopie plus', () => {
    const ko = [], d = base(), ev0 = el(d, 'Ev').lab, b0 = d.anomManu[0].bulle;
    const w = (x, ...a) => { const r = V.ecrirePos(x, ...a); if (r !== true) ko.push('refusé : ' + court(a) + ' → ' + r); };
    w(d, 'edl', 'lab', 'R1', {dx: 1, dy: 1}); w(d, 'edl', 'lab', 'Ev', {auto: true}); w(d, 'edl', 'lab', 'Lb', {dx: 0, dy: 2, E: 200, main: true});
    w(d, 'edl', 'lab', 'X1', {dx: 1, dy: 0}); w(d, 'edl', 'bulle', 'm1', {dx: 0, dy: -2}); w(d, 'edl', 'echelle', null, 500);
    const gel = {lab: {R1: {auto: true}, Ev: {dx: 2, dy: 1.5, main: true}, Lb: {off: true}, X1: {auto: true}}, bulle: {m1: {dx: 1.2, dy: 1.6}}, echelle: 200};
    if (!egal(P2(d), gel) || P2(d).lab.Ev === ev0 || P2(d).bulle.m1 === b0) ko.push('gel ' + court(d.plans));
    const edl = () => [el(d, 'R1').lab, el(d, 'Ev').lab, el(d, 'Lb').lab, el(d, 'X1').decal, d.anomManu[0].bulle, d.echelle];
    if (!egal(edl(), [{dx: 1, dy: 1}, null, {dx: 0, dy: 2, E: 200, main: true}, {dx: 1, dy: 0}, {dx: 0, dy: -2}, 500])) ko.push('état des lieux ' + court(edl()));
    ev0.dx = 99; b0.dx = 99; if (!egal(P2(d), gel)) ko.push('copie partagée');
    w(d, 'edl', 'lab', 'R1', {dx: 5, dy: 5}); w(d, 'edl', 'lab', 'Ev', {dx: 3, dy: 3}); w(d, 'edl', 'lab', 'Lb', {off: true}); w(d, 'edl', 'lab', 'X1', {auto: true});
    w(d, 'edl', 'bulle', 'm1', {dx: 4, dy: 4}); w(d, 'edl', 'echelle', null, 250);
    if (!egal(P2(d), gel)) ko.push('deuxième écriture : ' + court(d.plans));
    if (!egal(edl(), [{dx: 5, dy: 5}, {dx: 3, dy: 3}, {off: true}, undefined, {dx: 4, dy: 4}, 250])) ko.push('deuxième écriture, état des lieux ' + court(edl()));
    const da = construit(0); w(da, 'edl', 'echelle', null, 200);
    if (P2(da).echelle !== 0 || da.echelle !== 200) ko.push('échelle en Auto : ' + court([da.plans, da.echelle]));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) g. ecrirePos sur l\'avant-projet : doc.plans seul (copie), sans gel ni état des lieux touché ; seulProjet (L7) : e.lab dans les deux modes, rien dans doc.plans ; null efface (sans rien créer)', () => {
    const ko = [], d = base(), j0 = JSON.stringify([d.el, d.anomManu, d.decisions, d.echelle]), v = {dx: 1, dy: 1, E: 200, main: true};
    const w = (...a) => V.ecrirePos(d, ...a);
    const r = [w('avp', 'lab', 'B1', v), w('avp', 'lab', 'R1', {off: true}), w('avp', 'lab', 'X1', {dx: 2, dy: 0, ecart: true}), w('avp', 'lab', 'Ev', {auto: true}),
      w('avp', 'bulle', 'm1', {dx: 3, dy: 3}), w('avp', 'bulle', 'ep-eu:De', {auto: true}), w('avp', 'echelle', null, 500)];
    if (r.some(x => x !== true)) ko.push('refus ' + r.join());
    if (JSON.stringify([d.el, d.anomManu, d.decisions, d.echelle]) !== j0) ko.push('état des lieux touché');
    if (!egal(d.plans, {avp: {lab: {B1: v, R1: {off: true}, X1: {dx: 2, dy: 0, ecart: true}, Ev: {auto: true}}, bulle: {m1: {dx: 3, dy: 3}, 'ep-eu:De': {auto: true}}, echelle: 500}}) || P2(d).lab.B1 === v)
      ko.push('doc.plans ' + court(d.plans));
    const l7 = el(d, 'L7'), sans7 = () => !('L7' in (P2(d).lab || {}));
    if (w('edl', 'lab', 'L7', {dx: 1, dy: 1}) !== true || !egal(l7.lab, {dx: 1, dy: 1}) || !sans7()) ko.push('L7 état des lieux ' + court(l7.lab));
    if (w('avp', 'lab', 'L7', {dx: 2, dy: 2, main: true}) !== true || !egal(l7.lab, {dx: 2, dy: 2, main: true}) || !sans7()) ko.push('L7 avant-projet ' + court(l7.lab));
    if (w('avp', 'lab', 'L7', {auto: true}) !== true || l7.lab !== null || w('edl', 'lab', 'L7', {off: true}) !== true || !egal(l7.lab, {off: true}) || !sans7()) ko.push('L7 auto, off ' + court(l7.lab));
    const n = [w('avp', 'lab', 'B1', null), w('avp', 'bulle', 'm1', null), w('avp', 'echelle', null, null)];
    if (n.some(x => x !== true) || 'B1' in P2(d).lab || 'm1' in P2(d).bulle || 'echelle' in P2(d)) ko.push('null ' + n.join() + ' ' + court(d.plans));
    const d2 = base(), n2 = [V.ecrirePos(d2, 'avp', 'lab', 'B1', null), V.ecrirePos(d2, 'avp', 'bulle', 'm1', null), V.ecrirePos(d2, 'avp', 'echelle', null, null)];
    if (n2.some(x => x !== true) || 'plans' in d2) ko.push('null sans entrée ' + n2.join() + ' ' + court(d2.plans));
    const d3 = base(); V.ecrirePos(d3, 'avp', 'lab', 'B1', {auto: true}); V.ecrirePos(d3, 'avp', 'lab', 'B1', null);
    if ('plans' in d3) ko.push('doc.plans vide gardé ' + court(d3.plans));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) g. ecrirePos : refus (false, dossier inchangé) : mode ou sorte inconnus, id absent, clé de bulle vide ou non chaîne, valeur invalide, null sur l\'état des lieux ou pour un seulProjet, off pour un texte ou une bulle, échelle invalide', () => {
    const d = base(); d.plans = {avp: {lab: {R1: {auto: true}}}};
    const j0 = JSON.stringify(d), ko = [];
    const cas = [['x', 'lab', 'R1', {auto: true}], [undefined, 'lab', 'R1', {auto: true}], ['avp', 'y', 'R1', {auto: true}], ['edl', 'lab', 'ZZ', {dx: 1, dy: 1}],
      ['avp', 'lab', 'ZZ', {auto: true}], ['avp', 'lab', '', {auto: true}], ['avp', 'lab', 'toString', {auto: true}],
      ['avp', 'bulle', '', {dx: 1, dy: 1}], ['edl', 'bulle', 5, {dx: 1, dy: 1}], ['avp', 'bulle', null, {auto: true}],
      ['edl', 'bulle', '__proto__', {dx: 1, dy: 1}], ['avp', 'bulle', '__proto__', {auto: true}], ['avp', 'lab', '__proto__', {auto: true}]]
      .concat(...[{dx: 'a', dy: 1}, {dx: NaN, dy: 0}, {dx: 1, dy: Infinity}, {dx: 1}, {}, 'auto', 5, [], undefined, {auto: 'oui'}, {off: 1}]
        .map(v => [['edl', 'lab', 'R1', v], ['avp', 'lab', 'R1', v], ['edl', 'lab', 'X1', v], ['edl', 'bulle', 'm1', v], ['avp', 'bulle', 'm1', v]]))
      .concat([['edl', 'lab', 'R1', null], ['edl', 'lab', 'X1', null], ['edl', 'bulle', 'm1', null], ['edl', 'echelle', null, null], ['avp', 'lab', 'L7', null], ['edl', 'lab', 'L7', null],
        ['edl', 'lab', 'X1', {off: true}], ['avp', 'lab', 'X1', {off: true}], ['edl', 'bulle', 'm1', {off: true}], ['avp', 'bulle', 'm1', {off: true}]])
      .concat(...[30, '200', NaN, Infinity, -200, 200000, {auto: true}, undefined].map(v => [['edl', 'echelle', null, v], ['avp', 'echelle', null, v]]));
    cas.forEach(c => { const r = V.ecrirePos(d, ...c); if (r !== false || JSON.stringify(d) !== j0) ko.push(court(c) + ' → ' + r); });
    if (({}).bulle !== undefined || ({}).dx !== undefined || ({}).auto !== undefined) ko.push('prototype des objets touché');
    return [!ko.length, cas.length + ' cas' + (ko.length ? ' ; ' + ko.length + ' acceptés ou dossier changé : ' + ko.slice(0, 4).join(' ; ') : '')];
  });

  ctrl('(h) g. ecrirePos sur l\'état des lieux : auto, off, écart d\'un texte, bulle manuelle et de décision (aucune décision créée pour auto), échelle ; dossier sans projet : pas de gel', () => {
    const ko = [], d = sansProjet(base());
    d.decisions['ep-eu:De'] = {st: 'retenue', obs: 'Observation fictive'};
    const w = (...a) => { const r = V.ecrirePos(d, ...a); if (r !== true) ko.push('refusé ' + court(a)); };
    w('edl', 'lab', 'Ev', {auto: true}); if (el(d, 'Ev').lab !== null) ko.push('auto');
    w('edl', 'lab', 'R1', {off: true}); if (!egal(el(d, 'R1').lab, {off: true})) ko.push('off');
    w('edl', 'lab', 'B1', {dx: 1, dy: 2, E: 200, main: true, ecart: true}); if (!egal(el(d, 'B1').lab, {dx: 1, dy: 2, E: 200, main: true, ecart: true})) ko.push('Pos');
    w('edl', 'lab', 'X1', {dx: 1, dy: 2}); if (!egal(el(d, 'X1').decal, {dx: 1, dy: 2}) || 'lab' in el(d, 'X1')) ko.push('écart du texte ' + court(el(d, 'X1')));
    w('edl', 'lab', 'X1', {auto: true}); if ('decal' in el(d, 'X1')) ko.push('auto du texte');
    w('edl', 'bulle', 'm1', {dx: 2, dy: 2, E: 200}); if (!egal(d.anomManu[0].bulle, {dx: 2, dy: 2, E: 200}) || 'm1' in d.decisions) ko.push('bulle manuelle');
    w('edl', 'bulle', 'm1', {auto: true}); if ('bulle' in d.anomManu[0]) ko.push('bulle manuelle auto');
    w('edl', 'bulle', 'ep-eu:De', {dx: -1, dy: 1}); if (!egal(d.decisions['ep-eu:De'], {st: 'retenue', obs: 'Observation fictive', bulle: {dx: -1, dy: 1}})) ko.push('bulle de décision ' + court(d.decisions));
    w('edl', 'bulle', 'ep-eu:De', {auto: true}); if (!egal(d.decisions['ep-eu:De'], {st: 'retenue', obs: 'Observation fictive'})) ko.push('bulle de décision auto');
    w('edl', 'bulle', 'cle-fictive', {dx: 1, dy: 1}); if (!egal(d.decisions['cle-fictive'], {bulle: {dx: 1, dy: 1}})) ko.push('décision créée');
    w('edl', 'bulle', 'autre-fictive', {auto: true}); if ('autre-fictive' in d.decisions) ko.push('décision créée pour auto');
    w('edl', 'echelle', null, 0); if (d.echelle !== 0) ko.push('échelle 0');
    w('edl', 'echelle', null, 250); if (d.echelle !== 250) ko.push('échelle 250');
    if ('plans' in d) ko.push('gel sans projet : ' + court(d.plans));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) g. ecrirePos : conteneurs invalides remplacés par {} (écriture et gel) ; ménage après chaque écriture acceptée, rien sur un refus', () => {
    const ko = [];
    for (const pl of ['x', 5, [], null, {avp: 'x'}, {avp: []}, {avp: {lab: 'x', bulle: 5}}, {avp: {lab: [], bulle: []}}]){
      const d = base(); d.plans = cp(pl);
      const ok = V.ecrirePos(d, 'avp', 'lab', 'B1', {auto: true}) === true && V.ecrirePos(d, 'avp', 'bulle', 'm1', {dx: 1, dy: 1}) === true;
      if (!ok || !egal(d.plans, {avp: {lab: {B1: {auto: true}}, bulle: {m1: {dx: 1, dy: 1}}}})) ko.push(court(pl) + ' : ' + court(d.plans));
      const g = base(); g.plans = cp(pl);
      if (V.ecrirePos(g, 'edl', 'lab', 'R1', {dx: 1, dy: 1}) !== true || !egal(g.plans, {avp: {lab: {R1: {auto: true}}}})) ko.push('gel, ' + court(pl) + ' : ' + court(g.plans));
    }
    const d = base(); d.plans = {avp: {lab: {ZZ: {auto: true}, R1: {auto: true}}, bulle: {zz: {auto: true}}}};
    const j = JSON.stringify(d);
    if (V.ecrirePos(d, 'avp', 'lab', 'R1', {dx: 'x'}) !== false || JSON.stringify(d) !== j) ko.push('un refus fait le ménage');
    if (V.ecrirePos(d, 'avp', 'echelle', null, 500) !== true || !egal(d.plans, {avp: {lab: {R1: {auto: true}}, bulle: {zz: {auto: true}}, echelle: 500}})) ko.push('ménage ' + court(d.plans));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) h. menagePlans : conteneurs invalides ôtés, id absents ôtés de lab (les bulles restent), conteneurs vides ôtés, clés inconnues et valeurs invalides gardées ; supprimerElement fait le ménage', () => {
    const ko = [], m = pl => { const d = base(); if (pl !== undefined) d.plans = cp(pl); V.menagePlans(d); return d; };
    ['x', 5, null, [], {}, {avp: 'x'}, {avp: []}, {avp: {}}, {avp: {lab: 'x'}}, {avp: {lab: [], bulle: 5}}, {avp: {lab: {}, bulle: {}}}, {avp: {lab: {ZZ: {auto: true}}}}]
      .forEach(pl => { const d = m(pl); if ('plans' in d) ko.push(court(pl) + ' → ' + court(d.plans)); });
    const garde = (pl, att) => { const d = m(pl); if (!egal(d.plans, att)) ko.push(court(pl) + ' → ' + court(d.plans)); };
    garde({avp: {lab: {R1: {auto: true}, ZZ: {auto: true}}, bulle: {zz: {auto: true}}}}, {avp: {lab: {R1: {auto: true}}, bulle: {zz: {auto: true}}}});
    garde({avp: {lab: {R1: 'x', B1: {dx: NaN}}, autre: 1}, v: 2}, {avp: {lab: {R1: 'x', B1: {dx: NaN}}, autre: 1}, v: 2});
    garde({avp: {}, autre: 1}, {autre: 1});
    garde({avp: {echelle: 'x', lab: {ZZ: {off: true}}}}, {avp: {echelle: 'x'}});
    if ('plans' in m()) ko.push('doc.plans créé');
    const s = base(); s.plans = {avp: {lab: {R1: {auto: true}, B1: {off: true}, W: {auto: true}}, bulle: {m1: {dx: 1, dy: 1}}}};
    V.ops.supprimerElement(s, 'R1'); V.ops.supprimerElement(s, 'W');
    if (!egal(s.plans, {avp: {lab: {B1: {off: true}}, bulle: {m1: {dx: 1, dy: 1}}}})) ko.push('supprimerElement ' + court(s.plans));
    const s2 = base(); s2.plans = {avp: {lab: {R1: {auto: true}}}}; V.ops.supprimerElement(s2, 'R1');
    if ('plans' in s2) ko.push('supprimerElement, dernière entrée ' + court(s2.plans));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) h. reporterProjet : au statut « Projet », la valeur propre passe dans e.lab (auto → null, off, Pos copiée, invalide ignorée), puis l\'entrée est ôtée ; hors du statut « Projet », rien ne change', () => {
    const ko = [], labs = d => P2(d).lab || {};
    const r = (id, v) => { const d = base(), e = el(d, id); e.lab = {dx: 9, dy: 9}; d.plans = {avp: {lab: {[id]: v}, bulle: {m1: {auto: true}}}}; V.reporterProjet(d, e); return {d, e}; };
    let t = r('L7', {auto: true}); if (t.e.lab !== null || 'L7' in labs(t.d) || !egal(t.d.plans, {avp: {bulle: {m1: {auto: true}}}})) ko.push('auto ' + court([t.e.lab, t.d.plans]));
    t = r('L7', {off: true}); if (!egal(t.e.lab, {off: true}) || 'L7' in labs(t.d)) ko.push('off ' + court(t.e.lab));
    const v = {dx: 1, dy: 2, E: 200, main: true}; t = r('L7', v);
    if (!egal(t.e.lab, v) || t.e.lab === v || 'L7' in labs(t.d)) ko.push('Pos ' + court(t.e.lab));
    t = r('L7', {dx: 'x'}); if (!egal(t.e.lab, {dx: 9, dy: 9}) || 'L7' in labs(t.d)) ko.push('invalide ' + court([t.e.lab, t.d.plans]));
    t = r('R1', v); if (!egal(t.e.lab, {dx: 9, dy: 9}) || !egal(labs(t.d).R1, v)) ko.push('hors du statut « Projet » ' + court([t.e.lab, t.d.plans]));
    const u = base(), l7 = el(u, 'L7'); l7.lab = {dx: 9, dy: 9}; V.reporterProjet(u, l7);
    if (!egal(l7.lab, {dx: 9, dy: 9}) || 'plans' in u) ko.push('sans entrée ' + court([l7.lab, u.plans]));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) h. tournerPlans : e.decal et les Pos main, ecart ou de texte tournent (1e-9) ; Pos d\'office d\'un tracé → auto à chaque appel ; symbole, auto, off, invalides et id absents inchangés ; bulles propres tournées ; sans rotation, seules les Pos d\'office des tracés changent', () => {
    const ko = [], r0 = 0.5, r1 = 0.5 + Math.PI / 12;
    const tourne = v => { const w = V.depuisPlan(v.dx, v.dy, r0), q = V.versPlan(w.x, w.y, r1); return Object.assign({}, v, {dx: q.x, dy: q.y}); };
    const prep = () => { const d = base(); el(d, 'X1').decal = {dx: 1, dy: 2, E: 100};
      d.plans = {avp: {lab: {R1: {dx: 1, dy: 1, main: true}, B1: {dx: 2, dy: 0, ecart: true}, De: {dx: 1, dy: 0, E: 200}, L3: {dx: 0, dy: 1, E: 200}, C1: {dx: 1, dy: 1, main: true},
        X1: {dx: -1, dy: 1}, Ev: {auto: true}, Rp: {off: true}, Fs: {dx: 'x'}, ZZ: {dx: 1, dy: 1, main: true}},
        bulle: {m1: {dx: 1, dy: 2}, 'ep-eu:De': {auto: true}, k3: {dx: NaN, dy: 1}}, echelle: 500}};
      return d; };
    const d = prep(), a = cp(d.plans.avp);
    V.tournerPlans(d, r0, r1, V.indexDoc(d));
    const att = {lab: {R1: tourne(a.lab.R1), B1: tourne(a.lab.B1), De: a.lab.De, L3: {auto: true}, C1: tourne(a.lab.C1), X1: tourne(a.lab.X1), Ev: a.lab.Ev, Rp: a.lab.Rp, Fs: a.lab.Fs, ZZ: a.lab.ZZ},
      bulle: {m1: tourne(a.bulle.m1), 'ep-eu:De': {auto: true}, k3: a.bulle.k3}, echelle: 500};
    Object.keys(att.lab).forEach(k => { if (!egal(P2(d).lab[k], att.lab[k])) ko.push(k + ' ' + court(P2(d).lab[k]) + ' au lieu de ' + court(att.lab[k])); });
    if (!egal(P2(d).bulle, att.bulle) || P2(d).echelle !== 500) ko.push('bulles ' + court(P2(d).bulle));
    if (!egal(el(d, 'X1').decal, tourne({dx: 1, dy: 2, E: 100}))) ko.push('e.decal ' + court(el(d, 'X1').decal));
    const s = prep(), s0 = cp(s.plans); V.tournerPlans(s, r0, r0, V.indexDoc(s)); s0.avp.lab.L3 = {auto: true};
    if (!egal(s.plans, s0) || !egal(el(s, 'X1').decal, {dx: 1, dy: 2, E: 100})) ko.push('sans rotation ' + court(s.plans.avp.lab));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) h. reposerPropre : une valeur propre autre que off et auto devient auto (main comprise) ; aucune entrée créée', () => {
    const d = base(); d.plans = {avp: {lab: {R1: {dx: 1, dy: 1, main: true}, B1: {off: true}, De: {auto: true}, Ev: {dx: 2, dy: 2}}}};
    ['R1', 'B1', 'De', 'Ev', 'W'].forEach(id => V.reposerPropre(d, id));
    return [egal(d.plans, {avp: {lab: {R1: {auto: true}, B1: {off: true}, De: {auto: true}, Ev: {auto: true}}}}), court(d.plans)];
  });

  ctrl('(h) i. DXF d\'un texte décalé : point d\'insertion décalé de depuisPlan(decalLab(decal, Ech), rot), aux unités et à l\'origine près', () => {
    const d = base(); Object.assign(d, {u: 2, origine: {x: 100, y: 50}}); el(d, 'X1').decal = {dx: 3, dy: -2, E: 100};
    const ins = x => { const t = RD.dxf(x).ents.find(q => q.type === 'TEXT' && q.c['1'] === 'Jardin fictif'); return t && t.a; };
    const s = copie(d); delete el(s, 'X1').decal;
    const p1 = ins(d), p0 = ins(s), dl = V.decalLab(el(d, 'X1').decal, 200), w = V.depuisPlan(dl.dx, dl.dy, d.rot);
    const ok = p1 && p0 && Math.abs(p0.x - 100.5) < 1e-4 && Math.abs(p0.y - 55) < 1e-4 && Math.abs(p1.x - p0.x - w.x / 2) < 1e-4 && Math.abs(p1.y - p0.y - w.y / 2) < 1e-4;
    return [!!ok, court([p1, p0, w])];
  });

  ctrl('(h) i. garde (passe aussi avant m169) : exportJson garde doc.plans et e.decal (copies profondes) ; le DXF ne lit ni doc.plans ni un e.decal invalide', () => {
    const ko = [], d = base();
    d.plans = {avp: {lab: {R1: {dx: 1, dy: 1, main: true}}, bulle: {m1: {auto: true}}, echelle: 500}}; el(d, 'X1').decal = {dx: 3, dy: -2, E: 100};
    const j = V.exportJson(d), jx = j.el.find(e => e.id === 'X1');
    if (!egal(j.plans, d.plans) || j.plans === d.plans || j.plans.avp.lab.R1 === d.plans.avp.lab.R1 || !egal(jx.decal, el(d, 'X1').decal) || jx.decal === el(d, 'X1').decal) ko.push('exportJson ' + court(j.plans));
    const t = base(), ref = Buffer.from(V.ecrireDxf(copie(t))).toString('latin1');
    const p = copie(t); p.plans = {avp: {lab: {R1: {dx: 1, dy: 1, main: true}, X1: {dx: 2, dy: 2}}, bulle: {m1: {dx: 3, dy: 3}}, echelle: 500}};
    const q = cp(t); el(q, 'X1').decal = {dx: NaN, dy: 1};
    [p, q].forEach((x, i) => { if (Buffer.from(V.ecrireDxf(cp(x))).toString('latin1') !== ref) ko.push(['doc.plans', 'e.decal invalide'][i] + ' change le DXF'); });
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(h) j. dansCadrePage : idempotente à 1e-6 sur toute la page (grille d\'un mm ; boîtes de 4 × 2, 30 × 6, 60 × 12 mm et bulle) ; même résultat que le dansCadre de pdfPlan pour une étiquette placée à la main sur la rose du nord', () => {
    /* cadre et zones réservées de pdfPlan au 1/200 (zonesReservees ; barreEchelle : 5 m, soit 25 mm) */
    const F = {x: 7, y: 7, w: 205, h: 192}, Lp = 25, ko = [];
    const reserve = [[F.x + F.w - 22, F.y + 1, F.x + F.w, F.y + 23], [F.x + 4, F.y + F.h - 14, F.x + Lp + 38, F.y + F.h - 4]];
    let n = 0, nk = 0;
    for (const [w, h] of [[4, 2], [30, 6], [60, 12], [2 * 2.1 + .6, 2 * 2.1 + .6]]){
      for (let x = 0; x <= 297; x++) for (let y = 0; y <= 210; y++){
        const q = V.dansCadrePage(F, reserve, x, y, w, h), q2 = V.dansCadrePage(F, reserve, q.x, q.y, w, h); n++;
        if (!(Math.abs(q2.x - q.x) <= 1e-6 && Math.abs(q2.y - q.y) <= 1e-6)){ nk++; if (ko.length < 3) ko.push('non idempotente en ' + x + ', ' + y + ' (boîte ' + w + ' × ' + h + ') : ' + court([q.x, q.y]) + ' puis ' + court([q2.x, q2.y])); }
      }
    }
    if (nk) ko.push(nk + ' points non idempotents');
    const p = plan([['Hn', 'regard', 15, 10, {etiq: 'Regard N fictif'}], ['Hs', 'regard', -15, -10]], x => lab(x, 'Hn', {dx: 3.1, dy: 7, main: true}));
    const m = p.rel.marques[p.i('etiq', 'Hn')];
    if (!m) ko.push('pas de marque pour Hn');
    else {
      const c0 = {x: m.A.x + 3.1 / M, y: m.A.y - 7 / M}, c = V.dansCadrePage(F, reserve, c0.x, c0.y, m.w, m.h), z = reserve[0];
      const surRose = c0.x + m.w / 2 > z[0] && c0.x - m.w / 2 < z[2] && c0.y + m.h / 2 > z[1] && c0.y - m.h / 2 < z[3];
      if (!surRose || Math.abs(c.x - m.cx) > 1e-9 || Math.abs(c.y - m.cy) > 1e-9 || Math.hypot(c.x - c0.x, c.y - c0.y) < .5) ko.push('rose : ' + court([c0, c, [m.cx, m.cy]]));
    }
    return [!ko.length, n + ' points' + (ko.length ? ' ; ' + ko.join(' ; ') : '')];
  });

  /* ---------- (i) P2, déplacer (m170 ; A11, A12, A15 et A23 de la conception de l'aperçu ; M1 et M4 de la relecture de m169) ----------
     Au lâcher, placeLachee rend la place de la marque, ramenée dans le cadre et hors des zones réservées (dansCadrePage, comme pdfPlan), et la
     position à écrire {dx, dy, E, main: true} ; ecrirePos l'écrit sur le plan montré. M1 : une échelle propre se lit de 0 à 100 000
     (echelleOk). M4 : une position propre se lit sous une forme stricte (lirePropre). rejouerPage : sauf (tout sauf une marque) et seul. */
  /* cadre de dessin de pdfPlan (cadrePlan) et zones réservées à l'échelle Ech (zonesReservees ; barreEchelle) */
  const Fp = {x: 7, y: 7, w: 205, h: 192};
  const barreMm = Ech => { const m = Ech / 1000; let L = 1; [1, 2, 5, 10, 20, 50, 100].forEach(v => { if (v / m <= 45) L = v; }); return L / m; };
  const reserveDe = Ech => [[Fp.x + Fp.w - 22, Fp.y + 1, Fp.x + Fp.w, Fp.y + 23], [Fp.x + 4, Fp.y + Fp.h - 14, Fp.x + barreMm(Ech) + 38, Fp.y + Fp.h - 4]];
  const tailleDe = q => q.k === 'bulle' ? {w: 2 * q.r + 0.6, h: 2 * q.r + 0.6} : {w: q.w, h: q.h};
  /* boîte w × h centrée en r : dans le cadre (1 mm de marge) et hors des zones réservées */
  const boiteOk = (r, t, Ech) => r.x - t.w / 2 >= Fp.x + 1 - 1e-6 && r.x + t.w / 2 <= Fp.x + Fp.w - 1 + 1e-6 && r.y - t.h / 2 >= Fp.y + 1 - 1e-6 && r.y + t.h / 2 <= Fp.y + Fp.h - 1 + 1e-6
    && reserveDe(Ech).every(z => r.x + t.w / 2 <= z[0] + 1e-6 || r.x - t.w / 2 >= z[2] - 1e-6 || r.y + t.h / 2 <= z[1] + 1e-6 || r.y - t.h / 2 >= z[3] - 1e-6);
  const dansFp = A => A.x >= Fp.x && A.x <= Fp.x + Fp.w && A.y >= Fp.y && A.y <= Fp.y + Fp.h;
  /* lâchers : centre voulu de la marque sur la page (mm) */
  const cX = Fp.x + Fp.w / 2, cY = Fp.y + Fp.h / 2;
  const LACHERS = [['au milieu', cX, cY], ['à 0,5 mm du bord gauche', Fp.x + 0.5, cY], ['à 0,5 mm du bord droit', Fp.x + Fp.w - 0.5, cY],
    ['à 0,5 mm du bord haut', cX, Fp.y + 0.5], ['à 0,5 mm du bord bas', cX, Fp.y + Fp.h - 0.5], ['au-delà du bord gauche', -20, cY],
    ['au-delà du bord droit', 330, cY], ['au-delà du bord haut', cX, -30], ['au-delà du bord bas', cX, 250],
    ['sur la rose du nord', Fp.x + Fp.w - 11, Fp.y + 12], ['sur l\'échelle graphique', Fp.x + 25, Fp.y + Fp.h - 9]];
  /* sortes : nom, genre de la marque, id (ou clé de la bulle), sorte d'écriture, plans où elle est */
  const SORTES = [['étiquette de symbole (R1)', 'etiq', 'R1', 'lab', ['edl', 'avp']], ['étiquette de tracé (L3)', 'etiq', 'L3', 'lab', ['edl', 'avp']],
    ['collecteur dont l\'ancre est hors du cadre (C1)', 'etiq', 'C1', 'lab', ['edl', 'avp']], ['étiquette commune, par son porteur (W)', 'etiq', 'W', 'lab', ['edl', 'avp']],
    ['texte (X1)', 'tx', 'X1', 'lab', ['edl', 'avp']], ['bulle (m1)', 'bulle', 'm1', 'bulle', ['edl', 'avp']], ['élément « Projet » (L7)', 'etiq', 'L7', 'lab', ['avp']]];
  /* croquis de base, avec une étiquette commune (Ev réuni à W) et une étiquette sur le tracé projeté L7 ; dossier à projet */
  const baseI = () => { const d = base(); el(d, 'Ev').p.etiqAvec = 'W'; el(d, 'L7').p.etiq = 'Tuyau projet fictif'; return d; };

  ctrl('(i) a. placeLachee et ecrirePos : chaque sorte (symbole, tracé, collecteur dont l\'ancre est hors du cadre, étiquette commune par son porteur, texte, bulle, élément « Projet ») lâchée au milieu, à 0,5 mm de chaque bord, au-delà de chacun, sur la rose du nord ou sur l\'échelle graphique s\'imprime à la place rendue (1e-3 mm), sur l\'état des lieux et sur l\'avant-projet d\'un dossier à projet ; boîte dans le cadre, hors des zones réservées ; position {dx, dy, E, main: true}', () => {
    const ko = [], vrai = (c, quoi) => { if (!c && ko.length < 8) ko.push(quoi); };
    let n = 0;
    vrai(egal(V.cadrePlan(), Fp), 'cadrePlan ' + court(V.cadrePlan()));
    for (const mode of ['edl', 'avp']){
      for (const [nomL, X, Y] of LACHERS){
        const d = baseI(), r0 = releve(d, mode), Ech = V.echellePlan(d, mode), m = Ech / 1000, att = [];
        vrai(!mq(r0, 'etiq', 'Ev'), mode + ' : Ev garde son étiquette (pas d\'étiquette commune)');
        for (const [nomS, k, id, sorte, modes] of SORTES){
          if (modes.indexOf(mode) < 0) continue;
          const q = mq(r0, k, id), nom = mode + ', ' + nomS + ', ' + nomL;
          if (!q){ vrai(false, nom + ' : pas de marque'); continue; }
          if (id === 'C1') vrai(!dansFp(q.A), mode + ' : l\'ancre de C1 est dans le cadre');
          const r = V.placeLachee(q, X, Y, Ech), t = tailleDe(q);
          vrai(boiteOk(r, t, Ech), nom + ' : boîte ' + court([r.x, r.y, t.w, t.h]));
          vrai(Object.keys(r.v).sort().join() === 'E,dx,dy,main' && r.v.E === Ech && r.v.main === true && Math.abs(r.v.dx - (r.x - q.A.x) * m) <= 1e-9
            && Math.abs(r.v.dy - (q.A.y - r.y) * m) <= 1e-9, nom + ' : position ' + court(r.v));
          vrai(V.ecrirePos(d, mode, sorte, id, r.v) === true, nom + ' : écriture refusée');
          att.push([nom, k, id, r]);
        }
        const r1 = releve(d, mode);
        att.forEach(([nom, k, id, r]) => { n++; const q = mq(r1, k, id); vrai(pres(q, r), nom + ' : imprimée en ' + court(q && [q.cx, q.cy]) + ' au lieu de ' + court([r.x, r.y])); });
        vrai(!(P2(d).lab && 'L7' in P2(d).lab), mode + ', ' + nomL + ' : L7 dans doc.plans');
      }
    }
    return [!ko.length && n === 2 * LACHERS.length * SORTES.length - LACHERS.length, n + ' lâchers' + (ko.length ? ' ; ' + ko.join(' ; ') : '')];
  });

  ctrl('(i) b. plans indépendants : un lâcher sur l\'avant-projet laisse les ordres de l\'état des lieux identiques ; un lâcher sur l\'état des lieux laisse les marques de l\'avant-projet à leur place (1e-9 : gel) ; sans projet, aucun doc.plans', () => {
    const ko = [], lacher = (d, mode) => { const rel = releve(d, mode), Ech = V.echellePlan(d, mode); let n = 0;
      SORTES.forEach(([nomS, k, id, sorte, modes]) => { const q = mq(rel, k, id); if (modes.indexOf(mode) < 0 || !q) return;
        if (V.ecrirePos(d, mode, sorte, id, V.placeLachee(q, q.cx + 12, q.cy - 9, Ech).v)) n++; else ko.push(mode + ', ' + nomS + ' : écriture refusée'); });
      return n; };
    const cleM = q => q.k + ':' + (q.k === 'bulle' ? q.cle : q.id);
    const d = baseI(), e0 = ordres(releve(d, 'edl')), na = lacher(d, 'avp'), dif = ecartOrdres(ordres(releve(d, 'edl')), e0);
    if (na !== SORTES.length || dif) ko.push('lâcher sur l\'avant-projet (' + na + ') : état des lieux changé : ' + dif);
    const g = baseI(), a0 = releve(g, 'avp').marques.filter(q => /^(etiq|tx|bulle)$/.test(q.k)), ne = lacher(g, 'edl');
    const a1 = new Map(releve(g, 'avp').marques.filter(q => /^(etiq|tx|bulle)$/.test(q.k)).map(q => [cleM(q), q]));
    a0.forEach(q => { const r = a1.get(cleM(q)); if (!r || Math.abs(r.cx - q.cx) > 1e-9 || Math.abs(r.cy - q.cy) > 1e-9) ko.push('avant-projet, ' + cleM(q) + ' : ' + court(r && [r.cx, r.cy]) + ' au lieu de ' + court([q.cx, q.cy])); });
    if (ne !== SORTES.length - 1 || a1.size !== a0.length) ko.push('lâcher sur l\'état des lieux : ' + ne + ' écrits, ' + a1.size + ' marques au lieu de ' + a0.length);
    const s = sansProjet(baseI()), ns = lacher(s, 'edl');
    if (ns !== SORTES.length - 1 || 'plans' in s) ko.push('sans projet : ' + ns + ' écrits, doc.plans ' + court(s.plans));
    return [!ko.length, a0.length + ' marques de l\'avant-projet' + (ko.length ? ' ; ' + ko.slice(0, 6).join(' ; ') : '')];
  });

  ctrl('(i) c. idempotence : placeLachee rend sa place quand on y lâche (1e-6) ; un second lâcher au même point ne change pas le dossier (JSON)', () => {
    const ko = [];
    let n = 0;
    for (const mode of ['edl', 'avp']) for (const [nomL, X, Y] of LACHERS){
      const d = baseI(), r0 = releve(d, mode), Ech = V.echellePlan(d, mode), faits = [];
      SORTES.forEach(([nomS, k, id, sorte, modes]) => {
        const q = mq(r0, k, id); if (modes.indexOf(mode) < 0 || !q) return;
        const r = V.placeLachee(q, X, Y, Ech), r2 = V.placeLachee(q, r.x, r.y, Ech); n++;
        if (Math.abs(r2.x - r.x) > 1e-6 || Math.abs(r2.y - r.y) > 1e-6) ko.push(mode + ', ' + nomS + ', ' + nomL + ' : ' + court([r.x, r.y]) + ' puis ' + court([r2.x, r2.y]));
        V.ecrirePos(d, mode, sorte, id, r.v); faits.push([nomS, k, id, sorte]);
      });
      const s1 = JSON.stringify(d), r1 = releve(d, mode);
      faits.forEach(([nomS, k, id, sorte]) => { const q = mq(r1, k, id); if (q) V.ecrirePos(d, mode, sorte, id, V.placeLachee(q, X, Y, Ech).v); });
      if (JSON.stringify(d) !== s1) ko.push(mode + ', ' + nomL + ' : le second lâcher change le dossier');
    }
    return [!ko.length && n > 0, n + ' places' + (ko.length ? ' ; ' + ko.slice(0, 6).join(' ; ') : '')];
  });

  ctrl('(i) d. échelle : une étiquette et une bulle lâchées au 1/200, imprimées au 1/500, gardent leur écart sur le papier (1e-3 mm)', () => {
    const d = sansProjet(baseI()), r0 = releve(d, 'edl'), ko = [], ec = {}, vus = [];
    [['etiq', 'R1', 'lab'], ['bulle', 'm1', 'bulle']].forEach(([k, id, sorte]) => {
      const q = mq(r0, k, id), r = V.placeLachee(q, q.A.x + 9, q.A.y - 7, 200);
      ec[id] = [r.x - q.A.x, r.y - q.A.y]; if (!V.ecrirePos(d, 'edl', sorte, id, r.v)) ko.push(id + ' : écriture refusée');
    });
    d.echelle = 500;
    const r1 = releve(d, 'edl');
    [['etiq', 'R1'], ['bulle', 'm1']].forEach(([k, id]) => {
      const q = mq(r1, k, id), e = q ? [q.cx - q.A.x, q.cy - q.A.y] : null; vus.push(id + ' ' + court(e && e.map(v => +v.toFixed(4))));
      if (!e || Math.abs(e[0] - ec[id][0]) > 1e-3 || Math.abs(e[1] - ec[id][1]) > 1e-3) ko.push(id + ' : écart ' + court(e) + ' au lieu de ' + court(ec[id]));
    });
    return [!ko.length && texteDe(r1, /chelle 1\/500\b/), vus.join(', ') + (ko.length ? ' ; ' + ko.join(' ; ') : '')];
  });

  ctrl('(i) e. M1 de m170 : echelleOk (vrai de 0 à 100 000) ; dossier au 1/30 sans échelle propre, échelle de l\'état des lieux écrite au 1/200 : l\'avant-projet gelé reste au 1/30 ; une échelle propre lisible n\'est pas regelée ; une échelle propre illisible fait suivre le dossier ; gel d\'une échelle du dossier illisible : Auto', () => {
    const ko = [], vrai = (c, quoi) => { if (!c) ko.push(quoi); };
    [[0, true], [30, true], [200, true], [100000, true], [-1, false], [100001, false], [NaN, false], [Infinity, false], ['200', false], [null, false], [undefined, false]]
      .forEach(([v, a]) => vrai(V.echelleOk(v) === a, 'echelleOk(' + String(v) + ')'));
    const d = baseI(); d.echelle = 30; delete d.plans;
    vrai(V.ecrirePos(d, 'edl', 'echelle', null, 200) === true, 'écriture refusée');
    vrai(V.echellePlan(d, 'avp') === 30 && P2(d).echelle === 30 && V.echellePlan(d, 'edl') === 200 && texteDe(releve(d, 'avp'), /chelle 1\/30\b/),
      'gel : avant-projet 1/' + V.echellePlan(d, 'avp') + ', propre ' + P2(d).echelle + ', état des lieux 1/' + V.echellePlan(d, 'edl'));
    const g = baseI(); g.echelle = 250; g.plans = {avp: {echelle: 30}};
    vrai(V.ecrirePos(g, 'edl', 'echelle', null, 200) === true && P2(g).echelle === 30 && V.echellePlan(g, 'avp') === 30, 'propre 30 regelée : ' + P2(g).echelle);
    ['200', -5, NaN, 100001, null, {}].forEach(v => { const x = baseI(); x.echelle = 250; x.plans = {avp: {echelle: v}}; vrai(V.echellePlan(x, 'avp') === 250, 'propre ' + String(JSON.stringify(v)) + ' : 1/' + V.echellePlan(x, 'avp')); });
    const z = baseI(); z.echelle = 200000; delete z.plans;
    vrai(V.ecrirePos(z, 'edl', 'echelle', null, 200) === true && P2(z).echelle === 0, 'dossier au 1/200 000 : propre ' + P2(z).echelle);
    return [!ko.length, ko.slice(0, 6).join(' ; ')];
  });

  ctrl('(i) f. M4 de m170 : lirePropre et propreAvp (forme stricte, copie neuve) ; off propre d\'un texte ou d\'une bulle : l\'état des lieux ; ecrirePos écrit la forme propre (off refusé pour un texte ou une bulle) ; gel sous la même forme, l\'avant-projet gelé imprimé où il l\'était (1e-9) ; l\'état des lieux lit e.lab tel quel', () => {
    const ko = [], vrai = (c, quoi) => { if (!c) ko.push(quoi); }, js = v => String(JSON.stringify(v));
    const cas = [[{auto: true, dx: 1, dy: 2}, {auto: true}], [{off: true, dx: 1, dy: 2}, {off: true}], [{off: 1}, undefined],
      [{dx: 1, dy: 2, E: 200, main: 1, ecart: 'oui', z: 9}, {dx: 1, dy: 2, E: 200}], [{dx: 1, dy: 2, E: '200', main: true, ecart: true}, {dx: 1, dy: 2, main: true, ecart: true}],
      [{dx: 1, dy: 2, E: NaN}, {dx: 1, dy: 2}], [{auto: 1, dx: 1, dy: 2}, {dx: 1, dy: 2}], [null, undefined], ['x', undefined], [[1, 2], undefined], [{dx: 1}, undefined]];
    cas.forEach(([v, att]) => { const r = V.lirePropre(v); vrai(att === undefined ? r === undefined : egal(r, att) && r !== v, 'lirePropre(' + js(v) + ') : ' + js(r)); });
    const d = baseI();
    cas.forEach(([v, att]) => { d.plans = {avp: {lab: {R1: v}, bulle: {m1: v}}}; const a = V.propreAvp(d, 'lab', 'R1'), b = V.propreAvp(d, 'bulle', 'm1');
      vrai(att === undefined ? a === undefined && b === undefined : egal(a, att) && egal(b, att) && a !== v, 'propreAvp(' + js(v) + ') : ' + js([a, b])); });
    /* off propre d'un texte ou d'une bulle : comme absent (e.decal, a.bulle, lus tels quels) ; imprimés comme sans valeur propre */
    const x1 = el(d, 'X1'), an = {cle: 'm1', bulle: {dx: 1.2, dy: 1.6}};
    x1.decal = {dx: 1, dy: -1}; d.plans = {avp: {lab: {X1: {off: true}}, bulle: {m1: {off: true}}}};
    vrai(V.decalPlan(d, x1, 'avp') === x1.decal && V.bullePlan(d, an, 'avp') === an.bulle, 'off propre : ' + js([V.decalPlan(d, x1, 'avp'), V.bullePlan(d, an, 'avp')]));
    const d0 = copie(d); delete d0.plans;
    const ra = releve(d, 'avp'), r0 = releve(d0, 'avp');
    [['tx', 'X1'], ['bulle', 'm1']].forEach(([k, id]) => { const q = mq(ra, k, id), q0 = mq(r0, k, id);
      vrai(!!q && !!q0 && Math.abs(q.cx - q0.cx) <= 1e-9 && Math.abs(q.cy - q0.cy) <= 1e-9, 'off propre de ' + id + ' imprimé en ' + court(q && [q.cx, q.cy]) + ' au lieu de ' + court(q0 && [q0.cx, q0.cy])); });
    /* ecrirePos : la forme propre, sur les deux plans */
    const w = baseI(); delete w.plans;
    vrai(V.ecrirePos(w, 'avp', 'lab', 'R1', {dx: 1, dy: 2, E: 200, main: 1, ecart: 'oui', z: 9}) && egal(P2(w).lab.R1, {dx: 1, dy: 2, E: 200}), 'avant-projet : ' + js(P2(w).lab));
    vrai(V.ecrirePos(w, 'avp', 'lab', 'R1', {off: true, dx: 1, dy: 2}) && egal(P2(w).lab.R1, {off: true}), 'off : ' + js(P2(w).lab));
    vrai(V.ecrirePos(w, 'avp', 'lab', 'R1', {auto: true, dx: 1, dy: 2}) && egal(P2(w).lab.R1, {auto: true}), 'auto : ' + js(P2(w).lab));
    vrai(V.ecrirePos(w, 'avp', 'bulle', 'm1', {dx: 1, dy: 2, main: true, ecart: 1, q: 3}) && egal(P2(w).bulle.m1, {dx: 1, dy: 2, main: true}), 'bulle : ' + js(P2(w).bulle));
    vrai(V.ecrirePos(w, 'edl', 'lab', 'B1', {dx: 3, dy: 4, main: true, ecart: 1, q: 3}) && egal(el(w, 'B1').lab, {dx: 3, dy: 4, main: true}), 'état des lieux : ' + js(el(w, 'B1').lab));
    vrai(V.ecrirePos(w, 'edl', 'lab', 'X1', {dx: 3, dy: 4, E: 200, q: 3}) && egal(el(w, 'X1').decal, {dx: 3, dy: 4, E: 200}), 'écart du texte : ' + js(el(w, 'X1').decal));
    const s0 = JSON.stringify(w);
    vrai([['avp', 'lab', 'X1', {off: true}], ['avp', 'bulle', 'm1', {off: true}], ['edl', 'lab', 'X1', {off: true}], ['edl', 'bulle', 'm1', {off: true}], ['avp', 'lab', 'R1', {off: 1}],
      ['avp', 'lab', 'R1', {dx: 1}], ['edl', 'lab', 'R1', [1, 2]]].every(([mo, so, cl, v]) => V.ecrirePos(w, mo, so, cl, v) === false) && JSON.stringify(w) === s0, 'refus : dossier changé');
    /* gel : la forme de l'état des lieux (main et ecart par leur vérité) ; l'avant-projet gelé s'imprime où il s'imprimait */
    const g = baseI(); delete g.plans;
    el(g, 'R1').lab = {dx: 1, dy: 2, main: 1, ecart: 0, q: 3}; el(g, 'B1').lab = {off: 1, dx: 1, dy: 2}; el(g, 'X1').decal = {dx: 1, dy: 1, z: 3};
    g.anomManu[0].bulle = {dx: 1.2, dy: 1.6, E: 200, main: 'oui'};
    const av = releve(g, 'avp'), ae = releve(g, 'edl');
    vrai(st(ae, 'etiq', 'R1') === 'main' && !mq(ae, 'etiq', 'B1'), 'état des lieux : R1 ' + st(ae, 'etiq', 'R1') + ', B1 ' + (mq(ae, 'etiq', 'B1') ? 'imprimée' : 'masquée'));
    [['lab', 'R1'], ['lab', 'B1'], ['lab', 'X1'], ['bulle', 'm1']].forEach(([so, cl]) => vrai(V.ecrirePos(g, 'edl', so, cl, {dx: 5, dy: 5}), 'gel de ' + cl + ' : écriture refusée'));
    vrai(egal(P2(g).lab, {R1: {dx: 1, dy: 2, main: true}, B1: {off: true}, X1: {dx: 1, dy: 1}}) && egal(P2(g).bulle, {m1: {dx: 1.2, dy: 1.6, E: 200, main: true}}), 'gel : ' + js(P2(g)));
    const ap = releve(g, 'avp');
    [['etiq', 'R1'], ['tx', 'X1'], ['bulle', 'm1']].forEach(([k, id]) => { const q = mq(ap, k, id), q0 = mq(av, k, id);
      vrai(!!q && !!q0 && Math.abs(q.cx - q0.cx) <= 1e-9 && Math.abs(q.cy - q0.cy) <= 1e-9 && q.statut === q0.statut, 'avant-projet gelé, ' + id + ' : ' + court(q && [q.cx, q.cy, q.statut]) + ' au lieu de ' + court(q0 && [q0.cx, q0.cy, q0.statut])); });
    vrai(!mq(ap, 'etiq', 'B1'), 'avant-projet gelé : B1 imprimée');
    /* off propre d'un texte et d'une bulle (fichier mal formé) : compté pour absent au gel aussi (M2 de la relecture de m170) ; la première
       écriture sur l'état des lieux le remplace par ce que l'avant-projet montrait (e.decal, a.bulle), qui ne bouge pas */
    const h = baseI(); h.plans = {avp: {lab: {X1: {off: true}}, bulle: {m1: {off: true}}}}; el(h, 'X1').decal = {dx: 1, dy: -1};
    const hv = releve(h, 'avp');
    vrai(V.ecrirePos(h, 'edl', 'lab', 'X1', {dx: 5, dy: -4, E: 200, main: true}) && V.ecrirePos(h, 'edl', 'bulle', 'm1', {dx: 5, dy: -4, E: 200, main: true}), 'off propre, gel : écriture refusée');
    vrai(egal(P2(h).lab, {X1: {dx: 1, dy: -1}}) && egal(P2(h).bulle, {m1: {dx: 1.2, dy: 1.6}}), 'off propre, gel : ' + js(P2(h)));
    const hp = releve(h, 'avp');
    [['tx', 'X1'], ['bulle', 'm1']].forEach(([k, id]) => { const q = mq(hp, k, id), q0 = mq(hv, k, id);
      vrai(!!q && !!q0 && Math.abs(q.cx - q0.cx) <= 1e-9 && Math.abs(q.cy - q0.cy) <= 1e-9, 'off propre de ' + id + ', gel : avant-projet en ' + court(q && [q.cx, q.cy]) + ' au lieu de ' + court(q0 && [q0.cx, q0.cy])); });
    return [!ko.length, ko.slice(0, 6).join(' ; ')];
  });

  ctrl('(i) f. M4 de m170, suite (relecture de m170) : reporterProjet et tournerPlans lisent la valeur propre sous sa forme stricte (main: 1 et ecart: \'oui\' ne comptent pas) ; reporterProjet l\'écrit sous cette forme dans e.lab, que l\'avant-projet imprime comme avant le statut « Projet »', () => {
    const ko = [], vrai = (c, quoi) => { if (!c) ko.push(quoi); }, js = v => String(JSON.stringify(v));
    /* reporterProjet : L3 passé au statut « Projet » ; sa valeur propre mal formée devient e.lab sous la forme stricte, sans champ étranger */
    const d = base(); d.plans = {avp: {lab: {L3: {dx: 0.5, dy: 30, main: 1, ecart: 'oui', z: 9}}}};
    const a0 = releve(d, 'avp'), e = el(d, 'L3'); e.p.st = 'projet';
    V.reporterProjet(d, e);
    vrai(egal(e.lab, {dx: 0.5, dy: 30}) && !('plans' in d), 'reporterProjet : e.lab ' + js(e.lab) + ', plans ' + js(d.plans));
    const a1 = releve(d, 'avp'), q0 = mq(a0, 'etiq', 'L3'), q1 = mq(a1, 'etiq', 'L3');
    vrai(!!q0 && !!q1 && Math.abs(q0.cx - q1.cx) <= 1e-9 && Math.abs(q0.cy - q1.cy) <= 1e-9 && q0.statut === q1.statut,
      'reporterProjet, avant-projet : ' + court(q0 && [q0.cx, q0.cy, q0.statut]) + ' puis ' + court(q1 && [q1.cx, q1.cy, q1.statut]));
    /* tournerPlans : ni main: 1 ni ecart: 'oui' ne font tourner une position ; celle d'un tracé est reposée d'office, celle d'un symbole reste */
    const t = base(); t.plans = {avp: {lab: {L3: {dx: 0, dy: 1, main: 1}, R1: {dx: 1, dy: 1, ecart: 'oui'}}}};
    V.tournerPlans(t, 0.5, 0.5 + Math.PI / 12, V.indexDoc(t));
    vrai(egal(P2(t).lab.L3, {auto: true}) && egal(P2(t).lab.R1, {dx: 1, dy: 1, ecart: 'oui'}), 'tournerPlans : ' + js(P2(t).lab));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(i) g. rejouerPage, sauf et seul (faux contexte 2D de (c)) : les textes peints sont ceux du rendu complet moins ceux de la marque (sauf), ou ceux de la marque seuls (seul), aux mêmes départ, ligne de base, largeur, police et couleur ; sans option, les mêmes appels', () => {
    const r = surReleveur(TEMOINS[3], true), pg = r.rel.pages[0], ko = [];
    /* textes peints d'un rejeu : méthode, texte, transformation, police, couleur, épaisseur du halo ; et tout le journal */
    const peints = vue => {
      const f = fauxCtx(), L = []; let tr = null; V.rejouerPage(f.ctx, pg, vue);
      f.j.forEach(c => { if (c.f === 'setTransform') tr = c.a; if (c.f === 'fillText' || c.f === 'strokeText')
        L.push({f: c.f, t: c.a[0], tr, font: c.e.font, coul: c.f === 'fillText' ? c.e.fillStyle : c.e.strokeStyle, ep: c.f === 'strokeText' ? c.e.lineWidth : null}); });
      return {L, j: f.j};
    };
    const tout = peints(VUE), mqL = [];
    pg.ordres.forEach(o => { if (o.m === 'text') (o.lignes || []).forEach(l => { if (l.t) mqL.push(o.mq); }); });
    if (mqL.length !== tout.L.length) return [false, mqL.length + ' lignes notées, ' + tout.L.length + ' peintes'];
    const meme = (a, b) => a.f === b.f && a.t === b.t && egal(a.tr, b.tr) && a.font === b.font && a.coul === b.coul && a.ep === b.ep;
    const liste = (A, B) => A.length === B.length && A.every((x, j) => meme(x, B[j]));
    let n = 0;
    r.rel.marques.forEach((m, i) => {
      if (m.page !== 1 || !/^(etiq|tx|bulle)$/.test(m.k)) return;
      const attS = tout.L.filter((x, j) => mqL[j] !== i), attO = tout.L.filter((x, j) => mqL[j] === i), nom = m.k + ' ' + (m.k === 'bulle' ? m.cle : m.id);
      if (!attO.length){ ko.push(nom + ' : aucun texte'); return; }
      const sauf = peints(Object.assign({}, VUE, {sauf: i})).L, seul = peints(Object.assign({}, VUE, {seul: i})).L; n++;
      if (!liste(sauf, attS)) ko.push('sauf ' + nom + ' : ' + sauf.length + ' textes peints, ' + attS.length + ' attendus');
      if (!liste(seul, attO)) ko.push('seul ' + nom + ' : ' + seul.length + ' textes peints, ' + attO.length + ' attendus');
    });
    const j0 = JSON.stringify(tout.j);
    if (JSON.stringify(peints(Object.assign({}, VUE, {sauf: undefined, seul: undefined})).j) !== j0 || JSON.stringify(peints(Object.assign({}, VUE, {sauf: null, seul: null})).j) !== j0) ko.push('sans option : appels changés');
    return [!ko.length && n >= 5, n + ' marques, ' + tout.L.length + ' textes' + (ko.length ? ' ; ' + ko.slice(0, 6).join(' ; ') : '')];
  });

  ctrl('(i) h. garde (passe aussi avant m170) : démonstration sans champ nouveau, plans de l\'état des lieux et de l\'avant-projet : ordres du releveur (avec marques) = ordres du vrai jsPDF (espion de (a)), ordre pour ordre', () => {
    const msg = [];
    for (const mode of ['edl', 'avp']){
      const j = espion(() => V.pdfPlan(copie(demoF), FOND, {mode})), rel = V.releveurPdf(J0, {strict: true});
      fige(() => V.pdfPlan(copie(demoF), FOND, {mode, cible: rel, marque: rel.marque}));
      const e = ecartOrdres(rel.pages.map(g => g.ordres.map(o => ({m: o.m, a: o.a}))), j.pages);
      if (e) return [false, mode + ' : ' + e];
      msg.push(mode + ' ' + j.pages.map(g => g.length).join('+') + ' ordres');
    }
    return [!('plans' in demoF), msg.join(', ')];
  });

  /* ---------- (j) P2, feuille (m172 ; A7 de la conception de l'aperçu) ----------
     pdfPlan note l'étiquette masquée d'un élément montré par une marque {k: 'masquee', id, txt}, sans ordres ni fermeture ; le releveur la
     range dans rel.masquees, jamais dans rel.marques. La marque d'une bulle porte l'observation de son anomalie (obs). replacerEtiquettes
     pose d'office, une à une dans l'ordre de doc.el, les étiquettes données ; heriteAvp, reprendreEdl et aReprendreEdl servent la feuille
     sur l'avant-projet. */
  const J = x => JSON.stringify(x);
  /* appels de o.marque, notés tels quels (null compris), sur un releveur sans strict */
  const appelsMarque = (d, mode) => { const L = []; fige(() => V.pdfPlan(copie(d), null, {mode, cible: V.releveurPdf(J0), marque(m){ L.push(m ? cp(m) : null); }})); return L; };

  ctrl('(j) a. marques « masquee » (releveur strict) : une par étiquette masquée d\'un élément montré, avec son texte, dans l\'ordre de doc.el, dans rel.masquees et jamais dans rel.marques ; masquée dans le dossier : sur les deux plans ; par une valeur propre : sur l\'avant-projet seul ; aucune pour un texte, une bulle, un membre d\'une étiquette commune, un élément sans texte ou que le plan ne montre pas ; o.marque appelée une fois, sans null après ; rel.masquees vide sans masquée', () => {
    const ko = [], vrai = (c, quoi) => { if (!c && ko.length < 8) ko.push(quoi); };
    /* Lb : masquée dans le dossier (construit) ; R1 : masquée en propre sur l'avant-projet ; L7 (« Projet ») : masquée, sur l'avant-projet
       seul ; off sans effet : X1 (texte libre), m1 (bulle), Ev (membre de l'étiquette commune de W), L1 (tracé sans texte) */
    const d = base(); el(d, 'Ev').p.etiqAvec = 'W'; el(d, 'L7').p.etiq = 'Tuyau projet fictif';
    ['Ev', 'L1', 'L7', 'X1'].forEach(id => { el(d, id).lab = {off: true}; });
    d.plans = {avp: {lab: {R1: {off: true}, X1: {off: true}}, bulle: {m1: {off: true}}}};
    const ATT = {edl: ['Lb'], avp: ['R1', 'Lb', 'L7']};
    for (const mode of ['edl', 'avp']){
      const rel = releve(d, mode), an = V.analyser(d, mode), att = ATT[mode].map(id => id + '=' + V.texteEtiquette(el(d, id), an));
      vrai(Array.isArray(rel.masquees) && rel.masquees.map(x => x.id + '=' + x.txt).join('|') === att.join('|'), mode + ' : rel.masquees ' + court(rel.masquees) + ', attendu ' + court(att));
      vrai(rel.masquees.every(x => x.txt && J(Object.keys(x).sort()) === J(['id', 'txt'])), mode + ' : entrée de rel.masquees');
      vrai(!rel.marques.some(m => m.k === 'masquee') && rel.masquees.every(x => !mq(rel, 'etiq', x.id)), mode + ' : marque « masquee » dans rel.marques');
      vrai(!!mq(rel, 'tx', 'X1') && !!mq(rel, 'bulle', 'm1') && !!mq(rel, 'etiq', 'W') && (mode === 'avp' || !!mq(rel, 'etiq', 'R1')), mode + ' : texte, bulle, porteur ou R1 absent');
      const L = appelsMarque(d, mode), M = L.filter(m => m && m.k === 'masquee');
      vrai(M.map(m => m.id + '=' + m.txt).join('|') === att.join('|') && M.every(m => J(Object.keys(m).sort()) === J(['id', 'k', 'txt'])), mode + ' : appels « masquee » ' + court(M));
      vrai(L.every((m, i) => !(m && m.k === 'masquee') || L[i + 1] !== null), mode + ' : o.marque(null) après une marque « masquee »');
    }
    const d0 = base(); el(d0, 'Lb').lab = null;
    for (const mode of ['edl', 'avp']){ const r = releve(d0, mode); vrai(Array.isArray(r.masquees) && r.masquees.length === 0, mode + ' : sans masquée, rel.masquees ' + court(r.masquees)); }
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(j) b. marque d\'une bulle : obs, l\'observation de son anomalie (vide sans observation), sur les deux plans', () => {
    const ko = [], d = base();
    d.anomManu.push({id: 'm2', objId: 'R1', reseau: 'EU', obs: '', preco: '', nc: true, st: 'retenue'});
    const obs = {}; V.anomaliesDoc(d, V.analyser(d, 'edl'), null, {telQuel: false}).forEach(a => { obs[a.cle] = String(a.obs || ''); });
    let n = 0;
    for (const mode of ['edl', 'avp']){
      const B = releve(d, mode).marques.filter(m => m.k === 'bulle'), q = k => B.find(m => m.cle === k) || {};
      B.forEach(m => { n++; if (m.obs !== obs[m.cle]) ko.push(mode + ' ' + m.cle + ' : ' + court(m.obs) + ' au lieu de ' + court(obs[m.cle])); });
      if (q('m1').obs !== 'Anomalie fictive' || q('m2').obs !== '' || !B.some(m => !/^m\d$/.test(m.cle) && m.obs)) ko.push(mode + ' : ' + court(B.map(m => [m.cle, m.obs])));
    }
    return [!ko.length && n >= 6, n + ' bulles' + (ko.length ? ' ; ' + ko.slice(0, 6).join(' ; ') : '')];
  });

  /* pose séquentielle simulée (m172) : les étiquettes données (ordre de doc.el ; ni texte libre, ni membre, ni élément sans texte, ni
     masquée) posées d'office, puis placées une à une par placerEtiquette, chacune voyant les places déjà écrites ; rend leurs ids */
  const poseSimulee = (d, mode, ids) => {
    const an = V.analyser(d, mode), E = V.echellePlan(d, mode), I = V.indexDoc(d);
    const C = d.el.filter(e => ids.includes(e.id) && e.k !== 'tx' && !(V.labPlan(d, e, mode) || {}).off && V.texteEtiquette(e, an));
    C.forEach(e => V.ecrirePos(d, mode, 'lab', e.id, {auto: true}));
    C.forEach(e => { const p = V.placerEtiquette(d, an, e, E, I, null, mode); V.ecrirePos(d, mode, 'lab', e.id, p ? {dx: p.dx, dy: p.dy, E: p.E} : {auto: true}); });
    return C.map(e => e.id);
  };
  /* valeur écrite pour l'étiquette d'id id sur le plan mode : e.lab à l'état des lieux et pour un « Projet », sinon la valeur propre */
  const ecrite = (d, mode, id) => mode === 'edl' || el(d, id).p.st === 'projet' ? el(d, id).lab : (P2(d).lab || {})[id];
  /* dossier de (j) c (à projet) : baseI (étiquette commune de W et Ev, L7 « Projet » étiqueté), R1 placée à la main, B1 par « Espacer », X1
     décalé ; sur l'avant-projet, De placée à la main, Rp masquée et la bulle m1 placée ; Lb masquée (construit) */
  const baseJ = () => { const d = baseI(); el(d, 'R1').lab = {dx: 3, dy: -2, main: true}; el(d, 'B1').lab = {dx: 1, dy: 1, ecart: true}; el(d, 'X1').decal = {dx: 1, dy: 1};
    d.plans = {avp: {lab: {De: {dx: 2, dy: 2, main: true}, Rp: {off: true}}, bulle: {m1: {dx: 1, dy: -1, main: true}}}}; return d; };
  /* ids des étiquettes imprimées en page 1 (marques « etiq »), comme « Replacer toutes » les donne */
  const idsEtiq = (d, mode) => releve(d, mode).marques.filter(m => m.k === 'etiq' && m.page === 1).map(m => m.id);

  ctrl('(j) c. replacerEtiquettes : égale à la pose séquentielle simulée (ordre de doc.el) ; valeurs {dx, dy, E}, sans main ni ecart ; masquées, textes, bulles et éléments hors d\'ids intacts ; état des lieux d\'un dossier à projet : gel par clé, PDF de l\'avant-projet inchangé ; avant-projet : état des lieux intact, « Projet » écrit dans e.lab ; ids inconnues ou en double ignorées ; mode invalide : 0 ; idempotente ; deux étiquettes posées d\'office qui se chevauchent ne se chevauchent plus', () => {
    const ko = [], vrai = (c, quoi) => { if (!c && ko.length < 10) ko.push(quoi); };
    const HORS = {edl: ['X1', 'Ev', 'Lb'], avp: ['X1', 'Ev', 'Lb', 'Rp']};
    for (const mode of ['edl', 'avp']){
      const d = baseJ(), ids = idsEtiq(d, mode).concat(['X1', 'Ev', 'Lb', 'Rp', 'inconnu', 'R1', 'B1']), s = copie(d), av = copie(d);
      const att = poseSimulee(s, mode, ids), n = V.replacerEtiquettes(d, mode, ids), E = V.echellePlan(d, mode);
      vrai(n === att.length && J(d) === J(s), mode + ' : ' + n + ' candidats, ' + att.length + ' attendus' + (J(d) === J(s) ? '' : ' ; dossier autre que la pose simulée'));
      vrai(att.length >= 6 && !att.some(id => HORS[mode].includes(id)), mode + ' : candidats ' + att.join());
      att.forEach(id => { const v = ecrite(d, mode, id); vrai(v && J(Object.keys(v).sort()) === J(['E', 'dx', 'dy']) && Number.isFinite(v.dx) && Number.isFinite(v.dy) && v.E === E, mode + ' ' + id + ' : ' + court(v)); });
      /* intacts : hors des candidats (masquées, textes, éléments hors d'ids), bulles, échelles */
      const garde = x => J([x.el.filter(e => !att.includes(e.id)).map(e => [e.id, e.lab, e.decal]), Object.entries(P2(x).lab || {}).filter(([k]) => !att.includes(k)),
        x.anomManu, x.decisions, x.echelle, P2(x).bulle, P2(x).echelle]);
      vrai(garde(d) === garde(av), mode + ' : hors des candidats, quelque chose a changé');
      if (mode === 'edl'){
        /* gel par clé : chaque candidat sans valeur propre reçoit sur l'avant-projet ce que celui-ci montrait ; PDF de l'avant-projet inchangé */
        const g = id => { const v0 = V.propreAvp(av, 'lab', id), l0 = el(av, id).lab; return v0 !== undefined ? v0 : l0 ? V.lirePropre(l0) : {auto: true}; };
        att.forEach(id => vrai(egal(V.propreAvp(d, 'lab', id), g(id)), 'edl ' + id + ' : gel ' + court(V.propreAvp(d, 'lab', id)) + ', attendu ' + court(g(id))));
        vrai(Object.keys(P2(d).lab || {}).sort().join() === [...new Set(Object.keys(P2(av).lab || {}).concat(att))].sort().join(), 'edl : clés gelées ' + Object.keys(P2(d).lab || {}).join());
        const e = ecartOrdres(ordres(releve(av, 'avp')), ordres(releve(d, 'avp')));
        vrai(!e, 'edl : PDF de l\'avant-projet changé : ' + e);
      } else {
        /* état des lieux intact ; L7 (« Projet ») écrit dans e.lab, sans valeur propre */
        const edl = x => J(x.el.filter(e => (e.p || {}).st !== 'projet').map(e => [e.id, e.lab, e.decal]).concat([x.anomManu, x.decisions, x.echelle]));
        vrai(edl(d) === edl(av), 'avp : état des lieux changé');
        vrai(att.includes('L7') && J(Object.keys(el(d, 'L7').lab || {}).sort()) === J(['E', 'dx', 'dy']) && !Object.prototype.hasOwnProperty.call(P2(d).lab || {}, 'L7'), 'avp : L7 ' + court(el(d, 'L7').lab));
      }
    }
    /* ids inconnues ou en double ignorées (ordre de doc.el) ; mode invalide : 0, rien de changé ; idempotente */
    const a = baseJ(), b = baseJ(), na = V.replacerEtiquettes(a, 'edl', ['R1', 'R1', 'inconnu', 'B1', 'B1']), nb = V.replacerEtiquettes(b, 'edl', ['B1', 'R1']);
    vrai(na === 2 && nb === 2 && J(a) === J(b), 'doublons ou inconnues : ' + na + ', ' + nb);
    const c = baseJ(), c0 = J(c);
    vrai(['x', undefined, null, 'EDL', ''].every(m => V.replacerEtiquettes(c, m, ['R1', 'B1']) === 0) && J(c) === c0, 'mode invalide');
    for (const mode of ['edl', 'avp']){
      const x = baseJ(), ids = idsEtiq(x, mode); V.replacerEtiquettes(x, mode, ids); const x1 = J(x), n2 = V.replacerEtiquettes(x, mode, ids);
      vrai(J(x) === x1 && n2 > 0, mode + ' : non idempotente');
    }
    /* deux regards proches, étiquettes posées d'office qui se chevauchent : après, plus de chevauchement, toujours « Posée d'office » */
    const deuxR = rep => {
      const d = doc({o: [['A', 'regard', 0, 0, {etiq: 'Regard A fictif'}], ['B', 'regard', 0, 0.4, {etiq: 'Regard B fictif'}], ['Z', 'regard', -15, -10]]});
      Object.assign(d, {echelle: 200, rot: 0}); lab(d, 'A', null); lab(d, 'B', null);
      if (rep) V.replacerEtiquettes(d, 'edl', ['A', 'B']);
      const rel = releve(d, 'edl'), c = V.chevauchementsPlan(rel), i = id => rel.marques.findIndex(m => m.k === 'etiq' && m.id === id);
      return {n: c.paires.filter(x => (x.a === i('A') && x.b === i('B')) || (x.a === i('B') && x.b === i('A'))).length, st: [st(rel, 'etiq', 'A'), st(rel, 'etiq', 'B')].join()};
    };
    const p0 = deuxR(false), p1 = deuxR(true);
    vrai(p0.n >= 1 && p1.n === 0 && p1.st === 'office,office', 'chevauchement : ' + p0.n + ' paire(s) avant, ' + p1.n + ' après (' + p1.st + ')');
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(j) d. heriteAvp (sans valeur propre, auto, off d\'une étiquette, d\'un texte ou d\'une bulle, position, valeur invalide, « Projet », absent, sorte inconnue ; pure), reprendreEdl (lab et bulle ôtés, échelle et e.lab d\'un « Projet » gardés ; false sans rien à reprendre), aReprendreEdl (pure)', () => {
    const ko = [], vrai = (c, quoi) => { if (!c && ko.length < 10) ko.push(quoi); };
    const d = baseI(), poser = plans => { if (plans === undefined) delete d.plans; else d.plans = copie(plans); };
    const h = (plans, sorte, cle) => { poser(plans); const av = J(d), r = V.heriteAvp(d, sorte, cle); if (J(d) !== av) vrai(false, 'heriteAvp change le dossier'); return r; };
    const A1 = {auto: true}, O1 = {off: true}, P1 = {dx: 1, dy: 1, main: true}, NV = {dx: 'x', dy: 0};
    [[undefined, 'lab', 'R1', true], [{avp: {lab: {R1: A1}}}, 'lab', 'R1', false], [{avp: {lab: {R1: O1}}}, 'lab', 'R1', false],
      [{avp: {lab: {R1: P1}}}, 'lab', 'R1', false], [{avp: {lab: {R1: NV}}}, 'lab', 'R1', true], [{avp: {bulle: {R1: A1}}}, 'lab', 'R1', true],
      [undefined, 'lab', 'X1', true], [{avp: {lab: {X1: O1}}}, 'lab', 'X1', true], [{avp: {lab: {X1: A1}}}, 'lab', 'X1', false], [{avp: {lab: {X1: P1}}}, 'lab', 'X1', false],
      [undefined, 'bulle', 'm1', true], [{avp: {bulle: {m1: O1}}}, 'bulle', 'm1', true], [{avp: {bulle: {m1: A1}}}, 'bulle', 'm1', false], [{avp: {bulle: {m1: P1}}}, 'bulle', 'm1', false],
      [{avp: {bulle: {m1: NV}}}, 'bulle', 'm1', true], [undefined, 'lab', 'L7', false], [{avp: {lab: {L7: P1}}}, 'lab', 'L7', false], [undefined, 'lab', 'inconnu', false],
      [undefined, 'echelle', 'R1', false], [undefined, 'x', 'R1', false], [{avp: {lab: {R1: A1}}}, 'bulle', 'R1', true]]
      .forEach(([plans, sorte, cle, att]) => vrai(h(plans, sorte, cle) === att, 'heriteAvp(' + sorte + ', ' + cle + ') avec ' + court(plans) + ' : ' + att + ' attendu'));
    /* reprendreEdl */
    const r = baseI(); el(r, 'L7').lab = {dx: 1, dy: 2, main: true};
    r.plans = {avp: {lab: {R1: P1, X1: {dx: 2, dy: 2}}, bulle: {m1: A1}, echelle: 500}};
    vrai(V.reprendreEdl(r) === true && J(r.plans) === J({avp: {echelle: 500}}) && egal(el(r, 'L7').lab, {dx: 1, dy: 2, main: true}), 'reprendreEdl : ' + court(r.plans));
    r.plans = {avp: {bulle: {m1: A1}}};
    vrai(V.reprendreEdl(r) === true && !('plans' in r), 'reprendreEdl sans échelle : ' + court(r.plans));
    [undefined, {}, {avp: {echelle: 500}}, {avp: 'x'}].forEach(p => { const x = baseI(); if (p !== undefined) x.plans = copie(p); const x0 = J(x);
      vrai(V.reprendreEdl(x) === false && J(x) === x0, 'reprendreEdl sans rien à reprendre : ' + court(p)); });
    /* aReprendreEdl */
    const q = plans => { poser(plans); const av = J(d), v = V.aReprendreEdl(d); if (J(d) !== av) vrai(false, 'aReprendreEdl change le dossier'); return v; };
    [undefined, {}, {avp: {echelle: 500}}, {avp: {lab: {}}}, {avp: {lab: {R1: NV}, bulle: {m1: 'x'}}}, {avp: {lab: 'x'}}, {avp: {lab: [A1]}}, {avp: 'x'}]
      .forEach(p => vrai(q(p) === false, 'aReprendreEdl(' + court(p) + ') : faux attendu'));
    [{avp: {lab: {R1: A1}}}, {avp: {bulle: {m1: O1}}}, {avp: {lab: {X1: {dx: 1, dy: 1}}, echelle: 500}}, {avp: {lab: {R1: NV, De: O1}}}]
      .forEach(p => vrai(q(p) === true, 'aReprendreEdl(' + court(p) + ') : vrai attendu'));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(j) e. garde (passe aussi avant m172) : démonstration avec une étiquette masquée, plans de l\'état des lieux et de l\'avant-projet : ordres du releveur (avec marques) = ordres du vrai jsPDF (espion de (a)), ordre pour ordre', () => {
    const d = copie(demoF), an = V.analyser(d, 'edl');
    const e = d.el.find(x => x.k !== 'tx' && (x.p || {}).st !== 'projet' && V.texteEtiquette(x, an) && !(x.lab && x.lab.off));
    if (!e) return [false, 'aucune étiquette à masquer'];
    e.lab = {off: true};
    const msg = [];
    for (const mode of ['edl', 'avp']){
      const j = espion(() => V.pdfPlan(copie(d), FOND, {mode})), rel = V.releveurPdf(J0, {strict: true});
      fige(() => V.pdfPlan(copie(d), FOND, {mode, cible: rel, marque: rel.marque}));
      const x = ecartOrdres(rel.pages.map(g => g.ordres.map(o => ({m: o.m, a: o.a}))), j.pages);
      if (x) return [false, mode + ' : ' + x];
      if (rel.marques.some(m => m.k === 'etiq' && m.id === e.id)) return [false, mode + ' : ' + e.id + ' imprimée'];
      msg.push(mode + ' ' + j.pages.map(g => g.length).join('+') + ' ordres');
    }
    return [true, e.id + ' masquée ; ' + msg.join(', ')];
  });
}

/* ---------- (k) P2, place de la feuille (m173 ; A7 et A8 de la conception de l'aperçu ; M5 de la relecture de m172) ----------
   placeFeuille(b, w, h, fw, fh, gauche0, lim) : b, la boîte de l'élément (px, dans le repère de la zone, [0, w] × [0, h]) ; fw × fh, la
   taille de la feuille ; gauche0, le côté de m172 ; lim, les glissements que la vue permet (ou null). Les coins, à 8 px des bords, dans
   l'ordre : en haut du côté gauche0, en haut de l'autre côté, en bas du côté gauche0, en bas de l'autre côté. Règle 1 : le premier coin
   libre ; règle 2 (aucun libre, lim donné) : le plus petit glissement, horizontal puis vertical pour chaque coin, qui met l'élément à 8 px
   de la feuille et des bords, dans lim (à 1e-6 près ; à égalité, le premier) ; règle 3 : le coin qui couvre le moins l'élément. Chaque
   résultat est comparé exactement (===, mêmes clés). Feuille de 340 × 150 px ; zones de 1000 × 600, 600 × 600 ou 600 × 300 px : les
   coins de gauche vont de 8 à 348, ceux de droite de w - 348 à w - 8 ; ceux du haut de 8 à 158, ceux du bas de h - 158 à h - 8. */
{
  const FW = 340, FH = 150, LARGE = {dx0: -1e4, dx1: 1e4, dy0: -1e4, dy1: 1e4};
  const pf = (...a) => { if (typeof V.placeFeuille !== 'function') throw new Error('VCroquis.placeFeuille absente'); return V.placeFeuille(...a); };
  const Bx = (x0, y0, x1, y1) => ({x0, y0, x1, y1});
  const exact = (r, a) => !!r && typeof r === 'object' && Object.keys(r).sort().join() === 'bas,dx,dy,gauche'
    && r.gauche === a[0] && r.bas === a[1] && r.dx === a[2] && r.dy === a[3];
  /* un cas : [quoi, b, w, h, gauche0, lim, attendu [gauche, bas, dx, dy]] ; rend les écarts */
  const cas = L => { const ko = []; L.forEach(([quoi, b, w, h, g0, lim, a]) => { const r = pf(b, w, h, FW, FH, g0, lim);
    if (!exact(r, a) && ko.length < 6) ko.push(quoi + ' : ' + court(r) + ' au lieu de ' + court({gauche: a[0], bas: a[1], dx: a[2], dy: a[3]})); }); return ko; };
  const fin = (ko, n) => [!ko.length, ko.length ? ko.join(' ; ') : n + ' cas'];
  /* rectangle du coin choisi (r), boîte glissée de (r.dx, r.dy), écart de l'une à l'autre (> 0 : séparées) */
  const coin = (r, w, h) => { const x0 = r.gauche ? 8 : w - 8 - FW, y0 = r.bas ? h - 8 - FH : 8; return {x0, y0, x1: x0 + FW, y1: y0 + FH}; };
  const ecart = (b, c) => Math.max(c.x0 - b.x1, b.x0 - c.x1, c.y0 - b.y1, b.y0 - c.y1);

  ctrl('(k) a. le coin de m172 libre : il est gardé, sans glissement, que la vue puisse glisser ou non (en haut, du côté opposé à l\'élément)', () => {
    const L = [];
    for (const lim of [null, LARGE]){
      const n = lim ? ', lim large' : '';
      L.push(['élément à gauche, feuille à droite' + n, Bx(100, 50, 200, 80), 1000, 600, false, lim, [false, false, 0, 0]],
        ['élément à droite, feuille à gauche' + n, Bx(800, 50, 900, 80), 1000, 600, true, lim, [true, false, 0, 0]],
        ['zone étroite, élément à gauche' + n, Bx(100, 20, 140, 40), 600, 300, false, lim, [false, false, 0, 0]],
        ['élément sous le coin du haut' + n, Bx(700, 200, 800, 260), 1000, 600, false, lim, [false, false, 0, 0]]);
    }
    return fin(cas(L), L.length);
  });

  ctrl('(k) b. le coin de m172 couvre l\'élément, l\'autre coin du haut est libre : la feuille y passe, sans glissement', () => {
    const L = [];
    for (const lim of [null, LARGE]){
      const n = lim ? ', lim large' : '';
      L.push(['feuille de droite sur l\'élément' + n, Bx(700, 20, 800, 40), 1000, 600, false, lim, [true, false, 0, 0]],
        ['feuille de gauche sur l\'élément' + n, Bx(200, 20, 300, 40), 1000, 600, true, lim, [false, false, 0, 0]]);
    }
    return fin(cas(L), L.length);
  });

  ctrl('(k) c. les deux coins du haut couvrent l\'élément : un coin du bas, celui du côté de gauche0 d\'abord, sans glissement', () => {
    const L = [];
    for (const lim of [null, LARGE]){
      const n = lim ? ', lim large' : '';
      L.push(['gauche0 faux' + n, Bx(280, 50, 320, 70), 600, 600, false, lim, [false, true, 0, 0]],
        ['gauche0 vrai' + n, Bx(280, 50, 320, 70), 600, 600, true, lim, [true, true, 0, 0]],
        ['élément haut et étroit' + n, Bx(300, 8, 301, 300), 600, 600, false, lim, [false, true, 0, 0]]);
    }
    return fin(cas(L), L.length);
  });

  ctrl('(k) d. aucun coin libre, lim large : le plus petit glissement (horizontal à gauche, vertical vers le bas, horizontal à droite) ; l\'élément glissé est à 8 px au moins de la feuille et des bords', () => {
    const L = [['élément au milieu, côté droit', Bx(250, 100, 262, 200), 600, 300, false, LARGE, [false, false, -18, 0]],
      ['élément au milieu, plus large', Bx(280, 140, 320, 160), 600, 300, false, LARGE, [false, false, 0, 26]],
      ['feuille de gauche, élément à sa droite', Bx(340, 100, 352, 200), 600, 300, true, LARGE, [true, false, 16, 0]]];
    const ko = cas(L);
    L.forEach(([quoi, b, w, h, g0, lim]) => {
      const r = pf(b, w, h, FW, FH, g0, lim); if (!r) return;
      const bb = {x0: b.x0 + r.dx, y0: b.y0 + r.dy, x1: b.x1 + r.dx, y1: b.y1 + r.dy}, e = ecart(bb, coin(r, w, h));
      if (e < 8 - 1e-9 || bb.x0 < 8 - 1e-9 || bb.y0 < 8 - 1e-9 || bb.x1 > w - 8 + 1e-9 || bb.y1 > h - 8 + 1e-9) ko.push(quoi + ' : boîte glissée ' + court(bb) + ', écart ' + e);
    });
    return fin(ko, L.length);
  });

  ctrl('(k) e. aucun coin libre, lim null (vue à « Page », ou juste après un toucher) : le coin qui couvre le moins l\'élément, sans glissement', () => {
    const L = [['élément au milieu, gauche0 vrai', Bx(250, 100, 262, 200), 600, 300, true, null, [false, false, 0, 0]],
      ['élément au milieu, gauche0 faux', Bx(250, 100, 262, 200), 600, 300, false, null, [false, false, 0, 0]],
      ['élément du haut, gauche0 faux : en bas à droite', Bx(250, 20, 262, 150), 600, 300, false, null, [false, true, 0, 0]],
      ['élément du haut, gauche0 vrai : en bas à droite', Bx(250, 20, 262, 150), 600, 300, true, null, [false, true, 0, 0]],
      ['feuille de gauche, élément à sa droite', Bx(340, 100, 352, 200), 600, 300, true, null, [true, false, 0, 0]]];
    return fin(cas(L), L.length);
  });

  ctrl('(k) f. égalités : à coût égal (à 1e-6 près), le premier glissement dans l\'ordre (le coin d\'abord, l\'horizontal avant le vertical) ; à aire égale, le premier coin', () => {
    const y1 = 146.000002;
    const L = [['quatre glissements verticaux de 26, gauche0 vrai', Bx(280, 140, 320, 160), 600, 300, true, LARGE, [true, false, 0, 26]],
      ['quatre aires égales, gauche0 vrai', Bx(280, 140, 320, 160), 600, 300, true, null, [true, false, 0, 0]],
      ['quatre aires égales, gauche0 faux', Bx(280, 140, 320, 160), 600, 300, false, null, [false, false, 0, 0]],
      ['horizontal et vertical de 20', Bx(255, 146, 264, 156), 600, 300, false, LARGE, [false, false, -20, 0]],
      ['vertical plus court de 5e-7', Bx(255, 146 + 5e-7, 264, 156), 600, 300, false, LARGE, [false, false, -20, 0]],
      ['vertical plus court de 2e-6', Bx(255, y1, 264, 156), 600, 300, false, LARGE, [false, false, 0, 166 - y1]]];
    return fin(cas(L), L.length);
  });

  ctrl('(k) g. glissements refusés (l\'élément sortirait de la zone, ou hors de lim, à 1e-6 près) : le suivant est pris ; aucun : le coin qui couvre le moins', () => {
    const L = [['horizontal qui sort à gauche et à droite : vertical vers le haut', Bx(20, 100, 262, 180), 600, 300, false, LARGE, [false, true, 0, -46]],
      ['horizontal hors de lim', Bx(250, 100, 262, 200), 600, 300, false, {dx0: -10, dx1: 1e4, dy0: -1e4, dy1: 1e4}, [false, false, 0, 66]],
      ['horizontal à 5e-7 hors de lim : admis', Bx(250, 100, 262, 200), 600, 300, false, {dx0: -18 + 5e-7, dx1: 1e4, dy0: -1e4, dy1: 1e4}, [false, false, -18, 0]],
      ['horizontal à 2e-6 hors de lim : refusé', Bx(250, 100, 262, 200), 600, 300, false, {dx0: -18 + 2e-6, dx1: 1e4, dy0: -1e4, dy1: 1e4}, [false, false, 0, 66]],
      ['vertical vers le bas hors de lim : vers le haut', Bx(280, 140, 320, 160), 600, 300, false, {dx0: -1e4, dx1: 1e4, dy0: -1e4, dy1: 25}, [false, true, 0, -26]],
      ['bord de la zone atteint juste : admis', Bx(26, 100, 262, 180), 600, 300, false, LARGE, [false, false, -18, 0]],
      ['lim nul : le coin qui couvre le moins', Bx(250, 100, 262, 200), 600, 300, false, {dx0: 0, dx1: 0, dy0: 0, dy1: 0}, [false, false, 0, 0]],
      ['aucun glissement dans la zone : le coin qui couvre le moins (en bas à droite)', Bx(20, 60, 262, 230), 600, 300, false, LARGE, [false, true, 0, 0]]];
    return fin(cas(L), L.length);
  });

  ctrl('(k) h. cas limites : boîte qui touche la feuille sans y entrer (libre) ; boîte plus grande que la zone (le premier coin) ; entrées inchangées, même résultat au second appel', () => {
    const L = [['boîte au bord gauche du coin', Bx(600, 20, 652, 40), 1000, 600, false, null, [false, false, 0, 0]],
      ['boîte sous le bas du coin', Bx(700, 158, 800, 200), 1000, 600, false, null, [false, false, 0, 0]],
      ['boîte au bord du coin, lim large', Bx(600, 20, 652, 40), 1000, 600, false, LARGE, [false, false, 0, 0]],
      ['boîte plus grande que la zone, gauche0 vrai', Bx(-100, -100, 1100, 700), 1000, 600, true, LARGE, [true, false, 0, 0]],
      ['boîte plus grande que la zone, gauche0 faux', Bx(-100, -100, 1100, 700), 1000, 600, false, LARGE, [false, false, 0, 0]]];
    const ko = cas(L);
    const b = Bx(250, 100, 262, 200), lim = {dx0: -10, dx1: 1e4, dy0: -1e4, dy1: 1e4}, jb = JSON.stringify(b), jl = JSON.stringify(lim);
    const r1 = pf(b, 600, 300, FW, FH, false, lim), r2 = pf(b, 600, 300, FW, FH, false, lim);
    if (JSON.stringify(b) !== jb || JSON.stringify(lim) !== jl) ko.push('entrées changées : ' + JSON.stringify(b) + ' ' + JSON.stringify(lim));
    if (JSON.stringify(r1) !== JSON.stringify(r2) || r1 === r2) ko.push('second appel : ' + court(r1) + ' puis ' + court(r2));
    return fin(ko, L.length + 1);
  });
}

/* ---------- (l) P2, réglage de l'échelle (m174 ; A21 de la conception de l'aperçu) ----------
   reglageEchelle : l'échelle choisie pour un plan (0 : automatique), que lisent echellePlan, echellesPlans et la feuille de l'échelle ;
   echellesPlans : l'échelle de chaque plan, choisie ou automatique, et les échelles automatiques des deux plans (Sorties, Réglages,
   aperçu) */
{
  const el = (d, id) => d.el.find(e => e.id === id);
  /* croquis construit au 1/200, dossier à projet (L7 projeté, Fs et L6 à supprimer) ; e : échelle du dossier (undefined : ôtée) ;
     pr : échelle propre de l'avant-projet (undefined : sans doc.plans) ; sansProjet : plus rien de projeté ni à supprimer */
  const avec = (e, pr) => { const d = construit(200); if (e === undefined) delete d.echelle; else d.echelle = e; if (pr !== undefined) d.plans = {avp: {echelle: pr}}; return d; };
  const sansProjet = d => { ['L6', 'L7', 'Fs'].forEach(id => { el(d, id).p.st = 'existant'; }); return d; };
  const BOOL = ['autoEdl', 'autoAvp', 'avpPropre', 'coupeEdl', 'coupeAvp'];

  ctrl('(l) a. reglageEchelle, l\'échelle choisie du plan (0 : automatique) : dossier sans échelle, à 0, 200, -5, NaN, \'500\' → 0, 0, 200, 0, 0, \'500\' (lue telle quelle), sur les deux plans ; avant-projet d\'un dossier à 200, d\'échelle propre 0, 500, 30, 200 000, \'500\', null → 0, 500, 30, 200, 200, 200 ; dossier à 0 sans échelle propre → 0 ; conteneur illisible : celle du dossier ; l\'état des lieux ne lit jamais l\'échelle propre ; echellePlan = reglageEchelle || echelleAuto dans tous ces cas', () => {
    const ko = [], RE = V.reglageEchelle;
    if (typeof RE !== 'function') return [false, 'VCroquis.reglageEchelle absente'];
    const voir = (d, mode, att, quoi) => {
      const v = RE(d, mode); if (!Object.is(v, att)) ko.push(quoi + ' : ' + court(v) + ' au lieu de ' + court(att));
      const ep = V.echellePlan(d, mode), ae = v || V.echelleAuto(d, mode); if (!Object.is(ep, ae)) ko.push(quoi + ' : echellePlan ' + court(ep) + ' au lieu de ' + court(ae));
    };
    [[undefined, 0], [0, 0], [200, 200], [-5, 0], [NaN, 0], ['500', '500']].forEach(([e, att]) => {
      voir(avec(e), 'edl', att, 'état des lieux, dossier ' + String(e)); voir(avec(e), 'avp', att, 'avant-projet sans échelle propre, dossier ' + String(e));
    });
    [[0, 0], [500, 500], [30, 30], [200000, 200], ['500', 200], [null, 200]].forEach(([pr, att]) => {
      voir(avec(200, pr), 'avp', att, 'avant-projet, échelle propre ' + court(pr));
      voir(avec(200, pr), 'edl', 200, 'état des lieux, échelle propre ' + court(pr) + ' ignorée');
    });
    voir(avec(0), 'avp', 0, 'dossier à 0 sans échelle propre');
    voir(avec(0, 500), 'edl', 0, 'état des lieux d\'un dossier à 0, échelle propre 500 ignorée');
    [null, 5, 'x', []].forEach(a => { const d = avec(200); d.plans = {avp: a}; voir(d, 'avp', 200, 'conteneur ' + court(a)); });
    const dn = avec(200); dn.plans = null; voir(dn, 'avp', 200, 'doc.plans null');
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(l) b. echellesPlans : clés exactes (edl, avp, autoEdl, autoAvp, avpPropre, eAutoEdl, eAutoAvp, coupeEdl, coupeAvp ; plus de auto), vrais booléens : sans projet ; avant-projet qui suit le dossier à 200 ; dossier en Auto ; échelle propre 500, puis 0 ; dossier en Auto et échelle propre 200 ; projet ôté, échelle propre restée (avpPropre faux, avp 0) ; échelle propre illisible (\'500\', 200 000 : avpPropre faux, l\'avant-projet suit le dossier)', () => {
    const ko = [], A = (d, m) => V.echelleAuto(d, m);
    const choisi = (d, avp, cA) => ({edl: 200, avp, autoEdl: false, autoAvp: false, avpPropre: false, eAutoEdl: A(d, 'edl'), eAutoAvp: A(d, 'avp'), coupeEdl: true, coupeAvp: cA});
    const cas = [
      ['sans projet', sansProjet(avec(200)), d => ({edl: 200, avp: 0, autoEdl: false, autoAvp: false, avpPropre: false, eAutoEdl: A(d, 'edl'), eAutoAvp: 0, coupeEdl: true, coupeAvp: false})],
      ['l\'avant-projet suit le dossier à 200', avec(200), d => choisi(d, 200, true)],
      ['dossier en Auto', avec(0), d => ({edl: A(d, 'edl'), avp: A(d, 'avp'), autoEdl: true, autoAvp: true, avpPropre: false, eAutoEdl: A(d, 'edl'), eAutoAvp: A(d, 'avp'), coupeEdl: false, coupeAvp: false})],
      ['échelle propre 500', avec(200, 500), d => Object.assign(choisi(d, 500, false), {avpPropre: true})],
      ['échelle propre 0', avec(200, 0), d => Object.assign(choisi(d, A(d, 'avp'), false), {autoAvp: true, avpPropre: true})],
      ['dossier en Auto, échelle propre 200', avec(0, 200), d => ({edl: A(d, 'edl'), avp: 200, autoEdl: true, autoAvp: false, avpPropre: true, eAutoEdl: A(d, 'edl'), eAutoAvp: A(d, 'avp'), coupeEdl: false, coupeAvp: true})],
      ['projet ôté, échelle propre 500 restée', sansProjet(avec(200, 500)), d => ({edl: 200, avp: 0, autoEdl: false, autoAvp: false, avpPropre: false, eAutoEdl: A(d, 'edl'), eAutoAvp: 0, coupeEdl: true, coupeAvp: false})],
      ['échelle propre \'500\'', avec(200, '500'), d => choisi(d, 200, true)],
      ['échelle propre 200 000', avec(200, 200000), d => choisi(d, 200, true)],
      ['dossier en Auto, échelle propre \'500\'', avec(0, '500'), d => ({edl: A(d, 'edl'), avp: A(d, 'avp'), autoEdl: true, autoAvp: true, avpPropre: false, eAutoEdl: A(d, 'edl'), eAutoAvp: A(d, 'avp'), coupeEdl: false, coupeAvp: false})]
    ];
    cas.forEach(([quoi, d, att]) => {
      const r = V.echellesPlans(d), a = att(d);
      if (!egal(r, a)) ko.push(quoi + ' : ' + court(r) + ' au lieu de ' + court(a));
      const nb = BOOL.filter(k => typeof r[k] !== 'boolean'); if (nb.length) ko.push(quoi + ' : pas booléens ' + nb.join(', '));
    });
    return [!ko.length, ko.join(' ; ')];
  });
}

/* ---------- (m) P2, cache du fond (m176 ; A23 de la conception de l'aperçu) ----------
   rel.reprise du releveur : repere() note où en est le relevé ; depuis(r) rend les ordres notés depuis, avec l'état d'avant et d'après
   (null si autre chose a changé) ; reprendre(x) les ajoute tels quels et remet l'état d'après. pdfPlan avec o.cacheFond (aperçu seulement,
   avec o.cible) reprend les ordres du fond tant que sa clé est la même. FOND n'est jamais modifié : un calque se change sur un fond propre
   au contrôle */
{
  const RESEAU = V.lireFondDxf(Buffer.from(V.demoDxf(), 'utf8'), 'Réseau fictif', 'reseau');
  const relu = () => V.lireFondDxf(Buffer.from(V.demoDxf(), 'utf8'), 'Plan fictif');
  const strict = () => V.releveurPdf(J0, {strict: true});
  /* le relevé entier, comparé exactement : pages (ordres et tous leurs champs, état reporté, format, épaisseur de fin), marques, segs,
     masquees */
  const releve = rel => JSON.stringify({pages: rel.pages, marques: rel.marques, segs: rel.segs, masquees: rel.masquees});
  const ecartJ = (a, b) => {
    if (a === b) return '';
    let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
    return 'écart au caractère ' + i + ' : …' + a.slice(Math.max(0, i - 30), i + 50) + '… / …' + b.slice(Math.max(0, i - 30), i + 50) + '…';
  };
  const compte = c => (c ? c.calculs : '?') + ' calcul(s) et ' + (c ? c.reprises : '?') + ' reprise(s)';
  /* plan d'un témoin sur un releveur strict neuf, avec marques (comme l'aperçu), avec ou sans cache */
  const plan = (t, cache) => {
    const rel = strict();
    fige(() => signe(t.sig, () => V.pdfPlan(copie(t.d), t.fond, Object.assign({}, t.o, {cible: rel, marque: rel.marque}, cache ? {cacheFond: cache} : {}))));
    return rel;
  };

  /* (m) a. prepare : un début de relevé (une page, pile à 1, aucune marque ouverte), six ordres ; fondT : onze ordres qui changent
     l'épaisseur, les couleurs et la police, comme ceux du fond ; sonde : ce que notent ensuite un text sans setFont ni setTextColor
     (police, couleur ; épaisseur du trait en mode trait), un restoreGraphicsState suivi d'un text, une page ajoutée (état reporté) et la
     page 1 reprise */
  const NP = 6, NF = 11;
  const prepare = rel => { rel.setLineCap('round'); rel.setLineJoin('round'); rel.saveGraphicsState(); rel.rect(10, 10, 270, 180, null); rel.clip(); rel.discardPath(); };
  const fondT = rel => {
    rel.setDrawColor(150, 150, 150); rel.setLineWidth(.12); rel.lines([[1, 1], [2, 0]], 20, 20, [1, 1], 'S', false);
    rel.setDrawColor(125, 125, 125); rel.setLineWidth(.18); rel.setFillColor(236, 234, 230); rel.lines([[3, 0], [0, 3]], 30, 30, [1, 1], 'FD', true);
    rel.setFont('helvetica', 'italic'); rel.setFontSize(7); rel.setTextColor(60, 60, 60); rel.text('Rue Fictive', 40, 40, {angle: 12});
  };
  const sonde = rel => {
    rel.text('Sonde fictive', 50, 50); rel.text('Sonde fictive', 50, 52, {renderingMode: 'stroke'});
    rel.restoreGraphicsState(); rel.text('Sonde fictive', 50, 54); rel.text('Sonde fictive', 50, 56, {renderingMode: 'stroke'});
    rel.addPage('a4', 'landscape'); rel.text('Sonde fictive', 50, 58, {renderingMode: 'stroke'});
    rel.setPage(1); rel.text('Sonde fictive', 50, 60, {renderingMode: 'stroke'});
  };
  ctrl('(m) a. rel.reprise sur un releveur strict : un objet {repere, depuis, reprendre} qui ne note rien ; depuis rend null après une page ajoutée, une page ajoutée puis la page 1 reprise, une marque ouverte (au repère ou à la fin), une marque ouverte puis fermée, une marque masquee, la marque segs, un saveGraphicsState sans restoreGraphicsState, un restoreGraphicsState seul (pile plus basse), un repère forgé qui compte plus d\'ordres que la page ; reprendre refuse (false, rien de changé) null, un objet incomplet, une marque ouverte, un autre nombre de pages, une autre page, une autre profondeur de pile, un autre état (épaisseur, couleur du trait, couleur du texte, police) ; une reprise ajoute les objets mêmes, dans l\'ordre, et remet l\'état ; x reste figé', () => {
    const ko = [];
    const A = strict(), rp = A.reprise;
    if (!rp || typeof rp !== 'object' || ['repere', 'depuis', 'reprendre'].some(k => typeof rp[k] !== 'function')) return [false, 'rel.reprise n\'est pas un objet {repere, depuis, reprendre}'];
    if (Object.keys(rp).sort().join() !== 'depuis,repere,reprendre') ko.push('clés de rel.reprise : ' + Object.keys(rp).join(', '));
    /* 1. rien de noté, rien de changé : A (avec les appels) et B (sans) restent égaux, sonde comprise */
    const B = strict();
    prepare(A); prepare(B);
    const r = rp.repere();
    fondT(A); fondT(B);
    const x = rp.depuis(r), n1 = A.pages[0].ordres.length;
    if (rp.reprendre(null) !== false) ko.push('reprendre(null) ne rend pas false');
    rp.repere(); rp.depuis(r);
    if (A.pages[0].ordres.length !== n1 || n1 !== NP + NF) ko.push('repere, depuis ou reprendre refusé ont noté un ordre (' + n1 + ', puis ' + A.pages[0].ordres.length + ')');
    const RC = ['avant', 'marques', 'masquees', 'n', 'ouverte', 'page', 'pages', 'prof', 'segs'];
    if (!r || typeof r !== 'object' || RC.some(k => !(k in r))) ko.push('repère sans ' + RC.filter(k => !r || typeof r !== 'object' || !(k in r)).join(', '));
    else if (r.pages !== 1 || r.page !== 1 || r.n !== NP || r.marques !== 0 || r.masquees !== 0 || r.segs !== null || r.ouverte !== -1 || r.prof !== 1
      || !egal(r.avant, {et: {police: 'helvetica', style: 'normal', pt: 16, coul: null, ep: .200025}, jv: {ep: .200025, trait: null, cap: 1, join: 1}})) ko.push('repère : ' + court(r));
    if (!x || typeof x !== 'object') return [false, 'depuis rend ' + court(x)];
    if (x.pages !== 1 || x.page !== 1 || x.prof !== 1) ko.push('depuis : pages, page et prof ' + [x.pages, x.page, x.prof].join(', '));
    if (!Array.isArray(x.ordres) || x.ordres.length !== NF || x.ordres === A.pages[0].ordres || x.ordres.some((o, i) => o !== A.pages[0].ordres[NP + i])) ko.push('depuis : ordres autres que les onze ordres mêmes, dans un tableau neuf');
    if (!r || !egal(x.avant, r.avant)) ko.push('depuis : avant ' + court(x.avant) + ' au lieu de ' + court(r && r.avant));
    const apres = {et: {police: 'helvetica', style: 'italic', pt: 7, coul: [60, 60, 60], ep: .18}, jv: {ep: .18, trait: [125, 125, 125], cap: 1, join: 1}};
    if (!egal(x.apres, apres)) ko.push('depuis : apres ' + court(x.apres) + ' au lieu de ' + court(apres));
    sonde(A); sonde(B);
    const eAB = ecartJ(releve(A), releve(B)); if (eAB) ko.push('repere, depuis ou reprendre refusé ont changé le relevé ou l\'état : ' + eAB);
    [null, 5, {}, {pages: 1, page: 1, n: 0}].forEach(v => { if (A.reprise.depuis(v) !== null) ko.push('depuis(' + court(v) + ') ne rend pas null'); });

    /* 2. depuis rend null : [quoi, avant le repère, après fondT et avant depuis] ; les deux derniers cas sont des gardes en plus (prudence) */
    [
      ['une page ajoutée', null, rel => rel.addPage()],
      ['une page ajoutée puis la page 1 reprise', null, rel => { rel.addPage(); rel.setPage(1); }],
      ['une marque ouverte au repère', rel => rel.marque({k: 'etiq', id: 'F1'}), rel => rel.marque(null)],
      ['une marque ouverte à la fin', null, rel => rel.marque({k: 'etiq', id: 'F1'})],
      ['une marque ouverte puis fermée', null, rel => { rel.marque({k: 'etiq', id: 'F1'}); rel.text('Fictif', 5, 5); rel.marque(null); }],
      ['une marque masquee', null, rel => rel.marque({k: 'masquee', id: 'F2', txt: 'Fictif'})],
      ['la marque segs', null, rel => rel.marque({k: 'segs', liste: [[0, 0, 1, 1, 'F3']]})],
      ['un saveGraphicsState sans restoreGraphicsState', null, rel => rel.saveGraphicsState()],
      ['un restoreGraphicsState seul (pile plus basse qu\'au repère)', null, rel => rel.restoreGraphicsState()],
      ['un aller et retour entre deux pages (garde en plus)', rel => { rel.addPage(); rel.setPage(1); }, rel => { rel.setPage(2); rel.setPage(1); }],
      ['un restoreGraphicsState suivi d\'un saveGraphicsState (garde en plus)', null, rel => { rel.restoreGraphicsState(); rel.saveGraphicsState(); }]
    ].forEach(([quoi, av, ap]) => {
      const C = strict(); prepare(C); if (av) av(C);
      const rr = C.reprise.repere(); fondT(C); ap(C);
      const v = C.reprise.depuis(rr);
      if (v !== null) ko.push('depuis après ' + quoi + ' : ' + court(v && {pages: v.pages, page: v.page, prof: v.prof, n: v.ordres && v.ordres.length}));
    });
    /* un repère forgé qui compte un ordre de plus que la page : null (la page a moins d'ordres qu'au repère) ; témoin : le vrai repère */
    {
      const C = strict(); prepare(C);
      const rr = C.reprise.repere(); fondT(C);
      const v = C.reprise.depuis(Object.assign({}, rr, {n: NP + NF + 1})), v0 = C.reprise.depuis(rr);
      if (v !== null) ko.push('depuis, repère de ' + (NP + NF + 1) + ' ordres sur une page de ' + (NP + NF) + ' : ' + court(v && {n: v.ordres && v.ordres.length}));
      if (!v0 || !Array.isArray(v0.ordres) || v0.ordres.length !== NF) ko.push('depuis, témoin du repère forgé : ' + court(v0 && {n: v0.ordres && v0.ordres.length}));
    }

    /* 3. reprendre refuse : false, aucun ordre ni état changé (D avec l'appel, E sans : égaux, sonde comprise), x inchangé ; x2 : les mêmes
       ordres sur un relevé de deux pages, à la page 1 */
    const xJ = JSON.stringify(x), xO = x.ordres.slice();
    const A2 = strict(); prepare(A2); A2.addPage(); A2.setPage(1);
    const r2 = A2.reprise.repere(); fondT(A2);
    const x2 = A2.reprise.depuis(r2);
    if (!x2 || x2.pages !== 2 || x2.page !== 1) ko.push('depuis sur deux pages : ' + court(x2 && {pages: x2.pages, page: x2.page}));
    [
      ['null', null, null],
      ['un nombre', null, 5],
      ['un objet vide', null, {}],
      ['ordres hors d\'un tableau', null, Object.assign({}, x, {ordres: 'Fictif'})],
      ['avant absent', null, Object.assign({}, x, {avant: null})],
      ['avant sans et', null, Object.assign({}, x, {avant: {jv: x.avant && x.avant.jv}})],
      ['apres sans jv', null, Object.assign({}, x, {apres: {et: x.apres && x.apres.et}})],
      ['une marque ouverte', rel => rel.marque({k: 'etiq', id: 'F4'}), x, rel => rel.marque(null)],
      ['un autre nombre de pages', rel => { rel.addPage(); rel.setPage(1); }, x],
      ['une autre page', rel => rel.addPage(), x2],
      ['une autre profondeur de pile', rel => rel.saveGraphicsState(), x],
      ['une autre épaisseur', rel => rel.setLineWidth(.5), x],
      ['une autre couleur du trait', rel => rel.setDrawColor(9, 9, 9), x],
      ['une autre couleur du texte', rel => rel.setTextColor(9, 9, 9), x],
      ['une autre police', rel => rel.setFont('courier', 'normal'), x],
      ['une autre taille de texte', rel => rel.setFontSize(11), x],
      ['un autre bout de trait', rel => rel.setLineCap('butt'), x]
    ].forEach(([quoi, av, arg, ap]) => {
      const D = strict(), E = strict(); prepare(D); prepare(E); if (av){ av(D); av(E); }
      const n = D.pages.map(p => p.ordres.length).join(), v = D.reprise.reprendre(arg);
      if (v !== false) ko.push('reprendre (' + quoi + ') rend ' + court(v));
      if (D.pages.map(p => p.ordres.length).join() !== n) ko.push('reprendre (' + quoi + ') a noté des ordres');
      if (ap){ ap(D); ap(E); }
      sonde(D); sonde(E);
      const e = ecartJ(releve(D), releve(E)); if (e) ko.push('reprendre (' + quoi + ') a changé l\'état : ' + e);
    });
    if (JSON.stringify(x) !== xJ || x.ordres.length !== xO.length || x.ordres.some((o, i) => o !== xO[i])) ko.push('x changé par les refus');

    /* 4. une reprise : les objets mêmes, dans l'ordre, et l'état remis (G reprend, H refait fondT : égaux, sonde comprise) */
    const G = strict(), H = strict(); prepare(G); prepare(H);
    const ok = G.reprise.reprendre(x); fondT(H);
    if (ok !== true) ko.push('reprendre(x) rend ' + court(ok));
    const og = G.pages[0].ordres;
    if (og.length !== NP + NF || xO.some((o, i) => og[NP + i] !== o)) ko.push('reprise : ordres autres que ceux de x, les objets mêmes, dans l\'ordre');
    const eGH0 = ecartJ(releve(G), releve(H)); if (eGH0) ko.push('reprise : relevé autre que celui de fondT : ' + eGH0);
    sonde(G); sonde(H);
    const eGH = ecartJ(releve(G), releve(H)); if (eGH) ko.push('reprise : état autre que celui de fondT (sonde) : ' + eGH);

    /* 5. x figé : après une reprise, G2 change tout son état ; une deuxième reprise (G3) donne les mêmes ordres et le même état */
    const G2 = strict(), G3 = strict(), H3 = strict(); prepare(G2); prepare(G3); prepare(H3);
    G2.reprise.reprendre(x);
    G2.setLineWidth(.9); G2.setDrawColor(7, 7, 7); G2.setTextColor(8, 8, 8); G2.setFont('courier', 'bold'); G2.setFontSize(20); G2.setLineCap('butt'); G2.setLineJoin('bevel');
    const ok3 = G3.reprise.reprendre(x); fondT(H3);
    if (ok3 !== true) ko.push('deuxième reprise : ' + court(ok3));
    if (JSON.stringify(x) !== xJ || x.ordres.some((o, i) => o !== xO[i])) ko.push('x changé par une reprise ou par l\'état qui la suit');
    const g2 = G2.pages[0].ordres, g3 = G3.pages[0].ordres;
    if (xO.some((o, i) => g2[NP + i] !== o || g3[NP + i] !== o)) ko.push('deux reprises : ordres différents');
    sonde(G3); sonde(H3);
    const e3 = ecartJ(releve(G3), releve(H3)); if (e3) ko.push('deuxième reprise : état autre que celui de fondT : ' + e3);
    return [!ko.length, ko.join(' ; ')];
  });

  /* (m) b. les témoins des l. 113 et 114, et le premier avec le réseau fictif ; n0 : le premier ordre du fond (après discardPath) */
  [TEMOINS[0], TEMOINS[1], Object.assign({}, TEMOINS[0], {nom: TEMOINS[0].nom + ', réseau fictif', o: {mode: 'edl', reseau: RESEAU}})].forEach(t =>
    ctrl('(m) b. ' + t.nom + ' : avec o.cacheFond, le relevé est celui d\'un releveur sans cache, au calcul puis à la reprise (releveur neuf) ; à la reprise, les ordres du fond sont les objets mêmes du premier relevé, ceux du croquis sont neufs ; 1 calcul et 0 reprise, puis 1 et 1', () => {
      const ko = [], ref = releve(plan(t)), cache = {};
      const r1 = plan(t, cache), e1 = ecartJ(releve(r1), ref);
      if (e1) ko.push('au calcul : ' + e1);
      if (cache.calculs !== 1 || cache.reprises !== 0) ko.push('après le calcul : ' + compte(cache));
      const r2 = plan(t, cache), e2 = ecartJ(releve(r2), ref);
      if (e2) ko.push('à la reprise : ' + e2);
      if (cache.calculs !== 1 || cache.reprises !== 1) ko.push('après la reprise : ' + compte(cache));
      const p1 = r1.pages[0].ordres, n0 = p1.findIndex(o => o.m === 'discardPath') + 1;
      const fo = cache.releve && Array.isArray(cache.releve.ordres) ? cache.releve.ordres : null, nF = fo ? fo.length : -1;
      if (!(nF > 0) || p1.indexOf(fo[0]) !== n0 || fo.some((o, i) => p1[n0 + i] !== o)) ko.push('ordres du fond gardés : ' + nF + ', à partir de l\'ordre ' + (nF > 0 ? p1.indexOf(fo[0]) : '?') + ' au lieu de ' + n0);
      else {
        const vus = new Set(); r1.pages.forEach(p => p.ordres.forEach(o => vus.add(o)));
        let memes = 0, vieux = 0;
        r2.pages.forEach((p, k) => p.ordres.forEach((o, i) => {
          if (k === 0 && i >= n0 && i < n0 + nF){ if (o === p1[i]) memes++; }
          else if (vus.has(o)) vieux++;
        }));
        if (memes !== nF) ko.push('à la reprise, ' + memes + ' ordres du fond sur ' + nF + ' sont les objets mêmes');
        if (vieux) ko.push('à la reprise, ' + vieux + ' ordres du croquis viennent du premier relevé');
      }
      return [!ko.length, ko.length ? ko.join(' ; ') : nF + ' ordres du fond repris sur ' + p1.length + ' en page 1'];
    }));

  /* (m) c. échelle fixée à 200 ; pour chaque cas, sur un cache neuf : le plan d'avant (calculé), puis le plan changé, qui recalcule (ou
     reprend, pour l'étiquette), puis le plan changé encore, repris ; relevé toujours égal à celui d'un releveur sans cache. La clé vue du
     dehors (fonctions publiques) ne change que par l'élément visé (la rotation du croquis de démonstration déplace aussi le centre, pas
     celle d'un croquis d'un seul regard) ; le plan changé diffère du plan d'avant, sauf pour l'autre fond ou réseau de même contenu */
  ctrl('(m) c. chaque élément de la clé, changé seul, fait recalculer (calculs + 1, reprises inchangées, relevé égal à celui d\'un releveur sans cache) : échelle, centre (un objet déplacé), rotation (avec le centre, puis seule), visibilité d\'un calque, style d\'un calque, un trait ou un texte ajouté au fond (sa révision), origine du fond (offF), origine du réseau seule (offR), réseau ajouté puis retiré, autre fond de même contenu, autre réseau de même contenu, o.fond à false ; une étiquette déplacée est reprise', () => {
    const ko = [];
    const base = (fond, o) => ({nom: 'base', d: Object.assign(copie(demoF), {echelle: 200}), fond: fond, o: Object.assign({mode: 'edl'}, o)});
    /* croquis d'un seul regard à l'origine du fond : son emprise est un point, le centre ne bouge pas quand le plan tourne */
    const unRegard = fond => ({nom: 'un regard', d: Object.assign(doc({o: [['R1', 'regard', 0, 0]]}), {origine: {x: fond.origine.x, y: fond.origine.y}, echelle: 200}), fond: fond, o: {mode: 'edl'}});
    const avec = (t, f) => { const u = {nom: t.nom, d: copie(t.d), fond: t.fond, o: Object.assign({}, t.o)}; f(u); return u; };
    const ids = new Map(), id = v => { if (!v) return null; if (!ids.has(v)) ids.set(v, ids.size + 1); return ids.get(v); };
    const cleVue = t => {
      const d = copie(t.d), b = V.emprisePlan(d, null, t.o.mode);
      return {echelle: V.echellePlan(d, t.o.mode), rot: d.rot || 0, centre: [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2],
        offF: t.fond ? V.decalageFond(t.fond, d) : null, offR: t.o.reseau ? V.decalageFond(t.o.reseau, d) : null, imprime: t.o.fond !== false,
        fond: id(t.fond), reseau: id(t.o.reseau), calques: t.fond ? t.fond.calques.map(c => (c.vis ? 1 : 0) + ':' + c.style).join() : '',
        contenu: t.fond ? [t.fond.L.length, t.fond.xy.length, t.fond.T.length, t.fond.calques.length].join() : ''};
    };
    /* ajouts en place sur un fond propre, près de la boîte du croquis (un point du croquis moins le décalage du fond : le même point dans le
       fond) : un trait de deux sommets sur le calque du bâti dur (xy, un Float32Array, est remplacé par un tableau plus long), un texte sur
       celui des numéros de voie */
    const auFond = t => { const b = t.d.el.find(e => e.k === 'pt' && e.t === 'boite'), off = V.decalageFond(t.fond, t.d); return {x: b.x - off.x, y: b.y - off.y}; };
    const ajouterTrait = t => {
      const f = t.fond, p = auFond(t), n = f.xy.length / 2, xy = new Float32Array(f.xy.length + 4);
      xy.set(f.xy); xy[2 * n] = p.x - 3; xy[2 * n + 1] = p.y + 2; xy[2 * n + 2] = p.x + 3; xy[2 * n + 3] = p.y + 2;
      f.xy = xy; f.L.push({c: f.calques.findIndex(c => c.style === 'bati'), aci: 7, rgb: null, d: n, n: 2, f: 0});
    };
    const ajouterTexte = t => {
      const f = t.fond, p = auFond(t);
      f.T.push({c: f.calques.findIndex(c => c.style === 'numvoie'), aci: 7, rgb: null, x: p.x, y: p.y + 4, h: 2, r: 0, t: '99', ha: 0, va: 0, wf: 1});
    };
    const fondC = relu();
    /* [quoi, plan d'avant, plan changé, éléments de la clé vue qui changent, le plan change, repris] */
    [
      ['l\'échelle (200, puis 250)', () => base(fondC), de => avec(de, u => { u.d.echelle = 250; }), ['echelle'], true, false],
      ['le centre (un regard déplacé de 50 m)', () => base(fondC), de => avec(de, u => { u.d.el.find(e => e.k === 'pt' && e.t === 'regard').x += 50; }), ['centre'], true, false],
      ['la rotation (+ 0,3 rad)', () => base(fondC), de => avec(de, u => { u.d.rot = (u.d.rot || 0) + .3; }), ['rot', 'centre'], true, false],
      ['la rotation seule (croquis d\'un regard à l\'origine : le centre ne bouge pas)', () => unRegard(fondC), de => avec(de, u => { u.d.rot = .3; }), ['rot'], true, false],
      ['la visibilité d\'un calque (fond propre)', () => base(relu()), de => { de.fond.calques[0].vis = false; return avec(de, () => {}); }, ['calques'], true, false],
      ['le style d\'un calque (fond propre : le bâti dur passé en parcelle)', () => base(relu()), de => { de.fond.calques[de.fond.calques.findIndex(c => c.style === 'bati')].style = 'parcelle'; return avec(de, () => {}); }, ['calques'], true, false],
      ['un trait ajouté au fond (fond propre)', () => base(relu()), de => { ajouterTrait(de); return avec(de, () => {}); }, ['contenu'], true, false],
      ['un texte ajouté au fond (fond propre)', () => base(relu()), de => { ajouterTexte(de); return avec(de, () => {}); }, ['contenu'], true, false],
      ['l\'origine du fond (offF)', () => base(fondC), de => avec(de, u => { u.d.origine = {x: u.d.origine.x + 1, y: u.d.origine.y}; }), ['offF'], true, false],
      ['l\'origine du réseau, seule (sans fond : offF reste null)', () => base(null, {reseau: RESEAU}), de => avec(de, u => { u.d.origine = {x: u.d.origine.x + 3, y: u.d.origine.y}; }), ['offR'], true, false],
      ['le réseau ajouté', () => base(fondC), de => avec(de, u => { u.o.reseau = RESEAU; }), ['offR', 'reseau'], true, false],
      ['le réseau retiré', () => base(fondC, {reseau: RESEAU}), de => avec(de, u => { delete u.o.reseau; }), ['offR', 'reseau'], true, false],
      ['un autre fond de même contenu (relu)', () => base(fondC), de => avec(de, u => { u.fond = relu(); }), ['fond'], false, false],
      ['un autre réseau de même contenu (relu)', () => base(fondC, {reseau: RESEAU}), de => avec(de, u => { u.o.reseau = V.lireFondDxf(Buffer.from(V.demoDxf(), 'utf8'), 'Réseau fictif', 'reseau'); }), ['reseau'], false, false],
      ['o.fond à false', () => base(fondC), de => avec(de, u => { u.o.fond = false; }), ['imprime'], true, false],
      ['une étiquette déplacée (e.lab, reprise)', () => base(fondC), de => avec(de, u => { u.d.el.find(e => e.k === 'pt' && e.t === 'boite').lab = {dx: 3, dy: -2, main: true}; }), [], true, true]
    ].forEach(([quoi, faireDe, faireVers, att, change, repris]) => {
      const de = faireDe(), cache = {}, k0 = cleVue(de), refDe = releve(plan(de));
      plan(de, cache);
      const c0 = cache.calculs, p0 = cache.reprises;
      const vers = faireVers(de), k1 = cleVue(vers);
      const diffs = Object.keys(k0).filter(k => JSON.stringify(k0[k]) !== JSON.stringify(k1[k]));
      if (diffs.join() !== att.join()) ko.push(quoi + ' : la clé vue du dehors change par ' + (diffs.join(', ') || 'rien') + ' au lieu de ' + (att.join(', ') || 'rien'));
      const refV = releve(plan(vers));
      if (change === (refV === refDe)) ko.push(quoi + (change ? ' : le plan ne change pas (contrôle sans portée)' : ' : le plan change'));
      const e1 = ecartJ(releve(plan(vers, cache)), refV);
      if (e1) ko.push(quoi + ' : ' + e1);
      const dc = cache.calculs - c0, dp = cache.reprises - p0;
      if (repris ? dc !== 0 || dp !== 1 : dc !== 1 || dp !== 0) ko.push(quoi + ' : ' + dc + ' calcul(s) et ' + dp + ' reprise(s) de plus au lieu de ' + (repris ? '0 et 1' : '1 et 0'));
      if (!repris){
        const e2 = ecartJ(releve(plan(vers, cache)), refV);
        if (e2) ko.push(quoi + ', encore : ' + e2);
        if (cache.calculs - c0 !== 1 || cache.reprises - p0 !== 1) ko.push(quoi + ', encore : ' + compte(cache) + ' (reprise attendue)');
      }
    });
    return [!ko.length, ko.join(' ; ')];
  });

  /* (m) d. garde, qui passe aussi sur la base : sur le vrai jsPDF (espion), o.cacheFond ne change rien */
  ctrl('(m) d. garde : sur le vrai jsPDF (espion), pdfPlan avec o.cacheFond donne les mêmes ordres que sans lui, deux fois de suite ; aucun nom lu n\'est reprise ; le cache reste un objet sans clé', () => {
    const ko = [];
    [TEMOINS[0], TEMOINS[1], Object.assign({}, TEMOINS[0], {nom: TEMOINS[0].nom + ', réseau fictif', o: {mode: 'edl', reseau: RESEAU}})].forEach(t => {
      const cache = {}, s0 = espion(() => signe(t.sig, () => V.pdfPlan(copie(t.d), t.fond, t.o)));
      for (let k = 0; k < 2; k++){
        const s = espion(() => signe(t.sig, () => V.pdfPlan(copie(t.d), t.fond, Object.assign({}, t.o, {cacheFond: cache}))));
        const e = ecartOrdres(s.pages, s0.pages); if (e) ko.push(t.nom + ' : ' + e);
        if (s.noms.has('reprise')) ko.push(t.nom + ' : reprise lue');
        if (s.n !== 1) ko.push(t.nom + ' : ' + s.n + ' documents jsPDF');
      }
      if (Object.keys(cache).length) ko.push(t.nom + ' : cache écrit (' + Object.keys(cache).join(', ') + ')');
    });
    return [!ko.length, ko.join(' ; ')];
  });
}

/* (n) notice du croquis (m177) : tant que le bouton « Espacer » (P3) n'était pas dans l'aperçu, la notice ne le nommait pas. Depuis
   m181, croquis.js a le libellé 'Espacer' et la notice le nomme : elle le nomme si et seulement si croquis.js a le libellé. */
ctrl('(n) notice du croquis : croquis/LISEZMOI.txt nomme « Espacer » si et seulement si croquis.js a ce libellé (le bouton de P3, depuis m181)', () => {
  const fs = require('fs'), path = require('path'), dir = require('./charger.js').dossierApp();
  const src = fs.readFileSync(path.join(dir, 'croquis', 'croquis.js'), 'utf8');
  const notice = fs.readFileSync(path.join(dir, 'croquis', 'LISEZMOI.txt'), 'utf8');
  const bouton = /['">]Espacer['"<]/.test(src), nomme = /Espacer/.test(notice);
  return [bouton === nomme, bouton ? (nomme ? 'croquis.js a le libellé « Espacer », la notice le nomme' : 'croquis.js a le libellé « Espacer », la notice ne le nomme pas')
    : nomme ? 'la notice le nomme, croquis.js ne l\'a pas' : ''];
});

/* (o) objet hors du cadre (m178 ; question 11.5, option a) : une étiquette ou une bulle posée d'office (statut 'office', 'collecteur' ou
   'ecart'), dont l'ancre est hors du cadre (bords compris dedans) et dont aucun morceau n'entre dans le cadre de plus de 0,3 mm, est
   ignorée comme son objet : forme null, ni coupe ni paire. Une marque placée à la main, sans statut ou sans ancre, un texte libre, une
   ancre sur le bord, un morceau qui se voit : comptés comme avant. Les contrôles qui attendent une marque ignorée sont à part de ceux qui
   attendent une marque comptée. Relevés écrits à la main (releveur strict, sans découpe : cadre [7, 7, 212, 199] ; lignes de 8 pt, une
   par text()) et plans construits de (e). Depuis m179 (question 13, option a), la règle lit le champ objHors que pdfPlan pose sur chaque
   étiquette et chaque bulle : aLaMain donne à toute étiquette ou bulle écrite à la main qui a une ancre celui que pdfPlan donnerait à la
   marque d'un point, !dansCadre(A) (bords compris) ; une marque sans ancre n'en reçoit pas, et une marque qui donne déjà la clé objHors
   (même indéfinie, pour (p) e) la garde telle quelle. Les attentes de (o) ne changent pas. m180 : q.o (facultatif), une liste d'ordres
   [nom, [arguments]] appelés sur le releveur dans la marque, avant les lignes de texte (le dessin d'un symbole, pour (q)). */
const dansCadre = P => P.x >= 7 && P.x <= 212 && P.y >= 7 && P.y <= 199;
function aLaMain(Q){
  const r = V.releveurPdf(J0, {strict: true});
  Q.forEach(q => {
    const m = (q.m.k === 'etiq' || q.m.k === 'bulle') && q.m.A && !('objHors' in q.m) ? Object.assign({}, q.m, {objHors: !dansCadre(q.m.A)}) : q.m;
    r.marque(m); if (q.o) q.o.forEach(([nom, a]) => r[nom](...a)); if (q.l){ r.setFontSize(8); q.l.forEach(([t, x, y]) => r.text(t, x, y)); } r.marque(null);
  });
  return {rel: r, c: V.chevauchementsPlan(r), i: id => r.marques.findIndex(m => m.id === id || m.cle === id)};
}
/* lignes de texte d'une marque, dans l'ordre (largeur imprimée l.w comprise) */
const lignesDe = (p, i) => [].concat(...p.rel.marques[i].ordres.map(j => p.rel.pages[0].ordres[j]).filter(o => o.m === 'text').map(o => o.lignes));
/* pénétration d'un morceau dans le cadre [7, 7, 212, 199] (penetre d'A17 contre la boîte du cadre) */
const entreRC = f => f.c ? f.c[2] - Math.hypot(Math.max(7 - f.c[0], 0, f.c[0] - 212), Math.max(7 - f.c[1], 0, f.c[1] - 199))
  : Math.min(Math.min(f.b[2], 212) - Math.max(f.b[0], 7), Math.min(f.b[3], 199) - Math.max(f.b[1], 7));
const ignoreeDe = (p, i) => i >= 0 && p.c.formes[i] === null && !p.c.coupes.some(x => x.i === i) && !p.c.paires.some(x => x.a === i || x.b === i);
const coupeDe = (p, i) => p.c.coupes.find(x => x.i === i);
const comptee = (p, i) => i >= 0 && !!p.c.formes[i] && !!coupeDe(p, i);
const off = d => d.el.forEach(e => { e.lab = null; });
/* plans construits : celui de tests/navigateur/apercu.js (horsPage, étiquettes posées d'office ; A et Z loin du cadre, B à cheval), celui
   de (e) « sans chevauchement » avec un troisième regard loin (loin), deux étiquettes au-delà des bords gauche et droit (coupe2, placées à
   la main ou posées d'office), l'étiquette sur le « N » de (e) (nord), une bulle d'un regard au-delà du bord droit (bulle) */
const horsPage = () => plan([['A', 'regard', -5, 0, {etiq: 'Regard fictif A'}], ['B', 'regard', 5, 0, {etiq: 'Regard fictif B'}], ['Z', 'regard', 60, 0, {etiq: 'Regard fictif Z'}]], off);
const loin = () => plan([['A', 'regard', -5, 0, {etiq: 'Regard fictif A'}], ['B', 'regard', 5, 0, {etiq: 'Regard fictif B'}], ['Z', 'regard', 60, 0]], d => { lab(d, 'A', null); lab(d, 'B', null); });
const coupe2 = main => plan([['Cc', 'regard', 20.6, 0.6, {etiq: 'Regard fictif C'}], ['Cs', 'regard', -20.6, -0.6, {etiq: 'Regard fictif D'}]],
  d => { lab(d, 'Cc', Object.assign({dx: 2, dy: 0}, main ? {main: true} : {})); lab(d, 'Cs', Object.assign({dx: -2, dy: 0}, main ? {main: true} : {})); });
const nord = () => plan([['Hn', 'regard', 21.1, 18.7, {etiq: 'Regard N'}], ['Hs', 'regard', -21.1, -18.7]], d => lab(d, 'Hn', {dx: -2.8, dy: 0}));
const bulle = b => plan([['Bc', 'regard', 24, 0.6], ['Bs', 'regard', -20.6, -0.6]], d => { d.anomManu = [manu('Bc', b)]; });
const vu = (p, i) => { const m = p.rel.marques[i] || {}; return (m.id || m.cle) + ' ' + m.statut + ' ' + court(m.A) + ' forme ' + (p.c.formes[i] ? 'oui' : 'null'); };

ctrl('(o) a : étiquettes écrites à la main aux statuts office, collecteur et ecart, entièrement hors du cadre, ancre hors du cadre (à droite, à 1e-6 mm du bord gauche, à 1e-6 mm sous le bas) : forme null, ni coupe ni paire', () => {
  const p = aLaMain([
    {m: {k: 'etiq', id: 'O', A: {x: 225, y: 100}, statut: 'office', support: null}, l: [['Regard fictif O', 230, 100]]},
    {m: {k: 'etiq', id: 'C', A: {x: 225, y: 120}, statut: 'collecteur'}, l: [['Collecteur fictif', 230, 120]]},
    {m: {k: 'etiq', id: 'E', A: {x: 225, y: 140}, statut: 'ecart'}, l: [['Regard fictif E', 230, 140]]},
    {m: {k: 'etiq', id: 'G', A: {x: 7 - 1e-6, y: 60}, statut: 'office'}, l: [['Regard fictif G', -30, 60]]},
    {m: {k: 'etiq', id: 'H', A: {x: 100, y: 199 + 1e-6}, statut: 'office'}, l: [['Regard fictif H', 100, 203]]}]);
  const ids = ['O', 'C', 'E', 'G', 'H'], ko = ids.filter(id => !ignoreeDe(p, p.i(id)));
  const dehors = ids.every(id => lignesDe(p, p.i(id)).length === 1 && p.c.formes.length === 5);
  return [!ko.length && dehors, (ko.length ? 'comptées : ' + ko.map(id => vu(p, p.i(id))).join(', ') + ' ; ' : '') + dit(p.c)];
});
ctrl('(o) a : par pdfPlan, l\'étiquette de « Lo » (TEMOINS[3]) et celles de A et de Z du plan horsPage, posées d\'office, objets hors du cadre : forme null, ni coupe ni paire', () => {
  const t = chevDe(TEMOINS[3]), lo = t.rel.marques.findIndex(m => m.k === 'etiq' && m.id === 'Lo'), h = horsPage(), ko = [];
  if (!ignoreeDe(t, lo)) ko.push('Lo : ' + vu(t, lo));
  ['A', 'Z'].forEach(id => { const i = h.i('etiq', id), m = h.rel.marques[i];
    if (!ignoreeDe(h, i) || m.statut !== 'office' || dansCadre(m.A)) ko.push(id + ' : ' + vu(h, i)); });
  return [lo >= 0 && t.rel.marques[lo].statut === 'office' && !ko.length, ko.join(' ; ') + ' ; horsPage : ' + dit(h.c)];
});
ctrl('(o) b : un morceau se voit (il entre dans le cadre de plus de 0,3 mm) : une ligne qui entre de 1 mm (office, ecart), deux lignes dont la seconde entre de 1,593 mm (collecteur), l\'étiquette de B de horsPage : forme gardée, coupée (d exact)', () => {
  const em = 8 * MM, ko = [];
  const p = aLaMain([
    {m: {k: 'etiq', id: 'O', A: {x: 216, y: 100}, statut: 'office'}, l: [['Regard fictif O', 211, 100]]},
    {m: {k: 'etiq', id: 'E', A: {x: 216, y: 120}, statut: 'ecart'}, l: [['Regard fictif E', 211, 120]]},
    {m: {k: 'etiq', id: 'C', A: {x: 100, y: 3}, statut: 'collecteur'}, l: [['Collecteur fictif', 100, 2], ['sur deux lignes', 100, 8]]}]);
  ['O', 'E'].forEach(id => { const i = p.i(id), F = p.c.formes[i], cp = coupeDe(p, i), w = i >= 0 ? lignesDe(p, i)[0].w : NaN;
    if (!F || F.length !== 1 || Math.abs(entreRC(F[0]) - 1) > 1e-9 || !cp || Math.abs(cp.d - (w - 1)) > 1e-9) ko.push(id + ' : ' + court(F) + ' ' + court(cp) + ' w ' + w); });
  const c = p.i('C'), Fc = p.c.formes[c], cc = coupeDe(p, c);
  if (!Fc || Fc.length !== 2 || entreRC(Fc[0]) > 0 || Math.abs(entreRC(Fc[1]) - (1 + .21 * em)) > 1e-9 || Math.abs(1 + .21 * em - 1.593) > 5e-4 || !cc || Math.abs(cc.d - (5 + .72 * em)) > 1e-9)
    ko.push('C : ' + court(Fc) + ' ' + court(cc));
  const h = horsPage(), b = h.i('etiq', 'B'), mb = h.rel.marques[b], Fb = h.c.formes[b];
  if (!mb || mb.statut !== 'office' || dansCadre(mb.A) || !Fb || !(Math.max(...Fb.map(entreRC)) > .3) || !comptee(h, b)) ko.push('B : ' + vu(h, b) + ' ' + court(coupeDe(h, b)));
  return [!ko.length && p.c.coupes.length === 3 && !p.c.paires.length, ko.join(' ; ') + ' ; ' + dit(p.c)];
});
ctrl('(o) b : étiquette posée d\'office tombée en entier dans le cadre, son objet dehors (plan de (e) sur le « N ») : forme gardée, sa paire avec la rose du nord, aucune coupe', () => {
  const p = nord(), a = p.i('etiq', 'Hn'), b = p.i('fixe', 'nord'), m = p.rel.marques[a] || {};
  return [a >= 0 && m.statut === 'office' && m.A && !dansCadre(m.A) && !!p.c.formes[a] && p.c.paires.length === 1 && p.c.paires[0].a === a && p.c.paires[0].b === b && !p.c.coupes.length,
    vu(p, a) + ' ; ' + dit(p.c)];
});
ctrl('(o) c : comptées comme avant, entièrement hors du cadre : étiquette et bulle placées à la main, étiquette sans statut ou sans ancre, textes libres (main, office), ancre sur le bord gauche ou bas, coupe2 placé à la main, bulle placée à la main par pdfPlan : forme gardée, coupée', () => {
  const p = aLaMain([
    {m: {k: 'etiq', id: 'M', A: {x: 225, y: 30}, statut: 'main'}, l: [['Regard fictif M', 230, 30]]},
    {m: {k: 'bulle', cle: 'b1', id: 'b1', num: 1, A: {x: 225, y: 50}, cx: 230, cy: 50, r: 2.1, R: 1, statut: 'main'}},
    {m: {k: 'etiq', id: 'S', A: {x: 225, y: 70}}, l: [['Regard fictif S', 230, 70]]},
    {m: {k: 'etiq', id: 'N', statut: 'office'}, l: [['Regard fictif N', 230, 90]]},
    {m: {k: 'tx', id: 'T1', A: {x: 225, y: 110}, statut: 'main'}, l: [['Texte fictif', 230, 110]]},
    {m: {k: 'tx', id: 'T2', A: {x: 225, y: 130}, statut: 'office'}, l: [['Texte fictif', 230, 130]]},
    {m: {k: 'etiq', id: 'G', A: {x: 7, y: 60}, statut: 'office'}, l: [['Regard fictif G', -30, 60]]},
    {m: {k: 'etiq', id: 'H', A: {x: 100, y: 199}, statut: 'collecteur'}, l: [['Regard fictif H', 100, 203]]}]);
  const ids = ['M', 'b1', 'S', 'N', 'T1', 'T2', 'G', 'H'], ko = ids.filter(id => { const i = p.i(id);
    return !comptee(p, i) || p.c.formes[i].some(f => entreRC(f) > 0); });
  const q = coupe2(true), qi = ['Cc', 'Cs'].map(id => q.i('etiq', id));
  if (q.c.paires.length || q.c.coupes.length !== 2 || !qi.every(i => i >= 0 && q.rel.marques[i].statut === 'main' && comptee(q, i))) ko.push('coupe2 : ' + dit(q.c));
  const u = bulle({dx: 0.6, dy: 0}), ub = u.i('bulle', 'm1'), mu = u.rel.marques[ub] || {};
  if (mu.statut !== 'main' || !mu.A || dansCadre(mu.A) || !comptee(u, ub) || entreRC(u.c.formes[ub][0]) > 0) ko.push('bulle : ' + vu(u, ub) + ' ; ' + dit(u.c));
  return [!ko.length && p.c.coupes.length === 8 && !p.c.paires.length, ko.map(x => p.i(x) >= 0 ? vu(p, p.i(x)) : x).join(' ; ') + ' ; ' + dit(p.c)];
});
ctrl('(o) d : bulles posées d\'office près d\'un regard au-delà du bord droit, par pdfPlan (sans place : office ; écartée : ecart) et écrites à la main (office, collecteur), le cadre les masque en entier : forme null, ni coupe ni paire', () => {
  const ko = [];
  [[undefined, 'office'], [{dx: 0.6, dy: 0, ecart: true}, 'ecart']].forEach(([b, st]) => {
    const u = bulle(b), i = u.i('bulle', 'm1'), m = u.rel.marques[i] || {};
    if (m.statut !== st || !m.A || dansCadre(m.A) || !ignoreeDe(u, i) || u.c.coupes.length) ko.push(st + ' : ' + vu(u, i) + ' ; ' + dit(u.c));
  });
  const p = aLaMain([
    {m: {k: 'bulle', cle: 'b1', id: 'b1', num: 1, A: {x: 225, y: 50}, cx: 230, cy: 50, r: 2.1, R: 1, statut: 'office'}},
    {m: {k: 'bulle', cle: 'b2', id: 'b2', num: 2, A: {x: 225, y: 70}, cx: 230, cy: 70, r: 2.1, R: 1, statut: 'collecteur'}}]);
  ['b1', 'b2'].forEach(id => { if (!ignoreeDe(p, p.i(id))) ko.push(vu(p, p.i(id))); });
  return [!ko.length, ko.join(' ; ') + ' ; ' + dit(p.c)];
});
ctrl('(o) e : seuil de 0,3 mm : une étiquette et une bulle posées d\'office, ancre dehors, qui n\'entrent que de 0,25 mm dans le cadre sont ignorées (forme null, ni coupe ni paire)', () => {
  const q = .25, p = aLaMain([
    {m: {k: 'etiq', id: 'O', A: {x: 216, y: 100}, statut: 'office'}, l: [['Regard fictif O', 212 - q, 100]]},
    {m: {k: 'bulle', cle: 'b1', id: 'b1', num: 1, A: {x: 220, y: 130}, cx: 212 + 2.225 - q, cy: 130, r: 2.1, R: 1, statut: 'office'}}]);
  return [ignoreeDe(p, p.i('O')) && ignoreeDe(p, p.i('b1')), vu(p, p.i('O')) + ' ; ' + vu(p, p.i('b1')) + ' ; ' + dit(p.c)];
});
ctrl('(o) e : seuil de 0,3 mm : les mêmes qui entrent de 0,35 mm sont comptées, coupées (d = largeur − 0,35 mm ; 4,45 − 0,35 mm)', () => {
  const q = .35, p = aLaMain([
    {m: {k: 'etiq', id: 'O', A: {x: 216, y: 100}, statut: 'office'}, l: [['Regard fictif O', 212 - q, 100]]},
    {m: {k: 'bulle', cle: 'b1', id: 'b1', num: 1, A: {x: 220, y: 130}, cx: 212 + 2.225 - q, cy: 130, r: 2.1, R: 1, statut: 'office'}}]);
  const o = p.i('O'), b = p.i('b1'), w = o >= 0 ? lignesDe(p, o)[0].w : NaN, co = coupeDe(p, o), cb = coupeDe(p, b);
  const bon = comptee(p, o) && comptee(p, b) && Math.abs(entreRC(p.c.formes[o][0]) - q) < 1e-9 && Math.abs(entreRC(p.c.formes[b][0]) - q) < 1e-9
    && Math.abs(co.d - (w - q)) < 1e-9 && Math.abs(cb.d - (4.45 - q)) < 1e-9 && !p.c.paires.length;
  return [bon, 'w ' + w + ' ; ' + dit(p.c)];
});
ctrl('(o) f : une marque ignorée n\'a aucune paire : deux étiquettes posées d\'office hors du cadre qui se recouvrent, une étiquette posée d\'office sur la part d\'un symbole (centre dans le cadre) qui dépasse du bord : ni paire ni coupe', () => {
  const p = aLaMain([
    {m: {k: 'etiq', id: 'P', A: {x: 225, y: 100}, statut: 'office'}, l: [['Regard fictif P', 230, 100]]},
    {m: {k: 'etiq', id: 'Q', A: {x: 226, y: 101}, statut: 'office'}, l: [['Regard fictif Q', 231, 101]]}]);
  const s = aLaMain([
    {m: {k: 'symb', id: 'S', A: {x: 211, y: 150}, R: 2}},
    {m: {k: 'etiq', id: 'T', A: {x: 216, y: 150}, statut: 'office'}, l: [['Regard fictif T', 212.4, 150.5]]}]);
  const bon = ignoreeDe(p, p.i('P')) && ignoreeDe(p, p.i('Q')) && !p.c.paires.length && !p.c.coupes.length
    && ignoreeDe(s, s.i('T')) && !!s.c.formes[s.i('S')] && !s.c.paires.length && !s.c.coupes.length;
  return [bon, dit(p.c) + ' / ' + dit(s.c)];
});
ctrl('(o) f : les mêmes placées à la main : une paire et deux coupes ; la paire avec le symbole (p = 0,6 mm) et la coupe de l\'étiquette', () => {
  const p = aLaMain([
    {m: {k: 'etiq', id: 'P', A: {x: 225, y: 100}, statut: 'main'}, l: [['Regard fictif P', 230, 100]]},
    {m: {k: 'etiq', id: 'Q', A: {x: 226, y: 101}, statut: 'main'}, l: [['Regard fictif Q', 231, 101]]}]);
  const s = aLaMain([
    {m: {k: 'symb', id: 'S', A: {x: 211, y: 150}, R: 2}},
    {m: {k: 'etiq', id: 'T', A: {x: 216, y: 150}, statut: 'main'}, l: [['Regard fictif T', 212.4, 150.5]]}]);
  const a = p.i('P'), b = p.i('Q'), si = s.i('S'), ti = s.i('T');
  const bon = p.c.paires.length === 1 && p.c.paires[0].a === a && p.c.paires[0].b === b && p.c.coupes.length === 2 && comptee(p, a) && comptee(p, b)
    && s.c.paires.length === 1 && s.c.paires[0].a === si && s.c.paires[0].b === ti && Math.abs(s.c.paires[0].p - .6) < 1e-9
    && s.c.coupes.length === 1 && comptee(s, ti);
  return [bon, dit(p.c) + ' / ' + dit(s.c)];
});
/* comptes (paires, coupes) qui changent avec m178 : l'étiquette de « Lo » de TEMOINS[3], celles de A et de Z de horsPage, celle de A de
   loin et celles de coupe2 posé d'office ne sont plus coupées. m180 (question 11.4, option a) : TEMOINS[3] passe de 1 à 2 paires,
   l'étiquette de R1 touchant le carré tracé du regard, tourné avec le plan (rot 0,5) et élargi de son demi-trait (p = 0,497 ; contre
   l'ancien carré ± R, droit : −0,124) ; voir (q) g. m219 (Q23 a) : TEMOINS[3] revient à 1 paire, le tuyau L7 « Projet », que l'état
   des lieux ne dessine pas, ne gênant plus l'étiquette de R1, posée d'office : elle quitte le carré du regard. m243 (H15) : encore
   1 paire, une autre : l'étiquette de la descente De, posée d'office, quitte le texte libre X1 (p = 1,595), devenu un obstacle, pour la
   bulle du WC, placée à la main (1,399 ; les étiquettes ne tiennent pas compte des bulles) */
ctrl('(o) g : comptes qui changent avec m178 : TEMOINS[3] 1 paire (1 avant m180, 2 de m180 à m219, voir (q) g), 0 coupe ; horsPage 0, 1 (l\'étiquette de B) ; loin 0, 1 (B) ; coupe2 posé d\'office 0, 0', () => {
  const t = chevDe(TEMOINS[3]), h = horsPage(), l = loin(), q = coupe2(false);
  const n = P => [P.c.paires.length, P.c.coupes.length].join('/');
  const vus = [n(t), n(h), n(l), n(q)], bon = vus.join(' ') === '1/0 0/1 0/1 0/0' && h.c.coupes[0].i === h.i('etiq', 'B') && l.c.coupes[0].i === l.i('etiq', 'B');
  return [bon, vus.join(' ') + ' ; horsPage : ' + dit(h.c) + ' ; loin : ' + dit(l.c)];
});
/* comptes que m178 ne change pas. m180 (question 11.4, option a) en change trois : TEMOINS[0] et TEMOINS[2] passent de 1 à 3 paires (la
   bulle de la boîte contre son carré tracé, tourné avec le plan et élargi de son demi-trait : p = 0,375, contre 0,240 ; la bulle du
   point de test contre son drapeau, qui monte à 3,4 mm : 0,766, contre −0,575), TEMOINS[4] de 5 à 6 (l'étiquette de R1 contre le carré
   du regard, tourné avec le plan : 0,497, contre −0,124). m186 en change deux : TEMOINS[1] passe de 3 à 2 paires (l'étiquette du tuyau
   « à supprimer » n'est plus imprimée, ni sa paire avec la bulle d'un regard : p = 2,225), TEMOINS[4] de 6 à 5 (la fosse Fs et le tuyau
   L6 « à supprimer » ne sont plus imprimés : la paire des étiquettes de B1 et de L6, p = 0,671, disparaît ; l'étiquette de R1, posée
   d'office sans ces obstacles, quitte le carré du regard, 0,497, et touche celle de B1, 0,385) ; voir (q) g. m192 (démonstration coupée,
   S50) en change trois : TEMOINS[0] et TEMOINS[2] passent de 3 à 1 paire, TEMOINS[1] de 2 à 0. L'étiquette du tuyau du regard à la boîte
   EU, que demoCroquis pose d'office, se met à côté de son tuyau (dy 0, et non plus −1,19 m) : elle ne touche plus le carré de la boîte EU
   (p = 0,879 ; 1,087 sur l'avant-projet), ni, sur l'avant-projet, l'étiquette « Projet Ø100 » de la descente (1,684) ; la bulle de
   l'anomalie du regard, posée d'office, quitte aussi ce carré (0,375). Reste la bulle de l'évier contre le drapeau du point de test.
   m243 (H15) : TEMOINS[4] passe de 5 à 3 paires : l'étiquette de la descente De, posée d'office, quitte le texte libre X1 (p = 2,541),
   devenu un obstacle, et la bulle du WC (1,488) */
ctrl('(o) g : comptes que m178 ne change pas : coupe2 placé à la main 0 paire, 2 coupes ; nord 1, 0 ; TEMOINS[0] 1, 0 (1 avant m180, 3 de m180 à m192) ; TEMOINS[1] 0, 0 (3 avant m186, 2 de m186 à m192) ; TEMOINS[2] 1, 0 (1 avant m180, 3 de m180 à m192) ; TEMOINS[4] 3, 0 (5 avant m180, 6 de m180 à m186, 5 de m186 à m243)', () => {
  const n = P => [P.c.paires.length, P.c.coupes.length].join('/');
  const vus = [n(coupe2(true)), n(nord()), n(chevDe(TEMOINS[0])), n(chevDe(TEMOINS[1])), n(chevDe(TEMOINS[2])), n(chevDe(TEMOINS[4]))];
  return [vus.join(' ') === '0/2 1/0 1/0 0/0 1/0 3/0', vus.join(' ')];
});

/* (p) objet hors du cadre, lu pour un tracé (m179 ; M1 de la relecture de m178 ; question 13, option a) : pdfPlan pose sur chaque marque
   d'étiquette (etiq) et de bulle un champ objHors, vrai quand son objet est hors du cadre : un point (tout objet qui n'est pas un tracé)
   dont le centre, l'ancre de la marque, est au-delà du bord (bords compris dedans), même si son dessin y entre en partie ; un tracé dont
   aucun segment dessiné (rel.segs ; pour un escalier, son contour, ses marches et sa flèche) n'a un morceau de plus de 0,3 mm de long dans
   le cadre. Un texte libre ne le porte pas. La règle de m178 lit ce champ au lieu de
   l'ancre : l'étiquette ou la bulle posée d'office d'un tracé qui se voit en partie, mais dont l'ancre (le milieu de son plus long segment)
   est hors du cadre, est de nouveau comptée coupée ; le PDF ne change pas (m198 : la bulle posée d'office d'un tronçon ou d'un collecteur
   vu sur 2 cm au moins se pose désormais sur ce morceau, dans le cadre ; voir (s)). Plans construits par plan() de (e) ; relevés écrits à la main
   par aLaMain de (o). L'analyse n'ajoute aucune anomalie à ces plans (pas même pour le bout libre d'un tronçon) : la bulle d'un tracé est
   celle de l'anomalie saisie à la main. */
/* longueur (mm) du morceau d'un segment [x0, y0, x1, y1] du papier dans le cadre [7, 7, 212, 199], bords compris, recalculée ici sans le
   code : l'intervalle du paramètre t de [0, 1] où chaque coordonnée tombe dans le cadre */
function morceauCadre(s){
  let a = 0, b = 1;
  for (const [u0, u1, lo, hi] of [[s[0], s[2], 7, 212], [s[1], s[3], 7, 199]]){
    const du = u1 - u0;
    if (du === 0){ if (u0 < lo || u0 > hi) return 0; continue; }
    const ta = (lo - u0) / du, tb = (hi - u0) / du;
    a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
  }
  return b > a ? Math.hypot(s[2] - s[0], s[3] - s[1]) * (b - a) : 0;
}
/* longueurs dans le cadre des segments d'un tracé (rel.segs), dans l'ordre */
const vusDe = (rel, id) => (rel.segs || []).filter(s => s[4] === id).map(morceauCadre);
const mq = (P, k, id) => P.rel.marques[P.i(k, id)] || {};
/* regards P0, P1, P2 : l'emprise va de -40 à 60 m en x, le cadre (205 mm, soit 41 m au 1/200) de -10,5 à 30,5 m ; seul P1 y est */
const P012 = [['P0', 'regard', -40, 0], ['P1', 'regard', 0, 0], ['P2', 'regard', 60, 0]];
/* sonde de M1 : tronçon T de P1 à (5, 0) puis à P2, une anomalie saisie à la main sur T, sans place gardée ; T se voit sur 152,5 mm (de 0 à
   30,5 m), mais son ancre, le milieu de son plus long segment (32,5, 0), est hors du cadre : (222, 103) sur le papier */
const sondeM1 = () => plan(P012, d => { d.anomManu = [manu('T')]; }, [['T', 'tr', 'EU', '', ['P1', [5, 0], 'P2']]]);
/* m198 : disque d'une bulle (marque) tout entier dans le cadre [7, 7, 212, 199] */
const disqueDedans = m => m.cx - m.r >= 7 && m.cx + m.r <= 212 && m.cy - m.r >= 7 && m.cy + m.r <= 199;
/* collecteur C de (-10, -5) à (10, -5) puis à (100, -5) : son premier segment (100 mm) est dans le cadre, son ancre (55, -5) dehors ; les
   regards R1 et R2 fixent l'emprise (le collecteur n'y compte pas) ; son étiquette posée d'office, une anomalie saisie à la main sur C */
const colVu = () => plan([['R1', 'regard', -20, 0], ['R2', 'regard', 20, 0]], d => { lab(d, 'C', null); d.anomManu = [manu('C')]; },
  [['C', 'col', 'EU', '', [[-10, -5], [10, -5], [100, -5]]]]);
/* tronçon U de (x0, 8) à (58, 8), avec P0, P1, P2 : son étiquette posée d'office ; anom : une anomalie saisie à la main sur U. De 27 m, U se
   voit sur 17,5 mm, moins que les 20 mm d'un morceau visible : son étiquette est posée d'office près de son ancre, hors du cadre ; de
   30,45 m, sur 0,25 mm ; de 30,43 m, sur 0,35 mm */
const tronconU = (x0, anom) => plan(P012, d => { lab(d, 'U', null); if (anom) d.anomManu = [manu('U')]; },
  [['U', 'tr', 'EU', '', [[x0, 8], [58, 8]], 0, {etiq: 'Tronçon fictif U'}]]);
/* tracé V entièrement hors du cadre, de (40, 10) à (55, 10), avec P0, P1, P2 : son étiquette posée d'office (main : placée à la main, 1,5 m
   au-dessus de son ancre, hors du cadre), une anomalie saisie à la main sur V */
const traceHors = main => plan(P012, d => { lab(d, 'V', main ? {dx: 0, dy: 1.5, main: true} : null); d.anomManu = [manu('V')]; },
  [['V', 'tr', 'EU', '', [[40, 10], [55, 10]], 0, {etiq: 'Tronçon fictif V'}]]);
/* escalier E (relecture de m179, remarque M1), avec P0, P1, P2 : départ (31,2, -6), fin (31,2, 6), 1 m de large à gauche (vers le cadre),
   12 marches, montant vers la fin. Ses deux sommets, donc son axe et son ancre (31,2, 0), soit (215,5, 103) sur le papier, sont hors du
   cadre (bord droit à 30,5 m) ; mais ses segments dessinés débordent l'axe : le bord opposé du contour, à 30,2 m, s'y voit sur 60 mm, ses
   deux côtés et ses onze marches sur 1,5 mm chacun ; la flèche (30,7 m) et sa pointe restent dehors. Son étiquette (p.etiq) posée
   d'office, une anomalie saisie à la main sur E */
const escalierE = () => plan(P012, d => { lab(d, 'E', null); d.anomManu = [manu('E')]; },
  [['E', 'esc', '', '', [[31.2, -6], [31.2, 6]], 0, {larg: 1, n: 12, cote: 'g', monte: 'fin', etiq: 'Escalier fictif E'}]]);
/* le champ sur un même plan : P1 dans le cadre et P2 hors du cadre, étiquettes posées d'office ; T, son étiquette posée d'office le long de
   son morceau visible ; V, entièrement hors du cadre ; Mm, son étiquette placée à la main ; un texte libre, X1 ; une anomalie saisie à la
   main sur P1 (m1), P2 (m2), T (m3) et V (m4) */
const champ = () => plan([['P0', 'regard', -40, 0], ['P1', 'regard', 0, 0, {etiq: 'Regard fictif P1'}], ['P2', 'regard', 60, 0, {etiq: 'Regard fictif P2'}],
  ['Mm', 'regard', 10, -3, {etiq: 'Regard fictif M'}]], d => {
  ['P1', 'P2', 'T', 'V'].forEach(id => lab(d, id, null)); lab(d, 'Mm', {dx: 0, dy: 1.5, main: true});
  d.el.push({id: 'X1', k: 'tx', x: 10, y: 5, txt: 'Texte fictif', taille: 2.5});
  d.anomManu = ['P1', 'P2', 'T', 'V'].map((id, k) => Object.assign(manu(id), {id: 'm' + (k + 1)}));
}, [['T', 'tr', 'EU', '', ['P1', [5, 0], 'P2'], 0, {etiq: 'Tronçon fictif T'}], ['V', 'tr', 'EU', '', [[40, 10], [55, 10]], 0, {etiq: 'Tronçon fictif V'}]]);
/* plans construits de (p), nommés, et ceux de (o) */
const PLANS_P = [['champ', champ], ['sondeM1', sondeM1], ['colVu', colVu], ['U', () => tronconU(27)], ['U avec anomalie', () => tronconU(27, true)],
  ['U à 0,25 mm', () => tronconU(30.45, true)], ['U à 0,35 mm', () => tronconU(30.43, true)], ['V', () => traceHors(false)], ['V à la main', () => traceHors(true)],
  ['escalier', escalierE]];
const PLANS_O = [['horsPage', horsPage], ['loin', loin], ['coupe2 à la main', () => coupe2(true)], ['coupe2 d\'office', () => coupe2(false)], ['nord', nord],
  ['bulle d\'office', () => bulle()], ['bulle écartée', () => bulle({dx: 0.6, dy: 0, ecart: true})], ['bulle à la main', () => bulle({dx: 0.6, dy: 0})]];

ctrl('(p) a : champ objHors posé par pdfPlan : faux pour l\'étiquette et la bulle d\'un regard dans le cadre (P1) et d\'un tronçon qui se voit en partie, ancre dehors (T) ; vrai pour celles d\'un regard hors du cadre (P2 ; A, B et Z de horsPage ; Bc de bulle) et d\'un tracé entièrement hors du cadre (V) ; porté aussi par une étiquette placée à la main (Mm) ; jamais par un texte libre', () => {
  const p = champ(), h = horsPage(), b = bulle(), ko = [];
  [[p, 'etiq', 'P1', false], [p, 'bulle', 'm1', false], [p, 'etiq', 'T', false], [p, 'bulle', 'm3', false], [p, 'etiq', 'Mm', false],
    [p, 'etiq', 'P2', true], [p, 'bulle', 'm2', true], [p, 'etiq', 'V', true], [p, 'bulle', 'm4', true],
    [h, 'etiq', 'A', true], [h, 'etiq', 'B', true], [h, 'etiq', 'Z', true], [b, 'bulle', 'm1', true]].forEach(([P, k, id, v]) => {
    const i = P.i(k, id), m = P.rel.marques[i] || {};
    if (i < 0 || m.page !== 1 || m.objHors !== v) ko.push(k + ' ' + id + ' : ' + (i < 0 ? 'sans marque' : 'objHors ' + court(m.objHors)));
  });
  const x = p.rel.marques[p.i('tx', 'X1')], st = ['P1', 'T', 'Mm', 'P2', 'V'].map(id => id + ' ' + mq(p, 'etiq', id).statut).join(', ');
  if (mq(p, 'etiq', 'Mm').statut !== 'main' || mq(p, 'etiq', 'T').statut !== 'collecteur') ko.push('statuts : ' + st);
  if (!x || 'objHors' in x) ko.push('texte libre : ' + (x ? 'objHors ' + court(x.objHors) : 'sans marque'));
  return [!ko.length, ko.length ? ko.join(' ; ') : 'statuts ' + st];
});
ctrl('(p) a : sur les cinq témoins et les plans construits de (o) et de (p), toute étiquette ou bulle de la page 1 porte un booléen objHors : !dansCadre(A) pour un point ; pour un tracé, vrai si et seulement si aucun de ses segments (rel.segs) n\'a un morceau de plus de 0,3 mm dans le cadre (découpe recalculée ici) ; aucun texte libre ne le porte', () => {
  const ko = [], n = {point: 0, dedans: 0, dehors: 0, tx: 0};
  const cas = TEMOINS.map(t => ({nom: t.nom, rel: surReleveur(t, true).rel, d: t.d}))
    .concat(PLANS_O.concat(PLANS_P).map(([nom, f]) => { const p = f(); return {nom, rel: p.rel, d: p.d}; }));
  cas.forEach(({nom, rel, d}) => rel.marques.forEach(m => {
    if (m.page !== 1) return;
    if (m.k === 'tx'){ n.tx++; if ('objHors' in m) ko.push(nom + ', texte ' + m.id + ' : objHors ' + court(m.objHors)); return; }
    if (m.k !== 'etiq' && m.k !== 'bulle') return;
    const o = d.el.find(e => e.id === m.id);
    if (!o){ ko.push(nom + ', ' + m.k + ' ' + m.id + ' : objet introuvable'); return; }
    let att;
    if (o.k === 'ln'){ att = !vusDe(rel, m.id).some(l => l > .3); n[att ? 'dehors' : 'dedans']++; }
    else { att = !dansCadre(m.A); n.point++; }
    if (typeof m.objHors !== 'boolean' || m.objHors !== att) ko.push(nom + ', ' + m.k + ' ' + (m.cle || m.id) + ' : objHors ' + court(m.objHors) + ' au lieu de ' + att);
  }));
  return [!ko.length && n.point > 0 && n.dedans > 0 && n.dehors > 0, n.point + ' marques de point, ' + n.dedans + ' de tracé dans le cadre, ' + n.dehors
    + ' de tracé hors du cadre, ' + n.tx + ' textes libres, sur ' + cas.length + ' plans' + (ko.length ? ' ; ' + ko.slice(0, 4).join(' ; ') + (ko.length > 4 ? ' ; … (' + ko.length + ')' : '') : '')];
});
ctrl('(p) b : sonde de M1 : la bulle posée d\'office du tronçon T (ancre (222, 103) hors du cadre ; T visible sur 152,5 mm) : objHors faux, forme gardée ; depuis m198, posée sur le morceau visible de T, son disque dans le cadre : ni coupe ni paire (avec m179 : coupée, d = 9,669 mm)', () => {
  const p = sondeM1(), i = p.i('bulle', 'm1'), m = p.rel.marques[i] || {}, vus = vusDe(p.rel, 'T');
  const bon = i >= 0 && m.id === 'T' && m.statut === 'office' && !!m.A && Math.abs(m.A.x - 222) < 1e-9 && Math.abs(m.A.y - 103) < 1e-9 && m.objHors === false
    && vus.length === 2 && Math.abs(vus[0] + vus[1] - 152.5) < 1e-9 && !!p.c.formes[i] && disqueDedans(m) && !p.c.paires.length && !p.c.coupes.length;
  return [bon, vu(p, i) + ', objHors ' + court(m.objHors) + ' ; vu sur ' + court(vus) + ' mm ; ' + dit(p.c)];
});
ctrl('(p) c : collecteur C visible dans le cadre (premier segment, 100 mm), ancre (55, -5) dehors : sa bulle posée d\'office (objHors faux) a une forme ; depuis m198, posée le long du morceau visible, son disque dans le cadre, sans coupe (avec m179 : coupée) ; son étiquette, posée le long du morceau visible (statut collecteur, objHors faux), est dans le cadre, sans coupe, comme avant', () => {
  const p = colVu(), b = p.i('bulle', 'm1'), e = p.i('etiq', 'C'), mb = p.rel.marques[b] || {}, me = p.rel.marques[e] || {}, vus = vusDe(p.rel, 'C'), ko = [];
  if (b < 0 || mb.statut !== 'office' || !mb.A || dansCadre(mb.A) || mb.objHors !== false || !p.c.formes[b] || !disqueDedans(mb) || coupeDe(p, b)) ko.push('bulle : ' + vu(p, b) + ', objHors ' + court(mb.objHors));
  const B = e >= 0 && p.c.formes[e] ? bornes(p.c.formes[e]) : null;
  if (e < 0 || me.statut !== 'collecteur' || !me.A || dansCadre(me.A) || me.objHors !== false || !B || B[0] < 7 || B[1] < 7 || B[2] > 212 || B[3] > 199 || coupeDe(p, e))
    ko.push('étiquette : ' + vu(p, e) + ', objHors ' + court(me.objHors) + ', boîte ' + court(B));
  if (vus.length !== 2 || Math.abs(vus[0] - 100) > 1e-9) ko.push('segments vus : ' + court(vus));
  return [!ko.length && !p.c.coupes.length, (ko.length ? ko.join(' ; ') + ' ; ' : '') + dit(p.c)];
});
ctrl('(p) c : tronçon U visible sur 17,5 mm (moins de 20 mm) : son étiquette, posée d\'office près de son ancre hors du cadre (statut office), objHors faux, a une forme et une coupe ; avec une anomalie saisie à la main sur U, sa bulle de même', () => {
  const a = tronconU(27), b = tronconU(27, true), ko = [], vus = vusDe(a.rel, 'U');
  [[a, 'etiq', 'U'], [b, 'etiq', 'U'], [b, 'bulle', 'm1']].forEach(([P, k, id], j) => {
    const i = P.i(k, id), m = P.rel.marques[i] || {};
    if (i < 0 || m.statut !== 'office' || !m.A || dansCadre(m.A) || m.objHors !== false || !comptee(P, i)) ko.push((j ? 'avec l\'anomalie, ' : '') + k + ' : ' + vu(P, i) + ', objHors ' + court(m.objHors));
  });
  if (vus.length !== 1 || Math.abs(vus[0] - 17.5) > 1e-9) ko.push('morceau vu : ' + court(vus));
  return [!ko.length, (ko.length ? ko.join(' ; ') + ' ; ' : '') + dit(a.c) + ' / ' + dit(b.c)];
});
ctrl('(p) c : escalier E, ses deux sommets et son ancre (215,5, 103) hors du cadre, mais le bord opposé de son contour vu sur 60 mm, ses côtés et ses onze marches sur 1,5 mm : objHors faux ; son étiquette et sa bulle, posées d\'office hors du cadre (statut office), ont une forme et une coupe ; aucune paire', () => {
  const p = escalierE(), vus = vusDe(p.rel, 'E'), ko = [];
  [['étiquette', p.i('etiq', 'E')], ['bulle', p.i('bulle', 'm1')]].forEach(([nom, i]) => {
    const m = p.rel.marques[i] || {};
    if (i < 0 || m.statut !== 'office' || !m.A || Math.abs(m.A.x - 215.5) > 1e-9 || Math.abs(m.A.y - 103) > 1e-9 || m.objHors !== false || !comptee(p, i))
      ko.push(nom + ' : ' + vu(p, i) + ', objHors ' + court(m.objHors));
  });
  /* segments dessinés, dans l'ordre de segmentsTrace : les quatre côtés du contour (l'axe d'abord), les onze marches, la flèche, les deux
     traits de sa pointe */
  const att = [0, 1.5, 60, 1.5].concat(Array(11).fill(1.5), [0, 0, 0]);
  if (vus.length !== att.length || vus.some((l, k) => Math.abs(l - att[k]) > 1e-9)) ko.push('segments vus : ' + court(vus.map(l => Math.round(l * 1e3) / 1e3)));
  return [!ko.length && p.c.coupes.length === 2 && !p.c.paires.length, (ko.length ? ko.join(' ; ') + ' ; ' : '') + dit(p.c)];
});
/* (p) d : le bord droit du cadre (212 mm) tombe à 30,5 m : P1 (0, 0) est à 59,5 mm du bord gauche du papier, et 30,5 m font 152,5 mm au
   1/200 */
const bordDroit = P => { const s = mq(P, 'symb', 'P1'); return s.A ? s.A.x + 30.5 * 5 : NaN; };
ctrl('(p) d : seuil de 0,3 mm du morceau visible : U n\'entre dans le cadre que de 0,25 mm : son étiquette et sa bulle posées d\'office sont ignorées (forme null, ni coupe ni paire ; objHors vrai là où pdfPlan le pose) ; le bord droit du cadre (212 mm) tombe à 30,5 m', () => {
  const p = tronconU(30.45, true), e = p.i('etiq', 'U'), b = p.i('bulle', 'm1'), vus = vusDe(p.rel, 'U');
  const bon = Math.abs(bordDroit(p) - 212) < 1e-9 && p.c.cadre[2] === 212 && vus.length === 1 && Math.abs(vus[0] - .25) < 1e-9
    && [e, b].every(i => ignoreeDe(p, i) && p.rel.marques[i].statut === 'office' && p.rel.marques[i].objHors !== false) && !p.c.coupes.length && !p.c.paires.length;
  return [bon, vu(p, e) + ' ; ' + vu(p, b) + ' ; vu sur ' + court(vus) + ' mm ; 30,5 m à ' + bordDroit(p) + ' mm ; ' + dit(p.c)];
});
ctrl('(p) d : U entre dans le cadre de 0,35 mm : objHors faux, son étiquette et sa bulle comptées, coupées ; le bord droit du cadre tombe à 30,5 m, P1 à la même place qu\'à 0,25 mm', () => {
  const p = tronconU(30.43, true), q = tronconU(30.45, true), e = p.i('etiq', 'U'), b = p.i('bulle', 'm1'), vus = vusDe(p.rel, 'U');
  const bon = Math.abs(bordDroit(p) - 212) < 1e-9 && bordDroit(p) === bordDroit(q) && vus.length === 1 && Math.abs(vus[0] - .35) < 1e-9
    && [e, b].every(i => comptee(p, i) && p.rel.marques[i].statut === 'office' && p.rel.marques[i].objHors === false) && p.c.coupes.length === 2;
  return [bon, vu(p, e) + ', objHors ' + court(mq(p, 'etiq', 'U').objHors) + ' ; ' + vu(p, b) + ', objHors ' + court(mq(p, 'bulle', 'm1').objHors) + ' ; vu sur ' + court(vus)
    + ' mm ; 30,5 m à ' + bordDroit(p) + ' mm ; ' + dit(p.c)];
});
/* (p) e : une étiquette (O) et une bulle (b1) écrites à la main, posées d'office, ancre hors du cadre, entièrement hors du cadre ; o : champs
   en plus (objHors donné, même indéfini : aLaMain le garde tel quel) */
const horsMain = o => aLaMain([
  {m: Object.assign({k: 'etiq', id: 'O', A: {x: 225, y: 100}, statut: 'office'}, o), l: [['Regard fictif O', 230, 100]]},
  {m: Object.assign({k: 'bulle', cle: 'b1', id: 'b1', num: 1, A: {x: 225, y: 130}, cx: 230, cy: 130, r: 2.1, R: 1, statut: 'office'}, o)}]);
ctrl('(p) e : relevés écrits à la main : une étiquette et une bulle posées d\'office, ancre hors du cadre, entièrement hors du cadre, avec objHors faux, puis sans le champ (relevé d\'avant m179) : comptées, coupées, sans paire', () => {
  const f = horsMain({objHors: false}), s = horsMain({objHors: undefined});
  const bon = [f, s].every(p => comptee(p, p.i('O')) && comptee(p, p.i('b1')) && p.c.coupes.length === 2 && !p.c.paires.length)
    && f.rel.marques.every(m => m.objHors === false) && s.rel.marques.every(m => m.objHors === undefined);
  return [bon, dit(f.c) + ' / ' + dit(s.c)];
});
ctrl('(p) e : les mêmes avec objHors vrai : ignorées (forme null, ni coupe ni paire) ; avec objHors vrai et le statut main : comptées, coupées', () => {
  const v = horsMain({objHors: true}), m = horsMain({objHors: true, statut: 'main'});
  const bon = ignoreeDe(v, v.i('O')) && ignoreeDe(v, v.i('b1')) && !v.c.coupes.length && !v.c.paires.length
    && comptee(m, m.i('O')) && comptee(m, m.i('b1')) && m.c.coupes.length === 2 && !m.c.paires.length;
  return [bon, dit(v.c) + ' / ' + dit(m.c)];
});
ctrl('(p) f : tracé V entièrement hors du cadre (aucun morceau visible) : son étiquette et sa bulle posées d\'office sont ignorées (forme null, ni coupe ni paire), comme avec m178', () => {
  const p = traceHors(false), e = p.i('etiq', 'V'), b = p.i('bulle', 'm1'), vus = vusDe(p.rel, 'V');
  const bon = vus.length === 1 && vus[0] === 0 && [e, b].every(i => ignoreeDe(p, i) && p.rel.marques[i].statut === 'office') && !p.c.coupes.length && !p.c.paires.length;
  return [bon, vu(p, e) + ' ; ' + vu(p, b) + ' ; vu sur ' + court(vus) + ' mm ; ' + dit(p.c)];
});
ctrl('(p) f : le même, son étiquette placée à la main (hors du cadre) : comptée, coupée ; sa bulle posée d\'office reste ignorée', () => {
  const p = traceHors(true), e = p.i('etiq', 'V'), b = p.i('bulle', 'm1');
  const bon = e >= 0 && p.rel.marques[e].statut === 'main' && comptee(p, e) && ignoreeDe(p, b) && p.c.coupes.length === 1 && !p.c.paires.length;
  return [bon, vu(p, e) + ' ; ' + vu(p, b) + ' ; ' + dit(p.c)];
});
/* (p) g : comptes (paires/coupes) des plans construits de (p), écrits en dur. Sur 9cd7187 (avant m179), ceux qui changent étaient tous
   0/0 ; ceux de sondeM1, colVu, U, U avec anomalie, U à 0,35 mm et escalier sont ceux de la copie d'avant m178 (484fcbe), relevés sur
   elle (champ y faisait 2/5 : les marques de P2 et de V, hors du cadre, y étaient comptées). U avec anomalie et U à 0,35 mm : l'étiquette
   et la bulle de U, l'une sur l'autre hors du cadre, font une paire, comme avant m178. m198 : champ, sondeM1 et colVu, 0/1 avec m179 (la
   bulle de T ou de C, coupée), reviennent à 0/0 : la bulle se pose sur le morceau visible de son tracé ((s)) */
const comptesP = noms => PLANS_P.filter(([nom]) => noms.includes(nom))
  .map(([nom, f]) => { const p = f(); return nom + ' ' + p.c.paires.length + '/' + p.c.coupes.length; }).join(' ; ');
ctrl('(p) g : comptes qui changent avec m179 (paires/coupes ; tous 0/0 avant) : U 0/1 ; U avec anomalie 1/2 ; U à 0,35 mm 1/2 ; escalier 0/2 ; champ, sondeM1 et colVu (0/1 avec m179) : 0/0 depuis m198', () => {
  const vus = comptesP(['champ', 'sondeM1', 'colVu', 'U', 'U avec anomalie', 'U à 0,35 mm', 'escalier']);
  return [vus === 'champ 0/0 ; sondeM1 0/0 ; colVu 0/0 ; U 0/1 ; U avec anomalie 1/2 ; U à 0,35 mm 1/2 ; escalier 0/2', vus];
});
ctrl('(p) g : comptes inchangés (paires/coupes) : U à 0,25 mm 0/0 ; V 0/0 ; V à la main 0/1', () => {
  const vus = comptesP(['U à 0,25 mm', 'V', 'V à la main']);
  return [vus === 'U à 0,25 mm 0/0 ; V 0/0 ; V à la main 0/1', vus];
});

/* (q) forme réelle des symboles (m180 ; question 11.4, option a). chevauchementsPlan lit la forme d'une marque de symbole dans ses ordres
   de la page 1, telle que le plan PDF la dessine : avec son angle et son trait (de m180 à m186, sur l'avant-projet, avec la croix
   « à supprimer » ; depuis m186, l'avant-projet n'imprime plus ces éléments).
   Morceaux : {c} (disque), {b} (boîte d'une ligne de texte) et {p: cœur convexe, r} (le cœur élargi de r). Les étiquettes, les textes
   libres, les bulles et les éléments fixes gardent leurs formes ; le seuil reste de 0,3 mm ; symbole contre symbole ne compte toujours
   pas. */

/* (q) a : oracle indépendant. La forme attendue d'un symbole vient de V.primitives, jamais des ordres relevés, sauf la boîte de ses lignes
   de texte, prise dans les lignes notées (règle d'A17). Disque : rayon r + max(0,08, ep || 0,25) / 2 avec trait, r avec le fond seul.
   Chemin fermé : son enveloppe convexe (marche de Jarvis, autre méthode que celle du moteur), élargie du demi-trait. Chemin ouvert :
   chaque segment élargi du demi-trait, plus l'enveloppe s'il a un fond. Un symbole « supprimer » imprimé sur l'avant-projet est un
   écart (m186 ; de m180 à m186, sa croix y ajoutait deux segments c ± R, élargis de 0,15). Morceaux de l'oracle : {K: cœur, r, bb:
   boîte élargie de r} */
const ACC_Q = /[ÀÁÂÃÄÅÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝŠŽŸ]/;
const dSegQ = (x, y, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L2)) : 0;
  return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy);
};
/* enveloppe convexe par la marche de Jarvis : doublons ôtés à 1e-9 près ; un point, deux (points alignés), ou un polygone */
function jarvis(P){
  const Q = [];
  P.forEach(p => { if (!Q.some(q => Math.abs(q[0] - p[0]) <= 1e-9 && Math.abs(q[1] - p[1]) <= 1e-9)) Q.push(p); });
  if (Q.length < 3) return Q;
  const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2, H = [];
  let i0 = 0, i;
  Q.forEach((p, k) => { if (p[0] < Q[i0][0] || (p[0] === Q[i0][0] && p[1] < Q[i0][1])) i0 = k; });
  i = i0;
  do {
    H.push(Q[i]);
    let j = i === 0 ? 1 : 0;
    Q.forEach((r, k) => {
      if (k === i || k === j) return;
      const c = (Q[j][0] - Q[i][0]) * (r[1] - Q[i][1]) - (Q[j][1] - Q[i][1]) * (r[0] - Q[i][0]);
      if (c < -1e-12 || (Math.abs(c) <= 1e-12 && d2(Q[i], r) > d2(Q[i], Q[j]))) j = k;
    });
    i = j;
  } while (i !== i0 && H.length <= Q.length);
  return H;
}
/* distance d'un point à un cœur convexe (nulle dedans, bords compris) : un point, un segment ou un polygone (dans un sens ou l'autre) */
function dK(K, x, y){
  if (K.length === 1) return Math.hypot(x - K[0][0], y - K[0][1]);
  if (K.length === 2) return dSegQ(x, y, K[0], K[1]);
  let d = Infinity, pos = false, neg = false;
  for (let i = 0; i < K.length; i++){
    const a = K[i], b = K[(i + 1) % K.length], c = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]);
    if (c > 1e-12) pos = true; else if (c < -1e-12) neg = true;
    d = Math.min(d, dSegQ(x, y, a, b));
  }
  return pos && neg ? d : 0;
}
const morceauQ = (K, r) => ({K, r, bb: [Math.min(...K.map(v => v[0])) - r, Math.min(...K.map(v => v[1])) - r, Math.max(...K.map(v => v[0])) + r, Math.max(...K.map(v => v[1])) + r]});
const coinsQ = b => [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]];
/* la forme rendue par le moteur, en morceaux de l'oracle */
const moteurQ = F => F.map(f => f.c ? morceauQ([[f.c[0], f.c[1]]], f.c[2]) : f.b ? morceauQ(coinsQ(f.b), 0) : morceauQ(f.p, f.r));
const dedansQ = (F, x, y) => F.some(f => x >= f.bb[0] && x <= f.bb[2] && y >= f.bb[1] && y <= f.bb[3] && dK(f.K, x, y) <= f.r);
const distQ = (F, x, y) => Math.min(...F.map(f => Math.max(0, dK(f.K, x, y) - f.r)));
/* boîte d'une ligne de texte (A17) : de la ligne de base − 0,72 em (− 0,93 em avec une capitale accentuée) à + 0,21 em, halo de 0,14 em */
const boiteA17 = (l, em, halo) => { const e = halo ? .14 * em : 0; return [l.x - e, l.y - (ACC_Q.test(l.t) ? .93 : .72) * em - e, l.x + l.w + e, l.y + .21 * em + e]; };
/* forme attendue du symbole e, de marque m, sur un plan de rotation rot (radians) ; O : les ordres de la page 1 (pour les seules
   lignes de texte). nus : primitives sans trait ni fond ; nT : primitives de texte non vides ; nO : ordres text de la marque */
function attendueQ(e, m, rot, O){
  const ty = V.TYPES[e.t] || {}, ang = ty.droit ? 0 : ((e.p && e.p.a) || 0) * Math.PI / 180 - (rot || 0);
  const P = V.primitives(e, [0, 0, 0], ang), F = [], X = x => m.A.x + x, Y = y => m.A.y - y;
  let nus = 0, tournees = 0;
  P.forEach(q => {
    if (q.k === 't') return;
    if (!q.trait && !q.fond){ nus++; return; }
    const h = q.trait ? Math.max(.08, q.ep || .25) / 2 : 0;
    if (q.k === 'c'){ F.push(morceauQ([[X(q.x), Y(q.y)]], q.r + h)); return; }
    const pts = [];
    for (let i = 0; i < q.pts.length; i += 2) pts.push([X(q.pts[i]), Y(q.pts[i + 1])]);
    if (q.f){ F.push(morceauQ(jarvis(pts), h)); return; }
    if (q.trait) for (let i = 1; i < pts.length; i++) F.push(morceauQ(jarvis([pts[i - 1], pts[i]]), h));
    if (q.fond) F.push(morceauQ(jarvis(pts), 0));
  });
  const T = m.ordres.map(j => O[j]).filter(o => o.m === 'text'), L = [];
  T.forEach(o => o.lignes.forEach(l => { if (l.t) L.push({l, o}); }));
  L.forEach(q => {
    if (q.l.ang) tournees++;
    const halo = q.o.mode === 'trait' || L.some(r => r !== q && r.o.mode === 'trait' && r.l.t === q.l.t && r.l.x === q.l.x && r.l.y === q.l.y);
    F.push(morceauQ(coinsQ(boiteA17(q.l, q.o.police.pt * MM, halo)), 0));
  });
  return {F, nus, tournees, nT: P.filter(q => q.k === 't' && q.s).length, nO: T.length};
}
/* grille de 0,05 mm sur les boîtes des deux formes, plus 0,5 mm : là où un point est dans une forme et pas dans l'autre, sa distance à
   l'autre doit être au plus 0,01 mm (la distance complète n'est calculée que là) ; rend le nombre de points et le pire écart */
function comparerQ(FM, FA){
  const tout = FM.concat(FA), x0 = Math.min(...tout.map(f => f.bb[0])) - .5, y0 = Math.min(...tout.map(f => f.bb[1])) - .5;
  const nx = Math.ceil((Math.max(...tout.map(f => f.bb[2])) + .5 - x0) / .05), ny = Math.ceil((Math.max(...tout.map(f => f.bb[3])) + .5 - y0) / .05);
  let n = 0, pire = null;
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++){
    const x = x0 + i * .05, y = y0 + j * .05, dm = dedansQ(FM, x, y), da = dedansQ(FA, x, y);
    n++;
    if (dm === da) continue;
    const d = distQ(dm ? FA : FM, x, y);
    if (d > .01 && (!pire || d > pire.d)) pire = {x: +x.toFixed(3), y: +y.toFixed(3), d: +d.toFixed(4), dans: dm ? 'moteur seul' : 'attendue seule'};
  }
  return {n, pire};
}
/* oracle sur un relevé : chaque marque de symbole de la page 1 qui a une forme (centre dans le cadre) */
function oracleQ(rel, c, d, mode){
  const O = rel.pages[0].ordres, ko = [];
  let ns = 0, np = 0;
  rel.marques.forEach((m, i) => {
    if (m.k !== 'symb' || m.page !== 1 || !c.formes[i]) return;
    const e = d.el.find(x => x.id === m.id);
    if (!e){ ko.push(m.id + ' : objet introuvable'); return; }
    if (mode === 'avp' && e.p && e.p.st === 'supprimer'){ ko.push(m.id + ' : symbole « supprimer » imprimé sur l\'avant-projet (m186)'); return; }
    const A = attendueQ(e, m, d.rot, O), nom = e.t + ' (a ' + ((e.p && e.p.a) || 0) + ', rot ' + (d.rot || 0).toFixed(4) + ')';
    ns++;
    if (A.nus) ko.push(nom + ' : ' + A.nus + ' primitive(s) sans trait ni fond');
    if (A.tournees) ko.push(nom + ' : ligne de texte tournée');
    if (A.nT !== A.nO) ko.push(nom + ' : ' + A.nT + ' primitive(s) de texte pour ' + A.nO + ' ordre(s) text');
    const r = comparerQ(moteurQ(c.formes[i]), A.F);
    np += r.n;
    if (r.pire) ko.push(nom + ' : ' + court(r.pire));
  });
  return {ns, np, ko};
}
/* plans de (q) a : les 36 types (zone exclue), un de chaque, en grille de 6 × 6 espacée de 3 m (15 mm à 1/200), étiquettes masquées
   (doc()) ; angles 0, 30, 45, 90 et 137° par e.p.a (rot nul), puis par la rotation du plan (e.p.a nul) ; état des lieux, puis
   avant-projet, tous au statut « projet » (« supprimer » de m180 à m186, que l'avant-projet n'imprime plus : (q) b le vérifie). Une
   jonction posée d'office (étiquette masquée, comme celles de doc()) qui ne relie pas
   deux tracés n'est pas dessinée (raccordsCaches) : celle de (q) est posée à la main (auto: false), et donc toujours dessinée */
const TYPES_Q = Object.keys(V.TYPES).filter(t => t !== 'zone');
const jonctionMainQ = d => d.el.forEach(e => { if (e.t === 'jonction') e.auto = false; });
const PLANS_QA = [];
[['edl', null, 'état des lieux'], ['avp', 'projet', 'avant-projet « projet »']].forEach(([mode, st, quoi]) =>
  ['e.p.a', 'plan'].forEach(par => [0, 30, 45, 90, 137].forEach(g => PLANS_QA.push({nom: quoi + ', ' + par + ' ' + g + '°', mode, st,
    a: par === 'e.p.a' ? g : 0, rot: par === 'plan' ? g * Math.PI / 180 : 0}))));
const planQA = q => une('qa|' + q.nom, () => plan(TYPES_Q.map((t, n) => ['S' + n, t, (n % 6) * 3 - 7.5, Math.floor(n / 6) * 3 - 7.5,
  Object.assign({a: q.a}, q.st ? {st: q.st} : {})]), jonctionMainQ, null, {mode: q.mode, rot: q.rot}));
ctrl('(q) a : forme de chaque symbole égale à celle tirée de V.primitives (oracle indépendant ; grille de 0,05 mm sur les deux formes, plus 0,5 mm : là où la distance au moteur est nulle, celle à l\'attendue est au plus 0,01 mm, et réciproquement) ; 36 types, angles 0, 30, 45, 90 et 137° par e.p.a puis par la rotation du plan, état des lieux puis avant-projet « projet » (« supprimer » avant m186)', () => {
  let ns = 0, np = 0;
  const ko = [];
  PLANS_QA.forEach(q => {
    const p = planQA(q), r = oracleQ(p.rel, p.c, p.d, q.mode);
    ns += r.ns; np += r.np;
    if (r.ns !== TYPES_Q.length) ko.push(q.nom + ' : ' + r.ns + ' symboles comparés');
    r.ko.forEach(k => ko.push(q.nom + ', ' + k));
  });
  return [!ko.length && TYPES_Q.length === 36 && ns === 720, ns + ' symboles, ' + np + ' points' + (ko.length ? ' ; ' + ko.length + ' écarts : ' + ko.slice(0, 3).join(' ; ') : '')];
});
ctrl('(q) a : le même oracle sur chaque marque de symbole de la page 1 des cinq témoins (démonstration tournée, avec et sans fond, avant-projet ; croquis construit tourné, état des lieux avec la fosse « supprimer », avant-projet sans elle depuis m186)', () => {
  let ns = 0, np = 0;
  const ko = [];
  TEMOINS.forEach(t => {
    const {rel, c} = chevDe(t), r = oracleQ(rel, c, t.d, t.o.mode);
    ns += r.ns; np += r.np;
    if (!r.ns) ko.push(t.nom + ' : aucun symbole');
    r.ko.forEach(k => ko.push(t.nom + ', ' + k));
  });
  return [!ko.length, ns + ' symboles, ' + np + ' points' + (ko.length ? ' ; ' + ko.length + ' écarts : ' + ko.slice(0, 3).join(' ; ') : '')];
});

/* (q) b : nombre de morceaux de la forme, après qu'un morceau contenu dans un autre de la même marque est ôté (état des lieux, angles 0 et
   137°, abréviation courte : un représentant par forme de symbole). Un : le dessin tient dans son contour (lignes intérieures, texte,
   disque intérieur). Deux : clapet (triangle et barre), infiltration (disque blanc et tige, qui en sort de 0,05 mm ; les barres sont
   dedans), test (mât et drapeau). Quatre : puits (cercle et les trois jambes de sa barre à manivelles). Sur l'avant-projet, au statut
   « projet », les mêmes ; au statut « supprimer », aucune marque (m186 ; de m180 à m186, deux morceaux de plus, à la fin : les deux
   traits de la croix, r 0,15, qui sortaient toujours du dessin). La jonction est posée à la main, comme en (q) a */
const MORCEAUX_Q = [['wc', 1], ['pr', 1], ['descente', 1], ['grille', 1], ['caniveau', 1], ['siphon_sol', 1], ['regard', 1], ['boite', 1], ['te', 1],
  ['clapet', 2], ['fosse', 1], ['jonction', 1], ['puisard', 1], ['puits', 4], ['infiltration', 2], ['exutoire', 1], ['gargouille', 1], ['regard_pub', 1], ['test', 2]];
ctrl('(q) b : nombre de morceaux : un pour boite, siphon, grille, caniveau, te, fosse, puisard, exutoire, gargouille, regard public, descente, appareil, PR, jonction et regard ; deux pour clapet, infiltration et test ; quatre pour puits ; les mêmes sur l\'avant-projet au statut « projet » ; aucune marque au statut « supprimer » (m186 ; de m180 à m186, deux de plus : la croix, r 0,15) ; angles 0 et 137°', () => {
  const ko = [];
  for (const [t, n] of MORCEAUX_Q) for (const a of [0, 137]){
    const p = plan([['S', t, 0, 0, {a}]], jonctionMainQ), F = p.c.formes[p.i('symb', 'S')] || [];
    if (F.length !== n) ko.push(t + ' à ' + a + '° : ' + F.length + ' morceaux');
    const q = plan([['S', t, 0, 0, {a, st: 'projet'}]], jonctionMainQ, null, {mode: 'avp'}), G = q.c.formes[q.i('symb', 'S')] || [];
    if (G.length !== n) ko.push(t + ' à ' + a + '°, avant-projet « projet » : ' + G.length + ' morceaux');
    const z = plan([['S', t, 0, 0, {a, st: 'supprimer'}]], jonctionMainQ, null, {mode: 'avp'}), nZ = z.rel.marques.filter(m => m.k === 'symb').length;
    if (nZ) ko.push(t + ' à ' + a + '°, avant-projet « supprimer » : ' + nZ + ' marque(s) de symbole');
  }
  return [!ko.length, ko.length ? ko.slice(0, 4).join(' ; ') : MORCEAUX_Q.length + ' types'];
});

/* (q) c : les cas de la question 11.4, sur des plans construits (1/200, sans rotation, état des lieux sauf la bulle seule), étiquettes placées
   à la main à dx, dy (m) du centre (5 mm par m), calculés pour mettre un bord de l'étiquette à la place voulue. L'issue d'avant m180 est
   calculée par les anciennes formules : forme ancienne du symbole (disque de rayon R, ou carré ± R), contre la forme de l'étiquette ou de
   la bulle, que m180 ne change pas. m186 : l'avant-projet n'imprime plus la croix d'un appareil « supprimer » ; son cas (« croix »)
   devient celui de la bulle seule, et une bulle contre le bout du mât d'un point de test prend sa place parmi les cas de la question */
const PLANS_Q = [
  ['caniveau', () => plan([['Ca', 'caniveau', 0, 0, {etiq: 'Caniveau fictif'}]], d => lab(d, 'Ca', {dx: 0, dy: .7, main: true}))],
  ['fosse', () => plan([['Fo', 'fosse', 0, 0, {etiq: 'Fosse fictive'}]], d => lab(d, 'Fo', {dx: 0, dy: .7, main: true}))],
  ['gargouille', () => plan([['Ga', 'gargouille', 0, 0, {etiq: 'Gargouille fictive'}]], d => lab(d, 'Ga', {dx: 0, dy: .58, main: true}))],
  ['exutoire', () => plan([['Ex', 'exutoire', 0, 0, {etiq: 'Exutoire fictif'}]], d => lab(d, 'Ex', {dx: 1.714312169, dy: .6181907407, main: true}))],
  ['test au pied', () => plan([['Te', 'test', 0, 0, {etiq: 'Test fictif'}]], d => lab(d, 'Te', {dx: -1.286937831, dy: .044, main: true}))],
  ['test au drapeau', () => plan([['Te', 'test', 0, 0, {etiq: 'Test fictif'}]], d => lab(d, 'Te', {dx: 0, dy: .9, main: true}))],
  ['regard à 45°', () => plan([['Rg', 'regard', 0, 0, {etiq: 'Regard fictif', a: 45}]], d => lab(d, 'Rg', {dx: 1.678819444, dy: .044, main: true}))],
  ['bulle au mât', () => plan([['Te', 'test', 0, 0]], d => { d.anomManu = [manu('Te', {dx: -.22627417, dy: .90627417})]; })],
  ['bulle seule', () => plan([['Wc', 'wc', 0, 0, {st: 'supprimer'}]], d => { d.anomManu = [manu('Wc', {dx: .608, dy: -.608})]; }, null, {mode: 'avp'})],
  ['WC à 1,65 mm', () => plan([['Wc', 'wc', 0, 0, {etiq: 'WC fictif'}]], d => lab(d, 'Wc', {dx: 0, dy: -.5399772486772474, main: true}))]];
const planQ = nom => une('q|' + nom, PLANS_Q.find(x => x[0] === nom)[1]);
const ancienneQ = m => m.forme === 'carre' ? [{b: [m.A.x - m.R, m.A.y - m.R, m.A.x + m.R, m.A.y + m.R]}] : [{c: [m.A.x, m.A.y, m.R]}];
const horsQ = (c, b) => Math.hypot(Math.max(b[0] - c[0], 0, c[0] - b[2]), Math.max(b[1] - c[1], 0, c[1] - b[3]));
const penAncienQ = (f, g) => f.c && g.c ? f.c[2] + g.c[2] - Math.hypot(f.c[0] - g.c[0], f.c[1] - g.c[1]) : f.c ? f.c[2] - horsQ(f.c, g.b)
  : g.c ? g.c[2] - horsQ(g.c, f.b) : Math.min(Math.min(f.b[2], g.b[2]) - Math.max(f.b[0], g.b[0]), Math.min(f.b[3], g.b[3]) - Math.max(f.b[1], g.b[1]));
/* un cas : le symbole id, son étiquette (ou la bulle m1) ; pa : p d'avant m180 ; pr : la paire d'après, s'il y en a une */
function casQ(nom, id, k){
  const P = planQ(nom), s = P.i('symb', id), o = k === 'bulle' ? P.i('bulle', 'm1') : P.i('etiq', id), S = P.rel.marques[s] || {};
  const pa = s >= 0 && o >= 0 && P.c.formes[o] ? Math.max(...ancienneQ(S).flatMap(f => P.c.formes[o].map(g => penAncienQ(f, g)))) : NaN;
  const pr = P.c.paires.find(x => x.a === Math.min(s, o) && x.b === Math.max(s, o));
  return {P, s, o, S, pa, pr, vu: nom + ' : p avant ' + pa.toFixed(4) + ', après ' + (pr ? pr.p.toFixed(4) : 'aucune paire') + ' ; ' + dit(P.c)};
}
ctrl('(q) c : étiquette au-dessus d\'un caniveau, d\'une fosse, d\'une gargouille (bas à 2,009, 2,009 et 1,409 mm du centre) : une paire avant m180 (carré ± R : p = 0,691, 0,591 et 0,491), plus aucune après (rectangle de ± 0,9, ± 1,5 et pentagone de ± 0,8, tracés)', () => {
  const r = [['caniveau', 'Ca', .691], ['fosse', 'Fo', .591], ['gargouille', 'Ga', .491]].map(([n, id, q]) => Object.assign(casQ(n, id), {q}));
  return [r.every(x => x.s >= 0 && x.o >= 0 && Math.abs(x.pa - x.q) < 1e-3 && x.pa > .3 && !x.pr && !x.P.c.paires.length), r.map(x => x.vu).join(' / ')];
});
ctrl('(q) c : étiquette contre le coin du carré ± R d\'un exutoire (coin bas gauche à + 1,6, − 1,6 mm du centre), hors de l\'hexagone : une paire avant (p = 0,5), plus aucune après', () => {
  const x = casQ('exutoire', 'Ex'), b = x.o >= 0 && x.P.c.formes[x.o] ? x.P.c.formes[x.o][0].b : [];
  const coin = Math.abs(b[0] - x.S.A.x - 1.6) < 1e-6 && Math.abs(b[3] - x.S.A.y + 1.6) < 1e-6;
  return [coin && Math.abs(x.pa - .5) < 1e-6 && !x.pr && !x.P.c.paires.length, x.vu + ' ; coin ' + court(b.length ? [b[0] - x.S.A.x, b[3] - x.S.A.y] : null)];
});
ctrl('(q) c : étiquette à gauche du pied d\'un point de test (bord droit à 1,5 mm du centre) : une paire avant (carré ± 2 : p = 0,5), plus aucune après (mât vertical, drapeau à droite)', () => {
  const x = casQ('test au pied', 'Te'), b = x.o >= 0 && x.P.c.formes[x.o] ? x.P.c.formes[x.o][0].b : [];
  return [Math.abs(b[2] - x.S.A.x + 1.5) < 1e-6 && Math.abs(x.pa - .5) < 1e-6 && !x.pr && !x.P.c.paires.length, x.vu];
});
ctrl('(q) c : étiquette au-dessus de son drapeau (bas à 3,009 mm du centre) : rien avant (p = −1,009), une paire après, contre le bout rond du mât (3,4 + 0,125 mm) : p = bas + 3,525, soit 0,516', () => {
  const x = casQ('test au drapeau', 'Te'), b = x.o >= 0 && x.P.c.formes[x.o] ? x.P.c.formes[x.o][0].b : [];
  const att = b[3] - x.S.A.y + 3.525;
  return [x.pa < .3 && !!x.pr && Math.abs(x.pr.p - att) < 1e-9 && Math.abs(att - .516) < 1e-3 && x.P.c.paires.length === 1, x.vu];
});
ctrl('(q) c : regard tourné de 45°, étiquette à 2,0 mm de son centre, face à un coin : rien avant (carré ± 1,7 droit : p = −0,3), une paire après (le coin va à 1,6 √2 + 0,15 = 2,413 mm : p = 0,413)', () => {
  const x = casQ('regard à 45°', 'Rg'), b = x.o >= 0 && x.P.c.formes[x.o] ? x.P.c.formes[x.o][0].b : [];
  return [Math.abs(b[0] - x.S.A.x - 2) < 1e-6 && Math.abs(x.pa + .3) < 1e-6 && !!x.pr && Math.abs(x.pr.p - (1.6 * Math.SQRT2 + .15 - (b[0] - x.S.A.x))) < 1e-9
    && x.P.c.paires.length === 1, x.vu];
});
ctrl('(q) c : bulle placée à la main contre le bout du mât d\'un point de test (en diagonale, à 1,6 mm du bout) : rien avant (carré ± 2 : p = −0,306), une paire après, contre le bout rond du mât (c, 3,4 ; demi-trait 0,125) : p = 0,125 + 2,225 − 1,6 = 0,75 (m186 : à la place de la croix d\'un appareil « supprimer », plus dessinée)', () => {
  const x = casQ('bulle au mât', 'Te', 'bulle'), m = x.P.rel.marques[x.o] || {};
  const att = .125 + 2.225 - Math.hypot(m.cx - x.S.A.x, m.cy - x.S.A.y + 3.4);
  return [Math.abs(x.pa + .306) < 1e-3 && !!x.pr && Math.abs(x.pr.p - att) < 1e-9 && Math.abs(att - .75) < 1e-3 && x.P.c.paires.length === 1, x.vu];
});
/* m186 : le cas de la croix (de m180 à m186 : une paire, p = 0,763). La bulle seule n'a pas de symbole autour d'elle (R 0) ; placée à
   la main, elle garde sa place, et son trait de rappel va de l'emplacement à son bord ; posée d'office, elle est centrée sur
   l'emplacement, sans trait */
ctrl('(q) c : bulle d\'un appareil « supprimer » sur l\'avant-projet (m186) : ni symbole ni croix ; placée à la main en diagonale à 4,30 mm, la bulle seule (R 0, disque de 2,225) garde sa place, avec un trait de l\'emplacement à son bord ; posée d\'office, centrée sur l\'emplacement, sans trait ; aucune paire ni coupe', () => {
  const traits = P => { const m = P.rel.marques[P.i('bulle', 'm1')] || {ordres: []}, O = P.rel.pages[0].ordres; return m.ordres.map(j => O[j]).filter(o => o.m === 'line').map(o => o.a); };
  const P = planQ('bulle seule'), m = P.rel.marques[P.i('bulle', 'm1')] || {A: {}}, A = m.A, L = traits(P);
  const Q = plan([['Wc', 'wc', 0, 0, {st: 'supprimer'}]], d => { d.anomManu = [manu('Wc')]; }, null, {mode: 'avp'}), n = Q.rel.marques[Q.i('bulle', 'm1')] || {A: {}};
  const u = Math.SQRT1_2, l = Math.hypot(3.04, 3.04) - 2.1, bout = L.length === 1 && [A.x, A.y, A.x + l * u, A.y + l * u].every((v, k) => Math.abs(L[0][k] - v) < 1e-9);
  const sansSymb = X => !X.rel.marques.some(k => k.k === 'symb'), vide = X => !X.c.paires.length && !X.c.coupes.length;
  const bon = sansSymb(P) && sansSymb(Q) && vide(P) && vide(Q) && m.R === 0 && m.statut === 'main' && Math.abs(m.cx - A.x - 3.04) < 1e-9 && Math.abs(m.cy - A.y - 3.04) < 1e-9 && bout
    && egal(P.c.formes[P.i('bulle', 'm1')], [{c: [m.cx, m.cy, 2.225]}]) && n.R === 0 && n.statut === 'office' && n.cx === n.A.x && n.cy === n.A.y && !traits(Q).length;
  return [bon, 'main : ' + court({cx: m.cx - A.x, cy: m.cy - A.y, R: m.R, statut: m.statut, traits: L}) + ' ; ' + dit(P.c) + ' / d\'office : ' + court({cx: n.cx - n.A.x, cy: n.cy - n.A.y, R: n.R, statut: n.statut, traits: traits(Q)}) + ' ; ' + dit(Q.c)];
});
ctrl('(q) c : bord d\'une étiquette à 1,65 mm du centre d\'un appareil : p = 0,25 avant (disque de 1,9 : pas de paire), 0,375 après (cercle de 1,9 et son demi-trait de 0,125 : une paire), à 1e-9', () => {
  const x = casQ('WC à 1,65 mm', 'Wc'), b = x.o >= 0 && x.P.c.formes[x.o] ? x.P.c.formes[x.o][0].b : [];
  return [Math.abs(b[1] - x.S.A.y - 1.65) < 1e-9 && Math.abs(x.pa - .25) < 1e-9 && !!x.pr && Math.abs(x.pr.p - .375) < 1e-9 && x.P.c.paires.length === 1,
    x.vu + ' ; bord à ' + (b[1] - x.S.A.y)];
});

/* (q) d : valeurs exactes, sur des relevés écrits à la main (aLaMain, avec les ordres q.o dans la marque du symbole) */
const bulleQ = (cx, cy, A) => ({m: {k: 'bulle', cle: 'b1', id: 'b1', num: 1, A, cx, cy, r: 2.1, R: 1, statut: 'main'}});
ctrl('(q) d : symbole d\'un segment (setLineWidth(0,3), line(100, 100, 110, 100)) contre une bulle (105, 102) de rayon 2,1 placée à la main : forme {p: les deux bouts, r: 0,15} ; p = 0,15 + 2,225 − 2 = 0,375', () => {
  const p = aLaMain([{m: {k: 'symb', id: 'S', A: {x: 105, y: 100}, R: 2}, o: [['setLineWidth', [.3]], ['line', [100, 100, 110, 100]]]}, bulleQ(105, 102, {x: 105, y: 100})]);
  const s = p.i('S'), b = p.i('b1'), pr = p.c.paires.find(x => x.a === s && x.b === b);
  return [egal(p.c.formes[s], [{p: [[100, 100], [110, 100]], r: .15}]) && !!pr && Math.abs(pr.p - .375) < 1e-9 && p.c.paires.length === 1, court(p.c.formes[s]) + ' ; ' + dit(p.c)];
});
ctrl('(q) d : symbole d\'un carré plein sans trait (rect(100, 100, 10, 10, \'F\')) contre une bulle (101, 105) : forme {p: les quatre coins, r: 0} ; p = 2,225 + 1 = 3,225 (le moindre recouvrement des cœurs, 1 mm vers la gauche)', () => {
  const p = aLaMain([{m: {k: 'symb', id: 'S', A: {x: 105, y: 105}, R: 2}, o: [['rect', [100, 100, 10, 10, 'F']]]}, bulleQ(101, 105, {x: 105, y: 105})]);
  const s = p.i('S'), b = p.i('b1'), pr = p.c.paires.find(x => x.a === s && x.b === b), F = p.c.formes[s];
  const coins = !!F && F.length === 1 && !!F[0].p && F[0].p.length === 4 && F[0].r === 0 && [[100, 100], [110, 100], [110, 110], [100, 110]].every(c => F[0].p.some(v => egal(v, c)));
  return [coins && !!pr && Math.abs(pr.p - 3.225) < 1e-9 && p.c.paires.length === 1, court(F) + ' ; ' + dit(p.c)];
});
ctrl('(q) d : texte libre en 8 pt (em 2,822 ; ligne de base y = 105, départ x = 100, largeur w) contre un symbole d\'un segment vertical (setLineWidth(0,3), line(100 + w/2, 95, 100 + w/2, 115)) : p = 0,15 + min(w/2, 10 + 0,21 em)', () => {
  const t0 = aLaMain([{m: {k: 'tx', id: 'X'}, l: [['Texte fictif', 100, 105]]}]), w = lignesDe(t0, t0.i('X'))[0].w, em = 8 * MM, xm = 100 + w / 2;
  const p = aLaMain([{m: {k: 'symb', id: 'S', A: {x: xm, y: 105}, R: 2}, o: [['setLineWidth', [.3]], ['line', [xm, 95, xm, 115]]]},
    {m: {k: 'tx', id: 'X'}, l: [['Texte fictif', 100, 105]]}]);
  const s = p.i('S'), x = p.i('X'), pr = p.c.paires.find(q => q.a === s && q.b === x), att = .15 + Math.min(w / 2, 10 + .21 * em);
  return [w > 1 && !!pr && Math.abs(pr.p - att) < 1e-9 && p.c.paires.length === 1, 'w ' + w + ' ; attendu ' + att + ' ; ' + dit(p.c)];
});
ctrl('(q) d : circle(105, 100, 2) sans style est tracé à l\'épaisseur de départ de jsPDF : disque de rayon 2 + 0,200025/2', () => {
  const p = aLaMain([{m: {k: 'symb', id: 'S', A: {x: 105, y: 100}, R: 2}, o: [['circle', [105, 100, 2]]]}]);
  return [egal(p.c.formes[p.i('S')], [{c: [105, 100, 2 + .200025 / 2]}]), court(p.c.formes[p.i('S')])];
});
ctrl('(q) d : le même cercle après saveGraphicsState, setLineWidth(1), restoreGraphicsState : l\'épaisseur est dépilée, le même rayon', () => {
  const p = aLaMain([{m: {k: 'symb', id: 'S', A: {x: 105, y: 100}, R: 2},
    o: [['saveGraphicsState', []], ['setLineWidth', [1]], ['restoreGraphicsState', []], ['circle', [105, 100, 2]]]}]);
  return [egal(p.c.formes[p.i('S')], [{c: [105, 100, 2 + .200025 / 2]}]), court(p.c.formes[p.i('S')])];
});
/* M1 de la relecture de m180 : les chemins que le moteur lit et que pdfPlan n'emprunte pas aujourd'hui pour un symbole (lines à l'ordre
   ancien, mis à l'échelle, en courbe ; triangle ; texte qui sort du dessin), puis la simplification (morceaux contenus ôtés). Bulles
   placées à la main ; formes attendues écrites en dur. coeurQ : un morceau {p, r} dont le cœur a les sommets K (dans un ordre
   quelconque), rangés dans le sens positif dès trois sommets (Σ(x_i·y_{i+1} − x_{i+1}·y_i) > 0, y vers le bas) */
const coeurQ = (f, K, r) => !!f && !!f.p && f.p.length === K.length && Math.abs(f.r - r) <= TOL && K.every(c => f.p.some(v => egal(v, c)))
  && (K.length < 3 || f.p.reduce((s, v, i) => { const w = f.p[(i + 1) % f.p.length]; return s + v[0] * w[1] - w[0] * v[1]; }, 0) > 0);
/* un symbole S d'ordres o, d'ancre A, contre la bulle b1 de centre (cx, cy) : la forme du symbole, la paire et le compte */
function contreBulleQ(o, A, cx, cy, l){
  const p = aLaMain([Object.assign({m: {k: 'symb', id: 'S', A, R: 2}, o}, l ? {l} : {}), bulleQ(cx, cy, A)]), s = p.i('S'), b = p.i('b1');
  return {p, F: p.c.formes[s], pr: p.c.paires.find(x => x.a === s && x.b === b), vu: court(p.c.formes[s]) + ' ; ' + dit(p.c)};
}
ctrl('(q) d : lines à l\'ordre ancien (x, y, jambes : lines(100, 102, [[10, 0]], [1, 1], \'S\')), après setLineWidth(0,3) : forme {p: [[100, 102], [110, 102]], r: 0,15}, la même qu\'à l\'ordre nouveau ; contre une bulle (105, 104) : p = 0,15 + 2,225 − 2 = 0,375', () => {
  const o = a => [['setLineWidth', [.3]], ['lines', a]], x = contreBulleQ(o([100, 102, [[10, 0]], [1, 1], 'S']), {x: 105, y: 102}, 105, 104);
  const q = aLaMain([{m: {k: 'symb', id: 'S', A: {x: 105, y: 102}, R: 2}, o: o([[[10, 0]], 100, 102, [1, 1], 'S'])}]);
  return [egal(x.F, [{p: [[100, 102], [110, 102]], r: .15}]) && egal(x.F, q.c.formes[q.i('S')]) && !!x.pr && Math.abs(x.pr.p - .375) < 1e-9 && x.p.c.paires.length === 1, x.vu];
});
ctrl('(q) d : lines mis à l\'échelle [2, 3] (lines([[1, 0], [0, 1]], 100, 100, [2, 3], \'S\'), après setLineWidth(0,3)) : deux jambes, (100, 100)–(102, 100) et (102, 100)–(102, 103), r 0,15 ; contre une bulle (104, 101,5) : p = 0,15 + 2,225 − 2 = 0,375 (la jambe verticale)', () => {
  const x = contreBulleQ([['setLineWidth', [.3]], ['lines', [[[1, 0], [0, 1]], 100, 100, [2, 3], 'S']]], {x: 101, y: 101.5}, 104, 101.5);
  return [egal(x.F, [{p: [[100, 100], [102, 100]], r: .15}, {p: [[102, 100], [102, 103]], r: .15}]) && !!x.pr && Math.abs(x.pr.p - .375) < 1e-9 && x.p.c.paires.length === 1, x.vu];
});
ctrl('(q) d : une jambe en courbe de Bézier (lines([[3, 0, 6, 4, 6, 6]], 100, 100, [1, 1], \'S\'), après setLineWidth(0,3)) : un morceau, l\'enveloppe de ses quatre points (100, 100), (103, 100), (106, 104) et (106, 106), r 0,15 ; contre une bulle (101,5, 98) : p = 0,375 (le côté qui va au premier point de contrôle)', () => {
  const x = contreBulleQ([['setLineWidth', [.3]], ['lines', [[[3, 0, 6, 4, 6, 6]], 100, 100, [1, 1], 'S']]], {x: 103, y: 103}, 101.5, 98);
  return [!!x.F && x.F.length === 1 && coeurQ(x.F[0], [[100, 100], [103, 100], [106, 104], [106, 106]], .15) && !!x.pr && Math.abs(x.pr.p - .375) < 1e-9 && x.p.c.paires.length === 1, x.vu];
});
ctrl('(q) d : triangle(100, 100, 110, 100, 105, 108) sans style, après setLineWidth(0,3) : tracé, comme dans jsPDF ; un morceau, ses trois sommets, r 0,15 ; contre une bulle (105, 98) : p = 0,15 + 2,225 − 2 = 0,375 (0,225 s\'il n\'était que plein : pas de paire)', () => {
  const x = contreBulleQ([['setLineWidth', [.3]], ['triangle', [100, 100, 110, 100, 105, 108]]], {x: 105, y: 103}, 105, 98);
  return [!!x.F && x.F.length === 1 && coeurQ(x.F[0], [[100, 100], [110, 100], [105, 108]], .15) && !!x.pr && Math.abs(x.pr.p - .375) < 1e-9 && x.p.c.paires.length === 1, x.vu];
});
/* il garde aussi le saut des paires de marques aux boîtes disjointes (M2 de la relecture de m180) : la bulle ne touche que le second
   morceau, hors de la boîte du premier ; une boîte de marque réduite à celle du premier morceau ôterait la paire */
ctrl('(q) d : texte d\'un symbole qui sort de son dessin (circle(105, 100, 1, \'S\') après setLineWidth(0,3), puis « Texte fictif » en 8 pt, ligne de base y = 105, départ x = 100, largeur w) : deux morceaux, le disque de 1,15 et la boîte de la ligne (A17) ; contre une bulle 1,5 mm sous la boîte : p = 2,225 − 1,5 = 0,725', () => {
  const t0 = aLaMain([{m: {k: 'tx', id: 'X'}, l: [['Texte fictif', 100, 105]]}]), w = lignesDe(t0, t0.i('X'))[0].w, em = 8 * MM, bas = 105 + .21 * em;
  const x = contreBulleQ([['setLineWidth', [.3]], ['circle', [105, 100, 1, 'S']]], {x: 105, y: 100}, 100 + w / 2, bas + 1.5, [['Texte fictif', 100, 105]]);
  return [w > 4 && egal(x.F, [{c: [105, 100, 1.15]}, {b: [100, 105 - .72 * em, 100 + w, bas]}]) && !!x.pr && Math.abs(x.pr.p - .725) < 1e-9 && x.p.c.paires.length === 1,
    'w ' + w + ' ; ' + x.vu];
});
ctrl('(q) d : simplification : un disque plein (103, 103) de 0,5, puis, après setLineWidth(0,2), un carré tracé et plein (rect(100, 100, 10, 10, \'FD\')), un segment et un cercle dedans, enfin le segment (108, 105)–(112, 105) qui en sort, puis le même à l\'envers : restent le carré {p: ses coins, r: 0,1} et le premier de ces deux segments, tel quel', () => {
  const p = aLaMain([{m: {k: 'symb', id: 'S', A: {x: 105, y: 105}, R: 2}, o: [['circle', [103, 103, .5, 'F']], ['setLineWidth', [.2]], ['rect', [100, 100, 10, 10, 'FD']],
    ['line', [101, 101, 109, 109]], ['circle', [105, 105, 1, 'S']], ['line', [108, 105, 112, 105]], ['line', [112, 105, 108, 105]]]}]);
  const F = p.c.formes[p.i('S')];
  return [!!F && F.length === 2 && coeurQ(F[0], [[100, 100], [110, 100], [110, 110], [100, 110]], .1) && egal(F[1], {p: [[108, 105], [112, 105]], r: .1}), court(F)];
});

/* (q) e : repli sur l'ancienne forme, pour une marque de symbole sans morceau */
ctrl('(q) e : repli : le symbole S de (o) f, sans ordre, garde son disque de rayon R ; p = 0,6 avec l\'étiquette placée à la main', () => {
  const s = aLaMain([
    {m: {k: 'symb', id: 'S', A: {x: 211, y: 150}, R: 2}},
    {m: {k: 'etiq', id: 'T', A: {x: 216, y: 150}, statut: 'main'}, l: [['Regard fictif T', 212.4, 150.5]]}]);
  const si = s.i('S'), ti = s.i('T'), pr = s.c.paires.find(x => x.a === si && x.b === ti);
  return [egal(s.c.formes[si], [{c: [211, 150, 2]}]) && !!pr && Math.abs(pr.p - .6) < 1e-9 && s.c.paires.length === 1, court(s.c.formes[si]) + ' ; ' + dit(s.c)];
});
ctrl('(q) e : repli : une marque dont le seul ordre de dessin a le style null (rien de peint) garde l\'ancienne forme, carré ± R (forme carre) ou disque de rayon R ; p = 0,725 avec une bulle, par l\'ancienne formule', () => {
  const p = aLaMain([
    {m: {k: 'symb', id: 'S', A: {x: 105, y: 100}, R: 2, forme: 'carre'}, o: [['setLineWidth', [.3]], ['circle', [105, 100, 1.5, null]]]},
    {m: {k: 'symb', id: 'U', A: {x: 150, y: 100}, R: 1.5, forme: 'disque'}, o: [['lines', [[[2, 0], [0, 2]], 149, 99, [1, 1], null, true]]]},
    bulleQ(105, 103.5, {x: 105, y: 100})]);
  const s = p.i('S'), u = p.i('U'), b = p.i('b1'), pr = p.c.paires.find(x => x.a === s && x.b === b);
  return [egal(p.c.formes[s], [{b: [103, 98, 107, 102]}]) && egal(p.c.formes[u], [{c: [150, 100, 1.5]}]) && !!pr && Math.abs(pr.p - .725) < 1e-9 && p.c.paires.length === 1,
    court([p.c.formes[s], p.c.formes[u]]) + ' ; ' + dit(p.c)];
});

/* (q) f : garde par rejeu. Le moteur suppose ce que pdfPlan fait de chaque symbole : bouts et jonctions ronds (un segment élargi de son
   demi-trait de tous côtés), aucun pointillé (le trait est plein), jamais le style null (le dessin se voit). La page 1 est rejouée avec
   une pile (saveGraphicsState, restoreGraphicsState, sans effet sur une pile vide) qui garde le bout, la jonction et le pointillé ; au
   départ, ceux de jsPDF (bout et jonction 0, aucun pointillé) */
const ROND_Q = new Set([1, '1', 'round', 'rounded', 'circle']);
const STYLE_Q = {circle: 3, ellipse: 4, rect: 4, roundedRect: 6, triangle: 6, line: 4, lines: 4};
function gardeQ(rel){
  const O = rel.pages[0].ordres, E = [], pile = [], ko = [];
  let s = {bout: 0, jonction: 0, tirets: []}, n = 0;
  O.forEach((o, j) => {
    E[j] = s;
    if (o.m === 'setLineCap') s = Object.assign({}, s, {bout: o.a[0]});
    else if (o.m === 'setLineJoin') s = Object.assign({}, s, {jonction: o.a[0]});
    else if (o.m === 'setLineDashPattern' || o.m === 'setLineDash') s = Object.assign({}, s, {tirets: o.a[0]});
    else if (o.m === 'saveGraphicsState') pile.push(s);
    else if (o.m === 'restoreGraphicsState' && pile.length) s = pile.pop();
  });
  rel.marques.forEach(m => {
    if (m.k !== 'symb' || m.page !== 1) return;
    m.ordres.forEach(j => {
      const o = O[j];
      if (!(o.m in STYLE_Q)) return;
      n++;
      const e = E[j], tirets = Array.isArray(e.tirets) ? e.tirets.length > 0 : !!e.tirets;
      if (!ROND_Q.has(e.bout) || !ROND_Q.has(e.jonction) || tirets || o.a[STYLE_Q[o.m]] === null) ko.push(m.id + ' ' + o.m + ' : ' + court(e) + ' style ' + o.a[STYLE_Q[o.m]]);
    });
  });
  return {n, ko};
}
ctrl('(q) f : garde par rejeu : chaque ordre de dessin d\'une marque de symbole a des bouts et des jonctions ronds, aucun pointillé et un style autre que null (plans de (q) a et cinq témoins)', () => {
  let n = 0;
  const ko = [];
  PLANS_QA.forEach(q => { const r = gardeQ(planQA(q).rel); n += r.n; r.ko.forEach(k => ko.push(q.nom + ', ' + k)); });
  TEMOINS.forEach(t => { const r = gardeQ(chevDe(t).rel); n += r.n; if (!r.n) ko.push(t.nom + ' : aucun ordre'); r.ko.forEach(k => ko.push(t.nom + ', ' + k)); });
  return [!ko.length && n > 720, n + ' ordres de dessin' + (ko.length ? ' ; ' + ko.length + ' écarts : ' + ko.slice(0, 3).join(' ; ') : '')];
});
/* (q) f, M6 de la relecture de m180 : le moteur compte un chemin fermé, ou peint avec un fond, par l'enveloppe de ses points, et une
   jambe en courbe par celle de ses quatre points ; l'oracle de (q) a prend lui aussi l'enveloppe. C'est le dessin exact d'un polygone
   convexe parcouru une fois et sans courbe : chaque point sur le bord de son enveloppe (marche de Jarvis) et la même aire, à 1e-9 près.
   Les points se lisent dans les ordres rect, triangle et lines (ordre ancien admis, échelle comprise). La garde est d'abord essayée sur
   un relevé écrit à la main : un L plein (concave), un nœud papillon fermé (croisé) et une courbe */
const FOND_Q = new Set(['F', 'f', 'f*', 'FD', 'DF', 'B', 'B*']);
const aireQ = P => Math.abs(P.reduce((s, v, i) => { const w = P[(i + 1) % P.length]; return s + (v[0] - P[0][0]) * (w[1] - P[0][1]) - (w[0] - P[0][0]) * (v[1] - P[0][1]); }, 0)) / 2;
function convexesQ(rel){
  const O = rel.pages[0].ordres, ko = [];
  let n = 0;
  rel.marques.forEach(m => {
    if (m.k !== 'symb' || m.page !== 1) return;
    m.ordres.forEach(j => {
      const o = O[j], a = o.a;
      let pts, ferme, st, courbe = false;
      if (o.m === 'rect'){ pts = [[a[0], a[1]], [a[0] + a[2], a[1]], [a[0] + a[2], a[1] + a[3]], [a[0], a[1] + a[3]]]; ferme = true; st = a[4]; }
      else if (o.m === 'triangle'){ pts = [[a[0], a[1]], [a[2], a[3]], [a[4], a[5]]]; ferme = true; st = a[6]; }
      else if (o.m === 'lines'){
        let G = a[0], x = a[1], y = a[2];
        if (typeof G === 'number'){ G = a[2]; x = a[0]; y = a[1]; }
        const k = a[3] || [1, 1];
        pts = [[x, y]]; ferme = !!a[5]; st = a[4];
        G.forEach(g => { if (g.length !== 2) courbe = true; x += g[g.length - 2] * k[0]; y += g[g.length - 1] * k[1]; pts.push([x, y]); });
      }
      else return;
      n++;
      const nom = m.id + ' ' + o.m;
      if (courbe) ko.push(nom + ' : jambe en courbe');
      if (!ferme && !FOND_Q.has(st)) return;
      const H = jarvis(pts), bord = p => H.length < 3 ? dK(H, p[0], p[1]) : Math.min(...H.map((v, i) => dSegQ(p[0], p[1], v, H[(i + 1) % H.length])));
      const loin = Math.max(...pts.map(bord)), aP = aireQ(pts), aH = H.length < 3 ? 0 : aireQ(H);
      if (loin > 1e-9) ko.push(nom + ' : un point à ' + loin.toFixed(4) + ' mm du bord de l\'enveloppe (concave)');
      if (Math.abs(aP - aH) > 1e-9) ko.push(nom + ' : aire ' + aP.toFixed(4) + ' pour ' + aH.toFixed(4) + ' à l\'enveloppe (concave, croisé ou parcouru plus d\'une fois)');
    });
  });
  return {n, ko};
}
ctrl('(q) f : chaque chemin fermé ou peint d\'une marque de symbole (rect, triangle, lines) est un polygone convexe parcouru une fois (chaque point sur le bord de l\'enveloppe, la même aire, à 1e-9 près) et aucune jambe n\'est une courbe : l\'enveloppe du moteur et de l\'oracle est le dessin exact (M6 de la relecture de m180 ; plans de (q) a et cinq témoins ; la garde voit un L concave, un nœud papillon et une courbe écrits à la main)', () => {
  const e = convexesQ(aLaMain([{m: {k: 'symb', id: 'S', A: {x: 105, y: 105}, R: 2}, o: [
    ['lines', [[[10, 0], [0, 4], [-6, 0], [0, 6], [-4, 0]], 100, 100, [1, 1], 'F', true]],
    ['lines', [[[10, 10], [0, -10], [-10, 10]], 100, 100, [1, 1], 'S', true]],
    ['lines', [[[3, 0, 6, 4, 6, 6]], 100, 100, [1, 1], 'S']]]}]).rel);
  const voit = e.n === 3 && e.ko.length === 4 && /concave\)$/.test(e.ko[0]) && /^S lines : aire 64\.0000 pour 82\.0000/.test(e.ko[1])
    && /^S lines : aire 0\.0000 pour 100\.0000/.test(e.ko[2]) && /courbe$/.test(e.ko[3]);
  let n = 0;
  const ko = [];
  PLANS_QA.forEach(q => { const r = convexesQ(planQA(q).rel); n += r.n; r.ko.forEach(k => ko.push(q.nom + ', ' + k)); });
  TEMOINS.forEach(t => { const r = convexesQ(chevDe(t).rel); n += r.n; if (!r.n) ko.push(t.nom + ' : aucun chemin'); r.ko.forEach(k => ko.push(t.nom + ', ' + k)); });
  return [voit && !ko.length && n > 600, n + ' chemins' + (ko.length ? ' ; ' + ko.length + ' écarts : ' + ko.slice(0, 3).join(' ; ') : '') + ' ; essai : ' + e.ko.join(' ; ')];
});

/* (q) g : comptes (paires/coupes), écrits en dur */
ctrl('(q) g : comptes des plans construits de (q) c : caniveau 0/0 ; fosse 0/0 ; gargouille 0/0 ; exutoire 0/0 ; test au pied 0/0 ; test au drapeau 1/0 ; regard à 45° 1/0 ; bulle au mât 1/0 ; bulle seule 0/0 ; WC à 1,65 mm 1/0 (avant m180 : 1/0 pour les cinq premiers, 0/0 pour les cinq autres ; la bulle seule, cas de la croix avant m186 : 1/0 de m180 à m186)', () => {
  const vus = PLANS_Q.map(([nom]) => { const p = planQ(nom); return nom + ' ' + p.c.paires.length + '/' + p.c.coupes.length; }).join(' ; ');
  return [vus === 'caniveau 0/0 ; fosse 0/0 ; gargouille 0/0 ; exutoire 0/0 ; test au pied 0/0 ; test au drapeau 1/0 ; regard à 45° 1/0 ; bulle au mât 1/0 ; bulle seule 0/0 ; WC à 1,65 mm 1/0', vus];
});
/* les paires d'un témoin, décrites par leurs marques (un symbole par son type : les identifiants de la démonstration sont tirés au
   hasard), dans l'ordre */
const sortesQ = t => { const {rel, c} = chevDe(t), sorte = i => { const m = rel.marques[i]; return m.k === 'symb' ? 'symb ' + (t.d.el.find(e => e.id === m.id) || {}).t : m.k; };
  return c.paires.map(p => sorte(p.a) + ' / ' + sorte(p.b)).sort().join(', ') + ' ; coupes ' + c.coupes.length; };
ctrl('(q) g : comptes qui changent avec m180 (paires/coupes, avant → après) : TEMOINS[0] et TEMOINS[2] 1/0 → 3/0 (la bulle de la boîte contre son carré tracé, tourné avec le plan et élargi de son demi-trait ; la bulle du point de test contre son drapeau, qui monte à 3,4 mm) ; TEMOINS[3] 1/0 → 2/0 (l\'étiquette de R1 contre le carré du regard, tourné avec le plan) ; TEMOINS[4] 5/0 → 6/0 (la même) ; TEMOINS[1] reste 3/0 ; puis m186 : TEMOINS[1] 3/0 → 2/0 (l\'étiquette du tuyau « à supprimer » n\'est plus imprimée), TEMOINS[4] 6/0 → 5/0 (ni la fosse ni le tuyau « à supprimer » : leur paire d\'étiquettes disparaît ; l\'étiquette de R1, posée d\'office, quitte le carré du regard pour toucher celle de B1) ; puis m192 : TEMOINS[0] et TEMOINS[2] 3/0 → 1/0, TEMOINS[1] 2/0 → 0/0 (démonstration coupée : voir (o) g) ; puis m219 : TEMOINS[3] 2/0 → 1/0 (le tuyau L7 « Projet », que l\'état des lieux ne dessine pas, ne gêne plus l\'étiquette de R1, posée d\'office : elle quitte le carré du regard) ; puis m243 : TEMOINS[4] 5/0 → 3/0, TEMOINS[3] reste 1/0 (l\'étiquette de la descente, posée d\'office, évite le texte libre : voir (o) g)', () => {
  const vus = [0, 1, 2, 3, 4].map(k => 'T' + k + ' : ' + sortesQ(TEMOINS[k])), att = [
    'T0 : symb test / bulle ; coupes 0',
    'T1 :  ; coupes 0',
    'T2 : symb test / bulle ; coupes 0',
    'T3 : etiq / bulle ; coupes 0',
    'T4 : etiq / etiq, symb descente / tx, tx / bulle ; coupes 0'];
  return [vus.join(' | ') === att.join(' | '), vus.join(' | ')];
});
ctrl('(q) g : la bulle en diagonale d\'un appareil de (e) reste sans paire : disque de 1,9 + 0,125 contre la bulle de 2,225, p = 4,25 − D ≈ −0,05', () => {
  const p = plan([['Wc', 'wc', 0, 0]], d => { d.anomManu = [manu('Wc', {dx: .608, dy: -.608})]; });
  const s = p.i('symb', 'Wc'), b = p.i('bulle', 'm1'), F = p.c.formes[s] || [], S = p.rel.marques[s] || {A: {}}, m = p.rel.marques[b] || {};
  const pq = 2.025 + 2.225 - Math.hypot(m.cx - S.A.x, m.cy - S.A.y);
  return [egal(F, [{c: [S.A.x, S.A.y, 2.025]}]) && pq < -.04 && pq > -.06 && !p.c.paires.length, 'p ' + pq + ' ; ' + court(F) + ' ; ' + dit(p.c)];
});

/* (r) « Espacer » (m181 ; A18 de la conception de l'aperçu, P3) : espacerPlan replace, sur le relevé d'un plan, les étiquettes qui ne sont
   pas placées à la main et les bulles sans position ou déjà espacées qui chevauchent ou que le cadre coupe ; appliquerEspacer les écrit
   dans le dossier, puis fige ce que le rendu déplacerait ; messageEspacer dit le résultat. Un cas : un croquis, son plan (mode, fond,
   options, signature) et un relever pareil à celui de calculerApercu (pdfPlan sur copie(d), même plan, même fond, mêmes options ; ici
   sur le releveur strict). « Ce qui ne chevauche rien ne bouge pas » s'entend au moment de son tour (A18, 5 : c recalculé) : un élément
   qu'un autre vient chevaucher en se déplaçant devient candidat aux passes suivantes [p]. */
function casR(d, q){
  q = q || {};
  const mode = q.mode || 'edl', o = Object.assign({}, q.o, {mode});
  const relever = x => {
    const rel = V.releveurPdf(J0, {strict: true});
    fige(() => signe(q.sig, () => V.pdfPlan(copie(x), q.fond || null, Object.assign({}, o, {cible: rel, marque: rel.marque}))));
    return rel;
  };
  return {d, mode, q, relever, rel: relever(d), E: V.echellePlan(copie(d), mode)};
}
const temoinR = t => casR(copie(t.d), {mode: t.o.mode, o: t.o, fond: t.fond, sig: t.sig});
/* croquis construit : doc({o, l}), toutes les étiquettes posées d'office (lab null), prep, puis l'échelle (1/200 par défaut) et la rotation */
const croquisR = (o, l, prep, q) => { q = q || {}; const d = doc({o, l}); d.el.forEach(e => { e.lab = null; }); if (prep) prep(d);
  return Object.assign(d, {echelle: q.ech === undefined ? 200 : q.ech, rot: q.rot || 0}); };
const cleR = m => m.k + ':' + (m.k === 'bulle' ? m.cle : m.id);
const vueR = m => m.page === 1 && (m.k === 'etiq' || m.k === 'tx' || m.k === 'bulle');
const candR = m => m.page === 1 && (m.k === 'etiq' ? ['office', 'collecteur', 'ecart'].includes(m.statut) : m.k === 'bulle' && ['office', 'ecart'].includes(m.statut));
/* nombre de problèmes (paires et coupes) de chevauchementsPlan où figure la marque i */
const problemesR = (c, i) => c.paires.filter(p => p.a === i || p.b === i).length + c.coupes.filter(x => x.i === i).length;
const ordresR = rel => rel.pages.map(p => p.ordres.map(o => ({m: o.m, a: o.a})));

/* cas gardés en dur, trouvés par une recherche déterministe (générateur congruentiel s ← 1103515245 s + 12345 mod 2^32, graine
   k × 2654435761 ; points P0, P1… tirés dans W × H m au dixième, type parmi regard, boîte, regard, descente, regard, texte d'étiquette
   au hasard ; anomalies saisies à la main sur des points tirés au hasard, sans place gardée), écrits « type x y texte » (r : regard,
   b : boîte, d : descente ; texte : rang dans TXT_R ou LONG_R). DENSE_R (graine 3, 60 points dans 8 × 7 m, six anomalies) : T0 = 88,
   37 éléments espacés en 4 passes, 2 chevauchements restent, 6 figés. PASSES_R (graine 231, 24 points dans 4 × 3 m, textes longs, deux
   anomalies) : T0 = 46, 18 espacés en 4 passes, 1 figé. GEL_R (graine 4, 6 points dans 3 × 3 m, deux tronçons) : l'étiquette de P0
   espacée, celle de P1, posée d'office, bougerait au rendu : figée. */
const TXT_R = ['Regard fictif', 'Boîte fictive', 'R2', 'Tampon fonte fictif', 'B', 'Regard de visite fictif'];
const LONG_R = ['Regard de visite fictif numéro un', 'Boîte de branchement fictive\nsur deux lignes', 'Tampon fonte fictif à desceller', 'Regard fictif'];
const TYPE_R = {r: 'regard', b: 'boite', d: 'descente'};
const DENSE_R = ['r 0.4 1.6 0', 'r 3.1 3.9 2', 'r 7.3 4.9 0', 'r 1 6.5 5', 'r 5.6 3.4 2', 'r 7.5 7 2', 'r 3.4 2.9 1', 'b 2.1 6.5 2', 'r 6.9 1.7 4', 'r 7.4 0.6 2',
  'r 2.1 6.8 4', 'r 4.5 4.2 2', 'b 0.6 1.7 2', 'r 0.9 1.1 0', 'r 4.7 6.4 5', 'r 1 6.6 5', 'r 3.7 6.5 4', 'r 0.6 5.6 1', 'r 2.6 2 0', 'b 4.7 3.9 0',
  'd 1 1.3 0', 'd 4.9 3.8 1', 'b 4.9 2.9 1', 'r 4.2 2.2 1', 'r 4.9 6.4 3', 'r 1.5 3.8 5', 'r 2.2 3.6 0', 'r 7.3 0.5 1', 'b 2.6 5.9 5', 'd 3.1 1.8 4',
  'b 1.4 3.2 3', 'b 4.4 2.5 0', 'r 0 0.9 4', 'r 2.7 1.3 5', 'd 6.1 2.5 3', 'r 4 7 1', 'b 1 0.4 1', 'b 1.2 3.3 2', 'r 3.3 2.6 0', 'r 4.1 6.4 2',
  'b 2.9 5.5 2', 'b 2.8 4.7 1', 'r 7.4 2.1 4', 'r 4.1 4.9 2', 'd 7.9 6.6 1', 'r 2.7 2.7 3', 'b 7.7 2.1 2', 'r 7.8 2.8 1', 'd 3 2.8 4', 'r 6.2 6.8 3',
  'r 3.3 4.3 1', 'r 3.2 0.8 4', 'r 2.8 6.4 1', 'b 0.8 1.7 2', 'r 7.5 1.2 1', 'r 5.9 5.4 5', 'r 5.8 5.6 4', 'd 7.1 0.8 0', 'r 2.6 2.6 1', 'r 6.4 5 3'];
const DENSE_AN = ['P32', 'P37', 'P40', 'P35', 'P36', 'P20'];
const PASSES_R = ['b 2.6 1.7 0', 'r 3.9 1.4 1', 'r 3.8 1.3 3', 'd 0.8 0.6 1', 'd 1.2 0 1', 'd 2.4 0.3 1', 'd 0.4 2 1', 'b 3.7 0 3', 'r 2.2 0.9 2', 'r 3.5 2 0',
  'r 3 0.3 2', 'r 1.9 1.4 3', 'r 2.5 2.4 1', 'r 0.5 1.4 0', 'd 3.9 2.7 2', 'r 3.5 1 1', 'r 0.6 0.2 1', 'r 1.9 2.4 3', 'r 3.9 2.5 2', 'r 1 0.3 3',
  'r 1.8 1.3 1', 'd 1.2 1.8 0', 'r 1.5 2.5 2', 'r 0.7 2.4 1'];
const PASSES_AN = ['P0', 'P1'];
const GEL_R = ['b 1.4 2.2 3', 'b 1.8 3 2', 'd 1.5 2.1 1', 'b 2.3 1.4 0', 'd 1.9 0.2 5', 'b 2.1 0.6 2'];
const GEL_L = [['L0', 'tr', 'EU', '', ['P5', 'P2']], ['L1', 'tr', 'EU', '', ['P5', 'P3']]];
const tireR = (lignes, txt, an, l) => croquisR(lignes.map((s, i) => { const [t, x, y, k] = s.split(' '); return ['P' + i, TYPE_R[t], Number(x), Number(y), {etiq: txt[Number(k)]}]; }),
  l, d => { d.anomManu = (an || []).map((ob, i) => ({id: 'a' + i, objId: ob, reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'})); });

/* (b) quatre regards, une seule paire : les étiquettes posées d'office de P0 et de P1 (graine 3, 4 points dans 2 × 2 m) */
const pairesR = () => croquisR([['P0', 'regard', 0.1, 0.4, {etiq: 'Regard fictif'}], ['P1', 'regard', 0.8, 1.1, {etiq: 'R2'}],
  ['P2', 'regard', 1.8, 1.4, {etiq: 'Regard fictif'}], ['P3', 'regard', 0.2, 1.9, {etiq: 'Regard de visite fictif'}]]);
/* (c) collecteur C de (-10, -5) à (10, -5) puis à (100, -5) (comme colVu de (p)) : son ancre, (55, -5), est hors du cadre ; son étiquette,
   posée d'office le long de son premier segment (100 mm sur le papier, son morceau visible), est couverte par un texte libre placé là */
const collecteurR = () => croquisR([['R1', 'regard', -20, 0], ['R2', 'regard', 20, 0]], [['C', 'col', 'EU', '', [[-10, -5], [10, -5], [100, -5]]]], d => {
  lab(d, 'R1', {off: true}); lab(d, 'R2', {off: true});
  d.el.push({id: 'X1', k: 'tx', x: 0, y: -4.2, txt: 'Texte fictif sur le collecteur', taille: 2.5});
});
/* (d) trois symboles (S1 au-dessus, S2 à droite, S3 à gauche) autour d'une paire d'étiquettes candidates, celles de A et de B, placées
   par « Espacer » (ecart) l'une sur l'autre, au-dessus de S1 */
const troisR = () => croquisR([['A', 'regard', 0, 0, {etiq: 'Regard fictif A'}], ['B', 'regard', 0.4, 0, {etiq: 'Regard fictif B'}],
  ['S1', 'regard', 0, 1.2], ['S2', 'boite', 1.6, 0.4], ['S3', 'descente', -1.4, 0.4]], null, d => {
  lab(d, 'A', {dx: 0, dy: 1.5, E: 200, ecart: true}); lab(d, 'B', {dx: 0, dy: 1.6, E: 200, ecart: true}); ['S1', 'S2', 'S3'].forEach(id => lab(d, id, {off: true}));
});
/* (i) Pa et Pc dans les coins bas gauche et haut droit du cadre (Pc dans la zone réservée du nord) ; tronçon T de (-5, 3) à (5, 3) ; une
   anomalie saisie à la main sur Pc, sa bulle posée d'office */
const coinR = () => croquisR([['Pa', 'regard', -20, -19], ['Pc', 'regard', 20, 19, {etiq: 'Regard fictif du coin'}]],
  [['T', 'tr', 'EU', '', [[-5, 3], [5, 3]], 0, {etiq: 'Tronçon fictif T'}]], d => { d.anomManu = [manu('Pc')]; });
/* (m) deux regards à 2 mm, étiquettes la et lb ; un regard, étiquette placée à la main, et la bulle b d'une anomalie saisie à la main */
const deuxR = (la, lb) => croquisR([['A', 'regard', 0, 0, {etiq: 'Regard fictif A'}], ['B', 'regard', 0.4, 0, {etiq: 'Regard fictif B'}]], null,
  d => { lab(d, 'A', la); lab(d, 'B', lb); });
const bulleR = b => croquisR([['A', 'regard', 0, 0, {etiq: 'Regard fictif A'}]], null, d => { lab(d, 'A', {dx: 0, dy: 1.5, main: true}); d.anomManu = [manu('A', b)]; });

const CAS_R = [
  ['T0', () => temoinR(TEMOINS[0])], ['T1', () => temoinR(TEMOINS[1])], ['T2', () => temoinR(TEMOINS[2])], ['T3', () => temoinR(TEMOINS[3])],
  ['T4', () => temoinR(TEMOINS[4])],
  /* m192 : TEMOINS[1], l'étiquette du tuyau du regard à la boîte EU posée d'office à sa place d'avant m192 (1,19 m plus bas), sur le carré de
     la boîte et l'étiquette « Projet Ø100 » de la descente : « Espacer » a de quoi faire sur l'avant-projet de la démonstration ((r) l) */
  ['T1 serré', () => temoinR(Object.assign({}, TEMOINS[1], {d: (() => { const d = copie(TEMOINS[1].d), ix = V.indexDoc(d), bout = (e, k) => ix[e.v[k].a] || {};
    d.el.find(e => e.k === 'ln' && e.t === 'tr' && bout(e, 0).t === 'regard' && bout(e, e.v.length - 1).t === 'boite' && bout(e, e.v.length - 1).p.res === 'EU').lab = {dx: 2.04575, dy: -1.187025, E: 250};
    return d; })()}))],
  ['sans problème', () => casR(croquisR([['A', 'regard', -10, 0, {etiq: 'Regard fictif A'}], ['B', 'regard', 10, 0, {etiq: 'Regard fictif B'}]]))],
  ['une paire', () => casR(pairesR())], ['collecteur', () => casR(collecteurR())], ['trois symboles', () => casR(troisR())],
  ['passes', () => casR(tireR(PASSES_R, LONG_R, PASSES_AN))], ['dense', () => casR(tireR(DENSE_R, TXT_R, DENSE_AN))],
  ['gel', () => casR(tireR(GEL_R, TXT_R, null, GEL_L))], ['coin', () => casR(coinR())],
  ['main et ecart', () => casR(deuxR({dx: 0, dy: 1.5, main: true}, {dx: 0, dy: 1.6, E: 200, ecart: true}))],
  ['deux main', () => casR(deuxR({dx: 0, dy: 1.5, main: true}, {dx: 0, dy: 1.6, main: true}))],
  ['bulle ecart', () => casR(bulleR({dx: 0, dy: 1.5, E: 200, ecart: true}))], ['bulle main', () => casR(bulleR({dx: 0, dy: 1.5}))]
];
/* un cas passé par « Espacer » (mémorisé) : chev0 (avant) ; d0, le croquis d'avant ; res (espacerPlan, chronométré : ms) ; relInchange
   (relevé identique, en JSON, après espacerPlan) ; ap (appliquerEspacer sur le croquis du cas) ; rel2 et chev2, le relevé qui suit */
function espR(nom){
  return une('esp|' + nom, () => {
    const c = CAS_R.find(x => x[0] === nom)[1](), chev0 = V.chevauchementsPlan(c.rel), d0 = copie(c.d), avant = JSON.stringify(c.rel);
    const t = Date.now(), res = V.espacerPlan(c.rel, c.E), ms = Date.now() - t, relInchange = JSON.stringify(c.rel) === avant;
    const ap = V.appliquerEspacer(c.d, c.mode, c.rel, c.E, res, c.relever), rel2 = c.relever(c.d);
    return {c, chev0, d0, res, ms, relInchange, ap, rel2, chev2: V.chevauchementsPlan(rel2)};
  });
}
const tousR = () => CAS_R.map(x => [x[0], espR(x[0])]);
const ditR = (rel, res) => res.deplaces.map(x => cleR(rel.marques[x.i])).join(' ') || 'aucun';
/* place du modèle d'une marque : celle du relevé, ou sa place nouvelle si elle est déplacée */
function modeleR(r){
  const mod = {};
  r.c.rel.marques.forEach(m => { if (vueR(m)) mod[cleR(m)] = [m.cx, m.cy]; });
  r.res.deplaces.forEach(x => { mod[cleR(r.c.rel.marques[x.i])] = [x.cx, x.cy]; });
  return mod;
}
/* positions placées à la main d'un dossier : textes libres, étiquettes main, bulles stockées sans ecart, valeurs propres de l'avant-projet
   de ces sortes */
const mainsR = d => JSON.stringify({
  tx: d.el.filter(e => e.k === 'tx').map(e => [e.id, e.x, e.y, e.decal]),
  lab: d.el.filter(e => e.lab && e.lab.main).map(e => [e.id, e.lab]),
  manu: (d.anomManu || []).filter(a => a.bulle && !a.bulle.ecart && !a.bulle.auto).map(a => [a.id, a.bulle]),
  dec: Object.entries(d.decisions || {}).filter(([, v]) => v && v.bulle && !v.bulle.ecart && !v.bulle.auto).map(([k, v]) => [k, v.bulle]),
  avpLab: Object.entries(((d.plans || {}).avp || {}).lab || {}).filter(([, v]) => v && v.main),
  avpBulle: Object.entries(((d.plans || {}).avp || {}).bulle || {}).filter(([, v]) => v && !v.ecart && !v.auto && !v.off)
});
/* segment [x1, y1, x2, y2] qui touche la boîte [x0, y0, x1, y1] (bords compris) : découpe de Liang et Barsky, écrite ici */
function segDansBoiteR(s, b){
  let t0 = 0, t1 = 1;
  const dx = s[2] - s[0], dy = s[3] - s[1];
  for (const [p, q] of [[-dx, s[0] - b[0]], [dx, b[2] - s[0]], [-dy, s[1] - b[1]], [dy, b[3] - s[1]]]){
    if (p === 0){ if (q < 0) return false; continue; }
    const r = q / p;
    if (p < 0){ if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
  }
  return t0 <= t1;
}
/* zones réservées du cadre (nord, barre d'échelle) et barre d'échelle du plan, comme pdfPlan les pose (zonesReservees, barreEchelle) */
const barreR = m => { let Lm = 1; [1, 2, 5, 10, 20, 50, 100].forEach(v => { if (v / m <= 45) Lm = v; }); return Lm; };
const reserveR = (F, Lp) => [[F.x + F.w - 22, F.y + 1, F.x + F.w, F.y + 23], [F.x + 4, F.y + F.h - 14, F.x + Lp + 38, F.y + F.h - 4]];
/* places attendues d'une marque (A18, 3), calculées ici : directions par cos et sin, centres bruts, puis dansCadrePage et doublons ;
   n : le nombre de centres bruts */
function placesR(M, E){
  const m = E / 1000, F = V.cadrePlan(), reserve = reserveR(F, barreR(m) / m), bulle = M.k === 'bulle', out = [];
  const w = bulle ? 2 * M.r + .6 : M.w, h = bulle ? 2 * M.r + .6 : M.h, U = Array.from({length: 16}, (_, k) => [Math.cos(k * Math.PI / 8), -Math.sin(k * Math.PI / 8)]);
  let n = 0;
  const pose = (x, y) => {
    n++;
    const q = V.dansCadrePage(F, reserve, x, y, w, h);
    if ([{x: M.cx, y: M.cy}].concat(out).some(p => Math.abs(p.x - q.x) <= .01 && Math.abs(p.y - q.y) <= .01)) return;
    out.push({x: q.x, y: q.y});
  };
  if (bulle) for (const f of [1.15, 2.1, 3.1, 4.5, 6]) for (const u of U) pose(M.A.x + u[0] * (M.R + M.r * f), M.A.y + u[1] * (M.R + M.r * f));
  else if (typeof M.R === 'number') for (const dd of [1.1, 4, 8, 12]) for (const u of U){
    const e = M.R + dd + Math.abs(u[0]) * w / 2 + Math.abs(u[1]) * h / 2; pose(M.A.x + u[0] * e, M.A.y + u[1] * e);
  }
  else if (M.appui){
    const a = M.appui, L = Math.hypot(a.x1 - a.x0, a.y1 - a.y0), ux = (a.x1 - a.x0) / L, uy = (a.y1 - a.y0) / L;
    for (const f of [.5, .35, .65, .2, .8, .1, .9]) for (const sd of [1, -1]) for (const ec of [1.4, 4, 7]){
      const nx = -uy * sd, ny = ux * sd, eT = Math.abs(nx) * w / 2 + Math.abs(ny) * h / 2;
      pose(a.x0 + f * (a.x1 - a.x0) + nx * (ec + eT), a.y0 + f * (a.y1 - a.y0) + ny * (ec + eT));
    }
  }
  return {places: out, n};
}
const memesPlacesR = (A, B) => A.length === B.length && A.every((p, k) => Math.abs(p.x - B[k].x) <= 1e-9 && Math.abs(p.y - B[k].y) <= 1e-9);
const sansDoublonR = (P, M) => P.every((p, k) => !(Math.abs(p.x - M.cx) <= .01 && Math.abs(p.y - M.cy) <= .01)
  && P.every((q, j) => j === k || !(Math.abs(p.x - q.x) <= .01 && Math.abs(p.y - q.y) <= .01)));

ctrl('(r) a : sans problème (T0 = 0) : aucun déplacé, une passe, totaux [0], rien d\'écrit dans le dossier', () => {
  const r = espR('sans problème'), s = r.res;
  const bon = !r.chev0.paires.length && !r.chev0.coupes.length && s.T0 === 0 && s.T === 0 && !s.deplaces.length && s.passes === 1 && egal(s.totaux, [0])
    && !s.borne && !s.enCause && !r.ap.figes.length && r.ap.egal && !r.ap.erreurs.length && JSON.stringify(r.c.d) === JSON.stringify(r.d0);
  return [bon, court({T0: s.T0, deplaces: s.deplaces.length, passes: s.passes, totaux: s.totaux, ap: r.ap})];
});
ctrl('(r) a : des problèmes que chaque déplacement règle à c = 0 (chaque élément bouge une fois, vers une place de c nul, T final 0) : aucune marque hors des problèmes de départ ne bouge (témoins 0, 2 et 3, une paire, collecteur, trois symboles, ecart)', () => {
  const ko = [];
  ['T0', 'T2', 'T3', 'une paire', 'collecteur', 'trois symboles', 'main et ecart', 'bulle ecart'].forEach(nom => {
    const r = espR(nom), s = r.res, rel = r.c.rel;
    const premisse = s.deplaces.length > 0 && s.totaux.length - 1 === s.deplaces.length && s.T === 0 && s.deplaces.every(x => V.cEspacer(rel, x.i, x.cx, x.cy) === 0);
    if (!premisse) ko.push(nom + ' : cas hors de la prémisse (' + court(s.totaux) + ', ' + ditR(rel, s) + ')');
    const hors = s.deplaces.filter(x => !problemesR(r.chev0, x.i));
    if (hors.length) ko.push(nom + ' : bouge hors des problèmes de départ : ' + hors.map(x => cleR(rel.marques[x.i])).join(' '));
  });
  return [!ko.length, ko.join(' ; ')];
});
ctrl('(r) b : un seul chevauchement, entre deux étiquettes posées d\'office : seules elles peuvent bouger, T final 0 (et 0 au relevé suivant)', () => {
  const r = espR('une paire'), s = r.res, rel = r.c.rel, p = r.chev0.paires[0] || {}, A = rel.marques[p.a] || {}, B = rel.marques[p.b] || {};
  const bon = r.chev0.paires.length === 1 && !r.chev0.coupes.length && A.k === 'etiq' && B.k === 'etiq' && A.statut === 'office' && B.statut === 'office'
    && s.deplaces.length > 0 && s.deplaces.every(x => x.i === p.a || x.i === p.b) && s.T === 0 && !r.chev2.paires.length && !r.chev2.coupes.length
    && s.deplaces.every(x => x.k === 'etiq' && x.id === rel.marques[x.i].id && x.cle === null);
  return [bon, 'paire ' + cleR(A) + ' / ' + cleR(B) + ' ; déplacés ' + ditR(rel, s) + ' ; T ' + s.T + ' ; après ' + dit(r.chev2)];
});
ctrl('(r) c : collecteur hors du cadre, étiquette couverte par un texte : elle reste le long de son appui (morceau visible de plus de 2 cm), à la place de plus petite note (calculée ici) parmi celles de c minimal, qui n\'est pas la plus proche de l\'ancre', () => {
  const r = espR('collecteur'), s = r.res, rel = r.c.rel, i = rel.marques.findIndex(m => m.k === 'etiq' && m.id === 'C'), M = rel.marques[i] || {}, a = M.appui || {};
  const ko = [];
  if (M.statut !== 'collecteur' || !M.A || dansCadre(M.A)) ko.push('pas un collecteur à l\'ancre dehors : ' + M.statut + ' ' + court(M.A));
  const L = Math.hypot(a.x1 - a.x0, a.y1 - a.y0);
  if (!(L > 20) || !M.support || !egal([a.x0, a.y0, a.x1, a.y1], [M.support.x0, M.support.y0, M.support.x1, M.support.y1])) ko.push('appui ' + court(a) + ' / morceau visible ' + court(M.support));
  if (!problemesR(r.chev0, i)) ko.push('l\'étiquette ne chevauche rien au départ');
  const P = V.placesEspacer(rel, i, r.c.E), segs = rel.segs || [];
  const notes = P.map(p => ({p, c: V.cEspacer(rel, i, p.x, p.y), n: 5 * segs.filter(g => segDansBoiteR(g, [p.x - M.w / 2, p.y - M.h / 2, p.x + M.w / 2, p.y + M.h / 2])).length + Math.hypot(p.x - M.cx, p.y - M.cy)}));
  const cmin = Math.min(...notes.map(x => x.c)), mins = notes.filter(x => x.c === cmin);
  const choix = mins.reduce((b, x) => !b || x.n < b.n ? x : b, null), proche = mins.reduce((b, x) => !b || Math.hypot(x.p.x - M.A.x, x.p.y - M.A.y) < Math.hypot(b.p.x - M.A.x, b.p.y - M.A.y) ? x : b, null);
  const dep = s.deplaces.find(x => x.i === i);
  if (s.deplaces.length !== 1 || !dep || !choix || Math.abs(dep.cx - choix.p.x) > 1e-9 || Math.abs(dep.cy - choix.p.y) > 1e-9) ko.push('déplacés ' + court(s.deplaces) + ', attendu ' + court(choix && choix.p));
  if (!proche || !choix || proche === choix) ko.push('la place la plus proche de l\'ancre est la place choisie');
  if (dep){
    const ux = (a.x1 - a.x0) / L, uy = (a.y1 - a.y0) / L, t = ((dep.cx - a.x0) * ux + (dep.cy - a.y0) * uy) / L, dist = Math.abs(-(dep.cx - a.x0) * uy + (dep.cy - a.y0) * ux);
    if (!(t >= 0 && t <= 1 && dist <= 7 + Math.abs(uy) * M.w / 2 + Math.abs(ux) * M.h / 2 + 1e-9)) ko.push('hors de l\'appui : t ' + t + ', distance ' + dist);
    const M2 = r.rel2.marques.find(m => m.k === 'etiq' && m.id === 'C') || {};
    if (M2.statut !== 'ecart' || Math.hypot(M2.cx - dep.cx, M2.cy - dep.cy) > 1e-3 || !egal(M2.appui, M.appui)) ko.push('relevé suivant : ' + M2.statut + ' ' + court([M2.cx, M2.cy]) + ' appui ' + court(M2.appui));
  }
  return [!ko.length, ko.join(' ; ') || ('c minimal ' + cmin + ' sur ' + mins.length + ' places ; choisie ' + court(choix.p) + ', note ' + choix.n.toFixed(3) + ' ; la plus proche de l\'ancre ' + court(proche.p))];
});
ctrl('(r) d : le compteur ne monte jamais : trois symboles autour d\'une paire d\'étiquettes candidates (totaux strictement décroissants, T final ≤ T0) ; de même dans chaque cas', () => {
  const r = espR('trois symboles'), s = r.res, rel = r.c.rel, a = rel.marques.findIndex(m => m.k === 'etiq' && m.id === 'A'), b = rel.marques.findIndex(m => m.k === 'etiq' && m.id === 'B');
  const ko = [];
  if (!r.chev0.paires.some(p => p.a === Math.min(a, b) && p.b === Math.max(a, b)) || !candR(rel.marques[a]) || !candR(rel.marques[b])) ko.push('pas de paire de candidates : ' + dit(r.chev0));
  if (['S1', 'S2', 'S3'].some(id => !rel.marques.some(m => m.k === 'symb' && m.id === id))) ko.push('symboles manquants');
  tousR().forEach(([nom, x]) => {
    const t = x.res.totaux;
    if (t[0] !== x.res.T0 || t[t.length - 1] !== x.res.T || x.res.T > x.res.T0 || t.some((v, k) => k > 0 && !(v < t[k - 1]))) ko.push(nom + ' : totaux ' + court(t) + ', T0 ' + x.res.T0 + ', T ' + x.res.T);
  });
  return [!ko.length, ko.join(' ; ') || ('trois symboles : totaux ' + court(s.totaux) + ', déplacés ' + ditR(rel, s))];
});
ctrl('(r) e : second appel sans effet sur deux cas à plus de trois passes (gardés en dur) : après appliquerEspacer et un nouveau relevé, espacerPlan ne déplace plus rien', () => {
  const ko = [], vus = [];
  ['passes', 'dense'].forEach(nom => {
    const r = espR(nom), s2 = V.espacerPlan(r.rel2, r.c.E);
    vus.push(nom + ' : ' + r.res.passes + ' passes, T0 ' + r.res.T0 + ' → ' + r.res.T + ', second appel : T0 ' + s2.T0 + ', ' + s2.deplaces.length + ' déplacé(s), ' + s2.passes + ' passe(s)');
    if (r.res.passes < 4 || !r.ap.egal || s2.deplaces.length || s2.passes !== 1 || s2.T0 !== r.res.T) ko.push(vus[vus.length - 1]);
  });
  return [!ko.length && espR('dense').res.T > 0, (ko.length ? 'échec : ' + ko.join(' ; ') + ' | ' : '') + vus.join(' ; ')];
});
ctrl('(r) f : zone dense (au moins 30 étiquettes et bulles dans 8 × 7 m) : borne fausse, T final ≤ T0, même résultat sur deux copies, moins de 10 s', () => {
  const r = espR('dense'), s = r.res, rel = r.c.rel, n = rel.marques.filter(m => m.page === 1 && (m.k === 'etiq' || m.k === 'bulle')).length;
  const bulles = rel.marques.filter(m => m.page === 1 && m.k === 'bulle').length, c2 = CAS_R.find(x => x[0] === 'dense')[1](), t = Date.now(), s2 = V.espacerPlan(c2.rel, c2.E), ms2 = Date.now() - t;
  const bon = n >= 30 && bulles > 0 && !s.borne && s.T <= s.T0 && JSON.stringify(s2) === JSON.stringify(s) && r.ms < 10000 && ms2 < 10000;
  return [bon, n + ' étiquettes et bulles (' + bulles + ' bulles) ; T0 ' + s.T0 + ' → ' + s.T + ', ' + s.deplaces.length + ' déplacés, ' + s.passes + ' passes ; ' + r.ms + ' ms puis ' + ms2 + ' ms'];
});
ctrl('(r) g : ni main ni texte : aucune marque placée à la main ni aucun texte libre n\'est déplacé ni figé, et leurs positions stockées ne changent pas', () => {
  const ko = [], vus = {main: 0, tx: 0};
  tousR().forEach(([nom, r]) => {
    const rel = r.c.rel;
    rel.marques.forEach(m => { if (vueR(m) && m.statut === 'main') vus[m.k === 'tx' ? 'tx' : 'main']++; });
    const mauvais = r.res.deplaces.filter(x => rel.marques[x.i].statut === 'main' || rel.marques[x.i].k === 'tx').map(x => cleR(rel.marques[x.i]))
      .concat(r.ap.figes.filter(k => rel.marques.some(m => cleR(m) === k && (m.statut === 'main' || m.k === 'tx'))));
    if (mauvais.length) ko.push(nom + ' : ' + mauvais.join(' '));
    if (mainsR(r.c.d) !== mainsR(r.d0)) ko.push(nom + ' : positions à la main changées');
  });
  return [!ko.length && vus.main > 0 && vus.tx > 0, ko.join(' ; ') || (vus.main + ' marques main et ' + vus.tx + ' textes vus')];
});
ctrl('(r) h : c(M) à la place actuelle (cEspacer) égale le nombre de paires et de coupes de chevauchementsPlan où figure M, pour chaque marque des cinq témoins', () => {
  const ko = [];
  let n = 0, cand = 0;
  ['T0', 'T1', 'T2', 'T3', 'T4'].forEach(nom => {
    const r = espR(nom);
    r.c.rel.marques.forEach((m, i) => {
      n++; if (candR(m)) cand++;
      const c = V.cEspacer(r.c.rel, i), p = problemesR(r.chev0, i);
      if (c !== p) ko.push(nom + ' ' + cleR(m) + ' : c ' + c + ', problèmes ' + p);
    });
  });
  return [!ko.length && cand > 0, ko.join(' ; ') || (n + ' marques, dont ' + cand + ' candidates')];
});
ctrl('(r) i : places (placesEspacer) d\'une étiquette de point, de tracé, de collecteur et d\'une bulle égales au calcul fait ici (A18, 3 ; dansCadrePage) ; près d\'un coin, ni doublon à 0,01 mm ni la place actuelle', () => {
  const ko = [], vus = [];
  const voir = (nom, cas, k, id, coin) => {
    const r = espR(cas), rel = r.c.rel, i = rel.marques.findIndex(m => m.k === k && (m.id === id || m.cle === id)), M = rel.marques[i];
    if (!M){ ko.push(nom + ' : marque absente'); return; }
    const P = V.placesEspacer(rel, i, r.c.E), att = placesR(M, r.c.E);
    vus.push(nom + ' ' + P.length + '/' + att.n);
    if (!memesPlacesR(P, att.places)) ko.push(nom + ' : ' + P.length + ' places, ' + att.places.length + ' attendues ; ' + court(P.slice(0, 2)) + ' / ' + court(att.places.slice(0, 2)));
    if (!sansDoublonR(P, M)) ko.push(nom + ' : doublon ou place actuelle');
    if (coin && !(P.length < att.n)) ko.push(nom + ' : aucun doublon ôté près du coin');
  };
  voir('étiquette de point (coin)', 'coin', 'etiq', 'Pc', true);
  voir('bulle (coin)', 'coin', 'bulle', 'm1', true);
  voir('étiquette de point (coin bas)', 'coin', 'etiq', 'Pa', true);
  voir('étiquette de tracé', 'coin', 'etiq', 'T', false);
  voir('étiquette de collecteur', 'collecteur', 'etiq', 'C', false);
  voir('étiquette de collecteur du témoin 3', 'T3', 'etiq', 'C1', false);
  return [!ko.length, ko.join(' ; ') || vus.join(', ')];
});
ctrl('(r) i : R d\'une étiquette de point (rayonSymbole), appui d\'une étiquette de tracé (segment de son ancre, coupé au cadre) et d\'un collecteur (son morceau visible)', () => {
  const r = espR('coin'), rel = r.c.rel, pc = rel.marques.find(m => m.k === 'etiq' && m.id === 'Pc') || {}, t = rel.marques.find(m => m.k === 'etiq' && m.id === 'T') || {};
  const c = espR('collecteur').c.rel.marques.find(m => m.k === 'etiq' && m.id === 'C') || {}, a = t.A || {};
  /* T, de (-5, 3) à (5, 3) au 1/200 sans rotation : 50 mm sur le papier, son ancre au milieu */
  const bon = pc.R === V.rayonSymbole('regard') && pc.appui === undefined && egal(t.appui, {x0: a.x - 25, y0: a.y, x1: a.x + 25, y1: a.y}) && t.R === undefined
    && !!c.support && egal(c.appui, {x0: c.support.x0, y0: c.support.y0, x1: c.support.x1, y1: c.support.y1})
    && !rel.marques.some(m => m.k === 'tx' && ('R' in m || 'appui' in m));
  return [bon, 'R ' + pc.R + ' ; appui de T ' + court(t.appui) + ' (ancre ' + court(t.A) + ') ; appui de C ' + court(c.appui)];
});
ctrl('(r) j : PDF = modèle : après appliquerEspacer (egal, sans erreur), chaque étiquette, texte et bulle de la page 1 est à sa place du modèle à 1e-3 mm, et chevauchementsPlan du relevé donne N et K (état des lieux et avant-projet, automatique et 1/200, plan tourné)', () => {
  const ko = [];
  let pire = 0, n = 0;
  tousR().forEach(([nom, r]) => {
    const mod = modeleR(r), vus = {};
    if (!r.ap.egal || r.ap.erreurs.length) ko.push(nom + ' : ' + court(r.ap));
    r.rel2.marques.forEach(m => {
      if (!vueR(m)) return;
      const k = cleR(m), p = mod[k]; vus[k] = true; n++;
      if (!p){ ko.push(nom + ' : en trop ' + k); return; }
      const e = Math.hypot(m.cx - p[0], m.cy - p[1]); pire = Math.max(pire, e);
      if (!(e <= 1e-3)) ko.push(nom + ' : ' + k + ' à ' + e + ' mm');
    });
    Object.keys(mod).forEach(k => { if (!vus[k]) ko.push(nom + ' : manquante ' + k); });
    if (r.chev2.paires.length !== r.res.N || r.chev2.coupes.length !== r.res.K) ko.push(nom + ' : N ' + r.res.N + ', K ' + r.res.K + ' ; relevé ' + r.chev2.paires.length + ', ' + r.chev2.coupes.length);
  });
  return [!ko.length, ko.join(' ; ') || (n + ' marques, écart maximal ' + pire.toExponential(2) + ' mm')];
});
ctrl('(r) k : gel : l\'étiquette posée d\'office de P1, que le rendu déplacerait après l\'écriture des déplacés, est figée à sa place du modèle (ecart), dans figes et pas dans deplaces ; ailleurs aussi, un figé n\'est jamais un déplacé', () => {
  const r = espR('gel'), rel = r.c.rel, m1 = rel.marques.find(m => m.k === 'etiq' && m.id === 'P1') || {}, ko = [];
  /* prémisse : les déplacés seuls écrits (ecrirePos), le rendu déplace l'étiquette de P1 */
  const d = copie(r.d0), mm = r.c.E / 1000;
  r.res.deplaces.forEach(x => { const M = rel.marques[x.i]; V.ecrirePos(d, r.c.mode, M.k === 'bulle' ? 'bulle' : 'lab', M.k === 'bulle' ? M.cle : M.id, {dx: (x.cx - M.A.x) * mm, dy: (M.A.y - x.cy) * mm, E: r.c.E, ecart: true}); });
  const q = r.c.relever(d).marques.find(m => m.k === 'etiq' && m.id === 'P1') || {}, bouge = Math.hypot(q.cx - m1.cx, q.cy - m1.cy);
  if (!(bouge > 1e-3) || m1.statut !== 'office') ko.push('prémisse : ' + m1.statut + ', bouge de ' + bouge);
  const f = r.rel2.marques.find(m => m.k === 'etiq' && m.id === 'P1') || {}, lb = (r.c.d.el.find(e => e.id === 'P1') || {}).lab || {};
  if (!r.ap.figes.includes('etiq:P1') || r.res.deplaces.some(x => x.i === rel.marques.indexOf(m1)) || f.statut !== 'ecart' || Math.hypot(f.cx - m1.cx, f.cy - m1.cy) > 1e-3 || !lb.ecart)
    ko.push('figes ' + court(r.ap.figes) + ', déplacés ' + ditR(rel, r.res) + ', relevé ' + f.statut + ' ' + court([f.cx, f.cy]) + ', lab ' + court(lb));
  let figes = 0;
  tousR().forEach(([nom, x]) => {
    figes += x.ap.figes.length;
    const dep = new Set(x.res.deplaces.map(y => cleR(x.c.rel.marques[y.i])));
    x.ap.figes.forEach(k => { const m = x.rel2.marques.find(z => cleR(z) === k) || {}; if (dep.has(k) || m.statut !== 'ecart') ko.push(nom + ' : ' + k + ' ' + m.statut); });
  });
  return [!ko.length, ko.join(' ; ') || ('P1 bougeait de ' + bouge.toFixed(3) + ' mm ; ' + figes + ' figés en tout, ' + r.ap.tours + ' relevés pour ce cas')];
});
ctrl('(r) l : état des lieux d\'un dossier à projet (témoins 0, 2 et 3) : le relevé de l\'avant-projet ne change pas', () => {
  const ko = [], vus = [];
  ['T0', 'T2', 'T3'].forEach(nom => {
    const r = espR(nom), t = TEMOINS[Number(nom[1])], av = casR(copie(r.d0), {mode: 'avp', o: t.o, fond: t.fond, sig: t.sig}), ap = casR(copie(r.c.d), {mode: 'avp', o: t.o, fond: t.fond, sig: t.sig});
    const projet = r.d0.el.some(e => e.p && (e.p.st === 'projet' || e.p.st === 'supprimer')), e = ecartOrdres(ordresR(av.rel), ordresR(ap.rel));
    vus.push(nom + ' : ' + r.res.deplaces.length + ' espacés, ' + ordresR(ap.rel).reduce((n, p) => n + p.length, 0) + ' ordres de l\'avant-projet identiques');
    if (!projet || !r.res.deplaces.length || e) ko.push(nom + ' : ' + (projet ? '' : 'pas de projet ; ') + (r.res.deplaces.length ? '' : 'rien d\'espacé ; ') + e);
  });
  return [!ko.length, ko.join(' ; ') || vus.join(' ; ')];
});
ctrl('(r) l : avant-projet (témoin 1 serré, voir CAS_R, et témoin 4) : seules ses valeurs propres changent (doc.plans.avp, où va aussi la place posée par « Espacer » de l\'étiquette d\'un élément « Projet » : m181, C1 de sa relecture), le relevé de l\'état des lieux ne change pas', () => {
  const ko = [], sans = d => { const x = copie(d); delete x.plans; return JSON.stringify(x); };
  const vus = [];
  ['T1 serré', 'T4'].forEach(nom => {
    const r = espR(nom), t = TEMOINS[Number(nom[1])], av = casR(copie(r.d0), {mode: 'edl', o: t.o, fond: t.fond, sig: t.sig}), ap = casR(copie(r.c.d), {mode: 'edl', o: t.o, fond: t.fond, sig: t.sig});
    const e = ecartOrdres(ordresR(av.rel), ordresR(ap.rel)), propres = JSON.stringify((r.c.d.plans || {}).avp || null) !== JSON.stringify((r.d0.plans || {}).avp || null);
    vus.push(nom + ' : ' + r.res.deplaces.length + ' espacés, ' + ordresR(ap.rel).reduce((n, p) => n + p.length, 0) + ' ordres de l\'état des lieux identiques');
    if (!r.res.deplaces.length || e || sans(r.c.d) !== sans(r.d0) || !propres) ko.push(nom + ' : ' + (e || (sans(r.c.d) !== sans(r.d0) ? 'le dossier hors de l\'avant-projet a changé' : !propres ? 'aucune valeur propre écrite' : 'rien d\'espacé')));
  });
  return [!ko.length, ko.join(' ; ') || vus.join(' ; ')];
});
/* (r) l, cas de la relecture de m181 (C1) : dossier à projet, « Espacer » sur l'avant-projet. L'étiquette d'un tracé « Projet » est e.lab
   sur les deux plans (A11) ; l'état des lieux ne l'imprime pas, mais en écarte ses étiquettes et ses bulles (obstaclesPlan). Sa place posée
   par « Espacer » sur l'avant-projet est donc une valeur propre (placeEspacer) : e.lab ne change pas. projetR : regard P2 (2,5 ; 4,7) et
   grille P19 (4,5 ; 4,7), tracé L3 « Projet » de P19 à P2, étiquettes posées d'office, 1/100. stockeR : regards P1 (2 ; 4), P2 (4 ; 4) et
   P3 (x ; y), une anomalie saisie à la main sur P3, tracé L1 « Projet » de P1 à P2, 1/100, étiquettes stockées par placerEtiquette dans
   l'ordre du dessin (comme l'écran du croquis les pose). Avant ce correctif, les cas 1 et 2 changeaient l'état des lieux ; avec la variante A
   de la relecture (n'écarter que les étiquettes « Projet » marquées ecart), les cas 2 et 3 le changeaient (le cas 3 ne vise que cette
   variante) */
const projetR = () => croquisR([['P2', 'regard', 2.5, 4.7], ['P19', 'grille', 4.5, 4.7]], [['L3', 'tr', 'EU', 'projet', ['P19', 'P2'], 0]], null, {ech: 100});
function stockeR(x, y){
  const d = croquisR([['P1', 'regard', 2, 4], ['P2', 'regard', 4, 4], ['P3', 'regard', x, y]], [['L1', 'tr', 'EU', 'projet', ['P1', 'P2'], 0]],
    q => { q.anomManu = [{id: 'a0', objId: 'P3', reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'}]; }, {ech: 100});
  const E = V.echellePlan(copie(d), 'edl');
  d.el.forEach(e => { const an = V.analyser(d), I = V.indexDoc(d); if (V.texteEtiquette(e, an)) e.lab = V.placerEtiquette(d, an, e, E, I) || null; });
  return d;
}
const C1_R = [['cas 1, étiquettes posées d\'office', projetR], ['cas 2, étiquettes stockées, P3 en (2,7 ; 3,5)', () => stockeR(2.7, 3.5)],
  ['cas 3, étiquettes stockées, P3 en (2,3 ; 4,3)', () => stockeR(2.3, 4.3)]];
/* « Espacer » sur l'avant-projet du cas k de C1_R, comme espacerApercu (mémorisé) : d0, le croquis d'avant ; c, le cas ; res, ap ; edl :
   l'écart des relevés de l'état des lieux avant et après */
function avpR(k){
  return une('avp|' + k, () => {
    const d = C1_R[k][1](), d0 = copie(d), c = casR(d, {mode: 'avp'}), res = V.espacerPlan(c.rel, c.E);
    const ap = res.deplaces.length ? V.appliquerEspacer(d, 'avp', c.rel, c.E, res, c.relever) : null;
    return {d0, d, c, res, ap, edl: ecartOrdres(ordresR(casR(copie(d0)).rel), ordresR(casR(copie(d)).rel))};
  });
}
C1_R.forEach(([nom], k) => ctrl('(r) l : avant-projet d\'un dossier à projet, tracé « Projet » (C1 de la relecture de m181), ' + nom + ', 1/100 : « Espacer » déplace, le relevé de l\'état des lieux ne change pas', () => {
  const r = avpR(k), ko = [];
  if (!r.res.deplaces.length) ko.push('rien d\'espacé');
  if (r.edl) ko.push('état des lieux changé : ' + r.edl);
  return [!ko.length, ko.join(' ; ') || ('déplacés ' + ditR(r.c.rel, r.res) + ', figés ' + (r.ap.figes.join(' ') || 'aucun'))];
}));
ctrl('(r) l : place posée par « Espacer » de l\'étiquette d\'un élément « Projet » (cas 1 de C1) : valeur propre de l\'avant-projet (doc.plans.avp.lab, ecart), lue par labPlan, e.lab inchangé ; reporterProjet la garde, sauf pour une étiquette masquée, qui la reçoit dans e.lab (A14 bis ; M3 de la seconde relecture) ; glisser, « Replacer » ou masquer (ecrirePos), changement de type (reposerPropre), geste de l\'écran du croquis (oterEspacerProjet), « Reprendre les positions de l\'état des lieux » l\'ôtent ; un élément existant la garde', () => {
  const r = avpR(0), ko = [], el = (d, id) => d.el.find(e => e.id === id), pr = d => (((d.plans || {}).avp || {}).lab || {}).L3;
  const v = pr(r.d), sansPlans = d => { const x = copie(d); delete x.plans; return JSON.stringify(x); };
  if (!v || v.ecart !== true || v.main || typeof v.dx !== 'number') ko.push('place de L3 : ' + court(v));
  if (sansPlans(r.d) !== sansPlans(r.d0)) ko.push('dossier changé hors de doc.plans : L3.lab ' + court(el(r.d, 'L3').lab));
  if (!egal(V.labPlan(r.d, el(r.d, 'L3'), 'avp'), v) || V.labPlan(r.d, el(r.d, 'L3'), 'edl') !== null) ko.push('labPlan : ' + court(V.labPlan(r.d, el(r.d, 'L3'), 'avp')) + ' / ' + court(V.labPlan(r.d, el(r.d, 'L3'), 'edl')));
  const m = r.c.relever(r.d).marques.find(x => x.k === 'etiq' && x.id === 'L3') || {};
  if (m.statut !== 'ecart') ko.push('relevé de l\'avant-projet : L3 ' + m.statut);
  /* reporterProjet (la fiche l'appelle à chaque changement) : rien ne change */
  let x = copie(r.d); V.reporterProjet(x, el(x, 'L3'));
  if (JSON.stringify(x) !== JSON.stringify(r.d)) ko.push('reporterProjet : ' + court(pr(x)) + ', ' + court(el(x, 'L3').lab));
  /* M3 de la seconde relecture : élément existant masqué à l'écran (e.lab off) que l'avant-projet montre à une place posée par
     « Espacer », passé au statut « Projet » (la fiche appelle reporterProjet) : e.lab reçoit la place (A14 bis), qui quitte
     doc.plans.avp ; la fiche dit donc « Affichée », et l'avant-projet imprime l'étiquette au même endroit qu'avant (texte personnalisé
     fictif, pour qu'elle ait un texte dans les deux statuts) */
  x = copie(r.d0); el(x, 'L3').p.st = 'existant'; el(x, 'L3').p.etiq = 'Tronçon fictif'; el(x, 'L3').lab = {off: true};
  x.plans = x.plans || {}; x.plans.avp = x.plans.avp || {}; x.plans.avp.lab = {L3: copie(v)};
  const mq = d => r.c.relever(d).marques.find(q => q.k === 'etiq' && q.id === 'L3'), m0 = mq(x);
  el(x, 'L3').p.st = 'projet'; V.reporterProjet(x, el(x, 'L3'));
  const m1 = mq(x);
  if (!egal(el(x, 'L3').lab, v) || pr(x) !== undefined || !egal(V.labPlan(x, el(x, 'L3'), 'avp'), v) || !m0 || !m1 || m0.statut !== 'ecart' || m1.statut !== 'ecart'
    || Math.hypot(m1.cx - m0.cx, m1.cy - m0.cy) > 1e-9)
    ko.push('étiquette masquée passée au statut « Projet » : e.lab ' + court(el(x, 'L3').lab) + ', place ' + court(pr(x)) + ', avant-projet ' + (m0 && m1 ? Math.hypot(m1.cx - m0.cx, m1.cy - m0.cy).toFixed(4) + ' mm' : (m0 ? '' : 'rien avant ') + (m1 ? '' : 'rien après')));
  /* une nouvelle place d'« Espacer » remplace l'ancienne ; e.lab ne change pas */
  x = copie(r.d); V.ecrirePos(x, 'avp', 'lab', 'L3', {dx: 1, dy: 2, E: 100, ecart: true});
  if (!egal(pr(x), {dx: 1, dy: 2, E: 100, ecart: true}) || el(x, 'L3').lab !== null) ko.push('nouvelle place d\'« Espacer » : ' + court(pr(x)) + ', ' + court(el(x, 'L3').lab));
  /* glisser (main), « Replacer » (auto), masquer (off) sur l'avant-projet : e.lab les reçoit, la place est ôtée */
  [[{dx: 1, dy: 2, E: 100, main: true}, {dx: 1, dy: 2, E: 100, main: true}], [{auto: true}, null], [{off: true}, {off: true}]].forEach(([w, lab]) => {
    const y = copie(r.d); V.ecrirePos(y, 'avp', 'lab', 'L3', w);
    if (pr(y) !== undefined || !egal(el(y, 'L3').lab, lab)) ko.push('ecrirePos ' + court(w) + ' : ' + court(pr(y)) + ', ' + court(el(y, 'L3').lab));
  });
  /* changement de type : la place est ôtée, sans {auto: true} laissé (reporterProjet le reporterait dans e.lab) */
  x = copie(r.d); V.reposerPropre(x, 'L3');
  if (pr(x) !== undefined || el(x, 'L3').lab !== null) ko.push('reposerPropre : ' + court(pr(x)));
  /* geste de l'écran du croquis : oterEspacerProjet l'ôte (vrai), puis ne fait plus rien (faux) */
  x = copie(r.d);
  if (V.oterEspacerProjet(x, el(x, 'L3')) !== true || pr(x) !== undefined || V.oterEspacerProjet(x, el(x, 'L3')) !== false) ko.push('oterEspacerProjet : ' + court(pr(x)));
  /* « Reprendre les positions de l'état des lieux » */
  x = copie(r.d);
  if (!V.aReprendreEdl(x) || !V.reprendreEdl(x) || pr(x) !== undefined || V.labPlan(x, el(x, 'L3'), 'avp') !== null) ko.push('reprendreEdl : ' + court(pr(x)));
  /* élément existant : oterEspacerProjet ne fait rien ; reposerPropre la pose d'office, comme avant m181 */
  x = copie(r.d); el(x, 'L3').p.st = 'existant';
  if (V.oterEspacerProjet(x, el(x, 'L3')) !== false || !egal(pr(x), v)) ko.push('élément existant : ' + court(pr(x)));
  V.reposerPropre(x, 'L3'); if (!egal(pr(x), {auto: true})) ko.push('reposerPropre d\'un élément existant : ' + court(pr(x)));
  /* une autre valeur propre d'un élément « Projet » (main, auto, sans ecart, ecart et main) est ignorée : labPlan rend e.lab (A11) */
  [{dx: 3, dy: 3, E: 100, main: true}, {auto: true}, {dx: 3, dy: 3, E: 100}, {dx: 3, dy: 3, E: 100, ecart: true, main: true}].forEach(w => {
    const y = copie(r.d0); el(y, 'L3').lab = {dx: 5, dy: 5, E: 100, main: true}; y.plans = {avp: {lab: {L3: w}}};
    if (!egal(V.labPlan(y, el(y, 'L3'), 'avp'), {dx: 5, dy: 5, E: 100, main: true})) ko.push('labPlan avec ' + court(w) + ' : ' + court(V.labPlan(y, el(y, 'L3'), 'avp')));
  });
  return [!ko.length, ko.join(' ; ') || ('place ' + court(v) + ' ; e.lab ' + court(el(r.d, 'L3').lab))];
});
ctrl('(r) m : une marque ecart reste candidate (étiquette et bulle : elles bougent si elles chevauchent) ; une marque main jamais (rien ne bouge : « Ces chevauchements ne touchent que… »)', () => {
  const ko = [], st = (nom, k, id) => { const m = espR(nom).c.rel.marques.find(x => x.k === k && (x.id === id || x.cle === id)) || {}; return m.statut; };
  const dep = nom => ditR(espR(nom).c.rel, espR(nom).res);
  if (st('main et ecart', 'etiq', 'A') !== 'main' || st('main et ecart', 'etiq', 'B') !== 'ecart' || dep('main et ecart') !== 'etiq:B') ko.push('main et ecart : ' + dep('main et ecart'));
  if (st('bulle ecart', 'bulle', 'm1') !== 'ecart' || dep('bulle ecart') !== 'bulle:m1') ko.push('bulle ecart : ' + dep('bulle ecart'));
  ['deux main', 'bulle main'].forEach(nom => {
    const r = espR(nom);
    if (r.res.T0 < 1 || r.res.deplaces.length || r.res.enCause || V.messageEspacer(r.res) !== 'Ces chevauchements ne touchent que des éléments placés à la main ou des textes : glissez-les du doigt.') ko.push(nom + ' : T0 ' + r.res.T0 + ', ' + dep(nom) + ', ' + V.messageEspacer(r.res));
  });
  if (st('bulle main', 'bulle', 'm1') !== 'main') ko.push('bulle stockée sans ecart : ' + st('bulle main', 'bulle', 'm1'));
  if (dep('trois symboles').split(' ').sort().join(' ') !== 'etiq:A etiq:B') ko.push('trois symboles (ecart) : ' + dep('trois symboles'));
  return [!ko.length, ko.join(' ; ') || ('main et ecart : ' + dep('main et ecart') + ' ; bulle ecart : ' + dep('bulle ecart') + ' ; deux main, bulle main : ' + dep('deux main') + ', ' + dep('bulle main'))];
});
ctrl('(r) n : espacerPlan ne modifie pas le relevé (JSON identique avant et après) ; borne fausse dans chaque cas', () => {
  const ko = tousR().filter(([, r]) => !r.relInchange || r.res.borne).map(([nom, r]) => nom + (r.relInchange ? '' : ' : relevé modifié') + (r.res.borne ? ' : borne' : ''));
  return [!ko.length, ko.join(' ; ') || (CAS_R.length + ' cas')];
});
ctrl('(r) o : messageEspacer, textes exacts (n = 0, 1, 2 ; N et K = 0, 1, 2 ; enCause vrai et faux ; T0 = 0)', () => {
  const m = (n, N, K, T0, enCause) => V.messageEspacer({deplaces: Array.from({length: n}, (_, i) => ({i})), N, K, T: N + K, T0, enCause});
  const att = [
    [m(0, 0, 0, 0, false), 'Aucun chevauchement à espacer.'],
    [m(0, 0, 0, 0, true), 'Aucun chevauchement à espacer.'],
    [m(0, 2, 0, 2, false), 'Ces chevauchements ne touchent que des éléments placés à la main ou des textes : glissez-les du doigt.'],
    [m(0, 1, 1, 2, true), 'Aucune place ne réduit ces chevauchements : glissez-les du doigt.'],
    [m(1, 0, 0, 3, true), '1 élément espacé.'],
    [m(2, 0, 0, 3, true), '2 éléments espacés.'],
    [m(5, 0, 0, 7, true), '5 éléments espacés.'],
    [m(1, 1, 0, 3, true), '1 élément espacé ; reste 1 chevauchement : glissez-les du doigt.'],
    [m(1, 0, 1, 3, true), '1 élément espacé ; reste 1 coupé par le cadre : glissez-le du doigt.'],
    [m(1, 2, 0, 3, true), '1 élément espacé ; restent 2 chevauchements : glissez-les du doigt.'],
    [m(2, 0, 2, 5, true), '2 éléments espacés ; restent 2 coupés par le cadre : glissez-les du doigt.'],
    [m(2, 1, 1, 5, true), '2 éléments espacés ; restent 1 chevauchement · 1 coupé par le cadre : glissez-les du doigt.'],
    [m(2, 1, 2, 5, true), '2 éléments espacés ; restent 1 chevauchement · 2 coupés par le cadre : glissez-les du doigt.'],
    [m(5, 2, 1, 9, true), '5 éléments espacés ; restent 2 chevauchements · 1 coupé par le cadre : glissez-les du doigt.'],
    /* m186 : 2 au lieu de 3 (l'étiquette du tuyau L6 « à supprimer », qu'« Espacer » déplaçait, n'est plus imprimée) ; m243 (H15) : 1 au
       lieu de 2 (l'étiquette de la descente De, posée d'office, évite déjà le texte libre X1) */
    [V.messageEspacer(espR('T4').res), '1 élément espacé ; restent 2 chevauchements : glissez-les du doigt.'],
    [V.messageEspacer(espR('dense').res), '37 éléments espacés ; restent 2 chevauchements : glissez-les du doigt.'],
    [V.messageEspacer(espR('sans problème').res), 'Aucun chevauchement à espacer.']
  ];
  const ko = att.filter(([v, a]) => v !== a).map(([v, a]) => court(v) + ' au lieu de ' + court(a));
  return [!ko.length, ko.join(' ; ') || (att.length + ' messages')];
});

/* (u) plan PDF : rien de coupé, d'oublié ni d'isolé (m254 ; D1 à D3, D8 et D9 de la section m254 de .claude/conception-mineurs.md).
   rU : relevé d'un plan ; pleinU : ses lignes de texte pleines (le halo d'une étiquette double la sienne) ; texteU : tout le texte du plan, lignes
   bout à bout ; foisU : combien de fois le texte t y est imprimé en entier ; dansU : la ligne l tient dans la boîte b [x0, y0, x1, y1] */
const netU = t => t.replace(/\s+/g, ' ').trim(), CADRE_U = [7, 7, 212, 199], BAS_U = 198.5;
const rU = (d, mode, o) => { const rel = V.releveurPdf(J0, {strict: true}); fige(() => V.pdfPlan(copie(d), null, Object.assign({mode: mode || 'edl', cible: rel, marque: rel.marque}, o))); return rel; };
const pleinU = pg => lignesReleveur(pg).filter(l => l.mode !== 'trait' && l.t.trim());
const texteU = rel => rel.pages.map(p => netU(pleinU(p).map(l => l.t).join(' '))).join(' ');
const foisU = (rel, t) => texteU(rel).split(netU(t)).length - 1;
const dansU = (l, b) => l.x >= b[0] - .001 && l.x + l.w <= b[2] + .001 && l.y - .72 * l.pt * MM >= b[1] - .001 && l.y + .21 * l.pt * MM <= b[3] + .001;
/* cellules du tableau « Ouvrages annotés », ligne par ligne ([] sans tableau) : textes de 8 pt en maigre entre son titre (11 pt) et le texte
   suivant d'une autre taille (« Page n / N » excepté) */
const TITRE_U = 'Ouvrages annotés';
function tableU(rel){
  const c = []; let dedans = false;
  rel.pages.forEach(p => p.ordres.filter(o => o.m === 'text').forEach(o => {
    const t = netU(o.lignes.map(l => l.t).join(' '));
    if (/^Page \d+ \/ \d+$/.test(t)) return;
    if (o.police.pt !== 8) dedans = t === TITRE_U; else if (dedans && o.police.style === 'normal') c.push(t);
  }));
  return c.length % 3 ? [['cellules : ' + c.length]] : c.reduce((L, t, i) => (i % 3 ? L[L.length - 1].push(t) : L.push([t]), L), []);
}
/* un croquis de tous les types d'objet, chacun existant, « À supprimer » et « Projet », avec sa note ; étiquettes masquées (celle d'une zone compris) */
const noteU = (t, st) => 'Note fictive de ' + t + ', ' + st + ' : accès par le jardin du 12 rue Fictive, à revoir avec Nom Fictif';
const STATUTS_U = ['existant', 'supprimer', 'projet'];
const tousU = () => doc({o: [].concat(...Object.keys(V.TYPES).map((t, i) => STATUTS_U.map((st, j) => [t + '-' + st, t, (i % 8) * 4, j * 25 + Math.floor(i / 8) * 4, {st, obs: noteU(t, st)}])))});
ctrl('(u) a : la note de chaque type d\'objet (37), aux trois statuts, sort une fois et une seule, en entier, au plan de l\'état des lieux ; au plan de l\'avant-projet, celle d\'un objet « Projet » ou « À supprimer » (pas celle d\'un existant)', () => {
  const d = tousU(), ko = [], types = Object.keys(V.TYPES);
  ['edl', 'avp'].forEach(mode => {
    const rel = rU(d, mode);
    d.el.forEach(e => { const n = foisU(rel, e.p.obs), att = mode === 'edl' || e.p.st !== 'existant' ? 1 : 0; if (n !== att) ko.push(mode + ' ' + e.id + ' : ' + n + ' fois au lieu de ' + att); });
    const L = tableU(rel), sources = types.filter(t => V.TYPES[t].role === 'source').length, att = mode === 'edl' ? 3 * types.length - 2 * sources : 2 * types.length;
    if (L.length !== att) ko.push(mode + ' : ' + L.length + ' lignes au tableau au lieu de ' + att);
    const ordre = L.map(r => d.el.findIndex(e => e.p.obs === r[2]));
    if (ordre.some((k, i) => k < 0 || (i && k <= ordre[i - 1]))) ko.push(mode + ' : ordre du dessin');
    L.forEach((r, i) => { const e = d.el[ordre[i]] || {p: {}}, q = {supprimer: ' (À supprimer)', projet: ' (Projet)'}[e.p.st] || ''; if (!r[0].endsWith(q) || (!q && /\)$/.test(r[0]))) ko.push(mode + ' : nom « ' + r[0] + ' » de ' + e.id); });
  });
  return [types.length === 37 && !ko.length, types.length + ' types' + (ko.length ? ' ; ' + ko.length + ' écarts : ' + ko.slice(0, 5).join(' ; ') : '')];
});
/* WC W, tuyau L1 vers le regard R, tuyau L2 vers le regard public Q, tous EU ; q : les points et les tracés en plus */
const reseauU = (o, l, prep) => { const d = doc({o: [['W', 'wc', 0, 0], ['R', 'regard', 4, 0], ['Q', 'regard_pub', 10, 0, {res: 'EU'}]].concat(o || []), l: [['L1', 'tr', 'EU', '', ['W', 'R']], ['L2', 'tr', 'EU', '', ['R', 'Q']]].concat(l || [])}); if (prep) prep(d); return d; };
const el = (d, id) => d.el.find(e => e.id === id), noteDe = (d, id, t) => { el(d, id).p.obs = t; };
ctrl('(u) b : tableau « Ouvrages annotés » : nom, réseau et note de chaque ouvrage, d\'un tuyau et d\'un drain ; ni la note d\'un équipement, déjà à sa ligne, ni une note d\'espaces ; tableau absent sans note', () => {
  const d = reseauU([['G', 'gargouille', 0, 5], ['X', 'exutoire', 4, 5, {nom: 'Étang fictif', ab: 'Ét'}], ['T', 'test', 8, 5], ['V', 'regard', 30, 5], ['P', 'regard', 6, -4, {st: 'projet'}], ['F', 'fosse', 2, -4, {st: 'supprimer'}], ['Dr', 'drain', 20, 10]],
    [['L3', 'tr', 'EU', 'projet', ['W', [3, -4], 'P', 'Q']], ['D1', 'tr', '', '', [[12, 5], [20, 5]], 0, {drain: 'infiltration'}], ['D2', 'tr', 'EP', '', ['Dr', [26, 10]], 0, {drain: 'collecte'}], ['D3', 'tr', 'EP', '', [[12, 14], [26, 14]], 0, {drain: 'collecte'}], ['L4', 'tr', 'EP', '', [[30, 5], 'V']]]);
  const N = {W: 'Note du WC', R: 'Note du regard', G: 'Note de la gargouille', X: 'Note de l\'étang', T: 'Note du test', V: '  \n ', P: 'Note du regard projeté', F: 'Note de la fosse', L1: 'Note du tuyau', L3: 'Note du tuyau projeté', D1: 'Note du drain', D2: 'Note du drain du point', D3: 'Note du drain seul'};
  const sans = rU(d), avant = sans.pages.map(p => p.ordres.length).join(), ko = [];
  if (tableU(sans).length || foisU(sans, TITRE_U)) ko.push('tableau sans note');
  Object.keys(N).forEach(id => noteDe(d, id, N[id]));
  const L = tableU(rU(d)), A = tableU(rU(d, 'avp'));
  const attL = [['Regard', 'EU', N.R], ['Gargouille', '', N.G], ['Étang fictif', '', N.X], ['Point de test', '', N.T], ['Regard (Projet)', 'EU', N.P], ['Fosse septique (À supprimer)', 'réseau non déterminé', N.F], ['Tronçon', 'EU', N.L1],
    ['Tronçon (Projet)', 'EU', N.L3], ['Drain d\'infiltration', 'EP', N.D1], ['Drain', 'EP', N.D2]];
  const lit = T => T.map(r => r.join(' | ')).join(' / ');
  /* une cellule vide n'a pas de ligne pleine : elle se lit « » */
  if (lit(L) !== lit(attL)) ko.push('état des lieux : ' + lit(L));
  if (lit(A) !== lit(attL.filter(r => /\)$/.test(r[0])))) ko.push('avant-projet : ' + lit(A));
  const r1 = rU(d); ['W', 'D3'].forEach(id => { if (foisU(r1, N[id]) !== 1) ko.push(id + ' : ' + foisU(r1, N[id])); });
  Object.keys(N).forEach(id => noteDe(d, id, ''));
  if (rU(d).pages.map(p => p.ordres.length).join() !== avant) ko.push('notes effacées : plan différent');
  return [!ko.length, ko.join(' ; ')];
});
ctrl('(u) c : tuyau coupé : une seule ligne pour ses parties, « (À supprimer) » seulement si toutes le sont ; à l\'avant-projet, celle de la partie retirée', () => {
  const ko = [];
  [0, 1, 2].forEach(cote => {
    const d = reseauU(null, null, x => noteDe(x, 'L2', 'Note du tuyau coupé')), r = V.couper(d, 'L2', {seg: {x: 7, y: 0}, cote});
    if (!r || !r.ok) { ko.push('coupe refusée'); return; }
    const L = tableU(rU(d)), A = tableU(rU(d, 'avp'));
    if (JSON.stringify(L) !== JSON.stringify([['Tronçon', 'EU', 'Note du tuyau coupé']])) ko.push(cote + ' état des lieux : ' + JSON.stringify(L));
    if (JSON.stringify(A) !== JSON.stringify(cote ? [['Tronçon (À supprimer)', 'EU', 'Note du tuyau coupé']] : [])) ko.push(cote + ' avant-projet : ' + JSON.stringify(A));
    d.el.filter(e => e.k === 'ln' && e.p.obs).forEach(e => { e.p.st = 'supprimer'; });
    const S = tableU(rU(d));
    if (JSON.stringify(S) !== JSON.stringify([['Tronçon (À supprimer)', 'EU', 'Note du tuyau coupé']])) ko.push(cote + ' tout retiré : ' + JSON.stringify(S));
  });
  return [!ko.length, ko.join(' ; ')];
});
/* zone suspecte Z en (x, y) entre une boîte (0, 0) et un WC (6, 5), à 1/200 ; l : sa position (null : posée d'office) */
const PHRASE_U = 'Affaissement du terrain devant le garage, odeurs après la pluie, eau stagnante contre le mur de la cave, passage caméra conseillé avant la vente, accès par le jardin du voisin, clé chez Nom Fictif ; ';
const obsU = (n, haut) => { const t = PHRASE_U.repeat(Math.ceil(n / PHRASE_U.length)).slice(0, n - 1).trim() + '.'; return haut ? t.toUpperCase() : t; };
const zoneU = (obs, x, y, l, p) => { const d = doc({o: [['B', 'boite', 0, 0], ['W', 'wc', 6, 5], ['H0', 'regard', -18, -16], ['H1', 'regard', 18, 16], ['Z', 'zone', x, y, Object.assign({obs}, p)]], l: [['C', 'tr', 'EU', '', ['W', 'B']]]}); el(d, 'Z').lab = l || null; return Object.assign(d, {echelle: 200}); };
/* largeur imprimée (mm) d'une étiquette d'une ligne : la somme des largeurs de ses signes, sans crénage */
const largU = t => { const p = new J0({unit: 'mm'}); p.setFont('helvetica', 'bold'); p.setFontSize(2.1 / .3528); return t.split('').reduce((q, c) => q + p.getTextWidth(c), 0); };
const PLACES_U = [[3, 2], [-19.5, 0], [19.5, 0], [0, 18], [0, -18], [-19.5, 18], [19.5, 18], [-19.5, -18], [19.5, -18]];
ctrl('(u) d : observation d\'une zone suspecte de 20 à 600 caractères, en minuscules et en capitales, au milieu et contre chaque bord, posée d\'office ou à la main, aux deux plans : imprimée une fois, en entier, dans le cadre ; sur une ligne si elle y tient', () => {
  const ko = []; let n = 0;
  [20, 60, 100, 140, 160, 175, 200, 300, 450, 600].forEach(k => [false, true].forEach(haut => PLACES_U.forEach(([x, y], i) => [null, {dx: 2, dy: 1, E: 200, main: true}, {dx: 3, dy: 0, E: 200}].forEach((l, j) => {
    const obs = obsU(k, haut), mode = (i + j) % 2 ? 'avp' : 'edl', rel = rU(zoneU(obs, x, y, l), mode), m = rel.marques.find(q => q.k === 'etiq' && q.id === 'Z'); n++;
    const L = m ? lignesReleveur({ordres: m.ordres.map(o => rel.pages[0].ordres[o])}).filter(q => q.mode !== 'trait') : [], nom = [k, haut ? 'capitales' : 'minuscules', x, y, mode, j].join(' ');
    if (netU(L.map(q => q.t).join(' ')) !== netU(obs) || foisU(rel, obs) !== 1) ko.push(nom + ' : ' + foisU(rel, obs) + ' fois');
    else if (L.some(q => !dansU(q, CADRE_U))) ko.push(nom + ' : ' + court(L.map(q => [Math.round(q.x), Math.round(q.y), Math.round(q.x + q.w)])));
    else if (L.length > 1 !== largU(obs) > 203) ko.push(nom + ' : ' + L.length + ' lignes');
  }))));
  return [n === 540 && !ko.length, n + ' plans' + (ko.length ? ' ; ' + ko.length + ' écarts : ' + ko.slice(0, 5).join(' ; ') : '')];
});
ctrl('(u) e : observation pliée d\'une zone posée d\'office : à côté de son symbole ; étiquette ou texte libre plus large que le cadre : plié aussi ; zone à l\'étiquette saisie, masquée ou hors du cadre : sa note est au tableau', () => {
  const ko = [], obs = obsU(300), rel = rU(zoneU(obs, 3, 2)), m = rel.marques.find(q => q.k === 'etiq' && q.id === 'Z');
  if (!m || Math.abs(m.cx - m.A.x) - m.w / 2 > 6 || Math.abs(m.cy - m.A.y) - m.h / 2 > 6) ko.push('loin de la zone : ' + court(m && [m.cx - m.A.x, m.cy - m.A.y, m.w, m.h]));
  const d = zoneU('', 3, 2); el(d, 'Z').p.etiq = 'Zone saisie'; lab(d, 'B', null); el(d, 'B').p.etiq = obsU(250); d.el.push({id: 'X', k: 'tx', x: -5, y: 8, txt: obsU(260), taille: 2.5});
  const r2 = rU(d);
  [obsU(250), obsU(260)].forEach(t => { if (!texteU(r2).includes(netU(t))) ko.push('texte de ' + t.length + ' incomplet'); });
  pleinU(r2.pages[0]).filter(l => l.x < 212 && !/^Page/.test(l.t) && !dansU(l, CADRE_U)).forEach(l => ko.push('hors du cadre : ' + l.t.slice(0, 40)));
  [['étiquette saisie', x => { el(x, 'Z').p.etiq = 'Zone saisie'; }], ['étiquette masquée', x => lab(x, 'Z', {off: true})], ['hors du cadre', x => { el(x, 'Z').x = 400; }], ['4 500 mots', x => noteDe(x, 'Z', Array.from({length: 4500}, (_, i) => 'm' + i).join(' '))]].forEach(([nom, f]) => {
    const x = zoneU(obs, 3, 2); f(x); const L = tableU(rU(x));
    if (!L.length || L[0][0] !== 'Zone suspecte' || (nom !== '4 500 mots' && L[0][2] !== netU(obs))) ko.push(nom + ' : ' + court(L));
  });
  return [!ko.length, ko.join(' ; ')];
});
const ADRESSES_U = [['12 rue Fictive', 'Ville-Exemple'], ['12 bis rue du Général Fictif, bâtiment B, appartement 14', 'Ville-Exemple-sur-Fictive'], ['12 bis avenue du Général de Division Fictif, résidence des Fictions, bâtiment B, escalier 2, appartement 214, troisième étage gauche', 'Saint-Exemple-sur-Fictive'],
  [obsU(330), 'Saint-Exemple-sur-Fictive'], [obsU(300, true), 'SAINT-EXEMPLE-SUR-FICTIVE']];
ctrl('(u) f : titre de la page 2 : dans la page et complet, quelle que soit la longueur de l\'adresse et de la commune ; une ligne de 13 pt tant qu\'elle tient ; aucun tableau dessous n\'est touché', () => {
  const ko = [];
  ADRESSES_U.forEach(([adresse, commune], i) => ['edl', 'avp'].forEach(mode => {
    const rel = rU(Object.assign(reseauU(), {adresse, commune}), mode), t = netU((mode === 'avp' ? 'Avant-projet' : 'État des lieux') + ' · dossier F-1 · ' + adresse + ', ' + commune), T = pleinU(rel.pages[1]).filter(l => l.pt !== 6.5 && l.pt !== 8 && l.pt !== 11 && l.y < 40);
    const haut = Math.min(...rel.pages[1].ordres.filter(o => o.m === 'text' && o.police.pt === 11).map(o => o.lignes[0].y - .72 * 11 * MM));
    if (netU(T.map(l => l.t).join(' ')) !== t) ko.push(mode + ' ' + i + ' : « ' + T.map(l => l.t).join(' ').slice(0, 60) + ' »');
    if (T.some(l => !dansU(l, [10, 7, 290, haut]))) ko.push(mode + ' ' + i + ' : hors de la page, ' + court(T.map(l => [l.pt, Math.round(l.x + l.w)])));
    if (i < 2 && (T.length !== 1 || T[0].pt !== 13)) ko.push(mode + ' ' + i + ' : ' + T.length + ' lignes de ' + T[0].pt);
  }));
  return [!ko.length, ko.join(' ; ')];
});
/* croquis de n anomalies saisies à la main sur le regard R, de m mots chacune (mots uniques : « a12.3 ») ; notes : deux ouvrages annotés */
const motsU = (k, m) => Array.from({length: m}, (_, i) => 'a' + k + '.' + i).join(' ');
const anomU = (n, m, notes) => reseauU(null, null, d => { d.anomManu = Array.from({length: n}, (_, k) => ({id: 'm' + k, objId: 'R', reseau: 'EU', obs: motsU(k, typeof m === 'function' ? m(k) : m), preco: 'Préconisation fictive ' + k, nc: true, st: 'retenue'})); if (notes){ noteDe(d, 'R', motsU('n1', 30)); noteDe(d, 'Q', motsU('n2', 30)); noteDe(d, 'L1', motsU('n3', 5)); el(d, 'L1').p.st = 'supprimer'; } });
/* défauts d'un relevé : texte hors de la page ; titre (11 pt) ou en-tête (fond gris) sans ligne sous lui ; mot absent ou répété ; page 2 sans tableau */
function defautsU(rel, mots){
  const ko = [], vus = {};
  rel.pages.slice(1).forEach((p, i) => {
    let seul = '';
    p.ordres.forEach(o => {
      if (o.m === 'text' && o.police.pt === 6.5) return;
      if (o.m === 'rect'){ seul = 'en-tête'; return; }
      if (o.m !== 'text') return;
      if (o.police.pt === 11){ if (seul) ko.push('page ' + (i + 2) + ' : ' + seul + ' seul'); seul = 'titre'; }
      else if (o.police.pt === 8 && o.police.style === 'normal') seul = '';
      lignesReleveur({ordres: [o]}).forEach(l => { if (!dansU(l, [10, 7, 287, BAS_U + 1])) ko.push('page ' + (i + 2) + ' : « ' + l.t.slice(0, 20) + ' » en ' + Math.round(l.y)); l.t.split(' ').forEach(t => { if (/^a[n\d]+\.\d+$/.test(t)) vus[t] = (vus[t] || 0) + 1; }); });
    });
    if (seul) ko.push('page ' + (i + 2) + ' : ' + seul + ' seul en bas');
  });
  const w = mots.join(' ').split(' ').filter(Boolean), faux = w.filter(t => vus[t] !== 1);
  if (faux.length) ko.push(faux.length + ' mots absents ou répétés, dont ' + faux[0]);
  if (!rel.pages[1].ordres.some(o => o.m === 'text' && o.police.pt === 8 && o.police.style === 'normal')) ko.push('page 2 sans tableau');
  return ko;
}
ctrl('(u) g : de 0 à 60 anomalies, de 3 à 700 mots, avec et sans ouvrages annotés, aux deux plans : titre et en-tête d\'un tableau toujours suivis d\'une ligne, rien hors de la page, chaque mot imprimé une fois (une ligne plus haute que la page se poursuit à la suivante)', () => {
  const ko = []; let n = 0;
  const cas = [].concat(...[3, 25, 60].map(m => Array.from({length: 61}, (_, k) => k).filter(k => m === 3 || k % (m === 25 ? 2 : 5) === 0).map(k => [k, m])), [[1, 400], [1, 470], [1, 480], [1, 520], [1, 700], [3, 700], [2, 1500], [12, k => k === 7 ? 700 : 20], [9, k => 40 + 60 * k]]);
  cas.forEach(([k, m], i) => [false, true].forEach(notes => ['edl', 'avp'].forEach(mode => {
    if (typeof m === 'number' && m < 100 && k > 3 && (i + notes) % 2 && mode === 'avp') return;
    const d = anomU(k, m, notes), rel = rU(d, mode), mots = d.anomManu.map(a => a.obs).concat(notes ? [el(d, 'L1').p.obs].concat(mode === 'edl' ? [el(d, 'R').p.obs, el(d, 'Q').p.obs] : []) : []); n++;
    defautsU(rel, mots).slice(0, 1).forEach(t => ko.push([k + ' anomalies', typeof m === 'number' ? m + ' mots' : 'mots variés', mode, notes ? 'notes' : ''].join(' ') + ' : ' + t));
  })));
  ko.sort((a, b) => / notes /.test(a) - / notes /.test(b));
  return [n > 250 && !ko.length, n + ' plans' + (ko.length ? ' ; ' + ko.length + ' en défaut : ' + ko.slice(0, 5).join(' ; ') : '')];
});
/* colonne « Préconisation », en gras, de l'avant-projet : son texte commence à 21,5 mm et a 117 mm, celui de la colonne suivante commence à 141,5 mm */
ctrl('(u) o : avant-projet, page 2 : une préconisation, en gras, est pliée à la mesure du gras et ne touche pas la colonne « Anomalie traitée » (les textes d\'origine du croquis, et trente en capitales) ; sans anomalie retenue, une ligne le dit', () => {
  const src = require('fs').readFileSync(require('path').join(require('./charger.js').dossierApp(), 'croquis', 'croquis.js'), 'utf8'), P = [...new Set([...src.matchAll(/preco: '((?:[^'\\]|\\.)+)'/g)].map(m => m[1].replace(/\\'/g, '\'')))], ko = [];
  const N = P.length; for (let i = 0; i < 30; i++) P.push(netU('CRÉATION D\'UN REGARD VISITABLE AVANT LE COLLECTEUR ET DÉPOSE DU TÉ '.repeat(1 + i % 5)).slice(0, 60 + i * 9).trim());
  for (let i = 0; i < P.length; i += 10){
    const lot = P.slice(i, i + 10), d = anomU(lot.length, 3); d.anomManu.forEach((a, k) => { a.preco = lot[k]; });
    const rel = rU(d, 'avp'), gras = [].concat(...rel.pages.slice(1).map(p => lignesReleveur({ordres: p.ordres.filter(o => o.m === 'text' && o.police.pt === 8 && o.police.style === 'bold')}))).filter(l => Math.abs(l.x - 21.5) < .01);
    const large = gras.filter(l => l.w > 117.6); if (large.length) ko.push('« ' + large[0].t + ' » : ' + large[0].w.toFixed(1) + ' mm');
    lot.forEach(t => { if (!foisU(rel, t)) ko.push('absente ou coupée : « ' + t.slice(0, 40) + ' »'); });
  }
  const vide = rU(anomU(0, 3), 'avp'); if (foisU(vide, 'Préconisations N° Préconisation Anomalie traitée Réseau Aucune préconisation.') !== 1) ko.push('sans anomalie : ' + texteU(vide).split('Préconisations')[1].slice(0, 90));
  if (foisU(rU(anomU(2, 3), 'avp'), 'Aucune préconisation.')) ko.push('« Aucune préconisation. » alors qu\'il y en a deux');
  return [N >= 15 && !ko.length, N + ' textes d\'origine' + (ko.length ? ' ; ' + ko.length + ' en défaut : ' + ko.slice(0, 4).join(' ; ') : '')];
});
/* signes que la police n'a pas (D8) : [saisi, imprimé] */
const SIGNES_U = [['Ø ≠ 100', 'Ø différent de 100'], ['a≠b', 'a différent de b'], ['pente ≥ 2 %', 'pente >= 2 %'], ['pente ≤ 1 %', 'pente <= 1 %'], ['≈ 3 m', 'environ 3 m'], ['à≈3 m', 'à environ 3 m'], ['5 ‰', '5 pour mille'], ['5‰, au moins', '5 pour mille, au moins'],
  ['⌀ 100', 'Ø 100'], ['∅100', 'Ø100'], ['12′ 30″', '12\' 30"'], ['ﬁlet, ﬂasque, oﬃce', 'filet, flasque, office'], ['← amont', '<- amont'], ['eau ↑ étage', 'eau vers le haut étage'], ['(↓) cave', '(vers le bas) cave'], ['amont → aval', 'amont -> aval'], ['1 ↔ 2', '1 <-> 2'],
  ['⅔ du mur', '2/3 du mur'], ['2⅓ m', '2 1/3 m'], ['10⁴ L', '10^4 L'], ['H₂O', 'H2O'], ['x⁽ⁿ⁾', 'x(n)'], ['L\'HAŸ', 'L\'HAŸ'], ['clé 😀 au voisin', 'clé au voisin'], ['fin 🏠.', 'fin.'], ['Š š Ž ž', 'Š š Ž ž'], ['a\u00a0b\u202fc\u2009d', 'a b c d'], ['−3 °C', '-3 °C'], ['Łódź', 'Lódz'], ['№ 5', 'n° 5']];
ctrl('(u) h : signes que la police n\'a pas : leur équivalent, dans un texte libre, une étiquette, une anomalie, une note et le cartouche ; la boîte d\'une étiquette mesure le texte imprimé', () => {
  const ko = [];
  SIGNES_U.forEach(([s, att]) => {
    const d = reseauU(null, null, x => { x.numero = 'N ' + s; lab(x, 'R', null); el(x, 'R').p.etiq = 'E ' + s; x.el.push({id: 'X', k: 'tx', x: 2, y: 6, txt: 'T ' + s, taille: 2.5}); x.anomManu = [Object.assign(manu('R'), {obs: 'O ' + s})]; noteDe(x, 'Q', 'Q ' + s); });
    const rel = rU(d), t = texteU(rel), m = rel.marques.find(q => q.k === 'etiq' && q.id === 'R') || {}, w = ('E ' + att).length * 2.1 * .56 + 2.1 * .3, manque = [['T', 1], ['E', 1], ['O', 1], ['Q', 1], ['N', 2]].filter(([k, n]) => t.split(k + ' ' + att).length - 1 < n).map(q => q[0]);
    if (manque.length) ko.push('« ' + s + ' » : ' + manque.join('') + ', « ' + (t.match(/ E .{0,30}/) || [''])[0].trim() + ' »');
    if (Math.abs(m.w - w) > 1e-9) ko.push('« ' + s + ' » : boîte de ' + (m.w || 0).toFixed(2) + ' au lieu de ' + w.toFixed(2));
  });
  return [!ko.length, ko.slice(0, 6).join(' ; ') + (ko.length > 6 ? ' ; … (' + ko.length + ')' : '')];
});
/* pdfText d'index.html, quand il porte les équivalents de m248 (PDF_MOTS) ; sinon null */
function pdfTextU(){
  const h = require('fs').readFileSync(require('path').join(require('./charger.js').dossierApp(), 'index.html'), 'utf8'), b = [/^var PDF_TRANS = [\s\S]*?^function pdfText\(s\)\{[\s\S]*?^\}/m, /^var PDF_AV = [\s\S]*?^function pdfSignes\(s\)\{[\s\S]*?^\}/m].map(x => (x.exec(h) || [''])[0]);
  return b[1] ? require('vm').runInNewContext(b.join('\n') + '\npdfText') : null;
}
ctrl('(u) i : mêmes équivalents que le constat (pdfText d\'index.html, m248), signe par signe, seuls et entre deux mots, excepté Ÿ, Š, š, Ž, ž et le trait d\'union conditionnel, que le plan écrit déjà', () => {
  const f = pdfTextU(); if (!f) return [true, 'index.html sans m248 : rien à comparer'];
  const ko = [], sauf = /[ŸŠšŽž\u00ad]/, net = t => t.replace(/[ \u00a0]+/g, ' '); let n = 0;
  for (let c = 0x20; c < 0x1FAFF; c++){
    if (c >= 0xD800 && c <= 0xDFFF) continue;
    const s = String.fromCodePoint(c); if (sauf.test(s.normalize('NFD').normalize('NFC')) || sauf.test(s.normalize('NFKD'))) continue; n++;
    [s, 'a' + s + 'b', '2' + s, 'a ' + s + ' b', '(' + s + ')'].forEach(t => { if (net(V.pdfTxt(t)) !== net(f(t))) ko.push(c.toString(16)); });
  }
  return [n > 60000 && !ko.length, n + ' signes' + (ko.length ? ' ; ' + ko.length + ' écarts : ' + ko.slice(0, 12).join(' ') : '')];
});
/* légende de k types d'objet (un objet de chaque) et de deux collecteurs ; adresse sur une ou deux lignes */
const legendeU = (k, longue) => Object.assign(doc({o: Object.keys(V.TYPES).filter(t => t !== 'jonction').slice(0, k).map((t, i) => [t, t, (i % 7) * 3, Math.floor(i / 7) * 3, Object.assign(V.defautsPt(t), t === 'exutoire' ? {nom: 'Fossé fictif', ab: 'Fo'} : {})]),
  l: [['C1', 'col', 'EU', '', [[-5, -4], [25, -4]]], ['C2', 'col', 'EP', '', [[-5, -7], [25, -7]]]]}), longue ? {adresse: '12 bis avenue du Général Fictif, bâtiment B'} : {});
const lignesLegende = rel => { const L = pleinU(rel.pages[0]).filter(l => Math.abs(l.x - 229) < 1e-9 && l.pt <= 7.2 && l.pt !== 6.6); return {n: L.length, bas: Math.max(...L.map(l => l.y + .21 * l.pt * MM)), pas: L.length > 1 ? L[1].y - L[0].y : 0, note: Math.min(...pleinU(rel.pages[0]).filter(l => l.pt === 6.6).map(l => l.y - .72 * l.pt * MM))}; };
ctrl('(u) j : légende de 24 à 36 lignes, avec et sans logo, adresse sur une ou deux lignes, aux deux plans : aucun libellé ne touche la note du bas ni ne sort du cadre, et le pas ne descend sous 3,6 mm que pour elle', () => {
  const ko = [], vus = {};
  for (let k = 20; k <= 36; k++) [false, true].forEach(longue => [null, LOGO].forEach(logo => ['edl', 'avp'].forEach(mode => {
    const r = lignesLegende(rU(legendeU(k, longue), mode, {logo})), nom = [r.n + ' lignes', longue ? 'adresse longue' : '', logo ? 'logo' : '', mode].join(' '); vus[r.n] = 1;
    if (r.bas > r.note || r.bas > 199) ko.push(nom + ' : bas ' + r.bas.toFixed(2) + ', note à ' + r.note.toFixed(2));
    if (r.pas < 2.6 || (r.pas < 3.59 && r.note - r.bas > 1.5)) ko.push(nom + ' : pas de ' + r.pas.toFixed(2) + ', ' + (r.note - r.bas).toFixed(2) + ' mm au-dessus de la note');
  })));
  const manque = Array.from({length: 8}, (_, i) => 27 + i).filter(n => !vus[n]);
  return [!ko.length && !manque.length, 'lignes vues : ' + Object.keys(vus).join(' ') + (ko.length ? ' ; ' + ko.length + ' écarts : ' + ko.slice(0, 5).join(' ; ') : '')];
});
/* plans que m254 ne change pas : empreintes des ordres relevées sur b616998 (avant m254 ; --empreintes les affiche) */
const GARDE_U = Array.from({length: 0x2200 - 0xa1}, (_, i) => String.fromCharCode(0xa1 + i)).filter(s => /[¡-ÿŒœŠšŸŽž–—‘’“”•…€]/.test(s));
const PLANS_U = [
  ['0 à 15 anomalies', () => [].concat(...Array.from({length: 16}, (_, n) => [[anomU(n, 3), 'edl'], [anomU(n, 25), 'edl'], [anomU(n, 25), 'avp']])).filter(([d, m]) => m === 'avp' || d.anomManu.length < 14 || d.anomManu[0].obs.length < 40)],
  ['zone de 20 à 160 caractères', () => [].concat(...[20, 60, 100, 140, 160].map(n => PLACES_U.map(([x, y], i) => [zoneU(obsU(n), x, y, i % 3 ? null : {dx: 2, dy: 1, E: 200, main: true}), 'avp'])))],
  ['titres d\'une ligne', () => ADRESSES_U.slice(0, 2).map(([adresse, commune]) => [Object.assign(reseauU(), {adresse, commune}), 'edl'])],
  ['111 signes de la police', () => [[reseauU(null, null, d => { d.numero = GARDE_U.slice(0, 40).join(''); d.anomManu = [Object.assign(manu('R'), {obs: GARDE_U.join(' ')})]; lab(d, 'R', null); el(d, 'R').p.etiq = GARDE_U.slice(0, 80).join(''); GARDE_U.forEach((s, i) => d.el.push({id: 'S' + i, k: 'tx', x: (i % 12) * 2, y: 3 + Math.floor(i / 12), txt: 'z' + s + 'q', taille: 2.5})); }), 'edl']]],
  ['légendes de 28 lignes au plus', () => { const L = []; for (let k = 14; k <= 30; k++) [false, true].forEach(lg => [null, LOGO].forEach(logo => ['edl', 'avp'].forEach(m => L.push([legendeU(k, lg), m, {logo}])))); return L.filter(([d, m, o]) => lignesLegende(rU(d, m, o)).n <= 28); }]
];
const EMPREINTES_U = {
  "0 à 15 anomalies": 'd3723cf95d055cc2', // 46 plans
  "zone de 20 à 160 caractères": '7ab971859bed3206', // 45 plans
  "titres d'une ligne": '8194dc7de6a80f66', // 2 plans
  "111 signes de la police": '2b2b525a59044ff8', // 1 plan
  "légendes de 28 lignes au plus": '405897bc36e78e92' // 96 plans
};
const EMPREINTE_P = '3bde110f6b31bc3f'; // (u) p, relevée sur 10c7e48 (avant m259)
ctrl('(u) k : plans sans note, sans texte long et de moins de 16 anomalies, signes de la police, légendes de 28 lignes au plus : mêmes appels de dessin qu\'avant m254, à la page 2 de l\'avant-projet près (« Aucune préconisation. », gras à sa mesure)', () => {
  const ko = [];
  PLANS_U.forEach(([nom, f]) => {
    const P = f(), e = crypto.createHash('sha256').update(P.map(([d, m, o]) => empreinteS(rU(d, m, o), d)).join()).digest('hex').slice(0, 16);
    if (AFFICHER_S) R.info(JSON.stringify(nom) + ': \'' + e + '\', // ' + P.length + ' plans');
    if (EMPREINTES_U[nom] !== e) ko.push(nom + ' (' + P.length + ' plans) : ' + e);
  });
  return [GARDE_U.length === 111 && !ko.length, ko.join(' ; ')];
});

/* exutoire X de chaque type, à chaque statut, où arrivent un WC (EU), une descente (EP), les deux ou rien */
ctrl('(u) l : colonne « Réseau » d\'un exutoire annoté (six types, trois statuts) : celui des eaux qu\'il reçoit, « EU », « EP » ou « EU et EP », par le trop-plein d\'un puisard ou par un drain aussi ; vide s\'il n\'en reçoit pas', () => {
  const ko = [], exu = Object.keys(V.TYPES).filter(t => V.TYPES[t].exu); let n = 0;
  const lit = (nom, d, mode, att) => { const L = tableU(rU(d, mode)); n++; if (JSON.stringify(L) !== JSON.stringify(att)) ko.push(nom + ', ' + mode + ' : ' + L.map(r => r.join(' | ')).join(' / ')); };
  exu.forEach(t => STATUTS_U.forEach(st => [[], ['EU'], ['EP'], ['EU', 'EP']].forEach(eaux => {
    const d = doc({o: [['W', 'wc', -6, 2], ['D', 'descente', -6, -2], ['X', t, 0, 0, {st, nom: 'Étang fictif', ab: 'Ét', obs: 'Note fictive'}]], l: eaux.map(r => [r, 'tr', r, st === 'projet' ? st : '', [r === 'EU' ? 'W' : 'D', 'X']])});
    const nom = (t === 'exutoire' ? 'Étang fictif' : V.TYPES[t].lib) + {existant: '', supprimer: ' (À supprimer)', projet: ' (Projet)'}[st], att = [[nom, eaux.join(' et '), 'Note fictive']];
    lit(nom + ' qui reçoit ' + (eaux.join(' et ') || 'rien'), d, 'edl', att); lit(nom + ' qui reçoit ' + (eaux.join(' et ') || 'rien'), d, 'avp', st === 'existant' ? [] : att);
  })));
  [['wc', 'EU'], ['descente', 'EP']].forEach(([s, r]) => lit('trop-plein, ' + r, doc({o: [['S', s, 0, 0], ['P', 'puisard', 4, 0, {obs: 'Note du puisard'}], ['M', 'milieu', 8, 0, {obs: 'Note du milieu'}]], l: [['L', 'tr', '', '', ['S', 'P']], ['Tp', 'tr', '', '', ['P', 'M'], 1]]}), 'edl',
    [['Puisard', r, 'Note du puisard'], ['Rejet en milieu naturel', r, 'Note du milieu']]));
  lit('drain de collecte', doc({o: [['M', 'milieu', 8, 0, {obs: 'Note du milieu'}]], l: [['K', 'tr', '', '', [[0, 0], [4, 0], 'M'], 0, {drain: 'collecte'}]]}), 'edl', [['Rejet en milieu naturel', 'EP', 'Note du milieu']]);
  return [exu.length === 6 && n === 147 && !ko.length, n + ' tableaux' + (ko.length ? ' ; ' + ko.length + ' écarts : ' + ko.slice(0, 5).join(' ; ') : '')];
});
ctrl('(u) m : note faite des seuls signes que le plan retire (émojis, signes sans largeur) : ni ligne ni tableau, comme sans note ; suivie d\'un mot, elle a sa ligne', () => {
  const ko = [], note = (id, t) => rU(reseauU(null, null, x => noteDe(x, id, t))), ordres = rel => rel.pages.map(p => p.ordres.length).join(), avant = ordres(note('R', ''));
  ['👍', '👍🏽 👍', '\u200b', ' \u2060\ufe0f\n'].forEach(t => ['R', 'L2'].forEach(id => { const rel = note(id, t); if (foisU(rel, TITRE_U) || ordres(rel) !== avant) ko.push(id + ' ' + JSON.stringify(t) + ' : ' + court(tableU(rel))); }));
  const L = tableU(note('L2', '👍 à revoir'));
  if (JSON.stringify(L) !== JSON.stringify([['Tronçon', 'EU', 'à revoir']])) ko.push('avec un mot : ' + court(L));
  return [!ko.length, ko.join(' ; ')];
});
/* abréviation d'une destination ou d'un autre appareil : [saisie, imprimée] : comme avant m254, celle que sa fiche a jugée (pdfNu) */
const AB_U = [['B≈', 'B~'], ['B≠', 'B='], ['B↑', 'B'], ['B↓', 'B'], ['BΔ', 'B'], ['B‰', 'B'], ['BΩ', 'B'], ['Bα', 'B'], ['B→', 'B->'], ['Bé', 'Bé'], ['B½', 'B½']];
ctrl('(u) n : abréviation d\'une destination, d\'un autre appareil : jamais écrite en mots, sur le symbole, entre parenthèses à la légende ou dans l\'étiquette commune de plus de quatre appareils ; leur nom, si', () => {
  const ko = [], ecrit = (rel, k, id) => { const m = rel.marques.find(q => q.k === k && q.id === id); return [...new Set(lignesReleveur({ordres: m.ordres.map(o => rel.pages[0].ordres[o])}).map(l => l.t))].join(' | '); };
  ['exutoire', 'autre_eu', 'autre_ep'].forEach(t => AB_U.forEach(([ab, att]) => {
    const rel = rU(doc({o: [['R', 'regard', 0, 0], ['X', t, 6, 3, {nom: 'Bassin ≈ fictif', ab}]]}));
    const s = ecrit(rel, 'symb', 'X'), leg = pleinU(rel.pages[0]).filter(l => l.t.startsWith('Bassin')).map(l => l.t).join(' | ');
    if (s !== att || leg !== 'Bassin environ fictif (' + att + ')') ko.push(t + ' « ' + ab + ' » : symbole « ' + s + ' », légende « ' + leg + ' »');
  }));
  AB_U.forEach(([ab, att]) => {
    const d = doc({o: ['wc', 'evier', 'lavevaisselle', 'lavelinge', 'autre_eu'].map((t, i) => [t, t, i * 2, 0, i ? {nom: 'Bassin fictif', ab, etiqAvec: 'wc'} : {}])}); lab(d, 'wc', null);
    const e = ecrit(rU(d), 'etiq', 'wc');
    if (e !== 'Év, WC, LV, LL, ' + att) ko.push('étiquette commune « ' + ab + ' » : « ' + e + ' »');
  });
  return [!ko.length, (ko.length ? ko.length + ' écarts : ' : '') + ko.slice(0, 4).join(' ; ')];
});
/* m259 : textes en capitales, imprimés plus larges que leur boîte (boiteTexte : 0,56 em par signe, .3 em de plus) quand elle tient dans le cadre.
   capU(n) : n signes ; mesureP : {a, w, K}, leur boîte, leur largeur imprimée (signe par signe) et leur largeur crénée, sur laquelle textePdf les
   centre ; attenduP : la place d'un texte posé en x0 (mm), à mi-hauteur du cadre : {cx, w, x} (centre et largeur de sa marque, début de sa ligne).
   Sa boîte est ramenée dans le cadre (borneP : début d'une boîte de l mm, à 1 mm du cadre au moins) ; seulement si le texte imprimé en sort encore,
   c'est lui qui l'est */
const capU = n => 'REGARD À REMPLACER DEVANT LA TERRASSE, TAMPON CASSÉ SOUS LES GRAVIERS, ACCÈS PAR LE JARDIN DU VOISIN'.slice(0, n).trim();
const mesureP = (t, gras, em) => { const p = new J0({unit: 'mm'}); p.setFont('helvetica', gras ? 'bold' : 'normal'); p.setFontSize(em / .3528); return {a: em * (.56 * t.length + .3), w: t.split('').reduce((q, c) => q + p.getTextWidth(c), 0), K: p.getTextWidth(t)}; };
const borneP = (x, l) => Math.min(Math.max(x, 8), 211 - l);
const attenduP = ({a, w, K}, x0) => { const b = borneP(x0 - a / 2, a) + (a - K) / 2, hors = w > a && (b < 7 || b + w > 212), x = hors ? borneP(x0 - K / 2, w) : b; return {cx: x + K / 2, w: hors ? K : a, x}; };
const TAILLES_P = [20, 32, 44, 56, 68, 74, 80, 92], LOIN_P = [['H0', 'regard', -18, -16], ['H1', 'regard', 18, 16]];
/* lignes imprimées de la marque m */
const lignesP = (rel, m) => m ? lignesReleveur({ordres: m.ordres.map(o => rel.pages[0].ordres[o])}).filter(q => q.mode !== 'trait') : [];
/* plans de 12 textes posés l'un sous l'autre, un tous les 2 m : cas(i) : {t, em, x0 (mm), l} ; l : la clé de leur place ('main', 'ecart'), ou un texte libre */
const plansP = (cas, l) => Array.from({length: Math.ceil(cas.length / 12)}, (_, k) => { const lot = cas.slice(k * 12, k * 12 + 12), d = Object.assign(doc({o: LOIN_P.concat(l ? lot.map((c, i) => ['T' + i, 'regard', 0, 11 - 2 * i, {etiq: c.t}]) : [])}), {echelle: 200});
  lot.forEach((c, i) => { const dx = (c.x0 - 109.5) / 5; if (l) lab(d, 'T' + i, {dx, dy: 0, E: 200, [l]: true}); else d.el.push({id: 'T' + i, k: 'tx', x: dx, y: 11 - 2 * i, txt: c.t, taille: c.em}); }); return {d, lot}; });
ctrl('(u) p : étiquette personnalisée ou texte libre en capitales près d\'un bord : entier dans le cadre, qu\'il soit posé d\'office, à la main, par « Espacer » ou le long d\'un collecteur de la rue ; seul un texte qui en sortait bouge, du nécessaire ; loin du bord, mêmes ordres qu\'avant m259', () => {
  const ko = []; let n = 0, bouge = 0;
  const vu = (nom, rel, m, t) => { const L = lignesP(rel, m); n++; if (L.map(q => q.t).join(' ') !== t) ko.push(nom + ' : « ' + L.map(q => q.t).join(' ') + ' »'); else if (!dansU(L[0], CADRE_U)) ko.push(nom + ' : ' + L[0].x.toFixed(2) + ' à ' + (L[0].x + L[0].w).toFixed(2)); return L[0]; };
  /* place demandée : le bord du texte imprimé de 3 mm dans le cadre à 5 mm dehors, à gauche et à droite, puis à 0,05 mm du cadre, dedans et dehors ;
     « AVAV… », très crénée, s'imprime 2 à 4 mm plus à droite que son centre ; un texte de 202,6 mm remplit presque le cadre (205 mm) */
  [['main', 2.1], ['ecart', 2.1], ['', 2.5], ['', 3.5]].forEach(([l, em]) => {
    const cas = [].concat(...TAILLES_P.filter(k => em < 3 || k < 57).map(capU).concat('AV'.repeat(30), em < 3 ? [] : [capU(97) + '.']).map(t => [].concat(...[-1, 1].map(s => Array.from({length: 19}, (_, i) => { const M = mesureP(t, !!l, em); return {t, em, M, x0: 109.5 + s * (i < 17 ? 99.3 + i / 2 - M.w / 2 : 102.5 - (s < 0 ? M.K / 2 : M.w - M.K / 2) + (i - 17.5) / 10)}; })))));
    plansP(cas, l).forEach(({d, lot}) => { const rel = rU(d); lot.forEach((c, i) => {
      const m = rel.marques.find(q => q.k === (l ? 'etiq' : 'tx') && q.id === 'T' + i), nom = [l || 'texte libre', em, c.t.length, c.x0.toFixed(2)].join(' '), L = vu(nom, rel, m, c.t), A = attenduP(c.M, m.A.x + (l ? c.x0 - 109.5 : 0));
      if (L && [m.cx - A.cx, m.w - A.w, L.x - A.x].some(v => Math.abs(v) > .02)) ko.push(nom + ' : ' + court([m.cx, m.w, L.x].map(v => +v.toFixed(2))) + ' au lieu de ' + court([A.cx, A.w, A.x].map(v => +v.toFixed(2)))); if (A.w !== c.M.a) bouge++;
    }); });
  });
  /* posée d'office */
  TAILLES_P.forEach((k, j) => [-19.5, -13, 13, 19.5].forEach((x, i) => { const d = Object.assign(doc({o: LOIN_P.concat(Array.from({length: 6}, (_, q) => ['T' + q, 'regard', x, 12 - 5 * q, {etiq: capU(k + q)}]))}), {echelle: 200}); d.el.forEach(e => { if (/^T/.test(e.id)) e.lab = null; });
    const rel = rU(d, (i + j) % 2 ? 'avp' : 'edl'); for (let q = 0; q < 6; q++) vu(['office', k + q, x, q].join(' '), rel, rel.marques.find(z => z.k === 'etiq' && z.id === 'T' + q), capU(k + q)); }));
  /* collecteur C dont l'ancre sort du cadre : le long de son morceau visible (30 à 60 mm), ou où « Espacer » l'a posée, le milieu de son texte à 5 v mm
     de la place où il touche le cadre (v > 0 : dehors) : elle n'en bouge que coupée, du nécessaire */
  TAILLES_P.slice(0, 5).map(capU).concat('AV'.repeat(30)).forEach(t => [-1, 1].forEach(s => [8.5, 10, 12, 14.5].forEach(x => [null, .2, -.3].forEach(v => {
    const {w, K} = mesureP(t, true, 2.1), dx = s * (20.5 - w / 10 + v - (90 + x) / 2), d = Object.assign(doc({o: LOIN_P, l: [['C', 'col', 'EU', '', [[s * x, 0], [s * 90, 0]], 0, {etiq: t}]]}), {echelle: 200}); lab(d, 'C', v && {dx, dy: 1, E: 200, ecart: true});
    const nom = ['collecteur', t.length, s * x, v ? 'Espacer ' + v : 'office'].join(' '), rel = rU(d), m = rel.marques.find(q => q.k === 'etiq' && q.id === 'C'), L = vu(nom, rel, m, t), a = m.A.x + 5 * dx - K / 2, b = a < 7 || a + w > 212 ? borneP(a, w) : a;
    if (v && !(Math.abs(L.x - b) < .01)) ko.push(nom + ' : commence à ' + L.x.toFixed(2) + ' au lieu de ' + b.toFixed(2));
  }))));
  /* deux lignes de 203 mm, l'une crénée (« AV »), l'autre non, dans un ordre puis dans l'autre : leur place (204,8 mm) passe la largeur utile du
     cadre (203 mm), elles y restent entières */
  const DEUX = ['H'.repeat(77) + 'MMM', 'H'.repeat(53) + 'AV'.repeat(15)];
  plansP([DEUX, DEUX.slice().reverse()].map((q, i) => ({t: q.join('\n'), em: 3.5, x0: 105.5 + 8 * i})), '').forEach(({d}) => { const rel = rU(d); ['T0', 'T1'].forEach(id => { const L = lignesP(rel, rel.marques.find(q => q.k === 'tx' && q.id === id)); n++; if (L.length !== 2 || L.some(q => !dansU(q, CADRE_U))) ko.push('deux lignes ' + id + ' : ' + L.map(q => q.x.toFixed(2) + ' à ' + (q.x + q.w).toFixed(2)).join(' ; ')); }); });
  /* témoin : les mêmes, le bord du texte imprimé de 1 à 9 mm dans le cadre ; étiquettes d'un point et d'un tracé hors du cadre, à gauche et à droite */
  const dehorsP = s => { const d = Object.assign(doc({o: LOIN_P.concat([['X', 'regard', s * 80, 4, {etiq: capU(44)}], ['Y', 'regard', -s * 80, 0]]), l: [['V', 'tr', 'EU', '', [[s * 40, 10], [s * 55, 10]], 0, {etiq: capU(32)}]]}), {echelle: 200}); ['X', 'V'].forEach(id => lab(d, id, null)); return {d}; };
  const T = [-1, 1].map(dehorsP).concat(...[['main', 2.1], ['ecart', 2.1], ['', 2.5]].map(([l, em]) => plansP([].concat(...TAILLES_P.map(k => [-1, 1].map(s => { const t = capU(k); return {t, em, x0: 109.5 + s * (102.5 - 1 - k % 9 - mesureP(t, !!l, em).w / 2)}; }))), l)));
  const e = crypto.createHash('sha256').update(T.map(({d}) => empreinteS(rU(d), d)).join()).digest('hex').slice(0, 16);
  if (AFFICHER_S) R.info('témoin de (u) p : \'' + e + '\', // ' + T.length + ' plans');
  if (e !== EMPREINTE_P) ko.push('témoin (' + T.length + ' plans) : ' + e);
  return [n > 1000 && bouge > 300 && !ko.length, n + ' textes, ' + bouge + ' replacés' + (ko.length ? ' ; ' + ko.length + ' en défaut : ' + ko.slice(0, 5).join(' ; ') : '')];
});
/* « Espacer » : nb regards du côté s, à x m du centre, un tous les pas m ; leurs étiquettes en capitales, de k signes et plus, l'une sur l'autre à 4 mm du
   bord, où leur boîte tient encore dans le cadre */
const pileP = (s, k, x, nb, pas) => croquisR(LOIN_P.concat(Array.from({length: nb}, (_, i) => ['T' + i, 'regard', s * (x - i % 2 * .7), pas * (i - nb / 2), {etiq: capU(k + i)}])), null, d => d.el.forEach(e => {
  e.lab = /^H/.test(e.id) ? {off: true} : {dx: s * (98.5 - mesureP(e.p.etiq, true, 2.1).w / 2) / 5 - e.x, dy: 1 - e.y * .35, E: 200, ecart: true}; }));
ctrl('(u) q : « Espacer » range des étiquettes en capitales près d\'un bord : le plan obtenu est celui qu\'il a calculé (égal, sans erreur), le message dit les chevauchements et les coupes qui y restent ; chaque texte est entier et garde sa place autour de son centre', () => {
  const ko = [], L = r => r.marques.filter(m => m.k === 'etiq').map(m => ({m, l: lignesP(r, m)[0] || {}})); let n = 0, bouges = 0, bord = 0, reste = 0;
  [[12, .5], [16, .4], [14, .3]].forEach(([nb, pas]) => [-1, 1].forEach(s => [20, 32, 44, 56].forEach(k => [15, 18].forEach(x => {
    const c = casR(pileP(s, k, x, nb, pas)), nom = [nb, s * x, k].join(' '), res = V.espacerPlan(c.rel, c.E), ap = V.appliquerEspacer(c.d, c.mode, c.rel, c.E, res, c.relever), r2 = c.relever(c.d), p = V.chevauchementsPlan(r2), F = L(r2);
    n++; bouges += res.deplaces.length; if (res.N + res.K) reste++;
    if (!ap.egal || ap.erreurs.length) ko.push(nom + ' : ' + (ap.erreurs[0] || 'pas égal'));
    if (p.paires.length !== res.N || p.coupes.length !== res.K) ko.push(nom + ' : ' + V.messageEspacer(res) + ' ; en vrai ' + p.paires.length + ' et ' + p.coupes.length);
    L(c.rel).forEach(({m, l}, i) => { const q = F[i], g = (q.l.x - q.m.cx) - (l.x - m.cx); if (q.m.id !== m.id || q.l.t !== l.t || !dansU(q.l, CADRE_U)) ko.push(nom + ' ' + m.id + ' coupée'); else if (!(Math.abs(g) < 1e-3)) ko.push(nom + ' ' + m.id + ' glisse de ' + g.toFixed(2)); if (Math.abs(q.l.x + q.l.w - 211) < .05) bord++; });
  }))));
  return [n === 48 && bouges > 400 && bord > 20 && reste > 0 && !ko.length, n + ' plans, ' + bouges + ' étiquettes espacées, ' + bord + ' à 1 mm du bord droit, ' + reste + ' plans avec un reste' + (ko.length ? ' ; ' + ko.length + ' en défaut : ' + ko.slice(0, 5).join(' ; ') : '')];
});
ctrl('(u) r : étiquette ou texte libre en capitales lâché près d\'un bord dans l\'aperçu du plan : dessiné là où le lâcher le pose, entier, à 1 mm du cadre au moins ; lâché de nouveau au même endroit, il ne bouge pas', () => {
  const ko = [], LONG = 'à reprendre avant la vente, tampon scellé sous les graviers, accès par le jardin du voisin, clé au local technique'; let n = 0;
  /* LONG, 114 signes en minuscules : la boîte (224 mm à 3,5 mm) est plus large que le cadre, le texte imprimé non */
  [['etiq', 2.1], ['tx', 2.5], ['tx', 3.5]].forEach(([sorte, em]) => TAILLES_P.filter(k => em < 3 || k < 57).map(capU).concat(em < 3 ? [] : [LONG]).forEach(t => {
    const k = t.length, d = Object.assign(doc({o: LOIN_P.concat(sorte === 'etiq' ? [['T0', 'regard', 0, 0, {etiq: t}]] : [])}), {echelle: 200}); if (sorte === 'tx') d.el.push({id: 'T0', k: 'tx', x: 0, y: 0, txt: t, taille: em}); else lab(d, 'T0', null);
    const voir = q => { const rel = rU(q), m = rel.marques.find(z => z.k === sorte && z.id === 'T0'); return {m, l: lignesP(rel, m)[0]}; }, v0 = voir(d);
    [7, 9, 14, 205, 210, 212].forEach(X => { const nom = [sorte, em, k, X].join(' '), p = V.placeLachee(v0.m, X, 100, 200), d1 = copie(d); V.ecrirePos(d1, 'edl', 'lab', 'T0', p.v); const v = voir(d1), p2 = V.placeLachee(v.m, v.m.cx, v.m.cy, 200); n++;
      if (Math.hypot(v.m.cx - p.x, v.m.cy - p.y) > 1e-6) ko.push(nom + ' : dessiné à ' + (v.m.cx - p.x).toFixed(2) + ' mm du lâcher'); else if (!dansU(v.l, [8, 8, 211, 198])) ko.push(nom + ' : ' + v.l.x.toFixed(2) + ' à ' + (v.l.x + v.l.w).toFixed(2)); else if (Math.hypot(p2.x - p.x, p2.y - p.y) > 1e-6) ko.push(nom + ' : second lâcher, ' + (p2.x - p.x).toFixed(2) + ' mm'); });
  }));
  return [n === 126 && !ko.length, n + ' lâchers' + (ko.length ? ' ; ' + ko.length + ' en défaut : ' + ko.slice(0, 5).join(' ; ') : '')];
});

/* (s) bulle d'un tracé dont l'ancre sort du cadre (m198 ; réponse 13 b du 8 déc. au formulaire du 7 déc., question 13 du 29 nov. ; suite
   de m179). La bulle posée d'office (ni à la main ni par « Espacer ») d'un tronçon ou d'un collecteur dont l'ancre est hors du cadre,
   mais qui s'y voit sur 2 cm au moins (morceauVisible), pdfPlan la pose sur ce morceau, comme l'étiquette d'un collecteur de la rue et
   par la même recherche (leLongDuMorceau) : d'un côté du trait, son carré (2 r + 0,6) à 1,4 mm de lui, là où il ne touche ni un autre
   trait, ni un symbole, ni une étiquette, ni une bulle déjà posée ; son trait de rappel part du trait ; sa marque garde l'ancre (A) et le
   statut office. L'aperçu ne la compte plus coupée ; « Espacer » la traite comme une bulle posée d'office dans le cadre. Le plan PDF ne
   change que dans ce cas : un morceau visible de moins de 2 cm, une bulle placée à la main ou par « Espacer », un escalier [p] ou une
   ancre dans le cadre gardent leurs ordres (empreintes relevées sur 0df5d14, avant m198). Plans construits par plan() de (e) */
/* tronçon U de (x0, 8) à (58, 8), avec P0, P1, P2 : son étiquette posée d'office ; une anomalie saisie à la main sur U (m1), sa bulle b
   (posée d'office sans b) ; q : comme plan(). U est à y = 83 sur le papier, son ancre (son milieu) hors du cadre, dont le bord droit tombe
   à 30,5 m (212 mm) : de 20,5 m, U se voit sur 50 mm (de 162 à 212 mm) ; de 26,4 m, sur 20,5 mm ; de 26,6 m, sur 19,5 mm ; de 27,5 m,
   sur 15 mm */
const tronconS = (x0, b, q) => plan(P012, d => { lab(d, 'U', null); d.anomManu = [manu('U', b)]; },
  [['U', 'tr', 'EU', '', [[x0, 8], [58, 8]], 0, {etiq: 'Tronçon fictif U'}]], q);
/* escalier E de (22, 8) à (42, 8), 1 m de large à gauche, 12 marches : son axe se voit sur 42,5 mm, son ancre (32, 8) est hors du cadre ;
   son étiquette posée d'office, une anomalie saisie à la main sur E */
const escalierS = () => plan(P012, d => { lab(d, 'E', null); d.anomManu = [manu('E')]; },
  [['E', 'esc', '', '', [[22, 8], [42, 8]], 0, {larg: 1, n: 12, cote: 'g', monte: 'fin', etiq: 'Escalier fictif E'}]]);
/* traits de rappel (ordres line) de la marque i ; boîte d'une étiquette ; carré d'une bulle (2 r + 0,6, comme pdfPlan) ; deux boîtes qui
   se recouvrent (bords exclus) */
const traitsDe = (p, i) => { const m = p.rel.marques[i], pg = p.rel.pages[m.page - 1]; return m.ordres.map(j => pg.ordres[j]).filter(o => o.m === 'line').map(o => o.a); };
const boiteE = m => [m.cx - m.w / 2, m.cy - m.h / 2, m.cx + m.w / 2, m.cy + m.h / 2];
const carreB = m => [m.cx - m.r - .3, m.cy - m.r - .3, m.cx + m.r + .3, m.cy + m.r + .3];
const touche = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

ctrl('(s) a : U vu sur 50 mm, ancre (255,75, 83) hors du cadre, une anomalie : sa bulle posée d\'office (statut office, objHors faux, ancre gardée) est dans le cadre, au plus près du morceau visible (centre à 3,8 mm du trait, x de 162 à 212) ; un seul trait de rappel, dans le cadre, qui part du trait (à 1 mm) ; ni coupe ni paire ; son carré ne touche pas l\'étiquette de U ; même place sur l\'avant-projet', () => {
  const p = tronconS(20.5), i = p.i('bulle', 'm1'), m = p.rel.marques[i] || {}, e = mq(p, 'etiq', 'U'), ko = [];
  if (i < 0 || m.id !== 'U' || m.statut !== 'office' || m.objHors !== false || !m.A || Math.abs(m.A.x - 255.75) > 1e-9 || Math.abs(m.A.y - 83) > 1e-9) ko.push('marque : ' + vu(p, i) + ', objHors ' + court(m.objHors));
  if (!disqueDedans(m) || Math.abs(Math.abs(m.cy - 83) - 3.8) > 1e-9 || m.cx < 162 || m.cx > 212) ko.push('place : ' + court([m.cx, m.cy]));
  const T = i >= 0 ? traitsDe(p, i) : [], t = T[0] || [];
  if (T.length !== 1 || Math.abs(t[0] - m.cx) > 1e-9 || Math.abs(t[1] - 83 - Math.sign(m.cy - 83)) > 1e-9 || !dansCadre({x: t[0], y: t[1]}) || !dansCadre({x: t[2], y: t[3]})) ko.push('traits : ' + court(T));
  if (p.c.paires.length || p.c.coupes.length) ko.push(dit(p.c));
  if (e.statut !== 'collecteur' || touche(carreB(m), boiteE(e))) ko.push('étiquette de U : ' + e.statut + ', boîte ' + court(boiteE(e)));
  const a = tronconS(20.5, undefined, {mode: 'avp'}), ma = mq(a, 'bulle', 'm1');
  if (ma.statut !== 'office' || Math.abs(ma.cx - m.cx) > 1e-9 || Math.abs(ma.cy - m.cy) > 1e-9) ko.push('avant-projet : ' + ma.statut + ' ' + court([ma.cx, ma.cy]));
  return [!ko.length, (ko.length ? ko.join(' ; ') + ' ; ' : '') + 'bulle en ' + court([m.cx, m.cy]) + ', étiquette en ' + court([e.cx, e.cy])];
});
ctrl('(s) b : morceau visible de moins de 2 cm : U vu sur 15 mm, puis sur 19,5 mm : la bulle posée d\'office reste près de son ancre, hors du cadre, comptée coupée, comme avec m179 ; vu sur 20,5 mm, elle est dans le cadre, sans coupe. Escalier E vu sur 42,5 mm, ancre dehors : sa bulle reste près de son ancre, coupée [p]', () => {
  const ko = [], L = [];
  [[27.5, false], [26.6, false], [26.4, true]].forEach(([x0, dedans]) => {
    const p = tronconS(x0), i = p.i('bulle', 'm1'), m = p.rel.marques[i] || {}, vus = vusDe(p.rel, 'U');
    L.push(court(vus));
    if (i < 0 || m.statut !== 'office' || m.objHors !== false || (dedans ? !disqueDedans(m) || coupeDe(p, i) : dansCadre({x: m.cx, y: m.cy}) || !comptee(p, i)))
      ko.push('U de ' + x0 + ' m (vu sur ' + court(vus) + ' mm) : ' + vu(p, i));
  });
  const s = escalierS(), j = s.i('bulle', 'm1'), ms = s.rel.marques[j] || {};
  if (j < 0 || ms.statut !== 'office' || ms.objHors !== false || dansCadre({x: ms.cx, y: ms.cy}) || !comptee(s, j)) ko.push('escalier : ' + vu(s, j));
  return [!ko.length, ko.join(' ; ') || 'U vu sur ' + L.join(', ') + ' mm ; escalier : ' + vu(s, j)];
});
ctrl('(s) c : U vu sur 50 mm, sa bulle placée à la main à 3 m à gauche de l\'ancre : statut main, en (240,75, 83), hors du cadre, comptée coupée ; placée par « Espacer » (ecart) à 16 m à gauche et 2 m au-dessus : statut ecart, en (175,75, 73), son trait de rappel depuis l\'ancre (à 1 mm d\'elle) ; leurs ordres ne changent pas ((s) d)', () => {
  const a = tronconS(20.5, {dx: -3, dy: 0}), b = tronconS(20.5, {dx: -16, dy: 2, E: 200, ecart: true}), ia = a.i('bulle', 'm1'), ib = b.i('bulle', 'm1');
  const ma = a.rel.marques[ia] || {}, mb = b.rel.marques[ib] || {}, T = ib >= 0 ? traitsDe(b, ib) : [], t = T[0] || [], ko = [];
  if (ma.statut !== 'main' || Math.abs(ma.cx - 240.75) > 1e-9 || Math.abs(ma.cy - 83) > 1e-9 || !comptee(a, ia)) ko.push('à la main : ' + vu(a, ia));
  if (mb.statut !== 'ecart' || Math.abs(mb.cx - 175.75) > 1e-9 || Math.abs(mb.cy - 73) > 1e-9 || T.length !== 1 || Math.abs(Math.hypot(t[0] - 255.75, t[1] - 83) - 1) > 1e-9)
    ko.push('par « Espacer » : ' + vu(b, ib) + ', traits ' + court(T));
  return [!ko.length, ko.join(' ; ') || dit(a.c) + ' / ' + dit(b.c)];
});
/* (s) d : empreintes (sha256, 16 caractères) du relevé de chaque plan : ordres de toutes les pages, marques, segments et étiquettes
   masquées ; relevées sur 0df5d14 (avant m198) ; --empreintes les affiche. Témoins ; plans de (o), de (p) (hors champ, sondeM1 et colVu,
   qui changent), de (q) ; cas de (r), leur relevé puis celui qui suit « Espacer » ; plans de (s) qui ne changent pas, dont U retiré
   (« à supprimer ») sur l'avant-projet, sa bulle seule. m219 (Q23 a) : celles de T3, r T3 et r T3 espacé (état des lieux du croquis
   construit, où le tuyau L7 « Projet » ne gêne plus l'étiquette de R1, posée d'office) relevées de nouveau ; m231 : celles de T3, T4,
   r T3, r T4 et des deux « espacé » aussi (une ligne de plus à la légende, pour le brun de R1) ; m233 : celles des treize plans sans bulle
   dans le cadre (« bulle d'office » à « bulle à la main », « U avec anomalie » à « escalier », quatre de (s) : la ligne de bulle en moins) ;
   m239 : toutes (les lignes des couleurs de symbole sans tuyau), sauf celles de T0 à T2 (« r », « espacé » et « serré » compris) et de quatre
   plans de (q) (test au pied, test au drapeau, bulle au mât, bulle seule) ; ces quinze sont celles de 0df5d14 */
const crypto = require('crypto'), AFFICHER_S = process.argv.includes('--empreintes');
const empreinteS = (rel, d) => {
  /* les identifiants tirés au hasard (uid : ceux de la démonstration) sont remplacés par leur rang dans le croquis */
  /* m259 : imp, la place imprimée d'une marque (plierPlan), n'y compte pas : aucun ordre de dessin */
  let s = JSON.stringify({pages: rel.pages.map(pg => pg.ordres), marques: rel.marques.map(m => { const q = Object.assign({}, m); delete q.imp; return q; }), segs: rel.segs, masquees: rel.masquees});
  [...new Set(JSON.stringify(d).match(/"e[0-9a-z]{10,}"/g) || [])].forEach((q, k) => { s = s.split(q.slice(1, -1)).join('#' + k); });
  return crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
};
const releveS = t => { const rel = V.releveurPdf(J0, {strict: true}); fige(() => signe(t.sig, () => V.pdfPlan(copie(t.d), t.fond, Object.assign({}, t.o, {cible: rel, marque: rel.marque})))); return rel; };
const PLANS_S = [['U vu sur 15 mm', () => tronconS(27.5)], ['U vu sur 19,5 mm', () => tronconS(26.6)], ['escalier vu sur 42,5 mm', escalierS],
  ['bulle à la main', () => tronconS(20.5, {dx: -3, dy: 0})], ['bulle par Espacer', () => tronconS(20.5, {dx: -16, dy: 2, E: 200, ecart: true})],
  ['U retiré, avant-projet', () => plan(P012, d => { lab(d, 'U', null); d.anomManu = [manu('U')]; },
    [['U', 'tr', 'EU', 'supprimer', [[20.5, 8], [58, 8]], 0, {etiq: 'Tronçon fictif U'}]], {mode: 'avp'})]];
const EMPREINTES_S = {
  'T0': '92067ee90726e7b2', 'T1': 'fdea89cecbfe8225', 'T2': '15cf55ae2b3e810e', 'T3': '1a0c7a812bee94d4', 'T4': '012935212fd0422a',
  'horsPage': '49881dfb16ec7385', 'loin': '641f4100d3cc17fb', 'coupe2 à la main': '6440b9b118ae4ca9', 'coupe2 d\'office': '18e19c0fbd87a162',
  'nord': 'be75781aee3e5257', 'bulle d\'office': 'cc26c8054985704e', 'bulle écartée': '642ce85e4ba33f1a', 'bulle à la main': '574fa0248f7f85c6',
  'U': 'c837932cf32a151c', 'U avec anomalie': '826fa303028f6124', 'U à 0,25 mm': '9567627f110368a1', 'U à 0,35 mm': '7e0c7cb6a54e0035',
  'V': '49862727ea8586be', 'V à la main': 'bd976b482f45da72', 'escalier': 'c5d87a90b2455807', 'q caniveau': 'f029a64811cdbfbc',
  'q fosse': '331057daefcf63dc', 'q gargouille': 'de2fafe1f872da68', 'q exutoire': 'aa84d4f89b1b8247', 'q test au pied': '815745917ee2a648',
  'q test au drapeau': 'c4a8f21a1887464f', 'q regard à 45°': '59f1e3da83ba57bc', 'q bulle au mât': '1d4afef87bb82bf2',
  'q bulle seule': '8c8e781f22a44c89', 'q WC à 1,65 mm': 'bb125f5702f566d1', 'r T0': '92067ee90726e7b2', 'r T1': 'fdea89cecbfe8225',
  'r T2': '15cf55ae2b3e810e', 'r T3': '1a0c7a812bee94d4', 'r T4': '012935212fd0422a', 'r T1 serré': 'd2366451c41a9db3',
  'r sans problème': '320908e14b857982', 'r une paire': '5ec44ab3d215ff61', 'r collecteur': 'da3390eed4cb2f3a', 'r trois symboles': 'd90c983ad77821e4',
  'r passes': 'de5b86c0d03da3b0', 'r dense': '1aeb6c414a9c7cdb', 'r gel': '43b87dddf0b69ff4', 'r coin': '868b24deab695030',
  'r main et ecart': '823100dfedbcefbe', 'r deux main': '16eec89f7f02755c', 'r bulle ecart': '5945b58518d01e1d', 'r bulle main': '5a6c4d5926c46d2a',
  'r T0 espacé': 'c308731a0353bbad', 'r T1 espacé': 'fdea89cecbfe8225', 'r T2 espacé': '3fa9b9db2b407445', 'r T3 espacé': '59665dc56ad37d6b',
  'r T4 espacé': 'e3890cb67f2bb61e', 'r T1 serré espacé': 'ed044cdd147ae8bf', 'r sans problème espacé': '320908e14b857982',
  'r une paire espacé': '32459e8b0ddcabea', 'r collecteur espacé': 'cf75c8b10a2e1710', 'r trois symboles espacé': 'b369cfbd3dca8180',
  'r passes espacé': 'cdcb3f3d9683b5a2', 'r dense espacé': 'e9e4dfeeef897c17', 'r gel espacé': 'bb2904107748b703', 'r coin espacé': '906eb9e46301f869',
  'r main et ecart espacé': '7a66704a2cd4e72d', 'r deux main espacé': '16eec89f7f02755c', 'r bulle ecart espacé': '364a94dc434586bf',
  'r bulle main espacé': '5a6c4d5926c46d2a', 's U vu sur 15 mm': 'e67934030b257951', 's U vu sur 19,5 mm': 'acca5a6fd7374b32',
  's escalier vu sur 42,5 mm': '3bc86b178e7acae6', 's bulle à la main': 'c0ed05310a85b8c8', 's bulle par Espacer': 'c6278c0aea5b361b',
  's U retiré, avant-projet': '937a2298fc239b66'
};
ctrl('(s) d : plans dont aucune bulle n\'est dans le cas de m198 : relevés identiques à ceux de 0df5d14 (empreintes des ordres de toutes les pages, des marques, des segments et des étiquettes masquées) : cinq témoins, plans de (o), de (p) sauf champ, sondeM1 et colVu, de (q), cas de (r) avant et après « Espacer », plans inchangés de (s)', () => {
  const de = f => () => { const p = f(); return [p.rel, p.d]; };
  const vus = [].concat(TEMOINS.map((t, k) => ['T' + k, () => [releveS(t), t.d]]),
    PLANS_O.concat(PLANS_P.filter(([nom]) => !['champ', 'sondeM1', 'colVu'].includes(nom))).map(([nom, f]) => [nom, de(f)]),
    PLANS_Q.map(([nom, f]) => ['q ' + nom, de(f)]), CAS_R.map(([nom, f]) => ['r ' + nom, de(f)]),
    CAS_R.map(([nom]) => ['r ' + nom + ' espacé', () => [espR(nom).rel2, espR(nom).c.d]]),
    PLANS_S.map(([nom, f]) => ['s ' + nom, de(f)])).map(([nom, f]) => [nom, empreinteS(...f())]);
  if (AFFICHER_S) vus.forEach(([nom, e]) => R.info(JSON.stringify(nom) + ': \'' + e + '\','));
  const ko = vus.filter(([nom, e]) => EMPREINTES_S[nom] !== e).map(([nom, e]) => nom + ' ' + e + (EMPREINTES_S[nom] ? ' au lieu de ' + EMPREINTES_S[nom] : ' (sans empreinte)'));
  return [!ko.length && vus.length === Object.keys(EMPREINTES_S).length, ko.length ? ko.slice(0, 4).join(' ; ') + (ko.length > 4 ? ' ; … (' + ko.length + ')' : '') : vus.length + ' plans'];
});
ctrl('(s) e : collecteur C (colVu de (p)), ancre (384,5, 128) hors du cadre, son premier segment (100 mm, y = 128, x de 59,5 à 159,5) dans le cadre : son étiquette (statut collecteur) et la bulle de son anomalie (statut office, objHors faux) se posent toutes deux le long de ce segment, dans le cadre (la bulle à 3,8 mm du trait), sans se chevaucher (boîte et carré disjoints) ; ni coupe ni paire', () => {
  const p = colVu(), b = p.i('bulle', 'm1'), mb = p.rel.marques[b] || {}, me = mq(p, 'etiq', 'C'), B = boiteE(me), ko = [];
  if (b < 0 || mb.statut !== 'office' || mb.objHors !== false || !mb.A || Math.abs(mb.A.x - 384.5) > 1e-9 || !disqueDedans(mb) || Math.abs(Math.abs(mb.cy - 128) - 3.8) > 1e-9 || mb.cx < 59.5 || mb.cx > 159.5)
    ko.push('bulle : ' + vu(p, b));
  if (me.statut !== 'collecteur' || me.cx < 59.5 || me.cx > 159.5 || B[0] < 7 || B[1] < 7 || B[2] > 212 || B[3] > 199) ko.push('étiquette : ' + me.statut + ', boîte ' + court(B));
  if (touche(carreB(mb), B) || p.c.paires.length || p.c.coupes.length) ko.push('carré ' + court(carreB(mb)) + ' ; ' + dit(p.c));
  return [!ko.length, (ko.length ? ko.join(' ; ') + ' ; ' : '') + 'bulle en ' + court([mb.cx, mb.cy]) + ', étiquette en ' + court([me.cx, me.cy])];
});
ctrl('(s) f : « Espacer » traite la bulle de U (vu sur 50 mm) et celle de C comme des bulles posées d\'office dans le cadre : candidates, c = 0 à leur place (cEspacer), 1 si leur disque passe le bord droit du cadre (centre à x = 211) ; espacerPlan n\'a rien à faire (T0 = 0, aucun élément déplacé)', () => {
  const ko = [];
  [['U', tronconS(20.5)], ['C', colVu()]].forEach(([nom, p]) => {
    const i = p.i('bulle', 'm1'), m = p.rel.marques[i] || {}, res = V.espacerPlan(p.rel, 200);
    const c0 = i >= 0 ? V.cEspacer(p.rel, i) : NaN, c1 = i >= 0 ? V.cEspacer(p.rel, i, 211, m.cy) : NaN;
    if (!candR(m) || c0 !== 0 || c1 !== 1 || res.T0 !== 0 || res.deplaces.length) ko.push(nom + ' : ' + vu(p, i) + ', c ' + c0 + ' puis ' + c1 + ' ; T0 ' + res.T0 + ', déplacés ' + res.deplaces.length);
  });
  return [!ko.length, ko.join(' ; ')];
});
ctrl('(s) g : deux anomalies saisies à la main sur U (vu sur 50 mm) : leurs deux bulles posées d\'office sont dans le cadre, le long du morceau visible (à 3,8 mm du trait), leurs carrés disjoints (la seconde évite la première) ; ni coupe ni paire', () => {
  const p = plan(P012, d => { lab(d, 'U', null); d.anomManu = [manu('U'), Object.assign(manu('U'), {id: 'm2'})]; },
    [['U', 'tr', 'EU', '', [[20.5, 8], [58, 8]], 0, {etiq: 'Tronçon fictif U'}]]);
  const M = ['m1', 'm2'].map(k => p.rel.marques[p.i('bulle', k)] || {}), ko = [];
  M.forEach((m, k) => { if (m.statut !== 'office' || !disqueDedans(m) || Math.abs(Math.abs(m.cy - 83) - 3.8) > 1e-9 || m.cx < 162) ko.push('m' + (k + 1) + ' : ' + court([m.statut, m.cx, m.cy])); });
  if (touche(carreB(M[0]), carreB(M[1])) || p.c.paires.length || p.c.coupes.length) ko.push(dit(p.c));
  return [!ko.length, (ko.length ? ko.join(' ; ') + ' ; ' : '') + court(M.map(m => [m.cx, m.cy]))];
});
/* (s) h et (s) i : reprise de m198 (défauts de sa relecture). Collecteur C de la rue (R1, R2, C de (-10, -5) à (10, -5) puis à (100, -5),
   étiquette « Collecteur fictif EU » posée d'office, une anomalie saisie à la main sur C) ou tronçon U vu sur 50 mm (P0, P1, P2, U de
   (20,5, 8) à (58, 8), étiquette posée d'office, une anomalie sur U), construits par doc() (les regards sans étiquette), à 1/200 ; tx : un
   texte libre [x, y, texte] (2,5 mm) ; o2 : des points en plus ; an2 : des anomalies en plus. y du trait du tracé id sur le papier, lu
   dans rel.segs ; longueur dans le cadre des traits de rappel de la marque m */
const COL_S = [['R1', 'regard', -20, 0], ['R2', 'regard', 20, 0]], LCOL_S = [['C', 'col', 'EU', '', [[-10, -5], [10, -5], [100, -5]], 0, {etiq: 'Collecteur fictif EU'}]];
const LU_S = [['U', 'tr', 'EU', '', [[20.5, 8], [58, 8]], 0, {etiq: 'Tronçon fictif U'}]];
const morceauS = (o, l, id, tx, o2, an2) => { const d = doc({o: o.concat(o2 || []), l}); lab(d, id, null); d.anomManu = [manu(id)].concat(an2 || []);
  if (tx) d.el.push({id: 'X1', k: 'tx', x: tx[0], y: tx[1], txt: tx[2], taille: 2.5});
  return casR(Object.assign(d, {echelle: 200, rot: 0})); };
const yTrait = (rel, id) => ((rel.segs || []).find(s => s[4] === id) || [])[1];
const traitVu = (rel, m) => traitsDe({rel}, rel.marques.indexOf(m)).reduce((s, t) => s + morceauCadre(t), 0);
ctrl('(s) h : « Espacer » + gel : un texte libre recouvre l\'étiquette de C (puis de U) ; « Espacer » la déplace ; la bulle posée sur le morceau visible, que ce déplacement fait changer de place, n\'est pas figée (aucune place écrite) : le modèle la suit (suivies), egal ; après, posée d\'office sur le morceau, à 3,8 mm du trait, son trait de rappel court (1 mm au plus dans le cadre), hors de l\'étiquette, ni paire ni coupe (première version de m198 : figée par rapport à l\'ancre, trait de 85 et 38 mm)', () => {
  const ko = [], L = [];
  [['C', morceauS(COL_S, LCOL_S, 'C', [-3.5, -4, 'Texte fictif long'])], ['U', morceauS(P012, LU_S, 'U', [26.5, 7, 'Rue Fictive'])]].forEach(([id, c]) => {
    const b0 = c.rel.marques.find(m => m.k === 'bulle' && m.cle === 'm1') || {}, res = V.espacerPlan(c.rel, c.E);
    if (b0.statut !== 'office' || !b0.support || !disqueDedans(b0) || !res.deplaces.some(x => x.k === 'etiq' && x.id === id) || res.deplaces.some(x => x.k === 'bulle'))
      ko.push(id + ' avant : bulle ' + court([b0.statut, b0.cx, b0.cy, !!b0.support]) + ', déplacés ' + ditR(c.rel, res));
    const ap = V.appliquerEspacer(c.d, c.mode, c.rel, c.E, res, c.relever), rel2 = c.relever(c.d), ch = V.chevauchementsPlan(rel2);
    const b = rel2.marques.find(m => m.k === 'bulle' && m.cle === 'm1') || {}, e = rel2.marques.find(m => m.k === 'etiq' && m.id === id) || {}, y = yTrait(rel2, id), t = b.ordres ? traitVu(rel2, b) : NaN;
    if (!ap.egal || ap.erreurs.length || ap.figes.includes('bulle:m1') || c.d.anomManu[0].bulle !== undefined || court(ap.suivies) !== '["bulle:m1"]')
      ko.push(id + ' : egal ' + ap.egal + ', figés ' + court(ap.figes) + ', suivies ' + court(ap.suivies) + ', place écrite ' + court(c.d.anomManu[0].bulle) + ' ' + court(ap.erreurs));
    if (b.statut !== 'office' || !b.support || !disqueDedans(b) || Math.abs(Math.abs(b.cy - y) - 3.8) > 1e-9 || !(t <= 1) || touche(carreB(b), boiteE(e)) || ch.paires.length || ch.coupes.length)
      ko.push(id + ' après : bulle ' + court([b.statut, b.cx, b.cy]) + ', trait ' + court(t) + ' mm, étiquette ' + court([e.statut, e.cx, e.cy]) + ' ; ' + dit(ch));
    L.push(id + ' : bulle en ' + court([+(b.cx || 0).toFixed(2), +(b.cy || 0).toFixed(2)]) + ', trait ' + (t || 0).toFixed(2) + ' mm');
  });
  return [!ko.length, ko.join(' ; ') || L.join(' ; ')];
});
ctrl('(s) i : une bulle posée d\'office numérotée après celle du morceau visible (regard B près de C, en (1, -4), (1, -4,5) puis (-2, -3,5), une anomalie m2 sur B) : la bulle de C l\'évite (carrés disjoints, aucune paire, sur le morceau à 3,8 mm du trait) ; celle de B ne bouge pas (place de 0df5d14) ; première version de m198 : les deux bulles se recouvraient', () => {
  const ko = [];
  [[1, -4, 110.385, 113], [1, -4.5, 110.385, 114.25], [-2, -3.5, 95.385, 111.75]].forEach(([x, y, bx, by]) => {
    const c = morceauS(COL_S, LCOL_S, 'C', null, [['B', 'regard', x, y]], [Object.assign(manu('B'), {id: 'm2'})]), ch = V.chevauchementsPlan(c.rel);
    const m1 = c.rel.marques.find(m => m.k === 'bulle' && m.cle === 'm1') || {}, m2 = c.rel.marques.find(m => m.k === 'bulle' && m.cle === 'm2') || {}, yC = yTrait(c.rel, 'C');
    if (m1.statut !== 'office' || !disqueDedans(m1) || Math.abs(Math.abs(m1.cy - yC) - 3.8) > 1e-9 || touche(carreB(m1), carreB(m2)) || ch.paires.length || ch.coupes.length
      || m2.statut !== 'office' || Math.abs(m2.cx - bx) > 1e-9 || Math.abs(m2.cy - by) > 1e-9)
      ko.push('B en ' + court([x, y]) + ' : bulle 1 ' + court([m1.statut, m1.cx, m1.cy]) + ', bulle 2 ' + court([m2.statut, m2.cx, m2.cy]) + ' ; ' + dit(ch));
  });
  return [!ko.length, ko.join(' ; ')];
});
/* ---------- (t) textes libres, obstacles des étiquettes et des bulles posées d'office (m243) ----------
   Un texte libre (« Garage ») est un obstacle, à sa taille et à sa place sur le plan demandé (decalPlan), comme pdfPlan et l'écran le
   dessinent. L'attendu vient de ces dessins (marques du plan, zones de l'écran, entités du DXF), non d'obstaclesPlan. */
{
  const RD = require('./charger.js').rendus({V, ctx}), Mt = .1; /* mètres par millimètre du papier, au 1/100 */
  const releve = (d, mode) => { const rel = V.releveurPdf(J0, {strict: true}); fige(() => V.pdfPlan(copie(d), null, {mode, cible: rel, marque: rel.marque})); return rel; };
  const mqT = (rel, k, id) => rel.marques.find(x => x.k === k && (x.id === id || x.cle === id)) || {};
  const tx = (id, x, y, txt, q) => Object.assign({id, k: 'tx', x, y, txt}, q);
  const croquisT = (o, t, l) => { const d = doc({o, l}); d.el.forEach(e => { e.lab = null; }); d.el = d.el.concat(t); d.echelle = 100; return d; };
  const pres = (a, b, tol) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= (tol || 1e-9));
  /* place d'une étiquette, d'un texte ou d'une bulle depuis son point, en mètres : sur le plan mode, au DXF (point d'insertion ou centre du
     cercle), à l'écran (centre de la zone de toucher ; 40 px/m, vue de 800 × 600 px centrée sur (0, 0)) */
  const auPlan = (rel, k, id) => { const m = mqT(rel, k, id); return m.A ? [(m.cx - m.A.x) * Mt, (m.A.y - m.cy) * Mt] : []; };
  const auDxf = (d, id, txt) => { const e = d.el.find(x => x.id === id), t = RD.dxf(d).ents.find(q => txt ? q.type === 'TEXT' && q.c['1'] === txt : q.type === 'CIRCLE' && q.cal === 'VEDE-ANOMALIES');
    return t ? [t.a.x - e.x, t.a.y - e.y] : []; };
  const aLecran = (d, type, id, objId) => { const an = V.analyser(copie(d), 'edl'), vue = new V.Vue(800, 600); vue.s = 40; vue.cx = 0; vue.cy = 0;
    const z = V.dessinerCroquis(RD.canevas().ctx, d, an, vue, 1, {E: 100, anomalies: V.anomaliesDoc(d, an)}).find(q => q.type === type && q.id === id), e = d.el.find(x => x.id === (objId || id)), A = vue.ecran(e.x, e.y);
    return !z ? [] : z.b ? [((z.b[0] + z.b[2]) / 2 - A.x) / 40, (A.y - (z.b[1] + z.b[3]) / 2) / 40] : [(z.x - A.x) / 40, (A.y - z.y) / 40]; };
  /* siphon de garage en (-1,6 ; 0), texte « Garage » : la place libre au-dessus, à droite ; celle d'office sans le texte, à droite */
  const SIPHON = [['S', 'siphon_garage', -1.6, 0], ['R', 'regard', 6, 6, {etiq: 'R'}]], HAUT = [1.1673, .3441], DROITE = [1.2323, 0];

  ctrl('(t) a : obstaclesPlan compte la boîte de chaque texte libre telle que le plan la dessine (taille 2,5 par défaut ou choisie, une ou deux lignes ; à son point, écarté sur l\'état des lieux, à sa place propre sur l\'avant-projet, auto et masqué compris ; plan droit et tourné ; au statut « Projet » ou « À supprimer » d\'un fichier importé, il est dessiné sur les deux plans) ; un texte vide ne compte pas ; jamais son propre obstacle', () => {
    const ko = [], T = [tx('X1', 2, 5, 'Garage'), tx('X2', 8, 2, 'Jardin fictif\nsur deux lignes', {taille: 3.5, decal: {dx: 1, dy: -.5, E: 200}}), tx('X3', 5, 6, 'Cour', {taille: 2.5}),
      tx('X4', 3, 1, 'Cave', {decal: {dx: .5, dy: .5, E: 100}}), tx('X5', 9, 6, 'Allée', {decal: {dx: -.5, dy: .4, E: 100}}),
      tx('X6', 1, 8, 'Haie', {p: {st: 'projet'}}), tx('X7', 10, 3, 'Mur', {p: {st: 'supprimer'}}), tx('X8', 6, 4, ''), {id: 'X9', k: 'tx', x: 6, y: 3}];
    [0, .4].forEach(rot => [undefined, 'edl', 'avp'].forEach(mode => {
      const d = croquisT([['R1', 'regard', 0, 0], ['R2', 'regard', 12, 8]], copie(T)), nom = (mode || 'sans mode') + ', rot ' + rot; d.rot = rot;
      d.el.forEach(e => { if (e.k === 'pt') e.lab = {off: true}; });
      d.plans = {avp: {lab: {X3: {dx: -1, dy: 1, E: 100, main: true}, X4: {auto: true}, X5: {off: true}}}};
      const rel = releve(d, mode || 'edl'), an = V.analyser(d, mode || 'edl'), I = V.indexDoc(d), obs = s => V.obstaclesPlan(d, an, 100, I, s, mode).boites;
      const att = T.slice(0, 7).map(t => { const m = mqT(rel, 'tx', t.id), P = V.versPlan(t.x, t.y, rot), x = P.x + (m.cx - m.A.x) * Mt, y = P.y + (m.A.y - m.cy) * Mt;
        return {id: t.id, b: [x - m.w * Mt / 2, y - m.h * Mt / 2, x + m.w * Mt / 2, y + m.h * Mt / 2]}; });
      const B = obs(null), dans = (L, b) => L.some(q => pres(q, b)), manque = att.filter(a => !dans(B, a.b)).map(a => a.id);
      if (B.length !== 2 + 7 || manque.length) ko.push(nom + ' : ' + B.length + ' boîtes au lieu de 9' + (manque.length ? ', sans ' + manque.join(' ') : ''));
      att.forEach(a => { const L = obs(a.id); if (L.length !== 8 || dans(L, a.b)) ko.push(nom + ' : ' + a.id + ' est son propre obstacle, ou un autre manque'); });
    }));
    return [!ko.length, ko.slice(0, 4).join(' ; ')];
  });

  ctrl('(t) b : étiquette « Siphon de garage » posée d\'office à côté du texte « Garage » : au-dessus, à droite, sans chevauchement, à la même place sur les deux plans, au DXF et à l\'écran ; « Replacer » de l\'aperçu écrit cette place', () => {
    const ko = [], d = croquisT(SIPHON, [tx('X', 0, 0, 'Garage', {taille: 2.5})]);
    ['edl', 'avp'].forEach(mode => { const rel = releve(d, mode), p = auPlan(rel, 'etiq', 'S'), n = V.chevauchementsPlan(rel).paires.length;
      if (!pres(p, HAUT) || n) ko.push('plan ' + mode + ' : ' + court(p) + ', ' + n + ' chevauchement(s)');
      const r = copie(d); V.replacerEtiquettes(r, mode, ['S']); const L = V.labPlan(r, r.el.find(e => e.id === 'S'), mode) || {}; if (!pres([L.dx, L.dy], HAUT)) ko.push('« Replacer », ' + mode + ' : ' + court(L)); });
    const x = auDxf(d, 'S', 'Siphon de garage'), z = aLecran(d, 'etiq', 'S');
    if (!pres(x, HAUT, 1e-4)) ko.push('DXF : ' + court(x)); if (!pres(z, HAUT, 1e-6)) ko.push('écran : ' + court(z));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(t) c : texte écarté sur un seul plan : l\'étiquette posée d\'office l\'évite là où ce plan le dessine, et là seulement (écarté sur l\'avant-projet ; écarté sur l\'état des lieux, que suivent le DXF et l\'écran)', () => {
    const ko = [], voit = (d, mode, att, quoi) => { const rel = releve(d, mode), p = auPlan(rel, 'etiq', 'S'), n = V.chevauchementsPlan(rel).paires.length; if (!pres(p, att) || n) ko.push(quoi + ', ' + mode + ' : ' + court(p) + ', ' + n + ' chevauchement(s)'); };
    const a = croquisT(SIPHON, [tx('X', 0, 0, 'Garage', {taille: 2.5})]); a.plans = {avp: {lab: {X: {dx: 0, dy: 4, E: 100, main: true}}}};
    voit(a, 'edl', HAUT, 'écarté sur l\'avant-projet'); voit(a, 'avp', DROITE, 'écarté sur l\'avant-projet');
    const b = croquisT(SIPHON, [tx('X', 0, 4, 'Garage', {taille: 2.5, decal: {dx: 0, dy: -4, E: 100, main: true}})]); b.plans = {avp: {lab: {X: {auto: true}}}};
    voit(b, 'edl', HAUT, 'écarté sur l\'état des lieux'); voit(b, 'avp', DROITE, 'écarté sur l\'état des lieux');
    [[a, 'a'], [b, 'b']].forEach(([d, n]) => { const x = auDxf(d, 'S', 'Siphon de garage'), z = aLecran(d, 'etiq', 'S'); if (!pres(x, HAUT, 1e-4) || !pres(z, HAUT, 1e-6)) ko.push(n + ' : DXF ' + court(x) + ', écran ' + court(z)); });
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(t) d : bulle posée d\'office : elle évite un texte libre écrit à sa place d\'office (à gauche du regard) et passe à droite, sans chevauchement, sur les deux plans, au DXF et à l\'écran', () => {
    const ko = [], att = [.4115, 0], d = croquisT([['R', 'regard', 0, 0, {etiq: 'R'}], ['Q', 'regard', 6, 6, {etiq: 'Q'}]], [tx('X', -.5, 0, 'Cour', {taille: 2.5})]);
    d.anomManu = [manu('R')]; lab(d, 'R', {off: true});
    ['edl', 'avp'].forEach(mode => { const rel = releve(d, mode), p = auPlan(rel, 'bulle', 'm1'), n = V.chevauchementsPlan(rel).paires.length; if (!pres(p, att) || n) ko.push('plan ' + mode + ' : ' + court(p) + ', ' + n + ' chevauchement(s)'); });
    const x = auDxf(d, 'R'), z = aLecran(d, 'bulle', 'm1', 'R');
    if (!pres(x, att, 1e-4)) ko.push('DXF : ' + court(x)); if (!pres(z, att, 1e-6)) ko.push('écran : ' + court(z));
    return [!ko.length, ko.join(' ; ')];
  });

  ctrl('(t) e : garde (passe aussi avant m243) : un texte vide ne change rien au plan ; le texte reste où l\'opérateur l\'a mis, et l\'étiquette placée à la main sur lui aussi', () => {
    const ko = [], O = [['S', 'siphon_garage', -1.6, 0], ['R', 'regard', 6, 6, {etiq: 'R'}]], pages = d => ['edl', 'avp'].map(m => JSON.stringify(releve(d, m).pages));
    const nu = croquisT(O, []), vide = croquisT(O, [tx('X', 0, 0, '', {taille: 2.5})]);
    if (!egal(pages(nu), pages(vide))) ko.push('un texte vide change le plan');
    const d = croquisT(O, [tx('X', 0, 0, 'Garage', {taille: 2.5})]); lab(d, 'S', {dx: 1.6, dy: 0, E: 100, main: true});
    ['edl', 'avp'].forEach(m => { const rel = releve(d, m), s = auPlan(rel, 'etiq', 'S'), t = auPlan(rel, 'tx', 'X'); if (!pres(s, [1.6, 0]) || !pres(t, [0, 0])) ko.push(m + ' : étiquette ' + court(s) + ', texte ' + court(t)); });
    return [!ko.length, ko.join(' ; ')];
  });
}

(async () => {
  for (const c of controles){
    let r;
    try { r = await c.fn(); } catch (e){ r = [false, 'exception : ' + e.message + ' ' + ((e.stack || '').split('\n')[1] || '').trim()]; }
    R.ok(r[0], c.nom + (r[1] ? ' — ' + r[1] : ''));
  }
  R.fin();
})();
