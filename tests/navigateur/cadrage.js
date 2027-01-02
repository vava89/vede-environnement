// Plan centré sur la parcelle du dossier à l'ouverture du croquis (m182 ; souhait 14 de la v1.7.0), dans Chromium. Données fictives :
// étude et dossier de C.etudeEtDossier (« 12 rue Fictive », « 99000 Ville-Exemple »), référence cadastrale posée comme l'import la pose
// (o.refCad), fond fictif de VCroquis.demoDxf() et fonds écrits ici (deux ou cinq parcelles « 106 », voies « … FICTIVE »).
// n1 : dossier « AB 106 », première ouverture sur le fond fictif : repérage trouvé ; vue = vueRepere calculé dans la page, entre 8 et
//      60 px/m ; marque du 106 dans le canevas ; message exact ; cercle orange autour de la marque (pixels lus dans la page), effacé
//      après 3,5 s ; aucune erreur ;
// n2 : constat « AB 107 », dossier « AB 106 » : cadré sur la 107 ;
// n3 : un trait dessiné, la vue changée, fermé puis rouvert : la vue enregistrée, aucun repérage, aucun message ;
// n4 : « AB 999 » : vue d'ajusterVue (calculée dans la page), message exact ; panneau Fond : « Chercher sur le plan » vaut « 999 », sa
//      liste est celle d'une frappe ; après une frappe, le panneau rouvert a son champ vide ;
// n5 : dossier sans référence : vue d'ajusterVue, aucun message ;
// n6 : deux « 106 » dans deux contours : barre « Où est la parcelle AB 106 ? » (deux pastilles aux textes exacts, « Tout le plan »,
//      « Fermer »), aucun message ; la pastille 2 cadre (vueRepere) et passe à aria-pressed true ; « Tout le plan » : vue d'ajusterVue,
//      barre gardée ; « Fermer » : barre effacée ; rouvert, la barre revient, un autre outil l'efface, le retour à la main ne la rend pas ;
// n7 : cinq « 106 » : « La parcelle AB 106 figure à 5 endroits du plan : Fond > Chercher sur le plan » et « Fermer » ; « Chercher »
//      prérempli « 106 », avec la liste d'une frappe (cinq résultats) ;
// n8 : « Sans fond », puis le fond chargé par le panneau Fond : message « Fond chargé : … textes. Plan centré sur la parcelle AB 106 »,
//      vue cadrée (m185 : sur la partie du canevas que le panneau, resté ouvert, ne cache pas) ;
// n8 bis : « AB 999 », « Sans fond », puis le fond chargé par le panneau Fond, resté ouvert : message « Fond chargé : … textes.
//      Parcelle AB 999 introuvable sur ce plan : Fond > Chercher sur le plan », vue d'ajusterVue (m185 : tout le fond sur la partie
//      libre) ; « Chercher sur le plan » vaut « 999 » sans rouvrir le panneau, sa liste est celle d'une frappe ;
// n8 ter : cinq « 106 » chargés par le panneau Fond, resté ouvert : barre de renvoi, « Chercher » prérempli « 106 » (cinq résultats)
//      sans rouvrir le panneau ; puis le fond fictif, où la parcelle est trouvée : plan cadré (m185 : sur la partie libre), champ vidé,
//      barre effacée ;
// n9 : constat signé, dossier « AB 106 » : le message du repérage d'abord, l'avis « Constat signé… » ensuite, pas avant 4,25 s (4,3 s,
//      moins 50 ms de tolérance : les instants des messages sont relevés par un MutationObserver) ;
// n11 (m183) : panneau Fond, dossier « AB 106 » : ligne « Dossier : 12 rue Fictive · AB 106 », puce « Aller au dossier », ligne grise
//      « Textes reconnus » (nombres comptés dans la page), dans l'ordre nom du fond, Dossier, puce, Textes reconnus, Afficher, Retirer,
//      Chercher ; sans référence : ni ligne ni puce, « Textes reconnus » gardé ; « voir plan » : « (référence non reconnue) », sans puce ;
// n12 (m183) : « Aller au dossier » sur un croquis commencé : parcelle trouvée (regard à 200 m) : vue de vueRepere (m185 : sur la
//      partie libre), cercle, message, panneau gardé, croquis inchangé, vue enregistrée ; « AB 999 » après une frappe : message, vue
//      inchangée, « Chercher » vaut « 999 » ; deux « 106 », barre fermée : la barre revient, tout le fond (m185 : sur la partie libre),
//      sans message ; pastille 1 puis « Tout le plan » : tout le fond, pas l'emprise du croquis ;
// n13 (m183) : bouton Ajuster : croquis vide cadré sur le dossier : tout le plan, sans message ; de nouveau : le dossier (vueRepere,
//      cercle, message) ; depuis la vue du dossier, après un glissé (échelle gardée) ou un zoom avant (centre gardé) : d'abord le
//      dossier, avec le message ; puis tout le plan ; après un zoom avant, le dossier ; croquis commencé : la vue d'ed.ajusterVue(),
//      sans message ;
// n14 (m183) : « Chercher sur le plan », fond décalé : « AB 0104 » : une pastille « 104 parcelle » au point du texte, qui centre le
//      plan sur lui (m185 : au centre de la partie libre, 45 px/m au-dessous de 30) ; « AB 104, 105 » : « 104 » puis « 105 » ; « 12 rue
//      Fictive » : « Aucun texte trouvé. » ; « 106 », « rue », « e » : les pastilles du filtre d'avant m183, calculé dans la page ;
// n15 (m183) : fond rechargé par le panneau Fond dans un croquis commencé : « Chercher » prérempli « 999 » vidé, barre « Où est la
//      parcelle AB 106 ? » effacée, aucun message de repérage (m184 : le plan, déjà dans l'étude, joint l'avis « Ce plan est déjà dans
//      l'étude : il est réutilisé. » au message du fond chargé ; il venait seul, 5,2 s plus tard) ;
// n16 (m183) : cinq « 106 », aucune voie : « Textes reconnus : 5 n° de parcelle, 0 n° de voirie, 0 nom de voie », en gris ; barre de
//      renvoi : « Retirer » puis « Annuler » : fond et barre gardés ; « Retirer » confirmé : fond retiré, barre effacée, « Chercher »
//      plus prérempli ; puis un fond à une parcelle, un n° de voirie et une voie, chargé par le panneau Fond : « Textes reconnus : 1 n°
//      de parcelle, 1 n° de voirie, 1 nom de voie », ligne « Dossier » gardée.
// n17 (m184) : choix du fond d'un croquis neuf : dossier sans référence, fonds de l'étude par date, sans mention ; « AB 106 » : le fond
//      qui la contient (le plus ancien) en tête, « · contient la parcelle AB 106 » en vert (couleur calculée de var(--ok)) et en gras ;
//      un fond où la 106 est à deux endroits, en deuxième, « · parcelle AB 106 à plusieurs endroits » en gris ; le fond en tête choisi
//      ouvre le croquis sur lui ;
// n18 (m184) : croquis commencé « Sans fond » (deux regards), calé par le fond chargé dans le panneau Fond : « AB 106 », croquis
//      tourné : centre du cadre de la parcelle + décalage du fond = centre du dessin (à 1e-6 m), message « … Le croquis n'était pas
//      calé : il est posé sur la parcelle AB 106. » ; « AB 999 », deux « 106 » : centre du plan, « … posé au centre du plan. » ;
//      « AB 106, AB 999 » : la 106 seule, « … posé sur la parcelle AB 106. » ; « AB 104, AB 105 » : centre de la boîte des deux
//      cadres, « … posé sur les parcelles AB 104 et AB 105. » ; une 106 sans contour fermé : sa marque ; la démonstration chargée en
//      réseaux : centre du plan, jamais la parcelle ; le message encore affiché après 5,4 s (il était remplacé aussitôt par « Fond
//      chargé… » ou « Réseaux chargés… ») ; croquis déjà calé : origine gardée, le message du fond seul, éteint à 5,4 s (5 s : rien
//      de joint) ;
// n19 (m184) : avis de l'hôte joints au message du fond chargé, encore affiché après 5,4 s : dossier n° 2 (un seul fond dans l'étude,
//      avec sa mention), la démonstration déjà dans l'étude chargée dans son croquis vide : « … Ce plan est déjà dans l'étude : il est
//      réutilisé. Plan centré sur la parcelle AB 106 », aucun autre message ; réseaux en degrés : « Réseaux chargés : … Réseaux
//      convertis : WGS84 vers CC49 » ; croquis commencé, plan à plus de 10 000 km, déjà dans l'étude : le refus reste, jamais « déjà
//      dans l'étude » ; croquis commencé « Sans fond », la démonstration déjà dans l'étude : l'avis, puis le message du calage,
//      « … Ce plan est déjà dans l'étude : il est réutilisé. Le croquis n'était pas calé : il est posé sur la parcelle AB 106. »,
//      posé sur la parcelle (à 1e-6 m).
// n20 à n22 (m185) : panneau ouvert, les cadrages se font sur la partie du canevas qu'il ne cache pas (« partie libre », lue ici sur
//      les rectangles du canevas et du panneau) : même échelle qu'avant, calculée à la taille de cette partie, centre de la cible au
//      centre de cette partie (à 1e-6 px) ; panneau fermé : exactement comme avant ;
// n20 (m185) : paysage 1280 × 800, panneau Fond ouvert à droite, sous la barre du haut (la bande au-dessus de lui, trop basse, ne
//      compte pas), croquis vide droit, puis tourné d'un demi-radian : sans fond, Ajuster : le point (0, 0) au centre de la partie à
//      gauche du panneau, 20 px/m, sans message ; fond chargé par le panneau : la parcelle au centre de cette partie, échelle de
//      vueRepere à sa taille, marque et coins du cadre à 40 px au moins de ses bords ; après un glissé, « Aller au dossier » : la même
//      vue, message exact ; Ajuster : tout le fond (Vue.ajuster à la taille de la partie), puis le dossier, avec le message ; panneau
//      refermé, Ajuster : tout le fond, puis le dossier, exactement (===) comme avant m185 ; deux regards dessinés, panneau rouvert,
//      Ajuster : le centre du dessin au centre de la partie, échelle d'Ajuster ((largeur − 160), (hauteur − 160)) à sa taille ;
// n21 (m185) : portrait 820 × 1180, panneau Fond ouvert en bas : « Aller au dossier » : la parcelle au centre de la partie au-dessus
//      du panneau, marque et coins du cadre au-dessus de lui ; après un glissé, Ajuster : le dossier, puis tout le fond ; pastille
//      « AB 0104 » de « Chercher sur le plan » : le texte au centre, 45 px/m, puis, après un zoom avant, l'échelle gardée ; deux
//      « 106 » : la pastille 2 de « Où est … ? » cadre ce candidat (vueRepere à la taille de la partie), son cadre au-dessus du
//      panneau ; « Tout le plan » : tout le fond sur la partie libre, barre gardée ;
// n22 (m185) : par le parcours de l'application, croquis fermé panneau Fond ouvert, puis rouvert (l'éditeur est gardé : l'ancien
//      panneau est encore affiché pendant le cadrage d'ouverture) : vue de vueRepere sur tout le canevas (comme n1), panneau fermé.
// n23 (m185, C1 de sa relecture) : petit écran couché (667 × 375, puis 760 × 540), croquis sans fond, deux regards : panneau fermé,
//      Ajuster : la vue d'avant m185, exactement (===) ; fiche d'un regard ouverte en bas par un toucher (partie libre de 165 px, puis de
//      237,6 px de haut), puis un toucher sur le bouton Ajuster : marge d'Ajuster ramenée à la moitié de la partie dans le sens où elle a
//      moins de 320 px, centre du dessin au centre de la partie (à 1e-6 px), sa boîte (marge de 4 m comprise) en occupe au moins la
//      moitié, les deux regards dedans, à 40 px au moins de ses bords, sans message.
// n24 à n27 (m209) : repli sur l'adresse du dossier quand la parcelle manque (C.ouvrirCroquis avec o.repli : rien défait) ;
// n24 : sans référence, « 12 rue Fictive », première ouverture : vue de la parcelle AB 106 (vueRepere calculé dans la page), marque du
//      12 dans le canevas, message exact « Plan centré sur le 12 rue Fictive » (4 s), cercle orange, « Chercher » vide ; Ajuster : tout
//      le plan, sans message, puis de nouveau l'adresse ;
// n25 : « AB 999 », « AB 998, AB 999 », « x » : vue de la 106, message de l'adresse suivi de ce qui manque (6 s), « Chercher » vide,
//      ligne « Dossier » et puce ; « AB 101 » : la parcelle l'emporte (témoin) ;
// n26 : « 99 rue Fictive », sans référence : vue d'ajusterVue, « 99 rue Fictive introuvable sur ce plan : Fond > Chercher sur le plan »,
//      « Chercher » vaut « 99 » ; « 12 allée des Essais », « 12 avenue Inconnue », « 12 » : doute, barre « Où est le … ? » à une pastille
//      « 1 · près de RUE FICTIVE », qui cadre la 106 ; « Machin 2 - 12 rue Fictive » (lecture douteuse, reprise du 18 déc.) : doute,
//      pastilles « n° 2 » et « n° 12 » près de RUE FICTIVE, aucune choisie, celle du 12 cadre la 106 ; le même sur le fond SEUL2 (seconde
//      reprise du 18 déc.), où seul le 2 figure : doute, une pastille « 1 · n° 2 » ; cinq « 12 » sans voie : barre
//      de renvoi, « Chercher » prérempli « 12 » ; fond sans n° de voirie (DOUTE) : ni repli, ni ligne « Dossier », ni puce (témoin) ;
// n27 : « Sans fond », sans référence, la démonstration chargée par le panneau Fond : « Fond chargé : … textes. Plan centré sur le 12
//      rue Fictive », la 106 cadrée sur la partie libre ; ligne « Dossier : 12 rue Fictive », puce « Aller au dossier » qui y revient.
// n28 : dossier sans référence ouvert par C.ouvrirCroquis sans o.repli (tests d'avant) : aucun dessin du canevas dans les 4 s qui
//      suivent, la minuterie du cercle du repli (3 s) annulée (elle redessinait le plan après coup : equipements c8 comptait deux
//      dessins dans sa fenêtre de 300 ms).
// m209, tests d'avant : C.ouvrirCroquis défait le repli (sauf o.repli) ; n4, n8 bis, n12 et n15 (« AB 999 ») prennent l'adresse
// « 99 rue Fictive », n5 et n11 sans référence « rue Fictive » (o.repli), n11 « voir plan » le fond DOUTE ; attendus inchangés.
// n29 (m213) : 1280 × 800 et 820 × 1180, panneau Fond ouvert (à droite ; en bas), parcelle cadrée par « Aller au dossier », puis
//      « + + + » ou « + + − − − » : le point visé reste au centre de la partie libre, échelle × 1,5 ou ÷ 1,5 ; la molette garde le
//      point sous le pointeur ; panneau refermé, « + » puis « − » gardent le centre du canevas (===), comme avant.
// n30 (m213) : mêmes tailles, « Voir » de Contrôles sur un WC sans méthode : le WC au centre de la partie libre, 40 px/m ; un regard
//      amené sous la fiche et choisi : rendreVisible le ramène à 70 px du bord de la fiche, l'autre coordonnée gardée.
// n31 (m213) : 667 × 350, panneau en bas, moins de 160 px au-dessus (pas de partie libre) : « + » garde le centre du canevas ;
//      « Voir » met le WC au milieu du canevas en largeur, à 70 px au-dessus de la fiche, comme avant.
// n32 (reprise de m213, D5 ; dans la suite de n30) : le regard choisi, à 70 px du bord de sa fiche : « + » le garde à 70 px du bord
//      (rendreVisible après le zoom), l'autre coordonnée écartée du centre × 1,5 ; « − » : rien ne glisse ; ramené sous la fiche, « + »
//      garde le centre de la partie libre sans aller le chercher.
// n33 (m214) : mêmes tailles, panneau ouvert, le plan tourne autour du centre de la partie libre : fiche du WC ouverte (« Voir »), « ↺ » :
//      le WC reste au centre (à 1e-3 px) ; le regard choisi à 70 px du bord de sa fiche, que « ↺ » pousserait sous elle : ramené à 70 px
//      du bord (D5 de m213), l'autre coordonnée tournée ; ramené sous la fiche, « Nord » ne va pas le chercher ; Réglages ouverts, « ↻ »
//      puis « Nord en haut » : le point au centre y reste ; « ↺ » puis Annuler : la vue d'avant, Rétablir : celle d'après ; panneau
//      fermé, « ↻ » puis Annuler : centre du canevas gardé, exactement (===), comme avant.
// n34 (reprise de m214) : mêmes tailles, fiche du regard ouverte ; Annuler la ferme, le pas suivant rend tout de même la vue exacte de
//      son pas (vue gardée dans l'historique) : « ↺ », Annuler, Rétablir ; « ↺ » deux fois, Annuler deux fois ; le regard poussé sous sa
//      fiche par « ↺ » (glissé de D5), Annuler : la vue d'avant ; la vue déplacée après « ↺ », Annuler tourne autour du centre de la
//      partie libre.
// n35 (m253, D3) : démonstration en mètres, sans unité, puis annoncée en millimètres, et démonstration vraiment en millimètres : même vue
//      sur la parcelle ; réseaux de même ; panneau Fond : « unités de l'en-tête ignorées : plan (réseaux) en mètres ».
// n36 (m253, D4) : réseaux sur le plan, à 1,9 km, à 2,4 km, à 200 km, en kilomètres sans unité : avis au-delà de 2 km, avec la distance,
//      réseaux gardés ; réseaux en degrés ou en Lambert 93 chargés avant le plan : « Ce plan est en CC49, les réseaux chargés en
//      degrés… », puis la suite conseillée (retirer, charger, recharger) ; réseaux d'une autre commune, puis le plan.
// n37 (m253, D7) : plan coupé aux neuf dixièmes, au choix du fond d'un croquis neuf (message devant l'éditeur) et par le panneau Fond,
//      réseaux coupés : « Fichier incomplet : des traits peuvent manquer. » ; plus rien quand le fichier entier remplace l'autre.
// n38 (m253, D9) : un plan d'une autre commune, en millimètres (annoncés ou non) ou en Lambert 93, puis le bon : croquis vide, comme si le
//      bon était le premier (origine, unité, vue) ; croquis commencé, comme avant ; DXF superposable au plan ; croquis vidé, puis Annuler ;
//      croquis vide, un tuyau ou un alignement commencé : le point déjà touché reste à sa place dans la rue, le tuyau a sa longueur.
// n39 (m253, D12) : plan gardé par une version d'avant : le même fichier est repris s'il se relit pareil (étude restaurée de sa sauvegarde
//      comprise), relu et enregistré à part sinon ; un croquis commencé sur un plan lu à une autre échelle le garde, et le message le dit ;
//      « Fonds de l'étude » ne propose que le plan relu, puis l'ancien, une fois libre, « mal lu par une version d'avant », à retirer.
// n10 : aucune erreur dans la console, toutes sections comprises (n11 à n39 passent avant n10).
// Sur a3b9c90 (avant m182) : 6/27 (seules les gardes passent : l'« aucune erreur » de n1, n3, le champ vide de n4, n5, l'« aucun
// message » de n6 et n10) ; après m182 : 27/27.
// Sur 52dfdf1 (avant m183) : 32/52 ; échouent n11 (4 sur 4), n12 (5 sur 5), n13 (3 sur 5 : Ajuster de nouveau ; le geste depuis le
// dossier ; après un zoom), n14 (3 sur 5 : « AB 0104 », son clic, « AB 104, 105 »), n15 (2 sur 2), n16 (3 sur 4 : « Textes reconnus »
// de cinq « 106 » ; « Retirer » confirmé ; « Textes reconnus » du fond à une voie) ; les gardes passent ; après : 52/52.
// Sur 65962a6 (avant m184) : 56/78 ; échouent n15 (2 sur 2 : l'avis n'est pas joint), n17 (3 sur 4 : ordre et mentions, fond ouvert ;
// l'ordre par date sans référence passe), n18 (11 sur 16 : les sept messages, remplacés par « Fond chargé… » ou « Réseaux chargés… »
// puis éteints à 5 s ; les quatre positions sur une parcelle ; passent les deux « centre du plan », celui des réseaux et les deux
// contrôles du croquis déjà calé), n19 (6 sur 6 : mention ; avis venus seuls 5,2 s plus tard, après le refus compris ; croquis commencé
// sans fond : l'avis seul à la fin, croquis posé au centre du plan) ; après : 78/78.
// Sur c94c2e1 (avant m185) : 76/99 ; échouent n8 (1 sur 1), n8 bis (1 sur 2 : la vue), n8 ter (1 sur 2 : la vue du fond fictif), n12
// (3 sur 5 : « Aller au dossier » ; sa vue enregistrée ; deux « 106 »), n14 (1 sur 5 : la pastille, au centre du canevas), n20 (10 sur
// 12 : passent les deux contrôles panneau refermé), n21 (4 sur 4), n23 (2 sur 4 : passent les deux contrôles panneau fermé) ; n22 passe
// (il échoue sur une version qui ne regarde que le panneau affiché, sans S.panneau) ; avant la correction de C1 (marge de 160 px gardée
// dans la partie libre) : 97/99, échouent les deux contrôles de n23 panneau ouvert (le dessin réduit à un point) ; après : 99/99.
// Sur c08d4a0 (avant m209) : 101/114 ; échouent n24 (3 sur 3), n25 (3 sur 4 : passe « AB 101 »), n26 (5 sur 6 : passe le fond sans
// n° de voirie) et n27 (2 sur 2) ; les tests d'avant, adaptés, passent ; après : 114/114. Reprise du 18 déc. (complément avant
// l'adresse, lecture douteuse) : sur c08d4a0, 101/115 (14 contrôles de n24 à n27) ; avant la reprise, le cas « Machin 2 - 12 » de n26
// échoue (trouvé sur le 2, sans barre ; essai par --app sur une copie partielle, où n1 et n10 relèvent aussi des 404) ; après : 115/115.
// Seconde reprise du 18 déc. : sur c08d4a0, 101/116 (15 contrôles de n24 à n27) ; avant elle (copie complète), 115/116, seul le cas
// SEUL2 de n26 échoue (pastille « 1 », sans « n° 2 ») ; après : 116/116.
// Batterie de la relecture de la seconde reprise : equipements c8 échoue (deux dessins dans sa fenêtre de 300 ms : la minuterie du
// cercle du repli, laissée par sansRepli) ; n28 ajouté : avant sa correction (copie complète), 116/117, seul n28 échoue (un dessin à
// 2,6 s) ; après : 117/117 (sur c08d4a0, la même sonde ne relève aucun dessin).
// Sur 0973d5a (avant m213) : 125/129 ; échouent n29 (2 sur 6 : les deux suites de « + » et « − » panneau ouvert ; la cible sort du
// plan au 3e « + » en 1280 × 800, au 2e en 820 × 1180) et n30 (2 sur 4 : « Voir », le WC au centre du canevas) ; passent la molette,
// le panneau refermé, rendreVisible et n31 ; après : 129/129.
// Reprise de m213 (n32) : sur le premier jet, 133/135 ; échoue le « + » de n32 aux deux tailles (le regard choisi passe sous sa fiche :
// x = 982,5 > 870 en 1280 × 800, y = 695 > 640 en 820 × 1180) ; après : 135/135.
// Sur 9106af4 (avant m214) : 139/147 ; échouent quatre contrôles de n33 à chaque taille (« ↺ » fiche ouverte, le regard choisi,
// « Nord », Réglages : le point au centre de la partie libre s'écarte de 53,5 px en 1280 × 800, de 70,5 px en 820 × 1180) ; passent
// « ↺ » puis Annuler et le panneau fermé. n33 seul : 11/13 sans la retouche de restaurer (« ↺ » puis Annuler, aux deux tailles), 11/13
// sans le glissé de D5 (le regard passe sous sa fiche : x = 880,7 > 870, y = 657 > 640) ; après : 147/147.
// Reprise de m214 (n34) : n34 seul, sur le premier jet, 3/9 ; échouent à chaque taille « ↺ », Annuler, Rétablir et « ↺ » deux fois,
// Annuler deux fois (53,5 px d'écart en 1280 × 800, 70,5 px en 820 × 1180), le glissé de D5 puis Annuler (80,7 px, 87 px) ; sur
// 9106af4, 7/9 (la vue déplacée, aux deux tailles) ; après : 155/155.
// Avant m253 : 172/195 ; échouent n35 (2 sur 5 : l'unité de l'en-tête crue, plan et réseaux), n36 (6 sur 10 : aucun avis ; plan chargé loin
// des réseaux en degrés ; réseaux relus à côté de leur place), n37 (4 sur 5), n38 (4 sur 11 : les quatre croquis vides) et n39 (7 sur 9) ;
// passent les témoins, dont n19, dont le croquis est commencé depuis (vide, il prend le plan lointain), et les deux saisies en cours de
// n38 ; première version de m253, avant sa reprise : 188/195 (ces deux saisies, et cinq de n39) ; après : 195/195.
// Ni capture ni image : les pixels se lisent dans la page.
// usage : node tests/navigateur/cadrage.js [-v] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('cadrage');
const J = x => JSON.stringify(x);
const erreursToutes = [];
/* signature du technicien fictive : une image vide d'un pixel (comme tests/navigateur/apercu.js) */
const SIG_FICTIVE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

