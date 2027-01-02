// Lot « Équipements » (souhaits 7, 8, 15 et 18 ; `.claude/conception-equipements.md`) dans l'éditeur du croquis, dans Chromium (données
// fictives, fond fictif de VCroquis.demoDxf()).
// m130, niveau d'étage précis (souhait 15 ; décision D7) :
// e1 : la fiche d'un lavabo a les puces Niveau Sous-sol | RDC | 1er | 2e | 3e | Combles, puis le bouton « Autre… », aucune puce pressée ;
//      « 2e » écrit p.niv 'etage' et p.etage '2' en un pas d'annulation, la puce est pressée, seule, et l'étiquette à l'écran devient
//      « Lavabo (2e étage) » ; un second toucher sur elle vide le niveau (niv '', plus de clé etage) ; « RDC » après « 2e » retire etage ;
//      « Autre… » ouvre un dialogue au clavier numérique : 5 donne p.etage '5' en un pas et une puce « 5e » pressée entre 3e et Combles, que
//      le dialogue suivant propose ; « abc », « 0 » et « 100 » sont refusés avec un toast, sans rien changer ni pas d'annulation ; le même
//      étage ne fait aucun pas ; « Annuler » rend l'étage d'avant ; Échap ou le bouton « Annuler » du dialogue : rien ne change, aucun pas ;
//      « Combles » écrit etage 'combles' en un pas, étiquette « Lavabo (combles) » à l'écran ; « Sous-sol » après « Combles » retire etage ;
//      un croquis d'avant m130 (niv 'etage' sans numéro) montre la puce « Étage (à préciser) » pressée, à cette place, et elle seule, de même
//      un numéro illisible ('05') ; un étage 7 venu d'un fichier, la puce « 7e » pressée ; un second toucher sur ces puces vide le niveau
//      (niv '', plus de clé etage) en un pas, la puce ajoutée disparaît, et « Annuler » rend la valeur ;
//      une valeur de puce écrite dans niv ('etage:2', 'etage:7' : fichier fait à la main, code inconnu) : aucune puce pressée, ni « 7e » ;
//      « 2e » y écrit niv 'etage' et etage '2' ;
//      Lavabo → Évier par le sélecteur Type : niv et etage gardés, aucun toast ; « Annuler » rend le lavabo et son étage ; sans étage, aucune
//      clé etage n'est écrite ; un WC au 7e changé en lavabo garde son étage ; aucune erreur dans la console.
// e1 échoue sur ee7b979 (puces Sous-sol | RDC | Étage, ni « Autre… » ni p.etage ; le changement de type efface etage avec un toast).
// m131, WC à lave-mains intégré (souhait 18 ; décisions D1, D5 et D7) :
// l6 : la fiche du WC a, juste après le Niveau, une puce « + lave-mains » non pressée et l'aide « Lave-mains intégré au WC ; raccordé à
//      part : dessinez un Lavabo. », l'en-tête « WC » et une étiquette sans texte indicatif ; la puce écrit p.lm 'oui' en un pas
//      d'annulation, elle est pressée, l'en-tête et le texte indicatif de l'étiquette deviennent « WC + lave-mains », l'étiquette est posée
//      et dessinée à l'écran ; un second toucher retire la clé lm (jamais une valeur vide) en un pas, « Annuler » la rend ; un lavabo n'a ni
//      la puce ni l'aide ; WC + lave-mains → Lavabo par le sélecteur Type : clé lm effacée, avec le toast « Type changé : une caractéristique
//      ne s'applique plus et est effacée · « Annuler » les rétablit » ; « Annuler » rend le WC + lave-mains ; aucune erreur dans la console.
// l6 échoue sur 824fabf (ni puce ni aide ; le toast du changement de type y paraît déjà).
// m133, autres appareils, palette et fiche (souhait 7 ; décisions D7, D2 et D10) :
// e2 : « Autre appareil » est le dernier item de la palette Appareils EU ; posé au toucher, il est sans nom, en un pas, et sa fiche
//      s'ouvre sur le champ Nom, en tête et vide, sans focus ni dialogue ; puces des noms proposés : ceux du cadrage, puis « Bidet
//      suspendu », déjà donné à un autre objet du croquis, mais pas « Lavabo », nom refusé venu d'un fichier ; puces EU | EP ;
//      « Compté au constat » : « Autre appareil (ligne à son nom) » pressée, puis les lignes EU du formulaire ; texte indicatif de
//      l'abréviation « ? » (sans nom). Puce « Bidet » : nom écrit en un pas, en-tête « Bidet », puce pressée, « Bidet (ligne à son
//      nom) », texte indicatif « Bi » (m147 : la puce ne dit plus « Autres : <nom> » ; échoue sur daf662b) ;
//      étiquette « Bidet », posée et dessinée ; un second toucher sur la puce pressée ne fait rien. Noms tapés « Lavabo », « Douche
//      italienne », « Puits perdu » : refusés avec le toast qui nomme l'objet à poser, « Bidet » rendu, aucun pas. Abréviation « BD » en
//      un pas (lettres du symbole) ; « Ω », illisible au PDF, refusée avec un toast, « BD » rendue. « Compté au constat » WC : row « wc »
//      en un pas, puce pressée ; un second toucher ne fait rien. EU → EP : un pas, nom et abréviation gardés, row vidé, toast « Type
//      changé : … », puces des noms EP ; « Annuler » rend l'appareil EU compté en WC. « Lavabo » venu d'un fichier : lu tel quel (en-tête,
//      champ, étiquette) ; « Vasque » tapé : refusé, « Lavabo » rendu. « Autre ouvrage EP », dernier item des Ouvrages EP, posé seul :
//      fiche sur le nom, puces EP, bouton « Rejet au sol » ; « Rigole » tapé, puis un autre ouvrage EP posé : « Rigole » proposé après les
//      noms du cadrage, « Bidet » (EU) non ; aucune erreur dans la console.
// e2 échoue sur 53fe487 (« Autre appareil » absent de la palette ; les contrôles suivants ne sont pas lancés).
// m134, étiquette commune (souhait 8 ; décision D6 ; c8, à la suite de c1 à c7 de vm/equipements.js : e3 est le test prévu pour m135) :
// c8 : douche porteur (titre « sdb »), lavabo et WC + lave-mains liés à elle, au 1er étage, étiquettes à placer : à l'écran « Salle de bain
//      (1er étage) » puis « douche, lavabo, WC + lave-mains », une fois chacune, aucune étiquette propre d'un membre ; témoin « Évier
//      (RDC) » à part ; de même au plan PDF de l'état des lieux, produit par la sortie de l'éditeur (textes captés à l'appel de la
//      bibliothèque PDF, sans les liserés). Le lavabo changé en évier par le sélecteur Type : lien gardé, aucun toast, un pas, « douche,
//      évier, WC + lave-mains » ; « Annuler » rend le lavabo lié ; la douche changée en baignoire : titre gardé, « baignoire,
//      lavabo, WC + lave-mains » ; le témoin, au lien et au titre vides (fichier fait à la main), changé en lavabo : aucune de ces clés
//      écrite, « Lavabo (RDC) » ; aucune erreur dans la console.
// c8 échoue sur 344c7b2 (5 cas : chacun son étiquette, à l'écran et au plan PDF ; le changement de type efface lien et titre avec un
// toast) ; y passent « Annuler » et la console.
// m135, étiquette commune, 2e partie (souhait 8 ; décisions D6 et D7) :
// e3 : douche D au lien vers elle-même (M4), lavabo L et WC + lave-mains W voisins, lave-linge F à 3,8 m, descente EP, lavabo « Projet »,
//      lavabo « À supprimer », douche X et son WC Y réunis, au 1er étage. Fiche de la douche seule : bouton « Étiquette commune… » ;
//      absent de la fiche de la descente, présent sur celle du lavabo « Projet ». Le bouton ouvre le mode : fiche fermée, bandeau « Touchez
//      les appareils à réunir avec la Douche · 2 choisis » (L et W, voisins choisis d'avance depuis m153 ; avant : « 0 choisi »),
//      « Terminé », « Annuler » ; un toucher sur chacun : « 0 choisi ». Toucher sur L : « 1 choisi » ; le zoom garde le mode ;
//      W : « 2 choisis », halos du porteur (orange) et des deux choisis, seulement ; rien d'écrit, aucun pas. Double toucher sur F : ajouté
//      une fois, toast « Loin du porteur : le plan ne le désignera que par la liste. » ; un toucher de plus le retire. Refus, avec leur toast,
//      dans l'ordre de D7 : descente EP, lavabo « Projet », lavabo « À supprimer », WC d'un autre groupe, porteur d'un autre groupe ; sur le
//      porteur : rien. « Terminé » : un pas, L et W liés, lien de D effacé, F sans lien, mode fermé, fiche de D, toast « Lavabo et évier
//      comptent à part (Évier) ; … » ; à l'écran l'étiquette commune seule ; « Annuler » rend les trois étiquettes, « Rétablir » le groupe.
//      Fiche du porteur : puces Salle de bain | Salle d'eau | Cuisine | Buanderie | Aucun, aucune pressée ; « Compté au constat : Salle de
//      bain 1, Évier 1, WC 1 » ; texte indicatif sur une ligne (M3) ; « Modifier le groupe », « Défaire » ; « Salle d'eau » en un pas, à
//      l'écran ; un second toucher retire la clé etiqTitre. M6 : niveau de L changé, étiquette du porteur posée d'office replacée, déplacée à
//      la main gardée. Fiche de L : « Étiquette réunie avec la Douche », champ, « Affichée » et « Replacer » grisés ; « Voir » choisit D et
//      centre la vue ; « Séparer » (aussi après « Replacer toutes les étiquettes ») : un pas, lien retiré, étiquette de L posée, le groupe
//      garde D et W. D supprimée : un pas, liens retirés, étiquettes de L et W posées ; « Annuler » rend tout. « Modifier le groupe » : L et W
//      choisis ; W retiré, « Terminé » : un pas, clé retirée, étiquette posée. « Annuler » du bandeau, autre outil, Échap : mode fermé, rien
//      d'écrit. L supprimé : un pas, étiquette du porteur replacée. Lave-linge seul, « Terminé » sans choix : rien d'écrit ; « Modifier le
//      groupe » sans choix : groupe défait, titre compris. « Annuler » de la barre ferme le mode. « Défaire » : un pas, liens et titre
//      effacés, trois étiquettes posées ; « Annuler » les rend ; aucune erreur dans la console.
//      Après la relecture : le bouton du lavabo « Projet » n'ouvre pas le mode, toast « … ; réunissez-le sur l'avant-projet » (M7).
//      Nouveau croquis : douche au lien orphelin (« ZZ », absent) : bouton, le lavabo voisin choisi d'avance (m153 ; avant : un toucher),
//      « Terminé » : un pas, clé retirée, groupe formé (M6) ; évier titré « cuisine », son dernier membre séparé puis supprimé : titre
//      retiré dans le même pas, « Annuler » le rend ; puis nouveau groupe évier + lave-linge (le WC séparé, choisi d'avance lui aussi,
//      retiré d'un toucher : m153) : aucun titre, aucune puce pressée, pas de toast (M1) ; douche réunie avec une chaudière et deux
//      autres appareils : « Compté au constat : Salle de bain 1, Chaudière (purge, condensat) 1, Piscine (vidange) 1, Piscine 1 » (M2 et
//      M4 ; sans « Autres : » depuis m147, échoue sur daf662b) ; « Séparer » de ces membres : étiquette masquée gardée masquée,
//      déplacée à la main gardée en place, posée d'office replacée (M3 et M5 : ce que dit le LISEZMOI) ; sur l'avant-projet, le bouton
//      d'un appareil « À supprimer » n'ouvre pas le mode, toast « … ; réunissez-le sur l'état des lieux » (M7).
// e3 échoue sur 82f9ae2 (pas de bouton « Étiquette commune… » ; les contrôles suivants ne sont pas lancés) ; sans la correction de la
// relecture, 6 cas échouent : M7 (état des lieux, avant-projet), M1 (dernier membre séparé, supprimé, nouveau groupe) et « Compté au
// constat » (M2 et M4) ; le cas M3 et M5 passe aussi sans elle (seul le texte a changé).
// m141, ordre de l'étiquette commune (réponse ordre-etiquette-commune du 16 nov. 2026, choix b ; décision D7 de
//      `.claude/conception-v172.md`) : la liste suit l'ordre de l'exemple de la conception (douche, lavabo, WC), porteur compris ; le
//      porteur garde son rôle. Attentes changées : c8 « douche, lavabo, WC + lave-mains », « douche, évier, WC + lave-mains »,
//      « baignoire, lavabo, WC + lave-mains » ; e3 « douche, lavabo, WC + lave-mains » et « Compté au constat : Salle de bain 1, Évier 1,
//      WC 1 ».
// c11 : WC + lave-mains W porteur, douche D et lavabo L liés à lui, au 1er étage : à l'écran et au plan PDF « Salle de bain (1er étage) »
//      puis « douche, lavabo, WC + lave-mains », une fois chacune, aucune étiquette propre. Fiche de W : « Compté au constat : Salle de
//      bain 1, Évier 1, WC 1 », texte indicatif « Salle de bain (1er étage) — douche, lavabo, WC + lave-mains », « Modifier le groupe » et
//      « Défaire ». Fiche de D : « Étiquette réunie avec le WC + lave-mains », « Voir » vers W. Puce « Salle d'eau » : titre écrit sur W, un
//      pas, « Salle d'eau (1er étage) » à l'écran. « Modifier le groupe » : mode ouvert pour W, D et L choisis, halos ; « Annuler » du
//      bandeau : rien d'écrit. D retiré, « Terminé » : un pas, lien retiré, étiquette de D posée, « Lavabo, WC + lave-mains (1er étage) ».
//      « Défaire », puis W supprimé : un pas, liens retirés, étiquettes des membres posées ; « Annuler » rend le groupe. Aucune erreur dans
//      la console.
// c11 échoue sur 5549078 (ordre du catalogue, porteur en tête : « WC + lave-mains, lavabo, douche », « Compté au constat : WC 1, Évier 1,
// Salle de bain 1 ») : 8 cas sur 14 (écran, plan PDF, compte, texte indicatif, « Salle d'eau », douche retirée, les deux « Annuler ») ; y
// passent la fiche du membre, « Modifier le groupe », « Annuler » du bandeau, « Défaire », la suppression et la console. De même 5 cas de
// c8 et 6 de e3, aux attentes changées (avant : « douche, WC + lave-mains, lavabo », « Salle de bain 1, WC 1, Évier 1 »).
// m153, voisins d'une étiquette commune choisis d'avance (réponse e4 du 16 nov. 2026, choix b : « Présélection des appareils EU à moins
//      de 3 m et au même niveau, à retirer d'un toucher » ; réponse S9 du 17 nov. 2026, choix a ; décision D21 de
//      `.claude/conception-v172.md`) : à la création, le mode « Réunir » s'ouvre avec les appareils EU à 3 m au plus du porteur, au même
//      niveau, déjà choisis ; un toucher en retire un ; rien n'est écrit avant « Terminé » ; « Modifier le groupe » reprend le groupe tel
//      qu'il est. Attentes changées dans e3 (trois cas, un de plus) : à l'entrée du mode pour la douche, « 2 choisis » (le lavabo et le WC,
//      à 1,5 m, au 1er étage comme elle) au lieu de « 0 choisi » ; cas ajouté : un toucher sur chacun les retire, « 0 choisi », et la
//      suite repart d'un choix vide ; M6 : le lavabo, choisi d'avance, n'est plus touché ; M1 : le lave-linge et le WC séparé, voisins
//      sans niveau de l'évier, sont choisis d'avance, le WC est retiré d'un toucher au lieu du lave-linge touché. Le cas du lave-linge
//      seul (« Terminé » sans choix) dit en plus qu'aucun voisin n'est choisi d'avance : le lavabo et le WC Y, à 2,5 m de lui, sont
//      déjà réunis avec une douche.
// c13 : le plan du cas c12 de vm/equipements.js, autour du centre de la vue : WC porteur au RDC ; lavabo à 2 m et douche à 2,83 m, au
//      RDC ; évier à 4 m ; baignoire du 1er étage, lave-linge « Projet », descente EP, WC réuni avec une autre douche, cette douche,
//      lavabo sans niveau. « Étiquette commune… » du WC : mode ouvert, le lavabo puis la douche choisis, eux seuls, bandeau « … avec le
//      WC · 2 choisis », fiche fermée ; halos du porteur et des deux choisis, seulement ; toast « 2 appareils à moins de 3 m, au même
//      niveau : déjà choisis. Touchez-en un pour le retirer. », affiché 4 s. « Annuler » du bandeau : rien d'écrit, fiche du WC. Nouvelle
//      entrée, toucher sur le lavabo : retiré, « 1 choisi », rien d'écrit ; « Terminé » : un pas, la douche liée au WC, rien d'autre de
//      changé, groupe WC et douche seulement, « Salle de bain (RDC) » puis « douche, WC » ; constat déduit du croquis inchangé, chaque
//      appareil compté à sa ligne (« Ne jamais fusionner des appareils ensemble », commentaire de la réponse e4) ; « Annuler » de la
//      barre : le croquis revient tel quel. Groupe existant (douche réunie avec le WC, lavabo libre) : « Modifier le groupe » : la douche
//      seule, le lavabo voisin n'est pas ajouté, aucun toast ; « Étiquette commune… » du lavabo : l'évier seul, « 1 choisi », toast
//      « 1 appareil à moins de 3 m, au même niveau : déjà choisi. Touchez-le pour le retirer. » ; baignoire du 1er étage, lavabo sans
//      niveau à 1 m du WC (S9 a) : « 0 choisi », aucun toast ; rien d'écrit par ces entrées. Ordre des refus d'un toucher (m153 met en
//      commun les tests du mode « Réunir », dans le même ordre) : un appareil qui a deux raisons d'être refusé reçoit le message de la
//      première : descente EP « Projet » : « seuls les appareils des eaux usées » ; lavabo « Présumé » réuni avec une douche
//      « Présumé », puis cette douche : « Statut différent de celui du WC ». Aucune erreur dans la console.
// c13 échoue sur 5730857 (« 0 choisi » à l'entrée, ni halo de choix ni toast) : 8 cas sur 19 (l'entrée, les halos, le toast et sa durée,
// le toucher sur le lavabo, « Terminé », le texte de l'étiquette, l'entrée du lavabo) ; y passent les deux « Annuler », le constat
// inchangé, « Modifier le groupe », les deux entrées sans voisin, « rien d'écrit », l'ordre des refus (une garde : les messages
// d'avant) et la console. De même e3 : ses 4 cas aux attentes changées ou ajouté, puis la suite du cas, en cascade (39 cas en tout :
// sur la base, les deux touchers qui retirent les voisins les ajoutent).
// c14 (m195 ; réponses 6 b et 7 b du 8 déc. 2026) : WC porteur P, lavabo L (2 m) et douche D (2,83 m) choisis d'avance, évier E, descente
//      EP G. Partie libre : sous la barre du haut, à droite des outils, à gauche de la navigation, au-dessus du bandeau. À 400 px/m, L et
//      D hors d'elle : à l'entrée, la vue se cadre (échelle réduite juste assez : boîte des symboles = partie libre moins 40 px, à 1 %
//      près ; centrée à 2 px près ; sans tourner), rien d'écrit, vue enregistrée ; Échap : la vue reste. Tout vu (40 px/m) : vue inchangée.
//      Groupe à 150 m (5 px/m) : vue déplacée, même échelle. Fiche ouverte sur L et D (130 px/m) : fermée, rien ne bouge. Plan tourné
//      (0,5 rad) : rotation gardée. « Modifier le groupe » : cadrée, aucun message. Message d'entrée effacé par « Terminé », « Annuler » de
//      la barre et du bandeau, Échap, « Choisir », « Contrôles » ; restent le message de « Terminé » (lavabo) et un refus ; mode ouvert :
//      encore là à 3 s. Aucune erreur dans la console.
//      Reprise : plan tourné (0,5 rad) : échelle juste assez et centrage, la boîte prise dans le repère du plan ; 45°, 300 px/m, groupe
//      hors de l'écran qui y tient : même échelle, centré. Lavabo entier en haut à droite, au-dessus de la navigation : rien ne bouge.
//      Lavabo porteur au bout droit de son groupe (WC à 2 m à gauche, douche à 2 m au-dessus, 400 px/m) : boîte poussée à gauche dans la
//      partie libre, le lavabo en deçà de la limite de sa fiche ; « Annuler » du bandeau et « Terminé » la rouvrent sans faire glisser la
//      vue ; de même en portrait (800 × 1280, fiche en bas, 150 px/m : boîte poussée vers le haut).
// c14 échoue sur 9ab98d5 : 16 cas sur 26 (le cadrage, l'échelle, le groupe lointain, le plan tourné (deux cas), le plan à 45°,
// « Modifier le groupe », les deux sorties sans glissement, le portrait, les six sorties du message) ; y passent « rien d'écrit », Échap,
// tout vu, la fiche ouverte, le lavabo au-dessus de la navigation, les deux messages qui restent, le mode ouvert et la console (deux).
// Les 6 cas de la reprise échouent sur la première version de m195 (20/26) ; tous passent après (26/26).
// c15 (m243) : une étiquette posée d'office suit son texte. Sans fond, au toucher : regard, douche, évier, lave-linge et deux descentes
//      posés, leur fiche remplie aussitôt (tampon, dimensions, profondeur, niveau, côté) : aucune étiquette sur son symbole, chacune à la
//      place d'une pose neuve du même texte ; aperçu du plan : « Aucun chevauchement ». Tuyau tracé d'un regard à une boîte des EU :
//      « Regard » devient « Regard EU » sans toucher sa fiche, reposé en un seul pas ; les étiquettes au texte inchangé restent ;
//      « Annuler », puis « Rétablir » : le croquis d'avant, puis d'après, tels quels. Croquis injecté : étiquette déplacée à la main ou
//      masquée, place inchangée ; personnalisée ou placée par « Espacer », reposée ; sans place enregistrée, elle en reçoit une, même au
//      texte inchangé ; ces six gestes défaits un à un, puis refaits : chaque étape telle quelle ; propriété absente de l'étiquette : rien
//      ne bouge ; type changé : la même règle, et une étiquette personnalisée va à côté du nouveau symbole. Texte différent d'un plan à
//      l'autre (tuyau « Projet »), plan affiché changé, puis la fiche d'un autre regard remplie : seule l'étiquette de celui-ci bouge. Deux
//      regards à 0,9 m dont le texte change du même geste : reposés l'un après l'autre, dans l'ordre du dessin. « Séparer » un lavabo de
//      cinq appareils réunis : places de la v1.7.9. Croquis ancien, rempli après la pose : ouvert, plan affiché changé deux fois, fermé :
//      identique à l'octet dans la base, rev compris ; page rechargée, un niveau changé : sa seule étiquette est reposée. Tuyau coupé, la
//      partie d'origine « À supprimer », diamètre changé sur l'avant-projet : l'écran montre aussitôt les places neuves. Avant-projet
//      affiché, travail sur le projet (tuyau en aval d'un regard unitaire, puis regard, « À supprimer » ; tuyau coudé coupé, « À supprimer »
//      du côté du WC) : l'état des lieux garde toutes ses places et son impression. État des lieux affiché, un regard et une boîte passés
//      « Projet », puis la boîte « Unitaire » : sur l'avant-projet, à côté de leur symbole. Étiquette placée par « Espacer », Ø100 corrigé en
//      Ø125 : place gardée, aucun chevauchement ; texte plus long, ou d'une ligne de plus : reposée. Console sans erreur.
// c15 échoue sur 92826f7 (v1.7.9, avant m243) : 11 cas sur 26 (les six objets, l'aperçu (« 6 chevauchements »), le tuyau tracé, les textes
// changés dans la fiche, le type changé, le plan affiché changé, les deux regards voisins, le croquis rouvert, le tuyau coupé, les éléments
// « Projet », les étiquettes espacées au texte plus long) ; y passent les étiquettes qui ne doivent pas bouger, « Annuler » et « Rétablir »,
// « Séparer », le croquis ancien et la console (195/206 en tout ; après : 206/206). La première version de m243, qui suivait le texte du plan
// affiché, échoue sur cinq des six derniers cas ajoutés (201/206) : les trois gestes sur le projet, les éléments « Projet », Ø125.
// usage : node tests/navigateur/equipements.js [-v] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('equipements');