/* ---------- fonds écrits ici : DXF R12, coordonnées en mètres depuis l'origine fictive de la démonstration ---------- */
const ORIG = {x: 1700000, y: 8200000};
const f3 = v => v.toFixed(3);
function groupes(L){ return (c, v) => L.push(('   ' + c).slice(-3), String(v)); }
function parc(x0, y0, x1, y1){
  const L = [], g = groupes(L);
  g(0, 'POLYLINE'); g(8, 'PARCELLE'); g(66, 1); g(10, '0.0'); g(20, '0.0'); g(30, '0.0'); g(70, 1);
  [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(([x, y]) => { g(0, 'VERTEX'); g(8, 'PARCELLE'); g(10, f3(ORIG.x + x)); g(20, f3(ORIG.y + y)); g(30, '0.0'); });
  g(0, 'SEQEND'); g(8, 'PARCELLE');
  return L.join('\r\n') + '\r\n';
}
function texte(lay, s, x, y, h, centre){
  const L = [], g = groupes(L);
  g(0, 'TEXT'); g(8, lay); g(10, f3(ORIG.x + x)); g(20, f3(ORIG.y + y)); g(30, '0.0'); g(40, f3(h)); g(1, s);
  if (centre){ g(72, 1); g(73, 2); g(11, f3(ORIG.x + x)); g(21, f3(ORIG.y + y)); g(31, '0.0'); }
  return L.join('\r\n') + '\r\n';
}
const dxf = ents => '  0\r\nSECTION\r\n  2\r\nENTITIES\r\n' + ents.join('') + '  0\r\nENDSEC\r\n  0\r\nEOF\r\n';
/* deux « 106 », au nord et au sud (400 m) ; une voie près de chacun */
const DOUTE = dxf([parc(0, 0, 20, 30), texte('PARCELLETEX', '106', 8, 15, 2), parc(0, 400, 20, 430), texte('PARCELLETEX', '106', 8, 415, 2),
  texte('VOIETEX', 'RUE DU SUD FICTIVE', 10, -10, 2, true), texte('VOIETEX', 'RUE DU NORD FICTIVE', 10, 440, 2, true)]);
/* une parcelle « 106 », un n° de voirie et une voie (n16 : « 1 nom de voie ») */
const UNE = dxf([parc(0, 0, 20, 30), texte('PARCELLETEX', '106', 8, 15, 2), texte('NUMVOIE', '12', 5, -5, 2), texte('VOIETEX', 'RUE FICTIVE', 10, -10, 2, true)]);
/* cinq « 106 » */
const CINQ = dxf([[100, 400], [0, 400], [0, 200], [50, 0], [0, 100]].map(([x, y]) => parc(x, y, x + 20, y + 30) + texte('PARCELLETEX', '106', x + 8, y + 15, 2)));

/* ---------- outils ---------- */
/* journal des messages de l'éditeur (.vc-toast) : texte et instant (performance.now) de chacun, relevés dès que l'éditeur est dans la
   page ; posé avant l'ouverture du croquis */
async function journal(p){
  await p.evaluate(() => {
    if (window.__msgs) return;
    window.__msgs = [];
    new MutationObserver(recs => {
      const t = performance.now();
      recs.forEach(r => { if (r.type === 'childList' && r.target.classList && r.target.classList.contains('vc-toast')) r.addedNodes.forEach(n => { if (n.nodeType === 3 && n.data) window.__msgs.push({t, msg: n.data}); }); });
    }).observe(document.documentElement, {childList: true, subtree: true});
  });
}
const msgs = p => p.evaluate(() => (window.__msgs || []).slice());
const viderMsgs = p => p.evaluate(() => { if (window.__msgs) window.__msgs.length = 0; });
/* croquis neuf du dossier, sur un fond DXF donné (texte) */
async function ouvrirSur(p, texteDxf){
  await p.click('[data-act="vc-ouvrir"]');
  await p.waitForSelector('#modal-root input[data-m="dxf"]', {state: 'attached', timeout: 8000});
  await p.setInputFiles('#modal-root input[data-m="dxf"]', {name: 'plan-fictif.dxf', mimeType: 'application/octet-stream', buffer: Buffer.from(texteDxf, 'utf8')});
  await p.waitForSelector('#modal-root .vc', {timeout: 10000});
  await C.pause(p, 500);
}
/* clic sur un élément s'il existe (sur une version sans lui, rien) */
async function clic(p, sel, ms){ const e = await p.$(sel); if (!e) return false; await e.click(); await C.pause(p, ms == null ? 300 : ms); return true; }
/* état du repérage et vue ; vues attendues calculées dans la page : base (celle d'ajusterVue sur le fond, croquis vide) et, pour une
   référence ref, celle de vueRepere sur le repérage de ref, avec ses marques à l'écran */
const etat = (p, ref) => p.evaluate(ref => {
  const S = window.__vcEd.etat, VC = window.VCroquis, v = S.vue;
  const o = {rep: S.reperage === undefined ? 'absent' : S.reperage, repere: !!S.repere, ouEst: !!S.ouEst, vue: {cx: v.cx, cy: v.cy, s: v.s}, w: v.w, h: v.h};
  const off = VC.decalageFond(S.fond, S.doc) || {x: 0, y: 0};
  if (S.fond){ const a = new VC.Vue(v.w, v.h), d = S.fond.bboxDense; a.rot = v.rot; a.ajuster([d[0] + off.x, d[1] + off.y, d[2] + off.x, d[3] + off.y], 40); o.base = {cx: a.cx, cy: a.cy, s: a.s}; }
  if (ref != null){
    try {
      const r = VC.reperer(S.fond, {refCad: ref}, off); o.etatRef = r.etat;
      if (r.etat === 'trouve'){ o.attendue = VC.vueRepere(r, v.w, v.h, v.rot); o.ecran = r.marques.map(m => v.ecran(m.x, m.y)); }
    } catch (e){ o.err = String(e && e.message || e); }
  }
  return o;
}, ref);
const memeVue = (a, b) => !!a && !!b && Math.abs(a.cx - b.cx) <= 1e-6 && Math.abs(a.cy - b.cy) <= 1e-6 && Math.abs(a.s - b.s) <= 1e-9 * Math.max(1, b.s);
const dansCanevas = (q, e) => !!q && q.x >= 0 && q.x <= e.w && q.y >= 0 && q.y <= e.h;
/* vue et partie du canevas que le panneau ouvert ne cache pas (m185), lue ici sur le rectangle du panneau, sans zoneLibre : panneau à
   droite, la partie à sa gauche ; en bas, la partie au-dessus ; panneau fermé : zone null (tout le canevas). Pour chaque cible demandée,
   le point visé et l'échelle attendue, calculés dans la page aux dimensions de la zone (vueRepere, Vue.ajuster, formule d'ajusterVue),
   et ce point à l'écran par S.vue.ecran : ref (parcelle du dossier, avec ses marques et les coins de son cadre à l'écran), cand (candidat
   d'un doute de « AB 106 »), fond (tout le fond), dessin (emprise du croquis), pt (un point donné, échelle non calculée) */
const vueZone = (p, o) => p.evaluate(o => {
  const S = window.__vcEd.etat, VC = window.VCroquis, v = S.vue, pan = document.querySelector('.vc .vc-panneau'), cv = document.querySelector('.vc .vc-cv');
  const e = {vue: {cx: v.cx, cy: v.cy, s: v.s, rot: v.rot || 0}, w: v.w, h: v.h, panneau: S.panneau, cache: !pan || pan.hidden, zone: null, cote: null, rect: null};
  if (pan && !pan.hidden){
    const r = pan.getBoundingClientRect(), r0 = cv.getBoundingClientRect();
    e.rect = {x: r.left - r0.left, y: r.top - r0.top, w: r.width, h: r.height};
    if (r.width < r0.width * .9){ e.cote = 'droite'; e.zone = {x: 0, y: 0, w: e.rect.x, h: v.h}; }
    else { e.cote = 'bas'; e.zone = {x: 0, y: 0, w: v.w, h: e.rect.y}; }
  }
  const z = e.zone || {x: 0, y: 0, w: v.w, h: v.h}, off = VC.decalageFond(S.fond, S.doc) || {x: 0, y: 0};
  e.centre = {x: z.x + z.w / 2, y: z.y + z.h / 2};
  const vise = a => ({q: {x: a.cx, y: a.cy}, s: a.s, e: v.ecran(a.cx, a.cy)});
  const coins = c => [[c[0], c[1]], [c[2], c[1]], [c[0], c[3]], [c[2], c[3]]].map(([x, y]) => v.ecran(x, y));
  try {
    if (o.ref){
      const r = VC.reperer(S.fond, {refCad: o.ref}, off); e.etat = r.etat;
      if (r.etat === 'trouve'){ e.ref = vise(VC.vueRepere(r, z.w, z.h, v.rot)); e.marques = r.marques.map(m => v.ecran(m.x, m.y)); e.coins = r.cadre ? coins(r.cadre) : []; }
    }
    if (o.cand != null){
      const c = VC.reperer(S.fond, {refCad: 'AB 106'}, off).candidats[o.cand];
      e.cand = vise(VC.vueRepere({cadre: c.cadre, marques: [{x: c.x, y: c.y}]}, z.w, z.h, v.rot)); e.coinsCand = c.cadre ? coins(c.cadre) : [];
    }
    if (o.fond){ const d = S.fond.bboxDense, b = [d[0] + off.x, d[1] + off.y, d[2] + off.x, d[3] + off.y], a = new VC.Vue(z.w, z.h); a.rot = v.rot; a.ajuster(b, 40); e.fond = vise(a); }
    if (o.dessin){
      /* marge totale de 160 px dans chaque sens ; panneau ouvert, la moitié de la zone dans un sens où elle a moins de 320 px (C1 de la
         relecture de m185) ; hw et hh, demi-taille de la boîte du dessin (4 m de marge, 8 m au moins), rendues pour n23 */
      const b = VC.emprisePlan(S.doc), c = VC.depuisPlan((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, S.doc.rot || 0), hw = Math.max(8, (b[2] - b[0]) / 2 + 4), hh = Math.max(8, (b[3] - b[1]) / 2 + 4);
      const mw = e.zone ? Math.min(160, z.w / 2) : 160, mh = e.zone ? Math.min(160, z.h / 2) : 160;
      e.dessin = Object.assign(vise({cx: c.x, cy: c.y, s: Math.min(2000, Math.max(.02, Math.min((z.w - mw) / (2 * hw), (z.h - mh) / (2 * hh))))}), {hw, hh});
    }
    if (o.pt) e.pt = {q: o.pt, s: null, e: v.ecran(o.pt.x, o.pt.y)};
  } catch (x){ e.err = String(x && x.message || x); }
  return e;
}, o);
/* le point visé de la cible k au centre de la zone (à 1e-6 px) ; l'échelle attendue (à 1e-9 près, en relatif) ; les deux */
const auCentre = (e, k) => !!e[k] && Math.abs(e[k].e.x - e.centre.x) <= 1e-6 && Math.abs(e[k].e.y - e.centre.y) <= 1e-6;
const echelleAtt = (e, k) => !!e[k] && Math.abs(e.vue.s - e[k].s) <= 1e-9 * e[k].s;
const bienCadre = (e, k) => auCentre(e, k) && echelleAtt(e, k);
/* point de l'écran dans la zone, à 40 px au moins de ses bords (la marge d'Ajuster) */
const dansZone = (e, m) => !!e.zone && !!m && m.x >= e.zone.x + 40 && m.x <= e.zone.x + e.zone.w - 40 && m.y >= e.zone.y + 40 && m.y <= e.zone.y + e.zone.h - 40;
/* vues de la base sur tout le canevas, calculées dans la page : tout le fond (Vue.ajuster) et la parcelle du dossier (vueRepere) */
const vuesBase = p => p.evaluate(() => {
  const S = window.__vcEd.etat, VC = window.VCroquis, v = S.vue, off = VC.decalageFond(S.fond, S.doc) || {x: 0, y: 0}, d = S.fond.bboxDense, pan = document.querySelector('.vc .vc-panneau');
  const a = new VC.Vue(v.w, v.h); a.rot = v.rot; a.ajuster([d[0] + off.x, d[1] + off.y, d[2] + off.x, d[3] + off.y], 40);
  const r = VC.vueRepere(VC.reperer(S.fond, S.cible, off), v.w, v.h, v.rot);
  return {vue: {cx: v.cx, cy: v.cy, s: v.s, rot: v.rot || 0}, fond: {cx: a.cx, cy: a.cy, s: a.s}, dossier: {cx: r.cx, cy: r.cy, s: r.s}, panneau: S.panneau, cache: !pan || pan.hidden};
});
const exact = (a, b) => !!a && !!b && a.cx === b.cx && a.cy === b.cy && a.s === b.s;
/* points orange (#d4650a) sur le cercle de rayon 22 px autour du point q du canevas : 8 points lus dans la page */
const orange = (p, q) => p.evaluate(q => {
  const cv = document.querySelector('.vc .vc-cv'), d = window.__vcEd.etat.dpr || 1, c = cv.getContext('2d'); let n = 0;
  for (let k = 0; k < 8; k++){
    const a = k * Math.PI / 4, px = c.getImageData(Math.round((q.x + 22 * Math.cos(a)) * d), Math.round((q.y + 22 * Math.sin(a)) * d), 1, 1).data;
    if (Math.abs(px[0] - 212) < 40 && Math.abs(px[1] - 101) < 40 && px[2] < 70) n++;
  }
  return n;
}, q);
/* barre d'aide de l'éditeur */
const barre = p => p.evaluate(() => {
  const a = document.querySelector('.vc .vc-aide'); if (!a) return {visible: false, titre: '', texte: '', pastilles: [], tout: '', fermer: ''};
  const st = a.querySelector('span strong'), sp = a.querySelector('span'), btn = s => { const b = a.querySelector('[data-a="' + s + '"]'); return b ? b.textContent.trim() : ''; };
  return {visible: !a.hidden, titre: st ? st.textContent : '', texte: sp ? sp.textContent : '', tout: btn('ouEstTout'), fermer: btn('ouEstFermer'),
    pastilles: Array.from(a.querySelectorAll('[data-a="ouEst"]')).map(b => ({t: b.textContent.trim(), pressed: b.getAttribute('aria-pressed')}))};
});
/* champ « Chercher sur le plan » du panneau Fond et sa liste */
const champ = p => p.evaluate(() => { const i = document.querySelector('.vc [data-a="chercher"]'), r = document.querySelector('.vc .vc-res'); return {val: i ? i.value : null, html: r ? r.innerHTML : null}; });
async function frappe(p, s){ await p.fill('.vc [data-a="chercher"]', ''); await p.fill('.vc [data-a="chercher"]', s); await C.pause(p, 200); }
/* page du constat du dossier, et retour au dossier */
async function versConstat(p){
  await p.evaluate(() => { const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid); v.statut = 'visitee'; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
  await p.waitForSelector('input[data-cf="refCad"]'); await C.pause(p, 400);
}
async function versDossier(p){
  await p.evaluate(() => { const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid); location.hash = '#/e/' + v.etudeId + '/v/' + v.id; });
  await p.waitForSelector('[data-act="vc-ouvrir"]'); await C.pause(p, 300);
}

/* ---------- n1 et n3 ---------- */
async function premiereOuverture(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await C.ouvrirCroquis(p);
    const e = await etat(p, 'AB 106'), m = await msgs(p), q = e.ecran && e.ecran[0];
    R.ok(!!e.rep && e.rep.etat === 'trouve' && e.repere, 'n1 : dossier « AB 106 », première ouverture : repérage trouvé, repère affiché (' + J(e.rep) + ', repère ' + e.repere + ')');
    R.ok(memeVue(e.vue, e.attendue) && e.vue.s >= 8 && e.vue.s <= 60, 'n1 : vue = vueRepere calculé dans la page, entre 8 et 60 px/m (' + J(e.vue) + ' ; attendue ' + (e.attendue ? J(e.attendue) : e.err || 'aucune') + ')');
    R.ok(dansCanevas(q, e), 'n1 : la marque du 106 est dans le canevas (' + J(q) + ', canevas ' + e.w + ' × ' + e.h + ')');
    R.ok(m.length === 1 && m[0].msg === 'Plan centré sur la parcelle AB 106', 'n1 : message exact « Plan centré sur la parcelle AB 106 » (' + J(m.map(x => x.msg)) + ')');
    const o1 = q ? await orange(p, q) : 0;
    const reste = m.length ? 3500 - (await p.evaluate(() => performance.now()) - m[0].t) : 3500;
    if (reste > 0) await C.pause(p, reste);
    const e2 = await etat(p, null), o2 = q ? await orange(p, q) : 8;
    R.ok(o1 >= 6 && !e2.repere && o2 <= 2, 'n1 : cercle orange autour de la marque (' + o1 + ' points sur 8), effacé après 3,5 s (repère ' + e2.repere + ', ' + o2 + ' points)');
    R.ok(!A.erreurs.length, 'n1 : aucune erreur (' + A.erreurs.slice(0, 2).join(' | ') + ')');
    /* n3 : un trait, la vue changée (zoom arrière), fermé puis rouvert */
    await C.outil(p, {k: 'ln', id: 'tr', pal: 'tr'});
    await C.toucherCv(p, {x: e.w / 2 - 60, y: e.h / 2 + 40}, 600); await C.toucherCv(p, {x: e.w / 2 + 60, y: e.h / 2 + 40}, 600);
    await p.evaluate(() => window.__vcEd.terminerTrace()); await C.pause(p, 300);
    await C.outil(p, {k: 'main'});
    await p.click('.vc [data-a="zoomm"]'); await C.pause(p, 900);
    await C.fermerCroquis(p);
    const enr = await p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); const d = await T.DB.get('plans', T.S.route.vid); return d ? {n: d.el.length, vue: d.vue} : null; });
    await viderMsgs(p);
    await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 1000);
    const e3 = await etat(p, null), m3 = await msgs(p);
    R.ok(!!enr && enr.n >= 1 && !!enr.vue && memeVue(e3.vue, enr.vue) && (e3.rep === 'absent' || e3.rep === null) && !e3.repere && !e3.ouEst && !m3.length,
      'n3 : un trait dessiné, la vue changée, fermé puis rouvert : la vue enregistrée, aucun repérage, aucun message (' + J({enr, vue: e3.vue, rep: e3.rep, msgs: m3.map(x => x.msg)}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n2 ---------- */
async function constatAutre(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'});
    await versConstat(p);
    await p.fill('input[data-cf="refCad"]', 'AB 107'); await C.pause(p, 300);
    const rc = await p.evaluate(() => { const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid); return {constat: v.constat && v.constat.refCad, dossier: v.refCad}; });
    await versDossier(p); await journal(p);
    await C.ouvrirCroquis(p);
    const e = await etat(p, 'AB 107'), m = await msgs(p), q = e.ecran && e.ecran[0];
    R.ok(rc.constat === 'AB 107' && rc.dossier === 'AB 106' && !!e.rep && e.rep.etat === 'trouve' && memeVue(e.vue, e.attendue) && dansCanevas(q, e) && m.length === 1 && m[0].msg === 'Plan centré sur la parcelle AB 107',
      'n2 : constat « AB 107 », dossier « AB 106 » : cadré sur la 107, message exact (' + J({rc, rep: e.rep, vue: e.vue, attendue: e.attendue, msgs: m.map(x => x.msg)}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n4 ---------- */
async function absente(){
  const A = await C.ouvrir(), p = A.p;
  try {
    /* m209 : adresse absente du plan (« 99 rue Fictive ») : le repli ne trouve rien, la parcelle parle comme avant */
    await C.etudeEtDossier(p, {refCad: 'AB 999', adresse: '99 rue Fictive'}); await journal(p);
    await C.ouvrirCroquis(p);
    const e = await etat(p, null), m = await msgs(p);
    R.ok(memeVue(e.vue, e.base) && m.length === 1 && m[0].msg === 'Parcelle AB 999 introuvable sur ce plan : Fond > Chercher sur le plan',
      'n4 : « AB 999 » : vue d\'ajusterVue, message exact (' + J({vue: e.vue, base: e.base, msgs: m.map(x => x.msg)}) + ')');
    await clic(p, '.vc [data-p="calques"]', 400);
    const ch1 = await champ(p); await frappe(p, '999'); const ch2 = await champ(p);
    R.ok(ch1.val === '999' && ch1.html === ch2.html && !!ch2.html, 'n4 : panneau Fond : « Chercher sur le plan » vaut « 999 », sa liste est celle d\'une frappe (' + J({ch1, ch2}) + ')');
    await clic(p, '.vc [data-p="calques"]', 300); await clic(p, '.vc [data-p="calques"]', 300);
    const ch3 = await champ(p);
    R.ok(ch3.val === '', 'n4 : après une frappe, le panneau rouvert a son champ vide (« ' + ch3.val + ' »)');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n5 ---------- */
async function sansReference(){
  const A = await C.ouvrir(), p = A.p;
  try {
    /* m209 : adresse sans numéro : pas de repli, sans rien défaire (o.repli) */
    await C.etudeEtDossier(p, {adresse: 'rue Fictive'}); await journal(p);
    await C.ouvrirCroquis(p, {repli: true}); await C.pause(p, 600);
    const e = await etat(p, null), m = await msgs(p);
    R.ok(memeVue(e.vue, e.base) && !m.length && !e.repere && !e.ouEst, 'n5 : dossier sans référence : vue d\'ajusterVue, aucun message (' + J({vue: e.vue, base: e.base, msgs: m.map(x => x.msg)}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n6 ---------- */
async function doute(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await ouvrirSur(p, DOUTE);
    const b = await barre(p), m = await msgs(p);
    R.ok(b.visible && b.titre === 'Où est la parcelle AB 106 ?' && J(b.pastilles) === J([{t: '1 · près de RUE DU NORD FICTIVE', pressed: 'false'}, {t: '2 · près de RUE DU SUD FICTIVE', pressed: 'false'}])
      && b.tout === 'Tout le plan' && b.fermer === 'Fermer', 'n6 : deux « 106 » : barre « Où est la parcelle AB 106 ? », deux pastilles (nord puis sud, voie la plus proche), « Tout le plan », « Fermer » (' + J(b) + ')');
    R.ok(!m.length, 'n6 : aucun message (' + J(m.map(x => x.msg)) + ')');
    await clic(p, '.vc .vc-aide [data-a="ouEst"][data-i="1"]');
    const v2 = await p.evaluate(() => {
      const S = window.__vcEd.etat, VC = window.VCroquis, v = S.vue, off = VC.decalageFond(S.fond, S.doc) || {x: 0, y: 0}, o = {vue: {cx: v.cx, cy: v.cy, s: v.s}};
      try { const c = VC.reperer(S.fond, {refCad: 'AB 106'}, off).candidats[1]; o.attendue = VC.vueRepere({cadre: c.cadre, marques: [{x: c.x, y: c.y}]}, v.w, v.h, v.rot); } catch (e){ o.err = String(e.message); }
      return o;
    });
    const b2 = await barre(p);
    R.ok(memeVue(v2.vue, v2.attendue) && J(b2.pastilles.map(x => x.pressed)) === J(['false', 'true']), 'n6 : pastille 2 : vue de vueRepere sur ce candidat, aria-pressed true (' + J({v2, pressed: b2.pastilles.map(x => x.pressed)}) + ')');
    await clic(p, '.vc .vc-aide [data-a="ouEstTout"]');
    const e3 = await etat(p, null), b3 = await barre(p);
    R.ok(memeVue(e3.vue, e3.base) && b3.visible && J(b3.pastilles.map(x => x.pressed)) === J(['false', 'false']), 'n6 : « Tout le plan » : vue d\'ajusterVue, barre gardée (' + J({vue: e3.vue, base: e3.base, b3}) + ')');
    await clic(p, '.vc .vc-aide [data-a="ouEstFermer"]');
    const b4 = await barre(p);
    R.ok(b3.visible && !b4.visible && !b4.pastilles.length && !b4.titre, 'n6 : « Fermer » : la barre affichée s\'efface (' + J(b4) + ')');
    /* rouvert : le croquis vide n'a pas été enregistré, son fond est choisi de nouveau ; la barre revient */
    await C.fermerCroquis(p); await ouvrirSur(p, DOUTE);
    const b5 = await barre(p);
    await C.outil(p, {k: 'tx'}); await C.pause(p, 200); const b6 = await barre(p);
    await C.outil(p, {k: 'main'}); await C.pause(p, 200); const b7 = await barre(p);
    R.ok(b5.visible && b5.titre === 'Où est la parcelle AB 106 ?' && b5.pastilles.length === 2 && !b6.pastilles.length && b6.titre !== b5.titre && !b7.visible && !b7.pastilles.length,
      'n6 : rouvert : la barre revient ; l\'outil Texte l\'efface ; le retour à la main ne la rend pas (' + J({b5: b5.titre, b6: b6.texte, b7}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n7 ---------- */
async function cinqEndroits(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await ouvrirSur(p, CINQ);
    const b = await barre(p);
    R.ok(b.visible && b.texte === 'La parcelle AB 106 figure à 5 endroits du plan : Fond > Chercher sur le plan' && !b.pastilles.length && !b.tout && b.fermer === 'Fermer',
      'n7 : cinq « 106 » : « La parcelle AB 106 figure à 5 endroits du plan : Fond > Chercher sur le plan » et « Fermer » (' + J(b) + ')');
    await clic(p, '.vc [data-p="calques"]', 400);
    const ch1 = await champ(p); await frappe(p, '106'); const ch2 = await champ(p);
    R.ok(ch1.val === '106' && ch1.html === ch2.html && (String(ch2.html).match(/data-a="resultat"/g) || []).length === 5,
      'n7 : « Chercher sur le plan » prérempli « 106 », liste d\'une frappe (cinq résultats) (' + J({val: ch1.val, memeListe: ch1.html === ch2.html}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n8, n8 bis et n8 ter ---------- */
/* fond chargé par le panneau Fond, déjà ouvert : un DXF donné (texte) ; journal des messages vidé avant, message « Fond chargé… » attendu */
async function chargerParPanneau(p, texteDxf){
  await viderMsgs(p);
  await p.setInputFiles('.vc input[data-a="fondFichier"]', {name: 'plan-fictif.dxf', mimeType: 'application/octet-stream', buffer: Buffer.from(texteDxf, 'utf8')});
  await p.waitForFunction(() => (window.__msgs || []).some(x => /^Fond chargé/.test(x.msg)), null, {timeout: 10000}).catch(() => {});
  await C.pause(p, 400);
}
const demoDxf = p => p.evaluate(() => window.VCroquis.demoDxf());
/* message attendu après le chargement : celui de la base (traits, textes, entités non affichées), puis la suite donnée */
const msgFond = (p, suite) => p.evaluate(suite => {
  const f = window.__vcEd.etat.fond; if (!f) return '(aucun fond chargé)';
  const st = f.stats, ign = Object.keys(st.ignores || {}).filter(k => !/^(POINT|VIEWPORT|ATTDEF|SEQEND)$/.test(k));
  return 'Fond chargé : ' + st.lignes + ' traits, ' + st.textes + ' textes' + (ign.length ? ' (non affiché : ' + ign.join(', ') + ')' : '') + suite;
}, suite);
const dernier = m => m.length ? m[m.length - 1].msg : '';
/* avis de l'hôte joint au message du fond chargé quand le plan est déjà dans l'étude (m184 : il venait seul, 5,2 s plus tard) */
const DEJA = '. Ce plan est déjà dans l\'étude : il est réutilisé.';
const nbResultats = html => (String(html).match(/data-a="resultat"/g) || []).length;
async function fondCharge(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'});
    await C.ouvrirCroquis(p, {fond: false}); await journal(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, await demoDxf(p));
    const e = await etat(p, 'AB 106'), z = await vueZone(p, {ref: 'AB 106'}), der = dernier(await msgs(p)), att = await msgFond(p, '. Plan centré sur la parcelle AB 106');
    /* m185 : le panneau Fond, resté ouvert, cache la droite du canevas : la parcelle est cadrée sur la partie qu'il laisse libre */
    R.ok(der === att && !!e.rep && e.rep.etat === 'trouve' && !!z.zone && bienCadre(z, 'ref'), 'n8 : « Sans fond », fond chargé par le panneau Fond : message « ' + att + ' », vue cadrée sur la partie '
      + 'du canevas que le panneau ne cache pas (' + J({der, rep: e.rep, vue: z.vue, zone: z.zone, vise: z.ref, centre: z.centre}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n8 bis : le panneau Fond, où le fond se charge, est reconstruit après le repérage : « Chercher sur le plan » y est prérempli tout de
   suite, sans le fermer ni le rouvrir */
async function fondChargeIntrouvable(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 999', adresse: '99 rue Fictive'});
    await C.ouvrirCroquis(p, {fond: false}); await journal(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, await demoDxf(p));
    const z = await vueZone(p, {fond: true}), der = dernier(await msgs(p)), att = await msgFond(p, '. Parcelle AB 999 introuvable sur ce plan : Fond > Chercher sur le plan');
    /* m185 : vue d'ajusterVue (tout le fond) sur la partie du canevas que le panneau ouvert ne cache pas */
    R.ok(der === att && !!z.zone && bienCadre(z, 'fond'), 'n8 bis : « AB 999 », fond chargé par le panneau Fond : message « ' + att + ' », vue d\'ajusterVue sur la partie du canevas '
      + 'que le panneau ne cache pas (' + J({der, vue: z.vue, zone: z.zone, vise: z.fond, centre: z.centre}) + ')');
    const ch1 = await champ(p); await frappe(p, '999'); const ch2 = await champ(p);
    R.ok(ch1.val === '999' && ch1.html === ch2.html && !!ch2.html, 'n8 bis : « Chercher sur le plan » vaut « 999 » sans rouvrir le panneau, sa liste est celle d\'une frappe (' + J({ch1, ch2}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n8 ter : préremplissage d'un doute à plus de 4 endroits, sans rouvrir le panneau ; puis vidé quand un autre fond donne la parcelle */
async function fondRemplace(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'});
    await C.ouvrirCroquis(p, {fond: false}); await journal(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, CINQ);
    const ch1 = await champ(p), b1 = await barre(p);
    R.ok(ch1.val === '106' && nbResultats(ch1.html) === 5 && b1.texte === 'La parcelle AB 106 figure à 5 endroits du plan : Fond > Chercher sur le plan',
      'n8 ter : cinq « 106 » chargés par le panneau Fond : barre de renvoi, « Chercher sur le plan » prérempli « 106 » (cinq résultats) sans rouvrir le panneau (' + J({val: ch1.val, n: nbResultats(ch1.html), barre: b1.texte}) + ')');
    await chargerParPanneau(p, await demoDxf(p));
    const e = await etat(p, 'AB 106'), z = await vueZone(p, {ref: 'AB 106'}), ch2 = await champ(p), b2 = await barre(p);
    /* m185 : plan cadré sur la partie du canevas que le panneau ouvert ne cache pas */
    R.ok(!!e.rep && e.rep.etat === 'trouve' && !!z.zone && bienCadre(z, 'ref') && ch2.val === '' && ch2.html === '' && !b2.visible,
      'n8 ter : puis le fond fictif, où la parcelle est trouvée : plan cadré sur la partie libre du canevas, champ vidé, barre effacée (' + J({rep: e.rep, vue: z.vue, zone: z.zone, vise: z.ref, centre: z.centre, ch2, barre: b2.visible}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n9 ---------- */
async function constatSigne(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'});
    await versConstat(p);
    await p.fill('input[data-cf="refCad"]', ''); await p.fill('input[data-cf="refCad"]', 'AB 106'); await C.pause(p, 300);
    const sig = await p.evaluate(async s => { const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid), c = v.constat; if (!c) return {signe: false}; c.sigTech = s; await T.ACTIONS['c-lock'](); return {signe: !!c.signeLe}; }, SIG_FICTIVE);
    await versDossier(p); await journal(p);
    await C.ouvrirCroquis(p);
    await p.waitForFunction(() => (window.__msgs || []).length >= 2, null, {timeout: 9000}).catch(() => {});
    const m = await msgs(p), ecart = m.length >= 2 ? m[1].t - m[0].t : -1;
    R.ok(sig.signe && m.length === 2 && m[0].msg === 'Plan centré sur la parcelle AB 106' && /^Constat signé/.test(m[1].msg) && ecart >= 4250,
      'n9 : constat signé : le message du repérage d\'abord, l\'avis « Constat signé… » ensuite, pas avant 4,25 s (4,3 s, moins 50 ms de tolérance de l\'horodatage) (' + J({signe: sig.signe, msgs: m.map(x => x.msg.slice(0, 40)), ecart: Math.round(ecart)}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n11 à n16 (m183) ---------- */
/* référence du dossier changée comme etudeEtDossier la pose ; le croquis vide fermé n'est pas enregistré : rouvert, son fond est choisi
   de nouveau */
const refDossier = (p, rc) => p.evaluate(async rc => {
  const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid);
  v.refCad = rc; v.updatedAt = new Date().toISOString(); await T.DB.put('visites', v); await T.flushSaves();
}, rc);
/* m209 : adresse du dossier changée de même (lue par l'hôte à chaque ouverture du croquis) */
const adresseDossier = (p, a) => p.evaluate(async a => {
  const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid);
  v.adresse = a; v.updatedAt = new Date().toISOString(); await T.DB.put('visites', v); await T.flushSaves();
}, a);
/* panneau Fond : lignes « Dossier » et « Textes reconnus », puce « Aller au dossier » ; texte attendu de « Textes reconnus » d'après les
   textes du fond comptés dans la page ; ordre : nom du fond, Dossier, puce, Textes reconnus, Afficher, Retirer, Chercher */
const panneauFond = p => p.evaluate(() => {
  const q = s => document.querySelector('.vc .vc-pcorps ' + s), tx = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : null;
  const nom = q('p strong'), dos = q('[data-k="dossier"]'), puce = q('[data-a="dossier"]'), rec = q('[data-k="reconnus"]'), aff = q('[data-a="aff"][data-k="fond"]'), ret = q('[data-a="fondRetirer"]'), ch = q('[data-a="chercher"]');
  const suit = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING), chaine = [nom, dos, puce, rec, aff, ret, ch].filter(Boolean);
  const S = window.__vcEd.etat, f = S.fond, n = {parcelles: 0, numeros: 0, voies: 0};
  if (f) f.T.forEach(t => { const s = f.calques[t.c].style; if (s === 'parcelletex') n.parcelles++; else if (s === 'numvoie') n.numeros++; else if (s === 'voie') n.voies++; });
  return {dossier: tx(dos), puce: tx(puce), puceBouton: !!puce && puce.tagName === 'BUTTON' && puce.classList.contains('vc-chip'), reconnus: tx(rec), gris: !!rec && rec.classList.contains('vc-muet'),
    attendu: 'Textes reconnus : ' + n.parcelles + ' n° de parcelle, ' + n.numeros + ' n° de voirie, ' + n.voies + (n.voies > 1 ? ' noms de voie' : ' nom de voie'), comptes: n,
    ordre: !!nom && !!rec && chaine.every((e, i) => !i || suit(chaine[i - 1], e)), panneau: S.panneau, chercher: !!ch};
});
/* marque de la parcelle ref sur le fond (premier candidat d'un doute), dans le repère du croquis */
const marque = (p, ref) => p.evaluate(ref => {
  const S = window.__vcEd.etat, VC = window.VCroquis, r = VC.reperer(S.fond, {refCad: ref}, VC.decalageFond(S.fond, S.doc) || {x: 0, y: 0});
  return r.marques ? r.marques[0] : r.candidats ? {x: r.candidats[0].x, y: r.candidats[0].y} : null;
}, ref);
/* croquis sans sa vue (ni les liens au dossier que l'hôte pose à l'enregistrement) */
const sansVue = p => p.evaluate(() => { const d = JSON.parse(JSON.stringify(window.__vcEd.doc())); delete d.vue; delete d.visiteId; delete d.etudeId; return d; });
const ajusterVueEd = async p => { await p.evaluate(() => window.__vcEd.ajusterVue()); await C.pause(p, 300); };

/* n11 : lignes du panneau Fond */
async function panneauDossier(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'});
    await C.ouvrirCroquis(p); await clic(p, '.vc [data-p="calques"]', 400);
    const a = await panneauFond(p);
    R.ok(a.dossier === 'Dossier : 12 rue Fictive · AB 106' && a.puce === 'Aller au dossier' && a.puceBouton,
      'n11 : dossier « AB 106 » : panneau Fond, ligne « Dossier : 12 rue Fictive · AB 106 » et puce « Aller au dossier » (' + J({dossier: a.dossier, puce: a.puce}) + ')');
    R.ok(a.reconnus === a.attendu && a.gris && a.comptes.parcelles > 0 && a.comptes.numeros > 0 && a.comptes.voies > 0 && a.ordre,
      'n11 : « ' + a.attendu + ' » (comptés dans la page), en gris ; ordre : nom du fond, Dossier, puce, Textes reconnus, Afficher, Retirer, Chercher (' + J({reconnus: a.reconnus, ordre: a.ordre}) + ')');
    /* m209 : sans référence, adresse sans numéro (pas de repli), rien défait (o.repli) */
    await C.fermerCroquis(p); await refDossier(p, ''); await adresseDossier(p, 'rue Fictive');
    await C.ouvrirCroquis(p, {repli: true}); await clic(p, '.vc [data-p="calques"]', 400);
    const b = await panneauFond(p);
    R.ok(b.dossier === null && b.puce === null && b.reconnus === b.attendu && b.ordre,
      'n11 : dossier sans référence : ni ligne « Dossier » ni puce ; « Textes reconnus » gardé (' + J({dossier: b.dossier, puce: b.puce, reconnus: b.reconnus}) + ')');
    /* m209 : « 12 rue Fictive » sur un fond sans n° de voirie (DOUTE) : pas de repli possible, donc pas de puce */
    await C.fermerCroquis(p); await refDossier(p, 'voir plan'); await adresseDossier(p, '12 rue Fictive');
    await ouvrirSur(p, DOUTE); await clic(p, '.vc [data-p="calques"]', 400);
    const c = await panneauFond(p);
    R.ok(c.dossier === 'Dossier : 12 rue Fictive · voir plan (référence non reconnue)' && c.puce === null && c.reconnus === c.attendu && c.ordre,
      'n11 : « voir plan » : « Dossier : 12 rue Fictive · voir plan (référence non reconnue) », sans puce (' + J({dossier: c.dossier, puce: c.puce}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* n12 : « Aller au dossier » sur un croquis commencé : parcelle trouvée, introuvable, à deux endroits */
async function allerAuDossier(){
  let A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await C.ouvrirCroquis(p);
    const m = await marque(p, 'AB 106');
    await C.injecter(p, {el: [C.P('r1', 'regard', m.x + 200, m.y)]});
    await ajusterVueEd(p); await C.pause(p, 500);
    const v0 = await C.vue(p), d0 = await sansVue(p);
    await clic(p, '.vc [data-p="calques"]', 400); await viderMsgs(p);
    const ok = await clic(p, '.vc [data-a="dossier"]', 400);
    const e = await etat(p, 'AB 106'), z = await vueZone(p, {ref: 'AB 106'}), ms = await msgs(p), a = await panneauFond(p), d1 = await sansVue(p);
    /* m185 : le panneau Fond ouvert : vueRepere aux dimensions de la partie du canevas qu'il ne cache pas, la parcelle au centre de cette partie */
    R.ok(ok && !!z.zone && bienCadre(z, 'ref') && !memeVue(v0, z.vue) && e.repere && ms.length === 1 && ms[0].msg === 'Plan centré sur la parcelle AB 106',
      'n12 : croquis commencé (un regard à 200 m), « Aller au dossier » : vue = vueRepere calculé dans la page sur la partie libre du canevas, cercle, message exact (' + J({puce: ok, vue: z.vue, zone: z.zone, vise: z.ref, centre: z.centre, avant: v0, msgs: ms.map(x => x.msg)}) + ')');
    await C.pause(p, 800);
    const dv = await p.evaluate(() => window.__vcEd.doc().vue);
    R.ok(ok && a.panneau === 'calques' && a.chercher && a.dossier === 'Dossier : 12 rue Fictive · AB 106' && J(d0) === J(d1) && bienCadre(z, 'ref') && memeVue(dv, z.vue),
      'n12 : le panneau Fond reste ouvert ; seule la vue change, et elle s\'enregistre (' + J({panneau: a.panneau, chercher: a.chercher, dossier: a.dossier, memeCroquis: J(d0) === J(d1), vueEnregistree: dv, vue: z.vue}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  A = await C.ouvrir(); p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 999', adresse: '99 rue Fictive'}); await journal(p);
    await C.ouvrirCroquis(p);
    const v = await C.vue(p);
    await C.injecter(p, {el: [C.P('r1', 'regard', v.cx + 150, v.cy)]});
    await ajusterVueEd(p);
    await clic(p, '.vc [data-p="calques"]', 400); await frappe(p, 'rue');
    const v0 = await C.vue(p); await viderMsgs(p);
    const ok = await clic(p, '.vc [data-a="dossier"]', 400);
    const v1 = await C.vue(p), ms = await msgs(p), ch1 = await champ(p); await frappe(p, '999'); const ch2 = await champ(p);
    R.ok(ok && ms.length === 1 && ms[0].msg === 'Parcelle AB 999 introuvable sur ce plan : Fond > Chercher sur le plan' && memeVue(v1, v0) && ch1.val === '999' && ch1.html === ch2.html && !!ch2.html,
      'n12 : « AB 999 », croquis commencé, après une frappe : « Aller au dossier » : message exact, vue inchangée, « Chercher sur le plan » vaut « 999 », avec la liste d\'une frappe (' + J({puce: ok, msgs: ms.map(x => x.msg), v0, v1, ch1}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  A = await C.ouvrir(); p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await ouvrirSur(p, DOUTE);
    const m = await marque(p, 'AB 106');
    await C.injecter(p, {el: [C.P('r1', 'regard', m.x + 300, m.y)]});
    await clic(p, '.vc .vc-aide [data-a="ouEstFermer"]');
    await ajusterVueEd(p);
    const v0 = await C.vue(p), b0 = await barre(p);
    await clic(p, '.vc [data-p="calques"]', 400); await viderMsgs(p);
    const ok = await clic(p, '.vc [data-a="dossier"]', 400);
    const z = await vueZone(p, {fond: true}), b = await barre(p), ms = await msgs(p);
    /* m185 : tout le fond sur la partie du canevas que le panneau ouvert ne cache pas */
    R.ok(ok && !b0.visible && b.visible && b.titre === 'Où est la parcelle AB 106 ?' && b.pastilles.length === 2 && !!z.zone && bienCadre(z, 'fond') && !memeVue(v0, z.vue) && !ms.length,
      'n12 : deux « 106 », croquis commencé, barre fermée : « Aller au dossier » rend la barre « Où est la parcelle AB 106 ? » et montre tout le fond sur la partie libre du canevas, sans message (' + J({puce: ok, barre: b.titre, n: b.pastilles.length, vue: z.vue, zone: z.zone, vise: z.fond, centre: z.centre, msgs: ms.map(x => x.msg)}) + ')');
    await clic(p, '.vc [data-p="calques"]', 300);
    await clic(p, '.vc .vc-aide [data-a="ouEst"][data-i="0"]');
    const e1 = await etat(p, null);
    await clic(p, '.vc .vc-aide [data-a="ouEstTout"]');
    const e2 = await etat(p, null);
    R.ok(!memeVue(e1.vue, e1.base) && memeVue(e2.vue, e2.base) && !memeVue(e2.vue, v0),
      'n12 : croquis commencé : après la pastille 1, « Tout le plan » montre tout le fond, pas l\'emprise du croquis (' + J({pastille: e1.vue, tout: e2.vue, base: e2.base, croquis: v0}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* n13 : bouton Ajuster */
async function ajusterDossier(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await C.ouvrirCroquis(p);
    const e0 = await etat(p, 'AB 106');
    const ajuste = async () => { await viderMsgs(p); await clic(p, '.vc [data-a="ajuster"]', 400); return {e: await etat(p, 'AB 106'), m: (await msgs(p)).map(x => x.msg)}; };
    const t1 = await ajuste();
    R.ok(memeVue(e0.vue, e0.attendue) && memeVue(t1.e.vue, t1.e.base) && !t1.m.length,
      'n13 : croquis vide, cadré sur le dossier à l\'ouverture : Ajuster montre tout le plan (vue d\'ajusterVue), sans message (' + J({ouverture: e0.vue, vue: t1.e.vue, base: t1.e.base, msgs: t1.m}) + ')');
    const t2 = await ajuste();
    R.ok(memeVue(t2.e.vue, t2.e.attendue) && t2.e.repere && J(t2.m) === J(['Plan centré sur la parcelle AB 106']),
      'n13 : Ajuster de nouveau : plan cadré sur le dossier (vueRepere), cercle, message exact (' + J({vue: t2.e.vue, attendue: t2.e.attendue, repere: t2.e.repere, msgs: t2.m}) + ')');
    /* gestes faits depuis la vue du dossier, là où Ajuster montrerait sinon tout le plan : un glissé à la main (échelle gardée), puis un
       zoom avant (centre gardé) ; après chacun, Ajuster va d'abord au dossier, avec le message */
    await C.outil(p, {k: 'main'});
    const g0 = await C.vue(p);
    await C.glisserSourisCv(p, {x: 400, y: 400}, {x: 520, y: 430});
    const g1 = await C.vue(p), tg = await ajuste(), z0 = await C.vue(p);
    await clic(p, '.vc [data-a="zoomp"]', 300);
    const z1 = await C.vue(p), tz = await ajuste();
    R.ok(memeVue(g0, t2.e.attendue) && !memeVue(g0, g1) && Math.abs(g0.s - g1.s) <= 1e-9 * g0.s && memeVue(tg.e.vue, tg.e.attendue) && tg.e.repere && J(tg.m) === J(['Plan centré sur la parcelle AB 106'])
      && memeVue(z0, tz.e.attendue) && z1.cx === z0.cx && z1.cy === z0.cy && z1.s > z0.s && memeVue(tz.e.vue, tz.e.attendue) && J(tz.m) === J(['Plan centré sur la parcelle AB 106']),
      'n13 : depuis la vue du dossier, un glissé (échelle gardée) puis Ajuster : d\'abord le dossier, avec le message ; un zoom avant (centre gardé) puis Ajuster : de même (' + J({dossier: g0, glisse: g1, apresGlisse: tg.e.vue, mg: tg.m, zoom: z1, apresZoom: tz.e.vue, mz: tz.m}) + ')');
    const t3 = await ajuste();
    await clic(p, '.vc [data-a="zoomp"]', 300);
    const t4 = await ajuste();
    R.ok(memeVue(t3.e.vue, t3.e.base) && !t3.m.length && memeVue(t4.e.vue, t4.e.attendue) && J(t4.m) === J(['Plan centré sur la parcelle AB 106']),
      'n13 : puis tout le plan, sans message ; après un zoom avant, Ajuster cadre de nouveau le dossier, avec le message (' + J({t3: t3.e.vue, t3m: t3.m, t4: t4.e.vue, t4m: t4.m}) + ')');
    const m = await marque(p, 'AB 106');
    await C.injecter(p, {el: [C.P('r1', 'regard', m.x + 200, m.y)]});
    const t5 = await ajuste();
    await clic(p, '.vc [data-a="zoomp"]', 300);
    await ajusterVueEd(p);
    const v6 = await C.vue(p);
    R.ok(memeVue(t5.e.vue, v6) && !memeVue(t5.e.vue, t5.e.attendue) && !t5.m.length,
      'n13 : croquis commencé : Ajuster donne la vue d\'ed.ajusterVue(), sans message (' + J({vue: t5.e.vue, ajusterVue: v6, msgs: t5.m}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* n14 : « Chercher sur le plan » lit une référence cadastrale */
const pastilles = p => p.evaluate(() => Array.from(document.querySelectorAll('.vc .vc-res [data-a="resultat"]')).map(b => ({t: b.textContent.replace(/\s+/g, ' ').trim(), x: b.dataset.x, y: b.dataset.y})));
/* pastilles attendues : n° du calque des n° de parcelle (nums), ou filtre de la base (q), calculés dans la page */
const pastillesAttendues = (p, o) => p.evaluate(o => {
  const S = window.__vcEd.etat, f = S.fond, off = window.VCroquis.decalageFond(f, S.doc) || {x: 0, y: 0};
  const norm = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(), q = norm(o.q).trim();
  const res = o.nums ? o.nums.map(n => f.T.find(t => t.t === n && f.calques[t.c].style === 'parcelletex'))
    : f.T.filter(t => { const n = norm(t.t).replace(/\s+/g, ' '); return /^\d+$/.test(q) ? n.split(/[^a-z0-9]+/).indexOf(q) >= 0 : n.indexOf(q) >= 0; }).slice(0, 12);
  return res.map(t => { const st = f.calques[t.c].style; return {t: (t.t + ' ' + (st === 'parcelletex' ? 'parcelle' : st === 'numvoie' ? 'n° de voirie' : st === 'voie' ? 'voie' : 'texte')).replace(/\s+/g, ' ').trim(), x: String(t.x + off.x), y: String(t.y + off.y)}; });
}, o);
async function chercherReference(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await frappe(p, 'AB 0104');
    const r1 = await pastilles(p), a1 = await pastillesAttendues(p, {nums: ['104']});
    R.ok(r1.length === 1 && J(r1) === J(a1) && r1[0].t === '104 parcelle',
      'n14 : « AB 0104 » : une pastille « 104 parcelle », au point du texte « 104 » du calque des n° de parcelle, fond décalé compris (' + J({r1, a1}) + ')');
    const s0 = (await C.vue(p)).s;
    await clic(p, '.vc .vc-res [data-a="resultat"]', 300);
    const z = await vueZone(p, {pt: r1.length ? {x: parseFloat(r1[0].x), y: parseFloat(r1[0].y)} : {x: NaN, y: NaN}});
    /* m185 : le panneau Fond, où est la pastille, reste ouvert : le texte au centre de la partie du canevas qu'il ne cache pas ; l'échelle
       comme avant (45 px/m au-dessous de 30) */
    R.ok(r1.length === 1 && !!z.zone && auCentre(z, 'pt') && z.vue.s === (s0 < 30 ? 45 : s0),
      'n14 : la pastille centre le plan sur ce texte, au centre de la partie libre du canevas (' + J({vue: z.vue, zone: z.zone, ecran: z.pt && z.pt.e, centre: z.centre, s0, pastille: r1[0] || null}) + ')');
    await frappe(p, 'AB 104, 105');
    const r2 = await pastilles(p), a2 = await pastillesAttendues(p, {nums: ['104', '105']});
    R.ok(r2.length === 2 && J(r2) === J(a2), 'n14 : « AB 104, 105 » : « 104 » puis « 105 » (' + J(r2.map(x => x.t)) + ')');
    await frappe(p, '12 rue Fictive');
    const r3 = await pastilles(p), ch3 = await champ(p);
    R.ok(!r3.length && /^<p class="vc-muet">Aucun texte trouvé\.<\/p>$/.test(String(ch3.html)), 'n14 : « 12 rue Fictive » : « Aucun texte trouvé. » (' + J(ch3.html) + ')');
    const memes = [];
    for (const q of ['106', 'rue', 'e']){ await frappe(p, q); const r = await pastilles(p), a = await pastillesAttendues(p, {q}); memes.push(r.length > 0 && J(r) === J(a) ? '' : q + ' : ' + J(r.map(x => x.t)) + ' au lieu de ' + J(a.map(x => x.t))); }
    R.ok(memes.every(x => !x), 'n14 : « 106 », « rue », « e » : les pastilles du filtre de la base, calculé dans la page (' + memes.filter(Boolean).join(' ; ') + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* n15 : fond rechargé dans un croquis commencé : ni « Chercher » prérempli, ni barre « Où est… » */
async function rechargerFond(){
  let A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 999', adresse: '99 rue Fictive'}); await journal(p);
    await C.ouvrirCroquis(p);
    const v = await C.vue(p);
    await C.injecter(p, {el: [C.P('r1', 'regard', v.cx, v.cy)]});
    await clic(p, '.vc [data-p="calques"]', 400);
    const ch0 = await champ(p);
    await chargerParPanneau(p, await demoDxf(p));
    const ch1 = await champ(p), m = await msgs(p), att = await msgFond(p, DEJA);
    R.ok(ch0.val === '999' && ch1.val === '' && ch1.html === '' && dernier(m) === att,
      'n15 : « AB 999 », croquis commencé, « Chercher sur le plan » prérempli « 999 » ; le fond rechargé par le panneau Fond : champ vide, aucun message de repérage (message du fond, puis l\'avis « déjà dans l\'étude », m184) (' + J({avant: ch0.val, apres: ch1, msg: dernier(m)}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  A = await C.ouvrir(); p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await ouvrirSur(p, DOUTE);
    const m0 = await marque(p, 'AB 106');
    await C.injecter(p, {el: [C.P('r1', 'regard', m0.x + 5, m0.y)]});
    const b0 = await barre(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, DOUTE);
    const b1 = await barre(p), m = await msgs(p), att = await msgFond(p, DEJA), e = await etat(p, null);
    R.ok(b0.visible && b0.titre === 'Où est la parcelle AB 106 ?' && !b1.visible && !e.ouEst && dernier(m) === att,
      'n15 : deux « 106 », croquis commencé, barre « Où est la parcelle AB 106 ? » ; le fond rechargé : barre effacée, aucun message de repérage (message du fond, puis l\'avis « déjà dans l\'étude », m184) (' + J({avant: b0.titre, apres: b1.visible, msg: dernier(m)}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* n16 : fond retiré */
async function retirerFond(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await ouvrirSur(p, CINQ);
    const b0 = await barre(p), c0 = await p.evaluate(() => window.__vcEd.etat.chercheInit);
    await clic(p, '.vc [data-p="calques"]', 400);
    const a0 = await panneauFond(p);
    R.ok(a0.reconnus === 'Textes reconnus : 5 n° de parcelle, 0 n° de voirie, 0 nom de voie' && a0.gris,
      'n16 : cinq « 106 », aucune voie : « Textes reconnus : 5 n° de parcelle, 0 n° de voirie, 0 nom de voie », en gris (' + J(a0.reconnus) + ')');
    await clic(p, '.vc [data-a="fondRetirer"]', 500);
    await clic(p, '.vc .vc-modal [data-r="0"]', 400);
    const b1 = await barre(p), f1 = await p.evaluate(() => !!window.__vcEd.etat.fond);
    R.ok(b0.visible && c0 === '106' && b1.visible && b1.texte === b0.texte && f1,
      'n16 : cinq « 106 » : barre de renvoi ; « Retirer », puis « Annuler » : fond et barre gardés (' + J({barre: b1.texte, fond: f1, chercheInit: c0}) + ')');
    await clic(p, '.vc [data-a="fondRetirer"]', 500);
    await clic(p, '.vc .vc-modal [data-r="1"]', 400);
    const b2 = await barre(p), s2 = await p.evaluate(() => { const S = window.__vcEd.etat; return {fond: !!S.fond, ouEst: S.ouEst, chercheInit: S.chercheInit}; });
    R.ok(!s2.fond && !b2.visible && s2.ouEst === null && s2.chercheInit === null,
      'n16 : « Retirer » confirmé : fond retiré, barre effacée, « Chercher » plus prérempli (' + J({barre: b2.visible, etat: s2}) + ')');
    await chargerParPanneau(p, UNE);
    const a3 = await panneauFond(p);
    R.ok(a3.reconnus === 'Textes reconnus : 1 n° de parcelle, 1 n° de voirie, 1 nom de voie' && a3.dossier === 'Dossier : 12 rue Fictive · AB 106',
      'n16 : puis un fond à une parcelle, un n° de voirie et une voie, chargé par le panneau Fond : « Textes reconnus : 1 n° de parcelle, 1 n° de voirie, 1 nom de voie » (' + J({reconnus: a3.reconnus, dossier: a3.dossier}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- m184 ---------- */
/* deux parcelles « 201 » et « 202 », sans la 106 */
const SANS106 = dxf([parc(0, 0, 20, 30), texte('PARCELLETEX', '201', 8, 15, 2), parc(20, 0, 40, 30), texte('PARCELLETEX', '202', 28, 15, 2)]);
/* une parcelle à 20 000 km à l'est de la démonstration : un croquis commencé la refuse (plus de 10 000 km) */
const LOIN = dxf([parc(2e7, 0, 2e7 + 20, 30), texte('PARCELLETEX', '106', 2e7 + 8, 15, 2)]);
const REFUS = 'Ce plan est à plus de 10 000 km du croquis : il n\'est pas chargé.';
/* message attendu après le chargement de réseaux : celui de la base (traits, textes, entités non affichées), puis la suite donnée */
const msgReseaux = (p, suite) => p.evaluate(suite => {
  const f = window.__vcEd.etat.reseau; if (!f) return '(aucun réseau chargé)';
  const st = f.stats, ign = Object.keys(st.ignores || {}).filter(k => !/^(POINT|VIEWPORT|ATTDEF|SEQEND)$/.test(k));
  return 'Réseaux chargés : ' + st.lignes + ' traits, ' + st.textes + ' textes' + (ign.length ? ' (non affiché : ' + ign.join(', ') + ')' : '') + suite;
}, suite);
/* fichier chargé par une entrée de l'éditeur (sel), puis attente d'un message (motif) */
async function chargerPar(p, sel, nom, contenu, motif){
  await viderMsgs(p);
  await p.setInputFiles(sel, {name: nom, mimeType: 'application/octet-stream', buffer: Buffer.from(contenu, 'utf8')});
  await p.waitForFunction(m => (window.__msgs || []).some(x => new RegExp(m).test(x.msg)), motif, {timeout: 10000}).catch(() => {});
  await C.pause(p, 400);
}
/* message affiché 5,4 s après l'entrée au journal du dernier message qui suit motif (un message de 5 s est alors éteint) */
async function encoreAffiche(p, motif){
  const e = (await msgs(p)).filter(x => new RegExp(motif).test(x.msg)).pop();
  if (!e) return {on: false, texte: null};
  await p.waitForFunction(t => performance.now() >= t + 5400, e.t, {timeout: 15000, polling: 100});
  return p.evaluate(() => { const t = document.querySelector('.vc .vc-toast'); return {on: !!t && t.classList.contains('on'), texte: t ? t.textContent : null}; });
}
/* croquis neuf sur un fond chargé par l'entrée DXF du choix du fond, puis fermé : vide, il n'est pas enregistré ; le fond reste dans l'étude */
async function fondAuChoix(p, nom, texteDxf){
  await p.click('[data-act="vc-ouvrir"]');
  await p.waitForSelector('#modal-root input[data-m="dxf"]', {state: 'attached', timeout: 8000});
  await p.setInputFiles('#modal-root input[data-m="dxf"]', {name: nom, mimeType: 'application/octet-stream', buffer: Buffer.from(texteDxf, 'utf8')});
  await p.waitForSelector('#modal-root .vc', {timeout: 10000});
  await C.pause(p, 400);
  await C.fermerCroquis(p);
}
/* choix du fond ouvert par « Commencer le croquis » : ses lignes (nom, mention : texte, classes, couleur et graisse calculées, nombre de
   « small ») ; vert : couleur calculée d'un témoin en var(--ok) */
async function choix(p){
  await p.click('[data-act="vc-ouvrir"]');
  await p.waitForSelector('#modal-root input[data-m="dxf"]', {state: 'attached', timeout: 8000});
  await C.pause(p, 200);
  return p.evaluate(() => {
    const t = document.createElement('span'); t.style.color = 'var(--ok)'; document.body.appendChild(t); const vert = getComputedStyle(t).color; t.remove();
    return {vert, L: Array.from(document.querySelectorAll('#modal-root .vc-fl')).map(l => {
      const b = l.querySelector('button[data-m="f"]'), s = b && b.querySelector('span'), m = l.querySelector('small.vc-mention'), cs = m && getComputedStyle(m);
      return {nom: s && s.firstChild ? s.firstChild.textContent : null, mention: m ? m.textContent : null, classe: m ? m.className : null, couleur: cs ? cs.color : null,
        graisse: cs ? String(cs.fontWeight) : null, smalls: s ? s.querySelectorAll('small').length : 0, texte: s ? s.textContent : null, corbeille: !!l.querySelector('button[data-m="r"]')};
    })};
  });
}
async function annulerChoix(p){
  await p.click('#modal-root .m-foot button[data-mi="0"]');
  await p.waitForFunction(() => !document.querySelector('#modal-root input[data-m="dxf"]'), null, {timeout: 5000});
  await C.pause(p, 300);
}
const noms = c => J(c.L.map(l => l.nom));

/* n17 : choix du fond d'un croquis neuf : le fond qui contient la parcelle du dossier en tête, avec sa mention */
async function choixDuFond(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await journal(p);
    await fondAuChoix(p, 'plan-ancien.dxf', UNE);
    await fondAuChoix(p, 'plan-recent.dxf', SANS106);
    const c0 = await choix(p); await annulerChoix(p);
    R.ok(noms(c0) === J(['plan-recent', 'plan-ancien']) && c0.L.every(l => l.mention === null && l.smalls === 1),
      'n17 : dossier sans référence : fonds de l\'étude par date (le plus récent d\'abord), aucune mention (' + J(c0.L) + ')');
    await refDossier(p, 'AB 106');
    const c1 = await choix(p); await annulerChoix(p);
    const a = c1.L[0] || {}, b = c1.L[1] || {};
    R.ok(noms(c1) === J(['plan-ancien', 'plan-recent']) && a.mention === ' · contient la parcelle AB 106' && a.classe === 'vc-mention' && a.couleur === c1.vert && a.graisse === '700'
      && a.smalls === 2 && b.mention === null && b.smalls === 1,
      'n17 : dossier « AB 106 » : le fond qui la contient (le plus ancien) en tête, « · contient la parcelle AB 106 » en vert et en gras ; l\'autre sans mention (' + J(c1) + ')');
    await fondAuChoix(p, 'plan-doute.dxf', DOUTE);
    const c2 = await choix(p), d = c2.L[1] || {};
    R.ok(noms(c2) === J(['plan-ancien', 'plan-doute', 'plan-recent']) && d.mention === ' · parcelle AB 106 à plusieurs endroits' && /(^| )muted( |$)/.test(d.classe || '')
      && /(^| )vc-mention( |$)/.test(d.classe || '') && (c2.L[2] || {}).mention === null,
      'n17 : un troisième fond, la 106 à deux endroits : en deuxième, « · parcelle AB 106 à plusieurs endroits » en gris ; le fond sans la 106 en dernier (' + J(c2.L) + ')');
    await p.click('#modal-root button[data-m="f"]');
    await p.waitForSelector('#modal-root .vc', {timeout: 10000}); await C.pause(p, 500);
    const o = await p.evaluate(() => { const S = window.__vcEd.etat; return {fond: S.fond ? S.fond.nom : null, rep: S.reperage ? S.reperage.etat : null}; });
    R.ok(o.fond === 'plan-ancien' && o.rep === 'trouve', 'n17 : le fond en tête choisi : le croquis s\'ouvre sur lui, centré sur la parcelle (' + J(o) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* n18 : croquis commencé sans fond, calé par le fond chargé dans le panneau Fond : posé sur la parcelle du dossier, sinon au centre du
   plan ; le message se voit (il était aussitôt remplacé par « Fond chargé… »). Cas ajoutés à la relecture de m184 : une parcelle sur
   deux trouvée (seule nommée et visée), deux parcelles (pluriel ; boîte de leurs cadres, lus un à un), la 106 sans contour fermé (sa
   marque), réseaux chargés d'abord (centre de leur plan, bien qu'il porte la 106) ; croquis déjà calé : origine gardée, message seul */
/* la 106 sans contour fermé (repérage trouvé, cadre null : la marque) ; une parcelle « 201 » fermée, à 200 m */
const SANSCONTOUR = dxf([texte('PARCELLETEX', '106', 8, 15, 2), parc(200, 0, 220, 30), texte('PARCELLETEX', '201', 208, 15, 2)]);
const NOMS18 = {demo: 'démonstration', doute: 'la 106 à deux endroits', sansContour: 'la 106 sans contour fermé'};
/* centre du dessin, comme le calcule le calage */
const centreDessin = p => p.evaluate(() => { const S = window.__vcEd.etat, VC = window.VCroquis, b = VC.emprisePlan(S.doc); return VC.depuisPlan((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, S.doc.rot || 0); });
/* plan chargé (le fond, ou les réseaux) : écarts au centre c du dessin, décalage du plan compris, du centre du plan (centre), du point de
   la parcelle repérée avec ref (parcelle : centre de son cadre, sinon sa marque) et du point lu parcelle par parcelle sur la liste vise
   (vise : centre de la boîte de leurs cadres, ou de leurs marques) ; distances de ces points au centre du plan (distance, viseLoin) ;
   repérage de chaque parcelle de vise (etats : 'cadre', 'marque', ou son état) */
const ecarts = (p, c, ref, vise, reseau) => p.evaluate(([c, ref, vise, reseau]) => {
  const S = window.__vcEd.etat, VC = window.VCroquis, fo = reseau ? S.reseau : S.fond, off = fo && VC.decalageFond(fo, S.doc);
  if (!fo || !off) return {err: (reseau ? 'réseaux' : 'fond') + ' ou décalage absent'};
  const r = VC.reperer(fo, {refCad: ref}, {x: 0, y: 0}), dd = fo.bboxDense, centre = {x: (dd[0] + dd[2]) / 2, y: (dd[1] + dd[3]) / 2};
  const q = r.etat === 'trouve' ? (r.cadre ? {x: (r.cadre[0] + r.cadre[2]) / 2, y: (r.cadre[1] + r.cadre[3]) / 2} : r.marques[0]) : null;
  const etats = []; let b = null;
  vise.forEach(v => {
    const s = VC.reperer(fo, {refCad: v}, {x: 0, y: 0});
    etats.push(s.etat === 'trouve' ? (s.cadre ? 'cadre' : 'marque') : s.etat);
    if (s.etat !== 'trouve') return;
    const k = s.cadre || [s.marques[0].x, s.marques[0].y, s.marques[0].x, s.marques[0].y];
    b = b ? [Math.min(b[0], k[0]), Math.min(b[1], k[1]), Math.max(b[2], k[2]), Math.max(b[3], k[3])] : k.slice();
  });
  const w = b ? {x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2} : null;
  const ecart = a => a ? Math.hypot(a.x + off.x - c.x, a.y + off.y - c.y) : null, loin = a => a ? Math.hypot(a.x - centre.x, a.y - centre.y) : null;
  return {etat: r.etat, parcelle: ecart(q), centre: ecart(centre), distance: loin(q), etats, vise: ecart(w), viseLoin: loin(w)};
}, [c, ref, vise || [], !!reseau]);
const auMicron = x => x != null && x <= 1e-6;
/* point attendu d'un cas de n18, pour le texte du contrôle */
const vise18 = k => k.reseau ? 'le centre du plan des réseaux (la 106, qu\'ils portent, à plus de 1 m de lui)'
  : !k.vise ? 'le centre du plan'
  : k.marque ? 'la marque de la 106, sans cadre (à plus de 1 m du centre du plan)'
  : k.vise.length > 1 ? 'le centre de la boîte des cadres des parcelles ' + k.vise.join(' et ') + ', lus un à un (à plus de 1 m du centre du plan)'
  : k.vise[0] !== k.ref ? 'le centre de la parcelle ' + k.vise[0] + ' seule (à plus de 1 m du centre du plan)'
  : 'le centre de la parcelle (à plus de 1 m du centre du plan)';
async function calageSurParcelle(){
  for (const k of [
    {ref: 'AB 106', plan: 'demo', rot: 0.5, ou: 'sur la parcelle AB 106', vise: ['AB 106']},
    {ref: 'AB 999', plan: 'demo', ou: 'au centre du plan'},
    {ref: 'AB 106', plan: 'doute', ou: 'au centre du plan'},
    {ref: 'AB 106, AB 999', plan: 'demo', ou: 'sur la parcelle AB 106', vise: ['AB 106']},
    {ref: 'AB 104, AB 105', plan: 'demo', ou: 'sur les parcelles AB 104 et AB 105', vise: ['AB 104', 'AB 105']},
    {ref: 'AB 106', plan: 'sansContour', ou: 'sur la parcelle AB 106', vise: ['AB 106'], marque: true},
    {ref: 'AB 106', plan: 'demo', reseau: true, ou: 'au centre du plan'}]){
    const A = await C.ouvrir(), p = A.p, cas = '« ' + k.ref + ' », ' + NOMS18[k.plan] + (k.reseau ? ' chargée en réseaux' : '') + (k.rot ? ', croquis tourné' : '');
    try {
      await C.etudeEtDossier(p, {refCad: k.ref}); await journal(p);
      await C.ouvrirCroquis(p, {fond: false});
      await C.injecter(p, {el: [C.P('r1', 'regard', 3, 4), C.P('r2', 'regard', 15, -2)]});
      if (k.rot) await p.evaluate(r => { const S = window.__vcEd.etat; S.doc.rot = r; S.vue.rot = r; }, k.rot);
      const c0 = await centreDessin(p);
      await clic(p, '.vc [data-p="calques"]', 400);
      const plan = k.plan === 'demo' ? await demoDxf(p) : k.plan === 'doute' ? DOUTE : SANSCONTOUR, debut = k.reseau ? '^Réseaux chargés' : '^Fond chargé';
      if (k.reseau) await chargerPar(p, '.vc input[data-a="reseauFichier"]', 'reseaux-fictifs.dxf', plan, debut);
      else await chargerParPanneau(p, plan);
      const suite = '. Le croquis n\'était pas calé : il est posé ' + k.ou + '.';
      const att = k.reseau ? await msgReseaux(p, suite) : await msgFond(p, suite), m = await msgs(p), aff = await encoreAffiche(p, debut);
      R.ok(dernier(m) === att && aff.on && aff.texte === att,
        'n18 : ' + cas + ', « Sans fond », deux regards, ' + (k.reseau ? 'réseaux chargés' : 'fond chargé') + ' par le panneau Fond : « ' + att + ' », encore affiché après 5,4 s (' + J({msgs: m.map(x => x.msg), apres: aff}) + ')');
      /* point visé (centre du cadre de la parcelle, ou sa marque, ou centre du plan) + décalage du plan = centre du dessin */
      const g = await ecarts(p, c0, k.ref, k.vise, k.reseau);
      const bon = k.vise ? g.etat === 'trouve' && auMicron(g.parcelle) && g.distance > 1 && J(g.etats) === J(k.vise.map(() => k.marque ? 'marque' : 'cadre')) && auMicron(g.vise) && g.viseLoin > 1
        : k.reseau ? g.etat === 'trouve' && auMicron(g.centre) && g.distance > 1
        : g.etat !== 'trouve' && auMicron(g.centre);
      R.ok(bon, 'n18 : ' + cas + ' : ' + vise18(k) + ' tombe sur le centre du dessin, à 1e-6 m près (' + J(g) + ')');
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
  /* croquis déjà calé (ouvert sur la démonstration), deux regards, puis un plan où figure la 106 chargé par le panneau Fond : origine
     gardée, message du fond seul (rien de joint), éteint après 5 s comme avant m184 */
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await C.ouvrirCroquis(p);
    await C.injecter(p, {el: [C.P('r1', 'regard', 3, 4), C.P('r2', 'regard', 15, -2)]});
    const lire = () => p.evaluate(() => { const S = window.__vcEd.etat; return {origine: JSON.stringify(S.doc.origine || null), u: S.doc.u, fond: S.fond ? S.fond.id : null}; });
    const o0 = await lire();
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, UNE);
    const att = await msgFond(p, ''), m = await msgs(p), aff = await encoreAffiche(p, '^Fond chargé'), o1 = await lire();
    R.ok(dernier(m) === att && !aff.on && aff.texte === att,
      'n18 : croquis déjà calé (ouvert sur la démonstration), deux regards, un plan où figure la 106 chargé par le panneau Fond : le message du fond seul, « ' + att + ' », éteint après 5,4 s (5 s : rien de joint) (' + J({msgs: m.map(x => x.msg), apres: aff}) + ')');
    R.ok(o0.origine !== 'null' && o1.origine === o0.origine && o1.u === o0.u && !!o1.fond && o1.fond !== o0.fond,
      'n18 : croquis déjà calé : son origine est gardée, le nouveau fond chargé (' + J({avant: o0, apres: o1}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* n19 : avis de l'hôte (plan déjà dans l'étude, réseaux convertis) joints au message du fond chargé, au lieu de le remplacer 5,2 s plus
   tard ; aucun après un plan refusé ; dans un croquis commencé sans fond, l'avis, puis le message du calage */
async function avisDeLHote(){
  let A = await C.ouvrir(), p = A.p;
  try {
    /* la démonstration, chargée pour le dossier n° 1 ; puis le dossier n° 2, « AB 106 », sans fond */
    await C.etudeEtDossier(p); await journal(p);
    await C.ouvrirCroquis(p); await C.fermerCroquis(p);
    const vid1 = await p.evaluate(() => window.__VT.S.route.vid);
    await p.click('[data-act="v-new"] >> visible=true');
    await p.waitForSelector('#m-adr');
    await p.waitForFunction(() => !!document.activeElement && document.activeElement.id === 'm-adr', null, {timeout: 5000});
    await p.fill('#m-adr', '40 rue Fictive'); await p.fill('#m-com', '99000 Ville-Exemple');
    await p.click('#modal-root button.primary');
    await p.waitForFunction(v => !!window.__VT.S.route.vid && window.__VT.S.route.vid !== v, vid1, {timeout: 8000});
    await p.waitForSelector('[data-act="vc-ouvrir"]');
    await refDossier(p, 'AB 106');
    const c = await choix(p);
    R.ok(noms(c) === J(['plan-fictif']) && c.L[0].mention === ' · contient la parcelle AB 106',
      'n19 : dossier n° 2, « AB 106 » : un seul fond dans l\'étude, la démonstration, avec « · contient la parcelle AB 106 » (' + J(c.L) + ')');
    await p.click('#modal-root button[data-m="sans"]');
    await p.waitForFunction(() => window.__vcEd && window.__vcEd.doc()); await C.pause(p, 400);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, await demoDxf(p));
    const att = await msgFond(p, DEJA + ' Plan centré sur la parcelle AB 106'), m0 = await msgs(p), aff = await encoreAffiche(p, '^Fond chargé'), m = (await msgs(p)).map(x => x.msg);
    R.ok(dernier(m0) === att && aff.on && aff.texte === att && J(m) === J(['Lecture de « plan-fictif.dxf »…', att]),
      'n19 : la démonstration, déjà dans l\'étude, chargée par le panneau Fond dans le croquis vide du dossier n° 2 : « ' + att + ' », encore affiché après 5,4 s, aucun autre message (' + J({msgs: m, apres: aff}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  A = await C.ouvrir(); p = A.p;
  try {
    await C.etudeEtDossier(p); await journal(p);
    await C.ouvrirCroquis(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    /* réseaux fictifs en degrés : une ligne de 30 m au centre du plan, convertie dans la page depuis le système du fond */
    const geo = await p.evaluate(() => {
      const VC = window.VCroquis, f = window.__vcEd.etat.fond, u = f.u || 1, d = f.bboxDense;
      const X = f.origine.x + (d[0] + d[2]) / 2 / u, Y = f.origine.y + (d[1] + d[3]) / 2 / u, crs = VC.crsDe(X, Y);
      const pt = (dx, dy) => VC.convertir(X + dx, Y + dy, crs, 'WGS84').slice(0, 2);
      return {crs, txt: JSON.stringify({type: 'FeatureCollection', features: [{type: 'Feature', properties: {reseau: 'EU'}, geometry: {type: 'LineString', coordinates: [pt(-15, -5), pt(0, 0), pt(15, 5)]}}]})};
    });
    await chargerPar(p, '.vc input[data-a="reseauFichier"]', 'reseaux-fictifs.geojson', geo.txt, '^Réseaux chargés');
    const r = await p.evaluate(() => {
      const f = window.__vcEd.etat.reseau; if (!f) return {att: '(aucun réseau chargé)'};
      const st = f.stats, ign = Object.keys(st.ignores || {}).filter(k => !/^(POINT|VIEWPORT|ATTDEF|SEQEND)$/.test(k));
      return {conversion: f.conversion, att: 'Réseaux chargés : ' + st.lignes + ' traits, ' + st.textes + ' textes' + (ign.length ? ' (non affiché : ' + ign.join(', ') + ')' : '') + '. Réseaux convertis : ' + f.conversion};
    });
    const m = await msgs(p), aff = await encoreAffiche(p, '^Réseaux chargés');
    R.ok(!!geo.crs && /^WGS84 vers /.test(r.conversion || '') && dernier(m) === r.att && aff.on && aff.texte === r.att,
      'n19 : réseaux en degrés chargés par le panneau Fond : « ' + r.att + ' », encore affiché après 5,4 s (' + J({crs: geo.crs, msgs: m.map(x => x.msg), apres: aff}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  A = await C.ouvrir(); p = A.p;
  try {
    await C.etudeEtDossier(p); await journal(p);
    await C.ouvrirCroquis(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    /* croquis commencé (vide, il prendrait ce plan : m253, n38) : un plan refusé ; rechargé, il est déjà dans l'étude (l'hôte l'a enregistré) et
       refusé de nouveau */
    await C.injecter(p, {el: [C.P('r1', 'regard', 60, 40)]});
    await chargerPar(p, '.vc input[data-a="fondFichier"]', 'plan-loin.dxf', LOIN, '^Ce plan est à plus');
    const m1 = (await msgs(p)).map(x => x.msg);
    await chargerPar(p, '.vc input[data-a="fondFichier"]', 'plan-loin.dxf', LOIN, '^Ce plan est à plus');
    const aff = await encoreAffiche(p, '^Ce plan est à plus'), m2 = (await msgs(p)).map(x => x.msg);
    const nb = await p.evaluate(async () => (await window.__VT.DB.byIndex('fonds', 'etudeId', window.__VT.S.etude.id)).filter(f => f.nom === 'plan-loin').length);
    const att = J(['Lecture de « plan-loin.dxf »…', REFUS]);
    R.ok(J(m1) === att && nb === 1 && aff.on && aff.texte === REFUS && J(m2) === att,
      'n19 : croquis commencé, plan à plus de 10 000 km, déjà dans l\'étude, refusé : après 5,4 s, toujours « ' + REFUS + ' », jamais « Ce plan est déjà dans l\'étude » (' + J({premier: m1, second: m2, apres: aff, fonds: nb}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  A = await C.ouvrir(); p = A.p;
  try {
    /* croquis commencé « Sans fond » du dossier « AB 106 », la démonstration déjà dans l'étude (chargée à une première ouverture du
       croquis, resté vide, donc pas enregistré) : l'avis de l'hôte, puis le message du calage (relecture de m184) */
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await C.ouvrirCroquis(p); await C.fermerCroquis(p);
    await C.ouvrirCroquis(p, {fond: false});
    await C.injecter(p, {el: [C.P('r1', 'regard', 3, 4), C.P('r2', 'regard', 15, -2)]});
    const c0 = await centreDessin(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, await demoDxf(p));
    const att = await msgFond(p, DEJA + ' Le croquis n\'était pas calé : il est posé sur la parcelle AB 106.'), m0 = await msgs(p), aff = await encoreAffiche(p, '^Fond chargé'), m = (await msgs(p)).map(x => x.msg);
    R.ok(dernier(m0) === att && aff.on && aff.texte === att && J(m) === J(['Lecture de « plan-fictif.dxf »…', att]),
      'n19 : croquis commencé « Sans fond », dossier « AB 106 », la démonstration déjà dans l\'étude chargée par le panneau Fond : l\'avis, puis le message du calage, « ' + att + ' », encore affiché après 5,4 s, aucun autre message (' + J({msgs: m, apres: aff}) + ')');
    const g = await ecarts(p, c0, 'AB 106', ['AB 106']);
    R.ok(g.etat === 'trouve' && J(g.etats) === J(['cadre']) && auMicron(g.parcelle) && auMicron(g.vise) && g.distance > 1,
      'n19 : ce croquis est posé sur la parcelle : le centre de son cadre, plus le décalage du fond, tombe sur le centre du dessin, à 1e-6 m près (' + J(g) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* ---------- n20 à n22 (m185) : cadrages sur la partie du canevas que le panneau ouvert ne cache pas ---------- */
const ajusteZone = async (p, o) => { await viderMsgs(p); await clic(p, '.vc [data-a="ajuster"]', 400); return {z: await vueZone(p, o), m: (await msgs(p)).map(x => x.msg)}; };
const CENTRE106 = ['Plan centré sur la parcelle AB 106'];
/* n20 : paysage (1280 × 800), panneau Fond ouvert à droite ; croquis vide droit, puis tourné */
async function zonePaysage(){
  for (const rot of [0, .5]){
    const A = await C.ouvrir(), p = A.p, cas = rot ? ', croquis vide tourné de 0,5 rad' : '';
    try {
      await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
      await C.ouvrirCroquis(p, {fond: false});
      if (rot) await p.evaluate(r => { const S = window.__vcEd.etat; S.doc.rot = r; S.vue.rot = r; }, rot);
      await clic(p, '.vc [data-p="calques"]', 400);
      /* croquis vide, sans fond (branche « rien » d'ajusterVue) : le point (0, 0) au centre de la partie libre, à 20 px/m */
      const t0 = await ajusteZone(p, {pt: {x: 0, y: 0}});
      R.ok(t0.z.panneau === 'calques' && t0.z.cote === 'droite' && !!t0.z.zone && auCentre(t0.z, 'pt') && t0.z.vue.s === 20 && t0.z.vue.rot === rot && !t0.m.length,
        'n20 : ' + (rot ? 'tourné : ' : '') + 'croquis vide sans fond, panneau Fond ouvert, Ajuster : le point (0, 0) au centre de la partie à gauche du panneau (à 1e-6 px), 20 px/m, sans message ('
        + J({vue: t0.z.vue, e: t0.z.pt && t0.z.pt.e, centre: t0.z.centre, zone: t0.z.zone, msgs: t0.m}) + ')');
      await chargerParPanneau(p, await demoDxf(p));
      const z1 = await vueZone(p, {ref: 'AB 106'});
      const rect = !!z1.rect && z1.cote === 'droite' && Math.abs(z1.rect.x + z1.rect.w - z1.w) <= 1 && z1.rect.y > 0 && z1.rect.y < 160 && z1.zone.w === z1.rect.x && z1.zone.h === z1.h;
      R.ok(z1.panneau === 'calques' && rect && z1.vue.rot === rot && z1.etat === 'trouve' && bienCadre(z1, 'ref') && z1.marques.length > 0 && z1.marques.every(m => dansZone(z1, m)) && z1.coins.every(m => dansZone(z1, m)),
        'n20 : paysage' + cas + ', fond chargé par le panneau Fond, ouvert à droite (la bande au-dessus de lui, trop basse, ne compte pas) : la parcelle AB 106 au centre de la partie à gauche du panneau '
        + '(à 1e-6 px), échelle de vueRepere à la taille de cette partie, marque et coins du cadre à 40 px au moins de ses bords (' + J({rect: z1.rect, zone: z1.zone, vue: z1.vue, vise: z1.ref, centre: z1.centre, marques: z1.marques, coins: z1.coins, err: z1.err}) + ')');
      await C.outil(p, {k: 'main'});
      await C.glisserSourisCv(p, {x: 400, y: 400}, {x: 520, y: 430});
      const g = await C.vue(p); await viderMsgs(p);
      const ok = await clic(p, '.vc [data-a="dossier"]', 400);
      const z2 = await vueZone(p, {ref: 'AB 106'}), m2 = (await msgs(p)).map(x => x.msg);
      R.ok(ok && !memeVue(g, z1.vue) && memeVue(z2.vue, z1.vue) && bienCadre(z2, 'ref') && z2.panneau === 'calques' && !z2.cache && J(m2) === J(CENTRE106),
        'n20 : ' + (rot ? 'tourné : ' : '') + 'après un glissé, « Aller au dossier » : la même vue, sur la partie libre ; panneau gardé ; message exact (' + J({glisse: g, vue: z2.vue, premiere: z1.vue, msgs: m2}) + ')');
      const t1 = await ajusteZone(p, {fond: true}), t2 = await ajusteZone(p, {ref: 'AB 106'});
      R.ok(!!t1.z.zone && bienCadre(t1.z, 'fond') && !t1.m.length && !!t2.z.zone && bienCadre(t2.z, 'ref') && J(t2.m) === J(CENTRE106) && t2.z.vue.rot === rot,
        'n20 : ' + (rot ? 'tourné : ' : '') + 'panneau ouvert, Ajuster : tout le fond (Vue.ajuster à la taille de la partie libre), sans message ; de nouveau : le dossier, avec le message (' + J({t1: t1.z.vue, fond: t1.z.fond, m1: t1.m, t2: t2.z.vue, ref: t2.z.ref, m2: t2.m}) + ')');
      await clic(p, '.vc [data-p="calques"]', 400);
      const f0 = await vuesBase(p);
      await clic(p, '.vc [data-a="ajuster"]', 400); const f1 = await vuesBase(p);
      await clic(p, '.vc [data-a="ajuster"]', 400); const f2 = await vuesBase(p);
      R.ok(f0.cache && f0.panneau === null && exact(f1.vue, f1.fond) && exact(f2.vue, f2.dossier) && f2.vue.rot === rot,
        'n20 : ' + (rot ? 'tourné : ' : '') + 'panneau refermé, Ajuster : tout le fond sur tout le canevas, puis le dossier, exactement (===) comme avant m185 (' + J({cache: f0.cache, panneau: f0.panneau, f1, f2}) + ')');
      /* croquis dessiné (branche dessin d'ajusterVue), panneau Fond rouvert : le centre du dessin au centre de la partie libre, échelle
         de la formule d'Ajuster ((largeur − 160) et (hauteur − 160)) à la taille de cette partie */
      await C.injecter(p, {el: [C.P('r1', 'regard', 3, 4), C.P('r2', 'regard', 15, -2)]});
      await clic(p, '.vc [data-p="calques"]', 400);
      const t3 = await ajusteZone(p, {dessin: true});
      R.ok(t3.z.panneau === 'calques' && t3.z.cote === 'droite' && !!t3.z.zone && bienCadre(t3.z, 'dessin') && t3.z.vue.rot === rot && !t3.m.length,
        'n20 : ' + (rot ? 'tourné : ' : '') + 'deux regards dessinés, panneau Fond ouvert, Ajuster : le centre du dessin au centre de la partie libre (à 1e-6 px), échelle d\'Ajuster à la taille '
        + 'de cette partie, sans message (' + J({vue: t3.z.vue, dessin: t3.z.dessin, centre: t3.z.centre, zone: t3.z.zone, msgs: t3.m, err: t3.z.err}) + ')');
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
}
/* n21 : portrait (820 × 1180), panneau Fond ouvert en bas */
async function zonePortrait(){
  const PORTRAIT = {viewport: {width: 820, height: 1180}};
  let A = await C.ouvrir(PORTRAIT), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await C.ouvrirCroquis(p);
    const z0 = await vueZone(p, {ref: 'AB 106'});
    await clic(p, '.vc [data-p="calques"]', 400); await viderMsgs(p);
    const ok = await clic(p, '.vc [data-a="dossier"]', 400);
    const z1 = await vueZone(p, {ref: 'AB 106'}), m1 = (await msgs(p)).map(x => x.msg);
    const rect = !!z1.rect && z1.cote === 'bas' && z1.rect.x === 0 && z1.rect.w === z1.w && Math.abs(z1.rect.y + z1.rect.h - z1.h) <= 1 && z1.zone.h === z1.rect.y && z1.zone.w === z1.w;
    R.ok(ok && z0.cache && !z0.zone && rect && bienCadre(z1, 'ref') && z1.marques.length > 0 && z1.marques.every(m => dansZone(z1, m)) && z1.coins.every(m => dansZone(z1, m)) && J(m1) === J(CENTRE106),
      'n21 : portrait 820 × 1180, panneau Fond ouvert en bas : « Aller au dossier » : la parcelle au centre de la partie au-dessus du panneau (à 1e-6 px), échelle de vueRepere à sa taille, '
      + 'marque et coins du cadre au-dessus du panneau, à 40 px au moins des bords ; message exact (' + J({rect: z1.rect, zone: z1.zone, vue: z1.vue, ouverture: z0.vue, vise: z1.ref, centre: z1.centre, marques: z1.marques, coins: z1.coins, msgs: m1, err: z1.err}) + ')');
    await C.outil(p, {k: 'main'});
    await C.glisserSourisCv(p, {x: 300, y: 250}, {x: 380, y: 300});
    const t1 = await ajusteZone(p, {ref: 'AB 106'}), t2 = await ajusteZone(p, {fond: true});
    R.ok(!!t1.z.zone && bienCadre(t1.z, 'ref') && J(t1.m) === J(CENTRE106) && !!t2.z.zone && bienCadre(t2.z, 'fond') && !t2.m.length,
      'n21 : après un glissé, Ajuster : le dossier sur la partie libre, avec le message ; de nouveau : tout le fond sur la partie libre, sans message (' + J({t1: t1.z.vue, ref: t1.z.ref, m1: t1.m, t2: t2.z.vue, fond: t2.z.fond, m2: t2.m}) + ')');
    await frappe(p, 'AB 0104');
    const r1 = await pastilles(p), s0 = (await C.vue(p)).s, q = r1.length ? {x: parseFloat(r1[0].x), y: parseFloat(r1[0].y)} : {x: NaN, y: NaN};
    await clic(p, '.vc .vc-res [data-a="resultat"]', 300);
    const z3 = await vueZone(p, {pt: q});
    await clic(p, '.vc [data-a="zoomp"]', 300);
    const s1 = (await C.vue(p)).s;
    await clic(p, '.vc .vc-res [data-a="resultat"]', 300);
    const z4 = await vueZone(p, {pt: q});
    R.ok(r1.length === 1 && s0 < 30 && !!z3.zone && auCentre(z3, 'pt') && z3.vue.s === 45 && s1 > 45 && !!z4.zone && auCentre(z4, 'pt') && z4.vue.s === s1,
      'n21 : pastille de « Chercher sur le plan » (« AB 0104 ») : le texte au centre de la partie libre, 45 px/m (depuis ' + (s0 && s0.toFixed(2)) + ') ; après un zoom avant, la pastille de nouveau : '
      + 'au centre, échelle gardée (' + J({pastille: r1[0] || null, z3: z3.vue, e3: z3.pt && z3.pt.e, s1, z4: z4.vue, e4: z4.pt && z4.pt.e, centre: z3.centre}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  A = await C.ouvrir(PORTRAIT); p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await ouvrirSur(p, DOUTE);
    await clic(p, '.vc [data-p="calques"]', 400);
    const b0 = await barre(p);
    await clic(p, '.vc .vc-aide [data-a="ouEst"][data-i="1"]');
    const z5 = await vueZone(p, {cand: 1});
    await clic(p, '.vc .vc-aide [data-a="ouEstTout"]');
    const z6 = await vueZone(p, {fond: true}), b6 = await barre(p);
    R.ok(b0.visible && b0.pastilles.length === 2 && !!z5.zone && bienCadre(z5, 'cand') && !!z5.coinsCand && z5.coinsCand.every(m => dansZone(z5, m)) && !!z6.zone && bienCadre(z6, 'fond') && b6.visible,
      'n21 : deux « 106 », panneau Fond ouvert : la pastille 2 de « Où est … ? » cadre ce candidat au centre de la partie libre (vueRepere à sa taille), son cadre au-dessus du panneau ; '
      + '« Tout le plan » : tout le fond sur la partie libre, barre gardée (' + J({barre: b0.pastilles.length, z5: z5.vue, cand: z5.cand, coins: z5.coinsCand, z6: z6.vue, fond: z6.fond, centre: z6.centre, err: z5.err || z6.err}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n22 : à l'ouverture d'un croquis, tout le canevas, même si le panneau du croquis précédent est encore affiché (l'éditeur est gardé
   par l'application entre deux croquis ; le panneau ne se ferme qu'après le cadrage) ; par le parcours de l'application */
async function zoneOuverture(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'});
    await C.ouvrirCroquis(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await C.fermerCroquis(p);
    const avant = await p.evaluate(() => { const h = window.__VT.VC.hote, pan = h && h.querySelector('.vc-panneau'); return {affiche: !!pan && !pan.hidden, panneau: window.__vcEd.etat.panneau}; });
    await C.ouvrirCroquis(p);
    const e = await etat(p, 'AB 106'), z = await vueZone(p, {});
    R.ok(avant.affiche && avant.panneau === 'calques' && !!e.rep && e.rep.etat === 'trouve' && memeVue(e.vue, e.attendue) && z.cache && z.panneau === null,
      'n22 : croquis fermé panneau Fond ouvert, puis rouvert : vue de vueRepere sur tout le canevas (comme n1), panneau fermé ensuite (' + J({avant, vue: e.vue, attendue: e.attendue, cache: z.cache, panneau: z.panneau}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n23 (m185, C1 de sa relecture) : petit écran couché, panneau en bas qui ne laisse au-dessus de lui qu'une partie de moins de 320 px de
   haut ; Ajuster sur un dessin y ramène sa marge à la moitié de la partie (avant cette correction, il gardait 160 px de marge : le
   dessin n'était plus qu'un point). Gestes réels : toucher d'un regard (sa fiche s'ouvre en bas), toucher du bouton Ajuster. */
async function toucherBouton(p, sel){
  const q = await p.evaluate(sel => {
    const b = document.querySelector(sel); if (!b) return null;
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, e = document.elementFromPoint(x, y);
    return {x, y, ok: !!e && (e === b || b.contains(e))};
  }, sel);
  if (!q || !q.ok) return false;
  await p.touchscreen.tap(q.x, q.y); await C.pause(p, 400);
  return true;
}
async function zonePetite(){
  for (const vp of [{width: 667, height: 375}, {width: 760, height: 540}]){
    const A = await C.ouvrir({viewport: vp}), p = A.p, taille = vp.width + ' × ' + vp.height;
    try {
      await C.etudeEtDossier(p, {}); await journal(p);
      await C.ouvrirCroquis(p, {fond: false});
      await C.injecter(p, {el: [C.P('r1', 'regard', 3, 4), C.P('r2', 'regard', 15, -2)]});
      /* panneau fermé : la vue d'avant m185, exactement */
      const ok0 = await toucherBouton(p, '.vc [data-a="ajuster"]');
      const f = await vueZone(p, {dessin: true});
      R.ok(ok0 && f.cache && f.panneau === null && !f.zone && !!f.dessin && f.vue.cx === f.dessin.q.x && f.vue.cy === f.dessin.q.y && f.vue.s === f.dessin.s,
        'n23 : ' + taille + ', panneau fermé, Ajuster sur deux regards : la vue d\'avant m185 (formule d\'Ajuster sur tout le canevas), exactement (===) ('
        + J({vue: f.vue, dessin: f.dessin, err: f.err}) + ')');
      /* fiche d'un regard ouverte en bas par un toucher, puis Ajuster : le dessin au centre de la partie libre, qui fait moins de 320 px
         de haut (marge ramenée à sa moitié) ; sa boîte en occupe au moins la moitié dans le sens qui la limite ; regards dedans */
      await C.toucher(p, 3, 4); await viderMsgs(p);
      const ok1 = await toucherBouton(p, '.vc [data-a="ajuster"]');
      const z = await vueZone(p, {dessin: true}), m = (await msgs(p)).map(x => x.msg);
      const pts = await p.evaluate(() => { const S = window.__vcEd.etat; return S.doc.el.filter(e => e.k === 'pt').map(e => S.vue.ecran(e.x, e.y)); });
      const d = z.dessin, part = !!d && !!z.zone ? Math.max(2 * d.hw * z.vue.s / z.zone.w, 2 * d.hh * z.vue.s / z.zone.h) : 0;
      R.ok(ok1 && z.panneau === 'fiche' && z.cote === 'bas' && !!z.zone && z.zone.h < 320 && bienCadre(z, 'dessin') && part >= .5 - 1e-9 && pts.length === 2 && pts.every(q => dansZone(z, q)) && !m.length,
        'n23 : ' + taille + ', fiche d\'un regard ouverte en bas (partie libre de ' + (z.zone ? z.zone.h.toFixed(1) : '?') + ' px de haut), Ajuster : le centre du dessin au centre '
        + 'de la partie (à 1e-6 px), marge d\'Ajuster ramenée à la moitié de la partie (le dessin, marge de 4 m comprise, en occupe au moins la moitié), les deux regards '
        + 'dedans, à 40 px au moins de ses bords, sans message (' + J({rect: z.rect, zone: z.zone, vue: z.vue, dessin: d, centre: z.centre, part, regards: pts, msgs: m, err: z.err}) + ')');
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
}

/* ---------- n24 à n27 (m209) : repli sur l'adresse du dossier quand la parcelle manque ; ouvrirCroquis avec o.repli (rien défait) ---------- */
/* cinq « 12 » (n° de voirie), chacun dans sa parcelle, aucune voie */
const CINQ12 = dxf([[0, 0], [200, 0], [400, 0], [0, 200], [200, 200]].map(([x, y]) => parc(x, y, x + 20, y + 30) + texte('NUMVOIE', '12', x + 8, y + 15, 2)));
/* un seul n° de voirie, le 2, dans sa parcelle, aucune voie (lecture douteuse « 2 - 12 » : seul le 2 est sur le plan) */
const SEUL2 = dxf([parc(0, 0, 20, 30) + texte('NUMVOIE', '2', 8, 15, 2)]);
/* repérage du dossier calculé dans la page (VCroquis.repererDossier sur la cible et l'adresse du croquis) : ses marques à l'écran ;
   avant m209, sans repererDossier, aucune */
const marquesAdr = p => p.evaluate(() => {
  const S = window.__vcEd.etat, VC = window.VCroquis; if (!VC.repererDossier) return {etat: 'absent', source: '', ecran: []};
  const r = VC.repererDossier(S.fond, S.cible, S.doc.adresse, VC.decalageFond(S.fond, S.doc) || {x: 0, y: 0});
  return {etat: r.etat, source: r.source || '', ecran: (r.marques || []).map(m => S.vue.ecran(m.x, m.y))};
});
/* n24 (T1, T12) : sans référence, « 12 rue Fictive » ; puis Ajuster */
async function repliAdresse(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await journal(p);
    await C.ouvrirCroquis(p, {repli: true});
    const e = await etat(p, 'AB 106'), a = await marquesAdr(p), m = (await msgs(p)).map(x => x.msg), q = a.ecran[0];
    R.ok(!!e.rep && e.rep.etat === 'trouve' && e.rep.source === 'adresse' && e.rep.ms === 4000 && memeVue(e.vue, e.attendue) && dansCanevas(q, e) && J(m) === J(['Plan centré sur le 12 rue Fictive']),
      'n24 : dossier sans référence (« 12 rue Fictive »), première ouverture : plan centré sur l\'adresse, vue de la parcelle AB 106 (vueRepere calculé dans la page), '
      + 'marque du 12 dans le canevas, message exact « Plan centré sur le 12 rue Fictive » (4 s) (' + J({rep: e.rep, vue: e.vue, attendue: e.attendue || e.err, q, msgs: m}) + ')');
    const o1 = q ? await orange(p, q) : 0, ci = await p.evaluate(() => window.__vcEd.etat.chercheInit);
    await clic(p, '.vc [data-p="calques"]', 400); const ch = await champ(p); await clic(p, '.vc [data-p="calques"]', 300);
    R.ok(e.repere && o1 >= 6 && ci === null && ch.val === '', 'n24 : cercle orange autour du 12 (' + o1 + ' points sur 8), « Chercher sur le plan » vide (' + J({chercheInit: ci, champ: ch.val}) + ')');
    /* T12 : Ajuster d'un croquis vide cadré sur l'adresse : tout le plan, sans message ; de nouveau : l'adresse */
    const ajuste = async () => { await viderMsgs(p); await clic(p, '.vc [data-a="ajuster"]', 400); return {e: await etat(p, 'AB 106'), m: (await msgs(p)).map(x => x.msg)}; };
    const t1 = await ajuste(), t2 = await ajuste();
    R.ok(memeVue(t1.e.vue, t1.e.base) && !t1.m.length && memeVue(t2.e.vue, t2.e.attendue) && t2.e.repere && J(t2.m) === J(['Plan centré sur le 12 rue Fictive']),
      'n24 : Ajuster : tout le plan, sans message ; de nouveau : l\'adresse (vue de la parcelle AB 106, cercle, message exact) ('
      + J({t1: {vue: t1.e.vue, base: t1.e.base, msgs: t1.m}, t2: {vue: t2.e.vue, attendue: t2.e.attendue, repere: t2.e.repere, msgs: t2.m}}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n25 (T2 à T4) : parcelle introuvable ou référence illisible : l'adresse, suivie de ce qui manque ; parcelle trouvée : elle l'emporte */
async function repliParcelleManquante(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await journal(p);
    const cas = [
      {ref: 'AB 999', vise: 'AB 106', src: 'adresse', ms: 6000, msg: 'Plan centré sur le 12 rue Fictive ; parcelle AB 999 introuvable sur ce plan', dossier: 'Dossier : 12 rue Fictive · AB 999'},
      {ref: 'AB 998, AB 999', vise: 'AB 106', src: 'adresse', ms: 6000, msg: 'Plan centré sur le 12 rue Fictive ; parcelles AB 998 et AB 999 introuvables sur ce plan', dossier: 'Dossier : 12 rue Fictive · AB 998 et AB 999'},
      {ref: 'x', vise: 'AB 106', src: 'adresse', ms: 6000, msg: 'Plan centré sur le 12 rue Fictive ; référence cadastrale « x » non reconnue', dossier: 'Dossier : 12 rue Fictive · x (référence non reconnue)'},
      {ref: 'AB 101', vise: 'AB 101', src: 'parcelle', ms: 4000, msg: 'Plan centré sur la parcelle AB 101', dossier: 'Dossier : 12 rue Fictive · AB 101'}];
    for (const k of cas){
      await refDossier(p, k.ref); await viderMsgs(p);
      await C.ouvrirCroquis(p, {repli: true});
      const e = await etat(p, k.vise), m = (await msgs(p)).map(x => x.msg);
      await clic(p, '.vc [data-p="calques"]', 400); const ch = await champ(p), f = await panneauFond(p);
      R.ok(!!e.rep && e.rep.etat === 'trouve' && (e.rep.source || 'parcelle') === k.src && e.rep.ms === k.ms && memeVue(e.vue, e.attendue) && J(m) === J([k.msg]) && ch.val === '' && f.dossier === k.dossier && f.puce === 'Aller au dossier',
        'n25 : « ' + k.ref + ' » : vue de la parcelle ' + k.vise + ', message exact « ' + k.msg + ' » (' + k.ms / 1000 + ' s), « Chercher » vide ; panneau Fond : « ' + k.dossier + ' » et la puce ('
        + J({rep: e.rep, vue: e.vue, attendue: e.attendue || e.err, msgs: m, champ: ch.val, dossier: f.dossier, puce: f.puce}) + ')');
      await C.fermerCroquis(p);
    }
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n26 (T5, T8, T9, T11) : adresse introuvable, douteuse, à plus de 4 endroits ; fond sans n° de voirie */
async function repliIntrouvableOuDouteux(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {adresse: '99 rue Fictive'}); await journal(p);
    await C.ouvrirCroquis(p, {repli: true});
    const e = await etat(p, null), m = (await msgs(p)).map(x => x.msg);
    await clic(p, '.vc [data-p="calques"]', 400); const ch1 = await champ(p); await frappe(p, '99'); const ch2 = await champ(p);
    R.ok(!!e.rep && e.rep.etat === 'rien' && e.rep.source === 'adresse' && e.rep.ms === 6000 && memeVue(e.vue, e.base) && J(m) === J(['99 rue Fictive introuvable sur ce plan : Fond > Chercher sur le plan'])
      && ch1.val === '99' && ch1.html === ch2.html && !!ch2.html,
      'n26 : « 99 rue Fictive », sans référence : vue d\'ajusterVue, message exact (6 s) ; « Chercher sur le plan » vaut « 99 », sa liste est celle d\'une frappe ('
      + J({rep: e.rep, vue: e.vue, base: e.base, msgs: m, ch1, ch2}) + ')');
    await C.fermerCroquis(p);
    for (const adr of ['12 allée des Essais', '12 avenue Inconnue', '12']){
      await adresseDossier(p, adr); await viderMsgs(p);
      await C.ouvrirCroquis(p, {repli: true});
      const e1 = await etat(p, 'AB 106'), b = await barre(p), m1 = (await msgs(p)).map(x => x.msg);
      await clic(p, '.vc .vc-aide [data-a="ouEst"][data-i="0"]', 400);
      const e2 = await etat(p, 'AB 106'), b2 = await barre(p);
      R.ok(!!e1.rep && e1.rep.etat === 'doute' && e1.rep.source === 'adresse' && memeVue(e1.vue, e1.base) && !m1.length && b.visible && b.titre === 'Où est le ' + adr + ' ?'
        && J(b.pastilles) === J([{t: '1 · près de RUE FICTIVE', pressed: 'false'}]) && b.tout === 'Tout le plan' && b.fermer === 'Fermer'
        && memeVue(e2.vue, e2.attendue) && b2.pastilles.length === 1 && b2.pastilles[0].pressed === 'true',
        'n26 : « ' + adr + ' » : doute, vue d\'ajusterVue, aucun message, barre « Où est le ' + adr + ' ? » (une pastille « 1 · près de RUE FICTIVE », « Tout le plan », « Fermer ») ; '
        + 'la pastille touchée : vue de la parcelle AB 106 (' + J({rep: e1.rep, vue: e1.vue, base: e1.base, msgs: m1, barre: b, apres: {vue: e2.vue, attendue: e2.attendue, pastilles: b2.pastilles}}) + ')');
      await C.fermerCroquis(p);
    }
    /* lecture douteuse (reprise du 18 déc.) : « Machin 2 - 12 », un complément inconnu ; le 2 et le 12, deux pastilles, aucune choisie */
    await adresseDossier(p, 'Machin 2 - 12 rue Fictive'); await viderMsgs(p);
    await C.ouvrirCroquis(p, {repli: true});
    const e6 = await etat(p, null), b6 = await barre(p), m6 = (await msgs(p)).map(x => x.msg);
    const i12 = b6.pastilles.findIndex(x => / · n° 12 · /.test(x.t)), libs6 = b6.pastilles.map(x => x.t.replace(/^\d+ · /, '')).sort();
    if (i12 >= 0) await clic(p, '.vc .vc-aide [data-a="ouEst"][data-i="' + i12 + '"]', 400);
    const e7 = await etat(p, 'AB 106'), b7 = await barre(p);
    R.ok(!!e6.rep && e6.rep.etat === 'doute' && e6.rep.source === 'adresse' && memeVue(e6.vue, e6.base) && !m6.length && b6.visible && b6.titre === 'Où est le 2 - 12 rue Fictive ?'
      && J(libs6) === J(['n° 12 · près de RUE FICTIVE', 'n° 2 · près de RUE FICTIVE']) && J(b6.pastilles.map(x => x.t.split(' · ')[0])) === J(['1', '2'])
      && b6.pastilles.every(x => x.pressed === 'false') && i12 >= 0 && memeVue(e7.vue, e7.attendue) && !!b7.pastilles[i12] && b7.pastilles[i12].pressed === 'true',
      'n26 : « Machin 2 - 12 rue Fictive » (lecture douteuse) : doute, vue d\'ajusterVue, aucun message, barre « Où est le 2 - 12 rue Fictive ? », pastilles 1 et 2, '
      + '« n° 2 » et « n° 12 » près de RUE FICTIVE, aucune choisie ; celle du 12 touchée : vue de la parcelle AB 106 ('
      + J({rep: e6.rep, vue: e6.vue, base: e6.base, msgs: m6, barre: b6, apres: {vue: e7.vue, attendue: e7.attendue, pastilles: b7.pastilles}}) + ')');
    await C.fermerCroquis(p);
    /* lecture douteuse, un seul de ses n° sur le plan (seconde reprise du 18 déc.) : la pastille dit lequel, « 1 · n° 2 » */
    await adresseDossier(p, 'Machin 2 - 12 rue Fictive'); await viderMsgs(p);
    await ouvrirSur(p, SEUL2);
    const e8 = await etat(p, null), b8 = await barre(p);
    R.ok(!!e8.rep && e8.rep.etat === 'doute' && e8.rep.source === 'adresse' && b8.visible && b8.titre === 'Où est le 2 - 12 rue Fictive ?'
      && J(b8.pastilles.map(x => x.t)) === J(['1 · n° 2']),
      'n26 : « Machin 2 - 12 rue Fictive », le seul 2 sur le plan : doute, barre « Où est le 2 - 12 rue Fictive ? », une pastille « 1 · n° 2 » ('
      + J({rep: e8.rep, barre: b8}) + ')');
    await C.fermerCroquis(p);
    /* cinq « 12 », aucune voie : barre de renvoi, « Chercher » prérempli « 12 » */
    await adresseDossier(p, '12 rue Fictive'); await viderMsgs(p);
    await ouvrirSur(p, CINQ12);
    const e3 = await etat(p, null), b3 = await barre(p), m3 = (await msgs(p)).map(x => x.msg);
    await clic(p, '.vc [data-p="calques"]', 400); const ch3 = await champ(p); await frappe(p, '12'); const ch4 = await champ(p);
    R.ok(!!e3.rep && e3.rep.etat === 'doute' && e3.rep.source === 'adresse' && memeVue(e3.vue, e3.base) && !m3.length && b3.visible
      && b3.texte === 'Le 12 rue Fictive figure à 5 endroits du plan : Fond > Chercher sur le plan' && !b3.pastilles.length && b3.fermer === 'Fermer'
      && ch3.val === '12' && ch3.html === ch4.html && nbResultats(ch4.html) === 5,
      'n26 : cinq « 12 », aucune voie : barre « Le 12 rue Fictive figure à 5 endroits du plan : Fond > Chercher sur le plan » et « Fermer », aucun message ; « Chercher » prérempli « 12 » (cinq résultats) ('
      + J({rep: e3.rep, vue: e3.vue, base: e3.base, msgs: m3, barre: b3, ch3: ch3.val, n: nbResultats(ch4.html)}) + ')');
    await C.fermerCroquis(p);
    /* fond sans n° de voirie (DOUTE) : ni repli, ni ligne « Dossier », ni puce */
    await viderMsgs(p);
    await ouvrirSur(p, DOUTE);
    const e5 = await etat(p, null), m5 = (await msgs(p)).map(x => x.msg);
    await clic(p, '.vc [data-p="calques"]', 400); const f5 = await panneauFond(p);
    R.ok(!!e5.rep && e5.rep.etat === 'rien' && (e5.rep.source || 'parcelle') === 'parcelle' && memeVue(e5.vue, e5.base) && !m5.length && !e5.ouEst && f5.dossier === null && f5.puce === null,
      'n26 : fond sans n° de voirie, sans référence : pas de repli (vue d\'ajusterVue, aucun message, ni barre), ni ligne « Dossier » ni puce ('
      + J({rep: e5.rep, vue: e5.vue, base: e5.base, msgs: m5, dossier: f5.dossier, puce: f5.puce}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n27 (T13, T11) : « Sans fond », sans référence, la démonstration chargée par le panneau Fond ; puis « Aller au dossier » */
async function repliFondCharge(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await C.ouvrirCroquis(p, {fond: false, repli: true}); await journal(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, await demoDxf(p));
    const e = await etat(p, 'AB 106'), z = await vueZone(p, {ref: 'AB 106'}), der = dernier(await msgs(p)), att = await msgFond(p, '. Plan centré sur le 12 rue Fictive');
    R.ok(der === att && !!e.rep && e.rep.etat === 'trouve' && e.rep.source === 'adresse' && !!z.zone && bienCadre(z, 'ref'),
      'n27 : « Sans fond », sans référence, fond chargé par le panneau Fond : message « ' + att + ' », la parcelle AB 106 cadrée sur la partie du canevas que le panneau ne cache pas ('
      + J({der, rep: e.rep, vue: z.vue, zone: z.zone, vise: z.ref, centre: z.centre}) + ')');
    const a = await panneauFond(p);
    await ajusterVueEd(p); const v0 = await C.vue(p); await viderMsgs(p);
    const ok = await clic(p, '.vc [data-a="dossier"]', 400);
    const z2 = await vueZone(p, {ref: 'AB 106'}), m2 = (await msgs(p)).map(x => x.msg), e2 = await etat(p, null);
    R.ok(a.dossier === 'Dossier : 12 rue Fictive' && a.puce === 'Aller au dossier' && a.puceBouton && a.ordre && ok && !!z2.zone && bienCadre(z2, 'ref') && !memeVue(v0, z2.vue)
      && e2.repere && J(m2) === J(['Plan centré sur le 12 rue Fictive']) && z2.panneau === 'calques',
      'n27 : panneau Fond : ligne « Dossier : 12 rue Fictive » et puce « Aller au dossier » ; après Ajuster, la puce : la parcelle AB 106 cadrée sur la partie libre, cercle, message exact, '
      + 'panneau gardé (' + J({dossier: a.dossier, puce: a.puce, ordre: a.ordre, vue: z2.vue, zone: z2.zone, vise: z2.ref, msgs: m2, panneau: z2.panneau}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* n28 (m209, garde des tests d'avant) : dossier sans référence ouvert par C.ouvrirCroquis sans o.repli (repli défait par sansRepli) :
   plus aucun dessin du canevas ensuite, comme sur c08d4a0 où rien ne se repère ; la minuterie du cercle du repli (3 s) redessinait le
   plan après coup, et equipements c8 comptait deux dessins dans sa fenêtre de 300 ms. m265 : le compteur se pose après deux images de
   suite ; sous la charge, le dernier dessin de l'ouverture, demandé avant lui, tombait après et comptait */
async function repliDefait(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p);
    await p.evaluate(() => new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f))));
    await p.evaluate(() => { window.__dessinsN28 = []; window.__t0N28 = performance.now(); const f = CanvasRenderingContext2D.prototype.fillText;
      CanvasRenderingContext2D.prototype.fillText = function(){ window.__dessinsN28.push(Math.round(performance.now() - window.__t0N28)); return f.apply(this, arguments); }; });
    await C.pause(p, 4000);
    const d = await p.evaluate(() => window.__dessinsN28.slice()), e = await p.evaluate(() => { const S = window.__vcEd.etat; return {reperage: S.reperage, repere: S.repere}; });
    R.ok(!d.length && !e.reperage && !e.repere, 'n28 : dossier sans référence ouvert par C.ouvrirCroquis (repli défait pour les tests d\'avant m209) : aucun dessin '
      + 'du canevas dans les 4 s qui suivent, la minuterie du cercle annulée (' + J({dessins: d.length, premiers: d.slice(0, 3), reperage: e.reperage, repere: e.repere}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* ---------- n29 à n31 (m213) : panneau ouvert, « + », « − » et « Voir » visent la partie libre (limites 1 et 5 de m185) ---------- */
const PAYSAGE = {width: 1280, height: 800}, DEBOUT = {width: 820, height: 1180};
const dims = vp => vp.width + ' × ' + vp.height;
const pres = (a, b, tol) => !!a && !!b && Math.abs(a.x - b.x) <= tol && Math.abs(a.y - b.y) <= tol;
/* objet du croquis à l'écran (pixels du canevas) ; objet amené au point (tx, ty) du canevas, échelle et rotation gardées */
const ecranEl = (p, id) => p.evaluate(id => { const S = window.__vcEd.etat, e = S.doc.el.filter(x => x.id === id)[0]; return e ? S.vue.ecran(e.x, e.y) : null; }, id);
const amenerEl = (p, id, tx, ty) => p.evaluate(([id, tx, ty]) => {
  const S = window.__vcEd.etat, v = S.vue, e = S.doc.el.filter(x => x.id === id)[0], q = v.monde(tx, ty);
  v.cx += e.x - q.x; v.cy += e.y - q.y; window.__vcEd.redessiner();
}, [id, tx, ty]);
/* n29 (T1, T2, D1, D3, T4) : parcelle du dossier cadrée par « Aller au dossier », panneau Fond ouvert (à droite en 1280 × 800, en bas en
   820 × 1180) ; à chaque appui sur « + » ou « − », le point visé (centre de vueRepere) reste au centre de la partie libre (à 1e-3 px ;
   T1 : à 1 px près), échelle × 1,5 ou ÷ 1,5. Avant m213, le centre du canevas restait en place : hors du plan au 3e « + » en paysage, au
   2e en portrait. Molette, panneau ouvert (D3, inchangée) : le point du plan sous le pointeur reste en place. Panneau refermé : « + »
   et « − » gardent le centre du canevas, exactement (===). */
async function zoomZone(){
  for (const [vp, suite] of [[PAYSAGE, ['zoomp', 'zoomp', 'zoomp']], [DEBOUT, ['zoomp', 'zoomp', 'zoomm', 'zoomm', 'zoomm']]]){
    const A = await C.ouvrir({viewport: vp}), p = A.p, t = dims(vp);
    try {
      await C.etudeEtDossier(p, {refCad: 'AB 106'});
      await C.ouvrirCroquis(p);
      await clic(p, '.vc [data-p="calques"]', 400);
      const ok = await clic(p, '.vc [data-a="dossier"]', 400);
      const z0 = await vueZone(p, {ref: 'AB 106'}), q = z0.ref ? z0.ref.q : {x: NaN, y: NaN}, pas = [];
      let s = z0.vue.s;
      for (const a of suite){
        await clic(p, '.vc [data-a="' + a + '"]', 300);
        const z = await vueZone(p, {pt: q}); s = s * (a === 'zoomp' ? 1.5 : 1 / 1.5);
        pas.push({a: a === 'zoomp' ? '+' : '−', e: z.pt ? z.pt.e : null, centre: z.centre, s: z.vue.s, att: s, zone: !!z.zone, plan: dansCanevas(z.pt && z.pt.e, z)});
      }
      R.ok(ok && bienCadre(z0, 'ref') && pas.length === suite.length && pas.every(x => x.zone && pres(x.e, x.centre, 1e-3) && Math.abs(x.s - x.att) <= 1e-9 * x.att),
        'n29 : ' + t + ', panneau Fond ouvert ' + (z0.cote === 'bas' ? 'en bas' : 'à droite') + ', parcelle cadrée par « Aller au dossier », puis ' + pas.map(x => x.a).join(' ')
        + ' : à chaque appui, le point visé reste au centre de la partie libre (à 1e-3 px), échelle × 1,5 ou ÷ 1,5 (' + J({centre: z0.centre, vue: z0.vue, pas: pas.map(x => ({a: x.a, e: x.e, s: x.s, plan: x.plan}))}) + ')');
      /* molette, panneau ouvert : autour du pointeur, comme avant (D3) */
      const m = {x: Math.round(z0.centre.x + 60), y: Math.round(z0.centre.y + 40)}, mp = await C.pageCv(p, m);
      await C.surLePlan(p, mp, 'la molette');
      const w0 = await p.evaluate(([x, y]) => window.__vcEd.etat.vue.monde(x, y), [m.x, m.y]), s0 = (await C.vue(p)).s;
      await p.mouse.move(mp.x, mp.y); await p.mouse.wheel(0, -100); await C.pause(p, 300);
      const e1 = await p.evaluate(([x, y]) => window.__vcEd.etat.vue.ecran(x, y), [w0.x, w0.y]), s1 = (await C.vue(p)).s;
      R.ok(s1 > s0 && pres(e1, m, 1e-6), 'n29 : ' + t + ', molette, panneau ouvert : le point du plan sous le pointeur reste en place (à 1e-6 px), comme avant (' + J({m, e1, s0, s1}) + ')');
      /* panneau refermé : « + » puis « − » gardent le centre du canevas, exactement (===) */
      await clic(p, '.vc [data-p="calques"]', 400);
      const v0 = await vueZone(p, {}); await clic(p, '.vc [data-a="zoomp"]', 300);
      const v1 = await C.vue(p); await clic(p, '.vc [data-a="zoomm"]', 300);
      const v2 = await C.vue(p);
      R.ok(v0.cache && !v0.zone && v1.cx === v0.vue.cx && v1.cy === v0.vue.cy && v1.s === v0.vue.s * 1.5 && v2.cx === v0.vue.cx && v2.cy === v0.vue.cy && v2.s === v1.s * (1 / 1.5),
        'n29 : ' + t + ', panneau refermé : « + » puis « − » gardent le centre du canevas, exactement (===), comme avant m213 (' + J({v0: v0.vue, v1, v2}) + ')');
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
}
/* n30 (T3, D2) : WC sans méthode (« À compléter » de Contrôles), vue de 20 px/m centrée ailleurs ; « Voir » : le WC choisi, sa fiche
   ouverte, au centre de la partie libre (à 1e-6 px), 40 px/m (avant m213 : au centre du canevas ; en portrait, glissé à 70 px au-dessus
   de la fiche) ; puis un regard amené sous la fiche et choisi (ed.selectionner) : rendreVisible le ramène dans la partie libre, à 70 px
   du bord de la fiche, l'autre coordonnée gardée (à 1e-6 px ; comme avant m213 dans ces deux dispositions). */
async function voirZone(){
  for (const vp of [PAYSAGE, DEBOUT]){
    const A = await C.ouvrir({viewport: vp}), p = A.p, t = dims(vp);
    try {
      await C.etudeEtDossier(p, {});
      await C.ouvrirCroquis(p, {fond: false});
      await C.injecter(p, {el: [C.P('w1', 'wc', 30, 20, {meth: []}), C.P('r1', 'regard', 0, 0)]});
      await C.regler(p, 0, 0, 20);
      await clic(p, '.vc [data-p="controles"]', 400);
      const ok = await clic(p, '.vc .vc-pcorps [data-a="voir"][data-id="w1"]', 400);
      const z = await vueZone(p, {pt: {x: 30, y: 20}}), sel = await p.evaluate(() => window.__vcEd.etat.sel && window.__vcEd.etat.sel.id);
      R.ok(ok && sel === 'w1' && z.panneau === 'fiche' && !!z.zone && auCentre(z, 'pt') && z.vue.s === 40,
        'n30 : ' + t + ', « Voir » de Contrôles sur un WC sans méthode : le WC choisi, sa fiche ouverte, au centre de la partie libre (à 1e-6 px), 40 px/m ('
        + J({ok, sel, panneau: z.panneau, e: z.pt && z.pt.e, centre: z.centre, zone: z.zone, vue: z.vue}) + ')');
      /* regard amené sous la fiche (au milieu de son rectangle), puis choisi : à 70 px du bord de la fiche, dans la partie libre */
      const r = z.rect, sous = r ? {x: r.x + r.w / 2, y: r.y + r.h / 2} : {x: NaN, y: NaN};
      await amenerEl(p, 'r1', sous.x, sous.y);
      const e0 = await ecranEl(p, 'r1');
      await p.evaluate(() => window.__vcEd.selectionner('r1')); await C.pause(p, 200);
      const z2 = await vueZone(p, {}), e1 = await ecranEl(p, 'r1');
      const att = !z2.zone || !e0 ? null : z2.cote === 'bas' ? {x: e0.x, y: z2.zone.y + z2.zone.h - 70} : {x: z2.zone.x + z2.zone.w - 70, y: e0.y};
      R.ok(pres(e0, sous, 1e-6) && z2.panneau === 'fiche' && pres(e1, att, 1e-6),
        'n30 : ' + t + ', un regard sous la fiche, choisi : rendreVisible le ramène dans la partie libre, à 70 px du bord de la fiche, l\'autre coordonnée gardée (à 1e-6 px) ('
        + J({sous: e0, e1, att, zone: z2.zone}) + ')');
      /* n32 (D5, reprise de m213) : le regard choisi, sa fiche ouverte, à 70 px du bord de la fiche ; « + » : zoom autour du centre de la
         partie libre (D1), puis rendreVisible : le regard reste à 70 px du bord, l'autre coordonnée écartée du centre × 1,5, échelle × 1,5
         (avant la reprise : sous la fiche dès le 1er appui, y = 695 > 640 en 820 × 1180, x = 982,5 > 870 en 1280 × 800) ; « − » : autour
         du centre de la partie libre, rien ne glisse ; le regard choisi ramené sous la fiche, « + » ne va pas le chercher (D1) */
      const c = z2.centre, s2 = z2.vue.s;
      await clic(p, '.vc [data-a="zoomp"]', 300);
      const z3 = await vueZone(p, {}), e2 = await ecranEl(p, 'r1');
      const att2 = !z3.zone || !e1 ? null : z3.cote === 'bas' ? {x: c.x + (e1.x - c.x) * 1.5, y: z3.zone.y + z3.zone.h - 70} : {x: z3.zone.x + z3.zone.w - 70, y: c.y + (e1.y - c.y) * 1.5};
      R.ok(z3.panneau === 'fiche' && pres(e2, att2, 1e-6) && Math.abs(z3.vue.s - s2 * 1.5) <= 1e-9 * s2,
        'n32 : ' + t + ', le regard choisi à 70 px du bord de sa fiche, « + » : il reste dans la partie libre, à 70 px du bord, l\'autre coordonnée écartée '
        + 'du centre × 1,5 (à 1e-6 px), échelle × 1,5 (' + J({e1, e2, att2, zone: z3.zone, s: [s2, z3.vue.s]}) + ')');
      await clic(p, '.vc [data-a="zoomm"]', 300);
      const z4 = await vueZone(p, {}), e3 = await ecranEl(p, 'r1'), att3 = e2 ? {x: c.x + (e2.x - c.x) / 1.5, y: c.y + (e2.y - c.y) / 1.5} : null;
      R.ok(z4.panneau === 'fiche' && pres(e3, att3, 1e-6) && Math.abs(z4.vue.s * 1.5 - z3.vue.s) <= 1e-9 * z3.vue.s,
        'n32 : ' + t + ', puis « − » : autour du centre de la partie libre, le regard rapproché du centre (à 1e-6 px), rien ne glisse (' + J({e2, e3, att3, s: z4.vue.s}) + ')');
      await amenerEl(p, 'r1', sous.x, sous.y);
      const w = await p.evaluate(([x, y]) => window.__vcEd.etat.vue.monde(x, y), [c.x, c.y]);
      await clic(p, '.vc [data-a="zoomp"]', 300);
      const e4 = await ecranEl(p, 'r1'), c4 = await p.evaluate(([x, y]) => window.__vcEd.etat.vue.ecran(x, y), [w.x, w.y]), att4 = {x: c.x + (sous.x - c.x) * 1.5, y: c.y + (sous.y - c.y) * 1.5};
      R.ok(pres(c4, c, 1e-6) && pres(e4, att4, 1e-6), 'n32 : ' + t + ', le regard choisi ramené sous sa fiche, « + » : le centre de la partie libre reste en place, '
        + 'la vue ne va pas chercher le regard (à 1e-6 px ; D1) (' + J({c4, e4, att4}) + ')');
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
}
/* n31 (T3, T4 : sans partie libre, comme avant) : petit écran couché (667 × 350), le panneau en bas ne laisse au-dessus de lui que 154 px
   (moins de 160 : pas de partie libre) ; panneau Fond ouvert (par ed.ouvrirPanneau), « + » garde le centre du canevas, exactement (===) ;
   « Voir » de Contrôles : le WC au milieu du canevas en largeur, puis la vue glisse juste assez (rendreVisible) : à 70 px au-dessus de la
   fiche (à 1e-6 px), 40 px/m, comme avant m213. */
async function sansZone(){
  const vp = {width: 667, height: 350}, A = await C.ouvrir({viewport: vp}), p = A.p, t = dims(vp);
  try {
    await C.etudeEtDossier(p, {});
    await C.ouvrirCroquis(p, {fond: false});
    await C.injecter(p, {el: [C.P('w1', 'wc', 30, 20, {meth: []}), C.P('r1', 'regard', 0, 0)]});
    await C.regler(p, 0, 0, 20);
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('calques')); await C.pause(p, 300);
    const v0 = await vueZone(p, {}); await clic(p, '.vc [data-a="zoomp"]', 300);
    const v1 = await C.vue(p);
    R.ok(v0.panneau === 'calques' && v0.cote === 'bas' && !!v0.rect && v0.rect.y < 160 && v1.cx === v0.vue.cx && v1.cy === v0.vue.cy && v1.s === v0.vue.s * 1.5,
      'n31 : ' + t + ', panneau Fond ouvert en bas, moins de 160 px au-dessus de lui (pas de partie libre) : « + » garde le centre du canevas, exactement (===) ('
      + J({rect: v0.rect, v0: v0.vue, v1}) + ')');
    await C.regler(p, 0, 0, 20);
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 300);
    const ok = await clic(p, '.vc .vc-pcorps [data-a="voir"][data-id="w1"]', 400);
    const z = await vueZone(p, {pt: {x: 30, y: 20}}), sel = await p.evaluate(() => window.__vcEd.etat.sel && window.__vcEd.etat.sel.id);
    const att = z.rect ? {x: z.w / 2, y: z.rect.y - 70} : null;
    R.ok(ok && sel === 'w1' && z.panneau === 'fiche' && z.cote === 'bas' && !!z.rect && z.rect.y < 160 && !!z.pt && pres(z.pt.e, att, 1e-6) && z.vue.s === 40,
      'n31 : ' + t + ', sans partie libre, « Voir » de Contrôles : le WC au milieu du canevas en largeur, à 70 px au-dessus de la fiche (rendreVisible), 40 px/m, comme avant m213 ('
      + J({ok, sel, panneau: z.panneau, rect: z.rect, e: z.pt && z.pt.e, att, vue: z.vue}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n33 (m214) : 1280 × 800 et 820 × 1180, panneau ouvert, « ↺ », « ↻ », « Nord » et « Nord en haut » (Réglages) tournent le plan autour
   du centre de la partie libre : le point du plan qu'on y voit y reste (à 1e-3 px), échelle gardée (avant m214 : autour du centre du
   canevas entier, le point s'en écartait à chaque appui). Fiche ouverte (D5 de m213) : le regard choisi, dans la partie libre à 70 px du
   bord de sa fiche, que « ↺ » pousserait sous elle, est ramené à 70 px du bord (rendreVisible), l'autre coordonnée tournée ; ramené sous
   la fiche, « Nord » ne va pas le chercher. « ↺ » puis Annuler, Réglages ouverts : la vue d'avant (cx, cy à 1e-9 m ; rotation et
   échelle exactes) ; Rétablir : celle d'après « ↺ ». Panneau fermé, « ↻ » puis Annuler : centre du canevas gardé, exactement (===), comme
   avant. tourne(q, c, d) : le point q du canevas après une rotation d de la vue (sens de Vue.ecran) autour du point c du canevas. */
const ROT = Math.PI / 12;
const tourne = (q, c, d) => ({x: c.x + (q.x - c.x) * Math.cos(d) - (q.y - c.y) * Math.sin(d), y: c.y + (q.x - c.x) * Math.sin(d) + (q.y - c.y) * Math.cos(d)});
const ecranPt = (p, w) => p.evaluate(w => window.__vcEd.etat.vue.ecran(w.x, w.y), w);
const mondePt = (p, q) => p.evaluate(q => window.__vcEd.etat.vue.monde(q.x, q.y), q);
const proche = (a, b) => !!a && !!b && Math.abs(a.cx - b.cx) <= 1e-9 && Math.abs(a.cy - b.cy) <= 1e-9 && a.s === b.s && a.rot === b.rot;
async function tournerZone(){
  for (const vp of [PAYSAGE, DEBOUT]){
    const A = await C.ouvrir({viewport: vp}), p = A.p, t = dims(vp);
    try {
      await C.etudeEtDossier(p, {});
      await C.ouvrirCroquis(p, {fond: false});
      await C.injecter(p, {el: [C.P('w1', 'wc', 30, 20, {meth: []}), C.P('r1', 'regard', 0, 0)]});
      await C.regler(p, 0, 0, 20);
      await clic(p, '.vc [data-p="controles"]', 400);
      const ok = await clic(p, '.vc .vc-pcorps [data-a="voir"][data-id="w1"]', 400);
      /* fiche du WC ouverte, le WC au centre de la partie libre (« Voir », m213) ; « ↺ » : il y reste */
      const z0 = await vueZone(p, {pt: {x: 30, y: 20}});
      await clic(p, '.vc [data-a="rotg"]', 300);
      const z1 = await vueZone(p, {pt: {x: 30, y: 20}}), sel = await p.evaluate(() => window.__vcEd.etat.sel && window.__vcEd.etat.sel.id);
      R.ok(ok && sel === 'w1' && z0.panneau === 'fiche' && auCentre(z0, 'pt') && z1.panneau === 'fiche' && !!z1.zone && !!z1.pt && pres(z1.pt.e, z1.centre, 1e-3)
        && Math.abs(z1.vue.rot - z0.vue.rot - ROT) <= 1e-12 && z1.vue.s === z0.vue.s,
        'n33 : ' + t + ', fiche du WC ouverte, le WC au centre de la partie libre, « ↺ » : il y reste (à 1e-3 px), plan tourné de 15°, échelle gardée ('
        + J({e0: z0.pt && z0.pt.e, e1: z1.pt && z1.pt.e, centre: z1.centre, zone: z1.zone, rot: [z0.vue.rot, z1.vue.rot], s: [z0.vue.s, z1.vue.s]}) + ')');
      /* D5 : le regard choisi, dans la partie libre à 70 px du bord de sa fiche, décalé le long de ce bord (90 % de la demi-longueur) du
         côté que « ↺ » tourne vers la fiche : sans D5, il passerait sous elle ; il est ramené à 70 px du bord, l'autre coordonnée tournée */
      await p.evaluate(() => window.__vcEd.selectionner('r1')); await C.pause(p, 200);
      const zf = await vueZone(p, {}), c = zf.centre, bas = zf.cote === 'bas', Z = zf.zone || {x: NaN, y: NaN, w: NaN, h: NaN};
      const q0 = bas ? {x: c.x + .45 * Z.w, y: Z.y + Z.h - 70} : {x: Z.x + Z.w - 70, y: c.y - .45 * Z.h};
      await amenerEl(p, 'r1', q0.x, q0.y);
      const r0 = (await C.vue(p)).rot;
      await clic(p, '.vc [data-a="rotg"]', 300);
      const z2 = await vueZone(p, {}), e2 = await ecranEl(p, 'r1'), libre = tourne(q0, c, ROT);
      const sousFiche = bas ? libre.y > Z.y + Z.h : libre.x > Z.x + Z.w;
      const att2 = bas ? {x: libre.x, y: Math.min(libre.y, Z.y + Z.h - 70)} : {x: Math.min(libre.x, Z.x + Z.w - 70), y: libre.y};
      R.ok(z2.panneau === 'fiche' && sousFiche && pres(e2, att2, 1e-3) && Math.abs(z2.vue.rot - r0 - ROT) <= 1e-12,
        'n33 : ' + t + ', regard choisi à 70 px du bord de sa fiche, que « ↺ » pousserait sous elle (' + J(libre) + ') : ramené à 70 px du bord, l\'autre '
        + 'coordonnée tournée (à 1e-3 px ; D5 de m213) (' + J({q0, e2, att2, zone: zf.zone}) + ')');
      /* le regard choisi ramené sous sa fiche : « Nord » tourne autour du centre de la partie libre, la vue ne va pas le chercher */
      const sous = zf.rect ? {x: zf.rect.x + zf.rect.w / 2, y: zf.rect.y + zf.rect.h / 2} : {x: NaN, y: NaN};
      await amenerEl(p, 'r1', sous.x, sous.y);
      const v3 = await C.vue(p), w3 = await mondePt(p, c);
      await clic(p, '.vc [data-a="nord"]', 300);
      const z3 = await vueZone(p, {}), e3 = await ecranEl(p, 'r1'), c3 = await ecranPt(p, w3), att3 = tourne(sous, c, -v3.rot);
      R.ok(z3.panneau === 'fiche' && z3.vue.rot === 0 && z3.vue.s === v3.s && pres(c3, c, 1e-3) && pres(e3, att3, 1e-3),
        'n33 : ' + t + ', le regard choisi ramené sous sa fiche, « Nord » : plan droit, le centre de la partie libre reste en place, la vue ne va pas '
        + 'chercher le regard (à 1e-3 px) (' + J({c3, e3, att3, rot: [v3.rot, z3.vue.rot]}) + ')');
      /* Réglages ouverts : « ↻ », puis « Nord en haut » du panneau : le point au centre de la partie libre y reste, à chaque fois */
      await clic(p, '.vc [data-p="reglages"]', 400);
      const z4 = await vueZone(p, {}), w4 = await mondePt(p, z4.centre);
      await clic(p, '.vc [data-a="rotd"]', 300);
      const z5 = await vueZone(p, {}), c5 = await ecranPt(p, w4), w5 = await mondePt(p, z5.centre);
      const okN = await clic(p, '.vc .vc-pcorps [data-a="nordHaut"]', 300);
      const z6 = await vueZone(p, {}), c6 = await ecranPt(p, w5);
      R.ok(okN && z4.panneau === 'reglages' && !!z4.zone && z6.panneau === 'reglages' && pres(c5, z4.centre, 1e-3) && Math.abs(z5.vue.rot + ROT) <= 1e-12
        && pres(c6, z5.centre, 1e-3) && z6.vue.rot === 0 && z6.vue.s === z4.vue.s,
        'n33 : ' + t + ', Réglages ouverts, « ↻ » puis « Nord en haut » du panneau : le point au centre de la partie libre y reste (à 1e-3 px), plan tourné '
        + 'de −15° puis droit, échelle gardée (' + J({centre: z4.centre, c5, c6, zone: z4.zone, rot: [z4.vue.rot, z5.vue.rot, z6.vue.rot]}) + ')');
      /* « ↺ » puis Annuler, Réglages ouverts : la vue d'avant ; Rétablir : celle d'après « ↺ » */
      const v7 = await C.vue(p);
      await clic(p, '.vc [data-a="rotg"]', 300);
      const v8 = await C.vue(p);
      await clic(p, '.vc .vc-barre [data-a="annuler"]', 300);
      const v9 = await C.vue(p);
      await clic(p, '.vc .vc-barre [data-a="refaire"]', 300);
      const v10 = await C.vue(p), pan10 = await p.evaluate(() => window.__vcEd.etat.panneau);
      R.ok(pan10 === 'reglages' && Math.abs(v8.rot - v7.rot - ROT) <= 1e-12 && proche(v9, v7) && proche(v10, v8),
        'n33 : ' + t + ', Réglages ouverts, « ↺ » puis Annuler : la vue d\'avant (cx, cy à 1e-9 m ; rotation et échelle exactes) ; Rétablir : celle '
        + 'd\'après « ↺ » (' + J({v7, v8, v9, v10}) + ')');
      /* panneau fermé : « ↻ » garde le centre du canevas, puis Annuler rend la vue d'avant, exactement (===), comme avant m214 */
      await clic(p, '.vc [data-p="reglages"]', 400);
      const z11 = await vueZone(p, {}), r12 = z11.vue.rot - ROT;
      await clic(p, '.vc [data-a="rotd"]', 300);
      const v12 = await C.vue(p);
      await clic(p, '.vc .vc-barre [data-a="annuler"]', 300);
      const v13 = await C.vue(p), V = z11.vue;
      R.ok(z11.cache && !z11.zone && v12.cx === V.cx && v12.cy === V.cy && v12.s === V.s && v12.rot === (Math.abs(r12) < 1e-9 ? 0 : r12)
        && v13.cx === V.cx && v13.cy === V.cy && v13.s === V.s && v13.rot === V.rot,
        'n33 : ' + t + ', panneau fermé, « ↻ » : le centre du canevas gardé, puis Annuler : la vue d\'avant, exactement (===), comme avant m214 ('
        + J({V, v12, v13}) + ')');
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
}
/* n34 (reprise de m214) : mêmes tailles, sans fond, un regard au centre du canevas, 20 px/m, sa fiche ouverte. Chaque pas de rotation
   garde sa vue dans l'historique : Annuler ferme la fiche, le pas suivant rend tout de même la vue exacte (cx, cy à 1e-9 m ; rotation et
   échelle exactes). « ↺ », Annuler, Rétablir : la vue d'après « ↺ » ; « ↺ » deux fois, Annuler deux fois : la vue d'avant, et celle
   d'après le premier « ↺ » entre les deux (premier jet : le deuxième pas tournait autour du centre du canevas). Le regard poussé sous sa
   fiche par « ↺ » (glissé de D5 de m213), Annuler : la vue d'avant, glissé compris. La vue déplacée après « ↺ » : Annuler tourne autour
   du centre de la partie libre (D1 de m214), le point qu'on y voit y reste (à 1e-3 px). */
async function tournerHistorique(){
  for (const vp of [PAYSAGE, DEBOUT]){
    const A = await C.ouvrir({viewport: vp}), p = A.p, t = dims(vp);
    try {
      await C.etudeEtDossier(p, {});
      await C.ouvrirCroquis(p, {fond: false});
      await C.injecter(p, {el: [C.P('r1', 'regard', 0, 0)]});
      await C.regler(p, 0, 0, 20);
      const choisir = async () => { await p.evaluate(() => window.__vcEd.selectionner('r1')); await C.pause(p, 200); };
      const appui = async a => { await clic(p, (a === 'annuler' || a === 'refaire' ? '.vc .vc-barre' : '.vc') + ' [data-a="' + a + '"]', 300); return C.vue(p); };
      const panneau = () => p.evaluate(() => window.__vcEd.etat.panneau);
      /* « ↺ », Annuler (la fiche se ferme), Rétablir */
      await choisir();
      const pan0 = await panneau(), v0 = await C.vue(p), v1 = await appui('rotg'), v2 = await appui('annuler'), pan2 = await panneau(), v3 = await appui('refaire');
      R.ok(pan0 === 'fiche' && pan2 === null && Math.abs(v1.rot - v0.rot - ROT) <= 1e-12 && proche(v2, v0) && proche(v3, v1),
        'n34 : ' + t + ', fiche du regard ouverte, « ↺ », Annuler (la fiche se ferme) : la vue d\'avant ; Rétablir : celle d\'après « ↺ » (cx, cy à 1e-9 m ; '
        + 'rotation et échelle exactes) (' + J({pan0, pan2, v0, v1, v2, v3}) + ')');
      /* revenu à la vue d'avant, fiche rouverte : « ↺ » deux fois, Annuler deux fois */
      await appui('annuler'); await choisir();
      const v4 = await C.vue(p), v5 = await appui('rotg'), v6 = await appui('rotg'), v7 = await appui('annuler'), pan7 = await panneau(), v8 = await appui('annuler');
      R.ok(pan7 === null && Math.abs(v6.rot - v4.rot - 2 * ROT) <= 1e-12 && proche(v7, v5) && proche(v8, v4),
        'n34 : ' + t + ', fiche ouverte, « ↺ » deux fois, Annuler (la fiche se ferme) : la vue d\'après le premier « ↺ » ; Annuler de nouveau : la vue '
        + 'd\'avant (cx, cy à 1e-9 m ; rotation et échelle exactes) (' + J({pan7, v4, v5, v6, v7, v8}) + ')');
      /* le regard choisi à 70 px du bord de sa fiche, que « ↺ » pousserait sous elle (comme n33) : la vue glisse (D3) ; Annuler */
      await choisir();
      const zf = await vueZone(p, {}), c = zf.centre, bas = zf.cote === 'bas', Z = zf.zone || {x: NaN, y: NaN, w: NaN, h: NaN};
      const q0 = bas ? {x: c.x + .45 * Z.w, y: Z.y + Z.h - 70} : {x: Z.x + Z.w - 70, y: c.y - .45 * Z.h};
      await amenerEl(p, 'r1', q0.x, q0.y);
      const v9 = await C.vue(p), w9 = await mondePt(p, c), v10 = await appui('rotg'), w10 = await mondePt(p, c), v11 = await appui('annuler');
      R.ok(zf.panneau === 'fiche' && !!zf.zone && !pres(w10, w9, 1e-3) && proche(v11, v9),
        'n34 : ' + t + ', le regard choisi poussé sous sa fiche par « ↺ » (la vue glisse, D5 de m213 : le point au centre de la partie libre change), Annuler : '
        + 'la vue d\'avant, glissé compris (cx, cy à 1e-9 m ; rotation et échelle exactes) (' + J({q0, w9, w10, v9, v10, v11}) + ')');
      /* la vue déplacée après « ↺ » : Annuler tourne autour du centre de la partie libre (D1) */
      await choisir();
      const v12 = await C.vue(p);
      await appui('rotg');
      const v13 = await C.vue(p);
      await C.regler(p, v13.cx + 3, v13.cy - 2);
      const z14 = await vueZone(p, {}), w14 = await mondePt(p, z14.centre), v15 = await appui('annuler'), c15 = await ecranPt(p, w14);
      R.ok(z14.panneau === 'fiche' && !!z14.zone && pres(c15, z14.centre, 1e-3) && v15.rot === v12.rot && v15.s === v12.s,
        'n34 : ' + t + ', fiche ouverte, la vue déplacée après « ↺ », Annuler : le point au centre de la partie libre y reste (à 1e-3 px ; D1), plan '
        + 'rendu (' + J({centre: z14.centre, c15, rot: [v12.rot, v13.rot, v15.rot]}) + ')');
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
}
/* ---------- n35 à n39 (m253) : fond de plan et réseaux publics ---------- */
/* démonstration réécrite dans la page : coordonnées déplacées de (dx, dy), multipliées par k, passées de CC49 au système vers ; ins :
   $INSUNITS annoncé */
const demoEn = (p, o) => p.evaluate(o => {
  const V = window.VCroquis, L = V.demoDxf().split('\r\n'), k = o.k || 1; let bloc = false;
  for (let i = 0; i + 1 < L.length; i += 2){
    const c = +L[i], v = L[i + 1];
    if (v === 'BLOCK' || v === 'ENDBLK') bloc = v === 'BLOCK';
    if (c === 40) L[i + 1] = (+v * k).toFixed(3);
    if ((c !== 10 && c !== 11) || bloc || +v === 0) continue;   /* géométrie du bloc, sommet « 0.0 » de l'en-tête d'une POLYLINE */
    let q = [+v + (o.dx || 0), +L[i + 3] + (o.dy || 0)]; if (o.vers) q = V.convertir(q[0], q[1], 'CC49', o.vers);
    L[i + 1] = (q[0] * k).toFixed(4); L[i + 3] = (q[1] * k).toFixed(4);
  }
  if (o.ins != null) L.splice(L.indexOf('ANSI_1252') + 1, 0, '  9', '$INSUNITS', ' 70', String(o.ins));
  return L.join('\r\n');
}, o || {});
/* réseaux fictifs : une ligne EU de 40 m, au centre du plan de la démonstration, ou à est mètres de son emprise dense, vers l'est ; système
   sys ; GeoJSON avec un regard à son début, ou DXF (dxf ; coordonnées × k ; $INSUNITS ins) ; place : début de la ligne, en mètres CC49 */
const reseauxEn = (p, o) => p.evaluate(o => {
  const V = window.VCroquis, f = V.lireFondDxf(new TextEncoder().encode(V.demoDxf()), 'Plan fictif'), b = f.bboxDense, k = o.k || 1;
  const x = o.est != null ? b[2] + o.est : (b[0] + b[2]) / 2 - 20, y = (b[1] + b[3]) / 2, A = [[x, y], [x + 40, y + 5]].map(q => [f.origine.x + q[0], f.origine.y + q[1]]);
  const P = A.map(q => o.sys && o.sys !== 'CC49' ? V.convertir(q[0], q[1], 'CC49', o.sys).slice(0, 2) : q);
  const g = (...a) => { let s = ''; for (let i = 0; i < a.length; i += 2) s += ('   ' + a[i]).slice(-3) + '\r\n' + a[i + 1] + '\r\n'; return s; }, n = v => (v * k).toFixed(4);
  const txt = !o.dxf ? JSON.stringify({type: 'FeatureCollection', features: [['LineString', P], ['Point', P[0]]].map(q => ({type: 'Feature', properties: {reseau: 'EU'}, geometry: {type: q[0], coordinates: q[1]}}))})
    : g(0, 'SECTION', 2, 'HEADER') + (o.ins != null ? g(9, '$INSUNITS', 70, o.ins) : '') + g(0, 'ENDSEC', 0, 'SECTION', 2, 'ENTITIES')
      + g(0, 'LINE', 8, 'EU', 10, n(P[0][0]), 20, n(P[0][1]), 11, n(P[1][0]), 21, n(P[1][1])).repeat(2) + g(0, 'ENDSEC', 0, 'EOF');
  return {txt, place: A[0]};
}, o || {});
/* réseaux chargés par le panneau Fond ; écart (m) du premier sommet à la place donnée, lu sur le plan chargé (null : pas de réseaux) */
const chargerReseaux = (p, r, geo) => chargerPar(p, '.vc input[data-a="reseauFichier"]', 'reseaux-fictifs.' + (geo ? 'geojson' : 'dxf'), r.txt || r, '^(Réseaux chargés|Chargement impossible|Ce plan est)');
const ecartPlace = (p, q) => p.evaluate(q => {
  const S = window.__vcEd.etat, R = S.reseau, F = S.fond, o = R && F && window.VCroquis.decalageFond(R, F); if (!o) return null;
  return Math.hypot(F.origine.x * F.u + o.x + R.xy[0] - q[0], F.origine.y * F.u + o.y + R.xy[1] - q[1]);
}, q);
/* première ligne du panneau Fond qui commence par le nom donné (nom, puis traits, textes, version, unité) */
const lignePanneau = (p, nom) => p.evaluate(nom => { const t = Array.from(document.querySelectorAll('.vc .vc-panneau p')).map(x => x.textContent).filter(t => t.indexOf(nom) === 0)[0]; return t == null ? null : t.slice(nom.length); }, nom);
const LOIN36 = 'Ces réseaux ne tombent pas sur le plan : vérifiez la commune et le système de coordonnées (Lambert 93, CC42 à CC50 ou degrés).';
const COUPE = 'Fichier incomplet : des traits peuvent manquer.';

/* n35 (T3) : unité de l'en-tête fausse, le plan et les réseaux sont en mètres, et le panneau Fond le dit */
async function uniteEntete(){
  let temoin = null;
  for (const c of [{nom: 'en mètres, sans unité', o: {}, dit: ''}, {nom: 'en mètres, annoncée en millimètres', o: {ins: 4}, dit: ' · unités de l\'en-tête ignorées : plan en mètres'},
    {nom: 'en millimètres, annoncée en millimètres', o: {k: 1000, ins: 4}, dit: ' · unités converties en mètres'}]){
    const A = await C.ouvrir(), p = A.p;
    try {
      await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
      await ouvrirSur(p, await demoEn(p, c.o));
      const e = await etat(p, 'AB 106'), m = dernier(await msgs(p)), v = e.vue; temoin = temoin || v;
      await clic(p, '.vc [data-p="calques"]', 400);
      const l = await lignePanneau(p, 'plan-fictif'), st = await p.evaluate(() => { const s = window.__vcEd.etat.fond.stats; return s.lignes + ' traits, ' + s.textes + ' textes · DXF AC1009'; });
      R.ok(m === 'Plan centré sur la parcelle AB 106' && memeVue(v, e.attendue) && ['cx', 'cy', 's'].every(k => Math.abs(v[k] - temoin[k]) < 2e-3) && l === st + c.dit,
        'n35 : démonstration ' + c.nom + ' : même vue sur la parcelle que le plan en mètres (à 2 mm près) ; panneau Fond : « ' + st + c.dit + ' » (' + J({m, v, temoin, l}) + ')');
      if (c.o.k) continue;
      const r = await reseauxEn(p, {dxf: true, ins: c.o.ins}); await chargerReseaux(p, r);
      const m2 = dernier(await msgs(p)), att = await msgReseaux(p, ''), l2 = await lignePanneau(p, 'reseaux-fictifs'), d = await ecartPlace(p, r.place), dit = c.o.ins ? ' · unités de l\'en-tête ignorées : réseaux en mètres' : '';
      R.ok(m2 === att && l2 === '2 traits, 0 textes' + dit && d != null && d < .01,
        'n35 : réseaux ' + c.nom.replace('e en', ' en') + ', chargés dessus : à leur place (à 1 cm près), « ' + att + ' » ; panneau Fond : « 2 traits, 0 textes' + dit + ' » (' + J({m2, l2, d}) + ')');
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
}

/* n36 (T4) : réseaux qui ne tombent pas sur le plan : le message le dit, avec la distance ; ils restent chargés */
async function reseauxAilleurs(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await journal(p);
    await C.ouvrirCroquis(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    const CONV = 'Réseaux convertis : WGS84 vers CC49', loin = km => LOIN36 + (km ? ' Le plus proche est à ' + km + ' km du plan.' : '');
    for (const c of [{nom: 'en degrés, sur le plan', o: {sys: 'WGS84'}, dit: [CONV], place: true}, {nom: 'à 1,9 km', o: {dxf: true, est: 1900}, dit: [], place: true}, {nom: 'à 2,4 km', o: {dxf: true, est: 2400}, dit: [loin('2,4')], place: true},
      {nom: 'en degrés, à 200 km', o: {sys: 'WGS84', est: 200000}, dit: [loin('200'), CONV], place: true}, {nom: 'en kilomètres, sans unité annoncée', o: {dxf: true, k: .001}, dit: ['km']}]){
      const r = await reseauxEn(p, c.o); await chargerReseaux(p, r, !c.o.dxf);
      if (c.dit[0] === 'km') c.dit = [loin(await p.evaluate(q => { const f = window.__vcEd.etat.fond, b = f.bboxDense; return String(Math.round(Math.hypot(f.origine.x + b[0] - (q[0] + 40) / 1000, f.origine.y + b[1] - (q[1] + 5) / 1000) / 1000)).replace(/(\d)(\d{3})$/, '$1 $2'); }, r.place))];
      const m = dernier(await msgs(p)), att = await msgReseaux(p, c.dit.map(t => '. ' + t).join('').replace(/\.\. /g, '. ')), aff = c.nom === 'à 2,4 km' ? await encoreAffiche(p, '^Réseaux chargés') : null;
      const s = await p.evaluate(() => { const S = window.__vcEd.etat; return {res: !!S.reseau, garde: S.doc.reseauId === (S.reseau && S.reseau.id), fond: !!S.fond}; }), d = await ecartPlace(p, r.place);
      R.ok(m === att && s.res && s.garde && s.fond && (!c.place || d < .02) && (!aff || (aff.on && aff.texte === att)),
        'n36 : réseaux ' + c.nom + ' : « ' + att + ' »' + (aff ? ', encore affiché après 5,4 s' : '') + ' ; ils restent chargés (' + J({m, s, d, aff}) + ')');
    }
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  /* réseaux chargés avant le fond : dans un autre système, le plan attend (en degrés comme en Lambert 93) ; une fois les réseaux retirés, le
     plan chargé et les réseaux rechargés, ils sont à leur place ; d'une autre commune, le plan est chargé et le message le dit */
  for (const [sys, nom] of [['WGS84', 'degrés'], ['L93', 'L93'], ['CC49', '']]){
    const A = await C.ouvrir(), p = A.p;
    try {
      await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
      await C.ouvrirCroquis(p, {fond: false});
      await clic(p, '.vc [data-p="calques"]', 400);
      const r = await reseauxEn(p, {sys, est: nom ? null : 200000}), demo = await demoDxf(p);
      await chargerReseaux(p, r, true);
      await chargerPar(p, '.vc input[data-a="fondFichier"]', 'plan-fictif.dxf', demo, '^(Fond chargé|Ce plan est)');
      const m = dernier(await msgs(p)), s = await p.evaluate(() => { const S = window.__vcEd.etat; return {fond: !!S.fond, id: S.doc.fondId || null, res: !!S.reseau}; });
      if (!nom){
        const att = await msgFond(p, '. ' + LOIN36 + ' Le plus proche est à 200 km du plan. Plan centré sur la parcelle AB 106');
        R.ok(m === att && s.fond && s.res, 'n36 : réseaux d\'une autre commune, à 200 km, puis le plan : « ' + att + ' » (' + J({m, s}) + ')'); continue;
      }
      const att = 'Ce plan est en CC49, les réseaux chargés en ' + nom + ' : retirez d\'abord les réseaux (Fond), chargez le plan, puis rechargez les réseaux : ils seront convertis.', aff = await encoreAffiche(p, '^(Fond chargé|Ce plan est)');
      R.ok(m === att && aff.on && aff.texte === att && !s.fond && !s.id && s.res, 'n36 : réseaux en ' + nom + ' chargés avant le plan : « ' + att + ' », encore affiché après 5,4 s ; le plan n\'est pas chargé (' + J({m, aff, s}) + ')');
      await clic(p, '.vc [data-a="reseauRetirer"]', 300);
      await chargerParPanneau(p, demo);
      const m1 = dernier(await msgs(p)), a1 = await msgFond(p, DEJA + ' Plan centré sur la parcelle AB 106');
      await chargerReseaux(p, r, true);
      const m2 = dernier(await msgs(p)), a2 = await msgReseaux(p, '. Réseaux convertis : ' + sys + ' vers CC49'), d = await ecartPlace(p, r.place);
      R.ok(m1 === a1 && m2 === a2 && d != null && d < .02, 'n36 : réseaux en ' + nom + ' retirés, plan chargé, réseaux rechargés : « ' + a2 + ' », à leur place (à 2 cm près) (' + J({m1, m2, d}) + ')');
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
}

/* n37 (T7) : fichier coupé en route : chargé, et dit */
async function fichierCoupe(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    const demo = await demoDxf(p), coupe = demo.slice(0, Math.floor(demo.length * .9));
    await p.click('[data-act="vc-ouvrir"]');
    await p.waitForSelector('#modal-root input[data-m="dxf"]', {state: 'attached', timeout: 8000});
    await p.setInputFiles('#modal-root input[data-m="dxf"]', {name: 'plan-coupe.dxf', mimeType: 'application/octet-stream', buffer: Buffer.from(coupe, 'utf8')});
    await p.waitForSelector('#modal-root .vc', {timeout: 10000}); await C.pause(p, 900);
    /* message de l'application, au premier plan au-dessus de l'éditeur */
    const t = await p.evaluate(() => { const t = document.querySelector('#toast'); if (t) t.style.pointerEvents = 'auto'; const r = t && t.getBoundingClientRect(), e = r && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (t) t.style.pointerEvents = ''; return {on: !!t && t.classList.contains('show'), texte: t ? t.textContent.trim() : null, devant: !!e && (e === t || t.contains(e))}; });
    const n = await p.evaluate(() => { const S = window.__vcEd.etat; return {L: S.fond.L.length, tout: window.VCroquis.lireFondDxf(new TextEncoder().encode(window.VCroquis.demoDxf()), 'x').L.length, loin: Math.max(...S.fond.bbox.map(Math.abs))}; });
    R.ok(t.on && t.devant && t.texte === COUPE && n.L > 0 && n.loin < 2000, 'n37 : plan coupé aux neuf dixièmes, choisi pour un croquis neuf : « ' + COUPE + ' » affiché devant l\'éditeur ; aucun trait vers (0, 0) (' + J({t, n}) + ')');
    await clic(p, '.vc [data-p="calques"]', 400);
    const l = await lignePanneau(p, 'plan-coupe');
    R.ok(/ · DXF AC1009 · fichier incomplet : des traits peuvent manquer$/.test(l || ''), 'n37 : panneau Fond : « … · fichier incomplet : des traits peuvent manquer » (' + J(l) + ')');
    await chargerParPanneau(p, demo);
    const m1 = dernier(await msgs(p)), a1 = await msgFond(p, '. Plan centré sur la parcelle AB 106'), l1 = await lignePanneau(p, 'plan-fictif');
    R.ok(m1 === a1 && / · DXF AC1009$/.test(l1 || ''), 'n37 : le fichier entier chargé à la place : « ' + a1 + ' », sans mention (' + J({m1, l1}) + ')');
    await chargerParPanneau(p, coupe.slice(0, -40));
    const m2 = dernier(await msgs(p)), a2 = await msgFond(p, '. ' + COUPE + ' Plan centré sur la parcelle AB 106');
    R.ok(m2 === a2, 'n37 : un fichier coupé chargé par le panneau Fond : « ' + a2 + ' » (' + J(m2) + ')');
    const r = await reseauxEn(p, {dxf: true}); await chargerReseaux(p, r.txt.slice(0, -50));
    const m3 = dernier(await msgs(p)), a3 = await msgReseaux(p, '. ' + COUPE);
    R.ok(m3 === a3 && /: 1 traits,/.test(a3), 'n37 : réseaux coupés dans leur second trait : « ' + a3 + ' » (' + J(m3) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* n38 (T9) : mauvais plan (autre commune, autre unité, autre système, unité absente), puis le bon, par le panneau Fond. Croquis vide : comme si le bon était le
   premier (origine, unité, vue, message) ; croquis commencé : comme avant. Dans tous les cas, un regard posé sur la marque de la 106 tombe
   dans le DXF à la place qu'elle a dans le fichier du plan */
const etat38 = p => p.evaluate(() => { const S = window.__vcEd.etat, d = S.doc; return {o: [d.origine.x, d.origine.y], u: d.u, fo: S.fond && [S.fond.origine.x, S.fond.origine.y], fu: S.fond && S.fond.u, n: d.el.length}; });
/* écart, en mètres, entre le symbole du regard r1 dans le DXF exporté et la marque de la 106 dans le fichier du plan */
const superpose = p => p.evaluate(() => {
  const V = window.VCroquis, S = window.__vcEd.etat, F = S.fond, m = V.reperer(F, {refCad: 'AB 106'}, {x: 0, y: 0}).marques[0], off = V.decalageFond(F, S.doc), d = JSON.parse(JSON.stringify(S.doc));
  d.el = [{id: 'r1', k: 'pt', t: 'regard', x: m.x + off.x, y: m.y + off.y, p: {}}]; if (V.completerP) V.completerP(d);
  const b = V.lireDxf(V.ecrireDxf(d)), l = b.lignes.filter(l => l.lay === 'VEDE-SYMBOLES')[0], x = l.pts.filter((v, i) => i % 2 === 0), y = l.pts.filter((v, i) => i % 2), mi = a => (Math.min(...a) + Math.max(...a)) / 2;
  return Math.hypot(mi(x) * S.doc.u - F.origine.x * F.u - m.x, mi(y) * S.doc.u - F.origine.y * F.u - m.y);
});
async function planRemplace(){
  const MAUVAIS = [{nom: 'd\'une autre commune, à 40 km', o: {dx: 40000}, dit: ''}, {nom: 'en millimètres', o: {k: 1000, ins: 4}, dit: ''}, {nom: 'en Lambert 93', o: {vers: 'L93'}, dit: ' ; croquis recalé (L93 vers CC49)'},
    {nom: 'en millimètres, sans unité annoncée', o: {k: 1000}, loin: true}];
  for (const c of MAUVAIS) for (const vide of [true, false]){
    const A = await C.ouvrir(), p = A.p;
    try {
      await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
      await ouvrirSur(p, await demoEn(p, c.o));
      const o0 = await etat38(p);
      if (!vide) await C.injecter(p, {el: [C.P('r1', 'regard', 60, 40), C.P('r2', 'regard', 70, 45)]});
      await clic(p, '.vc [data-p="calques"]', 400);
      await chargerParPanneau(p, await demoDxf(p));
      const m = dernier(await msgs(p)), e = await etat38(p);
      /* à plus de 10 000 km du premier : refusé, comme avant, quand le croquis est commencé */
      if (!vide && c.loin){
        R.ok(m === REFUS && J(e) === J(Object.assign({}, o0, {n: 2})), 'n38 : croquis commencé, un plan ' + c.nom + ', puis le bon : comme avant, « ' + REFUS + ' », rien ne change (' + J({m, o0, e}) + ')');
        continue;
      }
      const d = await superpose(p);
      if (vide){
        const att = await msgFond(p, '. Plan centré sur la parcelle AB 106'), z = await vueZone(p, {ref: 'AB 106'});
        R.ok(m === att && J(e.o) === J(e.fo) && e.u === 1 && bienCadre(z, 'ref') && d < .01,
          'n38 : croquis vide, un plan ' + c.nom + ', puis le bon : « ' + att + ' », origine et unité du bon plan, plan cadré sur la parcelle ; DXF superposable au plan (' + J({m, e, d}) + ')');
      } else {
        const att = await msgFond(p, c.dit);
        R.ok(m === att && e.u === o0.u && (c.o.vers ? J(e.o) !== J(o0.o) : J(e.o) === J(o0.o)) && e.n === 2 && d < .01,
          'n38 : croquis commencé, un plan ' + c.nom + ', puis le bon : comme avant, « ' + att + ' », ' + (c.o.vers ? 'origine convertie' : 'origine') + ' et unité du croquis gardées ; DXF superposable au plan (' + J({m, o0, e, d}) + ')');
      }
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
  /* croquis vidé, dont Annuler rend l'objet : il est commencé, l'origine et l'unité sont gardées */
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await ouvrirSur(p, await demoEn(p, {k: 1000, ins: 4}));
    await C.injecter(p, {el: [C.P('r1', 'regard', 60, 40)]});
    await p.evaluate(() => window.__vcEd.selectionner('r1')); await C.pause(p, 200);
    await p.keyboard.press('Delete'); await C.pause(p, 300);
    const e0 = await etat38(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, await demoDxf(p));
    const e1 = await etat38(p); await clic(p, '.vc .vc-barre [data-a="annuler"]', 300); const e2 = await etat38(p), d = await superpose(p);
    R.ok(e0.n === 0 && e1.u === e0.u && J(e1.o) === J(e0.o) && e2.n === 1 && d < .01,
      'n38 : croquis vidé, un plan remplacé, puis Annuler : origine et unité gardées, le regard revient à sa place (' + J({e0, e1, e2, d}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}

/* n38, suite : croquis encore vide, mais une saisie en cours a déjà un point (tuyau, alignement sur une voie) ; le plan remplacé par un autre de la même
   rue, plus court, dont l'origine est à 500 m, laisse ce point à sa place dans la rue, comme avant, et le tuyau a sa longueur */
const rue38 = n => dxf([texte('PARCELLETEX', '106', 8, 15, 2)].concat(Array.from({length: n}, (_, i) => parc(20 * i, 0, 20 * i + 20, 30))));
async function saisieEnCours(){
  for (const quoi of ['tuyau', 'alignement']){
    const A = await C.ouvrir(), p = A.p;
    try {
      await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
      await ouvrirSur(p, rue38(50));
      const o0 = await etat38(p), ici = (e, x, y) => [ORIG.x + x - e.o[0], ORIG.y + y - e.o[1]];
      /* premier point de la saisie, en mètres dans le système du plan */
      const point = () => p.evaluate(() => { const S = window.__vcEd.etat, b = S.brouillon && S.brouillon.pts[0] || S.aligner && S.aligner[0]; return b ? [S.doc.origine.x + b.x, S.doc.origine.y + b.y] : null; });
      const ecart = (a, b) => a && b ? Math.hypot(a[0] - b[0], a[1] - b[1]) : null;
      if (quoi === 'tuyau') await C.outil(p, {k: 'ln', id: 'trEU', pal: 'tr'});
      else { await clic(p, '.vc [data-p="calques"]', 400); await clic(p, '.vc .vc-panneau [data-a="aligner"]', 300); }
      await C.regler(p, ...ici(o0, 12, -4), 12);
      await C.toucher(p, ...ici(o0, 5, -4));
      const a = await point();
      await clic(p, '.vc [data-p="calques"]', 400);
      await chargerParPanneau(p, rue38(2));
      const b = await point(), e = await etat38(p), m = dernier(await msgs(p));
      if (quoi === 'alignement'){
        R.ok(/^Fond chargé/.test(m) && o0.fo[0] - e.fo[0] === 500 && ecart(a, b) < 1e-6, 'n38 : premier point d\'un alignement déjà touché, un plan de la même rue à la place du premier : le point reste à sa place (' + J({m, o0, e, a, b}) + ')');
        continue;
      }
      await clic(p, '.vc [data-p="calques"]', 400);
      await C.regler(p, ...ici(e, 12, -4), 12);
      await C.toucher(p, ...ici(e, 20, -4));
      await clic(p, '.vc [data-a="terminerTrace"]', 400);
      const l = await p.evaluate(() => window.__vcEd.etat.doc.el.filter(x => x.k === 'ln').map(x => Math.hypot(x.v[1].x - x.v[0].x, x.v[1].y - x.v[0].y)));
      R.ok(/^Fond chargé/.test(m) && o0.fo[0] - e.fo[0] === 500 && ecart(a, b) < 1e-6 && l.length === 1 && Math.abs(l[0] - 15) < .5,
        'n38 : premier point d\'un tuyau déjà touché, un plan de la même rue à la place du premier : le point reste à sa place, le tuyau mesure 15 m (' + J({m, o0, e, a, b, l}) + ')');
    } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
  }
}

/* n39 : un plan de l'étude lu par une version d'avant (sans « lecture ») : relu pareil, il est réutilisé ; mal lu alors (ici : unité de l'en-tête crue),
   le même fichier est relu et enregistré à part ; le croquis déjà fait garde le sien */
async function planMalLu(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    const faux = await demoEn(p, {ins: 4});
    await ouvrirSur(p, faux);
    await clic(p, '.vc [data-p="calques"]', 400);
    /* le fond de l'étude tel qu'une version d'avant l'aurait écrit : sans marque ; mal : à l'échelle du millimètre */
    const ancien = mal => p.evaluate(async mal => {
      const T = window.__VT, f = (await T.DB.byIndex('fonds', 'etudeId', T.S.etude.id))[0], c = {}; Object.keys(f).forEach(k => { if (k.indexOf('__') !== 0 && k !== 'lecture' && !(mal && k === 'uIgnore')) c[k] = f[k]; });
      if (mal){ c.u = .001; c.xy = Float32Array.from(f.xy, v => v / 1000); c.T = f.T.map(t => Object.assign({}, t, {x: t.x / 1000, y: t.y / 1000, h: t.h / 1000})); }
      await T.DB.put('fonds', c); return c.id;
    }, mal);
    const fonds = () => p.evaluate(async () => { const T = window.__VT, S = window.__vcEd.etat; return {n: (await T.DB.byIndex('fonds', 'etudeId', T.S.etude.id)).length, u: S.fond.u, id: S.fond.id}; });
    const id = await ancien(false);
    await chargerParPanneau(p, faux);
    const m1 = dernier(await msgs(p)), a1 = await msgFond(p, DEJA + ' Plan centré sur la parcelle AB 106'), f1 = await fonds();
    R.ok(m1 === a1 && f1.n === 1 && f1.id === id, 'n39 : plan lu par une version d\'avant, le même fichier se relit pareil : « ' + a1 + ' » (' + J({m1, f1}) + ')');
    await ancien(true);
    await chargerParPanneau(p, faux);
    const m2 = dernier(await msgs(p)), a2 = await msgFond(p, '. Plan centré sur la parcelle AB 106'), f2 = await fonds();
    R.ok(m2 === a2 && f2.n === 2 && f2.u === 1 && f2.id !== id, 'n39 : plan mal lu alors (échelle du millimètre) : le même fichier est relu, en mètres, et enregistré à part, « ' + a2 + ' » (' + J({m2, f2}) + ')');
    await chargerParPanneau(p, faux);
    const m3 = dernier(await msgs(p)), a3 = await msgFond(p, DEJA + ' Plan centré sur la parcelle AB 106'), f3 = await fonds();
    R.ok(m3 === a3 && f3.n === 2 && f3.id === f2.id, 'n39 : chargé encore : c\'est le plan bien lu qui est réutilisé, « ' + a3 + ' » (' + J({m3, f3}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* le seul fond de l'étude, réécrit croquis fermé comme une version d'avant l'aurait lu : sans marque, un mètre du fichier pris pour k mètre */
const dAvant = (p, k) => p.evaluate(async k => {
  const T = window.__VT, f = (await T.DB.byIndex('fonds', 'etudeId', T.S.etude.id))[0], c = {}, fois = a => a.map(v => v * k);
  Object.keys(f).forEach(q => { if (q.indexOf('__') !== 0 && q !== 'lecture' && !(k !== 1 && q === 'uIgnore')) c[q] = f[q]; });
  if (k !== 1) Object.assign(c, {u: k, xy: Float32Array.from(f.xy, v => v * k), T: f.T.map(t => Object.assign({}, t, {x: t.x * k, y: t.y * k, h: t.h * k})), bbox: fois(f.bbox), bboxDense: fois(f.bboxDense)});
  await T.DB.put('fonds', c); return c.id;
}, k);
const fondsEtude = p => p.evaluate(async () => { const T = window.__VT; return (await T.DB.byIndex('fonds', 'etudeId', T.S.etude.id)).map(f => ({id: f.id, u: f.u, lecture: f.lecture || 0})); });
/* un regard posé au doigt : le croquis est commencé, donc enregistré */
const poserRegard = async (p, x, y) => { await C.regler(p, x, y, 12); await C.outil(p, {k: 'pt', t: 'regard', pal: 'reg'}); await C.toucher(p, x, y); await C.outil(p, {k: 'main'}); };
const prendreFond = async p => { await p.click('#modal-root button[data-m="f"]'); await p.waitForSelector('#modal-root .vc', {timeout: 10000}); await C.pause(p, 500); };
/* n39, suite : croquis commencé sur un plan en mètres annoncé en pieds, lu ainsi par une version d'avant : le même fichier rechargé laisse le plan
   d'avant sous le dessin et le dit ; un croquis neuf ne se voit proposer que le plan relu ; quand plus aucun croquis ne s'en sert, l'ancien
   reparaît, avec sa mention, pour être retiré */
const ECHELLE = 'Ce plan avait été lu à une autre échelle par une version d\'avant : relu, il ne tomberait plus sous le dessin. Ce croquis garde l\'ancien ; le plan relu servira aux croquis neufs.';
const MAL_LU = ' · mal lu par une version d\'avant';
async function planEnPieds(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    const pieds = await demoEn(p, {ins: 2}), v1 = await p.evaluate(() => location.hash);
    await fondAuChoix(p, 'plan-fictif.dxf', pieds);
    const id = await dAvant(p, .3048);
    await choix(p); await prendreFond(p);
    await poserRegard(p, 18, 12);
    const lire = async () => Object.assign(await etat38(p), await p.evaluate(() => { const S = window.__vcEd.etat; return {id: S.fond && S.fond.id, el: S.doc.el.map(e => [e.id, e.x, e.y])}; }));
    const e0 = await lire();
    await clic(p, '.vc [data-p="calques"]', 400);
    for (const fois of ['', ' ; encore une fois : pareil']){
      await chargerPar(p, '.vc input[data-a="fondFichier"]', 'plan-fictif.dxf', pieds, '^(Fond chargé|Ce plan )');
      const m = dernier(await msgs(p)), e1 = await lire(), F = await fondsEtude(p), lu = F.filter(f => f.id !== id);
      R.ok(e0.id === id && e0.u === .3048 && e0.n === 1 && m === ECHELLE && J(e1) === J(e0) && F.length === 2 && lu.length === 1 && lu[0].u === 1 && lu[0].lecture === 1,
        'n39 : croquis commencé sur un plan en mètres lu en pieds par une version d\'avant, le même fichier rechargé : « ' + ECHELLE + ' », rien ne bouge, le plan relu est dans l\'étude' + fois + ' (' + J({m, e0, e1, F}) + ')');
    }
    await C.fermerCroquis(p);
    /* dossier n° 2 de la même étude */
    await p.click('[data-act="v-new"] >> visible=true'); await p.waitForSelector('#m-adr');
    await p.waitForFunction(() => !!document.activeElement && document.activeElement.id === 'm-adr', null, {timeout: 5000});
    await p.fill('#m-adr', '40 rue Fictive'); await p.fill('#m-com', '99000 Ville-Exemple'); await p.click('#modal-root button.primary');
    await p.waitForFunction(h => /\/v\//.test(location.hash) && location.hash !== h, v1, {timeout: 8000}); await p.waitForSelector('[data-act="vc-ouvrir"]');
    await refDossier(p, 'AB 106');
    const c2 = await choix(p);
    if (c2.L.length) await prendreFond(p); else await annulerChoix(p);
    const f2 = await p.evaluate(() => { const S = window.__vcEd.etat; return S.fond && {id: S.fond.id, u: S.fond.u}; });
    R.ok(noms(c2) === J(['plan-fictif']) && !c2.L[0].texte.includes(MAL_LU) && !!f2 && f2.id !== id && f2.u === 1,
      'n39 : croquis neuf d\'un autre dossier : un seul « plan-fictif » dans « Fonds de l\'étude », le plan relu, en mètres (' + J({L: c2.L, f2, id}) + ')');
    await C.fermerCroquis(p);
    /* le croquis du dossier n° 1 supprimé */
    await p.evaluate(h => { location.hash = h; }, v1); await C.pause(p, 600);
    await C.ouvrirCroquis(p, {dejaCommence: true, repli: true});
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(p, 300); await p.click('.vc [data-a="docSuppr"]'); await C.pause(p, 650); await p.click('.vc .vc-modal [data-r="1"]');
    await p.waitForFunction(() => !document.querySelector('#modal-root .vc'), null, {timeout: 10000}); await C.pause(p, 600);
    const c1 = await choix(p), a = c1.L[0] || {}, b = c1.L[1] || {};
    R.ok(noms(c1) === J(['plan-fictif', 'plan-fictif']) && !(a.texte || '').includes(MAL_LU) && (b.texte || '').includes(MAL_LU) && b.corbeille === true,
      'n39 : plus aucun croquis sur l\'ancien : il suit le plan relu, avec « ' + MAL_LU + ' » et de quoi le retirer (' + J(c1.L) + ')');
    await p.evaluate(() => { const l = document.querySelectorAll('#modal-root button[data-m="r"]'); if (l.length) l[l.length - 1].click(); }); await C.pause(p, 500);
    await clic(p, '#modal-root .danger-solid', 800);
    const F = await fondsEtude(p), reste = await p.evaluate(() => document.querySelectorAll('#modal-root .vc-fl').length);
    R.ok(F.length === 1 && F[0].u === 1 && F[0].lecture === 1 && reste === 1, 'n39 : l\'ancien retiré : il reste le plan relu (' + J({F, reste}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
/* n39, suite : étude d'une version d'avant restaurée de sa sauvegarde, qui coupe les textes à 200 signes et les noms de calques à 120, et ôte leur
   couleur vraie : le même fichier, relu, est reconnu, le croquis garde son plan */
const calque39 = (nom, aci, vraie) => '  0\r\nLAYER\r\n  2\r\n' + nom + '\r\n 70\r\n0\r\n 62\r\n' + aci + '\r\n' + (vraie == null ? '' : '420\r\n' + vraie + '\r\n');
const LONG39 = 'CALQUE_FICTIF_' + 'TRES_LONG_'.repeat(12);
const PLAN39 = '  0\r\nSECTION\r\n  2\r\nTABLES\r\n  0\r\nTABLE\r\n  2\r\nLAYER\r\n' + calque39('PARCELLE', 7, 16711680) + calque39('PARCELLETEX', 3) + calque39(LONG39, 5, 255) + '  0\r\nENDTAB\r\n  0\r\nENDSEC\r\n'
  + dxf([parc(0, 0, 20, 30), parc(20, 0, 40, 30), texte('PARCELLETEX', '106', 8, 15, 2), texte(LONG39, 'Mention fictive ' + 'tres longue '.repeat(30), 8, 20, 2)]);
async function sauvegardeDAvant(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p, {refCad: 'AB 106'}); await journal(p);
    await fondAuChoix(p, 'plan-fictif.dxf', PLAN39);
    const id = await dAvant(p, 1);
    await choix(p); await prendreFond(p);
    await poserRegard(p, 5, -4);
    await C.fermerCroquis(p);
    const forme = () => p.evaluate(async id => { const f = await window.__VT.DB.get('fonds', id); return f && {textes: Math.max(...f.T.map(t => t.t.length)), calques: Math.max(...f.calques.map(c => c.nom.length)), vraies: f.calques.filter(c => c.rgb != null).length, lecture: f.lecture || 0}; }, id);
    const g0 = await forme(), h = await p.evaluate(() => location.hash);
    await p.evaluate(async () => {
      const T = window.__VT, S0 = window.__VT_SAVE; let blob = null; window.__VT_SAVE = async b => { blob = b; return true; };
      try { await T.exportEtude(); } finally { window.__VT_SAVE = S0; }
      window.__m253 = T.restoreZip(blob);
    });
    await p.waitForFunction(() => [...document.querySelectorAll('#modal-root .modal .m-title')].some(t => t.textContent === 'Remplacer l\'étude ?'), null, {timeout: 10000});
    await C.pause(p, 400); await p.click('#modal-root .danger-solid'); await p.evaluate(() => window.__m253); await C.pause(p, 800);
    const g1 = await forme();
    await p.evaluate(h => { location.hash = h; }, h); await p.waitForSelector('[data-act="vc-ouvrir"]', {timeout: 10000}); await C.pause(p, 400);
    await C.ouvrirCroquis(p, {dejaCommence: true, repli: true});
    const e0 = await etat38(p);
    await clic(p, '.vc [data-p="calques"]', 400);
    await chargerParPanneau(p, PLAN39);
    const m = dernier(await msgs(p)), a = await msgFond(p, DEJA), F = await fondsEtude(p), e1 = await etat38(p), idF = await p.evaluate(() => window.__vcEd.etat.fond.id);
    R.ok(!!g0 && g0.textes > 200 && g0.calques > 120 && g0.vraies === 2 && !!g1 && g1.textes === 200 && g1.calques === 120 && g1.vraies === 0 && !g1.lecture
      && m === a && F.length === 1 && F[0].id === id && idF === id && J(e1) === J(e0),
      'n39 : étude d\'une version d\'avant restaurée de sa sauvegarde, le même fichier rechargé : « ' + a + ' », un seul fond dans l\'étude, rien ne bouge (' + J({g0, g1, m, F, e0, e1}) + ')');
  } finally { erreursToutes.push(...A.erreurs); await A.fermer(); }
}
(async () => {
  for (const f of [premiereOuverture, constatAutre, absente, sansReference, doute, cinqEndroits, fondCharge, fondChargeIntrouvable, fondRemplace, constatSigne,
    panneauDossier, allerAuDossier, ajusterDossier, chercherReference, rechargerFond, retirerFond, choixDuFond, calageSurParcelle, avisDeLHote, zonePaysage, zonePortrait, zoneOuverture, zonePetite,
    repliAdresse, repliParcelleManquante, repliIntrouvableOuDouteux, repliFondCharge, repliDefait, zoomZone, voirZone, sansZone, tournerZone,
    tournerHistorique, uniteEntete, reseauxAilleurs, fichierCoupe, planRemplace, saisieEnCours, planMalLu, planEnPieds, sauvegardeDAvant]){
    try { await f(); } catch (e){ R.ok(false, f.name + ' : exception du test : ' + String(e && e.stack || e).split('\n').slice(0, 2).join(' ')); }
  }
  R.ok(!erreursToutes.length, 'n10 : aucune erreur dans la console, toutes sections comprises (' + erreursToutes.slice(0, 3).join(' | ') + ')');
  R.fin();
})();