/* Dossier neuf et croquis ouvert sur le fond fictif. */
async function croquisNeuf(){
  const A = await C.ouvrir(); await C.etudeEtDossier(A.p); await C.ouvrirCroquis(A.p); return A;
}
const erreurs = (A, k) => R.ok(!A.erreurs.length, k + ' : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : ''));
async function choisir(p, id){ await p.evaluate(id => window.__vcEd.selectionner(id), id); await C.pause(p, 300); }
const elDoc = async (p, id) => (await C.docCroquis(p)).el.find(e => e.id === id);
const nUndo = p => p.evaluate(() => window.__vcEd.etat.undo.length);
const annuler = async p => { await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 250); };
const puce = (k, v) => '.vc .vc-pcorps button.vc-chip[data-a="prop"][data-k="' + k + '"][data-v="' + v + '"]';
async function toucherPuce(p, k, v){ const b = await p.$(puce(k, v)); if (!b) return false; await b.click(); await C.pause(p, 300); return true; }
const toastVu = p => p.evaluate(() => { const t = document.querySelector('.vc .vc-toast'); return t && t.classList.contains('on') ? t.textContent : ''; });
const effacerToast = p => p.evaluate(() => { const t = document.querySelector('.vc .vc-toast'); if (t){ t.classList.remove('on'); t.textContent = ''; } });
/* niveau enregistré : niv et etage, « sans clé » quand etage manque */
const niveau = e => e ? JSON.stringify({t: e.t, niv: e.p.niv}) + ('etage' in e.p ? ' etage ' + JSON.stringify(e.p.etage) : ' sans clé etage') : 'absent';
/* puces Niveau de la fiche, dans l'ordre (valeur/libellé/pressée), et le dernier bouton du groupe */
const pucesNiv = p => p.evaluate(() => {
  const c = document.querySelector('.vc .vc-pcorps'), b = c ? Array.from(c.querySelectorAll('button.vc-chip[data-a="prop"][data-k="niv"]')) : [];
  const g = b.length ? b[0].closest('.vc-chips') : null, der = g && g.lastElementChild;
  return {puces: b.map(x => x.dataset.v + '/' + x.textContent + '/' + x.getAttribute('aria-pressed')).join(' | '),
    autre: der && der.dataset.a === 'nivAutre' ? der.textContent : ''};
});
const BASE = ['ss/Sous-sol', 'rdc/RDC', 'etage:1/1er', 'etage:2/2e', 'etage:3/3e', 'etage:combles/Combles'];
/* puces attendues : celle de valeur v pressée ; sup : puce de plus, placée entre 3e et Combles */
function attendu(v, sup){ const l = BASE.slice(); if (sup) l.splice(5, 0, sup); return l.map(x => x + '/' + (x.split('/')[0] === v)).join(' | '); }
/* textes écrits sur le canevas au dessin suivant */
async function textesEcran(p){
  await p.evaluate(() => {
    if (!window.__textesPris){ window.__textesPris = true; const f = CanvasRenderingContext2D.prototype.fillText;
      CanvasRenderingContext2D.prototype.fillText = function(t){ if (window.__textes) window.__textes.push(String(t)); return f.apply(this, arguments); }; }
    window.__textes = []; window.__vcEd.redessiner();
  });
  await C.pause(p, 300);
  return p.evaluate(() => window.__textes.slice());
}
/* « Autre… » : dialogue, saisie, « Valider » ; rend le mode du clavier, la valeur proposée, le toast et si le dialogue reste ouvert */
async function autre(p, txt){
  const b = await p.$('.vc .vc-pcorps button[data-a="nivAutre"]'); if (!b) return {ouvert: false};
  await b.click(); await C.pause(p, 250);
  const i = await p.$('.vc .vc-modal input'); if (!i) return {ouvert: false};
  const mode = await i.getAttribute('inputmode'), val0 = await i.inputValue();
  await i.fill(txt); await effacerToast(p);
  const ok = await p.$('.vc .vc-modal button[data-r="1"]'); if (ok){ await ok.click(); await C.pause(p, 300); }
  return {ouvert: true, mode, val0, toast: await toastVu(p), reste: !!await p.$('.vc .vc-modal')};
}
/* « Autre… » refermé sans valider, après une saisie : Échap au clavier, ou bouton « Annuler » du dialogue */
async function autreFerme(p, txt, par){
  const b = await p.$('.vc .vc-pcorps button[data-a="nivAutre"]'); if (!b) return {ouvert: false};
  await b.click(); await C.pause(p, 250);
  const i = await p.$('.vc .vc-modal input'); if (!i) return {ouvert: false};
  await i.fill(txt); await effacerToast(p);
  if (par === 'Échap') await i.press('Escape');
  else { const n = await p.$('.vc .vc-modal button[data-r="0"]'); if (n) await n.click(); }
  await C.pause(p, 300);
  return {ouvert: true, toast: await toastVu(p), reste: !!await p.$('.vc .vc-modal')};
}
/* second toucher sur la puce pressée du Niveau, de valeur v, puis « Annuler » : l'objet après le toucher, le nombre de pas, les puces,
   l'objet après « Annuler » */
async function secondToucher(p, id, v){
  const u = await nUndo(p), ok = await toucherPuce(p, 'niv', v), e = await elDoc(p, id), u1 = await nUndo(p), f = await pucesNiv(p);
  await annuler(p);
  return {ok, e, pas: u1 - u, puces: f.puces, apres: await elDoc(p, id)};
}
const MSG = 'Numéro d\'étage attendu, de 1 à 99';

async function niveaux(){
  const A = await croquisNeuf(), p = A.p;
  try {
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy;
    const L1 = C.P('L1', 'lavabo', cx, cy); L1.lab = null;
    await C.injecter(p, {el: [L1, C.P('E2', 'evier', cx + 5, cy, {niv: 'etage'}), C.P('W3', 'wc', cx - 5, cy, {niv: 'etage', etage: '7'}),
      C.P('E4', 'douche', cx, cy + 5, {niv: 'etage', etage: '05'}), C.P('X5', 'lavabo', cx, cy - 5, {niv: 'etage:2'}), C.P('X6', 'douche', cx + 5, cy + 5, {niv: 'etage:7'})]});
    await C.regler(p, cx, cy, 40);
    await choisir(p, 'L1');
    let f = await pucesNiv(p);
    R.ok(f.puces === attendu('') && f.autre === 'Autre…', 'e1 fiche du lavabo : puces ' + BASE.map(x => x.split('/')[1]).join(' | ') + ', puis « Autre… », aucune pressée (obtenu '
      + f.puces + ', dernier bouton ' + JSON.stringify(f.autre) + ')');

    /* « 2e », puis second toucher */
    let u = await nUndo(p), ok = await toucherPuce(p, 'niv', 'etage:2'), e = await elDoc(p, 'L1'), u1 = await nUndo(p);
    f = await pucesNiv(p);
    R.ok(ok && e.p.niv === 'etage' && e.p.etage === '2' && u1 === u + 1 && f.puces === attendu('etage:2'),
      'e1 « 2e » : niv « etage », etage « 2 », un pas d\'annulation, puce « 2e » pressée seule (' + (ok ? '' : 'puce absente, ') + niveau(e) + ', pas ' + (u1 - u) + ', puces ' + f.puces + ')');
    const tx = await textesEcran(p);
    R.ok(tx.indexOf('Lavabo (2e étage)') >= 0, 'e1 à l\'écran, étiquette « Lavabo (2e étage) » (textes ' + JSON.stringify(tx.filter(t => /Lavabo|étage/.test(t))) + ')');
    ok = await toucherPuce(p, 'niv', 'etage:2'); e = await elDoc(p, 'L1'); const u2 = await nUndo(p); f = await pucesNiv(p);
    R.ok(ok && e.p.niv === '' && !('etage' in e.p) && u2 === u1 + 1 && f.puces === attendu(''),
      'e1 second toucher sur « 2e » : niveau vidé, sans clé etage, un pas, aucune puce pressée (' + niveau(e) + ', pas ' + (u2 - u1) + ', puces ' + f.puces + ')');
    await toucherPuce(p, 'niv', 'etage:2'); ok = await toucherPuce(p, 'niv', 'rdc'); e = await elDoc(p, 'L1'); f = await pucesNiv(p);
    R.ok(ok && e.p.niv === 'rdc' && !('etage' in e.p) && f.puces === attendu('rdc'), 'e1 « RDC » après « 2e » : etage retiré, puce RDC pressée (' + niveau(e) + ', puces ' + f.puces + ')');

    /* « Autre… » */
    u = await nUndo(p); let r = await autre(p, '5'); e = await elDoc(p, 'L1'); let u3 = await nUndo(p); f = await pucesNiv(p);
    R.ok(r.ouvert && r.mode === 'numeric' && r.val0 === '' && !r.reste && !r.toast && e.p.niv === 'etage' && e.p.etage === '5' && u3 === u + 1 && f.puces === attendu('etage:5', 'etage:5/5e'),
      'e1 « Autre… » 5 : clavier numérique, champ vide, etage « 5 » en un pas, puce « 5e » pressée entre 3e et Combles (' + JSON.stringify(r) + ', ' + niveau(e) + ', pas ' + (u3 - u)
      + ', puces ' + f.puces + ')');
    for (const s of ['abc', '0', '100']){
      u = await nUndo(p); r = await autre(p, s); e = await elDoc(p, 'L1'); u3 = await nUndo(p);
      R.ok(r.ouvert && r.toast === MSG && !r.reste && e.p.niv === 'etage' && e.p.etage === '5' && u3 === u,
        'e1 « Autre… » « ' + s + ' » refusé : toast « ' + MSG + ' », etage inchangé, aucun pas (' + JSON.stringify(r) + ', ' + niveau(e) + ', pas ' + (u3 - u) + ')');
    }
    u = await nUndo(p); r = await autre(p, '5'); e = await elDoc(p, 'L1'); u3 = await nUndo(p);
    R.ok(r.ouvert && r.val0 === '5' && !r.toast && e.p.etage === '5' && u3 === u, 'e1 « Autre… » propose l\'étage choisi (5) ; le même étage ne fait aucun pas (' + JSON.stringify(r) + ', pas ' + (u3 - u) + ')');
    r = await autre(p, ' 12 '); e = await elDoc(p, 'L1'); await annuler(p); const e0 = await elDoc(p, 'L1');
    R.ok(e.p.etage === '12' && e0.p.etage === '5' && e0.p.niv === 'etage', 'e1 « Autre… » « 12 » (espaces retirés), puis « Annuler » rend le 5e (' + niveau(e) + ' ; après « Annuler » ' + niveau(e0) + ')');
    /* « Autre… » refermé sans valider */
    await choisir(p, 'L1');
    for (const par of ['Échap', 'Annuler']){
      u = await nUndo(p); r = await autreFerme(p, '8', par); e = await elDoc(p, 'L1'); u3 = await nUndo(p);
      R.ok(r.ouvert && !r.reste && !r.toast && e.p.niv === 'etage' && e.p.etage === '5' && u3 === u, 'e1 « Autre… » refermé par ' + (par === 'Échap' ? 'Échap' : 'le bouton « Annuler »')
        + ' après « 8 » : rien ne change, aucun pas, aucun toast (' + JSON.stringify(r) + ', ' + niveau(e) + ', pas ' + (u3 - u) + ')');
    }

    /* « Combles », puis « Sous-sol » ; « Annuler » deux fois rend le 5e */
    u = await nUndo(p); ok = await toucherPuce(p, 'niv', 'etage:combles'); e = await elDoc(p, 'L1'); u3 = await nUndo(p); f = await pucesNiv(p);
    const txc = await textesEcran(p);
    R.ok(ok && e.p.niv === 'etage' && e.p.etage === 'combles' && u3 === u + 1 && f.puces === attendu('etage:combles') && txc.indexOf('Lavabo (combles)') >= 0,
      'e1 « Combles » : etage « combles » en un pas, puce Combles pressée seule, étiquette « Lavabo (combles) » à l\'écran (' + (ok ? '' : 'puce absente, ') + niveau(e) + ', pas ' + (u3 - u)
      + ', puces ' + f.puces + ', textes ' + JSON.stringify(txc.filter(t => /Lavabo/.test(t))) + ')');
    ok = await toucherPuce(p, 'niv', 'ss'); e = await elDoc(p, 'L1'); const u4 = await nUndo(p); f = await pucesNiv(p);
    R.ok(ok && e.p.niv === 'ss' && !('etage' in e.p) && u4 === u3 + 1 && f.puces === attendu('ss'),
      'e1 « Sous-sol » après « Combles » : etage retiré, un pas, puce Sous-sol pressée (' + niveau(e) + ', pas ' + (u4 - u3) + ', puces ' + f.puces + ')');
    await annuler(p); await annuler(p); e = await elDoc(p, 'L1');
    R.ok(e.p.niv === 'etage' && e.p.etage === '5', 'e1 « Annuler » deux fois rend le 5e (' + niveau(e) + ')');

    /* croquis d'avant m130 ; numéro illisible ; étage venu d'un fichier ; second toucher sur ces puces */
    await choisir(p, 'E2'); f = await pucesNiv(p);
    R.ok(f.puces === attendu('etage', 'etage/Étage (à préciser)'), 'e1 évier d\'avant m130 (niv « etage » sans numéro) : puce « Étage (à préciser) » pressée, seule (' + f.puces + ')');
    let st = await secondToucher(p, 'E2', 'etage');
    R.ok(st.ok && st.e.p.niv === '' && !('etage' in st.e.p) && st.pas === 1 && st.puces === attendu('') && st.apres.p.niv === 'etage' && !('etage' in st.apres.p),
      'e1 second toucher sur « Étage (à préciser) » : niveau vidé en un pas, la puce disparaît, aucune pressée ; « Annuler » rend l\'étage sans numéro ('
      + niveau(st.e) + ', pas ' + st.pas + ', puces ' + st.puces + ' ; après « Annuler » ' + niveau(st.apres) + ')');
    await choisir(p, 'E4'); f = await pucesNiv(p); st = await secondToucher(p, 'E4', 'etage');
    R.ok(f.puces === attendu('etage', 'etage/Étage (à préciser)') && st.ok && st.e.p.niv === '' && !('etage' in st.e.p) && st.pas === 1 && st.apres.p.niv === 'etage' && st.apres.p.etage === '05',
      'e1 douche au numéro illisible « 05 » : puce « Étage (à préciser) » pressée ; second toucher : niv vidé, clé etage retirée, un pas ; « Annuler » rend « 05 » (puces '
      + f.puces + ' ; ' + niveau(st.e) + ', pas ' + st.pas + ' ; après « Annuler » ' + niveau(st.apres) + ')');
    await choisir(p, 'W3'); f = await pucesNiv(p);
    R.ok(f.puces === attendu('etage:7', 'etage:7/7e'), 'e1 WC au 7e : puce « 7e » pressée (' + f.puces + ')');
    st = await secondToucher(p, 'W3', 'etage:7');
    R.ok(st.ok && st.e.p.niv === '' && !('etage' in st.e.p) && st.pas === 1 && st.puces === attendu('') && st.apres.p.niv === 'etage' && st.apres.p.etage === '7',
      'e1 second toucher sur « 7e » : niveau vidé, sans clé etage, un pas, la puce « 7e » disparaît ; « Annuler » rend le 7e (' + niveau(st.e) + ', pas ' + st.pas + ', puces '
      + st.puces + ' ; après « Annuler » ' + niveau(st.apres) + ')');

    /* valeur de puce écrite dans niv (fichier fait à la main) : code inconnu, comme pour l'étiquette et le tableau */
    await choisir(p, 'X5'); f = await pucesNiv(p);
    u = await nUndo(p); ok = await toucherPuce(p, 'niv', 'etage:2'); e = await elDoc(p, 'X5'); u3 = await nUndo(p); const fx = await pucesNiv(p);
    R.ok(f.puces === attendu('') && ok && e.p.niv === 'etage' && e.p.etage === '2' && u3 === u + 1 && fx.puces === attendu('etage:2'),
      'e1 lavabo de niv « etage:2 » (code inconnu) : aucune puce pressée ; « 2e » y écrit niv « etage » et etage « 2 » en un pas (puces avant ' + f.puces + ' ; '
      + niveau(e) + ', pas ' + (u3 - u) + ', puces après ' + fx.puces + ')');
    await choisir(p, 'X6'); f = await pucesNiv(p);
    u = await nUndo(p); r = await autre(p, '7'); e = await elDoc(p, 'X6'); u3 = await nUndo(p);
    R.ok(f.puces === attendu('') && r.ouvert && !r.reste && !r.toast && e.p.niv === 'etage' && e.p.etage === '7' && u3 === u + 1,
      'e1 douche de niv « etage:7 » (code inconnu) : ni puce « 7e » ni puce pressée ; « Autre… » 7 y écrit niv « etage » et etage « 7 » en un pas (puces ' + f.puces + ' ; '
      + JSON.stringify(r) + ', ' + niveau(e) + ', pas ' + (u3 - u) + ')');

    /* changement de type */
    await choisir(p, 'L1'); await effacerToast(p);
    let s = await p.$('.vc .vc-pcorps select[data-a="type"]');
    if (!s){ R.ok(false, 'e1 choix du type absent de la fiche du lavabo'); return; }
    await s.selectOption('evier'); await C.pause(p, 300);
    let msg = await toastVu(p); e = await elDoc(p, 'L1');
    R.ok(e.t === 'evier' && e.p.niv === 'etage' && e.p.etage === '5' && !msg, 'e1 Lavabo → Évier par le sélecteur Type : niveau et étage gardés, aucun toast (' + niveau(e) + ', toast ' + JSON.stringify(msg) + ')');
    await annuler(p); e = await elDoc(p, 'L1');
    R.ok(e.t === 'lavabo' && e.p.niv === 'etage' && e.p.etage === '5', 'e1 « Annuler » rend le lavabo au 5e (' + niveau(e) + ')');
    await choisir(p, 'L1'); await toucherPuce(p, 'niv', 'rdc'); await effacerToast(p);
    s = await p.$('.vc .vc-pcorps select[data-a="type"]'); await s.selectOption('douche'); await C.pause(p, 300);
    msg = await toastVu(p); e = await elDoc(p, 'L1');
    R.ok(e.t === 'douche' && e.p.niv === 'rdc' && !('etage' in e.p) && !msg, 'e1 lavabo au RDC changé en douche : aucune clé etage écrite, aucun toast (' + niveau(e) + ', toast ' + JSON.stringify(msg) + ')');
    await choisir(p, 'W3'); await effacerToast(p);
    s = await p.$('.vc .vc-pcorps select[data-a="type"]'); await s.selectOption('lavabo'); await C.pause(p, 300);
    msg = await toastVu(p); e = await elDoc(p, 'W3');
    R.ok(e.t === 'lavabo' && e.p.niv === 'etage' && e.p.etage === '7' && !msg, 'e1 WC au 7e changé en lavabo : étage gardé, aucun toast (' + niveau(e) + ', toast ' + JSON.stringify(msg) + ')');
    erreurs(A, 'e1');
  } finally { await A.fermer(); }
}

/* m131 : WC à lave-mains intégré (souhait 18 ; D1, D5, D7) */
const LM = 'WC + lave-mains', AIDE_LM = 'Lave-mains intégré au WC ; raccordé à part : dessinez un Lavabo.';
const TOAST_TYPE = 'Type changé : une caractéristique ne s\'applique plus et est effacée · « Annuler » les rétablit';
const lmDe = e => e ? e.t + ('lm' in e.p ? ' lm ' + JSON.stringify(e.p.lm) : ' sans clé lm') : 'absent';
/* fiche ouverte : titre de l'en-tête, puces du lave-mains (valeur/libellé/pressée), champ du lave-mains juste après celui du Niveau, son
   texte (libellé, puce et aide), texte indicatif du champ Étiquette */
const ficheLm = p => p.evaluate(() => {
  const c = document.querySelector('.vc .vc-pcorps'); if (!c) return {tete: '', puces: '', apresNiv: false, aide: '', ph: null};
  const b = Array.from(c.querySelectorAll('button.vc-chip[data-a="prop"][data-k="lm"]')), ch = Array.from(c.querySelectorAll('.vc-champ'));
  const iNiv = ch.findIndex(x => x.querySelector('[data-k="niv"]')), iLm = ch.findIndex(x => x.querySelector('[data-k="lm"]')), et = c.querySelector('input[data-k="etiq"]');
  const t = c.querySelector('.vc-ftete strong');
  return {tete: t ? t.textContent : '', puces: b.map(x => x.dataset.v + '/' + x.textContent + '/' + x.getAttribute('aria-pressed')).join(' | '),
    apresNiv: iNiv >= 0 && iLm === iNiv + 1, aide: iLm >= 0 ? ch[iLm].textContent : '', ph: et ? et.getAttribute('placeholder') : null};
});

async function laveMains(){
  const A = await croquisNeuf(), p = A.p;
  try {
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy;
    const W = C.P('W', 'wc', cx, cy); W.lab = null;
    await C.injecter(p, {el: [W, C.P('La', 'lavabo', cx + 5, cy), C.P('W2', 'wc', cx - 5, cy, {lm: 'oui'})]});
    await C.regler(p, cx, cy, 40);
    await choisir(p, 'W');
    let f = await ficheLm(p);
    R.ok(f.tete === 'WC' && f.puces === 'oui/+ lave-mains/false' && f.apresNiv && f.aide.indexOf(AIDE_LM) >= 0 && f.ph === 'pas d\'étiquette automatique',
      'l6 fiche du WC : en-tête « WC », puce « + lave-mains » non pressée, juste après le Niveau, aide « ' + AIDE_LM + ' » (obtenu ' + JSON.stringify(f) + ')');

    /* toucher : lm 'oui' en un pas, l'en-tête et l'étiquette disent le lave-mains, l'étiquette est posée sur le plan */
    let u = await nUndo(p), ok = await toucherPuce(p, 'lm', 'oui'), e = await elDoc(p, 'W'), u1 = await nUndo(p);
    f = await ficheLm(p);
    const tx = await textesEcran(p);
    R.ok(ok && e.p.lm === 'oui' && u1 === u + 1 && f.puces === 'oui/+ lave-mains/true' && f.tete === LM && f.ph === LM,
      'l6 « + lave-mains » : lm « oui » en un pas, puce pressée, en-tête et texte indicatif de l\'étiquette « ' + LM + ' » (' + (ok ? '' : 'puce absente, ') + lmDe(e)
      + ', pas ' + (u1 - u) + ', ' + JSON.stringify(f) + ')');
    R.ok(!!(e && e.lab && !e.lab.off) && tx.indexOf(LM) >= 0, 'l6 étiquette « ' + LM + ' » posée et dessinée à l\'écran (lab ' + JSON.stringify(e && e.lab) + ', textes '
      + JSON.stringify(tx.filter(t => /WC|lave/.test(t))) + ')');

    /* second toucher : la clé lm est retirée, jamais une valeur vide écrite ; « Annuler » la rend */
    ok = await toucherPuce(p, 'lm', 'oui'); e = await elDoc(p, 'W'); const u2 = await nUndo(p); f = await ficheLm(p);
    R.ok(ok && !('lm' in e.p) && u2 === u1 + 1 && f.puces === 'oui/+ lave-mains/false' && f.tete === 'WC',
      'l6 second toucher : clé lm retirée en un pas, puce relâchée, en-tête « WC » (' + lmDe(e) + ', pas ' + (u2 - u1) + ', ' + JSON.stringify(f) + ')');
    await annuler(p); e = await elDoc(p, 'W');
    R.ok(e.p.lm === 'oui', 'l6 « Annuler » rend le lave-mains (' + lmDe(e) + ')');

    /* lavabo : pas de puce */
    await choisir(p, 'La'); f = await ficheLm(p);
    R.ok(f.tete === 'Lavabo' && !f.puces && f.aide === '', 'l6 fiche du lavabo : ni puce « + lave-mains » ni aide (obtenu ' + JSON.stringify(f) + ')');

    /* WC + lave-mains → Lavabo par le sélecteur Type : lm effacé, avec le toast d'aujourd'hui ; « Annuler » rend le WC + lave-mains */
    await choisir(p, 'W2'); f = await ficheLm(p); await effacerToast(p);
    const s = await p.$('.vc .vc-pcorps select[data-a="type"]');
    if (!s){ R.ok(false, 'l6 choix du type absent de la fiche du WC'); return; }
    await s.selectOption('lavabo'); await C.pause(p, 300);
    const msg = await toastVu(p); e = await elDoc(p, 'W2');
    R.ok(f.tete === LM && f.puces === 'oui/+ lave-mains/true' && e.t === 'lavabo' && !('lm' in e.p) && msg === TOAST_TYPE,
      'l6 WC + lave-mains → Lavabo par le sélecteur Type : clé lm effacée, toast « ' + TOAST_TYPE + ' » (fiche avant ' + JSON.stringify(f) + ' ; ' + lmDe(e) + ', toast ' + JSON.stringify(msg) + ')');
    await annuler(p); e = await elDoc(p, 'W2'); await choisir(p, 'W2'); f = await ficheLm(p);
    R.ok(e.t === 'wc' && e.p.lm === 'oui' && f.tete === LM && f.puces === 'oui/+ lave-mains/true', 'l6 « Annuler » rend le WC + lave-mains (' + lmDe(e) + ', ' + JSON.stringify(f) + ')');
    erreurs(A, 'l6');
  } finally { await A.fermer(); }
}

/* m133 : autres appareils, palette et fiche (souhait 7 ; D2, D7) */
const FICHE = '.vc .vc-panneau:not([hidden]) .vc-pcorps ';
const TOAST_LAV = 'Lavabo : se dessine en Lavabo, compté Évier ; le lave-mains d\'un WC est sa puce « + lave-mains ».';
const TOAST_DOU = 'Douche italienne : posez une Douche, comptée en Salle de bain.';
const TOAST_PUI = 'Pour un puits, posez l\'objet Puits (EP non conformes) ; pour un puits perdu, un Puisard.';
const SUGG_EU = ['Bidet', 'Urinoir', 'Ballon d\'eau chaude', 'Fontaine', 'Climatisation (condensats)', 'Adoucisseur', 'Piscine (vidange)'];
const SUGG_EP = ['Évacuation de balcon', 'Avaloir de terrasse', 'Cour anglaise'];
const LIGNES_EU = 'wc/WC | lavelinge/Lave-linge | evier/Évier | sdb/Salle de bain | cuisine/Cuisine | siphon/Siphon de garage';
const LIGNES_EP = 'gout_av/Gouttière(s) avant | gout_ar/Gouttière(s) arrière | grilles/Grilles | siphon_sol/Siphon de sol';
/* fiche ouverte : en-tête, clé et libellé du premier champ, nom affiché et s'il a le focus, abréviation et son texte indicatif, puces des
   noms proposés, du réseau et de « Compté au constat » (valeur/libellé/pressée), bouton « Rejet au sol », dialogue ouvert */
const ficheAutre = p => p.evaluate(F => {
  const c = document.querySelector(F); if (!c) return null;
  const q = s => c.querySelector(s), ch = Array.from(c.querySelectorAll('.vc-champ')), nom = q('input[data-k="nom"]'), ab = q('input[data-k="ab"]'), t = q('.vc-ftete strong');
  const pu = s => Array.from(c.querySelectorAll('button.vc-chip' + s)).map(b => b.dataset.v + '/' + b.textContent + '/' + b.getAttribute('aria-pressed'));
  const k0 = ch.length ? ch[0].querySelector('[data-k]') : null, l0 = ch.length ? ch[0].querySelector('.vc-lab') : null;
  return {tete: t ? t.textContent : '', premier: k0 ? k0.dataset.k : '', lib0: l0 ? l0.textContent : '', nom: nom ? nom.value : null,
    focus: !!nom && document.activeElement === nom, ab: ab ? ab.value : null, abPh: ab ? ab.getAttribute('placeholder') : null,
    noms: pu('[data-a="autreNom"]'), nat: pu('[data-a="autreNat"]'), row: pu('[data-k="row"]'), rejet: !!q('button[data-a="rejetSol"]'),
    dialogue: !!document.querySelector('.vc .vc-modal')};
}, FICHE);
async function saisir(p, k, v){
  const i = await p.$(FICHE + 'input[data-k="' + k + '"]'); if (!i) return null;
  await i.fill(v); await i.evaluate(x => x.blur()); await C.pause(p, 300);
  return p.evaluate(s => { const i = document.querySelector(s); return i ? i.value : null; }, FICHE + 'input[data-k="' + k + '"]');
}
async function cliquer(p, s){ const b = await p.$(FICHE + s); if (!b) return false; await b.click(); await C.pause(p, 300); return true; }
/* objet posé par la palette pal, item it, au point (x, y) du plan : le nouvel élément, ou null */
async function poser(p, pal, it, x, y){
  if (await p.evaluate(k => window.__vcEd.etat.palette !== k, pal)){ await p.click('.vc .vc-o[data-pal="' + pal + '"]'); await C.pause(p, 200); }
  /* items : data-item=libellé (texte de l'item, sans les lettres du symbole ni le sous-titre) */
  const items = await p.evaluate(() => Array.from(document.querySelectorAll('.vc .vc-pitem')).map(b => { const s = b.querySelector(':scope > span');
    return b.dataset.item + '=' + (s && s.firstChild ? s.firstChild.textContent.trim() : ''); }));
  const b = await p.$('.vc .vc-pitem[data-item="' + it + '"]'); if (!b) return {items, o: null};
  await b.click(); await C.pause(p, 200);
  const ids = (await C.docCroquis(p)).el.map(e => e.id);
  await C.toucherCv(p, await C.ecranCv(p, x, y), 600);
  const nv = (await C.docCroquis(p)).el.filter(e => ids.indexOf(e.id) < 0);
  return {items, o: nv.length === 1 ? nv[0] : null};
}
const texteEtq = (p, id) => p.evaluate(id => { const S = window.__vcEd.etat, e = S.doc.el.find(x => x.id === id); return e ? window.VCroquis.texteEtiquette(e, S.an) : null; }, id);
const brief = e => e ? JSON.stringify({t: e.t, nom: e.p.nom, ab: e.p.ab, row: e.p.row}) : 'absent';

async function autresAppareils(){
  const A = await croquisNeuf(), p = A.p;
  try {
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy;
    /* venus d'un fichier : un nom refusé (« Lavabo », lu tel quel) et un nom déjà employé (« Bidet suspendu ») */
    await C.injecter(p, {el: [C.P('F1', 'autre_eu', cx - 5, cy - 4, {meth: [], niv: '', nom: 'Lavabo', ab: '', row: ''}),
      C.P('F2', 'autre_eu', cx + 5, cy - 4, {meth: [], niv: '', nom: 'Bidet suspendu', ab: '', row: ''})]});
    await C.regler(p, cx, cy, 40);

    /* palette Appareils EU : « Autre appareil » en dernier ; pose au toucher : fiche ouverte sur le nom, sans dialogue ni clavier d'office */
    const u0 = await nUndo(p), r = await poser(p, 'eu', 'pt:autre_eu', cx, cy), o = r.o;
    R.ok(r.items[r.items.length - 1] === 'pt:autre_eu=Autre appareil', 'e2 palette Appareils EU : « Autre appareil » en dernier (' + r.items.join(', ') + ')');
    if (!o){ R.ok(false, 'e2 « Autre appareil » posé au toucher (' + (r.items.indexOf('pt:autre_eu=Autre appareil') < 0 ? 'outil absent de la palette' : 'aucun objet posé') + ')'); erreurs(A, 'e2'); return; }
    let f = await ficheAutre(p);
    R.ok(o.t === 'autre_eu' && o.p.nom === '' && await nUndo(p) === u0 + 1 && !!f && f.tete === 'Autre appareil' && f.premier === 'nom' && /^Nom\b/.test(f.lib0)
      && f.nom === '' && !f.focus && !f.dialogue, 'e2 pose : un autre appareil sans nom, en un pas ; fiche « Autre appareil » ouverte, le champ Nom en tête, vide, '
      + 'sans focus ni dialogue (' + brief(o) + ', ' + JSON.stringify(f && {tete: f.tete, premier: f.premier, lib0: f.lib0, nom: f.nom, focus: f.focus, dialogue: f.dialogue}) + ')');
    const nomsAttendus = SUGG_EU.concat(['Bidet suspendu']).map(x => x + '/' + x + '/false').join(' | ');
    R.ok(f.noms.join(' | ') === nomsAttendus, 'e2 noms proposés : ceux du cadrage, puis « Bidet suspendu », déjà employé ; pas « Lavabo », nom refusé venu d\'un fichier ('
      + f.noms.join(' | ') + ')');
    R.ok(f.nat.join(' | ') === 'autre_eu/EU/true | autre_ep/EP/false' && f.row.join(' | ') === '/Autre appareil (ligne à son nom)/true | ' + LIGNES_EU.split(' | ').map(x => x + '/false').join(' | ')
      && f.abPh === '?', 'e2 puces EU | EP, « Compté au constat » : « Autre appareil (ligne à son nom) » pressée, puis les lignes EU du formulaire ; texte indicatif de '
      + 'l\'abréviation « ? » (' + JSON.stringify({nat: f.nat, row: f.row, abPh: f.abPh}) + ')');

    /* puce « Bidet » : nom, en-tête, étiquette dessinée, « Bidet (ligne à son nom) », texte indicatif de l'abréviation « Bi » ; second toucher : rien */
    let u = await nUndo(p), ok = await cliquer(p, 'button.vc-chip[data-a="autreNom"][data-v="Bidet"]'), e = await elDoc(p, o.id), u1 = await nUndo(p);
    f = await ficheAutre(p);
    const etq = await texteEtq(p, o.id), tx = await textesEcran(p);
    R.ok(ok && e.p.nom === 'Bidet' && u1 === u + 1 && f.tete === 'Bidet' && f.nom === 'Bidet' && f.noms[0] === 'Bidet/Bidet/true' && f.row[0] === '/Bidet (ligne à son nom)/true'
      && f.abPh === 'Bi', 'e2 puce « Bidet » : nom écrit en un pas, en-tête « Bidet », puce pressée, « Bidet (ligne à son nom) », texte indicatif « Bi » (' + brief(e)
      + ', pas ' + (u1 - u) + ', ' + JSON.stringify({tete: f.tete, nom: f.nom, nom0: f.noms[0], row0: f.row[0], abPh: f.abPh}) + ')');
    R.ok(etq === 'Bidet' && !!(e.lab && !e.lab.off) && tx.indexOf('Bidet') >= 0, 'e2 étiquette « Bidet », posée et dessinée à l\'écran (texte ' + JSON.stringify(etq)
      + ', lab ' + JSON.stringify(e.lab) + ', textes ' + JSON.stringify(tx.filter(t => /idet|utre/.test(t))) + ')');
    ok = await cliquer(p, 'button.vc-chip[data-a="autreNom"][data-v="Bidet"]'); e = await elDoc(p, o.id); f = await ficheAutre(p);
    R.ok(ok && e.p.nom === 'Bidet' && await nUndo(p) === u1 && f.noms[0] === 'Bidet/Bidet/true', 'e2 second toucher sur « Bidet » : la puce reste pressée, aucun pas ('
      + brief(e) + ', ' + f.noms[0] + ')');

    /* noms refusés au clavier : toast qui nomme l'objet à poser, nom rendu, aucun pas */
    for (const [nm, msg] of [['Lavabo', TOAST_LAV], ['Douche italienne', TOAST_DOU], ['Puits perdu', TOAST_PUI]]){
      await effacerToast(p); u = await nUndo(p);
      const val = await saisir(p, 'nom', nm), t = await toastVu(p); e = await elDoc(p, o.id);
      R.ok(t === msg && val === 'Bidet' && e.p.nom === 'Bidet' && await nUndo(p) === u, 'e2 nom « ' + nm + ' » refusé : toast « ' + msg + ' », nom « Bidet » rendu, aucun pas (toast '
        + JSON.stringify(t) + ', champ ' + JSON.stringify(val) + ', ' + brief(e) + ')');
    }

    /* abréviation « BD » : un pas, symbole « BD » ; illisible au PDF : refusée */
    u = await nUndo(p); let vAb = await saisir(p, 'ab', 'BD'); e = await elDoc(p, o.id);
    let abO = await p.evaluate(id => window.VCroquis.abObj(window.__vcEd.etat.doc.el.find(x => x.id === id)), o.id);
    R.ok(vAb === 'BD' && e.p.ab === 'BD' && abO === 'BD' && await nUndo(p) === u + 1, 'e2 abréviation « BD » en un pas, lettres du symbole « BD » (' + brief(e) + ', abObj ' + JSON.stringify(abO) + ')');
    await effacerToast(p); u = await nUndo(p); vAb = await saisir(p, 'ab', 'Ω'); e = await elDoc(p, o.id); let t = await toastVu(p);
    R.ok(vAb === 'BD' && e.p.ab === 'BD' && !!t && await nUndo(p) === u, 'e2 abréviation « Ω », illisible au PDF : refusée avec un toast, « BD » rendue (' + brief(e) + ', toast ' + JSON.stringify(t) + ')');

    /* « Compté au constat » : WC ; second toucher : la puce reste pressée ; le constat déduit le compte en WC */
    u = await nUndo(p); ok = await cliquer(p, 'button.vc-chip[data-k="row"][data-v="wc"]'); e = await elDoc(p, o.id); u1 = await nUndo(p); f = await ficheAutre(p);
    const lig = await p.evaluate(id => { const S = window.__vcEd.etat, r = window.VCroquis.constatDeduit(S.doc, S.an).rows;
      return {wc: (r.find(x => x.id === 'wc') || {objets: []}).objets.indexOf(id) >= 0, autres: r.filter(x => !x.std && x.objets.indexOf(id) >= 0).map(x => x.label)}; }, o.id);
    R.ok(ok && e.p.row === 'wc' && u1 === u + 1 && f.row.join(' | ') === '/Bidet (ligne à son nom)/false | ' + LIGNES_EU.split(' | ').map(x => x + '/' + (x.split('/')[0] === 'wc')).join(' | ')
      && lig.wc && !lig.autres.length, 'e2 « Compté au constat » WC : row « wc » en un pas, puce pressée, le bidet compté en WC (' + brief(e) + ', pas ' + (u1 - u) + ', '
      + f.row.join(' | ') + ', ' + JSON.stringify(lig) + ')');
    ok = await cliquer(p, 'button.vc-chip[data-k="row"][data-v="wc"]'); e = await elDoc(p, o.id); f = await ficheAutre(p);
    R.ok(ok && e.p.row === 'wc' && await nUndo(p) === u1 && f.row[1] === 'wc/WC/true', 'e2 second toucher sur « WC » : la puce reste pressée, aucun pas (' + brief(e) + ', ' + f.row[1] + ')');

    /* EU → EP par les puces : un pas, nom et abréviation gardés, row vidé, compté dans le toast ; « Annuler » rend l'appareil EU compté en WC */
    await effacerToast(p); u = await nUndo(p);
    ok = await cliquer(p, 'button.vc-chip[data-a="autreNat"][data-v="autre_ep"]'); t = await toastVu(p); e = await elDoc(p, o.id); f = await ficheAutre(p);
    R.ok(ok && e.t === 'autre_ep' && e.p.nom === 'Bidet' && e.p.ab === 'BD' && e.p.row === '' && t === TOAST_TYPE && await nUndo(p) === u + 1
      && f.nat.join(' | ') === 'autre_eu/EU/false | autre_ep/EP/true' && f.row.join(' | ') === '/Bidet (ligne à son nom)/true | ' + LIGNES_EP.split(' | ').map(x => x + '/false').join(' | ')
      && f.noms.join(' | ') === SUGG_EP.map(x => x + '/' + x + '/false').join(' | '), 'e2 EU → EP : un pas, nom et abréviation gardés, row vidé, toast « ' + TOAST_TYPE + ' » ; puces EP '
      + '(' + brief(e) + ', toast ' + JSON.stringify(t) + ', ' + JSON.stringify({nat: f.nat, row: f.row, noms: f.noms}) + ')');
    await annuler(p); e = await elDoc(p, o.id);
    R.ok(e.t === 'autre_eu' && e.p.row === 'wc' && e.p.nom === 'Bidet', 'e2 « Annuler » rend l\'appareil EU compté en WC (' + brief(e) + ')');

    /* nom refusé venu d'un fichier : lu tel quel (en-tête, étiquette) ; refusé dès qu'on le retouche */
    await choisir(p, 'F1'); f = await ficheAutre(p); const etq1 = await texteEtq(p, 'F1');
    await effacerToast(p); u = await nUndo(p); const val1 = await saisir(p, 'nom', 'Vasque'); t = await toastVu(p); e = await elDoc(p, 'F1');
    R.ok(f.tete === 'Lavabo' && f.nom === 'Lavabo' && etq1 === 'Lavabo' && e.p.nom === 'Lavabo' && val1 === 'Lavabo' && /^Vasque : se dessine en Lavabo, compté Évier/.test(t)
      && await nUndo(p) === u, 'e2 « Lavabo » venu d\'un fichier : lu tel quel (en-tête, champ, étiquette) ; « Vasque » saisi : refusé avec un toast, « Lavabo » rendu ('
      + JSON.stringify({tete: f.tete, nom: f.nom, etq: etq1, champ: val1, toast: t}) + ')');

    /* palette Ouvrages EP : « Autre ouvrage EP » en dernier ; seul, sa fiche propose « Rejet au sol » ; un nom saisi est proposé au suivant */
    const r2 = await poser(p, 'ep', 'pt:autre_ep', cx, cy + 4), o2 = r2.o;
    f = o2 ? await ficheAutre(p) : null;
    R.ok(r2.items[r2.items.length - 1] === 'pt:autre_ep=Autre ouvrage EP' && !!o2 && o2.t === 'autre_ep' && !!f && f.tete === 'Autre ouvrage EP' && f.premier === 'nom' && f.rejet
      && f.noms.join(' | ') === SUGG_EP.map(x => x + '/' + x + '/false').join(' | '), 'e2 « Autre ouvrage EP », en dernier des Ouvrages EP, posé seul : fiche sur le nom, '
      + 'puces EP, bouton « Rejet au sol » (' + r2.items.join(', ') + ' ; ' + brief(o2) + ', ' + JSON.stringify(f && {tete: f.tete, premier: f.premier, rejet: f.rejet, noms: f.noms}) + ')');
    if (o2){
      const val2 = await saisir(p, 'nom', 'Rigole'); e = await elDoc(p, o2.id);
      const r3 = await poser(p, 'ep', 'pt:autre_ep', cx - 4, cy + 4); f = r3.o ? await ficheAutre(p) : null;
      R.ok(val2 === 'Rigole' && e.p.nom === 'Rigole' && !!f && f.noms.join(' | ') === SUGG_EP.concat(['Rigole']).map(x => x + '/' + x + '/false').join(' | '),
        'e2 « Rigole » saisi, puis un autre ouvrage EP posé : « Rigole » proposé après ceux du cadrage, « Bidet » (EU) non (' + brief(e) + ', ' + JSON.stringify(f && f.noms) + ')');
    }
    erreurs(A, 'e2');
  } finally { await A.fermer(); }
}

/* textes du plan PDF de l'état des lieux, par la sortie de l'éditeur (bouton « Plan de l'état des lieux ») : appels de la bibliothèque PDF
   captés, sans le liseré blanc écrit sous chaque étiquette ; le fichier est gardé par le crochet des tests (window.__fichiers) */
async function textesPdf(p){
  const n = await p.evaluate(() => {
    if (!window.__pdfPris){ window.__pdfPris = true; const J0 = window.jspdf.jsPDF;
      const W = function(){ const d = new J0(...arguments), ot = d.text;
        d.text = function(t, x, y, o){ try { if (!(o && o.renderingMode === 'stroke')) window.__txtPdf.push([].concat(t).join(' ')); } catch (e){} return ot.apply(d, arguments); }; return d; };
      W.API = J0.API; window.jspdf.jsPDF = W; }
    window.__txtPdf = []; const n = window.__fichiers.length; window.__vcEd.sortie('pdfEdl'); return n;
  });
  await p.waitForFunction(n => window.__fichiers.length > n, n, {timeout: 15000});
  return p.evaluate(() => ({textes: window.__txtPdf.slice(), fichier: window.__fichiers[window.__fichiers.length - 1].nom}));
}

/* m134 : étiquette commune (souhait 8 ; D6) dans l'éditeur : textes du canevas et du plan PDF, sélecteur Type */
async function etiquetteCommune(){
  const A = await croquisNeuf(), p = A.p;
  try {
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, N1 = {niv: 'etage', etage: '1'}, ouvert = o => { o.lab = null; return o; };
    await C.injecter(p, {el: [ouvert(C.P('D', 'douche', cx - 4, cy, Object.assign({etiqTitre: 'sdb'}, N1))),
      ouvert(C.P('L', 'lavabo', cx, cy, Object.assign({etiqAvec: 'D'}, N1))), ouvert(C.P('W', 'wc', cx + 4, cy, Object.assign({lm: 'oui', etiqAvec: 'D'}, N1))),
      ouvert(C.P('E', 'evier', cx, cy + 6, {niv: 'rdc', etiqAvec: '', etiqTitre: ''}))]});
    await C.regler(p, cx, cy, 40);
    const T1 = 'Salle de bain (1er étage)', PROPRES = ['Douche (1er étage)', 'Lavabo (1er étage)', LM + ' (1er étage)', 'Évier (1er étage)', 'Baignoire (1er étage)'];
    /* textes du canevas ou du plan PDF : titre et liste une fois chacun, aucune étiquette propre d'un membre, témoin à part */
    const compte = (tx, l2) => ({t1: tx.filter(t => t === T1).length, t2: tx.filter(t => t === l2).length, propres: tx.filter(t => PROPRES.indexOf(t) >= 0),
      temoin: tx.filter(t => /^(Évier|Lavabo) \(RDC\)$/.test(t)), tx: tx.filter(t => /bain|ouche|avabo|WC|vier|aignoire/.test(t))});
    const vu = async l2 => compte(await textesEcran(p), l2);
    const bien = (r, temoin) => r.t1 === 1 && r.t2 === 1 && !r.propres.length && r.temoin.join() === temoin;
    let r = await vu('douche, lavabo, WC + lave-mains');
    R.ok(bien(r, 'Évier (RDC)'), 'c8 douche porteur (titre « sdb »), lavabo et WC + lave-mains liés, au 1er : à l\'écran « ' + T1 + ' » puis « douche, lavabo, WC + lave-mains », '
      + 'une fois chacune, aucune étiquette propre ; témoin « Évier (RDC) » (obtenu ' + JSON.stringify(r) + ')');
    /* plan PDF de l'état des lieux, par la sortie de l'éditeur : de même (la légende et le tableau de la page 2 nomment chaque appareil,
       sans niveau) */
    const pd = await textesPdf(p); r = compte(pd.textes, 'douche, lavabo, WC + lave-mains');
    R.ok(/\.pdf$/.test(pd.fichier) && bien(r, 'Évier (RDC)'), 'c8 plan PDF de l\'état des lieux (sortie de l\'éditeur) : « ' + T1 + ' » puis « douche, lavabo, WC + lave-mains », '
      + 'une fois chacune, aucune étiquette propre ; témoin « Évier (RDC) » (fichier ' + JSON.stringify(pd.fichier) + ' ; obtenu ' + JSON.stringify(r) + ')');

    /* membre changé de type : le lien reste, aucun toast, un pas ; le texte commun suit */
    const typeVers = async (id, v) => { await choisir(p, id); await effacerToast(p); const s = await p.$('.vc .vc-pcorps select[data-a="type"]'); if (!s) return false;
      await s.selectOption(v); await C.pause(p, 300); return true; };
    let u = await nUndo(p), ok = await typeVers('L', 'evier'), msg = await toastVu(p), e = await elDoc(p, 'L'), u1 = await nUndo(p);
    r = await vu('douche, évier, WC + lave-mains');
    R.ok(ok && e.t === 'evier' && e.p.etiqAvec === 'D' && !('etiqTitre' in e.p) && !msg && u1 === u + 1 && bien(r, 'Évier (RDC)'),
      'c8 membre Lavabo → Évier par le sélecteur Type : lien gardé, aucun toast, un pas ; à l\'écran « douche, évier, WC + lave-mains » ('
      + (ok ? '' : 'sélecteur absent, ') + JSON.stringify({t: e.t, p: e.p, toast: msg, pas: u1 - u}) + ' ; ' + JSON.stringify(r) + ')');
    await annuler(p); e = await elDoc(p, 'L');
    R.ok(e.t === 'lavabo' && e.p.etiqAvec === 'D', 'c8 « Annuler » rend le lavabo lié à la douche (' + JSON.stringify({t: e.t, etiqAvec: e.p.etiqAvec}) + ')');

    /* porteur changé de type : le titre reste */
    ok = await typeVers('D', 'baignoire'); msg = await toastVu(p); e = await elDoc(p, 'D');
    r = await vu('baignoire, lavabo, WC + lave-mains');
    R.ok(ok && e.t === 'baignoire' && e.p.etiqTitre === 'sdb' && !('etiqAvec' in e.p) && !msg && bien(r, 'Évier (RDC)'),
      'c8 porteur Douche → Baignoire : titre gardé, aucun toast ; à l\'écran « ' + T1 + ' » puis « baignoire, lavabo, WC + lave-mains » ('
      + JSON.stringify({t: e.t, p: e.p, toast: msg}) + ' ; ' + JSON.stringify(r) + ')');

    /* témoin aux champs vides (fichier fait à la main) : aucune clé vide écrite */
    ok = await typeVers('E', 'lavabo'); msg = await toastVu(p); e = await elDoc(p, 'E'); r = await vu('baignoire, lavabo, WC + lave-mains');
    R.ok(ok && e.t === 'lavabo' && !('etiqAvec' in e.p) && !('etiqTitre' in e.p) && !msg && bien(r, 'Lavabo (RDC)'),
      'c8 témoin Évier (lien et titre vides) → Lavabo : ni etiqAvec ni etiqTitre écrits, aucun toast, « Lavabo (RDC) » à l\'écran ('
      + JSON.stringify({t: e.t, p: e.p, toast: msg}) + ' ; ' + JSON.stringify(r.temoin) + ')');
    erreurs(A, 'c8');
  } finally { await A.fermer(); }
}

/* m135 : étiquette commune, 2e partie (souhait 8 ; D6 et D7) : mode « Réunir », fiches du porteur et d'un membre, suppression */
/* texte du bandeau, ses éléments (texte, boutons) séparés d'une espace, comme à l'écran */
const bandeau = p => p.evaluate(() => { const a = document.querySelector('.vc .vc-aide'); return a && !a.hidden ? Array.from(a.childNodes).map(n => n.textContent).join(' ').replace(/\s+/g, ' ').trim() : ''; });
const modeReunir = p => p.evaluate(() => { const r = window.__vcEd.etat.reunir; return r ? {porteur: r.porteur, ids: r.ids.slice().sort()} : null; });
const ficheTxt = p => p.evaluate(() => { const c = document.querySelector('.vc .vc-panneau:not([hidden]) .vc-pcorps'); return c ? c.textContent.replace(/\s+/g, ' ') : ''; });
const ficheDe = p => p.evaluate(() => { const n = document.querySelector('.vc .vc-panneau'); return n && !n.hidden ? n.dataset.id || '' : ''; });
/* bouton de la page (bandeau, fiche), puis une pause plus longue que la garde d'un toucher qui suit un clic (S.clicHors : 600 ms) */
async function bouton(p, s){ const b = await p.$(s); if (!b) return false; await b.click(); await C.pause(p, 700); return true; }
/* halos du dessin suivant : cercle (arc) suivi d'un trait d'épaisseur 3, orange pour le porteur, couleur de l'éditeur pour un appareil
   choisi ; chacun rapporté à l'objet dont le centre est à 2 px près (« ? » sinon) */
async function halos(p, ids){
  await p.evaluate(() => {
    const P = CanvasRenderingContext2D.prototype;
    if (!window.__halosPris){ window.__halosPris = true; const a = P.arc, s = P.stroke;
      P.arc = function(x, y, r){ if (window.__traits) window.__traits.push({k: 'arc', x, y, r}); return a.apply(this, arguments); };
      P.stroke = function(){ if (window.__traits) window.__traits.push({k: 'stroke', c: String(this.strokeStyle), w: this.lineWidth}); return s.apply(this, arguments); }; }
    window.__traits = []; window.__vcEd.redessiner();
  });
  await C.pause(p, 300);
  const tr = await p.evaluate(() => { const t = window.__traits || []; window.__traits = null; return t; }), pos = {}, vus = [];
  for (const id of ids){ const e = await elDoc(p, id); if (e) pos[id] = await C.ecranCv(p, e.x, e.y); }
  tr.forEach((t, i) => {
    if (t.k !== 'arc') return;
    const s = tr[i + 1];
    if (!s || s.k !== 'stroke' || s.w !== 3 || (s.c !== '#d4650a' && s.c !== '#0f5c63')) return;
    const id = ids.find(k => pos[k] && Math.hypot(pos[k].x - t.x, pos[k].y - t.y) < 2);
    vus.push((id || '?') + ':' + (s.c === '#d4650a' ? 'porteur' : 'choisi'));
  });
  return vus.sort().join(' ');
}
const lie = e => e ? (e.p && 'etiqAvec' in e.p ? e.p.etiqAvec : 'sans clé') : 'absent';
const place = e => !!e && !!e.lab && typeof e.lab.dx === 'number' && !e.lab.off;
async function etiquetteReunie(){
  const A = await croquisNeuf(), p = A.p;
  try {
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, N1 = {niv: 'etage', etage: '1'}, ouvert = o => { o.lab = null; return o; };
    const n1 = q => Object.assign({}, N1, q || {});
    /* D : porteur, au lien vers lui-même (M4) ; L, W à 1,5 m ; F à 3,8 m ; G source EP ; J « Projet » (hors de l'état des lieux) ;
       S « À supprimer » (autre statut) ; X porteur d'un autre groupe, Y son membre */
    await C.injecter(p, {el: [ouvert(C.P('D', 'douche', cx - 1.5, cy, n1({etiqAvec: 'D'}))), ouvert(C.P('L', 'lavabo', cx, cy, n1())),
      ouvert(C.P('W', 'wc', cx - 1.5, cy + 1.5, n1({lm: 'oui'}))), ouvert(C.P('F', 'lavelinge', cx + 2, cy + 1.5, n1())),
      C.P('G', 'descente', cx, cy - 2, {cote: 'avant', visitable: 'oui'}), C.P('J', 'lavabo', cx - 1.5, cy - 2, n1({st: 'projet'})),
      C.P('S', 'lavabo', cx + 1.5, cy - 2, n1({st: 'supprimer'})), C.P('X', 'douche', cx + 3.5, cy - 2, n1()), C.P('Y', 'wc', cx + 3.5, cy - 0.5, n1({etiqAvec: 'X'}))]});
    await C.regler(p, cx, cy, 40);
    const IDS = ['D', 'L', 'W', 'F', 'G', 'J', 'S', 'X', 'Y'], T1 = 'Salle de bain (1er étage)', L2 = 'douche, lavabo, WC + lave-mains';
    const PROPRES = ['Douche (1er étage)', 'Lavabo (1er étage)', LM + ' (1er étage)'];
    const touche = async (id, ms) => { const e = await elDoc(p, id); await C.toucher(p, e.x, e.y, ms); };
    /* textes du canevas : titre et liste du groupe, étiquettes propres de D, L et W */
    const vu = async l2 => { const tx = await textesEcran(p); return {t1: tx.filter(t => t === T1).length, t2: tx.filter(t => t === (l2 || L2)).length, propres: PROPRES.map(x => tx.filter(t => t === x).length).join('')}; };
    const groupeVu = r => r.t1 === 1 && r.t2 === 1 && r.propres === '000';

    /* fiche de la douche seule : bouton « Étiquette commune… » */
    await choisir(p, 'D');
    const bt = await p.$(FICHE + 'button[data-a="etiqReunir"]'), btTxt = bt ? (await bt.textContent()).trim() : '';
    R.ok(btTxt === 'Étiquette commune…', 'e3 fiche de la douche seule (lien vers elle-même) : bouton « Étiquette commune… » (obtenu ' + JSON.stringify(btTxt || 'absent') + ')');
    if (!bt){ erreurs(A, 'e3'); return; }
    await choisir(p, 'G'); const btG = !!await p.$(FICHE + 'button[data-a="etiqReunir"]');
    await choisir(p, 'J'); const btJ = !!await p.$(FICHE + 'button[data-a="etiqReunir"]');
    R.ok(!btG && btJ, 'e3 bouton absent de la fiche de la descente EP, présent sur celle du lavabo « Projet » (' + JSON.stringify({G: btG, J: btJ}) + ')');
    /* M7 de la relecture : le lavabo « Projet », absent de l'état des lieux, n'ouvre pas le mode ; un message dit où le réunir */
    await effacerToast(p); const uJ = await nUndo(p); await bouton(p, FICHE + 'button[data-a="etiqReunir"]');
    const mJ = await modeReunir(p), msgJ = await toastVu(p), fJ = await ficheDe(p);
    R.ok(!mJ && msgJ === 'Appareil en projet : il ne figure pas sur l\'état des lieux ; réunissez-le sur l\'avant-projet' && await nUndo(p) === uJ && fJ === 'J',
      'e3 bouton du lavabo « Projet » sur l\'état des lieux : mode non ouvert, toast « … ; réunissez-le sur l\'avant-projet », rien d\'écrit, fiche gardée (M7 ; '
      + JSON.stringify({m: mJ, toast: msgJ, fiche: fJ}) + ')');

    /* mode « Réunir » : bandeau, panneau fermé, rien d'écrit ; depuis m153, le lavabo et le WC, voisins de la douche (à 1,5 m, au même
       niveau), sont choisis d'avance */
    await choisir(p, 'D'); const u0 = await nUndo(p);
    await bouton(p, FICHE + 'button[data-a="etiqReunir"]');
    let m = await modeReunir(p), b = await bandeau(p), fd = await ficheDe(p);
    const btFin = await p.$('.vc .vc-aide button[data-a="reunirFin"]'), btStop = await p.$('.vc .vc-aide button[data-a="reunirStop"]');
    R.ok(m && m.porteur === 'D' && m.ids.join() === 'L,W' && /^Touchez les appareils à réunir avec la Douche · 2 choisis\b/.test(b) && !!btFin && !!btStop && !fd,
      'e3 « Étiquette commune… » : mode ouvert pour la douche, bandeau « Touchez les appareils à réunir », « 2 choisis » (le lavabo et le WC, voisins choisis d\'avance : m153 ; '
      + 'avant : « 0 choisi »), « Terminé » et « Annuler », fiche fermée (' + JSON.stringify({m, b, fiche: fd}) + ')');
    /* un toucher sur chacun les retire : la suite du cas repart d'un choix vide, comme avant m153 */
    await touche('L'); await touche('W'); m = await modeReunir(p); b = await bandeau(p);
    R.ok(m && !m.ids.length && /· 0 choisi\b/.test(b) && await nUndo(p) === u0, 'e3 un toucher sur le lavabo, un sur le WC, choisis d\'avance : retirés, « 0 choisi », rien d\'écrit ('
      + JSON.stringify({m, b, pas: await nUndo(p) - u0}) + ')');

    /* touchers : le lavabo, puis (après un zoom) le WC ; halos ; rien d'écrit */
    await touche('L'); m = await modeReunir(p); b = await bandeau(p);
    R.ok(m && m.ids.join() === 'L' && /· 1 choisi\b/.test(b), 'e3 toucher sur le lavabo : choisi, « 1 choisi » (' + JSON.stringify({m, b}) + ')');
    const s0 = (await C.vue(p)).s; await p.click('.vc [data-a="zoomp"]'); await C.pause(p, 700);
    const s1 = (await C.vue(p)).s; m = await modeReunir(p);
    R.ok(s1 > s0 && m && m.ids.join() === 'L', 'e3 zoom pendant le mode : la vue grossit, le mode et le choix restent (' + JSON.stringify({s0, s1, m}) + ')');
    await touche('W'); m = await modeReunir(p); b = await bandeau(p);
    let h = await halos(p, IDS);
    R.ok(m && m.ids.join() === 'L,W' && /· 2 choisis\b/.test(b) && h === 'D:porteur L:choisi W:choisi', 'e3 toucher sur le WC (après le zoom) : « 2 choisis » ; halos du porteur et des deux choisis, '
      + 'seulement (' + JSON.stringify({m, b, halos: h}) + ')');
    let eL = await elDoc(p, 'L'), eW = await elDoc(p, 'W');
    R.ok(lie(eL) === 'sans clé' && lie(eW) === 'sans clé' && await nUndo(p) === u0, 'e3 avant « Terminé » : rien d\'écrit, aucun pas (' + JSON.stringify({L: lie(eL), W: lie(eW), pas: await nUndo(p) - u0}) + ')');

    /* double toucher sur le lave-linge, à 3,8 m : ajouté une fois, avec le toast ; un toucher de plus le retire */
    await effacerToast(p); let F = await elDoc(p, 'F'), qF = await C.ecranCv(p, F.x, F.y);
    await C.toucherCv(p, qF, 120); await C.toucherCv(p, qF, 500);
    m = await modeReunir(p); let msg = await toastVu(p);
    R.ok(m && m.ids.join() === 'F,L,W' && msg === 'Loin du porteur : le plan ne le désignera que par la liste.', 'e3 double toucher sur le lave-linge, à 3,8 m : ajouté une fois, toast « Loin du porteur : '
      + 'le plan ne le désignera que par la liste. » (' + JSON.stringify({m, toast: msg}) + ')');
    await touche('F'); m = await modeReunir(p);
    R.ok(m && m.ids.join() === 'L,W', 'e3 nouveau toucher sur le lave-linge : retiré (' + JSON.stringify(m) + ')');

    /* refus, dans l'ordre de D7 ; le porteur : rien */
    for (const [id, re, lib] of [['G', /^Étiquette commune : seuls les appareils des eaux usées/, 'descente EP'], ['J', /^Appareil en projet : il ne figure pas sur l'état des lieux/, 'lavabo « Projet »'],
      ['S', /^Statut différent de celui de la Douche/, 'lavabo « À supprimer »'], ['Y', /déjà réuni avec la Douche/, 'WC d\'un autre groupe'], ['X', /porte déjà une étiquette commune/, 'porteur d\'un autre groupe'], ['D', /^$/, 'porteur']]){
      await effacerToast(p); await touche(id); m = await modeReunir(p); msg = await toastVu(p);
      R.ok(m && m.ids.join() === 'L,W' && re.test(msg), 'e3 toucher sur ' + lib + ' : ' + (id === 'D' ? 'rien, aucun toast' : 'refusé, toast ' + re) + ' (' + JSON.stringify({m, toast: msg}) + ')');
    }

    /* « Terminé » : un pas, liens écrits, lien du porteur effacé (M4), une étiquette, toast du lavabo, fiche du porteur */
    await effacerToast(p); await bouton(p, '.vc .vc-aide button[data-a="reunirFin"]');
    msg = await toastVu(p); m = await modeReunir(p); b = await bandeau(p); fd = await ficheDe(p);
    let eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); eW = await elDoc(p, 'W'); F = await elDoc(p, 'F');
    R.ok(await nUndo(p) === u0 + 1 && lie(eL) === 'D' && lie(eW) === 'D' && lie(eD) === 'sans clé' && lie(F) === 'sans clé' && !m && !/Touchez les appareils/.test(b) && fd === 'D',
      'e3 « Terminé » : un pas, lavabo et WC liés à la douche, lien de la douche vers elle-même effacé (M4), lave-linge sans lien, mode fermé, fiche de la douche ('
      + JSON.stringify({pas: await nUndo(p) - u0, D: lie(eD), L: lie(eL), W: lie(eW), F: lie(F), m, fiche: fd}) + ')');
    R.ok(msg === 'Lavabo et évier comptent à part (Évier) ; pour une seule installation, dessinez l\'objet Salle de bain ou Cuisine.', 'e3 « Terminé » : toast « Lavabo et évier comptent '
      + 'à part (Évier) ; pour une seule installation, dessinez l\'objet Salle de bain ou Cuisine. » (obtenu ' + JSON.stringify(msg) + ')');
    let r = await vu();
    R.ok(groupeVu(r), 'e3 à l\'écran : « ' + T1 + ' » puis « ' + L2 + ' », une fois chacune, aucune étiquette propre (' + JSON.stringify(r) + ')');

    /* « Annuler » rend les trois étiquettes ; « Rétablir » le groupe */
    await annuler(p); eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); eW = await elDoc(p, 'W'); r = await vu();
    R.ok(lie(eL) === 'sans clé' && lie(eW) === 'sans clé' && lie(eD) === 'D' && r.propres === '111' && !r.t1, 'e3 « Annuler » après « Terminé » : les trois étiquettes propres, liens retirés, '
      + 'celui de la douche rendu (' + JSON.stringify({D: lie(eD), L: lie(eL), W: lie(eW), r}) + ')');
    await p.evaluate(() => window.__vcEd.refaire()); await C.pause(p, 250);
    eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); eW = await elDoc(p, 'W'); r = await vu();
    R.ok(lie(eL) === 'D' && lie(eW) === 'D' && lie(eD) === 'sans clé' && groupeVu(r), 'e3 « Rétablir » : le groupe revient (' + JSON.stringify({D: lie(eD), L: lie(eL), W: lie(eW), r}) + ')');

    /* fiche du porteur : titres, ce que compte le constat, texte indicatif sur une ligne (M3), boutons */
    await choisir(p, 'D');
    const titres = await p.evaluate(() => Array.from(document.querySelectorAll('.vc .vc-pcorps button.vc-chip[data-a="prop"][data-k="etiqTitre"]')).map(x => x.dataset.v + '/' + x.textContent + '/' + x.getAttribute('aria-pressed')).join(' | '));
    const ph = await p.evaluate(() => { const i = document.querySelector('.vc .vc-pcorps input[data-k="etiq"]'); return i ? i.placeholder : null; });
    let ft = await ficheTxt(p);
    const btMod = await p.$(FICHE + 'button[data-a="etiqModifier"]'), btDef = await p.$(FICHE + 'button[data-a="etiqDefaire"]');
    const TITRES = 'sdb/Salle de bain/false | eau/Salle d\'eau/false | cuisine/Cuisine/false | buanderie/Buanderie/false | aucun/Aucun/false';
    R.ok(titres === TITRES, 'e3 fiche du porteur : puces ' + TITRES + ' (obtenu ' + titres + ')');
    R.ok(ft.indexOf('Compté au constat : Salle de bain 1, Évier 1, WC 1') >= 0 && !!btMod && !!btDef && (await btMod.textContent()).trim() === 'Modifier le groupe' && (await btDef.textContent()).trim() === 'Défaire',
      'e3 fiche du porteur : « Compté au constat : Salle de bain 1, Évier 1, WC 1 », « Modifier le groupe » et « Défaire » (' + JSON.stringify(ft.slice(0, 600)) + ')');
    R.ok(ph === T1 + ' — ' + L2, 'e3 fiche du porteur : texte indicatif de l\'étiquette sur une ligne, « ' + T1 + ' — ' + L2 + ' » (M3 ; obtenu ' + JSON.stringify(ph) + ')');
    let u = await nUndo(p); await toucherPuce(p, 'etiqTitre', 'eau'); eD = await elDoc(p, 'D'); r = await vu();
    const eauVu = (await textesEcran(p)).filter(t => t === 'Salle d\'eau (1er étage)').length;
    R.ok(eD.p.etiqTitre === 'eau' && await nUndo(p) === u + 1 && eauVu === 1, 'e3 puce « Salle d\'eau » : etiqTitre « eau », un pas, « Salle d\'eau (1er étage) » à l\'écran ('
      + JSON.stringify({titre: eD.p.etiqTitre, pas: await nUndo(p) - u, vu: eauVu}) + ')');
    await toucherPuce(p, 'etiqTitre', 'eau'); eD = await elDoc(p, 'D'); r = await vu();
    R.ok(!('etiqTitre' in eD.p) && groupeVu(r), 'e3 second toucher sur « Salle d\'eau » : clé etiqTitre retirée, titre d\'office (' + JSON.stringify({p: eD.p, r}) + ')');

    /* M6 : niveau d'un membre changé, étiquette du porteur posée d'office : replacée ; déplacée à la main : gardée */
    const poserLab = main => p.evaluate(main => { const S = window.__vcEd.etat, d = S.doc.el.find(e => e.id === 'D'), E = S.doc.echelle > 0 ? S.doc.echelle : window.VCroquis.echelleAuto(S.doc, 'edl');
      d.lab = Object.assign({dx: 9.75, dy: -9.25, E}, main ? {main: true} : {}); window.__vcEd.redessiner(); }, main);
    for (const main of [false, true]){
      await poserLab(main); await choisir(p, 'L'); u = await nUndo(p);
      const ok = await toucherPuce(p, 'niv', 'rdc'); eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L');
      const garde = eD.lab && eD.lab.dx === 9.75 && eD.lab.dy === -9.25;
      R.ok(ok && eL.p.niv === 'rdc' && await nUndo(p) === u + 1 && (main ? garde && eD.lab.main === true : !garde && place(eD)), 'e3 M6 : niveau du lavabo (membre) changé, étiquette du porteur '
        + (main ? 'déplacée à la main : gardée' : 'posée d\'office : replacée') + ' (' + JSON.stringify({niv: eL.p.niv, lab: eD.lab, pas: await nUndo(p) - u}) + ')');
      await annuler(p);
    }
    await p.evaluate(() => { window.__vcEd.etat.doc.el.find(e => e.id === 'D').lab = null; window.__vcEd.redessiner(); });

    /* fiche d'un membre : champ et puces grisés, « Voir » */
    await choisir(p, 'L'); ft = await ficheTxt(p);
    const gris = await p.evaluate(() => { const c = document.querySelector('.vc .vc-pcorps'), q = s => c.querySelector(s);
      return {champ: !!q('input[data-k="etiq"]') && q('input[data-k="etiq"]').disabled, onOff: !!q('button[data-a="etiqOnOff"]') && q('button[data-a="etiqOnOff"]').disabled,
        replacer: !!q('button[data-a="etiqReplacer"]') && q('button[data-a="etiqReplacer"]').disabled, voir: !!q('button[data-a="voir"][data-id="D"]'), separer: !!q('button[data-a="etiqSeparer"]')}; });
    R.ok(ft.indexOf('Étiquette réunie avec la Douche') >= 0 && gris.champ && gris.onOff && gris.replacer && gris.voir && gris.separer, 'e3 fiche du lavabo (membre) : « Étiquette réunie avec la Douche », '
      + 'champ Étiquette, « Affichée » et « Replacer » grisés, « Voir » et « Séparer » (' + JSON.stringify(gris) + ')');
    await C.regler(p, cx + 9, cy + 6); await bouton(p, FICHE + 'button[data-a="voir"][data-id="D"]');
    /* m213 : la fiche reste ouverte, la douche vient au centre de la partie du plan qu'elle ne cache pas (à gauche de la fiche, ou au-dessus) */
    const sel = await p.evaluate(() => window.__vcEd.etat.sel && window.__vcEd.etat.sel.id), pD = await p.evaluate(() => {
      const S = window.__vcEd.etat, e = S.doc.el.find(x => x.id === 'D'), q = S.vue.ecran(e.x, e.y);
      const r = document.querySelector('.vc .vc-panneau').getBoundingClientRect(), r0 = document.querySelector('.vc .vc-cv').getBoundingClientRect();
      return {x: q.x, y: q.y, cx: r.width < r0.width * .9 ? (r.left - r0.left) / 2 : S.vue.w / 2, cy: r.width < r0.width * .9 ? S.vue.h / 2 : (r.top - r0.top) / 2}; });
    R.ok(sel === 'D' && Math.abs(pD.x - pD.cx) < 1 && Math.abs(pD.y - pD.cy) < 1, 'e3 « Voir » : la douche choisie, au centre de la partie du plan que la fiche ne cache pas (m213) ('
      + JSON.stringify({sel, pD}) + ')');
    await C.regler(p, cx, cy, 40);

    /* « Séparer » ; puis de même après « Replacer toutes les étiquettes » (étiquette du membre vide) */
    for (const apres of [false, true]){
      if (apres){ await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(p, 300); await cliquer(p, 'button[data-a="replacerTout"]'); }
      eL = await elDoc(p, 'L'); const lab0 = eL.lab;
      await choisir(p, 'L'); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="etiqSeparer"]');
      eL = await elDoc(p, 'L'); eW = await elDoc(p, 'W'); r = await vu('douche, WC + lave-mains');
      R.ok(await nUndo(p) === u + 1 && lie(eL) === 'sans clé' && lie(eW) === 'D' && place(eL) && r.t1 === 1 && r.t2 === 1 && r.propres === '010', 'e3 « Séparer » le lavabo'
        + (apres ? ' après « Replacer toutes les étiquettes » (étiquette vide : ' + JSON.stringify(lab0) + ')' : '') + ' : un pas, lien retiré, son étiquette posée et affichée ; le groupe garde '
        + 'la douche et le WC (' + JSON.stringify({pas: await nUndo(p) - u, L: lie(eL), lab: eL.lab, W: lie(eW), r}) + ')');
      await annuler(p);
    }
    eL = await elDoc(p, 'L'); R.ok(lie(eL) === 'D', 'e3 « Annuler » après « Séparer » : le lavabo de nouveau lié (' + lie(eL) + ')');

    /* porteur supprimé : liens des membres retirés dans le même pas, leurs étiquettes posées ; « Annuler » rend le tout */
    await choisir(p, 'D'); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="supprimer"]');
    eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); eW = await elDoc(p, 'W'); r = await vu();
    R.ok(!eD && await nUndo(p) === u + 1 && lie(eL) === 'sans clé' && lie(eW) === 'sans clé' && place(eL) && place(eW) && r.propres === '011', 'e3 douche (porteur) supprimée : un pas, liens du lavabo '
      + 'et du WC retirés, leurs étiquettes posées et affichées (' + JSON.stringify({D: !!eD, pas: await nUndo(p) - u, L: lie(eL), W: lie(eW), labL: eL && eL.lab, labW: eW && eW.lab, r}) + ')');
    await annuler(p); eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); eW = await elDoc(p, 'W'); r = await vu();
    R.ok(!!eD && lie(eL) === 'D' && lie(eW) === 'D' && groupeVu(r), 'e3 « Annuler » : la douche et le groupe reviennent (' + JSON.stringify({D: !!eD, L: lie(eL), W: lie(eW), r}) + ')');

    /* « Modifier le groupe » : mode rouvert, membres choisis ; le WC retiré ; « Terminé » */
    await choisir(p, 'D'); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="etiqModifier"]'); m = await modeReunir(p); b = await bandeau(p);
    R.ok(m && m.porteur === 'D' && m.ids.join() === 'L,W' && /· 2 choisis\b/.test(b), 'e3 « Modifier le groupe » : mode rouvert, lavabo et WC choisis (' + JSON.stringify({m, b}) + ')');
    await touche('W'); await bouton(p, '.vc .vc-aide button[data-a="reunirFin"]');
    eL = await elDoc(p, 'L'); eW = await elDoc(p, 'W');
    R.ok(await nUndo(p) === u + 1 && lie(eL) === 'D' && lie(eW) === 'sans clé' && place(eW), 'e3 WC retiré, « Terminé » : un pas, clé etiqAvec du WC retirée, son étiquette posée ('
      + JSON.stringify({pas: await nUndo(p) - u, L: lie(eL), W: lie(eW), lab: eW.lab}) + ')');
    await annuler(p);

    /* « Annuler » du bandeau, autre outil, Échap : le mode se ferme, rien d'écrit */
    for (const [lib, f] of [['« Annuler » du bandeau', () => bouton(p, '.vc .vc-aide button[data-a="reunirStop"]')], ['autre outil', () => p.evaluate(() => window.__vcEd.choisirOutil({k: 'main'}))],
      ['Échap', () => p.evaluate(() => window.__vcEd.fermerNiveau())]]){
      await choisir(p, 'D'); await bouton(p, FICHE + 'button[data-a="etiqModifier"]'); await touche('W'); u = await nUndo(p); const j0 = JSON.stringify((await C.docCroquis(p)).el);
      await f(); await C.pause(p, 300); m = await modeReunir(p); b = await bandeau(p);
      R.ok(!m && !/Touchez les appareils/.test(b) && await nUndo(p) === u && JSON.stringify((await C.docCroquis(p)).el) === j0, 'e3 ' + lib + ' pendant le mode : fermé, rien d\'écrit ('
        + JSON.stringify({m, b}) + ')');
    }

    /* membre supprimé : un pas, l'étiquette du porteur (posée d'office) replacée, le WC reste lié */
    await poserLab(false); await choisir(p, 'L'); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="supprimer"]');
    eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); eW = await elDoc(p, 'W'); r = await vu('douche, WC + lave-mains');
    R.ok(!eL && await nUndo(p) === u + 1 && lie(eW) === 'D' && place(eD) && !(eD.lab.dx === 9.75 && eD.lab.dy === -9.25) && r.t1 === 1 && r.t2 === 1, 'e3 lavabo (membre) supprimé : un pas, '
      + 'l\'étiquette du porteur replacée, le WC reste lié (' + JSON.stringify({pas: await nUndo(p) - u, W: lie(eW), lab: eD.lab, r}) + ')');
    await annuler(p); await p.evaluate(() => { window.__vcEd.etat.doc.el.find(e => e.id === 'D').lab = null; window.__vcEd.redessiner(); });

    /* aucun appareil choisi : « Terminé » n'écrit rien pour un nouveau groupe ; « Modifier le groupe » : le groupe est défait, titre compris.
       Depuis m153, le mode s'ouvre ici sans voisin choisi d'avance : à 3 m au plus du lave-linge, le lavabo (à 2,5 m) est réuni avec la
       douche D, et le WC Y (à 2,5 m) avec la douche X */
    await choisir(p, 'F'); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="etiqReunir"]'); const mF = await modeReunir(p);
    await bouton(p, '.vc .vc-aide button[data-a="reunirFin"]');
    F = await elDoc(p, 'F'); m = await modeReunir(p); fd = await ficheDe(p);
    R.ok(!!mF && !mF.ids.length && await nUndo(p) === u && lie(F) === 'sans clé' && !m && fd === 'F', 'e3 « Terminé » sans appareil choisi (lave-linge seul, aucun voisin choisi d\'avance) : '
      + 'rien d\'écrit, aucun pas, fiche du lave-linge (' + JSON.stringify({choisis: mF && mF.ids, pas: await nUndo(p) - u, F: lie(F), m, fiche: fd}) + ')');
    await choisir(p, 'D'); await toucherPuce(p, 'etiqTitre', 'sdb'); u = await nUndo(p);
    await bouton(p, FICHE + 'button[data-a="etiqModifier"]'); await touche('L'); await touche('W'); await bouton(p, '.vc .vc-aide button[data-a="reunirFin"]');
    eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); eW = await elDoc(p, 'W'); r = await vu();
    R.ok(await nUndo(p) === u + 1 && lie(eL) === 'sans clé' && lie(eW) === 'sans clé' && !('etiqTitre' in eD.p) && place(eL) && place(eW) && r.propres === '111', 'e3 « Modifier le groupe », '
      + 'les deux appareils retirés, « Terminé » : un pas, le groupe défait, titre compris, les trois étiquettes affichées (' + JSON.stringify({pas: await nUndo(p) - u, D: eD.p, L: lie(eL), W: lie(eW), r}) + ')');
    await annuler(p); await annuler(p);

    /* « Annuler » de la barre pendant le mode : le mode se ferme, le dernier pas est défait (« Rétablir » le rend) */
    await choisir(p, 'D'); await bouton(p, FICHE + 'button[data-a="etiqModifier"]'); u = await nUndo(p);
    await annuler(p); m = await modeReunir(p); b = await bandeau(p);
    R.ok(!m && !/Touchez les appareils/.test(b) && await nUndo(p) === u - 1, 'e3 « Annuler » de la barre pendant le mode : mode fermé, le dernier pas défait (' + JSON.stringify({m, b, pas: await nUndo(p) - u}) + ')');
    await p.evaluate(() => window.__vcEd.refaire()); await C.pause(p, 250);

    /* « Défaire » : un pas, liens et titre effacés, étiquettes posées */
    await choisir(p, 'D'); await toucherPuce(p, 'etiqTitre', 'cuisine'); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="etiqDefaire"]');
    eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); eW = await elDoc(p, 'W'); r = await vu();
    R.ok(await nUndo(p) === u + 1 && lie(eL) === 'sans clé' && lie(eW) === 'sans clé' && !('etiqTitre' in eD.p) && place(eL) && place(eW) && place(eD) && r.propres === '111',
      'e3 « Défaire » : un pas, liens et titre effacés, les trois étiquettes posées et affichées (' + JSON.stringify({pas: await nUndo(p) - u, D: eD.p, L: lie(eL), W: lie(eW), r}) + ')');
    await annuler(p); eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L');
    R.ok(eD.p.etiqTitre === 'cuisine' && lie(eL) === 'D', 'e3 « Annuler » après « Défaire » : titre et liens rendus (' + JSON.stringify({titre: eD.p.etiqTitre, L: lie(eL)}) + ')');

    /* relecture de m135, nouveau croquis : M6, douche O au lien orphelin (vers « ZZ », absent) et lavabo K ; M1, évier E titré « cuisine »,
       son WC V (dernier membre) et un lave-linge B ; M2 et M4, douche H et ses membres sur des lignes « Autres » (chaudière, deux autres
       appareils dont les noms ne diffèrent que par une parenthèse) */
    await C.injecter(p, {el: [ouvert(C.P('O', 'douche', cx - 1.5, cy, n1({etiqAvec: 'ZZ'}))), ouvert(C.P('K', 'lavabo', cx, cy, n1())),
      ouvert(C.P('E', 'evier', cx - 1.5, cy + 3, {etiqTitre: 'cuisine'})), ouvert(C.P('V', 'wc', cx, cy + 3, {etiqAvec: 'E'})), ouvert(C.P('B', 'lavelinge', cx - 1.5, cy + 4.5)),
      ouvert(C.P('H', 'douche', cx + 3, cy)), ouvert(C.P('I', 'chaudiere', cx + 4.5, cy, {etiqAvec: 'H'})),
      ouvert(C.P('U', 'autre_eu', cx + 3, cy + 1.5, {nom: 'Piscine (vidange)', etiqAvec: 'H'})), ouvert(C.P('Z', 'autre_eu', cx + 4.5, cy + 1.5, {nom: 'Piscine', etiqAvec: 'H'}))]});
    await C.regler(p, cx, cy, 40);

    /* M6 : porteur au lien orphelin, bouton présent ; le lavabo voisin est choisi d'avance (m153 ; avant : un toucher) ; « Terminé » : un
       pas, sa clé etiqAvec retirée, le groupe formé */
    await choisir(p, 'O'); const btO = !!await p.$(FICHE + 'button[data-a="etiqReunir"]'); u = await nUndo(p);
    await bouton(p, FICHE + 'button[data-a="etiqReunir"]'); const mO = await modeReunir(p); await bouton(p, '.vc .vc-aide button[data-a="reunirFin"]');
    const eO = await elDoc(p, 'O'), eK = await elDoc(p, 'K'); fd = await ficheDe(p); const btModO = !!await p.$(FICHE + 'button[data-a="etiqModifier"]');
    R.ok(btO && !!mO && mO.ids.join() === 'K' && await nUndo(p) === u + 1 && lie(eO) === 'sans clé' && lie(eK) === 'O' && fd === 'O' && btModO, 'e3 douche au lien orphelin (« ZZ », absent) : bouton '
      + '« Étiquette commune… » ; lavabo voisin choisi d\'avance (m153), « Terminé » : un pas, clé etiqAvec de la douche retirée, groupe formé (M6 ; '
      + JSON.stringify({bouton: btO, choisis: mO && mO.ids, pas: await nUndo(p) - u, O: lie(eO), K: lie(eK), fiche: fd, modifier: btModO}) + ')');

    /* M1 : le dernier membre séparé, puis supprimé : le titre « cuisine » de l'évier retiré dans le même pas ; « Annuler » le rend */
    const titreE = async () => { const x = await elDoc(p, 'E'); return x && x.p && 'etiqTitre' in x.p ? x.p.etiqTitre : 'sans clé'; };
    await choisir(p, 'V'); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="etiqSeparer"]');
    let tE = await titreE(), eV = await elDoc(p, 'V');
    R.ok(await nUndo(p) === u + 1 && lie(eV) === 'sans clé' && tE === 'sans clé', 'e3 dernier membre (WC) séparé de l\'évier : un pas, lien et titre « cuisine » retirés (M1 ; '
      + JSON.stringify({pas: await nUndo(p) - u, V: lie(eV), titre: tE}) + ')');
    await annuler(p); tE = await titreE(); eV = await elDoc(p, 'V');
    R.ok(tE === 'cuisine' && lie(eV) === 'E', 'e3 « Annuler » après « Séparer » le dernier membre : titre et lien rendus (M1 ; ' + JSON.stringify({titre: tE, V: lie(eV)}) + ')');
    await choisir(p, 'V'); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="supprimer"]');
    tE = await titreE(); eV = await elDoc(p, 'V');
    R.ok(await nUndo(p) === u + 1 && !eV && tE === 'sans clé', 'e3 dernier membre (WC) supprimé : un pas, titre « cuisine » de l\'évier retiré (M1 ; '
      + JSON.stringify({pas: await nUndo(p) - u, V: !!eV, titre: tE}) + ')');
    await annuler(p); tE = await titreE(); eV = await elDoc(p, 'V');
    R.ok(tE === 'cuisine' && lie(eV) === 'E', 'e3 « Annuler » après la suppression du dernier membre : le WC, son lien et le titre rendus (M1 ; ' + JSON.stringify({titre: tE, V: lie(eV)}) + ')');
    /* puis un nouveau groupe, évier et lave-linge : titre d'office (aucun), aucune puce de titre pressée, pas de toast « Lavabo et évier… ».
       Depuis m153, le lave-linge et le WC séparé, voisins de l'évier (à 1,5 m, sans niveau comme lui), sont choisis d'avance : le WC est
       retiré d'un toucher, le lave-linge n'est plus touché */
    await choisir(p, 'V'); await bouton(p, FICHE + 'button[data-a="etiqSeparer"]');
    await choisir(p, 'E'); await bouton(p, FICHE + 'button[data-a="etiqReunir"]'); const mE = await modeReunir(p); await touche('V'); await effacerToast(p);
    await bouton(p, '.vc .vc-aide button[data-a="reunirFin"]'); msg = await toastVu(p); tE = await titreE(); eV = await elDoc(p, 'V');
    const eB = await elDoc(p, 'B'), pressees = await p.evaluate(() => document.querySelectorAll('.vc .vc-pcorps button.vc-chip[data-k="etiqTitre"][aria-pressed="true"]').length);
    R.ok(!!mE && mE.ids.join() === 'B,V' && lie(eB) === 'E' && lie(eV) === 'sans clé' && tE === 'sans clé' && pressees === 0 && !/^Lavabo et évier/.test(msg), 'e3 nouveau groupe évier + lave-linge après '
      + '« Séparer » le dernier membre (lave-linge et WC choisis d\'avance, le WC retiré d\'un toucher : m153) : aucun titre, aucune puce de titre pressée, pas de toast « Lavabo et évier… » (M1 ; '
      + JSON.stringify({choisis: mE && mE.ids, B: lie(eB), V: lie(eV), titre: tE, pressees, toast: msg}) + ')');

    /* M2 et M4 : « Compté au constat » du porteur garde le libellé entier d'une ligne « Autres », comme le constat ; sans « Autres : » depuis m147 */
    await choisir(p, 'H'); ft = await ficheTxt(p);
    const CG = 'Compté au constat : Salle de bain 1, Chaudière (purge, condensat) 1, Piscine (vidange) 1, Piscine 1', iCG = ft.indexOf('Compté au constat');
    R.ok(ft.indexOf(CG) >= 0, 'e3 fiche du porteur, membres sur des lignes « Autres » : « ' + CG + ' » (M2 et M4 ; obtenu ' + JSON.stringify(iCG < 0 ? 'absent' : ft.slice(iCG, iCG + 150)) + ')');

    /* M3 et M5 : « Séparer » laisse telle quelle une étiquette masquée ou déplacée à la main, et replace celle posée d'office, comme le dit
       le LISEZMOI (ce cas passe aussi sans la correction, qui n'a changé que ce texte) */
    await p.evaluate(() => { const S = window.__vcEd.etat, de = id => S.doc.el.find(e => e.id === id), E = S.doc.echelle > 0 ? S.doc.echelle : window.VCroquis.echelleAuto(S.doc, 'edl');
      de('U').lab = {off: true}; de('Z').lab = {dx: 9.75, dy: -9.25, E, main: true}; window.__vcEd.redessiner(); });
    const sep = {};
    for (const id of ['U', 'Z', 'I']){
      await choisir(p, id); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="etiqSeparer"]');
      const x = await elDoc(p, id); sep[id] = {pas: await nUndo(p) - u, lien: lie(x), lab: x && x.lab};
    }
    R.ok(['U', 'Z', 'I'].every(k => sep[k].pas === 1 && sep[k].lien === 'sans clé') && !!sep.U.lab && sep.U.lab.off === true && !!sep.Z.lab && sep.Z.lab.main === true
      && sep.Z.lab.dx === 9.75 && sep.Z.lab.dy === -9.25 && place({lab: sep.I.lab}), 'e3 « Séparer » : étiquette masquée gardée masquée, déplacée à la main gardée en place, '
      + 'posée d\'office replacée (M3 et M5 ; ' + JSON.stringify(sep) + ')');

    /* M7 sur l'avant-projet : U, mis « À supprimer » ici, n'y figure pas ; son bouton n'ouvre pas le mode, le message dit de le réunir sur
       l'état des lieux ; puis retour à l'état des lieux (plan choisi par sa puce du panneau « Contrôles ») */
    await p.evaluate(() => { window.__vcEd.etat.doc.el.find(e => e.id === 'U').p.st = 'supprimer'; window.__vcEd.redessiner(); });
    const planVu = async m => { await p.evaluate(() => document.querySelector('.vc [data-p="controles"]').click()); await C.pause(p, 250);
      await bouton(p, '.vc .vc-panneau:not([hidden]) .vc-pcorps button[data-a="mode"][data-v="' + m + '"]'); return p.evaluate(() => window.__vcEd.etat.mode); };
    const modeA = await planVu('avp');
    await choisir(p, 'U'); await effacerToast(p); u = await nUndo(p);
    const btU = await bouton(p, FICHE + 'button[data-a="etiqReunir"]'), mU = await modeReunir(p), msgU = await toastVu(p), fU = await ficheDe(p);
    R.ok(modeA === 'avp' && btU && !mU && msgU === 'Appareil à supprimer : il ne figure pas sur l\'avant-projet ; réunissez-le sur l\'état des lieux' && await nUndo(p) === u
      && fU === 'U', 'e3 bouton d\'un appareil « À supprimer » sur l\'avant-projet : mode non ouvert, toast « … ; réunissez-le sur l\'état des lieux », rien d\'écrit, '
      + 'fiche gardée (M7 ; ' + JSON.stringify({plan: modeA, bouton: btU, m: mU, toast: msgU, fiche: fU}) + ')');
    await planVu('edl');
    erreurs(A, 'e3');
  } finally { await A.fermer(); }
}

/* m141 : ordre de l'étiquette commune (réponse ordre-etiquette-commune du 16 nov. 2026, choix b ; D7 de la conception v1.7.2), le porteur
   étant un WC + lave-mains : la liste suit l'ordre de l'étiquette, porteur compris ; le porteur garde son rôle (titre, fiche, « Modifier
   le groupe », « Défaire ») */
async function ordreEtiquette(){
  const A = await croquisNeuf(), p = A.p;
  try {
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, n1 = q => Object.assign({niv: 'etage', etage: '1'}, q || {}), ouvert = o => { o.lab = null; return o; };
    /* W porteur (WC + lave-mains), D (douche) et L (lavabo) liés à lui, au 1er étage, étiquettes à placer */
    await C.injecter(p, {el: [ouvert(C.P('W', 'wc', cx + 1.5, cy, n1({lm: 'oui'}))), ouvert(C.P('D', 'douche', cx - 1.5, cy, n1({etiqAvec: 'W'}))),
      ouvert(C.P('L', 'lavabo', cx, cy, n1({etiqAvec: 'W'})))]});
    await C.regler(p, cx, cy, 40);
    const T1 = 'Salle de bain (1er étage)', L2 = 'douche, lavabo, WC + lave-mains', AVANT = 'WC + lave-mains, lavabo, douche';
    const PROPRES = ['Douche (1er étage)', 'Lavabo (1er étage)', LM + ' (1er étage)'];
    const touche = async id => { const e = await elDoc(p, id); await C.toucher(p, e.x, e.y); };
    /* textes du canevas ou du plan PDF : titre et liste une fois chacun, étiquettes propres de D, L et W */
    const compte = tx => ({t1: tx.filter(t => t === T1).length, t2: tx.filter(t => t === L2).length, propres: PROPRES.map(x => tx.filter(t => t === x).length).join(''),
      tx: tx.filter(t => /bain|eau|ouche|avabo|WC/.test(t))});
    const bien = r => r.t1 === 1 && r.t2 === 1 && r.propres === '000';
    let r = compte(await textesEcran(p));
    R.ok(bien(r), 'c11 WC + lave-mains porteur, douche et lavabo liés, au 1er : à l\'écran « ' + T1 + ' » puis « ' + L2 + ' », une fois chacune, aucune étiquette '
      + 'propre (v1.7.1 : « ' + AVANT + ' » ; obtenu ' + JSON.stringify(r) + ')');
    const pd = await textesPdf(p); r = compte(pd.textes);
    R.ok(/\.pdf$/.test(pd.fichier) && bien(r), 'c11 plan PDF de l\'état des lieux (sortie de l\'éditeur) : « ' + T1 + ' » puis « ' + L2 + ' », une fois chacune, aucune '
      + 'étiquette propre (fichier ' + JSON.stringify(pd.fichier) + ' ; obtenu ' + JSON.stringify(r) + ')');

    /* fiche du porteur : ce que compte le constat, texte indicatif sur une ligne, boutons */
    await choisir(p, 'W');
    const ph = await p.evaluate(() => { const i = document.querySelector('.vc .vc-pcorps input[data-k="etiq"]'); return i ? i.placeholder : null; });
    let ft = await ficheTxt(p);
    const CG = 'Compté au constat : Salle de bain 1, Évier 1, WC 1', iCG = ft.indexOf('Compté au constat');
    const btMod = await p.$(FICHE + 'button[data-a="etiqModifier"]'), btDef = await p.$(FICHE + 'button[data-a="etiqDefaire"]');
    R.ok(ft.indexOf(CG) >= 0 && !!btMod && !!btDef, 'c11 fiche du porteur (WC + lave-mains) : « ' + CG + ' », « Modifier le groupe » et « Défaire » (v1.7.1 : « … WC 1, '
      + 'Évier 1, Salle de bain 1 » ; obtenu ' + JSON.stringify(iCG < 0 ? 'absent' : ft.slice(iCG, iCG + 80)) + ', boutons ' + JSON.stringify({modifier: !!btMod, defaire: !!btDef}) + ')');
    R.ok(ph === T1 + ' — ' + L2, 'c11 fiche du porteur : texte indicatif « ' + T1 + ' — ' + L2 + ' » (obtenu ' + JSON.stringify(ph) + ')');
    /* fiche d'un membre : il renvoie au WC, le porteur */
    await choisir(p, 'D'); ft = await ficheTxt(p);
    const voirW = !!await p.$(FICHE + 'button[data-a="voir"][data-id="W"]');
    R.ok(ft.indexOf('Étiquette réunie avec le WC + lave-mains') >= 0 && voirW, 'c11 fiche de la douche (membre) : « Étiquette réunie avec le WC + lave-mains », « Voir » vers le WC ('
      + JSON.stringify({voir: voirW, fiche: ft.slice(Math.max(0, ft.indexOf('Étiquette réunie')), ft.indexOf('Étiquette réunie') + 60)}) + ')');

    /* titre choisi sur le porteur, même s'il n'est plus en tête de la liste */
    await choisir(p, 'W'); let u = await nUndo(p); await toucherPuce(p, 'etiqTitre', 'eau');
    let eW = await elDoc(p, 'W'), eD = await elDoc(p, 'D'), eL = await elDoc(p, 'L'), tx = await textesEcran(p);
    const EAU = 'Salle d\'eau (1er étage)', nEau = tx.filter(t => t === EAU).length, nL2 = tx.filter(t => t === L2).length;
    R.ok(eW.p.etiqTitre === 'eau' && !('etiqTitre' in eD.p) && await nUndo(p) === u + 1 && nEau === 1 && nL2 === 1, 'c11 puce « Salle d\'eau » du porteur : titre écrit sur le WC, '
      + 'un pas ; à l\'écran « ' + EAU + ' » puis « ' + L2 + ' » (' + JSON.stringify({W: eW.p.etiqTitre, D: eD.p.etiqTitre, pas: await nUndo(p) - u, eau: nEau, liste: nL2}) + ')');
    await annuler(p);

    /* « Modifier le groupe » : mode du porteur, la douche et le lavabo choisis ; « Annuler » du bandeau : rien d'écrit */
    await choisir(p, 'W'); u = await nUndo(p); const j0 = JSON.stringify((await C.docCroquis(p)).el);
    await bouton(p, FICHE + 'button[data-a="etiqModifier"]');
    let m = await modeReunir(p), b = await bandeau(p), h = await halos(p, ['W', 'D', 'L']);
    R.ok(m && m.porteur === 'W' && m.ids.join() === 'D,L' && /^Touchez les appareils à réunir avec le WC \+ lave-mains · 2 choisis\b/.test(b) && h === 'D:choisi L:choisi W:porteur',
      'c11 « Modifier le groupe » : mode ouvert pour le WC + lave-mains, la douche et le lavabo choisis, halos (' + JSON.stringify({m, b, halos: h}) + ')');
    await bouton(p, '.vc .vc-aide button[data-a="reunirStop"]'); m = await modeReunir(p);
    R.ok(!m && await nUndo(p) === u && JSON.stringify((await C.docCroquis(p)).el) === j0, 'c11 « Annuler » du bandeau : mode fermé, rien d\'écrit (' + JSON.stringify({m, pas: await nUndo(p) - u}) + ')');

    /* la douche retirée, « Terminé » : un pas, son lien retiré, son étiquette posée ; le groupe sans titre, sur une ligne */
    await choisir(p, 'W'); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="etiqModifier"]'); await touche('D'); await bouton(p, '.vc .vc-aide button[data-a="reunirFin"]');
    eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); tx = await textesEcran(p);
    const UNE = 'Lavabo, WC + lave-mains (1er étage)', nUne = tx.filter(t => t === UNE).length;
    R.ok(await nUndo(p) === u + 1 && lie(eD) === 'sans clé' && lie(eL) === 'W' && place(eD) && nUne === 1, 'c11 « Modifier le groupe », douche retirée, « Terminé » : un pas, lien de la '
      + 'douche retiré, son étiquette posée, le lavabo lié ; à l\'écran « ' + UNE + ' » (v1.7.1 : « WC + lave-mains, lavabo (1er étage) » ; ' + JSON.stringify({pas: await nUndo(p) - u,
      D: lie(eD), lab: eD.lab, L: lie(eL), une: nUne, tx: tx.filter(t => /ouche|avabo|WC/.test(t))}) + ')');
    await annuler(p);

    /* « Défaire », puis le porteur supprimé : un pas, liens retirés, étiquettes des membres posées ; « Annuler » rend le groupe */
    for (const [lib, sel, att] of [['« Défaire »', 'etiqDefaire', '111'], ['WC (porteur) supprimé', 'supprimer', '110']]){
      await choisir(p, 'W'); u = await nUndo(p); await bouton(p, FICHE + 'button[data-a="' + sel + '"]');
      eW = await elDoc(p, 'W'); eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); r = compte(await textesEcran(p));
      R.ok(await nUndo(p) === u + 1 && lie(eD) === 'sans clé' && lie(eL) === 'sans clé' && place(eD) && place(eL) && r.propres === att && !r.t1, 'c11 ' + lib + ' : un pas, liens de la '
        + 'douche et du lavabo retirés, leurs étiquettes posées et affichées (' + JSON.stringify({pas: await nUndo(p) - u, W: !!eW, D: lie(eD), L: lie(eL), r}) + ')');
      await annuler(p); eD = await elDoc(p, 'D'); eL = await elDoc(p, 'L'); r = compte(await textesEcran(p));
      R.ok(lie(eD) === 'W' && lie(eL) === 'W' && bien(r), 'c11 « Annuler » après ' + lib + ' : le groupe revient (' + JSON.stringify({D: lie(eD), L: lie(eL), r}) + ')');
    }
    erreurs(A, 'c11');
  } finally { await A.fermer(); }
}

/* m153 : voisins choisis d'avance à la création d'une étiquette commune (réponse e4 du 16 nov. 2026, choix b ; réponse S9 du 17 nov. 2026,
   choix a ; D21 de la conception v1.7.2) : le mode « Réunir » s'ouvre avec les appareils EU à 3 m au plus du porteur, au même niveau, déjà
   choisis ; un toucher en retire un ; rien n'est écrit avant « Terminé » ; « Modifier le groupe » reprend le groupe tel qu'il est */
/* mode « Réunir » tel que l'éditeur le tient : appareils choisis dans leur ordre (le plus proche d'abord), « Modifier le groupe » ou non */
const modeBrut = p => p.evaluate(() => { const r = window.__vcEd.etat.reunir; return r ? {porteur: r.porteur, ids: r.ids.slice(), modif: r.modif} : null; });
/* durée d'affichage du prochain toast, en ms : de la pose de la classe « on » à son retrait, relevées dans la page. armerToast avant le
   geste (toast effacé) ; dureeToast après : elle attend le retrait (null : aucun toast, ou toast resté plus de 9 s) */
const armerToast = p => p.evaluate(() => {
  const t = document.querySelector('.vc .vc-toast'); let on = t.classList.contains('on');
  if (window.__toastObs) window.__toastObs.disconnect();
  window.__toastPas = [];
  window.__toastObs = new MutationObserver(() => { const x = t.classList.contains('on'); if (x !== on){ on = x; window.__toastPas.push({on: x, t: performance.now()}); } });
  window.__toastObs.observe(t, {attributes: true, attributeFilter: ['class']});
});
async function dureeToast(p){
  try { await p.waitForFunction(() => window.__toastPas.some(x => !x.on), null, {timeout: 9000}); } catch (e){ /* aucun retrait vu */ }
  return p.evaluate(() => { const a = window.__toastPas.find(x => x.on), b = window.__toastPas.find(x => !x.on); window.__toastObs.disconnect(); return a && b ? Math.round(b.t - a.t) : null; });
}
async function voisinsChoisis(){
  const A = await croquisNeuf(), p = A.p;
  try {
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, RDC = {niv: 'rdc'};
    /* le plan du cas c12 de vm/equipements.js, autour du centre de la vue. P : WC porteur, au RDC ; L (lavabo, à 2 m) et D (douche, à
       2,83 m) au RDC : ses deux voisins ; E (évier) à 4 m ; B (baignoire, à 1 m) au 1er étage ; M (lave-linge, à 1,41 m) « Projet » ;
       G descente EP, à 1 m ; X douche à 2 m, porteur de W (WC, à 1,41 m) ; S lavabo sans niveau, à 1 m. lie : D déjà réunie avec P */
    const plan = lie => [C.P('P', 'wc', cx, cy, RDC), C.P('L', 'lavabo', cx + 2, cy, RDC), C.P('D', 'douche', cx + 2, cy + 2, lie ? {niv: 'rdc', etiqAvec: 'P'} : RDC),
      C.P('E', 'evier', cx + 4, cy, RDC), C.P('B', 'baignoire', cx + 1, cy, {niv: 'etage', etage: '1'}), C.P('M', 'lavelinge', cx + 1, cy + 1, {niv: 'rdc', st: 'projet'}),
      C.P('G', 'descente', cx, cy + 1, {niv: 'rdc', cote: 'avant', visitable: 'oui'}), C.P('X', 'douche', cx - 2, cy, RDC), C.P('W', 'wc', cx + 1, cy - 1, {niv: 'rdc', etiqAvec: 'X'}),
      C.P('S', 'lavabo', cx, cy - 1)];
    const IDS = ['P', 'L', 'D', 'E', 'B', 'M', 'G', 'X', 'W', 'S'];
    const T2 = '2 appareils à moins de 3 m, au même niveau : déjà choisis. Touchez-en un pour le retirer.';
    const T1 = '1 appareil à moins de 3 m, au même niveau : déjà choisi. Touchez-le pour le retirer.';
    const REUNIR = FICHE + 'button[data-a="etiqReunir"]', FIN = '.vc .vc-aide button[data-a="reunirFin"]', STOP = '.vc .vc-aide button[data-a="reunirStop"]';
    const jsonEl = async () => JSON.stringify((await C.docCroquis(p)).el);
    const touche = async id => { const e = await elDoc(p, id); await C.toucher(p, e.x, e.y); };
    /* liens etiqAvec de tous les objets ; groupe du WC (ids, porteur en tête) */
    const liens = async () => { const d = (await C.docCroquis(p)).el; return IDS.map(id => id + ':' + lie(d.find(e => e.id === id))).join(' '); };
    const groupeP = () => p.evaluate(() => { const S = window.__vcEd.etat, g = window.VCroquis.groupeEtiquette(S.doc.el.find(e => e.id === 'P'), S.an); return g ? g.objets.map(o => o.id).join() : 'aucun'; });
    /* constat déduit du croquis : eu, les lignes EU qui comptent un objet (ligne:nombre:objets) ; tout, toutes les lignes, en JSON */
    const constat = () => p.evaluate(() => { const S = window.__vcEd.etat, r = window.VCroquis.constatDeduit(S.doc, S.an).rows;
      return {eu: r.filter(x => x.groupe === 'EU' && x.objets.length).map(x => x.id + ':' + x.nb + ':' + x.objets.join()).join(' '), tout: JSON.stringify(r)}; });
    await C.injecter(p, {el: plan(false)}); await C.regler(p, cx, cy, 40);

    /* « Étiquette commune… » du WC : les deux voisins déjà choisis, le plus proche d'abord ; bandeau, fiche fermée, halos, toast de 4 s */
    await choisir(p, 'P'); const u0 = await nUndo(p), j0 = await jsonEl(), k0 = await constat();
    await effacerToast(p); await armerToast(p);
    const bt = await bouton(p, REUNIR);
    let m = await modeBrut(p), b = await bandeau(p), fd = await ficheDe(p), msg = await toastVu(p), h = await halos(p, IDS);
    R.ok(bt && m && m.porteur === 'P' && m.ids.join() === 'L,D' && m.modif === false && /^Touchez les appareils à réunir avec le WC · 2 choisis\b/.test(b) && !fd,
      'c13 « Étiquette commune… » du WC : mode ouvert, le lavabo (à 2 m) puis la douche (à 2,83 m) déjà choisis, eux seuls, bandeau « … avec le WC · 2 choisis », fiche fermée '
      + '(v1.7.1 : « 0 choisi » ; obtenu ' + JSON.stringify({bouton: bt, m, b, fiche: fd}) + ')');
    if (!bt || !m){ erreurs(A, 'c13'); return; }
    R.ok(h === 'D:choisi L:choisi P:porteur', 'c13 halos du porteur (orange) et des deux appareils choisis d\'avance, seulement (obtenu ' + JSON.stringify(h) + ')');
    R.ok(msg === T2, 'c13 toast à l\'entrée, mot pour mot : « ' + T2 + ' » (obtenu ' + JSON.stringify(msg) + ')');
    const duree = msg ? await dureeToast(p) : null;
    R.ok(duree !== null && duree >= 3900 && duree <= 5000, 'c13 ce toast reste affiché 4 s (obtenu ' + (duree === null ? 'aucun toast' : duree + ' ms') + ')');
    /* « Annuler » du bandeau : rien d'écrit, la fiche du WC se rouvre */
    await bouton(p, STOP); m = await modeBrut(p); fd = await ficheDe(p);
    R.ok(!m && await nUndo(p) === u0 && await jsonEl() === j0 && fd === 'P', 'c13 « Annuler » du bandeau, les voisins encore choisis : mode fermé, rien d\'écrit, aucun pas, fiche du WC ('
      + JSON.stringify({m, pas: await nUndo(p) - u0, fiche: fd}) + ')');

    /* nouvelle entrée : mêmes voisins ; un toucher sur le lavabo le retire */
    await bouton(p, REUNIR); await touche('L'); m = await modeBrut(p); b = await bandeau(p); h = await halos(p, IDS);
    R.ok(m && m.ids.join() === 'D' && /· 1 choisi\b/.test(b) && h === 'D:choisi P:porteur' && await nUndo(p) === u0 && await jsonEl() === j0,
      'c13 nouvelle entrée, toucher sur le lavabo choisi d\'avance : retiré, « 1 choisi », halos du porteur et de la douche ; rien d\'écrit (' + JSON.stringify({m, b, halos: h}) + ')');
    /* « Terminé » : un pas ; la douche liée au WC, rien d'autre de changé ; groupe WC et douche seulement */
    await effacerToast(p); await bouton(p, FIN); m = await modeBrut(p); fd = await ficheDe(p);
    let ln = await liens(), g = await groupeP(), tx = await texteEtq(p, 'P');
    const d1 = (await C.docCroquis(p)).el, autres = JSON.stringify(d1.filter(e => e.id !== 'D')) === JSON.stringify(JSON.parse(j0).filter(e => e.id !== 'D'));
    R.ok(await nUndo(p) === u0 + 1 && ln === 'P:sans clé L:sans clé D:P E:sans clé B:sans clé M:sans clé G:sans clé X:sans clé W:X S:sans clé' && autres && g === 'P,D' && !m && fd === 'P',
      'c13 « Terminé » : un pas, la douche liée au WC, le lavabo retiré et les autres objets inchangés, groupe WC et douche seulement, mode fermé, fiche du WC ('
      + JSON.stringify({pas: await nUndo(p) - u0, liens: ln, autres, groupe: g, m, fiche: fd}) + ')');
    R.ok(tx === 'Salle de bain (RDC)\ndouche, WC', 'c13 étiquette commune du WC : « Salle de bain (RDC) » puis « douche, WC » (obtenu ' + JSON.stringify(tx) + ')');
    /* « Ne jamais fusionner des appareils ensemble » (commentaire de la réponse e4 ; D21) : le groupe ne change que l'étiquette du plan ;
       chaque appareil reste une installation, comptée à sa ligne du constat (WC : P et W ; Évier : L, E et S ; Salle de bain : D, B et X) */
    const k1 = await constat();
    R.ok(k1.eu === 'wc:2:P,W evier:3:L,E,S sdb:3:D,B,X' && k1.tout === k0.tout, 'c13 « Ne jamais fusionner » : après « Terminé », le constat déduit du croquis est le même qu\'avant, '
      + 'chaque appareil compté à sa ligne (WC 2, Évier 3, Salle de bain 3 ; obtenu ' + JSON.stringify(k1.eu) + (k1.tout === k0.tout ? '' : ', lignes changées depuis l\'entrée : ' + JSON.stringify(k0.eu)) + ')');
    /* « Annuler » de la barre : le groupe disparaît en un pas */
    await annuler(p); g = await groupeP();
    R.ok(await nUndo(p) === u0 && await jsonEl() === j0 && g === 'aucun', 'c13 « Annuler » de la barre : le groupe disparaît en un pas, le croquis revient tel quel ('
      + JSON.stringify({pas: await nUndo(p) - u0, groupe: g}) + ')');

    /* groupe existant (la douche réunie avec le WC) ; le lavabo, voisin recevable du WC, reste libre */
    await C.injecter(p, {el: plan(true)}); await C.regler(p, cx, cy, 40);
    const u1 = await nUndo(p), j1 = await jsonEl();
    /* « Modifier le groupe » : ses membres seulement, aucun voisin ajouté, pas de toast */
    await choisir(p, 'P'); await effacerToast(p);
    const btM = await bouton(p, FICHE + 'button[data-a="etiqModifier"]');
    m = await modeBrut(p); b = await bandeau(p); msg = await toastVu(p); h = await halos(p, IDS);
    R.ok(btM && m && m.porteur === 'P' && m.modif === true && m.ids.join() === 'D' && /avec le WC · 1 choisi\b/.test(b) && msg === '' && h === 'D:choisi P:porteur',
      'c13 « Modifier le groupe » du WC (douche réunie, lavabo libre à 2 m) : la douche seule, « 1 choisi », le lavabo voisin n\'est pas ajouté, aucun toast ('
      + JSON.stringify({bouton: btM, m, b, toast: msg, halos: h}) + ')');
    await bouton(p, STOP);
    /* un seul voisin : le lavabo n'a que l'évier (le WC est porteur, la douche réunie avec lui) ; message au singulier */
    await choisir(p, 'L'); await effacerToast(p); await bouton(p, REUNIR);
    m = await modeBrut(p); b = await bandeau(p); msg = await toastVu(p); h = await halos(p, IDS);
    R.ok(m && m.porteur === 'L' && m.ids.join() === 'E' && /avec le Lavabo · 1 choisi\b/.test(b) && msg === T1 && h === 'E:choisi L:porteur',
      'c13 « Étiquette commune… » du lavabo (WC porteur et douche réunie écartés) : l\'évier seul, « 1 choisi », toast « ' + T1 + ' » (' + JSON.stringify({m, b, toast: msg, halos: h}) + ')');
    await bouton(p, STOP);
    /* aucun voisin : pas de message */
    for (const [id, lib, re] of [['B', 'de la baignoire du 1er étage, seule à son niveau', /avec la Baignoire · 0 choisi\b/], ['S', 'du lavabo sans niveau, à 1 m du WC du RDC (S9 a)', /avec le Lavabo · 0 choisi\b/]]){
      await choisir(p, id); await effacerToast(p); await bouton(p, REUNIR);
      m = await modeBrut(p); b = await bandeau(p); msg = await toastVu(p); h = await halos(p, IDS);
      R.ok(m && m.porteur === id && !m.ids.length && re.test(b) && msg === '' && h === id + ':porteur', 'c13 « Étiquette commune… » ' + lib + ' : « 0 choisi », aucun toast ('
        + JSON.stringify({m, b, toast: msg, halos: h}) + ')');
      await bouton(p, STOP);
    }
    R.ok(await nUndo(p) === u1 && await jsonEl() === j1, 'c13 après ces entrées, fermées par « Annuler » du bandeau : rien d\'écrit, aucun pas (pas : ' + (await nUndo(p) - u1) + ')');

    /* ordre des refus d'un toucher : m153 met en commun les tests du mode « Réunir » (refusEtiq, dans l'ordre de D7 de m135) ; un appareil
       qui a deux raisons d'être refusé reçoit le message de la première. GP : descente EP « Projet » (ni appareil des eaux usées, ni sur
       l'état des lieux, ni du statut du porteur) ; XS : douche « Présumé », porteur de LS, lavabo « Présumé » (autre statut que le WC, et
       déjà réunis entre eux). Le lavabo « Projet » du cas e3 garde l'ordre « absent du plan », puis « statut ». Garde : ces messages
       sont ceux de la version d'avant */
    await C.injecter(p, {el: [C.P('P', 'wc', cx, cy, RDC), C.P('GP', 'descente', cx + 2, cy, {niv: 'rdc', st: 'projet', cote: 'avant', visitable: 'oui'}),
      C.P('XS', 'douche', cx - 2, cy + 1.5, {niv: 'rdc', st: 'presume'}), C.P('LS', 'lavabo', cx - 2, cy - 1.5, {niv: 'rdc', st: 'presume', etiqAvec: 'XS'})]});
    await C.regler(p, cx, cy, 40);
    await choisir(p, 'P'); await bouton(p, REUNIR);
    for (const [id, re, lib] of [['GP', /^Étiquette commune : seuls les appareils des eaux usées/, 'une descente EP « Projet » : « seuls les appareils des eaux usées », avant « en projet » et « statut différent »'],
      ['LS', /^Statut différent de celui du WC/, 'un lavabo « Présumé » réuni avec une douche « Présumé » : « Statut différent de celui du WC », avant « déjà réuni »'],
      ['XS', /^Statut différent de celui du WC/, 'cette douche « Présumé », porteur : « Statut différent de celui du WC », avant « porte déjà une étiquette commune »']]){
      await effacerToast(p); await touche(id); m = await modeBrut(p); msg = await toastVu(p);
      R.ok(m && m.porteur === 'P' && !m.ids.length && re.test(msg), 'c13 ordre des refus, toucher sur ' + lib + ' (' + JSON.stringify({m, toast: msg}) + ')');
    }
    await bouton(p, STOP);
    erreurs(A, 'c13');
  } finally { await A.fermer(); }
}

/* m195 : cadrage et message d'entrée du mode « Réunir » (réponses 6 b et 7 b du 8 déc. 2026). Partie libre du canevas, lue sur les
   rectangles : sous la barre du haut, à droite de la barre d'outils (en colonne ; au-dessus d'elle en rangée), à gauche de la barre de
   navigation, au-dessus du bandeau ({x, y, w, h}, px du canevas) */
const partieLibre = p => p.evaluate(() => {
  const r0 = document.querySelector('.vc .vc-cv').getBoundingClientRect(), S = window.__vcEd.etat;
  const r = s => { const e = document.querySelector('.vc ' + s); return e && !e.hidden ? e.getBoundingClientRect() : null; };
  const b = r('.vc-barre'), o = r('.vc-outils'), n = r('.vc-nav'), a = r('.vc-aide');
  let x0 = 0, y0 = 0, x1 = S.vue.w, y1 = S.vue.h;
  if (b) y0 = b.bottom - r0.top;
  if (o){ if (o.height > o.width) x0 = o.right - r0.left; else y1 = Math.min(y1, o.top - r0.top); }
  if (n) x1 = n.left - r0.left;
  if (a && a.height) y1 = Math.min(y1, a.top - r0.top);
  return {x: x0, y: y0, w: x1 - x0, h: y1 - y0};
});
/* hors : objets d'ids que la partie libre ne montre pas entiers (symbole et halo : rayon + 10,5 px), dans l'ordre ; f : part de la place
   (partie libre moins 40 px de chaque côté) que prend la boîte de leurs symboles à l'écran, dans le sens le plus serré ; ex, ey : écart
   du centre de cette boîte au centre de la partie libre (px) */
async function cadreMode(p, ids){
  const z = await partieLibre(p), d = (await C.docCroquis(p)).el, hors = [];
  let u = null;
  for (const id of ids){
    const e = d.find(x => x.id === id), c = await C.ecranCv(p, e.x, e.y), r = await C.rayonPx(p, e.t), h = r + 10.5;
    if (c.x - h < z.x || c.x + h > z.x + z.w || c.y - h < z.y || c.y + h > z.y + z.h) hors.push(id);
    u = u ? [Math.min(u[0], c.x - r), Math.min(u[1], c.y - r), Math.max(u[2], c.x + r), Math.max(u[3], c.y + r)] : [c.x - r, c.y - r, c.x + r, c.y + r];
  }
  const arr = (x, n) => Math.round(x * n) / n;
  return {hors: hors.join(), f: arr(Math.max((u[2] - u[0]) / (z.w - 80), (u[3] - u[1]) / (z.h - 80)), 1000),
    ex: arr((u[0] + u[2]) / 2 - z.x - z.w / 2, 10), ey: arr((u[1] + u[3]) / 2 - z.y - z.h / 2, 10),
    mg: arr(Math.min(u[0] - z.x, z.x + z.w - u[2], u[1] - z.y, z.y + z.h - u[3]), 10)};
}
/* m195, reprise : limite de rendreVisible pour la fiche ouverte (paysage : son bord gauche - 70 px, en x ; portrait : son haut - 70 px,
   en y), px du canevas */
const limiteFiche = p => p.evaluate(() => {
  const c = document.querySelector('.vc .vc-cv').getBoundingClientRect(), f = document.querySelector('.vc .vc-panneau').getBoundingClientRect();
  return f.width < c.width * .9 ? {x: f.left - c.left - 70} : {y: f.top - c.top - 70};
});
async function cadrageReunir(){
  const A = await croquisNeuf(), p = A.p;
  try {
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, RDC = {niv: 'rdc'};
    /* P : WC porteur ; L (lavabo, à 2 m) et D (douche, à 2,83 m), ses voisins choisis d'avance ; E (évier) à 2 m de L et à 4 m de P ;
       G : descente EP à 1 m de P (refusée) ; tous décalés de (ox, oy) ; lie : D réunie avec P */
    const plan = (ox, oy, lie) => [C.P('P', 'wc', cx + ox, cy + oy, RDC), C.P('L', 'lavabo', cx + ox + 2, cy + oy, RDC),
      C.P('D', 'douche', cx + ox + 2, cy + oy + 2, lie ? {niv: 'rdc', etiqAvec: 'P'} : RDC), C.P('E', 'evier', cx + ox + 4, cy + oy, RDC),
      C.P('G', 'descente', cx + ox, cy + oy + 1, {niv: 'rdc', cote: 'avant', visitable: 'oui'})];
    const T2 = '2 appareils à moins de 3 m, au même niveau : déjà choisis. Touchez-en un pour le retirer.';
    const T1 = '1 appareil à moins de 3 m, au même niveau : déjà choisi. Touchez-le pour le retirer.';
    const REUNIR = FICHE + 'button[data-a="etiqReunir"]', FIN = '.vc .vc-aide button[data-a="reunirFin"]', STOP = '.vc .vc-aide button[data-a="reunirStop"]';
    /* ce que le cadrage ne doit pas écrire : objets, révision et date du croquis, pas d'annulation ; vue enregistrée (doc.vue) égale à la vue */
    const ecrit = () => p.evaluate(() => { const S = window.__vcEd.etat; return JSON.stringify([S.doc.el, S.doc.rev, S.doc.modifie, S.undo.length]); });
    const vueEnr = () => p.evaluate(() => { const S = window.__vcEd.etat, v = S.doc.vue; return !!v && v.cx === S.vue.cx && v.cy === S.vue.cy && v.s === S.vue.s; });
    const meme = (a, b) => a.cx === b.cx && a.cy === b.cy && a.s === b.s && a.rot === b.rot;
    const touche = async id => { const e = await elDoc(p, id); await C.toucher(p, e.x, e.y); };
    const echap = async () => { await p.keyboard.press('Escape'); await C.pause(p, 300); };
    /* entrée par la fiche de id, ouverte (sel : bouton, « Étiquette commune… » par défaut) : vue et cadre d'ids avant et après */
    const entrer = async (id, ids, sel) => {
      await choisir(p, id); await effacerToast(p);
      const va = await C.vue(p), ka = await cadreMode(p, ids), w = await ecrit(), bt = await bouton(p, sel || REUNIR);
      return {va, ka, w, bt, m: await modeBrut(p), vb: await C.vue(p), kb: await cadreMode(p, ids)};
    };

    /* 6 b. Fort zoom (400 px/m), fiche du WC ouverte : le lavabo et la douche hors de l'écran */
    await C.injecter(p, {el: plan(0, 0)}); await C.regler(p, cx, cy, 400);
    let r = await entrer('P', ['P', 'L', 'D']);
    R.ok(r.bt && r.m && r.m.ids.join() === 'L,D' && r.ka.hors === 'L,D' && r.kb.hors === '',
      'c14 fort zoom (400 px/m), le lavabo et la douche choisis d\'avance hors de l\'écran : à l\'entrée, la vue se cadre, le WC, le lavabo et la douche '
      + 'entiers dans la partie libre (v1.7.5 : vue inchangée ; ' + JSON.stringify({m: r.m, avant: r.ka.hors, apres: r.kb.hors}) + ')');
    R.ok(r.vb.s < r.va.s && Math.abs(r.kb.f - 1) <= 0.01 && Math.abs(r.kb.ex) <= 2 && Math.abs(r.kb.ey) <= 2 && r.vb.rot === r.va.rot,
      'c14 échelle réduite juste assez (la boîte des symboles prend la partie libre moins 40 px de chaque côté, dans le sens le plus serré, à 1 % près), '
      + 'centrée sur la partie libre à 2 px près (non sur celle que cachait la fiche, fermée par le bouton), sans tourner ('
      + JSON.stringify({s: [r.va.s, r.vb.s], f: r.kb.f, ex: r.kb.ex, ey: r.kb.ey, rot: [r.va.rot, r.vb.rot]}) + ')');
    const ve = await vueEnr(), ec = await ecrit() === r.w;
    R.ok(ec && ve, 'c14 comme un déplacement à la main : rien d\'écrit (objets, révision, date, aucun pas d\'annulation), vue enregistrée (doc.vue ; '
      + JSON.stringify({rienEcrit: ec, vue: ve}) + ')');
    await echap(); let m = await modeBrut(p), v = await C.vue(p);
    R.ok(!m && meme(v, r.vb), 'c14 Échap : mode fermé, la vue reste où elle est (' + JSON.stringify({m, v, cadree: r.vb}) + ')');

    /* tout vu (40 px/m) : vue inchangée */
    await C.regler(p, cx, cy, 40); r = await entrer('P', ['P', 'L', 'D']);
    R.ok(r.m && r.ka.hors === '' && r.kb.hors === '' && meme(r.vb, r.va), 'c14 tout vu (40 px/m) : vue inchangée au bit près (' + JSON.stringify({m: r.m, avant: r.va, apres: r.vb}) + ')');
    await bouton(p, STOP);

    /* 5 px/m, le groupe à 150 m à gauche (le WC, hors de l'écran, n'est pas sous la fiche : elle ne fait pas glisser la vue) : vue déplacée,
       même échelle */
    await C.injecter(p, {el: plan(-150, 0)}); await C.regler(p, cx, cy, 5);
    r = await entrer('P', ['P', 'L', 'D']);
    R.ok(r.m && r.ka.hors === 'P,L,D' && r.kb.hors === '' && r.vb.s === r.va.s && Math.abs(r.kb.ex) <= 2 && Math.abs(r.kb.ey) <= 2,
      'c14 5 px/m, le groupe à 150 m hors de l\'écran : vue déplacée sur lui, même échelle (jamais agrandie), tous vus, centrés ('
      + JSON.stringify({avant: r.ka.hors, apres: r.kb.hors, s: [r.va.s, r.vb.s], ex: r.kb.ex, ey: r.kb.ey}) + ')');
    await bouton(p, STOP);

    /* fiche du WC ouverte sur le lavabo et la douche (130 px/m) : le bouton la ferme ; tous vus, rien ne bouge */
    await C.injecter(p, {el: plan(0, 0)}); await C.regler(p, cx, cy, 130); await choisir(p, 'P');
    const sousFiche = await p.evaluate(() => {
      const S = window.__vcEd.etat, c = document.querySelector('.vc .vc-cv').getBoundingClientRect(), f = document.querySelector('.vc .vc-panneau').getBoundingClientRect();
      return ['L', 'D'].filter(id => { const e = S.doc.el.find(x => x.id === id), q = S.vue.ecran(e.x, e.y); return q.x > f.left - c.left && q.y > f.top - c.top; }).join();
    });
    r = await entrer('P', ['P', 'L', 'D']);
    R.ok(sousFiche === 'L,D' && r.m && r.kb.hors === '' && meme(r.vb, r.va), 'c14 fiche du WC ouverte sur le lavabo et la douche (130 px/m) : le bouton la ferme, '
      + 'tous vus, la vue ne bouge pas (' + JSON.stringify({sousFiche, apres: r.kb.hors, avant: r.va, vue: r.vb}) + ')');
    await bouton(p, STOP);

    /* plan tourné de 0,5 rad, 400 px/m : rotation gardée */
    await p.evaluate(() => { window.__vcEd.etat.doc.rot = 0.5; }); await C.regler(p, cx, cy, 400);
    r = await entrer('P', ['P', 'L', 'D']);
    R.ok(r.m && r.ka.hors !== '' && r.kb.hors === '' && r.va.rot === 0.5 && r.vb.rot === 0.5 && r.vb.s <= r.va.s,
      'c14 plan tourné de 0,5 rad, 400 px/m : vue cadrée sans tourner, tous vus (' + JSON.stringify({avant: r.ka.hors, apres: r.kb.hors, rot: [r.va.rot, r.vb.rot], s: [r.va.s, r.vb.s]}) + ')');
    /* reprise de m195 : la boîte se prend dans le repère du plan (avant : boîte droite du monde, majorée une fois tournée) */
    R.ok(Math.abs(r.kb.f - 1) <= 0.01 && Math.abs(r.kb.ex) <= 2 && Math.abs(r.kb.ey) <= 2, 'c14 plan tourné de 0,5 rad : échelle réduite juste assez '
      + '(boîte des symboles = partie libre moins 40 px, à 1 % près), centrée à 2 px près (première version : boîte majorée ; ' + JSON.stringify({s: [r.va.s, r.vb.s], f: r.kb.f, ex: r.kb.ex, ey: r.kb.ey}) + ')');
    await echap();
    /* plan tourné de 45°, 300 px/m, le groupe à 8 m à gauche, hors de l'écran : il y tient à cette échelle, simple déplacement */
    await C.injecter(p, {el: plan(-8, 0)}); await p.evaluate(() => { window.__vcEd.etat.doc.rot = Math.PI / 4; }); await C.regler(p, cx, cy, 300);
    r = await entrer('P', ['P', 'L', 'D']);
    R.ok(r.m && r.ka.hors === 'P,L,D' && r.kb.hors === '' && r.vb.s === r.va.s && r.vb.rot === r.va.rot && r.kb.f < 1 && Math.abs(r.kb.ex) <= 2 && Math.abs(r.kb.ey) <= 2,
      'c14 plan tourné de 45°, 300 px/m, le groupe hors de l\'écran et qui tient dans la partie libre : vue déplacée, même échelle, tous vus, centrés '
      + '(première version : 174,7 px/m ; ' + JSON.stringify({avant: r.ka.hors, apres: r.kb.hors, s: [r.va.s, r.vb.s], f: r.kb.f, ex: r.kb.ex, ey: r.kb.ey}) + ')');
    await echap(); await p.evaluate(() => { window.__vcEd.etat.doc.rot = 0; });

    /* « Modifier le groupe » (la douche réunie avec le WC), 400 px/m */
    await C.injecter(p, {el: plan(0, 0, true)}); await C.regler(p, cx, cy, 400);
    r = await entrer('P', ['P', 'D'], FICHE + 'button[data-a="etiqModifier"]'); let msg = await toastVu(p);
    R.ok(r.bt && r.m && r.m.modif === true && r.m.ids.join() === 'D' && r.ka.hors === 'D' && r.kb.hors === '' && msg === '' && r.vb.s <= r.va.s,
      'c14 « Modifier le groupe » du WC (douche réunie), 400 px/m : la vue se cadre, le WC et la douche vus, aucun message ('
      + JSON.stringify({m: r.m, avant: r.ka.hors, apres: r.kb.hors, toast: msg}) + ')');
    await bouton(p, STOP);

    /* reprise de m195 : chaque objet jugé à part, contre chaque barre. 150 px/m, le WC en (790, 180) (sa fiche s'ouvre sans faire glisser
       la vue), le lavabo à 2,9 m à droite : en haut à droite, au-dessus de la barre de navigation, entier ; la vue ne bouge pas */
    await C.injecter(p, {el: [C.P('P', 'wc', cx, cy, RDC), C.P('L', 'lavabo', cx + 2.9, cy, RDC)]});
    await C.regler(p, cx - (790 - v0.w / 2) / 150, cy - (v0.h / 2 - 180) / 150, 150);
    r = await entrer('P', ['P', 'L']);
    const nav = await p.evaluate(() => { const c = document.querySelector('.vc .vc-cv').getBoundingClientRect(), n = document.querySelector('.vc .vc-nav').getBoundingClientRect(); return {l: n.left - c.left, t: n.top - c.top}; });
    const hL = await C.rayonPx(p, 'lavabo') + 10.5, xL = r.va.w / 2 + (cx + 2.9 - r.va.cx) * r.va.s, yL = r.va.h / 2 - (cy - r.va.cy) * r.va.s;
    R.ok(r.m && r.m.ids.join() === 'L' && xL + hL > nav.l && xL + hL <= r.va.w && yL + hL < nav.t && meme(r.vb, r.va),
      'c14 lavabo choisi entier en haut à droite, au-dessus de la barre de navigation (150 px/m) : la vue ne bouge pas (première version : '
      + 'bande de la navigation sur toute la hauteur, vue recentrée ; ' + JSON.stringify({m: r.m, lavabo: [Math.round(xL), Math.round(yL), Math.round(hL)], nav, avant: r.va, apres: r.vb}) + ')');
    await bouton(p, STOP);
    /* reprise de m195 : fiche que « Annuler » du bandeau et « Terminé » rouvrent. Lavabo porteur L, WC W à 2 m à sa gauche, douche D à
       2 m au-dessus de lui, 400 px/m : échelle réduite juste assez (par la hauteur) ; à cette échelle, boîte poussée vers la gauche dans
       la partie libre, le lavabo en deçà de la limite de la fiche (bord gauche - 70 px) : à la sortie, la vue ne glisse pas */
    for (const [lib, sel] of [['« Annuler » du bandeau', STOP], ['« Terminé »', FIN]]){
      await C.injecter(p, {el: [C.P('L', 'lavabo', cx, cy, RDC), C.P('W', 'wc', cx - 2, cy, RDC), C.P('D', 'douche', cx, cy + 2, RDC)]}); await C.regler(p, cx, cy, 400);
      r = await entrer('L', ['L', 'W', 'D']); const xP = (await C.ecranCv(p, cx, cy)).x;
      await bouton(p, sel); v = await C.vue(p); const lim = await limiteFiche(p), fiche = await p.evaluate(() => { const S = window.__vcEd.etat; return S.panneau === 'fiche' && S.sel ? S.sel.id : null; });
      R.ok(r.m && r.m.ids.slice().sort().join() === 'D,W' && r.kb.hors === '' && Math.abs(r.kb.f - 1) <= 0.01 && Math.abs(r.kb.ey) <= 2 && r.kb.mg >= 39 && xP <= lim.x
        && fiche === 'L' && meme(v, r.vb), 'c14 ' + lib + ', le lavabo porteur au bout droit de son groupe (400 px/m) : échelle réduite juste assez, boîte dans la '
        + 'partie libre, lavabo en deçà de la limite de sa fiche ; la fiche rouverte ne fait pas glisser la vue (première version : elle glisse ; '
        + JSON.stringify({m: r.m, f: r.kb.f, ey: r.kb.ey, mg: r.kb.mg, xP: Math.round(xP), lim, fiche, cadree: r.vb, sortie: v}) + ')');
    }

    /* 7 b. Message d'entrée effacé dès que le mode se ferme (40 px/m, tout vu). « Terminé », le lavabo retiré d'un toucher : WC et douche,
       aucun message de sortie */
    await C.injecter(p, {el: plan(0, 0)}); await C.regler(p, cx, cy, 40);
    r = await entrer('P', ['P']); let avant = await toastVu(p); await touche('L'); await bouton(p, FIN); m = await modeBrut(p); msg = await toastVu(p);
    R.ok(r.m && avant === T2 && !m && msg === '' && await nUndo(p) === 1, 'c14 « Terminé » (WC et douche, aucun message de sortie) : mode fermé, '
      + 'le message d\'entrée s\'efface (v1.7.5 : il reste 4 s ; ' + JSON.stringify({avant, m, toast: msg}) + ')');
    /* « Annuler » de la barre (mode du lavabo : l'évier seul, message au singulier ; le pas de « Terminé » est défait) */
    r = await entrer('L', ['L']); avant = await toastVu(p); await bouton(p, '.vc .vc-barre [data-a="annuler"]'); m = await modeBrut(p); msg = await toastVu(p);
    R.ok(r.m && r.m.ids.join() === 'E' && avant === T1 && !m && msg === '' && await nUndo(p) === 0, 'c14 « Annuler » de la barre : mode fermé, '
      + 'le message d\'entrée s\'efface (' + JSON.stringify({mode: r.m, avant, m, toast: msg}) + ')');
    for (const [lib, f] of [['« Annuler » du bandeau', () => bouton(p, STOP)], ['Échap', echap], ['autre outil (« Choisir »)', () => bouton(p, '.vc .vc-outils [data-outil="main"]')],
      ['un panneau qui s\'ouvre (« Contrôles »)', () => bouton(p, '.vc .vc-barre [data-p="controles"]')]]){
      r = await entrer('P', ['P']); avant = await toastVu(p); await f(); m = await modeBrut(p); msg = await toastVu(p);
      R.ok(r.m && avant === T2 && !m && msg === '', 'c14 ' + lib + ' : mode fermé, le message d\'entrée s\'efface (' + JSON.stringify({avant, m, toast: msg}) + ')');
    }
    /* restent : le message de « Terminé » (lavabo réuni, titre Salle de bain), un refus venu après le message d'entrée */
    r = await entrer('P', ['P']); await bouton(p, FIN); m = await modeBrut(p); msg = await toastVu(p);
    R.ok(r.m && !m && /^Lavabo et évier comptent à part \(Évier\)/.test(msg), 'c14 « Terminé » avec le lavabo (titre Salle de bain) : son message reste affiché ('
      + JSON.stringify(msg) + ')');
    await annuler(p);
    r = await entrer('P', ['P']); await touche('G'); const refus = await toastVu(p); await bouton(p, STOP); m = await modeBrut(p); msg = await toastVu(p);
    R.ok(r.m && /^Étiquette commune : seuls les appareils des eaux usées/.test(refus) && !m && msg === refus, 'c14 refus d\'un toucher (descente EP), puis '
      + '« Annuler » du bandeau : le refus reste affiché (' + JSON.stringify({refus, m, toast: msg}) + ')');
    /* mode ouvert : le message d'entrée est encore là près de 3 s après (sa durée de 4 s : c13) */
    r = await entrer('P', ['P']); await C.pause(p, 2000); msg = await toastVu(p); m = await modeBrut(p);
    R.ok(r.m && !!m && msg === T2, 'c14 mode ouvert : le message d\'entrée est encore affiché près de 3 s après l\'entrée (' + JSON.stringify(msg) + ')');
    await bouton(p, STOP);
    erreurs(A, 'c14');
  } finally { await A.fermer(); }
}
/* reprise de m195, portrait (800 × 1280), fiche en bas : le même groupe à 10 m à gauche, hors de l'écran, 150 px/m. Simple déplacement,
   la boîte poussée vers le haut dans la partie libre, le lavabo au-dessus de la limite de sa fiche (haut - 70 px) ; « Annuler » du
   bandeau : la vue ne glisse pas */
async function cadrageReunirPortrait(){
  const A = await C.ouvrir({viewport: {width: 800, height: 1280}}), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p);
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, RDC = {niv: 'rdc'}, ids = ['L', 'W', 'D'];
    await C.injecter(p, {el: [C.P('L', 'lavabo', cx - 10, cy, RDC), C.P('W', 'wc', cx - 12, cy, RDC), C.P('D', 'douche', cx - 10, cy + 2, RDC)]});
    await C.regler(p, cx, cy, 150); await choisir(p, 'L');
    const va = await C.vue(p), ka = await cadreMode(p, ids), bt = await bouton(p, FICHE + 'button[data-a="etiqReunir"]');
    const m = await modeBrut(p), vb = await C.vue(p), kb = await cadreMode(p, ids), yP = (await C.ecranCv(p, cx - 10, cy)).y;
    await bouton(p, '.vc .vc-aide button[data-a="reunirStop"]');
    const v = await C.vue(p), lim = await limiteFiche(p), fiche = await p.evaluate(() => { const S = window.__vcEd.etat; return S.panneau === 'fiche' && S.sel ? S.sel.id : null; });
    R.ok(bt && m && ka.hors === 'L,W,D' && kb.hors === '' && vb.s === va.s && Math.abs(kb.ex) <= 2 && kb.mg >= 39 && lim.y !== undefined && yP <= lim.y
      && fiche === 'L' && v.cx === vb.cx && v.cy === vb.cy && v.s === vb.s, 'c14 portrait (800 × 1280), fiche en bas, le groupe hors de l\'écran (150 px/m) : vue '
      + 'déplacée, même échelle, boîte dans la partie libre, lavabo au-dessus de la limite de sa fiche ; « Annuler » du bandeau : la vue ne glisse pas '
      + '(première version : elle glisse ; ' + JSON.stringify({m, avant: ka.hors, apres: kb.hors, s: [va.s, vb.s], ex: kb.ex, mg: kb.mg, yP: Math.round(yP), lim, fiche, cadree: vb, sortie: v}) + ')');
    erreurs(A, 'c14 portrait');
  } finally { await A.fermer(); }
}

/* m243 : étiquettes d'un plan du croquis ouvert (l'état des lieux, sinon plan), par id : place enregistrée (lab), texte, place d'une pose
   neuve du même texte (placerEtiquette, les autres en l'état), centre imprimé (xy, mm), et si la boîte imprimée touche le disque de son
   symbole (marques du plan PDF, étiquettes d'objets) */
const etiq15 = (p, plan) => p.evaluate(plan => {
  const S = window.__vcEd.etat, V = window.VCroquis, d = JSON.parse(JSON.stringify(S.doc)), an = V.analyser(d, plan), E = V.echellePlan(d, plan), I = V.indexDoc(d), o = {};
  const rel = V.releveurPdf(undefined, {strict: true}); V.pdfPlan(JSON.parse(JSON.stringify(d)), null, {mode: plan, cible: rel, marque: rel.marque});
  d.el.forEach(e => {
    const txt = e.k === 'tx' ? '' : V.texteEtiquette(e, an); if (!txt) return;
    const m = rel.marques.find(q => q.k === 'etiq' && q.id === e.id), n = V.placerEtiquette(d, an, e, E, I);
    const x = m ? Math.max(Math.abs(m.cx - m.A.x) - m.w / 2, 0) : 0, y = m ? Math.max(Math.abs(m.cy - m.A.y) - m.h / 2, 0) : 0;
    o[e.id] = {lab: e.lab, txt, neuve: n, xy: m ? [m.cx, m.cy].map(v => Math.round(v * 100) / 100) : null, dessus: !!m && e.k === 'pt' && Math.hypot(x, y) < V.rayonSymbole(e.t)};
  });
  return o;
}, plan || 'edl');
/* étiquettes du croquis ouvert posées d'office pour l'état des lieux, une par une, puis une seconde fois, toutes en place */
const office15 = p => p.evaluate(() => { const ed = window.__vcEd, d = ed.etat.doc, V = window.VCroquis;
  for (let i = 0; i < 2; i++) d.el.forEach(e => { e.lab = null; e.lab = V.placerEtiquette(d, V.analyser(d, 'edl'), e, 100, V.indexDoc(d)); }); ed.synchroniser(); });
/* chevauchements du plan de l'état des lieux, comme l'aperçu les compte */
const chev15 = p => p.evaluate(() => { const V = window.VCroquis, rel = V.releveurPdf(undefined, {strict: true}); V.pdfPlan(JSON.parse(JSON.stringify(window.__vcEd.doc())), null, {mode: 'edl', cible: rel, marque: rel.marque});
  const c = V.chevauchementsPlan(rel); return c.paires.length + c.coupes.length; });
/* plan affiché, par le panneau « Contrôles » */
const affiche15 = async (p, m) => { await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 300); await (await p.$('.vc button[data-a="mode"][data-v="' + m + '"]')).click(); await C.pause(p, 300); };
const pareil15 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/* étiquettes des objets ordre reposées l'une après l'autre dans une copie du croquis, les places relevées par etiq15 (l0) remises d'abord */
const rejoue15 = (p, l0, ordre) => p.evaluate(([l0, ordre]) => {
  const V = window.VCroquis, d = JSON.parse(JSON.stringify(window.__vcEd.doc())), an = V.analyser(d, 'edl'), I = V.indexDoc(d);
  d.el.forEach(e => { if (l0[e.id]) e.lab = l0[e.id].lab; }); ordre.forEach(id => { I[id].lab = null; I[id].lab = V.placerEtiquette(d, an, I[id], 100, I); });
  return ordre.map(id => I[id].lab);
}, [l0, ordre]);
const court15 = l => l ? (l.off ? 'masquée' : [l.dx, l.dy].map(v => +v.toFixed(2)).join(' ; ') + (l.main ? ' (main)' : '') + (l.ecart ? ' (ecart)' : '')) : 'aucune';
/* m243, c15 : une étiquette posée d'office suit son texte */
async function etiquettesSuivent(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const v0 = await C.vue(p), X = v0.cx, Y = v0.cy, dessin = async () => JSON.stringify((await C.docCroquis(p)).el), refaire = async () => { await p.evaluate(() => window.__vcEd.refaire()); await C.pause(p, 250); };
    /* T1 : six objets posés au toucher, leur fiche remplie aussitôt */
    const pose = async (t, pal, x, y, f) => { await C.outil(p, {k: 'pt', t, pal}); await C.toucher(p, x, y); await f(); await C.outil(p, {k: 'main'}); const l = (await C.docCroquis(p)).el; return l[l.length - 1].id; };
    const R1 = await pose('regard', 'reg', X - 4, Y - 4, async () => { await toucherPuce(p, 'tampon', 'fonte'); await toucherPuce(p, 'dim', '40×40'); await saisir(p, 'prof', '0,80'); });
    const Do = await pose('douche', 'eu', X - 8, Y + 4, () => toucherPuce(p, 'niv', 'etage:1')), Ev = await pose('evier', 'eu', X - 8, Y, () => toucherPuce(p, 'niv', 'rdc'));
    const Ll = await pose('lavelinge', 'eu', X + 2, Y + 1, () => toucherPuce(p, 'niv', 'rdc'));
    const D1 = await pose('descente', 'ep', X + 3, Y + 5, () => toucherPuce(p, 'cote', 'arriere')), D2 = await pose('descente', 'ep', X + 3, Y - 4, () => toucherPuce(p, 'cote', 'avant'));
    let q = await etiq15(p), six = [R1, Do, Ev, Ll, D1, D2], dit = o => six.map(id => o[id] ? o[id].txt.replace('\n', ' / ') + ' ' + court15(o[id].lab) + (o[id].dessus ? ' SUR SON SYMBOLE' : '') : id + ' sans étiquette').join(' | ');
    R.ok(six.every(id => q[id] && !q[id].dessus && pareil15(q[id].lab, q[id].neuve)) && q[R1].txt === 'Regard\n40×40, P : 0,80 m, tampon fonte' && q[Do].txt === 'Douche (1er étage)' && q[D1].txt === 'Descente EP arrière',
      'c15 six objets posés, puis leur fiche remplie (regard, douche, évier, lave-linge, deux descentes) : aucune étiquette sur son symbole, chacune à la place d\'une pose neuve du même texte (' + dit(q) + ')');
    const compte = await p.evaluate(async () => { window.__vcEd.ouvrirApercu(); for (let i = 0; i < 150; i++){ await new Promise(r => setTimeout(r, 100)); if (document.querySelector('.vc-pp:not([aria-busy]) .vc-pp-compte')) break; }
      const c = document.querySelector('.vc-pp-compte'); return c ? c.textContent : ''; });
    await C.pause(p, 300); await p.evaluate(() => window.__vcEd.fermerApercu()); await C.pause(p, 300);
    R.ok(compte === 'Aucun chevauchement', 'c15 aperçu du plan de ces six objets, sans « Espacer » ni « Replacer » : « Aucun chevauchement » (' + JSON.stringify(compte) + ')');

    /* T3 : un regard et une boîte des EU posés, puis un tuyau tracé de l'un à l'autre : « Regard » devient « Regard EU », en un seul pas */
    const Rg = await pose('regard', 'reg', X - 5, Y + 1, async () => {}), Bo = await pose('boite', 'reg', X - 1, Y + 3, () => toucherPuce(p, 'res', 'EU'));
    const av = await etiq15(p), jAv = await dessin(), u0 = await nUndo(p);
    await C.outil(p, {k: 'ln', id: 'tr', pal: 'tr'}); await C.toucher(p, X - 5, Y + 1, 600); await C.toucher(p, X - 1, Y + 3, 600); await C.outil(p, {k: 'main'});
    const ap = await etiq15(p), jAp = await dessin(), u1 = await nUndo(p);
    R.ok(av[Rg].txt === 'Regard' && ap[Rg].txt === 'Regard EU' && !ap[Rg].dessus && pareil15(ap[Rg].lab, ap[Rg].neuve) && !pareil15(ap[Rg].lab, av[Rg].lab) && u1 === u0 + 1,
      'c15 tuyau tracé d\'un regard à la boîte des EU : son texte passe à « Regard EU » sans toucher sa fiche, son étiquette est reposée, en un pas (' + JSON.stringify([av[Rg].txt, court15(av[Rg].lab), ap[Rg].txt, court15(ap[Rg].lab), court15(ap[Rg].neuve), u1 - u0]) + ')');
    R.ok(six.concat(Bo).every(id => ap[id].txt === av[id].txt && pareil15(ap[id].lab, av[id].lab)), 'c15 le même geste : les étiquettes dont le texte n\'a pas changé n\'ont pas bougé (' + dit(ap) + ')');
    await annuler(p); const jA = await dessin(), qA = await etiq15(p); await refaire(); const jR = await dessin(), qR = await etiq15(p);
    R.ok(jA === jAv && qA[Rg].txt === 'Regard' && jR === jAp && qR[Rg].txt === 'Regard EU', 'c15 « Annuler » rend le croquis d\'avant le tuyau, texte et place de l\'étiquette compris, « Rétablir » celui d\'après, tels quels ('
      + JSON.stringify([jA === jAv, qA[Rg].txt, court15(qA[Rg].lab), jR === jAp, qR[Rg].txt, court15(qR[Rg].lab)]) + ')');

    /* T2 : étiquette déplacée à la main, masquée, personnalisée, espacée ; un texte qui change dans chaque fiche. Témoin T, voisin de P */
    const pt = (id, t, x, y, q, l) => Object.assign(C.P(id, t, x, y, q), {lab: l}), L = (dx, dy, q) => Object.assign({dx, dy, E: 100}, q);
    await C.injecter(p, {echelle: 100, el: [pt('M', 'regard', X - 6, Y + 3, {}, L(.9, .6, {main: true})), pt('O', 'regard', X - 6, Y, {}, {off: true}), pt('P', 'regard', X - 6, Y - 3, {etiq: 'R1'}, L(.4781, 0)),
      pt('S', 'regard', X + 2, Y + 3, {}, L(0, -.5, {ecart: true})), pt('T', 'regard', X + 2, Y, {etiq: 'Voisin'}, L(-.9, .3)), pt('Z', 'regard', X + 2, Y - 3, {}, null), pt('V', 'regard', X + 6, Y + 1, {etiq: 'Regard fictif'}, null)]});
    const b0 = await etiq15(p), etats = [await dessin()], ecarts = [];
    for (const id of ['M', 'O', 'S', 'Z', 'V']){ await choisir(p, id); await toucherPuce(p, 'tampon', 'fonte'); etats.push(await dessin()); }
    await choisir(p, 'P'); await saisir(p, 'etiq', 'Regard sous la terrasse'); etats.push(await dessin());
    let b1 = await etiq15(p); const dit2 = o => ['M', 'O', 'P', 'S', 'T', 'Z', 'V'].map(id => id + ' ' + o[id].txt.replace('\n', ' / ') + ' ' + court15(o[id].lab)).join(' | ');
    R.ok(pareil15(b1.M.lab, b0.M.lab) && pareil15(b1.O.lab, b0.O.lab) && b1.M.txt !== b0.M.txt && b1.O.txt !== b0.O.txt, 'c15 texte changé par la fiche, étiquette déplacée à la main ou masquée : place inchangée (' + dit2(b1) + ')');
    R.ok(b1.P.txt === 'Regard sous la terrasse' && !b1.P.dessus && pareil15(b1.P.lab, b1.P.neuve) && b1.S.txt === 'Regard\ntampon fonte' && !b1.S.dessus && pareil15(b1.S.lab, b1.S.neuve) && !b1.S.lab.ecart && pareil15(b1.Z.lab, b1.Z.neuve),
      'c15 texte personnalisé changé, texte d\'une étiquette placée par « Espacer » changé, étiquette sans place enregistrée : chacune reposée (' + dit2(b1) + ')');
    R.ok(b0.V.lab === null && b1.V.txt === b0.V.txt && !!b1.V.lab && pareil15(b1.V.lab, b1.V.neuve), 'c15 étiquette personnalisée sans place enregistrée (croquis importé), tampon changé : elle en reçoit une, son texte inchangé (' + court15(b1.V.lab) + ')');
    R.ok(pareil15(b1.T.lab, b0.T.lab), 'c15 étiquette voisine au texte inchangé : immobile (' + court15(b1.T.lab) + ')');
    for (let i = 5; i >= 0; i--){ await annuler(p); if (await dessin() !== etats[i]) ecarts.push('étape ' + i + ' défaite'); }
    for (let i = 1; i <= 6; i++){ await refaire(); if (await dessin() !== etats[i]) ecarts.push('étape ' + i + ' refaite'); }
    R.ok(new Set(etats).size === 7 && !ecarts.length, 'c15 ces six gestes défaits un à un, puis refaits : le dessin de chaque étape, tel quel, sans nouvelle repose (' + (ecarts.join(', ') || 'aucun écart') + ')');
    await choisir(p, 'P');
    /* une propriété qui ne s'écrit pas dans l'étiquette personnalisée : rien ne bouge ; le type changé : la même règle, jamais une
       étiquette déplacée à la main ou masquée */
    await toucherPuce(p, 'tampon', 'beton'); const b2 = await etiq15(p);
    R.ok(pareil15(b2.P, b1.P), 'c15 propriété absente de l\'étiquette (tampon, étiquette personnalisée) : elle ne bouge pas (' + court15(b2.P.lab) + ')');
    for (const id of ['M', 'O', 'S', 'P']){ await choisir(p, id); const s = await p.$(FICHE + 'select[data-a="type"]'); await s.selectOption('boite'); await C.pause(p, 300); }
    b1 = await etiq15(p);
    R.ok(/^Boîte de branchement/.test(b1.M.txt) && pareil15(b1.M.lab, b0.M.lab) && pareil15(b1.O.lab, b0.O.lab) && /^Boîte de branchement/.test(b1.S.txt) && !b1.S.dessus && pareil15(b1.S.lab, b1.S.neuve),
      'c15 type changé (regard en boîte) : l\'étiquette posée d\'office suit son texte, celle déplacée à la main et la masquée restent (' + dit2(b1) + ')');

    R.ok(b1.P.txt === b2.P.txt && !pareil15(b1.P.lab, b2.P.lab) && pareil15(b1.P.lab, b1.P.neuve), 'c15 type changé, étiquette personnalisée : même texte, reposée à côté du nouveau symbole (' + court15(b2.P.lab) + ' > ' + court15(b1.P.lab) + ')');

    /* D2 : regard raccordé aux EU par le seul tuyau « Projet » : « Regard » à l'état des lieux, « Regard EU » sur l'avant-projet. Plan
       affiché changé, puis la fiche d'un autre objet remplie : son texte n'a changé que de plan, son étiquette ne bouge pas */
    const o4 = [pt('K', 'boite', X + 5, Y, {res: 'EU'}, L(1.5063, 0)), pt('R', 'regard', X, Y, {}, L(.6643, 0)), pt('N', 'regard', X - 6, Y, {}, L(.6643, 0))];
    await C.injecter(p, {echelle: 100, el: o4.concat([C.L('U', 'tr', ['R', 'K'], C.index(o4), {st: 'projet'})])});
    const texteDe = m => p.evaluate(m => { const V = window.VCroquis, d = JSON.parse(JSON.stringify(window.__vcEd.doc())); return V.texteEtiquette(d.el.find(e => e.id === 'R'), V.analyser(d, m)); }, m);
    const deux = [await texteDe('edl'), await texteDe('avp')], pl = [];
    for (const [m, k, v] of [['avp', 'tampon', 'fonte'], ['edl', 'dim', '40×40']]){
      await affiche15(p, m); await choisir(p, 'N'); await toucherPuce(p, k, v); const q = await etiq15(p); pl.push([await p.evaluate(() => window.__vcEd.etat.mode), court15(q.R.lab), q.N.txt.replace('\n', ' / '), court15(q.N.lab)]);
    }
    R.ok(pareil15(deux, ['Regard', 'Regard EU']) && pl[0][0] === 'avp' && pl[1][0] === 'edl' && pl.every(q => q[1] === '0.66 ; 0' && q[3] !== '0.66 ; 0'), 'c15 texte différent d\'un plan à l\'autre, plan affiché changé deux fois, chaque fois la fiche d\'un '
      + 'autre regard remplie : l\'étiquette de celui-ci suit, la première ne bouge pas (' + JSON.stringify([deux, pl]) + ')');

    /* D3 : deux regards à 0,9 m l'un de l'autre sur le tuyau d'un WC vers une boîte ; la boîte donnée aux EU dans sa fiche, leurs textes
       changent du même coup : reposés l'un après l'autre, dans l'ordre du dessin (rejoué ici ; à l'envers, les places seraient échangées) */
    const o3 = [pt('W', 'wc', X - 6, Y, {niv: 'rdc'}, L(.9133, 0)), pt('A', 'regard', X, Y, {}, L(.6643, 0)), pt('B', 'regard', X + .9, Y, {}, L(.6643, 0)), pt('K', 'boite', X + 6, Y - 1, {res: ''}, L(1.5063, 0))];
    await C.injecter(p, {echelle: 100, el: o3.concat([C.L('U', 'tr', ['W', 'A', 'B', 'K'], C.index(o3))])});
    const c0 = await etiq15(p); await choisir(p, 'K'); await toucherPuce(p, 'res', 'EU'); const c1 = await etiq15(p);
    const att = await rejoue15(p, c0, ['A', 'B', 'K']), envers = (await rejoue15(p, c0, ['K', 'B', 'A'])).reverse(), eu = [c1.A.lab, c1.B.lab, c1.K.lab], dit3 = l => l.map(court15).join(' et ');
    R.ok(c0.A.txt === 'Regard' && c1.A.txt === 'Regard EU' && c1.B.txt === 'Regard EU' && pareil15(eu, att) && !pareil15(att, envers), 'c15 deux regards voisins dont le texte change du même geste (réseau de la boîte) : reposés l\'un '
      + 'après l\'autre, dans l\'ordre du dessin (' + dit3(eu) + ' ; attendu ' + dit3(att) + ' ; à l\'envers ' + dit3(envers) + ')');

    /* « Séparer » garde les places qu'il donnait : le membre, puis le porteur, une seule fois (cinq appareils réunis ; le lavabo séparé serait
       ailleurs si le changement de texte les reposait encore) */
    const gr = (id, t, x, y, l) => pt(id, t, X + x, Y + y, {niv: 'rdc', etiqAvec: 'Do'}, l);
    await C.injecter(p, {echelle: 100, el: [gr('Ll', 'lavelinge', .6, 2.5, L(.9195, 0)), gr('Wc', 'wc', 0, .1, null), gr('La', 'lavabo', 2.8, .8, L(.6843, 0)), pt('Do', 'douche', X + 4.6, Y + .4, {niv: 'rdc'}, L(1.4487, 0)), gr('Ba', 'baignoire', 1.7, 2.1, L(.8607, 0))]});
    const g0 = await etiq15(p); await choisir(p, 'La'); await (await p.$(FICHE + 'button[data-a="etiqSeparer"]')).click(); await C.pause(p, 300);
    const g1 = await etiq15(p), lu = [g1.La.lab, g1.Do.lab], une = await rejoue15(p, g0, ['La', 'Do']), encore = await rejoue15(p, g0, ['La', 'Do', 'La', 'Do']);
    R.ok(!g0.La && g1.La.txt === 'Lavabo (RDC)' && pareil15(lu, une) && !pareil15(une, encore.slice(2)), 'c15 « Séparer » : le membre, puis le porteur, reposés une seule fois (' + dit3(lu) + ' ; attendu ' + dit3(une) + ' ; reposés encore '
      + dit3(encore.slice(2)) + ')');

    /* T4 : croquis ancien, rempli après la pose (places d'avant m243) : enregistré, rouvert, plan affiché changé, fermé : rien n'a bougé */
    const vieux = [pt('A1', 'regard', X - 3, Y - 2, {tampon: 'fonte', dim: '40×40', prof: '0,80'}, L(.6643, 0)), pt('A2', 'wc', X - 3, Y + 3, {niv: 'etage', etage: '1'}, L(1.1547, 0)), pt('A3', 'descente', X + 3, Y + 3, {cote: 'arriere'}, L(.9133, 0))];
    await C.injecter(p, {echelle: 0, el: vieux}); await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); });
    await C.fermerCroquis(p);
    const enBase = () => p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); return JSON.stringify(await T.DB.get('plans', T.S.visites[0].id)); });
    const j0 = await enBase(); await C.ouvrirCroquis(p, {dejaCommence: true});
    const o0 = await etiq15(p); await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 300);
    let modes = 0; for (const m of ['avp', 'edl']){ const b = await p.$('.vc button[data-a="mode"][data-v="' + m + '"]'); if (b){ await b.click(); modes++; await C.pause(p, 300); } }
    await p.evaluate(() => { window.__vcEd.fermerNiveau(); window.__vcEd.synchroniser(); }); await C.pause(p, 200);
    const o1 = await etiq15(p), h1 = await nUndo(p); await C.fermerCroquis(p); const j1 = await enBase();
    R.ok(modes === 2 && o0.A1.dessus && pareil15(o0, o1) && h1 === 0 && j0 === j1, 'c15 croquis ancien, rempli après la pose : ouvert, plan affiché changé deux fois, anomalies du dossier relues, fermé : identique à l\'octet dans la base, rev compris ('
      + JSON.stringify({modes, places: ['A1', 'A2', 'A3'].map(id => court15(o1[id] && o1[id].lab)), pas: h1, base: j0 === j1}) + ')');
    await p.reload(); await p.waitForSelector('[data-act="vc-ouvrir"]'); await C.pause(p, 300); await C.ouvrirCroquis(p, {dejaCommence: true}); await choisir(p, 'A2'); await toucherPuce(p, 'niv', 'etage:2'); const o2 = await etiq15(p);
    R.ok(o2.A2.txt === 'WC (2e étage)' && !o2.A2.dessus && pareil15(o2.A2.lab, o2.A2.neuve) && pareil15(o2.A1.lab, o0.A1.lab) && pareil15(o2.A3.lab, o0.A3.lab), 'c15 page rechargée, ce croquis rouvert, niveau du WC changé : son étiquette seule est reposée, les autres attendent leur propre '
      + 'changement de texte (' + ['A1', 'A2', 'A3'].map(id => o2[id].txt.replace('\n', ' / ') + ' ' + court15(o2[id].lab)).join(' | ') + ')');

    /* tuyau coupé dont la partie d'origine R est « À supprimer » : sur l'avant-projet, l'autre partie N s'écrit à la place de l'étiquette de R
       (m188, S29), que l'analyse garde. Diamètre changé : l'écran prend aussitôt la place neuve, celle qu'il montre une fois relu */
    const o5 = [pt('W', 'wc', X - 6, Y, {}, null), Object.assign(C.P('Q', 'jonction', X, Y, {}), {auto: true, coupe: ['R', 'N']}), pt('K', 'boite', X + 6, Y, {res: 'EU'}, L(1.5063, 0))], i5 = C.index(o5);
    await C.injecter(p, {echelle: 100, mode: 'avp', el: o5.concat([Object.assign(C.L('R', 'tr', ['W', 'Q'], i5, {res: 'EU', diam: '100', st: 'supprimer'}), {lab: L(0, 1.2)}),
      Object.assign(C.L('N', 'tr', ['Q', 'K'], i5, {res: 'EU', diam: '100'}), {coupeDe: 'R', lab: {off: true}})])});
    await p.evaluate(([x, y]) => { const S = window.__vcEd.etat; S.vue.cx = x; S.vue.cy = y; S.vue.s = 60; }, [X, Y]); await choisir(p, 'N');
    const ecran = () => p.evaluate(() => { window.__vcEd.redessiner(); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(window.__vcEd.etat.zones.filter(z => z.type === 'etiq' && /^[NR]$/.test(z.id)).map(z => [z.id].concat(z.b.map(Math.round))))))); });
    const z0 = await ecran(); await toucherPuce(p, 'diam', '125'); const z1 = await ecran(); await p.evaluate(() => window.__vcEd.synchroniser()); const z2 = await ecran();
    R.ok([z0, z1, z2].every(z => z.map(q => q[0]).join() === 'R,N') && [0, 1].every(i => Math.abs(z1[i][2] - z0[i][2]) > 20) && pareil15(z1, z2), 'c15 tuyau coupé, la partie d\'origine « À supprimer », diamètre changé sur l\'avant-projet : ses deux étiquettes '
      + 'sont à leur nouvelle place à l\'écran dès le geste (' + JSON.stringify([z0, z1, z2]) + ')');

    /* avant-projet affiché, travail sur le projet : l'état des lieux, places enregistrées et plan imprimé, reste tel quel. Le texte de l'écran
       change (« À supprimer : Regard », « … à supprimer », « Regard unitaire » sans son tuyau aval), pas celui que l'état des lieux imprime */
    const px = {diam: '100', mat: 'PVC'}, o6 = [C.P('W1', 'wc', X + 3, Y + 4, {niv: 'rdc'}), C.P('D', 'descente', X + 6, Y + 4, {cote: 'avant'}), C.P('R', 'regard', X + 3, Y, {}), C.P('B', 'boite', X + 3, Y - 4, {res: 'UN'}),
      C.P('G', 'regard', X + 8, Y, {}), C.P('W2', 'wc', X - 8, Y + 3, {niv: 'rdc'}), C.P('K', 'boite', X - 1, Y - 3, {res: 'EU'})], i6 = C.index(o6), T6 = C.L('T', 'tr', ['W2', 'K'], i6, Object.assign({res: 'EU', long: '13'}, px));
    T6.v.splice(1, 0, {x: X - 1, y: Y + 3, a: null});
    await C.injecter(p, {echelle: 100, mode: 'edl', el: o6.concat([C.L('L1', 'tr', ['W1', 'R'], i6, px), C.L('L2', 'tr', ['D', 'R'], i6, px), C.L('L3', 'tr', ['R', 'B'], i6, px), T6])});
    await office15(p); await affiche15(p, 'avp');
    const retirer = async id => { await choisir(p, id); await toucherPuce(p, 'st', 'supprimer'); }, bouton15 = async s => { await (await p.$('.vc ' + s)).click(); await C.pause(p, 400); };
    const couper15 = async () => { await C.regler(p, X - 4, Y + 1, 60); await choisir(p, 'T'); await bouton15('.vc-pcorps .vc-fact [data-a="couper"]'); await C.toucherCv(p, await C.ecranCv(p, X - 3, Y + 3), 650); await bouton15('.vc-aide [data-a="couperCote"][data-c="1"]'); };
    let e0 = await etiq15(p); const ids6 = Object.keys(e0), vu6 = z => z ? [z.txt, z.lab, z.xy, z.dessus] : null;
    for (const [nom, geste, id, vu] of [['le tuyau en aval d\'un regard unitaire « À supprimer »', () => retirer('L3'), 'L3', 'unitaire Ø100 PVC à supprimer'], ['un regard « À supprimer »', () => retirer('G'), 'G', 'À supprimer : Regard'],
      ['un tuyau coudé coupé, « À supprimer » du côté du WC', couper15, 'T', 'EU Ø100 PVC L 8 m']]){
      await geste(); const e1 = await etiq15(p), S1 = await p.evaluate(id => { const S = window.__vcEd.etat; return [S.mode, window.VCroquis.texteEtiquette(S.doc.el.find(e => e.id === id), S.an)]; }, id);
      const b = ids6.filter(id => !pareil15(vu6(e1[id]), vu6(e0[id]))).map(id => (e1[id] || e0[id]).txt.replace('\n', ' / ') + ' ' + court15(e0[id].lab) + ' > ' + (e1[id] ? court15(e1[id].lab) + (e1[id].dessus ? ' SUR SON SYMBOLE' : '') : 'absente'));
      R.ok(ids6.length === 11 && !Object.values(e0).some(z => z.dessus) && S1[0] === 'avp' && S1[1] === vu && !b.length, 'c15 avant-projet affiché, ' + nom + ' : aucune étiquette de l\'état des lieux n\'a bougé, ni sa place ni son impression (' + (b.join(' | ') || 'aucune sur ' + ids6.length) + ' ; à l\'écran ' + JSON.stringify(S1[1]) + ')');
      e0 = e1;
    }

    /* état des lieux affiché : un regard et une boîte passés « Projet », sur un tuyau « Projet » : seul l'avant-projet imprime leur étiquette,
       avec le réseau, que l'écran ne dit pas encore ; elle est posée pour ce texte */
    const o7 = [pt('P', 'regard', X - 3, Y, {}, L(.6643, 0)), pt('K', 'boite', X + 3, Y, {res: 'EU'}, L(1.6839, 0))];
    await C.injecter(p, {echelle: 100, mode: 'edl', el: o7.concat([C.L('U', 'tr', ['P', 'K'], C.index(o7), {st: 'projet'})])});
    for (const id of ['P', 'K']){ await choisir(p, id); await toucherPuce(p, 'st', 'projet'); }
    const e7 = await etiq15(p, 'avp'), s7 = await p.evaluate(() => { const S = window.__vcEd.etat; return [S.mode].concat(['P', 'K'].map(id => window.VCroquis.texteEtiquette(S.doc.el.find(e => e.id === id), S.an))); });
    await choisir(p, 'K'); await toucherPuce(p, 'res', 'UN'); const f7 = await etiq15(p, 'avp'), v7 = [e7.P, e7.K, f7.P, f7.K];
    R.ok(pareil15(s7, ['edl', 'Projet : Regard', 'Projet : Boîte de branchement']) && pareil15(v7.map(z => z.txt), ['Projet : Regard EU', 'Projet : Boîte de branchement EU', 'Projet : Regard unitaire', 'Projet : Boîte de branchement unitaire']) && v7.every(z => !z.dessus && pareil15(z.lab, z.neuve)),
      'c15 état des lieux affiché, un regard et une boîte passés « Projet », puis la boîte unitaire : sur l\'avant-projet, aucune étiquette sur son symbole, chacune à la place d\'une pose neuve de son texte (' + v7.map(z => z.txt + ' ' + court15(z.lab) + (z.dessus ? ' SUR SON SYMBOLE' : '')).join(' | ') + ')');

    /* étiquette placée par « Espacer » : un détail corrigé, texte de même taille, elle garde sa place ; plus long ou d'une ligne de plus, elle
       est reposée d'office (T2) */
    const o8 = [pt('K', 'boite', X + 3, Y, {res: 'EU'}, L(1.6839, 0)), pt('W1', 'wc', X + 3, Y + 1, {niv: 'rdc'}, L(.8019, 0)), pt('W2', 'wc', X + 2, Y, {niv: 'rdc'}, L(.7269, -.3741)), pt('Z', 'boite', X - 5, Y, {res: 'EU'}, L(0, -.8, {ecart: true}))], i8 = C.index(o8);
    await C.injecter(p, {echelle: 100, mode: 'edl', el: o8.concat([Object.assign(C.L('L1', 'tr', ['W1', 'K'], i8, px), {lab: L(.8183, 0)}), Object.assign(C.L('L2', 'tr', ['W2', 'K'], i8, px), {lab: L(-.4, .5491, {ecart: true})})])});
    const n8 = [await chev15(p)], e8 = [await etiq15(p)]; await choisir(p, 'L2'); await toucherPuce(p, 'diam', '125'); n8.push(await chev15(p)); e8.push(await etiq15(p));
    R.ok(e8[0].L2.txt === 'EU Ø100 PVC' && e8[1].L2.txt === 'EU Ø125 PVC' && pareil15(e8[1].L2.lab, e8[0].L2.lab) && pareil15(n8, [0, 0]), 'c15 étiquette placée par « Espacer », diamètre corrigé (texte de même taille) : elle garde sa place, toujours aucun '
      + 'chevauchement (' + court15(e8[0].L2.lab) + ' > ' + court15(e8[1].L2.lab) + ' ; ' + n8.join(' > ') + ')');
    await saisir(p, 'long', '8'); await choisir(p, 'Z'); await toucherPuce(p, 'tampon', 'fonte'); const e9 = await etiq15(p);
    R.ok(e9.L2.txt === 'EU Ø125 PVC L 8 m' && e9.Z.txt === 'Boîte de branchement EU\ntampon fonte' && [e9.L2, e9.Z].every(z => !z.lab.ecart && pareil15(z.lab, z.neuve)), 'c15 les mêmes, texte plus long ou d\'une ligne de plus : reposées d\'office ('
      + ['L2', 'Z'].map(id => e9[id].txt.replace('\n', ' / ') + ' ' + court15(e9[id].lab)).join(' | ') + ')');
    erreurs(A, 'c15');
  } finally { await A.fermer(); }
}

(async () => {
  for (const f of [niveaux, laveMains, autresAppareils, etiquetteCommune, etiquetteReunie, ordreEtiquette, voisinsChoisis, cadrageReunir, cadrageReunirPortrait, etiquettesSuivent]){
    try { await f(); } catch (e){ R.ok(false, f.name + ' : exception ' + (e && e.message || e)); }
  }
  R.fin();
})();
