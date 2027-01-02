// Croquis et dossier dans l'application (Chromium, données fictives) : la nature choisie à la main reste celle du technicien quand une
// anomalie écartée revient, puis quand le dessin change. Tampon béton d'un regard (NC en EU, réserve en EP) :
// 1 : regard relié au collecteur EP (réserve), « Non-conformité » cochée, anomalie écartée, regard délié pendant le retrait, retenue de
//     nouveau, puis regard relié de nouveau : la NC reste, constat proposé « Non conformes » ;
// 2 : l'inverse : regard non relié (NC), réserve choisie, écartée, regard relié au collecteur EP, retenue, regard délié : la réserve reste.
// 3 : « Reprendre du croquis » : un lavabo seul compte sur la ligne « Évier » (il se confond avec l'évier), sans ligne « Autres » ni salle de bain.
// 4 à 6 : dossier commencé en v1.6.2, ouvert en v1.6.3 (échouent sur 48f611c) : la ligne Salle de bain que l'ancien croquis avait remplie suit le
//     croquis dès l'ouverture du constat ; une anomalie restée intacte que le dessin met à jour est rappelée, puis reportée à la réouverture du
//     croquis ; un constat signé reste tel quel, sans écart rappelé.
// 7 : évier relié directement et lavabo par une fosse (ligne « Évier » ×2, non conforme sur le croquis), raccordement de l'évier coché : l'écart
//     « non conforme sur le croquis de terrain, conforme au constat » est rappelé (échoue sur b0ef508) ; 8 : témoin, deux éviers conformes, aucun écart.
// 9 à 12 : ligne « Autres » saisie à la main et lavabo dessiné : « Lavabos » et « Lavabo de la salle d'eau » sont rappelés comme un double compte
//     possible (échouent sur be1d749), comme « Lavabo » (témoin) ; « Chaudière (purge, condensat) » ne l'est pas (témoin). Depuis m147, le
//     rappel dit « … figure aussi au constat, sur sa propre ligne » (9 à 11 et 66, 67 échouent sur daf662b : « … en « Autres » »).
// 13 à 17 : anomalie saisie à la main, hors croquis, dont le texte contient « lavabo » : ligne « Évier » (avant : « Salle de bain » ; décision
//     du 7 novembre 2026 ; échouent sur 22df7f2) ; une douche reste en salle de bain (témoin) ; sans ligne « Évier » comptée ni pièce
//     nommée, aucune ligne (17). Une pièce nommée avec le lavabo le situe, elle ne lie pas sa ligne, quand la ligne « Évier » est comptée :
//     voir 30 à 40, 47 et 48 (m115) ; sans elle, il reste sur la ligne de sa pièce, comme l'évier (37, 40, 119 à 131 ; réponse du 18 nov. 2026).
// 18 à 24 (m97, décision du 7 novembre 2026) : plan PDF de l'état des lieux : « Conclusion du constat : … » quand le technicien l'a choisie dans
//     le constat (plan du dossier, plan de l'export, bouton PDF du croquis ; constat signé : celle qu'il a signée), sinon « Conclusion proposée : … »
//     d'après le dessin, comme avant (témoins : aucune conclusion choisie, choix retiré, visite non effectuée) ; 19 à 21 et 24 échouent sur 0a317cc.
// 25 et 26 (m111, décision D11) : Réglages de l'application, « Aides au dessin » : la case « Aides activées » dit ce qu'elle coupe (tracé libre,
//     sans redressement ni accroche au bâti) et que les tuyaux se raccordent toujours aux objets et aux autres tuyaux ; la note nomme le bouton
//     aimant et la palette d'accrochage du croquis ; échouent sur e6618ef.
// 27 à 29 (m112, puis m113) : nouveaux accrochages (« Milieu d'un côté », « Perpendiculaire », « Limites de parcelle », puis « Prolongement
//     d'un côté » et « Intersection ») dans les mêmes Réglages : cases décochées avec d'anciens réglages (sans leurs clés), cochées seulement
//     si la clé vaut true (null : décochée) ; un clic garde les clés connues ; échouent sur e9e8b5d ; 27 et 28 échouent aussi sur 4691c1a
//     (cases « Prolongement d'un côté » et « Intersection » absentes).
// 30 à 40, 47 et 48 (m115, L1) : anomalie saisie à la main qui nomme un lavabo et sa pièce, dans le texte ou la localisation (« Salle de bain »,
//     « 1er étage, salle de bains », « Lavabo de la salle de bain », « Cuisine ») : ligne « Évier » seule, la pièce situe le lavabo ; au constat
//     de l'écran, seule la ligne « Évier » est non conforme (39) ; 30 à 33 et 39 échouent sur 52f0b00 ; témoins : une douche ou un
//     lave-vaisselle nommés avec le lavabo lient aussi leur ligne (34, 38) ; sans lavabo, rien ne change (35 ; 47 et 48 : la salle de bain
//     nommée seule, dans le texte ou la localisation, lie sa ligne, comme en v1.5.1). Depuis m148, 36 (évier, localisation « Cuisine ») n'est
//     plus un témoin : ligne « Évier » seule, comme pour le lavabo, quand la ligne « Évier » est comptée (voir 103 à 118). Sans évier compté,
//     m115 ne rangeait le lavabo sur aucune ligne, et l'éditeur de l'anomalie affichait « Automatique, aucune trouvée » (37, 40) ; depuis la
//     réponse du 18 nov. 2026 (« évier ou lavabo, c'est pareil »), il reste sur la ligne de sa pièce, comme l'évier : « Salle de bain » (37),
//     « Automatique : Salle de bain (douche ou baignoire et lavabo) » (40) ; 37 et 40 échouent sur 7f750a8 (voir 119 à 131).
// 41 à 46 (m115, L2) : constat signé (geste « c-lock ») sans conclusion choisie, puis une descente reliée à la boîte EU après la signature :
//     le plan PDF (plan du dossier, bouton du croquis, plan de l'export) imprime « Conclusion du constat : Conformes », celle que le constat
//     atteste ; 41 à 44 échouent sur 52f0b00 (« Conclusion proposée : … ») ; témoins : visite figée non effectuée (45), constat non signé (46).
// 49 à 58 (m119, consigne du 13 nov. 2026 : une anomalie à arbitrer n'est jamais comptée conforme) : WC relié sans boîte au collecteur EU
//     (à arbitrer d'office) et descente non visitable mise « À arbitrer » : conclusion proposée vide, rappels « Conclusion non précisée » et
//     « à arbitrer » (49) ; la ligne de la descente garde son raccordement sans être « oui », même ressaisi (50) ; « Oui » choisi pour la ligne
//     puis « Conformes » pour la conclusion : un rappel chacun (51) ; croquis désactivé : par la lecture de l'arbitrage gardée avec le dossier,
//     conclusion proposée vide, descente ni « oui » ni « non », rappel (52 ; m216, Q24 a ; avant m216 : « Conformes », comme en v1.5.1) ; constat
//     signé avant, sans arbitrage ni lecture gardée : conclusion et signature intactes, pas « Le dossier a changé » (53, garde) ; signé pendant l'arbitrage :
//     conclusion attestée vide, rien de « changé », même sans le résumé du croquis (54) ; puis les deux anomalies écartées : le plan du dossier
//     dit « Conclusion proposée : Conformes » (55) ; l'arbitrage tranché après la signature : « Le dossier a changé depuis la signature
//     (anomalies à arbitrer) », au dossier, au constat et à l'envoi, constat signé intact, et rien tant que le résumé du croquis n'est pas
//     prêt (56) ; WC vers une fosse septique peut-être traversée : sa ligne n'est ni « oui » ni « non », même ressaisie, et « Oui » choisi
//     donne le rappel (57) ; la fosse écartée : « oui » d'office (58, témoin). 49, 50, 51 et 54 à 57 échouent sur e728d76 ; 56 et 57
//     échouent aussi sur la première version de m119.
// 59 et 60 (m120, décision du 13 nov. 2026 : un rejet EP dans un puits est une non-conformité) : descente avant reliée à un puits :
//     l'anomalie créée au dossier va sur la ligne « Gouttière(s) avant », « non », case gestEP cochée, préconisation « Suppression du rejet
//     dans le puits ; … » (59) ; réserve choisie au dossier : la ligne devient « oui », « Conformes avec réserves », sans rappel « non
//     conforme sur le croquis » (60). Échouent sur 7df0996 (type « puits » absent : aucune anomalie, ligne sans raccordement). Depuis
//     m150 (décision D18), la ligne est en PUITS (colonne « Puits ») : 59 et 60 échouent sur 3035f1d (MILIEU).
// 61 et 62 (m125, décisions D6 et D7) : descente avant reliée à une autre destination, un étang aux EP non conformes, à la case MILIEU du
//     constat (objet écrit dans le croquis, comme le pose l'outil de m127) : l'anomalie ep-exu créée au dossier va sur la ligne « Gouttière(s)
//     avant », « non », case gestEP cochée, préconisation « Suppression du rejet dans l'étang ; … » (61) ; réserve choisie au dossier : la
//     ligne devient « oui », « Conformes avec réserves », sans rappel « non conforme sur le croquis » (62). Échouent sur ebd5589 (type
//     « exutoire » absent : aucune anomalie, ligne sans raccordement).
// 61, 63 à 65 (relecture de m125) : le panneau Constat de l'éditeur ne promet « oui » pour une réserve que si la ligne a un code du
//     formulaire (milieu naturel, gargouille) : étang à la case MILIEU, la phrase le promet (61, et 62 le vérifie) ; étang à la case
//     « autre » (la case par défaut d'une autre destination), EP non conformes puis réserve choisie au dossier (63), ou EP en réserve dans
//     sa fiche (64) : ligne sans raccordement ni conformité, la phrase dit « à cocher à la main », sans promettre « oui » ; deux descentes
//     avant vers un puits et un puisard (ligne sans code), une descente arrière vers le puits (ligne PUITS depuis m150, MILIEU avant) : la
//     phrase prudente seule ; réserves choisies au dossier : ligne avant vide, ligne arrière « oui » (65). 63 à 65 échouent sur la première
//     version de m125 (la phrase promet « oui ») ; 65 sur 3035f1d (ligne arrière MILIEU).
// 66 à 68 (m131, décision D4) : WC à lave-mains intégré relié à une boîte EU : ligne « WC » ×1, aucun évier ; une ligne
//     « Lave-mains » saisie à la main est rappelée comme un double compte possible (66, échoue sur 824fabf), « Lavabo du WC » aussi,
//     comme avant (67) ; « Lavabo » ne l'est pas (68, témoin).
// 69 à 74 (m132, décisions D4 et D8) : autres appareils. Chaudière et attente dessinées, une ligne « Chaudière et attente » saisie
//     à la main : l'attente la prend (première ligne du croquis dans l'ordre de son identifiant), une ligne « Chaudière (purge, condensat) »
//     est créée, quel que soit l'ordre du dessin ; la chaudière mise « à arbitrer » marque sa ligne à elle, pas la ligne saisie (69, 70 ;
//     échouent sur 9ad0840 : la ligne saisie est liée aux deux, aucune n'est créée, et c'est elle que l'arbitrage marque) ;
//     « Bidet » et « Bidet suspendu » : deux lignes (71) ; dossier laissé par la v1.7.0, simulé (ligne « Bidet » absente, WC 1, urinoir
//     de la ligne « WC ») : WC 2 à l'ouverture du constat, l'écart rappelle le bidet, « Reprendre du croquis » remet sa ligne (72) ;
//     sauvegarde restaurée : les champs des autres appareils (nom vide, abréviation « ABCD », nom de 300 caractères, nom blanc) gardés tels
//     quels, lus « Autre appareil », 40 caractères, « Autre ouvrage EP », « Bi » (73) ; PDF du constat à dix lignes « Autres » (vingt lignes) :
//     chaque libellé tient dans sa case, sans chevauchement (74). 71 à 74 échouent sur 9ad0840 (type inconnu : aucune ligne). Depuis m147,
//     74 attend les noms seuls, sans « Autres : » (échoue sur daf662b).
// 75 et 76 (relecture de m132 ; consigne du 13 nov. 2026) : chaudière et attente dessinées, anomalie saisie dans le croquis sur la chaudière
//     et laissée « à arbitrer », ligne « Chaudière et attente » ×2 saisie à la main dans un constat jamais repris du croquis :
//     l'attente prend la ligne, la chaudière n'en a pas ; la ligne saisie reste marquée à arbitrer, ni « oui » ni « non », sans croix sous
//     « Oui » au PDF du constat, et un constat signé avant m132 pendant cet arbitrage ne se dit pas changé depuis ; dans les deux ordres du
//     dessin. Passent sur 9ad0840 ; échouent sur la première version de m132 (« oui » d'office, croix sous « Oui », « anomalies à arbitrer »).
//     Depuis m147, la rangée du PDF est lue sous son seul libellé, « Chaudière et attente » (échouent sur daf662b : rangée introuvable).
// 77 à 80 (m133 ; M2 de la relecture de m132) : « Bidet » et « Bidet suspendu » reliés à la boîte EU, non-conformité saisie dans le
//     croquis sur le bidet suspendu. Constat repris du croquis : l'anomalie est rangée sur la ligne « Bidet suspendu »
//     (installation et valeur notée du croquis), rien « à reporter », aucun rappel ; cette ligne « non », avec l'anomalie, la ligne
//     « Bidet » « oui », conclusion « Non conformes » ; au PDF du constat, croix sous « Non » pour « Bidet suspendu », sous « Oui »
//     pour « Bidet » (77 ; libellés sans « Autres : » depuis m147, échoue sur daf662b) ; garde : constat signé, l'anomalie remise sans
//     ligne n'est pas rangée (77) ; croquis rouvert puis
//     refermé : l'anomalie reste sur sa ligne, rien « à reporter » (78) ; constat jamais repris, sans ligne « Autres » : rappel « Bidet
//     suspendu : une anomalie du croquis de terrain n'est rangée sur aucune ligne du constat ; … », aucun pour le bidet (79) ; puis
//     « Reprendre du croquis » : lignes créées, l'anomalie rangée, plus de rappel (80). 77 à 80 échouent sur 53fe487 (l'anomalie n'est
//     rangée sur aucune ligne : les deux lignes « oui », croix sous « Oui » pour les deux, aucun rappel) ; la garde de 77 y passe.
// 81 et 82 (relecture de m133, M3) : même constat jamais repris, mais le technicien a mis l'anomalie sur « Aucune » : aucun rappel ne
//     promet que « Reprendre du croquis » l'y range (81) ; après la reprise, lignes créées, l'anomalie reste sur « Aucune » (82, garde).
//     81 échoue avant la relecture de m133 (rappel « … n'est rangée sur aucune ligne du constat ; … l'y range »).
// 83 à 87 (m137, réponse du 16 nov. 2026 à E2, décision D1) : la feuille « Autre installation EU » du constat ne propose plus « Lavabo »,
//     croquis désactivé dans les Réglages (83), puis activé, un lavabo dessiné (86) ; les sept autres puces restent, dans l'ordre ; 83 et 86
//     échouent sur 2f2a638. Témoins : « Douche » proposée, la feuille EP inchangée (84) ; « Lavabo » tapé à la main ajoute sa ligne
//     « Autres » (85) ; croquis activé, « Douche » proposée et la ligne « Lavabo » saisie reste (87).
// 88 à 94 (m143, réponse rangement-autres-par-texte du 16 nov. 2026, choix b ; décision D9 de `.claude/conception-v172.md`) : une chaudière
//     reliée à un puisard et deux points « Drain » reliés à la boîte EU, anomalies du croquis retenues ; elles vont sur la ligne liée à la
//     ligne « Autres » de leur objet, comme celles d'un autre appareil depuis m133. Constat repris, puis « Chaudière fioul » tapée :
//     l'anomalie de la chaudière sur « Chaudière (purge, condensat) » (installation et valeur notée), aucune sur « Chaudière fioul » ;
//     celles des deux drains sur la ligne « Drain » (88) ; croquis rouvert puis refermé : rien « à reporter », aucun rappel ; garde :
//     constat signé, l'anomalie remise sans ligne n'est rangée ni par la reprise ni par le suivi (89) ; localisation « Chaufferie,
//     chaudière fioul » : sur la ligne de sa chaudière (90 ; avant : sur aucune ligne, le texte ressemble aux deux) ; constat jamais
//     repris, « Chaudière fioul » tapée seule : au suivi, avant toute reprise, l'anomalie de la chaudière va sur elle (installation et
//     valeur notée ; avant : sur aucune ligne), une anomalie saisie au dossier « Chaudière fioul : … » y est rangée par son texte ;
//     « Reprendre du croquis » les y laisse, sans créer de ligne « Chaudière (purge, condensat) » (91) ; sans ligne « Drain » : rappel
//     « Drain : 2 anomalies du croquis de terrain ne sont rangées sur aucune ligne du constat ; … », puis « Reprendre du croquis » crée
//     la ligne et les y range (92) ; garde : lignes choisies par le technicien (« Chaudière fioul », « Aucune ») gardées après le suivi
//     et la reprise (93) ; témoin du livrable : comme 91, sans l'anomalie saisie au dossier : au suivi, « Chaudière fioul » passe de
//     « oui » à « non » au constat, croix sous « Non » au PDF du constat (94). 88, 90 à 92 et 94 échouent sur f71a6e7 (installations
//     vides ; 90 et 91 : sur aucune ligne ; 92 : aucun rappel ; 94 : « oui », croix sous « Oui ») ; 89 et 93 y passent. Depuis m147,
//     la rangée de 94 est lue sous son seul libellé, « Chaudière fioul » (échoue sur daf662b : rangée introuvable).
// 95 à 102 (m147 ; décisions D13 à D15, réponses S1 d et S2 b de `.claude/conception-v172.md`) : tableau des installations du PDF du
//     constat, rangée par rangée (libellé, hauteur, taille du texte). Présentation de la v1.7.2 : ni « Autres : » devant une ligne
//     ajoutée, ni ligne laissée vide ; hauteurs du formulaire par ligne (Évier 18 pt, Salle de bain et Cuisine 21,5, les autres et les
//     lignes ajoutées 17,5), mises à l'échelle des 218,5 pt du tableau ; texte en 9,5 pt, 8 pt au-delà de 14 rangées imprimées. Constat
//     non signé, croquis activé, sans ligne ajoutée : dix rangées (95) ; « Bidet », « Chaudière (purge, condensat) » et « Drain » repris
//     du croquis, « Fontaine » tapée : quatorze rangées sous leur seul libellé (96) ; croquis désactivé, « Autres : Fontaine » tapée :
//     gardée telle quelle, aucune ligne vide, puis croquis réactivé sans croquis commencé, puis croquis absent (module du croquis retiré
//     le temps de l'impression) : la même (97) ; constat signé sans marque (signé en v1.7.1, simulé) : la présentation de la v1.7.1,
//     « Autres : Bidet », la ligne vide « Autres : » en EP, hauteurs du formulaire (98, témoin) ; constat signé sans gel (v1.3.0), gelé
//     sans marque à l'ouverture du croquis : la présentation de la v1.7.1, avant et après le gel (99, garde) ; signé par le geste de
//     signature (marque 2), puis croquis désactivé : la présentation de la v1.7.2 gardée (100) ; signé sans marque, « Modifier le
//     constat signé ? » puis signé de nouveau : marque du jour, présentation de la v1.7.2 (101) ; nombre de rangées et taille du texte
//     (102) : signé sans marque, deux lignes EU ajoutées, treize rangées à parts égales en 9,5 pt (témoin) ; « Modifier », quatre lignes
//     EU ajoutées : quatorze rangées en 9,5 pt (la présentation de la v1.7.1 en aurait quinze, en 8 pt) ; cinq : quinze rangées en 8 pt ;
//     signé de nouveau sans marque : seize rangées à parts égales en 8 pt (témoin). 95 à 97, 100, 101 et 102 (quatorze et quinze
//     rangées) échouent sur daf662b (« Autres : », lignes vides, hauteurs des 12 rangées ou à parts égales ; aucune marque) ; 98, 99 et
//     les témoins de 102 y passent.
// 103 à 118 (m148 ; réponse du 16 nov. 2026 à pr12-10, décision D16 et réponse S2 b de `.claude/conception-v172.md`) : quand la ligne
//     « Évier » est comptée, l'évier comme le lavabo : la pièce nommée avec lui, dans le texte ou la localisation, le situe seulement :
//     ligne « Évier » seule (36 : « Évier : rejet au réseau EP », localisation « Cuisine » ; 103 : « Évier de la cuisine : siphon fuyard » ;
//     104 : « Évier : siphon fuyard », localisation « Salle de bain ») ; 36, 103 et 104 échouent sur 7f750a8 (lignes « Évier » et « Cuisine »,
//     ou « Évier » et « Salle de bain ») ; témoins : sans évier, rien ne change (105 : lave-vaisselle de la cuisine, ligne « Cuisine » ; 107 :
//     « Cuisine : rejet au réseau EP », de même) ; un lave-vaisselle ou une douche nommés avec l'évier lient aussi leur ligne (106, 108) ;
//     sans ligne « Évier » comptée, l'évier reste sur la ligne de sa pièce, comme sur 7f750a8 (112 à 114 ; éditeur de l'anomalie : 118).
//     Au constat, « Évier : siphon fuyard », localisation « Cuisine », Évier et Cuisine comptés : seule la ligne « Évier » est non conforme,
//     à l'écran (anomalie liée à la seule ligne « Évier ») comme au PDF du constat (croix sous « Non » pour Évier, sous « Oui » pour Cuisine),
//     croquis activé (109), puis désactivé dans les Réglages, puis absent (110 ; module du croquis retiré le temps de la lecture : constatEval
//     et PDF) ; 109 et 110 échouent sur 7f750a8 (Cuisine non conforme). Témoin : Cuisine seule comptée, la ligne « Cuisine » est non
//     conforme, avec l'anomalie liée, croquis activé, désactivé et absent (115). Constat signé par cette version (geste « c-lock », marque
//     de la v1.7.2) : gel « Évier » non et « Cuisine » oui, rien n'est dit changé (116 ; échoue sur 7f750a8 : « Cuisine » non au gel).
//     Constat signé avant la v1.7.2 (gel de la v1.7.1 simulé : sans marque, la ligne « Cuisine » non) : lignes, boutons, anomalies liées,
//     croix du PDF et conclusion « Non conformes » gardés ; le dossier n'est dit changé depuis la signature ni au constat ni sur la page du
//     dossier (111, témoin, y passe). Pour ces deux gels, une anomalie supprimée après la signature est toujours signalée (117, témoin).
// 119 à 131 (m148, réponse du 18 nov. 2026 à « Faut-il aligner les deux ? » : « évier ou lavabo, c'est pareil ») : le lavabo suit
//     l'évier ; sans ligne « Évier » comptée, il reste sur la ligne de sa pièce (37 : localisation « Salle de bain » ; 119 : localisation
//     « Cuisine » ; 120 : « Lavabo de la salle de bain » ; éditeur de l'anomalie : 40) ; 37, 40, 119 et 120 échouent sur 7f750a8 (aucune
//     ligne ; « Automatique, aucune trouvée ») ; témoins : une douche ou un lave-vaisselle nommés avec lui lient leur ligne (121, 123) ;
//     sans pièce nommée, aucune ligne, comme 17 (122). Au constat, « Lavabo : siphon fuyard », localisation « Salle de bain », Salle de
//     bain comptée sans ligne « Évier » : la ligne « Salle de bain » est non conforme, avec l'anomalie liée, à l'écran comme au PDF du
//     constat (croix sous « Non »), croquis activé (124), désactivé dans les Réglages (125), absent (126) ; 124 à 126 échouent sur 7f750a8
//     (« Salle de bain » conforme). Constat signé par cette version (geste « c-lock », marque de la v1.7.2) : gel « Salle de bain » non,
//     rien n'est dit changé (127 ; échoue sur 7f750a8 : gel « oui »). Constat signé avant la v1.7.2 (gel de la v1.7.1 simulé : sans
//     marque, « Salle de bain » oui) : la règle d'alors, ligne conforme sans anomalie liée ; rien n'est dit changé depuis la signature, ni
//     au constat ni sur la page du dossier, aucun rappel (128, témoin, y passe). Pour ces deux gels, l'anomalie supprimée après la signature
//     est toujours signalée (129, témoin). L'éditeur de l'anomalie d'un constat signé propose la ligne où le constat la range : « Automatique :
//     Salle de bain (douche ou baignoire et lavabo) » avec la marque (130 ; échoue sur 7f750a8 : « Automatique, aucune trouvée »),
//     « Automatique, aucune trouvée » pour le gel de la v1.7.1, comme en v1.7.1 (131, témoin, y passe ; échoue sans la règle de la v1.7.1
//     dans l'éditeur).
// 132 à 142 (m150, décision D18 et réponses S4 a, S2 b du 17 nov. 2026 : colonne « Puits » au constat, verte, entre « Milieu naturel » et
//     « Gargouille » ; règle « Rejet des EP dans un puits = NC » de CLAUDE.md) : ligne « Gouttière(s) avant » (EP) mise à la main sur
//     « Puits », sans anomalie, croquis activé : l'option « Puits » est dans la liste, la ligne est « non » (constatEval, bouton « Non »
//     proposé), le PDF du constat a quatre colonnes (traits à 397,4, 429,3 et 461,1 ; en-têtes en 8 pt) et la croix sous « Puits » (445,2)
//     et sous « Non » ; conformité fixée à la main sur « Oui » : gardée (« fixé »), avec le rappel « déclarée conforme alors que son
//     raccordement (puits) ne l'est pas » (132) ; croquis désactivé dans les Réglages : la même chose (133) ; croquis absent : « non » et
//     les quatre colonnes (134). Ligne venue du croquis (descente avant reliée à un puits) : anomalie ep-puits écartée dans Contrôles,
//     ligne PUITS « oui » (135) ; mise à arbitrer : pas « oui » (136) ; retenue d'office : « non » (59). Suivi d'un dossier de la v1.7.1 :
//     MILIEU posé par le croquis et non retouché devient PUITS à l'affichage du constat, sans écart (137) ; « Milieu naturel » choisi à la
//     main ou retouché reste, et l'écart le dit : « Gouttière(s) avant : raccordement « Puits » sur le croquis de terrain, « Milieu
//     naturel » au constat. » (138). WC relié à un puits : ligne PUITS « non », préconisation suppMilieu proposée (139). Constat signé par
//     cette version (marque de la v1.7.2) : quatre colonnes, croix de la fosse vers 381,4, du milieu naturel vers 413,3, de la gargouille
//     vers 477,1 (140) ; signé sans marque (gel de la v1.7.1 simulé) : les trois colonnes de la v1.7.1, traits, en-têtes et croix à leur
//     place d'alors, aucun « Puits » (141, témoin, y passe). Ligne mêlée : deux descentes avant, vers un puits et vers le milieu naturel :
//     PUITS, « non », au suivi d'un dossier de la v1.7.1 sans écart ; anomalie écartée : « oui » (142). 132 à 140 et 142 échouent sur
//     3035f1d (pas d'option ni de colonne « Puits » ; ligne MILIEU) ; 142 aussi sur la première version de m150 (raccordement vidé).
//     Dossier fictif (12 rue Fictive, Ville-Exemple).
// 143 (m157, élision manquée notée en m148 et à la relecture d'ensemble de la v1.7.2) : ligne « WC » raccordée au réseau EU
//     départemental, déclarée conforme à la main, avec une anomalie liée non conforme : le rappel avant la signature (constatIssues) dit
//     « WC : déclarée conforme alors qu'une anomalie liée est une non-conformité. » (échoue sur c5f8caf : « alors que une anomalie liée »).
//     Témoins : « Gouttière(s) avant » raccordée au réseau EU, déclarée conforme : « … alors que son raccordement (réseau eu départemental)
//     ne l'est pas. », mot pour mot ; le rappel du puits (RAP_PUITS, 132) reste tel quel.
// 144 à 153 (m175 ; M5 de la relecture de m174 ; A21 de l'aperçu) : à la fin de l'export de l'étude, « Plan coupé pour … » renvoie à
//     l'aperçu du plan pour un avant-projet qui a son échelle propre (doc.plans.avp.echelle), aux Réglages du croquis pour les autres
//     plans (avisPlansCoupes ; drapeaux renvoiApercu et renvoiReglages de vcPlansPdf). Dossier fictif, croquis sans fond, autour du
//     centre de la vue (cx, cy) : D1, WC en (cx, cy + 4), boîte EU en (cx, cy), tracé existant EU du WC à la boîte, tracé projeté EU de
//     la boîte à (cx + 30, cy) : l'état des lieux tient au 1/100, l'avant-projet y est coupé et tient en automatique (1/200) ; D2, D1 et
//     un tracé existant EU du WC à (cx - 30, cy + 4) : ses deux plans sont coupés au 1/100. Chaque cas règle les échelles dans la base,
//     puis lance l'export. 144 (témoin) : D1 au 1/100, l'avant-projet sans échelle propre : le message d'avant, mot pour mot (« … vérifiez
//     l'échelle (Réglages du croquis) et qu'aucun objet n'a été posé loin du branchement. ») ; 145 : drapeaux {coupe: true, renvoiApercu:
//     false, renvoiReglages: true} ; 146 (témoin) : D1 en automatique : export réussi, aucun « Plan coupé » ; 147 : drapeaux tous faux ;
//     148 : D1 en automatique, l'avant-projet à son échelle propre 1/100 : « … vérifiez l'échelle de l'avant-projet (aperçu du plan) … » ;
//     149 : drapeaux {true, true, false} ; 150 : D2 au 1/100, l'avant-projet à son échelle propre 1/100 : « … vérifiez l'échelle
//     (Réglages du croquis ; aperçu du plan pour l'avant-projet du dossier n) … » ; 151 : drapeaux {true, true, true} ; 152 :
//     avisPlansCoupes sur six listes (vide : '' ; avant-projets seuls ; mélange, un dossier aux deux lieux ; sept dossiers, cinq
//     numéros ; mélange de huit dossiers, cinq numéros dans chaque liste ; un dossier sans l'un ni l'autre, lu comme Réglages du
//     croquis) ; 153 : aucune erreur dans la console. Sur d64f99a, 144, 146 et 153 passent et les sept autres échouent (243/250) ;
//     après, 250/250.
// 154 à 165 (m193, réponse 3 b du 8 déc. 2026 ; M2 et M6 de la relecture de m150 ; règles de CLAUDE.md : rejet des EP dans un puits = NC,
//     une anomalie à arbitrer n'est jamais comptée conforme) : descente avant reliée à un puits par le croquis, ligne « Gouttière(s)
//     avant » en PUITS. Anomalie ep-puits mise à arbitrer dans Contrôles : croquis activé, ni « oui » ni « non », conclusion proposée
//     vide, croix sous « Puits » seule au PDF du constat (154, garde) ; croquis désactivé dans les Réglages : « non », « Non conformes »,
//     croix sous « Puits » et sous « Non » ; « Oui » fixé à la main : le rappel RAP_PUITS (155) ; absent : de même (156) ; réactivé :
//     comme 154 (157, garde) ; signé pendant l'arbitrage, croquis activé, puis désactivé, puis absent : conformité et conclusion
//     attestées vides, rien de « changé » (158, garde). Anomalie écartée : « oui », « Conformes » (159, garde) ; croquis désactivé :
//     « non », « Non conformes » [p] (160) ; signé ainsi, puis croquis réactivé, puis absent : « non » attesté, rien de « changé » (161).
//     Réserve choisie au dossier, WC relié à un autre puits, anomalie eu-puits écartée : croquis activé, descente « oui », WC « non »
//     (162, garde) ; désactivé, puis absent : descente « non » [p], WC « non » (163). 155, 156, 160, 161 et 163 échouent sur fe28db7
//     (« oui », « Conformes », croix sous « Oui ») ; 161 aussi sans la marque de la signature (c.fige.puitsSansCroquis : « changé »).
//     Reprise : deux touchers rapprochés de « Valider le constat signé » (second appel de « c-lock » avant le rendu), anomalie à
//     arbitrer : croquis activé, conformité et conclusion attestées vides, marque de l'arbitrage gardée (164) ; croquis désactivé,
//     « non » attesté, marque gardée, puis croquis réactivé (165) ; rien de « changé ». 164 et 165 échouent sur fe28db7 et sur la
//     première version de m193 (second gel : marques effacées, « changé »). Sur fe28db7, 259/266 ; première version de m193,
//     264/266 ; après, 266/266. Dossier fictif (12 rue Fictive, Ville-Exemple).
// 166 à 171 (m194, réponse 4 b du 8 déc. 2026 ; M5 de la relecture de m151) : descente avant reliée à une autre destination aux EP
//     conformes, case « Milieu naturel ». « Puits d'infiltration » : jugée d'après sa fiche, « oui », « Conformes », croix sous « Milieu
//     naturel » et sous « Oui », jamais sous « Puits » (166). Dossier non signé fait quand ce nom était jugé comme un puits (destination
//     « Puits » renommée dans le plan enregistré) : à l'ouverture, ligne sous « Milieu naturel », encore « non » tant que l'anomalie
//     « rejet dans un puits » reste au dossier, et rappelée avant la signature et à l'écran (seconde reprise : le croquis ne la retient
//     plus) ; croquis rouvert, l'anomalie retirée, « oui », « Conformes », plus de rappel (167) ; l'anomalie modifiée (localisation) :
//     rappel de l'anomalie que le croquis ne produit plus ; croquis rouvert, gardée et signalée (rappel de A1) (170). 167 et 170 échouent
//     sur la première reprise de m194 (aucun rappel) ; fonction seule : 10/12 sur elle, 8/12 sur la première version, 7/12 sur 6fa0813,
//     12/12 après. Constat signé :
//     inchangé, rien de « changé » à l'ouverture ; croquis rouvert, constat inchangé (lignes, conclusion, PDF), le dossier suivant la
//     fiche (168, garde). 166 et 167 échouent sur 6fa0813 (« rejet dans un puits », croix sous « Puits ») ; fonction seule : 4/6, après 6/6.
//     169 (première reprise de m194) : fiche « Conforme », puis « Non conforme », constat signé pendant l'arbitrage de l'anomalie
//     « rejet dans un puits » (décision de Contrôles), puis le nom « Puits filtrant » sans geste au plan : plus rien à arbitrer, constat
//     inchangé, rien de « changé » ; signé avant m194 (révision du plan non notée, simulé) : de même ; témoin, plan modifié après la
//     signature : « anomalies à arbitrer ». 169 échoue sur la première version de m194 (« anomalies à arbitrer ») et sur 6fa0813 (encore
//     à arbitrer) ; fonction seule : 8/10 sur la première version, 6/10 sur 6fa0813, 10/10 après.
//     171 (fin de m194) : comme 167, l'anomalie supprimée à la main (« Supprimer » de sa fiche) après le rappel : rappel effacé, « oui »,
//     « Conformes », sans rouvrir le croquis ; échoue sans la correction finale (le rappel restait) ; fonction seule : 13/14 sans elle, 14/14.
// 172 à 179 (m210 ; section m210 de `.claude/conception-mineurs.md`, D1 à D5, T1 à T6) : anomalie saisie à la main dont le texte ou la
//     localisation nomme la pièce autrement : « SDB » (« S.D.B. », « sdb »), « salle(s) d'eau » (apostrophe droite ou celle de l'iPad),
//     « salles de bain(s) », « cuisines ». Rangement (anomRows) : ligne de la pièce (172, T1 et T2) ; nommée avec un lavabo ou un évier,
//     la pièce le situe seulement quand la ligne « Évier » est comptée, sinon ligne de la pièce (173, T3 ; témoin : une douche nommée
//     avec lui lie sa ligne) ; témoins : « Bain », « Eau stagnante », « Salle », « Salle d'attente » seuls, anomalie EP qui nomme la
//     salle d'eau ou la salle de bain : aucune ligne (174, T5). Constat, Salle de bain comptée sans ligne « Évier », « Siphon fuyard »
//     localisé « SDB » : ligne « Salle de bain » non conforme, avec l'anomalie liée, à l'écran et au PDF du constat, croquis activé (175,
//     T1), désactivé dans les Réglages, absent (176, T6) ; éditeur de l'anomalie : « Automatique : Salle de bain (…) » (177, D2). Signé
//     par cette version : marque des mots notée (c.fige.mots : 1 ; 2 depuis m215 ; 3 depuis m223 ; 4 depuis m235 ; 5 depuis m240), gel « non », rien de « changé », même option (178, T4). Signé avant
//     m210 (simulé : marque des mots retirée, « Salle de bain » « oui ») : les mots d'avant, ligne conforme sans anomalie liée, rien de
//     « changé » (constatEval, issuesOf, écran, page du dossier), « Automatique, aucune trouvée » (179, T4, D3 ; témoin). Sur fd9ecd2,
//     172, 173 sans évier compté, 175 à 178 échouent (13/31 pour cette fonction seule) ; 174, 173 avec évier compté et 179 y passent ;
//     sans la marque des mots lue (constatEval et éditeur), 179 échoue (30/31) ; après, 31/31.
// 180 (reprise de m210, D6, T7 ; majeur 1 de la relecture) : nommée avec un WC (toilettes) ou un lave-linge (machine à laver) dont la
//     ligne est comptée, la pièce nommée par les seuls mots de m210 le situe seulement (seconde reprise : avec ceux d'avant, « salle de
//     bain » ou « cuisine », l'appareil et la pièce, comme la v1.5.1) : « Lave-linge : rejet au réseau EP » localisé « SDB » :
//     ligne « Lave-linge » seule (la première version de m210 rangeait aussi l'anomalie sur « Salle de bain ») ; « WC : rejet au réseau
//     EP » localisé « SDB » ou « Salle d'eau », « Lave-linge… » localisé « Cuisines » : ligne de l'appareil seule ; « Toilettes de la salle
//     de bain… », « Machine à laver… » localisée « Cuisine », « WC… » localisé « Salle de bain » ou « Salle de bain (SDB) » : l'appareil et
//     la pièce (v1.5.1 ; depuis m215, constat signé avec la marque 1 seulement, « WC… » localisé « SDB » y restant sur la ligne de
//     l'appareil seule). Témoins : « Douche et WC de la SDB » (wc+sdb), lave-vaisselle nommé avec un lave-linge (sa ligne) ; un lavabo ou
//     un évier nommé avec eux, sans ligne « Évier » comptée, garde la ligne de sa pièce ; WC ou lave-linge non compté : ligne de la pièce ;
//     signé sans la marque des mots, ou en v1.7.1 : rangement d'avant (wc+sdb pour « Salle de bain » en entier). Au constat (constatEval,
//     copie de la visite) : WC, Lave-linge et Salle de bain comptés, « Lave-linge : rejet au réseau EP » localisé « SDB » : « Lave-linge »
//     seule non conforme, « Salle de bain » et « WC » conformes sans anomalie liée ; signé avec la marque 1 des mots, « WC : rejet au réseau
//     EP » localisé « SDB » : liée au WC seul ; localisé « Salle de bain » : au WC et à la salle de bain, signé avec ou sans elle (D3, v1.5.1).
// 181 à 186 (m215 ; section m215 de `.claude/conception-mineurs.md`, Q21 a et Q22 a du 20 déc. 2026, D1 à D6, T1 à T5) : mots de
//     l'appareil et pièce écrite en entier, avec ou sans croquis. Rangement (anomRows, non signé) : « W.C. », « W-C », « W.-C. », « W C »,
//     « WCs », « lave-linges », « lave linges », « lavelinge », « machines à laver » : ligne de l'appareil (181, T1) ; « salle de bain »
//     ou « cuisine » écrite en entier avec un WC ou un lave-linge dont la ligne est comptée : l'appareil seul (182, T2). Témoins (183,
//     T3) : douche ou lave-vaisselle nommés avec eux (leur ligne aussi), lavabo ou évier (la ligne « Évier » en décide), appareil non
//     compté (ligne de la pièce), réseau EP, « Wagon », « w » seul, « 2000 W » : aucune ligne nouvelle ; « Machine à laver la vaisselle »
//     localisée « Cuisine » ou « … de la cuisine » : la cuisine garde sa ligne (reprise, défaut 2). Constat (constatEval, copie de la
//     visite), sept textes : non signé et marque 2 : m215 ; marque 1 : m210 ; sans marque ou v1.7.1 : rangement d'avant (184, T4, D3).
//     Constat, WC et Salle de bain comptés, « W.C. de la salle de bain » : « WC » non conforme, « Salle de bain » conforme, à l'écran et au
//     PDF du constat, croquis activé, désactivé, absent (185, T5). Éditeur, « Automatique : WC » ; signé par cette version : marque 2 (3 depuis m223) ;
//     marque 1 ou sans marque (simulées) : gel gardé, « Automatique : Salle de bain (…) » ; « Modifier » puis signer : marque 2 (3 depuis m223) (186, T4).
//     Sur 1daf6b3 : 98/129 pour pieceAutrement et motsAppareil seules (31 KO, 178 compris : marque 1 notée) ; tous les témoins y passent ;
//     sur la première version de m215, 125/129 (reprise, défaut 2 : machine à laver la vaisselle, 183 et 184) ; après, 129/129.
// 187 à 192 (m216 ; section m216 de `.claude/conception-mineurs.md`, Q24 a du 20 déc. 2026, D1 à D5, T1 à T6) : croquis désactivé ou
//     absent, la lecture de l'arbitrage gardée avec le dossier au dernier résumé du croquis (v.croqArb) compte comme ce résumé. Descente
//     avant reliée à un étang aux EP non conformes, anomalie « à arbitrer » ; résumé fait croquis activé : lecture {n : 1, gout_av} dans la
//     visite et dans la base ; croquis désactivé : ligne ni « oui » ni « non », conclusion proposée vide, croix sous « Milieu naturel »
//     seule, rappel « désactivé dans les Réglages » ; « Oui » fixé à la main : rappel de la ligne (187, T1) ; module absent : de même,
//     rappel « module non chargé » ; remis : lecture inchangée (188, T2) ; signé croquis désactivé : conformité et conclusion attestées
//     vides, c.fige.arbitrer {n : 1, gout_av} ; réactivé, puis absent : rien de « changé » (189, T5). Arbitrage tranché après la lecture
//     (Contrôles, résumé suivant) : écartée (« oui », « Conformes »), retenue (« non », « Non conformes », croix sous « Milieu naturel » et
//     sous « Non »), retenue puis mise en réserve au dossier (« oui », « Conformes avec réserves ») : lecture remplacée (n : 0), la ligne
//     suit la décision, croquis activé, absent, désactivé (190, T3). Témoins (191, T4) : rien à arbitrer, aucune lecture écrite ; dossier
//     sans lecture gardée : comme avant m216. Puits (T6) : 154 à 165. Lecture écrite après le dernier export de l'étude (dossier sans
//     lecture, constat affiché) : étude marquée « modifications non exportées », date du dossier inchangée ; lecture inchangée : étude non
//     marquée (192, reprise). Sur e0db980 : 15/23 pour arbitrage et arbitrageGarde seules (52, 187 à 190, 192 KO ; 191 y passe) ; sur la
//     première version de m216, 22/23 (192) ; après, 23/23.
// 193 à 197 (m223 ; section m223 de `.claude/conception-mineurs.md`, Q29 a du 21 déc. 2026, D1 à D5, T1 à T3 ; pieceDouble) : pièce double
//     écrite seulement dans la localisation. Rangement (anomRows, non signé ; WC, Lave-linge, Salle de bain et Cuisine comptés, « Évier »
//     non compté) : WC ou lave-linge compté nommé seulement dans la localisation (« Salle de bain - W.C. », « Salle de bain / WC »,
//     « SDB - W.C. », « Salle d'eau + WC », « Salles de bain et toilettes », « WC de la salle de bain », « Cuisine (lave-linge) »,
//     « Cuisine - machine à laver » ; « Salle de bain : rejet… » localisé « W.C. » ; reprise : « Rejet de la machine à laver » localisé
//     « la vaisselle - Salle de bain - W.C. ») : la ligne de l'appareil et celle de la pièce (193, T1). Témoins (194, T2) : appareil
//     nommé dans le texte (« WC : rejet… » localisé « Salle de bain », « W.C. de la salle de bain », « WC bouché » localisé « Salle de
//     bain - W.C. ») : l'appareil seul ; évier localisé : la ligne « Évier » en décide ; douche : sa ligne ; appareil non compté : ligne
//     de la pièce ; EP : aucune ; machine à laver la vaisselle, aussi coupée entre l'observation et la localisation (reprise : « Rejet de
//     la machine à laver » ou « Machine à laver » localisé « la vaisselle, cuisine », « la vaisselle - Cuisine ») : la cuisine garde sa
//     ligne ; aucune pièce : l'appareil seul. Constat (constatEval, copie de la visite), six textes : non signé et marque 3 : m223 ;
//     marque 2 : m215 ; marque 1 : m210 ; sans marque, v1.7.1 : avant m210 (195, T3). Écran et PDF du constat, « Rejet au réseau EP »
//     localisé « Salle de bain - W.C. », WC et Salle de bain comptés : les deux non conformes, avec l'anomalie liée, croquis activé,
//     désactivé, absent (196). Éditeur « Automatique : WC » ; signé : marque 3 (4 depuis m235, 5 depuis m240), gel des deux lignes « non » ; marque 2 simulée : règle de
//     m215 ; marque 1 puis sans marque simulées : ligne de la pièce, « Automatique : Salle de bain (…) » ; « Modifier » puis signer :
//     marque 3 (197). Sur 931c35e : 174/202 pour pieceAutrement, motsAppareil et pieceDouble seules (28 KO : 193, 195 non signé et
//     marque 3, 196, 197 signé et re-signé, 178 et 186 : marque 2 notée) ; les témoins y passent ; première version de m223, 199/202 (les
//     trois cas de la reprise : la cuisine perdait sa ligne) ; après, 202/202.
// 198 à 215 (m234 ; section m234 de `.claude/conception-mineurs.md`, D1 à D13, T1 à T18 ; ligneAjoutee, ligneAjouteeCroquis, nomGris) :
//     anomalie rangée sur la bonne ligne du constat. Principe : ce que la v1.7.7 rangeait l'est encore, une ligne ajoutée nommée en entier
//     s'y ajoute ; trois exceptions (D8 : E1, E2, E3). Ligne ajoutée à la main, WC et lave-linge comptés : « W.C. », « WC », « W-C »,
//     « W C » extérieur, « Lave-linge », « Lavelinge », « Machine(s) à laver » du garage, chaque écriture du libellé contre chaque
//     écriture du texte : la ligne ajoutée seule ; témoins : machine à laver la vaisselle, « Toilettes », « Machine du garage » (198, T1).
//     « WC à l'étage », « Bac à douche », « WC 2 », « WC n° 2 », « WC R+1 », « WC appartement A »… : de même ; témoins : « 2 WC bouchés »,
//     « WC, 2 fuites », « WC - 2 fuites », « WC + 2 lavabos », « WC R-1 », « WC appartement B », « Regard EP » ; deux lignes ajoutées
//     énumérées (« WC 2 et douche extérieure ») : les deux (199, T2). Pièce et appareil énumérés (virgule, point-virgule,
//     « / », « + », « & », tiret entre deux espaces, fin de phrase, « et », « ou », « avec », « ainsi que ») : toutes leurs lignes ;
//     témoins : la pièce qui situe l'appareil (« Salle de bain : WC fuyard », « WC (salle de bain) », « S.D.B. : W.C. fuyard », « où »,
//     « 1,50 m », « R+1 », « 1er ét. : »), évier, douche, appareil non compté, EP, installation choisie, pièce seulement localisée ; deux
//     limites acceptées (200, T3). Constat (constatEval, copie de la visite), quatre textes : non signé et marque 3 : m234 ; marque 2 :
//     m215 ; marque 1 : m210 ; sans marque, v1.7.1 : avant m210 ; éditeur « Automatique », signature (marque 3 ; 4 depuis m235, 5 depuis m240), marques 2, 1 et aucune
//     simulées, « Modifier » puis signer (201, T4). Écran et PDF du constat, croquis activé, désactivé, absent (202, T5). Double compte
//     rappelé pour « W.C. du rez-de-chaussée » et « Lavelinge du garage » (203, T6 ; pas de 204). Visite non effectuée, « Je, soussigné »
//     vide : ni le nom de la fiche contact en gris ni « sera imprimé », le PDF n'imprimant aucun nom, ni « Le nom imprimé reste… » ;
//     témoins : visite effectuée, nom tapé, constat signé (205, T7). La ligne ajoutée et les autres installations que le texte énumère
//     (« WC à l'étage et lave-linge ») ; témoins : elle seule quand le reste la situe (206, T9). Mots entre parenthèses exigés quand le
//     reste du libellé n'est que le nom d'une ligne du formulaire (« W.C. (étage) » ; 207, T10). « à » n'est pas la lettre A, « L » finale
//     peut être une unité, un numéro n'est pas lu de l'observation à la localisation, « R+1 » est un seul mot (208, T11). Libellé qui
//     énumère lui-même, « Studio : WC, douche et évier », pièce ajoutée et son appareil, libellé réparti (209, T12). Reprise (relecture
//     finale) : ce que la v1.7.7 rangeait et que la version précédente de m234 perdait ou déplaçait, attendu de la v1.7.7 (210, T13) ;
//     ellipses, « WC 1 et 2 », « WC du RDC et de l'étage », « Regard EP 2 et 3 » (211, T14) ; un cas au moins par garde de la règle, et une
//     limite acceptée (212, T15). Seconde reprise : eaux pluviales (descente, regard, puisard), endroit d'une destination ou d'un dégât,
//     plusieurs endroits (« celui du RDC », « tous les étages »), lieu dit en tête, libellés longs ; attendus de la v1.7.7 et lignes ajoutées
//     nommées (213, T16). Relecture de la règle : « WC R+1 et RDC », « WC n° 1 et n° 2 », « Avant et arrière » ; nombre qui compte ou
//     mesure (« 2 bacs », « 1,20 m »), « a débordé » ; endroit d'autre chose (« RDC, chute de l'étage », « jusqu'à l'étage ») ; ouvrage où
//     vont les eaux ou repère (« sur regard EP 2 », « avant le regard EP 2 ») (214, T17). Complément : endroit collé au nom de
//     l'installation, lettre A et verbe « a », nombre qui compte, pièce en défaut (215, T18 ; 54 des 92 rangées échouent sur b291c44).
//     Pour ces trois fonctions seules, sur aef1d2e (m229) : 271/543 ; après : 543/543.
// 216 à 225 (m235 ; section m235 de `.claude/conception-mineurs.md`, Q51 b du 23 déc. 2026, D1 à D7, T1 à T6 ; ligneAjoutee, evierEtPiece,
//     evierEtPieceErreur) : évier ou lavabo et pièce dans une même anomalie, ligne « Évier » comptée. Les deux lignes dans deux formes seulement
//     : la pièce est énumérée avec lui (« Évier et salle de bain », « Évier, salle de bain et WC »), ou dite à part avec un défaut connu et rien
//     d'autre (« Évier bouché. Salle de bain sur EP. ») (216, T1). Témoins, « Évier » seule : la pièce le situe (« de la salle de bain », «
//     Cuisine : évier bouché »), nommée seule après une virgule, dite conforme ; évier ou pièce non comptés, installation choisie, EP : comme
//     avant (217, T2). Localisation (218, T3) ; pièce ajoutée à la main (219, T4). Constat (constatEval, copie de la visite) : non signé et
//     marque 4 : m235 ; marques 3, 2, 1, sans marque, v1.7.1 : les lignes d'avant (220, T5). Écran et PDF du constat, croquis activé, désactivé,
//     absent, « à arbitrer » (221, T6). Éditeur « Automatique », signature (marque 5), marques 3, 2, 1 et aucune simulées, « Modifier » puis
//     signer (222, T5). Chaque mot des listes et chaque garde de la règle, les défauts trouvés à la relecture de la première version, les limites
//     (223) ; complément du 24 déc. : la pièce dite à part ne compte que si tout ce qui est dit d'elle, jusqu'à l'installation suivante, est
//     connu (223, quinze tables : pièce en règle ou réparée, mauvais exutoire nié, défaut d'un autre ouvrage, « aussi », installation puis sa
//     pièce, défauts courants, mots des listes et gardes, pièce redite ; 1 116 de ces textes sont faux dans f6a56a8) ; suites du 24 déc. :
//     énumérée avec l'évier, la pièce ne compte pas quand le défaut est dit d'un autre local, est nié ou est réparé (223, vingt-cinq
//     tables, « suites, 1 » à « suites, 25 » : 1 557 textes, dont 651 faux dans c7dab85 ; chacune a ses témoins). Un mot inconnu suivi d'une
//     parenthèse (« Cuisine et purge (chaudière) ») y levait une exception : constat à l'écran et au PDF, éditeur, liste, rappels, fiche, CSV,
//     Excel, étude exportée (224) ; filet : la règle échoue exprès, tout s'ouvre, « Évier » seule (225).
//     Avant m235, 178, 186, 197 et 201 attendaient la marque 3 à la signature, 200 « Évier » seule ; 184, 195 et 201 ont un cas de plus, la
//     marque 4.
//     Pour ces trois fonctions seules, sur c1f3e96 (v1.7.8) : 2626/3911 ; après : 3911/3911 ; la première version s'arrêtait sur l'exception,
//     931/959. Suites, fichier entier : 5550/6202 sur c7dab85 ; après : 6202/6202.
// 226 à 233 (m240 ; section m240 de `.claude/conception-mineurs.md`, D1 à D10, T1 à T5 ; ligneAjoutee, lieuxEnTete) : une anomalie qui dit
//     plusieurs lieux en tête de phrase (« RDC : évier bouché. Étage : WC descellé. ») se range lieu par lieu, avec au moins une ligne
//     ajoutée à la main. Les têtes et leurs écritures (abréviations, tirets, retours à la ligne, puces, capitales sans accent), lieux emboîtés
//     (« Appartement 1 : RDC : … Étage : … »), côtés et endroits, ligne ajoutée nommée par un seul lieu (« Buanderie »), plusieurs lignes
//     ajoutées, lieu commun après un logement (226, T1) ; autres endroits (« Extérieur », « Cour », « Dépendance »), lieu collé (« Étage WC
//     bouché »), installation suivie de son propre lieu, « RAS » et ses exceptions, lieu en règle, réparé ou seulement vu, « idem », localisation qui répète l'installation (227, T2) ;
//     témoins : une seule tête, lieu qui n'est pas en tête ou ne dit aucune installation, et sans ligne ajoutée, D9 ; l'évier et la pièce
//     d'un lieu à l'autre (228, T3) ; l'essai au colorant (« exutoire EP », « liaison avec le réseau EP » ; 229).
//     Constat (constatEval, copie de la visite) : non signé et marque 5 : m240 ; marque 4 : m235 ; marques 3, 2, 1, sans marque, v1.7.1 : les
//     lignes d'avant (230, T4). Écran et PDF du constat, croquis activé, désactivé, absent, « à arbitrer », double compte (231, T5). Éditeur
//     « Automatique », signature (marque 5), marques 4, 3, 2, 1 et aucune simulées, « Modifier » puis signer (232, T4). Filet : la coupe échoue
//     exprès, le texte entier est lu (233). 223 (complément, 16 et 17) : 79 textes de la règle de m235, justes avant m240 aussi, qui voient des
//     altérations que les autres tables ne voyaient pas.
//     Avant m240, 178, 186, 197, 201 et 222 attendaient la marque 4 à la signature, et un texte de 223 (D4) la salle de bain du formulaire en
//     plus de celle de l'étage ; 184, 195, 201 et 220 ont un cas de plus, la marque 5.
//     Fichier entier : 6596/6961 sur b616998 ; après : 6961/6961.
// 234 à 250 (m241 ; section m241 de `.claude/conception-mineurs.md`, D1 à D8, F1 à F11, R1, R2 ; Q60 a du 23 déc. 2026 ; coteDescente,
//     bonReseau) : eaux pluviales, une descente, une gouttière, une chute EP ou « les EP » dites « à l'avant », « en façade arrière », « côté rue »
//     ou « côté jardin », ou placées sous une tête de phrase (« Façade avant : descente obstruée »), se rangent à « Gouttière(s) avant » ou
//     « Gouttière(s) arrière ». Côté après le mot, dans la phrase, en tête, deux têtes, les deux côtés (234, T1) ; témoins : le temps et la
//     position (« avant travaux », « à l'arrière du regard »), le côté d'un autre ouvrage, la « descente de garage », aucun côté, les textes
//     rangés avant, le réseau EU (235, T2) ; « EP arrière », pas les EP d'un autre ouvrage ni d'un sol, « côté rue », « côté jardin », le côté en
//     toutes lettres prime (236, T2 bis) ; localisation, à qui cède un côté dit après une destination (« raccordée au réseau EU côté rue ») (237,
//     T3) ; lignes ajoutées à la main (238, D8). Constat (constatEval, copie de la visite) : non signé et marque 5 : m241 ; marques 4, 3, 2, 1, sans marque,
//     v1.7.1 : les lignes d'avant (239, T4). Écran et PDF du constat, croquis activé, désactivé, absent (240, T5). Éditeur « Automatique »,
//     signature, marques d'avant simulées, « Modifier » puis signer (241, T4). Filet : la lecture échoue exprès, la règle d'avant vaut (242).
//     Le côté n'est lu autrement qu'avant m241 que dans un texte compris en entier (248). T1 : dans le doute (un mot inconnu, « EP » dans une phrase
//     non fermée, rampe, eau d'un sol, parcours, descentes comptées, abréviations), comme avant, dont trois textes à l'écran et au PDF ; T2 : compris,
//     un défaut, en règle, l'autre côté, un repère, « EP » seul, la descente dite par la localisation ; T3 : le rappel « aucune ligne » (m255), qui
//     n'empêche pas de signer ; T4 : 3 000 phrases au hasard, seules, avec un mot étranger, suivies d'une phrase à part. 249 : les défauts trouvés
//     par les relecteurs de la règle précédente (T1, T2), les décisions F1 à F9 (T3), trois textes à l'écran et au PDF (T4). 250 : les défauts trouvés
//     par ceux de cette règle, un groupe chacun, et des témoins : la descente dite en règle dont le regard ou le tuyau est en défaut, le côté du réseau
//     où raccorder, un conseil à la fin, « l'autre descente » ; deux textes à l'écran et au PDF.
//     R1 : une phrase qui dit seulement une installation à son bon réseau ne compte pas (« WC sur EP. Salle de bain sur EU. »), dans le doute comme
//     avant (243) ; R2 : la ligne ajoutée reconnue seule n'efface plus l'appareil énuméré avec elle (« Évier et salle de bain étage sur EP ») (244) ;
//     R1 et R2 sous chaque marque (245), à l'écran et au PDF (246), filet (247).
//     Avant m241, neuf textes de 210 (T13) attendaient la ligne ajoutée seule, sans l'évier, le lave-linge ou le WC énuméré avec elle (R2), et un
//     texte de 223 (suites, 6 : « WC sur EU ; évier et salle de bain : non ») le WC en plus (R1) ; 225 cherche pieceLue quels que soient ses paramètres.
// 251 (m264 ; section m264 de `.claude/conception-mineurs.md`, A à F ; lectures nées de m240 et de m241, trouvées par la relecture d'ensemble de la
//     seconde version) : 1 à 4, la descente : deux têtes sans ponctuation et un autre ouvrage sous la seconde, un côté dit en règle avant la descente
//     de l'autre, une descente seulement nommée, l'avant à son bon réseau à côté d'un autre avant en défaut ; 5 à 8, un lieu dit en règle quand une ligne
//     est ajoutée : une phrase à part après lui, « salle de bains », « machine à laver », « ainsi que », une pièce ou un appareil sans ligne au constat,
//     et, dans le doute, la lecture d'avant (le défaut dit après « en règle », même entre parenthèses, compte toujours) ; 9 à 11, la salle de bain
//     d'un lieu dont le WC est en règle, et le réseau que porte le nom d'une ligne ou d'un ouvrage ; 12 à 16 (relecture de m264) : où va l'eau (« le
//     réseau EU de la rue », « dans le jardin ») ou la grille du même côté ne disent pas le côté de la descente, un autre ouvrage après deux-points,
//     un défaut au pluriel, « testé » ou « neuf » puis le défaut, « Tous deux sur EP » ; 17 : « pas de WC », « WC (C) », et « WC sur EU » suivi d'un
//     conseil ; 18 à 21 : une phrase générale (« Tout part sur EP »), une installation énumérée avec celle d'une ligne ajoutée, l'autre mot pour la
//     même installation (« toilettes », « lavabo », « SDB »), et ce qu'un lieu dit d'autre que son appareil en règle ; 22 à 33 (relecture des
//     retouches) : l'état après deux-points ou un tiret (« WC : OK », « => NC »), une phrase à part pour le dernier lieu ou pour tous, un mot neutre, le
//     lieu dit après l'installation, « Atelier : », « Abri, », les deux descentes en règle ensemble, un verdict ou une phrase neutre à la fin (« À
//     reprendre. », « Photo jointe. »), « raccordé à la boîte », « à raccordé » pour « à raccorder », « OK ? », et tout dit en règle puis un défaut à
//     part. Trois textes de plus à l'écran et au PDF (250).
//     Pour ces deux fonctions seules, sur ef71b8d : 745/1281 ; après : 1281/1281.
// m163 (DL3 ; réponse du 24 nov. 2026 à Q1 : a) : le constat imprimé est délesté par défaut. Les cas qui lisent le PDF du constat ou
//     la marque notée à la signature, écrits pour le formulaire complet, le rangent dans leur étude dès sa création (C.formeConstat ;
//     o.complet de constatVu) : 74 à 82, 94, 95 à 102 sauf 99 (signé sans gel : la présentation de la v1.7.1), 109 à 117, 124 à 131,
//     132 à 134, 140 et 141. Leurs attentes ne changent pas ; sans ce rangement, 29 vérifications sur 240 échouaient (mesure de m163 ;
//     PDF délesté, marque 3 à la signature).
// m249 (rien de saisi ni de signé n'est perdu ou faussé par un toucher ; T3 : glissade.js ; T5 : sorties.js) : T1 « Oui » ou « Non » sur une
//     ligne sans nombre (chaque ligne du formulaire, ligne ajoutée à la main, lignes du croquis) : nombre 1 ; retiré, le nombre reste ;
//     nombre effacé ou à 0, réponse gardée : rappel « … : nombre non précisé. », ligne non imprimée ; T2 « Reprendre les anomalies pour les
//     modifier » et « Sans objet » (boîte) : une autre saisie n'est remplacée qu'après « Remplacer » (« Annuler », Échap, un toucher à côté,
//     Retour) ; vide, espaces ou même texte : écrit sans rien demander ; T4 les fenêtres de l'application touchées à côté : intactes,
//     fermées ; remplies (texte, choix, fichier, tracé), ouvertes et rien de perdu, Échap et Retour les ferment ; T6 nombre, observation et
//     nom tapés : liste des points à vérifier à jour en une seconde, écran non redessiné, focus, curseur et place du champ gardés ; T7
//     (témoin) constat signé : écran, dossier et PDF inchangés par ces gestes. T1 et T2 : aussi croquis désactivé et absent. Ces cinq
//     fonctions seules, sur c1f3e96 (avant m249) : 56/127 ; après : 127/127. Complément, T8 : le 1 posé par « Oui », « Non » ou une méthode
//     sur une ligne sans nombre cède au nombre du croquis (reprise et suivi) ; tapé, ou changé par + ou −, il reste. Sur fc3f280 : 10/15 ;
//     après : 15/15.
// m252 (liens entre le croquis et le constat) : A, croquis supprimé (« La retirer aussi », puis « Garder l'anomalie ») après la signature, puis
//     « Modifier » : même constat que s'il l'avait été avant, « Puits » non conforme, conclusion « non conformes » ; de même croquis refait (écart
//     dit), sauvegarde restaurée avec ou sans son plan, constat signé ou non ; signé et pas rouvert : constat, écran et PDF inchangés, aussi
//     quand il a été signé par une version d'avant (trois marques de signature) ; témoins : croquis gardé, désactivé puis réactivé, ligne
//     retouchée, eaux usées. C, ligne « Bidet » du croquis supprimée au constat, puis ajoutée de nouveau à la main : rien de rempli d'office,
//     écart dit (nombre, raccordement), « Reprendre du croquis » la relie ; de même sous un nom voisin (« Chaudière ») ; une ligne dont l'appareil
//     est effacé du dessin n'est ni vidée ni retirée quand il y reste un appareil au nom voisin dont la ligne a été supprimée (« Bidet », « Bidet
//     PMR »). D, phrases de l'écran du constat vérifiées sur les appels de dessin des PDF : autres travaux, absences, visite non effectuée, « Rien
//     à reprendre ». B, panneau « Constat » du croquis contre « Reprendre du croquis » sur un constat neuf, colonne par colonne : quarante et un
//     croquis, un croquis neuf pas encore enregistré, les deux vues, le vrai geste, puis le croquis ouvert sans l'application. Ces quatre
//     fonctions seules, sur b616998 (avant m252) : 72/143 ; après : 143/143. m263 (D2) : la phrase de la visite non effectuée dit aussi la date
//     de la demande et le réseau desservant ; les mêmes champs vides, rien ne s'imprime (phrasesConstat, avant m263 : 17/20 ; après : 20/20).
// usage : node tests/navigateur/dossier.js [-v] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('dossier');

/* une étape : modifie le croquis (code src), met à jour le dossier, rend l'anomalie du tampon et le constat proposé */
const etape = (p, src) => p.evaluate(src => {
  const ed = window.__vcEd, d = ed.doc(), V = window.VCroquis, T = window.__VT, v = T.VC.ctx.v;
  const anoms = () => T.S.anoms.filter(a => a.visiteId === v.id);
  const pt = (id, t, x, y, q) => { d.el.push({id, k: 'pt', t, x, y, p: Object.assign(V.defautsPt(t), q || {}), lab: null}); };
  const ln = (id, t, res, sommets) => { const pos = {}; d.el.forEach(e => { if (e.k === 'pt') pos[e.id] = e; });
    d.el.push({id, k: 'ln', t, v: sommets.map(q => typeof q === 'string' ? {x: pos[q].x, y: pos[q].y, a: q} : {x: q[0], y: q[1], a: null}), p: Object.assign(V.defautsLn(t, {res}), {res}), lab: null}); };
  const relier = () => { pt('j', 'jonction', 0, 0); ln('b', 'tr', '', ['r1', 'j']); ln('K', 'col', 'EP', [[-10, 0], 'j', [10, 0]]); };
  const delier = () => { d.el = d.el.filter(e => e.id !== 'b' && e.id !== 'K' && e.id !== 'j'); };
  (new Function('d', 'pt', 'ln', 'relier', 'delier', 'anoms', src))(d, pt, ln, relier, delier, anoms);
  ed.synchroniser();
  const a = anoms().find(x => x.croquis && x.croquis.cle === 'tampon:r1');
  return {a: a ? {obs: a.observation, reseau: a.reseau, nature: T.anomNC(a) ? 'NC' : 'réserve'} : null, constat: T.constatEval(v, anoms()).auto};
}, src);

async function cas(nom, debut, choix, relierAvant, attendu){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const vu = [];
    vu.push(await etape(p, "pt('r1', 'regard', 0, 4, {tampon: 'beton'}); " + debut));
    vu.push(await etape(p, "anoms().find(x => x.croquis && x.croquis.cle === 'tampon:r1').nc = " + choix + ';'));
    vu.push(await etape(p, "d.decisions['tampon:r1'] = {st: 'ecartee'};"));
    vu.push(await etape(p, relierAvant ? 'relier();' : 'delier();'));
    vu.push(await etape(p, "delete d.decisions['tampon:r1'];"));
    vu.push(await etape(p, ''));
    vu.push(await etape(p, relierAvant ? 'delier();' : 'relier();'));
    const fin = vu[vu.length - 1], bon = !!fin.a && fin.a.nature === attendu.nature && fin.constat === attendu.constat && !!vu[4].a && vu[4].a.nature === attendu.nature;
    R.ok(bon, nom + ' : ' + (fin.a ? fin.a.obs + ', ' + fin.a.reseau + ', ' + fin.a.nature : 'anomalie absente') + ', constat proposé « ' + fin.constat + ' »'
      + (bon ? '' : ' (étapes : ' + vu.map(x => x.a ? x.a.nature : '-').join(' ') + ')'));
    R.ok(!A.erreurs.length, nom + ' : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : ''));
  } finally { await A.fermer(); }
}

async function lavabo(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy, o = (x, y) => [cx + x, cy + y];
    const els = [C.P('w1', 'wc', ...o(-3, 0)), C.P('la', 'lavabo', ...o(3, 0)), C.P('B', 'boite', ...o(0, -4), {res: 'EU'})], I = C.index(els);
    els.push(C.L('A', 'tr', ['w1', 'B'], I), C.L('Bl', 'tr', ['la', 'B'], I));
    await C.injecter(p, {el: els});
    await p.evaluate(() => { const S = window.__vcEd.etat; S.doc.rev = (S.doc.rev || 0) + 1; window.__vcEd.enregistrer(); }); await C.pause(p, 500);
    await C.fermerCroquis(p); await C.pause(p, 600);
    const r = await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; const n = T.constatDepuisCroquis(v, await T.vcResume(v), false);
      return {n, rows: (v.constat && v.constat.rows || []).filter(x => x.nb).map(x => x.label + ' ×' + x.nb + (x.std ? '' : ' (Autres)'))}; });
    R.ok(r.rows.indexOf('Évier ×1') >= 0 && !r.rows.some(x => /^Salle de bain|\(Autres\)$/.test(x)), '3 lavabo seul repris du croquis : ' + r.rows.join(' ; '));
    R.ok(!A.erreurs.length, '3 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : ''));
  } finally { await A.fermer(); }
}

/* ===== m247 : le téléphone du propriétaire tel que saisi, le second numéro quand le premier est vide, « Je, soussigné » sans « autre »
   (section m247 de .claude/conception-mineurs.md, T4 à T7 ; la fiche aux textes longs, T1 à T3, et sa date, T6 : fiche-facade.js) =====
   m248 y ajoute T8 (défaut H et D8 de sa section) : neuf chiffres commençant par 0 (« 063998001 ») restent tels quels, partout où un téléphone est écrit et
   quand le tableau les donne ; les autres reçoivent toujours leur zéro ; un constat signé avant m248 garde l'ancien (« 00 63 99 80 01 ») ; étude ou
   constat d'avant m248 (« 0063998001 » rangé), même tableau ou export d'alors redonné : ce zéro en moins n'est pas un changement
   TEL247 : [saisi, affiché et imprimé, ce qu'affichait et imprimait la v1.7.8 (gardé par un constat déjà signé), liens de l'en-tête du dossier,
   imprimé au constat quand le numéro n'y tiendrait pas en entier derrière son annotation] ; le dernier : collé d'un carnet d'adresses, entre deux
   signes invisibles */
const MOB = '06 39 98 00 01', MOB2 = '06 39 98 00 02', FIXE = '01 99 00 00 01', ETR = '+32 2 555 01 01', ETR10 = '32 25 55 01 01', FILS = MOB + ' (fils)', LMOB = 'tel:0639980001';
const TEL247 = [[ETR, ETR, ETR10, 'tel:+3225550101'], ['32 2 555 01 01', '32 2 555 01 01', ETR10, 'tel:3225550101'], [FILS, FILS, MOB, LMOB], ['Mme : 0639980001', 'Mme : 0639980001', MOB, LMOB],
  ['Gardien (le matin, à la loge), sinon ' + MOB, 'Gardien (le matin, à la loge), sinon ' + MOB, MOB, LMOB, MOB],
  ['Gardien (le matin, à la loge) : + 32 2 555 01 01', 'Gardien (le matin, à la loge) : + 32 2 555 01 01', ETR10, 'tel:+3225550101', '+ 32 2 555 01 01'],
  ['+33 6 39 98 00 01', '+33 6 39 98 00 01', '+33 6 39 98 00 01', 'tel:+33639980001'], ['0033 6 39 98 00 01', '0033 6 39 98 00 01', '0033 6 39 98 00 01', 'tel:0033639980001'],
  [FIXE + ' poste 12', FIXE + ' poste 12', FIXE + ' poste 12', 'tel:0199000001'], [MOB + ' / ' + FIXE, MOB + ' / ' + FIXE, MOB + ' / ' + FIXE, LMOB + ' tel:0199000001'], ['voir gardien', 'voir gardien', 'voir gardien', ''],
  ...['639980001', '0639980001', '06.39.98.00.01', '06-39-98-00-01', '06/39/98/00/01', '(06) 39 98 00 01', '  06 39 98 00 01 ', '\u202a0639980001\u202c'].map(s => [s, MOB, MOB, LMOB])];
/* état e du dossier n° 1, en mémoire (v : champs du dossier, contact : corrections de la fiche contact, constat : le constat, garder : tel qu'il
   est), et page du dossier, rendue */
const outils247 = p => p.evaluate(() => { const T = window.__VT, v0 = T.S.visites[0], base = '#/e/' + v0.etudeId + '/v/' + v0.id;
  window.__m247 = {poser: e => { const v = T.S.visites[0]; if (e.garder) return v;
      Object.assign(v, {statut: 'visitee', dateVisite: '2026-11-18', nom: 'Nom Fictif', adresse: '12 rue Fictive', commune: '99000 Ville-Exemple', domicile: '12 rue Fictive', domVille: '99000 Ville-Exemple', tel: '', mail: ''}, e.v);
      v.contact = e.contact ? Object.assign({}, e.contact) : null; delete v.contactBase; delete v.manuel; if (e.constat) v.constat = JSON.parse(JSON.stringify(e.constat)); return v; },
    aller: async s => { if (location.hash !== base + s){ const q = new Promise(r => addEventListener('hashchange', r, {once: true})); location.hash = base + s; await q; } await T.render(); }}; });
/* ce qui montre le téléphone, le signataire et la qualité, pour chaque état : écrans (en-tête du dossier et ses liens, constat, aperçu de la fiche),
   constat PDF (délesté, formulaire complet), fiche PDF, exports (« Téléphone | Tél. 2 | Qualité » du CSV et du classeur) */
async function vuCtc(p, etats, constatSeul){
  const out = await p.evaluate(async ([etats, seul]) => { const M = window.__m247, out = etats.map(() => ({})), txt = x => x ? x.textContent.trim() : '';
    const ecran = async (s, lire) => { for (let i = 0; i < etats.length; i++){ M.poser(etats[i]); await M.aller(s); lire(out[i]); } };
    await ecran('/constat', o => { const dl = document.querySelector('.ct-sum'), val = l => { const t = [...dl.querySelectorAll('dt')].find(x => x.textContent === l); return t ? txt(t.nextElementSibling) : ''; }, s = document.querySelector('[data-cf="soussigne"]');
      o.constat = val('Téléphone').replace(/^non renseigné$/, ''); o.rencontre = val('Personne rencontrée'); o.soussigne = s.value || s.placeholder;
      o.change = [...document.querySelectorAll('.inline-warn, p.muted.small')].map(txt).filter(t => /depuis la signature/.test(t)).join(' | '); });
    if (seul) return out;
    await ecran('', o => { const b = document.querySelector('.contact-l'), d = [...b.children].find(x => !x.className); o.tete = txt(d); o.liens = d ? [...d.querySelectorAll('a')].map(a => a.getAttribute('href')).join(' ') : ''; });
    await ecran('/fiche', o => { o.apercu = document.querySelectorAll('.fiche .f-fields tr')[3].cells[0].textContent.replace(/^Téléphone : /, ''); });
    etats.forEach((e, i) => { const T = window.__VT, X = window.XLSX, v = M.poser(e), cols = L => ['Téléphone', 'Tél. 2', 'Qualité'].map(k => String(L[1][L[0].indexOf(k)] || '')).join(' | ');
      out[i].csv = cols(T.etudeCsv(T.S.etude, [v], []).replace(/^\ufeff/, '').split('\r\n').map(l => l.split(';')));
      out[i].xlsx = cols(X.utils.sheet_to_json(X.read(T.recapXlsx(T.S.etude, [v], []), {type: 'array'}).Sheets.Visites, {header: 1, defval: ''})); });
    return out; }, [etats, !!constatSeul]);
  const apres = (L, re) => { const i = L.findIndex(x => x[0] === 't' && re.test(x[4])), n = L[i + 1]; return i >= 0 && n && n[0] === 't' && n[3] === L[i][3] ? n[4] : ''; };
  const poser = e => p.evaluate(e => { window.__m247.poser(e); }, e);
  for (const f of ['deleste', 'complet']){ await C.formeConstat(p, f);
    for (let i = 0; i < etats.length; i++){ await poser(etats[i]); const L = await C.relevePdf(p); out[i][f] = apres(L, /^Tél\. :$/); out[i]['nom ' + f] = apres(L, /^Je, soussigné\s*$/); } }
  for (let i = 0; !constatSeul && i < etats.length; i++){ await poser(etats[i]); const L = await C.relevePdf(p, {fiche: {photos: false}}), x = L.find(x => x[0] === 't' && /^Téléphone :/.test(x[4])); out[i].fiche = x ? x[4].replace(/^Téléphone : /, '') : null; }
  return out;
}
const ecarts247 = (lu, att) => Object.keys(att).filter(k => lu[k] !== att[k]).map(k => k + ' ' + JSON.stringify(lu[k]) + ' au lieu de ' + JSON.stringify(att[k])).join(' ; ');
const memeTel = (t, o) => Object.assign({constat: t, deleste: t, complet: t, apercu: t, fiche: t}, o);
async function telephones(){
  const A = await C.ouvrir({fuseau: 'Europe/Paris'}), p = A.p;
  const voir = async (nom, etats) => { const L = await vuCtc(p, etats.map(e => e[1])); L.forEach((lu, i) => { const x = ecarts247(lu, etats[i][2]); R.ok(!x, (nom === 'T8' ? 'm248 ' : 'm247 ') + nom + ' ' + etats[i][0] + (x ? ' : ' + x : '')); }); };
  try {
    await C.etudeEtDossier(p); await outils247(p);
    const nu = await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; v.constat = T.constatEval(v, []).c; Object.assign(v.constat.rows.find(r => r.id === 'wc'), {nb: '1', raccord: 'EU_D', methodes: ['visuel']}); await T.flushSaves(); return JSON.parse(JSON.stringify(v.constat)); });

    /* T5 (D) : numéros étrangers, annotés, préfixés, et les écritures d'un numéro français */
    await voir('T5', TEL247.map(([s, t, , l, c]) => ['« ' + s + ' » : « ' + t + ' »' + (c ? ' ; au constat PDF « ' + c + ' »' : ''), {v: {tel: s}},
      memeTel(t, Object.assign({tete: s.indexOf(' / ') > 0 ? MOB + ', ' + FIXE : t, liens: l, csv: t + ' |  | ', xlsx: t + ' |  | '}, c ? {deleste: c, complet: c} : {}))]));

    /* m248 T8 (H ; D8 de la section m248) : le zéro perdu par le tableur n'est remis que devant neuf chiffres qui ne commencent pas par 0 ; écrans, constat, fiche
       et exports. [saisi, affiché et imprimé, liens] ; puis le second téléphone et celui de la personne rencontrée */
    const ZERO = '063998001', ZERO2 = '063998002', ZERO_AV = '00 63 99 80 01';
    await voir('T8', [[ZERO, ZERO, 'tel:' + ZERO], ['639980001', MOB, LMOB], ['0639980001', MOB, LMOB], [ZERO + ' (fils)', ZERO + ' (fils)', ''], [ZERO + ' / ' + FIXE, ZERO + ' / ' + FIXE, 'tel:' + ZERO + ' tel:0199000001']].map(([s, t, l]) => ['« ' + s + ' » : « ' + t + ' »', {v: {tel: s}},
      memeTel(t, {tete: s.indexOf(' / ') > 0 ? t.replace(' / ', ', ') : t, liens: l, csv: t + ' |  | ', xlsx: t + ' |  | '})]).concat([['second téléphone « ' + ZERO2 + ' », le premier vide', {contact: {tel2: ZERO2}}, memeTel(ZERO2, {csv: ' | ' + ZERO2 + ' | ', xlsx: ' | ' + ZERO2 + ' | '})],
      ['personne rencontrée, « ' + ZERO + ' »', {contact: {rencontre: 'autre', rNom: 'Nom Second', rQualite: 'Voisin', rTel: ZERO}}, {rencontre: 'Nom Second, Voisin, ' + ZERO}]]));

    /* T6 (F) : « Je, soussigné » d'une autre personne ; sa ligne au constat et la colonne « Qualité » ne changent pas */
    const autre = (rNom, rQualite) => ({contact: {rencontre: 'autre', rNom, rQualite}}), GEN = 'nom du propriétaire ou de son représentant', sig = (n, r, q) => ({soussigne: n || GEN, 'nom deleste': n, 'nom complet': n, rencontre: r, csv: ' |  | ' + q, xlsx: ' |  | ' + q});
    await voir('T6', [['qualité « Autre » : le nom seul', autre('Nom Second', 'Autre'), sig('Nom Second', 'Nom Second, Autre', 'Autre')], ['qualité « autre » : le nom seul', autre('Nom Second', 'autre'), sig('Nom Second', 'Nom Second, autre', 'autre')],
      ['qualité « Locataire »', autre('Nom Second', 'Locataire'), sig('Nom Second, locataire', 'Nom Second, Locataire', 'Locataire')], ['qualité « Autre locataire »', autre('Nom Second', 'Autre locataire'), sig('Nom Second, autre locataire', 'Nom Second, Autre locataire', 'Autre locataire')],
      ['qualité vide', autre('Nom Second', ''), sig('Nom Second', 'Nom Second', '')], ['qualité « Autre », sans nom : aucun nom', autre('', 'Autre'), sig('', 'Autre', 'Autre')], ['le propriétaire', {contact: {rencontre: 'proprietaire'}}, sig('Nom Fictif', 'le propriétaire', '')]]);

    /* T6 bis (D8, Q57 a) : « Autre téléphone », imprimé seulement quand le premier est vide ; l'écran du constat montre les deux, comme avant, et les
       exports gardent leurs deux colonnes. t1 : tableau ; contact ; [imprimé, exports] */
    const deux = (nom, t1, contact, t, exp, ecran) => [nom, {v: {tel: t1}, contact}, memeTel(t, {constat: ecran || t, csv: exp + ' | ', xlsx: exp + ' | '})];
    await voir('T6 bis', [deux('premier vide, second rempli : le second', '', {tel2: MOB2}, MOB2, ' | ' + MOB2), deux('premier fait d\'espaces : le second', '', {tel: '   ', tel2: MOB2}, MOB2, ' | ' + MOB2), deux('premier rempli, second vide', MOB, {tel2: ''}, MOB, MOB + ' | '),
      deux('les deux : le premier seul', MOB, {tel2: MOB2}, MOB, MOB + ' | ' + MOB2, MOB + ', ' + MOB2), deux('aucun', '', {}, '', ' | '), deux('premier du tableau effacé à la main : le second', MOB, {tel: '', tel2: MOB2}, MOB2, ' | ' + MOB2),
      deux('premier effacé à la main, pas de second : aucun', MOB, {tel: ''}, '', ' | '), deux('second annoté', '', {tel2: MOB2 + ' (fille)'}, MOB2 + ' (fille)', ' | ' + MOB2 + ' (fille)'), deux('second étranger', '', {tel2: ETR}, ETR, ' | ' + ETR),
      deux('second de neuf chiffres', '', {tel2: '639980002'}, MOB2, ' | ' + MOB2)]);

    /* T4 (C) : corrections tapées dans la fiche contact, face au tableau et à ses mises à jour (redonné depuis la page du dossier : l'application remonte alors d'un
       seul pas dans l'historique, qui ne s'épuise pas) */
    const maj = async (tel, mail) => { await p.evaluate(async ([tel, mail]) => { await window.__m247.aller(''); const T = window.__VT, X = window.XLSX, wb = X.utils.book_new();
      X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet([['N° dossier', 'Adresse de la visite', 'Commune', 'Propriétaire', 'Téléphone', 'Mail'], ['1', '12 rue Fictive', '99000 Ville-Exemple', 'Nom Fictif', tel, mail]]), 'Feuil1');
      T.startImport('tableau-fictif.xlsx', X.write(wb, {bookType: 'xlsx', type: 'array'}), 'update'); await T.applyUpdate(); }, [tel, mail === undefined ? 'nom.fictif@exemple.org' : mail]); await p.waitForSelector('#vlist .vrow'); await C.pause(p, 300); };
    const page = () => p.evaluate(() => window.__m247.aller('/contact')), taper = async (k, t) => { await p.fill('[data-ctf="' + k + '"]', t); await p.evaluate(() => window.__VT.flushSaves()); };
    const lu = async () => { await page(); return p.evaluate(() => { const v = window.__VT.S.visites[0], w = document.querySelector('[data-ctwrap="tel"]'), g = s => { const x = w.querySelector(s); return x ? x.textContent.trim() : ''; }, a = w.querySelector('.ct-go');
      return {tableau: v.tel, garde: v.contact && v.contact.tel !== undefined ? v.contact.tel : null, champ: w.querySelector('input').value, rappel: g('.ct-imp'), lien: a ? a.getAttribute('href') + ' ' + a.textContent.trim() : ''}; }); };
    const dit = (nom, l, att) => { const x = ecarts247(l, att); R.ok(!x, 'm247 T4 ' + nom + (x ? ' : ' + x : '')); };
    await p.evaluate(() => { window.__m247.poser({}); return window.__VT.flushSaves(); }); await maj(MOB); await page(); await taper('tel', FILS);
    dit('« ' + FILS + ' » tapé en correction de « ' + MOB + ' » : gardé, avec le rappel du tableau et le lien « Appeler »', await lu(), {tableau: MOB, garde: FILS, champ: FILS, rappel: 'Tableau : ' + MOB + ' Reprendre', lien: LMOB + ' Appeler'});
    const [v4] = await vuCtc(p, [{garder: true}]); dit('la correction annotée est affichée, imprimée et exportée', v4, memeTel(FILS, {tete: FILS + ', nom.fictif@exemple.org', liens: LMOB + ' mailto:nom.fictif@exemple.org', csv: FILS + ' |  | ', xlsx: FILS + ' |  | '}));
    await maj('06.39.98.00.01'); dit('tableau remis à jour, même numéro écrit « 06.39.98.00.01 » : gardée, sans annoncer de changement', await lu(), {tableau: '06.39.98.00.01', garde: FILS, rappel: 'Tableau : 06.39.98.00.01 Reprendre'});
    await maj('06 39 98 00 09'); dit('tableau changé : gardée, changement annoncé', await lu(), {garde: FILS, champ: FILS, rappel: 'Le tableau a changé depuis votre correction : 06 39 98 00 09 Reprendre Garder ma correction'});
    await maj('0639980001 (Fils)'); dit('tableau annoté de même, à la casse près : gardée, sans rappel', await lu(), {garde: FILS, rappel: ''});
    await maj('0639980001 (fils)'); dit('tableau annoté de même : la correction disparaît', await lu(), {tableau: '0639980001 (fils)', garde: null, champ: '0639980001 (fils)'});
    await page(); await taper('tel', MOB); dit('« ' + MOB + ' » tapé en correction d\'un tableau annoté : gardé', await lu(), {garde: MOB, rappel: 'Tableau : 0639980001 (fils) Reprendre'});
    await maj(MOB); await page(); await taper('tel', '06.39.98.00.01'); dit('« 06.39.98.00.01 » contre « ' + MOB + ' » : toujours égaux', await lu(), {garde: null, champ: MOB, rappel: ''});
    await taper('tel', ''); await taper('tel2', MOB2); dit('premier effacé à la main', await lu(), {tableau: MOB, garde: '', champ: '', rappel: 'Effacé sur le terrain. Tableau : ' + MOB + ' Reprendre'});
    const [v6] = await vuCtc(p, [{garder: true}]); R.ok(!ecarts247(v6, memeTel(MOB2, {})), 'm247 T6 bis premier effacé dans la page Contact, second tapé : le second au constat et sur la fiche ' + ecarts247(v6, memeTel(MOB2, {})));
    await maj(''); await page(); await taper('tel', 'voir gardien'); dit('« voir gardien » tapé, case vide au tableau : gardé', await lu(), {tableau: '', garde: 'voir gardien', champ: 'voir gardien'});

    /* m248 T8 : la même case lue dans le tableau, en texte ou en nombre (un tableur ôte le zéro d'un numéro écrit en nombre) */
    const lues = []; for (const t of [ZERO, '639980001', 639980001, '0639980001']){ await maj(t); lues.push(await p.evaluate(() => window.__VT.S.visites[0].tel)); }
    R.ok(lues.join(' | ') === [ZERO, '0639980001', '0639980001', '0639980001'].join(' | '), 'm248 T8 tableau : « ' + ZERO + ' » gardé, neuf chiffres commençant par 6 complétés (' + lues.join(' | ') + ')');
    /* étude importée avant ce correctif : « 063998001 » y est rangé « 0063998001 » (ANC), et ses exports portent « 00 63 99 80 01 ». Le même tableau, puis un export
       de ce temps-là, redonnés : l'ancien zéro n'est un changement ni du tableau ni du bureau. e : champs du dossier ; rend le dossier, le rappel et le message */
    const ANC = '0' + ZERO, ranger8 = () => p.evaluate(async () => { const T = window.__VT; await T.DB.put('visites', T.S.visites[0]); await T.flushSaves(); });
    const avant8 = async e => { await p.evaluate(e => { const v = window.__VT.S.visites[0]; Object.assign(v, {contact: null, contactBase: {}}, e); if (!e.manuel) delete v.manuel; }, e); await ranger8(); };
    const vu8 = async () => { const m = await p.evaluate(() => document.querySelector('#toast').textContent), l = await lu(); return {tableau: l.tableau, garde: l.garde, rappel: l.rappel, dit: /garde une correction/.test(m) ? 'changé' : /1 mis à jour/.test(m) ? '' : m}; };
    const export8 = async cel => { await p.evaluate(async cel => { await window.__m247.aller(''); const T = window.__VT, X = window.XLSX, wb = X.read(T.recapXlsx(T.S.etude, T.S.visites, T.S.anoms), {type: 'array'}), L = X.utils.sheet_to_json(wb.Sheets.Visites, {header: 1, raw: false, defval: ''});
      L[1][L[0].indexOf('Téléphone')] = cel; wb.Sheets.Visites = X.utils.aoa_to_sheet(L); T.startImport('export-fictif.xlsx', X.write(wb, {bookType: 'xlsx', type: 'array'}), 'update'); await T.applyUpdate(); }, cel); await p.waitForSelector('#vlist .vrow'); await C.pause(p, 300); };
    const COR = {tel: MOB2}, NEUF = '06 39 98 00 09', RESTE = {tel: '0639980001', contact: {tel: ZERO}, contactBase: {tel: '0639980001'}};
    for (const [nom, e, f, att] of [
      ['tableau « ' + ZERO + ' » redonné, téléphone corrigé sur le terrain : pas de changement annoncé', {tel: ANC, contact: COR, contactBase: {tel: ANC}}, () => maj(ZERO), {tableau: ZERO, garde: MOB2, rappel: 'Tableau : ' + ZERO + ' Reprendre', dit: ''}],
      ['tableau changé (« ' + NEUF + ' ») : annoncé', {tel: ANC, contact: COR, contactBase: {tel: ANC}}, () => maj(NEUF), {tableau: NEUF, garde: MOB2, rappel: 'Le tableau a changé depuis votre correction : ' + NEUF + ' Reprendre Garder ma correction', dit: 'changé'}],
      ['« ' + ZERO + ' » tapé en correction de « ' + ANC + ' » : gardé', {tel: ANC}, async () => { await maj(ANC); await page(); await taper('tel', ZERO); }, {tableau: ANC, garde: ZERO}],
      ['export d\'avant (« ' + ZERO_AV + ' ») redonné, « ' + ZERO + ' » tapé sur le terrain : le téléphone du tableau reste', RESTE, () => export8(ZERO_AV), {tableau: '0639980001', garde: ZERO, rappel: 'Tableau : 0639980001 Reprendre', dit: ''}],
      ['le même, dossier créé à la main : aucun téléphone de tableau', {tel: '', manuel: true, contact: {tel: ZERO}}, () => export8(ZERO_AV), {tableau: '', garde: ZERO, dit: ''}],
      ['le même, case changée au bureau (« ' + NEUF + ' ») : prise, et annoncée', RESTE, () => export8(NEUF), {tableau: NEUF, garde: ZERO, dit: 'changé'}]]){
      await p.evaluate(() => window.__m247.aller('')); await avant8(e); await f(); const l = await vu8(), x = ecarts247(l, att); R.ok(!x, 'm248 T8 étude d\'avant ce correctif, ' + nom + (x ? ' : ' + x : ''));
    }

    /* T7 (D7) : constats signés avant m247 (marques et texte figé de chaque version), puis par cette version. [cas, tableau, contact, avant, maintenant] */
    const AUT = {rencontre: 'autre', rNom: 'Nom Second', rQualite: 'Autre', rMail: 'nom.second@exemple.org'}, SOU = 'Nom Second, autre';
    const T7 = [['numéro étranger', ETR, {}, ETR10, ETR], ['numéro annoté du tableau', FILS, {}, MOB, FILS], ['correction annotée', MOB, {tel: FILS}, MOB, FILS], ['premier vide, second rempli', '', {tel2: MOB2}, '', MOB2], ['numéro ordinaire', '0639980001', {tel2: MOB2}, MOB, MOB]];
    /* le constat de l'état e, signé par « Valider le constat signé » */
    const signer247 = e => p.evaluate(async ([e, png]) => { const T = window.__VT, v = window.__m247.poser(e); await window.__m247.aller('/constat'); v.constat.sigTech = png; await T.ACTIONS['c-lock'](); await T.flushSaves(); return JSON.parse(JSON.stringify(v.constat)); }, [Object.assign({constat: nu}, e), SIG]);
    const sans = c => { ['telTxt', 'textes', 'suite'].forEach(k => { delete c.fige[k]; }); c.fige.soussigne = SOU; return c; }, marques = (mep, mots) => c => { sans(c); delete c.fige.mep; delete c.fige.mots; if (mep) c.fige.mep = mep; if (mots) c.fige.mots = mots; return c; };
    const GENS = [['v1.3.0, sans texte figé', c => { delete c.fige; c.soussigne = SOU; return c; }], ['figé après coup (constatGeler)', c => { marques()(c); c.fige.base = Object.assign({}, c.fige.visite); return c; }], ['v1.7.1, sans marque', marques()],
      ['v1.7.2, formulaire complet', marques(2)], ['v1.7.6, délesté', marques(3)], ['v1.7.7', marques(3, 1)], ['v1.7.8', marques(3, 3)], ['cette version', c => c]];
    for (const [nom, tel, ct, avant, apres] of T7){
      const e = {v: {tel}, contact: Object.assign({}, AUT, ct)}, signe = await signer247(e);
      const L = await vuCtc(p, GENS.map(g => Object.assign({constat: g[1](JSON.parse(JSON.stringify(signe)))}, e)), true), x = [];
      L.forEach((l, i) => { const neuf = i === GENS.length - 1, t = neuf ? apres : avant, n = neuf ? 'Nom Second' : SOU, d = ecarts247(l, {constat: t, deleste: t, complet: t, soussigne: n, 'nom deleste': n, 'nom complet': n, change: ''}); if (d) x.push(GENS[i][0] + ' : ' + d); });
      R.ok(!!signe.signeLe && !x.length, 'm247 T7 constat signé, ' + nom + ' : « ' + avant + ' » et « ' + SOU + ' » gardés s\'il l\'a été avant m247 (sept générations), « ' + apres + ' » et « Nom Second » sinon, rien n\'est dit changé' + (x.length ? ' : ' + x.join(' | ') : ''));
      if (nom !== 'correction annotée' && nom !== 'premier vide, second rempli') continue;
      /* signé par cette version, puis la fiche contact change : le constat garde son numéro et le changement est annoncé, sauf celui d'un numéro qu'il n'imprime pas */
      const suite = nom === 'correction annotée' ? [['annotation retirée', {tel: MOB}, 1], ['second numéro ajouté, non imprimé', {tel: FILS, tel2: MOB2}, 0]] : [['second numéro changé', {tel2: FIXE}, 1], ['second mis en premier', {tel: MOB2}, 0]];
      const S = await vuCtc(p, suite.map(s => ({v: {tel}, contact: Object.assign({}, AUT, s[1]), constat: signe})), true), dit7 = 'Coordonnées du propriétaire modifiées depuis la signature : le constat signé garde celles du jour de la signature.';
      suite.forEach((s, i) => { const d = ecarts247(S[i], {constat: apres, deleste: apres, complet: apres, change: s[2] ? dit7 : ''}); R.ok(!d, 'm247 T7 signé par cette version, ' + s[0] + ' ensuite : numéro gardé, ' + (s[2] ? 'changement annoncé' : 'rien d\'annoncé') + (d ? ' : ' + d : '')); });
    }
    /* chacun des textes de T5 : un constat signé en v1.7.8 ou en v1.3.0 (sans texte figé) l'affiche et l'imprime comme avant ; signé en v1.7.8, le
       numéro annoté ensuite : rien n'est dit changé, comme avant. [au dossier, affiché et imprimé, constat] */
    const s5 = await signer247({v: {tel: MOB}}), signeA = (tel, g) => { const c = JSON.parse(JSON.stringify(s5)); sans(c).fige.visite.tel = tel; return g ? GENS[0][1](c) : c; }, T5 = [[FILS, MOB, signeA(MOB)]];
    TEL247.forEach(([s, , avant]) => T5.push([s, avant, signeA(s)], [s, avant, signeA(s, true)]));
    const L5 = await vuCtc(p, T5.map(x => ({v: {tel: x[0]}, constat: x[2]})), true), x5 = L5.map((l, i) => ecarts247(l, {constat: T5[i][1], deleste: T5[i][1], complet: T5[i][1], change: ''})).filter(Boolean);
    R.ok(!!s5.signeLe && !x5.length, 'm247 T7 chacun des ' + TEL247.length + ' textes de T5, constat signé en v1.3.0 ou en v1.7.8 : affiché et imprimé comme avant, rien n\'est dit changé' + (x5.length ? ' : ' + x5.length + ' écart(s), ' + x5[0] : ''));
    /* m248 T8 : signé avec « 063998001 » avant ce correctif (huit générations, la dernière ayant figé le numéro au zéro de trop) : gardé, rien n'est dit changé ;
       signé par cette version : tel que saisi ; et la fiche contact qui change est toujours annoncée */
    const s8 = await signer247({v: {tel: ZERO}}), G8 = GENS.slice(0, -1).concat([['m247', c => { sans(c).fige.telTxt = ZERO_AV; return c; }], ['cette version', c => c]]);
    const L8 = await vuCtc(p, G8.map(g => ({v: {tel: ZERO}, constat: g[1](JSON.parse(JSON.stringify(s8)))})), true), x8 = L8.map((l, i) => { const t = i < G8.length - 1 ? ZERO_AV : ZERO, d = ecarts247(l, {constat: t, deleste: t, complet: t, change: ''}); return d && G8[i][0] + ' : ' + d; }).filter(Boolean);
    R.ok(!!s8.signeLe && !x8.length, 'm248 T8 constat signé avec « ' + ZERO + ' » : « ' + ZERO_AV + ' » gardé s\'il l\'a été avant ce correctif (huit générations), « ' + ZERO + ' » sinon, rien n\'est dit changé' + (x8.length ? ' : ' + x8.join(' | ') : ''));
    /* les mêmes, l'étude importée avant ce correctif (« 0063998001 » au dossier et au gel), puis le tableau redonné (« 063998001 ») : rien n'a changé ; le dernier, par une vraie mise à jour */
    const ancre = c => { if (c.fige){ c.fige.visite.tel = ANC; if (c.fige.base) c.fige.base.tel = ANC; } return c; }, A8 = G8.slice(0, -1).map(g => [g[0], ancre(g[1](JSON.parse(JSON.stringify(s8))))]), att8 = {constat: ZERO_AV, deleste: ZERO_AV, complet: ZERO_AV, change: ''};
    const LA = await vuCtc(p, A8.map(a => ({v: {tel: ZERO}, constat: a[1]})), true); await p.evaluate(e => { window.__m247.poser(e); }, {v: {tel: ANC}, constat: A8[A8.length - 2][1]}); await ranger8(); await maj(ZERO, ''); LA.push((await vuCtc(p, [{garder: true}], true))[0]);
    const xA = LA.map((l, i) => { const d = ecarts247(l, att8); return d && (A8[i] || ['vraie mise à jour, ' + A8[A8.length - 2][0]])[0] + ' : ' + d; }).filter(Boolean);
    R.ok(A8.length === 8 && !xA.length, 'm248 T8 constat signé avant ce correctif, puis le même tableau redonné (« ' + ANC + ' » devient « ' + ZERO + ' ») : numéro gardé, rien n\'est dit changé (huit générations, et une vraie mise à jour)' + (xA.length ? ' : ' + xA.join(' | ') : ''));
    const L9 = await vuCtc(p, G8.map(g => ({v: {tel: MOB}, constat: g[1](JSON.parse(JSON.stringify(s8)))})), true), x9 = L9.map((l, i) => /^Coordonnées du propriétaire modifiées depuis la signature/.test(l.change) === i > 0 ? '' : G8[i][0]).filter(Boolean);
    R.ok(!x9.length, 'm248 T8 le même, le téléphone du dossier changé ensuite : annoncé, sauf en v1.3.0, sans texte figé, comme avant' + (x9.length ? ' (non : ' + x9.join(', ') + ')' : ''));
    /* signé par la personne rencontrée en v1.7.8 (« Nom Second, autre » écrit d'office), pas encore validé : la fiche contact n'a pas changé, rien n'est annoncé ;
       autre nom ou autre qualité : annoncé */
    const annonce = []; for (const ct of [{}, {rNom: 'Nom Troisième'}, {rQualite: 'Locataire'}]) annonce.push(await p.evaluate(async e => { window.__m247.poser(e); await window.__m247.aller('/constat');
      const x = [...document.querySelectorAll('p.muted.small')].map(q => q.textContent).find(q => /^La fiche contact indique maintenant/.test(q)), m = /«\s*(.*?)\s*»/.exec(x || ''); return m ? m[1] : ''; }, {contact: Object.assign({}, AUT, ct), constat: Object.assign({}, nu, {soussigne: SOU, soussigneAuto: true, sigProp: SIG})}));
    R.ok(annonce.join(' | ') === ' | Nom Troisième | Nom Second, locataire', 'm247 T7 signé par le propriétaire en v1.7.8, pas encore validé : rien d\'annoncé pour la même fiche contact, un autre nom ou une autre qualité annoncés (' + annonce.join(' | ') + ')');
    /* signé avant m247, puis « Modifier » : les règles nouvelles ; mail au constat signé : la personne rencontrée sans « autre » (D6) */
    const e8 = {v: {tel: ETR}, contact: AUT}, c8 = sans(await signer247(e8));
    const [s0] = await vuCtc(p, [Object.assign({constat: c8}, e8)], true); await p.evaluate(() => window.__m247.aller('/constat')); await modifierSigne(p); const [s1] = await vuCtc(p, [{garder: true}], true);
    const d8 = [ecarts247(s0, {deleste: ETR10, 'nom deleste': SOU}), ecarts247(s1, {constat: ETR, deleste: ETR, complet: ETR, soussigne: 'Nom Second', 'nom deleste': 'Nom Second'})].filter(Boolean).join(' puis '); R.ok(!!c8.signeLe && !d8, 'm247 T7 signé avant m247, puis « Modifier » : les règles nouvelles' + (d8 ? ' : ' + d8 : ''));
    const m8 = await p.evaluate(async c => { const T = window.__VT, v = T.S.visites[0]; v.constat = c; await T.render(); T.mailModal(v); for (let i = 0; i < 80 && !document.querySelector('#m-dests'); i++) await new Promise(r => setTimeout(r, 50));
      const t = s => { const x = document.querySelector(s); return x ? (x.value || x.textContent).trim() : null; }; return {dest: t('#m-dests'), objet: t('#m-objet'), message: t('#m-msg')}; }, c8);
    R.ok(m8.dest === 'nom.second@exemple.org Nom Second : recevra les coordonnées du propriétaire' && !!m8.objet && !/autre/i.test(m8.objet + m8.message), 'm247 T6 mail au constat signé : destinataire « Nom Second », ni « autre » à l\'objet ni au message (' + JSON.stringify(m8.dest) + ' ; ' + JSON.stringify(m8.objet) + ')');
  } catch (err){ R.ok(false, 'm247 T4 à T7 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, 'm247 T4 à T7 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* Constat d'un dossier : dessin (objets [id, type, x, y, propriétés], tracés [id, de, à]) injecté, croquis fermé, constat repris du croquis, puis
   prep (code : T, v, c le constat, a la première anomalie du dossier), enfin l'affichage du constat ; apres : le croquis rouvert et refermé, le
   constat affiché de nouveau. Rend les lignes actives du constat, les écarts affichés, le texte du bloc du croquis et l'installation de a.
   panneau (relecture de m125) : les phrases du panneau Constat de l'éditeur, lues avant la fermeture du croquis, rendues dans notes.
   o (m132) : o.reprise, « Reprendre du croquis » (action c-croq-fill) puis le constat lu de nouveau ({avant, apres}) ; o.fin(p) : une
   lecture de plus, rendue dans fin ; o.finAvant(p) (m143) : la même lecture, faite au premier affichage du constat, avant la réouverture
   du croquis et la reprise (rendue dans avant.fin quand l'une d'elles suit). autres : les lignes « Autres » du constat, libellé, nombre
   et ligne du croquis liée (croq). o.decisions (m150) : décisions de Contrôles posées dans le croquis avant son enregistrement
   ({clé : {st}}). o.complet (m163) : « Formulaire complet » rangé dans l'étude dès sa création (C.formeConstat), le défaut étant le
   délesté */
async function constatVu(nom, objs, traces, prep, apres, panneau, o){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    if (o && o.complet) await C.formeConstat(p, 'complet'); /* m163 : formulaire complet rangé, le défaut étant le délesté */
    await C.ouvrirCroquis(p, {fond: false});
    const v0 = await C.vue(p), els = objs.map(([id, t, x, y, q]) => C.P(id, t, v0.cx + x, v0.cy + y, q)), I = C.index(els);
    traces.forEach(([id, a, b]) => els.push(C.L(id, 'tr', [a, b], I)));
    /* o.anomManu : anomalies saisies à la main dans le croquis (75, 76) */
    await C.injecter(p, {el: els, anomManu: o && o.anomManu});
    if (o && o.decisions) await p.evaluate(d => { const ed = window.__vcEd; ed.etat.doc.decisions = d; ed.synchroniser(); }, o.decisions);
    await p.evaluate(() => { const S = window.__vcEd.etat; S.doc.rev = (S.doc.rev || 0) + 1; window.__vcEd.enregistrer(); }); await C.pause(p, 500);
    const notes = panneau ? await p.evaluate(() => { const ed = window.__vcEd; ed.ouvrirPanneau('constat');
      const n = [...document.querySelectorAll('.vc-panneau .vc-pcorps p.vc-muet')].map(x => x.textContent.trim()); ed.ouvrirPanneau(null); return n; }) : null;
    await C.fermerCroquis(p); await C.pause(p, 600);
    await p.evaluate(async src => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; T.constatDepuisCroquis(v, await T.vcResume(v), false);
      (new Function('T', 'v', 'c', 'a', src))(T, v, v.constat, T.S.anoms.find(x => x.visiteId === v.id)); T.VC_RESUMES.delete(v.id); await T.flushSaves(); }, prep);
    const etat = async () => {
      await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
      await p.waitForSelector('.croq-fill'); await p.waitForFunction(() => window.__VT.VC_RESUMES.has(window.__VT.S.visites[0].id)); await C.pause(p, 900);
      return p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], a = T.S.anoms.find(x => x.visiteId === v.id), b = document.querySelector('.croq-fill p');
        /* constat évalué (m120) : conformité des lignes actives, conclusion proposée, préconisations cochées ; nc : nature de l'anomalie
           selon l'application (anomNC : a.nc n'est écrit que s'il diffère de sa règle) */
        const E = T.constatEval(v, T.S.anoms.filter(x => x.visiteId === v.id));
        return {rows: (v.constat.rows || []).filter(x => String(x.nb || '').trim()).map(x => x.id + ' ×' + x.nb + ' ' + (x.raccord || '-')).join(', '),
          ecarts: [...document.querySelectorAll('#croq-ecarts li')].map(x => x.textContent), bloc: b ? b.textContent : '', inst: a ? a.installation : null,
          conf: E.rows.filter(x => String(x.r.nb || '').trim()).map(x => x.r.id + ' ' + JSON.stringify(x.conf)).join(', '), auto: E.auto,
          precos: Object.keys(E.precos).filter(k => E.precos[k]).join(','), preco: a ? a.preconisation : null, nc: a ? T.anomNC(a) : null,
          autres: (v.constat.rows || []).filter(x => !x.std).map(x => x.label + ' ×' + (String(x.nb == null ? '' : x.nb).trim() || '-') + (x.croq ? ' [' + x.croq + ']' : '')).join(' ; ')}; });
    };
    let e = await etat();
    if (o && o.finAvant) e.fin = await o.finAvant(p);
    if (apres){ await p.evaluate(() => { location.hash = '#/e/' + window.__VT.S.visites[0].etudeId + '/v/' + window.__VT.S.visites[0].id; }); await p.waitForSelector('[data-act="vc-ouvrir"]');
      await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 500); await C.fermerCroquis(p); await C.pause(p, 600);
      e = {avant: e, apres: await etat()}; }
    if (o && o.reprise){ await p.evaluate(async () => { await window.__VT.ACTIONS['c-croq-fill'](); }); await C.pause(p, 600); e = {avant: e, apres: await etat()}; }
    if (o && o.fin) e.fin = await o.fin(p);
    if (notes) e.notes = notes;
    return e;
  } finally { R.ok(!A.erreurs.length, nom + ' : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}
/* Dossier commencé en v1.6.2 (le croquis comptait alors un lavabo seul en salle de bain), ouvert en v1.6.3 : un lavabo seul relié à une boîte
   (EU, ou EP pour une anomalie rangée sur une ligne), l'état laissé par la v1.6.2 recréé par prep (constat, anomalie) */
const v162 = (nom, res, prep, apres) => constatVu(nom, [['la', 'lavabo', 0, 0], ['B', 'boite', 0, -4, {res}]], [['Bl', 'la', 'B']], prep, apres);
async function depuis162(){
  /* ligne Salle de bain remplie par l'ancien croquis, que personne n'a touchée : elle suit le croquis dès l'affichage du constat */
  let e = await v162('4', 'EU', "const r = c.rows.find(x => x.id === 'evier'), s = c.rows.find(x => x.id === 'sdb'); s.nb = r.nb; s.raccord = r.raccord; s.methodes = r.methodes.slice();"
    + " r.nb = ''; r.raccord = ''; r.methodes = []; c.croqAuto.rows = {sdb: c.croqAuto.rows.evier};");
  R.ok(e.rows === 'evier ×1 EU_D' && !e.ecarts.length, '4 ligne « Salle de bain » reprise de l\'ancien croquis : suit le croquis à l\'affichage du constat : ' + e.rows + (e.ecarts.length ? ' ; écarts : ' + e.ecarts.join(' | ') : ''));
  /* anomalie du lavabo rangée en salle de bain par la v1.6.2, restée intacte : écart, puis reportée sur « Évier » à la réouverture du croquis */
  e = await v162('5', 'EP', "a.installation = 'sdb'; a.croquis = Object.assign({}, a.croquis, {auto: Object.assign({}, a.croquis.auto, {installation: 'sdb'})});", true);
  const rappel = x => x.ecarts.some(t => /ne suit pas encore le croquis de terrain/.test(t));
  R.ok(e.avant.inst === 'sdb' && rappel(e.avant) && e.apres.inst === 'evier' && !rappel(e.apres), '5 anomalie du lavabo rangée en salle de bain par la v1.6.2 : '
    + (rappel(e.avant) ? 'écart affiché' : 'aucun écart') + ', puis ' + e.apres.inst + ' à la réouverture du croquis' + (rappel(e.apres) ? ', écart resté' : ''));
  /* constat signé en v1.6.2 : il reste tel quel et le croquis n'y rappelle aucun écart */
  e = await v162('6', 'EU', "const r = c.rows.find(x => x.id === 'evier'); r.nb = ''; r.raccord = ''; r.methodes = []; c.croqAuto.rows = {}; c.signeLe = new Date().toISOString();");
  R.ok(!e.rows && !e.ecarts.length && /Constat signé/.test(e.bloc), '6 constat signé : inchangé (' + (e.rows || 'aucune ligne') + '), aucun écart rappelé' + (e.ecarts.length ? ' : ' + e.ecarts.join(' | ') : '') + ', bloc « ' + e.bloc.slice(0, 60) + ' »');
}
/* évier relié directement et lavabo d'une autre pièce qui traverse une fosse : une ligne « Évier » ×2 que le croquis juge non conforme ; le
   technicien coche le raccordement de l'évier (EU départemental) : le constat la dirait conforme, un écart le rappelle (échoue sur b0ef508).
   Témoin : deux éviers reliés directement, conformes sur le croquis comme au constat, sans écart */
async function fosseSurLigne(){
  const B = ['B', 'boite', 0, -6, {res: 'EU'}], conf = x => x.ecarts.filter(t => /non conforme sur le croquis de terrain/.test(t));
  let e = await constatVu('7', [['ev', 'evier', -4, 0], ['la', 'lavabo', 4, 0], ['F', 'fosse', 4, -3], B], [['Le', 'ev', 'B'], ['Ll', 'la', 'F'], ['Lf', 'F', 'B']],
    "c.rows.find(x => x.id === 'evier').raccord = 'EU_D';");
  R.ok(e.rows === 'evier ×2 EU_D' && conf(e).length === 1 && /Fosse septique/.test(conf(e)[0]), '7 évier direct et lavabo par une fosse, « EU départemental » coché : '
    + e.rows + ' ; ' + (conf(e)[0] || 'aucun écart de conformité'));
  e = await constatVu('8', [['e1', 'evier', -4, 0], ['e2', 'evier', 4, 0], B], [['L1', 'e1', 'B'], ['L2', 'e2', 'B']], '');
  R.ok(e.rows === 'evier ×2 EU_D' && !conf(e).length && !e.ecarts.length, '8 témoin, deux éviers reliés directement : ' + e.rows + (e.ecarts.length ? ' ; écarts : ' + e.ecarts.join(' | ') : ', aucun écart'));
}
/* Puits (m120, décision du 13 nov. 2026 : un rejet EP dans un puits est une non-conformité) : descente avant reliée à un puits. L'anomalie
   ep-puits est créée au dossier sur la ligne « Gouttière(s) avant » : ligne « non », case gestEP, sa préconisation (59). Réserve choisie au
   dossier : la ligne devient « oui », conclusion « reserves », sans rappel « non conforme sur le croquis » (60) */
async function puits(){
  const O = [['d', 'descente', 0, 0, {cote: 'avant', visitable: 'oui'}], ['W', 'puits', 0, -5]], L = [['Lw', 'd', 'W']];
  const PRE = 'Suppression du rejet dans le puits ; raccordement au branchement EP ou gestion à la parcelle';
  const ncC = x => x.ecarts.filter(t => /non conforme sur le croquis de terrain/.test(t)), vu = x => JSON.stringify({rows: x.rows, conf: x.conf, auto: x.auto, inst: x.inst,
    nc: x.nc, precos: x.precos, preco: x.preco, ecarts: x.ecarts});
  let e = await constatVu('59', O, L, '');
  R.ok(e.rows === 'gout_av ×1 PUITS' && e.conf === 'gout_av "non"' && e.auto === 'non_conformes' && e.inst === 'gout_av' && e.nc === true && /(^|,)gestEP(,|$)/.test(e.precos)
    && e.preco === PRE && !ncC(e).length, '59 descente reliée à un puits : anomalie au dossier sur la ligne « Gouttière(s) avant », « non », case gestEP, préconisation (' + vu(e) + ')');
  e = await constatVu('60', O, L, 'if (a) a.nc = false;');
  R.ok(e.rows === 'gout_av ×1 PUITS' && e.conf === 'gout_av "oui"' && e.auto === 'reserves' && e.nc === false && !ncC(e).length,
    '60 réserve choisie au dossier : ligne « oui », « Conformes avec réserves », aucun rappel « non conforme sur le croquis » (' + vu(e) + ')');
  /* 65 (relecture de m125) : deux descentes avant, vers le puits et vers un puisard (ligne sans code du formulaire : rejets différents), une
     descente arrière vers le puits (ligne PUITS, m150) : le panneau Constat de l'éditeur n'a que la phrase prudente, sans promettre « oui » ;
     réserves choisies au dossier : ligne avant sans conformité, ligne arrière « oui » */
  const O3 = [['d', 'descente', 0, 0, {cote: 'avant', visitable: 'oui'}], ['d2', 'descente', 4, 0, {cote: 'avant', visitable: 'oui'}],
    ['d3', 'descente', -4, 0, {cote: 'arriere', visitable: 'oui'}], ['W', 'puits', 0, -5], ['P', 'puisard', 4, -5]];
  const MAIN = 'Rejet dans un puits : au constat, la ligne EP suit son anomalie. « Non » si elle reste non conforme ; sinon, la conformité reste à cocher à la main.';
  e = await constatVu('65', O3, [['Lw', 'd', 'W'], ['Lp', 'd2', 'P'], ['L3', 'd3', 'W']], 'T.S.anoms.filter(x => x.visiteId === v.id).forEach(x => { x.nc = false; });', false, true);
  R.ok(e.rows === 'gout_av ×2 -, gout_ar ×1 PUITS' && e.conf === 'gout_av "", gout_ar "oui"' && e.auto === 'reserves' && (e.notes || []).indexOf(MAIN) >= 0
    && !(e.notes || []).some(t => /« oui »/.test(t)), '65 descentes avant vers le puits et un puisard, arrière vers le puits : le panneau dit « à cocher à la main », sans promettre « oui » ;'
    + ' réserves au dossier : ligne avant vide, ligne arrière « oui » (' + JSON.stringify({rows: e.rows, conf: e.conf, auto: e.auto, notes: e.notes}) + ')');
}
/* Autre destination (m125, décisions D6 et D7) : descente avant reliée à un étang aux EP non conformes, à la case MILIEU du constat. L'anomalie
   ep-exu est créée au dossier sur la ligne « Gouttière(s) avant » : ligne « non », case gestEP, sa préconisation (61). Réserve choisie au
   dossier : la ligne devient « oui », conclusion « reserves », sans rappel « non conforme sur le croquis » (62). Panneau Constat de l'éditeur
   (relecture de m125) : à la case MILIEU, la phrase promet « oui » pour une réserve (61) ; à la case « autre », la case par défaut, la ligne
   n'a pas de code du formulaire : une réserve, choisie au dossier (63) ou dans la fiche (64), n'y donne jamais « oui », la phrase ne le promet pas */
async function destination(){
  const E0 = {nom: 'Étang', ab: 'Ét', art: 'l\'', ep: 'nc', cst: 'MILIEU'};
  const O = [['d', 'descente', 0, 0, {cote: 'avant', visitable: 'oui'}], ['E', 'exutoire', 0, -5, E0]], L = [['Le', 'd', 'E']];
  const PRE = 'Suppression du rejet dans l\'étang ; raccordement au branchement EP ou gestion à la parcelle';
  const ncC = x => x.ecarts.filter(t => /non conforme sur le croquis de terrain/.test(t)), vu = x => JSON.stringify({rows: x.rows, conf: x.conf, auto: x.auto, inst: x.inst,
    nc: x.nc, precos: x.precos, preco: x.preco, ecarts: x.ecarts, notes: x.notes});
  const DIT = 'Rejet dans l\'étang : au constat, la ligne EP suit son anomalie. « Non » si elle reste non conforme';
  const OUI = DIT + ', « oui » si le dossier en fait une réserve.', MAIN = DIT + ' ; sinon, la conformité reste à cocher à la main.';
  const promet = x => (x.notes || []).some(t => /« oui »/.test(t));
  let e = await constatVu('61', O, L, '', false, true);
  R.ok(e.rows === 'gout_av ×1 MILIEU' && e.conf === 'gout_av "non"' && e.auto === 'non_conformes' && e.inst === 'gout_av' && e.nc === true && /(^|,)gestEP(,|$)/.test(e.precos)
    && e.preco === PRE && !ncC(e).length, '61 descente reliée à un étang aux EP non conformes : anomalie au dossier sur la ligne « Gouttière(s) avant », « non », case gestEP, préconisation (' + vu(e) + ')');
  R.ok((e.notes || []).indexOf(OUI) >= 0 && (e.notes || []).indexOf(MAIN) < 0, '61 panneau Constat de l\'éditeur, étang à la case MILIEU : la phrase promet « oui » si le dossier en fait une réserve ('
    + JSON.stringify(e.notes) + ')');
  e = await constatVu('62', O, L, 'if (a) a.nc = false;');
  R.ok(e.rows === 'gout_av ×1 MILIEU' && e.conf === 'gout_av "oui"' && e.auto === 'reserves' && e.nc === false && !ncC(e).length,
    '62 réserve choisie au dossier : ligne « oui », « Conformes avec réserves », aucun rappel « non conforme sur le croquis » (' + vu(e) + ')');
  const autre = q => [O[0], ['E', 'exutoire', 0, -5, Object.assign({}, E0, {cst: 'autre'}, q)]];
  e = await constatVu('63', autre({}), L, 'if (a) a.nc = false;', false, true);
  R.ok(e.rows === 'gout_av ×1 -' && e.conf === 'gout_av ""' && e.auto === 'reserves' && e.inst === 'gout_av' && e.nc === false && (e.notes || []).indexOf(MAIN) >= 0 && !promet(e),
    '63 étang à la case « autre », réserve choisie au dossier : ligne sans raccordement ni conformité ; le panneau dit « à cocher à la main », sans promettre « oui » (' + vu(e) + ')');
  e = await constatVu('64', autre({ep: 'reserve'}), L, '', false, true);
  R.ok(e.rows === 'gout_av ×1 -' && e.conf === 'gout_av ""' && e.auto === 'reserves' && e.inst === 'gout_av' && e.nc === false && (e.notes || []).indexOf(MAIN) >= 0 && !promet(e),
    '64 étang aux EP en réserve dans sa fiche, case « autre » : ligne sans raccordement ni conformité ; le panneau dit « à cocher à la main », sans promettre « oui » (' + vu(e) + ')');
}
/* ligne « Autres » saisie à la main pour un appareil que le croquis compte déjà (un lavabo dessiné, sur la ligne « Évier ») : le constat le
   compterait deux fois, un écart le rappelle. Le libellé au pluriel ou précisé (« Lavabos », « Lavabo de la salle d'eau ») passait inaperçu
   (échoue sur be1d749) ; « Lavabo » tel quel était déjà rappelé (témoin) ; une autre installation n'est pas rappelée (témoin) */
async function autresDouble(){
  const objs = [['la', 'lavabo', 0, 0], ['B', 'boite', 0, -4, {res: 'EU'}]], tr = [['Bl', 'la', 'B']];
  const dbl = x => x.ecarts.filter(t => /figure aussi au constat, sur sa propre ligne/.test(t));
  for (const [n, lab, att] of [['9', 'Lavabos', 1], ['10', 'Lavabo de la salle d\'eau', 1], ['11', 'Lavabo', 1], ['12', 'Chaudière (purge, condensat)', 0]]){
    const e = await constatVu(n, objs, tr, "c.rows.push({id: 'au1', groupe: 'EU', label: " + JSON.stringify(lab) + ", std: false, nb: '1', raccord: '', conforme: '', methodes: []});");
    R.ok(dbl(e).length === att && (!att || new RegExp('« ' + lab.replace(/[()]/g, '\\$&') + ' » \\(1\\)').test(dbl(e)[0])), n + ' ligne « ' + lab + ' » saisie à la main, lavabo dessiné : '
      + (dbl(e)[0] || 'aucun double compte rappelé') + (att ? '' : ' (témoin)'));
  }
}

/* WC à lave-mains intégré (m131 ; D4) : compté sur la ligne « WC », sans évier ; le résumé du croquis donne à cette ligne les types « WC » et
   « Lave-mains ». Une ligne « Lave-mains » saisie à la main à côté est rappelée comme un double compte (66, échoue sur 824fabf) ;
   « Lavabo du WC » l'était déjà, par le mot « WC » (67) ; « Lavabo » ne l'est pas, aucun lavabo n'est dessiné (68, témoin) */
async function laveMains(){
  const objs = [['w', 'wc', 0, 0, {lm: 'oui'}], ['B', 'boite', 0, -4, {res: 'EU'}]], tr = [['Bw', 'w', 'B']];
  const dbl = x => x.ecarts.filter(t => /figure aussi au constat, sur sa propre ligne/.test(t));
  for (const [n, lab, att] of [['66', 'Lave-mains', 1], ['67', 'Lavabo du WC', 1], ['68', 'Lavabo', 0]]){
    const e = await constatVu(n, objs, tr, "c.rows.push({id: 'au1', groupe: 'EU', label: " + JSON.stringify(lab) + ", std: false, nb: '1', raccord: '', conforme: '', methodes: []});");
    const lignes = e.rows.split(', '), wc = lignes.some(x => /^wc ×1 /.test(x)) && !lignes.some(x => /^evier /.test(x));
    R.ok(wc && dbl(e).length === att && (!att || new RegExp('« ' + lab + ' » \\(1\\)').test(dbl(e)[0])), n + ' ligne « ' + lab + ' » saisie à la main, WC + lave-mains dessiné : '
      + (dbl(e)[0] || 'aucun double compte rappelé') + (att ? '' : ' (témoin)') + ' ; lignes ' + e.rows);
  }
}

/* anomalie saisie à la main, hors croquis (aucune ligne choisie) : lignes du constat que ses mots désignent. Décision du 7 novembre 2026 : le
   lavabo se confond avec l'évier, comme sur le croquis (ligne « Évier ») ; avant, le mot « lavabo » rangeait l'anomalie en salle de bain. Sans
   ligne « Évier » comptée ni pièce nommée, aucune ligne (17) : en cas de doute, l'application n'en choisit pas, le technicien la choisit dans
   l'anomalie ; avec la pièce nommée, la ligne de la pièce (lavaboPiece : 37, 119, 120) */
async function motLavabo(){
  const A = await C.ouvrir(), p = A.p;
  try {
    const cas = [['13 « Lavabo : non siphonné »', 'Lavabo : non siphonné', '1', 'evier'],
      ['14 anomalie type « Rejet évier, lave-linge (sous-sol) et lavabo (étage) sur le réseau EP »', 'Rejet évier, lave-linge (sous-sol) et lavabo (étage) sur le réseau EP', '1', 'lavelinge+evier'],
      ['15 anomalie type « Rejet du lavabo, de la buanderie et du siphon (sous escalier) vers le réseau EP »', 'Rejet du lavabo, de la buanderie et du siphon (sous escalier) vers le réseau EP', '1', 'evier'],
      ['16 « Douche non raccordée » (témoin)', 'Douche non raccordée', '1', 'sdb'],
      ['17 « Lavabo : non siphonné », aucun évier compté', 'Lavabo : non siphonné', '0', 'aucune']];
    const vu = await p.evaluate(cas => { const T = window.__VT;
      const rows = ev => [['wc', 'WC', '1'], ['lavelinge', 'Lave-linge', '1'], ['evier', 'Évier', ev], ['sdb', 'Salle de bain (douche ou baignoire et lavabo)', '1']]
        .map(([id, label, nb]) => ({id, groupe: 'EU', label, std: true, nb, raccord: '', conforme: '', methodes: []}));
      return cas.map(k => T.anomRows({rows: rows(k[2])}, {reseau: 'EU', observation: k[1], localisation: '', installation: ''}).map(r => r.id).join('+') || 'aucune'); }, cas);
    cas.forEach((k, i) => R.ok(vu[i] === k[3], k[0] + ' : ' + vu[i] + (vu[i] === k[3] ? '' : ' (attendu ' + k[3] + ')')));
  } finally { await A.fermer(); }
}

/* m115 (L1) : anomalie saisie à la main qui nomme un lavabo et la pièce où il se trouve (dans le texte ou la localisation) : la pièce situe le
   lavabo, elle ne lie pas sa ligne (« Salle de bain », « Cuisine ») ; une douche, une baignoire ou un lave-vaisselle nommés avec lui lient
   toujours la leur (deux installations nommées, deux lignes) ; sans lavabo nommé, rien ne change ; sans ligne « Évier » comptée, m115 ne
   le rangeait sur aucune ligne, même avec une pièce nommée. Depuis m148 (D16), quand la ligne « Évier » est comptée, l'évier comme le
   lavabo : la pièce nommée avec lui le situe seulement (36, 103, 104) ; sans ligne « Évier » comptée, l'évier reste sur la ligne de sa
   pièce, comme avant (112 à 114 ; éditeur : 118), et le lavabo aussi depuis la réponse du 18 nov. 2026 (« évier ou lavabo, c'est
   pareil » : 37, 119, 120 ; éditeur : 40 ; témoins : 121 à 123, et sans pièce nommée, aucune ligne : 122) ; sans lavabo ni évier, rien ne
   change (105, 107). Lignes fictives ; dossier fictif (12 rue Fictive, Ville-Exemple) */
async function lavaboPiece(){
  const A = await C.ouvrir(), p = A.p;
  try {
    const OBS = 'Lavabo : rejet au réseau EP', SDB = 'Lavabo de la salle de bain : rejet au réseau EP';
    const cas = [['30 « ' + OBS + ' », localisation « Salle de bain »', OBS, 'Salle de bain', '1', 'evier'],
      ['31 « ' + OBS + ' », localisation « 1er étage, salle de bains »', OBS, '1er étage, salle de bains', '1', 'evier'],
      ['32 « ' + SDB + ' »', SDB, '', '1', 'evier'],
      ['33 « ' + OBS + ' », localisation « Cuisine »', OBS, 'Cuisine', '1', 'evier'],
      ['34 « Lavabo et douche de la salle de bain : rejet au réseau EP » (témoin, deux installations nommées)', 'Lavabo et douche de la salle de bain : rejet au réseau EP', '', '1', 'evier+sdb'],
      ['35 « Douche de la salle de bain : rejet au réseau EP » (témoin, sans lavabo)', 'Douche de la salle de bain : rejet au réseau EP', '', '1', 'sdb'],
      ['36 « Évier : rejet au réseau EP », localisation « Cuisine » (m148 : la ligne « Évier » seule ; échoue sur 7f750a8 : evier+cuisine)', 'Évier : rejet au réseau EP', 'Cuisine', '1', 'evier'],
      ['37 « ' + OBS + ' », localisation « Salle de bain », aucun évier compté (m148, réponse du 18 nov. 2026 ; échoue sur 7f750a8 : aucune)', OBS, 'Salle de bain', '0', 'sdb'],
      ['38 « Lavabo et lave-vaisselle de la cuisine : rejet au réseau EP » (témoin, deux installations nommées)', 'Lavabo et lave-vaisselle de la cuisine : rejet au réseau EP', '', '1', 'evier+cuisine'],
      ['47 « Salle de bain : rejet au réseau EP » (témoin, sans lavabo)', 'Salle de bain : rejet au réseau EP', '', '1', 'sdb'],
      ['48 « Rejet au réseau EP », localisation « Salle de bain » (témoin, sans lavabo)', 'Rejet au réseau EP', 'Salle de bain', '1', 'sdb'],
      /* m148 (D16) : l'évier comme le lavabo, la pièce le situe seulement */
      ['103 « Évier de la cuisine : siphon fuyard » (m148 ; échoue sur 7f750a8 : evier+cuisine)', 'Évier de la cuisine : siphon fuyard', '', '1', 'evier'],
      ['104 « Évier : siphon fuyard », localisation « Salle de bain » (m148 ; échoue sur 7f750a8 : evier+sdb)', 'Évier : siphon fuyard', 'Salle de bain', '1', 'evier'],
      ['105 « Lave-vaisselle de la cuisine : rejet au réseau EP » (témoin, sans évier)', 'Lave-vaisselle de la cuisine : rejet au réseau EP', '', '1', 'cuisine'],
      ['106 « Évier et lave-vaisselle : rejet au réseau EP » (témoin, deux installations nommées)', 'Évier et lave-vaisselle : rejet au réseau EP', '', '1', 'evier+cuisine'],
      ['107 « Cuisine : rejet au réseau EP » (témoin, sans évier)', 'Cuisine : rejet au réseau EP', '', '1', 'cuisine'],
      ['108 « Évier et douche de la salle de bain : rejet au réseau EP » (témoin, deux installations nommées)', 'Évier et douche de la salle de bain : rejet au réseau EP', '', '1', 'evier+sdb'],
      /* m148, sans ligne « Évier » comptée : l'évier reste sur la ligne de sa pièce, comme sur 7f750a8 (témoins) */
      ['112 « Évier : siphon fuyard », localisation « Cuisine », aucun évier compté (témoin, comme sur 7f750a8)', 'Évier : siphon fuyard', 'Cuisine', '0', 'cuisine'],
      ['113 « Évier de la cuisine : siphon fuyard », aucun évier compté (témoin, comme sur 7f750a8)', 'Évier de la cuisine : siphon fuyard', '', '0', 'cuisine'],
      ['114 « Évier : siphon fuyard », localisation « Salle de bain », aucun évier compté (témoin, comme sur 7f750a8)', 'Évier : siphon fuyard', 'Salle de bain', '0', 'sdb'],
      /* m148, réponse du 18 nov. 2026 (« évier ou lavabo, c'est pareil ») : sans ligne « Évier » comptée, le lavabo reste aussi sur la ligne de sa pièce */
      ['119 « ' + OBS + ' », localisation « Cuisine », aucun évier compté (m148, réponse du 18 nov. 2026 ; échoue sur 7f750a8 : aucune)', OBS, 'Cuisine', '0', 'cuisine'],
      ['120 « ' + SDB + ' », aucun évier compté (m148, réponse du 18 nov. 2026 ; échoue sur 7f750a8 : aucune)', SDB, '', '0', 'sdb'],
      ['121 « Lavabo et douche de la salle de bain : rejet au réseau EP », aucun évier compté (témoin, la douche lie sa ligne)',
        'Lavabo et douche de la salle de bain : rejet au réseau EP', '', '0', 'sdb'],
      ['122 « ' + OBS + ' », sans pièce, aucun évier compté (témoin, aucune ligne, comme 17)', OBS, '', '0', 'aucune'],
      ['123 « Lavabo et lave-vaisselle de la cuisine : rejet au réseau EP », aucun évier compté (témoin, le lave-vaisselle lie sa ligne)',
        'Lavabo et lave-vaisselle de la cuisine : rejet au réseau EP', '', '0', 'cuisine']];
    const vu = await p.evaluate(cas => { const T = window.__VT;
      const rows = ev => [['wc', 'WC', '1'], ['evier', 'Évier', ev], ['sdb', 'Salle de bain (douche ou baignoire et lavabo)', '1'], ['cuisine', 'Cuisine (évier, lave-vaisselle)', '1']]
        .map(([id, label, nb]) => ({id, groupe: 'EU', label, std: true, nb, raccord: '', conforme: '', methodes: []}));
      return cas.map(k => T.anomRows({rows: rows(k[3])}, {reseau: 'EU', observation: k[1], localisation: k[2], installation: ''}).map(r => r.id).join('+') || 'aucune'); }, cas);
    cas.forEach((k, i) => R.ok(vu[i] === k[4], k[0] + ' : ' + vu[i] + (vu[i] === k[4] ? '' : ' (attendu ' + k[4] + ')')));
    /* constat de l'écran (WC, évier, salle de bain comptés) : la seule anomalie, celle du lavabo en salle de bain, ne rend non conforme que
       la ligne « Évier » */
    await C.etudeEtDossier(p);
    const E = await p.evaluate(OBS => { const T = window.__VT, v = T.S.visites[0]; v.constat = T.constatEval(v, []).c;
      v.constat.rows.forEach(x => { if (x.id === 'wc' || x.id === 'evier' || x.id === 'sdb') x.nb = '1'; });
      const a = {id: 'a-l1', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: OBS, preconisation: 'Raccorder le lavabo au réseau EU', localisation: 'Salle de bain',
        installation: '', categorie: 'autre', photos: [], createdAt: '2026-11-08T08:00:00.000Z', updatedAt: '2026-11-08T08:00:00.000Z'};
      const r = T.constatEval(v, [a]); return {non: r.rows.filter(x => x.conf === 'non').map(x => x.r.id).join('+') || 'aucune', concl: r.conclusion}; }, OBS);
    R.ok(E.non === 'evier', '39 constat (WC, évier, salle de bain comptés), « ' + OBS + ' » en salle de bain : lignes non conformes ' + E.non
      + (E.non === 'evier' ? '' : ' (attendu evier seule)') + ', conclusion ' + E.concl);
    /* 40, éditeur de l'anomalie, sans évier compté (Salle de bain comptée) : la ligne de la pièce, comme 118 pour la cuisine (réponse du 18
       nov. 2026 : « évier ou lavabo, c'est pareil » ; échoue sur 7f750a8 : « Automatique, aucune trouvée », la règle de m115) */
    const SB = 'Automatique : Salle de bain (douche ou baignoire et lavabo)';
    await p.evaluate(OBS => { const T = window.__VT, v = T.S.visites[0];
      v.constat.rows.forEach(x => { if (x.id === 'evier') x.nb = ''; });
      const a = {id: 'a-l1e', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: OBS, preconisation: '', localisation: 'Salle de bain', photos: [], photoNonRequise: true,
        createdAt: '2026-11-08T08:00:00.000Z', updatedAt: '2026-11-08T08:00:00.000Z'};
      T.S.anoms.push(a); location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/a/' + a.id; }, OBS);
    await p.waitForSelector('select[data-af="installation"]', {timeout: 10000}); await C.pause(p, 300);
    const opt = await p.evaluate(() => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'aucune option'; });
    R.ok(opt === SB, '40 éditeur de l\'anomalie, « ' + OBS + ' » en salle de bain, aucun évier compté, Salle de bain comptée (m148, réponse du 18 nov. 2026 ; '
      + 'échoue sur 7f750a8 : « Automatique, aucune trouvée ») : ' + JSON.stringify(opt) + (opt === SB ? '' : ' (attendu « ' + SB + ' »)'));
    /* 118 (m148), éditeur : « Évier : siphon fuyard » en cuisine, Cuisine comptée sans ligne « Évier » : la ligne de la pièce, comme sur 7f750a8 */
    const EV = 'Évier : siphon fuyard', CU = 'Automatique : Cuisine (évier, lave-vaisselle)';
    await p.evaluate(EV => { const T = window.__VT, v = T.S.visites[0];
      v.constat.rows.forEach(x => { if (x.id === 'cuisine') x.nb = '1'; });
      const a = {id: 'a-l2e', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: EV, preconisation: '', localisation: 'Cuisine', photos: [], photoNonRequise: true,
        createdAt: '2026-11-18T08:00:00.000Z', updatedAt: '2026-11-18T08:00:00.000Z'};
      T.S.anoms.push(a); location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/a/' + a.id; }, EV);
    await p.waitForFunction(EV => { const t = document.querySelector('textarea[data-af="observation"]'); return !!t && t.value === EV && !!document.querySelector('select[data-af="installation"]'); },
      EV, {timeout: 10000});
    await C.pause(p, 300);
    const opt2 = await p.evaluate(() => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'aucune option'; });
    R.ok(opt2 === CU, '118 éditeur de l\'anomalie, « ' + EV + ' » en cuisine, Cuisine comptée sans ligne « Évier » : ' + JSON.stringify(opt2)
      + (opt2 === CU ? '' : ' (attendu « ' + CU + ' », comme sur 7f750a8)'));
  } finally { R.ok(!A.erreurs.length, 'lavabo et pièce : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m148 : constat de l'écran et PDF du constat lus ensemble. constatEval : lignes non conformes, conformité des lignes comptées, conclusion,
   ce qui a changé depuis la signature (change), et ce qui serait dit changé si l'anomalie était supprimée (sansAnom : constatEval sans
   anomalie) ; rappels « changé depuis la signature » d'issuesOf et de l'écran ; marques du gel (mep : présentation ; mots : m210) ; écran : boutons Oui
   et Non pressés et anomalie liée des lignes lues, conclusion pressée, bandeau du constat signé ; PDF : croix de leurs rangées (bandes
   entre les traits du tableau, comme tablePdf ; croix sous « Oui », sous « Non » ou de raccordement). sansModule : croquis absent, le
   module retiré le temps de la lecture (écran non lu). lignes : les lignes lues, [id, début de leur libellé au PDF, sans accents] :
   « Évier » et « Cuisine » d'office (LIGNES_EV), « Évier » et « Salle de bain » pour le lavabo (LIGNES_LA, réponse du 18 nov. 2026) */
const LIGNES_EV = [['evier', 'Evier'], ['cuisine', 'Cuisine']], LIGNES_LA = [['evier', 'Evier'], ['sdb', 'Salle de bain']];
const lireEvier = (p, sansModule, lignes) => p.evaluate(async ([sm, LG]) => {
  const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id), M = Object.getOwnPropertyDescriptor(window, 'VCroquis');
  const J0 = window.jspdf.jsPDF, tx = [], ln = [], page = d => { try { return d.internal.getCurrentPageInfo().pageNumber; } catch (e){ return 0; } };
  const W = function(){ const d = new J0(...arguments), ot = d.text, ol = d.line;
    d.text = function(t, x, y){ tx.push({t: [].concat(t).join(' '), x, y, pg: page(d)}); return ot.apply(d, arguments); };
    d.line = function(x1, y1, x2, y2){ ln.push({x1, y1, x2, y2, pg: page(d)}); return ol.apply(d, arguments); };
    return d; };
  W.API = J0.API; window.jspdf.jsPDF = W;
  /* module retiré sans passer par le crochet de commun.js (son setter), puis remis tel quel */
  if (sm) Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true});
  let E, E0, pret, rappels;
  try { pret = !!(T.S.croq && T.S.croq.actif && window.VCroquis && window.VCroquis.editeur && window.VCroquis.reconcilier); E = T.constatEval(v, L); E0 = T.constatEval(v, []);
    rappels = T.issuesOf(v, L).map(x => x.msg); await T.constatPdfBlob(v); }
  finally { window.jspdf.jsPDF = J0; if (sm){ if (M) Object.defineProperty(window, 'VCroquis', M); else delete window.VCroquis; } }
  if (!sm) rappels = rappels.concat([...document.querySelectorAll('.inline-warn')].map(x => x.textContent.trim()));
  rappels = rappels.filter(t => /changé depuis la signature/.test(t));
  const sa = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const ys = ln.filter(l => l.pg === 1 && l.x1 === 65 && l.x2 === 544 && l.y1 === l.y2 && l.y1 > 401.99 && l.y1 < 620.51).map(l => l.y1).sort((a, b) => a - b);
  const oui = tx.filter(r => r.pg === 1 && r.t === 'Oui' && r.y < 402).pop(), non = tx.filter(r => r.pg === 1 && r.t === 'Non' && r.y < 402).pop();
  const croix = debut => {
    const r0 = tx.find(r => r.pg === 1 && Math.abs(r.x - 70.8) < 0.01 && r.y > 402 && r.y < 620.5 && sa(r.t).indexOf(debut) === 0);
    const i = r0 ? ys.findIndex((y, k) => k < ys.length - 1 && r0.y > y && r0.y < ys[k + 1]) : -1;
    if (i < 0 || !oui || !non) return 'rangée introuvable';
    return tx.filter(r => r.pg === 1 && r.t === 'X' && r.y > ys[i] && r.y < ys[i + 1]).map(r => Math.abs(r.x - oui.x) < 3 ? 'Oui' : Math.abs(r.x - non.x) < 3 ? 'Non' : 'raccordement').join(', ') || 'aucune';
  };
  const ligne = id => { const b = document.querySelector('[data-act="c-conf"][data-row="' + id + '"]'), el = b && b.closest('.inst'), a = el && el.querySelector('.inst-a');
    return !el ? 'absente' : ([...el.querySelectorAll('[data-act="c-conf"][aria-pressed="true"]')].map(x => x.dataset.v).join('') || '-') + (a ? ' (' + a.textContent.trim() + ')' : ''); };
  const F = v.constat.fige;
  return {pret, non: E.rows.filter(x => x.conf === 'non').map(x => x.r.id).join('+') || 'aucune', concl: E.conclusion, change: E.changeWhy || [], signe: !!v.constat.signeLe,
    sansAnom: E0.changeWhy || [], rappels, mep: !F ? 'sans gel' : F.mep === undefined ? 'absente' : F.mep, mots: !F ? 'sans gel' : F.mots === undefined ? 'absente' : F.mots,
    conf: E.rows.filter(x => String(x.r.nb || '').trim()).map(x => x.r.id + ' ' + (x.conf || '-')).join(', '),
    lignes: v.constat.rows.filter(x => String(x.nb || '').trim()).map(x => x.id + ' ×' + x.nb + ' ' + (x.raccord || '-') + ' ' + (x.conforme || '-')).join(', '),
    ecran: sm ? null : Object.assign(Object.fromEntries(LG.map(l => [l[0], ligne(l[0])])), {verrou: !!document.querySelector('.lockbar'),
      concl: [...document.querySelectorAll('[data-act="c-concl"][aria-pressed="true"]')].map(x => x.dataset.v).join(',') || '-'}),
    pdf: Object.fromEntries(LG.map(l => [l[0], croix(l[1])]))};
}, [!!sansModule, lignes || LIGNES_EV]);
/* aides de evierPiece et de lavaboConstat (m148). croixOk : croix d'une rangée lue au PDF (s) sous « Oui » ou sous « Non » (v), pas sous
   l'autre ; lieeA : ce que l'écran du constat montre d'une ligne non conforme par l'anomalie obs, liée à elle */
const croixOk = (s, v) => s.split(', ').indexOf(v) >= 0 && s.split(', ').indexOf(v === 'Oui' ? 'Non' : 'Oui') < 0;
const lieeA = obs => 'non (Anomalie liée : ' + obs + ')';
/* constat non signé, une pièce seule comptée (sans ligne « Évier ») : sa ligne non conforme avec l'anomalie liée, conclusion « Non
   conformes », au constat de l'écran (sauf croquis absent) comme au PDF ; la ligne « Évier », non comptée, affichée sans réponse ni
   anomalie liée (« - ») et imprimée sans croix (« aucune » : une rangée introuvable ou une croix de raccordement ne passent pas) */
const pieceSeule = (e, piece, obs) => e.non === piece && e.conf === piece + ' non' && e.concl === 'non_conformes' && !e.signe
  && (!e.ecran || (e.ecran.evier === '-' && e.ecran[piece] === lieeA(obs) && e.ecran.concl === 'non_conformes'))
  && croixOk(e.pdf[piece], 'Non') && e.pdf.evier === 'aucune';
/* constat signé : lignes comptées (×1, EU direct) et leur réponse (conf : {id: 'oui' ou 'non'}, dans l'ordre du constat) gardées,
   conclusion « Non conformes », rien n'est dit changé ; à l'écran, le bandeau du constat signé et ce que montre chaque ligne comptée
   (ecran : boutons pressés, anomalie liée) ; au PDF, la croix de sa réponse ; une ligne lue non comptée (l'évier, pour le lavabo) :
   affichée sans réponse ni anomalie liée (« - »), imprimée sans croix (« aucune »), comme pieceSeule */
const signeVu = (e, conf, ecran) => { const ids = Object.keys(conf);
  return e.signe && e.lignes === ids.map(id => id + ' ×1 EU_D -').join(', ') && e.conf === ids.map(id => id + ' ' + conf[id]).join(', ')
    && e.concl === 'non_conformes' && !e.change.length && !e.rappels.length && !!e.ecran && e.ecran.verrou && e.ecran.concl === 'non_conformes'
    && Object.keys(e.pdf).every(id => conf[id] ? e.ecran[id] === ecran[id] && croixOk(e.pdf[id], conf[id] === 'oui' ? 'Oui' : 'Non')
      : e.ecran[id] === '-' && e.pdf[id] === 'aucune'); };
/* constat non signé, lignes attendues : {id : 'oui', 'non' (anomalie liée) ou ''}, à l'écran (sauf croquis absent) comme au PDF, dans l'ordre du constat (202, 221) */
const bon = (e, obs, conf) => e.conf === Object.keys(conf).map(id => id + ' ' + (conf[id] || '-')).join(', ') && !e.signe && Object.keys(conf).every(id => {
  const c = conf[id], x = e.ecran && e.ecran[id]; return (c ? croixOk(e.pdf[id], c === 'oui' ? 'Oui' : 'Non') : e.pdf[id] === 'raccordement') && (!e.ecran || (c === 'non' ? x === lieeA(obs) : c ? x === 'oui' : /^-/.test(x))); });
const vuEvier = e => JSON.stringify({non: e.non, conf: e.conf, concl: e.concl, change: e.change, rappels: e.rappels, mep: e.mep, mots: e.mots, ecran: e.ecran, pdf: e.pdf});
/* dossier visité, les lignes ids comptées une fois et raccordées en EU direct, l'anomalie a saisie à la main (EU, sans installation
   choisie), puis le constat affiché (109, 124) */
const constatAnomalie = (p, ids, a) => p.evaluate(([ids, a]) => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; v.constat = T.constatEval(v, []).c;
  v.constat.rows.forEach(x => { if (ids.indexOf(x.id) >= 0){ x.nb = '1'; x.raccord = 'EU_D'; } });
  T.S.anoms.push(Object.assign({etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', installation: '', categorie: 'autre', photos: [], photoNonRequise: true,
    createdAt: '2026-11-18T08:00:00.000Z', updatedAt: '2026-11-18T08:00:00.000Z'}, a));
  location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; }, [ids, a])
  .then(() => p.waitForSelector('[data-act="c-conf"][data-row="' + ids[ids.length - 1] + '"]')).then(() => C.pause(p, 600));
/* croquis activé ou désactivé dans les Réglages, comme le cas 52 */
const reglageCroquis = (p, actif) => p.evaluate(a => { const T = window.__VT; T.S.croq.actif = a; T.VC_RESUMES.clear(); T.render(); }, actif).then(() => C.pause(p, 600));
/* constat signé par cette version (geste « c-lock », marque de la v1.7.2 : signer), puis affiché (116, 127) */
const signerAffiche = p => signer(p).then(() => p.evaluate(() => window.__VT.render())).then(() => C.pause(p, 600));
/* gel de la v1.7.1 simulé sur celui de cette version (111, 128) : marque retirée, la réponse de la ligne id posée comme la base la
   calculait */
const gelV171 = (p, id, conf) => p.evaluate(async ([id, conf]) => { const T = window.__VT, c = T.S.visites[0].constat; delete c.fige.mep; c.fige.conf[id] = conf;
  await T.flushSaves(); T.render(); }, [id, conf]).then(() => C.pause(p, 600));
/* page du dossier : sa ligne « Signé le … » (111, 128) */
const pageSigneLe = p => p.evaluate(() => new Promise(ok => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id;
  setTimeout(() => { const t = document.body.innerText, i = t.indexOf('Signé le'); ok(i < 0 ? 'Signé le : introuvable' : t.slice(i, i + 120).split('\n')[0]); }, 800); }));
/* m148 (réponse du 16 nov. 2026 à pr12-10, choix b ; décision D16 et réponse S2 b de `.claude/conception-v172.md`) : anomalie saisie à la
   main « Évier : siphon fuyard », localisation « Cuisine », Évier et Cuisine comptés et raccordés en EU direct. Constat de l'écran et PDF
   du constat : seule la ligne « Évier » est non conforme, la ligne « Cuisine » conforme, sans anomalie liée ; croquis activé (109), puis
   désactivé dans les Réglages, puis absent (110). Sans ligne « Évier » comptée (Cuisine seule), l'évier reste sur la ligne de sa pièce,
   comme sur 7f750a8 : Cuisine non conforme, avec l'anomalie liée, croquis activé, désactivé ou absent (115 ; le lavabo de même depuis la
   réponse du 18 nov. 2026 : lavaboConstat, 124 à 131). Constat signé par cette version (marque de la v1.7.2) : gel de la ligne « Cuisine »
   « oui », rien n'est dit changé (116). Constat signé avant la v1.7.2 (gel de la v1.7.1 simulé : sans marque, la ligne « Cuisine » « non »
   comme la base la calculait) : lignes, boutons, anomalies liées, croix du PDF et conclusion gardés, et rien n'est dit changé depuis la
   signature, ni par constatEval, ni par issuesOf, ni à l'écran du constat, ni sur la page du dossier (111). Pour ces deux gels, l'anomalie
   supprimée après la signature est toujours signalée (117, témoin). Dossier fictif (12 rue Fictive, Ville-Exemple).
   m163 : formulaire complet rangé, le défaut étant le délesté */
const EV_CU = 'Évier : siphon fuyard';
async function evierPiece(){
  const A = await C.ouvrir(), p = A.p, LIEE = lieeA(EV_CU);
  /* lignes vues sans signature : Évier seule non conforme, Cuisine conforme sans anomalie liée, conclusion « Non conformes », au constat
     de l'écran (sauf croquis absent) comme au PDF du constat */
  const seule = e => e.non === 'evier' && e.conf === 'evier non, cuisine oui' && e.concl === 'non_conformes' && !e.signe
    && (!e.ecran || (e.ecran.evier === LIEE && e.ecran.cuisine === 'oui' && e.ecran.concl === 'non_conformes'))
    && croixOk(e.pdf.evier, 'Non') && croixOk(e.pdf.cuisine, 'Oui');
  try {
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet'); /* m163 : formulaire complet rangé, le défaut étant le délesté */
    await constatAnomalie(p, ['evier', 'cuisine'], {id: 'a-ev1', observation: EV_CU, preconisation: 'Remplacer le siphon de l\'évier', localisation: 'Cuisine'});
    const e109 = await lireEvier(p);
    R.ok(e109.pret && seule(e109), '109 « ' + EV_CU + ' », localisation « Cuisine », Évier et Cuisine comptés, croquis activé : seule la ligne « Évier » est non '
      + 'conforme, au constat de l\'écran et au PDF du constat (échoue sur 7f750a8 : Évier et Cuisine) (' + vuEvier(e109) + ')');
    await reglageCroquis(p, false);
    const e110 = await lireEvier(p);
    R.ok(!e110.pret && seule(e110), '110 croquis désactivé dans les Réglages : la même chose (échoue sur 7f750a8) (' + vuEvier(e110) + ')');
    await reglageCroquis(p, true);
    const e110b = await lireEvier(p, true);
    R.ok(!e110b.pret && seule(e110b), '110 croquis absent (module du croquis retiré le temps de la lecture, croquis activé dans les Réglages) : la même chose, '
      + 'par constatEval et au PDF du constat (échoue sur 7f750a8) (' + vuEvier(e110b) + ')');
    /* 115 : Cuisine seule comptée (« Cuisine (évier, lave-vaisselle) », un seul objet pour la pièce) : l'évier reste sur la ligne de sa pièce */
    await p.evaluate(() => { const T = window.__VT; T.S.visites[0].constat.rows.forEach(x => { if (x.id === 'evier'){ x.nb = ''; x.raccord = ''; } }); T.render(); });
    await C.pause(p, 600);
    const e115 = await lireEvier(p);
    R.ok(e115.pret && pieceSeule(e115, 'cuisine', EV_CU), '115 « ' + EV_CU + ' », localisation « Cuisine », Cuisine seule comptée (aucun évier compté), croquis '
      + 'activé : la ligne « Cuisine » est non conforme, avec l\'anomalie liée, à l\'écran et au PDF du constat, comme sur 7f750a8 (' + vuEvier(e115) + ')');
    await reglageCroquis(p, false);
    const e115b = await lireEvier(p);
    R.ok(!e115b.pret && pieceSeule(e115b, 'cuisine', EV_CU), '115 croquis désactivé dans les Réglages : la même chose (' + vuEvier(e115b) + ')');
    await reglageCroquis(p, true);
    const e115c = await lireEvier(p, true);
    R.ok(!e115c.pret && pieceSeule(e115c, 'cuisine', EV_CU), '115 croquis absent : la même chose, par constatEval et au PDF du constat (' + vuEvier(e115c) + ')');
    await p.evaluate(() => { const T = window.__VT; T.S.visites[0].constat.rows.forEach(x => { if (x.id === 'evier'){ x.nb = '1'; x.raccord = 'EU_D'; } }); T.render(); });
    await C.pause(p, 600);
    /* 116 : constat signé par cette version (geste « c-lock », marque de la v1.7.2) : le gel range l'anomalie comme le constat non signé */
    await signerAffiche(p);
    const e116 = await lireEvier(p);
    R.ok(e116.mep === 2 && signeVu(e116, {evier: 'non', cuisine: 'oui'}, {evier: LIEE, cuisine: 'oui'}), '116 constat signé par cette version (marque de la v1.7.2) '
      + 'avec « ' + EV_CU + ' » localisée « Cuisine » : gel de la ligne « Cuisine » « oui », ligne « Évier » seule non conforme, rien n\'est dit changé depuis la '
      + 'signature (échoue sur 7f750a8 : gel « non ») (' + vuEvier(e116) + ')');
    /* 111 : constat signé avant la v1.7.2 : gel de la v1.7.1, sans marque, la ligne « Cuisine » « non » (la base range l'anomalie sur Évier et
       Cuisine) ; simulé ici sur le gel de 116 */
    await gelV171(p, 'cuisine', 'non');
    const e111 = await lireEvier(p), page111 = await pageSigneLe(p);
    R.ok(e111.mep === 'absente' && signeVu(e111, {evier: 'non', cuisine: 'non'}, {evier: LIEE, cuisine: LIEE}) && /^Signé le /.test(page111)
      && !/changé depuis la signature/.test(page111),
      '111 constat signé avant la v1.7.2 (gel de la v1.7.1 simulé : sans marque, la ligne « Cuisine » « non ») avec « ' + EV_CU + ' » localisée « Cuisine » : '
      + 'lignes, boutons, anomalies liées, croix du PDF et conclusion « Non conformes » gardés ; rien n\'est dit changé depuis la signature (constatEval, '
      + 'issuesOf, écran du constat, page du dossier) (échoue sans la règle de la v1.7.1 pour ce constat : « installations ou anomalies ») ('
      + vuEvier(e111) + ' ; page du dossier : ' + JSON.stringify(page111) + ')');
    const ia = w => w.indexOf('installations ou anomalies') >= 0;
    R.ok(ia(e116.sansAnom) && ia(e111.sansAnom), '117 anomalie supprimée après la signature : le dossier est dit changé (installations ou anomalies), signé par '
      + 'cette version (' + e116.sansAnom.join(', ') + ') comme avant la v1.7.2 (' + e111.sansAnom.join(', ') + ') (témoin)');
  } catch (err){ R.ok(false, '109 à 117 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '109 à 117 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}
/* m148, réponse du 18 nov. 2026 (« évier ou lavabo, c'est pareil ») : anomalie saisie à la main « Lavabo : siphon fuyard », localisation
   « Salle de bain », Salle de bain comptée et raccordée en EU direct, sans ligne « Évier » comptée : le lavabo reste sur la ligne de sa
   pièce, comme l'évier (115). Constat de l'écran et PDF du constat : la ligne « Salle de bain » est non conforme, avec l'anomalie liée,
   croquis activé (124), désactivé dans les Réglages (125), absent (126) ; 124 à 126 échouent sur 7f750a8 (« Salle de bain » conforme,
   l'anomalie sur aucune ligne). Constat signé par cette version (marque de la v1.7.2) : gel de la ligne « Salle de bain » « non », rien
   n'est dit changé (127 ; échoue sur 7f750a8 : gel « oui »). Constat signé avant la v1.7.2 (gel de la v1.7.1 simulé : sans marque, la
   ligne « Salle de bain » « oui » comme la base la calculait) : la règle d'alors, ligne conforme sans anomalie liée, croix du PDF sous
   « Oui », conclusion « Non conformes », et rien n'est dit changé depuis la signature, ni par constatEval, ni par issuesOf, ni à l'écran
   du constat, ni sur la page du dossier (128, témoin, comme sur 7f750a8). Pour ces deux gels, l'anomalie supprimée après la signature est
   toujours signalée, au moins par les observations (129, témoin). Éditeur de l'anomalie : l'option « Automatique » nomme la ligne où le
   constat signé la range, « Salle de bain » avec la marque (130 ; échoue sur 7f750a8 : « Automatique, aucune trouvée »), aucune pour le
   gel de la v1.7.1, comme en v1.7.1 (131, témoin sur 7f750a8). Dossier fictif (12 rue Fictive, Ville-Exemple).
   m163 : formulaire complet rangé, le défaut étant le délesté */
const LA_SDB = 'Lavabo : siphon fuyard';
async function lavaboConstat(){
  const A = await C.ouvrir(), p = A.p, lire = sm => lireEvier(p, sm, LIGNES_LA);
  const SB = 'Automatique : Salle de bain (douche ou baignoire et lavabo)', AUCUNE = 'Automatique, aucune trouvée';
  /* éditeur de l'anomalie a-la1 ouvert : texte de l'option « Automatique » de son installation du constat (130, 131) */
  const optionAuto = () => p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/a/a-la1'; })
    .then(() => p.waitForSelector('select[data-af="installation"]', {timeout: 10000})).then(() => C.pause(p, 300))
    .then(() => p.evaluate(() => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'aucune option'; }));
  try {
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet'); /* m163 : formulaire complet rangé, le défaut étant le délesté */
    await constatAnomalie(p, ['sdb'], {id: 'a-la1', observation: LA_SDB, preconisation: 'Remplacer le siphon du lavabo', localisation: 'Salle de bain'});
    const e124 = await lire();
    R.ok(e124.pret && pieceSeule(e124, 'sdb', LA_SDB), '124 « ' + LA_SDB + ' », localisation « Salle de bain », Salle de bain comptée sans ligne « Évier », '
      + 'croquis activé : la ligne « Salle de bain » est non conforme, avec l\'anomalie liée, au constat de l\'écran et au PDF du constat (réponse du 18 nov. '
      + '2026 ; échoue sur 7f750a8 : « Salle de bain » conforme) (' + vuEvier(e124) + ')');
    await reglageCroquis(p, false);
    const e125 = await lire();
    R.ok(!e125.pret && pieceSeule(e125, 'sdb', LA_SDB), '125 croquis désactivé dans les Réglages : la même chose (échoue sur 7f750a8) (' + vuEvier(e125) + ')');
    await reglageCroquis(p, true);
    const e126 = await lire(true);
    R.ok(!e126.pret && pieceSeule(e126, 'sdb', LA_SDB), '126 croquis absent (module du croquis retiré le temps de la lecture, croquis activé dans les Réglages) : '
      + 'la même chose, par constatEval et au PDF du constat (échoue sur 7f750a8) (' + vuEvier(e126) + ')');
    /* 127 : constat signé par cette version : le gel range l'anomalie comme le constat non signé */
    await signerAffiche(p);
    const e127 = await lire();
    R.ok(e127.mep === 2 && signeVu(e127, {sdb: 'non'}, {sdb: lieeA(LA_SDB)}), '127 constat signé par cette version (marque de la v1.7.2) avec « ' + LA_SDB + ' » '
      + 'localisée « Salle de bain », sans ligne « Évier » : gel de la ligne « Salle de bain » « non », avec l\'anomalie liée, rien n\'est dit changé depuis la '
      + 'signature (échoue sur 7f750a8 : gel « oui ») (' + vuEvier(e127) + ')');
    /* 130 : éditeur de l'anomalie de ce constat signé : l'option « Automatique » nomme la ligne où le gel la range */
    const o130 = await optionAuto();
    R.ok(o130 === SB, '130 éditeur de l\'anomalie, constat signé par cette version (marque de la v1.7.2), « ' + LA_SDB + ' » localisée « Salle de bain », sans '
      + 'ligne « Évier » : ' + JSON.stringify(o130) + ', la ligne où le constat signé la range (échoue sur 7f750a8 : « Automatique, aucune trouvée »)'
      + (o130 === SB ? '' : ' (attendu « ' + SB + ' »)'));
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
    await p.waitForSelector('[data-act="c-conf"][data-row="sdb"]'); await C.pause(p, 600);
    /* 128 : constat signé avant la v1.7.2 : gel de la v1.7.1, sans marque, la ligne « Salle de bain » « oui » (la base ne range l'anomalie sur
       aucune ligne) ; simulé ici sur le gel de 127 (l'éditeur ouvert pour 130 n'y change rien) */
    await gelV171(p, 'sdb', 'oui');
    const e128 = await lire(), page128 = await pageSigneLe(p);
    R.ok(e128.mep === 'absente' && signeVu(e128, {sdb: 'oui'}, {sdb: 'oui'}) && /^Signé le /.test(page128) && !/changé depuis la signature/.test(page128),
      '128 constat signé avant la v1.7.2 (gel de la v1.7.1 simulé : sans marque, la ligne « Salle de bain » « oui ») avec « ' + LA_SDB + ' » localisée « Salle '
      + 'de bain » : la règle d\'alors, ligne conforme sans anomalie liée, croix du PDF sous « Oui », conclusion « Non conformes » ; rien n\'est dit changé depuis '
      + 'la signature (constatEval, issuesOf, écran du constat, page du dossier), aucun rappel (témoin, comme sur 7f750a8) (' + vuEvier(e128) + ' ; page du '
      + 'dossier : ' + JSON.stringify(page128) + ')');
    const dit = w => w.indexOf('observations') >= 0;
    R.ok(dit(e127.sansAnom) && dit(e128.sansAnom), '129 anomalie supprimée après la signature : le dossier est dit changé, signé par cette version ('
      + e127.sansAnom.join(', ') + ') comme avant la v1.7.2 (' + e128.sansAnom.join(', ') + ') (témoin)');
    /* 131 : éditeur de l'anomalie du constat signé avant la v1.7.2 : la ligne d'alors, aucune, comme en v1.7.1 et comme son constat */
    const o131 = await optionAuto();
    R.ok(o131 === AUCUNE, '131 éditeur de l\'anomalie, constat signé avant la v1.7.2 (gel de la v1.7.1 simulé), « ' + LA_SDB + ' » localisée « Salle de bain », '
      + 'sans ligne « Évier » : ' + JSON.stringify(o131) + ', comme en v1.7.1 : le constat signé ne la range sur aucune ligne (témoin sur 7f750a8 ; échoue sans '
      + 'la règle de la v1.7.1 dans l\'éditeur : « ' + SB + ' »)' + (o131 === AUCUNE ? '' : ' (attendu « ' + AUCUNE + ' »)'));
  } catch (err){ R.ok(false, '124 à 131 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '124 à 131 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m210 (section m210 de `.claude/conception-mineurs.md`, décisions D1 à D5, scénarios T1 à T6) : anomalie saisie à la main dont le texte
   ou la localisation nomme la pièce autrement : « SDB » (« S.D.B. », « sdb »), « salle(s) d'eau » (apostrophe droite ou celle du clavier
   de l'iPad), « salles de bain(s) », « cuisines ». Rangement seul (anomRows, constat non signé) : ligne de la pièce (172, T1 et T2) ;
   nommée avec un lavabo ou un évier, la pièce le situe seulement quand la ligne « Évier » est comptée, sinon ligne de la pièce, comme pour
   « salle de bain » et « cuisine » (m115, m148 : 173, T3 ; témoin : une douche nommée avec lui lie sa ligne) ; témoins inchangés :
   « Bain », « Eau stagnante », « Salle », « Salle d'attente » seuls, une anomalie EP qui nomme la salle d'eau ou la salle de bain : aucune
   ligne (174, T5). Constat (Salle de bain comptée sans ligne « Évier ») et l'anomalie « Siphon fuyard » localisée « SDB » : la ligne
   « Salle de bain » est non conforme, avec l'anomalie liée, à l'écran comme au PDF du constat, croquis activé (175, T1), désactivé dans
   les Réglages, puis absent (176, T6 ; D4) ; l'éditeur de l'anomalie propose « Automatique : Salle de bain (…) » (177, D2). Constat signé
   par cette version (geste « c-lock ») : marque des mots notée (c.fige.mots : 1 ; 2 depuis m215 ; 3 depuis m223 ; 4 depuis m235 ; 5 depuis m240), gel de la ligne « Salle de bain » « non », rien de
   « changé », même option dans l'éditeur (178, T4). Constat signé avant m210 (gel d'alors simulé sur celui de 178 : marque des mots
   retirée, présentation de la v1.7.2 gardée, « Salle de bain » « oui » comme le code d'avant la gelait) : les mots d'avant, ligne conforme
   sans anomalie liée, croix sous « Oui », rien de « changé » (constatEval, issuesOf, écran du constat, page du dossier), « Automatique,
   aucune trouvée » dans l'éditeur (179, T4, D3 ; témoin). Reprise (D6, T7) : nommée avec un WC ou un lave-linge dont la ligne est comptée,
   la pièce le situe seulement quand les seuls mots de m210 la nomment (ceux d'avant : les deux lignes, v1.5.1, signé avec la marque 1 depuis m215), au rangement comme au constat (constatEval) ; signé sans la marque des mots : rangement d'avant (180).
   Dossier fictif (12 rue Fictive, Ville-Exemple) ; formulaire complet rangé (m163) */
const SF = 'Siphon fuyard';
async function pieceAutrement(){
  const A = await C.ouvrir(), p = A.p, lire = sm => lireEvier(p, sm, LIGNES_LA), LIEE = lieeA(SF);
  const SB = 'Automatique : Salle de bain (douche ou baignoire et lavabo)', AUCUNE = 'Automatique, aucune trouvée';
  /* éditeur de l'anomalie a-sdb1 ouvert : texte de l'option « Automatique » de son installation du constat (177 à 179) */
  const optionAuto = () => p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/a/a-sdb1'; })
    .then(() => p.waitForSelector('select[data-af="installation"]', {timeout: 10000})).then(() => C.pause(p, 300))
    .then(() => p.evaluate(() => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'aucune option'; }));
  /* retour au constat de l'écran (lireEvier en lit les lignes) */
  const auConstat = () => p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; })
    .then(() => p.waitForSelector('[data-act="c-conf"][data-row="sdb"]')).then(() => C.pause(p, 600));
  try {
    /* [cas, observation, localisation, ligne « Évier » comptée, réseau, lignes attendues(, options de 180)] ; APO : apostrophe du clavier de l'iPad */
    const APO = 'Fuite en salle d\u2019eau', LA = 'Lavabo : siphon fuyard', EV = 'Évier : siphon fuyard', LLR = 'Lave-linge : rejet au réseau EP', WCR = 'WC : rejet au réseau EP';
    const cas = [['172 (T1) « ' + SF + ' », localisation « SDB », évier compté', SF, 'SDB', '1', 'EU', 'sdb'],
      ['172 (T1) « ' + SF + ' », localisation « SDB », aucun évier compté', SF, 'SDB', '0', 'EU', 'sdb'],
      ['172 (T2) « Fuite en salle d\'eau »', 'Fuite en salle d\'eau', '', '1', 'EU', 'sdb'],
      ['172 (T2) « ' + APO + ' » (apostrophe de l\'iPad)', APO, '', '1', 'EU', 'sdb'],
      ['172 (T2) « Écoulement lent », localisation « S.D.B. étage »', 'Écoulement lent', 'S.D.B. étage', '1', 'EU', 'sdb'],
      ['172 (T2) « Salles de bain : écoulement lent »', 'Salles de bain : écoulement lent', '', '1', 'EU', 'sdb'],
      ['172 (T2) « Salles de bains : écoulement lent », aucun évier compté', 'Salles de bains : écoulement lent', '', '0', 'EU', 'sdb'],
      ['172 (T2) « ' + SF + ' », localisation « Cuisines »', SF, 'Cuisines', '1', 'EU', 'cuisine'],
      ['172 (T2) « ' + SF + ' », localisation « sdb », aucun évier compté', SF, 'sdb', '0', 'EU', 'sdb'],
      ['172 (T2) « ' + SF + ' », localisation « Salles d\'eau », aucun évier compté', SF, 'Salles d\'eau', '0', 'EU', 'sdb'],
      ['173 (T3) « Lavabo de la SDB », évier compté', 'Lavabo de la SDB', '', '1', 'EU', 'evier'],
      ['173 (T3) « Lavabo de la SDB », aucun évier compté', 'Lavabo de la SDB', '', '0', 'EU', 'sdb'],
      ['173 (T3) « ' + LA + ' », localisation « Salle d\'eau », évier compté', LA, 'Salle d\'eau', '1', 'EU', 'evier'],
      ['173 (T3) « ' + LA + ' », localisation « Salle d\'eau », aucun évier compté', LA, 'Salle d\'eau', '0', 'EU', 'sdb'],
      ['173 (T3) « ' + EV + ' », localisation « Cuisines », évier compté', EV, 'Cuisines', '1', 'EU', 'evier'],
      ['173 (T3) « ' + EV + ' », localisation « Cuisines », aucun évier compté', EV, 'Cuisines', '0', 'EU', 'cuisine'],
      ['173 (T3, témoin) « Lavabo et douche de la SDB », évier compté : la douche lie sa ligne', 'Lavabo et douche de la SDB', '', '1', 'EU', 'evier+sdb'],
      ['174 (T5, témoin) « Bain »', 'Bain', '', '0', 'EU', 'aucune'],
      ['174 (T5, témoin) « Eau stagnante »', 'Eau stagnante', '', '0', 'EU', 'aucune'],
      ['174 (T5, témoin) « Salle »', 'Salle', '', '0', 'EU', 'aucune'],
      ['174 (T5, témoin) « ' + SF + ' », localisation « Salle »', SF, 'Salle', '0', 'EU', 'aucune'],
      ['174 (T5, témoin) « ' + SF + ' », localisation « Salle d\'attente »', SF, 'Salle d\'attente', '0', 'EU', 'aucune'],
      ['174 (T5, témoin) EP « Fuite en salle d\'eau »', 'Fuite en salle d\'eau', '', '1', 'EP', 'aucune'],
      ['174 (T5, témoin) EP « Fuite en salle de bain »', 'Fuite en salle de bain', '', '1', 'EP', 'aucune'],
      /* 180 (T7, D6) : WC ou lave-linge dont la ligne est comptée : la pièce nommée avec lui par les seuls mots de m210 le situe seulement ; mots d'avant : les deux lignes (v1.5.1), règle de m210
         gardée depuis m215 pour un constat signé avec la marque 1 (m1 : anomRows(c, a, false, false, true) ; non signé : voir 182). Septième terme : lignes non
         comptées (nc), constat signé avec la marque 1 (m1), sans la marque des mots (av : anomRows(c, a, false, true)) ou en v1.7.1 (v171) */
      ['180 (T7) « ' + LLR + ' », localisation « SDB »', LLR, 'SDB', '1', 'EU', 'lavelinge'],
      ['180 (T7) « ' + LLR + ' », localisation « SDB », aucun évier compté', LLR, 'SDB', '0', 'EU', 'lavelinge'],
      ['180 (T7) « ' + WCR + ' », localisation « SDB »', WCR, 'SDB', '1', 'EU', 'wc'],
      ['180 (T7) « ' + WCR + ' », localisation « Salle d\'eau », aucun évier compté', WCR, 'Salle d\'eau', '0', 'EU', 'wc'],
      ['180 (T7, v1.5.1, signé avec la marque 1) « Toilettes de la salle de bain : rejet au réseau EP » : mots d\'avant, les deux lignes', 'Toilettes de la salle de bain : rejet au réseau EP', '', '1', 'EU', 'wc+sdb', {m1: true}],
      ['180 (T7, v1.5.1, signé avec la marque 1) « Machine à laver : rejet au réseau EP », localisation « Cuisine » : mots d\'avant, les deux lignes', 'Machine à laver : rejet au réseau EP', 'Cuisine', '1', 'EU', 'lavelinge+cuisine', {m1: true}],
      ['180 (T7, v1.5.1, signé avec la marque 1) « ' + WCR + ' », localisation « Salle de bain »', WCR, 'Salle de bain', '1', 'EU', 'wc+sdb', {m1: true}],
      ['180 (T7, v1.5.1, signé avec la marque 1) « ' + WCR + ' », localisation « Salle de bain (SDB) » : mots d\'avant et de m210', WCR, 'Salle de bain (SDB)', '1', 'EU', 'wc+sdb', {m1: true}],
      ['180 (T7, signé avec la marque 1) « ' + WCR + ' », localisation « SDB » : mots de m210 seuls, l\'appareil seul', WCR, 'SDB', '1', 'EU', 'wc', {m1: true}],
      ['180 (T7) « ' + LLR + ' », localisation « Cuisines »', LLR, 'Cuisines', '1', 'EU', 'lavelinge'],
      ['180 (T7, témoin) « Douche et WC de la SDB » : la douche lie sa ligne', 'Douche et WC de la SDB', '', '1', 'EU', 'wc+sdb'],
      ['180 (T7, témoin) « Lave-linge et lave-vaisselle de la cuisine » : le lave-vaisselle lie sa ligne', 'Lave-linge et lave-vaisselle de la cuisine', '', '1', 'EU', 'lavelinge+cuisine'],
      ['180 (T7, témoin) « Lave-linge et lavabo de la SDB », évier compté', 'Lave-linge et lavabo de la SDB', '', '1', 'EU', 'lavelinge+evier'],
      ['180 (T7, témoin) « Lave-linge et lavabo de la SDB », aucun évier compté : le lavabo garde la ligne de sa pièce', 'Lave-linge et lavabo de la SDB', '', '0', 'EU', 'lavelinge+sdb'],
      ['180 (T7, témoin) « Évier et lave-linge de la cuisine », aucun évier compté : l\'évier garde la ligne de sa pièce', 'Évier et lave-linge de la cuisine', '', '0', 'EU', 'lavelinge+cuisine'],
      ['180 (T7, témoin) « ' + WCR + ' », localisation « SDB », aucun WC compté : ligne de la pièce', WCR, 'SDB', '1', 'EU', 'sdb', {nc: ['wc']}],
      ['180 (T7, témoin) « ' + LLR + ' », localisation « Cuisine », aucun lave-linge compté : ligne de la pièce', LLR, 'Cuisine', '1', 'EU', 'cuisine', {nc: ['lavelinge']}],
      ['180 (T7, D3, témoin) signé sans la marque des mots : « ' + WCR + ' », localisation « Salle de bain »', WCR, 'Salle de bain', '1', 'EU', 'wc+sdb', {av: true}],
      ['180 (T7, D3, témoin) signé sans la marque des mots : « ' + LLR + ' », localisation « SDB »', LLR, 'SDB', '1', 'EU', 'lavelinge', {av: true}],
      ['180 (T7, témoin) signé en v1.7.1 : « ' + WCR + ' », localisation « Salle de bain »', WCR, 'Salle de bain', '1', 'EU', 'wc+sdb', {v171: true, av: true}]];
    const vu = await p.evaluate(cas => { const T = window.__VT;
      const rows = (ev, nc) => [['wc', 'EU', 'WC', '1'], ['lavelinge', 'EU', 'Lave-linge', '1'], ['evier', 'EU', 'Évier', ev], ['sdb', 'EU', 'Salle de bain (douche ou baignoire et lavabo)', '1'],
        ['cuisine', 'EU', 'Cuisine (évier, lave-vaisselle)', '1'], ['gout_av', 'EP', 'Gouttière(s) avant', '1'], ['grilles', 'EP', 'Grilles', '1']]
        .map(([id, groupe, label, nb]) => ({id, groupe, label, std: true, nb: (nc || []).indexOf(id) >= 0 ? '0' : nb, raccord: '', conforme: '', methodes: []}));
      return cas.map(k => { const o = k[6] || {};
        return T.anomRows({rows: rows(k[3], o.nc)}, {reseau: k[4], observation: k[1], localisation: k[2], installation: ''}, !!o.v171, !!o.av, !!o.m1).map(r => r.id).join('+') || 'aucune'; }); }, cas);
    cas.forEach((k, i) => R.ok(vu[i] === k[5], k[0] + ' : ' + vu[i] + (vu[i] === k[5] ? '' : ' (attendu ' + k[5] + ')')));
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet'); /* m163 : formulaire complet rangé, le défaut étant le délesté */
    /* 180 (T7, D6, D3) au constat (constatEval), sur une copie de la visite (le dossier reste tel quel) : WC, Lave-linge et Salle de bain
       comptés une fois, raccordés en EU direct ; par ligne : réponse (« - » : constat signé, le gel en décide) et nombre d'anomalies liées */
    const lies = (obs, loc, fige) => p.evaluate(([obs, loc, fige]) => { const T = window.__VT, v = Object.assign({}, T.S.visites[0], {constat: null});
      v.constat = T.constatEval(v, []).c;
      v.constat.rows.forEach(x => { if (['wc', 'lavelinge', 'sdb'].indexOf(x.id) >= 0){ x.nb = '1'; x.raccord = 'EU_D'; } });
      if (fige){ v.constat.signeLe = '2026-12-01T08:00:00.000Z'; v.constat.fige = fige; }
      const E = T.constatEval(v, [{id: 'a-t7', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: obs, localisation: loc, installation: '', categorie: 'autre'}]);
      return E.rows.filter(x => ['wc', 'lavelinge', 'sdb'].indexOf(x.r.id) >= 0).map(x => x.r.id + ' ' + (x.conf || '-') + ' ' + x.anoms.length).join(', '); }, [obs, loc, fige || null]);
    const e180 = await lies(LLR, 'SDB'), e180m = await lies(WCR, 'SDB', {mep: 2, mots: 1, conf: {}}), e180e = await lies(WCR, 'Salle de bain', {mep: 2, mots: 1, conf: {}}), e180a = await lies(WCR, 'Salle de bain', {mep: 2, conf: {}});
    R.ok(e180 === 'wc oui 0, lavelinge non 1, sdb oui 0', '180 (T7) constat non signé, WC, Lave-linge et Salle de bain comptés, « ' + LLR + ' » localisé « SDB » : '
      + 'seule la ligne « Lave-linge » est non conforme ; « Salle de bain » et « WC » conformes, sans anomalie liée (obtenu ' + e180 + ')');
    R.ok(e180m === 'wc - 1, lavelinge - 0, sdb - 0', '180 (T7, D3) constat signé avec la marque des mots, « ' + WCR + ' » localisé « SDB » : '
      + 'anomalie liée au WC seul (obtenu ' + e180m + ')');
    R.ok(e180e === 'wc - 1, lavelinge - 0, sdb - 1', '180 (T7, v1.5.1) constat signé avec la marque des mots, « ' + WCR + ' » localisé « Salle de bain » : '
      + 'mots d\'avant, anomalie liée au WC et à la salle de bain (obtenu ' + e180e + ')');
    R.ok(e180a === 'wc - 1, lavelinge - 0, sdb - 1', '180 (T7, D3, témoin) constat signé sans la marque des mots, même anomalie : liée au WC et à la '
      + 'salle de bain, comme avant m210 (obtenu ' + e180a + ')');
    await constatAnomalie(p, ['sdb'], {id: 'a-sdb1', observation: SF, preconisation: 'Remplacer le siphon', localisation: 'SDB'});
    const e175 = await lire();
    R.ok(e175.pret && pieceSeule(e175, 'sdb', SF), '175 (T1) « ' + SF + ' », localisation « SDB », Salle de bain comptée sans ligne « Évier », croquis activé : '
      + 'la ligne « Salle de bain » est non conforme, avec l\'anomalie liée, au constat de l\'écran et au PDF du constat (' + vuEvier(e175) + ')');
    await reglageCroquis(p, false);
    const e176 = await lire();
    R.ok(!e176.pret && pieceSeule(e176, 'sdb', SF), '176 (T6) croquis désactivé dans les Réglages : la même chose (' + vuEvier(e176) + ')');
    await reglageCroquis(p, true);
    const e176b = await lire(true);
    R.ok(!e176b.pret && pieceSeule(e176b, 'sdb', SF), '176 (T6) croquis absent (module du croquis retiré le temps de la lecture, croquis activé dans les '
      + 'Réglages) : la même chose, par constatEval et au PDF du constat (' + vuEvier(e176b) + ')');
    const o177 = await optionAuto();
    R.ok(o177 === SB, '177 (D2) éditeur de l\'anomalie, constat non signé : ' + JSON.stringify(o177) + (o177 === SB ? '' : ' (attendu « ' + SB + ' »)'));
    await auConstat();
    /* 178 (T4) : constat signé par cette version : la marque des mots notée, le gel range l'anomalie comme le constat non signé */
    await signerAffiche(p);
    const e178 = await lire(), o178 = await optionAuto();
    R.ok(e178.mep === 2 && e178.mots === 5 && signeVu(e178, {sdb: 'non'}, {sdb: LIEE}) && o178 === SB, '178 (T4) constat signé par cette version, « ' + SF + ' » '
      + 'localisée « SDB » : marque des mots notée (c.fige.mots 5 depuis m240 ; 4 en v1.7.9 ; 3 de m223 à v1.7.8 ; 2 de m215 à m222 ; 1 de m210 à v1.7.7), gel de la ligne « Salle de bain » « non », avec l\'anomalie liée, rien n\'est dit changé '
      + 'depuis la signature ; éditeur de l\'anomalie : ' + JSON.stringify(o178) + ' (' + vuEvier(e178) + ')');
    await auConstat();
    /* 179 (T4, D3) : constat signé avant m210 : gel d'alors simulé sur celui de 178, marque des mots retirée (présentation de la v1.7.2
       gardée : la règle de m148), la ligne « Salle de bain » « oui », comme le code d'avant la gelait */
    await p.evaluate(async () => { const T = window.__VT, c = T.S.visites[0].constat; delete c.fige.mots; c.fige.conf.sdb = 'oui'; await T.flushSaves(); T.render(); });
    await C.pause(p, 600);
    const e179 = await lire(), page179 = await pageSigneLe(p), o179 = await optionAuto();
    R.ok(e179.mep === 2 && e179.mots === 'absente' && signeVu(e179, {sdb: 'oui'}, {sdb: 'oui'}) && /^Signé le /.test(page179) && !/changé depuis la signature/.test(page179)
      && o179 === AUCUNE, '179 (T4, D3) constat signé avant m210 (simulé : marque des mots retirée, présentation de la v1.7.2 gardée, « Salle de bain » « oui ») : '
      + 'les mots d\'avant, ligne conforme sans anomalie liée, croix du PDF sous « Oui », conclusion « Non conformes » ; rien n\'est dit changé depuis la '
      + 'signature (constatEval, issuesOf, écran du constat, page du dossier) ; éditeur de l\'anomalie : ' + JSON.stringify(o179) + ' (témoin) (' + vuEvier(e179)
      + ' ; page du dossier : ' + JSON.stringify(page179) + ')');
  } catch (err){ R.ok(false, '172 à 180 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '172 à 180 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m215 (section m215 de `.claude/conception-mineurs.md` ; réponses Q21 a et Q22 a du 20 déc. 2026, décisions D1 à D6, scénarios T1 à T5) :
   anomalie saisie à la main. Rangement seul (anomRows, constat non signé) : « W.C. », « W.-C. », « W-C », « W C », « WCs » sur la ligne
   « WC » ; « lave-linges », « lave linges », « lavelinge », « machines à laver » sur la ligne « Lave-linge » (181, T1, D1 ; avant : aucune
   ligne) ; WC, Lave-linge, Salle de bain et Cuisine comptés, la pièce écrite en entier situe le WC ou le lave-linge : ligne de l'appareil
   seule (182, T2, D2 ; avant : l'appareil et la pièce, la pièce seule pour « W.C. de la salle de bain ») ; témoins : douche ou lave-vaisselle
   nommés avec eux, lavabo ou évier (la ligne « Évier » en décide), appareil non compté, réseau EP, « Wagon », « w », « 2000 W chauffe-eau »,
   machine à laver la vaisselle, localisée « Cuisine » ou « de la cuisine » : la cuisine garde sa ligne (183, T3 ; reprise, défaut 2). Au constat (constatEval, copie de la visite ; WC, Lave-linge, Salle de bain et Cuisine comptés) : non signé ou signé avec la
   marque 2, règle de m215 ; signé avec la marque 1 (m210 à v1.7.7), règle de m210 ; sans marque, ou en v1.7.1 : rangement d'avant m210
   (184, T4, D3). Constat de l'écran et PDF, « W.C. de la salle de bain », WC et Salle de bain comptés : WC non conforme avec l'anomalie
   liée, Salle de bain conforme, croquis activé, désactivé dans les Réglages, absent (185, T5, D4). Éditeur de l'anomalie : « Automatique :
   WC » ; signé par cette version : marque 2 (c.fige.mots ; 3 depuis m223, 4 depuis m235, 5 depuis m240), gel WC « non », Salle de bain « oui », rien de « changé » ; signé avec la marque 1
   (simulé : gel d'alors, Salle de bain « non »), puis sans marque : rangement d'avant, rien de « changé », « Automatique : Salle de bain
   (…) » ; « Modifier » puis signer : marque 2 (3 depuis m223) (186, T4, D3). Dossier fictif (12 rue Fictive, Ville-Exemple) ; formulaire complet rangé (m163) */
async function motsAppareil(){
  const A = await C.ouvrir(), p = A.p, WCS = 'W.C. de la salle de bain', LIEE = lieeA(WCS), lire = sm => lireEvier(p, sm, [['wc', 'WC'], ['sdb', 'Salle de bain']]);
  const WCR = 'WC : rejet au réseau EP', LLR = 'Lave-linge : rejet au réseau EP', LLC = 'Lave-linge de la cuisine', MAL = 'Machines à laver au pluvial', MLV = 'Machine à laver la vaisselle : rejet au réseau EP';
  const AWC = 'Automatique : WC', SB = 'Automatique : Salle de bain (douche ou baignoire et lavabo)';
  /* éditeur de l'anomalie a-wc1 ouvert : texte de l'option « Automatique » de son installation du constat ; retour au constat de l'écran */
  const optionAuto = () => p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/a/a-wc1'; })
    .then(() => p.waitForSelector('select[data-af="installation"]', {timeout: 10000})).then(() => C.pause(p, 300))
    .then(() => p.evaluate(() => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'aucune option'; }));
  const auConstat = () => p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; })
    .then(() => p.waitForSelector('[data-act="c-conf"][data-row="sdb"]')).then(() => C.pause(p, 600));
  try {
    /* [cas, observation, localisation, réseau, lignes attendues(, options : ev, ligne « Évier » comptée ; nc, lignes non comptées)] */
    const cas = [['181 (T1) « Fuite au W.C. »', 'Fuite au W.C.', '', 'EU', 'wc'],
      ['181 (T1) « W-C bouché »', 'W-C bouché', '', 'EU', 'wc'],
      ['181 (T1) « W.-C. suspendu »', 'W.-C. suspendu', '', 'EU', 'wc'],
      ['181 (T1) « Rejet des WCs »', 'Rejet des WCs', '', 'EU', 'wc'],
      ['181 (T1) « Fuite », localisation « W C du rez-de-chaussée »', 'Fuite', 'W C du rez-de-chaussée', 'EU', 'wc'],
      ['181 (T1) « Lave-linges : rejet EP »', 'Lave-linges : rejet EP', '', 'EU', 'lavelinge'],
      ['181 (T1) « ' + MAL + ' »', MAL, '', 'EU', 'lavelinge'],
      ['181 (T1) « lavelinge »', 'lavelinge', '', 'EU', 'lavelinge'],
      ['181 (T1) « Fuite », localisation « Lave linges »', 'Fuite', 'Lave linges', 'EU', 'lavelinge'],
      ['182 (T2) « ' + WCR + ' », localisation « Salle de bain »', WCR, 'Salle de bain', 'EU', 'wc'],
      ['182 (T2) « ' + WCR + ' », localisation « Salle de bain (SDB) »', WCR, 'Salle de bain (SDB)', 'EU', 'wc'],
      ['182 (T2) « Toilettes de la salle de bain »', 'Toilettes de la salle de bain', '', 'EU', 'wc'],
      ['182 (T2) « ' + WCS + ' »', WCS, '', 'EU', 'wc'],
      ['182 (T2) « Machine à laver : rejet au réseau EP », localisation « Cuisine »', 'Machine à laver : rejet au réseau EP', 'Cuisine', 'EU', 'lavelinge'],
      ['182 (T2) « ' + LLC + ' »', LLC, '', 'EU', 'lavelinge'],
      ['182 (T2) « ' + LLR + ' », localisation « Salle de bain », aucun évier compté', LLR, 'Salle de bain', 'EU', 'lavelinge', {ev: '0'}],
      ['183 (T3, témoin) « Douche et WC de la salle de bain » : la douche lie sa ligne', 'Douche et WC de la salle de bain', '', 'EU', 'wc+sdb'],
      ['183 (T3, témoin) « Lave-linge et lave-vaisselle de la cuisine » : le lave-vaisselle lie sa ligne', 'Lave-linge et lave-vaisselle de la cuisine', '', 'EU', 'lavelinge+cuisine'],
      ['183 (T3, témoin) « Lave-linge et lavabo de la salle de bain », évier compté', 'Lave-linge et lavabo de la salle de bain', '', 'EU', 'lavelinge+evier'],
      ['183 (T3, témoin) « Lave-linge et lavabo de la salle de bain », aucun évier compté : le lavabo garde la ligne de sa pièce', 'Lave-linge et lavabo de la salle de bain', '', 'EU', 'lavelinge+sdb', {ev: '0'}],
      ['183 (T3, témoin) « Évier et WC de la cuisine », aucun évier compté : l\'évier garde la ligne de sa pièce', 'Évier et WC de la cuisine', '', 'EU', 'wc+cuisine', {ev: '0'}],
      ['183 (T3, témoin) « WC de la salle de bain », aucun WC compté : ligne de la pièce', 'WC de la salle de bain', '', 'EU', 'sdb', {nc: ['wc']}],
      ['183 (T3, témoin) « ' + LLC + ' », aucun lave-linge compté : ligne de la pièce', LLC, '', 'EU', 'cuisine', {nc: ['lavelinge']}],
      ['183 (T3, témoin) EP « WC de la salle de bain » : aucune ligne', 'WC de la salle de bain', '', 'EP', 'aucune'],
      ['183 (T3, témoin) EP « Fuite en salle de bain » : aucune ligne de pièce', 'Fuite en salle de bain', '', 'EP', 'aucune'],
      ['183 (T3, témoin) « Wagon »', 'Wagon', '', 'EU', 'aucune'],
      ['183 (T3, témoin) « w »', 'w', '', 'EU', 'aucune'],
      ['183 (T3, témoin) « 2000 W chauffe-eau »', '2000 W chauffe-eau', '', 'EU', 'aucune'],
      /* reprise, défaut 2 : la machine à laver la vaisselle (un lave-vaisselle, rangé aussi en lave-linge : antérieur) ne retire pas la ligne de la cuisine (v1.7.7) */
      ['183 (T3, témoin) « ' + MLV + ' », localisation « Cuisine » : la ligne de la cuisine reste', MLV, 'Cuisine', 'EU', 'lavelinge+cuisine'],
      ['183 (T3, témoin) « Machine à laver la vaisselle de la cuisine » : la ligne de la cuisine reste', 'Machine à laver la vaisselle de la cuisine', '', 'EU', 'lavelinge+cuisine']];
    const vu = await p.evaluate(cas => { const T = window.__VT;
      const rows = o => [['wc', 'EU', 'WC', '1'], ['lavelinge', 'EU', 'Lave-linge', '1'], ['evier', 'EU', 'Évier', o.ev || '1'], ['sdb', 'EU', 'Salle de bain (douche ou baignoire et lavabo)', '1'],
        ['cuisine', 'EU', 'Cuisine (évier, lave-vaisselle)', '1'], ['gout_av', 'EP', 'Gouttière(s) avant', '1'], ['grilles', 'EP', 'Grilles', '1']]
        .map(([id, groupe, label, nb]) => ({id, groupe, label, std: true, nb: (o.nc || []).indexOf(id) >= 0 ? '0' : nb, raccord: '', conforme: '', methodes: []}));
      return cas.map(k => T.anomRows({rows: rows(k[5] || {})}, {reseau: k[3], observation: k[1], localisation: k[2], installation: ''}).map(r => r.id).join('+') || 'aucune'); }, cas);
    cas.forEach((k, i) => R.ok(vu[i] === k[4], k[0] + ' : ' + vu[i] + (vu[i] === k[4] ? '' : ' (attendu ' + k[4] + ')')));
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet'); /* m163 : formulaire complet rangé, le défaut étant le délesté */
    /* 184 (T4, D3) au constat (constatEval), sur une copie de la visite (le dossier reste tel quel) : WC, Lave-linge, Salle de bain et Cuisine
       comptés une fois, raccordés en EU direct ; lignes auxquelles l'anomalie est liée, constat non signé ou signé avec le gel fige */
    const liees = (obs, loc, fige) => p.evaluate(([obs, loc, fige]) => { const T = window.__VT, v = Object.assign({}, T.S.visites[0], {constat: null});
      v.constat = T.constatEval(v, []).c;
      v.constat.rows.forEach(x => { if (['wc', 'lavelinge', 'sdb', 'cuisine'].indexOf(x.id) >= 0){ x.nb = '1'; x.raccord = 'EU_D'; } });
      if (fige){ v.constat.signeLe = '2026-12-01T08:00:00.000Z'; v.constat.fige = fige; }
      const E = T.constatEval(v, [{id: 'a-t4', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: obs, localisation: loc, installation: '', categorie: 'autre'}]);
      return E.rows.filter(x => x.anoms.length).map(x => x.r.id).join('+') || 'aucune'; }, [obs, loc, fige || null]);
    /* [nom, gel, règle : 0, m215 ; 1, m210 ; 2, d'avant m210] ; [observation, localisation, attendu par règle] */
    const GELS = [['non signé', null, 0], ['signé avec la marque 5', {mep: 2, mots: 5, conf: {}}, 0], ['signé avec la marque 4 (v1.7.9)', {mep: 2, mots: 4, conf: {}}, 0], ['signé avec la marque 3 (m223 à v1.7.8)', {mep: 2, mots: 3, conf: {}}, 0], ['signé avec la marque 2 (m215 à m222)', {mep: 2, mots: 2, conf: {}}, 0], ['signé avec la marque 1 (m210 à v1.7.7)', {mep: 2, mots: 1, conf: {}}, 1],
      ['signé sans la marque des mots (avant m210)', {mep: 2, conf: {}}, 2], ['signé en v1.7.1', {conf: {}}, 2]];
    for (const [obs, loc, att] of [[WCR, 'Salle de bain', ['wc', 'wc+sdb', 'wc+sdb']], [WCS, '', ['wc', 'sdb', 'sdb']], [MAL, '', ['lavelinge', 'aucune', 'aucune']],
      [LLC, '', ['lavelinge', 'lavelinge+cuisine', 'lavelinge+cuisine']], [LLR, 'SDB', ['lavelinge', 'lavelinge', 'lavelinge']], ['Fuite', 'SDB', ['sdb', 'sdb', 'aucune']],
      [MLV, 'Cuisine', ['lavelinge+cuisine', 'lavelinge+cuisine', 'lavelinge+cuisine']]]){
      for (const [nom, fige, k] of GELS){ const e = await liees(obs, loc, fige);
        R.ok(e === att[k], '184 (T4, D3) constat ' + nom + ', « ' + obs + ' »' + (loc ? ', localisation « ' + loc + ' »' : '') + ' : anomalie liée à ' + e
          + (e === att[k] ? '' : ' (attendu ' + att[k] + ')')); }
    }
    /* 185 (T5, D4) : constat de l'écran et PDF du constat, WC et Salle de bain comptés et raccordés en EU direct */
    await constatAnomalie(p, ['wc', 'sdb'], {id: 'a-wc1', observation: WCS, preconisation: 'Reprendre le raccordement', localisation: ''});
    const ok185 = e => e.non === 'wc' && e.conf === 'wc non, sdb oui' && e.concl === 'non_conformes' && !e.signe && croixOk(e.pdf.wc, 'Non') && croixOk(e.pdf.sdb, 'Oui')
      && (!e.ecran || (e.ecran.wc === LIEE && e.ecran.sdb === 'oui' && e.ecran.concl === 'non_conformes'));
    const e185 = await lire();
    R.ok(e185.pret && ok185(e185), '185 (T5) « ' + WCS + ' », WC et Salle de bain comptés, croquis activé : ligne « WC » non conforme, avec l\'anomalie liée, '
      + '« Salle de bain » conforme, au constat de l\'écran et au PDF du constat (' + vuEvier(e185) + ')');
    await reglageCroquis(p, false);
    const e185b = await lire();
    R.ok(!e185b.pret && ok185(e185b), '185 (T5) croquis désactivé dans les Réglages : la même chose (' + vuEvier(e185b) + ')');
    await reglageCroquis(p, true);
    const e185c = await lire(true);
    R.ok(!e185c.pret && ok185(e185c), '185 (T5) croquis absent (module retiré le temps de la lecture) : la même chose, par constatEval et au PDF du constat (' + vuEvier(e185c) + ')');
    /* 186 (T4, D3) : éditeur de l'anomalie, signature, gels d'avant simulés, « Modifier » puis signer */
    const o186 = await optionAuto();
    R.ok(o186 === AWC, '186 (D3) éditeur de l\'anomalie, constat non signé : ' + JSON.stringify(o186) + (o186 === AWC ? '' : ' (attendu « ' + AWC + ' »)'));
    await auConstat();
    await signerAffiche(p);
    const e186 = await lire(), o186s = await optionAuto();
    R.ok(e186.mep === 2 && e186.mots === 5 && signeVu(e186, {wc: 'non', sdb: 'oui'}, {wc: LIEE, sdb: 'oui'}) && o186s === AWC, '186 (T4) constat signé par cette version : '
      + 'marque des mots 5 depuis m240 (c.fige.mots), gel « WC » « non » avec l\'anomalie liée, « Salle de bain » « oui », rien n\'est dit changé ; éditeur de l\'anomalie : '
      + JSON.stringify(o186s) + ' (' + vuEvier(e186) + ')');
    await auConstat();
    /* signé avec la marque 1 (m210 à v1.7.7), simulé : le gel d'alors range « W.C. de la salle de bain » sur la ligne de la pièce */
    await p.evaluate(async () => { const T = window.__VT, c = T.S.visites[0].constat; c.fige.mots = 1; c.fige.conf.wc = 'oui'; c.fige.conf.sdb = 'non'; await T.flushSaves(); T.render(); });
    await C.pause(p, 600);
    const e186m = await lire(), o186m = await optionAuto();
    R.ok(e186m.mots === 1 && signeVu(e186m, {wc: 'oui', sdb: 'non'}, {wc: 'oui', sdb: LIEE}) && o186m === SB, '186 (T4, D3) constat signé avec la marque 1 (simulé) : '
      + 'rangement de m210, anomalie liée à la salle de bain, rien n\'est dit changé ; éditeur de l\'anomalie : ' + JSON.stringify(o186m) + ' (' + vuEvier(e186m) + ')');
    await auConstat();
    await p.evaluate(async () => { const T = window.__VT, c = T.S.visites[0].constat; delete c.fige.mots; await T.flushSaves(); T.render(); });
    await C.pause(p, 600);
    const e186a = await lire(), o186a = await optionAuto();
    R.ok(e186a.mots === 'absente' && signeVu(e186a, {wc: 'oui', sdb: 'non'}, {wc: 'oui', sdb: LIEE}) && o186a === SB, '186 (T4, D3, témoin) constat signé sans la marque '
      + 'des mots (simulé) : rangement d\'avant m210, rien n\'est dit changé ; éditeur de l\'anomalie : ' + JSON.stringify(o186a) + ' (' + vuEvier(e186a) + ')');
    await auConstat();
    await modifierSigne(p);
    await signerAffiche(p);
    const e186r = await lire();
    R.ok(e186r.mots === 5 && signeVu(e186r, {wc: 'non', sdb: 'oui'}, {wc: LIEE, sdb: 'oui'}), '186 (T4) « Modifier » puis signer de nouveau : marque des mots 5 depuis m240, '
      + 'règle de m215 (D1 de m223 : l\'appareil est dans le texte) (' + vuEvier(e186r) + ')');
  } catch (err){ R.ok(false, '181 à 186 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '181 à 186 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m223 (section m223 de `.claude/conception-mineurs.md` ; réponse Q29 a du 21 déc. 2026, décisions D1 à D5, scénarios T1 à T3) : pièce
   double écrite seulement dans la localisation d'une anomalie saisie à la main. Rangement seul (anomRows, constat non signé ; WC,
   Lave-linge, Salle de bain et Cuisine comptés, « Évier » non compté) : un WC ou un lave-linge nommé seulement dans la localisation ne
   retire pas sa ligne à la pièce, nommée dans le texte ou dans la localisation : ligne de l'appareil et ligne de la pièce (193, T1, D1 ;
   avant : l'appareil seul, la pièce dite conforme ; reprise : « Rejet de la machine à laver » localisé « la vaisselle - Salle de bain -
   W.C. », le WC seulement localisé : WC, Lave-linge et Salle de bain). Témoins (194, T2, D2) : appareil nommé dans le texte de
   l'observation, seul ou aussi dans la localisation : l'appareil seul (m215) ; évier nommé dans la localisation : la ligne « Évier » en
   décide ; douche : sa ligne ; appareil non compté : ligne de la pièce ; réseau EP : aucune ligne ; machine à laver la vaisselle, aussi
   coupée entre l'observation et la localisation (reprise : « Rejet de la machine à laver » localisé « la vaisselle, cuisine ») : la
   cuisine garde sa ligne (D1 n'ôte aucune ligne) ; aucune pièce nommée : l'appareil seul. Au constat (constatEval, copie de la visite) : non signé ou signé avec la marque 5, 4 ou 3, D1 ; marque 2 (m215
   à m222), règle de m215 ; marque 1, règle de m210 ; sans marque ou en v1.7.1, rangement d'avant m210 (195, T3, D3). Constat de l'écran
   et PDF du constat, « Rejet au réseau EP » localisé « Salle de bain - W.C. », WC et Salle de bain comptés : les deux lignes non
   conformes, avec l'anomalie liée, croquis activé, désactivé dans les Réglages, absent (196, T3, D4). Éditeur de l'anomalie :
   « Automatique : WC » ; signé par cette version : marque 5 depuis m240 (c.fige.mots), gel des deux lignes « non », rien de « changé » ; signé avec
   la marque 2 (simulé : gel d'alors, Salle de bain « oui ») : règle de m215, rien de « changé », « Automatique : WC » ; marque 1, puis
   sans marque (simulées : gel d'alors, WC « oui ») : « W.C. » non reconnu, ligne de la pièce, rien de « changé », « Automatique : Salle
   de bain (…) » ; « Modifier » puis signer : marque 5 (197, T3, D3). Dossier fictif (12 rue Fictive, Ville-Exemple) ; formulaire complet
   rangé (m163) */
async function pieceDouble(){
  const A = await C.ouvrir(), p = A.p, RE = 'Rejet au réseau EP', SBW = 'Salle de bain - W.C.', LIEE = lieeA(RE), lire = sm => lireEvier(p, sm, [['wc', 'WC'], ['sdb', 'Salle de bain']]);
  const WCR = 'WC : rejet au réseau EP', LLR = 'Lave-linge : rejet au réseau EP', SDR = 'Salle de bain : rejet au réseau EP', MLV = 'Machine à laver la vaisselle : rejet au réseau EP', MAL = 'Rejet de la machine à laver';
  const AWC = 'Automatique : WC', SB = 'Automatique : Salle de bain (douche ou baignoire et lavabo)';
  /* éditeur de l'anomalie a-pd1 ouvert : texte de l'option « Automatique » de son installation du constat ; retour au constat de l'écran */
  const optionAuto = () => p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/a/a-pd1'; })
    .then(() => p.waitForSelector('select[data-af="installation"]', {timeout: 10000})).then(() => C.pause(p, 300))
    .then(() => p.evaluate(() => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'aucune option'; }));
  const auConstat = () => p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; })
    .then(() => p.waitForSelector('[data-act="c-conf"][data-row="sdb"]')).then(() => C.pause(p, 600));
  /* gel d'une signature d'avant simulé sur celui de cette version : marque des mots (absente : retirée) et réponses des lignes */
  const gelSimule = (mots, conf) => p.evaluate(async ([mots, conf]) => { const T = window.__VT, c = T.S.visites[0].constat;
    if (mots === null) delete c.fige.mots; else c.fige.mots = mots; Object.assign(c.fige.conf, conf); await T.flushSaves(); T.render(); }, [mots, conf]).then(() => C.pause(p, 600));
  try {
    /* [cas, observation, localisation, réseau, lignes attendues(, options : ev, ligne « Évier » comptée ; nc, lignes non comptées)] */
    const cas = [['193 (T1) « ' + RE + ' », localisation « ' + SBW + ' »', RE, SBW, 'EU', 'wc+sdb'],
      ['193 (T1) « ' + RE + ' », localisation « Salle de bain / WC »', RE, 'Salle de bain / WC', 'EU', 'wc+sdb'],
      ['193 (T1) « ' + RE + ' », localisation « SDB - W.C. »', RE, 'SDB - W.C.', 'EU', 'wc+sdb'],
      ['193 (T1) « ' + RE + ' », localisation « Salle d\'eau + WC »', RE, 'Salle d\'eau + WC', 'EU', 'wc+sdb'],
      ['193 (T1) « ' + RE + ' », localisation « Salles de bain et toilettes »', RE, 'Salles de bain et toilettes', 'EU', 'wc+sdb'],
      ['193 (T1) « ' + RE + ' », localisation « WC de la salle de bain »', RE, 'WC de la salle de bain', 'EU', 'wc+sdb'],
      ['193 (T1) « ' + RE + ' », localisation « Cuisine (lave-linge) »', RE, 'Cuisine (lave-linge)', 'EU', 'lavelinge+cuisine'],
      ['193 (T1) « ' + RE + ' », localisation « Cuisine - machine à laver »', RE, 'Cuisine - machine à laver', 'EU', 'lavelinge+cuisine'],
      ['193 (T1) « ' + SDR + ' », localisation « W.C. »', SDR, 'W.C.', 'EU', 'wc+sdb'],
      ['193 (T1, reprise) « ' + MAL + ' », localisation « la vaisselle - ' + SBW + ' » : WC seulement localisé, machine à laver la vaisselle coupée entre les deux champs', MAL, 'la vaisselle - ' + SBW, 'EU', 'wc+lavelinge+sdb'],
      ['194 (T2, témoin) « ' + WCR + ' », localisation « Salle de bain » : l\'appareil dans le texte', WCR, 'Salle de bain', 'EU', 'wc'],
      ['194 (T2, témoin) « W.C. de la salle de bain »', 'W.C. de la salle de bain', '', 'EU', 'wc'],
      ['194 (T2, témoin) « WC bouché », localisation « ' + SBW + ' » : l\'appareil aussi dans le texte', 'WC bouché', SBW, 'EU', 'wc'],
      ['194 (T2, témoin) « ' + LLR + ' », localisation « Cuisine (lave-linge) »', LLR, 'Cuisine (lave-linge)', 'EU', 'lavelinge'],
      ['194 (T2, témoin) « ' + RE + ' », localisation « Cuisine - évier », évier compté', RE, 'Cuisine - évier', 'EU', 'evier', {ev: '1'}],
      ['194 (T2, témoin) « ' + RE + ' », localisation « Cuisine - évier », aucun évier compté', RE, 'Cuisine - évier', 'EU', 'cuisine'],
      ['194 (T2, témoin) « ' + RE + ' », localisation « Cuisine - évier et lave-linge », évier compté : la ligne « Évier » en décide', RE, 'Cuisine - évier et lave-linge', 'EU', 'lavelinge+evier', {ev: '1'}],
      ['194 (T2, témoin) « ' + RE + ' », localisation « Salle de bain - douche »', RE, 'Salle de bain - douche', 'EU', 'sdb'],
      ['194 (T2, témoin) « ' + RE + ' », localisation « Douche et W.C. » : la douche lie sa ligne', RE, 'Douche et W.C.', 'EU', 'wc+sdb'],
      ['194 (T2, témoin) « ' + RE + ' », localisation « ' + SBW + ' », aucun WC compté : ligne de la pièce', RE, SBW, 'EU', 'sdb', {nc: ['wc']}],
      ['194 (T2, témoin) « ' + RE + ' », localisation « Cuisine (lave-linge) », aucun lave-linge compté : ligne de la pièce', RE, 'Cuisine (lave-linge)', 'EU', 'cuisine', {nc: ['lavelinge']}],
      ['194 (T2, témoin) EP « Rejet », localisation « ' + SBW + ' » : aucune ligne', 'Rejet', SBW, 'EP', 'aucune'],
      ['194 (T2, témoin) « ' + MLV + ' », localisation « Cuisine »', MLV, 'Cuisine', 'EU', 'lavelinge+cuisine'],
      ['194 (T2, témoin) « ' + RE + ' », localisation « Cuisine - machine à laver la vaisselle »', RE, 'Cuisine - machine à laver la vaisselle', 'EU', 'lavelinge+cuisine'],
      ['194 (T2, témoin, reprise) « ' + MAL + ' », localisation « la vaisselle, cuisine » : machine à laver la vaisselle coupée entre les deux champs', MAL, 'la vaisselle, cuisine', 'EU', 'lavelinge+cuisine'],
      ['194 (T2, témoin, reprise) « Machine à laver », localisation « la vaisselle - Cuisine »', 'Machine à laver', 'la vaisselle - Cuisine', 'EU', 'lavelinge+cuisine'],
      ['194 (T2, témoin) « ' + RE + ' », localisation « W.C. » : aucune pièce nommée', RE, 'W.C.', 'EU', 'wc']];
    const vu = await p.evaluate(cas => { const T = window.__VT;
      const rows = o => [['wc', 'EU', 'WC', '1'], ['lavelinge', 'EU', 'Lave-linge', '1'], ['evier', 'EU', 'Évier', o.ev || '0'], ['sdb', 'EU', 'Salle de bain (douche ou baignoire et lavabo)', '1'],
        ['cuisine', 'EU', 'Cuisine (évier, lave-vaisselle)', '1'], ['gout_av', 'EP', 'Gouttière(s) avant', '1'], ['grilles', 'EP', 'Grilles', '1']]
        .map(([id, groupe, label, nb]) => ({id, groupe, label, std: true, nb: (o.nc || []).indexOf(id) >= 0 ? '0' : nb, raccord: '', conforme: '', methodes: []}));
      return cas.map(k => T.anomRows({rows: rows(k[5] || {})}, {reseau: k[3], observation: k[1], localisation: k[2], installation: ''}).map(r => r.id).join('+') || 'aucune'); }, cas);
    cas.forEach((k, i) => R.ok(vu[i] === k[4], k[0] + ' : ' + vu[i] + (vu[i] === k[4] ? '' : ' (attendu ' + k[4] + ')')));
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet'); /* m163 : formulaire complet rangé, le défaut étant le délesté */
    /* 195 (T3, D3) au constat (constatEval), sur une copie de la visite (le dossier reste tel quel) : WC, Lave-linge, Salle de bain et Cuisine
       comptés une fois, raccordés en EU direct ; lignes auxquelles l'anomalie est liée, constat non signé ou signé avec le gel fige */
    const liees = (obs, loc, fige) => p.evaluate(([obs, loc, fige]) => { const T = window.__VT, v = Object.assign({}, T.S.visites[0], {constat: null});
      v.constat = T.constatEval(v, []).c;
      v.constat.rows.forEach(x => { if (['wc', 'lavelinge', 'sdb', 'cuisine'].indexOf(x.id) >= 0){ x.nb = '1'; x.raccord = 'EU_D'; } });
      if (fige){ v.constat.signeLe = '2026-12-01T08:00:00.000Z'; v.constat.fige = fige; }
      const E = T.constatEval(v, [{id: 'a-t3', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: obs, localisation: loc, installation: '', categorie: 'autre'}]);
      return E.rows.filter(x => x.anoms.length).map(x => x.r.id).join('+') || 'aucune'; }, [obs, loc, fige || null]);
    /* [nom, gel, règle : 0, m223 (D1) ; 1, m215 ; 2, m210 ; 3, d'avant m210] ; [observation, localisation, attendu par règle] */
    const GELS = [['non signé', null, 0], ['signé avec la marque 5', {mep: 2, mots: 5, conf: {}}, 0], ['signé avec la marque 4 (v1.7.9)', {mep: 2, mots: 4, conf: {}}, 0], ['signé avec la marque 3 (m223 à v1.7.8)', {mep: 2, mots: 3, conf: {}}, 0], ['signé avec la marque 2 (m215 à m222)', {mep: 2, mots: 2, conf: {}}, 1],
      ['signé avec la marque 1 (m210 à v1.7.7)', {mep: 2, mots: 1, conf: {}}, 2], ['signé sans la marque des mots (avant m210)', {mep: 2, conf: {}}, 3], ['signé en v1.7.1', {conf: {}}, 3]];
    for (const [obs, loc, att] of [[RE, SBW, ['wc+sdb', 'wc', 'sdb', 'sdb']], [RE, 'Salle de bain / WC', ['wc+sdb', 'wc', 'wc+sdb', 'wc+sdb']],
      [RE, 'SDB - WC', ['wc+sdb', 'wc', 'wc', 'wc']], [RE, 'Cuisine (lave-linge)', ['lavelinge+cuisine', 'lavelinge', 'lavelinge+cuisine', 'lavelinge+cuisine']],
      [SDR, 'W.C.', ['wc+sdb', 'wc', 'sdb', 'sdb']], [WCR, 'Salle de bain', ['wc', 'wc', 'wc+sdb', 'wc+sdb']]]){
      for (const [nom, fige, k] of GELS){ const e = await liees(obs, loc, fige);
        R.ok(e === att[k], '195 (T3, D3) constat ' + nom + ', « ' + obs + ' », localisation « ' + loc + ' » : anomalie liée à ' + e
          + (e === att[k] ? '' : ' (attendu ' + att[k] + ')')); }
    }
    /* 196 (T3, D4) : constat de l'écran et PDF du constat, WC et Salle de bain comptés et raccordés en EU direct */
    await constatAnomalie(p, ['wc', 'sdb'], {id: 'a-pd1', observation: RE, preconisation: 'Reprendre le raccordement', localisation: SBW});
    const ok196 = e => e.non === 'wc+sdb' && e.conf === 'wc non, sdb non' && e.concl === 'non_conformes' && !e.signe && croixOk(e.pdf.wc, 'Non') && croixOk(e.pdf.sdb, 'Non')
      && (!e.ecran || (e.ecran.wc === LIEE && e.ecran.sdb === LIEE && e.ecran.concl === 'non_conformes'));
    const e196 = await lire();
    R.ok(e196.pret && ok196(e196), '196 (T3) « ' + RE + ' » localisé « ' + SBW + ' », WC et Salle de bain comptés, croquis activé : lignes « WC » et « Salle de bain » '
      + 'non conformes, avec l\'anomalie liée, au constat de l\'écran et au PDF du constat (' + vuEvier(e196) + ')');
    await reglageCroquis(p, false);
    const e196b = await lire();
    R.ok(!e196b.pret && ok196(e196b), '196 (T3, D4) croquis désactivé dans les Réglages : la même chose (' + vuEvier(e196b) + ')');
    await reglageCroquis(p, true);
    const e196c = await lire(true);
    R.ok(!e196c.pret && ok196(e196c), '196 (T3, D4) croquis absent (module retiré le temps de la lecture) : la même chose, par constatEval et au PDF du constat (' + vuEvier(e196c) + ')');
    /* 197 (T3, D3) : éditeur de l'anomalie, signature, gels d'avant simulés, « Modifier » puis signer */
    const o197 = await optionAuto();
    R.ok(o197 === AWC, '197 (D3, témoin) éditeur de l\'anomalie, constat non signé : ' + JSON.stringify(o197) + (o197 === AWC ? '' : ' (attendu « ' + AWC + ' »)'));
    await auConstat();
    await signerAffiche(p);
    const e197 = await lire(), o197s = await optionAuto();
    R.ok(e197.mep === 2 && e197.mots === 5 && signeVu(e197, {wc: 'non', sdb: 'non'}, {wc: LIEE, sdb: LIEE}) && o197s === AWC, '197 (T3) constat signé par cette version : '
      + 'marque des mots 5 depuis m240 (c.fige.mots), gel « WC » et « Salle de bain » « non » avec l\'anomalie liée, rien n\'est dit changé ; éditeur de l\'anomalie : '
      + JSON.stringify(o197s) + ' (' + vuEvier(e197) + ')');
    await auConstat();
    /* signé avec la marque 2 (m215 à m222), simulé : le gel d'alors range l'anomalie sur la ligne « WC » seule */
    await gelSimule(2, {wc: 'non', sdb: 'oui'});
    const e197d = await lire(), o197d = await optionAuto();
    R.ok(e197d.mots === 2 && signeVu(e197d, {wc: 'non', sdb: 'oui'}, {wc: LIEE, sdb: 'oui'}) && o197d === AWC, '197 (T3, D3) constat signé avec la marque 2 (simulé) : '
      + 'règle de m215, anomalie liée au WC seul, « Salle de bain » conforme, rien n\'est dit changé ; éditeur de l\'anomalie : ' + JSON.stringify(o197d) + ' (' + vuEvier(e197d) + ')');
    await auConstat();
    /* signé avec la marque 1 (m210 à v1.7.7), puis sans marque, simulés : « W.C. » n'y nomme pas le WC, l'anomalie est rangée sur la ligne de la pièce */
    await gelSimule(1, {wc: 'oui', sdb: 'non'});
    const e197m = await lire(), o197m = await optionAuto();
    R.ok(e197m.mots === 1 && signeVu(e197m, {wc: 'oui', sdb: 'non'}, {wc: 'oui', sdb: LIEE}) && o197m === SB, '197 (T3, D3, témoin) constat signé avec la marque 1 (simulé) : '
      + 'rangement de m210, anomalie liée à la salle de bain, rien n\'est dit changé ; éditeur de l\'anomalie : ' + JSON.stringify(o197m) + ' (' + vuEvier(e197m) + ')');
    await auConstat();
    await gelSimule(null, {});
    const e197a = await lire(), o197a = await optionAuto();
    R.ok(e197a.mots === 'absente' && signeVu(e197a, {wc: 'oui', sdb: 'non'}, {wc: 'oui', sdb: LIEE}) && o197a === SB, '197 (T3, D3, témoin) constat signé sans la marque '
      + 'des mots (simulé) : rangement d\'avant m210, rien n\'est dit changé ; éditeur de l\'anomalie : ' + JSON.stringify(o197a) + ' (' + vuEvier(e197a) + ')');
    await auConstat();
    await modifierSigne(p);
    await signerAffiche(p);
    const e197r = await lire();
    R.ok(e197r.mots === 5 && signeVu(e197r, {wc: 'non', sdb: 'non'}, {wc: LIEE, sdb: LIEE}), '197 (T3) « Modifier » puis signer de nouveau : marque des mots 5 depuis m240, '
      + 'règle de m223 (' + vuEvier(e197r) + ')');
  } catch (err){ R.ok(false, '193 à 197 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '193 à 197 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m234 (section m234 de `.claude/conception-mineurs.md`, D1 à D6, T1 à T5) : anomalie rangée sur la bonne ligne du constat. Une ligne
   ajoutée à la main (« Autres ») est reconnue quelle que soit l'écriture du WC ou du lave-linge (198), avec « à », un numéro ou une lettre
   (199) ; une pièce énumérée avec le WC ou le lave-linge garde sa ligne, elle ne la perd que si elle les situe (200) ; constat signé avant
   m234 : ses lignes d'alors (201) ; constat de l'écran et PDF (202) */
async function ligneAjoutee(){
  const A = await C.ouvrir(), p = A.p, S = ' : évacuation cassée', COM = ' : évacuation commune percée sous le plancher, eaux usées au sol';
  const WCX = 'W.C. extérieur raccordé au réseau EP', ETA = 'WC à l\'étage' + S, DEUX = 'WC et salle de bain' + COM;
  /* lignes où anomRows range l'anomalie d'un constat non signé ; [observation, localisation, attendu, options : aj, lignes ajoutées (EU) ;
     nc, lignes du formulaire non comptées (« Évier » d'office) ; res, réseau ; inst, installation choisie à la main]. Ligne ajoutée : [libellé] */
  const ranger = cas => p.evaluate(cas => { const T = window.__VT, L = (id, groupe, label, std, nb) => ({id, groupe, label, std, nb, raccord: '', conforme: '', methodes: []});
    const rows = o => [['wc', 'EU', 'WC'], ['lavelinge', 'EU', 'Lave-linge'], ['evier', 'EU', 'Évier'], ['sdb', 'EU', 'Salle de bain (douche ou baignoire et lavabo)'],
      ['cuisine', 'EU', 'Cuisine (évier, lave-vaisselle)'], ['siphon', 'EU', 'Siphon de garage'], ['gout_av', 'EP', 'Gouttière(s) avant'], ['gout_ar', 'EP', 'Gouttière(s) arrière'], ['grilles', 'EP', 'Grilles'],
      ['siphon_sol', 'EP', 'Siphon de sol']]
      .map(([id, g, label]) => L(id, g, label, true, (o.nc || ['evier']).indexOf(id) >= 0 ? '0' : '1')).concat((o.aj || []).map((l, i) => L('x' + (i + 1), o.res || 'EU', l, false, '1')));
    return cas.map(([obs, loc, att, o]) => T.anomRows({rows: rows(o || {})}, {reseau: (o || {}).res || 'EU', observation: obs, localisation: loc, installation: (o || {}).inst || ''})
      .map(r => r.std ? r.id : '[' + r.label + ']').join('+') || 'aucune'); }, cas);
  const table = async (num, cas) => { const vu = await ranger(cas);
    cas.forEach(([obs, loc, att, o], i) => R.ok(vu[i] === att, num + ' « ' + obs.replace(/\n/g, '⏎') + ' »' + (loc ? ', localisation « ' + loc + ' »' : '') + (o && o.aj ? ', ligne ajoutée « ' + o.aj.join(' », « ') + ' »' : '')
      + (o && o.nc ? ', non comptée : ' + (o.nc.join(', ') || 'aucune') : '') + (o && o.inst ? ', installation choisie ' + o.inst : '') + (o && o.res ? ', ' + o.res : '') + ' : ' + vu[i] + (vu[i] === att ? '' : ' (attendu ' + att + ')'))); };
  try {
    /* 198 (T1, D1) : une seule écriture du WC et du lave-linge ; chaque écriture du libellé contre chaque écriture du texte */
    const croise = async (L, suite) => { for (const l of L){ const vu = await ranger(L.map(t => [t + suite, '', '', {aj: [l]}])), ko = L.filter((t, i) => vu[i] !== '[' + l + ']');
      R.ok(!ko.length, '198 (T1) ligne ajoutée « ' + l + ' » : seule liée à une anomalie « ' + L.join(' », « ') + suite + ' »' + (ko.length ? ' (non reconnue : ' + ko.map(t => '« ' + t + ' » → ' + vu[L.indexOf(t)]).join(', ') + ')' : '')); } };
    await croise(['W.C. extérieur', 'WC extérieur', 'W-C extérieur', 'W C extérieur'], ' raccordé au réseau EP');
    await croise(['Lave-linge du garage', 'Machine à laver du garage', 'Lavelinge du garage', 'Machines à laver du garage'], ' : rejet dans la grille');
    await table('198 (T1, témoin)', [['Machine à laver la vaisselle du garage' + S, '', 'lavelinge', {aj: ['Lave-linge du garage']}], ['Lave-linge du garage' + S, '', 'lavelinge', {aj: ['Machine à laver la vaisselle du garage']}],
      ['Toilettes extérieures' + S, '', 'wc', {aj: ['WC extérieur']}], ['WC extérieur' + S, '', 'wc', {aj: ['Toilettes extérieures']}], ['Toilettes extérieures' + S, '', '[Toilettes extérieures]', {aj: ['Toilettes extérieures']}],
      ['Rejet au réseau EP', 'WC extérieur', '[WC extérieur]', {aj: ['WC extérieur']}], ['WC intérieur' + S, '', 'wc', {aj: ['W.C. extérieur']}],
      ['Machine à laver du garage' + S, '', '[Machine du garage]', {aj: ['Machine du garage']}]]);
    /* 199 (T2, D2) : « à » et « n° » ne comptent pas ; un numéro ou une lettre suit le même mot que dans le libellé */
    await table('199 (T2)', ['WC à l\'étage', 'Salle de bain à l\'étage', 'Évier à l\'arrière', 'Bidet à l\'étage', 'Bac à douche', 'WC 2', 'WC n° 2', 'WC R+1', 'WC R-1', 'WC appartement A', 'WC appartement D', 'WC appartement A, RDC',
      'Machine à laver la vaisselle du garage'].map(l => [l + S, '', '[' + l + ']', {aj: [l]}]).concat([['WC n° 2' + S, '', '[WC 2]', {aj: ['WC 2']}], ['WC 2' + S, '', '[WC n° 2]', {aj: ['WC n° 2']}],
      ['W.C. de l\'étage' + S, '', '[WC à l\'étage]', {aj: ['WC à l\'étage']}], ['WC 2' + S, '', '[WC 2]', {aj: ['WC 1', 'WC 2']}], ['WC A L\'ETAGE' + S, '', '[WC A L\'ETAGE (CHAMBRE)]', {aj: ['WC A L\'ETAGE (CHAMBRE)']}],
      ['Rejet au réseau EP', 'WC à l\'étage', '[WC à l\'étage]', {aj: ['WC à l\'étage']}], ['WC appartement B' + S, '', '[WC appartement B]', {aj: ['WC appartement B', 'WC appartement D']}]]));
    await table('199 (T2, témoin)', [['2 WC bouchés', '', 'wc', {aj: ['WC 2']}], ['WC, 2 fuites', '', 'wc', {aj: ['WC 2']}], ['WC - 2 fuites', '', 'wc', {aj: ['WC 2']}], ['WC + 2 lavabos' + S, '', 'wc', {aj: ['WC 2']}], ['WC 20' + S, '', 'wc', {aj: ['WC 2']}],
      ['WC 1' + S, '', 'wc', {aj: ['WC 2']}], ['WC appartement B' + S, '', 'wc', {aj: ['WC appartement A']}],
      ['WC appartement B, RDC' + S, '', 'wc', {aj: ['WC appartement A, RDC']}], ['WC R-1' + S, '', 'wc', {aj: ['WC R+1']}], ['WC R+1' + S, '', 'wc', {aj: ['WC R-1']}], ['WC du rez-de-chaussée' + S, '', 'wc', {aj: ['WC à l\'étage']}],
      ['2 fuites au WC', '', 'wc', {aj: ['2 WC']}], ['WC de l\'étage' + S, '', '[WC de l\'étage]', {aj: ['WC de l\'étage']}], ['Regard EP plein', '', '[Regard EP]', {aj: ['Regard EP'], res: 'EP'}],
      ['Regard plein, rejet EP au sol', '', 'aucune', {aj: ['Regard EP'], res: 'EP'}]]);
    /* 200 (T3, D5 et D6) : pièce et appareil énumérés, toutes leurs lignes ; la pièce qui situe l'appareil ne lie pas la sienne */
    const WS = 'wc+sdb', WSC = 'wc+sdb+cuisine', EV = {nc: []};
    await table('200 (T3)', [[DEUX, '', WS], ['WC, salle de bain et cuisine' + COM, '', WSC], ['Cuisine et lave-linge' + COM, '', 'lavelinge+cuisine'], ['Salle de bain : évacuation commune avec le WC', '', WS],
      ['WC et siphon de la cuisine' + S, '', 'wc+cuisine'], ['Salle de bain / W.C.' + COM, '', WS], ['WC - Salle de bain' + COM, '', WS], ['WC – Salle de bain' + COM, '', WS], ['S.D.B. — W.C.' + COM, '', WS],
      ['Rejet WC, salle de bain et cuisine', '', WSC], ['Eaux usées de la cuisine et du WC au sol', '', 'wc+cuisine'], ['WC et SDB' + COM, '', WS], ['WC bouché. Salle de bain : siphon cassé.', '', WS],
      ['WC bouché ; salle de bain : siphon cassé', '', WS], ['WC + salle d\'eau' + COM, '', WS], ['WC & salle de bain' + COM, '', WS], ['WC bouché ! Salle de bain inondée', '', WS], ['WC bouché\nSalle de bain : siphon cassé', '', WS],
      ['Salle de bain ou WC : odeur d\'égout', '', WS], ['Salle de bain ainsi que W.C.' + COM, '', WS], ['WC de la salle de bain et de la cuisine d\'été' + S, '', 'wc+cuisine'],
      ['WC et lave-linge, cuisine' + COM, '', 'wc+lavelinge+cuisine'], ['WC et lave-linge de la salle de bain' + S, '', WS, {nc: ['evier', 'lavelinge']}]]);
    await table('200 (T3, témoin)', [['WC et lave-linge de la salle de bain' + S, '', 'wc+lavelinge'], ['Salle de bain : WC fuyard', '', 'wc'], ['WC (salle de bain)' + S, '', 'wc'], ['W.C. de la salle de bain', '', 'wc'],
      ['S.D.B. : W.C. fuyard', '', 'wc'], ['W.C. S.D.B. bouché', '', 'wc'], ['WC bouché et odeurs', 'Salle de bain', 'wc'], ['Fuite, WC de la salle de bain', '', 'wc'], ['Machine à laver de la cuisine' + S, '', 'lavelinge'],
      ['Salle de bain du R+1 : WC fuyard', '', 'wc'], ['Salle de bain à 1,50 m : WC fuyard', '', 'wc'], ['Salle de bain où le WC fuit', '', 'wc'], ['Salle de bain du 1er ét. : WC fuyard', '', 'wc'],
      ['Évier et salle de bain' + COM, '', 'evier+sdb', EV] /* m235 ; « Évier » seule avant */, ['Évier et salle de bain' + COM, '', 'sdb'], ['Lavabo et WC de la salle de bain' + S, '', 'wc+evier', EV], ['Douche et WC de la salle de bain' + S, '', WS],
      ['Lave-vaisselle et lave-linge de la cuisine' + S, '', 'lavelinge+cuisine'], ['Machine à laver la vaisselle et salle de bain' + COM, '', 'lavelinge+sdb'], [DEUX, '', 'sdb', {nc: ['wc']}], [DEUX, '', 'wc', {inst: 'wc'}],
      [DEUX, '', 'aucune', {res: 'EP'}], ['Rejet au réseau EP', 'Salle de bain et WC', WS], ['WC : rejet au réseau EP', 'Salle de bain et cuisine', 'wc']]);
    await table('200 (T3, limite acceptée)', [['WC bouché et mal raccordé dans la salle de bain', '', WS], ['WC bouché, salle de bain du haut', '', WS]]);
    /* 206 (T9, D8) : une ligne ajoutée reçoit l'anomalie, les autres installations que le texte énumère aussi ; une pièce ou la localisation qui la situent, non */
    const EP = ' raccordés au réseau EP', ET = 'WC à l\'étage', aj = (...l) => ({aj: l}), ajE = (...l) => ({aj: l, nc: []}), ajP = (...l) => ({aj: l, res: 'EP'}), E = '[' + ET + ']', MG = 'Machine à laver du garage';
    await table('206 (T9)', [[ET + ' et lave-linge' + EP, '', E + '+lavelinge', aj(ET)], [ET + ', salle de bain et cuisine' + COM, '', E + '+sdb+cuisine', aj(ET)], ['Évier de la cuisine et machine à laver du garage' + EP, '', '[' + MG + ']+evier', ajE(MG)],
      ['Évier de la cuisine et machine à laver du garage' + EP, '', '[' + MG + ']+cuisine', aj(MG)], ['Rejet évier, lave-linge (sous-sol) et lavabo (étage) sur le réseau EP', 'garage', '[' + MG + ']+evier', ajE(MG)],
      ['WC et salle de bain à l\'étage' + COM, '', '[Salle de bain à l\'étage]+wc', aj('Salle de bain à l\'étage')], ['WC et salle de bain à l\'étage' + COM, '', WS, aj(ET)], [ET + ' et salle de bain' + COM, '', E + '+sdb', aj(ET)],
      ['WC du rez-de-chaussée et WC à l\'étage' + EP, '', E + '+wc', aj(ET)], ['WC du rez-de-chaussée et de l\'étage' + EP, '', E + '+wc', aj(ET)], ['WC du rez-de-chaussée et lavabo de l\'étage' + EP, '', 'wc+evier', ajE(ET)],
      ['WC 2 et évier' + COM, '', '[WC 2]+evier', ajE('WC 2')], ['WC, bac à douche et évier' + COM, '', '[Bac à douche]+wc+evier', ajE('Bac à douche')], ['WC et bidet à l\'étage' + COM, '', '[Bidet à l\'étage]+wc', aj('Bidet à l\'étage')],
      ['Lavabo et WC 2 de la salle de bain' + S, '', '[WC 2]+sdb', aj('WC 2')], ['WC 2 et siphon de garage' + EP, '', '[WC 2]+siphon', aj('WC 2')],
      ['Lave-linge raccordé au réseau EP', ET, E + '+lavelinge', aj(ET)], ['Lave-linge évacué dans le WC à l\'étage', '', E + '+lavelinge', aj(ET)], ['WC et lave-linge' + EP, 'Étage', E + '+lavelinge', aj(ET)], ['Lavabo : siphon fuyard', 'Salle de bain 2', 'evier', ajE('Salle de bain 2')], ['WC' + S, 'Salle de bain 2', 'wc', aj('Salle de bain 2')], ['Lavabo de la salle de bain 2 : siphon fuyard', '', 'evier', ajE('Salle de bain 2')],
      ['Rejet au réseau EP', 'Salle de bain - WC 2', '[WC 2]+sdb', aj('WC 2')], ['Rejet au réseau EP', 'WC 2 de la salle de bain', '[WC 2]+sdb', aj('WC 2')],
      ['WC 2 et douche extérieure' + S, '', '[Douche extérieure]+[WC 2]', aj('WC 2', 'Douche extérieure')], ['Regard EU et ballon d\'eau chaude : fuite', '', '[Regard EU]+[Ballon d\'eau chaude]', aj('Regard EU', 'Ballon d\'eau chaude')],
      ['Grille, siphon de sol et regard EP à l\'arrière bouchés', '', '[Regard EP à l\'arrière]+grilles+siphon_sol', ajP('Regard EP à l\'arrière')], ['Gouttière avant et descente 2 bouchées', '', '[Descente 2]+gout_av', ajP('Descente 2')],
      ['Regard EP 2 plein', '', '[Regard EP 2]', ajP('Regard EP', 'Regard EP 2')],
      ['Regard EP et regard EP 2 pleins', '', '[Regard EP]+[Regard EP 2]', ajP('Regard EP', 'Regard EP 2')]]);
    const CH = 'Chaudière (purge, condensat)', BA = 'Ballon d\'eau chaude';
    await table('206 (T9, témoin)', [['WC bouché et mal raccordé à l\'étage', '', 'wc', aj(ET)], ['WC bouché, débordement', 'Étage', E, aj(ET)], ['WC 2 de la salle de bain' + S, '', '[WC 2]', aj('WC 2')], ['WC 2 de la salle de bain' + S, '', '[WC 2]', {aj: ['WC 2'], nc: ['wc']}],
      ['WC 2 bouché', 'Salle de bain', '[WC 2]', aj('WC 2')], ['Rejet au réseau EP', 'Chaudière de la cuisine', '[' + CH + ']', aj(CH)], ['Condensat de la chaudière évacué au sol, eaux stagnantes', 'Cuisine', '[' + CH + ']', aj(CH)], ['Chaudière de la cuisine et du cellier : condensat au sol', '', '[' + CH + ']', aj(CH)],
      [BA + ' fuyard', 'WC', '[' + BA + ']', aj(BA)], ['Attente non bouchée sous l\'évier', '', '[Attente]', ajE('Attente')], ['Descente EP bouchée', 'Façade avant', '[Descente EP]', ajP('Descente EP')], ['Descente EP avant et arrière bouchées', '', '[Descente EP]', ajP('Descente EP')],
      ['Lavabo : siphon fuyard', 'Salle de bain 2', '[Salle de bain 2]', aj('Salle de bain 2')], ['Douche bouchée', 'Salle de bain 2', '[Salle de bain 2]', aj('Salle de bain 2')]]);
    /* 207 (T10, D9) : libellé que seul m234 reconnaît (« W.C. (étage) ») et réduit au nom d'une ligne du formulaire comptée : ses mots entre parenthèses comptent ; ils restent
       facultatifs pour la ligne que la règle d'avant reconnaît (« WC (étage) »), et sans autre ligne à lier */
    const LC = 'Lave-linge de la cuisine' + S, RC = 'WC du rez-de-chaussée' + S;
    await table('207 (T10)', [[RC, '', 'wc', aj('W.C. (étage)')], [LC, '', 'lavelinge', aj('Machine à laver (garage)')], [LC, '', 'lavelinge', aj('Lavelinge (garage)')],
      ['WC bouché', '', 'wc', aj('W.C. (étage)')], ['WC du rez-de-chaussée et de l\'étage' + EP, '', '[W.C. (étage)]+wc', aj('W.C. (étage)')]]);
    await table('207 (T10, témoin)', [['WC de l\'étage' + S, '', '[W.C. (étage)]', aj('W.C. (étage)')], ['WC bouché', 'Étage', '[W.C. (étage)]', aj('W.C. (étage)')], ['Lave-linge du garage' + S, '', '[Machine à laver (garage)]', aj('Machine à laver (garage)')],
      ['WC bouché', '', '[WC (étage)]', {aj: ['WC (étage)'], nc: ['wc']}], ['Chaudière fuyarde', '', '[' + CH + ']', aj(CH)], ['WC 2 bouché', '', '[WC 2 (étage)]', aj('WC 2 (étage)')], ['Descente EP bouchée', '', '[Descente EP (cour)]', ajP('Descente EP (cour)')]]);
    /* 208 (T11, D10) : le « à » du texte n'est pas la lettre A ; « L » finale, une unité ; observation et localisation lues à part pour un numéro ; « R+1 », un seul mot */
    const AB = l => aj(l + ' A', l + ' B'), AP = aj('WC appartement A'), R1 = aj('WC R+1');
    await table('208 (T11)', [['Grille à nettoyer', '', 'grilles', ajP('Grille A', 'Grille B')], ['Grille à l\'arrière bouchée', '', 'grilles', ajP('Grille A')], ['WC à raccorder au réseau EU', '', 'wc', AB('WC')], ['WC appartement à gauche' + S, '', 'wc', AP], ['WC appartement a l\'etage' + S, '', 'wc', AP],
      ['Cuve de 3000 litres : trop-plein raccordé au réseau EU', '', '[Cuve 3000 L]', ajP('Cuve 3000 L')], ['Fuite du WC', '2 m de la façade', 'wc', aj('WC 2')], ['Fuite au WC', '1 m du mur', 'wc', aj('WC 1')], ['WC du R+1' + S, '', '[WC R+1]', R1], ['WC (R+1)' + S, '', '[WC R+1]', R1]]);
    await table('208 (T11, témoin)', [['Grille A à nettoyer', '', '[Grille A]', ajP('Grille A', 'Grille B')], ['WC B à raccorder', '', '[WC B]', AB('WC')], ['WC appartement A à l\'étage' + S, '', '[WC appartement A]', AP], ['Fuite du WC', 'R+1', '[WC R+1]', R1], ['Fuite du WC', 'R-1', 'wc', R1], ['Fuite du WC', 'R-1', '[WC R-1]', aj('WC R-1')],
      ['Fuite du WC', 'Appartement 2', '[WC appartement 2]', aj('WC appartement 2')]]);
    /* 209 (T12, D8 à D10) : libellé qui énumère lui-même, appareil de la pièce ajoutée, « R + 1 », « à » et « A » du même libellé */
    const WL = 'WC et lavabo du garage', WE = 'WC et lavabo à l\'étage', BD = 'Bac à douche A, RDC';
    await table('209 (T12)', [[WE + EP, '', '[' + WE + ']', ajE(WE)], [WE + ', WC à l\'étage bouché', '', '[' + WE + ']+wc', ajE(WE)], ['WC + 2 lavabos' + EP, '', '[WC + 2 lavabos]', ajE('WC + 2 lavabos')],
      ['Salle d\'eau 2 : douche et lavabo' + EP, '', '[Salle d\'eau 2]+evier', ajE('Salle d\'eau 2')],
      ['WC R + 1 bouché', '', '[WC R+1]', R1], [BD + S, '', '[' + BD + ']', aj(BD)], ['Attente machine à laver sans siphon', '', '[Attente machine à laver]', aj('Attente machine à laver')],
      ['Machine à laver 2 de la salle de bain' + S, '', '[Machine à laver 2]', {aj: ['Machine à laver 2'], nc: ['lavelinge']}]]);
    await table('209 (T12, témoin)', [[WL + EP, '', '[' + WL + ']', ajE(WL)], ['Local technique : ' + WL + ' sans siphon', '', '[' + WL + ']', ajE(WL)], ['WC cassé au RDC, lavabo et douche à l\'étage', '', 'wc+evier+sdb', ajE(WE)], ['WC (2) bouché', '', '[WC (2)]', aj('WC (2)')],
      ['Chaudière : condensats rejetés dans le lavabo, sans siphon', '', '[Chaudière]', ajE('Chaudière')], ['Douche du RDC et WC de la salle de bain 2 bouchés', '', 'wc+sdb', aj('Salle de bain 2')], ['Évier de la cuisine d\'été' + S, '', '[Cuisine d\'été]', ajE('Cuisine d\'été')], ['Attente machine à laver sans siphon', '', '[Attente machine]', aj('Attente machine')]]);
    /* 210 (T13, D8) : la ligne ajoutée que la règle d'avant (v1.7.7) reconnaît seule reste seule liée (m241, R2 : avec l'appareil que le texte énumère avec elle, à un même défaut : « +evier ») ; les lignes du formulaire qu'elle trouvait restent liées
       quand le lieu ou le mot du libellé est dit d'une autre installation. Mêmes attendus en v1.7.7, sauf [libellé précis] : « WC du RDC » et « WC de l'étage » */
    const RE = ' raccordé au réseau EP', SE = 'Salle de bain étage', SO = 'Salle d\'eau', CE = 'Cuisine d\'été', LG0 = 'Lavabo (garage)', TER = 'Grille (terrasse arrière)', seule = (l, ...cas) => cas.map(([obs, loc, o, avec]) => [obs, loc || '', '[' + l + ']' + (avec || ''), Object.assign({aj: [l], nc: []}, o || {})]);
    await table('210 (T13)', [].concat(seule('WC (RDC)', ['WC du rez-de-chaussée' + RE]), seule('WC (1er étage)', ['WC' + RE, 'Étage']), seule('Salle de bain (1er étage)', ['Salle de bain de l\'étage' + S]), seule('Cuisine (RDC)', ['Cuisine du rez-de-chaussée' + S]),
      seule('WC (étage)', [RC], ['WC bouché'], ['WC et évier' + EP, '', {nc: ['wc']}, '+evier'], ['WC et lave-linge' + EP, '', {nc: ['wc']}, '+lavelinge'], ['WC de la salle de bain' + RE, '', {nc: ['wc']}]), seule('Lave-linge (garage)', [LC], ['Évier et lave-linge' + EP, '', {nc: ['lavelinge']}, '+evier']),
      seule('Évier (garage)', ['Évier de la cuisine' + S]), seule('Salle de bain (étage)', ['Salle de bain du rez-de-chaussée' + S]), seule(TER, ['Grille de la terrasse bouchée', '', {res: 'EP'}]),
      seule('Lavabo (étage)', ['Lavabo' + RE]), seule('Lavabo (WC)', ['Lavabo' + RE]), seule(LG0, ['Lavabo' + RE], ['Rejet du lavabo, de la buanderie et du siphon (sous escalier) vers le réseau EP']),
      seule('Regard EU', ['Regard EU (WC et cuisine) bouché'], ['Regard EU recevant le WC et la douche non étanche'], ['Regard EU obstrué, refoulement dans la douche']), seule('Attente', ['Attentes lave-linge et lave-vaisselle non bouchées']),
      seule(CH, ['Chaudière : purge et condensat rejetés dans l\'évier']), seule('Studio', ['Studio : WC, douche et évier' + EP]), seule('Buanderie', ['Buanderie : lave-linge et évier' + EP]), seule(CE, [CE + ' : évier et lave-vaisselle' + EP]),
      seule('Regard EP', ...['Regard EP recevant la grille et la descente avant non visitable', 'Regard EP bouché, au pied de la descente avant', 'Gouttières avant et arrière et regard EP bouchés'].map(t => [t, '', {res: 'EP'}]), ['Gouttière et regard EP bouchés', 'Façade avant', {res: 'EP'}]),
      seule(SE, [SE + ' : douche et lavabo' + EP], ['Lavabo : siphon fuyard', SE]), seule(SO, [SO + ' : WC, douche et lavabo' + EP]), seule(WL, ['WC, douche et lavabo du garage' + EP]), seule('Étage WC', [WE + EP]), seule('Douche extérieure', ['Douche extérieure et WC' + COM, '', null, '+wc']),
      seule('WC étage', ['Raccordement du WC et du lavabo de l\'étage sur le réseau EP', '', null, '+evier'], ['Rejet du WC et du lavabo de l\'étage vers le réseau EP', '', null, '+evier'], ['WC étage et lave-linge' + EP, '', null, '+lavelinge'], ['WC du rez-de-chaussée et lavabo de l\'étage' + EP, '', null, '+evier']),
      seule('Lave-linge du garage', ['Lave-linge et lave-vaisselle du garage' + EP]), seule('Lave-vaisselle du garage', ['WC et lave-vaisselle du garage' + EP, '', null, '+wc']), seule('WC appartement D', ['WC appartement B' + S], ['WC appartement L' + S]),
      [['WC bouché. Lavabo à l\'étage non raccordé', '', 'wc+evier', ajE(ET)], ['Lavabo à l\'étage non raccordé, WC bouché', '', 'wc+evier', ajE(ET)], ['WC bouché et douche à l\'étage non raccordée', '', WS, aj(ET)],
      ['WC du RDC bouché, bidet de l\'étage non raccordé', '', 'wc', aj(ET)], ['Rejet évier, lave-linge (sous-sol) et lavabo (étage) sur le réseau EP', '', 'lavelinge+evier', ajE('Évier à l\'étage')],
      ['WC 2 bouché et mal raccordé à l\'étage', '', 'wc', aj('WC 2 étage')], ['WC 2 et lavabo au RDC' + S, '', 'wc+evier', ajE('RDC WC 2')], ['Machine à laver' + RE, '', 'lavelinge', aj('Machine A')],
      ['WC du RDC et lavabo de l\'étage' + EP, '', '[WC du RDC]+evier', ajE('WC du RDC', 'WC de l\'étage')]]));
    /* 211 (T14, D8) : « WC du RDC et de l'étage », « Regard EP 2 et 3 » : un second endroit, ou une localisation qui en donne deux, garde aussi la ligne d'avant */
    await table('211 (T14)', [['WC du RDC et de l\'étage' + EP, '', '[WC du RDC]+[WC de l\'étage]', aj('WC du RDC', 'WC de l\'étage')], ['WC 1 et 2 bouchés', '', '[WC 1]+[WC 2]', aj('WC 1', 'WC 2')], ['WC 1 et 2 bouchés', '', '[WC 1]+wc', aj('WC 1')], ['WC B et C bouchés', '', '[WC B]+[WC C]', aj('WC B', 'WC C')], ['WC B et C bouchés', '', '[WC B]+wc', aj('WC B')],
      ['WC de l\'étage et de la salle de bain' + EP, '', E + '+wc+sdb', aj(ET)], ['Regard EP 2 et 3 pleins', '', '[Regard EP 2]+[Regard EP 3]', ajP('Regard EP 2', 'Regard EP 3')], ['Regard EP 2 et 3 pleins', '', '[Regard EP]+[Regard EP 2]', ajP('Regard EP', 'Regard EP 2')], ['Les 2 WC sont raccordés au réseau EP', 'RDC et étage', E + '+wc', aj(ET)]]);
    /* 212 (T15, D8) : un cas au moins par garde de la règle ; aucun de ces libellés n'est reconnu par la règle d'avant (v1.7.7), sauf « WC (étage) », « Attente » */
    const AW = '[W.C. appartement D]', PS = 'pleins', BE = 'Bidet à l\'étage';
    await table('212 (T15)', [['WC bouché', '', '[W.C. (étage)]', {aj: ['W.C. (étage)'], nc: ['wc']}], ['WC bouché', '', 'wc', aj('W.C.')], ['WC bouché', ET, E, aj(ET)], ['WC bouché', ET + ', côté jardin', E, aj(ET)],
      ['WC appartement D' + S, '', AW, aj('W.C. appartement D')], ['WC appartement B' + S, '', 'wc', aj('W.C. appartement D')], ['Cuve à fioul 3000 litres : trop-plein raccordé au réseau EP', '', '[Cuve à fioul 3000 L]', ajP('Cuve à fioul 3000 L')],
      ['Regard à l\'arrière : rejet EP au sol', '', 'aucune', ajP('Regard EP à l\'arrière')], ['Regard EP 1 et 2 ' + PS, '', '[Regard EP 1]+[Regard EP 2]', ajP('Regard EP 1', 'Regard EP 2', 'Descente 2')],
      ['Lave-vaisselle près du sèche-linge à la cave' + S, '', 'cuisine', aj('Lave-linge à la cave')], ['WC : 2 fuites', '', 'wc', aj('WC 2')], ['WC du RDC évacué dans le WC 2', '', '[WC 2]+wc', aj('WC 2')],
      ['WC du RDC et WC 2 bouchés', '', '[WC (étage)]+[WC 2]', aj('WC (étage)', 'WC 2')], ['Attente du RDC non bouchée', '', '[Attente (RDC)]', aj('Attente (RDC)', 'Attente (étage)')],
      ['WC de la salle de bain' + S, '', '[W.C. de la salle de bain]', aj('W.C. de la salle de bain')], ['Évier de la cuisine à l\'étage' + S, '', 'evier', ajE('Cuisine à l\'étage')],
      ['WC de l\'étage et du garage' + EP, '', E + '+wc', aj(ET)], [ET + ' et à la cave' + EP, '', E + '+wc', aj(ET)], [ET + ' et au sous-sol' + EP, '', E + '+wc', aj(ET)], ['WC du RDC, de l\'étage et du garage' + EP, '', E + '+wc', aj(ET)],
      [ET + ' bouché et c\'est ancien', '', E, aj(ET)], ['Rejet du ' + ET + ' et du siphon de garage vers le réseau EP', '', E + '+siphon', aj(ET)], ['Rejet du ' + ET + ' et du bidet à l\'étage au sol', '', E + '+[' + BE + ']', aj(ET, BE)],
      ['Rejet au réseau EP', 'WC 2 à l\'étage', '[WC 2 à l\'étage]', aj(ET, 'WC 2 à l\'étage')], ['Attente non bouchée', ET, '[Attente]', aj('Attente', ET)], ['Attente non bouchée', 'Cuisine', '[Attente à la cuisine]', aj('Attente à la cuisine')],
      [ET + ' évacué dans le WC du RDC', '', E + '+wc', aj(ET)], [ET + ' à gauche évacué dans le WC du RDC', '', E + '+[WC à gauche]+wc', aj(ET, 'WC à gauche')]]);
    await table('212 (T15, limite acceptée)', [['Machine à laver à l\'étage' + S, '', '[Machine à l\'étage]+lavelinge', aj('Machine à l\'étage')]]);
    /* 213 (T16, D8) : le texte cite la ligne ajoutée sans parler d'elle (elle reçoit les eaux, manque ou est à créer), ses mots sont loin l'un de l'autre, ou il
       compte plusieurs installations (« celui du RDC », « tous les étages ») : la ligne du formulaire reste, comme en v1.7.7 */
    const RA = 'Regard à l\'arrière', ML = 'Machine à laver garage', WD = 'WC à l\'extérieur';
    await table('213 (T16, eaux pluviales)', [['Descente EP avant non raccordée au regard EP', '', 'gout_av', ajP('Regard EP', 'Descente EP')], ['Descente EP non raccordée au regard EP', 'Façade avant', 'gout_av', ajP('Regard EP', 'Descente EP')],
      ['Descente EP avant et regard EP obstrués', '', '[Regard EP]+gout_av', ajP('Regard EP', 'Descente EP')], ['Descente EP raccordée au regard EP', '', '[Descente EP]', ajP('Regard EP', 'Descente EP')],
      ['Descente EP arrière raccordée au puisard saturé', '', 'gout_ar', ajP('Descente EP', 'Puisard')], ['Descente EP raccordée au réseau EU', 'Façade avant gauche', 'gout_av', ajP('Descente EP à gauche')],
      ['Descente EP à gauche raccordée au réseau EU', '', '[Descente EP à gauche]', ajP('Descente EP à gauche')], ['Rejet de la descente EP arrière sur le regard EU', '', 'gout_ar', ajP(RA)],
      ['Descente EP sans regard de visite', 'Façade arrière', 'gout_ar', ajP(RA)], ['Descente EP non visitable, regard à créer', 'Façade arrière', 'gout_ar', ajP(RA)],
      ['Passage du réseau EP arrière dans le regard EU', '', 'aucune', ajP(RA)], ['Absence de regard à l\'arrière', '', 'aucune', ajP(RA)], ['Regard à l\'arrière sans cunette', '', '[Regard à l\'arrière]', ajP(RA)],
      ['Regard bouché', 'Façade arrière', '[Regard à l\'arrière]', ajP(RA)], ['Grille avant raccordée sur le regard EU arrière', '', 'grilles', ajP('Grille à l\'arrière')],
      ['Absence de regard de visite EP en limite de propriété', 'Descente en façade arrière', 'aucune', ajP('Descente EP')]]);
    await table('213 (T16, endroit d\'une destination ou d\'un dégât)', [['Lave-linge raccordé au siphon de garage', '', 'siphon+lavelinge', aj(ML)], ['Lave-linge : rejet au sol dans le garage', '', 'lavelinge', aj(ML)],
      ['Machine à laver du garage raccordée au réseau EP', '', '[Machine à laver garage]', aj(ML)], ['WC du RDC raccordé sur la chute EP de l\'étage', '', 'wc', aj(ET)], ['WC du RDC : odeurs jusqu\'à l\'étage', '', 'wc', aj(ET)],
      ['WC : évacuation cassée sous le plancher de l\'étage', '', 'wc', aj(ET)], ['WC : évacuation cassée à l\'extérieur', '', 'wc', aj(WD)], ['WC à l\'extérieur raccordé au réseau EP', '', '[WC à l\'extérieur]', aj(WD)],
      ['Évier de la cuisine : rejet à l\'extérieur', '', 'evier', ajE('Évier à l\'extérieur')], ['Cuisine du RDC : évacuation cassée sous le plancher de l\'étage', 'Garage', 'cuisine', aj('Cuisine à l\'étage')],
      ['Lave-linge du RDC raccordé au réseau EP', 'Garage', 'lavelinge', aj(ML)], ['Machine à laver du garage : évacuation cassée. Infiltrations au sous-sol', '', '[Machine à laver garage]+lavelinge', aj(ML)],
      ['W.C. du RDC : rejet EP, odeurs à l\'étage', '', 'wc', aj('WC étage')]]);
    await table('213 (T16, plusieurs endroits)', [['Le WC de l\'étage et celui du RDC sont raccordés au réseau EP', '', '[WC à l\'étage]+wc', aj(ET)], ['WC de l\'étage raccordé au réseau EP, de même pour celui du RDC', '', '[WC à l\'étage]+wc', aj(ET)],
      ['Les deux WC (étage et RDC) sont raccordés au réseau EP', '', '[WC à l\'étage]+wc', aj(ET)], ['WC des deux étages raccordés au réseau EP', '', '[WC à l\'étage]+wc', aj(ET)],
      ['WC étage et RDC raccordés au réseau EP', '', '[WC à l\'étage]+wc', aj(ET)], ['WC raccordés au réseau EP', 'Tous les étages', '[WC à l\'étage]+wc', aj(ET)], ['WC raccordés au réseau EP', 'RDC-étage', '[WC à l\'étage]+wc', aj(ET)],
      ['Les 2 WC de l\'étage sont raccordés au réseau EP', '', '[WC à l\'étage]', aj(ET)], ['Étage : WC bouché', '', '[WC à l\'étage]', aj(ET)], ['À l\'étage, le WC est bouché', '', '[WC à l\'étage]', aj(ET)],
      ['WC bouché', '1er étage, palier', '[WC à l\'étage]', aj(ET)], ['Étage : lavabo bouché', '', 'aucune', aj(ET)], ['Toilettes du RDC et de l\'étage raccordées au réseau EP', '', '[Toilettes du RDC]+wc', aj('Toilettes', 'Toilettes du RDC')],
      [ET + ' mal raccordé', 'WC du RDC', '[WC à l\'étage]+wc', aj(ET)], [ET + ' bouché, à gauche en entrant', '', '[WC à l\'étage]', aj(ET)], [ET + ' et au RDC bouchés', '', '[WC]+[WC à l\'étage]', aj('WC', ET)], [ET + ' et à la véranda' + EP, '', E + '+wc', aj(ET)],
      ['WC du RDC et du garage raccordés au réseau EP', '', 'wc', aj('WC du garage de l\'étage')], ['WC appartement A, appartement B : rejet EP', '', '[WC appartement A]+wc', aj('WC appartement A')],
      ['Siphons de la cour et du garage bouchés', '', '[Siphon de la cour]', aj('Siphon de garage', 'Siphon de la cour')], ['W.C. du RDC, lave-vaisselle et WC n° 2 : rejet au milieu naturel', '', '[WC 2]+wc+cuisine', aj('WC 2')]]);
    await table('213 (T16, appareils et pièces, libellés longs)', [['Évier, salle de bain et douche 2 raccordés au réseau EP', '', '[Douche 2]+evier+sdb', ajE('Douche 2')], ['Évier, cuisine et lave-vaisselle 2 raccordés au réseau EP', '', '[Lave-vaisselle 2]+evier+cuisine', ajE('Lave-vaisselle 2')],
      ['Salle d\'eau : purge du ballon d\'eau chaude raccordée à la douche', '', '[Douche]+[Ballon d\'eau chaude]+sdb', aj('Douche', 'Ballon d\'eau chaude')],
      ['Purge du ballon d\'eau chaude raccordée à la douche', '', '[Douche]+[Ballon d\'eau chaude]', aj('Douche', 'Ballon d\'eau chaude')],
      ['WC du garage de la maison du gardien au fond de la cour à gauche côté jardin bouché', '', '[WC du garage de la maison du gardien au fond de la cour à gauche côté jardin]', aj('WC du garage de la maison du gardien au fond de la cour à gauche côté jardin')],
      ['Lave-vaisselle bouché', 'Sèche-linge à l\'étage', 'cuisine', aj('Lave-linge à l\'étage')], ['Machine à laver la vaisselle bouchée', 'Étage', 'lavelinge', aj('Lave-linge à l\'étage')], ['2 WC raccordés au réseau EP', '', 'wc', aj('2 WC')]]);
    /* 214 (T17, D8) : ce que la relecture de la règle a trouvé, attendu de la v1.7.7 et lignes ajoutées nommées : niveau « R+1 », second endroit sans article, nombre
       qui compte ou mesure, localisation qui dit où vont les eaux, suite qui parle d'autre chose, pièce qui a sa propre installation, destination ou repère */
    const CAV = 'WC à la cave', EXT = 'WC à l\'extérieur', RN = 'WC R+1', RP = ['Regard EP 1', 'Regard EP 2'], GAV = 'Grille à l\'avant';
    await table('214 (T17, plusieurs endroits)', [['Rejet au réseau EP', 'WC R+1 et RDC', '[WC R+1]+wc', aj(RN)], ['Au R+1 et au RDC, WC' + EP, '', '[WC R+1]+wc', aj(RN)], ['WC gauche et droite' + EP, '', '[WC gauche]+[WC droite]', aj('WC gauche', 'WC droite')],
      ['WC n° 1 et n° 2' + EP, '', '[WC n° 2]+wc', aj('WC n° 2')], ['WC du RDC bouché et de la cave percé', '', '[WC à la cave]+wc', aj(CAV)], ['Lave-linge du RDC et du garage' + EP, '', 'lavelinge', aj('Lave-vaisselle du garage')],
      ['WC étage et bas' + EP, '', E + '+wc', aj(ET)], ['WC du RDC puis de l\'étage' + EP, '', E + '+wc', aj(ET)], ['Regards EP n° 1 et n° 2 non étanches', '', '[Regard EP 1]+[Regard EP 2]', ajP(...RP)],
      ['Grilles bouchées', 'Avant et arrière', '[Grille à l\'avant]+grilles', ajP(GAV)], ['Grille avant bouchée, arrière aussi', '', '[Grille à l\'avant]+grilles', ajP(GAV)], ['Grille avant bouchée', '', '[Grille à l\'avant]', ajP(GAV)],
      ['WC du RDC' + RE + ' et à l\'étage non visité', '', 'wc', aj(ET)], ['WC' + RE + ' et à l\'extérieur regard bouché', '', 'wc', aj(EXT)], ['WC du RDC' + RE + ' et à l\'étage, douche bouchée', '', 'wc+sdb', aj(ET)], ['WC du RDC' + RE + ' et à la cave, canalisation percée', '', 'wc', aj(CAV)],
      ['Salle de bain du RDC et WC de l\'étage' + EP, '', E + '+sdb', aj(ET)], ['Cuisine puis WC' + EP, '', 'wc+cuisine', {}], ['Cuisine plus WC' + EP, '', 'wc+cuisine', {}], ['Cuisine mais aussi WC' + EP, '', 'wc+cuisine', {}], ['Cuisine comme WC' + EP, '', 'wc+cuisine', {}]]);
    await table('214 (T17, nombres et lettres)', [['Évier 2 bacs bouché', '', 'evier', ajE('Évier 2')], ['WC et 2 vasques' + EP, '', 'wc', aj('WC 2')], ['WC 2 fuites', '', 'wc', aj('WC 2')], ['WC à 2 vitesses bouché', '', 'wc', aj('WC 2')], ['WC 1 bouché et 2 fuites', '', '[WC 1]', aj('WC 1', 'WC 2')], ['WC 1,20 m sous le sol' + RE, '', 'wc', aj('WC 1')], ['WC 2 bouché', '', '[WC 2]', aj('WC 2')],
      ['Local 2 WC bouché', '', '[Local 2 WC]', aj('Local 2 WC')], ['Le WC a débordé', '', 'wc', aj('WC A')], ['Le WC A déborde', '', '[WC A]', aj('WC A')]]);
    await table('214 (T17, endroit d\'autre chose)', [['Odeurs jusqu\'à l\'étage', 'WC du RDC', 'wc', aj(ET)], ['Fuite à la cave', 'WC du RDC', 'wc', aj(CAV)], ['WC' + RE, 'RDC, chute de l\'étage', 'wc', aj(ET)], ['WC' + RE, 'Étage', E, aj(ET)], ['WC' + RE, 'Étage, façade arrière', E, aj(ET)], ['WC R+1' + RE, 'Étage', '[WC R+1]', aj(RN)],
      ['WC raccordé à l\'extérieur au réseau EP', '', 'wc', aj(EXT)], ['WC non ventilé vers l\'extérieur', '', 'wc', aj(EXT)], ['WC non raccordé à l\'étage', '', E, aj(ET)], ['WC sous l\'escalier de l\'étage' + RE, '', 'wc', aj(ET)],
      ['Salle de bain R+1 : douche et baignoire' + EP, '', '[Salle de bain R+1]', aj('Salle de bain R+1')], ['Cuisine de l\'appartement 2, lave-vaisselle du RDC' + RE, '', '[Cuisine appartement 2]+cuisine', aj('Cuisine appartement 2')], ['Maison à étage : WC' + RE, '', 'wc', aj(ET)], ['Maison à un étage, WC' + RE, '', 'wc', aj(ET)]]);
    await table('214 (T17, eaux pluviales)', [['Descente EP arrière → regard EP 2', '', 'gout_ar', ajP(...RP)], ['Descente EP arrière sur regard EP 2', '', 'gout_ar', ajP(...RP)], ['Gouttière arrière sur regard EP 2', '', 'gout_ar', ajP(...RP)], ['Trop-plein vers puisard', '', '[Trop-plein]', ajP('Trop-plein', 'Puisard')], ['Descente EP avant vers puisard n° 1', '', 'gout_av', ajP('Puisard n° 1')], ['Rejet EP dans le puisard n° 1', '', 'aucune', ajP('Puisard n° 1')],
      ['Tuyau percé avant le regard EP 2', '', 'aucune', ajP(...RP)], ['Racines jusqu\'au puisard n° 1', '', 'aucune', ajP('Puisard n° 1')], ['Tuyau percé entre le regard EP 1 et le regard EP 2', '', 'aucune', ajP(...RP)], ['Fissure sur regard EP 2', '', '[Regard EP 2]', ajP(...RP)],
      ['Regard EP sans tampon à l\'arrière', '', '[Regard EP arrière]', ajP('Regard EP', 'Regard EP arrière')], ['Regard EP plein sous la descente arrière', '', '[Regard EP]+gout_ar', ajP('Regard EP', 'Regard EP arrière')]]);
    /* 215 (T18, D8) : l'endroit que l'installation dit elle-même, ou dit en tête plus loin, l'emporte sur la tête et la localisation ; le verbe avoir n'est pas la lettre A ;
       un nombre qui compte ; la pièce, sujet du défaut, garde sa ligne */
    await table('215 (T18, endroit propre)', [['Étage : douche bouchée. WC extérieur descellé.', '', 'wc+sdb', aj(ET)], ['Étage : douche bouchée. WC dans le jardin descellé.', '', 'wc+sdb', aj(ET)], ['Étage : douche bouchée. WC dans la cour descellé.', '', 'wc+sdb', aj(ET)],
      ['Étage : douche bouchée. WC de la buanderie descellé.', '', 'wc+sdb', aj(ET)], ['Étage : douche bouchée. WC de l\'entrée descellé.', '', 'wc+sdb', aj(ET)], ['Étage : douche bouchée. WC sous la véranda descellé.', '', 'wc+sdb', aj(ET)],
      ['Étage : douche bouchée. WC en annexe descellé.', '', 'wc+sdb', aj(ET)], ['Étage : douche bouchée. WC sur la terrasse descellé.', '', 'wc+sdb', aj(ET)], ['Étage, douche bouchée ; WC de l\'entrée descellé', '', 'wc+sdb', aj(ET)],
      ['Étage - douche bouchée - WC de l\'entrée descellé', '', 'wc+sdb', aj(ET)], ['Étage : douche bouchée\nWC de l\'entrée descellé', '', 'wc+sdb', aj(ET)], ['À l\'étage, douche bouchée. WC de l\'entrée descellé', '', 'wc+sdb', aj(ET)],
      ['Étage : douche bouchée. Au RDC, WC de l\'entrée descellé.', '', 'wc+sdb', aj(ET)], ['Cave : siphon bouché. WC de l\'entrée descellé.', '', 'wc', aj('WC à la cave')], ['Étage : WC du couloir bouché', '', E, aj(ET)], ['Étage : douche bouchée. WC descellé.', '', E + '+sdb', aj(ET)],
      ['Lave-linge de la buanderie bouché', 'Étage', '[Lave-linge à l\'étage]', aj('Lave-linge à l\'étage', 'Lave-linge du RDC')], ['Lave-linge de la buanderie bouché', 'Étage', '[Lave-linge à l\'étage]', aj('Lave-linge à l\'étage')], ['Étage : évier de la cuisine bouché', '', '[Évier à l\'étage]', ajE('Évier à l\'étage')],
      ['Étage : WC bouché. Évier de la cuisine bouché.', '', 'wc+evier', ajE('Évier à l\'étage')], ['Étage : WC rejeté dans la cour', '', E, aj(ET)], ['Étage : WC côté cour bouché', '', E, aj(ET)], ['À l\'étage, douche bouchée. Au RDC, WC descellé.', '', 'wc+sdb', aj(ET)],
      ['À l\'étage, douche bouchée, WC descellé', '', E + '+sdb', aj(ET)], ['Étage : douche bouchée. Au RDC, évier bouché et WC descellé.', '', 'wc+evier+sdb', ajE(ET)], ['Étage : douche bouchée. En bas, WC descellé.', '', 'wc+sdb', aj(ET)],
      ['Étage : douche bouchée. RDC : évier bouché, WC descellé.', '', 'wc+evier+sdb', ajE(ET)], ['Étage : douche bouchée. Au RDC - WC descellé.', '', 'wc+sdb', aj(ET)], ['Étage : douche bouchée.\nAu RDC\nWC descellé.', '', 'wc+sdb', aj(ET)],
      ['Douche bouchée. À gauche, WC descellé', 'Étage', E + '+sdb', aj(ET)], ['Douche bouchée. Au 1er étage, WC descellé', 'Étage', E + '+sdb', aj(ET)], ['WC dans la cour descellé', 'Extérieur', '[WC à l\'extérieur]', aj('WC à l\'extérieur')],
      ['WC dans la cour descellé', 'Cave', 'wc', aj('WC à la cave')], ['WC de l\'entrée descellé', 'Extérieur', 'wc', aj('WC à l\'extérieur')], ['RDC : évier bouché. WC de l\'entrée descellé.', '', '[W.C. du RDC]+evier', ajE('W.C. du RDC')],
      ['WC de l\'entrée bouché', 'Appartement 2', '[WC appartement 2]', aj('WC appartement 2')]]);
    await table('215 (T18, lettre A)', [['Le WC de l\'appartement a une fuite', '', 'wc', aj('WC appartement A', 'WC appartement B')], ['Le WC a une fuite au niveau du joint', '', 'wc', aj('WC A', 'WC B')], ['La cuisine du logement a son évacuation sur EP', '', 'cuisine', aj('Cuisine logement A')],
      ['La grille a un barreau cassé', '', 'grilles', ajP('Grille A', 'Grille B')], ['L\'appartement a un WC raccordé aux EP', '', 'wc', aj('Appartement A')], ['WC A bouché', '', '[WC A]', aj('WC A', 'WC B')], ['Le WC a une fuite', 'Appartement A', '[WC appartement A]', aj('WC appartement A', 'WC appartement B')],
      ['WC bouché', 'appartement a', '[WC appartement A]', aj('WC appartement A', 'WC appartement B')], ['WC A et B bouchés', '', '[WC A]+[WC B]', aj('WC A', 'WC B')], ['LE WC A UNE FUITE', '', 'wc', aj('WC A', 'WC B')], ['WC A : une fuite au pied', '', '[WC A]', aj('WC A', 'WC B')],
      ['WC A, une fuite au pied', '', '[WC A]', aj('WC A', 'WC B')], ['Le WC du bâtiment a un joint cassé', '', 'wc', aj('WC bâtiment A')], ['WC du bâtiment A non raccordé', '', '[WC bâtiment A]', aj('WC bâtiment A')], ['Appartement A : WC non raccordé, a déboucher', '', '[WC appartement A]', aj('WC appartement A', 'WC appartement B')]]);
    await table('215 (T18, nombres)', [['Grille et 2 tampons à remplacer', '', 'grilles', ajP('Grille 2')], ['Grille 2 barreaux cassés', '', 'grilles', ajP('Grille 2')], ['WC 2 ème étage bouché', '', 'wc', aj('WC 2')], ['WC et 2 bidets raccordés sur EP', '', 'wc', aj('WC 2')],
      ['WC + 2 points d\'eau raccordés sur EP', '', 'wc', aj('WC 2')], ['WC 2 ème étage bouché', '', '[WC 2e étage]', aj('WC 2e étage')], ['WC du 2e étage bouché', '', '[WC 2ème étage]', aj('WC 2ème étage')], ['WC numéro 2 bouché', '', '[WC n° 2]', aj('WC n° 2')],
      ['WC 2 évacuation cassée', '', '[WC 2]', aj('WC 2')], ['WC 2 : évacuation cassée', '', '[WC 2]', aj('WC 2')], ['Regard EP 2 couvercle cassé', '', '[Regard EP 2]', ajP('Regard EP 2')], ['WC 1 er étage bouché', '', '[WC 1er étage]', aj('WC 1er étage')],
      ['WC 2 HS', '', '[WC 2]', aj('WC 2')], ['WC 1 et 2 raccordés sur la gouttière', '', '[WC 1]+[WC 2]', aj('WC 1', 'WC 2')], ['SDB 1 et 2 raccordées sur la gouttière', '', '[SDB 1]+[SDB 2]', aj('SDB 1', 'SDB 2')], ['WC HS à l\'étage', '', E, aj(ET)],
      ['WC 2 chasses à remplacer', '', 'wc', aj('WC 2')], ['Évier 1 et 2 points d\'eau sur EP', '', '[Évier 1]', ajE('Évier 1')]]);
    await table('215 (T18, pièce en défaut)', [['Salle de bain bouchée au même endroit que le WC', '', 'wc+sdb'], ['Cuisine reliée à la même évacuation que le lave-linge, bouchée', '', 'lavelinge+cuisine'], ['Les eaux de la salle de bain se déversent dans le WC', '', 'wc+sdb'],
      ['WC de la salle de bain bouché', '', 'wc'], ['Lave-linge dans la cuisine raccordé aux EP', '', 'lavelinge'], ['Cuisine : lave-linge raccordé aux EP', '', 'lavelinge'], ['Salle de bain du RDC : WC bouché', '', 'wc'], ['Salle de bain équipée d\'un WC bouché', '', 'wc'],
      ['Salle de bain située à l\'étage : WC bouché', '', 'wc'], ['Salle de bain non raccordée, comme le WC', '', 'wc+sdb'], ['Cuisine sur EP comme le lave-linge', '', 'lavelinge+cuisine'], ['Évacuation de la salle de bain bouchée près du WC', '', 'wc+sdb'],
      ['Évacuation du WC de la salle de bain bouchée', '', 'wc'], ['Salle de bain-WC du RDC sur EP', '', 'wc+sdb'], ['WC-lave-mains de la salle de bain bouché', '', 'wc'], ['SDB-WC raccordés sur EP', '', 'wc+sdb'], ['Salle d\'eau-WC sur EP', '', 'wc+sdb'],
      ['Salle de bain-WC bouchés', '', '[Salle de bain-WC]', aj('Salle de bain-WC')], ['WC-buanderie bouché', '', '[WC-buanderie]', aj('WC-buanderie')], ['Cuisine-lave-linge sur EP', '', 'lavelinge+cuisine'], ['WC-lave-mains de l\'étage bouché', '', '[WC de l\'étage]', aj('WC de l\'étage')],
      ['Salle de bain dont WC sur EP', '', 'wc+sdb'], ['Salle de bain sur EP (WC compris)', '', 'wc+sdb']]);
    /* 216 à 219, 223 (m235, T1 à T4 ; réponse Q51 b) : une pièce énumérée à côté de l'évier ou du lavabo garde sa ligne, « Évier » comptée ; celle qui le situe la perd */
    const enu = cas => cas.map(([obs, att]) => [obs, '', att, EV]), SBE = 'Salle de bain à l\'étage';
    await table('216 (T1)', enu([['Évier et salle de bain : évacuation commune percée', 'evier+sdb'], ['Évier, salle de bain et WC raccordés aux EP', 'wc+evier+sdb'], ['Salle de bain et évier sur EP', 'evier+sdb'],
      ['Cuisine et lavabo raccordés au réseau EP', 'evier+cuisine'], ['Évier + lave-linge + salle de bain', 'lavelinge+evier+sdb'], ['Eaux usées de la cuisine et du lavabo rejetées en EP', 'evier+cuisine'],
      ['Évier bouché. Salle de bain sur EP.', 'evier+sdb'], ['Évier bouché, salle de bain mal raccordée', 'evier+sdb'], ['Évier de la cuisine et salle de bain', 'evier+sdb'],
      ['Évacuations de l\'évier et de la salle de bain percées', 'evier+sdb'], ['Évier / salle de bain : rejet commun au sol', 'evier+sdb'], ['Lavabo et cuisine : siphon commun fissuré', 'evier+cuisine'],
      ['WC, évier et cuisine raccordés sur la descente EP', 'wc+evier+cuisine'], ['Salle de bain, évier et lave-linge sur EP', 'lavelinge+evier+sdb'], ['SDB et évier raccordés aux EP', 'evier+sdb'], ['Cuisine (évier) et salle de bain raccordées en EP', 'evier+sdb'],
      ['Évier ainsi que la salle de bain sur EP', 'evier+sdb'], ['Évier et cuisine sur EP', 'evier+cuisine'], ['Évier bouché ; cuisine : odeurs', 'evier+cuisine'], ['Refoulement dans l\'évier et la salle de bain', 'evier+sdb'],
      ['Évier, cuisine et salle de bain sur EP', 'evier+sdb+cuisine'], ['Évier bouché, salle de bain aussi', 'evier+sdb'],
      /* précisions de D2 : défaut dit autrement, titre et lignes, flèches, deux pièces de la même sorte */
      ['Évier bouché, salle de bain à reprendre', 'evier+sdb'], ['Évier bouché. SDB idem.', 'evier+sdb'], ['Évier → regard EP, SDB → regard EP', 'evier+sdb'], ['Fuite sous évier, SDB et WC', 'wc+evier+sdb'], ['Rejets EP : évier, salle de bain et WC', 'wc+evier+sdb'],
      ['Rejet EP :\n- évier\n- salle de bain\n- WC', 'wc+evier+sdb'], ['Cuisine :\n- évier bouché\nSalle de bain : siphon cassé', 'evier+sdb'], ['Évier, salle de bain à l\'étage et salle de bain du RDC raccordés aux EP', 'evier+sdb']]));
    await table('217 (T2, témoin)', enu([['Évier de la salle de bain bouché', 'evier'], ['Évier (cuisine) bouché', 'evier'], ['Évier bouché, cuisine', 'evier'], ['Cuisine, évier bouché', 'evier'], ['Cuisine - évier : siphon fuyard', 'evier'],
      ['Dans la cuisine, l\'évier est bouché', 'evier'], ['Évier bouché et fissuré dans la cuisine', 'evier'], ['Évier de la cuisine et de la salle de bain bouchés', 'evier'], ['Évier bouché dans la cuisine et la salle de bain', 'evier'],
      ['Salle de bain avec lavabo bouché', 'evier'], ['Lavabo salle de bain et évier cuisine sur EP', 'evier'], ['Salle de bain : lavabo fuyard', 'evier'], ['Lavabo et WC de la salle de bain bouchés', 'wc+evier'], ['Évier et lave-linge dans la cuisine sur EP', 'lavelinge+evier'],
      ['Évier et siphon de la cuisine bouchés', 'evier'], ['Évier bouché, côté cuisine', 'evier'], ['Cuisine : évier et lave-vaisselle sur EP', 'evier+cuisine'], ['Lavabo et douche de la salle de bain sur EP', 'evier+sdb'],
      /* précisions de D3 : titres et endroits de l'évier, pièce dite sans défaut */
      ['Cuisine :\n- évier bouché', 'evier'], ['Cuisine et WC : évier bouché', 'wc+evier'], ['Cuisine et WC. Évier bouché.', 'wc+evier'], ['Éviers : cuisine, salle de bain', 'evier'], ['Éviers, cuisine et salle de bain bouchés', 'evier'], ['Évier (cuisine et salle de bain) bouché', 'evier'],
      ['Évier dans la cuisine d\'été et la salle de bain bouché', 'evier'], ['Évier : vidange dans le garage et la cuisine bouchée', 'evier'], ['Évier bouché, salle de bain conforme', 'evier'], ['Évier bouché, salle de bain sur EU', 'evier']])
      .concat([['Évier et salle de bain sur EP', '', 'sdb'], ['Évier et salle de bain sur EP', '', 'evier', {nc: ['sdb']}], ['Évier et salle de bain sur EP', '', 'evier', {nc: [], inst: 'evier'}], ['Évier et salle de bain sur EP', '', 'aucune', {nc: [], res: 'EP'}]]));
    await table('218 (T3)', [['Évier bouché', 'Cuisine', 'evier', EV], ['Évier et salle de bain sur EP', 'Cuisine', 'evier+sdb', EV], ['Évier et salle de bain sur EP', 'Étage', 'evier+sdb', EV]]);
    await table('219 (T4, D4)', [['Évier et salle de bain à l\'étage sur EP', '', '[' + SBE + ']+evier', ajE(SBE)], ['Évier de la salle de bain à l\'étage bouché', '', 'evier', ajE(SBE)], ['Évier bouché, salle de bain à l\'étage', '', 'evier', ajE(SBE)],
      ['Évier, salle de bain à l\'étage et cuisine sur EP', '', '[' + SBE + ']+evier+cuisine', ajE(SBE)], ['Évier et salle de bain sur EP', '', 'evier+sdb', ajE(SBE)], ['Évier bouché. Salle de bain à l\'étage sur EP.', '', '[' + SBE + ']+evier', ajE(SBE)]]);
    /* 223 (D1 à D4 ; reprise du 24 déc. 2026) : deux formes seulement comptent les deux lignes. A, la pièce est énumérée avec l'évier, au même sort ; B, elle est dite à part, et un défaut connu, rien
       d'autre, est dit d'elle. Un essai au moins par mot des listes de la règle (pieceLue) et par garde ; tout le reste : « Évier » seule */
    const tous = (att, l, av, ap, o) => l.map(x => [(av || '') + x + (ap || ''), '', att, o || EV]);
    await table('223 (A, énumérée)', tous('evier+sdb', ['et', 'ou', 'puis', 'plus', 'comme', 'ainsi que', '&', '+', '/', 'et 2', 'et une', 'et les deux', 'et la', 'et aussi', ', puis'], 'Évier ', ' salle de bain sur EP')
      .concat(tous('evier+sdb', ['Salle de bain ou évier', 'Salle de bain puis évier', 'Salle de bain plus évier', 'Salle de bain privative et évier', 'SDB des enfants et évier', 'Évier et SDB des parents', 'Évier x2 et SDB x2', 'Évier et première salle de bain', 'Évier et 2ème salle de bain', 'EU évier + EU salle de bain', 'Salle de bain et siphon de l\'évier', 'Évacuation commune salle de bain et évier',
        'Évacuation de l\'évier comme celle de la salle de bain', 'Évier cuisine et salle de bain', 'Évier RDC, SDB étage', 'Eaux usées de l\'évier et de la salle de bain', 'Rejet des eaux usées des salles de bains et de l\'évier', 'Rejet du lavabo et de la salle de bain'], '', ' sur EP'),
        tous('evier+cuisine', ['Lavabo SDB et cuisine', 'Lavabo de la salle de bain et cuisine', 'Cuisine d\'été et lavabo', 'Cuisine et lavabo'], '', ' sur EP'),
        /* le défaut commun est dit avant, après, à la fin, ou ne l'est pas ; travaux à faire, « au réseau EU » compris */
        tous('evier+sdb', ['Rejet EP : évier et salle de bain', 'Rejet EP : évier, salle de bain', 'Rejet EP - évier et SDB', 'Évier et salle de bain (rejet EP)', 'Inversion de branchement EU / EP : évier et salle de bain', 'Évier et salle de bain humides', 'Évacuation évier cuisine et salle de bain bouchée', 'Tuyau des salles de bains et du lavabo percé',
          'Raccorder la salle de bain et l\'évier', 'Raccorder l\'évier et la salle de bain au réseau EU', 'Raccorder l\'évier de la cuisine et la salle de bain au réseau EU', 'Mettre l\'évier et la salle de bain aux EU', 'Remettre l\'évier et la salle de bain aux EU', 'Prévoir le raccordement de l\'évier et de la salle de bain au réseau EU', 'Évier et salle de bain à raccorder aux eaux usées',
          'L\'évier et la salle de bain doivent être raccordés aux EU', 'Aucun raccordement de l\'évier et de la salle de bain au réseau EU', 'Aucun rejet de l\'évier et de la salle de bain vers EU', 'Défaut de raccordement de l\'évier et de la salle de bain au réseau EU', 'Évier et salle de bain : colorant non vu en EU',
          'Contrôler l\'évier de la cuisine et la salle de bain', 'Évier (EP), SDB (EP)', 'Rejet EP : évier (garage), salle de bain (étage)', 'Refoulement sous l\'évier et la salle de bain', 'Fuite à l\'évier et à la salle de bain', 'Absence de siphon sur l\'évier et la salle de bain',
          'Absence de raccordement de l\'évier et de la salle de bain aux EU', 'Brancher l\'évier et la salle de bain au réseau EU', 'Tout est sur EU sauf évier et salle de bain', ', évier et salle de bain sur EP', 'Évier et salle de bain : raccordement EU absent', 'Évier et salle de bain : branchement EU à créer', 'Défaut de raccordement de la salle de bain et de l\'évier au réseau EU', 'Refoulement de la salle de bain et de l\'évier', 'Siphon de la salle de bain et de l\'évier bouché', 'Rejet de l\'évier, du siphon et de la salle de bain sur EP', 'Évier et salle de bain : EU rejetées dans le jardin', 'Évier et salle de bain sur EP, évier de la salle de bain fuyard'])
          /* « non visités », « à contrôler », dits des deux : le sort de l'évier */
          .concat(tous('evier+sdb', ['non visités', 'inaccessibles', 'pas vérifiés', ': à vérifier', 'à contrôler', 'en travaux'], 'Évier et salle de bain '), tous('evier+sdb', ['L\'évier et la salle de bain ne sont pas visités', 'Salle de bain et évier non visités'])),
        tous('evier+cuisine', ['Rejet du lavabo, de la buanderie et de la cuisine vers le réseau EP']), tous('evier+sdb+cuisine', ['Évier/SDB/cuisine : raccordement EP', 'Évier bouché + SDB + cuisine', 'Évier, cuisine, salle de bain sur EP', 'Salle de bain, cuisine et évier sur EP', 'Rejet EP :\n- évier\n- salle de bain\n- cuisine']),
        tous('wc+evier+sdb', ['Rejet de la salle de bain, du lavabo et du WC vers les EP', 'WC, salle de bain, évier bouchés', 'Évier, WC, SDB : rejet EP', 'Évier, WC, salle de bain raccordés sur EP', 'Évier cuisine, WC et SDB sur EP', 'Salle de bain et évier. WC conforme.', 'Éviers, WC et salle de bain bouchés', 'Rejet EP - évier, SDB, WC', 'Évier, WC et salle de bain non accessibles', 'Évier, salle de bain, WC non visités', 'Rejet de l\'évier, du WC et de la salle de bain sur EP']),
        tous('wc+evier+cuisine', ['Fuite sous lavabo, WC et cuisine']), tous('wc+evier+sdb+cuisine', ['Évier, WC et salle de bain, cuisine : rejet EP']), tous('wc+lavelinge+evier+cuisine', ['WC, cuisine, évier et lave-linge bouchés']), tous('wc+lavelinge+evier+sdb', ['Éviers, salle de bain, WC et lave-linge bouchés']),
        /* une installation que l'application ne connaît pas finit l'énumération */
        tous('evier+sdb', ['Évier, salle de bain et siphon de sol sur EP', 'Rejet du lavabo, de la salle de bain et du siphon vers le réseau EP', 'Évier, salle de bain et ballon (chaudière) sur EP'])));
    const DEF = ['raccordée sur EP', 'branchée sur EP', 'connectée sur EP', 'reliée sur EP', 'rejetée sur EP', 'évacuée sur EP', 'déversée sur EP', 's\'écoule sur EP', 'débouche sur EP', 'part sur EP', 'va sur EP', 'rejette ses eaux usées sur EP', 'dans EP', 'vers EP', 'aux EP', 'en EP', 'à EP', '-> EP', '→ EP', '= EP', 'dans le réseau EP', 'dans la descente EP', 'dans une grille EP',
      'au regard EP', 'sur la chute EP', 'sur la canalisation EP', 'au réseau d\'eaux pluviales', 'au réseau pluvial', 'EP', 'sur la gouttière', 'à la gouttière', 'sur la descente', 'au puisard', 'dans le puits', 'au caniveau', 'dans la grille', 's\'écoule dans le jardin', 's\'écoule au sol', 'se rejette dans la cour',
      'mal raccordée', 'non raccordée', 'pas raccordée', 'non branchée', 'non connectée', 'non reliée', 'non siphonnée', 'non raccordée au réseau', 'non raccordée sur EU', 'non raccordée dans les EU', 'non raccordée vers EU', 'non raccordée aux EU', 'non raccordée en EU', 'non raccordée à l\'égout', 'non raccordée à l\'assainissement', 'non raccordée aux eaux usées', 'pas aux EU',
      'non étanche', 'pas étanche', 'non conforme', 'est non conforme', 'hors normes', 'pas aux normes', 'pas en règle', 's\'évacue mal', 's\'écoule mal', 'se vide mal', 'fonctionne mal', 'ne s\'évacue pas', 'ne s\'écoule pas', 'ne se vide pas', 'en mauvais état', ': mauvaise évacuation', ': écoulement lent', ': écoulement difficile',
      'sans siphon', ': pas de siphon', ': absence de siphon', ': manque de raccordement', ': aucun siphon', 'sans évacuation', 'sans clapet', 'sans évent', 'sans garde d\'eau', ': siphon absent', ': siphon manquant', ': évacuation absente', 'bouchée', 'obstruée', 'engorgée', 'cassée', 'fissurée', 'percée', 'détériorée', 'dégradée', 'fuyarde', ': siphon désamorcé', ': raccordement inversé',
      'fuit', ': fuite', 'refoule', ': reflux', ': remontées', 'déborde', 'stagne', ': odeurs', 'défectueuse', 'vétuste', 'NC', 'HS', 'KO', 'en contre-pente', ': inversion', 'à reprendre', 'à refaire', 'à raccorder', 'à réparer', 'à remplacer', 'à changer', 'à déboucher', 'à mettre aux normes', 'à mettre en conformité', 'à raccorder aux EU',
      'doit être reprise', 'doit être refaite', 'doit être raccordée', 'doit être réparée', 'doit être remplacée', 'doit être changée', 'doit être débouchée', 'doit être mise aux normes', 'qui fuit', 'qui s\'évacue mal', 'est à refaire', 'reste sur EP', 'encore sur EP', 'toujours sur EP', 'est aussi bouchée', 'est également bouchée', 'à l\'étage sur EP',
      ': colorant vu en EP', ': fluorescéine vue en EP', ': colorant retrouvé en EP', ': test positif en EP', ': présence d\'odeurs', 'aussi', 'idem', 'également', 'l\'est aussi', ': pareil', ': de même', ': même chose', ': même problème', ': même défaut', ': même anomalie', ': même constat'];
    await table('223 (B, un défaut connu)', tous('evier+sdb', DEF, 'Évier bouché. Salle de bain ', '.')
      .concat(tous('evier+sdb', ['Évacuation', 'Rejet', 'Siphon', 'Vidange', 'Canalisation', 'Raccordement', 'Branchement', 'Écoulement', 'Tuyau', 'Conduite', 'Chute', 'Bonde', 'Celle', 'Évacuation commune', 'L\'évacuation', 'Eaux usées', 'Eaux ménagères', 'Eaux', 'EU'], 'Évier bouché. ', ' de la salle de bain sur EP.'),
        tous('evier+sdb', ['aussi', 'également', 'idem pour', 'pareil pour', 'même chose pour', 'de même que', 'ainsi que', 'comme', 'et', 'plus'], 'Évier bouché, ', ' la salle de bain'),
        tous('evier+sdb', ['Les salles de bain sont bouchées. Évier bouché.', 'Les salles de bain vont au caniveau. Évier bouché.', 'Les salles de bain fuient. Évier bouché.', 'Les salles de bain se vident mal. Évier bouché.', 'Évier sur EP. Siphon de la salle de bain absent.', 'Évier sur EP. Eaux usées de la salle de bain rejetées dans la cour.', 'Évier bouché. SDB non raccordée EU.', 'Les salles de bain ne se vident pas. Évier bouché.', 'Évier bouché plus salle de bain sur EP', 'Évier sur EP et salle de bain bouché', 'Éviers bouchés, salle de bain sur EP', 'CUISINE :\n- évier bouché\nSALLE DE BAIN :\n- siphon absent\n- odeurs', 'Évier bouché\nSalle de bain sur EP', '1) Évier bouché\n2) Salle de bain sur EP', 'Évier : siphon absent, salle de bain sur EP', 'Évier : étage. Salle de bain sur EP.',
          'SDB : rejet EP, évier : rejet EP', 'Évier bouché et rejets de la salle de bain sur EP', 'Lavabo SDB bouché. Salle de bain sur EP.', 'Évier bouché mais salle de bain sur EP', 'Siphon évier remplacé, salle de bain sur EP', 'Fuite lavabo réparée. Salle de bain : siphon absent.', 'Évier bouché dans la cuisine et salle de bain mal raccordée', 'Évier au fond du garage bouché et salle de bain bouchée',
          'Évier bouché. Raccorder la salle de bain aux EU.', 'Évier bouché. Déboucher la salle de bain.', 'Évier sur EP (ainsi que la salle de bain)', 'Évier mal raccordé, tout comme la salle de bain', 'Évacuation de l\'évier bouchée comme celle de la salle de bain']),
        tous('evier+cuisine', ['Évier bouché dans la salle de bain, cuisine sur EP', 'Lavabo salle de bain bouché et cuisine sur EP']), tous('evier+sdb+cuisine', ['Évier bouché. Cuisine et salle de bain sur EP.', 'Cuisine sur EP, salle de bain aussi. Évier bouché.']),
        tous('wc+evier+sdb', ['Évier bouché et salle de bain. WC conforme.', 'WC et salle de bain bouchés, évier sur EP', 'Évier sur EP. Idem WC et salle de bain.', 'WC : RDC, salle de bain sur EP, évier bouché', 'Raccorder le WC et la salle de bain. Évier bouché.', 'L\'évier est sur EP, ainsi que la salle de bain et les WC'])));
    /* « Évier » seule : un essai par garde de A et de B, et par mot qui dit que tout va bien */
    await table('223 (D1, les gardes)', tous('evier', ['réparés', 'corrigés', 'régularisés', 'débouchés', 'supprimés', 'repris', 'refaits', 'raccordés', 'RAS', 'OK', 'en règle', 'corrects', 'bons', 's\'écoulent bien', ': bonne évacuation', ': rien', ': mise en conformité réalisée', ': EU', ': plus sur EP'], 'Évier et salle de bain ')
      .concat(tous('evier', ['côté garage', 'en cave', 'sous le garage', 'au fond du garage', 'au niveau du garage', 'devant le garage', 'dans le garage'], 'Évier ', ' et la salle de bain bouché'),
        tous('evier', ['Évier, cuisine, bouché', 'Évier, cuisine bouché', 'Hotte de cuisine et évier à nettoyer', 'Évier et sol de la cuisine humides', 'Siphon cuisine et évier bouchés', 'Siphon cassé sous évier, cuisine et garage', 'Salle de bain, évier et lavabo bouchés', 'Évier et lavabo (cuisine et salle de bain) sur EP', 'Évier et lavabo (cuisine, garage et salle de bain) sur EP',
          'Cuisine et garage (éviers) sur EP', 'Évier sur EP. Raccorder sur l\'évacuation de la salle de bain.', 'Évier bouché, à déboucher avant la salle de bain', 'L\'évier, côté cuisine, est bouché', 'Évier bouché, à reprendre en cuisine et salle de bain', 'Évier sur EP, à raccorder à la chute de la salle de bain', 'Évier sur EP, à raccorder sur la canalisation EU de la salle de bain', 'Évier sur EP. Raccorder au siphon de la salle de bain.', 'Canalisation bouchée entre évier et salle de bain', 'Évier, salle de bain bouchée l\'an dernier', 'Éviers bouchés : buanderie et cuisine', 'Évier bouché. Salle de bain. Fuite au garage.',
          'Évier sur EP et salle de bain : vu', 'Odeurs, salle de bain aussi. Évier bouché.', 'Évier bouché. Salle de bain : 0 fuite.', 'Évier bouché. Salle de bain sur EP en 2019.', 'Évier bouché. Salle de bain bouchée (2020).', 'Évier bouché. Salle de bain : colorant absent des EP.', 'Évacuation de l\'évier bouchée. Odeurs de la salle de bain et de la cuisine.', 'Évier RDC + SDB étage : EU', 'Évier EP et SDB étage EU', 'Absence de siphon : évier, cuisine', 'Mise en conformité : évier, salle de bain', 'Évier bouché. Salle de bain : plus au caniveau.', 'Évier bouché. Salle de bain plus en EP.', 'Évier non bouché et salle de bain', 'Évier bouché / cuisine et salle de bain', 'Évier sur EP et salle de bain ?',
          'Salle de bain : siphon absent - lavabo fendu', 'Cuisine :\nSiphon cassé\nÉvier bouché', 'Évier : siphon absent dans la cuisine et salle de bain sur EP', 'Fuite sous l\'évier et cuisine inondée']),
        tous('wc+evier', ['Évier et salle de bain (WC) sur EP', 'Cuisine C, SDB C, WC C, évier NC', 'Lavabo de la chambre, de la salle de bain et du WC bouchés', 'Siphon de l\'évier bouché. Plafond de la salle de bain et mur du WC humides', 'Équipements testés : évier, cuisine, salle de bain et WC. Évier sur EP.', 'Rejet EP :\n- évier\n- WC\nSalle de bain : neuve'])));
    await table('223 (D3, sans défaut)', tous('evier', ['conforme', 'est OK', 'RAS', 'néant', 'correcte', 'bien raccordée', 'aucune anomalie', 'sans défaut', 'non concernée', 'non contrôlée', 'pas concernée', 'non vérifiée', 'non testée', 'inaccessible', 'visitée', 'contrôlée', 'vérifiée', 'équipée d\'un siphon', 'équipée de deux siphons', 'aménagée', 'aménagée en 2020', 'rénovée', 'refaite', 'refaite par un artisan', 'neuve', 'fermée à clé',
      'occupée', 'absente', 'en travaux', 'en cours de réfection', 'raccordée', 'branchée', 'reliée', 'raccordée aux EU', 'reliée aux EU', 'branchée sur les EU', 'évacuée en EU', 'rejetée aux EU', 'vers EU', 'dans les EU', 'sur le réseau d\'eaux usées', 'accès impossible',
      'conf.', 'étant conforme', 'déjà conforme', ': tout est conforme', 'ne présente aucune anomalie', 'C', 'R.A.S.', 'en bon état', 'en parfait état', ': bon fonctionnement', 'fonctionne', ': pas de souci', ': sans remarque', ': aucune fuite', 'n\'est pas touchée', 'non impactée', 'non bouchée', 'condamnée', 'supprimée', ': pas d\'accès', ': sans accès', ': porte fermée', 'en rénovation',
      /* ses eaux vont aux EU, ou tout va bien : ces mots-là, et pas un autre */
      'EU', ': EU', '-> EU', 'est aux EU', 'déjà aux EU', 'au réseau EU', 'via le regard EU', 'évacuée par la chute EU', 'sur la colonne EU', 'sur la canalisation EU', 'au collecteur EU', 'à la boîte de branchement EU', 'au réseau public d\'eaux usées', 'au réseau des eaux usées', 'à l\'égout', 'au tout-à-l\'égout', 'à l\'assainissement collectif', 'sur unitaire', 'raccordée au réseau', 'raccordée au collecteur', 'raccordée au réseau public', 'raccordée directement aux EU', 'connectée aux EU', 'testée conforme', 'contrôlée conforme', 's\'évacue en EU', 's\'écoule bien', 's\'évacue correctement', 'se rejette en EU', 'se déverse en EU', 'arrive en EU', 'part en EU', 'sort en EU', 'va aux EU', 'fonctionne normalement', ': raccordement EU', ': branchement EU', ': fonctionnement normal', ': écoulement normal', ': eaux usées vers EU', ': évacuation bonne', ': vidange conforme', ': siphon OK', ': rejet EU', ': colorant vu en EU', ': colorant bien visible en EU', ': colorant constaté en EU', ': colorant observé en EU', ': colorant retrouvé en EU', ': passage du colorant en EU', ': présence de colorant en EU', ': test conforme', ': étanche', 'sur EU séparatif', 'sur EU public', 'sur EU communal', 'sur EU existant', 'sur EU côté rue', 'sur EU : conforme', 'sur EU OK'], 'Évier sur EP et salle de bain ')
      .concat(tous('evier', ['à vérifier', ': à vérifier', 'à contrôler', 'à visiter', 'à tester', 'à confirmer', 'à préciser', ': rien à signaler', ': pas de problème', 'pas visitée'], 'Évier bouché. Salle de bain '), tous('evier', ['sont conformes', 'sont aux EU', 'vont aux EU'], 'Évier sur EP. Cuisine et salle de bain '), tous('evier', ['Évier (EP) et salle de bain (EU)', 'Salle de bain (conforme) et évier (non conforme)', 'Évier sur EP / cuisine, salle de bain conformes', 'Évier bouché. Salle de bain : /', 'Salle de bain conforme et évier non conforme', 'Évier et salle de bain conformes', 'Évier et salle de bain raccordés au réseau EU', 'Raccorder l\'évier, salle de bain sur EU', 'Raccorder l\'évier au réseau EU et salle de bain OK', 'Raccorder l\'évier et salle de bain OK', 'Évier à raccorder et salle de bain sur EU', 'Le propriétaire a raccordé l\'évier et la salle de bain au réseau EU', 'Évier de la cuisine bouché et salle de bain non visitée', 'Évier, salle de bain non visités', 'Évier, salle de bain à contrôler', 'Salle de bain non visitée et évier bouché']), tous('wc+evier', ['sauf l\'évier', 'hors évier', 'hormis l\'évier', 'excepté l\'évier'], 'Tout est raccordé EU (cuisine, salle de bain et WC) '), tous('wc+evier', ['Cuisine, salle de bain et WC sur EU sauf évier', 'Évier sur EP (le WC et la salle de bain sont sur EU)', 'Raccorder l\'évier au réseau EU, WC et salle de bain sur EU', 'Évier bouché, WC et salle de bain non visités']), tous('evier+cuisine', ['Évier, cuisine à reprendre et salle de bain à tester'])));
    /* un défaut nié ou réparé n'en est pas un ; ce qu'on n'a pas pu voir n'en dit pas */
    await table('223 (D3, défaut nié)', tous('evier', ['pas de rejet EP', 'aucun rejet d\'eaux pluviales', 'non raccordée au réseau pluvial', 'n\'est pas sur EP', 'jamais raccordée aux EP', 'invisible en EP', 'sans rejet EP', 'pas d\'EU dans les EP', 'aucun rejet EU dans la rue',
      'aucun rejet d\'eaux usées vers le jardin', 'aucun manque', 'non défectueuse', 'pas de mauvais raccordement', 'pas de contre-pente', 'non bouchée', 'pas obstruée', 'non engorgée', 'pas percée', 'non cassée', 'non fissurée',
      'pas écrasée', 'aucune fuite', 'aucun refoulement', 'aucun débordement', 'aucune stagnation', 'aucune lenteur', 'aucune difficulté', 'aucune odeur', 'pas vétuste', 'non détériorée', 'non dégradée', 'pas de désamorçage',
      'aucune inversion', 'pas en charge', 'aucune non-conformité', 'pas HS', 'pas KO', 'aucun NC', 'rien au caniveau, pas dans la gouttière', 'pas dans un puisard', 'pas dans un puits', 'pas de fosse', 'aucun reflux',
      'aucune infiltration', 'aucune humidité', 'aucun écart', 'aucun dysfonctionnement', 'aucun désordre', 'aucun dégât', 'aucun bouchon', 'pas de travaux', 'aucune intervention', 'aucune action nécessaire', 'pas de rejet à l\'extérieur',
      'n\'est pas en cause', 'n\'est pas concernée', 'n\'est pas touchée', 'non impactée', 'aucune anomalie à signaler', 'aucun travaux à prévoir', 'ne refoule pas', 'ne déborde pas', 'ne stagne pas', 'ne fuit pas', 'ne sent pas',
      'ne fuit jamais'], 'Évier : EP. Salle de bain : ', '.')
      .concat(tous('evier', ['fuite réparée', 'fuite bien réparée', 'fuite réparée au siphon', 'raccordement effectué', 'branchement fait', 'raccordement bien réalisé sur EU', 'travaux déjà faits', 'anomalie levée', 'réserve levée', 'bouchon retiré',
      'joint refait', 'clapet changé', 'siphon remplacé', 'raccordement repris', 'inversion corrigée', 'défaut résolu', 'branchement régularisé', 'fuite colmatée', 'travaux réalisés', 'réparation faite', 'mise aux normes effectuée',
      'travaux terminés', 'écoulement rétabli', 'réparée', 'corrigée', 'régularisée', 'remplacé', 'reprise', 'a été reprise', 'a été rénovée',
        /* rien de su */
        'raccordement non vérifié', 'raccordement non contrôlé', 'raccordement non testé', 'évacuation non visible', 'raccordement non déterminé', 'raccordement indéterminé', 'exutoire non identifié', 'évacuation non localisée',
        'siphon non trouvé', 'exutoire inconnu', 'raccordement pas encore vérifié', 'raccordement pas pu être contrôlé', 'raccordement à vérifier', 'raccordement à confirmer', 'raccordement à préciser', 'eau coupée', 'accès refusé',
        'porte fermée', 'contrôle impossible'], 'Évier : EP. Salle de bain : ', '.'), tous('evier', ['L\'évier et la salle de bain ont été repris'])));
    await table('223 (D3, ses endroits)', tous('evier', ['dans le garage', 'dans une chambre', 'en cave', 'côté jardin', 'sous le garage', 'au-dessus du garage', 'au-dessous du garage', 'au fond du garage', 'au niveau du garage', 'près de la porte du garage', 'près de l\'escalier du sous-sol',
      'proche du garage', 'à proximité du garage', 'derrière le garage', 'devant le garage'], 'Évier bouché ', ' et la salle de bain')
      .concat(tous('evier', ['Évier et lavabo, cuisine et salle de bain', 'Éviers : cuisine, garage, salle de bain sur EP', 'Évier/lavabo cuisine et SDB sur EP', 'Évier et siphon cuisine bouchés', 'Évier et évacuation de la cuisine bouchés', 'Évier dans la SDB enfants et la cuisine', 'Évier dans la SDB amis et la cuisine', 'Évier dans la cuisine du locataire et la salle de bain', 'Évier dans la cuisine de la voisine et la salle de bain', 'Évier dans la cuisine de l\'occupant et la salle de bain', 'Évier bouché au-dessus des chambres et la salle de bain', 'Évier bouché près d\'une chambre et la salle de bain', 'Évier dans la cuisine du fond et la salle de bain', 'Évier dans la cuisine de l\'appartement et la salle de bain', 'Évier dans la cuisine des locataires et la salle de bain',
        'Lavabo SDB parents et SDB enfants sur EP', 'Lavabos, SDB 1 et SDB 2 raccordés aux EP', 'Évier de la salle de bain et de la cuisine sur EP', 'Évier cuisine et cuisine d\'été sur EP', 'Évacuation de l\'évier dans la cuisine et la salle de bain bouchée', 'Eaux usées de l\'évier dans la cave et la cuisine raccordées sur EP',
        'Canalisation entre évier et salle de bain bouchée', 'Cuisine 1 et 2 : évier bouché', 'Cuisine, salle de bain, évier bouché', 'Cuisine et odeurs évier', 'Évier bouché, odeurs et cuisine', 'Évier, cuisine : siphon fuyard', 'Et salle de bain, évier', 'Salle de bain : meuble avec lavabo fendu']),
        tous('wc+evier', ['Cuisine et WC, évier bouché', 'WC bouché et salle de bain, lavabo sur EP', 'WC, lavabo, salle de bain', 'WC, salle de bain et cuisine. Évier bouché.', 'RDC, salle de bain, évier et WC bouchés', 'Éviers cuisine, salle de bain, WC bouchés', 'Évier bouché. Salle de bain : WC fuyard']),
        tous('lavelinge+evier', ['Cuisine, évier et lave-linge sur EP']), [['Salle de bain sur EP', 'Évier', 'evier', EV]]));
    await table('223 (D4)', [/* m240 : sans la salle de bain du formulaire, qui y était liée aussi */ ['Étage :\n- salle de bain : siphon absent\nRDC :\n- évier bouché', '', '[' + SBE + ']+evier', ajE(SBE)], ['Évier et salle de bain du RDC sur EP, ' + SBE.toLowerCase() + ' conforme', '', 'evier+sdb', ajE(SBE)],
      ['Évier de la ' + SBE.toLowerCase() + ' et salle de bain du RDC sur EP', '', 'evier+sdb', ajE(SBE)], ['Rejet EP :\n- ' + SBE.toLowerCase() + ' et évier\n- WC', '', '[' + SBE + ']+wc+evier', ajE(SBE)], ['Étage : évier et salle de bain sur EP', '', '[' + SBE + ']+evier', ajE(SBE)]]);
    /* dans le doute, « Évier » seule, comme avant : un mot hors des listes, un « mais », « non » qui nie autre chose */
    await table('223 (D1, dans le doute)', tous('evier', ['hors service', 'vers le milieu naturel', 'dans le fossé', 'dans la rue', 'vers un regard', 'sent mauvais', 'sans ventilation', 'se vide difficilement', 'à rétablir', 'va dans la fosse', 'hors réseau',
      ': pas de rejet EU', ': l\'évacuation se fait au sol', 'en bon état mais raccordée sur EP', 'conforme mais fuite au siphon', 'pas déconnectée des EP',
      ': siphon en défaut', ': siphon écrasé', 'n\'est plus raccordée aux EU', ': raccordement EU nécessaire', ': travaux à prévoir', 'pas testée car EP'], 'Évier bouché. Salle de bain ', '.')
      .concat(tous('evier', ['Évier non raccordé, salle de bain non plus', 'Évier bouché. Fuite salle de bain.', 'Évier bouché. Rejet EP de la salle de bain.', 'Évier bouché. Pas de siphon en cuisine.', 'Évier, SDB : non conformes', 'Évier-SDB sur EP',
      'Évier bouché. Prévoir le raccordement de la salle de bain aux EU.', 'Salle de bain aussi. Évier bouché.', 'Cuisine et son évier sur EP', 'Évier bouché et salle de bain à l\'étage',
      'Évier bouché et salle de bain des enfants', 'Évier bouché et salle de bain (photo 3)', 'Évier (RDC), SDB (étage) : rejet EP', 'Salle de bain et cuisine (évier) sur EP', 'Évier + évacuation SDB sur EP',
      'Il faut reprendre la salle de bain et l\'évier', 'Raccorder l\'évier comme la salle de bain', 'Évier à raccorder aux EU comme la salle de bain', 'Évier doit être raccordé aux EU, comme la salle de bain']), tous('wc+evier', ['Évier, salle de bain et WC : siphon de l\'évier absent']), tous('evier+sdb', ['Cuisine, évier et salle de bain sur EP', 'Évier bouché. Salle de bain : fuite non réparée.', 'Évier bouché. Salle de bain : raccordement fait en EP.', 'Évier bouché. Petite salle de bain sur EP.', 'Évier bouché. Salle de bain : le rejet se fait sur EP.'])));
    await table('223 (la pièce, endroit d\'une autre installation)', tous('wc+evier', ['Évier sur EP et WC de la salle de bain sur EP', 'Évier et WC de la salle de bain sur EP', 'Évier, WC de la salle de bain sur EP', 'Évier + WC SDB sur EP', 'Évier et WC salle de bain sur EP',
      'Évier bouché. WC de la salle de bain descellé.', 'Évier bouché. Salle de bain : WC descellé.', 'Évier bouché. Salle de bain, WC descellé.', 'Évier bouché. Dans la salle de bain, WC descellé.',
      'Évier bouché. Salle de bain et WC sur EU.', 'Évier bouché. WC (salle de bain) sur EP.', 'Évier bouché, WC (salle de bain) sur EP', 'Lavabo, WC de la salle de bain sur EP', 'Lavabo et WC de la salle de bain sur EP',
      'Lavabo et WC (salle de bain) sur EP', 'Lavabo et WC salle de bain sur EP', 'Lavabo et WC dans la salle de bain sur EP', 'Lavabo/WC SDB sur EP', 'Lavabo WC et évier cuisine sur EP', 'WC et lavabo de la salle de bain sur EP',
      'Salle de bain (WC, lavabo), cuisine (évier) sur EP', 'Salle de bain : WC et lavabo sur EP', 'Salle de bain : WC, lavabo sur EP, cuisine : évier sur EP', 'Salle de bain et cuisine : WC et évier sur EP'])
      .concat(tous('wc+evier+sdb', ['Évier bouché. Dans la salle de bain, le WC et la douche sont sur EP.', 'Évier bouché. Salle de bain et WC sur EP.', 'Lavabo, douche et WC de la salle de bain sur EP']),
        tous('wc+lavelinge+evier', ['Évier (cuisine), WC (salle de bain), lave-linge (garage) sur EP']),
        tous('lavelinge+evier', ['Évier (cuisine) et lave-linge (salle de bain) sur EP', 'Évier cuisine et lave-linge salle de bain sur EP', 'Évier de la cuisine et lave-linge de la salle de bain sur EP', 'Évier et lave-linge de la cuisine sur EP',
      'Évier et lave-linge (cuisine) sur EP', 'Évier et lave-linge cuisine sur EP', 'Cuisine : évier et lave-linge sur EP', 'Cuisine (évier et lave-linge) sur EP', 'Machine à laver de la cuisine et évier sur EP',
      'Machine à laver cuisine et évier sur EP', 'Machine à laver dans la salle de bain et évier sur EP']),
        tous('lavelinge+evier+sdb', ['Cuisine (évier + lave-linge) et salle de bain sur EP']),
        tous('wc+lavelinge+evier+sdb', ['Cuisine : évier, lave-linge ; salle de bain : douche, lavabo, WC, le tout sur EP']),
        tous('evier+cuisine', ['Évier et lave-vaisselle sur EP', 'Évier et lave-vaisselle de la cuisine sur EP']),
        tous('evier+sdb', ['Évier et douche sur EP']),
        tous('wc+evier+cuisine', ['Lavabo + WC SDB + cuisine sur EP', 'Lavabo + WC + cuisine sur EP', 'Lavabo du WC et cuisine sur EP', 'WC et lavabo de la salle de bain et cuisine sur EP']),
        tous('wc+lavelinge+evier+cuisine', ['WC et lavabo de la salle de bain, cuisine et lave-linge sur EP'])));
    await table('223 (la pièce dite à part)', tous('evier', ['est à proximité', 'se trouve à côté', 'est au-dessus', 'est à l\'étage', 'est neuve', 'est récente', 'est en travaux', 'n\'existe plus', 'n\'est pas utilisée', 'n\'a pas été visitée', 'n\'a pas pu être testée',
      'n\'est pas concernée', 'est sur le réseau EU', 'est sur la chute EU', 'part en EU', 'va aux EU', 'va dans le regard EU', 's\'évacue par la chute', 's\'évacue par la chute EU', 's\'écoule normalement', 's\'écoule bien',
      's\'écoule dans le regard EU', 'se vide bien', 'se déverse dans le réseau EU', 'se rejette dans le réseau EU', 'se rejette en EU', 'rejette en EU', 'rejette correctement', 'évacue correctement', 'dont l\'évacuation est conforme',
      'dispose d\'un siphon', 'possède sa propre évacuation', 'a sa propre évacuation', 'a été refaite', 'a été contrôlée', 'a été contrôlée : RAS', 'a été contrôlée et est conforme', 'a été testée et est conforme',
      'a été raccordée sur EU en 2020', 'a été déplacée', 'a été supprimée', 'a été créée en 2019 et est conforme'], 'Évier sur EP. La salle de bain ', '.')
      .concat(tous('evier', ['Évier sur EP. Prévoir raccordement sur l\'évacuation de la salle de bain.', 'Évier sur EP, à raccorder sur l\'évacuation de la salle de bain', 'Évier sur EP. À raccorder sur la salle de bain.',
      'Évier sur EP. À raccorder à la salle de bain.', 'Évier sur EP à raccorder à la salle de bain', 'Raccorder l\'évier sur l\'évacuation de la cuisine et de la salle de bain',
      'Raccorder l\'évier sur l\'évacuation de la salle de bain', 'Raccorder l\'évier avec la salle de bain', 'Raccorder l\'évier à la salle de bain', 'Raccorder l\'évier au même endroit que la salle de bain',
      'Évier à raccorder sur la chute de la salle de bain', 'Évier à raccorder sur la chute de la salle de bain et de la cuisine', 'Évier à raccorder sur la chute salle de bain/cuisine',
      'Évier à raccorder sur la chute salle de bain et cuisine', 'Évier sur EP : reprendre la canalisation jusqu\'à la salle de bain', 'Évier sur EP. Reprendre la canalisation jusqu\'à la salle de bain.',
      'Évier sur EP. Reprendre la canalisation entre la cuisine et la salle de bain.', 'Évier sur EP. Reprendre la canalisation de la cuisine à la salle de bain.',
      'Évier sur EP. Reprise de la canalisation dans la cuisine et la salle de bain.', 'Évier sur EP. Travaux dans la cuisine et la salle de bain.', 'Évier raccordé sur EP : la salle de bain est à proximité',
      'Fuite de l\'évier et du plafond de la salle de bain', 'Fuite de l\'évier, plafond de la salle de bain taché', 'Évier fuyard et plafond de la cuisine abîmé', 'Évier fuyard et meuble de la cuisine abîmé',
      'Évier bouché et robinet de la salle de bain cassé', 'Évier bouché et carrelage de la cuisine cassé', 'Évier bouché et mur de la cuisine humide', 'Évier bouché et sol de la cuisine mouillé', 'Évier fuyard et cuisine humide',
      'Évier bouché et cuisine inaccessible', 'Évier bouché et cuisine encombrée', 'Évier bouché, accès par la cuisine et la salle de bain', 'Évier bouché, visible depuis la cuisine et la salle de bain',
      'Évier de la cuisine raccordé sur EP au niveau de la salle de bain', 'Évier de la cuisine et mur de la salle de bain', 'Canalisation de l\'évier de la cuisine traversant la salle de bain cassée',
      'Canalisation de l\'évier traversant la cuisine et la salle de bain cassée', 'La canalisation de l\'évier traverse la cuisine, la salle de bain et le garage']),
        tous('evier+sdb', ['Évier sur EP. La salle de bain n\'a pas de siphon.', 'Évier sur EP. La salle de bain n\'est pas raccordée.', 'Évier sur EP. La salle de bain l\'est aussi.', 'Évier sur EP. La salle de bain est également sur EP.',
      'Évier sur EP. La salle de bain se vide mal.'])));
    /* 223 (reprise du 24 déc. 2026) : les défauts trouvés à la relecture de la première version, un groupe par défaut ; attendu de la v1.7.8, sauf mention des deux lignes */
    await table('223 (reprise, 1 : un mot inconnu finit l\'énumération)', enu([['Évier bouché. Cuisine et purge (chaudière) sur EP', 'evier'], ['Évier bouché. Salle de bain + condensat (chaudière) sur EP', 'evier'], ['Cuisine et ballon (chaudière), évier bouché', 'evier'],
      ['Salle de bain, WC et travaux (devis). Évier bouché', 'wc+evier'], ['Évier bouché. Cuisine et garage (voir photo)', 'evier'], ['Évier bouché. Cuisine et (', 'evier'], ['Évier et ) salle de bain (', 'evier+sdb'], ['Évier, salle de bain, et', 'evier'], ['Évier : , salle de bain :', 'evier']]));
    await table('223 (reprise, 2 : un mot en « -ée » ne dit pas un défaut)', ['Évier sur EP. Salle de bain ', 'Évier sur EP, salle de bain '].reduce((t, av) => t.concat(tous('evier', ['testée, RAS', 'contrôlée à la caméra, RAS', 'vérifiée ce jour', 'réhabilitée en 2020', 'inspectée', 'raccordée en direct', 'raccordée à la chute', 'raccordée à la chute, RAS', 'meublée', 'transformée en bureau', 'peinte, OK',
      'ventilée', 'carrelée', 'installée à l\'étage', 'installée en 2015', 'accolée à la chambre', 'adossée au garage', 'terminée', 'achevée', 'surélevée', 'chauffée', 'éclairée', 'encombrée', 'habitée', 'située au 1er',
      'positionnée au-dessus', 'placée au-dessus', 'agrandie', 'agrandie et rénovée', 'modifiée en 2018', 'créée en 2018', 'raccordée récemment', 'raccordée en 2018', 'raccordée comme il faut', 'raccordée proprement',
      'raccordée gravitairement', 'raccordée via une pompe de relevage', 'raccordée sur la fosse toutes eaux conforme', 'raccordée sur le collecteur', 'raccordée sur l\'unitaire', 'raccordée au branchement',
      'raccordée sur le même regard', 'raccordée dans le regard EU', 'raccordée directement au réseau', 'raccordée en encorbellement', 'raccordée à l\'arrière', 'raccordée au tabouret', 'raccordée au siphon', 'raccordée par le sous-sol',
      'raccordée séparément', 'branchée séparément', 'séparée', 'desservie par un autre réseau', 'desservie par la chute EU', 'reliée à la chute', 'dirigée vers la chute', 'évacuée vers EU', 'évacuée par la chute', 'évacuée séparément',
      'évacuée correctement', 'évacuée en EU', 'utilisée', 'peu utilisée', 'jamais utilisée', 'nettoyée', 'curée', 'débouchée', 'déjà débouchée', 'réhabilitée', 'réaménagée', 'repensée', 'réparée hier', 'réparée depuis',
      'mise en conformité', 'mise aux normes', 'passée en EU', 'remise en état', 'remise aux normes', 'régularisée en 2020', 'contrôlée hier', 'contrôlée le 12/11', 'contrôlée par caméra', 'contrôlée à la caméra', 'passée à la caméra',
      'testée à la fumée', 'testée à la fluorescéine', 'testée à l\'eau', 'testée au colorant vert', 'testée le 12/11', 'testée ce jour', 'non testée', 'pas testée', 'non accessible', 'déclarée conforme par le propriétaire',
      'annoncée conforme', 'jugée conforme', 'notée conforme', 'signalée conforme', 'estimée conforme', 'indiquée comme raccordée', 'supposée conforme', 'supposée raccordée en EU', 'réputée conforme', 'épargnée', 'non concernée',
      'pas concernée', 'non impactée', 'non touchée', 'photographiée', 'privée d\'eau', 'inoccupée', 'inutilisée', 'inexistante', 'abandonnée', 'démontée', 'démolie', 'supprimée', 'vidée', 'fermée à clé', 'verrouillée'], av, '.')), [])
      .concat(tous('evier', ['Cuisine et salle de bain raccordées sur la chute. Évier sur EP.', 'Évier bouché, salle de bain débouchée.', 'Évier non ventilé, salle de bain ventilée.', 'Évier sur EP et salle de bain testée', 'Salle de bain testée. Évier sur EP.'])));
    await table('223 (reprise, 3 : « aussi » renvoie à ce qui précède)', tous('evier', ['Cuisine conforme, salle de bain idem.', 'Cuisine conforme. Salle de bain aussi.', 'Cuisine sur EU ainsi que la salle de bain.', 'Cuisine non visitée, salle de bain idem.', 'Cuisine RAS, salle de bain également.', 'Cuisine OK comme la salle de bain.', 'Cuisine conforme, idem salle de bain.'], 'Évier sur EP. ')
      .concat(tous('wc+evier', ['Évier sur EP. WC sur EU, salle de bain aussi.', 'Évier sur EP. WC sur EU ainsi que la salle de bain.']), tous('evier', ['Évier conforme, salle de bain aussi', 'Évier réparé, salle de bain également', 'Évier non testé, salle de bain idem']),
        tous('evier+sdb+cuisine', ['Évier sur EP. Cuisine bouchée, salle de bain idem.', 'Évier sur EP. Cuisine bouchée. Salle de bain aussi.', 'Évier sur EP. Cuisine sur EP ainsi que la salle de bain.']), tous('wc+evier+sdb', ['Évier sur EP. WC sur EP, salle de bain aussi.'])));
    await table('223 (reprise, 4 : « non », « pas » seuls nient le défaut de l\'évier)', tous('evier', ['Évier sur EP, salle de bain non.', 'Rejet EP : évier oui, SDB non', 'Évier bouché ; cuisine et SDB non', 'Évier sur EP. La salle de bain ne l\'est pas.', 'Évier sur EP, la salle de bain ne l\'est pas', 'Évier sur EP mais salle de bain non', 'Évier sur EP, pas la salle de bain',
      'Évier sur EP mais pas la salle de bain', 'Évier sur EP, salle de bain jamais', 'Évier sur EP, salle de bain non plus sur EU', 'Rejet EP : évier (oui), SDB (non)', 'Évier sur EP. Salle de bain plus sur EP.', 'Évier sur EP. Salle de bain : plus de fuite.']));
    await table('223 (reprise, 5 : deux lieux du même évier)', tous('evier', ['Rejet des éviers de la buanderie et de la cuisine vers le réseau EP', 'Rejet des lavabos des chambres et de la salle de bain vers le réseau EP', 'Éviers buanderie et cuisine bouchés', 'Rejet de l\'évier de la buanderie et de la cuisine sur EP', 'Lavabos des chambres et salle de bain bouchés', 'Éviers du sous-sol et de la cuisine sur EP',
      'Évier du garage et de la cuisine sur EP', 'Évier du sous-sol et de la salle de bain bouché']).concat(tous('evier+sdb', ['Évier du garage et salle de bain sur EP', 'Évier de la buanderie et salle de bain sur EP', 'Rejet EP des éviers et de la salle de bain'])));
    await table('223 (reprise, 6 : un défaut passé ou corrigé)', tous('evier', ['Évier bouché. Salle de bain : rejet EP supprimé en 2022.', 'Évier sur EP. La salle de bain était sur EP, elle est maintenant sur EU.', 'Évier bouché. Salle de bain bouchée l\'an dernier, réparée depuis.', 'Évier sur EP. La salle de bain ne fuit plus.', 'Évier sur EP. Salle de bain : fuite au siphon, réparée.',
      'Évier sur EP. Salle de bain sur EP jusqu\'en 2020.', 'Évier sur EP. Salle de bain sur EP avant travaux.', 'Évier sur EP. Salle de bain : siphon cassé remplacé.', 'Évier sur EP. Salle de bain : siphon absent, posé depuis.', 'Évier sur EP. Salle de bain sur EP ?']));
    await table('223 (reprise, 7 et 8 : le dégât de l\'évier, un chemin)', tous('evier', ['Fuite sous l\'évier, cuisine inondée', 'L\'évier fuit, la cuisine est abîmée', 'Lavabo bouché, salle de bain inondée', 'Évier déplacé, cuisine déplacée', 'RDC / cuisine / évier : rejet EP', 'RDC / cuisine / évier bouché', 'Étage / salle de bain / lavabo bouché'])
      .concat(tous('evier+cuisine', ['Lavabo / cuisine : rejet EP']), tous('wc+evier+cuisine', ['WC / cuisine / évier bouchés'])));
    /* 223 (complément du 24 déc. 2026) : ce que la dernière vérification a trouvé, la pièce comptée à tort ; dans le doute, « Évier » seule */
    await table('223 (complément, 1 : « aussi » après un lieu que la règle ne connaît pas)', ['Évier sur EP. '].reduce((t, av) => t.concat(tous('evier', ['Buanderie sur EU, salle de bain aussi.', 'Garage conforme. Salle de bain aussi.', 'Le reste est sur EU ; salle de bain également.', 'Boîte conforme. Idem salle de bain.', 'Salle de bain vue aussi.'], av),
      tous('evier+sdb', ['Salle de bain aussi.', 'Buanderie sur EP, salle de bain aussi.', 'Idem salle de bain.', 'Vu au colorant. Salle de bain aussi.', 'Salle de bain : fuite vue aussi.'], av)), []));
    await table('223 (complément, 2 : un mauvais exutoire nié n\'est pas un défaut)', tous('evier', ['non raccordée à la gouttière', 'pas reliée au puisard', 'n\'est pas raccordée au réseau pluvial', 'non raccordée sur la descente', ': aucun raccordement EP', ': aucun raccordement au réseau EP', ': aucun raccordement au regard EP', ': aucun raccordement au réseau d\'eaux pluviales', ': pas de raccordement sur la canalisation pluviale', ': pas de raccordement sur la chute EP', ': pas de raccordement sur la descente EP',
      ': pas de raccordement à la gouttière', ': pas de raccordement au puisard', ': pas de raccordement au puits', ': pas de raccordement au caniveau', ': pas de raccordement à la grille', ': sans évacuation vers le jardin', ': sans évacuation dans la cour', ': sans évacuation au sol'], 'Évier sur gouttière. Salle de bain ', '.')
      .concat(tous('evier+sdb', ['non raccordée', 'non raccordée aux EU', 'n\'est pas raccordée au réseau', 'mal raccordée à l\'égout', ': aucun raccordement', ': aucun raccordement EU', ': pas d\'évacuation aux EU', 'raccordée à la gouttière'], 'Évier sur gouttière. Salle de bain ', '.')));
    await table('223 (complément, 2 : la négation ne vaut que pour l\'exutoire qui la suit de près)', tous('evier', ['non raccordée directement au réseau EP', 'non raccordée visiblement aux EP', 'pas branchée ici sur EP', 'non reliée à ce regard EP', 'pas raccordée à l\'ancien réseau EP', 'non raccordée à la même descente EP', 'non raccordée à l\'EP', 'non raccordée sur l\'EP', 'non raccordée côté EP', 'non raccordée (EP)',
      'pas raccordée sur les eaux pluviales', 'non raccordée sur un réseau d\'eaux pluviales', 'non raccordée au réseau séparatif EP', 'non raccordée au réseau EP mais aux EU', 'pas raccordée aux EP mais aux EU', 'non raccordée aux EP, raccordée aux EU', 'n\'est pas raccordée aux EP mais bien aux EU', 'pas aux EP mais aux EU', ': aucun raccordement à l\'EP', ': aucun raccordement côté EP', ': aucun raccordement visible au réseau d\'EP', ': pas d\'évacuation directe vers les EP',
      'plus raccordée aux EP', 'plus branchée sur EP', 'plus raccordée', ': rejet sur EP bouché'], 'Évier sur gouttière. Salle de bain ', '.')
      .concat(tous('evier+sdb', ['non raccordée : colorant vu au regard EP', 'non raccordée. Colorant vu au regard EP', 'non raccordée aux EU, rejet EP', 'non raccordée, rejet EP', 'non raccordée, sur EP', 'pas raccordée aux EU mais aux EP', 'pas raccordée aux eaux usées mais aux eaux pluviales', 'non raccordée aux EU : rejet au pluvial', 'non raccordée aux EU (rejet EP)', 'non raccordée aux eaux usées (rejet EP)', 'non raccordée à l\'égout (rejet EP)', 'non raccordée à l\'assainissement (rejet EP)',
        ': aucun raccordement aux EU (rejet EP)', ': pas d\'évacuation aux EU, rejet EP', 'mal raccordée aux EP', 'mal raccordée, sur EP'], 'Évier sur gouttière. Salle de bain ', '.'), tous('evier', ['Évier et salle de bain plus raccordés aux EP.', 'Évier et salle de bain plus branchés sur EP.'])));
    await table('223 (complément, 3 : le défaut est passé, ou la phrase d\'après le dit réparé)', tous('evier', [': ancien rejet EP', ': rejet EP bouché', 'refoulait', 'débordait avant', 'plus bouchée', 'bouchée. Débouchée ce jour', 'bouchée. C\'est réparé', 'sur EP. Raccordée depuis aux EU', 'sur EP. Elle est maintenant sur EU', 'sur EP. Travaux réalisés en 2023', 'sur EP. Reprise depuis',
      ': siphon cassé. Siphon remplacé', ': fuite. Problème résolu', 'sur EP. Mise en conformité faite, anomalie levée', 'sur EP. Remise en état'], 'Évier bouché. Salle de bain ', '.')
      .concat(tous('evier+sdb', ['refoule', ': refoulements', ': eau stagnante', 'bouchée. Non réparée', 'bouchée. Pas encore débouchée', 'bouchée. Doit être débouchée', 'sur EP. À reprendre', 'sur EP. Remise en conformité nécessaire', 'sur EP. Remise en état demandée', 'sur EP. Reprise du réseau à prévoir', 'sur EP. Travaux à réaliser', 'sur EP. Sera reprise en janvier',
        ': siphon cassé. Il faut que ce soit corrigé', 'sur EP. Colorant vu dans le regard EP', 'sur EP. Occupant prévenu'], 'Évier bouché. Salle de bain ', '.'), tous('wc+evier+sdb', ['Évier bouché. Salle de bain sur EP. WC débouché ce jour.'])));
    await table('223 (complément, 3 : chaque mot qui dit la réparation faite, ou à faire)', tous('evier', ['sur EP. Défaut corrigé', 'sur EP. Régularisée', 'sur EP. Rejet supprimé', ': siphon cassé. Siphon changé', 'sur EP. Réserve levée', 'sur EP. Défaut levé', 'sur EP. Non-conformité à lever, réserve levée', 'sur EP. Problème levé', 'sur EP. Non-conformité levée', 'sur EP. Non conformités levées',
      'sur EP. Raccordement repris', 'sur EP. Reprise en 2023', 'sur EP. Reprise ce jour', 'sur EP. Reprise le 12 mars', 'sur EP. Reprise par le plombier', 'sur EP. Réseau refait', 'sur EP. Évacuation refaite', 'sur EP. Travaux faits', 'sur EP. Travaux effectués', 'sur EP. Travaux terminés', 'sur EP. Travaux exécutés',
      'sur EP. Désormais sur EU', 'sur EP. Branchée depuis aux EU', 'sur EP. Reliée depuis aux EU', ': fuite. Remise en service', 'sur EP. Remise en conformité', ': fuite. Remise en eau',
      'plus obstruée', 'plus engorgée', ': siphon plus cassé', ': tuyau plus fissuré', ': raccordement EP bouché', ': branchement EP bouché', ': rejet pluvial bouché', ': rejet direct EP bouché', ': ancienne évacuation EP', 'non raccordée au collecteur pluvial'], 'Évier bouché. Salle de bain ', '.')
      .concat(tous('evier+sdb', ['bouchée. Jamais débouchée', 'bouchée. Rien de réparé', 'bouchée. Rien n\'est réparé', 'bouchée. Devra être débouchée', 'sur EP. Sera corrigée en janvier', 'sur EP. Les travaux seront faits en mars', 'sur EP. Les défauts seront corrigés en mars', 'sur EP. En attendant que les défauts soient corrigés', 'sur EP. En attendant que ce soit corrigé', 'sur EP. En attendant que les travaux soient faits', 'sur EP. Il faudrait une remise en état',
      'sur EP. Prévoir une remise en état', 'sur EP. La remise en état reste due', 'sur EP. Remise en état obligatoire', 'sur EP. Remise en état urgente', 'sur EP. Remise en conformité : urgent', 'sur EP. Remise en état conseillée', 'sur EP. Remise en état recommandée', 'sur EP. Remise en état exigée', 'sur EP. Remise en état préconisée', 'sur EP. Remise en état souhaitée',
      'sur EP. À raccorder maintenant aux EU', 'sur EP. À remettre maintenant sur EU', 'sur EP. À assainir maintenant', 'sur EP. Non-conformité non levée'], 'Évier bouché. Salle de bain ', '.'),
        tous('evier+sdb', ['Cuisine en service, évier sur EP. Salle de bain aussi.', 'Évier sur EP, siphon cassé. Salle de bain aussi.', 'Évier bouché et salle de bain.']), tous('evier', ['Évier bouché et salle de bain ?', 'Évier bouché et salle de bain?'])));
    await table('223 (complément, 4 : un tiret entre deux lieux du même évier)', tous('evier', ['Éviers garage - cuisine sur EP', 'Éviers du garage - cuisine sur EP', 'Lavabos chambre - salle de bain bouchés'])
      .concat(tous('evier+sdb', ['Évier - salle de bain sur EP', 'Évier sur EP - salle de bain sur EP', 'Éviers et salle de bain - sur EP']), tous('evier+cuisine', ['Éviers bouchés - cuisine sur EP', 'Éviers du garage sur EU, mais cuisine sur EP.'])));
    await table('223 (complément, 5 : la pièce est dite réparée ou en règle, dans la phrase même ou la suivante)', [].concat(
      tous('evier', ['Mise en conformité faite', 'Mise en conformité réalisée en 2023', 'Mise aux normes faite', 'Raccordement fait', 'Raccordement aux EU fait ce jour', 'Raccordée aux EU ce jour', 'Raccordée aux EU en 2023', 'Raccordée aux EU le 12/03', 'Raccordée aux EU par le plombier', 'Elle a été raccordée aux EU', 'Raccordée aux EU depuis', 'Raccordée aux EU depuis mars', 'Raccordée ce jour', 'Connectée depuis aux EU', 'Conforme depuis les travaux', 'OK depuis', 'C\'est fait', 'Fait', 'Rectifié ce jour', 'Repris ce jour', 'Travaux de raccordement effectués', 'Les travaux ont été faits', 'Travaux faits', 'Contre-visite : conforme', 'Contre-visite le 12/03 : raccordée EU', 'Contre-visite OK', 'Mise en conformité effectuée', 'Mise en conformité le 12/03/2026', 'Raccordement EU réalisé depuis', 'Raccordement effectué', 'Réparation réalisée', 'Fait ce jour', 'Levée ce jour', 'Sur EU depuis', 'À présent sur EU', 'Maintenant sur EU', 'Basculée sur EU', 'Rerouté vers EU', 'Elle est sur EU depuis les travaux', 'Travaux OK', 'Conforme après travaux', 'Contre-visite conforme le 12/03', 'Séparation faite', 'A été réparée', 'Le propriétaire a raccordé la salle de bain aux EU', 'Depuis raccordée aux EU', 'Modifié depuis, sur EU', 'Remise aux EU', 'La salle de bain est maintenant sur EU', 'Colorant vu au regard EP. Réparée depuis', 'Test au colorant. Remis en conformité depuis'], 'Évier bouché. Salle de bain sur EP. ', '.'),
      tous('evier', ['bouchée. Dégorgée', 'bouchée. Curage effectué', 'bouchée. Nettoyée par l\'occupant', 'bouchée. Hydrocurage fait', ': fuite. Joint refait', ': fuite. Fuite stoppée', ': fuite. Ne fuit plus', 'bouchée. Ne l\'est plus', 'bouchée. Écoulement rétabli', ': siphon absent. Siphon posé', ': siphon absent. Siphon installé depuis', ': siphon cassé. Siphon neuf', ': odeurs. Clapet posé ce jour', ': fuite. Plus de fuite', 'bouchée. Plombier passé. Débouchée', 'bouchée. Salle de bain débouchée ce jour', 'bouchée. C\'est débouché'], 'Évier bouché. Salle de bain ', '.'),
      tous('evier', ['bouchée. Débouchage effectué', 'bouchée. Débouché par l\'occupant', 'bouchée. Curée ce jour', 'bouchée. Écoulement rétabli', 'bouchée. S\'écoule normalement depuis', 'bouchée. Bouchon enlevé ce jour', 'bouchée. Intervention faite', 'bouchée. Problème réglé', 'bouchée. Tout est rentré dans l\'ordre'], 'Évier sur EP. Salle de bain ', '.'),
      tous('evier', ['Siphon salle de bain cassé. Siphon salle de bain remplacé', 'Cuisine sur EP. Cuisine raccordée aux EU depuis', 'Cuisine bouchée. Évier et cuisine débouchés ce jour', 'Cuisine bouchée. Tout est débouché'], 'Évier bouché. ', '.'),
      tous('evier', ['Ils sont maintenant sur EU', 'Raccordés depuis aux EU', 'Travaux réalisés en 2023'], 'Évier et salle de bain sur EP. ', '.'),
      tous('evier', ['Évier et cuisine sur EP. Travaux faits.', 'Évier et salle de bain bouchés. Débouchés ce jour.', 'Évier et cuisine : évacuation bouchée. Réparé ce jour.', 'Évier sur EP. Salle de bain sur EP. Vu avec le plombier. Raccordée depuis aux EU.']),
      tous('wc+evier', ['Évier, salle de bain et WC sur EP. Raccordés depuis aux EU.']),
      tous('evier+sdb', ['Évier et salle de bain bouchés. Non débouchés.', 'Évier et salle de bain sur EP. Colorant vu au regard EP.', 'Évier et salle de bain sur EP. Chaudière remplacée.']),
      tous('wc+evier+sdb', ['Évier et salle de bain sur EP. WC débouché ce jour.'])));
    await table('223 (complément, 6 : la suite ne dit pas la réparation)', [].concat(
      tous('evier+sdb', ['Test refait ce jour', 'Essai refait au colorant', 'À reprendre', 'Devis en cours', 'Voir photo 3', 'À raccorder aux EU', 'Raccordement EU à créer', 'Vu au regard EP', 'Non conforme', 'Même constat à l\'étage', 'Reprise complète du réseau à prévoir', 'Siphon à remplacer', 'Travaux en cours', 'Travaux programmés', 'Le syndic doit intervenir', 'Anomalie à lever', 'Défaut non corrigé', 'Pas réparé', 'Ce n\'est pas réparé', 'Rien n\'a été fait', 'Réparation à prévoir', 'Doit être corrigé', 'Compteur changé', 'Chaudière remplacée', 'Test au colorant fait', 'Test effectué à la fluorescéine', 'Contrôle fait ce jour', 'Photos faites', 'Colorant vu au regard EP', 'Colorant passé au regard EP', 'Occupant prévenu', 'Regard ouvert', 'Regard EP fermé', 'Rejet au caniveau', 'Raccordement fait sur EP', 'Raccordement refait sur EP', 'Raccordée à la descente', 'Regard EU à 3 m', 'Boîte conforme', 'Le reste est conforme', 'Reste conforme', 'Pas d\'autre anomalie', 'Rien d\'autre'], 'Évier bouché. Salle de bain sur EP. ', '.'),
      tous('evier+sdb', ['Remise en conformité à la charge du propriétaire', 'Mise en conformité prévue en 2027', 'Mise en conformité en cours', 'Remise en état impérative', 'Travaux en cours', 'Devis demandé', 'Raccorder aux EU', 'Raccordement EU à faire', 'Raccordement EU à réaliser sous 2 ans', 'Raccordement EU non fait', 'Travaux non réalisés', 'Réparation à faire', 'Pas réparée', 'Jamais raccordée aux EU', 'Devra être mise en conformité', 'Le propriétaire fera les travaux', 'Le propriétaire refuse les travaux', 'Toujours sur EP', 'Reste à raccorder', 'Prévoir la mise en conformité', 'Non conforme', 'Pas conforme', 'Réserve maintenue'], 'Évier sur EP. Salle de bain sur EP. ', '.'),
      tous('evier+sdb', ['À raccorder aux EU', 'Compteur changé', 'Le reste est conforme'], 'Évier et salle de bain sur EP. ', '.'),
      tous('evier+sdb', ['du RDC sur EP. Salle de bain de l\'étage raccordée aux EU', 'RDC sur EP. Salle de bain étage sur EU', '1 sur EP. Salle de bain 2 sur EU'], 'Évier bouché. Salle de bain ', '.'),
      tous('wc+evier+sdb', ['Évier bouché. Salle de bain sur EP. WC réparé.']),
      tous('evier+sdb', ['Évier bouché. SDB sur EP. Cuisine conforme.'])));
    await table('223 (complément, 7 : défaut nié ou passé, endroit, essai qui n\'établit rien)', [].concat(
      tous('evier', ['plus reliée aux EP', 'plus connectée aux EP', 'plus vers EP', 'plus fuyarde', 'plus à reprendre', 'plus HS', 'plus rejetée aux EP', 'plus évacuée sur gouttière', 'bouchée avant', 'avant sur EP', 'bouchée en 06/20', 'sans siphon de sol', ': pas de siphon de sol', 'pas aux EP elle est sur EU', 'n\'est plus reliée aux EP', 'n\'est plus connectée aux EP', 'plus aux EP', ': sur EP avant, sur EU maintenant', ': pas EP, EU', ': pas EP EU', 'hors EP', 'pas en EP', 'non raccordée EP (sur EU)', 'non raccordée au même réseau', 'non raccordée au même regard', 'non raccordée à cette gouttière', 'non raccordée ici', 'non raccordée à l\'évier', 'test au colorant à refaire', 'à refaire au colorant', 'test à reprendre', 'test à refaire (pas d\'eau)', 'test non concluant, à refaire', 'à tester', 'à contrôler', 'vérification à refaire', 'non vérifiée, accès difficile', 'colorant pas ressorti', 'écoulement non vu', 'évacuation non visible'], 'Évier sur EP. Salle de bain ', '.'),
      tous('evier', ['non raccordée au jardin', 'non raccordée aux pluviales', 'non raccordée au fossé', 'plus reliée aux EP', 'plus connectée au puisard', ': pas d\'évacuation au jardin', 'sans siphon au sol', 'pas raccordée dans le jardin', ': absence de rejet EP', ': aucune fuite', ': pas d\'odeur', 'pas bouchée', 'ne refoule pas', 'pas branchée EP', 'pas aux EP'], 'Évier sur gouttière. Salle de bain ', '.'),
      tous('evier', [': aucun raccordement au garage', 'à côté de la descente EP', 'côté descente EP', 'du côté de la descente EP', 'côté EP', 'à droite de la descente EP', 'sous la descente EP', 'au niveau du regard EP', 'au milieu, côté regard EP', 'après la descente EP', 'derrière la descente EP', 'sur cour', 'sur rue', 'donnant sur la cour', 'côté cour', ': pas de siphon de sol', ': aucun siphon de sol', ': siphon de sol sur EP', ': robinet qui fuit', ': chauffe-eau qui fuit', ': fuite au plafond', ': joint à refaire', ': ventilation absente', ': sans fenêtre', ': carrelage cassé', ': miroir cassé', ': test difficile', ': test à reprendre', ': aucune évacuation vue', ': aucun raccordement vu', ': test EP non fait', ': colorant à remettre', ': colorant vu nulle part', ': raccordement difficile à voir', ': évacuation pas vue', ': à revoir', ': EP ou EU ?', ': EU ou EP', ': test au colorant à refaire', ': à refaire à la fluorescéine', ': test à refaire, eau coupée', ': test impossible', ': à retester', ': essai à refaire', ': accès difficile', ': colorant pas ressorti', ': écoulement non vu', ': évacuation non visible'], 'Évier bouché. Salle de bain ', '.'),
      tous('evier', ['Évier dans le jardin. Salle de bain : pas de raccordement au jardin.', 'Évier dans le jardin. Salle de bain : pas d\'évacuation au jardin.', 'Évier dans le jardin. Salle de bain sans évacuation dans le jardin.', 'Évier à la rue. Salle de bain non raccordée à la rue.', 'Évier dans la rue. Salle de bain non raccordée dans la rue.', 'Évier sur le toit-terrasse. Salle de bain non raccordée à la terrasse.', 'Évier sur puits. Salle de bain non raccordée à la fosse.', 'Évier sur drain. Salle de bain non raccordée au drain.', 'Évier sur EP, vu depuis la salle de bain.', 'Évier bouché, odeurs jusque dans la salle de bain.', 'Évier bouché : refoulement en salle de bain.', 'Évier fuyard : salle de bain du dessous inondée.', 'Évier bouché. Regard EP à côté de la salle de bain.', 'Évier bouché. L\'eau remonte dans la salle de bain.', 'Évier sur EP. Fuite au-dessus de la salle de bain.'])));
    await table('223 (complément, 8 : « non raccordée » et le mauvais exutoire dit après)', [].concat(
      tous('evier+sdb', ['non raccordée (rejet gouttière)', 'non raccordée (rejet puits)', 'non raccordée et rejet EP', 'non raccordée rejet EP', 'non raccordée -> EP', 'sur l\'égout pluvial', 'non raccordée au réseau EU - EP', 'non raccordée (rejet puisard)', 'non raccordée au réseau (rejet EP)', ': canalisation ancienne et bouchée', ': tuyau ancien percé', 'sur l\'ancien réseau EP', 'de l\'ancienne maison sur EP', 'du logement ancien sur EP', ': pas de raccordement au sous-sol', ': absence de raccordement au sous-sol', 'non raccordée côté cour', 'non raccordée, colorant dans la gouttière', 'non raccordée : colorant dans la gouttière', 'non raccordée. Rejet EP', 'non raccordée au réseau EU', 'non raccordée au réseau d\'assainissement', 'non raccordée (rejet dans la gouttière)', 'non raccordée (rejet dans la cour)', 'pas raccordée au réseau (rejet dans la gouttière)', 'non raccordée : rejet dans la gouttière', 'non raccordée au réseau, rejet dans la gouttière', 'mal raccordée (rejet dans la gouttière)', 'non conforme (rejet dans la gouttière)', ': test : rejet EP', ': test positif sur EP', ': test au colorant : EP', ': colorant vu dans les EP', ': raccordement à refaire', ': évacuation à refaire', ': siphon à refaire', ': à refaire', ': écoulement difficile', ': évacuation difficile'], 'Évier bouché. Salle de bain ', '.'),
      tous('evier+cuisine', ['Cuisine : pas de raccordement (rejet EP)', 'Cuisine : absence de raccordement (rejet au caniveau)', 'Cuisine : pas d\'évacuation (rejet dans la cour)'], 'Évier bouché. ', '.'),
      tous('evier+sdb', ['non raccordée', 'pas raccordée', 'non raccordée au tout-à-l\'égout', 'pas branchée aux EU', 'pas raccordée à l\'assainissement', 'pas raccordée au réseau EU', ': pas de siphon', 'sans siphon', ': aucun siphon', ': siphon absent'], 'Évier sur gouttière. Salle de bain ', '.'),
      tous('evier+sdb', ['Évier bouché. Ancienne salle de bain sur EP.', 'Évier sur EP plus branchement salle de bain sur EP.', 'Évier et salle de bain fuyards plus bouchons dans les siphons.', 'Évier et salle de bain bouchés, plus casse du collecteur', 'Évier et salle de bain bouchés + casse du collecteur', 'Évier sur EP. Salle de bain sans évacuation (écoulement dans la cour).']),
      tous('evier+cuisine', ['Évier fuyard plus cuisine bouchée.', 'Évier et cuisine sur EP plus branchement direct dans la gouttière'])));
    await table('223 (complément, 9 : l\'installation, puis sa pièce)', [].concat(
      tous('evier', ['Lavabo - salle de bain bouché', 'Lavabo - salle de bain : fuite', 'Lavabo - salle de bain : non raccordé', 'Lavabo - salle de bain raccordé sur EP', 'Lavabo - salle de bain cassé', 'Lavabo - salle de bain raccordé à la gouttière', 'Lavabo – SDB bouché', 'Lavabo – SDB : fuite', 'Lavabo – SDB : non raccordé', 'Lavabo – SDB raccordé sur EP', 'Lavabo – SDB cassé', 'Lavabo – SDB raccordé à la gouttière', 'Évier - cuisine : bouché', 'Évier - cuisine sur EP', 'Évier - cuisine : siphon absent', 'Évier - cuisine : sans siphon', 'Évier - cuisine HS', 'Évier - cuisine raccordé à la gouttière', 'EVIER - CUISINE bouché', 'EVIER - CUISINE sur EP', 'EVIER - CUISINE : siphon absent', 'EVIER - CUISINE raccordé sur EP', 'EVIER - CUISINE cassé', 'EVIER - CUISINE raccordé à la gouttière', 'Lavabo - salle de bain étage bouché', 'Lavabo - salle de bain RDC : siphon cassé', 'Évier - cuisine RDC bouché', 'RDC - évier - cuisine bouché', 'Étage - lavabo - SDB sur EP', 'Lavabo, salle de bain cassé', 'Lavabo, salle de bain percé', 'Évier, cuisine bouché', 'Évier, cuisine percé', 'RDC - cuisine - évier bouché', 'Lavabo/salle de bain bouché', 'Lavabo/salle de bain : fuite', 'Lavabo/salle de bain : siphon absent', 'Évier/cuisine : bouché', 'Évier/cuisine sur EP', 'Lavabo / SDB bouché', 'Lavabo / SDB : fuite', 'Lavabo / SDB : siphon absent', 'Évier / cuisine : bouché', 'Évier / cuisine sur EP', 'Lavabo, salle de bain sur EP', 'Lavabo. Salle de bain. : siphon cassé', 'Évier. Cuisine. : siphon cassé', 'Lavabo\nSalle de bain : bouché', 'Lavabo\nSalle de bain : siphon absent', 'Évier\nCuisine : fuite', 'Lavabo, salle de bain : siphon cassé', 'Évier, cuisine : siphon cassé', 'Lavabo : salle de bain : bouché', 'Lavabo : salle de bain : siphon absent', 'Évier : cuisine : fuite', 'Lavabo. Salle de bain. bouché', 'Évier - cuisine - bouché', 'Lavabo - SDB - fuite au siphon', 'Évier - cuisine - siphon cassé', 'Lavabo - salle de bain - rejet EP', 'Évier – cuisine – raccordé sur EP', 'Lavabo - SDB - RDC - bouché', 'Évier - cuisine RDC - siphon absent', 'Évier - cuisine :\n- siphon cassé', 'Lavabo - salle de bain :\nsiphon absent\nfuite', 'ÉVIER - CUISINE\nSiphon cassé', 'Lavabo - SDB\nRejet EP', 'Éviers RDC - cuisine - garage sur EP', 'Éviers garage — cuisine sur EP', 'ÉVIERS GARAGE - CUISINE SUR EP', 'Éviers : garage - cuisine sur EP', '2 éviers garage - cuisine sur EP', 'Lavabo chambre - salle de bain bouché', 'Évier - cuisine bouché', 'Éviers garage, cuisine sur EP', 'Éviers (garage - cuisine) sur EP', 'Évier cuisine - lavabo salle de bain sur EP', 'Éviers du garage et de la cuisine sur EP', '2 éviers (garage + cuisine) bouchés']),
      tous('wc+evier', ['Lavabo - salle de bain : siphon cassé. WC : fuite.', 'WC : fuite. Lavabo - salle de bain : siphon cassé.', 'Évier - cuisine sur EP\nWC - étage sur EP']),
      tous('evier+sdb', ['Éviers RDC et étage sur EP, salle de bain sur EP.', 'Éviers cuisine et garage sur EP - salle de bain non raccordée'])));
    await table('223 (complément, 10 : « aussi », « idem » ne valent que pour un défaut dit juste avant)', [].concat(
      tous('evier', ['Lave-mains sur EU. Salle de bain aussi', 'Purge chaudière sur EU. Salle de bain idem', 'Sous-sol sur EU. Salle de bain idem', 'RDC : RAS. Salle de bain idem', 'Étage OK, salle de bain aussi'], 'Évier sur EP. ', '.'),
      tous('evier', ['Garage : pas d\'anomalie. Idem pour la salle de bain', 'Pas d\'anomalie au garage ni à la buanderie. Idem salle de bain', 'Vu au garage. Salle de bain aussi'], 'Évier bouché. ', '.'),
      tous('evier+sdb', ['NC. Idem salle de bain', 'Constaté ce jour. Salle de bain aussi', 'Rejet direct dans la gouttière. Salle de bain idem', 'Test au colorant positif. Salle de bain idem', 'Travaux à prévoir. Salle de bain également', 'Colorant ressorti dans le caniveau. Salle de bain aussi', 'Idem salle de bain. Remise en conformité obligatoire', 'Idem salle de bain. Remise en conformité à réaliser', 'Idem salle de bain. Remise en conformité indispensable', 'Idem salle de bain. Remise en conformité prévue en mars', 'Idem salle de bain. Voir devis de remise en conformité', 'Idem salle de bain. Courrier de remise en conformité envoyé', 'Idem salle de bain. Mettre en conformité'], 'Évier sur EP. ', '.'),
      tous('evier', ['Évier : rejet EP\nBuanderie : RAS\nSalle de bain : idem', 'Évier bouché ; garage RAS ; salle de bain aussi.', 'Évier bouché - garage RAS - salle de bain aussi', 'Évier bouché, garage RAS, salle de bain aussi', 'Évier sur EP\nBuanderie sur EU\nSalle de bain aussi', 'Évier sur EP, buanderie sur EU, salle de bain aussi.', 'Évier sur EP et buanderie sur EU, salle de bain aussi.', 'Évier bouché, vasque OK, SDB idem', 'évier sur ep, lave-mains sur eu, sdb aussi', 'Évier sur EP, le reste sur EU, salle de bain aussi', 'Évier sur EP (buanderie sur EU, salle de bain aussi).', 'Évier sur EP, garage sur EU ; salle de bain idem', 'Évier sur EP, buanderie et garage sur EU, cuisine aussi.']),
      tous('evier+sdb', ['Évier sur EP (gouttière). Salle de bain aussi.', 'Évier sur EP\nVu au colorant\nIdem salle de bain', 'Évier : rejet EP\nSalle de bain : idem', 'Évier : rejet EP\nGarage : idem\nSalle de bain : idem', 'Évier bouché, à déboucher, salle de bain aussi.', 'ÉVIER SUR EP, SDB AUSSI', 'Évier bouché ; salle de bain également', 'Évier sur EP - salle de bain sur EP - remise en conformité sous 6 mois', 'Salle de bain sur EP et évier bouché. Évier débouché ce jour.', 'Salle de bain sur EP, évier bouché. Remplacé en 2020.', 'Salle de bain sur EP, évier sur EP. Remise en conformité sous 6 mois.', 'Évier sur EP, salle de bain aussi. Remise en conformité sous 6 mois.', 'Évier bouché. Garage. Salle de bain aussi.']),
      tous('wc+evier', ['Évier sur EP. WC sur EU. Salle de bain idem.']),
      tous('evier+cuisine', ['Cuisine sur EP, évier fuyard. Réparé ce jour.']),
      tous('wc+evier+sdb', ['Évier bouché, salle de bain sur EP, WC fuyard. WC réparé ce jour.'])));
    await table('223 (complément, 11 : les défauts courants de la pièce)', [].concat(
      tous('evier+sdb', [': odeurs d\'égout', ': siphon à changer', ': évacuation bouchée', ': raccordement EP', 'vers gouttière', 'dans la gouttière', 'non étanche', 's\'écoule mal', 'rejetée en EP', 'sur EP, travaux en cours.', 'sur EP, photo 3.', ': rejet au caniveau, à raccorder sur le réseau EU.', '(RDC) : raccordée sur EP, vu au colorant.', 'raccordée sur le regard EP de la cour.', 'non conforme.', ': absence de siphon.', 'se rejette dans le jardin.', ': odeurs.', 'raccordée sur l\'ancien réseau EP.', 'raccordée à l\'ancienne descente EP.', 'rejetée dans l\'ancien puisard.', 'raccordée sur l\'ancienne canalisation EP.', 'toujours raccordée sur l\'ancien réseau EP.', 'raccordée sur un ancien puits.', 'sur ancien réseau pluvial.'], 'Évier bouché. Salle de bain '),
      tous('evier+sdb', ['SDB : fuite siphon', 'Petite salle de bain sur EP.', 'Le rejet de la salle de bain se fait sur EP.', '2e salle de bain sur EP.', 'Deuxième salle de bain sur EP.', 'Toutes les salles de bain sur EP.', 'Les deux salles de bain sur EP.', 'Une salle de bain sur EP.', 'RDC : salle de bain sur EP.', 'Étage : salle de bain sur EP.', 'Siphon de la salle de bain cassé.', 'Évacuation de la salle de bain vers la gouttière.'], 'Évier bouché. '),
      tous('evier+sdb', ['Seconde salle de bain sur EP', 'Petite salle de bain sur EP', 'Le rejet de la salle de bain se fait sur EP', 'Pareil dans la salle de bain', 'La 2e salle de bain est raccordée sur EP', '2ème salle de bain sur EP', 'L\'autre salle de bain sur EP', 'Les deux salles de bain sur EP', 'Une salle de bain sur EP', 'RDC : salle de bain sur EP', 'Étage : salle de bain sur EP', 'Rejet de la salle de bain sur EP', 'Même défaut pour la salle de bain'], 'Évier sur EP. ', '.'),
      tous('evier+sdb', ['sur EP, travaux en cours', 'sur EP, photo 3', ': eaux usées dans les EP. Travaux à prévoir sous 1 an', ': le raccordement est à refaire', 'raccordée sur la descente EP côté jardin', 'mal raccordée', 'NC', ': absence de siphon', 'se rejette dans le jardin', ': odeurs', 'raccordée sur EP - à reprendre'], 'Évier sur EP. Salle de bain ', '.'),
      tous('evier+sdb', ['Devis demandé', 'Mise en conformité obligatoire sous 6 mois', 'Propriétaire prévenu'], 'Évier bouché. Salle de bain sur EP. ', '.'),
      tous('evier+sdb', ['Évier bouché, salle de bain bouchée', 'Évier et SDB bouchés', 'evier et sdb sur ep', 'EVIER ET SDB SUR EP', 'Évier et SDB raccordés au pluvial', 'Évier et SDB rejettent dans les EP', 'Évier et SDB en EP', 'Évier & SDB mal raccordés', 'Évier et SDB -> EP', 'Évier sur EP\nSDB sur EP', 'Évier sur EP ; SDB sur EP', 'Évier vers EP, SDB vers EP', 'Évier non raccordé, SDB non raccordée', 'Évier bouché et SDB sur EP', 'Rejet de l\'évier et de la salle de bain vers le réseau EP', 'Rejet évier et salle de bain vers le milieu naturel', 'Rejet de l\'évier, de la buanderie et de la salle de bain vers le réseau EP avant', 'Rejet évier (cuisine), douche et lavabo (salle de bain) vers les EP', 'Rejet du lavabo et de la douche (salle de bain RDC) sur le regard EP', 'Rejet évier (cuisine) et salle de bain vers le réseau EP', 'Rejet de l\'évier, de la salle de bain et du siphon (sous escalier) vers le milieu naturel', 'Évier sur EP. Salle de bain sur EP. Mise en conformité obligatoire sous 6 mois.', 'Évier sur EP. Salle de bain sur EP. Propriétaire prévenu.', 'Évier sur EP. Salle de bain, idem.']),
      tous('evier+cuisine', ['Rejet du lavabo et de la cuisine vers le réseau EP (test au colorant)', 'Rejet de la cuisine, du lavabo et de la buanderie vers les EP', 'Rejet lavabo (étage) et cuisine sur le regard EP', 'Rejet lavabo (salle de bain) et cuisine vers le réseau EP']),
      tous('lavelinge+evier', ['Rejet évier (cuisine), lave-linge (sous-sol) et lavabo (salle de bain) vers le milieu naturel', 'Rejet évier, lave-linge (cuisine) et lavabo (salle de bain) vers le réseau EP (test au colorant)']),
      tous('wc+evier', ['Rejet WC et lavabo (salle de bain) sur le réseau EP', 'Rejet du WC (salle de bain) et de l\'évier (cuisine) vers la grille EP']),
      tous('wc+evier+sdb', ['Rejet lavabo, douche et WC (salle de bain étage) vers le réseau EP avant'])));
    await table('223 (complément, 12 : limites, dans le doute « Évier » seule, comme en v1.7.8)', [].concat(
      tous('evier', ['Siphon supprimé', 'Boîte de branchement refaite', 'Remise en conformité par le propriétaire', 'Remise en conformité', 'Réserve levée après travaux', 'Regard refait', 'Gouttière changée', 'Reprise depuis la boîte'], 'Évier sur EP. Salle de bain sur EP. ', '.'),
      tous('evier', ['Accès difficile. Salle de bain aussi', 'Lave-mains sur EP. Salle de bain aussi', 'Dans la salle de bain, siphon cassé', 'Fuite dans la salle de bain'], 'Évier sur EP. ', '.'),
      tous('evier', ['(ancienne) sur EP', ': aucune évacuation dans la cour', 'non raccordée (gouttière)', 'non raccordée, ni sur EP ni sur EU', 'non raccordée (puisard)'], 'Évier bouché. Salle de bain ', '.'),
      tous('evier', ['Siphon changé mais toujours sur EP', 'Le locataire a changé', 'Réseau repris en 1990'], 'Évier bouché. Salle de bain sur EP. ', '.'),
      tous('evier', ['Évier garage - cuisine sur EP'])));
    await table('223 (complément, 13 : les mots des listes)', [].concat(
      tous('evier+sdb', ['de l\'appartement sur EP', 'de l\'entrée sur EP', 'côté véranda sur EP', 'de gauche sur EP', 'de droite sur EP', 'à l\'arrière sur EP', 'des parents sur EP', 'des enfants sur EP', 'd\'amis sur EP', 'principale sur EP', 'secondaire bouchée', 'commune sur EP', 'privative sur EP', 'du studio sur EP', 'de l\'annexe sur EP', 'du couloir sur EP', 'du haut sur EP', 'du bas sur EP', 'R+2 sur EP', 'x 2 sur EP', 'du pavillon sur EP', 'de la dépendance sur EP', 'du bureau sur EP', 'au 2e étage sur EP', 'au 3e sur EP', 'au dernier étage sur EP', 'au premier étage sur EP', 'au second sur EP', 'au second étage sur EP', 'en étage sur EP', 'sur cour : rejet EP', 'du sous-sol sur EP', 'côté rue bouchée', 'au fond du couloir : siphon cassé', 'du logement 2 sur EP', 'sur EP, relevé ce jour', 'sur EP, détecté au colorant', 'sur EP, confirmé au colorant', 'sur EP, observé lors de la visite', 'sur EP, colorant retrouvé au regard EP', 'sur EP, constaté lors du contrôle', 'sur EP, noté lors de la visite', 'sur EP, test à la fluorescéine', 'sur EP, vu avec le propriétaire', 'sur EP, mentionné par l\'occupant', 'sur EP, visible au regard', 'sur EP, contrôle avec l\'occupant', 'sur EP, signalé par le propriétaire', ': eaux usées sur EP', ': eaux ménagères sur EP', ': eaux usées ménagères sur EP', 'sans clapet, sur EP', 'pas étanche, sur EP', 'sans garde d\'eau, sur EP', 'sans évent, sur EP', 'pas aux normes, sur EP', 'pas en règle, sur EP', 'non conforme, sur EP', 'sans siphon, sur EP', ': pas de siphon, rejet EP', 'qui fuit', 'fuit aussi', 'reste bouchée', 'fuit également', 'est bouchée', 'encore bouchée', 'toujours bouchée', 's\'évacue sur EP', 'se vide sur EP', ': siphons qui sont cassés', ': rejet des eaux usées dans la cour arrière', ': rejet EU dans la cour arrière', 'non raccordée au tout-à-l\'égout', 'non raccordée au réseau communal', 'non raccordée au réseau public', 'non raccordée au regard', 'non raccordée au collecteur principal', 'non raccordée aux égouts', ': les rejets se font sur EP', 'présente une fuite', 'très bouchée', ': elle est bouchée', ': cette évacuation est bouchée', ': son siphon est cassé', ': ses deux siphons sont cassés', ': sa bonde est cassée', ': siphon cassé, donc odeurs', ': le même siphon cassé', ': siphon à remplacer'], 'Évier bouché. Salle de bain ', '.'),
      tous('evier+sdb', ['Colorant visible au regard EP', 'Colorant présent au regard EP', 'Visite avec l\'occupant', 'Propriétaire présent', 'Propriétaire absent', 'Propriétaire averti', 'Occupant présent', 'Travaux à prévoir rapidement', 'À raccorder immédiatement', 'À raccorder au plus vite', 'À raccorder au plus tôt', 'À raccorder au plus tard en mars', 'Siphon neuf à poser', 'À raccorder au nouveau réseau EU', 'Nouvelle évacuation à prévoir', 'Canalisation neuve à prévoir', 'Poste de relevage à prévoir', 'Clapet à poser', 'Plomberie à reprendre', 'Installation à reprendre', 'Regard à créer', 'Boîte à créer', 'Ensemble à reprendre', 'Travaux prévus en avril', 'Travaux prévus en mai', 'Travaux prévus en juin', 'Travaux prévus en juillet', 'Travaux prévus en août', 'Travaux prévus en septembre', 'Travaux prévus en octobre', 'Travaux prévus en novembre', 'Travaux prévus en décembre', 'Travaux prévus en février', 'Travaux prévus fin mars', 'Travaux prévus début mars', 'Travaux prévus courant mars', 'Travaux prévus le 12 mars', 'Travaux à faire avant la signature', 'Travaux à faire sous trois mois', 'Travaux à faire sous quatre mois', 'Travaux à faire sous cinq mois', 'Travaux à faire sous six mois', 'Travaux à faire sous douze mois', 'Travaux à faire sous 3 semaines', 'Travaux à faire sous 15 jours', 'Travaux à faire dans un délai de 6 mois', 'Travaux planifiés pour mars', 'À reprendre par le vendeur', 'À reprendre par l\'acquéreur', 'À reprendre par le locataire', 'À reprendre par une entreprise', 'Devis demandé par l\'agence', 'Devis transmis au notaire', 'Travaux à la charge du vendeur', 'Devis signé', 'Devis accepté', 'Devis remis', 'Devis envoyé', 'Courrier envoyé', 'Plan joint', 'Croquis joint', 'Photo jointe', 'Rapport transmis', 'Reprise totale à prévoir', 'Reprise partielle à prévoir', 'Doit être remplacé', 'Doit être curé', 'Doit être séparé', 'Doit être régularisé', 'Doit être résolu', 'Doit être refait', 'Doit être refaite', 'Doit être branché', 'Doit être changé', 'Doit être nettoyé', 'Doit être modifié', 'Doit être effectué', 'Doit être réglé', 'Doit être mis en conformité', 'Doit être mis aux normes', 'Doit être relié', 'Doit être désobstrué', 'Doit être supprimé', 'Doit être traité', 'Devra être raccordé', 'Devrait être raccordé', 'Devront être raccordés', 'Doivent être raccordés', 'Il faut la raccorder', 'Il faudra la raccorder', 'Il faudrait la raccorder', 'Raccordement nécessaire', 'Raccordement impératif', 'Reprise impérative', 'Raccordement à faire rapidement', 'À raccorder en urgence', 'En attente de travaux', 'En attendant les travaux', 'Aucune réparation faite', 'N\'ont pas été raccordés', 'Pas de travaux faits', 'Prévoir le raccordement aux EU', 'En attendant que ce soit réparé', 'En attendant qu\'ils soient réparés', 'La VMC est HS', 'Une fenêtre cassée', 'Deux robinets changés', 'Murs refaits', 'Peinture refaite', 'Petite porte cassée', 'Grande fenêtre cassée', 'Ballon changé', 'Meuble cassé', 'Aucune autre anomalie', 'Pas d\'autre défaut', 'Chauffe-eau changé', '2 robinets changés', 'Grille cassée', 'Puisard plein', 'Tampon cassé', 'Dépendance conforme', 'Studio conforme', 'Deux gouttières bouchées', 'Puits plein', 'Caniveau bouché', 'Cave inondée', 'Atelier conforme', 'Petite cave inondée', 'Grande cave inondée', 'Descente bouchée', 'Fosse pleine', 'Garage conforme', 'Cellier conforme', 'Véranda conforme', 'Une grille cassée', 'La cave est inondée', 'L\'atelier est conforme', '2 grilles cassées', 'Tabouret cassé'], 'Évier bouché. Salle de bain sur EP. ', '.'),
      tous('evier', ['à côté de la gouttière', 'à proximité du puits', 'derrière la grille', 'entre le regard et la gouttière', 'au-dessous de la gouttière', 'près du puisard', 'au pied de la gouttière', 'devant le caniveau', 'à l\'angle, côté gouttière', 'sous la gouttière', 'proche du puits', 'au niveau de la gouttière', 'en face de la grille', 'au bout du caniveau', 'au-dessus du puisard', 'du côté des gouttières', 'à côté de la boîte EU', 'jamais sur EP', ': absence de rejet EP', 'plus sur la gouttière', ': aucun rejet EP', ': manque le raccordement à la gouttière', 'ni sur EP ni ailleurs', ': sans rejet EP', ': pas de rejet dans la gouttière', 'non reliée à la gouttière', 'n\'est pas sur la gouttière', 'non raccordée à la descente', ': non sur EP', ': à brancher sur EP', ': à raccorder sur EP', ': à relier sur EP', ': part sous la descente', ': pas dans la cave', ': pas dans la fosse', ': pas dans le drain', ': pas dans la buanderie', ': pas au sol', ': pas au regard EP', 'sur EP au premier contrôle', 'sur EP à la première visite', 'sur EP au 1er contrôle', 'sur EP au dernier passage', ': test à refaire', ': un essai à refaire', ': un test à refaire'], 'Évier bouché. Salle de bain ', '.'),
      tous('evier', ['Garage relié aux EU', 'Regard repris', 'Regard curé', 'Descente maintenant sur EU', 'Garage ?', 'Garage raccordé aux EU', 'Garage évacué aux EU', 'Grille remplacée', 'Grille supprimée', 'Garage désormais sur EU', 'Garage branché sur EU', 'Garage : travaux faits', 'Regard réparé', 'Regard débouché', 'Garage : problème réglé', 'Garage : sur EU depuis mars', 'Cave : test à refaire', 'Cave : colorant refait'], 'Évier bouché. Salle de bain sur EP. ', '.'),
      tous('evier', ['Évier et salle de bain bouchés. Désobstrués ce jour.', 'Évier et salle de bain bouchés. Bouchon supprimé.', 'Évier et salle de bain bouchés. Problème résolu.', 'Évier et salle de bain bouchés. Réserve levée.', 'Évier et salle de bain bouchés. Mise en conformité faite.', 'Évier et salle de bain bouchés. Curés ce jour.', 'Évier et salle de bain bouchés. Siphons remplacés.', 'Évier et salle de bain bouchés. Problème réglé.', 'Évier et salle de bain bouchés. Défaut corrigé.', 'Évier et salle de bain bouchés. Régularisés.', 'Évier et salle de bain bouchés. Nettoyés ce jour.', 'Évier et salle de bain bouchés. Siphons changés.', 'Évier et salle de bain bouchés. Anomalie levée.', 'Évier et salle de bain bouchés. Mise aux normes faite.', 'Évier et salle de bain bouchés. Raccordement fait.', 'Évier et salle de bain bouchés. Raccordés ce jour.', 'Évier et salle de bain bouchés. Raccordés aux EU.', 'Évier et salle de bain bouchés. Travaux faits.', 'Évier et salle de bain bouchés. Remis en état.', 'Évier et salle de bain bouchés. Débouchage fait.', 'Évier et salle de bain bouchés. Branchés sur EU.', 'Évier et salle de bain bouchés. Raccordés aux eaux usées.', 'Évier et salle de bain bouchés. Remis en conformité.', 'Évier et salle de bain bouchés. Réparation faite.', 'Évier et salle de bain bouchés. Curage fait.', 'Évier et salle de bain bouchés. Reliés aux EU.', 'Évier et salle de bain bouchés. Travaux effectués.', 'Évier et salle de bain bouchés. Travaux achevés.', 'Évier et salle de bain bouchés. Travaux terminés.', 'Évier et salle de bain bouchés. Travaux exécutés.', 'Évier et salle de bain bouchés. Tout est réparé.', 'Évier et salle de bain bouchés. Tout est débouché.']),
      tous('evier+sdb', ['Évier et salle de bain bouchés. Débouchage recommandé.', 'Évier et salle de bain bouchés. Débouchage souhaité.', 'Évier et salle de bain bouchés. Doivent être débouchés.', 'Évier et salle de bain bouchés. Débouchage à prévoir.', 'Évier et salle de bain bouchés. Débouchage obligatoire.', 'Évier et salle de bain bouchés. Débouchage demandé.', 'Évier et salle de bain bouchés. Débouchage conseillé.', 'Évier et salle de bain bouchés. Débouchage exigé.', 'Évier et salle de bain bouchés. Débouchage préconisé.', 'Évier et salle de bain bouchés. Pas débouchés.', 'Évier et salle de bain bouchés. Devront être débouchés.', 'Évier et salle de bain bouchés. Restent à déboucher.', 'Évier et salle de bain bouchés. Débouchage urgent.', 'Évier et salle de bain bouchés. À voir lorsque ce sera débouché.', 'Évier et salle de bain bouchés. À déboucher.', 'Évier et salle de bain bouchés. À remettre en état.', 'Évier et salle de bain bouchés. Jamais débouchés.', 'Évier et salle de bain bouchés. Il faut déboucher.', 'Évier et salle de bain bouchés. Débouchage nécessaire.', 'Évier et salle de bain bouchés. Réparations demandées.', 'Évier et salle de bain bouchés. Réparation urgente.', 'Évier et salle de bain bouchés. À reprendre.', 'Évier et salle de bain bouchés. À nettoyer.', 'Évier et salle de bain bouchés. À raccorder.'])));
    await table('223 (complément, 14 : les mots des listes, suite, et les gardes)', [].concat(
      tous('evier+sdb', ['Siphon encrassé. Idem salle de bain', 'Salles de bain : présentent un siphon cassé', 'Première salle de bain sur EP', 'Salles de bain : restent bouchées', 'Les salles de bain et leurs siphons sont bouchés', 'La salle de bain du RDC aussi'], 'Évier bouché. ', '.'),
      tous('evier+sdb', ['Grande salle de bain sur EP', 'Idem salle de bain. Remise en conformité attendue', 'Deuxième salle de bain sur EP', 'Rejet dans la descente avant. Idem salle de bain', 'Idem salle de bain. Remise en conformité obligatoirement sous 6 mois'], 'Évier sur EP. ', '.'),
      tous('evier+sdb', ['bouchée à côté du regard', 'bouchée proche du regard', 'bouchée au niveau du regard', 'bouchée face au regard', 'bouchée au bout du regard', 'bouchée au-dessus du regard', 'bouchée près des regards', 'bouchée à côté du puits', 'bouchée à côté de la boîte', 'non raccordée au réseau EU EP', 'sur EP, retrouvé dans le regard', 'sur EP, visite en présence du locataire', 'sur EP, déjà vu', 'sur EP, déjà signalé en 2019', 'sur EP, positif au colorant', 'dans les combles bouchée', 'au 1er étage bouchée', 'dans la maison ancienne bouchée', 'intérieure bouchée', 'bouchée, mise aux normes à faire', 'bouchée, travaux à prévoir début mars', 'bouchée, travaux à prévoir courant fin mars', 'bouchée, soit réparée avant la vente', 'bouchée, réparation obligatoire', 'bouchée. Travaux à prévoir dans les plus brefs délais', 'sur EP, constaté avec le locataire', 'bouchée. Boîte de branchement cassée', 'sous-sol sur EP. Salle de bain R+2 conforme', 'RDC sur EP. Salle de bain parentale conforme', 'RDC sur EP. Salle de bain secondaire conforme', 'bouchée à proximité du regard', 'bouchée derrière le regard', 'bouchée à gauche du regard', 'bouchée au-dessous du regard', 'bouchée à côté d\'un regard', 'bouchée à côté de la gouttière', 'bouchée à côté de la grille', 'bouchée à côté de la descente EU', ': absence d\'évacuation côté cour', ': il y a un siphon cassé', 'sur EP, test en présence du propriétaire', 'sur EP, déjà signalé', 'sur EP, déjà noté', 'sur EP, déjà constaté depuis 2019', 'sur EP, positif au test', 'sous le garage bouchée', 'parentale bouchée', 'bouchée, pompe neuve à installer', 'bouchée, travaux à prévoir fin mars', 'haut sur EP. Salle de bain R+2 conforme', 'RDC sur EP. Salle de bain enfants conforme', 'gauche sur EP. Salle de bain R+2 conforme', 'bouchée près du regard', 'bouchée au pied du regard', 'bouchée devant le regard', 'bouchée à l\'angle du regard', 'bouchée sous le regard', 'bouchée face à la gouttière', 'bouchée à côté du puisard', 'bouchée à côté du caniveau', 'non raccordée au sous-sol', 'dans puits perdu', ': c\'est bouché', ': ne sont pas raccordés aux EU', 'sur EP, vérifié', 'sur EP, test fait avec le propriétaire', 'sur EP, déjà constaté', 'sur EP, déjà mentionné', 'sur EP, lors du test', 'pour les enfants bouchée', 'dans le bâtiment bouchée', 'bouchée, à réparer vite', 'bouchée, à réparer avant la vente', 'bouchée, non refaite', 'bouchée, réparation nécessaire', 'bouchée, à réparer pour la vente', 'cave sur EP. Salle de bain R+2 conforme', 'bas sur EP. Salle de bain R+2 conforme', 'RDC sur EP. Salle de bain principale conforme', 'droite sur EP. Salle de bain R+2 conforme'], 'Évier bouché. Salle de bain ', '.'),
      tous('evier', ['sur EP au dernier contrôle', 'sur EP au 1er test', 'non raccordée eaux usées et eaux pluviales', 'pas raccordée au réseau EU et au réseau EP', ': refaire le test', 'bouchée. Regard : colorant vu', 'sur EP au 2e contrôle', 'sur EP à la 2e visite', 'non raccordée aux EU et aux EP', ': refaire un essai', 'sur EP au second contrôle', 'sur EP au 1er essai', ': aucune évacuation EU et EP'], 'Évier bouché. Salle de bain ', '.'),
      tous('evier', ['Défaut levé', 'Remis en état', 'Salle de bain conforme', 'Problème levé', 'Remis en conformité', 'Non-conformité levée', 'Remis aux normes'], 'Évier et salle de bain sur EP. ', '.'),
      tous('evier+sdb', ['Remise en conformité sous trois mois', 'Remise en conformité sous six mois', 'Remise en conformité conseillée', 'Remise en conformité préconisée', 'Remise en conformité obligatoire', 'Conformes lorsque raccordés', 'Remise en conformité à faire', 'Remise en conformité sous quatre mois', 'Remise en conformité sous douze mois', 'Remise en conformité recommandée', 'Remise en conformité souhaitée', 'Il reste la remise en état', 'Remise en conformité urgente', 'Conformes une fois raccordés', 'Remise en conformité sous 3 mois', 'Remise en conformité sous cinq mois', 'Remise en conformité demandée', 'Remise en conformité exigée', 'Il faut une remise en état', 'Remise en conformité nécessaire', 'Remise en conformité dans les meilleurs délais', 'Conformes après travaux'], 'Évier et salle de bain sur EP. ', '.'),
      tous('evier+sdb', ['Contre-visite quand les travaux sont faits', 'Le propriétaire s\'engage à raccorder aux EU', 'Dalle refaite', 'Reprise par un plombier sous 6 mois', 'Nous prévenir une fois les travaux terminés', 'Délai de remise en conformité : 1 an', 'Carrelage refait à neuf', 'Façade refaite'], 'Évier sur EP. Salle de bain sur EP. ', '.'),
      tous('evier+sdb', ['Toujours pas réparé', 'Le regard EU est conforme', 'Test réalisé ce jour', 'Buanderie conforme', 'Le propriétaire est informé'], 'Évier bouché. Salle de bain sur EP. ', '.'),
      tous('evier+sdb', ['Évier et toute la salle de bain sur EP', 'Absence de siphon de la salle de bain et de l\'évier dans le jardin', 'Évier sur EP et salle de bain avec fuite', 'Éviers (garage, buanderie) - salle de bain sur EP', 'Évier, lavabo, salle de bain sur EP', 'Évier et nouvelle salle de bain sur EP', 'Évier : EP. Salle de bain : non conforme sur EP.', 'Évier sur EP. Salle de bain aussi. Remise en conformité dans l\'année.']),
      tous('evier', ['Évier et salle de bain : évacuations se font au sol.', 'Évier et salle de bain non raccordés à la gouttière.', 'Évier et salle de bain : absence de rejet vers la gouttière.', 'Évier et salle de bain non raccordés à la cave.', 'Évier et salle de bain non raccordés à la fosse.', 'Évier et salle de bain sur descente EU.', 'Évier et salle de bain sur descente d\'eaux usées.', 'Fuite sous l\'évier et dans la salle de bain', 'Évier, salle de bain mal raccordé.', 'Évier, salle de bain est bouché.', 'Évier, salle de bain non raccordé.', 'Évier, salle de bain non relié.', 'Évier et salle de bain pas raccordés à la gouttière.', 'Évier et salle de bain : sans rejet vers la gouttière.', 'Évier et salle de bain : manque de rejet vers la gouttière.', 'Évier et salle de bain non raccordés à la buanderie.', 'Évier et salle de bain non raccordés au drain.', 'Évier et SDB jamais raccordés EU', 'Évier, salle de bain reste bouché.', 'Évier, salle de bain non branché.', 'Évier et salle de bain jamais raccordés à la gouttière.', 'Évier et salle de bain : aucun rejet vers la gouttière.', 'Évier et salle de bain ni raccordés à la gouttière.', 'Évier et salle de bain non raccordés au sol.', 'Évier et salle de bain non raccordés en façade.', 'Éviers cuisine - salle de bain bouchés', 'Évier, salle de bain pas raccordé.', 'Évier, salle de bain non connecté.', 'Évier sur EP. Salle de bain plus dans la gouttière.']),
      tous('wc+evier', ['Évier et salle de bain bouchés. WC bouché. Tout est conforme.', 'Évier et salle de bain bouchés. WC bouché. L\'ensemble est conforme.', 'Évier et salle de bain bouchés. WC bouché. Tout est réglé.', 'Évier et salle de bain bouchés. WC bouché. Travaux conformes.', 'Évier et salle de bain bouchés. WC bouché. Toutes conformes.', 'Évier et salle de bain bouchés. WC bouché. Tout est réparé.', 'Évier et salle de bain bouchés. WC bouché. Tout est repris.', 'Évier et salle de bain bouchés. WC bouché. Mise en conformité faite.', 'Évier et salle de bain bouchés. WC bouché. Tous conformes.', 'Évier et salle de bain bouchés. WC bouché. Tout est débouché.', 'Éviers WC et cuisine bouchés']),
      tous('evier+cuisine', ['Évier bouché. Cuisine sur EP. Toiture refaite en 2019.']),
      tous('wc+evier+sdb', ['EU évier, SDB, WC → puits perdu'])));
    await table('223 (complément, 15 : la pièce redite, la phrase d\'un autre ouvrage, les marques « à faire » trop faibles)', [].concat(
      tous('evier', ['Salle de bain raccordée aux EU', 'Salle de bain raccordée depuis aux EU', 'La salle de bain a été raccordée aux EU', 'Salle de bain sur EU', 'Salle de bain reprise ce jour', 'Salle de bain raccordée aux EU, évier reste sur EP', 'Salle de bain : raccordement aux EU fait', 'Évier et salle de bain raccordés aux EU ce jour', 'Reprise faite ce jour', 'Désormais la salle de bain est sur EU', 'Salle de bain mise sur EU', 'Maintenant la salle de bain est conforme', 'Salle de bain remise aux EU', 'SDB OK', 'SDB raccordée depuis', 'Salle de bain régularisée', 'Salle de bain faite', 'Salle de bain : travaux réalisés', 'Salle de bain raccordée aux EU le 12/03/2024', 'La SDB est maintenant sur EU', 'Tout a été repris', 'Travaux réalisés', 'Mise en conformité faite', 'Raccordés aux EU depuis'], 'Évier et salle de bain sur EP. ', '.'),
      tous('evier', ['sur EP possible.', ': fuite possible.', 'bouchée. Débouchage en urgence le 12/03.', 'bouchée. Débouchage en urgence le 12 mars.', 'bouchée. Contrôle positif ce jour.', 'bouchée. Entreprise passée le 3 juin.', 'bouchée. Curage le 3 juin.', 'bouchée. Curage par le syndic.', 'bouchée avant la vente.', 'bouchée dans l\'année.', 'bouchée dans l\'année 2020.', 'bouchée pour la vente.', 'bouchée. Vérifié après débouchage.', 'bouchée. Contrôle après débouchage.', 'bouchée. Contrôlé après débouchage', ': siphon cassé. Siphon neuf voir photo 3.', ': siphon cassé. Siphon neuf (photo jointe).', ': siphon cassé. Nouveau siphon.', ': canalisation percée. Dalle ouverte, canalisation remplacée.', ': fuite. Carrelage déposé, fuite réparée.', ': tuyau percé. Dalle cassée, tuyau changé ce jour.', ': tuyau percé. Mur ouvert et fuite réparée ce jour.', 'bouchée. Regard nettoyé, écoulement rétabli.', 'bouchée. Boîte nettoyée ce jour, écoulement OK.', 'bouchée. Regard nettoyé, ça s\'écoule.', 'bouchée. Regard vidangé, écoulement correct.', 'bouchée. Regard nettoyé, tout s\'écoule bien.', 'bouchée. Grille nettoyée, OK.', 'sur puisard. Puisard comblé en 2015.', 'sur puisard. Puisard condamné.', 'sur puisard. Puisard neutralisé.', 'sur puisard. Puisard déconnecté.', 'sur gouttière. Gouttière déconnectée.', 'sur gouttière. Gouttière déviée aux EU.', 'sur descente EP. Descente passée en EU.', 'sur descente EP. Descente dirigée vers EU.', 'sur descente EP. Descente mise aux EU.', 'bouchée. Fosse vidée, écoulement normal.', 'bouchée. Fosse vidangée, ok.', 'bouchée. Le propriétaire a fait déboucher.', 'bouchée. A fait déboucher.', 'bouchée. Vient de faire déboucher.', 'bouchée. Travaux en cours, presque fini.', 'bouchée. Rappel locataire : débouchée.', 'bouchée. Propriétaire prévenu, débouchée.', 'bouchée. Raccordement total.', 'bouchée. Plombier présent, débouchage.', 'bouchée. Plombier présent débouchage.', 'bouchée. Plombier présent.', 'bouchée. Débouchage par le plombier prévenu.', 'bouchée. Débouchage le 12/03 voir devis.', 'bouchée. Débouchage voir facture.', 'bouchée. Débouchage cf photo 12.', 'bouchée. Débouchage 12/03/2024 cf photo.', 'bouchée. Remplacement siphon cf photo 4.', 'bouchée. Curage du réseau en urgence en 2024.', 'bouchée. Changement siphon en urgence.', 'dans puisard. Puisard à condamner fait.', 'sur gouttière. Gouttière sur EU.', 'sur descente. Descente raccordée aux EU.', 'dans le caniveau. Caniveau sur EU.', 'dans regard EP. Regard passé en EU.', 'dans puisard. Puisard fermé.', 'bouchée. Boîte curée.', 'bouchée. Regard vidangé.', 'bouchée. Regard propre.', 'bouchée. Regard nettoyé.', 'bouchée. Colorant passé dans le regard EU.', 'bouchée. Test du regard OK.', 'bouchée. Garage : colorant vu.', 'bouchée. Regard refait.', 'bouchée. Regard remplacé.', 'bouchée. Boîte changée.', 'bouchée. Tabouret posé.', 'bouchée. Grille nettoyée.', 'bouchée. Gouttière séparée.', 'bouchée. Descente reprise.', 'bouchée. Puisard supprimé.', 'bouchée. Fosse condamnée.', 'bouchée. Tampon changé.', 'bouchée. Caniveau curé.', 'bouchée. Garage raccordé.', 'bouchée. Buanderie raccordée.', 'bouchée. Boîte créée.', 'bouchée. Regard créé et raccordé.', 'bouchée. Regard mis en conformité.', 'bouchée. Regard EU neuf.', 'bouchée. Boîte neuve.', 'bouchée. Nouveau regard EU.', 'bouchée. Regard réparé.', 'bouchée. Regard débouché.', 'bouchée. Regard curé, RAS.', 'bouchée. Boîte raccordée au réseau EU.', 'bouchée. Descente dévoyée.', 'bouchée. Gouttière débranchée.', 'bouchée. Fosse déconnectée.', 'bouchée. Puisard rebouché.', 'bouchée. Regard conforme depuis les travaux.', 'bouchée. Boîte conforme désormais.', 'bouchée. Le reste est refait.', 'bouchée. Robinet et évacuation changés.', 'bouchée. Porte et siphon changés.', 'bouchée. Dalle refaite, réseau repris.', 'bouchée. Carrelage refait après réparation.', 'bouchée. Toiture refaite et réseau repris.', 'bouchée. Murs refaits avec l\'évacuation.', 'bouchée. Compteur changé et réseau refait.', 'bouchée. Chaudière changée, tout est bon.', 'bouchée. Robinet changé, plus de fuite.', 'bouchée. Robinet changé, ne fuit plus.', 'bouchée. Meuble changé avec siphon.', ': odeurs possibles.', ': rejet possible dans le puisard.', 'bouchée à voir.', ': évacuation prévue sur EP.', ': rejet prévu dans la gouttière.', 'à créer, sur EP.', ': odeurs dues au regard.', ': siphon cassé. Meuble démonté, siphon resserré.', ': fuite. Robinet changé, plus de fuite.', 'plus raccordée sur les EP.', 'plus raccordée sur le puisard.', 'plus branchée sur le caniveau.', 'plus NC.', 'plus raccordée aux EP.', ': plus raccordée sur EP.', 'plus bouchée.', ': siphon plus cassé.', 'bouchée. Hydrocurage.', 'bouchée. Passage caméra OK.', 'bouchée. Passage caméra.', 'bouchée. Plombier venu.', ': odeurs dues au siphon.', 'bouchée. Contrôle caméra OK.', 'bouchée. Contrôle caméra fait.', 'bouchée. Un plombier est venu.', 'bouchée. Plombier passé.', ': plus fuite.', ': plus odeurs.'], 'Évier bouché. Salle de bain '),
      tous('evier', ['SDB : odeurs possibles', 'SDB sur EP possible', 'Possible : SDB sur EP', 'Cuisine : rejet EP possible', 'À voir : SDB sur EP', 'Avant la vente : SDB sur EP', 'SDB plus connectée sur le pluvial', 'SDB plus reliée sur la gouttière'], 'Évier bouché. ', '.'),
      tous('evier', ['SDB sur EP à voir', 'SDB sur EP (à voir)', 'SDB sur EP, à voir'], 'Évier sur EP. ', '.'),
      tous('evier', ['Fin des travaux en 2022.', 'Fin de travaux le 12/05.', 'Raccordement aux EU en 2023 après travaux.', 'Raccordement EU après travaux.', 'Raccordement aux EU voir photo 12.', 'Mise en conformité pour la vente en 2021.', 'Réparation pour la vente.', 'Attestation jointe.', 'Facture jointe.', 'Facture plombier jointe.', 'Rapport travaux joint.', 'Attente certificat.', 'Séparation réalisée.', 'Séparation EU/EP faite.', 'Mis en séparatif.', 'Repassée en EU.', 'Basculée EU.', 'Soldé.', 'Vu, c\'est bon.', 'Levée.', 'NC levée.', 'Terminé.', 'Réglé avec le plombier.', 'Raccordement aux EU (voir photo).', 'Raccordement aux EU en urgence.', 'Regard EU créé en 2023.', 'Boîte EU posée, conforme.', 'Boîte de branchement posée, raccordée aux EU.', 'Regard EU posé, salle de bain dedans.', 'Fait déboucher par le plombier.', 'À raccorder aux EU : fait.', 'Raccordement EU cf plan.', 'Raccordement EU photo jointe.', 'Raccordement EU - photo jointe.', 'Mise en conformité 2022 avant vente.', 'Mise aux normes avant la vente en 2020', 'Travaux 2021 après contre-visite.', 'Devis accepté, travaux faits.', 'Devis accepté, travaux en juin.', 'Devis accepté travaux juin 2024.', 'Devis signé travaux 2022.', 'Raccordement en urgence.', 'Reprise en urgence.', 'Débouchée.', 'Travaux réalisés en 2023.', 'Raccordement EU fait.', 'Raccordement EU le 12/03.', 'Raccordement EU en mars.', 'Mise en conformité mars 2024.', 'Mise en conformité 12/03/2024.', 'Remise en conformité.', 'Reprise.', 'Reprise par plombier.', 'Réparation par le propriétaire.', 'Réparation effectuée.', 'Siphon neuf.', 'Nouveau raccordement.', 'Canalisation neuve.', 'Vérifiée à la caméra.', 'Caméra passée.', 'Conforme depuis.', 'Facture du plombier jointe.', 'Attestation de travaux jointe.', 'Attestation du plombier.', 'Certificat de conformité.', 'Certificat joint.', 'Travaux finis.', 'Travaux terminés le 3 mai.', 'Contre-visite conforme.', 'Contre-visite faite.', 'Contre-visite effectuée le 12/03.', 'Levée de réserve.', 'Réserve levée.', 'Anomalie levée.', 'Vu après travaux.', 'Contrôlée après travaux.', 'Passage du plombier le 12/03.', 'Plombier passé.', 'Intervention du plombier.', 'Intervention le 12/03.', 'Hydrocurage.', 'Hydrocurage le 12/03.', 'Débouchage.', 'Curage.', 'Remplacement du siphon.', 'Changement du siphon le 3 mai.', 'Erreur de lecture.', 'Erreur, sur EU.', 'Non, sur EU.', 'En fait sur EU.', 'Finalement sur EU.', 'Vérification : sur EU.', 'Après vérification, sur EU.', 'Boîte EU : colorant vu.', 'Tests refaits, regard EU coloré.', 'Fosse déconnectée et tout-à-l\'égout raccordé.', 'Reste à payer la facture.', 'Le reste a été repris.', 'Autres points repris.', 'Mur ouvert pour reprise.', 'Porte changée, évacuation aussi.', 'Regard refait.', 'Regard remplacé.', 'Boîte changée.', 'Tabouret posé.', 'Grille nettoyée.', 'Gouttière séparée.', 'Descente reprise.', 'Puisard supprimé.', 'Fosse condamnée.', 'Tampon changé.', 'Caniveau curé.', 'Garage raccordé.', 'Buanderie raccordée.', 'Boîte créée.', 'Regard créé et raccordé.', 'Regard mis en conformité.', 'Regard EU neuf.', 'Boîte neuve.', 'Nouveau regard EU.', 'Regard curé, RAS.', 'Boîte raccordée au réseau EU.', 'Descente dévoyée.', 'Gouttière débranchée.', 'Fosse déconnectée.', 'Puisard rebouché.', 'Regard conforme depuis les travaux.', 'Boîte conforme désormais.', 'Le reste est refait.', 'Robinet et évacuation changés.', 'Porte et siphon changés.', 'Dalle refaite, réseau repris.', 'Carrelage refait après réparation.', 'Toiture refaite et réseau repris.', 'Murs refaits avec l\'évacuation.', 'Compteur changé et réseau refait.', 'Chaudière changée, tout est bon.', 'Robinet changé, plus de fuite.', 'Robinet changé, ne fuit plus.', 'Meuble changé avec siphon.', 'Mise aux normes avant la vente en 2020.', 'Séparation des réseaux faite.', 'Séparation des réseaux.', 'Déconnectée des EP.', 'Installation conforme.', 'Installation reprise.', 'Séparation EU/EP réalisée en 2022.', 'Installation refaite.', 'Installations conformes.', 'Installation.', 'Déconnexion faite.', 'Déconnexion.'], 'Évier bouché. Salle de bain sur EP. '),
      tous('evier+sdb', ['sur EP, travaux prévus en 2019.', 'sur EP signalé par le propriétaire.', ': siphon fuyard, remplacement en cours.', 'bouchée. Hydrocurage à prévoir.', 'bouchée. Passage caméra à prévoir.', 'bouchée. Faire venir un plombier.', 'bouchée. Faire passer un plombier.', 'bouchée. Prévoir un hydrocurage.', 'bouchée. Prévoir un passage caméra.', 'bouchée. Curage haute pression à prévoir.', 'bouchée. Inspection caméra à prévoir.', 'bouchée et garage conforme.', 'bouchée, garage conforme.', 'bouchée, buanderie sur EU.', 'bouchée. À hydrocurer.', 'bouchée. Hydrocurage nécessaire.', 'sur EP (voir observations).', 'refoule quand il pleut.', ': refoulement par temps de pluie.', ': refoulement en cas de forte pluie.', 'refoule lors de fortes pluies.', 'sur EP, coloration positive.', ': mauvaises odeurs', ': évacuation partiellement bouchée', 'totalement bouchée.', ': EU rejetées en EP', ': refoulement par le siphon', 'sur EP au lieu de EU.', 'sur EP au lieu des EU', 'raccordée aux EP au lieu des eaux usées.', 'sur EP et non EU', 'sur EP et non aux EU.', ': EU rejetées en EP.', 'bouchée plus fissures sur le tuyau.', 'bouchée plus odeurs.', 'bouchée plus fuite au siphon.'], 'Évier bouché. Salle de bain '),
      tous('evier+sdb', ['Contre-visite', 'Aucun travaux réalisé', 'Rejet constaté en présence du propriétaire', 'À revoir lors de la contre-visite', 'Aucuns travaux faits', 'Autres appareils sur EU', 'Tout le reste est sur EU', 'Absence de boîte de branchement', 'Pas de regard', 'Pas de boîte de branchement', 'Racines dans le regard', 'Grille du garage raccordée aux EU', 'Descente avant raccordée aux EU', 'Tout le reste est conforme', 'Autres points conformes', 'Regard et boîte à curer', 'Regard cassé, à remplacer', 'Installation non conforme', 'Séparation des réseaux à prévoir', 'Prévoir séparation des réseaux', 'À déconnecter des EP', 'Voir préconisations', 'Autres équipements conformes', 'Prévoir la déconnexion des EP', 'À déconnecter du pluvial', 'Déconnexion à prévoir', 'Installations non conformes', 'Voir observations', 'Voir recommandations', 'Prévoir la séparation EU/EP', 'Installation NC', 'Séparation EU/EP à faire', 'Séparation des eaux à prévoir', 'Voir remarque'], 'Évier bouché. Salle de bain sur EP. ', '.'),
      tous('evier', [', garage sur EP', ', garage branché sur EP.', ', buanderie raccordée aux EP.'], 'Évier bouché. Salle de bain'),
      tous('evier', ['Évier et salle de bain bouchés. Salle de bain débouchée.', 'Évier et salle de bain bouchés. Salle de bain débouchée ce jour, évier toujours bouché.', 'Rejet EP : évier et salle de bain. Salle de bain raccordée aux EU ce jour.', 'Évier et salle de bain raccordés sur la gouttière. Salle de bain maintenant sur EU.', 'Évier et salle de bain sur EP, salle de bain raccordée depuis aux EU.', 'Évier et salle de bain sur EP (salle de bain raccordée depuis aux EU).', 'Évier et cuisine sur EP. Cuisine raccordée aux EU.', 'Lavabo et cuisine sur EP. Cuisine reprise.', 'Évier et salle de bain non raccordés aux EU. Salle de bain raccordée le jour même.', 'Evier bouché. Salle de bain : évacuation terrasse sur EP', 'Evier bouché. Salle de bain : fuite siphon. Meuble et siphon changés.', 'Evier bouché. Salle de bain : fuite siphon. Robinet et siphon remplacés.', 'Evier bouché. Salle de bain : siphon cassé. Chaudière changée et siphon refait.', 'Evier bouché. Salle de bain sur EP. Dalle ouverte et évacuation refaite.', 'Evier bouché. Salle de bain sur EP. Carrelage déposé, évacuation refaite ce jour.', 'Evier bouché. Salle de bain : fuite. Ballon changé, fuite réparée.', 'Evier bouché. Salle de bain dans puisard. Puisard condamné, eaux envoyées à l\'égout.', 'Evier bouché. Salle de bain dans puisard. Puisard comblé.', 'Evier bouché. Salle de bain sur EP. Regard EU posé, tout est en ordre.', 'Evier bouché. Salle de bain sur EP. Regard créé, eaux séparées.', 'Evier bouché. Salle de bain sur EP. Regard posé, conforme.', 'Evier bouché. Salle de bain : canalisation cassée. Réparation vérifiée à la caméra.', 'Evier bouché. Salle de bain : canalisation cassée. Reprise vue à la caméra.', 'Evier bouché. Salle de bain : siphon cassé. Réparation (voir photo 3).', 'Evier bouché. Salle de bain sur EP. Mise en conformité (voir photos).', 'Evier bouché. Salle de bain sur EP. Séparation faite.', 'Evier bouché. Salle de bain sur EP. Plombier passé.', 'Evier bouché. Salle de bain sur EP. C\'est réglé.', 'Evier bouché. Salle de bain sur EP. Ok maintenant.', 'Evier bouché. Salle de bain sur EP. Facture plombier fournie.', 'Evier bouché. Salle de bain sur EP. Passage caméra ok.', 'Evier bouché. Salle de bain bouchée. Furet passé.', 'Evier bouché. Salle de bain bouchée. Hydrocurage fait.', 'Evier et salle de bain sur EU, buanderie sur EP', 'Evier et salle de bain sur EU, garage sur EP', 'Evier et salle de bain sur EU, grille garage sur EP', 'Evier et salle de bain raccordés aux EU, descente dans puisard', 'Rejet EP évier et SDB vers EU', 'Fuite évier et SDB sur EU', 'Evier et salle de bain sur EP. Salle de bain raccordée aux EU depuis.', 'Evier et SDB sur EP. SDB raccordée aux EU le 12/03.', 'Evier et SDB sur EP. SDB maintenant sur EU.', 'Evier et SDB bouchés. SDB curée.', 'Evier et SDB sur EP. SDB remise en conformité.', 'Evier et SDB sur EP. SDB passée sur EU.', 'Evier et SDB sur EP. SDB : travaux faits.', 'Evier et SDB sur EP. SDB reprise par plombier.', 'Evier et SDB bouchés. SDB débouchée.', 'Evier : siphon cassé. Salle de bain : aucun siphon cassé.', 'Evier bouché. Salle de bain : aucune évacuation bouchée.', 'Evier sur EP. Salle de bain : aucun raccordement non conforme.', 'Evier sur EP. Salle de bain : pas de raccordement à refaire.', 'Evier bouché. Salle de bain : visite difficile', 'Evier bouché. Salle de bain bouchée. Vérifiée après débouchage.', 'Evier bouché. Salle de bain sur EP. Vérifiée après travaux.', 'Evier bouché. Salle de bain sur EP. Contrôle fait après travaux.', 'Evier bouché. Salle de bain sur EP. Fin de travaux constatée.', 'Evier bouché. Salle de bain sur EP. Après travaux : raccordement EU.', 'Evier bouché. Salle de bain sur EP. Non-conformité levée.', 'Evier bouché. Salle de bain sur EP. Non conformité levée le 12/03.', 'Evier bouché. Salle de bain sur EP. Travaux en mars 2024 (voir photos).', 'Evier bouché. Salle de bain sur EP. Raccordement repris, vu à la caméra.', 'Evier bouché. Salle de bain sur EP. Caméra : raccordement EU.', 'Evier bouché. Salle de bain : fuite. Porte et siphon remplacés.', 'Evier bouché. Salle de bain : fuite. VMC et siphon neufs.', 'Evier bouché. Salle de bain bouchée. Toiture et évacuations refaites en 2024.', 'Evier bouché. Salle de bain sur EP. Fosse vidée, tout va à l\'égout.', 'Evier bouché. Salle de bain sur EP. Gouttière séparée des eaux usées.', 'Evier bouché. Salle de bain sur descente EP. Descente EP isolée, EU séparées.', 'Evier bouché. Salle de bain sur EP. Boîte EU créée.', 'Evier bouché. Salle de bain sur EP. Regard EU créé et mis en service.', 'Evier bouché. Salle de bain sur EP. Boîte de branchement posée par la commune, tout y va.', 'Evier bouché. Salle de bain bouchée. Regard curé.', 'Evier bouché. Salle de bain bouchée. Regard débouché.', 'Evier bouché. Salle de bain : siphon fuit. Meuble déposé, siphon changé.', 'Evier bouché. Salle de bain : siphon fuit. Meuble déposé puis siphon changé.', 'Evier bouché. Salle de bain : canalisation cassée. Mur ouvert et canalisation remplacée.', 'Evier bouché. Salle de bain : canalisation cassée. Carrelage et canalisation refaits.', 'Evier bouché. Salle de bain : canalisation cassée. Dalle refaite, canalisation neuve.', 'Evier bouché. Salle de bain : odeurs. Robinet changé, plus d\'odeur.', 'Evier bouché. Salle de bain : odeurs. VMC réparée, odeurs parties.', 'Evier bouché. Salle de bain : odeurs. Fenêtre ouverte, ok.', 'Fuite évier et SDB : pas de problème', 'Fuite évier et salle de bain inaccessible', 'Fuite évier et SDB en travaux', 'Bouchon évier et SDB s\'écoule normalement', 'Rejet EP évier et salle de bain au tout à l\'égout', 'Rejet EP de l\'évier et salle de bain aux EU', 'Siphon cassé évier et SDB sur EU', 'Evier et salle de bain raccordés sur EP. La salle de bain est raccordée aux EU depuis mars.', 'Evier et salle de bain raccordés sur EP. Travaux salle de bain faits.', 'Evier et salle de bain sur EP. Salle de bain : raccordement EU fait en 2024.', 'Evier et salle de bain sur EP. Salle de bain sur EU depuis les travaux.', 'Evier et salle de bain : siphons cassés. Salle de bain : siphon changé.', 'Evier et salle de bain : siphons cassés. Salle de bain : siphon remplacé, reste évier.', 'Evier + SDB sur EP\nSDB : mis sur EU le 05/02\nEvier : reste à faire', 'Evier et cuisine bouchés. Cuisine curée ce jour.', 'Lavabo et cuisine sur EP. Cuisine raccordée depuis aux EU.', 'Evier et salle de bain au tout-à-l\'égout, cour sur EP', 'L\'évier et la salle de bain sont raccordés aux EU mais le garage est sur EP', 'Evier + SDB sur EU et buanderie dans le puisard', 'Evier et SDB sur EU, évacuation buanderie bouchée', 'Evier et SDB sur EU, regard cassé', 'Evier et SDB sur EU, canalisation cassée dans le garage', 'Les eaux de l\'évier et de la salle de bain vont aux EU, celles de la buanderie aux EP', 'Evier bouché. Salle de bain : siphon cassé. Siphon neuf (voir photo 3).', 'Evier bouché. Salle de bain dans le puisard. Puisard déconnecté.', 'Evier bouché. Salle de bain sur gouttière. Gouttière déconnectée ce jour.', 'Evier bouché. Salle de bain sur gouttière. Gouttière dévoyée.', 'Evier bouché. Salle de bain sur EP. Regard EU posé.', 'Evier bouché. Salle de bain sur EP. Regard mis en conformité.', 'Evier bouché. Salle de bain sur EP. Boîte EU posée, OK.', 'Evier bouché. Salle de bain sur EP. Boîte posée et eaux usées dedans.', 'Evier bouché. Salle de bain bouchée. Regard nettoyé, ça s\'écoule.', 'Evier bouché. Salle de bain bouchée. Regard bouché, curé ce jour.', 'Evier bouché. Salle de bain bouchée. Fosse vidangée, ok.', 'Evier bouché. Salle de bain : fuite. Joint changé.', 'Evier bouché. Salle de bain : fuite. Robinet changé, ok.', 'Evier bouché. Salle de bain : fuite. Chauffe-eau et flexible changés.', 'Evier bouché. Salle de bain : fuite. Carrelage refait, plus de fuite.', 'Evier bouché. Salle de bain : fuite. Mur repris, fuite stoppée.', 'Evier bouché. Salle de bain : fuite. Compteur coupé, fuite réparée.', 'Evier bouché. Salle de bain : fuite. Porte cassée et fuite réparée.', 'Evier bouché. Salle de bain sur EP. Dalle cassée pour reprise du tuyau.', 'Evier bouché. Salle de bain sur EP. Façade refaite, descentes séparées.', 'Evier bouché. Salle de bain sur EP. Le reste a été fait.', 'Evier bouché. Salle de bain sur EP. Pas d\'autre rejet, tuyau repris.', 'Evier bouché. Salle de bain sur EP. Garage démoli, évacuation refaite.', 'Evier bouché. Salle de bain sur EP. Descente EP supprimée.', 'Evier bouché. Salle de bain sur descente EP. Descente EP bouchée, tuyau dévié.', 'Evier bouché. Salle de bain sur EP. Vu après réparation.', 'Evier bouché. Salle de bain sur EP. Colorant après travaux : regard EU.', 'Evier bouché. Salle de bain sur EP. Test après travaux OK', 'Evier bouché. Salle de bain sur EP. Contrôle après travaux ce jour : bon.', 'Evier bouché. Salle de bain sur EP. Constat après travaux.', 'Evier bouché. Salle de bain : fuite. Réparation constatée après travaux.', 'Evier bouché. Salle de bain : fuite. Réparation, cf photo 2.', 'Evier bouché. Salle de bain : fuite. Réparation cf photo 2.', 'Evier bouché. Salle de bain : fuite. Remplacement du siphon, voir photo.', 'Evier bouché. Salle de bain : fuite. Remplacement du siphon (cf. photo 2).', 'Evier bouché. Salle de bain bouchée. Débouchage avec passage caméra.', 'Evier bouché. Salle de bain bouchée. Curage et caméra.', 'Evier bouché. Salle de bain bouchée. Curage caméra.', 'Evier bouché. Salle de bain bouchée. Débouchage, caméra.', 'Evier bouché. Salle de bain sur EP. Raccordement EU, caméra.', 'Evier bouché. Salle de bain sur EP. Reprise du raccordement vérifiée à la caméra.', 'Evier bouché. Salle de bain sur EP, réparation vérifiée caméra', 'Evier bouché. Cuisine : aucun siphon bouché.', 'Lavabo bouché. Cuisine : aucune évacuation bouchée ou cassée.', 'Evier bouché. Salle de bain : pas d\'évacuation cassée.', 'Evier bouché. Salle de bain : pas de siphon à changer.', 'Evier bouché. Salle de bain : aucun raccordement sur gouttière.', 'Evier bouché. Salle de bain : aucun raccordement non conforme constaté.', 'Evier bouché. Salle de bain : aucune évacuation non raccordée.', 'Evier bouché. Salle de bain : photo difficile.', 'Evier bouché. Salle de bain : terrasse sur EP', 'Evier bouché. Salle de bain : cour sur EP', 'Evier bouché. Salle de bain : évacuation de la cour sur EP', 'Evier bouché. Salle de bain, garage sur EP', 'Evier bouché. Salle de bain, buanderie sur EP', 'Evier bouché. Salle de bain et garage : garage sur EP', 'Tout sur EP sauf évier et SDB', 'Evier et SDB sur EP. Salle de bain raccordée aux EU depuis.', 'Evier bouché. Salle de bain : canalisation cassée. Dalle ouverte et évacuation refaite.', 'Evier bouché. Salle de bain sur puisard. Puisard déconnecté.', 'Evier bouché. Salle de bain sur puisard. Puisard condamné, eaux envoyées à l\'égout.', 'Evier bouché. Salle de bain : siphon cassé. Remplacement du siphon (cf. photo 2).', 'Evier bouché. Salle de bain : aucun siphon cassé.', 'Evier bouché. Salle de bain : aucun raccordement non conforme.', 'Evier bouché. Salle de bain : pas de raccordement à refaire.', 'Évier fuyard. Cuisine : rejet EP possible.', 'Evier fuit. SDB fuit plus', 'Évier et salle de bain sur EU, garage sur EP', 'Évier et salle de bain sur EU (garage sur EP)', 'Évier et salle de bain raccordés aux EU, descentes sur EP', 'Évier et salle de bain sur EU, terrasse sur EP', 'Évier et salle de bain sur EU, regard EP bouché', 'Évier et salle de bain sur réseau EU, cave sur EP', 'Évier et salle de bain sur EU, cour sur EP', 'Évier et salle de bain sur EP, salle de bain remise aux EU', 'Évier et salle de bain sur EP (SDB reprise depuis)', 'Évier et salle de bain bouchés. SDB débouchée.', 'Rejet EP : évier et salle de bain. Salle de bain reprise.', 'Lavabo bouché. Cuisine sur EP. Regard refait et cuisine raccordée.', 'Lavabo et cuisine sur EP. Cuisine reprise depuis.', 'Lavabo et cuisine sur EU, garage sur EP', 'Lavabo bouché. Cuisine bouchée. Débouchage en urgence.', 'SDB sur EP\nÉvier bouché\nSDB reprise', 'Évier bouché, salle de bain, garage sur EP', 'Évier et SDB sur EU, canalisation cassée dans le garage', 'Évier et salle de bain sur EU, tuyau percé sous la buanderie.', 'Évier et salle de bain raccordés aux EU, fuite dans la cave.']),
      tous('wc+evier', ['Evier bouché. Salle de bain, WC bouché', 'WC bouché. Evier et SDB sur EU, gouttière sur EP', 'Evier et salle de bain sur EU (WC sur EP)', 'Evier et SDB testés. SDB sur EU. WC sur EP.', 'Evier et salle de bain testés. Colorant vu au regard EU. WC sur EP.', 'Evier et salle de bain testés. RAS. WC sur EP.', 'Evier et SDB contrôlés. OK. WC sur EP', 'Evier et SDB contrôlés. Rien à signaler. WC bouché.', 'Evier, salle de bain et WC testés. Salle de bain sur EU. WC sur EP.', 'Evier et SDB : écoulement normal. WC bouché.', 'Evier et SDB sans problème, WC bouché', 'WC bouché. Evier et SDB non concernés.', 'WC bouché. Pas de souci sur évier et SDB.', 'WC bouché, évier et SDB s\'écoulent normalement', 'Evier, WC et SDB sur EU, terrasse sur EP', 'Evier, SDB, WC : EU, descente : EP', 'Evier + SDB EU, gouttière EP, WC EP']),
      tous('evier+sdb', ['Evier bouché. Salle de bain refoule quand il pleut.', 'Evier sur EP. SDB sur EP. A reprendre.', 'Evier sur EP. SDB sur EP. A raccorder aux EU.', 'EVIER SUR EP. SDB SUR EP. A REPRENDRE.', 'Evier bouché. SDB sur EP à refaire par le proprio', 'Evier bouché. SDB vers EP (coloration)', 'Evier bouché. SDB non raccordée au réseau public', 'Evier bouché. SDB sans raccordement EU', 'Evier bouché. Salle de bain : fuite sur évacuation', 'Evier bouché. Salle de bain : fuite au siphon', 'Evier bouché. Salle de bain : fuite sous le siphon', 'Evier bouché. Salle de bain : mauvaises odeurs', 'Evier bouché. Salle de bain : odeurs d\'égout', 'Evier bouché. Salle de bain : évacuation lente', 'Evier bouché. Salle de bain : écoulement très lent', 'Evier bouché. Salle de bain : évacuation partiellement bouchée', 'Evier bouché. Salle de bain : EU rejetées en EP', 'Evier bouché. Salle de bain évacuée dans la descente de gouttière', 'Evier bouché. Les eaux de la salle de bain partent dans le puits perdu', 'Evier bouché. Salle de bain sur EP, travaux à prévoir', 'Evier bouché. Salle de bain sur EP, à déconnecter', 'Evier bouché. Salle de bain sur EP : à déconnecter et raccorder sur EU', 'Evier bouché. Salle de bain sur EP (vu avec le locataire)', 'Evier bouché. Salle de bain : fuite à l\'évacuation', 'Evier bouché. Salle de bain : fuite sur le siphon', 'Evier bouché. Salle de bain : fuite au niveau du siphon', 'Evier bouché. Salle de bain : fuite sur tuyau', 'Evier bouché. Salle de bain : fuite sur canalisation d\'évacuation', 'Evier bouché. Salle de bain : odeur au siphon', 'Evier bouché. Salle de bain : refoulement par le siphon', 'Evier bouché. Salle de bain : fissure sur évacuation', 'Evier bouché. Salle de bain sur EP. A refaire.', 'Evier bouché. Salle de bain sur EP. A mettre en conformité.', 'Evier bouché. Salle de bain sur EP. A raccorder.', 'Evier bouché. Salle de bain sur EP. A raccorder sur EU.', 'Evier bouché. Salle de bain sur EP. A faire avant la vente.', 'Evier bouché. Salle de bain bouchée. A déboucher.', 'Evier bouché. Salle de bain bouchée. A curer.', 'Evier bouché. Salle de bain : fuite. A réparer.', 'Evier bouché. Salle de bain : siphon cassé. A remplacer.', 'Evier bouché. Salle de bain : siphon cassé. A changer', 'Evier bouché\nSalle de bain sur EP\nA reprendre', 'Evier bouché. Salle de bain sur EP. A revoir.', 'Evier bouché. Salle de bain sur EP. A prévoir : raccordement EU.', 'Evier bouché. Salle de bain sur EP : A REPRENDRE', 'Evier bouché. Salle de bain sur EP. Proprio au courant.', 'Evier bouché. Salle de bain sur EP. Fluo vue regard EP.', 'Evier bouché. Salle de bain sur EP. Pas de regard EU.', 'Evier bouché. Salle de bain sur EP au lieu de EU.', 'Evier bouché. Salle de bain sur EP au lieu des EU', 'Evier bouché. Salle de bain sur EP et non EU', 'Evier bouché. SDB x2 sur EP', 'Evier bouché. Salle de bain sur EP. A reprendre.', 'Evier bouché. Salle de bain sur EP. A raccorder aux EU.', 'Évier bouché, salle de bain sur EP, garage conforme', 'Évier bouché - salle de bain sur EP - regard cassé', 'Évier bouché, salle de bain sur EP, regard plein', 'Évier bouché, salle de bain sur EP, gouttière cassée', 'Évier bouché / salle de bain sur EP / garage non visité', 'Évier bouché, salle de bain sur gouttière, regard à curer', 'Evier sur EP. Salle de bain sur EP. A raccorder aux EU.', 'Evier sur EP. Salle de bain sur EP. A reprendre.', 'Evier sur EP. Salle de bain sur EP. A refaire.', 'Evier sur EP. Salle de bain sur EP. A reprendre avant la vente.', 'Évier sur EP. SDB sur EP, à voir avec le propriétaire.', 'Évier bouché. SDB sur EP à refaire par le proprio', 'Évier bouché. SDB vers EP (coloration)']),
      tous('evier+cuisine', ['Lavabo bouché. Cuisine : rejet dans la descente de gouttière']),
      tous('lavelinge+evier', ['Evier et SDB sur EU sauf lave-linge sur EP'])));
    /* 223 (suites, 24 déc. 2026) : relecture d'ensemble de la v1.7.9 ; l'évier et la pièce énumérés, le défaut dit d'un autre, nié ou réparé : « Évier » seule. Après chaque liste, les témoins : la même tournure, le défaut dit des deux */
    const ES = 'Évier et salle de bain ', EP2 = ES + 'sur EP. ';
    /* m240 : textes d'essai de m235 qui changeaient quand on ôtait un mot d'une liste ou une garde, sans qu'aucune vérification ne le voie */
    await table('223 (complément, 16 : mots des listes et gardes que rien ne voyait)', [].concat(
      tous('evier+sdb', ['Évier sur EP. Deuxième salle de bain sur EP.', 'Mauvais raccordement de l\'évier et de la salle de bain au collecteur EU', 'Evier bouché. Salle de bain sur EP. Voir photo.', 'Évier (x2) et SDB (x2) sur EP', 'Évier et salle de bain bouchés. Salle de bain raccordée aux EU.', 'Evier bouché. Salle de bain sur EP. Voir plan.', 'Évier et salle de bain sur EP (salle de bain bouchée).', 'Evier bouché. Salle de bain sur EP. Raccordement possible au regard EU.', 'Évier sur EP. À reprendre. Salle de bain aussi.']),
      tous('evier+sdb', ['Salle de bain sur EP, confirmé par l\'occupant', 'Salle de bain sur EP, déjà constaté', 'Salle de bain : absence d\'évacuation côté cour', 'Salle de bain bouchée, travaux à prévoir courant fin mars', 'Salle de bain bouchée, à réparer dans le mois', 'SDB sur EP. Buanderie sur EU', 'SDB sur EP. Le reste est raccordé aux EU', 'Salle de bain non raccordée au sous-sol', 'Salle de bain sur EP, photo 3', 'Salle de bain sur EP, contrôle avec l\'occupant', 'Salle de bain bouchée, travaux à prévoir début mars', 'Salle de bain bouchée, réparation nécessaire'], 'Évier bouché. ', '.'),
      tous('evier+sdb', ['Travaux à prévoir, plan remis', 'Entreprise prévenue', 'Contrôle caméra à prévoir', 'Travaux à prévoir au plus tôt possible', 'Boîte de branchement non vue', 'Travaux à prévoir, croquis joint', 'Regard pas accessible'], 'Évier bouché. Salle de bain bouchée. ', '.'),
      tous('evier+sdb', ['Voir annexe', 'Locataire présent', 'N\'a pas été réparée', 'Doit être traité', 'Grille du garage raccordée aux EU', 'Tampon EU en béton', 'Gouttière arrière sur EU', 'Regard EU plein de racines', 'Boîte en bon état', 'Regard en limite de propriété', 'Regard à remonter', 'Le reste de l\'installation est conforme', 'Le reste n\'a pas été vu', 'Visite faite avec le locataire', 'Grille de garage sur EU', 'Tampon béton', 'Le reste non contrôlé', 'Le reste est OK', 'Ballon d\'eau chaude sur EP', 'Présence de l\'occupant', 'Travaux rapidement', 'Fosse septique en service', 'Regard sous dalle', 'Reste RAS', 'Toiture en mauvais état'], 'Évier bouché. Salle de bain sur EP. ', '.'),
      tous('evier+sdb', ['Garage conforme', 'Salle de bain à raccorder aux EU', 'La salle de bain peut être raccordée aux EU', 'Prévoir le raccordement de la salle de bain aux EU', 'La salle de bain aurait dû être raccordée aux EU', 'La salle de bain est proche du regard EU', 'Regard refait', 'Salle de bain : reprise à prévoir'], 'Évier et salle de bain sur EP. ', '.'),
      tous('evier+sdb', ['Remise en conformité sous 6 mois', 'Remise en conformité avant la vente', 'Remise en conformité sous un an', 'Raccordement EU possible', 'Contre-visite après travaux réalisés', 'Délai de remise en conformité : 1 an'], 'Évier sur EP. Salle de bain sur EP. ', '.'),
      tous('evier', ['Évier bouché, salle de bain et garage sur EU, descente cassée', 'Cuisine, évier : siphon fuyard']),
      tous('evier', ['Salle de bain a eu une fuite', 'Salle de bain ne refoule plus quand il pleut', 'Salle de bain : a eu des refoulements'], 'Évier bouché. ', '.'),
      tous('evier', ['Remis en conformité', 'Remis en état'], 'Évier et salle de bain sur EP. ', '.')));
    await table('223 (complément, 17 : de même ; limites, « Évier » seule comme en v1.7.8, alors qu\'un lecteur compterait la pièce)', [].concat(
      tous('evier', ['Évier bouché, salle de bain dans puisard, puisard conforme', 'Évier bouché, salle de bain dans regard EP, regard conforme']),
      tous('evier', ['Salle de bain, buanderie raccordée aux EP', 'Salle de bain non raccordée aux EU et aux EP'], 'Évier bouché. ', '.'),
      tous('evier', ['Regard : test refait'], 'Évier bouché. Salle de bain bouchée. ', '.')));
    await table('223 (suites, 1 : « à l\'égout », « à l\'assainissement », « réseau eaux usées » : sur les EU)', [].concat(
      tous('evier', ['raccordés à l\'égout. Buanderie sur EP.', 'raccordés à l\'égout. Garage sur EP.', ': réseau eaux usées. Garage : eaux pluviales.', 'raccordés à l\'assainissement, garage sur EP', 'raccordés à l\'assainissement collectif. Descente cassée.', 'au réseau d\'eaux usées, buanderie sur EP', 'vont à l\'égout, cave sur EP',
        'à l\'égout ; regard cassé', 'sur le réseau eaux usées, gouttière sur EU'], ES),
      tous('evier', ['Évier et cuisine raccordés à l\'égout. Garage sur EP.', 'Buanderie sur EP. L\'évier et la salle de bain sont raccordés à l\'égout.', 'Garage sur EP. Évier et salle de bain : égout.', 'Rejet à l\'égout : évier et salle de bain. Garage sur EP.']),
      tous('wc+evier', ['Évier, salle de bain et WC à l\'égout. Garage sur EP.']),
      tous('evier+sdb', ['non raccordés à l\'égout', 'non raccordés à l\'assainissement collectif', 'à raccorder à l\'égout', 'à raccorder au réseau eaux usées', 'raccordés à l\'égout pluvial', ': réseau eaux pluviales', 'raccordés à l\'égout, siphons cassés', 'raccordés à l\'égout mais bouchés', 'pas raccordés correctement', 'pas à l\'égout. Garage conforme.'], ES)));
    await table('223 (suites, 2 : testés, contrôlés, non visités, et le défaut d\'un local ou d\'un ouvrage)', [].concat(
      tous('evier', ['testés. Buanderie sur EP.', 'non testés (eau coupée). Buanderie sur EP.', 'non visités. Garage sur EP.', 'testés, gouttière sur EU', 'contrôlés. Descente avant bouchée.', 'non accessibles, garage sur EP', 'inaccessibles. Regard cassé.', 'vérifiés ; étage sur EP', 'testés - atelier sur EP', 'testés, boîte de branchement cassée',
        'testés. Véranda sur EP.', 'testés. Chaufferie non raccordée.', 'testés. Pompe de relevage HS.', 'contrôlés (garage sur EP)', 'contrôlés. Dans la cour, grille sur EU.', 'vus, garage fermé, regard bouché', 'non testés, coupure d\'eau. Regard bouché.', 'contrôlés : la descente arrière est cassée', 'testés, mais pas la buanderie, sur EP',
        'testés. Fuite au garage.', 'testés. Fuite au sous-sol.', 'testés. Garage sur EP. À reprendre.', 'testés, rejet EP au garage', 'testés, pas de siphon au garage', 'contrôlés. Fuite sur le regard.', ': vus ; rejet EP du garage.'], ES),
      tous('evier', ['Évier et cuisine contrôlés. Regard cassé.', 'Garage sur EP. Évier et salle de bain testés.', 'Regard cassé, évier et salle de bain contrôlés', 'Buanderie sur EP, évier et salle de bain non visités', 'Contrôle de l\'évier et de la salle de bain. Garage sur EP.',
        'Pas d\'accès à l\'évier et à la salle de bain, regard cassé', 'Fuite au garage. Évier et salle de bain testés.', 'Pas de siphon dans le garage, évier et salle de bain testés']),
      tous('wc+evier', ['Points testés : évier, salle de bain, WC, buanderie. Buanderie sur EP.']),
      tous('evier+sdb', ['non visités', 'testés', 'inaccessibles', 'en travaux', 'testés, sur EP', 'testés. Rejet EP.', 'testés : sur EP. Garage sur EU.', 'testés, le colorant ressort dans le regard EP', 'contrôlés : bouchés', 'contrôlés, évacuation cassée', 'contrôlés, tuyauterie fuyarde', 'non testés, bouchés', 'testés. Bouchés. Garage sur EP.',
        'testés, clapet cassé', 'testés, siphons absents, garage sur EP', 'testés. Rejet dans le regard EP de la cour.', 'contrôlés. Rejet dans la gouttière arrière.', '. Colorant retrouvé dans la descente de la façade.'], ES)));
    await table('223 (suites, 3 : en ordre ou hors de cause, et le défaut d\'un autre dans la même phrase)', [].concat(
      tous('evier', ['sans problème, buanderie sur EP', 'non concernés, garage sur EP', 'sans problème - garage sur EP', 'sans problème, mais regard cassé', 'normaux, boîte de branchement cassée', 'sans anomalie, tampon cassé', 'sans remarque ; grille de la cour bouchée', 'conformes, atelier sur EP', 'RAS, étage sur EP', 'corrects, mais le regard est cassé',
        'fonctionnent normalement, regard cassé', 's\'écoulent bien, regard bouché', 'en règle, reste la cave sur EP', 'valides, descente bouchée', 'non impactés, garage sur EP', 'conformes (garage non raccordé)', 'OK, à revoir : garage sur EP', 'conformes alors que le garage est sur EP', 'conformes tandis que le garage est sur EP',
        'conformes, rejet EP au garage', 'conformes, canalisation cassée', 'conformes, fuite importante', 'RAS, inversion EU/EP à la buanderie', 'corrects, mauvais raccordement du garage', 'siphonnés. Garage sans siphon.'], ES),
      tous('evier', ['Pas d\'anomalie sur l\'évier et la salle de bain, mais le regard est cassé.', 'Aucun défaut sur l\'évier et la salle de bain, garage sur EP', 'RAS pour l\'évier et la salle de bain, buanderie sur EP', 'Évier et cuisine sans problème, regard cassé', 'Garage sur EP, évier et salle de bain sans problème', 'Regard cassé mais évier et salle de bain conformes',
        'Bon écoulement de l\'évier et de la salle de bain, regard bouché', 'Siphons présents sur évier et salle de bain, absent dans le garage']),
      tous('evier+sdb', ['bouchés, garage sans problème', 'sur EP, buanderie conforme', 'sur EP, le reste est conforme', 'non raccordés, garage non concerné', 'non conformes, regard conforme', 'cassés, mais regard en bon état', 'sans siphon, garage RAS', 'avec un problème : bouchés, garage conforme', 'pas en règle, garage en règle', 'pas corrects : sur EP. Garage conforme.',
        'non valides, garage valide', 'bouchés, tout le reste est normal', 'sur EP, RAS ailleurs', 'sur EP, conforme pour le reste', 'sur EP, rien d\'autre à signaler', 'bouchés sinon RAS', 'bouchés. Sinon conforme.', 'conformes mais bouchés', ': bon écoulement, siphons cassés', 'pas équipés de siphons'], ES),
      tous('evier+sdb', ['Non conformes : évier et salle de bain. Conforme : garage.', 'L\'évacuation de l\'évier et de la salle de bain est bouchée, garage OK', 'Défaut de raccordement évier et salle de bain, garage conforme'])));
    await table('223 (suites, 4 : « sur EU », puis le défaut du reste, d\'un étage, d\'un ouvrage)', [].concat(
      tous('evier', ['sur EU, tout le reste sur EP', 'sur EU, étage sur EP', 'sur EU, atelier sur EP', 'sur EU, boîte de branchement cassée', 'sur EU, pas de boîte de branchement', 'sur EU, sous-sol sur EP', 'sur EU, chaufferie sur EP', 'sur EU, véranda sur EP', 'sur EU, lave-mains sur EP', 'sur EU, canalisation cassée dans le garage', 'sur EU, les autres sur EP',
        'sur EU, le reste non raccordé', 'sur EU, studio bouché', 'sur EU - dépendance sur EP', 'sur EU, sauf le garage sur EP', 'sur EU, tampon absent', 'sur EU, seul le garage est sur EP', 'raccordés aux EU, garage non', 'sur EU, garage sur EP', 'sur EU, regard cassé', 'sur EU. Tout le reste sur EP.', 'sur EU, évier du garage sur EP', 'sur EU, fuite au garage', 'sur EU, canalisation cassée', 'sur EU, pas de siphon au garage', 'sur EU, rejet EP de la buanderie'], ES),
      tous('evier', ['Seuls l\'évier et la salle de bain sont sur EU, le reste est sur EP.', 'Étage sur EP, évier et salle de bain sur EU', 'Le reste est sur EP, évier et salle de bain sur EU', 'Évier et cuisine sur EU, l\'étage est sur EP', 'Cave sur EP alors que évier et salle de bain : raccordés aux EU']),
      tous('evier+sdb', ['sur EU, siphons cassés', 'sur EU, clapets absents', 'sur EU, fuite importante', 'sur EU mais bouchés', 'sur EU, bouchés', 'sur EU, évacuations cassées', 'sur EU, odeurs', 'sur EU et sur EP', 'sur EP, le reste sur EU', 'sur EP, étage sur EU', 'sur EP, boîte de branchement conforme'], ES),
      tous('evier+sdb', ['Rejet EP : garage, évier et salle de bain', 'Fuite au garage, à l\'évier et à la salle de bain', 'Garage sur EP, évier sur EP et salle de bain sur EP'])));
    await table('223 (suites, 5 : les deux réparés, dit dans leur phrase même)', [].concat(
      tous('evier', ['mis en conformité. Garage toujours sur EP.', 'mis aux normes. Reste le garage sur EP.', 'aux normes, garage sur EP', 'remis en état. Garage sur EP.', 'remis en état', 'remis en conformité', 'remplacés', 'changés', 'réparés', 'aux normes', ': travaux faits', ': travaux faits. Garage sur EP.', ': mise en conformité faite',
        ': non-conformité levée', ': anomalie levée. Regard cassé.', 'sur EP, travaux faits', 'sur EP : réparé', 'bouchés, débouchés ce jour', 'sur EP (travaux réalisés le 12/03)', 'sur EP (réparé)', 'étaient sur EP : corrigé', 'étaient sur EP, raccordés depuis aux EU', 'raccordés depuis aux EU, garage sur EP', 'sur EP, mise en conformité effectuée',
        'bouchés, siphons remplacés', 'non conformes : c\'est fait', 'sur EP. Contre-visite : sur EU.', 'bouchés. Dégorgement fait.'], ES),
      tous('evier', ['Siphons évier et salle de bain remplacés. Regard cassé.', 'Travaux faits évier et salle de bain. Reste le garage sur EP.', 'Le propriétaire a fait raccorder l\'évier et la salle de bain aux EU', 'Le propriétaire a raccordé l\'évier et la salle de bain aux EU', 'Le plombier a débouché l\'évier et la salle de bain. Garage sur EP.',
        'Travaux terminés pour l\'évier et la salle de bain', 'Reprise de l\'évier et de la salle de bain effectuée', 'Non-conformité levée pour l\'évier et la salle de bain, regard cassé', 'Anciennement sur EP, évier et salle de bain raccordés aux EU']),
      tous('evier+sdb', ['à mettre aux normes', 'à mettre en conformité', 'pas aux normes', 'non réparés', 'pas encore réparés', 'pas encore raccordés', 'jamais raccordés', 'doivent être remplacés', 'sur EP, travaux à faire', 'sur EP, travaux non faits', 'sur EP, mise en conformité à prévoir', 'sur EP, mise en conformité à la charge du propriétaire',
        'réparés en 2020, de nouveau bouchés', 'réparés mais bouchés', 'sur EP, non-conformité non levée', 'toujours sur EP malgré les travaux', 'remis en état mais toujours sur EP', 'hors service', 'non remplacés, bouchés', 'sur EP. Contre-visite : toujours sur EP.', 'bouchés. Le sous-sol est réparé.', 'sur EP. Chaufferie sur EU.'], ES),
      tous('evier+sdb', ['Mise aux normes de l\'évier et de la salle de bain à prévoir', 'Mise en conformité de l\'évier et de la salle de bain à la charge du propriétaire', 'Travaux non faits : évier et salle de bain sur EP', 'Test de l\'évier et de la salle de bain fait : sur EP', 'Mise en conformité de l\'évier et de la salle de bain à la charge du propriétaire. Garage sur EP.'])));
    await table('223 (suites, 6 : les deux mis hors de cause, le défaut nié)', [].concat(
      tous('evier', ['Garage sur EP mais pas l\'évier et la salle de bain', 'Seul le garage est sur EP, pas l\'évier et la salle de bain', 'Garage sur EP, évier et salle de bain non', 'Garage sur EP. Évier et salle de bain : non.', 'Le garage est sur EP, contrairement à l\'évier et à la salle de bain', 'Regard cassé sans conséquence pour l\'évier et la salle de bain',
        'Garage sur EP, pas l\'évier ni la salle de bain', 'Regard bouché, sans effet sur l\'évier et la salle de bain', 'Le défaut ne concerne pas l\'évier et la salle de bain. Garage sur EP.', 'Pas de fuite sur l\'évier et la salle de bain, regard cassé']),
      tous('evier', [': pas de fuite. Regard cassé.', 'non bouchés. Regard cassé.', ': C. Garage : NC.', 'C, garage NC', ': pas de fuite', 'non bouchés', 'pas bouchés', 'ne sont pas bouchés', 'ne sont plus bouchés', 'ne refoulent pas. Regard cassé.', 'sans odeur, garage sur EP', 'ne sont pas concernés par le rejet EP du garage', 'pas sur EP',
        'séparés des EP. Gouttière cassée.', 'ni bouchés ni cassés', 'jamais bouchés'], ES),
      tous('wc+evier', ['Évier et salle de bain : C. WC : NC.', 'WC sur EP, évier et salle de bain non', 'Évier et salle de bain : pas de fuite. WC bouché.', 'Évier et salle de bain non bouchés, WC bouché']),
      tous('evier', ['Évier C, salle de bain C, garage NC', 'Évier et salle de bain : oui. Garage : non raccordé.']),
      tous('evier+sdb', ['non raccordés', 'non siphonnés', 'non étanches', ': NC. Garage : C.', 'doivent être séparés des EP', 'NC, garage C', ': pas de siphon', 'pas raccordés. Garage raccordé.', 'pas étanches', 'ne s\'écoulent pas', 'ne s\'écoulent plus', 'non conformes, pas de fuite', 'sans évacuation', ': fuite'], ES),
      /* m241 (R1) : « WC sur EU ; … », le WC à son bon réseau ne compte plus */
      tous('evier+sdb', ['WC sur EU ; évier et salle de bain : non', 'Garage conforme, évier et salle de bain non', 'Garage sur EP, évier et salle de bain aussi', 'Garage sur EP. Idem évier et salle de bain.', 'Pas de siphon sur l\'évier et la salle de bain', 'Le défaut concerne l\'évier et la salle de bain : bouchés']),
      tous('wc+evier+sdb', ['WC bouché, évier et salle de bain aussi'])));
    await table('223 (suites, 7 : « tout sauf », en d\'autres mots, dans l\'annonce ou entre parenthèses)', [].concat(
      tous('evier', ['Tout est sur EP ', 'Tout est sur EP, ', 'Rejet EP : tout ', 'Tout est bouché '].reduce((t, av) => t.concat(['sauf l\'évier et la salle de bain', 'à l\'exception de l\'évier et de la salle de bain', 'hormis l\'évier et la salle de bain', 'mis à part l\'évier et la salle de bain', 'à part l\'évier et la salle de bain',
        'en dehors de l\'évier et de la salle de bain', 'hors évier et salle de bain', 'excepté l\'évier et la salle de bain'].map(x => av + x)), [])),
      tous('evier', ['Tout le RDC sur EP (sauf évier et salle de bain)', 'Tous les rejets sont sur EP, évier et salle de bain exceptés', 'Tout est sur EP, évier et salle de bain mis à part', 'Hormis l\'évier et la salle de bain, tout est sur EP', 'Sauf évier et salle de bain, tout est sur EP', 'Tous (sauf évier et salle de bain) sont sur EP',
        'Rien n\'est raccordé sauf l\'évier et la salle de bain', 'Tout est sur EP sauf l\'évier et la salle de bain, qui vont aux EU', 'Tout sur EP hors évier et salle de bain', 'Rejet EP : tout sauf évier et salle de bain']),
      tous('evier+sdb', ['Tout est conforme ', 'Tout est sur EU, ', 'Rejet EU : tout ', 'Tout est aux normes '].reduce((t, av) => t.concat(['sauf l\'évier et la salle de bain', 'à l\'exception de l\'évier et de la salle de bain', 'mis à part l\'évier et la salle de bain', 'en dehors de l\'évier et de la salle de bain', 'hors évier et salle de bain'].map(x => av + x)), [])),
      tous('evier+sdb', ['Tout est conforme (sauf évier et salle de bain)', 'Tout est sur EU sauf l\'évier et la salle de bain, qui vont dans le puisard', 'Tout est conforme, évier et salle de bain exceptés', 'Tout est conforme, évier et salle de bain mis à part', 'Hormis l\'évier et la salle de bain, tout est conforme', 'Hors service : évier et salle de bain', 'Hors d\'usage : évier et salle de bain bouchés',
        'Hors sol, évier et salle de bain sur EP', 'Hors gel : évier et salle de bain sur EP', 'Évier et salle de bain hors d\'usage'])));
    await table('223 (suites, 8 : la pièce seule redite en règle, ou l\'évier seul en reste)', [].concat(
      tous('evier', ['La salle de bain a été mise en conformité, reste l\'évier.', 'Salle de bain mise aux normes.', 'Le propriétaire a repris la salle de bain.', 'Travaux faits dans la salle de bain.', 'À ce jour la salle de bain est sur EU.', 'Seul l\'évier reste à reprendre.', 'Contre-visite : la salle de bain est raccordée aux EU.',
        'Le propriétaire a réparé la salle de bain.', 'La salle de bain est aux normes.', 'Le propriétaire a fait raccorder la salle de bain.', 'Salle de bain : fait.', 'Salle de bain : non-conformité levée.', 'Reste l\'évier.', 'Il ne reste que l\'évier.', 'Seul l\'évier est encore sur EP.', 'L\'évier seul reste sur EP.', 'Salle de bain rebranchée.',
        'La salle de bain a été condamnée.', 'Travaux réalisés pour la salle de bain.', 'La salle de bain est depuis raccordée aux EU.', 'Reste seulement l\'évier à reprendre.', 'La salle de bain n\'est plus sur EP.', 'Contre-visite du 12 mars, la salle de bain est conforme.'], EP2),
      tous('evier', ['Évier et salle de bain testés. La salle de bain est raccordée aux EU.']),
      tous('evier', ['Évier et cuisine sur EP. Cuisine mise aux normes.', 'Évier et salle de bain bouchés. Le plombier a débouché la salle de bain.', 'Évier et salle de bain bouchés. Il reste l\'évier.', 'Évier et salle de bain sur EP, salle de bain mise aux normes depuis']),
      tous('evier+sdb', ['Salle de bain : mise en conformité à la charge du propriétaire.', 'La salle de bain doit être mise en conformité.', 'Salle de bain à mettre aux normes.', 'Salle de bain : mise en conformité à prévoir.', 'Salle de bain : travaux à faire.', 'Le propriétaire doit reprendre la salle de bain.', 'La salle de bain n\'a pas été reprise.',
        'La salle de bain n\'est pas aux normes.', 'La deuxième salle de bain est sur EU.', 'Seul l\'évier a été repris.', 'Seul l\'évier est conforme.', 'L\'évier a été repris.', 'Travaux non faits dans la salle de bain.', 'Travaux à faire dans la salle de bain.', 'La salle de bain sera mise aux normes sous 6 mois.', 'Raccordement de la salle de bain aux EU à prévoir.'], EP2),
      tous('evier+sdb', ['Évier et salle de bain bouchés. La salle de bain est raccordée aux EU.'])));
    await table('223 (suites, 9 : le lieu de l\'évier ou du lavabo entre deux virgules ou deux tirets, puis un détail)', [].concat(
      tous('evier', ['Évier bouché, cuisine, siphon à changer', 'Évier bouché - cuisine - siphon cassé', 'Lavabo bouché, salle de bain étage, siphon à changer', 'Lavabo non raccordé, salle de bain RDC, rejet dans la cour', 'Évier bouché, cuisine, à déboucher', 'Évier bouché, cuisine, rejet EP', 'Évier bouché, cuisine, à raccorder aux EU',
        'Lavabo cassé - salle de bain - à remplacer', 'Évier sur EP, cuisine du RDC, à raccorder aux EU', 'Évier bouché, cuisine / siphon à changer']),
      tous('evier+cuisine', ['Évier bouché, cuisine : siphon à changer', 'Évier bouché et cuisine, siphons à changer', 'Évier bouché. Cuisine : siphon cassé.', 'Lavabo bouché, cuisine bouchée', 'Évier et cuisine, siphons à changer']),
      tous('evier+sdb', ['Évier bouché, salle de bain, siphon cassé', 'Lavabo bouché, salle de bain : siphon cassé', 'Lavabo bouché. Salle de bain étage : siphon à changer.'])));
    await table('223 (suites, 10 : « chaudière », « gouttière » ne sont pas des verbes)', [].concat(
      tous('evier', ['Évier et chaudière cuisine sur EP', 'Évier et gouttière cuisine bouchés', 'Évier et chaudière salle de bain sur EP', 'Évier et cafetière cuisine bouchés']),
      tous('evier+cuisine', ['Évier et cuisine à raccorder sur EU'])));
    await table('223 (suites, 11 : un ouvrage reçoit les deux, et le défaut est le sien)', [].concat(
      tous('evier', ['Regard collectant évier et salle de bain sans tampon', 'Regard commun évier et salle de bain bouché', 'Regard recevant l\'évier et la salle de bain cassé', 'Boîte de branchement évier et salle de bain cassée', 'Boîte recevant évier et salle de bain, non étanche', 'Regard cassé collectant évier et salle de bain',
        'Tampon cassé sur le regard de l\'évier et de la salle de bain', 'Racines dans le regard de l\'évier et de la salle de bain', 'Regard évier et salle de bain, garage sur EP', 'Gouttière raccordée sur l\'évacuation de l\'évier et de la salle de bain', 'La gouttière rejoint l\'évacuation de l\'évier et de la salle de bain',
        'Descente EP raccordée sur évier et salle de bain', 'Fosse évier et salle de bain non étanche']),
      tous('evier+sdb', ['Regard commun évier et salle de bain, rejet EP', 'Regard EP recevant évier et salle de bain sans tampon', 'Le regard qui collecte l\'évier et la salle de bain est sur EP', 'Descente EP reçoit évier et salle de bain', 'Descente EP évier et salle de bain', 'Gouttière : reçoit évier et salle de bain', 'Gouttière : raccordement évier et salle de bain', 'Regard évier et salle de bain', 'Regard : évier et salle de bain bouchés',
        'Regard bouché : évier et salle de bain ne s\'évacuent plus', 'Garage évier et salle de bain bouchés', 'Évier et salle de bain raccordés dans un regard cassé', 'Rejet dans le regard de l\'évier et de la salle de bain'])));
    await table('223 (suites, 12 : le doute, et ce qui est dit des deux ailleurs)', [].concat(
      tous('evier', ['Garage sur EP, évier et salle de bain', 'Évier et salle de bain, garage sur EP', 'Évier et salle de bain : à voir. Garage sur EP.', 'Installations : évier et salle de bain. Regard cassé.']),
      tous('evier+sdb', ['Évier et salle de bain', 'Évier et salle de bain à contrôler', 'Évier et salle de bain : à voir', 'Évier et salle de bain. Garage conforme.', 'Évier, salle de bain et garage sur EP', 'Buanderie, évier et salle de bain sur EP', 'Évier et salle de bain, dans le garage, sur EP', 'Dépendance : évier et salle de bain sur EP',
        'Étage : évier et salle de bain sur EP. RDC : conforme.', 'Rejets des deux sur EP : évier et salle de bain. Garage sur EP.', 'Le siphon de l\'évier et celui de la salle de bain sont bouchés'])));
    await table('223 (suites, 13 : les mots des listes, un par un)', [].concat(
      tous('evier', ['Tout est sur EP, contrairement à l\'évier et à la salle de bain', 'Tout est sur EP, pas l\'évier et la salle de bain', 'Tout est sur EP, excepté évier et salle de bain',
        'Les propriétaires ont fait raccorder l\'évier et la salle de bain', 'Les propriétaires ont repris l\'évier et la salle de bain', 'Boîte commune évier et salle de bain cassée', 'Fosse commune évier et salle de bain cassée', 'Grille commune évier et salle de bain cassée',
        'OK : l\'évier et la salle de bain / la boîte de branchement est sur EP.', 'Regard cassé, évier et salle de bain contrôlés. Évier bouché.', 'Défauts au garage : siphon cassé. Évier et salle de bain conformes.', 'Rejets EP : garage. Évier et salle de bain conformes.',
        'Évier bouché. Garage sur EP. Évier et salle de bain testés.', 'Siphon cassé au garage, regard bouché, évier et salle de bain', 'Siphon cassé au garage. Évier et salle de bain.', 'Fuites : garage. Évier et salle de bain.', 'Garage sur EP alors que l\'évier et la salle de bain sont conformes',
        'Regard bouché : évier et salle de bain pas bouchés', 'Regard cassé : évier et salle de bain sans fuite', 'Fuite au regard : évier et salle de bain non cassés', 'Travaux évier et salle de bain : faits', 'Reprise évier et salle de bain : faite', 'Raccordement évier et salle de bain : fait',
        'Raccordement évier et salle de bain : sur EU', 'Raccordement évier et salle de bain : raccordés sur EU', 'Évier et salle de bain, rejet EU confirmé par le colorant', 'Évier et salle de bain, rejet EU confirmé par le colorant ; descente EP bouchée']),
      tous('evier', ['Regard', 'Tabouret'], '', ' commun évier et salle de bain cassé'),
      tous('evier', ['Regard', 'Boîte', 'Tabouret', 'Tampon', 'Fosse', 'Grille'], '', ' de l\'évier et de la salle de bain à remplacer'),
      tous('evier', ['fait reprendre', 'fait réparer', 'fait déboucher', 'fait remplacer', 'fait refaire', 'fait corriger', 'fait changer', 'fait brancher aux EU', 'repris', 'refait', 'remis en état', 'mis aux normes', 'réparé', 'remplacé', 'changé', 'corrigé', 'régularisé', 'déjà repris', 'bien raccordé', 'débouché'], 'Le propriétaire a ', ' l\'évier et la salle de bain'),
      tous('evier', ['sans effet sur', 'sans incidence sur', 'sans impact sur', 'sans conséquence pour', 'sans conséquences pour', 'sans incidence pour'], 'Regard cassé, ', ' l\'évier et la salle de bain'),
      tous('evier', ['Salle de bain mise en conformité', 'Salle de bain mise en état', 'Salle de bain remise en état', 'Salle de bain reraccordée', 'Salle de bain reconnectée', 'Salle de bain condamnée', 'Salle de bain démolie', 'Salle de bain retirée', 'Salle de bain enlevée', 'Salle de bain déposée', 'Salle de bain : reprise',
        'Salle de bain : faite', 'Salle de bain aux normes', 'Salle de bain est reprise', 'Salle de bain a été reprise', 'Salle de bain est faite', 'Salle de bain a été faite', 'Salle de bain déjà reprise', 'Salle de bain bien reprise', 'Seulement l\'évier à reprendre', 'Uniquement l\'évier à reprendre', 'Juste l\'évier à reprendre',
        'Restent l\'évier et le garage', 'Il n\'y a plus que l\'évier', 'L\'évier seul est sur EP', 'L\'évier uniquement est sur EP', 'L\'évier est encore sur EP', 'L\'évier est toujours sur EP', 'L\'évier lui reste sur EP', 'L\'évier reste à reprendre', 'Il ne reste plus que l\'évier à reprendre',
        'Il ne reste à reprendre que l\'évier', 'Tout est réparé', 'La salle de bain est désormais sur EU', 'Travaux salle de bain : faits', 'Garage : salle de bain reprise', 'Garage et salle de bain repris', 'Salle de bain réparée', 'Il ne reste que l\'évier à faire'], EP2, '.'),
      tous('evier', ['sans souci', 'sans problème', 'sans défaut', 'sans anomalie', 'sans remarque', 'sans réserve', 'sans observation', 'sans difficulté', 'aucun problème', 'pas de problème', 'pas d\'anomalie', 'aucune remarque', 'pas de souci', 'sans soucis', 'pas de défaut', 'aucun défaut', 'aucune réserve', 'pas d\'observation',
        'non concernés', 'pas concernés', 'non touchés', 'non affectés', 'non impactés', 'sans impact', 'pas d\'impact', 'aucun impact', 'normaux', 'normal', 'état normal', 'écoulement normal', 'fonctionnement normal', 'fonctionnent normalement', 'siphons présents', 'siphons en place', 'siphonnés', 'équipés de siphons', 'conformes',
        'conforme', 'RAS', 'R.A.S.', 'OK', 'valides', 'en règle', 'en ordre', 'corrects', 'écoulement correct', 'bons', 'bon écoulement', 'en bon état', 'rien à signaler', 'corrigés', 'régularisés', 'débouchés', 'supprimés', 'repris', 'refaits', 'raccordés', 'curés', 'nettoyés', 'déconnectés des EP', 'résolus', 'réglés',
        'débranchés du réseau EP', 'retirés du réseau EP', 'séparés des eaux pluviales', 'ne fuient pas', 'ne fuient plus', 'ne refoulent jamais', 'pas touchés par la fuite', 'non impactés par le rejet EP', 'non affectés par la fuite', 'sur EU, gouttière sur EU', 'sur EU, descente sur EU', 'sur EU, grille sur EU',
        'sur EU, eaux pluviales sur EU', 'sur EU, EP sur EU', 'sur EU, gouttière à l\'égout', 'bouchés. Réparation de la fuite faite.', 'bouchés. Fuite réparée.', 'contrôlés. Regard cassé. Évier : fuite sous le siphon.', 'testés alors que le garage est sur EP', 'sur EP, raccordés maintenant aux EU', 'sur EP, puis raccordés aux EU',
        'RDC sur EP. RDC : réparé.', 'RDC sur EP. Réparés.', 'sur EP (salle de bain reprise)', 'sur EP, salle de bain reprise ce jour', 'contrôlés à la fluorescéine, RAS. Buanderie en EP.', 'contrôlés, colorant retrouvé dans la boîte EU', 'contrôlés, colorant retrouvé dans la boîte EU. Garage vers EP.',
        'contrôlés. La gouttière avant est cassée.', 'contrôlés. Le propriétaire signale des odeurs au garage.', 'contrôlés. Le locataire du garage se plaint d\'odeurs.', 'raccordés dans la chute EU', 'rejoignent le regard EU', 'rejoignent le regard EU. Lavoir en EP.'], ES),
      tous('evier', ['non visités', 'non contrôlés', 'non vus', 'non testés', 'non vérifiés', 'inaccessibles', 'en travaux', 'pas visités', 'visités', 'contrôlés'], ES, ', garage sur EP'),
      tous('evier', ['oui', 'C', 'travaux terminés', 'travaux effectués', 'travaux exécutés', 'travaux achevés', 'réparation faite', 'reprise faite', 'débouchage fait', 'dégorgement fait', 'curage fait', 'nettoyage fait', 'remplacement fait', 'changement fait', 'réfection faite', 'suppression faite', 'séparation faite', 'déconnexion faite',
        'raccordement fait', 'branchement fait', 'mise aux normes faite', 'mises aux normes faites', 'travaux réalisés', 'c\'est fait', 'bien faits', 'anomalie corrigée', 'défaut supprimé', 'problème réglé', 'problème résolu', 'réserve levée', 'réserves levées', 'défaut réparé', 'anomalie traitée', 'non-conformité régularisée',
        'anomalie bien levée', 'anomalie déjà levée', 'l\'anomalie a été levée', 'le défaut est corrigé', 'aucune fuite', 'sans fuite', 'jamais de fuite', 'plus de fuite', 'pas de trace de fuite', 'aucune trace de fuite', 'plus d\'odeur', 'pas d\'odeur', 'rien de bouché', 'pas de problème de fuite', 'pas une fuite',
        'repris, siphon absent sur la boîte de branchement', 'écoulement normal', 'écoulement normal, descente EP bouchée', 'pas d\'odeur, regard cassé', 'siphons présents, buanderie sans siphon'], ES + ': '),
      tous('evier', ['descente sur EU', 'grille sur EU', 'caniveau sur EU', 'puisard sur EU', 'siphon de sol sur EU', 'siphon de cour sur EU', 'eaux pluviales sur EU', 'eaux de pluie dans le réseau EU', 'EP sur EU', 'raccordement de la gouttière sur EU', 'présence d\'eaux pluviales dans les EU', 'évacuation de la gouttière sur EU',
        'la descente avant sur EU', 'deux gouttières sur EU', 'mais gouttière sur EU', 'regard EP bouché', 'puis garage sur EP'], ES + 'testés, '),
      tous('evier', ['Débouchage du regard nécessaire', 'Curage du réseau à prévoir', 'Raccordement du garage aux EU à prévoir', 'Mise en conformité du garage à prévoir', 'Garage à raccorder aux EU', 'Siphon de sol bouché', 'Il y a eu une fuite au garage', 'Garage sur EP. Évier bouché',
        'Le propriétaire doit raccorder la buanderie', 'Cave à relier aux EU', 'Déboucher le regard', 'Prévoir la mise en conformité du garage', 'Réseau EP bouché', 'Le regard des eaux pluviales est cassé', 'Reste le garage sur EP', 'Couloir : fuite'], ES + 'testés. ', '.'),
      tous('evier+sdb', ['Siphon absent sur évier et salle de bain / regard non bouché.', 'Non raccordés : évier et salle de bain / garage raccordé aux EU', 'Fuites : garage, évier et salle de bain', 'Bouchés : garage, évier et salle de bain', 'Sur EP au garage : évier et salle de bain',
        'Garage conforme alors que l\'évier et la salle de bain sont sur EP', 'Regard conforme tandis que l\'évier et la salle de bain sont bouchés', 'Rejet EP : évier et salle de bain, désormais bouchés', 'Évier et salle de bain, rejet EP confirmé par le colorant']),
      tous('evier+sdb', ['Gouttière', 'Descente', 'Puisard', 'Puits', 'Caniveau', 'Regard EP', 'Regard eaux pluviales', 'Regard pluvial'], '', ' : arrivée évier et salle de bain'),
      tous('evier+sdb', ['également', 'pareil', 'idem', 'de même'], 'Garage sur EP, évier et salle de bain '),
      tous('evier+sdb', ['Même problème pour', 'Même chose pour', 'Même défaut pour', 'Même anomalie pour', 'Même constat pour', 'De même pour', 'Pareil pour', 'Idem pour', 'Le problème concerne aussi', 'Cela touche', 'Cela impacte'], 'Garage sur EP. ', ' l\'évier et la salle de bain.'),
      tous('evier+sdb', ['Garage : réparé', 'Étage : regard repris', 'Raccordement aux EU non fait', 'À remettre sur EU', 'La salle de bain mais bouchée', 'Travaux salle de bain : non faits', 'Travaux salle de bain', 'Autre salle de bain conforme', 'Deuxième salle de bain : reprise', 'Salle de bain sera reprise', 'Salle de bain peut être reprise',
        'Seuls l\'évier et la salle de bain sont à reprendre', 'Seul l\'évier a été réparé'], EP2, '.'),
      tous('evier+sdb', ['non contrôlés', 'non vus', 'non testés', 'non accessibles', 'non vérifiés', 'pas visités', 'visités', 'contrôlés', 'non visités, bouchés', 'non contrôlés, bouchés', 'non vus, bouchés', 'non accessibles, bouchés', 'non vérifiés, bouchés', 'inaccessibles, bouchés', 'en travaux, bouchés', 'pas visités, bouchés',
        'visités, bouchés', 'contrôlés, bouchés', 'à brancher sur les EU', 'bouchés, garage conforme, regard cassé', 'bouchés. Tout le garage est conforme.', 'bouchés, désormais sur EU', 'RDC sur EP. Étage : conforme.', 'bouchés. La salle de bain est sur EU.', 'sur EP (garage repris)',
        'contrôlés à la fluorescéine, coloration dans le regard EP.', 'contrôlés, coloration vue en EP', 'contrôlés, colorant retrouvé au caniveau', 'contrôlés. Le propriétaire signale des odeurs.', 'contrôlés. Odeurs signalées par le propriétaire.', 'en contre-pente', 'raccordés dans la descente de gouttière',
        'raccordés dans la descente de gouttière, à raccorder aux EU', 'rejoignent le regard EP', 'partent au caniveau', 'partent à la rue', 's\'évacuent au jardin', 'se déversent dans la cour', 'se jettent dans le puits'], ES),
      tous('evier+sdb', ['écoulement lent', 'écoulement difficile, descente EP bouchée', 'odeurs d\'égout', 'siphons absents, buanderie conforme', 'absence de siphon', 'absence de siphons, présence de racines', 'clapet anti-retour absent', 'manque ventilation', 'ventilation primaire absente'], ES + ': '),
      tous('evier+sdb', ['vasques bouchées', 'joints cassés', 'coudes bouchés', 'bouchons manquants', 'clapets absents', 'évents bouchés', 'bacs cassés', 'tuyauterie fuyarde', 'plomberie cassée', 'sanitaires bouchés', 'appareils bouchés', 'équipements bouchés', 'installations bouchées', 'plusieurs fuites', 'nombreuses fuites', 'petite fuite',
        'grosse fuite', 'légère fuite', 'forte odeur', 'fuite importante', 'anciens siphons bouchés', 'vieux siphons cassés', 'vieille évacuation bouchée', 'évacuation enterrée cassée', 'évacuation encastrée bouchée', 'évacuation apparente cassée', 'nouveaux siphons cassés', 'siphons neufs cassés', 'siphons récents cassés',
        'évacuation commune bouchée', 'évacuation PVC cassée', 'évacuation en plomb percée', 'évacuation en fonte percée', 'évacuation en cuivre percée', 'traces de fuite', 'présence de fuites', 'problème de siphon', 'défaut d\'écoulement', 'le propriétaire signale une fuite', 'le vendeur signale des odeurs',
        'l\'occupant signale des odeurs', 'le locataire signale des fuites', 'le plombier signale une fuite', 'l\'entreprise signale une fuite', 'le syndic signale une fuite', 'fuites visibles', 'fuite vue ce jour', 'siphons absents', 'les deux bouchés', 'tous deux bouchés', 'tous les siphons cassés', 'chacun bouché',
        'ils sont bouchés', 'ces siphons sont cassés', 'leurs siphons sont cassés', 'l\'ensemble est bouché', 'donc bouchés', 'car bouchés', 'qui sont bouchés', 'dont les siphons sont cassés', 'toujours bouchés', 'encore bouchés', 'déjà bouchés', 'très bouchés', 'trop bouchés', 'un peu bouchés', 'parfois bouchés', 'souvent bouchés',
        'restent bouchés', 'actuellement bouchés', 'désordres : siphons cassés', 'anomalies : siphons cassés', 'bouchés depuis 2 ans'], ES + 'testés, '),
      tous('evier+sdb', ['Rejet direct dans l\'EP', 'Rejet constaté dans l\'EP', 'Contrôle positif en EP', 'Test positif en EP', 'Essai positif en EP', 'Vérification : rejet EP', 'Observation : rejet EP', 'Rejet signalé en EP', 'Rejet noté en EP', 'Rejet relevé en EP', 'Rejet détecté en EP', 'Colorant retrouvé en EP', 'Rejet confirmé en EP',
        'Coloration positive en EP', 'Fluo vue en EP', 'Le colorant ressort en EP', 'Le colorant sort en EP', 'Le colorant arrive en EP', 'Le colorant apparaît en EP', 'L\'eau part dans la gouttière', 'L\'eau tombe dans la gouttière', 'L\'eau passe dans la gouttière', 'L\'eau coule dans la gouttière',
        'Les eaux savonneuses vont dans la gouttière', 'Les eaux ménagères vont en EP', 'Le tout va en EP', 'Tout va en EP', 'Les deux vont en EP', 'Raccordés en EP', 'Branchés en EP', 'Rebranchés en EP', 'Reliés en EP', 'Connectés en EP', 'Évacués en EP', 'Déversés en EP', 'Écoulement en EP', 'Remis en EP', 'Mis en EP',
        'Photo 3 : rejet EP', 'Voir photo : rejet EP', 'Ce jour : rejet EP', 'Après test : rejet EP', 'Selon le test : rejet EP', 'Selon le propriétaire : rejet EP', 'Rejet EP depuis 2020', 'Rejet EP lors du test', 'Contre-visite : rejet EP', 'Selon la facture, rejet EP', 'Selon l\'attestation, rejet EP',
        'Rejet vers l\'EP avec odeurs', 'Bouchés depuis 3 mois', 'Bouchés depuis longtemps', 'Bouchés en mars', 'Fuite le 12 septembre', 'Rejet EP constaté le 12 mars 2026', 'Travaux à prévoir : bouchés', 'Réparation à prévoir : siphons cassés', 'Réparation à prévoir, siphons cassés', 'Remplacement des siphons à prévoir',
        'Débouchage à prévoir', 'Débouchage nécessaire', 'Curage à prévoir', 'Raccordement aux EU à prévoir', 'Mise en conformité à prévoir', 'Séparation EU/EP à prévoir', 'À raccorder aux EU', 'Siphons à remplacer', 'Pas de gouttière', 'Aucune descente EP', 'Curage impossible', 'Accès difficile', 'Accès au regard impossible',
        'Il y a eu un débordement en mars', 'Garage sur EP. Salle de bain bouchée', 'À relier aux EU', 'Travaux à réaliser avant la vente', 'Supprimer le rejet EP', 'Déboucher les évacuations', 'Rejet constaté dans la gouttière du garage', 'Ils vont dans le regard EP du garage', 'Salle de bain à l\'étage, siphon cassé',
        'À reprendre. Garage sur EP', 'À raccorder. Garage sur EP', 'Regard EP : coloration', 'Regard EP positif', 'Restent des fuites'], ES + 'testés. ', '.'),
      tous('wc+evier', ['Évier et salle de bain. WC : bouché.', 'WC sur EP, sauf l\'évier et la salle de bain', 'WC bouché, mais pas l\'évier et la salle de bain']),
      tous('wc+evier', ['raccordés dans la chute EU, WC sur fosse'], ES),
      tous('wc+evier', ['contrôlés, WC'], ES, ', garage sur EP'),
      tous('wc+evier', ['WC : bouché'], ES + 'testés, '),
      tous('siphon+evier', ['Siphon du garage à remplacer'], ES + 'testés. ', '.'), tous('siphon+wc+evier', ['WC bouché, siphon du garage cassé'], ES + 'testés, '),
      tous('wc+evier', ['Garage sur EP. WC et évier sur EP'], ES + 'testés. ', '.'),
      tous('wc+evier+sdb', ['Évier et salle de bain, WC : bouchés']),
      tous('wc+evier+sdb', ['Garage sur EP. WC et salle de bain sur EP'], ES + 'testés. ', '.'),
      tous('wc+lavelinge+evier', ['WC et lave-linge sur EP, sauf évier et salle de bain', 'Garage, WC et lave-linge sur EP, évier et salle de bain exceptés'])));
    /* 223 (suites, 14 à 22) : les défauts restants que la vérification du 24 déc. 2026 a prouvés */
    const ESV = ES.trim() + ', ', EST = ES + 'testés. ', ESP = ES + 'sur EP, ';
    await table('223 (suites, 14 : un ouvrage d\'eaux pluviales, nommé ailleurs qu\'en tête, est sur les EU)', [].concat(
      tous('evier', ['Par contre la gouttière est raccordée aux EU', 'En revanche, la gouttière est raccordée aux EU', 'Seule la gouttière est sur EU', 'Toutes les gouttières sont raccordées aux EU', 'Les eaux de toiture vont aux EU', 'Avaloir raccordé aux EU', 'Avaloir : EU', 'Par contre la cour est sur EU', 'Il reste la gouttière sur EU',
        'Présence de réseau EP sur EU', 'Rejet des EP dans les EU', 'Rejet du regard EU et de la gouttière sur EU'], EST, '.'),
      tous('evier', ['de la gouttière dans les EU', 'de la descente EP avant sur le réseau EU', 'du chéneau sur EU', 'du toit vers l\'égout', 'du drain aux eaux usées', 'de la rampe au réseau EU', 'de la surverse en assainissement', 'de la DEP avant à l\'égout', 'des pluviales sur EU', 'de la descente avant sur EU',
        'de la grille sur EU', 'du caniveau sur EU', 'du puisard sur EU', 'des eaux de pluie sur EU', 'de l\'évacuation de la terrasse sur EU', 'du siphon de la cour sur EU', 'du siphon du balcon sur EU', 'des eaux de ruissellement sur EU', 'du siphon de sol sur EU'], EST + 'Rejet ', '.'),
      tous('evier', ['Par contre la gouttière est raccordée sur l\'évacuation de l\'évier et de la salle de bain.', ES + 'testés, seule la cour est sur EU.']),
      tous('evier+sdb', ['rejet de la descente EP avant sur le réseau EU', 'passage du réseau EP arrière dans le regard EU'], ESP, '.'),
      tous('evier+sdb', ['rejet EP à raccorder sur EU', 'rejet EP à mettre sur EU', 'EP au lieu de EU', 'EP à la place des EU'], ESV, '.'),
      tous('evier+sdb', ['Rejet de la descente EU sur le réseau EU', 'Rejet des eaux de la cuisine d\'été sur EU'], EST, '.')));
    await table('223 (suites, 15 : le défaut dit de l\'évier seul, puis les deux)', [].concat(
      tous('evier', ['Évier sur EP. ' + ES + 'testés au colorant.', 'Évier bouché. ' + EST, 'Siphon absent sur l\'évier. ' + EST]),
      tous('evier+sdb', ['SDB comme évier', ES + 'idem', ES + 'aussi', ES + 'sur EP', ES.trim(), 'Salle de bain sur EP. ' + ES + 'testés'], 'Évier bouché. ', '.')));
    await table('223 (suites, 16 : le défaut d\'un autre, dans les mots des anomalies types)', [].concat(
      tous('evier', ['Absence de regard de visite EU en limite de propriété', 'Absence de regard EP', 'Absence de tampon sur le regard EP', 'Absence de cunette sur le regard EU = rétention', 'Manque de boîte', 'Regard sans cunette', 'Regard EP absent', 'Boîte de branchement non accessible', 'Tampon manquant', 'Grille non visitable',
        'Descente EP arrière non visitable', 'Regard EU au pied de la maison non réglementaire', 'Fosse septique en service', 'Rejet du drainage sur le regard EU', 'Rejet de la purge (chaudière) vers le milieu naturel', 'Rejet de la grille en ruissellement', 'Arrivée d\'une canalisation non localisée', 'Fissuration de la canalisation',
        'Cave avec humidité', 'Regard EU avec rétention', 'Racines dans le regard', 'Regard à ciel ouvert', 'Pompe de relevage hors service', 'Pompe en panne', 'Regard à curer', 'Tampon descellé', 'Grille encombrée', 'Tampon affaissé', 'Regard effondré', 'Tampon corrodé', 'Regard entartré', 'Regard désaxé',
        'Tampon écrasé', 'Regard rompu', 'Regard envahi', 'Tampon rouillé', 'Canalisation de la cour affaissée'], EST, '.'),
      tous('evier', ['tampon affaissé', 'fissuration de la canalisation', 'canalisation de la cour effondrée', 'siphon de cour rouillé', 'siphon de cour hors service'], ES + 'testés, ', '.'),
      tous('wc+evier', ['WC hors service', 'WC corrodés'], EST, '.'), tous('wc+evier+sdb', ['WC refaits en 2020'], EST, '.'),
      /* l'état de leurs évacuations, une partie de l'installation ou une remarque : personne d'autre n'est en défaut */
      tous('evier+sdb', ['évacuations corrodées', 'les canalisations entartrées', 'leurs siphons rouillés', 'évacuation envahie de racines', 'évacuations écrasées dans le garage', 'siphons hors service'], ES + 'testés, ', '.'),
      tous('evier+sdb', ['Locataire absent', 'Cave non accessible', 'Hors service depuis 2020', 'Vus en partie'], EST, '.'), tous('evier+sdb', ['absence de regard EP'], ESP, '.')));
    await table('223 (suites, 17 : les EU nommées, sans qu\'ils y soient)', [].concat(
      tous('evier+sdb', ['au lieu du réseau EU', 'au lieu de l\'égout', 'au lieu du tout-à-l\'égout', 'au lieu d\'être sur EU', 'au lieu d\'être raccordés aux EU', 'au lieu d\'aller aux EU', 'au lieu du réseau d\'eaux usées', 'au lieu du réseau d\'assainissement', 'à la place du réseau EU', 'plutôt que sur les EU', 'plutôt qu\'aux EU', 'malgré un réseau EU dans la rue',
        'alors qu\'il y a un réseau EU', 'malgré la mise en conformité de 2020'], ES + 'sur EP ', '.'),
      tous('evier+sdb', ['branchement EU existant', 'branchement EU en attente', 'colonne EU à proximité', 'raccordables aux EU'], ESP, '.'), tous('evier+sdb', ['Raccordables aux EU', 'Il y a un réseau EU'], EP2, '.'),
      tous('evier+sdb', ['malgré un réseau EU dans la rue', 'au lieu du réseau EU', 'alors qu\'il y a un réseau EU'], 'Rejet EP de l\'évier et de la salle de bain ', '.'), tous('evier+sdb', ['réseau d\'eaux usées dans la rue', 'raccordement à l\'égout à faire'], 'Rejet EP de l\'évier et de la salle de bain, ', '.'),
      tous('evier+sdb', ['Évier bouché. Salle de bain raccordée sur EP au lieu du réseau EU.', ES + ': raccordement à l\'égout à faire.']),
      tous('evier', ['repris sur EU il y a deux ans', 'raccordés aux EU depuis', 'le réseau EU a été raccordé, travaux faits'], ESP, '.')));
    await table('223 (suites, 18 : la pièce redite avec son défaut, après « : » ou « seule »)', [].concat(
      tous('evier+sdb', ['testés : salle de bain sur EP', 'testés au colorant : la salle de bain est raccordée sur EP', 'contrôlés : siphon absent en salle de bain', 'vérifiés : salle de bain bouchée', 'testés : seule la salle de bain est sur EP', 'testés, seule la salle de bain est sur EP', 'testés. Seule la salle de bain est sur EP'], ES, '.'),
      tous('evier+cuisine', ['Évier et cuisine testés : cuisine sur EP.']), tous('wc+evier', ['testés : WC de la salle de bain sur EP'], ES, '.'), tous('evier', ['testés : garage sous la salle de bain sur EP', 'testés : fenêtre de la salle de bain cassée'], ES, '.')));
    await table('223 (suites, 19 : la pièce « avec » une autre installation ou un local)', [].concat(
      tous('wc+evier+sdb', ['sur EP', 'non raccordés', 'bouchés'], ES + 'avec WC ', '.'), tous('wc+evier+sdb', ['L\'évier et la salle de bain avec WC sont raccordés aux eaux pluviales.', 'Évier bouché et salle de bain avec WC sur EP.']), tous('lavelinge+evier+sdb', ['avec lave-linge sur EP'], ES, '.'),
      tous('evier+sdb', ['avec buanderie', 'avec une buanderie', 'avec garage', 'avec cave', 'avec cellier', 'avec dépendance', 'avec atelier', 'avec véranda', 'avec studio'], ES, ' sur EP.'),
      tous('evier', ['Salle de bain avec lavabo bouché.', 'Raccorder l\'évier avec la salle de bain.'])));
    await table('223 (suites, 20 : « tout sauf » eux, dit en tête ou après un point, « rien » sauf eux)', [].concat(
      tous('evier', ['tout est sur EP', 'tout est non conforme'], 'Mis à part l\'évier et la salle de bain, ', '.'), tous('evier+sdb', ['tout est conforme', 'RAS'], 'Mis à part l\'évier et la salle de bain, ', '.'),
      tous('evier', ['Mis à part l\'évier et la cuisine, tout est sur EP.', 'Tout est sur EP. Sauf l\'évier et la salle de bain.', 'Garage testé. Tout est sur EP. Sauf l\'évier et la salle de bain.']), tous('evier+cuisine', ['Mis à part l\'évier et la cuisine, tout est conforme.']), tous('evier+sdb', ['Tout est conforme. Sauf l\'évier et la salle de bain.']),
      tous('evier', ['Rien n\'est sur EU', 'Rien ne va à l\'égout', 'Rien sur EU', 'Rien dans les EU', 'Rien vers les EU', 'Rien aux EU', 'Rien raccordé aux EU', 'Rien branché aux EU', 'Rien relié aux EU', 'Aucun appareil n\'est sur EU', 'Aucune sur EU'], '', ' sauf l\'évier et la salle de bain.'),
      tous('evier+sdb', ['Rien n\'est sur EP', 'Rien à signaler', 'Aucun problème sur les EU'], '', ' sauf l\'évier et la salle de bain.'),
      tous('evier', ['Rien n\'est bouché sur', 'Rien ne refoule dans', 'Aucun appareil ne refoule dans'], '', ' l\'évier et la salle de bain.'), tous('evier+sdb', ['Rien n\'est raccordé sur l\'évier et la salle de bain.'])));
    await table('223 (suites, 21 : travaux et contre-visite, « bac à laver », un lieu avant le défaut)', [].concat(
      tous('evier', ['Le propriétaire a fait les travaux', 'Les occupants ont bien réalisé la mise en conformité', 'Contre-visite OK', 'Contre-visite du 12 03 : bonne', 'La contre-visite est satisfaisante', 'Contre-visite favorable', 'Contre-visite RAS'], EP2, '.'),
      tous('evier+sdb', ['Le propriétaire a fait les travaux du garage', 'Contre-visite le 12 mars', 'Siphons installés', 'Le propriétaire fait les travaux en mars'], EP2, '.'),
      tous('evier', ['Siphons posés le 12/12', 'Siphons neufs installés', 'Les siphons ont été mis en place'], 'Siphons absents sur l\'évier et la salle de bain. ', '.'), tous('evier', ['Siphons absents sur l\'évier et la salle de bain, siphons posés depuis.']),
      tous('evier+sdb', ['Siphons à poser', 'Siphons non posés'], 'Siphons absents sur l\'évier et la salle de bain. ', '.'),
      tous('evier', [EST + 'Bac à laver sur EP.', ES + 'conformes mais bac à laver sur EP.', ESV + 'garage sur EP.']),
      tous('evier', ['Le problème ne vient pas de l\'évier et de la salle de bain mais du regard, bouché.', 'Réserves levées sur évier et salle de bain, maintenues sur le garage (EP).']),
      tous('evier+sdb', ['via le garage, sur EP', 'du gîte, raccordés sur EP', 'par la façade, bouchés', 'vers le milieu naturel', 'en partie bouchés', 'une partie sur EP'], ESV, '.'),
      tous('evier', ['Lavoir, sur EP, évier et salle de bain testés.', ES.trim() + '. Lavoir extérieur, sur EP.', 'Testé l\'évier et la salle de bain, lavoir, sur EP.', EST + 'Absence d\'évent sur la partie arrière.']), tous('evier+sdb', ['EP : évier et salle de bain, chaudière, conforme.'])));
    await table('223 (suites, 22 : un lieu ou un ouvrage, puis son défaut entre parenthèses ou après une ponctuation)', [].concat(
      tous('evier', ['garage (sur EP)', 'ainsi que le garage (rejet EP)', 'gouttière (sur EU)', 'gouttière (côté rue) sur EU', 'véranda (EP) raccordée aux EU'], ES + 'testés, ', '.'),
      tous('evier', ['Garage (siphon cassé)', 'Garage, sur EP', 'Buanderie, siphon cassé', 'La cave - rejet EP', 'Garage. Rejet EP', 'RDC, siphon cassé', 'Appartement 2, sur EP', 'Sous-sol (siphon cassé)'], EST, '.'),
      tous('evier', ['Garage (sur EP)', 'Garage, sur EP', 'RDC, siphon cassé'], '', '. ' + EST.trim()), tous('evier', [ES + 'sur EU. Cave, rejet EP.']),
      tous('evier+sdb', ['garage (sur EU)', 'gouttière (sur EP)'], ES + 'testés, ', '.'), tous('evier+sdb', ['côté garage (sur EP)', 'garage, sur EP'], ESV, '.'),
      tous('evier+sdb', ['Garage, RDC', 'Garage (sur EU)', 'À l\'étage, vu au colorant'], ES + 'bouchés. ', '.'), tous('evier+sdb', ['Garage, évier et salle de bain sur EP.', 'RDC, évier et salle de bain bouchés.'])));
    await table('223 (suites, 23 : le résultat de l\'essai au colorant, un ouvrage absent ou à créer, un titre avant « tout sauf », les mots de temps, l\'apostrophe de l\'iPad)', [].concat(
      tous('evier', ['résurgence dans le regard EU', 'traceur vu au regard EU', 'le produit ressort au regard EU', 'le produit rejoint le réseau EU', 'eau verte dans le regard EU', 'les eaux grises partent dans le réseau EU', 'les deux points d\'eau sont sur EU'], ES + 'testés : ', '.'),
      tous('evier+sdb', ['résurgence dans le regard EP', 'traceur vu au regard EP', 'le produit ressort au regard EP', 'le produit rejoint le réseau EP', 'eau verte dans le regard EP', 'leurs effluents partent au caniveau', 'ces points d\'eau sont sur EP', 'sortie en façade avant dans le caniveau'], ES + 'testés : ', '.'),
      tous('evier', ['Résultat : sur EU', 'Regard inaccessible', 'Regard enterré', 'Pas de regard', 'Boîte de branchement à créer', 'Tampon bloqué', 'Ventilation absente', 'Bac à graisse absent', 'Clapet anti-retour absent', 'Fosse septique non déconnectée', 'Raccordement de la descente EP à faire',
        'Intrusion d\'eaux claires parasites dans le réseau EU', 'Noue sur EU', 'Piscine raccordée aux EU', 'Climatisation sur EU', 'Récupérateur d\'eau raccordé aux EU'], EST, '.'),
      tous('evier', ['Regard EU non visitable : évier et salle de bain testés au colorant.', 'Regard EU non visitable (évier et salle de bain testés).', 'Test au colorant de l\'évier et de la salle de bain. Résurgence au regard EU.']),
      tous('evier+sdb', ['Test au colorant de l\'évier et de la salle de bain. Résurgence au regard EP.', EP2 + 'Pas de regard.', 'Regard EU non visitable : évier et salle de bain sur EP.']),
      tous('evier', ['RDC : mis à part ', 'À l\'étage, hormis ', 'Test à la fluorescéine : hormis ', 'Visite du 12/03. Mis à part ', 'Maison ancienne. Hormis ', 'À l\'exclusion de ', 'Exception faite de '], '', 'l\'évier et la salle de bain, tout est sur EP.'),
      tous('evier', ['Mis à part l\'évier et la salle de bain tout est sur EP.', 'Mis à part l\'évier et la salle de bain : tout est sur EP.', ES + 'étage mis à part, tout est sur EP.', 'RDC : rien n\'est sur EU à part l\'évier et la salle de bain.']),
      tous('evier+sdb', ['RDC : mis à part l\'évier et la salle de bain, tout est conforme.', ES + 'mis à part, tout est conforme.', 'RDC : tout est sur EU sauf l\'évier et la salle de bain.']),
      tous('evier', [', aujourd\'hui conformes', '. Aujourd\'hui raccordés aux EU', ', suite aux travaux conformes', ', à présent conformes', ', enfin conformes'], ES + 'étaient sur EP', '.'), tous('evier+sdb', [ES + 'contrôlés, aujourd\'hui sur EP.']),
      tous('evier', ['salle de bain conforme', 'salle de bain raccordée aux EU', 'salle de bain RAS', 'rien à signaler en salle de bain', 'pas de défaut en salle de bain', 'RAS en salle de bain'], ES + 'testés : ', '.'), tous('evier+sdb', [ES + 'testés : salle de bain sur EP.']),
      tous('evier+sdb', ['raccordement aux EU possible', 'raccordement aux EU réalisable', 'raccordement au réseau EU imposé par le règlement'], ESP, '.'), tous('evier', [ES + 'sur EP, raccordement aux EU fait.']),
      tous('evier+sdb', [ES + 'avec buanderie : sur EP.', ES + 'avec le garage, sur EP.', ESV + 'rejet EP dans la salle de bain.', ESV + 'testés, siphon absent en salle de bain.', 'RDC : évier, salle de bain et garage sur EP.']),
      tous('evier+sdb', ['Eaux usées de l\u2019évier et de la salle de bain sur EP.', ES + 'sur EP au lieu d\u2019être sur EU.', 'L\u2019évacuation de l\u2019évier et de la salle de bain se rejette dans la gouttière avant.']), tous('evier', ['Hormis l\u2019évier et la salle de bain, rien n\u2019est raccordé.', 'Outre l\u2019évier de la salle de bain, le garage est sur EP.'])));
    await table('223 (suites, 24 : l\'ouvrage qui reçoit les deux)', [].concat(
      tous('evier', ['Le regard EU reçoit l\'évier et la salle de bain.', 'Le réseau EU reçoit l\'évier et la salle de bain.', 'La boîte EU reçoit l\'évier et la salle de bain.',
        'Regard EU recevant l\'évier et la salle de bain.', 'Le regard EU collecte l\'évier et la salle de bain.', 'Le regard EU récupère les eaux de l\'évier et de la salle de bain.',
        'Regard EU : évier et salle de bain.', 'Sur EU : évier et salle de bain.', 'Évier et salle de bain testés, rien à redire, sur EU.',
        'Dans le regard EU arrivent l\'évier et la salle de bain.', 'L\'évier et la salle de bain arrivent dans le regard EU.', 'Le regard EU, cassé, reçoit l\'évier et la salle de bain.',
        'Regard EU collectant évier et salle de bain sans tampon.', 'Le regard EU cassé reçoit l\'évier et la salle de bain.', 'Le regard EU reçoit l\'évier et la salle de bain. Tampon cassé.',
        'Le regard EU reçoit l\'évier et la salle de bain, la descente EP aussi.']),
      tous('evier+sdb', ['Le regard EP reçoit l\'évier et la salle de bain.', 'Le réseau EP reçoit l\'évier et la salle de bain.', 'Le regard EP récupère les eaux de l\'évier et de la salle de bain.',
        'Regard EP : évier et salle de bain.', 'Sur EP : évier et salle de bain.', 'Le caniveau reçoit l\'évier et la salle de bain.', 'L\'évier et la salle de bain arrivent dans le regard EP.',
        'Dans le regard EP arrivent l\'évier et la salle de bain.', 'Le regard EU reçoit l\'évier et la salle de bain, siphons absents.',
        'Le regard EU reçoit l\'évier et la salle de bain, sans siphon.', 'Le regard EU reçoit l\'évier et la salle de bain par une canalisation cassée.',
        'Le regard EU ne reçoit pas l\'évier et la salle de bain.', 'Le regard EU devrait recevoir l\'évier et la salle de bain.',
        'Évier et salle de bain sur EP : le regard EU ne les reçoit pas.'])));
    await table('223 (suites, 25 : dit bon ou mauvais entre deux virgules, « rien n\'est », « écoulement lent »)', [].concat(
      tous('wc+evier', ['Au réseau EU : évier, salle de bain et WC.']),
      tous('siphon+evier', ['Le regard EU reçoit l\'évier et la salle de bain, siphon du garage cassé.']),
      /* un mot seul entre deux virgules n'est un avis que s'il est dans la liste : un lieu ou un ouvrage inconnu reste le doute */
      tous('evier', ['lavoir', 'office', 'loggia', 'patio', 'courette', 'abri', 'appentis', 'sauna', 'piscine', 'vestiaire', 'laverie', 'dressing', 'comptoir', 'pergola', 'citerne', 'climatiseur', 'fontaine', 'urinoir', 'voisin', 'commerce', 'loge'], ES + 'testés, ', ', sur EP.'),
      tous('evier+sdb', ['comme neufs', 'très propres', 'tout neufs', 'encore visibles', 'en très bon état', 'usés', 'vieux', 'comme convenu'], ES + 'testés, ', ', sur EP.'),
      tous('evier+sdb', ['lien avec le réseau EP.', 'mélange avec les EP.', 'liaison avec le réseau EP.'], ES + 'testés au colorant, '),
      tous('evier', ['Évier et salle de bain, rien à signaler, sur EU.', 'Évier et salle de bain, rien d\'anormal, sur EU.', 'Évier et salle de bain, rien d\'anormal.', 'Évier et salle de bain, rien à redire.',
        'Évier et salle de bain, rien à reprendre, sur EU.', 'Évier et salle de bain, rien à faire, sur EU.', 'Évier et salle de bain, rien à déclarer, sur EU.',
        'Évier et salle de bain, rien de particulier, sur EU.', 'Évier et salle de bain, rien de spécial, sur EU.', 'Évier et salle de bain, aucun souci, sur EU.',
        'Évier et salle de bain, pas de problème, sur EU.', 'Évier et salle de bain, aucun défaut constaté, sur EU.', 'Évier et salle de bain, tout est en ordre, sur EU.',
        'Évier et salle de bain, tout est bon, sur EU.', 'Évier et salle de bain, tout est conforme, sur EU.', 'Évier et salle de bain, en ordre, sur EU.',
        'Évier et salle de bain testés, bon écoulement, sur EU.', 'Évier et salle de bain testés, écoulement correct, sur EU.', 'Évier et salle de bain testés, bien raccordés, sur EU.',
        'Évier et salle de bain testés, ok, sur EU.', 'Évier et salle de bain testés, bons, sur EU.', 'Évier et salle de bain testés, parfaits, sur EU.',
        'Évier et salle de bain testés, sans rien à redire, sur EU.', 'Évier et salle de bain testés, rien à noter, sur EU.', 'Évier et salle de bain testés, rien à relever, sur EU.',
        'Évier et salle de bain testés, rien vu, sur EU.', 'Évier et salle de bain testés, sans rien à signaler, sur EU.', 'Évier et salle de bain, sans rien à signaler.',
        'Évier et salle de bain corrects, sur EU.', 'Évier et salle de bain testés, corrects, sur EU.', 'Évier et salle de bain testés, nickel, sur EU.', 'Évier et salle de bain testés, impeccables, sur EU.',
        'Évier et salle de bain testés, fonctionnels, sur EU.', 'Évier et salle de bain testés, étanches, sur EU.', 'Évier et salle de bain testés, propres, sur EU.',
        'Évier et salle de bain testés, sains, sur EU.', 'Évier et salle de bain testés, satisfaisants, sur EU.', 'Évier et salle de bain testés, écoulement satisfaisant, sur EU.',
        'Évier et salle de bain testés, écoulement normal, sur EU.', 'Évier et salle de bain testés, bon fonctionnement, sur EU.', 'Évier et salle de bain testés, en parfait état, sur EU.',
        'Évier et salle de bain testés, rien de grave, sur EU.', 'Évier et salle de bain testés : rien à redire, sur EU.', 'Évier et salle de bain testés : rien à redire. Raccordés aux EU.',
        'Évier et salle de bain testés. Rien à redire. Garage sur EP.', 'Évier et salle de bain : rien à redire. Garage sur EP.', 'Évier et salle de bain sur EU. Rien à redire.',
        'Rien à redire sur l\'évier et la salle de bain.', 'Rien d\'anormal sur l\'évier et la salle de bain.', 'Rien à reprendre sur l\'évier et la salle de bain.',
        'Rien à faire pour l\'évier et la salle de bain.', 'Évier et salle de bain, évacuations propres, sur EU.', 'Évier et salle de bain en parfait état.', 'Évier et salle de bain en bon état, sur EU.',
        'Évier et salle de bain impeccables.', 'Évier et salle de bain fonctionnels.', 'Évier et salle de bain testés, fonctionnels.', 'Évier et salle de bain testés : fonctionnels.',
        'Évier et salle de bain testés, évacuation normale, sur EU.', 'Évier et salle de bain testés, pas de fuite, sur EU.', 'Évier et salle de bain testés, coloration visible, sur EU.',
        'Évier et salle de bain testés ce jour, positif, sur EU.', 'Évier et salle de bain testés, raccordement vérifié, sur EU.', 'Évier et salle de bain testés, comme prévu, sur EU.',
        'Évier et salle de bain testés à la fluorescéine, sur EU.', 'Hormis l\'évier et la salle de bain, rien n\'est sur EU.', 'Évier et salle de bain sur EU, abri, sur EP.',
        'Évier et salle de bain sur EU, chaudière, sur EP.', 'Évier et salle de bain testés, ce jour, sur EU.', 'Le regard EU reçoit l\'évier et la salle de bain, siphons présents.',
        'Le regard EU reçoit l\'évier et la salle de bain, par une canalisation neuve.',
        'Évier et salle de bain testés, rien à signaler, sur EU.', 'Évier et salle de bain testés, RAS, sur EU.', 'Évier et salle de bain testés, rien d\'anormal, sur EU.',
        'Évier et salle de bain, rien à redire, sur EU.', 'Évier et salle de bain sur EU, rien à redire.', 'Évier et salle de bain testés, conformes, sur EU.',
        'Évier et salle de bain testés, tout va bien, sur EU.']),
      tous('evier+sdb', ['Évier et salle de bain : rien n\'est conforme.', 'Évier et salle de bain : rien n\'est aux normes.', 'Évier et salle de bain : rien n\'est sur EU.', 'Évier et salle de bain : rien ne va.',
        'Évier et salle de bain : rien n\'est raccordé aux EU.', 'Évier et salle de bain : rien n\'est raccordé.', 'Évier et salle de bain : aucun n\'est raccordé aux EU.',
        'Évier et salle de bain : aucun n\'est sur EU.', 'Évier et salle de bain pas sur EU.', 'Évier et salle de bain : rien n\'est aux EU.', 'Évier et salle de bain : rien ne fonctionne.',
        'Évier et salle de bain : rien ne s\'écoule.', 'Évier et salle de bain non étanches.', 'Évier et salle de bain pas fonctionnels.', 'Évier et salle de bain testés, non étanches, sur EU.',
        'Évier et salle de bain testés, pas fonctionnels, sur EU.', 'Évier et salle de bain testés, sales, sur EP.', 'Évier et salle de bain testés, nickel, sur EP.',
        'Évier et salle de bain testés, rien à redire, sur EP.', 'Évier et salle de bain testés, rien d\'anormal, mais sur EP.', 'Évier et salle de bain avec leurs propres évacuations, sur EP.',
        'Évier et salle de bain, évacuations propres, sur EP.', 'Rien n\'est sur EU : évier et salle de bain.', 'Évier et salle de bain : siphons non fonctionnels.', 'Évier et salle de bain peu fonctionnels.',
        'Évier et salle de bain : évacuations non satisfaisantes.', 'Évier et salle de bain : rien n\'est aux normes, sur EP.', 'Hormis l\'évier et la salle de bain, rien n\'est sur EP.',
        'Évier et salle de bain, abri, sur EP.', 'Évier et salle de bain testés, étage, sur EP.', 'Évier et salle de bain testés, écoulement lent, sur EU.', 'Évier et salle de bain testés, bouchés, sur EU.',
        'Évier et salle de bain testés, percés, sur EU.', 'Évier et salle de bain : écoulement lent.', 'Évier et salle de bain, écoulement lent.', 'Évier et salle de bain testés, écoulement lent.',
        'Évier et salle de bain testés, écoulement difficile, sur EU.', 'Évier et salle de bain sur EU, écoulement lent.', 'Évier et salle de bain sur EU, écoulement difficile.',
        'Évier et salle de bain testés, sur EU, écoulement lent.', 'Évier et salle de bain testés, lents, sur EU.', 'Évier et salle de bain non fonctionnels.', 'Évier et salle de bain ne sont plus fonctionnels.',
        'Le regard EU reçoit l\'évier et la salle de bain, siphon absent.', 'Le regard EU reçoit l\'évier et la salle de bain, siphons cassés.',
        'Le regard EU reçoit l\'évier et la salle de bain : siphons absents.', 'Évier et salle de bain sur EU, siphons absents.', 'Évier et salle de bain sur EU, sans siphon.',
        'Évier et salle de bain sur EU par une canalisation cassée.', 'Évier et salle de bain raccordés au regard EU, siphons absents.', 'Évier et salle de bain raccordés au regard EU, sans siphon.',
        'Évier et salle de bain raccordés au regard EU par une canalisation cassée.'])));
    /* m240 (section m240 de `.claude/conception-mineurs.md`) : une anomalie qui dit plusieurs lieux en tête de phrase (« RDC : évier bouché. Étage : WC descellé. ») se range
       lieu par lieu, chaque lieu comme s'il était saisi seul. zl : mêmes lignes ajoutées pour tous ses cas, [observation, attendu, localisation] ; toutes les lignes du
       formulaire comptées. 226 : les têtes et leurs écritures ; 227 : autres endroits, lieu collé, « RAS », « idem », localisation ; 228 : ce qui ne se coupe pas, l'évier
       et la pièce */
    const zl = (aj, ...cas) => cas.map(([obs, att, loc]) => [obs, loc || '', att, {aj: [].concat(aj), nc: []}]), meme = (att, ...l) => l.map(t => [t, att]), RD = '[WC du RDC]', ER = [ET, 'WC du RDC'], EV1 = E + '+evier', LSS = 'Lave-linge du sous-sol', LGA = 'Lave-linge du garage',
      A1 = 'WC appartement 1', EA1 = '[' + A1 + ']+evier', WXP = 'W.C. extérieur', WX = 'WC extérieur', WDE = 'WC dépendance';
    await table('226 (T1, D1)', [].concat(
      zl(ET, ['RDC : évier bouché. Étage : WC descellé.', EV1], ['RDC : WC bouché. Étage : WC descellé.', E + '+wc'], ['Au RDC, évier bouché. À l\'étage, WC descellé.', EV1], ['Au RDC, WC bouché. À l\'étage, WC descellé.', E + '+wc'],
        ['WC du RDC bouché ; à l\'étage, WC descellé', E + '+wc'], ['RDC : évier bouché\nÉtage : WC descellé', EV1], ['RDC : évier bouché\nÉtage : douche et WC descellés', EV1 + '+sdb'], ['Évier bouché au RDC ; à l\'étage, WC descellé', EV1],
        ['RDC : évier bouché. Étage : conforme. Sous-sol : WC sur EP.', 'wc+evier'], ['Étage : WC descellé. RDC : évier bouché. Sous-sol : lave-linge sur EP.', E + '+lavelinge+evier'], ['RDC : évier bouché ; WC descellé. Étage : douche bouchée.', 'wc+evier+sdb'],
        ['RDC : évier bouché, WC descellé. Étage : WC descellé.', E + '+wc+evier']),
      zl('WC étage', ['RDC : WC bouché. Étage : WC descellé.', '[WC étage]+wc'], ['RDC : WC bouché. Étage : douche bouchée.', 'wc+sdb'], ['RDC : évier bouché. Étage : WC descellé.', '[WC étage]+evier']),
      zl('Lavabo à l\'étage', ['RDC : WC bouché. Étage : lavabo descellé.', '[Lavabo à l\'étage]+wc']), zl(SBE, ['RDC : WC bouché. Étage : salle de bain bouchée.', '[' + SBE + ']+wc'], ['RDC : évier bouché. Étage : salle de bain sur EP.', '[' + SBE + ']+evier']),
      zl(ER, ['RDC : WC bouché. Étage : WC descellé.', E + '+' + RD], ['RDC : évier bouché. Étage : WC descellé.', EV1], ['RDC : WC bouché. Étage : WC et douche descellés.', E + '+' + RD + '+sdb'], ['Au RDC, WC bouché. À l\'étage, douche bouchée.', RD + '+sdb'],
        ['À l\'étage, WC bouché. Au RDC, évier bouché.', EV1]),
      zl(LSS, ['Sous-sol : lave-linge sur EP. RDC : évier bouché.', '[' + LSS + ']+evier'])));
    /* un lieu plus large dit avant vaut pour les têtes suivantes : un logement pour ses niveaux, un niveau pour ses endroits ; pas pour un autre logement, ni pour le dehors */
    await table('226 (T1, D1, lieux emboîtés)', [].concat(
      zl(A1, ...meme(EA1, 'Appartement 1 : RDC : évier bouché. Étage : WC descellé.', 'Appartement 1 - RDC : évier bouché. Étage : WC descellé.', 'Appartement 1\nRDC : évier bouché\nÉtage : WC descellé', 'Appartement 1 :\n- RDC : évier bouché\n- Étage : WC descellé',
        'Appartement 1 : évier bouché. À l\'étage : WC descellé.'), ['Appartement 1 : évier bouché. Cour : WC bouché.', 'wc+evier'], ['Appartement 1 : évier bouché. Appartement 2 : WC bouché.', 'wc+evier'], ['Appartement 1 : RDC : RAS. Étage : WC bouché.', '[' + A1 + ']'],
        ['Appartement 1 : étage : RAS. WC bouché.', '[' + A1 + ']'], ['Appartement 1 : RAS. Étage : WC bouché.', 'wc'], ['Appartement 1 : RDC : WC bouché. Étage : idem.', '[' + A1 + ']'], ['Appartement 1 : évier bouché. Étage : RAS. WC bouché.', EA1]),
      zl([A1, 'WC appartement 2'], ['Appartement 1 : WC bouché. Appartement 2 : évier bouché.', EA1], ['Appartement 1 : RDC : évier bouché. Étage : WC descellé. Appartement 2 : douche bouchée.', EA1 + '+sdb'],
        ['Appartement 1 : RAS. Appartement 2 : RDC : RAS. Étage : WC bouché.', '[WC appartement 2]']),
      zl(['WC logement A', 'WC logement B'], ['Logement A : évier bouché. Logement B : WC sur EP.', '[WC logement B]+evier'], ['Logement A - RDC : évier bouché. Logement B - étage : WC descellé.', '[WC logement B]+evier']),
      zl(['WC appartement 2', WX], ['Appartement 2 : WC bouché. Extérieur : WC bouché.', '[WC appartement 2]+[' + WX + ']']), zl('WC de la dépendance', ['Dépendance : RDC : évier bouché. Étage : WC bouché.', '[WC de la dépendance]+evier']),
      zl('WC de l\'étage', ['Étage : évier bouché. Chambre 2 : WC bouché.', '[WC de l\'étage]+evier'], ['Étage : chambre 1 : évier bouché. Chambre 2 : WC bouché.', '[WC de l\'étage]+evier'], ['Étage : chambre 1 : RAS. Chambre 2 : WC bouché.', '[WC de l\'étage]']),
      zl('WC du RDC', ['RDC : évier bouché. Entrée : WC bouché.', RD + '+evier'], ['RDC : évier bouché. Garage : WC bouché.', 'wc+evier']), zl('Évier du sous-sol', ['Sous-sol : WC bouché. Garage : évier bouché.', '[Évier du sous-sol]+wc'])));
    /* un côté garde le niveau et le logement dits avant lui ; une chambre, un couloir ne gardent pas un lieu du dehors */
    await table('226 (T1, D3, côtés et endroits)', [].concat(
      zl(ET, ...meme(EV1, 'Étage : évier bouché. Côté jardin : WC bouché.', 'Étage, côté rue : évier bouché. Côté cour : WC bouché.', 'RDC, côté rue : évier bouché. Étage, côté cour : WC bouché.', 'RDC côté gauche : évier bouché. Étage, côté droit : WC bouché.',
        'RDC, côté droit : évier bouché\nÉtage, côté droit : WC bouché', 'Étage : évier bouché. Bureau : WC bouché.'), ['RDC : évier bouché. Côté jardin : WC bouché.', 'wc+evier'], ['RDC : évier bouché. Côté jardin : WC bouché. Étage : WC descellé.', E + '+wc+evier'],
        ...meme(E, 'Étage, côté droit : WC bouché.', 'RAS côté droit. Étage : WC bouché.')),
      zl('WC du RDC', ['RDC : évier bouché. Côté jardin : WC bouché. Étage : WC descellé.', RD + '+wc+evier']), zl(A1, ['Appartement 1 : évier bouché. Côté jardin : WC bouché.', EA1]),
      zl(['WC côté jardin', 'WC côté cour'], ['Côté jardin : WC bouché. Côté cour : WC descellé.', '[WC côté jardin]+[WC côté cour]']), zl('WC de gauche', ['Côté droit : RAS. Côté gauche : WC bouché.', '[WC de gauche]']),
      zl('WC côté rue', ['Côté cour : évier bouché. Côté rue : WC bouché.', '[WC côté rue]+evier'], ['Côté cour : WC bouché. Côté rue : évier bouché.', 'wc+evier'], ['Côté rue : WC bouché. Côté cour : WC descellé.', '[WC côté rue]+wc']),
      zl('WC côté droit', ['Étage, côté droit : WC bouché. Côté gauche : évier bouché.', '[WC côté droit]+evier'], ['Côté gauche : WC bouché. Côté droit : évier bouché.', 'wc+evier']),
      zl(WX, ...meme('wc+evier', 'Extérieur : évier bouché. Couloir : WC bouché.', 'Extérieur : évier bouché. Chambre 2 : WC bouché.'), ['Extérieur : évier bouché. Côté gauche : WC bouché.', '[' + WX + ']+evier']),
      ['Grille côté rue', 'Grille côté jardin'].map(g => ['Côté rue : grille bouchée. Côté jardin : grille cassée.', '', '[' + g + ']+grilles', ajP(g)])));
    /* D8 : une ligne ajoutée dont le nom n'est qu'un lieu (« Buanderie », « Garage ») est une installation ; la phrase qui la nomme n'est ni un titre, ni la suite d'une autre zone */
    await table('226 (T1, D8, lignes nommées par un lieu)', [].concat(
      zl('Buanderie', ...meme('[Buanderie]+wc', 'Buanderie bouchée. Étage : WC bouché.', 'Étage : WC bouché. Buanderie : rejet EP.', 'Étage : WC bouché. RDC : RAS. Buanderie bouchée.', 'RDC : buanderie sur EP. Étage : WC bouché.', 'Étage, WC bouché. RDC, buanderie bouchée.', 'Au RDC, buanderie bouchée, à l\'étage, WC bouché.'),
        ['Évacuation bouchée. Étage : WC bouché.', '[Buanderie]+wc', 'Buanderie'], ['RAS en buanderie. Étage : WC bouché.', 'wc'], ['Étage : WC bouché. Buanderie : RAS.', 'wc'], ['RDC, RAS en buanderie. Étage, WC bouché.', 'wc'], ['Buanderie bouchée. Étage : idem.', '[Buanderie]']),
      zl('Garage', ...meme('[Garage]+wc', 'Garage : tuyau percé. Étage : WC bouché.', 'Étage : WC bouché. Garage : tache au plafond.')), zl('Local technique', ['Local technique bouché. Étage : WC bouché.', '[Local technique]+wc'], ['À l\'étage, WC bouché ; au sous-sol, local technique sur EP.', '[Local technique]+wc']),
      zl('EU cave', ['Cave : rejet EP. Étage : WC bouché.', '[EU cave]+wc']), ['Cour arrière bouchée. Garage : grille cassée.', 'Garage, grille cassée. RDC, cour arrière non raccordée.', 'Garage : grille cassée. Cour arrière : absence d\'évacuation.'].map(t => [t, '', '[Cour arrière]+grilles', ajP('Cour arrière')])));
    await table('226 (T1, D2)', [].concat(
      zl(ET, ...meme(EV1, 'Rez-de-chaussée : évier bouché. 1er étage : WC descellé.', 'RDC - évier bouché ; étage - WC descellé', 'RDC – évier bouché ; étage – WC descellé', 'RDC — évier bouché ; étage — WC descellé', 'RDC: évier bouché, étage: WC descellé', 'RDC:évier bouché;étage:WC descellé',
        'RDC : évier bouché,étage : WC descellé.', 'RDC: évier bouché.Étage: WC descellé.', 'RDC : évier bouché / Étage : WC descellé', '- RDC : évier bouché\n- Étage : WC descellé', '• RDC : évier bouché\n• Étage : WC descellé', '1) RDC : évier bouché\n2) Étage : WC descellé',
        '1. RDC : évier bouché\n2. Étage : WC descellé', '1/ RDC : évier bouché\n2/ Étage : WC descellé', '1 - RDC : évier bouché\n2 - Étage : WC descellé', 'a) RDC : évier bouché\nb) Étage : WC descellé', 'RDC :\n- évier bouché\nÉtage :\n- WC descellé',
        'RDC\n- évier bouché\nÉtage\n- WC descellé', 'RDC\nÉvier bouché\n\nÉtage\nWC descellé', 'RDC : évier bouché et étage : WC descellé', 'Au RDC, évier bouché, à l\'étage, WC descellé', 'RDC, évier bouché. Étage, WC descellé.', 'AU RDC : ÉVIER BOUCHÉ. A L\'ETAGE : WC DESCELLÉ.',
        'RDC : EVIER BOUCHE. ETAGE : WC DESCELLE.', 'REZ DE CHAUSSEE : EVIER BOUCHE. ETAGE : WC DESCELLE.', 'Rdc: evier bouche, etage: wc descelle', 'Au RDC, évier bouché. À l\'étage, fuite du WC.', 'RDC : fuite sous évier. Étage : odeurs dans WC.', 'RDC : évier bouché ! Étage : WC descellé !',
        'Visite du 12/03. RDC : évier bouché. Étage : WC descellé.', 'Constat : RDC : évier bouché. Étage : WC descellé.', 'RDC : évier bouché. 1er ét. : WC descellé.', 'RDC : évier bouché. 1er ét : WC descellé.', '1er ét. - WC descellé ; RDC - évier bouché', '1ER ET. : WC DESCELLE. RDC : EVIER BOUCHE.',
        'R.D.C. : évier bouché. Étage : WC descellé.', 'R.D.C.\nÉvier bouché\nÉtage\nWC descellé', 'Rez-de-ch. : évier bouché. Étage : WC descellé.', 'RDC : évier bouché. Étage : W.C. descellé.', 'RDC (cuisine d\'été) : évier bouché. Étage (palier) : WC descellé.', 'RDC : évier bouché. Étage : wc descellé, lavabo fissuré.'),
        ['AU RDC : WC BOUCHÉ. A L\'ETAGE : WC DESCELLÉ.', E + '+wc'], ['RDC : fuite W.C. Étage : évier bouché.', 'wc+evier'], ['RDC :\n- évier bouché\n- WC descellé\nÉtage :\n- WC descellé', E + '+wc+evier']),
      zl(LSS, ['S/sol : lave-linge sur EP. RDC : évier bouché.', '[' + LSS + ']+evier'], ['RDC : EVIER BOUCHE. S/SOL : LAVE-LINGE SUR EP.', '[' + LSS + ']+evier'], ['S/sol : évier bouché. RDC : lave-linge sur EP.', 'lavelinge+evier']),
      zl('WC R+1', ['RDC : WC bouché. R+1 : WC descellé.', '[WC R+1]+wc'], ['R + 1 : WC descellé. RDC : évier bouché.', '[WC R+1]+evier'], ['RDC : évier bouché. R+1 : WC descellé. R+2 : RAS.', '[WC R+1]+evier']), zl('WC 1er étage', ['RDC : WC bouché. 1er étage : WC descellé.', '[WC 1er étage]+wc']),
      zl(['WC 1er étage', 'WC 2e étage'], ['1er étage : WC bouché. 2ème étage : WC descellé.', '[WC 1er étage]+[WC 2e étage]'], ['1er étage : évier bouché. 2ème étage : WC descellé.', '[WC 2e étage]+evier']), zl('WC étage 1', ['Etage 1 : évier bouché. Etage 2 : WC bouché.', 'wc+evier']),
      zl('WC en haut', ['En bas : évier bouché. En haut : WC descellé.', '[WC en haut]+evier']), zl('WC appt 1', ['Appt 1 : WC bouché. Appt 2 : évier bouché.', '[WC appt 1]+evier'], ['Appt 1 : évier bouché. Appt 2 : WC bouché.', 'wc+evier']),
      zl(LGA, ['Garage : lave-linge sur EP. RDC : lave-linge fuyard.', '[' + LGA + ']+lavelinge'], ['Garage : évier bouché. RDC : lave-linge fuyard.', 'lavelinge+evier'])));
    await table('227 (T2, D3 et D4)', [].concat(
      zl(WXP, ['Extérieur : WC bouché', '[' + WXP + ']'], ['À l\'extérieur, WC bouché', '[' + WXP + ']'], ['Extérieur : évier bouché. RDC : WC descellé.', 'wc+evier'], ['Extérieur WC bouché', '[' + WXP + ']'],
        ['Extérieur : WC bouché. Intérieur : WC descellé.', '[' + WXP + ']+wc'], ['Ext. : WC bouché. RDC : évier bouché.', '[' + WXP + ']+evier']),
      zl(WX, ['Étage : WC bouché. Extérieur : WC descellé.', '[' + WX + ']+wc'], ['Extérieur : évier bouché. RDC : WC descellé.', 'wc+evier']), zl([WX, ET], ['Extérieur : WC bouché. Étage : évier bouché.', '[' + WX + ']+evier']),
      zl('WC de la cour', ['Cour : WC bouché. RDC : WC descellé.', '[WC de la cour]+wc']), zl('Lave-linge buanderie', ['Buanderie : lave-linge sur EP. RDC : évier bouché.', '[Lave-linge buanderie]+evier']),
      zl(WDE, ['Maison : évier bouché. Dépendance : WC sur EP.', '[' + WDE + ']+evier'], ['Maison : WC bouché. Dépendance : WC sur EP.', '[' + WDE + ']+wc'], ...meme('wc+evier', 'Dépendance : évier bouché. Maison : WC bouché.', 'Dépendance : évier bouché. RDC : WC bouché.')),
      zl('Douche à l\'étage', ['Étage : WC bouché. Chambre parentale : douche bouchée. RDC : évier bouché.', '[Douche à l\'étage]+wc+evier']),
      zl(ET, ['Étage WC bouché', E], ['1er étage WC bouché', E], ['RDC WC bouché. Étage WC descellé.', E + '+wc'], ...meme(EV1, 'RDC évier bouché. Étage WC descellé.', 'RDC évier bouché, étage WC descellé', 'RDC ÉVIER BOUCHÉ / ÉTAGE WC DESCELLÉ', 'RDC évier bouché - étage WC descellé',
        'RDC évier bouché\nEtage wc descellé', 'Au RDC l\'évier est bouché. À l\'étage le WC est descellé.', 'Au rdc évier bouché, à l\'étage WC descellé', 'RDC fuite évier. Étage fuite WC.')),
      ['Garage : grille bouchée. Cour : grille cassée.', 'Cour : grille cassée. Garage : grille bouchée.'].map(t => [t, '', '[Grille de la cour]+grilles', ajP('Grille de la cour')])));
    await table('227 (T2, D5)', zl(ET, ...meme('wc', 'Étage : RAS. WC bouché.', 'RDC : WC bouché. Étage : RAS.', 'RDC : WC bouché. Étage : conforme.', 'RDC : WC bouché. Étage : OK', 'Étage : rien à signaler. RDC : WC bouché.', 'Étage RAS. RDC : WC bouché.', 'WC bouché. RAS à l\'étage.',
        'WC bouché. Étage RAS.', 'WC bouché, RAS à l\'étage', 'WC du RDC bouché, rien à l\'étage', 'WC du RDC bouché, étage conforme', 'RDC : WC bouché. Étage : néant.', 'RDC : WC bouché. Étage : en bon état.', 'RDC : WC bouché. Étage : sans anomalie.',
        'RDC : WC bouché. Étage : pas d\'anomalie.', 'RDC : WC bouché. Aucun défaut à l\'étage.', 'RDC : WC bouché. Pas de problème à l\'étage.', 'R.A.S. à l\'étage. WC bouché.', 'RAS au RDC et à l\'étage. WC bouché.', 'Étage : RAS, rien à signaler. WC bouché.', 'À l\'étage R.A.S. / RDC WC bouché'),
      ...meme(E, 'WC bouché à l\'étage. RDC : RAS.', 'RDC RAS. Étage : WC bouché.', 'RDC : RAS. Étage : WC bouché.', 'Rien au RDC. Étage : WC bouché.', 'WC de l\'étage bouché, RAS au RDC', 'RDC et sous-sol : RAS. Étage : WC bouché.', 'RAS au RDC et au sous-sol. Étage : WC bouché.',
        'Tout est conforme au RDC. Étage : WC bouché.', 'Étage : RAS, sauf WC bouché. RDC : RAS.')));
    await table('227 (T2, D6)', zl(ET, ...meme(E + '+wc', 'RDC : WC bouché. Étage : idem.', 'Au RDC : WC bouché. Idem à l\'étage.', 'WC du RDC bouché, idem à l\'étage', 'WC du RDC bouché, pareil à l\'étage', 'WC du RDC bouché. Même chose à l\'étage.', 'WC à l\'étage bouché. Au RDC, même chose.',
        'WC à l\'étage bouché. RDC : idem.', 'WC bouché au RDC. À l\'étage aussi.', 'WC bouché au RDC et aussi à l\'étage', 'WC du RDC bouché. Même problème à l\'étage.', 'WC du RDC bouché, même défaut à l\'étage', 'WC bouché au RDC, également à l\'étage',
        'RDC : WC bouché. Étage idem.', 'RDC : WC bouché. Étage : idem RDC.', 'RDC : WC bouché. Idem à l\'étage et au sous-sol.'), ['RDC : évier bouché. Étage : idem.', 'evier'], ['RDC : évier bouché. WC descellé, idem à l\'étage.', E + '+wc+evier'],
        ...meme('wc', 'RDC : RAS. Étage : idem. Sous-sol : WC bouché.', 'RAS au RDC, idem à l\'étage. WC bouché.', 'RDC : WC bouché. RAS au sous-sol, idem à l\'étage.', 'RDC : WC bouché. Sous-sol : RAS. Étage : idem.'))
      .concat(zl(ER, ['WC du RDC bouché, idem à l\'étage', E + '+' + RD]), zl([A1, 'WC appartement 2'], ['WC appartement 1 bouché, idem appartement 2', '[' + A1 + ']+[WC appartement 2]']), zl('WC du sous-sol', ['WC du RDC bouché, idem à l\'étage et au sous-sol.', '[WC du sous-sol]+wc']),
        zl([ET, 'Évier à l\'étage'], ['RDC : évier bouché ; WC descellé. Étage : idem.', E + '+[Évier à l\'étage]+wc+evier']), zl('Évier du RDC', ['RDC : WC bouché, idem à l\'étage. Évier fuyard.', '[Évier du RDC]+wc'])));
    await table('227 (T2, D7)', [].concat(zl('WC appartement 2', ['RDC : WC bouché. Étage : évier bouché.', '[WC appartement 2]+evier', 'Appartement 2']), zl(ER, ['RDC : WC bouché. Étage : douche bouchée.', RD + '+sdb', 'RDC et étage']),
      zl(ET, ...['RDC', 'RDC et étage', 'Maison', 'Intérieur', 'RDC, étage', 'Côté jardin'].map(l => ['RDC : évier bouché. Étage : WC descellé.', EV1, l]), ['Évier bouché. Étage : WC descellé.', EV1, 'RDC'])));
    /* 228 : témoins. Une seule tête, un lieu qui n'est pas en tête, un lieu sans installation, un membre vide de lieu : comme avant */
    await table('228 (T3, témoin)', [].concat(
      zl(ET, ['Étage : WC bouché', E], ['Étage : WC du RDC bouché', 'wc'], ['WC à l\'étage bouché, celui du RDC aussi', E + '+wc'], ['Évier bouché au RDC. WC descellé à l\'étage.', EV1], ['Maison à étage : WC bouché', 'wc'], ['RDC : WC bouché', 'wc'],
        ['Étage : WC bouché. Lavabo fissuré.', EV1], ['Étage : WC bouché, évier bouché', EV1], ['WC bouché, à l\'étage, derrière la porte', 'wc'], ['WC bouché. À l\'étage.', 'wc'], ['WC de l\'étage raccordé sur EP. Au RDC, chute EP percée.', E + '+wc'],
        ['WC à l\'étage : fuite. Au RDC : tache au plafond.', E + '+wc'], ['Étage : WC bouché, écoulement au RDC', E + '+wc'], ['Étage : WC et lavabo bouchés ; RDC : tuyau percé sous le plafond', E + '+wc+evier'], ['RDC et étage : WC bouchés', E + '+wc'],
        ['RDC/étage : WC bouchés', E + '+wc'], ['WC de l\'étage non conforme', E], ['Étage : WC non conforme', E], ['Maison à étage : évier bouché, WC descellé', 'wc+evier'], ['WC bouché (étage : odeurs, RDC : rien)', E + '+wc'], ['WC à l\'étage : fuite', E],
        ['Étage : RAS', 'aucune'], ['RDC : RAS. Étage : RAS.', 'aucune'], ['Rien n\'est conforme à l\'étage : WC bouché', 'wc'], ['Étage : WC bouché, non conforme au RDC', E + '+wc'], ['Étage : idem', 'aucune'],
        ['Évier bouché. Au RDC, on constate une fuite sur le WC.', 'wc+evier'], ['À l\'étage, le WC est descellé et l\'évier du RDC est bouché', EV1], ['Étage : évier bouché. WC du RDC descellé.', 'wc+evier'], ['RDC : évier bouché. Salle de bain de l\'étage, WC bouché.', 'wc+evier']),
      zl('Évier à l\'étage', ['WC bouché\nÀ l\'étage\nÉvier fuyard', 'wc+evier']), zl('Douche à l\'étage', ['RDC : évier bouché. WC bouchés au sous-sol et à l\'étage, douche fuyarde.', 'wc+evier+sdb']),
      zl(ER, ['WC du RDC et de l\'étage : bouchés', RD + '+' + E]), zl(['WC à gauche', 'WC à droite'], ['WC A GAUCHE BOUCHÉ', '[WC à gauche]']),
      zl(['WC appartement A', 'WC appartement B'], ['WC APPARTEMENT A BOUCHÉ', '[WC appartement A]']), [['Garage : siphon bouché', '', '[Siphon du garage]', aj('Siphon du garage')]]));
    /* D9 : sans ligne ajoutée, ou avec une ligne étrangère au texte (déjà rangé ainsi depuis m235) */
    await table('228 (T3, D9)', [[], ['WC bis']].reduce((L, a) => L.concat(zl(a, ['RDC : évier bouché. Étage : salle de bain bouchée.', 'evier+sdb'], ['RDC : cuisine sur EP. Étage : lavabo bouché.', 'evier+cuisine'], ['RDC : WC bouché. Étage : salle de bain bouchée.', 'wc+sdb'])), []));
    /* plusieurs lignes ajoutées reconnues dans le texte : aucune n'est « la seule » dans sa zone, les autres installations de la zone gardent leur ligne */
    await table('226 (T1, deux lignes ajoutées)', [].concat(
      zl(['WC RDC', 'WC étage'], ['RDC : WC et évier sur EP. Étage : WC et douche sur EP.', '[WC RDC]+[WC étage]+evier+sdb'], ['RDC : WC descellé, évier bouché. Étage : WC bouché.', '[WC RDC]+[WC étage]+evier'], ['RDC : WC sur EP. Étage : WC sur EP. Garage : lave-linge sur EP.', '[WC RDC]+[WC étage]+lavelinge']),
      zl(['Évier du RDC', 'Évier de l\'étage'], ['RDC : évier bouché, WC descellé. Étage : évier bouché.', '[Évier du RDC]+[Évier de l\'étage]+wc']), zl(['Cuisine étage', 'Cuisine RDC'], ['RDC : cuisine et WC sur EP. Étage : cuisine sur EP.', '[Cuisine étage]+[Cuisine RDC]+wc']),
      zl(['WC appartement 1', 'WC appartement 2'], ['Appartement 1 : WC et évier sur EP. Appartement 2 : WC et évier sur EP.', '[WC appartement 1]+[WC appartement 2]+evier']),
      /* un lieu plus large lu avec la zone (la localisation, le logement, le niveau) ne fait pas compter l'installation en plus de la ligne ajoutée ; « les autres », si */
      zl(['Évier du RDC', 'WC étage'], ['RDC : évier bouché. Étage : WC bouché.', '[Évier du RDC]+[WC étage]', 'Appartement 1'], ['Appartement 1 : douche bouchée. RDC : évier bouché. Étage : WC bouché.', '[Évier du RDC]+[WC étage]+sdb']),
      zl(['Évier du RDC', 'WC côté cour'], ...meme('[Évier du RDC]+[WC côté cour]', 'RDC : évier bouché. Côté cour : WC sur EP.', 'RDC : évier bouché. Étage, côté cour : WC bouché.')), zl(['WC du RDC', 'Lave-linge de la buanderie'], ['RDC : WC bouché. Buanderie : lave-linge sur EP.', RD + '+[Lave-linge de la buanderie]']),
      zl(['WC RDC', 'WC étage'], ['RDC : WC bouché, second WC fendu. Étage : WC descellé.', '[WC RDC]+[WC étage]'], ['RDC : WC bouché. Étage : WC bouché. Les autres WC sont sur EP.', '[WC RDC]+[WC étage]+wc'], ['WC sur EP à l\'étage. RDC : rien à signaler.', '[WC étage]'], ['Évier de l\'étage bouché, WC de la cave bouché. RDC : douche bouchée.', 'wc+evier+sdb']),
      zl(['WC du RDC', 'Évier de l\'étage'], ['Étage : évier bouché. À l\'étage, WC raccordé sur le regard du RDC.', '[Évier de l\'étage]+wc']),
      /* la ligne du formulaire reste, quand un autre appareil de la même ligne, ou un second WC, est dit */
      zl(['Douche RDC', 'WC étage'], ['RDC : douche bouchée, baignoire fuyarde. Étage : WC bouché.', '[Douche RDC]+[WC étage]+sdb']), zl(['Lavabo RDC', 'WC étage'], ['RDC : lavabo et évier bouchés. Étage : WC bouché.', '[Lavabo RDC]+[WC étage]+evier']),
      zl(['WC étage', 'Évier RDC'], ['WC sur EP à l\'étage. RDC : évier bouché.', '[WC étage]+[Évier RDC]'], ['RDC : évier bouché. Étage et sous-sol : WC bouchés.', '[WC étage]+[Évier RDC]+wc'], ['WC sur EP à l\'étage ; WC du sous-sol bouché. RDC : évier bouché.', '[WC étage]+[Évier RDC]+wc']),
      [['Cour : grille cassée. Garage : grille bouchée, siphon de sol bouché.', '', '[Grille cour]+[Grille garage]+siphon_sol', ajP('Grille cour', 'Grille garage')]]));
    /* un lieu commun dit après le second logement n'est pas dans ce logement ; « Appartement 2 : RDC : … Étage : … » : les deux y sont */
    await table('226 (T1, D1, lieu commun après un logement)', zl('WC appartement 2', ['Appartement 1 : évier bouché. Appartement 2 : lave-linge sur EP. Cave : WC bouché.', 'wc+lavelinge+evier'],
      ['RDC : évier bouché. Appartement 2 : lave-linge sur EP. Sous-sol : WC bouché.', 'wc+lavelinge+evier'], ['Appartement 1 : évier bouché. Appartement 2 : RDC : lave-linge sur EP. Étage : WC bouché.', '[WC appartement 2]+lavelinge+evier'],
      ['Appartement 1 : évier bouché. Appartement 2 : lave-linge sur EP. Chambre 1 : WC bouché.', '[WC appartement 2]+lavelinge+evier'], ['Appartement 1, couloir : évier bouché. Appartement 2, couloir : lave-linge sur EP. Cave : WC bouché.', 'wc+lavelinge+evier'],
      ['Appartement 1 : évier bouché. Appartement 2 : RAS au RDC. Étage : WC bouché.', '[WC appartement 2]+evier']));
    /* une installation suivie de son propre lieu est lue sans la tête, qui vaut encore pour la suite ; ni un rejet (« dans la cour »), ni le lieu d'autre chose (« les racines du jardin ») */
    await table('227 (T2, D4, son propre lieu)', [].concat(
      zl(['WC RDC', ET], ['RDC WC bouché. WC à l\'étage descellé.', '[WC RDC]+' + E], ['RDC WC bouché. WC bouché à l\'étage.', '[WC RDC]+' + E], ['RDC WC bouché. WC qui fuit à l\'étage.', '[WC RDC]+' + E]), zl(['WC du RDC', 'WC de l\'étage'], ['RDC WC bouché. WC de l\'étage descellé.', RD + '+[WC de l\'étage]']),
      ...[['WC extérieur', 'Extérieur'], ['WC de la cour', 'Cour'], ['WC du jardin', 'Jardin'], ['WC dépendance', 'Dépendance'], ['WC buanderie', 'Buanderie']].map(([l, t]) => zl([l, ET], [t + ' : WC bouché. WC à l\'étage bouché.', '[' + l + ']+' + E])),
      zl(ET, ...meme(EV1, 'RDC évier bouché. WC à l\'étage bouché.', 'RDC évier bouché. WC bouché à l\'étage.', 'Extérieur : évier bouché. WC à l\'étage bouché.', 'RDC évier bouché. WC (étage) bouché.', 'RDC : évier bouché, WC à l\'étage descellé.', 'RDC : évier bouché. WC non raccordé à l\'étage.', 'RDC : évier bouché. WC à reprendre à l\'étage.',
        'Étage évier bouché. WC rejeté dans la cour.', 'Étage évier bouché. WC sur EP à l\'extérieur.', 'Étage évier bouché. WC bouché par les racines du jardin.', 'Étage évier bouché. WC non raccordé au regard du jardin.'),
        ['Étage WC bouché. WC du RDC bouché.', E + '+wc'], ['RDC : évier bouché. Étage : baignoire bouchée. WC à reprendre à l\'extérieur.', 'wc+evier+sdb'], ['Étage WC bouché. Évier du RDC bouché. Douche fuyarde.', E + '+evier+sdb'],
        /* le lieu de la tête, répété */ ...meme(EV1, 'Étage : évier bouché. WC sur EP à l\'étage.', '1er étage : évier bouché. WC HS au 1er étage.', 'RDC : évier bouché. WC du 2e étage bouché. Étage : WC descellé.')),
      zl(WX, ['Extérieur : WC bouché. Lavabo bouché à l\'extérieur.', '[' + WX + ']+evier']), zl('WC de l\'appartement 2', ['Appartement 2 : évier bouché. WC de l\'appartement 2 descellé.', '[WC de l\'appartement 2]+evier']),
      zl(A1, ...meme(EA1, 'Appartement 2 évier bouché. WC de l\'appartement 1 HS.', 'Appartement 2 : évier bouché. WC de l\'appartement 1 HS.', 'Appartement 2 : évier bouché. WC bouché dans l\'appartement 1.')), zl('WC appartement 2', ['Appartement 2 évier bouché. WC HS dans l\'appartement 1.', 'wc+evier']),
      zl('WC et lavabo du garage', ['RDC évier bouché. WC et lavabo du garage bouchés.', '[WC et lavabo du garage]+evier']), zl('WC du RDC', ['RDC : WC bouché. Idem au garage.', RD + '+wc'], ['RDC : évier bouché. WC sur EP au RDC.', RD + '+evier']), zl('WC RDC', ['RDC WC bouché. WC sur EP à l\'étage.', '[WC RDC]+wc'])));
    /* « conforme, à l'exception du WC … », « Conforme. Cependant, … » : le lieu n'est pas vide ; « WC conforme », « WC non visité » : il l'est, si un autre a un défaut */
    await table('227 (T2, D5, exceptions et lieu en règle)', [].concat(
      zl(ET, ...meme(E, ...['à l\'exception du WC raccordé sur EP', 'exceptés les WC sur EP', 'exceptées les évacuations du WC sur EP', 'en dehors du WC sur EP', 'mis à part le WC sur EP', 'toutefois WC descellé', 'cependant WC descellé'].map(s => 'Étage : conforme, ' + s + '.'),
        'Étage : conforme. Cependant, WC descellé.', 'Étage : conforme. Seul le WC est descellé.', 'Étage : WC conforme.'),
        ...meme('wc', ...['conforme', 'RAS', 'OK', 'en bon état', 'sans anomalie', 'sur EU', 'non visité', '(conforme)', ': conforme', 'et évier conformes'].map(s => 'RDC : WC bouché. Étage : WC ' + s + '.')),
        ['RDC : WC bouché. Étage : WC conforme (mais descellé).', E + '+wc'], ['RDC : évier bouché. Étage : RAS (sauf WC bouché).', EV1], ['Étage : rien de conforme. WC sur EP, évier sur EP.', EV1]),
      zl(LGA, ['Garage : RAS, à l\'exception du lave-linge sur EP.', '[' + LGA + ']']), zl([ET, 'WC RDC'], ['RDC : conforme, à l\'exception du WC sur EP. Étage : RAS.', '[WC RDC]'])));
    /* un lieu en règle, réparé ou seulement vu ne range rien quand un autre a un défaut ; un mot qui n'en dit rien (« à revoir », « non accessible » : une non-conformité) le laisse compter */
    const ep = l => l.map(c => [c[0], c[1], c[2], Object.assign({}, c[3], {res: 'EP'})]), DC = 'Descente de la cour', GC = 'Grille de la cour', ici = s => ['RDC : évier bouché. Étage : WC ' + s + '.', 'Étage : WC ' + s + '. RDC : évier bouché.'];
    await table('227 (T2, D5, en règle, réparé ou vu)', [].concat(
      zl(ET, ...meme('evier', ...[].concat(...['bien raccordé', 'correctement raccordé', 'raccordé', 'raccordé à la boîte EU', 'raccordé au regard EU', 'raccordé à l\'égout', 'raccordé au tout-à-l\'égout', 'raccordé sur la chute EU', 'raccordé, conforme', 'évacué aux EU', 's\'évacue bien', 'EU', 'visité', 'testé OK',
        'testé : conforme', 'contrôlé, RAS', 'visité, RAS', 'testé au colorant, conforme', ': colorant vu dans la boîte EU', ': raccordement conforme', ': évacuation correcte', 'aux normes', 'conforme aux normes', 'en règle', 'en ordre', 'en service', 'correct', 'fonctionne bien', 'fonctionne correctement', 'étanche', 'neuf',
        'a été réparé', 'réparé', 'refait', 'remplacé', 'débouché', 'ne fuit plus', 'non bouché', 'plus sur EP', 'n\'a pas été visité', 'non contrôlé', 'conforme ce jour', 'mis aux normes'].map(ici)))),
      zl(ET, ...meme(EV1, ...[].concat(...['à revoir', 'à contrôler', 'non raccordé', 'mal raccordé', 'pas étanche', 'neuf mais bouché', 'neuf, bouché', 'conforme mais fuyard', 'testé, raccordé sur EP', 'testé : rejet dans la cour', 'raccordé à la descente', 'raccordé dans la gouttière', 'raccordé au regard EP',
        'raccordé au puisard', 'raccordé sur EU et EP', 'réparé, fuit encore', 'bien raccordé, descellé', 'raccordé aux EU, bouché', 'fonctionne mal', 'ne fonctionne plus', ': colorant vu dans la boîte EP', ': évacuation lente', 'sans siphon', 'pas aux normes', 'inaccessible'].map(ici)))),
      ep(zl(DC, ...meme('grilles', ...['conforme', 'bien raccordée', 'raccordée au réseau EP', 'raccordée au regard EP', 'testée OK', 'réparée', 'non visitée', 'plus sur EU'].map(s => 'Garage : grille bouchée. Cour : descente ' + s + '.')),
        ...meme('[' + DC + ']+grilles', ...['inaccessible', 'non accessible', 'pas accessible', 'non accessible, non visitable', 'non visitable', 'raccordée aux EU', 'raccordée au regard EU', 'raccordée au puisard'].map(s => 'Garage : grille bouchée. Cour : descente ' + s + '.')),
        ['Cour : descente inaccessible. Garage : grille bouchée.', '[' + DC + ']+grilles']))));
    /* ce qui suit un « RAS » : « reste… », « un seul défaut : … », « si ce n'est… », « sous réserve… », « sinon… » */
    await table('227 (T2, D5, ce qui reste)', zl(ET, ...meme(E, ...['si ce n\'est le WC sur EP', 'reste le WC sur EP', 'il reste le WC sur EP', 'un seul défaut : WC sur EP', 'une seule anomalie : WC sur EP', 'sous réserve du WC sur EP', 'sinon WC sur EP'].reduce((L, s) => L.concat('Étage : RAS, ' + s + '.', 'Étage : conforme, ' + s + '.',
      'Étage : RAS. ' + s.charAt(0).toUpperCase() + s.slice(1) + '.'), []))));
    /* une installation que la localisation répète ne compte pas aussi sur la ligne du formulaire ; dite ailleurs (« WC RDC »), si */
    await table('227 (T2, D7, installation répétée)', [].concat(
      zl(ET, ...['WC', 'Toilettes', 'Cuisine et WC', 'Étage, WC', 'WC à l\'étage', 'WC étage', 'Évier RDC, WC étage', 'WC de l\'étage et évier du RDC', 'Appartement 2, WC'].map(l => ['RDC : évier bouché. Étage : WC descellé.', EV1, l]), ['Étage : WC descellé.', E, 'WC'], ['RDC : évier bouché. Étage : WC descellé.', E + '+lavelinge+evier', 'Lave-linge'],
        ['RDC : WC bouché. Étage : WC descellé.', E + '+wc', 'WC'], ...['WC du RDC', 'WC RDC, WC étage'].map(l => ['RDC : évier bouché. Étage : WC descellé.', E + '+wc+evier', l]), ['Étage : WC descellé.', E + '+wc', 'WC RDC et WC étage']),
      zl(LGA, ['RDC : évier bouché. Garage : lave-linge sur EP.', '[' + LGA + ']+evier', 'Lave-linge']), zl('Douche à l\'étage', ...['Salle de bain', 'Douche'].map(l => ['RDC : évier bouché. Étage : douche bouchée.', '[Douche à l\'étage]+evier', l])),
      ep(zl(GC, ['Garage : siphon de sol bouché. Cour : grille cassée.', '[' + GC + ']+siphon_sol', 'Grille'], ['Garage : siphon de sol bouché. Cour : grille cassée.', '[' + GC + ']+grilles+siphon_sol', 'Grille du jardin']))));
    /* l'évier et la pièce (m235, Q51 b) : d'une zone à l'autre, et sous une seule tête, comme si toutes les lignes étaient du formulaire, sauf la pièce que nomme une ligne ajoutée */
    await table('228 (T3, évier et pièce)', [].concat(
      zl('Regard EU', ...meme('evier', ...['salle de bain conforme', 'salle de bain RAS', 'salle de bain OK', 'salle de bain sur EU', 'salle de bain non visitée', 'cuisine conforme'].map(s => 'RDC : évier bouché. Étage : ' + s + '.')),
        ...meme('evier+sdb', 'RDC : évier bouché. Étage : salle de bain bouchée.', 'Étage : évier et salle de bain bouchés. Idem au RDC.', ...['Appt. 2 : ', ...['Appt 2', 'Appt n° 2', 'Appt B', 'Logement B', '1° étage', 'Rez-de-jardin'].map(t => t + '\n')].map(t => t + 'salle de bain sur EP, évier bouché.')),
        ...meme('evier+sdb+cuisine', ...['Appartement 2', 'Logement 2', 'Étage 1'].map(t => t + '\ncuisine et salle de bain bouchées, lavabo sur EP.')),
        ['RDC : évier bouché. Étage : salle de bain, WC descellé.', 'wc+evier'], ['RDC : WC bouché. Étage : salle de bain conforme.', 'wc'], ['Étage : douche bouchée. RDC : fuite.', 'sdb+cuisine', 'Cuisine du RDC'],
        ...['Cuisine, salle de bain', 'Cuisine'].map(l => ['RDC : évier bouché. Étage : douche bouchée.', 'evier+sdb', l]), ...['Évier, salle de bain', 'Évier'].map(l => ['RDC : évier bouché. Étage : salle de bain bouchée.', 'evier+sdb', l])),
      zl(ET, ['RDC : évier bouché. Étage : salle de bain, WC descellé.', EV1], ['RDC : évier bouché. Étage : salle de bain conforme.', 'evier']), zl('Douche à l\'étage', ['RDC : évier bouché. Étage : douche bouchée.', '[Douche à l\'étage]+evier']),
      zl('Lave-vaisselle à l\'étage', ['RDC : évier bouché. Étage : lave-vaisselle bouché.', '[Lave-vaisselle à l\'étage]+evier']), zl('Douche de l\'appartement 1', ['Appartement 2 : WC non raccordé. Appartement 1 : douche à reprendre.', '[Douche de l\'appartement 1]+wc'])));
    /* l'essai au colorant : l'observation qui finit par « exutoire EP », « pollution du réseau EP », « liaison (lien) avec le réseau EP » ou « mélange avec les EP » est lue comme « connexion EP » (pieceFin) ; niée, douteuse,
       suivie d'autre chose, ou avec un mot des EU : comme avant */
    await table('229 (colorant)', [].concat(
      ...['Évier et salle de bain testés', 'Évier et salle de bain testés au colorant', 'Test au colorant de l\'évier et de la salle de bain', 'Colorant dans l\'évier et la salle de bain', 'Fluorescéine dans l\'évier et la salle de bain', 'Évier et salle de bain'].map(d =>
        [' : ', ', ', '. ', ' - '].reduce((L, s) => L.concat(tous('evier+sdb', ['exutoire : regard EP', 'exutoire EP', 'pollution du réseau EP', 'liaison avec le réseau EP', 'lien avec le réseau EP', 'mélange avec les EP'], d + s, '.')), [])),
      tous('evier+sdb', [' : EXUTOIRE EP', ', l\'exutoire : EP.', ' (exutoire : sur EP).', ', exutoire au réseau d\'eaux pluviales.', '. Exutoire : vers les EP.', '\nExutoire : EP', '\nPollution du réseau EP\n'], 'Évier et salle de bain testés'),
      tous('evier+cuisine', ['Évier et cuisine testés : exutoire EP.', 'Cuisine et lavabo testés. Liaison avec le réseau EP.']), tous('wc+evier+sdb', ['Lavabo, WC et salle de bain vérifiés (exutoire : au réseau EP).']),
      tous('evier', ['pas de liaison avec le réseau EP.', 'plus de liaison avec le réseau EP.', 'sans mélange avec les EP.', 'possible pollution du réseau EP.', 'suspicion de liaison avec le réseau EP.', 'vérifier la liaison avec le réseau EP.', 'pollution du réseau EP non constatée.',
        'pollution du réseau EP : non.', 'exutoire EP ?', 'exutoire EP et EU.', 'exutoire EP / EU.', 'exutoire EP. Exutoire EU.', 'exutoire EU. Exutoire EP.', 'exutoire EP, sauf la salle de bain.', 'exutoire EP, évier seulement.', 'exutoire EP - évier.', 'exutoire EP. Salle de bain conforme.',
        'évier exutoire EP, salle de bain RAS.'], 'Évier et salle de bain testés : '),
      tous('evier', ['Évier et salle de bain testés sur EU, exutoire EP.', 'Évier et salle de bain testés RAS, exutoire EP.', 'Évier bouché. Salle de bain RAS. Exutoire EP.', 'Évier : rien. Salle de bain : exutoire EP.', 'Évier de la salle de bain : exutoire EP.', 'Évier de la cuisine : pollution du réseau EP.'])));
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet'); /* m163 : formulaire complet rangé, le défaut étant le délesté */
    /* 201 (T4, D3) au constat (constatEval), sur une copie de la visite : WC, Lave-linge, Salle de bain, Cuisine et la ligne ajoutée comptés */
    const liees = (obs, aj, fige) => p.evaluate(([obs, aj, fige]) => { const T = window.__VT, v = Object.assign({}, T.S.visites[0], {constat: null});
      v.constat = T.constatEval(v, []).c;
      v.constat.rows.forEach(x => { if (['wc', 'lavelinge', 'sdb', 'cuisine'].indexOf(x.id) >= 0){ x.nb = '1'; x.raccord = 'EU_D'; } });
      if (aj) v.constat.rows.push({id: 'x1', groupe: 'EU', label: aj, std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []});
      if (fige){ v.constat.signeLe = '2026-12-01T08:00:00.000Z'; v.constat.fige = fige; }
      return T.constatEval(v, [{id: 'a-t4', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: obs, localisation: '', installation: '', categorie: 'autre'}])
        .rows.filter(x => x.anoms.length).map(x => x.r.id).join('+') || 'aucune'; }, [obs, aj, fige || null]);
    /* [nom, gel, règle : 0, m234 ; 1, m215 ; 2, m210 ; 3, d'avant m210] */
    const GELS = [['non signé', null, 0], ['signé avec la marque 5', {mep: 2, mots: 5, conf: {}}, 0], ['signé avec la marque 4 (v1.7.9)', {mep: 2, mots: 4, conf: {}}, 0], ['signé avec la marque 3 (m223 à v1.7.8)', {mep: 2, mots: 3, conf: {}}, 0], ['signé avec la marque 2 (m215 à m222)', {mep: 2, mots: 2, conf: {}}, 1],
      ['signé avec la marque 1 (m210 à v1.7.7)', {mep: 2, mots: 1, conf: {}}, 2], ['signé sans la marque des mots (avant m210)', {mep: 2, conf: {}}, 3], ['signé en v1.7.1', {conf: {}}, 3]];
    for (const [obs, aj, att] of [[WCX, 'W.C. extérieur', ['x1', 'wc', 'aucune', 'aucune']], [ETA, 'WC à l\'étage', ['x1', 'wc', 'wc', 'wc']], [DEUX, '', [WS, 'wc', WS, WS]], ['WC et SDB' + COM, '', [WS, 'wc', 'wc', 'wc']]]){
      for (const [nom, fige, k] of GELS){ const e = await liees(obs, aj, fige);
        R.ok(e === att[k], '201 (T4, D3) constat ' + nom + ', « ' + obs + ' »' + (aj ? ', ligne ajoutée « ' + aj + ' »' : '') + ' : anomalie liée à ' + e + (e === att[k] ? '' : ' (attendu ' + att[k] + ')')); }
    }
    /* 202 (T5) : constat de l'écran et PDF du constat ; WC, Salle de bain et la ligne ajoutée comptés et raccordés en EU direct, une anomalie a-m234 */
    const AJ = 'W.C. à l\'étage', LG = [['wc', 'WC'], ['sdb', 'Salle de bain'], ['x1', 'W.C. a l\'etage']], lire = sm => lireEvier(p, sm, LG);
    const auConstat = () => p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; window.__VT.render(); })
      .then(() => p.waitForSelector('[data-act="c-conf"][data-row="x1"]')).then(() => C.pause(p, 600));
    const poser = q => p.evaluate(async ([q, AJ]) => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee';
      if (!v.constat){ v.constat = T.constatEval(v, []).c; v.constat.rows.forEach(x => { if (x.id === 'wc' || x.id === 'sdb'){ x.nb = '1'; x.raccord = 'EU_D'; } });
        v.constat.rows.push({id: 'x1', groupe: 'EU', label: AJ, std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []}); }
      let a = T.S.anoms.find(x => x.id === 'a-m234'); if (!a) T.S.anoms.push(a = {id: 'a-m234', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', installation: '', categorie: 'autre', photos: [], photoNonRequise: true,
        localisation: '', preconisation: 'Reprendre l\'évacuation', createdAt: '2026-12-18T08:00:00.000Z', updatedAt: '2026-12-18T08:00:00.000Z'});
      delete a.arbitrer; Object.assign(a, q); await T.flushSaves(); }, [q, AJ]).then(auConstat);
    const TR = AJ + S, CAS = [['l\'anomalie « ' + TR + ' » : la ligne ajoutée « Non », « WC » et « Salle de bain » « Oui »', {observation: TR}, {wc: 'oui', sdb: 'oui', x1: 'non'}],
      ['« ' + DEUX + ' » : « WC » et « Salle de bain » « Non »', {observation: DEUX}, {wc: 'non', sdb: 'non', x1: 'oui'}],
      ['la même « à arbitrer » : « WC » et « Salle de bain » ni « Oui » ni « Non »', {observation: DEUX, arbitrer: true}, {wc: '', sdb: '', x1: 'oui'}]];
    for (const [nom, q, conf] of CAS){ await poser(q);
      const e = await lire(); R.ok(e.pret && bon(e, q.observation, conf), '202 (T5) croquis activé, ' + nom + ' (' + vuEvier(e) + ')');
      await reglageCroquis(p, false); const f = await lire(); R.ok(!f.pret && bon(f, q.observation, conf), '202 (T5) croquis désactivé, ' + nom + ' (' + vuEvier(f) + ')');
      await reglageCroquis(p, true); const g = await lire(true); R.ok(!g.pret && bon(g, q.observation, conf), '202 (T5) croquis absent (module retiré le temps de la lecture), ' + nom + ' (' + vuEvier(g) + ')'); }
    /* 201 (T4, D3) : éditeur de l'anomalie, signature, gels d'avant simulés, « Modifier » puis signer */
    const optionAuto = () => p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/a/a-m234'; })
      .then(() => p.waitForSelector('select[data-af="installation"]', {timeout: 10000})).then(() => C.pause(p, 300))
      .then(() => p.evaluate(() => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'aucune option'; }));
    const gelSimule = (mots, conf) => p.evaluate(async ([mots, conf]) => { const T = window.__VT, c = T.S.visites[0].constat;
      if (mots === null) delete c.fige.mots; else c.fige.mots = mots; Object.assign(c.fige.conf, conf); await T.flushSaves(); T.render(); }, [mots, conf]).then(() => C.pause(p, 600));
    const LIEE = lieeA(TR), NEUF = [{wc: 'oui', sdb: 'oui', x1: 'non'}, {wc: 'oui', sdb: 'oui', x1: LIEE}], AVANT = [{wc: 'non', sdb: 'oui', x1: 'oui'}, {wc: LIEE, sdb: 'oui', x1: 'oui'}];
    const SANS = [{wc: 'oui', sdb: 'oui', x1: 'oui'}, {wc: 'oui', sdb: 'oui', x1: 'oui'}];
    const suite = async (nom, mots, [conf, ecran], auto) => { await auConstat(); const e = await lire(), o = await optionAuto();
      R.ok(e.mots === mots && signeVu(e, conf, ecran) && o === auto, '201 (T4, D3) constat ' + nom + ' : rien n\'est dit changé ; éditeur de l\'anomalie : ' + JSON.stringify(o) + (o === auto ? '' : ' (attendu « ' + auto + ' »)') + ' (' + vuEvier(e) + ')'); };
    await poser({observation: TR}); const o0 = await optionAuto();
    R.ok(o0 === 'Automatique : ' + AJ, '201 (T4) éditeur de l\'anomalie « ' + TR + ' », constat non signé : ' + JSON.stringify(o0));
    await auConstat(); await signerAffiche(p); await suite('signé par cette version, marque des mots 5 depuis m240, « ' + AJ + ' » « non »', 5, NEUF, 'Automatique : ' + AJ);
    await auConstat(); await gelSimule(2, AVANT[0]); await suite('signé avec la marque 2 (simulé), « WC » « non »', 2, AVANT, 'Automatique : WC');
    await auConstat(); await gelSimule(1, SANS[0]); await suite('signé avec la marque 1 (simulé), aucune ligne liée', 1, SANS, 'Automatique, aucune trouvée');
    await auConstat(); await gelSimule(null, {}); await suite('signé sans la marque des mots (simulé), aucune ligne liée', 'absente', SANS, 'Automatique, aucune trouvée');
    await auConstat(); await modifierSigne(p); await signerAffiche(p); await suite('« Modifier » puis signé de nouveau, marque des mots 5', 5, NEUF, 'Automatique : ' + AJ);
  } catch (err){ R.ok(false, '198 à 202 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '198 à 202 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}
/* m234 (D4, T6) : les autres lecteurs d'une ligne ajoutée. Rappel de double compte donné quelle que soit l'écriture (203) ; la reprise du
   croquis retrouve la ligne saisie, sans en créer une seconde */
async function ligneAjouteeCroquis(){
  const aj = (id, label) => "c.rows.push({id: '" + id + "', groupe: 'EU', label: " + JSON.stringify(label) + ", std: false, nb: '1', raccord: '', conforme: '', methodes: []}); ";
  const dbl = x => x.ecarts.filter(t => /figure aussi au constat, sur sa propre ligne/.test(t)), objs = [['w', 'wc', -3, 0], ['l', 'lavelinge', 3, 0], ['B', 'boite', 0, -4, {res: 'EU'}]];
  for (const [nom, L] of [['', ['W.C. du rez-de-chaussée', 'Lavelinge du garage']], [', témoin', ['WC du rez-de-chaussée', 'Lave-linge du garage']]]){
    const e = await constatVu('203', objs, [['Tw', 'w', 'B'], ['Tl', 'l', 'B']], L.map((l, i) => aj('au' + (i + 1), l)).join('')), d = dbl(e);
    R.ok(d.length === 2 && L.every((l, i) => d[i].indexOf('« ' + l + ' » (1)') > 0), '203 (T6, D4' + nom + ') WC et lave-linge dessinés, lignes « ' + L.join(' » et « ') + ' » saisies à la main : ' + (d.join(' | ') || 'aucun double compte rappelé'));
  }
}
/* m234 (D7, T7) : visite non effectuée, « Je, soussigné » vide : le PDF n'imprime aucun nom, l'écran n'en montre ni n'en annonce plus (205) */
async function nomGris(){
  const A = await C.ouvrir(), p = A.p, GEN = 'nom du propriétaire ou de son représentant', NOM = 'Nom Fictif', AUT = 'Autre Nom Fictif, locataire';
  const nomImprime = L => { const i = L.findIndex(x => x[0] === 't' && /^Je, soussigné\s*$/.test(x[4])), n = L[i + 1]; return i < 0 ? null : n && n[0] === 't' && n[3] === L[i][3] ? n[4] : ''; };
  const lire = async (statut, contact) => {
    await p.evaluate(async ([statut, contact]) => { const T = window.__VT, v = T.S.visites[0]; v.statut = statut; v.contact = contact; if (!v.constat) v.constat = T.constatEval(v, []).c;
      location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; T.render(); await T.flushSaves(); }, [statut, contact]);
    await p.waitForSelector('[data-cf="soussigne"]'); await C.pause(p, 400);
    const e = await p.evaluate(() => { const i = document.querySelector('[data-cf="soussigne"]'); return [i.placeholder, i.value, [...document.querySelectorAll('p.muted.small')].map(x => x.textContent).filter(t => /sera imprimé/.test(t)).join(' | ')]; });
    for (const f of ['deleste', 'complet']){ await C.formeConstat(p, f); e.push(nomImprime(await C.relevePdf(p))); } return e; };
  try {
    await C.etudeEtDossier(p);
    for (const [statut, contact, nom, nonEff] of [['refus', {nom: NOM}, NOM, 1], ['absent', {nom: NOM}, NOM, 1], ['hors_zone', {rencontre: 'autre', rNom: 'Autre Nom Fictif', rQualite: 'Locataire'}, AUT, 1],
      ['visitee', {nom: NOM}, NOM], ['visitee', {rencontre: 'autre', rNom: 'Autre Nom Fictif', rQualite: 'Locataire'}, AUT], ['refus', {nom: NOM}, NOM, 1]]){
      const e = await lire(statut, contact), att = nonEff ? [GEN, '', '', null, ''] : [nom, '', 'Champ vide : « ' + nom + ' » sera imprimé, d\'après la fiche contact.', nom, nom];
      R.ok(JSON.stringify(e) === JSON.stringify(att), '205 (T7, D7' + (nonEff ? '' : ', témoin') + ') visite « ' + statut + ' », fiche contact « ' + nom + ' » : [texte gris, champ, phrase, nom au PDF délesté, au formulaire complet] '
        + JSON.stringify(e) + (JSON.stringify(e) === JSON.stringify(att) ? '' : ' (attendu ' + JSON.stringify(att) + ')'));
    }
    /* nom repris de la fiche contact, propriétaire ayant signé, fiche changée depuis : « Le nom imprimé reste… » visite effectuée seulement (aucun nom imprimé sinon) */
    for (const [statut, n] of [['refus', 0], ['absent', 0], ['hors_zone', 0], ['visitee', 1]]){
      await p.evaluate(async ([statut, nom, autre]) => { const T = window.__VT, v = T.S.visites[0], c = v.constat; v.statut = statut; v.contact = {nom: autre}; c.soussigne = nom; c.soussigneAuto = true;
        c.sigProp = document.createElement('canvas').toDataURL(); T.render(); await T.flushSaves(); }, [statut, NOM, 'Autre Nom Fictif']); await C.pause(p, 400);
      const x = await p.evaluate(() => [...document.querySelectorAll('p.muted.small')].filter(e => /Le nom imprimé reste celui/.test(e.textContent)).length);
      R.ok(x === n, '205 (T7, D7' + (n ? ', témoin' : '') + ') visite « ' + statut + ' », nom de la fiche changé après la signature du propriétaire : phrase « Le nom imprimé reste… » ' + x + ' fois (attendu ' + n + ')');
    }
    await p.evaluate(async nom => { const T = window.__VT, v = T.S.visites[0], c = v.constat; v.statut = 'refus'; v.contact = {nom}; delete c.soussigneAuto; delete c.sigProp; c.soussigne = ''; T.render(); await T.flushSaves(); }, NOM); await C.pause(p, 400);
    /* visite refusée, nom tapé : gardé dans le champ ; constat signé : le champ montre le nom gardé à la signature, comme avant */
    await p.fill('[data-cf="soussigne"]', 'Nom Fictif saisi'); await C.pause(p, 300); const t = await p.evaluate(async () => { await window.__VT.flushSaves(); window.__VT.render(); return document.querySelector('[data-cf="soussigne"]').value; });
    await p.fill('[data-cf="soussigne"]', ''); await signerAffiche(p);
    const s = await p.evaluate(() => { const i = document.querySelector('[data-cf="soussigne"]'); return [i.placeholder, i.value, i.disabled]; });
    R.ok(t === 'Nom Fictif saisi' && JSON.stringify(s) === JSON.stringify([GEN, NOM, true]), '205 (T7, témoin) visite refusée : nom tapé gardé dans le champ (' + JSON.stringify(t) + ') ; champ vidé puis constat signé : ' + JSON.stringify(s));
  } catch (err){ R.ok(false, '205 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '205 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m235 (section m235 de `.claude/conception-mineurs.md` ; réponse Q51 b du 23 déc. 2026, D5 et D6, T5 et T6) : une pièce énumérée à côté de
   l'évier ou du lavabo (« Évier et salle de bain ») garde sa ligne ; le rangement seul est vu dans ligneAjoutee (216 à 219). Constat
   (constatEval, copie de la visite) : non signé ou signé avec la marque 5 ou 4, la règle neuve ; marques 3, 2 et 1, sans marque, v1.7.1 : les
   lignes d'avant (220). Constat de l'écran et PDF, croquis activé, désactivé, absent (221). Éditeur « Automatique », signature (marque 5),
   marques 3, 2, 1 et aucune simulées, « Modifier » puis signer (222). Dossier fictif ; formulaire complet rangé (m163) */
async function evierEtPiece(){
  const A = await C.ouvrir(), p = A.p, AJ = 'Salle de bain à l\'étage', COM = 'Évier et salle de bain : évacuation commune percée', AJO = 'Évier et salle de bain à l\'étage sur EP', SIT = 'Évier de la salle de bain à l\'étage bouché';
  const lire = sm => lireEvier(p, sm, [['evier', 'Evier'], ['sdb', 'Salle de bain'], ['x1', 'Salle de bain a l\'etage']]);
  const aller = (suite, sel) => p.evaluate(suite => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + suite; window.__VT.render(); }, suite)
    .then(() => p.waitForSelector(sel, {timeout: 10000})).then(() => C.pause(p, 600));
  const auConstat = () => aller('/constat', '[data-act="c-conf"][data-row="x1"]');
  const optionAuto = () => aller('/a/a-m235', 'select[data-af="installation"]').then(() => p.evaluate(() => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'aucune option'; }));
  /* Évier, Salle de bain et la ligne ajoutée comptés et raccordés en EU direct, une anomalie a-m235 */
  const poser = q => p.evaluate(async ([q, AJ]) => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee';
    if (!v.constat){ v.constat = T.constatEval(v, []).c; v.constat.rows.forEach(x => { if (x.id === 'evier' || x.id === 'sdb'){ x.nb = '1'; x.raccord = 'EU_D'; } });
      v.constat.rows.push({id: 'x1', groupe: 'EU', label: AJ, std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []}); }
    let a = T.S.anoms.find(x => x.id === 'a-m235'); if (!a) T.S.anoms.push(a = {id: 'a-m235', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', installation: '', categorie: 'autre', photos: [], photoNonRequise: true,
      localisation: '', preconisation: 'Reprendre l\'évacuation', createdAt: '2026-12-23T08:00:00.000Z', updatedAt: '2026-12-23T08:00:00.000Z'});
    delete a.arbitrer; Object.assign(a, q); await T.flushSaves(); }, [q, AJ]).then(auConstat);
  /* gel d'une signature d'avant simulé sur celui de cette version : marque des mots (null : retirée) et réponses des lignes */
  const gelSimule = (mots, conf) => p.evaluate(async ([mots, conf]) => { const T = window.__VT, c = T.S.visites[0].constat;
    if (mots === null) delete c.fige.mots; else c.fige.mots = mots; Object.assign(c.fige.conf, conf); await T.flushSaves(); T.render(); }, [mots, conf]).then(() => C.pause(p, 600));
  try {
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet');
    /* 220 (T5, D5) : [nom, gel, règle : 0, m235 ; 1, m148 à m234 ; 2, v1.7.1] ; [observation, ligne ajoutée, attendu par règle] ; WC, Évier, Salle de bain et Cuisine comptés */
    const liees = (obs, aj, fige) => p.evaluate(([obs, aj, fige]) => { const T = window.__VT, v = Object.assign({}, T.S.visites[0], {constat: null});
      v.constat = T.constatEval(v, []).c;
      v.constat.rows.forEach(x => { if (['wc', 'evier', 'sdb', 'cuisine'].indexOf(x.id) >= 0){ x.nb = '1'; x.raccord = 'EU_D'; } });
      if (aj) v.constat.rows.push({id: 'x1', groupe: 'EU', label: aj, std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []});
      if (fige){ v.constat.signeLe = '2026-12-01T08:00:00.000Z'; v.constat.fige = fige; }
      return T.constatEval(v, [{id: 'a-t5', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: obs, localisation: '', installation: '', categorie: 'autre'}])
        .rows.filter(x => x.anoms.length).map(x => x.r.id).join('+') || 'aucune'; }, [obs, aj, fige || null]);
    const GELS = [['non signé', null, 0], ['signé avec la marque 5', {mep: 3, mots: 5, conf: {}}, 0], ['signé avec la marque 4 (v1.7.9)', {mep: 3, mots: 4, conf: {}}, 0], ['signé avec la marque 3 (m223 à v1.7.8)', {mep: 3, mots: 3, conf: {}}, 1], ['signé avec la marque 2 (m215 à m222)', {mep: 2, mots: 2, conf: {}}, 1],
      ['signé avec la marque 1 (m210 à v1.7.7)', {mep: 2, mots: 1, conf: {}}, 1], ['signé sans la marque des mots (avant m210)', {mep: 2, conf: {}}, 1], ['signé en v1.7.1', {conf: {}}, 2]];
    for (const [obs, aj, att] of [[COM, '', ['evier+sdb', 'evier', 'evier+sdb']], ['Salle de bain et lavabo sur EP', '', ['evier+sdb', 'evier', 'evier']], ['Évier, salle de bain et WC raccordés aux EP', '', ['wc+evier+sdb', 'wc+evier', 'wc+evier+sdb']],
      [AJO, AJ, ['evier+x1', 'evier', 'evier+sdb']], ['Évier de la salle de bain bouché', '', ['evier', 'evier', 'evier+sdb']]]){
      for (const [nom, fige, k] of GELS){ const e = await liees(obs, aj, fige);
        R.ok(e === att[k], '220 (T5, D5) constat ' + nom + ', « ' + obs + ' »' + (aj ? ', ligne ajoutée « ' + aj + ' »' : '') + ' : anomalie liée à ' + e + (e === att[k] ? '' : ' (attendu ' + att[k] + ')')); }
    }
    /* 221 (T6, D6) : constat de l'écran et PDF du constat */
    for (const [nom, q, conf] of [['« ' + COM + ' » : « Évier » et « Salle de bain » « Non »', {observation: COM}, {evier: 'non', sdb: 'non', x1: 'oui'}],
      ['la même « à arbitrer » : les deux lignes ni « Oui » ni « Non »', {observation: COM, arbitrer: true}, {evier: '', sdb: '', x1: 'oui'}],
      ['témoin « ' + SIT + ' » : « Évier » seul « Non »', {observation: SIT}, {evier: 'non', sdb: 'oui', x1: 'oui'}],
      ['« ' + AJO + ' » : « Évier » et la ligne ajoutée « Non »', {observation: AJO}, {evier: 'non', sdb: 'oui', x1: 'non'}]]){ await poser(q);
      const e = await lire(); R.ok(e.pret && bon(e, q.observation, conf), '221 (T6) croquis activé, ' + nom + ' (' + vuEvier(e) + ')');
      await reglageCroquis(p, false); const f = await lire(); R.ok(!f.pret && bon(f, q.observation, conf), '221 (T6, D6) croquis désactivé, ' + nom + ' (' + vuEvier(f) + ')');
      await reglageCroquis(p, true); const g = await lire(true); R.ok(!g.pret && bon(g, q.observation, conf), '221 (T6, D6) croquis absent (module retiré le temps de la lecture), ' + nom + ' (' + vuEvier(g) + ')'); }
    /* 222 (T5, D5) : éditeur de l'anomalie, signature, gels d'avant simulés, « Modifier » puis signer */
    const LIEE = lieeA(AJO), NEUF = {evier: 'non', sdb: 'oui', x1: 'non'}, AVANT = {evier: 'non', sdb: 'oui', x1: 'oui'}, ecran = c => ({evier: LIEE, sdb: 'oui', x1: c.x1 === 'non' ? LIEE : 'oui'});
    const suite = async (nom, mots, conf, auto) => { await auConstat(); const e = await lire(), o = await optionAuto();
      R.ok(e.mots === mots && signeVu(e, conf, ecran(conf)) && o === auto, '222 (T5, D5) constat ' + nom + ' : rien n\'est dit changé ; éditeur de l\'anomalie : ' + JSON.stringify(o) + (o === auto ? '' : ' (attendu « ' + auto + ' »)') + ' (' + vuEvier(e) + ')'); };
    const o0 = await optionAuto(); R.ok(o0 === 'Automatique : ' + AJ, '222 (T5) éditeur de l\'anomalie « ' + AJO + ' », constat non signé : ' + JSON.stringify(o0));
    await auConstat(); await signerAffiche(p); await suite('signé par cette version, marque des mots 5, « ' + AJ + ' » « non »', 5, NEUF, 'Automatique : ' + AJ);
    for (const mots of [3, 2, 1, null]){ await auConstat(); await gelSimule(mots, AVANT);
      await suite((mots ? 'signé avec la marque ' + mots : 'signé sans la marque des mots') + ' (simulé), « Évier » seul « non »', mots || 'absente', AVANT, 'Automatique : Évier'); }
    await auConstat(); await modifierSigne(p); await signerAffiche(p); await suite('« Modifier » puis signé de nouveau, marque des mots 5', 5, NEUF, 'Automatique : ' + AJ);
  } catch (err){ R.ok(false, '220 à 222 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '220 à 222 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m235, reprise du 24 déc. 2026 (défaut bloquant de la première version ; section m235) : un mot que la règle ne connaît pas, suivi d'une parenthèse, y levait
   une exception ; le constat, l'éditeur de l'anomalie, la liste de l'étude, les exports et les PDF ne s'ouvraient plus (224). Filet : la règle échoue exprès
   (pieceLue, dans la page servie) ; tout s'ouvre, l'anomalie va à la ligne « Évier » seule, comme en v1.7.8, et l'erreur est dite à la console (225).
   Dossier fictif ; Évier, Salle de bain et Cuisine comptés, formulaire complet */
async function evierEtPieceErreur(){
  const A = await C.ouvrir(), p = A.p, LG = [['evier', 'Evier'], ['sdb', 'Salle de bain'], ['cuisine', 'Cuisine']], SEUL = {evier: 'non', sdb: 'oui', cuisine: 'oui'};
  const aller = async (h, voir) => { await p.evaluate(h => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + h.replace('$V', v.id); }, h); await C.pause(p, 700); return p.evaluate(voir); };
  /* l'anomalie obs, par tous les écrans et toutes les sorties */
  const partout = async (num, obs) => {
    await aller('/v/$V', () => 0);
    await p.evaluate(async obs => { const T = window.__VT; T.S.anoms.find(x => x.id === 'a-m235').observation = obs; await T.flushSaves(); }, obs);
    const c = await aller('/v/$V/constat', () => !!document.querySelector('[data-act="c-conf"][data-row="evier"]'));
    const e = await lireEvier(p, false, LG).catch(x => String(x && x.message).split('\n')[0]);
    R.ok(c && !!e.pdf && bon(e, obs, SEUL), num + ' « ' + obs + ' », constat ouvert et imprimé, « Évier » seul « Non » (' + (c ? 'ouvert' : 'pas ouvert') + ', ' + (e.pdf ? vuEvier(e) : e) + ')');
    const o = await aller('/v/$V/a/a-m235', () => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'pas ouvert'; });
    const l = await aller('', () => document.querySelectorAll('.vrow').length);
    const s = await p.evaluate(async () => { const T = window.__VT, S = T.S, F = {CSV: () => T.etudeCsv(S.etude, S.visites, S.anoms), Excel: () => T.recapXlsx(S.etude, S.visites, S.anoms), fiche: () => T.fichePdfBlob(S.visites[0]), rappels: () => T.issuesOf(S.visites[0], S.anoms), étude: () => T.exportEtude()}, D = window.__VT_SAVE, ko = [];
      window.__VT_SAVE = async () => true;
      try { for (const k in F){ try { if (!await F[k]()) ko.push(k + ' : rien'); } catch (x){ ko.push(k + ' : ' + x.message); } } } finally { window.__VT_SAVE = D; } return ko.join(' | ') || 'faits'; });
    R.ok(o === 'Automatique : Évier' && l === 1 && s === 'faits', num + ' « ' + obs + ' », éditeur de l\'anomalie : ' + JSON.stringify(o) + ' ; liste de l\'étude : ' + l + ' dossier ; rappels, fiche, CSV, Excel, étude exportée : ' + s);
  };
  try {
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet');
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; v.constat = T.constatEval(v, []).c;
      v.constat.rows.forEach(x => { if (['evier', 'sdb', 'cuisine'].indexOf(x.id) >= 0){ x.nb = '1'; x.raccord = 'EU_D'; } });
      const a = {id: 'a-m235', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', installation: '', categorie: 'autre', photos: [], photoNonRequise: true, observation: 'Évier bouché', localisation: '', preconisation: 'Reprendre l\'évacuation',
        createdAt: '2026-12-24T08:00:00.000Z', updatedAt: '2026-12-24T08:00:00.000Z'};
      T.S.anoms.push(a); await T.DB.put('visites', v); await T.DB.put('anomalies', a); await T.flushSaves(); });
    for (const obs of ['Évier bouché. Cuisine et purge (chaudière) sur EP', 'Salle de bain, WC et travaux (devis). Évier bouché', 'Cuisine et ballon (chaudière), évier bouché', 'Évier bouché. Salle de bain + condensat (chaudière) sur EP', 'Évier bouché. Cuisine et garage (voir photo)']) await partout('224', obs);
    /* 225 : la page servie avec une règle qui échoue */
    await A.ctx.route('**/index.html', async r => { const x = await r.fetch(); await r.fulfill({response: x, body: (await x.text()).replace(/function pieceLue\([^)]*\)\{/, '$& throw new Error(\'essai du filet\');')}); });
    const n = A.erreurs.length; await aller('/v/$V', () => 0); await p.reload(); await p.waitForFunction(() => window.__VT && window.__VT.S.visites.length === 1 && window.__VT.S.anoms.length === 1, null, {timeout: 15000}); await C.pause(p, 600);
    await partout('225 (filet)', 'Évier et salle de bain sur EP');
    const dites = A.erreurs.filter((t, i) => i >= n && /^console : m235 Error: essai du filet/.test(t)); dites.forEach(t => A.erreurs.splice(A.erreurs.indexOf(t), 1));
    R.ok(dites.length > 0, '225 (filet) l\'erreur de la règle est dite à la console (' + dites.length + ' fois)');
  } catch (err){ R.ok(false, '224, 225 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '224, 225 : aucune autre erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m240 (section m240 de `.claude/conception-mineurs.md`, D10, T4 et T5) : une anomalie qui dit plusieurs lieux en tête de phrase (« RDC : évier bouché.
   Étage : WC descellé. ») se range lieu par lieu ; le rangement seul est vu dans ligneAjoutee (226 à 229). Constat (constatEval, copie de la visite) :
   non signé ou signé avec la marque 5, la règle neuve ; marques 4, 3, 2 et 1, sans marque, v1.7.1 : les lignes d'avant (230). Constat de l'écran et PDF,
   croquis activé, désactivé, absent ; rappel de double compte (vcAutresDouble) inchangé (231). Éditeur « Automatique », signature (marque 5), marques 4,
   3, 2, 1 et aucune simulées, « Modifier » puis signer (232). Filet : la coupe échoue exprès (anomZones, dans la page servie), l'observation est lue en
   entier, comme avant, et l'erreur est dite à la console (233). Dossier fictif ; formulaire complet rangé (m163) */
async function lieuxEnTete(){
  const A = await C.ouvrir(), p = A.p, AJ = 'W.C. à l\'étage', DEUX = 'RDC : évier bouché. Étage : WC descellé.', MEME = 'RDC : WC bouché. Étage : WC descellé.', RAS = 'Étage : RAS. WC bouché.';
  const lire = sm => lireEvier(p, sm, [['wc', 'WC'], ['evier', 'Evier'], ['x1', 'W.C. a l\'etage']]);
  const aller = (suite, sel) => p.evaluate(suite => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + suite; window.__VT.render(); }, suite)
    .then(() => p.waitForSelector(sel, {timeout: 10000})).then(() => C.pause(p, 600));
  const auConstat = () => aller('/constat', '[data-act="c-conf"][data-row="x1"]');
  const optionAuto = () => aller('/a/a-m240', 'select[data-af="installation"]').then(() => p.evaluate(() => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'aucune option'; }));
  /* WC, Évier et la ligne ajoutée comptés et raccordés en EU direct, une anomalie a-m240 */
  const poser = q => p.evaluate(async ([q, AJ]) => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee';
    if (!v.constat){ v.constat = T.constatEval(v, []).c; v.constat.rows.forEach(x => { if (x.id === 'wc' || x.id === 'evier'){ x.nb = '1'; x.raccord = 'EU_D'; } });
      v.constat.rows.push({id: 'x1', groupe: 'EU', label: AJ, std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []}); }
    let a = T.S.anoms.find(x => x.id === 'a-m240'); if (!a) T.S.anoms.push(a = {id: 'a-m240', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', installation: '', categorie: 'autre', photos: [], photoNonRequise: true,
      localisation: '', preconisation: 'Reprendre l\'évacuation', createdAt: '2026-12-25T08:00:00.000Z', updatedAt: '2026-12-25T08:00:00.000Z'});
    delete a.arbitrer; Object.assign(a, q); await T.flushSaves(); await T.DB.put('visites', v); await T.DB.put('anomalies', a); }, [q, AJ]).then(auConstat);
  /* gel d'une signature d'avant simulé sur celui de cette version : marque des mots (null : retirée) et réponses des lignes */
  const gelSimule = (mots, conf) => p.evaluate(async ([mots, conf]) => { const T = window.__VT, c = T.S.visites[0].constat;
    if (mots === null) delete c.fige.mots; else c.fige.mots = mots; Object.assign(c.fige.conf, conf); await T.flushSaves(); T.render(); }, [mots, conf]).then(() => C.pause(p, 600));
  try {
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet');
    /* 230 (T4, D10) : [nom, gel, règle : 0, m240 ; 1, m235 ; 2, m234 ; 3, d'avant ; 4, v1.7.1] ; [observation, ligne ajoutée, attendu par règle] ; WC, Évier, Salle de bain et Cuisine comptés */
    const liees = (obs, aj, fige) => p.evaluate(([obs, aj, fige]) => { const T = window.__VT, v = Object.assign({}, T.S.visites[0], {constat: null});
      v.constat = T.constatEval(v, []).c;
      v.constat.rows.forEach(x => { if (['wc', 'evier', 'sdb', 'cuisine'].indexOf(x.id) >= 0){ x.nb = '1'; x.raccord = 'EU_D'; } });
      if (aj) v.constat.rows.push({id: 'x1', groupe: 'EU', label: aj, std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []});
      if (fige){ v.constat.signeLe = '2026-12-01T08:00:00.000Z'; v.constat.fige = fige; }
      return T.constatEval(v, [{id: 'a-t4', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: obs, localisation: '', installation: '', categorie: 'autre'}])
        .rows.filter(x => x.anoms.length).map(x => x.r.id).join('+') || 'aucune'; }, [obs, aj, fige || null]);
    const GELS = [['non signé', null, 0], ['signé avec la marque 5', {mep: 3, mots: 5, conf: {}}, 0], ['signé avec la marque 4 (m235, v1.7.9)', {mep: 3, mots: 4, conf: {}}, 1], ['signé avec la marque 3 (m223 à v1.7.8)', {mep: 3, mots: 3, conf: {}}, 2],
      ['signé avec la marque 2 (m215 à m222)', {mep: 2, mots: 2, conf: {}}, 3], ['signé avec la marque 1 (m210 à v1.7.7)', {mep: 2, mots: 1, conf: {}}, 3], ['signé sans la marque des mots (avant m210)', {mep: 2, conf: {}}, 3], ['signé en v1.7.1', {conf: {}}, 4]];
    for (const [obs, aj, att] of [[DEUX, 'WC à l\'étage', ['evier+x1', 'wc+evier', 'wc+evier', 'wc+evier', 'wc+evier']], [MEME, 'WC à l\'étage', ['wc+x1', 'wc', 'wc', 'wc', 'wc']], [RAS, 'WC à l\'étage', ['wc', 'x1', 'x1', 'wc', 'wc']],
      ['Extérieur : WC bouché', 'W.C. extérieur', ['x1', 'wc', 'wc', 'wc', 'wc']], ['RDC : évier bouché. Étage : salle de bain bouchée.', '', ['evier+sdb', 'evier+sdb', 'evier', 'evier', 'evier+sdb']],
      ['Évier et salle de bain testés : exutoire EP.', '', ['evier+sdb', 'evier', 'evier', 'evier', 'evier+sdb']]]){
      for (const [nom, fige, k] of GELS){ const e = await liees(obs, aj, fige);
        R.ok(e === att[k], '230 (T4, D10) constat ' + nom + ', « ' + obs + ' »' + (aj ? ', ligne ajoutée « ' + aj + ' »' : '') + ' : anomalie liée à ' + e + (e === att[k] ? '' : ' (attendu ' + att[k] + ')')); }
    }
    /* 231 (T5) : constat de l'écran et PDF du constat */
    for (const [nom, q, conf] of [['« ' + DEUX + ' » : « Évier » et la ligne ajoutée « Non », « WC » « Oui »', {observation: DEUX}, {wc: 'oui', evier: 'non', x1: 'non'}],
      ['la même « à arbitrer » : « Évier » et la ligne ajoutée ni « Oui » ni « Non »', {observation: DEUX, arbitrer: true}, {wc: 'oui', evier: '', x1: ''}],
      ['« ' + MEME + ' » : « WC » et la ligne ajoutée « Non »', {observation: MEME}, {wc: 'non', evier: 'oui', x1: 'non'}],
      ['« ' + RAS + ' » : « WC » seul « Non »', {observation: RAS}, {wc: 'non', evier: 'oui', x1: 'oui'}]]){ await poser(q);
      const e = await lire(); R.ok(e.pret && bon(e, q.observation, conf), '231 (T5) croquis activé, ' + nom + ' (' + vuEvier(e) + ')');
      await reglageCroquis(p, false); const f = await lire(); R.ok(!f.pret && bon(f, q.observation, conf), '231 (T5) croquis désactivé, ' + nom + ' (' + vuEvier(f) + ')');
      await reglageCroquis(p, true); const g = await lire(true); R.ok(!g.pret && bon(g, q.observation, conf), '231 (T5) croquis absent (module retiré le temps de la lecture), ' + nom + ' (' + vuEvier(g) + ')'); }
    /* 232 (T4, D10) : éditeur de l'anomalie, signature, gels d'avant simulés, « Modifier » puis signer */
    const LIEE = lieeA(DEUX), NEUF = {wc: 'oui', evier: 'non', x1: 'non'}, AVANT = {wc: 'non', evier: 'non', x1: 'oui'}, ecran = c => Object.fromEntries(Object.keys(c).map(k => [k, c[k] === 'non' ? LIEE : 'oui']));
    const suite = async (nom, mots, conf, auto) => { await auConstat(); const e = await lire(), o = await optionAuto();
      R.ok(e.mots === mots && signeVu(e, conf, ecran(conf)) && o === auto, '232 (T4, D10) constat ' + nom + ' : rien n\'est dit changé ; éditeur de l\'anomalie : ' + JSON.stringify(o) + (o === auto ? '' : ' (attendu « ' + auto + ' »)') + ' (' + vuEvier(e) + ')'); };
    await poser({observation: DEUX}); const o0 = await optionAuto(); R.ok(o0 === 'Automatique : ' + AJ, '232 (T4) éditeur de l\'anomalie « ' + DEUX + ' », constat non signé : ' + JSON.stringify(o0));
    await auConstat(); await signerAffiche(p); await suite('signé par cette version, marque des mots 5, « Évier » et « ' + AJ + ' » « non »', 5, NEUF, 'Automatique : ' + AJ);
    for (const mots of [4, 3, 2, 1, null]){ await auConstat(); await gelSimule(mots, AVANT);
      await suite((mots ? 'signé avec la marque ' + mots : 'signé sans la marque des mots') + ' (simulé), « WC » et « Évier » « non »', mots || 'absente', AVANT, 'Automatique : WC'); }
    await auConstat(); await modifierSigne(p); await signerAffiche(p); await suite('« Modifier » puis signé de nouveau, marque des mots 5', 5, NEUF, 'Automatique : ' + AJ);
    /* 233 : la page servie avec une coupe qui échoue ; constat non signé */
    await auConstat(); await modifierSigne(p); await poser({observation: DEUX});
    await A.ctx.route('**/index.html', async r => { const x = await r.fetch(); await r.fulfill({response: x, body: (await x.text()).replace(/function anomZones\([^)]*\)\{/, '$& throw new Error(\'essai du filet\');')}); });
    const n = A.erreurs.length; await aller('', 'body'); await p.reload(); await p.waitForFunction(() => window.__VT && window.__VT.S.visites.length === 1 && window.__VT.S.anoms.length === 1, null, {timeout: 15000}); await C.pause(p, 600);
    await auConstat(); const e3 = await lire(), o3 = await optionAuto();
    R.ok(bon(e3, DEUX, AVANT) && o3 === 'Automatique : WC', '233 (filet) « ' + DEUX + ' », constat ouvert et imprimé, « WC » et « Évier » « Non » comme avant ; éditeur de l\'anomalie : ' + JSON.stringify(o3) + ' (' + vuEvier(e3) + ')');
    const dites = A.erreurs.filter((t, i) => i >= n && /^console : m240 Error: essai du filet/.test(t)); dites.forEach(t => A.erreurs.splice(A.erreurs.indexOf(t), 1));
    R.ok(dites.length > 0, '233 (filet) l\'erreur de la règle est dite à la console (' + dites.length + ' fois)');
  } catch (err){ R.ok(false, '230 à 233 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '230 à 233 : aucune autre erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
  /* 231 (T5) : un WC dessiné, « WC du RDC » saisi à la main : le rappel de double compte est le même avec l'anomalie, liée aux deux lignes */
  const D = []; for (const obs of ['', MEME]) D.push((await constatVu('231', [['w', 'wc', -3, 0], ['B', 'boite', 0, -4, {res: 'EU'}]], [['Tw', 'w', 'B']], "c.rows.push({id: 'au1', groupe: 'EU', label: 'WC du RDC', std: false, nb: '1', raccord: '', conforme: '', methodes: []}); "
    + (obs ? "T.S.anoms.push({id: 'a-dbl', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: " + JSON.stringify(obs) + ", localisation: '', installation: '', categorie: 'autre', photos: [], photoNonRequise: true}); " : '')))
    .ecarts.filter(t => /figure aussi au constat, sur sa propre ligne/.test(t)));
  R.ok(D[0].length === 1 && String(D[0]) === String(D[1]), '231 (T5) WC dessiné, ligne « WC du RDC » saisie à la main, sans anomalie puis avec « ' + MEME + ' » : même rappel de double compte (' + D.map(d => d.join(' | ') || 'aucun').join(' ; ') + ')');
}

/* m241 : lignes où anomRows range l'anomalie d'un constat non signé : [observation, attendu, localisation, lignes ajoutées] ; toutes les lignes comptées ; res : réseau, celui des lignes ajoutées aussi */
const rangees = async (p, num, cas, res) => {
  const vu = await p.evaluate(([cas, res]) => { const T = window.__VT, L = (id, groupe, label, std) => ({id, groupe, label, std, nb: '1', raccord: '', conforme: '', methodes: []});
    const F = [['wc', 'EU', 'WC'], ['lavelinge', 'EU', 'Lave-linge'], ['evier', 'EU', 'Évier'], ['sdb', 'EU', 'Salle de bain (douche ou baignoire et lavabo)'], ['cuisine', 'EU', 'Cuisine (évier, lave-vaisselle)'],
      ['siphon', 'EU', 'Siphon de garage'], ['gout_av', 'EP', 'Gouttière(s) avant'], ['gout_ar', 'EP', 'Gouttière(s) arrière'], ['grilles', 'EP', 'Grilles'], ['siphon_sol', 'EP', 'Siphon de sol']].map(([id, g, l]) => L(id, g, l, true));
    return cas.map(([obs, att, loc, aj]) => T.anomRows({rows: F.concat((aj || []).map((l, i) => L('x' + (i + 1), res, l, false)))}, {reseau: res, observation: obs, localisation: loc || '', installation: ''})
      .map(r => r.std ? r.id : '[' + r.label + ']').join('+') || 'aucune'); }, [cas, res]);
  cas.forEach(([obs, att, loc, aj], i) => R.ok(vu[i] === att, num + ' « ' + obs.replace(/\n/g, '⏎') + ' »' + (loc ? ', localisation « ' + loc + ' »' : '') + (aj ? ', ligne ajoutée « ' + aj.join(' », « ') + ' »' : '') + ', ' + res
    + ' : ' + vu[i] + (vu[i] === att ? '' : ' (attendu ' + att + ')')));
};
/* 248 (T4) : n phrases comprises en entier, au hasard (graine g) : {obs, loc, att} ; un mot étranger glissé dans la phrase de la descente, ou dans la localisation quand elle seule dit le côté : {obs2, loc2, mot} ; une phrase à part : {obs3} */
const phrasesComprises = (n, g) => {
  const D = ['Descente', 'Descente EP', 'Gouttière', 'La descente', 'Descente d\'eaux pluviales', 'Chute EP', 'Descente EP n°2', 'Descente PVC', 'Descente fonte'], AV = 'gout_av', AR = 'gout_ar',
    C = [['à l\'avant', AV], ['à l\'arrière', AR], ['en façade avant', AV], ['façade arrière', AR], ['côté rue', AV], ['côté jardin', AR], ['sur l\'arrière', AR], ['partie avant', AV], ['à l\'avant et à l\'arrière', AV + '+' + AR], ['avant', AV], ['arrière', AR]],
    E = ['bouchée', 'percée', 'cassée', 'obstruée', 'déboîtée', 'fissurée', 'encombrée', 'hors service', 'non visitable', 'non raccordée', 'raccordée au réseau EU', 'raccordée sur EU', 'mal fixée', 'pleine de feuilles', 'qui déborde'], O = ['grille bouchée', 'regard plein', 'siphon cassé', 'tampon cassé'],
    MOTS = ('lucarne cour trottoir allée garage cave sous-sol parking muret clôture portail escalier perron marquise pelouse potager piscine bassin mare talus haie arbre lierre feuilles mousse boue gravier sable dalle carrelage enrobé pavé béton parpaing brique enduit crépi '
      + 'peinture bardage tuile ardoise faîtage chéneau noue solin gouttereau linteau seuil fenêtre porte volet store vitre chaudière cheminée conduit hotte ventilation radiateur coffret câble prise interrupteur antenne parabole chauffe-eau vanne flexible manchon colorant fumée flaque humidité trace odeur bruit refoulement '
      + 'infiltration prévoir créer déplacer supprimer possible voisin locataire propriétaire commune étage palier grenier comble').split(' '), A_PART = ['Voir photo.', 'Regard cassé.', 'Lucarne fissurée.', 'Accès difficile.'];
  const h = m => { g = (g + 0x6D2B79F5) | 0; let x = Math.imul(g ^ (g >>> 15), 1 | g); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return Math.floor(((x ^ (x >>> 14)) >>> 0) / 4294967296 * m); }, un = T => T[h(T.length)];
  return Array.from({length: n}, () => { const d = un(D), [c, att] = un(C), e = un(E), o = un(O), k = h(8), gl = t => { const m = t.split(' '); m.splice(h(m.length + 1), 0, mot); return m.join(' '); }, mot = un(MOTS), g1 = c.charAt(0).toUpperCase() + c.slice(1);
    const debut = k === 6 ? o + '. ' : '', ph = [d + ' ' + c + ' ' + e, d + ' ' + c + ' : ' + e, d + ' ' + e + ' ' + c, g1 + ', ' + d + ' ' + e, g1 + ' : ' + d + ' ' + e, d + ' ' + e, g1 + ', ' + d + ' ' + e, d + ' ' + c + ' ' + e + ', ' + o][k], loc = k === 5 ? g1 + un(['', '.']) : '', dansLoc = k === 5 && h(2);
    return {obs: debut + ph, loc, att, mot, obs2: debut + (dansLoc ? ph : gl(ph)), loc2: dansLoc ? gl(loc) : loc, obs3: debut + ph + '. ' + un(A_PART)}; });
};
/* m241 (section m241 de `.claude/conception-mineurs.md`, D1 à D8, F1 à F9 ; Q60 a du 23 déc. 2026) : eaux pluviales, le côté de la descente. Une
   descente, une gouttière, une chute EP ou « les EP » dites « à l'avant », « en façade arrière », « côté rue », « côté jardin », ou placées sous une
   tête de phrase (« Façade avant : descente obstruée »), se rangent à « Gouttière(s) avant » ou « Gouttière(s) arrière » (234) ; ni le temps (« avant
   travaux »), ni le côté d'un autre ouvrage (235) ; « EP arrière », « côté rue », « côté jardin » (236) ; la localisation (237) ; lignes ajoutées à la
   main (238). Le côté d'une destination (« raccordée au réseau EU côté rue ») cède à la localisation (237). Constat (constatEval, copie de la visite) :
   non signé ou signé avec la marque 5, la règle neuve ; marques 4, 3, 2 et 1, sans marque, v1.7.1 : les lignes d'avant (239). Constat de l'écran et
   PDF, croquis activé, désactivé, absent (240, 248, 249, 250). Éditeur « Automatique », signature, marques d'avant simulées, « Modifier » puis signer (241).
   Filet : la lecture échoue exprès (cotesLus, dans la page servie), la règle d'avant vaut, l'erreur est dite à la console (242). Dans le doute, la
   lecture d'avant m241 (248) ; défauts des relecteurs et décisions, une par une (249, 250). Dossier fictif ; formulaire complet rangé (m163) */
async function coteDescente(){
  const A = await C.ouvrir(), p = A.p, AV = 'gout_av', AR = 'gout_ar', LES2 = 'gout_av+gout_ar', RIEN = 'aucune', AVD = 'Descente à l\'avant bouchée', DEST = 'Descente EP raccordée au réseau EU côté rue';
  const table = (num, cas, res) => rangees(p, num, cas, res || 'EP');
  /* § : « avant », puis « arrière » ; plus : ligne attendue en plus de la gouttière */
  const paire = (T, plus) => [].concat(...T.map(t => [].concat(t)).map(([t, l]) => [['avant', AV], ['arrière', AR]].map(([c, id]) => [t, l].map(x => (x || '').replace(/^(\W*)§/, (x, a) => a + c.charAt(0).toUpperCase() + c.slice(1)).replace(/§/g, c)).concat(id + (plus || ''))).map(([o, l, id]) => [o, id, l])));
  const meme = (att, ...T) => T.map(t => [].concat(t)).map(([o, l, aj]) => [o, att, l, aj]);
  try {
    /* 234 (T1, D1) : a) après le mot ; b) partout dans la phrase ; c) en tête ; d) les deux côtés */
    await table('234 (T1, D1 a, après le mot)', paire(['Descente d\'eaux pluviales § obstruée', 'Descente des eaux pluviales § obstruée', 'Descente EP (§) obstruée', 'Descente EP n° 1 § obstruée', 'Descente 2 § bouchée', 'Descente fonte § obstruée', 'Descente EP PVC § cassée',
      'Descente verticale § fissurée', 'Descente bouchée §', 'Descente EP obstruée (§)', 'Descente EP obstruée (§ droite)', 'Chute EP § obstruée', 'Chute d\'eaux pluviales § obstruée', 'Gouttière zinc § percée', 'DESCENTE FONTE § BOUCHÉE', 'Descentes §s bouchées', 'Descente fissurée en pied (§)']));
    await table('234 (T1, D1 b, dans la phrase)', paire(['Descente à l\'§ bouchée', 'Descente à l’§ bouchée', 'Descente EP à l\'§ obstruée', 'Gouttière à l\'§ percée', 'Descente EP de la façade § obstruée', 'Descente des eaux pluviales de la façade § obstruée', 'Descente sur façade § obstruée',
      'Descente sur l\'§ obstruée', 'Descente de l\'§ obstruée', 'Descente côté § obstruée', 'Descente partie § obstruée', 'Descente obstruée en façade §', 'Descente obstruée à l\'§', 'Descente bouchée, façade §', 'Descente bouchée - façade §', 'Descente EP n°2 en façade § non raccordée',
      'Descente EP de l\'§ du pavillon obstruée', 'Descente à l\'§ de la maison bouchée', 'Descente PVC à l\'§ déboîtée', 'Pied de descente à l\'§ cassé', 'Chute EP en façade § obstruée', 'Rejet de la descente EP de la façade § sur le réseau EU',
      'Descente EP raccordée au réseau EU à l\'§', 'Descente à l\'angle § gauche bouchée', 'Descente de la toiture § bouchée', 'Descente obstruée. Façade §.', 'Descente bouchée. Elle est située à l\'§.',
      'Les deux descentes à l\'§ sont raccordées au réseau EU', 'Descente à l\'§ à raccorder sur EP', 'Façade § : descente à relier au réseau EP', 'Descente à l\'§ n\'est plus raccordée au réseau EP', 'Descente à l\'§ à déboucher avant la vente',
      'Gouttière de l\'extension § bouchée',
      'Descente droite § bouchée', 'Descente DN 100 § bouchée', 'Descente d\'eau pluviale § bouchée', 'Descente du bâtiment § sur EU', 'Descente EP sur EU § droite']).concat(paire(['Descente et grille § bouchées'], '+grilles')));
    await table('234 (T1, D1 c, en tête)', paire(['Façade § : descente obstruée', 'Façade §, descente obstruée', 'Façade § - descente obstruée', 'Façade § – descente obstruée', 'Façade §\nDescente obstruée', 'Façade §. Descente obstruée.', 'Façade § descente obstruée', '§ : descente obstruée', '§, descente obstruée', '§ droite : descente obstruée',
      'À l\'§, descente obstruée', 'À l\'§ : descente obstruée', 'À l\'§ de la maison, la descente est bouchée', 'En façade §, gouttière percée', 'Côté § : chute EP percée', '1. Façade § : descente obstruée', '- Façade § : descente obstruée',
      'Façade § la descente est bouchée', 'À l\'§ la descente est bouchée']));
    await table('234 (T1, D1 c, deux têtes)', [['Façade avant : descente obstruée. Façade arrière : RAS.', AV], ['Façade avant : RAS. Façade arrière : descente obstruée.', AR], ['Façade avant : grille bouchée. Façade arrière : descente percée.', AR + '+grilles'],
      ['Avant : descente obstruée. Arrière : grille bouchée.', AV + '+grilles'], ['Façade avant : descente obstruée, façade arrière : grille bouchée', AV + '+grilles'], ['Avant : grille bouchée. Arrière : descente non visitable.', AR + '+grilles'],
      ['Façade avant : descente obstruée. Façade arrière : gouttière percée.', LES2], ['Façade avant, descente obstruée, façade arrière, descente percée', LES2], ['Façade avant : descente obstruée. Garage : descente percée.', RIEN], ['Façade avant : descente obstruée. Façade arrière : idem.', LES2],
      ['Façade avant : descente obstruée\nFaçade arrière : descente conforme', AV],
      ['Façade avant : descente bouchée. Idem à l\'arrière.', LES2], ['Façade avant : descente bouchée. À l\'arrière aussi.', LES2], ['Grille bouchée, façade arrière : descente percée', AR + '+grilles'], ['Descente avant bouchée, à l\'arrière, grille percée', AV + '+grilles'],
      ['Façade avant : descentes sur EP. Façade arrière : descentes sur EU.', AR], ['Façade avant RAS, façade arrière descente bouchée', AR], ['À l\'avant la descente est bouchée, à l\'arrière tout est conforme', AV],
      ['À l\'avant grille bouchée, à l\'arrière descente bouchée', AR + '+grilles'], ['Grille avant bouchée, à l\'arrière descente percée', AR + '+grilles'], ['Descente bouchée, à l\'avant grille cassée', 'grilles'], ['Descente bouchée à l\'avant et à l\'arrière, grille cassée', LES2 + '+grilles'],
      ['Descente avant bouchée. À l\'arrière, elle est percée.', LES2], ['Descente avant bouchée. Façade arrière : sur EU.', LES2], ['Façade avant : descente bouchée ; façade arrière même défaut', LES2], ['Descente avant bouchée. À l\'arrière, tout est correct.', AV], ['Descente avant bouchée, à l\'arrière allée pavée affaissée', AV]]);
    await table('234 (T1, D1 d, les deux)', meme(LES2, 'Descentes avant et arrière obstruées', 'Descentes arrière et avant obstruées', 'Les deux descentes (avant et arrière) obstruées', 'Descentes EP des façades avant et arrière obstruées', 'Descentes à l\'avant et à l\'arrière obstruées', 'Façades avant et arrière : descentes obstruées',
      'Avant et arrière : descentes bouchées', 'Descente avant obstruée, descente arrière percée', 'Descente avant obstruée. Descente arrière percée.', 'Descente avant obstruée, arrière percée', 'Descente avant obstruée. Arrière percée.', 'Descente à l\'avant obstruée et à l\'arrière percée', 'Descentes avant/arrière bouchées',
      'Descentes avant droite et arrière gauche obstruées', 'Descente avant obstruée et celle de l\'arrière percée', 'Descente avant obstruée. Idem à l\'arrière.', 'Gouttières avant & arrière percées', 'Descente percée à l\'avant, bouchée à l\'arrière', 'Descentes obstruées à l\'avant comme à l\'arrière', 'Descente bouchée à l\'avant puis à l\'arrière',
      'Descente avant et côté jardin bouchées', 'Rejet sur EU des descentes avant et côté jardin', 'Descente avant bouchée. Pareil côté jardin.', 'Descentes EP : avant bouchée, arrière percée', 'Descente à l\'avant bouchée, non raccordée à l\'arrière',
      'Descentes EP n°1 (façade avant) et n°2 (façade arrière) raccordées sur EU', 'Descentes bouchées aussi bien à l\'avant qu\'à l\'arrière', 'Descentes non raccordées, ni à l\'avant ni à l\'arrière', '3 descentes sur EU (2 avant et 1 arrière)', 'À l\'avant et à l\'arrière les descentes sont bouchées',
      'La descente de l\'avant ainsi que celle de l\'arrière sont bouchées', 'La descente à l\'avant est bouchée, celle de l\'arrière déborde', 'Descente à l\'avant bouchée, par contre celle de l\'arrière est percée', 'Descente avant bouchée, à l\'arrière même problème'));
    /* 235 (T2) : le temps et la position (D2), le côté d'un autre ouvrage (D3), aucun côté (D5), les textes d'aujourd'hui (D6) */
    await table('235 (T2, D2)', [].concat(meme(RIEN, 'Descente bouchée avant nettoyage', 'Descente raccordée avant le regard', 'Descente percée avant le coude', 'Descente percée avant coude', 'Descente obstruée, à déboucher avant travaux', 'Descente cassée juste avant le sol', 'Descente EP, avant de signer : à revoir',
      'Descente bouchée avant que l\'eau n\'arrive', 'Descente EP en retrait, en arrière du mur', 'Descente percée à l\'arrière du regard', 'Descente à l\'avant du compteur percée', 'Descente EP : marche arrière impossible', 'Descente d\'avant-toit percée', 'Descente de l\'avant-corps percée', 'À l\'arrière du regard, descente percée',
      'Descente bouchée avant et après curage', 'Descente non contrôlée (avant travaux)', 'Descente en arrière-plan non visible', 'Descente bouchée comme avant', 'Descente à curer avant raccordement', 'Descente à curer avant', 'La descente était déjà bouchée avant', 'Descente à vérifier avant toute intervention', 'Descente à déboucher avant tous travaux'),
      meme(AV, 'Descente avant obstruée avant nettoyage', 'Descente avant percée en arrière du regard', 'Descente à l\'avant obstruée, à déboucher avant travaux', 'Descente à l\'avant percée en arrière du regard', 'Descente à l\'avant de l\'immeuble bouchée', 'Descente à l\'avant de la propriété bouchée', 'Descente avant du garage bouchée',
        'Descente avant toute rouillée', 'Gouttière avant toute percée', 'Gouttière avant tout le long bouchée', 'Descente EP avant la plus à gauche bouchée'),
      /* comme avant m241, faute de mieux (limite) */
      meme(AV, 'Descente avant nettoyage'), meme(AR, 'Descente arrière bouchée avant nettoyage', 'Descente à l\'arrière bouchée avant le regard', 'Descente à l\'arrière de l\'habitation bouchée', 'Descente arrière du garage bouchée', 'Descente arrière bouchée comme avant')));
    await table('235 (T2, D3)', [['Grille avant bouchée', 'grilles'], ['Grille à l\'arrière bouchée', 'grilles'], ['Descente EP obstruée, grille arrière bouchée', 'grilles'], ['Descente EP obstruée, grille à l\'arrière bouchée', 'grilles'], ['Grille à l\'avant bouchée, descente à l\'arrière percée', AR + '+grilles'],
      ['Descente à l\'avant obstruée ; grille à l\'arrière bouchée', AV + '+grilles'], ['Descente EP obstruée, regard à l\'avant plein', RIEN], ['Descente raccordée au regard arrière', RIEN], ['Regard à l\'avant plein. Descente percée.', RIEN], ['Descente EP obstruée, mur arrière humide', RIEN], ['Façade avant : grille bouchée', 'grilles'],
      ['Descente avant raccordée au regard à l\'arrière', AV], ['Descente avant rejetée à l\'arrière', AV], ['Descente à l\'avant bouchée, eau stagnante à l\'arrière', RIEN], ['Descente à l\'avant obstruée, rien à l\'arrière', AV], ['Descente à l\'avant obstruée, arrière conforme', AV], ['Descente à l\'avant sur EU. Descente à l\'arrière sur EP.', AV],
      ['Descente avant bouchée, celles de l\'arrière sont conformes', AV], ['Descente avant sur EU, celle côté jardin OK', AV], ['Descente EP : OK à l\'avant, bouchée à l\'arrière', AR], ['Descente conforme en façade avant, non conforme en façade arrière', AR], ['Descente côté rue sur EP, côté jardin sur EU', AR], ['Descente à l\'avant : RAS. Regard plein.', RIEN], ['Rien à signaler sur la descente à l\'avant', RIEN], ['Descente obstruée, rien à l\'avant', RIEN],
      ['Descente bouchée, façade avant : grille cassée', 'grilles'], ['Descente bouchée, avant regard', RIEN], ['Descente à l\'arrière et grille avant bouchées', AR + '+grilles'],
      ['Descentes bouchées, sauf à l\'avant', RIEN], ['Descentes bouchées à l\'avant, pas à l\'arrière', AV], ['Descentes sur EP, sauf à l\'arrière', AR], ['Les descentes sont conformes sauf celle de l\'avant', AV], ['La descente à l\'avant est conforme mais celle de l\'arrière est bouchée', AR],
      ['Descente avant bouchée, façade arrière fissurée', AV], ['Descente à l\'avant bouchée. L\'arrière est inaccessible.', RIEN], ['Descente avant bouchée, à l\'arrière cour affaissée', AV], ['Descente bouchée, terrasse arrière affaissée', RIEN], ['Descente en façade arrière fissurée', AR],
      ['La descente à l\'avant est raccordée au regard EP, celle à l\'arrière est raccordée au regard EU', AR], ['Descente à l\'avant : EP. Descente à l\'arrière : EU.', AR], ['Descentes EP. Façade avant : EP. Façade arrière : EU.', AR],
      ['Descente EP obstruée, terrasse à l\'arrière affaissée', RIEN], ['Descente EP obstruée, terrasse en façade arrière affaissée', RIEN], ['Descente EP obstruée, allée à l\'arrière affaissée', RIEN], ['Descente EP obstruée, dallage à l\'arrière fissuré', RIEN], ['Dallage à l\'avant affaissé, descente obstruée', RIEN],
      ['Descente à l\'arrière RAS, enrobé cassé', RIEN]]);
    /* la rampe et l'escalier : « descente de garage », pas « descente du garage » ; ce que rowSides rangeait le reste (D6) */
    await table('235 (T2, D3, rampe)', [].concat(meme('grilles', ['Grille de la descente de garage raccordée sur EU', 'Côté rue'], 'Caniveau en bas de la descente de garage à l\'avant raccordé sur EU', 'Grille de la descente de cave à l\'arrière bouchée', 'Grille en bas de la descente d\'escalier à l\'arrière bouchée',
      'Caniveau de la descente de parking côté rue obstrué', 'Grille de la descente au sous-sol à l\'arrière bouchée', 'Façade avant : grille de la descente de garage bouchée'), meme(RIEN, 'Descente de garage à l\'avant raccordée au réseau EU'), [['Grille de la descente de garage bouchée', AV + '+grilles', 'Façade avant']]));
    await table('235 (T2, D5)', meme(RIEN, 'Descente EP obstruée', 'Descente non visitable', 'Descente pignon obstruée', 'Descente côté cour obstruée', 'Descente côté gauche obstruée', 'Descente EP (abri) apporte de l\'humidité', 'Façade avant fissurée', 'À l\'avant : regard EP plein'));
    await table('235 (T2, D6)', [['Descente EP avant non visitable', AV], ['Descente EP arrière non visitable', AR], ['Rejet de la descente EP avant sur le réseau EU', AV], ['Grille arrière bouchée (peinture)', 'grilles'], ['Descente avant obstruée. Arrière RAS.', AV], ['Descente avant obstruée, rien à l\'arrière', AV], ['Descente en façade avant bouchée', AV],
      ['Gouttière façade arrière percée', AR], ['Réseau secondaire (grille arrière) encombré', 'grilles'], ['Réseau EP cassé sur regard arrière', RIEN], ['Rejet du drainage arrière sur le regard EU (sous escalier)', RIEN], ['Descente EP avant|bouchée', AV], ['Descente EP arrière|Raccordée sur EU', AR]]);
    await table('235 (T2, réseau EU)', meme(RIEN, 'Descente à l\'avant bouchée', 'Façade arrière : descente obstruée', 'Raccordement des EP arrière sur le réseau EU', ['Descente obstruée', 'Côté jardin']), 'EU');
    /* 236 (T2 bis, D5 bis, Q60 a) : « EP arrière », sans descente ni gouttière ; pas quand « EP » qualifie un autre ouvrage */
    await table('236 (T2 bis, EP)', [].concat(paire(['Raccordement des EP § sur le réseau EU', 'EP § sur EU', 'EP § non raccordées', 'EP de l\'§ sur le réseau EU', 'EP à l\'§ raccordées sur EU', 'Eaux pluviales § non raccordées', 'Rejet des eaux pluviales § sur EU',
      'Rejet EP § sur le réseau EU', 'Raccordement EP § sur EU', 'Les EP § sont raccordées aux EU', 'Façade § : EP sur EU', 'À l\'§, EP non raccordées', 'EP non raccordées (§)', 'EP § : raccordées sur le réseau EU']), meme(LES2, 'Les EP avant et arrière sur EU', 'Raccordement des EP avant et arrière sur le réseau EU', 'EP des façades avant et arrière sur EU'),
      [['EP avant sur EU et EP arrière dans un puisard', RIEN]]));
    await table('236 (T2 bis, EP d\'un autre ouvrage)', [].concat(...['avant', 'arrière'].map(c => [['Grille EP § bouchée', 'grilles'], ['Siphon de sol EP § bouché', 'siphon_sol'], ...['Regard EP § plein', 'Regard des EP § plein', 'Boîte EP §', 'Siphon EP § bouché', 'Tampon EP § descellé', 'Réseau EP § cassé', 'Réseau d\'eaux pluviales § cassé', 'Collecteur EP § obstrué',
      'Canalisation EP § fissurée', 'Réseau EP à l\'§ cassé', 'Passage du réseau EP § dans le regard EU', 'Branchement EU & EP § cassé', 'Drain § raccordé sur les EP', 'Regard § raccordé aux EP', 'EP § : regard plein', 'EP § raccordées au réseau EP'].map(t => [t, RIEN])].map(([t, a]) => [t.replace('§', c), a]))));
    await table('236 (T2 bis, EP d\'un ouvrage ou d\'un sol dit après, effet du défaut d\'un autre ouvrage)', [].concat(meme('grilles', ['Grille raccordée sur EU. EP à raccorder au réseau EP.', 'Façade arrière'], ['Grille obstruée, évacuation des eaux pluviales impossible', 'Façade arrière'], 'EP de la grille avant sur EU'),
      [['Siphon de sol raccordé sur EU, EP à déconnecter', 'siphon_sol', 'Façade arrière']], meme(RIEN, ['Regard bouché, évacuation des EP impossible', 'Façade arrière'], 'EP de la cour arrière raccordées au réseau EU', 'Eaux pluviales de la terrasse arrière rejetées dans le regard EU',
      'EP de l\'allée côté rue raccordées sur EU', 'Stagnation d\'eaux pluviales dans la cour arrière', 'Absence d\'évacuation des eaux pluviales dans la cour arrière', 'Infiltration d\'eaux pluviales par la façade avant', 'Infiltrations d\'EP en sous-sol côté rue'),
      meme(AR, 'EP raccordées sur EU à l\'arrière')));
    await table('236 (T2 bis, rue et jardin)', [].concat(...[['rue', AV], ['jardin', AR]].map(([c, id]) => [].concat(meme(id, ...['Descente côté § bouchée', 'Descente EP bouchée côté §', 'Gouttière côté § percée', 'Descente bouchée (côté §)', 'Côté § : gouttière percée', 'Côté § : descente obstruée', 'Côté §, descente obstruée', 'Descente façade § bouchée',
      'Descente en façade sur § bouchée', 'Façade § : descente obstruée', 'Façade sur § : descente obstruée', 'Façade côté §, descente obstruée', 'EP côté § non raccordées', 'EP côté § sur EU', 'Côté § : EP sur EU', 'Chute EP côté § percée'].map(t => t.replace('§', c))),
      meme(RIEN, ...['Mur côté § fissuré', 'Regard EP côté § plein', 'Côté § : regard EP plein', 'Réseau EP côté § cassé', 'Descente EP rejetée sur la §', 'Descente sur § bouchée'].map(t => t.replace('§', c))), meme('grilles', ...['Grille côté § bouchée', 'Descente obstruée, grille côté § bouchée', 'Côté § : grille bouchée'].map(t => t.replace('§', c)))))));
    await table('236 (T2 bis, le côté en toutes lettres prime)', [['Descente avant, côté jardin', AV], ['Descente avant bouchée, côté jardin', AV], ['Descente arrière côté rue bouchée', AR], ['À l\'arrière, côté rue : descente bouchée', AR], ['Côté jardin : descente avant bouchée', AV], ['Façade avant : descente côté jardin bouchée', AV],
      ['Descentes côté rue et côté jardin bouchées', LES2], ['Façade rue : descente obstruée. Façade jardin : grille bouchée.', AV + '+grilles'], ['Côté rue : grille bouchée. Côté jardin : gouttière percée.', AR + '+grilles']]);
    /* 237 (T3, D4, F2) : la localisation, lue seulement si l'observation ne dit aucun côté, ou dit « rue » ou « jardin » que « avant » ou « arrière » contredit */
    const FA = 'Façade arrière', O = 'Descente EP obstruée';
    await table('237 (T3)', [].concat(meme(AV, [O, 'Façade avant'], [O, 'Avant'], [O, 'Côté rue'], [O, 'Façade sur rue'], [O, 'À l\'avant, côté jardin'], ['Descente à l\'avant obstruée', 'Façade arrière'], ['Descente avant obstruée', 'Façade arrière du voisin'], ['Façade avant : descente obstruée', 'Côté jardin'], ['EP sur EU', 'Façade avant'],
      ['Descente côté rue obstruée', 'Façade avant']), meme(AR, ['Descente côté rue obstruée', FA], [O, 'arrière'], [O, 'À l\'arrière, côté jardin'], [O, 'À l\'arrière, côté rue'], [O, 'Côté jardin'], [O, 'Façade jardin'], ['EP non raccordées', 'Côté jardin'], ['EP raccordées sur le réseau EU', 'Côté jardin']),
      meme(LES2, [O, 'Avant et arrière'], [O, 'Côté rue et côté jardin']), meme(RIEN, [O, 'Avant le regard'], [O, 'En arrière du mur'], [O, 'Marche arrière'], ['EP raccordées au réseau EP', 'Côté jardin'], [O, 'Pignon'], [O, 'Côté cour'], ['EP non raccordées', ''], ['Regard EP plein', 'Côté jardin'], ['Branchement EU & EP cassé', 'Façade avant'], ['Réseau EP cassé', 'Façade arrière'], ['Mur fissuré', 'Côté rue'], ['Descente à l\'avant du compteur percée', '']),
      [['Descente EP obstruée, grille arrière bouchée', AV + '+grilles', 'Façade avant'], ['Grille bouchée', 'grilles', 'Côté jardin']]));
    /* un côté dit après une destination, une préconisation ou un autre fait cède au lieu de la localisation ; seul côté du texte, il compte */
    await table('237 (T3, D3, la destination)', [].concat(meme(AR, [DEST, 'Façade arrière'], ['Descente EP raccordée au réseau EU, prévoir raccordement au réseau EP côté rue', 'Façade arrière'], ['EP raccordées sur EU à l\'avant', 'Façade arrière'], ['Descente EP bouchée à l\'arrière', 'Côté rue'],
        ['Descente EP raccordée EU, façade arrière', 'Garage'], ['Descente EP non visible à l\'arrière', 'Pignon droit'], ['Descente EP sans exutoire, façade arrière', 'Façade avant']),
      meme(AV, DEST, [DEST, 'Extérieur'], ['Descente EP raccordée EU, à infiltrer côté jardin', 'Façade avant'], ['Descente EP bouchée, débordement côté jardin', 'Façade avant']), meme(LES2, ['Descentes EP raccordées au réseau EU côté rue', 'Façades avant et arrière']), meme(RIEN, 'Descente côté jardin raccordée au réseau EU à l\'avant', [DEST, 'Pignon droit'], [DEST, 'Garage'], ['Descente EP raccordée sur EU à l\'avant', 'Pignon droit'], ['Descente EP raccordée EU, colorant vu à l\'avant', 'Cour'])));
    const NV = 'Descente non visitable';
    await table('237 (T3, D2, la localisation)', [].concat(meme(AR, ...['Arrière du garage', 'À l\'arrière du garage', 'Arrière du RDC', 'À l\'arrière de l\'extension', 'À l\'arrière de la véranda', 'Arrière de la cour', 'Arrière du jardin'].map(l => [NV, l]), ['Rejet de la descente EP sur le réseau EU', 'Arrière du garage']),
      meme(AV, ['Descente EP non visitable', 'Avant du porche'], [NV, 'Avant le garage']), meme(RIEN, [NV, 'Avant travaux'], [NV, 'Arrière du regard'])));
    /* 238 (D8) : ligne ajoutée à la main ; avec des lieux en tête, m240 lit chaque zone, par la même règle */
    await table('238 (D8)', [[AVD, AV, '', ['Gouttière abri']], [AVD, AV, '', ['Descente du garage']], ['Descente avant droite bouchée', '[Descente avant droite]', '', ['Descente avant droite']], ['Descente côté jardin bouchée', '[Descente côté jardin]', '', ['Descente côté jardin']],
      ['Raccordement des EP arrière sur le réseau EU', '[EP arrière]', '', ['EP arrière']], ['Cour : descente avant bouchée. Garage : regard EP plein.', '[Regard du garage]+gout_av', '', ['Regard du garage']],
      ['Cour : descente à l\'avant bouchée. Garage : regard EP plein.', '[Regard du garage]', '', ['Regard du garage']]]);
    /* 248 (F1 à F9) : le côté n'est lu autrement qu'avant m241 que dans un texte compris en entier. T1 : un mot inconnu (flaque, prévoir, cave), une rampe, l'eau d'un sol, un parcours, des descentes comptées, un repère, ou « EP » dans une
       phrase non fermée ; ce qui était rangé et se dit en règle (D6) ; les abréviations, « rue » ou « jardin » seuls en localisation */
    const AVEC = (loc, debut, ...T) => T.map(t => [debut + t, loc]);
    await table('248 (T1, F1, dans le doute, comme avant)', [].concat(
      meme(AR, ...AVEC(FA, 'Descente EP raccordée EU, ', 'prévoir raccordement EP côté rue', 'raccordement EP possible à l\'avant', 'raccordement EP côté rue', 'regard EP à créer côté rue', 'tranchée à faire à l\'avant'), 'Descente EP arrière raccordée EU, prévoir raccordement EP à l\'avant', ['Descente à l\'avant bouchée, flaque au sol', FA],
        ['Descente EP bouchée, flaque au sol', 'Arrière du garage']),
      meme(AV, ...AVEC('Façade avant', 'Descente EP ', 'bouchée, l\'eau ressort côté jardin', 'bouchée, flaque côté jardin', 'bouchée, eau au sol à l\'arrière', 'bouchée, mousse côté jardin', 'percée, humidité côté jardin', 'percée, racines à l\'arrière', 'cassée, traces d\'humidité à l\'arrière', 'bouchée, test au colorant à l\'arrière')),
      meme('grilles', ...AVEC(FA, 'EP ', 'collectées par la grille raccordées sur EU', 'provenant de la grille raccordées sur EU', '(grille) raccordées sur EU', 'grille raccordée sur EU', ': grille bouchée'), ['EP captées par le caniveau raccordées sur EU', 'Façade avant'],
        ...['d\'accès au sous-sol à l\'avant', 'en sous-sol à l\'avant', 'sous-sol à l\'avant', 'parking à l\'arrière', 'des garages à l\'arrière'].map(t => 'Grille de la descente ' + t + ' bouchée'), 'Grille en pied de descente à l\'arrière bouchée', 'Siphon, grille et EP arrière raccordés sur le regard EU', 'Grille bouchée. Façade arrière : EP sur EU.'),
      meme('siphon_sol', ['EP issues du siphon de sol raccordées sur EU', 'Côté jardin'], 'Façade arrière : regard EP plein. Façade avant : siphon de sol bouché, descente percée.'),
      meme(RIEN, 'Descente d\'accès au garage à l\'avant affaissée', 'Façade avant : descente parking affaissée', ['Descente véhicules affaissée', 'Côté rue'], 'Cour arrière : EP non évacuées', 'Terrasse arrière : EP raccordées sur EU', ['Cour : EP non évacuées', FA], 'EP terrasse arrière raccordées sur EU',
        ['EP jardin raccordées sur EU', FA], ['EP provenant de la cour raccordées sur EU', FA], 'Les eaux pluviales s\'accumulent à l\'arrière', 'Eaux pluviales en surface à l\'arrière', 'Descente bouchée d\'avant en arrière', 'Descente à l\'avant et descente à l\'arrière conformes',
        'Descente EP : avant, elle était raccordée au réseau EP', '2 descentes bouchées, une à l\'avant', 'Descentes n° 1 et n° 2 bouchées, n° 2 à l\'arrière', 'Regard près de la descente à l\'avant plein', ['Regard plein au pied de la descente', 'Côté jardin']),
      meme(RIEN, 'Descente obstruée en façade avant, flaque au sol', 'Descente fonte côté rue bouchée, prévoir curage', 'Descente à l\'avant bouchée, flaque à l\'arrière', 'Gouttière à l\'avant : trace d\'humidité sur le mur', 'Chute EP à l\'avant déboîtée, eau sur le trottoir', 'Descente à l\'avant bouchée. Lucarne fissurée. À l\'arrière, percée.',
        'Descente EP1 à l\'avant, flaque au sol', 'Descente écrasée à l\'avant, flaque', 'Descente en grès à l\'avant bouchée, flaque', 'Descente à l\'avant bouchée. Trottoir refait.', 'Descente raccordée sur EU, à l\'avant, flaque', 'Descente à l\'avant ne fonctionne plus', 'Descentes EP n° 1 et 2 (façade avant), flaque au sol',
        'Gouttière zinc à l\'arrière percée, eau dans la cave', 'Descente EP n° 2 (arrière) bouchée, colorant vu dans la cour', 'Lors de la visite la descente à l\'arrière était bouchée', 'Descente (EP) à l\'arrière bouchée, prévoir curage', 'Descente EP, à l\'arrière, bouchée, eau stagnante dans la cour', 'Descente à l\'arrière : prévoir un regard',
        'Descente à l\'arrière bouchée, terrasse inondée à l\'avant', 'Descente à l\'arrière bouchée, trottoir défoncé côté rue', 'Descente d\'eaux pluviales sur l\'arrière percée, mur humide', 'Descente de la façade arrière percée, eau dans la cave', 'Descente à l\'arrière du bâtiment percée, eau dans la cave', 'Descente DN100 à l\'arrière bouchée, flaque au sol',
        'Descente à l\'arrière : colorant vu dans le regard EU', 'Descente E.P. à l\'arrière bouchée, flaque au sol', 'Descente à l\'arrière réparée, fuit encore', 'Descente à l\'arrière, débordement constaté lors de la visite', 'Descente à l\'arrière, doit être raccordée au réseau EP', 'Descente à l\'arrière, pas de raccordement EP',
        'Descente à l\'arrière, mauvais raccordement EP', 'Descentes à l\'avant et à l\'arrière, regard plein', 'Descente à l\'avant bouchée, flaque au sol. Descente à l\'arrière percée.', 'Descentes à l\'avant et à l\'arrière bouchées, terrasse inondée', 'Descente DN 100 avant et arrière, flaque au sol', 'Une descente à l\'avant et une à l\'arrière, lucarne',
        'Descente à l\'avant du compteur percée, flaque au sol', 'Descente à l\'arrière bouchée, celle à l\'avant non', 'Descente à l\'avant bouchée, façade arrière percée'),
      meme(RIEN, 'Façade avant : descente bouchée, flaque au sol', 'Façade avant\nDescente bouchée, flaque au sol', 'Façade avant : descente raccordée au réseau EU, prévoir déconnexion', 'À l\'avant, descente EP : colorant vu au réseau EU', ['Descente percée, humidité dans la cave', 'Côté rue'], 'Façade avant : descente directement raccordée au réseau EU',
        'Façade avant : descente percée au niveau de la dalle', 'EP façade avant : descente bouchée, lucarne', 'À l\'avant, la descente reste raccordée sur E.U.', 'À l\'arrière, la descente déborde dans la cour', 'Façade arrière, à droite : descente bouchée, lucarne', 'À l\'arrière, la descente fait une flaque', 'Côté jardin : gouttière percée, humidité dans la cave',
        ['Descente EP bouchée, flaque dans le garage', 'Côté jardin'], 'Façade arrière (EP) : descente bouchée, lucarne', 'Mur humide, en façade arrière. Descente percée, flaque', ['Descente conforme, terrasse inondée', 'Côté jardin'], ['Descente à gauche du garage bouchée', 'Portail'], ['Descente EP raccordée sur EU à l\'arrière', 'Cour'],
        ['EP raccordées au regard EU', 'Côté jardin'], 'EP arrière dans un puisard', 'EP cour arrière sur EU', 'Regard bouché. EP de la toiture arrière sur EU', ['Rejet des EP sur le trottoir', FA], ['Fuite au sol', 'Descente façade arrière'], ['Flaque dans la cour', 'Descente façade arrière'], [DEST, 'Côté jardin'], [DEST, 'Descente EP'], 'Descente EP se déversant sur la pelouse arrière',
        ...['Descente av. bouchée', 'Descente arr. bouchée', 'Descente AR bouchée', 'Descente à l\'avant inaccessible', 'Descente à déboucher à l\'arrière', 'Descente à l\'arrière sur EU de la rue', 'Descente à l\'arrière sur EU, essai au colorant', 'Chéneau arrière percé'], ['Descente bouchée', 'Rue'], ['Descente bouchée', 'Jardin']),
      ...['avant', 'arrière'].map(c => meme(RIEN, ...['Fuite en façade § sur la descente EP', 'Descente du garage à l\'§ bouchée', 'Descente EP du garage à l\'§ bouchée', 'Descente percée à côté du garage, à l\'§', 'Déconnecter la descente à l\'§ du réseau EU', 'Façade § : fuite, descente percée', 'Cour § : descente bouchée'].map(t => t.replace('§', c)))),
      meme(AV, 'Descente avant bouchée ; arrière non accessible', 'Descente avant conforme', 'Descente avant : rien à signaler', 'Descentes EP avant raccordées EU et arrière au sol'), meme(AR, ['Descente arrière RAS', 'Façade avant'], ['Descente conforme', FA])));
    /* T2 : les textes compris en entier : le côté dit ; compris ou non, ce qui est en règle, une rampe, un repère n'ajoute aucune ligne */
    await table('248 (T2, F9, un défaut)', [].concat(paire(['Descente d\'eaux pluviales de la véranda à l\'§ bouchée', 'Descente de l\'appentis § bouchée', 'Constat : façade §, descente obstruée', 'Anomalies : façade §. Descente bouchée.', 'Façade § : regard EP plein. Descente obstruée.', 'Façade §, RDC : descente obstruée']),
      meme(AV, 'Descente à l\'avant bouchée par un nid', 'Descente à l\'avant : absence de regard de visite', 'Descente côté rue rejetée sur le trottoir', 'Descente à l\'avant pas aux normes', 'Façade avant : descente côté gauche bouchée', 'Façade avant : descente NC', ['Descente de toiture bouchée', 'Côté rue'],
        'En façade avant, présence d\'une descente EP raccordée au réseau EU, à déconnecter'),
      meme(AR, 'Descente EP à l\'arrière non raccordée, rejet dans la cour', 'Descente à l\'arrière raccordée au réseau EU, à déconnecter', 'Descente en partie arrière bouchée, à curer', 'Descente, façade arrière raccordée au réseau EU, à déconnecter', 'Descente à l\'arrière sur EU, mise en conformité à prévoir',
        'Mauvais raccordement de la descente à l\'arrière, à reprendre', 'Descente à l\'arrière, mise en conformité non réalisée', 'À l\'arrière, la descente se déverse sur la terrasse', ['Descente pluviale hors d\'usage', 'Côté jardin']),
      meme(LES2, 'Descentes à l\'avant et à l\'arrière raccordées au réseau EU, à déconnecter', 'Façade avant : descente bouchée, à l\'arrière elle fuit', 'a) Façade avant : descente bouchée ; b) façade arrière : descente percée', 'Descente avant bouchée, arrière à déboucher', 'Descente avant bouchée ; descentes avant et arrière débordent')));
    await table('248 (T2, F6, en règle)', meme(RIEN, 'Descente à l\'avant conforme, flaque au sol', 'Descente à l\'arrière RAS, flaque à l\'avant', 'Descente à l\'arrière raccordée au réseau EP, terrasse inondée', 'Descente à l\'arrière en bon état, prévoir nettoyage', 'Descente à l\'arrière non bouchée, voir photo',
        'Descente à l\'arrière ne fuit plus', 'Descente à l\'arrière n\'est plus bouchée', 'Descente à l\'arrière R.A.S.', 'Descentes à l\'avant, à l\'arrière, conformes', 'Descente à l\'avant conforme. À l\'arrière, réseau EU bouché', 'Descente à l\'arrière conforme. Réseau EU conforme',
        'Descente à l\'arrière cassée puis réparée', 'Descente à l\'avant bouchée, débouchée depuis',
        'Descente à l\'arrière n\'est plus raccordée sur EU', 'Descente à l\'arrière. RAS à ce jour', 'Descente à l\'arrière, aucun débordement', 'Descente à l\'arrière, mise en conformité non nécessaire', 'Descente à l\'arrière : raccordement EP'));
    await table('248 (T2, F9, rampe et escalier)', meme(RIEN, 'Escalier de descente à l\'arrière glissant', 'Risque de chute à l\'arrière, garde-corps absent', 'Descente à l\'arrière, accès garage, inondée', 'Descente à l\'avant menant au garage inondée', 'Façade arrière : descente de cave inondée', ['Descente du garage inondée', 'Côté rue'], ['Descente cave inondée', 'Côté jardin'],
      'Façade avant : descente bétonnée fissurée', 'Façade avant : descente trop raide', ['Descente pavée affaissée', 'Côté rue'], 'Façade arrière : descente qui mène au sous-sol inondée', 'Façade arrière : descente avec marches cassées'));
    await table('248 (T2, F6, l\'autre côté)', [].concat(meme(RIEN, 'Descente à l\'arrière conforme, celle à l\'avant aussi', 'Descente à l\'avant conforme. Idem pour celle à l\'arrière.'), meme(AR, 'Descente à l\'arrière bouchée, sauf à l\'avant',
        'Descentes à l\'avant et à l\'arrière : celle de l\'avant est conforme, celle de l\'arrière est bouchée'),
      meme(AV, 'Descente avant : conforme. Descente arrière : idem.', 'Descente n° 1 à l\'avant bouchée', 'Descentes façade avant et façade arrière : façade avant raccordée EU, façade arrière RAS', 'Descentes à l\'avant et à l\'arrière, celle de l\'avant bouchée', 'Descente avant OK, avec le regard à l\'arrière bouché'), meme(LES2, 'Descente à l\'avant bouchée. Idem pour celle à l\'arrière.', 'Descente à l\'avant bouchée, celle de l\'arrière également', 'Deux descentes bouchées : une à l\'avant, une à l\'arrière')));
    await table('248 (T2, F5, repère ou destination)', [].concat(meme(RIEN, 'Lucarne au-dessus de la descente à l\'avant fissurée', 'Lucarne d\'une descente à l\'avant fissurée', 'Mur derrière la descente à l\'arrière humide', 'Regard de pied de descente à l\'arrière absent', 'Cour mouillée par la descente à l\'arrière', 'Flaque d\'eau en bas de la descente à l\'arrière',
      'Récupérateur d\'eau raccordé à la descente à l\'arrière sans trop-plein', ['Regard plein sous la descente, terrasse inondée', 'Côté jardin'],
      'Piscine rejetée dans la descente à l\'arrière', 'Rejet de la piscine dans la descente à l\'arrière', 'Climatisation rejetée dans la gouttière à l\'avant', 'Eaux usées de la cuisine dans la descente à l\'arrière', 'Descente bouchée. EU bouchées à l\'arrière'), meme('grilles', 'Descente cassée et à l\'arrière, la grille non raccordée', 'Descente bouchée, par contre à l\'avant, la grille est cassée', 'Grille recevant la descente à l\'arrière bouchée', 'Grille où se jette la descente à l\'arrière bouchée')));
    await table('248 (T2, F7, EP seul)', [].concat(paire(['Eaux pluviales de la façade § rejetées sur le trottoir', 'EP § : descente percée']), meme(AR, 'Absence de raccordement des EP arrière sur le réseau EP', 'Les EP arrière vont dans le réseau EU', 'EP raccordées sur EU, façade arrière', 'EP - façade arrière : raccordées sur EU', 'EP de la toiture arrière raccordées sur EU'),
      meme(LES2, 'Descente avant obstruée. EP arrière sur EU.'), meme(RIEN, 'EP, EU à l\'arrière', 'EP arrière raccordées au réseau EP')));
    await table('248 (T2, F8, la descente dite par la localisation)', [].concat(meme(AR, ['Raccordée au réseau EU', 'descente en façade arrière'], ['Rejet sur EU', 'Gouttière côté jardin']), meme(AV, ['Bouchée', 'Descente avant']), meme(RIEN, ['Regard plein', 'Descente en façade arrière'], ['Conforme', 'Descente en façade arrière'], ['Regard bouché', 'Descente façade arrière'], ['RAS', 'Descente façade arrière'])));
    /* T4 : 3 000 phrases comprises, au hasard : le côté dit ; un mot étranger glissé dans celle de la descente (ou dans la localisation) : la lecture d'avant m241 (dernier argument d'anomRows) ; une phrase à part ajoutée : rien ne change ; relues : le même côté (F11) */
    const P4 = phrasesComprises(3000, 248), V4 = await p.evaluate(cas => { const F = ['gout_av', 'gout_ar'].map(id => ({id, groupe: 'EP', label: id, std: true, nb: '1', raccord: '', conforme: '', methodes: []})), lire = (o, l, avant) => window.__VT.anomRows({rows: F}, {reseau: 'EP', observation: o, localisation: l, installation: ''}, false, false, false, false, false, avant).map(r => r.id).join('+');
      const V = cas.map(x => [lire(x.obs, x.loc), lire(x.obs2, x.loc2), lire(x.obs2, x.loc2, true), lire(x.obs3, x.loc)]); cas.forEach((x, i) => V[i].push(lire(x.obs, x.loc))); return V; }, P4);
    for (const [nom, ko, o, l] of [['comprises en entier : le côté dit', i => V4[i][0] !== P4[i].att, 'obs', 'loc'], ['un mot étranger dans la phrase de la descente ou dans la localisation : la lecture d\'avant', i => V4[i][1] !== V4[i][2], 'obs2', 'loc2'], ['une phrase à part ajoutée : le même côté', i => V4[i][3] !== P4[i].att, 'obs3', 'loc'], ['relues après toutes les autres (mémoire des textes lus, F11) : le même côté', i => V4[i][4] !== V4[i][0], 'obs', 'loc']]){
      const E = P4.filter((x, i) => ko(i)); R.ok(!E.length, '248 (T4) 3 000 phrases au hasard, ' + nom + ' (' + E.length + ' écarts' + E.slice(0, 3).map(x => ' ; « ' + x[o] + ' »' + (x[l] ? ', localisation « ' + x[l] + ' »' : '')).join('') + ')'); }
    /* 249 : T1 et T2, les défauts trouvés par les deux relecteurs de la règle précédente ; T3, les décisions F1 à F9, deux textes et plus chacune */
    await table('249 (T1)', [].concat(
      meme(LES2, ['Descente EP bouchée et descente à l\'avant percée', 'Façade arrière']),
      meme(AR, ['Idem descente à l\'avant', 'Façade arrière'], ['Même défaut que la descente à l\'avant', 'Façade arrière'], ['Descente EP bouchée, contrairement à celle de l\'avant', 'Façade arrière'], ['Descente EP raccordée au réseau EU via la descente à l\'avant', 'Façade arrière'],
        ['Descente EP non raccordée ; descente à l\'avant non accessible', 'Façade arrière'], ['Descente EP bouchée, celle de l\'avant aussi', 'Façade arrière'], ['Descente EP raccordée au réseau EU, idem à l\'avant', 'Façade arrière'], ['Descente côté rue obstruée', 'Façade arrière'], ['Descente EP coupée sur rue', 'Façade arrière'],
        ['Descente EP bouchée, descente à l\'avant raccordée au réseau pluvial', 'Façade arrière']),
      meme(RIEN, ['Absence de cunette', 'descente en façade arrière'], ['Rejet du drainage sur le regard EU', 'descente en façade avant'], ['Raccordement du drain sur le réseau EU', 'descente en façade avant'], ['Absence de couvercle', 'descente en façade avant'], 'Descente à l\'avant raccordée EU. Descente à l\'arrière en unitaire.',
        'Regard non visitable, descente à l\'avant', 'Absence de regard EP, descente à l\'arrière', 'Réseau EP cassé - descente à l\'arrière', 'Regard non visitable, reçoit la descente à l\'avant', 'Fissure au-dessus de la descente à l\'avant', 'Obstruction en aval de la descente à l\'avant'),
      meme(AV, ['Descente EP côté jardin bouchée', 'Façade avant'], ['Descente EP non raccordée sur jardin', 'Façade avant'], 'Descente avant raccordée EU, pas d\'autre descente à l\'arrière', ['Descente EP raccordée EU, pas d\'autre descente à l\'arrière', 'Façade avant']),
      meme('grilles', 'Descente à l\'arrière raccordée au réseau pluvial, grille raccordée sur EU', 'Descente à l\'arrière raccordée au tabouret EP, grille raccordée sur EU', 'Descente à l\'arrière raccordée à la canalisation EP, grille raccordée sur EU', 'Descente à l\'arrière rejetée au milieu naturel, grille raccordée sur EU',
        'Grille cassée / descente à l\'avant')));
    await table('249 (T2)', [].concat(
      meme(AV, ['Rejet de la descente EP sur le jardin', 'Façade avant'], 'Descente EP avant 1 non visitable', 'Descentes avant 1 et 2 non visitables', 'Descentes avant 2 sur 3 non visitables', 'Descente avant 1ère bouchée', 'Descente avant 100 mm percée', ['Descente bouchée', 'Avant 1'], 'Descente EP avant rejet sur EU',
        'Descente avant raccordement au réseau EU', 'Gouttière avant rejet EU', 'Descente EP avant (rejet EU)'),
      meme(AR, ['Rejet de la descente EP sur la rue', 'Façade arrière'], ['Écoulement de la descente EP sur la rue', 'Façade arrière'], ['Raccordement de la descente EP sur la rue', 'Façade arrière'], 'Descente EP arrière rejet sur EU', ['Bouchée', 'Descente en façade arrière'], ['Raccordée EU', 'Descente en façade arrière'],
        ['Obstrué', 'Descente en façade arrière'], ['Fissures', 'Descente en façade arrière']),
      meme(RIEN, 'Rejet des EP sur la rue', 'Rejet EP sur rue', 'Rejet des eaux pluviales sur la rue', 'Rejet des EP sur le jardin', ['Rejet du drainage sur le regard EU', 'Descente en façade arrière'], ['Absence de cunette', 'Descente en façade arrière'], ['Bouchon dans le regard', 'Descente en façade arrière'], ['Fuite sur le regard',
        'Descente en façade arrière'], ['Racines dans la canalisation EP', 'Descente en façade arrière'], ['Rejet de la piscine sur le réseau EU', 'Descente en façade arrière']),
      meme('[Descente avant 1]', ['Descente avant 1 bouchée', 'Façade avant', ['Descente avant 1', 'Descente avant 2']]),
      meme('grilles', ['Débris dans la grille', 'Descente en façade arrière']),
      meme(AV + '+grilles', 'Descente avant gauche sur EP. Descente droite avant mal fixée. Grille bouchée', 'Descente avant gauche sur EP. Descente d\'eaux pluviales avant droite inaccessible. Grille bouchée', 'Descente EP avant gauche raccordée au réseau EP. Descente n°2 avant à raccorder. Grille obstruée'),
      meme(LES2, 'Descente avant sur EP. Descente PVC avant à remplacer. Descente arrière sur EU')));
    for (const [f, ...cas] of [
      ['F1, un mot inconnu', meme(RIEN, 'Descente à l\'avant bouchée, lucarne fissurée', 'Descente à l\'arrière cassée. Réparée.', 'Façade avant : descente obstruée. Cave : descente percée.'), meme(AV, 'Descente avant bouchée, lucarne à l\'arrière', 'Descente à l\'avant bouchée. Voir photo.',
        'Descente avant, pas de regard à l\'arrière'), meme(AR, 'Descentes avant et arrière : celle de l\'arrière est percée')],
      ['F2, la localisation', meme(AR, ['EP côté rue sur EU', 'Façade arrière'], ['Descente bouchée', 'Côté jardin.'], ['EP sur EU', 'Façade arrière.'], ['Descente côté rue bouchée', 'Jardin, façade arrière'], ['Descente à l\'avant bouchée. Descente percée.', 'Jardin, façade arrière']), meme(AV, ['Descente bouchée, côté jardin',
        'Avant'], ['Descente avant 1 bouchée', 'Façade arrière'], ['Descente à l\'avant bouchée', 'Cour'], ['Descente côté rue bouchée', 'Cour'], ['Descente à l\'avant bouchée', 'Jardin, façade arrière']), meme(RIEN, ['Descente bouchée', 'Avant travaux'], ['Descente bouchée', 'Arrière du regard'], ['Descente bouchée', 'Avant travaux.'],
        ['EP côté rue sur EU', 'Jardin, façade arrière'])],
      ['F3, sur la rue, sur le jardin', meme(AR, ['Descente raccordée sur la rue', 'Façade arrière'], 'Descente percée, façade sur jardin'), meme(RIEN, 'Descente rejetée sur le jardin'), meme(AV, ['Descente rejetée sur le jardin', 'Côté rue'])],
      ['F4, un renvoi', meme(AV, ['Descente bouchée, idem à l\'arrière', 'Façade avant']), meme(AR, ['Descente percée, même défaut à l\'avant', 'Façade arrière']), meme(RIEN, ['Descente bouchée, celle de l\'arrière aussi', 'Côté rue'])],
      ['F5, repère ou raccordée ailleurs', meme(RIEN, 'Descente à l\'avant raccordée au puisard, descente à l\'arrière sur EU', 'Regard plein au pied de la descente à l\'arrière, descente à l\'avant bouchée'), meme(AV, 'Descente avant raccordée au puisard. Descente arrière bouchée.')],
      ['F6, l\'autre en règle', meme(AR, 'Descente avant conforme, descente arrière percée', 'Descente avant RAS, arrière bouchée', 'Descente à l\'avant : RAS. Descente à l\'arrière : bouchée.'), meme(LES2, 'Descente avant sur EP. Descente arrière percée. Descente bouchée.')],
      ['F7, EP seul', meme(LES2, 'EP avant sur EU. Descente à l\'arrière bouchée.', 'EP avant et arrière à revoir'), meme(AR, 'EP toiture arrière sur EU', 'EP arrière non raccordées au réseau EP'), meme(RIEN, 'Regard EP arrière bouché')],
      ['F8, la descente en localisation', meme(AR, ['Obstruée', 'Gouttière côté jardin']), meme(AV, ['À déconnecter du réseau EU', 'Descente à l\'avant']), meme(RIEN, ['Mur humide', 'Descente à l\'avant'])],
      ['F9, le vocabulaire', meme(AV, 'Descente à l\'avant à déboucher', 'Descente à l\'avant déborde', 'Descente à l\'avant : dauphin cassé', 'Descente à l\'avant désolidarisée', 'Constat : descente à l\'avant dessoudée', 'Descente à l\'avant se rejette au sol',
        'Descente à l\'avant remplie de terre'), meme(AR, 'Descente à l\'arrière pleine de feuilles', 'Descente côté jardin mal fixée', 'Fuite au coude de la descente à l\'arrière', 'Descente en façade arrière sans regard en pied de chute', 'Descente à l\'arrière : absence de regard en pied de chute',
        'Descente de la véranda à l\'arrière percée', 'Façade avant : RAS. Descente à l\'arrière bouchée.', 'Descente à l\'arrière endommagée, à remplacer'), meme('grilles', 'Descente de garage à l\'avant : grille cassée')]
    ]) await table('249 (T3, ' + f + ')', [].concat(...cas));
    /* 250 : les défauts trouvés à la relecture de cette règle, un groupe chacun (chaque groupe échoue sur la règle relue), puis ce qui devait rester lu */
    for (const [d, ...cas] of [
      ['1, deux côtés, puis un autre ouvrage sans virgule', meme(LES2, 'Descentes avant et arrière bouchées (regard plein).', 'Descentes avant et arrière sur EU (regard cassé).', 'Descentes avant et arrière bouchées au niveau du regard.',
        'Descentes avant et arrière non raccordées au réseau EP (regard existant).', 'Descente avant et arrière bouchées regard plein', 'Gouttières avant et arrière bouchées (tampon non visible).')],
      ['2, en règle, mais son regard ou son tuyau en défaut', meme(LES2, 'Descente avant sur EP, regard bouché. Descente arrière sur EU.', 'Descente avant sur EP, absence de regard en pied de chute. Descente arrière sur EU.',
        'Descente avant raccordée au réseau EP, tuyau cassé. Descente arrière bouchée.', 'Descente avant en bon état, raccordée au regard EU et descente arrière bouchée.')],
      ['3, le regard au pied d\'une descente', meme(AV, 'Absence de regard en pied de descente avant. Descente arrière sur EU.', 'Absence de regard au pied de descente avant. Descente arrière sur EU.')],
      ['4, le côté du réseau où raccorder', meme(AR, 'Descente arrière raccordée au réseau EU. Raccorder la descente au réseau EP côté rue.', 'Descente arrière bouchée, non raccordée au réseau EP côté rue'),
        meme(AV, 'Descente avant bouchée, non raccordée au réseau EP à l\'arrière', 'Descente avant sur EU, à raccorder sur EP comme l\'arrière', 'Descente avant sur EU, à raccorder sur EP, comme l\'arrière', 'Descente avant sur EU. Raccorder la descente sur EP comme celle de l\'arrière.',
          'Descente avant sur EU. Raccorder la descente sur EP, à l\'arrière.', 'Descente avant sur EU, à raccorder sur le regard EP de la descente arrière', 'Raccorder la descente avant sur la descente arrière', ['Descente sur EU, à raccorder sur EP, à l\'arrière', 'Façade avant'],
          ['Descente sur EU, non raccordée sur EP, à l\'arrière', 'Façade avant'], 'Descente avant sur EU. La descente est à raccorder sur EP, à l\'arrière.',
          'Descente avant bouchée. La descente est raccordée au réseau EU à l\'arrière.', 'Descente avant bouchée. La descente n\'est pas raccordée au réseau EP à l\'arrière.'),
        meme(RIEN, 'Façade avant : descente sur EU, non raccordée au réseau EP à l\'arrière.')],
      ['5, « à raccorder », puis le côté du réseau', meme(AR, 'Descente arrière raccordée sur EU. À raccorder au réseau EP existant côté rue.', ['Descente bouchée, à raccorder au réseau EP existant à l\'avant', FA]), meme(AV, 'Descente avant sur EU, à raccorder au réseau EP situé à l\'arrière')],
      ['6, « l\'autre descente »', meme(AR, 'La descente avant est sur EP, l\'autre descente à l\'arrière est sur EU'), meme(AV, 'Descente avant sur EU. L\'autre descente arrière : conforme')],
      ['7, en règle, puis son défaut dans une phrase à part', meme(LES2, ...['Coude cassé', 'Elle n\'est pas conforme', 'Tuyau percé', 'Absence de regard en pied', 'Curage nécessaire'].map(x => 'Descente avant sur EP. ' + x + '. Descente arrière sur EU.'))],
      ['8, « côté rue », « côté jardin » contre une tête déjà servie', meme(AR, 'Façade avant : descente conforme. Descente côté jardin bouchée.'), meme(AV, 'Arrière : descente conforme. Descente côté rue bouchée.', 'À l\'arrière, la descente est conforme ; celle côté rue est bouchée')],
      ['9, « et à l\'arrière, sur EP »', meme(AV, 'Descente avant sur EU et à l\'arrière, sur EP'), meme(AR, 'Descente avant sur EP et à l\'arrière, sur EU')],
      ['10, « sur EP ? »', meme(AV, 'Descente avant sur EP ? Descente arrière sur EU.', 'Descente avant : EP ? Descente arrière sur EU.')],
      ['11, « avant rejet EU »', meme(LES2, 'Descentes arrière et avant rejet EU', 'Descente avant rejet EU, arrière cassée')],
      ['12, sur les deux réseaux', meme(LES2, 'Descente avant sur EP et aussi sur EU. Arrière bouchée.', 'Descente avant sur EP mais aussi sur EU, arrière sur EU', 'Descente avant sur EP et en plus sur EU. Descente arrière bouchée.', 'Descente avant sur EP et EU et descente arrière sur EU')],
      ['13, ce qu\'il faut faire, dit après la descente en règle', meme(AV, 'Descente avant sur EU. Descente arrière conforme. À raccorder sur EP.', 'Descente avant sur EU. Descente arrière conforme. À mettre en conformité.', 'Descente avant bouchée. Descente arrière conforme. À déboucher.',
        'Descente avant sur EU, à raccorder sur EP (descente arrière conforme)')],
      ['14, la seconde en règle ou sans état, mal séparée', meme(AV, 'Descente avant : sur EU (descente arrière conforme)', 'Descente avant : sur EU descente arrière : sur EP', 'Descente avant bouchée descente arrière : conforme', 'Descente avant en fonte cassée, descente arrière en PVC',
        'La descente avant n\'est pas raccordée aux EP, celle de l\'arrière l\'est', ['Descente sur EU, à l\'arrière, conforme', 'Façade avant'], ['Descente bouchée, pour l\'arrière, RAS', 'Façade avant'])],
      ['15, ce que dit le verbe ou le nom vaut pour toute l\'énumération', meme(LES2, 'Raccorder les descentes avant et arrière au réseau EP', 'Raccorder la descente à l\'avant et la descente à l\'arrière au réseau EP',
          'Mauvais raccordement des descentes avant et arrière au réseau EP', 'Raccordement des descentes avant et arrière au réseau EP : non conforme', 'Déconnecter les descentes avant et arrière du réseau EU',
          'Remplacer les descentes avant et arrière (regard cassé)', 'Refaire les gouttières avant et arrière (mise en conformité)'),
        meme(AV, 'Absence de regard en pied de descente EP avant. Descente arrière sur EU.'), meme(RIEN, 'Descente bouchée à l\'avant et à l\'arrière du regard', 'Déconnecter les descentes à l\'avant et à l\'arrière du réseau EU')],
      ['16, en règle, puis le tampon du regard, le regard et la grille, ou un bouchon devant le regard', meme(LES2, 'Descente avant sur EP, tampon du regard cassé. Descente arrière sur EU.', 'Descente arrière sur EP, regard et tampon cassés. Descente avant sur EU.',
          'Descente avant sur EP, bouchée avant le regard. Descente arrière sur EU.', 'Descente avant sur EP, bouchée au ras du regard. Descente arrière sur EU.', 'Descente avant en bon état, rejet dans le regard EU existant. Descente arrière bouchée.',
          'Descente avant en bon état, va au regard EU existant. Descente arrière bouchée.'), meme(LES2 + '+grilles', 'Descente avant sur EP, regard et grille bouchés. Descente arrière sur EU.', 'Descente avant sur EP, regard, grille bouchés. Descente arrière sur EU.'), meme(AR + '+grilles', 'Descente avant sur EP, grille bouchée. Descente arrière sur EU.')],
      ['17, le même défaut dans une phrase à part, ou le côté loin du mot', meme(LES2, 'Descente avant sur EP. Tampon du regard cassé. Descente arrière sur EU.', 'Descente avant sur EP. Elle est cassée avant le regard. Descente arrière sur EU.',
          'Descente à l\'avant sur EP, regard bouché. Descente à l\'arrière sur EU.', 'Descente à l\'avant sur EP. Coude cassé. Descente à l\'arrière sur EU.', 'Façade avant : descente sur EP, regard bouché. Façade arrière : descente sur EU.',
          'Descente côté rue sur EP, regard cassé. Descente côté jardin sur EU.'), meme(AR, 'Descente avant sur EP ; regard avant bouché ; descente arrière sur EU'), meme(RIEN, 'Descente à l\'avant : RAS. Regard plein.')],
      ['19, ne font douter que le défaut d\'une pièce sans ligne ou un défaut dit sans son objet', meme(LES2, 'Descente à l\'avant sur EP, regard sans tampon. Descente à l\'arrière sur EU.', 'Descente à l\'avant : RAS. Coude percé, descente à l\'arrière bouchée.',
          'Descente à l\'avant sur EP. Fixation manquante. Descente à l\'arrière sur EU.', 'Descente à l\'avant : RAS. Percée. Descente à l\'arrière bouchée.'), meme(AR, ...['Colorant vu dans le réseau EU', 'Tampon à remplacer', 'Propriétaire absent'].map(x =>
          'Descente à l\'avant : RAS. ' + x + '. Descente à l\'arrière bouchée.')), meme(AR + '+grilles', 'Descente à l\'avant : RAS. Grille du garage bouchée. Descente à l\'arrière bouchée.')],
      ['20, un verdict ou un conseil qui conclut, une phrase sur le bâtiment', meme(AV, 'Descente avant sur EU, descente arrière sur EP, non conforme.',
          'Descente à l\'avant sur EU, descente à l\'arrière OK => NC', 'Descente avant sur EU (non conforme), descente arrière sur EP (conforme).',
          'Descente à l\'avant bouchée. Descente à l\'arrière OK. Habitation non conforme.', 'Descente à l\'avant bouchée, maison non conforme, descente à l\'arrière OK',
          'Descente avant sur EU, descente arrière sur EP au regard, à reprendre', 'Descente à l\'avant bouchée. Descente à l\'arrière OK mais non conforme.'),
          meme(AR, 'Descente avant sur EP -> C, descente arrière sur EU -> NC', 'Descente avant sur EP, regard OK, descente arrière sur EU, NC',
          'Descente à l\'avant sur EP. Le regard est OK. Descente à l\'arrière bouchée. NC'), meme(LES2, 'Descente avant bouchée et descente arrière percée, non conforme',
          'Descentes à l\'avant et à l\'arrière sur EU => NC')],
      ['21, un ouvrage qui n\'est pas à la descente, un défaut réparé, le regard de l\'autre côté', meme(AR, 'Descente à l\'avant sur EP. Fosse septique pleine. Descente à l\'arrière sur EU.',
          'Descente à l\'avant : RAS. Avaloir bouché. Descente à l\'arrière bouchée.', 'Descente à l\'avant sur EP, regard EU plein, descente à l\'arrière sur EU',
          'Descente à l\'avant : RAS. Coude cassé, remplacé. Descente à l\'arrière bouchée.', 'Descente à l\'avant conforme et EU OK, descente à l\'arrière bouchée'),
          meme(RIEN, 'Descente à l\'avant sur EP. Regard arrière cassé, tampon HS.')],
      ['22, deux façades en tête sans ponctuation entre elles', meme(AR, 'Façade avant : descente OK façade arrière : descente HS', 'Avant : descente OK. EU OK arrière : descente percée'),
          meme(LES2, 'Avant : descente bouchée arrière : descente percée')],
      ['18, « la descente » redite avec le côté du réseau', meme(AR, 'Descente arrière sur EU.\nLa descente n\'est pas raccordée au réseau EP à l\'avant.', ...['qui se trouve', 'visible', 'déjà en place'].map(x => 'Descente arrière sur EU. La descente n\'est pas raccordée au réseau EP ' + x + ' à l\'avant.'),
          ...['va', 'part', 'se rejette'].map(x => 'Descente arrière bouchée. La descente ' + x + ' au réseau EU à l\'avant.')), meme(AV, 'Descente avant sur EU. Celle-ci n\'est pas raccordée au réseau EP à l\'arrière.', 'Descente avant bouchée. Celle-ci est sur EU à l\'arrière.')],
      ['23, une note entre parenthèses après le côté', meme(AV, 'Façade arrière : descente OK (contrôlé). Descente avant (contrôlé) sur EU.', 'Descente arrière OK. Descente avant (testé) bouchée.',
          'Descente arrière OK, descente avant (contrôlée) sur EU.'), meme(AR, 'Descente avant (visité) OK, arrière bouchée.', 'Descente arrière bouchée avant contrôle.')],
      ['témoins', meme(AR, 'Descente avant sur EP. Descente arrière bouchée. Regard bouché.', 'Descente avant conforme, descente arrière bouchée (regard plein)', 'Descente arrière bouchée, à raccorder sur EP', ['Descente non raccordée au réseau EP, à l\'arrière', 'Côté jardin'],
          'Descente sans regard en pied de chute à l\'arrière', 'Descente avant visitable ; descente arrière visible, à reprendre'),
        meme(LES2, 'Descente avant bouchée, descente côté jardin sur EU', 'Descente avant bouchée, comme à l\'arrière', 'Descente avant non raccordée au réseau EP et à l\'arrière', 'Descente cassée à l\'avant. Descente à remplacer, à l\'arrière.',
          'Descente avant bouchée. Descente non raccordée au réseau EP à l\'arrière.', 'Descente avant bouchée. Descente non raccordée au réseau EP, à l\'arrière.'), meme(AV, 'EP avant à mettre en conformité', 'Fuite de la descente à l\'avant et descente à l\'arrière conforme'),
        meme(AR + '+grilles', 'Descente arrière bouchée avant rejet au caniveau'), meme(AV + '+grilles', 'Raccorder la descente avant et la grille arrière au réseau EP'), meme(RIEN, 'Descente bouchée, à déboucher à l\'arrière')]
    ]) await table('250 (' + d + ')', [].concat(...cas));
    /* 251 (m264) : défauts nés de m240 et de m241, trouvés à la relecture d'ensemble, un groupe chacun, puis ce qui devait rester lu. EU : lignes ajoutées à la main */
    const WE = 'WC à l\'étage', W2 = 'WC étage', LE = 'Lave-linge étage', E1 = '[' + WE + ']', eu = (att, ...T) => T.map(o => [o, att, '', [WE]]),
      un = (l, ...T) => T.map(x => [x[0], x[1].replace(/^\+(?=(.)?)/, (t, c) => '[' + l + ']' + (c ? '+' : '')), x[2] || '', [l]]);
    for (const [d, res, ...cas] of [
      ['1, deux têtes sans ponctuation, un autre ouvrage sous la seconde', 'EP', meme(AV + '+grilles', 'Avant : descente bouchée arrière : grille bouchée', 'À l\'avant descente bouchée, à l\'arrière grille bouchée', 'Avant : descente bouchée. Arrière : grille bouchée'),
        meme(AV, 'Avant : descente bouchée arrière : regard sans défaut', 'Avant : descente sur EU arrière : regard OK'), meme(AR, 'Avant : regard ok arrière : descente bouchée'),
        meme('grilles', 'À l\'avant descente bouchée à l\'arrière grille bouchée', 'Façade avant descente bouchée façade arrière grille bouchée')],
      ['2, un côté en règle, puis la descente de l\'autre', 'EP', meme(AR, 'façade avant ok, descente cote jardin bouchee', 'façade avant ok descente arrière bouchee', 'Avant RAS descente arrière bouchée', 'Descente côté rue ok descente côté jardin bouchée'),
        meme(AV, 'RAS à l\'arrière, descente côté rue percée', 'RAS à l\'arrière descente avant percée'),
        meme(RIEN, 'façade avant ok descente cote jardin bouchee', 'avant ok descente cote jardin bouchee', 'Avant : OK descente côté jardin bouchée', 'RAS à l\'arrière descente côté rue percée')],
      ['3, une descente seulement nommée par une phrase à elle', 'EP', meme(AR, 'Façade avant : 2 descentes. Façade arrière : 1 descente bouchée.', 'Avant : 1 descente. Arrière : 1 descente cassée.', 'Façade avant : descente existante. Façade arrière : descente bouchée.', 'Descente avant. Descente arrière bouchée. Voir photo.',
        'Descentes avant et arrière. Descente arrière bouchée.'), meme(LES2, 'Descente avant. Descente arrière. Bouchées.', 'Façade avant : 1 descente. Façade arrière : 1 descente. Toutes sur EU.', 'Descente avant et descente arrière bouchées')],
      ['4, l\'avant dit à son bon réseau, un autre avant en défaut', 'EP', meme(AV, 'Descente avant gauche sur EP. Descente arrière sur EP et descente avant droite au sol.', 'Descente avant gauche sur EP. Descente arrière sur EP, descente avant droite sur trottoir.'),
        meme(AR, 'Descente avant sur EP. Descente arrière sur le trottoir.')],
      ['5, un lieu en règle, puis une phrase à part', 'EU', eu(E1, 'Étage : WC sur EP. RDC : WC conforme. Voir photo.', 'Étage : WC sur EP. RDC : WC OK (photo 2).', 'Étage : WC sur EP. RDC : WC raccordé sur EU. Travaux à prévoir.', 'Étage : WC sur EP. RDC : WC OK. Habitation non conforme.',
        'Étage : WC sur EP. RDC : WC conforme => NC', 'Étage : WC bouché. RDC : WC conforme. RAS pour le reste.', 'Étage : WC sur EP. RDC : WC OK. Propriétaire prévenu.'), eu('evier', 'RDC : évier bouché. Étage : WC OK. Voir photo.', 'RDC : évier bouché. Étage : WC conforme. Test au colorant.')],
      ['6, « salle de bains », « machine à laver », « ainsi que » dans un lieu en règle', 'EU', eu(E1, 'RDC : salle de bains et WC OK. Étage : WC bouché.', 'RDC : machine à laver et WC OK. Étage : WC bouché.', 'Étage : WC sur EP. RDC : WC ok ainsi que l\'évier.', 'Étage : WC sur EP. RDC : WC raccordé au réseau public d\'eaux usées.'),
        [['Étage : lave-linge sur EP. RDC : lave-linge et WC OK. Garage : lave-linge sur EP.', '[' + LE + ']+lavelinge', '', [LE]]]],
      ['7, une pièce ou un appareil sans ligne au constat, dit avec le WC', 'EU', eu(E1, 'Étage : WC sur EP. RDC : WC et buanderie conformes.', 'Étage : WC sur EP. RDC : lave-mains et WC OK.', 'Étage : WC sur EP. RDC : WC et regard conformes.', 'Étage : WC sur EP. RDC : WC OK, buanderie bouchée.', 'RDC : WC, garage et cave OK. Étage : WC bouché.'),
        eu('evier', 'RDC : évier bouché. Étage : WC, lave-mains et chaudière OK.'), eu(E1 + '+wc', 'Étage : WC sur EP. RDC : WC et buanderie sur EP.', 'Étage : WC sur EP. RDC : WC bouché et garage OK.', 'Étage : WC sur EP. RDC : WC OK, tuyau percé.', 'Étage : WC sur EP. RDC : WC et garage OK, mais fuite.')],
      ['8, dans le doute, comme avant : le défaut dit après « en règle »', 'EU', eu(E1 + '+wc', 'Étage : WC sur EP. RDC : WC bouché. Voir photo.', 'Étage : WC sur EP. RDC : WC OK, mais fuit.', 'Étage : WC sur EP. RDC : WC neuf, bouché.', 'Étage : WC bouché. RDC : WC conforme. Bouché.', 'Étage : WC sur EP. RDC : WC conforme. Rejet dans la cour.',
        'Étage : WC sur EP. RDC : WC conforme. Cave : WC bouché.', 'Étage : WC sur EP. RDC : WC OK (fuite).', 'RDC : WC bouché. Étage : WC conforme (descellé).'), eu(E1 + '+evier', 'RDC : évier bouché. Étage : WC neuf, bouché.', 'RDC : évier bouché. Étage : WC neuf. Fuite.', 'Étage : WC sur EP. RDC : WC OK, évier sur EP.'),
        eu(E1 + '+sdb', 'Étage : WC sur EP. RDC : WC OK, douche sur EP.')],
      ['9, la salle de bain d\'un lieu dont le WC est en règle, l\'évier d\'un autre lieu bouché', 'EU', eu('evier+sdb', 'RDC : évier bouché. Étage : WC OK, salle de bain sur EP.', 'RDC : évier bouché. Étage : salle de bain bouchée, WC conforme.', 'RDC : évier bouché. Étage : WC existant. La salle de bain est sur EP.',
        'RDC : évier bouché. Étage : WC testés : salle de bain sur EP.')],
      ['10, le réseau que porte le nom d\'une ligne ajoutée, eaux usées', 'EU', [['Garage : WC bouché. EU cave : siphon bouché.', '[EU cave]+wc', '', ['EU cave']], ['RDC : évier bouché. Étage : WC sur regard EU.', 'evier', '', ['Regard EU']]]],
      ['11, le réseau que porte le nom d\'une ligne ajoutée ou d\'un ouvrage, eaux pluviales', 'EP', [['Garage, caniveau bouché. EP terrasse : grille bouchée.', '[EP terrasse]+grilles', '', ['EP terrasse']], ['Garage : grille bouchée. Cour : descente EP.', 'grilles', '', ['Descente de la cour']],
        ['Garage : descente EP, grille et siphon raccordés sur EU', '[Descente EP garage]+[Grille garage]+[Siphon garage]', '', ['Descente EP garage', 'Grille garage', 'Siphon garage']]]],
      ['12, où va l\'eau, ou un autre ouvrage, ne dit pas le côté de la descente', 'EP', meme(AR, 'Descente avant sur EP. Descente arrière raccordée au réseau EU de la rue.', 'Descente avant sur EP. Descente arrière rejoint la descente avant puis EU.', 'Descente avant sur EP. Descente arrière non visible depuis la rue.'),
        meme(AV, 'Descente arrière sur EP. Descente avant s\'évacue dans le jardin via un tuyau souple.', 'Descente arrière sur EP. Descente avant : puisard dans le jardin.'), meme('grilles', 'Descente avant sur EP. Grille avant bouchée.', 'Descentes avant et arrière raccordées sur EP. Grille arrière bouchée.')],
      ['13, un autre ouvrage après deux-points, le même côté redit', 'EP', meme(AR, 'Descente bouchée à l\'arrière : regard cassé', 'Descente bouchée côté jardin : siphon à nettoyer', 'Façade arrière : descente sur EU côté jardin regard cassé'),
        meme(AV, 'Descente cassée côté rue : dauphin à remplacer', 'Façade avant : descente percée côté rue regard absent')],
      ['14, un défaut dit au pluriel, ou des descentes ensemble', 'EP', meme(LES2, 'Descente avant. Descente arrière raccordées sur EU.', 'Descente avant ; descente arrière raccordées EU', 'Raccorder les descentes sur EP. Descente avant. Descente arrière.')],
      ['15, un état qui ne juge pas (« testé », « neuf »), ou « conforme », puis le défaut', 'EU', [['RDC : WC testé. Raccordé sur EP. Étage : WC conforme.', 'wc', '', [W2]], ['Étage : WC OK. RDC : WC testé au colorant. Colorant vu dans le regard EP.', 'wc', '', [W2]], ['Étage : WC conforme. RDC : WC neuf. Fuite.', 'wc', '', [W2]],
        ['Étage : WC OK. RDC : WC et évier testés au colorant. Colorant vu dans le regard EP.', 'wc+evier', '', [W2]], ['Étage : WC sur EP. RDC : WC conforme. Rejet dans la cour.', '[' + W2 + ']+wc', '', [W2]]]],
      ['16, ce qui vaut pour deux appareils ou deux lieux', 'EU', eu('wc+evier', 'RDC : évier sur EP, WC sur la même évacuation. Étage : WC OK.'), eu(E1 + '+wc', 'Étage : WC existant. RDC : WC existant. Tous deux sur EP.', 'RDC : WC testé. Étage : WC testé. Les deux sur EP.')],
      ['17, « pas de WC », « (C) », et le bon réseau suivi d\'un conseil', 'EU', [['Étage : WC sur EP. RDC : pas de WC.', '[' + W2 + ']', '', [W2]], ['Étage : WC (NC). RDC : WC (C).', '[' + W2 + ']', '', [W2]], ['Étage : WC sur EP. RDC : WC sur EU. À reprendre.', '[' + W2 + ']', '', [W2]],
        ['Étage : WC sur EP. RDC : pas de WC, évier sur EP.', '[' + W2 + ']+evier', '', [W2]], ['Étage : WC sur EP. RDC : absence de siphon sur l\'évier.', '[' + W2 + ']+evier', '', [W2]]]],
      ['18, une phrase générale après les lieux les met tous en cause', 'EU', eu(E1 + '+wc', 'RDC : WC. Étage : WC. Les deux raccordés sur EP.', 'RDC : WC testés. Étage : WC testés. Tout part sur EP.', 'Étage : WC testé. RDC : WC testé. Colorant retrouvé au réseau EP pour les deux.'),
        eu(E1 + '+wc+evier', 'Étage : WC présent. RDC : WC et évier présents. Tout est raccordé sur EP.'), eu(E1 + '+evier', 'Étage : WC testé. RDC : évier testé. Colorant retrouvé au réseau EP.')],
      ['19, une installation énumérée avec celle de la ligne ajoutée', 'EU', [['Étage : WC et cuisine sur EP. RDC : cuisine OK. Voir photo.', '[' + W2 + ']+cuisine', '', [W2]], ['Étage : WC sur EP, évier sur EP. RDC : évier OK, lave-linge sur EP.', '[' + W2 + ']+lavelinge+evier', '', [W2]]]],
      ['20, l\'autre mot pour l\'installation d\'une ligne ajoutée', 'EU', [['RDC : WC OK. Étage : toilettes bouchées.', W2], ['RDC : évier OK. Étage : lavabo bouché.', 'Évier étage'], ['Étage : lavabo sur EP. RDC : évier sur EU.', 'Évier étage'], ['Étage : machine à laver sur EP. RDC : lave-linge OK.', LE],
        ['Étage : douche sur EP. RDC : salle de bain OK.', 'Salle de bain étage'], ['RDC : salle de bain OK. Étage : SDB bouchée.', 'Douche étage']].map(x => [x[0], '[' + x[1] + ']', '', [x[1]]])
        .concat([['Étage : baignoire bouchée. RDC : WC OK.', 'sdb', '', ['Douche étage']], ['RDC : conforme. Étage : WC bouché. Dépendance : salle de bain descellée.', 'wc+sdb', '', ['Douche (étage)']],
          ['Garage : non raccordé. Cour : lavabo et WC bouchés. Rien à signaler au sous-sol.', 'wc+evier', '', ['Évier du garage']]], ['Toilettes extérieures bouchées. Étage : WC OK.|WC extérieur', 'Lavabo du R+1 bouché. RDC : évier OK.|Évier R+1',
            'Lavabo du garage bouché, côté rue. RDC : évier OK.|Évier garage'].map(x => x.split('|')).map(x => [x[0], '[' + x[1] + ']', '', [x[1]]]))],
      ['21, ce qu\'un lieu dit d\'autre que son appareil en règle', 'EU', [['Étage : WC OK, évier sur EP. RDC : évier OK.', 'evier'], ['Étage : WC neuf, lave-linge sur EP. RDC : lave-linge sur EU.', 'lavelinge'], ['RDC : WC et salle de bain OK. Étage : WC OK, salle de bain sur EP.', 'sdb'],
        ['RDC : cuisine OK. Étage : WC OK. Cuisine sur EP.', 'cuisine']].map(x => [x[0], x[1], '', [W2]])],
      ['22, l\'état dit après deux-points ou un tiret, « => NC »', 'EU', un('Salle de bain étage', ['RDC : évier sur EP. Étage : SDB : sur EU, WC : sur EP.', 'wc+evier'], ['RDC :\nÉvier - NC\nÉtage :\nSalle de bain - conforme\nWC - NC', 'wc+evier']),
        un(W2, ['Étage : évier OK, WC => NC. RDC : lave-linge fuyard.', '+lavelinge'], ['RDC : WC testé -> NC. Étage : WC testé -> OK.', 'wc'])],
      ['23, une phrase à part, pour le seul dernier lieu ou pour tous', 'EU', un(W2, ['RDC : WC OK. Étage : 2 WC, les deux partent dans le réseau EP.', '+'], ['RDC : WC raccordé. Étage : WC testé. Il sort dans la cour.', '+'], ['RDC : WC testé. Étage : WC existant. Rejet dans la cour.', '+'],
        ['RDC : WC testé. Étage : WC testé. Colorant vu dans la cour.', '+wc'], ['RDC : WC OK. Étage : WC bouché. Tout déborde.', '+'], ['RDC : WC OK. Étage : WC sur EP. Colorant vu dans les deux regards.', '+'])],
      ['24, un défaut que dit un mot neutre, un autre lieu en règle', 'EU', un(W2, ['Garage : lave-linge directement dans la cour. Étage : WC sur EP.', '+lavelinge'], ['RDC : fumée au WC. Étage : WC sur EP.', '+wc'], ['Étage : WC bouché. RDC : évier OK. Voir photo.', '+', 'WC'])],
      ['25, l\'autre mot pour l\'installation, lieu dit après', 'EU', un('Toilettes RDC', ['WC du RDC OK. À l\'étage : WC bouché.', 'wc']), un('SDB studio', ['La salle de bain du studio conforme. La SDB de la cave : sur EP.', 'sdb'])],
      ['26, un lieu que seul le deux-points fait reconnaître', 'EU', un('WC RDC', ['Atelier : évier OK. RDC : WC sur EP.', '+']), un(W2, ['Étage : WC sur EP. RDC : évier conforme. Regard EU dans la cour.', '+'])],
      ['27, les deux descentes, une grille ou un siphon de sol en règle ailleurs', 'EP', un('Descente garage', ['Garage : descente bouchée. Maison : descentes avant et arrière OK.', '+']), un('Descente véranda', ['Abri : grille (OK). Véranda : descente cassée.', '+'], ['Abri, grille OK. Véranda : descente cassée.', '+']),
        un('Caniveau véranda', ['Véranda : caniveau bouché. Terrasse : siphon de sol (OK).', '+'], ['Véranda : caniveau bouché. Terrasse : siphon de sol bouché.', '+siphon_sol'])],
      ['28, un conseil ou un verdict à la fin, après un lieu en règle', 'EU', un('Évier étage', ['Garage : évier sur EP. Étage : évier conforme. À reprendre.', 'evier'], ['Garage : évier hors service. Étage : évier sur EU. À mettre en conformité.', 'evier'], ['Étage : évier conforme. À reprendre.', '+']),
        un(W2, ['Garage : WC sur EP. Étage : WC conforme. Non conforme.', 'wc'], ['RDC : évier bouché. Étage : WC testé. NC.', '+evier'])],
      ['29, « raccordé à la boîte »', 'EU', un(W2, ['RDC : évier bouché. Étage : WC raccordé à la boîte.', 'evier'], ['RDC : évier bouché. Étage : WC raccordé à la boîte du voisin.', '+evier'], ['RDC : évier bouché. Étage : WC non raccordé à la boîte.', '+evier'], ['RDC : évier bouché. Étage : WC raccordé à la boîte EP.', '+evier'])],
      ['30, une fin qui ne dit rien d\'une installation', 'EU', un(W2, ...['Visite avec le locataire.', 'Photo jointe.', 'Maison habitée.', 'Devis demandé.', 'Contre-visite à prévoir.', 'Mise aux normes à prévoir.'].map(f => ['RDC : évier bouché. Étage : WC OK. ' + f, 'evier']),
        ['RDC : évier bouché. Étage : WC OK. Odeurs.', '+evier'])],
      ['31, « à réparé », « à raccordé » pour « à réparer », « à raccorder »', 'EU', un(W2, ['RDC : évier bouché. Étage : WC à réparé.', '+evier'], ['RDC : évier bouché. Étage : WC à raccordé sur EU.', '+evier'], ['RDC : ÉVIER BOUCHÉ. ÉTAGE : WC A RACCORDE SUR EU.', '+evier'],
        ['RDC : évier bouché. Étage : WC, raccorder à la boîte.', '+evier'], ['RDC : évier bouché. Étage : WC raccordé sur EU, a été réparé.', 'evier'], ['RDC : WC à raccordé sur EU. Étage : WC OK.', 'wc']),
        meme('wc+sdb', 'Salle de bain à raccordé sur EU. WC bouché.', 'WC à raccordé sur EU. Salle de bain bouchée.'), meme('wc', 'Salle de bain raccordée sur EU. WC bouché.')],
      ['31, la descente « à raccordé »', 'EP', meme(LES2, 'Descente avant à raccordé sur EP. Descente arrière percée.', 'Descente avant à réparé. Descente arrière percée.'), meme(AR, 'Descente avant raccordée sur EP. Descente arrière percée.')],
      ['32, « OK ? » est un doute', 'EU', un(W2, ['RDC : évier bouché. Étage : WC OK ?', '+evier'], ['RDC : évier bouché. Étage : WC raccordé sur EU ?', '+evier'], ['RDC : évier bouché. Étage : WC sur EU (?).', '+evier'], ['RDC : évier bouché ? Étage : WC OK.', 'evier'], ['RDC : WC OK ? Étage : WC bouché.', '+wc'])],
      ['33, tout est dit en règle, puis un défaut à part', 'EU', un(W2, ['Étage : WC OK. RDC : évier OK. Regard à curer.', 'evier'], ['Étage : WC OK. RDC : évier OK. Non conforme.', 'evier'], ['Étage : WC OK. RDC : WC OK. Pas de ventilation.', 'wc'], ['RDC : WC OK. Étage : WC OK. Regard à curer.', '+'])],
      ['34, la lettre d\'un bâtiment ou d\'un logement n\'est pas « à »', 'EU', meme('wc', 'Salle de bain bâtiment A raccordée sur EU. WC bâtiment B sur EP.', 'Évier logement A raccordé sur EU. WC logement B raccordé sur EP.', 'Cuisine bâtiment A raccordée sur EU. WC bouché.'),
        un(W2, ['Étage : WC A réparé. RDC : évier bouché.', 'evier'], ['Étage : WC studio A raccordé sur EU. RDC : évier bouché.', 'evier'], ['RDC : évier bouché. Étage : WC a raccordé sur EU.', '+evier'], ['RDC : évier bouché. Étage : WC a réparé.', '+evier'])],
      ['34, la descente du bâtiment A', 'EP', meme(AR, 'Descente avant bâtiment A raccordée sur EP. Descente arrière bâtiment B percée.', 'Descente avant logement A raccordée sur EP. Descente arrière logement B raccordée sur EU.')],
      ['35, « 2ème », « 3ème » dans la ligne ajoutée', 'EU', un('WC 2ème', ['RDC : WC OK. 2ème : WC sur EP.', '+']), un('Évier 3ème', ['RDC : évier OK. 3ème : évier sur EP.', '+']), un('Douche 2ème', ['RDC : WC OK. 2ème : douche bouchée.', '+'])],
      ['36, « testé photo 1 », « testé à la fumée », « raccordé au réseau public »', 'EU', un(W2, ['RDC : WC testé photo 1. Étage : WC testé photo 2. Raccordés sur EP.', '+wc'], ['Étage : WC testé à la fumée. RDC : WC testé à la fumée. Raccordés sur EP.', '+wc'],
        ['Étage : WC raccordé au réseau public. RDC : WC OK. Non conforme.', 'wc'], ['RDC : WC OK. Étage : WC raccordé au réseau public. À reprendre.', '+'], ['Étage : WC testé à la fumée. RDC : WC OK. À reprendre.', 'wc'])],
      ['37, une phrase au pluriel vaut pour tous les lieux, une phrase au singulier pour le dernier', 'EU', un(W2, ...['Les deux non conformes.', 'Les deux à reprendre.', 'Tout est à raccorder.', 'Aucun raccordé.', 'Tous non raccordés.', 'L\'ensemble est non conforme.'].map(f => ['Étage : WC testé. RDC : WC testé. ' + f, '+wc']),
        ...['Non conforme.', 'À reprendre.', 'À raccorder au réseau EU.', 'Raccordé sur EP.'].map(f => ['Étage : WC testé. RDC : WC testé. ' + f, 'wc'])), un('Lave-linge cave', ...['Non raccordés.', 'Non conformes.', 'Ils sont à raccorder au réseau EU.', 'Aucun raccordé au réseau EU.', 'Les deux à nettoyer.'].map(f => ['Cave : lave-linge existant. RDC : évier existant. ' + f, '+evier']),
        ['Cave : lave-linge existant. RDC : évier existant. À raccorder au réseau EU.', 'evier'])],
      ['37, les grilles de deux lieux', 'EP', un('Grille garage', ['Garage : grille existante. Cour : grille existante. Les deux sur EU.', '+grilles'], ['Garage : grille testée. Cour : grille testée. À déconnecter des EU.', 'grilles'])],
      ['38, « tous les joints », « les regards » ne sont pas les installations', 'EU', un(W2, ...['Tous les joints sont à refaire.', 'Tous les tuyaux sont à remplacer.', 'Tous les regards sont à curer.', 'Les joints sont à refaire.'].map(f => ['Étage : WC sur EP. RDC : WC OK. ' + f, '+']))],
      ['39, une question qui ne porte pas sur l\'installation', 'EU', un(W2, ['RDC : évier sur EP. Étage : WC OK. Propriétaire prévenu ?', 'evier'], ['RDC : évier sur EP. Étage : WC OK. Raccordé ?', '+evier'])],
      ['40, un lieu dit en règle n\'a pas le défaut d\'un autre lieu, l\'appareil dit par un autre mot', 'EU', un(W2, ['Étage : toilettes OK. Atelier : toilettes sur EP.', 'wc'], ['Étage : toilettes OK. Chambre : toilettes sur EP.', 'wc'], ['Étage : toilettes sur EP. Atelier : toilettes OK.', '+']),
        un('WC maison', ['Maison : toilettes OK. Garage : toilettes sur EP.', 'wc'], ['Maison : toilettes OK. Studio : toilettes sur EP.', 'wc']), un('Évier appartement 2', ['Appartement 2 : lavabo OK. Cave : lavabo sur EP.', 'evier'], ['Appartement 2 : lavabo bouché. Cave : lavabo OK.', '+'])],
      ['41, l\'installation dite en règle par un autre mot que la ligne du formulaire', 'EU', [['Étage : toilettes OK, lavabo bouché.', '[Évier étage]', '', [W2, 'Évier étage']], ['Étage : toilettes OK. Lavabo bouché.', '[Évier étage]', '', [W2, 'Évier étage']], ['Étage : toilettes bouchées, lavabo OK.', '[WC étage]', '', [W2, 'Évier étage']]]],
      ['42, mené à un ouvrage EP, puis une installation en règle', 'EU', un(W2, ['RDC : WC au caniveau, évier OK. Étage : WC OK.', 'wc'], ['RDC : lave-linge dans le siphon de sol, évier OK. Étage : WC OK.', 'lavelinge'], ['RDC : évier dans la descente, lave-linge OK. Étage : WC OK.', 'evier'], ['Étage : WC à la gouttière, douche OK. RDC : WC OK.', '+'])],
      ['43, ce qu\'un lieu dit d\'autre garde son titre', 'EU', un('Évier atelier', ['Atelier, lave-linge OK, évier bouché. Étage, évier OK.', '+'], ['Atelier : WC OK, évier bouché. Étage : WC OK, évier OK.', '+']), un('Évier local commercial', ['Local commercial : WC OK, lavabo bouché. Étage : WC OK, évier OK.', '+']),
        un('WC extension', ['Extension : toilettes bouchées, évier OK. Étage : WC OK.', '+'])],
      ['44, deux lignes ajoutées, chacune dite par un autre mot, ou l\'une par le sien', 'EU', [['Étage : toilettes et lavabo sur EP.', '[WC étage]+[Évier étage]', '', [W2, 'Évier étage']], ['Étage : toilettes et évier sur EP.', '[WC étage]+[Évier étage]', '', [W2, 'Évier étage']], ['Étage : SDB et toilettes sur EP.', '[WC étage]+[Salle de bain étage]', '', [W2, 'Salle de bain étage']],
        ['RDC : lavabo bouché. Étage : toilettes sur EP.', '[Évier RDC]+[WC étage]', '', ['Évier RDC', W2]], ['Étage : WC bouché, lavabo OK.', '[WC étage]', '', [W2, 'Évier étage']]]],
      ['45, dans le doute, la salle de bain compte comme le WC à côté de l\'évier d\'un autre lieu', 'EU', [['RDC : évier OK. Étage : WC, SDB OK. Regard à curer.', '[WC étage]+[SDB étage]', '', [W2, 'SDB étage']], ['RDC : évier bouché. Étage : SDB OK. Regard à curer.', '[SDB étage]+evier', '', ['SDB étage']], ['RDC : évier bouché. Étage : SDB OK.', 'evier', '', ['SDB étage']]]],
      ['46, une installation dite à deux lieux : ce qui suit n\'est pas perdu', 'EU', un('WC à l\'étage', ['RDC : évier sur EP. WC du RDC et de l\'étage raccordés au réseau EP. Lave-linge sur EP.', '+wc+lavelinge+evier'], ['RDC : évier bouché. WC du RDC, de l\'étage et du sous-sol bouchés. Lave-linge cassé.', '+wc+lavelinge+evier'],
        ['RDC : évier bouché. WC du RDC et de l\'étage bouchés. Lave-linge fuyard.', '+wc+lavelinge+evier']), un(W2, ['RDC : évier bouché. WC du RDC et de l\'étage conformes.', 'evier']), un('WC RDC', ['RDC : évier bouché. WC du RDC et de l\'étage conformes.', 'evier']),
        [['RDC : évier bouché. WC du RDC et de l\'étage bouchés. Lave-linge fuyard.', '[WC RDC]+[WC à l\'étage]+lavelinge+evier', '', ['WC RDC', 'WC à l\'étage']], ['RDC : évier sur EP. WC au sous-sol et à l\'étage raccordés au réseau EP. Lave-linge sur EP.', '[WC sous-sol]+[WC étage]+lavelinge+evier', '', ['WC sous-sol', W2]],
        ['RDC : évier bouché. WC du RDC, de l\'étage et du sous-sol conformes.', 'evier', '', [W2, 'WC sous-sol']]]],
      ['46, les siphons de deux lieux', 'EP', [['Cour : grille bouchée. Siphons de la cour et du garage bouchés. Descente avant percée.', '[Siphon cour]+[Siphon garage]+gout_av+grilles', '', ['Siphon cour', 'Siphon garage']]]],
      ['47, les lavabos de deux lieux en règle, puis la salle de bain ou la cuisine', 'EU', un(W2, ['Lavabos du RDC et de l\'étage OK. Salle de bain bouchée.', 'sdb'], ['RDC : évier et salle de bain sur EP. Étage : salle de bain, étage RAS.', 'evier+sdb'], ['RDC : évier et cuisine sur EP. Étage : cuisine, étage RAS.', 'evier+cuisine'], ['Éviers du RDC et de l\'étage OK. Cuisine sur EP.', 'cuisine'], ['Éviers du RDC et de l\'étage RAS. Cuisine sur EP.', 'cuisine'], ['Dépendance - évier descellé, salle de bain sur EP ; RAS au RDC', 'evier+sdb'], ['RDC : lavabo obstrué. Extérieur : cuisine : évacuation cassée. Rien à l\'étage.', 'evier+cuisine'], ['Étage : évier bouché, cuisine sur EP. RAS à l\'extérieur.', 'evier+cuisine']), un('Évier étage', ['Lavabos du RDC et de l\'étage OK. Salle de bain bouchée.', 'sdb'])],
      ['48, « W.C. » et un autre appareil en défaut au même lieu', 'EU', un(W2, ...['Étage : W.C. bouché, évier sur EP. RDC : évier sur EU', 'Étage : W. C. bouché, évier sur EP. RDC : évier sur EU', 'Étage : W.C. bouché ; évier sur EP. RDC : évier sur EU', 'W.C. étage sur EP, évier sur EP. RDC : évier sur EU'].map(x => [x, '+evier']), ['W.C. étage sur EU. Évier bouché.', 'evier'], ['W.C. étage sur EU. W.C. RDC bouché.', 'wc'], ['W.C. étage sur EP. Lavabo du RDC sur EU.', '+'])],
      ['49, le côté de la descente, dans la phrase qui suit un autre lieu', 'EP', un('Grille terrasse', ['Cour : grille bouchée. Siphon de sol du garage bouché. Façade avant : descente percée.', 'gout_av+grilles+siphon_sol'], ['Cour : grille bouchée. Siphon de sol du garage bouché. Façade arrière : descente percée.', 'gout_ar+grilles+siphon_sol'],
        ['Cour : grille bouchée. Siphon de sol du garage bouché. Descente percée à l\'avant.', 'gout_av+grilles+siphon_sol'], ['Cour : grille bouchée. Siphon de sol du garage bouché. Descentes percées à l\'avant et à l\'arrière.', 'gout_av+gout_ar+grilles+siphon_sol'], ['Cour : grille bouchée. Siphon de sol du garage bouché. Descente côté rue percée.', 'gout_av+grilles+siphon_sol'])],
      ['50, « Colorant vu » vaut pour les lieux testés, ou pour tous quand aucun n\'est dit testé', 'EU', un(W2, ['Étage : WC existant. RDC : WC existant. Colorant vu dans l\'EP.', '+wc'], ['Étage : WC testé. RDC : WC testé. Colorant vu dans la cour.', '+wc'], ['Étage : WC existant. RDC : WC testé. Colorant vu dans la cour.', 'wc'])],
      ['51, « à réparé », « à raccordé » : une action à faire, pas un état', 'EP', [['Descente avant OK. La descente arrière est à réparé.', 'gout_ar'], ['Descente avant sur EP et descente arrière à raccordé sur EP.', 'gout_ar'],
        ['Chute avant sur EP. Chute arrière à réparé.', 'gout_ar'], ['Avant : descente OK. Arrière : chute à raccordé. Cour : grille OK.', 'gout_ar', '', ['Grille cour']],
        ['Gouttière avant sur EP. Gouttière arrière est à raccordé.', 'gout_ar']]],
      ['51, en eaux usées', 'EU', [['Salle de bain à raccordé sur EU. Évier sur EU.', 'sdb'], ['WC et salle de bain à raccordés sur EU. Évier sur EU.', 'wc+sdb'],
        ['Évier bouché. Salle de bain à raccordé sur EU. Lave-linge sur EU.', 'evier+sdb'], ['Évier sur EU. Salle de bain à raccordé.', 'sdb'],
        ['Cuisine à raccordé sur EU. WC sur EU.', 'cuisine']]],
      ['52, « a raccordé » sans accent, après l\'installation et son lieu', 'EU', [['WC a raccordé sur EU. Évier extérieur a raccordé sur EU.', 'wc+evier'], ['WC a raccordé sur EU. Évier du studio a raccordé sur EU.', 'wc+evier'],
        ['WC extérieur a raccordé sur EU. Salle de bain du RDC a raccordé sur EU.', 'wc+sdb']]],
      ['53, le second lieu dit en règle, le premier en défaut', 'EU', [['RDC : évier bouché. WC à l\'étage sur EP, sous-sol OK.', 'wc+evier', '', ['WC sous-sol']], ['RDC : évier bouché. WC étage non conforme, cave conforme.', '[WC étage]+evier', '', ['WC étage', 'WC cave']],
        ['Cave : évier bouché. WC du RDC bouché, de l\'étage OK.', 'wc+evier', '', ['WC étage']], ['RDC : évier bouché. WC RDC bouché, étage OK.', 'wc+evier', '', ['WC étage']],
        ['RDC : évier bouché. WC à l\'étage bouché, sous-sol OK.', 'wc+evier', '', ['WC sous-sol']]]],
      ['53, en eaux pluviales', 'EP', [['Cour : siphon de sol bouché. Grille de la terrasse bouchée, garage OK.', 'grilles+siphon_sol', '', ['Grille garage']], ['Cour : siphon de sol bouché. Grille de la terrasse OK, garage bouchée.', 'grilles+siphon_sol', '', ['Grille terrasse']],
        ['Cour : siphon de sol bouché. Grille de la terrasse OK, garage bouchée.', '[Grille garage]+siphon_sol', '', ['Grille garage']]]],
      ['54, le second lieu en défaut, le premier en règle', 'EU', [['RDC : évier bouché. WC étage OK, sous-sol bouché.', 'wc+evier', '', ['WC étage']], ['RDC : évier bouché. WC étage OK et sous-sol bouché.', '[WC sous-sol]+evier', '', ['WC sous-sol']],
        ['RDC : évier bouché. WC étage sur EU, sous-sol sur EP.', 'wc+evier', '', ['WC étage']], ['RDC : évier bouché. WC étage OK, sous-sol engorgé.', 'wc+evier', '', ['WC étage']],
        ['RDC : évier bouché. WC étage OK, sous-sol en mauvais état.', 'wc+evier', '', ['WC étage']], ['RDC : évier bouché. WC étage OK, garage OK, sous-sol bouché.', 'wc+evier', '', ['WC étage']],
        ['RDC : évier bouché. WC étage et garage OK, sous-sol bouché.', 'wc+evier', '', ['WC étage']], ['RDC : évier OK. WC étage OK, sous-sol bouché.', 'wc', '', ['WC étage']],
        ['RDC : évier OK. Lave-linge étage OK, sous-sol sur EP.', 'lavelinge', '', ['Évier RDC']], ['Étage : évier bouché. Douche RDC OK, sous-sol non conforme.', '[Évier étage]+sdb', '', ['Évier étage']],
        ['Cave - salle de bain OK. Douche RDC testé OK, sous-sol fuyard.', 'sdb', '', ['Salle de bain de la cave', 'Salle de bain au RDC']], ['Cave : WC OK. WC RDC OK, garage bouché.', '[WC garage]', '', ['WC garage']],
        ['RDC : évier bouché. WC étage OK, garage OK, sous-sol OK.', 'evier', '', ['WC étage']], ['SDB de la cave NC. WC cave testé OK et garage non conforme. RDC : douche fuyarde.', '[WC garage]+[Salle de bain RDC]+sdb', '', ['WC garage', 'Salle de bain RDC']],
        ['WC RDC conforme et cave bouchée. SDB à l\'étage non conforme, à la cave en bon état. Lavabo du sous-sol bien raccordé.', '[WC cave]+sdb', '', ['WC cave']], ['RDC : SDB NC. WC cave OK, sous-sol fuyard.', 'wc+sdb', '', ['WC cave']],
        ['RDC : SDB NC. WC cave OK, sous-sol fuyard.', '[WC au sous-sol]+sdb', '', ['WC au sous-sol']], ['RDC : évier bouché. WC étage OK, garage inondé.', 'evier', '', ['WC étage']],
        ['RDC : évier bouché. WC étage OK, sous-sol non visité.', 'evier', '', ['WC étage']], ['RDC : évier bouché. WC étage OK, sous-sol à visiter.', 'evier', '', ['WC étage']]]],
      ['55, une installation en règle à deux lieux, sa ligne ajoutée d\'un autre nom', 'EU', [['Étage : évier bouché. SDB étage et sous-sol OK.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. SDB cave et garage RAS.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier bouché. Cuisine étage et garage conformes.', '[Évier étage]', '', ['Évier étage']], ['Sous-sol : machine à laver sur EP. Machine à laver garage et cave conformes.', '[Lave-linge sous-sol]', '', ['Lave-linge sous-sol']],
        ['RDC : évier bouché. Cuisine RDC et sous-sol OK.', '[Évier RDC]', '', ['Évier RDC']], ['Étage : évier bouché. Salle d\'eau étage et cave OK.', '[Évier étage]', '', ['Évier étage']]]],
      ['56, une phrase qui ne nomme aucune installation vaut pour le dernier lieu', 'EU', [['Étage : WC raccordé. RDC : évier raccordé. Aucun regard.', 'evier', '', ['WC étage']], ['Étage : WC raccordé. RDC : évier raccordé. Aucune ventilation.', 'evier', '', ['WC étage']],
        ['Étage : WC raccordé. RDC : évier raccordé. Des graisses dans le tuyau.', 'evier', '', ['WC étage']], ['Étage : WC raccordé. RDC : évier testé et bouché. Des graisses dans le tuyau.', 'evier', '', ['WC étage']]]],
      ['56, en eaux pluviales', 'EP', [['Terrasse : grille vérifiée. Cour : siphon de sol vérifié. Des racines dans le tuyau.', 'siphon_sol', '', ['Grille terrasse']]]],
      ['57, le côté dit en tête ne vaut pas pour la phrase qui suit un autre lieu', 'EP', [['Côté rue : grille bouchée. Grille du garage bouchée. Descente bouchée.', 'gout_av+grilles', '', ['Grille cour']], ['Côté rue : grille bouchée. Grille du garage bouchée. Descente percée.', 'gout_av+grilles', '', ['Grille cour']],
        ['Côté jardin : grille bouchée. Grille du garage bouchée. Descente percée.', 'gout_ar+grilles', '', ['Grille cour']]]],
      ['58, une précision entre parenthèses après l\'installation dite en règle', 'EP', [['Descente (avant) OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']], ['Descente (arrière) OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']],
        ['Descente (façade avant) OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']], ['Gouttières (avant et arrière) OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']]]],
      ['58, en eaux usées', 'EU', [['WC (client) OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['WC (au fond) OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']],
        ['WC (accès difficile) OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['WC (fuite) OK. Étage : évier bouché.', '[Évier étage]+wc', '', ['Évier étage']],
        ['WC (bouché) OK. Étage : évier bouché.', '[Évier étage]+wc', '', ['Évier étage']]]],
      ['59, un lieu non reconnu en tête : l\'installation dite d\'un autre mot', 'EU', [['Étage : évier bouché. Atelier : toilettes sur EP.', 'wc+evier', '', ['WC étage']], ['Étage : évier bouché. Commerce : toilettes sur EP.', 'wc+evier', '', ['WC étage']],
        ['Étage : évier bouché. Local technique : toilettes sur EP.', 'wc+evier', '', ['WC étage']], ['Étage : WC bouché. Gîte : lavabo sur EP.', 'wc+evier', '', ['Évier étage']],
        ['Étage : WC OK. Atelier : toilettes et lavabo sur EP.', 'wc+evier', '', ['Évier étage']]]],
      ['60, une phrase sans lieu en tête qui nomme la ligne ajoutée d\'un autre mot', 'EU', [['Sous-sol : évier OK. Lavabo au sous-sol bouché.', '[Évier sous-sol]', '', ['Évier sous-sol']], ['Garage : évier OK. Lavabo au sous-sol bouché.', '[Évier sous-sol]', '', ['Évier sous-sol']],
        ['Étage : WC OK. Toilettes à l\'étage bouchées.', '[WC étage]', '', ['WC étage']]]],
      ['61, « W.C. » en règle ou en défaut, d\'un autre mot, ou à deux lieux', 'EU', [['Étage : SDB sur EU. Toilettes étage OK. W.C. du RDC sur EP.', '[WC RDC]', '', ['WC RDC']], ['RDC : évier OK. Toilettes du RDC OK. W.C. de l\'étage bouché.', '[WC étage]', '', ['WC étage']],
        ['Le W.C. du RDC est raccordé sur EU ; le lavabo du RDC est OK ; la salle de bain de l\'étage : raccordée sur EP.', 'sdb', '', ['WC RDC']], ['RDC : évier bouché. W.C. étage OK, sous-sol bouché.', 'wc+evier', '', ['WC étage']],
        ['Garage - WC cassé ; SDB fuyarde. Annexe - évier bouché ; W.C. qui fuit', '[WC annexe]+wc+evier+sdb', '', ['WC annexe']]]],
      ['62, la pièce en défaut dans un lieu, en règle dans l\'autre', 'EU', [['R+1 : évier fissuré, machine à laver est sur EP\nRDC : salle d\'eau descellée\nSous-sol : douche et lave-linge sur EU\nÀ mettre en conformité.', 'lavelinge+evier+sdb', '', ['Machine à laver au sous-sol']], ['R+1 : évier fissuré. RDC : salle d\'eau bouchée. Sous-sol : douche et lave-linge sur EU.', '[Lavabo au R+1]+sdb', '', ['Lavabo au R+1']]]],
      ['63, une dernière phrase qui ne parle pas des installations', 'EU', [['Étage : WC testé. RDC : évier testé. Racines dans le regard.', 'evier', '', ['WC étage']], ['Étage : WC testé. RDC : évier testé. Boue dans le regard de branchement.', 'evier', '', ['WC étage']],
        ['Étage : WC testé. RDC : évier testé. Les deux regards sont pleins.', 'evier', '', ['WC étage']], ['Étage : WC testé. RDC : évier testé. Tous les regards sont pleins.', 'evier', '', ['WC étage']],
        ['Étage : WC testé. RDC : évier testé. Les deux joints fuient.', 'evier', '', ['WC étage']], ['Étage : WC testé. RDC : évier testé. Ils ont refait la toiture.', 'evier', '', ['WC étage']],
        ['Étage : WC testé. RDC : évier testé. Rejets du voisin dans le regard.', 'evier', '', ['WC étage']]]],
      ['64, une dernière phrase qui vaut pour les deux lieux', 'EU', [['Étage : WC présent. RDC : évier présent. Aucun des deux n\'est raccordé aux EU.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC présent. RDC : évier présent. Ni l\'un ni l\'autre n\'est raccordé aux EU.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC présent. RDC : évier présent. Engorgés.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC présent. RDC : évier présent. Non étanches.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC testé. RDC : évier testé. L\'un comme l\'autre sont bouchés.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC testé. RDC : évier testé. Aucun raccordement sur le réseau EU.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC testé. RDC : évier testé. Tout part dans le jardin du voisin.', '[WC étage]+evier', '', ['WC étage']]]],
      ['65, entre parenthèses, un défaut devant « OK »', 'EU', [['Étage : WC (écoulement lent) OK. RDC : évier sur EP.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC (pente insuffisante) OK. RDC : évier sur EP.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC (bouchon) OK. RDC : évier sur EP.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC (KO) OK. RDC : évier sur EP.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC (suspendu) OK. RDC : évier sur EP.', 'evier', '', ['WC étage']], ['Étage : WC (accès difficile) OK. RDC : évier sur EP.', 'evier', '', ['WC étage']],
        ['Étage : WC (par pompe) OK. RDC : évier sur EP.', 'evier', '', ['WC étage']]]],
      ['66, le second lieu, dans un état que la lecture ne connaît pas', 'EU', [['Étage : évier bouché. WC RDC OK, sous-sol raccordé à la gouttière.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, sous-sol au caniveau.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, sous-sol sans siphon.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, sous-sol à revoir.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, sous-sol plein de racines.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, sous-sol raccordé à la gouttière.', '[WC sous-sol]+evier', '', ['WC sous-sol']],
        ['Étage : évier bouché. WC RDC OK, sous-sol inondé.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, sous-sol à visiter.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, sous-sol en travaux.', '[Évier étage]', '', ['Évier étage']]]],
      ['67, le second lieu en défaut, entre deux lieux dits en tête', 'EU', [['Étage : évier OK. WC RDC OK, sous-sol bouché. Lave-linge sur EP.', '[WC sous-sol]+lavelinge', '', ['WC sous-sol']], ['RDC : évier bouché. WC à l\'étage OK, cave inondée. Lave-linge fuyard.', 'lavelinge+evier', '', ['WC cave']],
        ['Étage : évier bouché. Siphon garage OK, sous-sol bouché.', '[Évier étage]+siphon', '', ['Évier étage']]]],
      ['67, en eaux pluviales', 'EP', [['Côté rue : descente OK. Grille terrasse OK, cour bouchée. Façade arrière : gouttière percée.', '[Grille cour]+gout_ar', '', ['Grille cour']], ['Cour : grille bouchée. Siphon de sol cave OK, garage bouché.', '[Grille cour]+siphon_sol', '', ['Grille cour']],
        ['Cour : grille OK. Siphon de sol cave OK, garage bouché.', 'siphon_sol', '', ['Grille cour']]]],
      ['68, le second lieu après une barre, un tiret, un point-virgule ou un point', 'EU', [['Étage : évier bouché. WC RDC OK / sous-sol bouché.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK - sous-sol bouché.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK ; sous-sol bouché.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK. Sous-sol bouché.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK/sous-sol sur EP.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK / sous-sol bouché.', '[WC sous-sol]+evier', '', ['WC sous-sol']],
        ['Étage : évier bouché. WC RDC OK / sous-sol bouché.', 'wc+evier', '', ['Buanderie']], ['Étage : évier bouché. WC RDC OK / sous-sol bouché. Lave-linge sur EP.', '[Évier étage]+wc+lavelinge', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC bouché / sous-sol OK.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK / sous-sol OK.', '[Évier étage]', '', ['Évier étage']]]],
      ['69, le second lieu qui va ailleurs, et ce qui n\'est pas une installation', 'EU', [['Étage : évier bouché. WC cave OK, RDC EP. Lave-linge sur EP.', 'wc+lavelinge+evier', '', ['Buanderie']], ['Étage : évier bouché. WC RDC OK, annexe dans la fosse.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, garage raccordé au siphon de sol.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, chaudière cave HS.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, cour avec regard bouché.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, garage à vider.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, sous-sol humide.', '[Évier étage]', '', ['Évier étage']]]],
      ['70, en eaux pluviales', 'EP', [['Étage : grille bouchée. Descente avant RDC OK, cour raccordée au WC.', 'gout_av+grilles', '', ['Buanderie']], ['Étage : grille bouchée. Descente avant RDC OK / cour sur EU.', 'gout_av+grilles', '', ['Buanderie']],
        ['Étage : grille bouchée. Descente avant RDC OK. Cour sur EP.', 'grilles', '', ['Buanderie']], ['Étage : grille bouchée. Descente avant RDC OK, garage au réseau EP.', 'grilles', '', ['Buanderie']],
        ['Cour : grille bouchée. Siphon de sol cave OK / garage bouché.', '[Grille cour]+siphon_sol', '', ['Grille cour']], ['Cour : grille bouchée. Descente arrière RDC OK. Garage percé.', '[Grille cour]+gout_ar', '', ['Grille cour']]]],
      ['71, une pièce fermée, louée ou humide ne dit rien de l\'installation', 'EU', [['Étage : évier bouché. WC RDC OK, annexe fermée.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, annexe louée.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier bouché. WC étage OK, chambre humide.', '[Évier étage]', '', ['Évier étage']], ['RDC : évier bouché. WC étage OK, étage non accessible.', 'evier', '', ['Buanderie']],
        ['Étage : évier bouché. WC RDC OK, annexe fermée, bouché.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, annexe fermée. Fuite.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, annexe sans siphon.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : WC bouché. Évier garage OK, sous-sol humide, cave bouchée.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC bouché. Évier garage OK, sous-sol fermé, cave bouchée.', '[WC étage]+evier', '', ['WC étage']]]],
      ['72, la ligne ajoutée du lieu dit en règle, quand le second est en défaut', 'EU', [['Étage : évier bouché. Toilettes du garage OK, du sous-sol non raccordées.', 'wc+evier', '', ['WC garage']], ['Étage : évier bouché. WC garage OK ; celui du sous-sol bouché.', 'wc+evier', '', ['WC garage']],
        ['Étage : WC bouché. Lavabo RDC OK / logement 2 fuyard.', 'wc+evier', '', ['Évier RDC']], ['Étage : WC bouché. Salle d\'eau RDC OK / sous-sol à raccorder.', 'wc+sdb', '', ['SDB RDC']],
        ['Cave : évier bouché. WC de l\'étage OK, celui du RDC bouché.', 'wc+evier', '', ['WC étage']], ['Cave : évier bouché. WC de l\'étage OK et au RDC bouché.', 'wc+evier', '', ['WC étage']],
        ['Cave : évier bouché. WC étage OK, RDC inondé.', 'evier', '', ['WC étage']], ['Cave : évier bouché. WC étage OK, fuite au RDC.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : évier bouché. Lave-linge garage OK, du sous-sol non raccordé.', 'lavelinge+evier', '', ['Machine à laver garage']], ['Sous-sol : douche percée. W.C. cour OK, étage non raccordé.', '[WC étage]+sdb', '', ['WC étage']]]],
      ['73, l\'installation dite par un autre mot que la ligne ajoutée', 'EU', [['Sous-sol : WC bouché. Toilettes du garage sur EP.', '[WC sous-sol]+wc', '', ['WC sous-sol']], ['Sous-sol : WC bouché. Toilettes sur EP.', '[WC sous-sol]', '', ['WC sous-sol']],
        ['Sous-sol : évier bouché. Lavabo du garage sur EP.', '[Évier sous-sol]+evier', '', ['Évier sous-sol']], ['Sous-sol : évier bouché. Le lavabo est sur EP.', '[Évier sous-sol]', '', ['Évier sous-sol']]]],
      ['74, deux lieux en défaut après le lieu dit en règle', 'EU', [['Étage : WC bouché. Évier garage OK, sous-sol et cave bouchés.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC bouché. Évier garage OK, sous-sol et cave bouchés.', 'wc+evier', '', ['Buanderie']],
        ['Étage : WC bouché. Évier garage OK, sous-sol et cave bouchés.', '[Évier cave]+wc+evier', '', ['Évier cave']], ['Étage : WC bouché. Évier garage OK, sous-sol et cave bouchés.', '[Évier sous-sol]+[Évier cave]+wc', '', ['Évier sous-sol', 'Évier cave']],
        ['Étage : WC bouché. Évier garage OK, sous-sol, cave et jardin bouchés.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC bouché. Évier garage OK / sous-sol et cave bouchés.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC bouché. Évier garage OK. Sous-sol et cave sur EP.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC bouché. Évier garage OK, sous-sol bouché, cave percée.', '[WC étage]+evier', '', ['WC étage']],
        ['Cave : évier bouché. WC RDC et étage OK, sous-sol et garage dans la fosse.', 'wc+evier', '', ['WC étage']], ['Cave : évier bouché. WC du RDC et de l\'étage OK, du sous-sol et de la cave bouchés.', 'wc+evier', '', ['WC étage']],
        ['Cave : évier bouché. WC du RDC et de l\'étage OK, ceux du sous-sol et de la cave bouchés.', 'wc+evier', '', ['WC étage']], ['Cave : évier bouché. WC du RDC et de l\'étage OK. Du sous-sol et de la cave bouchés.', 'wc+evier', '', ['WC étage']],
        ['Étage : évier bouché. WC RDC OK, cave et douche bouchées.', '[Évier étage]+wc+sdb', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, cave et cuisine OK.', '[Évier étage]', '', ['Évier étage']]]],
      ['75, atelier, chaufferie, courette, locaux, et le lieu que la lecture ne connaît pas', 'EU', [['Étage : évier bouché. WC RDC OK, atelier bouché.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, atelier et cave bouchés.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, cave et chaufferie bouchées.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, courette sur EP.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, local technique bouché.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, cave et extension bouchées.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, cave et chaudière bouchées.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, atelier fermé.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier bouché. WC atelier OK, cave bouchée.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : WC bouché. Évier garage OK, atelier sur EP.', '[Évier atelier]+[WC étage]', '', ['Évier atelier', 'WC étage']]]],
      ['76, les mêmes, en eaux pluviales', 'EP', [['Cour : grille bouchée. Siphon de sol cave OK, sous-sol bouché.', 'grilles+siphon_sol', '', ['Siphon cave']], ['Cour : grille bouchée. Siphon de sol cave OK, atelier bouché.', '[Grille cour]+siphon_sol', '', ['Grille cour']],
        ['Cour : grille bouchée. Grille garage OK, sous-sol et jardin sur EU.', '[Grille cour]+grilles', '', ['Grille cour']], ['Cour : grille bouchée. Descente RDC OK, garage fermé.', '[Grille cour]', '', ['Grille cour']],
        ['Étage : grille bouchée. Descente avant garage OK, cour et terrasse bouchées.', '[Grille étage]+gout_av', '', ['Grille étage']], ['Siphon garage OK et sous-sol sur EU. Terrasse : grille sur EU.', '[Siphon sous-sol]+grilles', '', ['Siphon sous-sol', 'Siphon garage']]]],
      ['77, la tête d\'avant ne donne pas son lieu à l\'installation dite par un autre mot', 'EU', [['Logement 2 : évier bouché. Étage : lavabo bouché.', '[Évier logement 2]+evier', '', ['Évier logement 2']], ['Logement 2 : WC bouché. Étage : toilettes bouchées.', '[WC logement 2]+wc', '', ['WC logement 2']],
        ['Logement 2 : évier bouché. Garage : lavabo bouché.', '[Évier logement 2]+evier', '', ['Évier logement 2']], ['Logement 2 :\n- cuisine : OK\n- évier non raccordé\nÉtage : lavabo défectueux.', '[Évier logement 2]+evier', '', ['Évier logement 2']],
        ['Logement 2 : étage : toilettes bouchées.', '[WC logement 2]', '', ['WC logement 2']], ['Étage : évier bouché. Salle de bain EU (RDC) OK.', '[Évier étage]', '', ['Évier étage']]]],
      ['78, une parenthèse après le nom, son réseau ou son côté', 'EP', [['Descente EP (façade avant) OK. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']], ['Descente d\'eaux pluviales (à l\'avant) OK. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']],
        ['Descente avant (PVC) OK. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']], ['Façade jardin : descente EP (PVC) OK. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']],
        ['Côté rue : descente EP (x2) conforme. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']], ['Gouttière arrière (zinc) raccordée aux EP. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']],
        ['Grille EP (terrasse) OK. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']], ['Descente EP (façade avant) bouchée. Garage : grille bouchée.', '[Grille garage]+gout_av', '', ['Grille garage']],
        ['Façade jardin : descente EP (PVC) bouchée. Garage : grille bouchée.', '[Grille garage]+gout_ar', '', ['Grille garage']], ['Descente avant (percée) OK. Garage : grille bouchée.', '[Grille garage]+gout_av', '', ['Grille garage']],
        ['Descente avant (non visitable) OK. Garage : grille bouchée.', '[Grille garage]+gout_av', '', ['Grille garage']], ['Descente avant (OK) et arrière (percée). Garage : grille bouchée.', '[Grille garage]+gout_ar', '', ['Grille garage']]]],
      ['79, « à raccordé » suivi d\'une autre phrase', 'EP', [['Garage : siphon bouché. Grille terrasse OK et cour à raccordé. Arrière : descente OK.', '[Siphon garage]+grilles', '', ['Siphon garage']], ['Garage : siphon bouché. Grille terrasse OK et cour à raccorder. Arrière : descente OK.', '[Siphon garage]+grilles', '', ['Siphon garage']]]],
      ['80, le siphon, la cuvette sont de l\'installation d\'avant ; un siphon suivi de son lieu est à part', 'EU', [['Étage : évier bouché. WC RDC OK, siphon OK.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK avec siphon.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK, siphon du WC bouché.', '[WC RDC]+evier', '', ['WC RDC']], ['Étage : WC OK, siphon bouché. Lavabo RDC OK.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC OK. Siphon bouché. Lavabo RDC OK.', '[WC étage]', '', ['WC étage']], ['Étage : évier bouché. WC RDC OK, siphon de la douche bouché.', 'evier+sdb', '', ['WC RDC']],
        ['Étage : WC bouché. Lavabo RDC OK, siphon de garage bouché.', '[WC étage]+siphon', '', ['WC étage']], ['Étage : évier bouché. WC RDC OK. Siphon garage bouché.', '[Évier étage]+siphon', '', ['Évier étage']]]],
      ['81, le siphon de sol d\'un autre lieu, la grille et la descente d\'à côté', 'EP', [['Cour : grille bouchée. Siphon de sol cave OK. Siphon buanderie percé.', '[Grille cour]', '', ['Grille cour']], ['Grille terrasse OK, cour bouchée. Siphon sous-sol percé, garage OK.', '[Grille cour]+[Siphon sous-sol]', '', ['Grille cour', 'Siphon sous-sol']],
        ['Cour : grille : raccordée aux EP, siphon de sol : percé. Garage : grille bouchée.', 'grilles+siphon_sol', '', ['Grille cour']], ['Grille buanderie bouchée. Chute (façade arrière) RAS. Garage : siphon de sol bouché.', '[Grille buanderie]+siphon_sol', '', ['Grille buanderie']],
        ['Côté jardin : descente conforme. Façade rue : descente descellée. Grille garage bouchée.', '[Grille garage]+gout_av', '', ['Grille garage']], ['Cour : grille raccordée sur EP en façade arrière, siphon de sol bouché. Garage : siphon de sol OK.', 'siphon_sol', '', ['Grille cour']]]],
      ['82, le second lieu dit en règle par son réseau', 'EU', [['WC étage sur EP, RDC sur EU.', 'wc', '', ['WC RDC']], ['WC étage sur EP, RDC sur EU.', '[WC étage]', '', ['WC étage']],
        ['WC du RDC sur EP, celui de l\'étage sur EU.', 'wc', '', ['WC étage']], ['WC RDC non raccordé, étage raccordé aux EU.', 'wc', '', ['WC étage']],
        ['RDC : WC sur EP. Étage sur EU.', 'wc', '', ['WC étage']], ['WC étage bouché, RDC aux eaux usées.', 'wc', '', ['WC RDC']],
        ['WC étage bouché, RDC aux EU et EP.', '[WC RDC]', '', ['WC RDC']], ['WC du RDC et de l\'étage conformes. Évier bouché.', 'evier', '', ['WC étage']],
        ['WC RDC et étage sur EU. Évier cave bouché.', '[Évier cave]', '', ['WC étage', 'Évier cave']], ['Étage : WC testé. RDC : évier testé. Eaux usées dans le jardin.', '[WC étage]+evier', '', ['WC étage']]]],
      ['83, « SDB : raccordée aux EU », « : bien raccordé », et le chemin du branchement', 'EU', [['Étage : SDB : raccordée sur EP, lave-linge percé. Cave : évier bouché.', '[Salle de bain étage]+lavelinge+evier', '', ['Salle de bain étage']], ['Étage : SDB : raccordée sur EU, bouchée. Cave : évier bouché.', '[SDB étage]+evier', '', ['SDB étage']],
        ['Étage\n- machine à laver sur EP\n- cuisine : raccordée sur EU', 'lavelinge', '', ['WC cave']], ['S/sol\n- WC : bien raccordé\n- cuisine : sur EP\nExtension : WC bouché', 'wc+cuisine', '', ['Toilettes sous-sol']],
        ['Étage : WC : raccordé sur EU en façade avant, lave-linge percé. Cave : évier bouché.', 'lavelinge+evier', '', ['WC étage']], ['Étage : SDB raccordée sur EU par la cour, puis rejet au caniveau. Cave : évier bouché.', '[SDB étage]+evier', '', ['SDB étage']],
        ['RDC : évier bouché. Étage : toilettes rejetées dans la cour.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier bouché. Cour : toilettes rejetées dans la cour.', '[WC cour]+evier', '', ['WC cour']],
        ['Évier cour bouché. Sous-sol : lavabo évacué dans la cour.', '[Évier cour]+evier', '', ['Évier cour']]]],
      ['84, « mais » suivi d\'un lieu, et la barre, comme la virgule', 'EU', [['Garage : douche OK. Évier garage OK mais rez-de-chaussée sur EP.', 'evier', '', ['Évier garage']], ['SDB sous-sol fissurée mais cour raccordée sur EU.', 'sdb', '', ['SDB cour']],
        ['WC garage bouché mais sous-sol OK.', 'wc', '', ['WC sous-sol']], ['WC garage bouché, par contre R+1 OK.', 'wc', '', ['WC R+1']],
        ['WC garage OK mais bouché.', '[WC garage]', '', ['WC garage']], ['WC garage OK mais siphon bouché.', '[WC garage]', '', ['WC garage']],
        ['Étage : WC OK mais cour inondée. Cave : WC bouché.', 'wc', '', ['WC étage']], ['Sous-sol : évier bouché. SDB dépendance raccordée au réseau EU mais RDC OK.', 'evier', '', ['SDB dépendance']],
        ['WC RDC OK. WC cour percé / étage conforme.', 'wc', '', ['WC étage']], ['WC RDC en bon état. Lavabo cour percé / étage conforme.', 'evier', '', ['Lavabo étage']],
        ['Évier RDC en bon état. Lavabo cour percé / étage conforme.', 'evier', '', ['Lavabo étage']]]],
      ['85, « à l\'italienne », « à broyeur » : un détail, pas un « à faire »', 'EU', [['Cuisine étage bouchée. Cave : douche (à l\'italienne) OK.', '[Cuisine étage]', '', ['Cuisine étage']], ['Cuisine étage bouchée. Cave : douche à l\'italienne OK.', '[Cuisine étage]', '', ['Cuisine étage']],
        ['Cuisine étage bouchée. Cave : WC (à broyeur) OK.', '[Cuisine étage]', '', ['Cuisine étage']], ['Cuisine étage bouchée. Cave : évier (à deux bacs) OK.', '[Cuisine étage]', '', ['Cuisine étage']],
        ['Cuisine étage bouchée. Cave : lave-linge (à hublot) OK.', '[Cuisine étage]', '', ['Cuisine étage']], ['Cuisine étage bouchée. Cave : douche à l\'italienne bouchée.', '[Cuisine étage]+sdb', '', ['Cuisine étage']],
        ['Cuisine étage bouchée. Cave : douche (à carreler) OK.', '[Cuisine étage]+sdb', '', ['Cuisine étage']]]],
      ['86, la cuisine d\'été, le libellé qui dit le détail, la fin de la phrase d\'avant, « machine à laver » à deux lieux', 'EU', [['Évier cave NC. Appartement 2 : lavabo (cuisine d\'été) OK.', '[Lavabo cave]', '', ['Lavabo cave']], ['Jardin : cuisine d\'été bouchée. Étage : WC bouché.', '[Cuisine d\'été]+wc', '', ['Cuisine d\'été']],
        ['WC à broyeur bouché. Étage : WC OK.', '[WC à broyeur]', '', ['WC à broyeur']], ['Jardin : douche à l\'italienne bouchée. Étage : WC bouché.', '[Douche à l\'italienne]+wc', '', ['Douche à l\'italienne']],
        ['Cour : SDB OK. Lavabo étage NC, RDC conforme. Magasin : évier OK.', '[Évier étage]', '', ['Évier étage']], ['Cour : SDB OK. WC étage NC, RDC OK. Magasin : évier OK.', '[WC étage]', '', ['WC étage']],
        ['Garage : cuisine sur EP. Machine à laver cour et RDC OK.', '[Cuisine garage]', '', ['Cuisine garage']], ['Garage : cuisine sur EP. Machine à laver de la cour et du RDC raccordée aux EU.', '[Cuisine garage]', '', ['Cuisine garage']]]],
      ['87, deux mots dans un même bâtiment : le lieu suivant qui dit le mot du libellé', 'EU', [['Logement 2 : évier bouché. Garage : lavabo bouché.', '[Lavabo logement 2]+evier', '', ['Lavabo logement 2']], ['Logement 2 : évier bouché. Étage : WC bouché. Garage : lavabo bouché.', '[Lavabo logement 2]+wc+evier', '', ['Lavabo logement 2']],
        ['Logement 2 : toilettes bouchées. Étage : WC bouché.', '[WC logement 2]+wc', '', ['WC logement 2']], ['Maison : SDB bouchée. Étage : salle de bain bouchée.', '[Salle de bain maison]+sdb', '', ['Salle de bain maison']],
        ['Logement 2 : évier bouché. Garage : lavabo OK.', '[Lavabo logement 2]', '', ['Lavabo logement 2']], ['Logement 2 : toilettes bouchées. Étage : WC OK.', '[WC logement 2]', '', ['WC logement 2']]]],
      ['88, ce qui suit un nom ou un verbe de défaut n\'est pas un exutoire', 'EU', [['Étage : évier bouché. WC du RDC OK. Refoulement dans la douche.', '[Évier étage]+sdb', '', ['Évier étage']], ['RDC : évier bouché. WC de l\'étage OK. Refoulement dans la douche.', 'evier+sdb', '', ['WC étage']],
        ['RDC : évier bouché. WC de l\'étage OK. Fuite au lave-linge.', 'lavelinge+evier', '', ['WC étage']], ['RDC : WC étage OK, eau stagnante dans la douche.', 'sdb', '', ['WC étage']],
        ['Étage : évier bouché. RDC : WC OK, refoulement dans la douche.', '[Évier étage]+sdb', '', ['Évier étage']], ['Étage : évier bouché. RDC : WC OK, odeurs dans la salle de bain.', '[Évier étage]+sdb', '', ['Évier étage']],
        ['RDC : évier bouché. Étage : WC OK. Refoulement dans la douche.', 'evier+sdb', '', ['WC étage']], ['RDC : évier bouché\nWC étage OK\nRefoulement dans la douche', 'evier+sdb', '', ['WC étage']],
        ['RDC : évier bouché\nWC étage OK\nFuite sur la douche', 'evier+sdb', '', ['WC étage']], ['RDC : évier bouché\nWC étage OK\nEau stagnante dans la douche', 'evier+sdb', '', ['WC étage']],
        ['RDC : évier bouché\nWC étage OK\nBouchon dans le lave linge', 'lavelinge+evier', '', ['WC étage']], ['RDC : WC bouché\nÉvier étage OK\nRefoulement dans la douche', 'wc+sdb', '', ['Évier étage']],
        ['RDC : WC bouché\nÉvier garage OK\nFuite au lavabo', 'wc+evier', '', ['Évier garage']], ['RDC : WC OK\nWC étage OK\nFuite à l\'évier', 'evier', '', ['WC étage']],
        ['RDC : lave-linge OK, WC étage OK. Refoulement dans la douche.', 'sdb', '', ['WC étage']], ['RDC : évier bouché\nWC étage sur EP\nFuite au lave linge', '[WC étage]+lavelinge+evier', '', ['WC étage']],
        ['RDC : évier bouché\nWC étage OK\nFuite à la douche', '[Douche RDC]+evier', '', ['WC étage', 'Douche RDC']], ['Étage : évier bouché\nWC RDC OK\nFuite au lave-linge', '[Lave-linge étage]+evier', '', ['Lave-linge étage']],
        ['Étage : évier bouché. WC RDC sur EP. Refoulement dans la douche.', '[Douche étage]+wc+evier', '', ['Douche étage']], ['RDC : évier bouché\nWC étage OK\nFuite au WC', 'wc+evier', '', ['WC étage']],
        ['RDC : WC OK, évier OK. WC étage OK. Fuite au lave-linge.', 'lavelinge', '', ['WC étage']], ['RDC : WC OK\nÉtage : WC OK\nFuite au lave-linge', 'lavelinge', '', ['WC étage']],
        ['RDC : WC OK\nLavabo étage bouché\nFuite au lave-linge', '[Lavabo étage]+lavelinge', '', ['Lavabo étage']], ['Sous-sol : lave-linge OK\nWC étage OK\nCa refoule à l\'évier', 'evier', '', ['WC étage']],
        ['Sous-sol : lave-linge OK\nWC étage OK\nDéfaut sur évier', 'evier', '', ['WC étage']], ['Sous-sol : lave-linge OK\nWC étage OK\nTravaux à prévoir sur évier', 'evier', '', ['WC étage']]]],
      ['89, la pièce en titre dont tout est en règle', 'EU', [['Garage : lavabo bouché. Cuisine : évier OK.', '[Évier garage]', '', ['Évier garage']], ['Étage : lavabo bouché. Cuisine : évier OK.', '[Évier étage]', '', ['Évier étage']],
        ['Cuisine : évier OK. Étage : lavabo bouché.', '[Évier étage]', '', ['Évier étage']], ['Garage : évier bouché. SDB : lavabo OK.', '[Lavabo garage]', '', ['Lavabo garage']],
        ['Garage : lavabo bouché. Salle de bain : lavabo OK.', '[Évier garage]', '', ['Évier garage']], ['Garage : toilettes sur EP. Cuisine : évier OK.', '[WC garage]', '', ['WC garage']],
        ['Garage : machine à laver sur EP. SDB : douche OK.', '[Lave-linge garage]', '', ['Lave-linge garage']], ['Studio : lavabo bouché. Cuisine : évier OK', '[Évier studio]', '', ['Évier studio']],
        ['Annexe : lavabo bouché. L\'évier de la cuisine est OK', '[Évier annexe]', '', ['Évier annexe']], ['Salle de bain : WC OK. Garage : WC bouché.', '[WC garage]', '', ['WC garage']],
        ['Cuisine : évier OK\nÉtage : lavabo bouché', '[Évier étage]', '', ['Évier étage']], ['Cuisine : évier OK\nBuanderie : lave-linge sur EP\nWC étage OK', '[Lave-linge buanderie]', '', ['WC étage', 'Lave-linge buanderie']],
        ['Cuisine : évier OK\nÉtage : WC bouché', '[WC étage]', '', ['WC étage']], ['Cuisine : évier conforme. Étage : WC sur EP.', '[WC étage]', '', ['WC étage']],
        ['Cuisine : lave-linge OK. Étage : WC sur EP.', '[WC étage]', '', ['WC étage']], ['Cuisine - évier OK. Étage - WC sur EP.', '[WC étage]', '', ['WC étage']],
        ['Salle de bain : douche OK. Étage : WC sur EP.', '[WC étage]', '', ['WC étage']], ['Salle de bain : WC OK. Étage : WC sur EP.', '[WC étage]', '', ['WC étage']],
        ['SDB : lave-linge OK. Garage : évier sur EP.', '[Évier garage]', '', ['Évier garage']], ['WC : lave-mains OK. Étage : WC sur EP.', '[WC étage]', '', ['WC étage']],
        ['Cuisine : évier OK\nWC : OK\nSDB : douche OK, lavabo OK\nÉtage : WC sur EP', '[WC étage]', '', ['WC étage']], ['Cuisine : évier sur EU\nSalle de bain : douche sur EP\nGarage : évier sur EU', 'sdb', '', ['Évier garage']],
        ['Cuisine : évier conforme. Garage : évier non conforme (rejet dans la cour).', '[Évier garage]', '', ['Évier garage']], ['Cuisine : évier OK. SDB étage : lavabo bouché.', '[Lavabo étage]', '', ['Lavabo étage']],
        ['Cuisine : évier OK. SDB étage : douche bouchée.', '[SDB étage]', '', ['SDB étage']], ['RDC : évier inox OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']]]],
      ['90, ce qui est dit commun vaut pour chaque lieu', 'EU', [['Étage : WC présent. RDC : évier présent. Évacuation commune bouchée.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC présent. RDC : évier présent. Collecteur commun bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC OK. RDC : évier OK. Collecteur commun bouché.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC présent. RDC : évier présent. Rejet commun dans la cour.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC existant. RDC : évier existant. Collecteur commun bouché.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC testé. RDC : évier testé. Collecteur commun sur EP.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC testé. RDC : évier testé. Évacuation commune sur EP.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC neuf. RDC : évier neuf. Évacuation commune sur EP.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : évier présent. Étage : WC présent. Évacuation commune bouchée.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier présent. Étage : WC présent. Collecteur commun sur EP.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : WC testé. Étage : WC testé. Colonne commune sur EP.', '[WC étage]+wc', '', ['WC étage']], ['RDC : WC et évier testés. Étage : WC testé. Colonne commune sur EP.', '[WC étage]+wc+evier', '', ['WC étage']]]],
      ['91, la précision d\'un appareil dit en règle', 'EU', [['RDC : WC handicapé OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['RDC : WC homme OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']],
        ['RDC : WC messieurs OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['RDC : WC clients OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']],
        ['RDC : WC chimique OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['RDC : WC turc OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']],
        ['RDC : WC sous escalier OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['RDC : WC de la loge OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']],
        ['RDC : évier 2 bacs OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : évier bar OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : évier en grès OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : lavabo double OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : lavabo vasque OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : lavabo sur pied OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : douche d\'angle OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : lave-linge locataire OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : salle de bain attenante OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : cuisine ouverte OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']]]],
      ['92, la chute commune de l\'immeuble', 'EU', [['RDC : évier raccordé à la chute commune. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : évier bouché. Étage : WC raccordé à la colonne commune.', 'evier', '', ['WC étage']],
        ['RDC : WC raccordé à la chute. Étage : WC bouché.', '[WC étage]', '', ['WC étage']]]],
      ['93, une façade en règle dans une liste à barres', 'EP', [['Cour : grille OK / Garage : grille bouchée / Façade avant : descente OK', '[Grille garage]', '', ['Grille cour', 'Grille garage']], ['Cour : grille bouchée / Garage : grille OK / Façade avant : descente OK', '[Grille cour]', '', ['Grille cour', 'Grille garage']],
        ['Cour : grille bouchée / Terrasse : grille OK / Façade arrière : descente OK', '[Grille cour]', '', ['Grille cour', 'Grille terrasse']], ['Cour : grille bouchée / Garage : descente OK / Façade avant : descente OK', '[Grille cour]', '', ['Grille cour', 'Descente garage']],
        ['Cave : siphon de sol bouché / Garage : siphon de sol OK / Façade avant : descente OK', '[Siphon de sol cave]', '', ['Siphon de sol cave', 'Siphon de sol garage']], ['Cave : siphon de sol bouché / Façade avant : descente OK / Garage : siphon de sol OK', '[Siphon de sol cave]', '', ['Siphon de sol cave', 'Siphon de sol garage']]]],
      ['94, le côté rue en règle, le côté jardin en défaut', 'EP', [['Garage : grille OK. Descente côté rue OK mais côté jardin sur EU.', 'gout_ar', '', ['Grille garage']], ['Garage : grille OK. Descente côté rue OK, côté jardin sur EU.', 'gout_ar', '', ['Grille garage']],
        ['Garage : grille OK. Descente côté rue conforme, côté jardin raccordée aux EU.', 'gout_ar', '', ['Grille garage']], ['Garage : grille bouchée. Descente côté rue OK, côté jardin sur EU.', '[Grille garage]+gout_ar', '', ['Grille garage']],
        ['Garage : grille bouchée. Descente côté rue OK. Côté jardin bouchée.', '[Grille garage]+gout_ar', '', ['Grille garage']], ['Cour : grille bouchée. Descente côté rue raccordée au réseau EP, côté jardin raccordée au réseau EU.', '[Grille cour]+gout_ar', '', ['Grille cour']],
        ['Cour : grille bouchée. Descente côté rue sur EP, côté jardin sur EU.', '[Grille cour]+gout_ar', '', ['Grille cour']], ['Cour : grille bouchée. Descente côté rue sur EP et côté jardin sur EU.', '[Grille cour]+gout_ar', '', ['Grille cour']],
        ['Descente côté rue OK, côté jardin raccordée au réseau EU. Cour : grille OK.', 'gout_ar', '', ['Grille cour']], ['Descente côté rue OK, côté jardin sur EU. Cour : grille bouchée.', '[Grille cour]+gout_ar', '', ['Grille cour']],
        ['Descente côté rue OK mais côté jardin sur EU. Cour : grille bouchée.', '[Grille cour]+gout_ar', '', ['Grille cour']], ['Cour : grille OK. Descente côté rue OK, côté jardin sur EU.', 'gout_ar', '', ['Grille cour']]]],
      ['95, la précision ou la photo dite derrière le second lieu', 'EU', [['WC étage (photo 1) bouché, RDC (photo 2) OK.', 'wc', '', ['WC RDC']], ['RDC : évier bouché. WC étage OK (photo 1), sous-sol bouché (photo 2).', '[Évier RDC]+wc', '', ['Évier RDC']],
        ['RDC : évier bouché. WC étage OK (photo 1), sous-sol bouché.', '[Évier RDC]+wc', '', ['Évier RDC']], ['RDC : évier bouché. WC étage sur EU (test au colorant), sous-sol sur EP.', '[Évier RDC]+wc', '', ['Évier RDC']],
        ['RDC : évier bouché. WC étage (photo 1) OK, sous-sol (photo 2) bouché.', '[Évier RDC]+wc', '', ['Évier RDC']], ['WC étage bouché, RDC (photo 2) OK.', 'wc', '', ['WC RDC']],
        ['WC étage bouché, RDC (broyeur) OK.', 'wc', '', ['WC RDC']], ['WC étage bouché (photo 1), RDC (suspendu) OK.', 'wc', '', ['WC RDC']]]],
      ['95, la précision ou la photo dite derrière le second lieu, en eaux pluviales', 'EP', [['Descente avant (fonte) bouchée, garage (PVC) OK.', 'gout_av', '', ['Descente garage']], ['Descente avant (photo 1) bouchée, garage (photo 2) OK.', 'gout_av', '', ['Descente garage']],
        ['Grille terrasse (photo 1) bouchée, cour (photo 2) OK.', 'grilles', '', ['Grille cour']], ['Siphon de sol de la buanderie bouché, garage (PVC) RAS.', 'siphon_sol', '', ['Siphon de sol garage']],
        ['Garage : descente bouchée. Grille terrasse OK, cour (photo 2) bouchée.', '[Descente garage]+grilles', '', ['Descente garage']], ['Garage : descente bouchée. Grille terrasse OK (photo 1), cour bouchée (photo 2).', '[Descente garage]+grilles', '', ['Descente garage']],
        ['Garage : descente bouchée. Grille terrasse OK (photo 1), cour bouchée.', '[Descente garage]+grilles', '', ['Descente garage']], ['Garage : descente bouchée. Grille terrasse OK (photo 1), cour sur EU.', '[Descente garage]+grilles', '', ['Descente garage']],
        ['Garage : descente bouchée. Grille terrasse OK (photo 1). Cour bouchée.', '[Descente garage]+grilles', '', ['Descente garage']], ['Garage : descente bouchée. Grille terrasse OK (photo 1) mais cour bouchée.', '[Descente garage]+grilles', '', ['Descente garage']],
        ['Garage : descente bouchée. Grille terrasse OK, photo 1, cour bouchée, photo 2.', '[Descente garage]+grilles', '', ['Descente garage']], ['Descente avant bouchée, garage (PVC) OK.', 'gout_av', '', ['Descente garage']],
        ['Grille terrasse bouchée, cour (fonte) OK.', 'grilles', '', ['Grille cour']], ['Grille terrasse bouchée, cour (photo 2) OK.', 'grilles', '', ['Grille cour']]]],
      ['96, « lieu : état, lieu : état » derrière une installation', 'EU', [['RDC : évier bouché. WC étage : OK, sous-sol : bouché.', '[Évier RDC]+wc', '', ['Évier RDC']], ['WC étage : OK, sous-sol : à revoir. RDC : évier bouché.', '[Évier RDC]+wc', '', ['Évier RDC']],
        ['WC étage : sur EU, sous-sol : sur EP. RDC : évier bouché.', '[Évier RDC]+wc', '', ['Évier RDC']], ['WC étage : OK - sous-sol : bouché. RDC : évier bouché.', '[Évier RDC]+wc', '', ['Évier RDC']],
        ['Étage : WC OK, fuite sur le lavabo. RDC : évier OK.', 'evier', '', ['Évier RDC']], ['Étage : WC OK. Ça refoule dans la douche. RDC : évier OK.', 'sdb', '', ['Évier RDC']]]],
      ['96, « lieu : état, lieu : état » derrière une installation, en eaux pluviales', 'EP', [['Grille du jardin : OK, cour : bouchée. Garage : siphon de sol bouché.', '[Siphon de sol garage]+grilles', '', ['Siphon de sol garage']], ['Grille terrasse : OK, cour : sur EU. Garage : siphon de sol bouché.', '[Siphon de sol garage]+grilles', '', ['Siphon de sol garage']],
        ['Grille terrasse : sur EP / cour : sur EU. Garage : siphon de sol bouché.', '[Siphon de sol garage]+grilles', '', ['Siphon de sol garage']], ['Garage : siphon de sol bouché. Grille terrasse : OK, cour : bouchée.', '[Siphon de sol garage]+grilles', '', ['Siphon de sol garage']]]],
      ['97, « celle de la terrasse raccordée sur EP », « celui de la cave aussi »', 'EP', [['Garage : grille bouchée. Siphon de sol du sous-sol OK, celui de la cave aussi.', '[Grille garage]', '', ['Grille garage']], ['Grille du garage sur EU. Siphon de sol du sous-sol OK, celui de la cave raccordé sur EP.', '[Grille garage]', '', ['Grille garage']],
        ['Grille du garage bouchée. Siphon de sol du sous-sol OK, celui de la cave raccordé sur EP.', '[Grille garage]', '', ['Grille garage']], ['Grille du garage bouchée. Siphon de sol du sous-sol OK, celui de la cave sur EP.', '[Grille garage]', '', ['Grille garage']],
        ['Descente garage sur EU. Grille cour OK, celle de la terrasse est raccordée sur EP.', '[Descente garage]', '', ['Descente garage']], ['Descente garage bouchée. Grille cour OK, celle de la terrasse raccordée sur EP.', '[Descente garage]', '', ['Descente garage']],
        ['Descente garage bouchée. Grille de la cour raccordée sur EP, celle de la terrasse raccordée sur EP.', '[Descente garage]', '', ['Descente garage']], ['Grille cour raccordée sur EP, celle de la terrasse raccordée sur EP. Descente garage sur EU.', '[Descente garage]', '', ['Descente garage']],
        ['Siphon de sol cave OK, celui du sous-sol raccordé au réseau EP. Descente garage sur EU.', '[Descente garage]', '', ['Descente garage']], ['Siphon de sol cave OK, celui du sous-sol raccordé sur EP. Descente garage sur EU.', '[Descente garage]', '', ['Descente garage']]]],
      ['98, « EP » dans le nom de deux ouvrages en règle', 'EP', [['Descente EP à l\'avant et à l\'arrière OK. Cour : grille pleine de feuilles. Voir plan.', '[Grille cour]', '', ['Grille cour']], ['Descente EP à l\'avant et à l\'arrière OK. Cour : grille pleine de feuilles.', '[Grille cour]', '', ['Grille cour']],
        ['Descente EP à l\'avant et à l\'arrière OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']], ['Descentes EP à l\'avant et à l\'arrière OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']],
        ['Descentes EP avant et arrière OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']], ['Grille EP et siphon de sol OK. Garage : descente bouchée.', '[Descente garage]', '', ['Descente garage']],
        ['Descentes EP avant et arrière conformes. Garage : siphon de sol bouché.', '[Siphon de sol garage]', '', ['Siphon de sol garage']], ['Descentes EP façade avant et arrière OK. Garage : siphon de sol bouché.', '[Siphon de sol garage]', '', ['Siphon de sol garage']],
        ['Les descentes EP à l\'avant et à l\'arrière sont raccordées au réseau EP. Garage : siphon de sol bouché.', '[Siphon de sol garage]', '', ['Siphon de sol garage']], ['Descentes EP à l\'avant et à l\'arrière raccordées au réseau EP. Garage : siphon de sol bouché.', '[Siphon de sol garage]', '', ['Siphon de sol garage']]]],
      ['99, une installation en titre et ses lieux', 'EU', [['WC : étage OK, sous-sol OK. RDC : évier bouché.', '[Évier RDC]', '', ['Évier RDC']], ['Éviers : cuisine OK, buanderie OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']]]],
      ['99, une installation en titre et ses lieux, en eaux pluviales', 'EP', [['Grilles : garage OK, cour OK. Sous-sol : siphon de sol bouché.', '[Siphon de sol sous-sol]', '', ['Siphon de sol sous-sol']], ['Grille EP : garage RAS / cour sur EU. Sous-sol : siphon de sol bouché.', '[Siphon de sol sous-sol]+grilles', '', ['Siphon de sol sous-sol']],
        ['Grille EP : garage OK, cour sur EU. Sous-sol : siphon de sol bouché.', '[Siphon de sol sous-sol]+grilles', '', ['Siphon de sol sous-sol']], ['Grille EP - garage bouchée, cour OK. Siphon de sol cave : OK.', 'grilles', '', ['Siphon de sol cave']]]],
      ['100, le second lieu en défaut, devant une phrase à son bon réseau', 'EU', [['WC étage et RDC sur EP. Garage : toilettes sur EU.', '[WC étage]+wc', '', ['WC étage', 'WC garage']], ['Évier étage et évier RDC sur EP. Garage : lavabo sur EU.', '[Évier étage]+evier', '', ['Évier étage', 'Évier garage']],
        ['Évier étage et RDC sur EP. Garage : lavabo sur EU.', '[Évier étage]+evier', '', ['Évier étage', 'Évier garage']], ['Évier étage et RDC bouchés. Garage : lavabo raccordé au réseau EU.', '[Évier étage]+evier', '', ['Évier étage', 'Évier garage']],
        ['L\'évier de la dépendance raccordé sur EP\nLa salle de bain au rez-de-chaussée raccordée sur EU\nLa salle de bain dans la dépendance : NC.', '[Évier (dépendance)]+sdb', '', ['Évier (dépendance)']]]],
      ['101, ce que ces règles ne doivent pas prendre', 'EU', [['WC : étage OK, sous-sol sur EP. RDC : évier bouché.', '[Évier RDC]+wc', '', ['Évier RDC']], ['WC : RDC OK et étage OK. Lave-linge cave sur EP.', '[Lave-linge cave]', '', ['Lave-linge cave']],
        ['Éviers : cuisine OK, buanderie sur EP. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']], ['WC étage : OK, sous-sol : non visité. RDC : évier bouché.', '[Évier RDC]', '', ['Évier RDC']],
        ['Cuisine : évier OK, lave-vaisselle sur EP. Étage : WC bouché.', '[WC étage]+cuisine', '', ['WC étage']], ['SDB : douche OK, lavabo bouché. Étage : WC sur EP.', '[WC étage]+evier', '', ['WC étage']],
        ['Cuisine : OK. Évier bouché. Étage : WC OK.', 'evier', '', ['WC étage']], ['Cuisine : évier raccordé. Raccordement sur EP. Étage : WC OK.', 'evier', '', ['WC étage']],
        ['Cuisine : sur EP. Étage : WC OK.', 'cuisine', '', ['WC étage']], ['SDB : lavabo OK. Bac de douche percé. Étage : WC OK.', 'sdb', '', ['WC étage']],
        ['WC : OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['RDC : WC (photo 1) bouché. Étage : WC OK.', 'wc', '', ['WC étage']],
        ['RDC : WC OK (colorant dans la cour). Étage : WC OK.', 'wc', '', ['WC étage']], ['Étage : problème d\'évacuation du lave-linge. RDC : WC OK.', 'lavelinge', '', ['WC RDC']],
        ['RDC : évier bar OK, évier plonge bouché. Étage : WC OK.', 'evier', '', ['WC étage']], ['RDC : évier sec. Étage : WC OK.', 'evier', '', ['WC étage']],
        ['RDC : évier non raccordé à la chute. Étage : WC OK.', 'evier', '', ['WC étage']], ['Évier étage et RDC sur EP. Garage : lavabo sur EU.', 'evier', '', ['Évier garage']],
        ['Lavabo étage et RDC sur EP. Garage : évier sur EU.', '[Évier étage]+evier', '', ['Évier étage', 'Évier garage']], ['Évier étage sur EP. Évier RDC sur EP. Garage : lavabo sur EU.', '[Évier étage]+evier', '', ['Évier étage', 'Évier garage']]]],
      ['101, ce que ces règles ne doivent pas prendre, en eaux pluviales', 'EP', [['Grille EP : garage OK, cour OK. Sous-sol : siphon de sol bouché.', '[Siphon de sol sous-sol]', '', ['Siphon de sol sous-sol']], ['Grilles : garage bouchée, cour OK. Sous-sol : siphon de sol bouché.', '[Siphon de sol sous-sol]+grilles', '', ['Siphon de sol sous-sol']],
        ['Descentes : avant OK, arrière sur EU. Sous-sol : siphon de sol bouché.', '[Siphon de sol sous-sol]+gout_ar', '', ['Siphon de sol sous-sol']], ['Grille terrasse : bouchée, cour : OK. Garage : siphon de sol OK.', 'grilles', '', ['Siphon de sol garage']],
        ['Descente avant : percée, arrière : OK. Cour : grille OK.', 'gout_av', '', ['Grille cour']], ['Descente avant et descente arrière OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']],
        ['Descente avant (test au colorant) sur EU. Cour : grille OK.', 'gout_av', '', ['Grille cour']], ['Descente avant (photo 1 : percée). Cour : grille OK.', 'gout_av', '', ['Grille cour']],
        ['Siphon de sol cave (essai négatif). Cour : grille OK.', 'siphon_sol', '', ['Grille cour']], ['Façade avant : descente OK. Façade arrière : descente percée. Cour : grille OK.', 'gout_ar', '', ['Grille cour']],
        ['Façade avant : descente percée / Façade arrière : descente OK / Cour : grille bouchée', '[Grille cour]+gout_av', '', ['Grille cour']], ['Façade arrière : descente OK, pied de chute cassé. Cour : grille OK.', 'gout_ar', '', ['Grille cour']],
        ['Grille garage OK, celle de la véranda raccordée sur EU. Cour : siphon de sol bouché.', '[Siphon de sol cour]+grilles', '', ['Siphon de sol cour']], ['Grille garage OK, celle de la véranda raccordée sur EP mais bouchée. Cour : siphon de sol bouché.', '[Siphon de sol cour]+grilles', '', ['Siphon de sol cour']],
        ['Grille garage OK, véranda pareil. Cour : siphon de sol bouché.', '[Siphon de sol cour]', '', ['Siphon de sol cour']], ['Grilles : OK. Cave : siphon de sol bouché.', '[Siphon de sol cave]', '', ['Siphon de sol cave']],
        ['Grille EP de la cour : OK. Siphon de sol cave : bouché.', '[Siphon de sol cave]', '', ['Siphon de sol cave']], ['Gouttières : avant OK, arrière OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']],
        ['Descentes EP : OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']], ['Descentes avant OK. Descentes arrière sur EU (test au colorant). Cour : grille bouchée.', '[Grille cour]+gout_ar', '', ['Grille cour']]]],
      ['102, le siphon d\'une autre installation, derrière celle qui est en règle', 'EU', [['RDC : évier bouché. WC étage OK. Pas de siphon au lave-linge.', 'lavelinge+evier', '', ['WC étage']], ['RDC : évier bouché. WC étage bouché. Pas de siphon au lave-linge.', '[WC étage]+lavelinge+evier', '', ['WC étage']],
        ['RDC : évier bouché. WC étage OK. Pas de siphon sous l\'évier.', 'evier', '', ['WC étage']], ['RDC : évier bouché. WC étage OK. Pas de siphon à la douche.', 'evier+sdb', '', ['WC étage']],
        ['RDC : évier bouché. WC étage OK. Siphon manquant au lave-linge.', 'lavelinge+evier', '', ['WC étage']], ['RDC : évier bouché. WC étage OK. Siphon de la douche bouché.', 'evier+sdb', '', ['WC étage']],
        ['RDC : évier bouché. WC étage OK. Pas de siphon sur le lave-linge.', 'lavelinge+evier', '', ['WC étage']], ['RDC : évier bouché. WC étage OK. Sans siphon au lavabo.', 'evier', '', ['WC étage']]]],
      ['103, l\'appareil de la salle de bain en règle ne dit rien de la ligne ajoutée', 'EU', [['RDC : évier non raccordé. Lavabo de la salle de bain OK.', '[Lavabo RDC]', '', ['Lavabo RDC']], ['RDC : WC non raccordé. Toilettes de la salle de bain OK.', '[Toilettes RDC]', '', ['Toilettes RDC']],
        ['RDC : toilettes non raccordées. WC salle de bain OK.', '[WC RDC]', '', ['WC RDC']], ['Annexe : lavabo bouché. L\'évier de la cuisine est OK.', '[Évier annexe]', '', ['Évier annexe']],
        ['Étage : lavabo bouché. Évier cuisine OK.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. Le lavabo de la salle de bain est conforme.', '[Lavabo étage]', '', ['Lavabo étage']]]],
      ['104, la parenthèse parle du dernier lieu dit', 'EU', [['Douche étage bouchée et sous-sol (PVC) conforme.', 'sdb', '', ['Douche sous-sol']], ['Douche étage bouchée, sous-sol (PVC) OK.', 'sdb', '', ['Douche sous-sol']],
        ['WC étage bouché et sous-sol (PVC) conforme.', 'wc', '', ['WC sous-sol']], ['Salle de bain étage bouchée, sous-sol (au fond) OK.', 'sdb', '', ['Salle de bain sous-sol']],
        ['Douche étage bouchée / sous-sol (PVC) conforme.', 'sdb', '', ['Douche sous-sol']], ['WC étage bouché / sous-sol (au fond) OK.', 'wc', '', ['WC sous-sol']]]],
      ['105, un état ou un contrôle entre l\'installation et le second lieu', 'EU', [['Garage : évier sur EP. WC RDC conforme (contrôlé à l\'eau), étage bouché (contrôlé à l\'eau).', '[Évier garage]+wc', '', ['Évier garage']], ['Garage : évier sur EP. WC RDC conforme, étage bouché (propre).', '[Évier garage]+wc', '', ['Évier garage']],
        ['Garage : évier sur EP. WC RDC conforme, étage bouché (récent).', '[Évier garage]+wc', '', ['Évier garage']], ['Garage : évier sur EP. WC RDC conforme, étage cassé (neuf).', '[Évier garage]+wc', '', ['Évier garage']],
        ['Garage : évier sur EP. WC RDC conforme, étage bouché (existant).', '[Évier garage]+wc', '', ['Évier garage']], ['Garage : évier sur EP. WC RDC conforme, étage bouché (ventilé).', '[Évier garage]+wc', '', ['Évier garage']],
        ['Garage : évier sur EP. WC RDC conforme (neuf), étage bouché (ancien).', '[Évier garage]+wc', '', ['Évier garage']], ['Garage : évier sur EP. WC RDC conforme (neuf), étage bouché (neuf).', '[Évier garage]+wc', '', ['Évier garage']],
        ['Garage : évier sur EP. WC RDC conforme (existant), étage bouché (existant).', '[Évier garage]+wc', '', ['Évier garage']]]],
      ['106, l\'installation en titre, dont la pièce est en règle', 'EU', [['WC : siphon OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['WC : siphon OK, joint fuyard. Étage : évier bouché.', '[Évier étage]+wc', '', ['Évier étage']],
        ['WC : siphon OK, bonde OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['Évier : siphon OK, joint fuyard. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['Évier : siphon OK, bonde OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['Lave-linge : siphon OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['Lave-linge : siphon OK, joint fuyard. Étage : évier bouché.', '[Évier étage]+lavelinge', '', ['Évier étage']], ['Lave-linge : siphon et bonde OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']],
        ['Lave-linge : siphon OK, bonde OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['Douche : siphon OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['Douche : bonde OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['Douche : siphon OK, joint fuyard. Étage : WC bouché.', '[WC étage]+sdb', '', ['WC étage']],
        ['Douche : siphon OK, bonde OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['Lavabo : siphon OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['Lavabo : siphon OK, joint fuyard. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']], ['Évier : raccordement OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['Lave-linge : raccordement OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['WC : pente OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']],
        ['WC : écoulement OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['Évier : étanchéité OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['Lave-linge : étanchéité OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['Lave-linge : raccord conforme. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']],
        ['WC : chasse d\'eau OK. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['Évier : passage caméra OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']]]],
      ['107, « celui du sous-sol OK », « celle du jardin OK »', 'EU', [['WC du RDC OK, celui du sous-sol OK. Étage : évier sur EP.', '[Évier étage]', '', ['Évier étage']], ['WC du RDC OK, celui du sous-sol bouché. Étage : évier sur EP.', '[Évier étage]+wc', '', ['Évier étage']],
        ['WC du RDC bouché, celui du sous-sol OK. Étage : évier sur EP.', '[Évier étage]+wc', '', ['Évier étage']], ['WC du RDC bouché, celui du sous-sol OK. Étage : évier sur EP.', '[Évier étage]+wc', '', ['Évier étage', 'WC sous-sol']],
        ['WC du RDC bouché, celui du sous-sol OK.', 'wc', '', ['WC sous-sol']], ['WC du RDC bouché, celui du sous-sol OK.', '[WC RDC]', '', ['WC RDC']],
        ['WC du RDC et celui du sous-sol OK. Étage : évier sur EP.', '[Évier étage]', '', ['Évier étage']], ['WC du RDC et celui du sous-sol bouchés. Étage : évier sur EP.', '[Évier étage]+wc', '', ['Évier étage']],
        ['WC du RDC OK, ceux du sous-sol et de l\'étage bouchés. Garage : évier sur EP.', '[Évier garage]+wc', '', ['Évier garage']]]],
      ['107, « celui du sous-sol OK », « celle du jardin OK », en eaux pluviales', 'EP', [['Grille cour OK, celle du jardin OK. Garage : descente bouchée.', '[Descente garage]', '', ['Descente garage']], ['Grille cour OK, celle du jardin bouchée. Garage : descente bouchée.', '[Descente garage]+grilles', '', ['Descente garage']],
        ['Grille cour bouchée, celle du jardin OK. Garage : descente bouchée.', '[Descente garage]+grilles', '', ['Descente garage']], ['Grille cour bouchée, celle du jardin OK.', 'grilles', '', ['Grille jardin']],
        ['Grille cour bouchée, celle du jardin OK.', '[Grille cour]', '', ['Grille cour']], ['Grille cour OK, celle du jardin bouchée.', '[Grille jardin]', '', ['Grille jardin']],
        ['Descente avant OK, celle de l\'arrière OK. Cour : grille bouchée.', '[Grille cour]', '', ['Grille cour']], ['Descente avant OK, celle de l\'arrière bouchée. Cour : grille bouchée.', '[Grille cour]+gout_ar', '', ['Grille cour']],
        ['Descente avant bouchée, celle de l\'arrière OK. Cour : grille bouchée.', '[Grille cour]+gout_av', '', ['Grille cour']]]],
      ['108, un autre titre de lieu clôt le précédent', 'EU', [['Dépendance : WC bouché, évier OK. Maison : lavabo OK. Abri : WC OK.', 'wc', '', ['Lavabo maison']], ['Dépendance : évier bouché, lavabo OK. Maison : évier OK. Abri : évier OK.', 'evier', '', ['Évier maison']],
        ['RDC : WC bouché. Étage : lavabo OK. Abri : WC OK.', 'wc', '', ['Lavabo étage']], ['RDC : WC bouché. Étage : lavabo OK. Extension : WC OK.', 'wc', '', ['Lavabo étage']],
        ['RDC : WC bouché. Étage : lavabo OK. Extension : évier bouché.', 'wc+evier', '', ['Lavabo étage']], ['RDC : WC bouché. Étage : lavabo OK. Bâtiment B : évier bouché.', 'wc+evier', '', ['Lavabo étage']],
        ['RDC : WC bouché. Étage : lavabo OK. Hangar : WC OK.', 'wc', '', ['Lavabo étage']], ['RDC : WC bouché. Étage : lavabo OK. Remise : WC OK.', 'wc', '', ['Lavabo étage']],
        ['RDC : WC bouché. Étage : lavabo OK. Remise : évier bouché.', 'wc+evier', '', ['Lavabo étage']], ['RDC : WC bouché. Étage : lavabo OK. Gîte : évier bouché.', 'wc+evier', '', ['Lavabo étage']],
        ['RDC : WC bouché. Étage : lavabo OK. Commerce : WC OK.', 'wc', '', ['Lavabo étage']], ['RDC : WC bouché. Étage : lavabo OK. Magasin : WC OK.', 'wc', '', ['Lavabo étage']],
        ['RDC : WC bouché. Étage : lavabo OK. Magasin : évier bouché.', 'wc+evier', '', ['Lavabo étage']], ['RDC : WC bouché. Étage : lavabo OK. Pool house : évier bouché.', 'wc+evier', '', ['Lavabo étage']],
        ['RDC : WC bouché. Étage : lavabo OK. Appentis : WC OK.', 'wc', '', ['Lavabo étage']], ['RDC : WC bouché. Étage : lavabo OK. Abri de jardin : WC OK.', 'wc', '', ['Lavabo étage']],
        ['RDC : WC bouché. Étage : lavabo OK. Abri de jardin : évier bouché.', 'wc+evier', '', ['Lavabo étage']], ['RDC : WC bouché. Étage : lavabo OK. Cabanon : évier bouché.', 'wc+evier', '', ['Lavabo étage']],
        ['RDC : WC bouché. Étage : lavabo OK. Chalet : WC OK.', 'wc', '', ['Lavabo étage']]]],
      ['108, un autre titre de lieu clôt le précédent, en eaux pluviales', 'EP', [['Dépendance : descente arrière raccordée sur EU, gouttière sur EP. Maison : descente raccordée au réseau EP. Abri : descente arrière raccordée sur EP', 'gout_ar', '', ['Descente maison']], ['Dépendance : descente arrière bouchée. Garage : descente OK. Abri : descente arrière OK.', 'gout_ar', '', ['Descente garage']],
        ['Dépendance : descente arrière bouchée, gouttière OK. Garage : descente OK. Abri : descente arrière OK.', 'gout_ar', '', ['Descente garage']], ['Dépendance : descente arrière bouchée, gouttière OK. Garage : descente OK. Abri : grille OK.', 'gout_ar', '', ['Descente garage']]]],
      ['109, ce que ces règles ne doivent pas prendre', 'EU', [['WC : siphon bouché. Étage : évier bouché.', '[Évier étage]+wc', '', ['Évier étage']], ['WC : bonde cassée. Étage : évier bouché.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Évier : siphon bouché. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']], ['Évier : pas de siphon. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['Lave-linge : siphon bouché. Étage : WC bouché.', '[WC étage]+lavelinge', '', ['WC étage']], ['Lave-linge : bonde cassée. Étage : évier bouché.', '[Évier étage]+lavelinge', '', ['Évier étage']],
        ['Lave-linge : pas de siphon. Étage : évier bouché.', '[Évier étage]+lavelinge', '', ['Évier étage']], ['Douche : siphon bouché. Étage : évier bouché.', '[Évier étage]+sdb', '', ['Évier étage']],
        ['Douche : bonde cassée. Étage : évier bouché.', '[Évier étage]+sdb', '', ['Évier étage']], ['Douche : bonde cassée. Étage : WC bouché.', '[WC étage]+sdb', '', ['WC étage']],
        ['Douche : pas de siphon. Étage : WC bouché.', '[WC étage]+sdb', '', ['WC étage']], ['Lavabo : bonde cassée. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['Évier : odeur. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']], ['Lave-linge : odeur. Étage : évier bouché.', '[Évier étage]+lavelinge', '', ['Évier étage']],
        ['WC : fuite. Étage : évier bouché.', '[Évier étage]+wc', '', ['Évier étage']], ['WC : sans siphon. Étage : évier bouché.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Évier : non raccordé. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']], ['Lave-linge : non raccordé. Étage : évier bouché.', '[Évier étage]+lavelinge', '', ['Évier étage']],
        ['Lave-linge : à revoir. Étage : évier bouché.', '[Évier étage]+lavelinge', '', ['Évier étage']], ['WC : raccordement à revoir. Étage : évier bouché.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Évier : raccordement sur EP. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier bouché. WC étage OK, siphon bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : évier bouché. WC étage OK. Pas de siphon.', '[WC étage]+evier', '', ['WC étage']], ['RDC : lavabo OK, tuyau percé. Extension : WC OK.', '[Lavabo RDC]', '', ['Lavabo RDC']]]],
      ['110, la barre de « s/sol » ne sépare rien', 'EU', [['WC s/sol (ancien) OK. Combles : lave-linge bouché.', '[Lave-linge combles]', '', ['Lave-linge combles']], ['Évier s/sol (1 bac) OK. Logement 2 : WC en bon état ; évier sur EP.', '[Lavabo logement 2]', '', ['Lavabo logement 2']],
        ['Lavabo s/sol (sous la fenêtre) conforme. Étage : salle de bain percée, cuisine raccordée sur EP.', '[Salle de bain étage]+[Cuisine étage]', '', ['Salle de bain étage', 'Cuisine étage']], ['Cave : SDB (neuve) fissurée. Toilettes s/sol (x2) raccordées sur EU.', '[Douche cave]', '', ['Douche cave']],
        ['Étage : douche bouchée / WC s/sol (ancien) OK.', '[Douche étage]', '', ['Douche étage']]]],
      ['111, le côté en titre dont tout est en règle, l\'autre dit après', 'EP', [['À l\'arrière : descente EP OK. Descente façade rue bouchée. Cave : siphon de sol OK.', 'gout_av', '', ['Siphon cave']], ['Avant : descente raccordée au réseau EP. Descente côté jardin à raccorder. Terrasse : grille conforme.', 'gout_ar', '', ['Grille terrasse']],
        ['Côté rue : descente OK. La descente côté jardin est sur EU. Garage : grille OK.', 'gout_ar', '', ['Grille garage']], ['Avant - descente OK\nDescente arrière cassée\nGarage - grille OK', 'gout_ar', '', ['Grille garage']],
        ['Avant : descente OK. Descente arrière bouchée. Grille bouchée. Cave : siphon de sol OK.', 'gout_ar+grilles', '', ['Siphon cave']], ['Arrière : descente OK, regard bouché. Descente avant percée. Cour : grille OK.', 'gout_av+gout_ar', '', ['Grille cour']],
        ['Avant : descente OK, dauphin cassé. Descente arrière bouchée. Cave : siphon de sol OK.', 'gout_av+gout_ar', '', ['Siphon cave']]]],
      ['112, l\'installation ajoutée que son lieu dit en règle laisse le défaut à celle de l\'autre lieu', 'EU', [['RDC : WC bouché. Extension : WC sur EU.', 'wc', '', ['WC extension']], ['RDC : WC bouché. Étage : évier dans la cour, WC (OK).', '[Évier étage]+wc', '', ['Évier étage']],
        ['RDC : évier dans la cour, WC (OK). Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']], ['RDC : WC (testé), évier bouché. Étage : WC (testé), douche bouchée.', '[Douche étage]+evier', '', ['Douche étage']],
        ['Étage : douche (testée), WC bouché.', '[WC étage]', '', ['WC étage']], ['Étage : douche : siphon OK, WC bouché.', 'wc', '', ['Salle de bain étage']],
        ['Étage : évier : en bon état, WC bouché.', 'wc', '', ['Lavabo étage']], ['WC RDC : en bon état. Salle de bain étage : bouchée.', '[Salle de bain étage]', '', ['Salle de bain étage']],
        ['RDC : évier inox (OK). Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['RDC : WC (PVC OK). Étage : WC bouché.', '[WC étage]', '', ['WC étage']]]],
      ['112, l\'installation ajoutée que son lieu dit en règle laisse le défaut à celle de l\'autre lieu, en eaux pluviales', 'EP', [['Cour : grille (testée), descente avant bouchée. Garage : grille bouchée.', '[Grille garage]+gout_av', '', ['Grille garage']], ['Descente avant en PVC (OK). Garage : descente bouchée.', '[Descente garage]', '', ['Descente garage']],
        ['Garage : grille bouchée. Cour : grille OK (passage caméra).', '[Grille garage]', '', ['Grille garage']]]],
      ['113, « grilles EP », deux lieux d\'un pluriel', 'EP', [['Terrasse : grille OK. Grilles EP cour et garage sur EU.', '[Grille cour]', '', ['Grille cour']], ['Grilles EP cour et cave non raccordées. Garage : grille bouchée.', '[Grille cour]+grilles', '', ['Grille cour']],
        ['Cour : grille OK. Les grilles EP du garage et de la terrasse sont obstruées.', '[Grille garage]', '', ['Grille garage']]]],
      ['114, un défaut seul, au lieu qui suit une installation en règle, est le sien', 'EU', [['RDC : WC OK. Étage : bouché. Évier bouché.', 'wc+evier', '', ['Lave-linge garage']], ['RDC : WC OK. Étage : bouché. Évier bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : WC OK. Étage : sur EP. Évier bouché.', '[Évier étage]+wc', '', ['Évier étage']], ['RDC : WC OK. Étage : bouché. Évier OK.', 'wc', '', ['Évier étage']],
        ['WC étage OK. RDC : fuite. Évier bouché.', 'wc+evier', '', ['WC étage']], ['WC : RDC : OK. Étage : bouché. Évier bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : évier OK. Étage : sur EP. WC sur EP.', '[Évier étage]+wc', '', ['Évier étage']], ['RDC : WC raccordé aux EU. Étage : raccordé aux EP. Évier raccordé aux EP.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : WC OK\nÉtage : bouché\nÉvier bouché', '[WC étage]+evier', '', ['WC étage']], ['RDC : WC OK, étage : bouché. Évier bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : WC OK. Étage : bouché (photo 2). Évier bouché.', '[WC étage]+evier', '', ['WC étage']], ['RDC : WC PMR OK. Étage : bouché. Évier bouché.', 'wc+evier', '', ['Lave-linge cave']],
        ['RDC : salle de bain OK. Étage : bouchée. WC bouché.', '[Salle de bain étage]+wc', '', ['Salle de bain étage']], ['RDC : machine à laver OK. Cave : non raccordée. WC bouché.', '[Machine à laver cave]+wc', '', ['Machine à laver cave']],
        ['RDC : WC OK. Étage : bouché. Évier OK. Cave : bouché. Lave-linge bouché.', '[WC étage]+lavelinge+evier', '', ['WC étage']]]],
      ['114, un défaut seul, au lieu qui suit une installation en règle, est le sien, en eaux pluviales', 'EP', [['Garage : grille OK. Cour : bouchée. Descente avant bouchée.', '[Grille cour]+gout_av', '', ['Grille cour']], ['Grille cour OK. Garage : sur EU. Descente avant bouchée.', 'gout_av+grilles', '', ['Grille cour']],
        ['Cour : siphon de sol OK. Garage : bouché. Grille bouchée.', '[Siphon de sol garage]+grilles', '', ['Siphon de sol garage']], ['Cour : descente avant OK. Garage : bouchée. Grille bouchée.', 'gout_av+grilles', '', ['Siphon de sol cave']],
        ['Descente avant OK. Véranda : sur EU. Grille cour sur EU.', '[Descente véranda]+grilles', '', ['Descente véranda']]]],
      ['115, de même quand rien ne suit', 'EU', [['RDC : WC OK. Étage : bouché.', 'wc', '', ['WC RDC']], ['RDC : WC OK. Étage : bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : WC OK. Étage : bouché.', '[WC étage]', '', ['WC RDC', 'WC étage']], ['WC RDC OK. Étage : non raccordé.', '[WC étage]', '', ['WC étage']]]],
      ['115, de même quand rien ne suit, en eaux pluviales', 'EP', [['Cour : grille OK. Garage : bouchée.', 'grilles', '', ['Grille cour']], ['Cour : siphon de sol OK. Garage : bouché.', '[Siphon de sol garage]', '', ['Siphon de sol garage']]]],
      ['116, de même sous un titre qui n\'est pas un lieu connu', 'EU', [['RDC : WC OK. Loge : bouché. Évier bouché.', 'wc+evier', '', ['Lave-linge cave']], ['RDC : WC OK. Loge : bouché. Étage : évier bouché.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Boutique : WC OK. Étage : bouché. Évier bouché.', 'wc+evier', '', ['Lave-linge cave']], ['Cave à vin : évier OK. Étage : bouché. WC bouché.', '[Évier étage]+wc', '', ['Évier étage']]]],
      ['116, de même sous un titre qui n\'est pas un lieu connu, en eaux pluviales', 'EP', [['Gouttière avant OK. Loge : bouchée. Grille bouchée.', '[Gouttière loge]+grilles', '', ['Gouttière loge']]]],
      ['117, un objet, un constat ou des travaux dits au lieu qui suit ne sont pas l\'installation en règle', 'EU', [['WC étage OK. RDC : travaux. Évier bouché.', 'evier', '', ['WC étage']], ['WC étage OK. Garage : canalisation cassée. Évier bouché.', 'evier', '', ['WC étage']],
        ['WC étage OK. Extérieur : tampon béton. Évier bouché.', 'evier', '', ['WC étage']], ['Étage : WC OK. RDC : idem. Évier bouché.', 'evier', '', ['WC étage']]]],
      ['117, un objet, un constat ou des travaux dits au lieu qui suit ne sont pas l\'installation en règle, en eaux pluviales', 'EP', [['Descente avant OK. Cour : regard bouché. Grille bouchée.', '[Grille cour]', '', ['Grille cour']], ['Descente avant OK. Arrière : bouchée. Grille bouchée.', 'gout_ar+grilles', '', ['Siphon de sol cave']]]],
      ['118, « RDC : sur EU. » ne clôt pas le lieu, « RDC : OK. » si', 'EU', [['RDC : sur EU. Évier bouché.', '[Évier RDC]', '', ['Évier RDC']], ['RDC : OK. Évier bouché.', 'evier', '', ['Évier RDC']],
        ['Étage : WC bouché. RDC : raccordé EU. Évier bouché.', '[Évier RDC]+wc', '', ['Évier RDC']], ['Étage : WC bouché. RDC : RAS. Évier bouché.', 'wc+evier', '', ['Évier RDC']],
        ['Étage : WC bouché. RDC : sur EU. Évier bouché.', 'wc+evier', '', ['WC RDC']], ['Étage : WC bouché. RDC : sur EU.', 'wc', '', ['WC RDC']],
        ['RDC : WC OK. Étage : sur EU. Évier bouché.', '[Évier étage]', '', ['Évier étage']]]],
      ['118, « RDC : sur EU. » ne clôt pas le lieu, « RDC : OK. » si, en eaux pluviales', 'EP', [['Cour : grille bouchée. Garage : sur EP. Siphon de sol bouché.', '[Siphon de sol garage]+grilles', '', ['Siphon de sol garage']]]],
      ['119, l\'état dit après l\'installation et des mots qui ne la jugent pas est le sien ; au doute, le défaut reste', 'EU', [['RDC : WC suspendu, OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : WC suspendu : en bon état. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : WC ancien, sur EU. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : WC ancien. Raccordé aux EU. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : WC avec broyeur - sans anomalie. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : WC du palier, OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : évier inox bouché, WC suspendu, OK. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']], ['RDC : WC dévissé sinon OK. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']],
        ['RDC : WC dévissé, sur EU. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']], ['RDC : WC suspendu, OK, joint fuyard. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']],
        ['RDC : WC ancien, sur EP. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']], ['RDC : WC vu à la caméra, casse. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']]]],
      ['119, l\'état dit après l\'installation et des mots qui ne la jugent pas est le sien ; au doute, le défaut reste, en eaux pluviales', 'EP', [['Descente avant PVC diam. 100 OK. Garage : descente bouchée.', '[Descente garage]', '', ['Descente garage']], ['Cour : grille vue à la caméra : OK. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']],
        ['Cour : grille fonte 30x30, sur EP. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']], ['Garage : grille tordue, sur EP. Cour : grille bouchée.', '[Grille cour]+grilles', '', ['Grille cour']],
        ['Cour : grille avec décantation pleine. Garage : grille bouchée.', '[Grille garage]+grilles', '', ['Grille garage']]]],
      ['120, ce qui ne change pas le sens ne change pas la ligne : parenthèses, double espace, capitales, « ; », mots neutres, lieu peu courant', 'EU', [['WC extension (OK). Étage : bouché. Évier bouché.', 'wc+evier', '', ['Évier RDC']], ['Lave-linge extension (OK). Étage : bouché. Salle de bain fuite.', '[Salle de bain étage]+lavelinge', '', ['Salle de bain étage']],
        ['WC du magasin (conforme). Étage : non conforme. Évier bouché.', 'wc+evier', '', ['Évier RDC']], ['WC ancien, OK. Étage : bouché. Évier bouché.', 'wc+evier', '', ['Évier RDC']],
        ['Étage : WC avec broyeur testé. RDC : évier testé. Tout est à raccorder.', '[WC étage]+evier', '', ['WC étage']], ['RDC : WC bouché. Étage : évier dans la cour, WC ancien (OK).', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage :  évier bouché.  RDC :  WC OK.', '[Évier étage]', '', ['Évier étage']], ['Cour : SDB OK ; WC étage NC, RDC OK ; Magasin : évier OK.', '[WC étage]', '', ['WC étage']],
        ['ÉTAGE : ÉVIER BOUCHÉ. WC RDC OK, CAVE ET DOUCHE BOUCHÉES.', '[Évier étage]+wc+sdb', '', ['Évier étage']], ['Étage : évier bouché. WC étage et commerce OK.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier bouché. Salle d\'eau étage et local vélos OK.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. WC RDC maintenant OK.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier bouché. Nouveau WC RDC OK.', '[Évier étage]', '', ['Évier étage']], ['RDC : WC désormais raccordé au réseau EU. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : WC OK selon l\'occupant. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : WC presque conforme. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']],
        ['RDC : WC à rendre conforme. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']], ['RDC : WC maintenant sur EP. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']]]],
      ['120, ce qui ne change pas le sens ne change pas la ligne : parenthèses, double espace, capitales, « ; », mots neutres, lieu peu courant, en eaux pluviales', 'EP', [['Grille du patio (OK). Garage : bouchée. Descente bouchée.', '[Descente garage]+grilles', '', ['Descente garage']], ['Cour : grille désormais raccordée au réseau EP. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']],
        ['Cour : grille toujours sur EU. Garage : grille bouchée.', '[Grille garage]+grilles', '', ['Grille garage']]]],
      ['121, un défaut dit dans la phrase d\'après se compte, une note (photo, plan, mitoyenneté) n\'y change rien ; la pièce énumérée garde sa ligne', 'EU', [['RDC : WC raccordé aux EU, non conforme. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']], ['RDC : WC sur EU : non conforme. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']],
        ['Étage : évier bouché. WC RDC OK, test fait.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK, test fait (colorant vu au regard).', '[Évier étage]', '', ['Évier étage']],
        ['RDC : WC OK, test fait, fuite au joint. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']], ['RDC : WC OK. Mal fixé. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']],
        ['RDC : WC sur EU. Pas de ventilation. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']], ['RDC : WC conforme. Rejet en EP. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']],
        ['Étage : évier bouché. WC RDC raccordé aux EU. Pente insuffisante.', '[Évier étage]+wc', '', ['Évier étage']], ['RDC : évier bouché. WC étage OK. Mal fixé. Fuite au lave-linge.', '[WC étage]+lavelinge+evier', '', ['WC étage']],
        ['Étage : évier bouché. WC RDC OK. Plan non fourni.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. WC RDC OK. Pas de fuite.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier bouché. WC RDC OK. EP non contrôlées.', '[Évier étage]', '', ['Évier étage']], ['Étage : WC OK. Pas de photo. RDC : évier sur EP.', 'evier', '', ['WC étage']],
        ['Cuisine : évier OK. Maison mitoyenne. Étage : WC sur EP.', '[WC étage]', '', ['WC étage']], ['Étage : WC et salle de bain sur EP.', '[WC étage]+sdb', '', ['WC étage']],
        ['Étage : douche et évier bouchés. RDC : douche OK.', '[Évier étage]+sdb', '', ['Évier étage']], ['Étage : évier de la cuisine et WC bouchés.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC entre cuisine et salle de bain bouché.', '[WC étage]', '', ['WC étage']]]],
      ['121, un défaut dit dans la phrase d\'après se compte, une note (photo, plan, mitoyenneté) n\'y change rien ; la pièce énumérée garde sa ligne, en eaux pluviales', 'EP', [['Cour : grille sur EP, non conforme. Garage : grille bouchée.', '[Grille garage]+grilles', '', ['Grille garage']], ['Cour : grille OK. Mal fixée. Garage : grille bouchée.', '[Grille garage]+grilles', '', ['Grille garage']],
        ['Cour : grille OK. Pas de feuilles. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']], ['Façade avant : descente OK. Pas de photo. Façade arrière : descente percée. Cour : grille OK.', 'gout_ar', '', ['Grille cour']]]],
      ['122, « Annexe » est un lieu, « Voir photos. » en fin de texte ne change rien ; un côté en règle ôté du texte garde son point', 'EU', [['RDC : WC sur EU\nAnnexe\n- WC bouché\n- évier OK', 'wc', '', ['WC RDC']], ['RDC : WC sur EU.\nAnnexe : WC bouché.', 'wc', '', ['WC RDC']],
        ['RDC\n- WC bouché\n- évier raccordé aux EU\nAnnexe\n- évier sur EP', '[WC RDC]+evier', '', ['WC RDC']], ['RDC : évier bouché, WC OK.\nAnnexe\n- WC bouché', '[Évier RDC]+wc', '', ['Évier RDC']],
        ['RDC : lave-linge bouché, WC raccordé aux EU\nAnnexe\n- évier sur EP\n- WC OK', 'lavelinge+evier', '', ['WC RDC']], ['RDC : évier bouché, WC OK\nAnnexe\n- WC bouché\n- salle de bain bouchée', '[Évier RDC]+wc+sdb', '', ['Évier RDC']],
        ['Combles : lavabo à raccorder ; cuisine non conforme\nGarage : évier OK ; cuisine conforme. Voir photos.', '[Cuisine combles]+evier', '', ['Cuisine combles']], ['Combles : évier bouché, cuisine bouchée.\nGarage : évier OK, cuisine conforme. Voir photos.', '[Cuisine combles]+evier', '', ['Cuisine combles']],
        ['RDC : évier bouché. WC bouché. Étage : WC OK. Voir photos.', '[Évier RDC]+wc', '', ['Évier RDC']], ['Étage : WC OK. Voir photo 3. RDC : évier bouché.', 'evier', '', ['WC étage']],
        ['Étage : WC sur EP. Voir annexe 2. RDC : WC OK. Voir annexe 3.', '[WC étage]', '', ['WC étage']]]],
      ['122, « Annexe » est un lieu, « Voir photos. » en fin de texte ne change rien ; un côté en règle ôté du texte garde son point, en eaux pluviales', 'EP', [['Terrasse : grille EP fuyarde, siphon de sol à raccorder. Cour : grille EP RAS. Voir photos.', '[Siphon terrasse]+grilles', '', ['Siphon terrasse']], ['Cour : grille à raccorder ; siphon de sol bouché.\nBuanderie : siphon de sol sur EP. Voir photos.', '[Grille cour]+siphon_sol', '', ['Grille cour']],
        ['Jardin : descente OK. Cour : grille bouchée, siphon de sol bouché. Buanderie : siphon de sol OK. Voir photos.', '[Grille cour]+siphon_sol', '', ['Grille cour']], ['Cour : grille OK. Descente côté jardin bouchée, côté rue sur EP. Travaux à prévoir.', 'gout_ar', '', ['Grille cour']],
        ['Cour : grille sur EP. Descente côté jardin bouchée, côté rue OK. Travaux à prévoir.', 'gout_ar', '', ['Grille cour']], ['Sous-sol : siphon raccordé sur EP. Descente façade jardin fuyarde, côté rue sur EP. Travaux à prévoir.', 'gout_ar', '', ['Siphon sous-sol']],
        ['Garage : siphon de sol OK. Descente côté rue cassée, façade jardin raccordée aux EP. Travaux à prévoir.', 'gout_av', '', ['Siphon de sol garage']], ['Cour : grille sur EP\nAnnexe\n- grille bouchée', 'grilles', '', ['Grille cour']]]],
      ['123, « En état », « connecté », « à la norme », « sans objet » disent un bon état ; une note après « raccordé » ne dit rien ; « RDC et sous-sol OK »', 'EU', [['Étage : évier bouché. RDC : WC en état.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. RDC : WC en état de marche. Pas de photo.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier en état de fonctionnement. RDC : évier bouché.', 'evier', '', ['Évier étage']], ['Étage : évier bouché. RDC : WC pas en état.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : évier bouché. RDC : WC à remettre en état.', '[Évier étage]+wc', '', ['Évier étage']], ['Étage : évier bouché. RDC : WC connecté au réseau EU.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : évier connecté sur EP. RDC : WC connecté sur EU.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. RDC : WC mal connecté.', '[Évier étage]+wc', '', ['Évier étage']],
        ['RDC : WC connecté. Étage : WC et évier connectés sur EP.', '[WC étage]+evier', '', ['WC étage']], ['RDC : WC à la norme. Étage : évier bouché.', 'evier', '', ['WC RDC']],
        ['RDC : WC hors des normes. Étage : évier OK.', '[WC RDC]', '', ['WC RDC']], ['RDC : WC non réglementaire. Étage : évier OK.', 'wc', '', ['Évier étage']],
        ['RDC : siphon de garage sans objet. Étage : évier bouché.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. RDC : WC raccordé. Pas de photo.', '[Évier étage]', '', ['Évier étage']],
        ['RDC : WC raccordé. Plan non fourni. Étage : évier bouché.', 'evier', '', ['WC RDC']], ['RDC : WC raccordé. Pas de photo. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['Cuisine RDC : raccordée à la chute. Voir photos. WC étage bouché.', '[WC étage]', '', ['WC étage']], ['Étage : évier bouché. WC RDC et sous-sol OK.', 'evier', '', ['WC sous-sol']],
        ['Garage : évier bouché. WC RDC et premier étage OK.', 'evier', '', ['WC étage']]]],
      ['123, « En état », « connecté », « à la norme », « sans objet » disent un bon état ; une note après « raccordé » ne dit rien ; « RDC et sous-sol OK », en eaux pluviales', 'EP', [['Cour : grille en état. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']], ['Cour : grille à remettre en état. Garage : grille en état.', 'grilles', '', ['Grille garage']],
        ['Cour : grille connectée aux EP. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']], ['Cour : grille connectée aux EU. Garage : grille connectée aux EP.', 'grilles', '', ['Grille garage']],
        ['Jardin : descente arrière connectée au réseau EU. Cour : grille connectée.', 'gout_ar', '', ['Grille cour']], ['Cour : grille réglementaire. Garage : grille bouchée.', 'grilles', '', ['Grille cour']],
        ['Cour : siphon de sol sans objet. Garage : grille bouchée.', '[Grille garage]', '', ['Grille garage']], ['Cour : grille raccordée. Voir photos. Garage : grille bouchée.', 'grilles', '', ['Grille cour']]]],
      ['124, deux installations dites en défaut au même lieu qu\'une ligne ajoutée : l\'autre garde sa ligne, sauf si elle ne fait que situer la première', 'EU', [['Étage : WC bouché, évier bouché.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC bouché, évier bouché.', '[Évier étage]+wc', '', ['Évier étage']],
        ['Étage : WC bouché, évier bouché.', '[WC étage]+[Évier étage]', '', ['WC étage', 'Évier étage']], ['RDC : WC OK, évier OK. Étage : WC bouché, évier bouché.', '[Évier étage]+wc', '', ['Évier étage']],
        ['RDC\n- WC OK\n- évier OK\nÉtage\n- WC bouché\n- évier bouché\n- lave-linge OK', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC bouché, évier bouché, lave-linge sur EP.', '[WC étage]+lavelinge+evier', '', ['WC étage']],
        ['Étage : WC bouché, évier bouché. RDC : WC OK.', '[WC étage]+evier', '', ['WC étage']], ['Étage : cuisine sur EP, évier sur EP.', '[Cuisine étage]+evier', '', ['Cuisine étage']],
        ['RDC : évier OK. Étage : WC bouché. Évier non raccordé.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier OK. Étage : WC bouché, évier OK.', '[WC étage]', '', ['WC étage']],
        ['RDC : évier OK. Étage : WC bouché, à côté de l\'évier.', '[WC étage]', '', ['WC étage']], ['RDC : évier OK. Étage : WC bouché, évier non testé.', '[WC étage]', '', ['WC étage']],
        ['RDC : évier OK. Étage : WC branché sur la vidange de l\'évier.', '[WC étage]', '', ['WC étage']], ['RDC : cuisine OK. Étage : évier de la cuisine bouché.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : WC bouché car évier bouché.', '[WC étage]', '', ['WC étage']], ['Étage : WC bouché, évier pas bouché.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC bouché, toilettes sur EP.', '[WC étage]', '', ['WC étage']]]],
      ['124, deux installations dites en défaut au même lieu qu\'une ligne ajoutée : l\'autre garde sa ligne, sauf si elle ne fait que situer la première, en eaux pluviales', 'EP', [['Cour : grille OK, siphon de sol OK. Garage : grille bouchée, siphon de sol bouché.', '[Grille garage]+siphon_sol', '', ['Grille garage']], ['Cour : grille OK. Garage : siphon de sol bouché, grille sur EU.', '[Siphon de sol garage]+grilles', '', ['Siphon de sol garage']],
        ['Cour : grille OK. Garage : siphon de sol bouché, sous la grille.', '[Siphon de sol garage]', '', ['Siphon de sol garage']]]],
      ['125, « N.C. », « N. conforme » et « R.A.S. » se lisent avec leurs points ; « non réglementaire », « à la norme » n\'effacent pas une gouttière', 'EU', [['RDC : évier bouché. Étage : WC N.C.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC N.C. RDC : évier N.C.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : WC N.C. Étage : évier OK.', 'wc', '', ['Évier étage']], ['RDC : évier bouché. Étage : WC : N.C.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : évier bouché. Étage : WC N. conforme.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC conforme. RDC : évier N. conforme.', 'evier', '', ['WC étage']],
        ['RDC : WC R.A.S. Étage : évier bouché.', 'evier', '', ['WC RDC']]]],
      ['125, « N.C. », « N. conforme » et « R.A.S. » se lisent avec leurs points ; « non réglementaire », « à la norme » n\'effacent pas une gouttière, en eaux pluviales', 'EP', [['Façade avant : descente sur EU. Le reste à la norme.', 'gout_av', '', ['Grille véranda']], ['Façade avant : descente sur EU. Raccordement non réglementaire.', 'gout_av', '', ['Grille véranda']],
        ['Façade avant : descente bouchée. Garage : grille non réglementaire.', 'gout_av+grilles', '', ['Grille véranda']], ['Descente avant OK. Descente arrière N.C.', 'gout_ar', '', ['Grille véranda']],
        ['Descente avant bouchée, descente arrière N.C.', 'gout_av+gout_ar', '', ['Grille véranda']]]],
      ['126, « WC séparé et évier sur EP » : un état neutre n\'ôte pas le défaut dit pour les deux ; au singulier, il est celui de la dernière', 'EU', [['Étage : WC séparé et évier sur EP.', '[WC étage]+[Évier étage]', '', ['WC étage', 'Évier étage']], ['Étage : WC neuf, évier neuf sur EP.', '[WC étage]+[Évier étage]', '', ['WC étage', 'Évier étage']],
        ['Étage : WC raccordé et évier sur EP.', '[WC étage]+[Évier étage]', '', ['WC étage', 'Évier étage']], ['Étage : WC neuf et évier bouchés.', '[WC étage]+[Évier étage]', '', ['WC étage', 'Évier étage']],
        ['RDC : évier OK. Étage : WC séparé et lavabo sur EP.', 'wc+evier', '', ['Évier RDC']]]],
      ['126, « WC séparé et évier sur EP » : un état neutre n\'ôte pas le défaut dit pour les deux ; au singulier, il est celui de la dernière, en eaux pluviales', 'EP', [['Cour : grille neuve et siphon de sol sur EU.', '[Grille cour]+[Siphon de sol cour]', '', ['Grille cour', 'Siphon de sol cour']], ['Cour : grille existante et siphon de sol bouchés.', '[Grille cour]+[Siphon de sol cour]', '', ['Grille cour', 'Siphon de sol cour']]]],
      ['127, « Étage : WC de gauche OK, celui de droite bouché. » : au même lieu que la ligne ajoutée', 'EU', [['Étage : WC de gauche OK, celui de droite bouché.', '[WC étage]', '', ['WC étage']], ['RDC : WC OK. Étage : WC de gauche OK, celui de droite sur EP.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC séparé OK, celui de la SDB sur EP.', '[WC étage]', '', ['WC étage']], ['RDC : évier sur EP. Étage : WC du couloir OK, celui de la douche bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : évier sur EP. Étage : WC côté rue OK, côté cour bouché.', '[WC étage]+evier', '', ['WC étage']], ['RDC : WC OK. Étage : WC de gauche OK, celui de droite bouché, celui du fond OK.', '[WC étage]', '', ['WC étage']]]],
      ['127, « Étage : WC de gauche OK, celui de droite bouché. » : au même lieu que la ligne ajoutée, en eaux pluviales', 'EP', [['Cour : grille de gauche OK, celle de droite bouchée. Terrasse : grille OK.', '[Grille cour]', '', ['Grille cour']], ['Terrasse : grille de gauche OK, celle de droite bouchée. Descente avant bouchée.', '[Grille terrasse]+gout_av', '', ['Grille terrasse']],
        ['Cour : grille OK. Descente de gouttière côté jardin OK, côté rue à réparer.', 'gout_av', '', ['Grille cour']], ['Cour : grille OK. Descente EP côté jardin raccordée, côté rue à réparer.', 'gout_av', '', ['Grille cour']]]],
      ['128, « WC testé, sort en gouttière » : où part l\'eau n\'est pas une autre installation', 'EU', [['RDC : évier bouché. Étage : WC testé, sort en gouttière.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier bouché. Étage : WC testé, via la gouttière.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : évier bouché. Étage : WC testé, sortie descente EP.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier bouché. Étage : WC neuf, évacuation gouttière.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : évier bouché. Étage : WC testé, raccordement à la gouttière.', '[WC étage]+evier', '', ['WC étage']], ['RDC : WC testé, rejet gouttière. Étage : évier bouché.', '[Évier étage]+wc', '', ['Évier étage']]]],
      ['129, un avis d\'ensemble (« Conclusion : non conforme. », « Habitation NC. »), une fosse déconnectée, une note après une virgule ne comptent pas l\'installation dite en règle', 'EU', [['Étage : WC sur EP. RDC : WC OK. Conclusion : non conforme.', '[WC étage]', '', ['WC étage']], ['Étage : WC sur EP. RDC : WC OK. Habitation NC.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC sur EP. RDC : WC OK. Logement NC.', '[WC étage]', '', ['WC étage']], ['Étage : WC sur EP. RDC : WC OK. Donc non conforme.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC sur EP. RDC : WC OK. Installation NC.', '[WC étage]', '', ['WC étage']], ['Étage : WC sur EP. RDC : WC OK. Fosse déconnectée.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC sur EP. RDC : WC OK. À reprendre rapidement.', '[WC étage]', '', ['WC étage']], ['Étage : WC sur EP. RDC : WC OK. À reprendre. Pas de photo.', '[WC étage]', '', ['WC étage']],
        ['Étage : évier bouché. RDC : WC OK, pas de photo.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. RDC : WC OK (pas de photo).', '[Évier étage]', '', ['Évier étage']],
        ['RDC : WC OK. Constat : évier bouché.', 'evier', '', ['Lave-linge garage']]]],
      ['130, « Conclusion : », « Raccordement : », « Résultat : » n\'ouvrent pas un lieu : le défaut reste à l\'installation dont on parlait', 'EU', [['Étage : WC testé. Raccordement : sur EP.', '[WC étage]', '', ['WC étage']], ['Étage : WC testé. Conclusion : non conforme.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC. Résultat : bouché.', '[WC étage]', '', ['WC étage']], ['RDC : WC OK. Étage : WC testé. Test colorant : non conforme.', '[WC étage]', '', ['WC étage']],
        ['RDC : WC OK. Étage : WC. Évacuation : sur EP.', '[WC étage]', '', ['WC étage']], ['RDC : lave-linge bouché. Étage : WC testé. Raccordement : sur EP.', '[WC étage]+lavelinge', '', ['WC étage']],
        ['Étage : WC testé. Maison : non conforme.', '[WC étage]', '', ['WC étage']], ['Étage : WC testé. Maison : raccordée sur EP.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC testé. Logement : sur EP.', '[WC étage]', '', ['WC étage']], ['RDC : lave-linge bouché. Étage : WC testé. Maison : raccordée sur EP.', '[WC étage]+lavelinge', '', ['WC étage']],
        ['Étage : évier bouché. RDC : WC OK. Maison : non conforme.', '[Évier étage]', '', ['Évier étage']], ['Étage : évier bouché. RDC : WC OK. Logement : NC.', '[Évier étage]', '', ['Évier étage']]]],
      ['130, « Conclusion : », « Raccordement : », « Résultat : » n\'ouvrent pas un lieu : le défaut reste à l\'installation dont on parlait, en eaux pluviales', 'EP', [['Cour : grille testée. Raccordement : sur EU.', '[Grille cour]', '', ['Grille cour']], ['Garage : siphon de sol OK. Cour : grille testée. Résultat : non conforme.', '[Grille cour]', '', ['Grille cour']],
        ['Garage : grille bouchée. Cour : grille OK. Maison : non conforme.', '[Grille garage]', '', ['Grille garage']]]],
      ['131, « Courette : », « Local vélos : », « Salon : », « Loge : » sont des lieux', 'EU', [['Étage : WC OK. Courette : bouché. Évier bouché.', 'wc+evier', '', ['Lave-linge garage']], ['Étage : WC OK. Local vélos : bouché. Évier bouché.', 'wc+evier', '', ['Lave-linge garage']],
        ['RDC : WC OK. Loge : bouché. Évier bouché.', 'wc+evier', '', ['Lave-linge garage']], ['RDC : WC OK. Salon : bouché.', 'wc', '', ['WC RDC']],
        ['RDC : WC OK. Maison du fond : bouché.', 'wc', '', ['WC RDC']], ['Dépendance : WC OK. Maison : WC non conforme.', 'wc', '', ['WC dépendance']],
        ['Dépendance : WC OK. Maison : raccordée sur EP.', 'wc', '', ['WC dépendance']], ['Garage : WC OK. Maison : sur EP.', 'wc', '', ['WC garage']]]],
      ['131, « Courette : », « Local vélos : », « Salon : », « Loge : » sont des lieux, en eaux pluviales', 'EP', [['Garage : grille OK. Courette : bouchée. Descente avant bouchée.', 'gout_av+grilles', '', ['Descente véranda']], ['Garage : grille OK. Local vélos : bouchée. Descente avant bouchée.', 'gout_av+grilles', '', ['Descente véranda']]]],
      ['132, « WC testé, salle de bain OK. À reprendre. » : la phrase de fin ne met pas en défaut l\'installation dite en règle', 'EU', [['Étage : WC testé, salle de bain OK. À reprendre.', '[WC étage]', '', ['WC étage']], ['Étage : WC neuf, salle de bain OK. Habitation NC.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC testé, salle de bain OK. Donc non conforme.', '[WC étage]', '', ['WC étage']], ['Étage : WC testé, salle de bain OK. Conclusion : non conforme.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC bouché, salle de bain OK. À reprendre.', '[WC étage]', '', ['WC étage']], ['RDC : évier bouché. Étage : WC testé, évier OK. À reprendre.', '[WC étage]+evier', '', ['WC étage']]]],
      ['132, « WC testé, salle de bain OK. À reprendre. » : la phrase de fin ne met pas en défaut l\'installation dite en règle, en eaux pluviales', 'EP', [['Cour : grille testée, caniveau OK. À reprendre.', '[Grille cour]', '', ['Grille cour']], ['Cour : grille testée, siphon de sol OK. À reprendre.', '[Grille cour]', '', ['Grille cour']]]],
      ['133, « Évacuation gouttière. » après « WC OK. » : des eaux usées qui partent dans la gouttière sont un défaut', 'EU', [['Étage : WC OK. Évacuation gouttière. RDC : WC bouché.', '[WC RDC]+wc', '', ['WC RDC']], ['RDC : évier sur EP. Étage : évier OK. Évacuation descente EP.', '[Évier RDC]+evier', '', ['Évier RDC']],
        ['Étage : évier OK. Évacuation dans le caniveau. RDC : évier bouché.', '[Évier RDC]+evier', '', ['Évier RDC']]]],
      ['134, « WC séparé, évier non conformes » : un défaut au pluriel, ou dit avec le même mot, vaut pour les deux', 'EU', [['Étage : WC séparé, évier non conformes.', '[WC étage]+[Évier étage]', '', ['WC étage', 'Évier étage']], ['Étage : WC raccordé et salle de bain raccordée non conformes.', '[WC étage]+[Salle de bain étage]', '', ['WC étage', 'Salle de bain étage']],
        ['Étage : WC raccordé et salle de bain raccordée sur EP.', '[WC étage]+[Salle de bain étage]', '', ['WC étage', 'Salle de bain étage']], ['Étage : WC neuf et évier raccordés sur EP.', '[WC étage]+[Évier étage]', '', ['WC étage', 'Évier étage']]]],
      ['134, « WC séparé, évier non conformes » : un défaut au pluriel, ou dit avec le même mot, vaut pour les deux, en eaux pluviales', 'EP', [['Cour : grille neuve, siphon de sol bouchés.', '[Grille cour]+[Siphon de sol cour]', '', ['Grille cour', 'Siphon de sol cour']]]],
      ['135, « évier non accessible », « évier à vérifier » : ce qu\'on n\'a pas vu, ou qui reste à voir, ne compte pas à côté d\'un défaut', 'EU', [['Étage : WC bouché, évier non accessible.', '[WC étage]', '', ['WC étage']], ['Étage : WC bouché et évier à vérifier.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC bouché. Évier à contrôler.', '[WC étage]', '', ['WC étage']], ['Étage : WC bouché, évier inaccessible.', '[WC étage]', '', ['WC étage']]]],
      ['135, « évier non accessible », « évier à vérifier » : ce qu\'on n\'a pas vu, ou qui reste à voir, ne compte pas à côté d\'un défaut, en eaux pluviales', 'EP', [['Cour : grille bouchée, siphon de sol non accessible.', '[Grille cour]', '', ['Grille cour']], ['Cour : grille bouchée, siphon de sol à vérifier.', '[Grille cour]', '', ['Grille cour']]]],
      ['136, « sur E.U. 1er étage : » : le point d\'un sigle finit la phrase devant un nombre, un titre ou une installation, en capitales ou en minuscules', 'EU', [['RDC : WC raccordé E.U. 1er étage : WC bouché.', '[WC 1er étage]', '', ['WC 1er étage']], ['RDC : WC R.A.S. 1er étage : WC N.C.', '[WC 1er étage]', '', ['WC 1er étage']],
        ['RDC : évier N.C. 1er étage : WC conforme.', 'evier', '', ['WC 1er étage']], ['RDC : évier sur E.P. À l\'étage : WC sur E.P.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : évier sur E.P. WC étage sur E.P.', '[WC étage]+evier', '', ['WC étage']], ['RDC : WC SUR E.U. ETAGE : WC SUR E.P.', '[WC étage]', '', ['WC étage']],
        ['Étage : W.C. sur E.P. R.D.C. : W.C. sur E.U.', '[WC étage]', '', ['WC étage']], ['rdc : évier sur e.u. étage : évier sur e.p.', '[Évier étage]', '', ['Évier étage']],
        ['Étage : WC raccordé sur regard E.P. cour.', '[WC étage]', '', ['WC étage']]]],
      ['136, « sur E.U. 1er étage : » : le point d\'un sigle finit la phrase devant un nombre, un titre ou une installation, en capitales ou en minuscules, en eaux pluviales', 'EP', [['Garage : siphon de sol sur E.U. 2 grilles cour sur E.U.', '[Grille cour]+siphon_sol', '', ['Grille cour']], ['FACADE AVANT : DESCENTE SUR E.U. COUR : GRILLE SUR E.U.', '[Grille cour]+gout_av', '', ['Grille cour']],
        ['Façade avant : descente E.P. bouchée. Cour : grille OK.', 'gout_av', '', ['Grille cour']]]],
      ['137, « Constat : RDC : WC OK. » : un titre suivi d\'un lieu titré laisse le lieu en tête', 'EU', [['Constat : RDC : WC OK. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['Résultat : RDC : évier OK. 1er étage : évier sur EP.', '[Évier 1er étage]', '', ['Évier 1er étage']],
        ['Conclusion : Étage : WC OK. RDC : WC sur EP.', 'wc', '', ['WC étage']], ['Constat : Étage : WC OK, évier bouché. RDC : WC OK.', 'evier', '', ['WC étage']]]],
      ['137, « Constat : RDC : WC OK. » : un titre suivi d\'un lieu titré laisse le lieu en tête, en eaux pluviales', 'EP', [['Constat : Cour : grille OK. Garage : siphon de sol bouché.', '[Siphon de sol garage]', '', ['Siphon de sol garage']]]],
      ['138, « Non conforme par défaut de pente. » : la cause d\'un défaut n\'est pas un avis d\'ensemble', 'EU', [['RDC : évier bouché. Étage : WC sur EU. Non conforme par défaut de pente.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier bouché. Étage : WC OK. Non conforme par absence de siphon.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : évier bouché. Étage : WC sur EU. À reprendre par l\'extérieur.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier bouché. Étage : WC OK. À reprendre par le propriétaire.', 'evier', '', ['WC étage']]]],
      ['138, « Non conforme par défaut de pente. » : la cause d\'un défaut n\'est pas un avis d\'ensemble, en eaux pluviales', 'EP', [['Cour : grille bouchée. Garage : siphon de sol sur EP. Non conforme par manque de pente.', '[Siphon de sol garage]+grilles', '', ['Siphon de sol garage']]]],
      ['139, « Descente avant sur EU. Descente arrière OK. À reprendre. » : la phrase de fin vaut pour ce qui est dit en défaut', 'EP', [['Cour : grille OK. Descente avant sur EU. Descente arrière OK. À reprendre.', 'gout_av', '', ['Grille cour']], ['Cour : grille OK, siphon de sol bouché, descente OK. Non conforme.', 'siphon_sol', '', ['Grille cour']],
        ['Garage : siphon de sol OK. Façade arrière : grille sur EU, descente OK. À reprendre rapidement.', 'grilles', '', ['Siphon de sol garage']]]],
      ['140, « WC neuf et évier qui fuit » : le défaut de la seconde ne vaut pour la première que si la phrase ne dit rien d\'autre', 'EU', [['Étage : WC neuf et évier qui fuit.', 'evier', '', ['WC étage']], ['Étage : WC raccordé, lavabo à raccorder.', 'evier', '', ['WC étage']],
        ['Étage : WC raccordé et lavabo non raccordé.', 'evier', '', ['WC étage']], ['Étage : WC débouché et lavabo à déboucher.', 'evier', '', ['WC étage']],
        ['RDC : WC bouché. Étage : WC neuf et évier mal fixé.', 'wc+evier', '', ['WC étage']], ['Étage : WC neuf et évier neuf à raccorder.', '[WC étage]+[Évier étage]', '', ['WC étage', 'Évier étage']],
        ['Étage : WC séparé et évier sur EP.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC bouché, évier et douche sur EP.', '[WC étage]+evier+sdb', '', ['WC étage']]]],
      ['140, « WC neuf et évier qui fuit » : le défaut de la seconde ne vaut pour la première que si la phrase ne dit rien d\'autre, en eaux pluviales', 'EP', [['Cour : grille neuve et siphon de sol qui refoule.', 'siphon_sol', '', ['Grille cour']]]],
      ['141, « grille testée et siphon de sol sur EP. Voir photo. » : en eaux pluviales, « sur EP » n\'est pas un défaut', 'EP', [['Garage : siphon de sol sur EU. Cour : grille testée et siphon de sol sur EP. Voir photo.', '[Siphon de sol garage]', '', ['Siphon de sol garage']], ['Cour : grille sur EU. Garage : siphon de sol neuf et grille sur EP. Travaux à prévoir.', '[Grille cour]', '', ['Grille cour']]]],
      ['142, « caniveau bouché, grille descellée » : la grille est celle du caniveau, sauf un raccordement ou un autre lieu', 'EP', [['Cour : caniveau bouché, grille descellée.', '[Caniveau cour]', '', ['Caniveau cour']], ['Cour : avaloir bouché, grille cassée.', '[Avaloir cour]', '', ['Avaloir cour']],
        ['Cour : siphon de sol bouché, grille manquante.', '[Siphon de sol cour]', '', ['Siphon de sol cour']], ['Cour : caniveau bouché, grille raccordée à l\'EU.', '[Caniveau cour]+grilles', '', ['Caniveau cour']],
        ['Cour : caniveau bouché, grille du garage cassée.', '[Caniveau cour]+grilles', '', ['Caniveau cour']]]],
      ['143, « WC qui fuit et évier bouché » : « qui fuit », « qui refoule » disent un défaut, chacune garde sa ligne', 'EU', [['Étage : WC qui fuit, évier bouché.', '[WC étage]+evier', '', ['WC étage']], ['Étage : évier bouché et WC qui refoule.', '[Évier étage]+wc', '', ['Évier étage']],
        ['RDC : lavabo OK. Étage : lave-linge qui fuit et évier bouché.', '[Lavabo étage]+lavelinge', '', ['Lavabo étage']], ['RDC : lavabo fuyard. Étage : WC qui fuit et évier bouché.', '[Lavabo étage]+wc+evier', '', ['Lavabo étage']]]],
      ['143, « WC qui fuit et évier bouché » : « qui fuit », « qui refoule » disent un défaut, chacune garde sa ligne, en eaux pluviales', 'EP', [['Cour : grille qui bouge, siphon de sol bouché.', '[Siphon de sol cour]+grilles', '', ['Siphon de sol cour']]]],
      ['144, « Étage : évier bouché, WC OK. À reprendre. » : la phrase de fin parle du défaut déjà dit au même lieu, pas de ce qui est en règle', 'EU', [['Étage : évier bouché, WC OK. À reprendre.', 'evier', '', ['WC étage']], ['Étage : évier bouché, WC OK. Donc non conforme.', 'evier', '', ['WC étage']],
        ['Étage : évier sur EP, WC OK, douche OK. À reprendre rapidement.', 'evier', '', ['WC étage']], ['RDC : WC bouché, évier OK. Étage : évier bouché, WC OK. À reprendre.', 'wc+evier', '', ['WC étage']],
        ['RDC : WC OK. Étage : évier bouché, WC OK. Non conforme.', 'evier', '', ['WC étage', 'WC RDC']], ['Étage : évier bouché, WC OK. Non conforme. RDC : WC OK.', 'evier', '', ['WC étage']],
        ['Étage : évier bouché, WC OK. Tout est à reprendre.', '[WC étage]', '', ['WC étage']], ['Étage : WC OK. À reprendre.', '[WC étage]', '', ['WC étage']]]],
      ['144, « Étage : évier bouché, WC OK. À reprendre. » : la phrase de fin parle du défaut déjà dit au même lieu, pas de ce qui est en règle, en eaux pluviales', 'EP', [['Cour : siphon de sol bouché, grille OK. Non conforme.', 'siphon_sol', '', ['Grille cour']], ['Cour : grille OK. Descente avant sur EU. Descente arrière OK. À reprendre.', 'gout_av', '', ['Grille cour']],
        ['Garage : siphon de sol OK. Façade arrière : grille sur EU, descente OK. À reprendre rapidement.', 'grilles', '', ['Siphon de sol garage']]]],
      ['145, « Étage : WC bouché, évier neuf. À reprendre. » : de même à côté d\'un état neutre, et quand la ligne ajoutée dit l\'installation d\'un autre mot', 'EU', [['Étage : WC bouché, évier neuf. À reprendre.', 'wc', '', ['Évier étage']], ['Étage : douche bouchée, évier OK, WC testé. Non conforme.', 'sdb', '', ['WC étage']],
        ['Étage : WC bouché, lavabo OK. À reprendre.', 'wc', '', ['Évier étage']], ['Étage : évier bouché, toilettes OK. Non conforme.', 'evier', '', ['WC étage']],
        ['RDC : lavabo conforme. Étage : WC à remplacer ; évier conforme. Donc non conforme.', 'wc', '', ['Lavabo étage']], ['Étage : WC testé, salle de bain OK. À reprendre.', '[WC étage]', '', ['WC étage']],
        ['Étage : WC testé. À reprendre.', '[WC étage]', '', ['WC étage']]]],
      ['145, « Étage : WC bouché, évier neuf. À reprendre. » : de même à côté d\'un état neutre, et quand la ligne ajoutée dit l\'installation d\'un autre mot, en eaux pluviales', 'EP', [['Cour : grille bouchée, siphon de sol neuf. À reprendre.', 'grilles', '', ['Siphon de sol cour']]]],
      ['146, « WC neuf et évier sont sur EP. » : un défaut dit au pluriel, ou « tous deux », « le tout », vaut pour les deux installations', 'EU', [['Étage : WC neuf et évier sont sur EP.', '[WC étage]+[Évier étage]', '', ['WC étage', 'Évier étage']], ['RDC : WC séparé et lavabo fuient. Étage : WC OK.', 'wc+evier', '', ['WC étage']],
        ['RDC : WC neuf et évier partent à l\'EP. Étage : WC OK.', 'wc+evier', '', ['WC étage']], ['RDC : WC neuf, lavabo et douche partent à l\'EP. Étage : WC OK.', 'wc+evier+sdb', '', ['WC étage']],
        ['RDC : évier bouché. Étage : WC neuf et lavabo refoulent.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC neuf et évier, le tout sur EP.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC neuf et évier neuf mais sur EP.', '[WC étage]+evier', '', ['WC étage']], ['RDC : WC existant et évier existant à refaire. Étage : WC OK.', 'wc+evier', '', ['WC étage']],
        ['Étage : WC neuf, évier neuf bouché.', 'evier', '', ['WC étage']]]],
      ['146, « WC neuf et évier sont sur EP. » : un défaut dit au pluriel, ou « tous deux », « le tout », vaut pour les deux installations, en eaux pluviales', 'EP', [['Cour : grille neuve et siphon de sol sont sur EU.', '[Grille cour]+[Siphon de sol cour]', '', ['Grille cour', 'Siphon de sol cour']], ['Cour : caniveau neuf et grille, tous deux sur EU.', '[Caniveau cour]+[Grille cour]', '', ['Caniveau cour', 'Grille cour']],
        ['Véranda : descente neuve et grille, tout sur EU.', '[Descente véranda]+[Grille véranda]', '', ['Descente véranda', 'Grille véranda']], ['Cour : grille neuve, siphon de sol neuf bouché.', 'siphon_sol', '', ['Grille cour']]]],
      ['147, « WC testé, évier testé. Coloration en EP. » : l\'essai dit des deux, et son résultat après, valent pour les deux', 'EU', [['RDC : WC testé, évier testé. Coloration en EP. Étage : WC OK.', 'wc+evier', '', ['WC étage']], ['RDC : WC testé, évier testé : coloration en EP. Étage : WC OK.', 'wc+evier', '', ['WC étage']],
        ['RDC : WC testé et évier testé, non conformes. Étage : WC OK.', 'wc+evier', '', ['WC étage']], ['RDC : WC OK. Étage : WC testé, lavabo testé. Coloration en EP. Combles : WC OK.', '[WC étage]+evier', '', ['WC étage', 'WC combles']]]],
      ['147, « WC testé, évier testé. Coloration en EP. » : l\'essai dit des deux, et son résultat après, valent pour les deux, en eaux pluviales', 'EP', [['Cour : grille testée et siphon de sol testé, sur EU.', '[Grille cour]+[Siphon de sol cour]', '', ['Grille cour', 'Siphon de sol cour']]]],
      ['148, « évier bouché. Non conforme. WC testé. Non conforme. » : deux avis, deux défauts', 'EU', [['RDC : évier bouché. Non conforme. WC testé. Non conforme. Étage : WC OK.', 'wc+evier', '', ['WC étage']], ['RDC : évier bouché, WC testé. Non conformes. Étage : WC OK.', 'wc+evier', '', ['WC étage']]]],
      ['149, « WC sur E.U. non conforme : voir photo. » : ce qui suit le sigle à points est l\'avis ou la matière, pas une autre phrase', 'EU', [['RDC : évier bouché. Étage : WC sur réseau E.U. non conforme : voir photo 3.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier bouché. Étage : WC sur E.U. NC : voir photo.', '[WC étage]+evier', '', ['WC étage']],
        ['RDC : évier bouché, WC sur réseau E.U. non conforme : voir photo 3. Étage : WC OK.', 'wc+evier', '', ['WC étage']], ['RDC : évier bouché. Étage : WC sur E.U. PVC cassé.', '[WC étage]+evier', '', ['WC étage']]]],
      ['150, « évier vétuste et percé » : un mot vague n\'efface pas le vrai défaut dit à côté', 'EU', [['Étage : WC bouché, évier vétuste et percé.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC bouché, évier inaccessible et fuyard.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC bouché, évier provisoire, sur EP.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC sur EP, évier vétuste. Fuite.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC sur EP. Évier vétuste. Regard plein.', '[WC étage]', '', ['WC étage']], ['Étage : WC bouché, évier vétuste.', '[WC étage]', '', ['WC étage']]]],
      ['150, « évier vétuste et percé » : un mot vague n\'efface pas le vrai défaut dit à côté, en eaux pluviales', 'EP', [['Cour : grille bouchée, descente avant vétuste et percée.', '[Grille cour]+gout_av', '', ['Grille cour']], ['Cour : grille bouchée, siphon de sol vétuste, sur EU.', '[Grille cour]+siphon_sol', '', ['Grille cour']],
        ['Cour : grille bouchée, siphon de sol non accessible, non conforme.', '[Grille cour]+siphon_sol', '', ['Grille cour']]]],
      ['151, « évier à débrancher de l\'EP », « descente débranchée » : un vrai défaut de raccordement', 'EU', [['Étage : WC bouché, évier à débrancher de l\'EP.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC bouché, évier à brancher sur EU.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC bouché, évier à basculer sur EU.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC bouché, évier débranché du réseau EU.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC bouché, évier débranché.', '[WC étage]', '', ['WC étage']]]],
      ['151, « évier à débrancher de l\'EP », « descente débranchée » : un vrai défaut de raccordement, en eaux pluviales', 'EP', [['Cour : grille bouchée, descente avant débranchée.', '[Grille cour]+gout_av', '', ['Grille cour']], ['Cour : grille bouchée, descente avant non séparée des EU.', '[Grille cour]+gout_av', '', ['Grille cour']],
        ['Terrasse : descente bouchée, grille débranchée.', '[Descente terrasse]+grilles', '', ['Descente terrasse']]]],
      ['152, « siphon de sol pas sur EP » : le bon réseau nié est un défaut', 'EP', [['Cour : grille bouchée, siphon de sol pas sur EP.', '[Grille cour]+siphon_sol', '', ['Grille cour']], ['Cour : grille bouchée. Siphon de sol plus sur EP.', '[Grille cour]+siphon_sol', '', ['Grille cour']],
        ['Véranda : descente pas sur EP, grille pas sur EP.', '[Descente véranda]+grilles', '', ['Descente véranda']]]],
      ['153, « Descente E.P. garage OK. Descente E.P. arrière bouchée. » : le sigle à points devant un lieu, lu comme « EP »', 'EP', [['Descente E.P. garage OK. Descente E.P. arrière bouchée.', 'gout_ar', '', ['Grille cour']], ['Descente E.P. garage OK. Descente E.P. avant bouchée.', 'gout_av', '', ['Siphon de sol garage']],
        ['Descente E.P. véranda OK. Grille cour bouchée.', 'grilles', '', ['Descente véranda']], ['Descente E.P. de la véranda OK. Grille cour bouchée.', 'grilles', '', ['Descente véranda']]]],
      ['154, « À reprendre par un couvreur. », « À revoir après nettoyage. » : une phrase de fin, pas le défaut de ce qui est dit en règle', 'EU', [['RDC : évier bouché. Étage : WC OK. À refaire par le chauffagiste.', 'evier', '', ['WC étage']], ['RDC : évier bouché. Étage : WC OK. À revoir après réparation.', 'evier', '', ['WC étage']]]],
      ['154, « À reprendre par un couvreur. », « À revoir après nettoyage. » : une phrase de fin, pas le défaut de ce qui est dit en règle, en eaux pluviales', 'EP', [['Cour : grille bouchée. Garage : siphon de sol OK. À reprendre par un couvreur.', 'grilles', '', ['Siphon de sol garage']], ['Cour : grille bouchée. Garage : siphon de sol OK. À revoir après nettoyage.', 'grilles', '', ['Siphon de sol garage']]]],
      ['155, « WC séparé et lavabo bouchés, douche OK. » : ce qui est dit en règle après l\'énumération le reste', 'EU', [['RDC : WC OK. Étage : WC séparé et lavabo bouchés, douche OK.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC neuf et évier sur EP. Lave-linge OK.', '[WC étage]+[Évier étage]', '', ['WC étage', 'Évier étage']]]],
      ['156, « Cour : grille bouchée. Façade avant : descente OK. À reprendre. » : la descente dite en règle n\'a pas l\'avis de fin', 'EP', [['Cour : grille bouchée. Façade avant : descente OK. À reprendre.', 'grilles', '', ['Grille véranda']], ['Cour : grille bouchée. Côté rue : descente OK. À reprendre.', '[Grille cour]', '', ['Grille cour']],
        ['Cave : caniveau cassé. Côté rue : gouttière sur EP. Non conforme.', 'grilles', '', ['Grille jardin']], ['Garage : siphon de sol sur EU. Descente côté jardin raccordée EP. À reprendre.', '[Siphon de sol garage]', '', ['Siphon de sol garage']],
        ['Cour : grille bouchée. Façade avant : descente bouchée. À reprendre.', 'gout_av+grilles', '', ['Grille véranda']], ['Cour : grille bouchée. Côté rue : descente sur EU. À reprendre.', '[Grille cour]+gout_av', '', ['Grille cour']],
        ['Cour : grille bouchée. Façade avant : descente OK. Façade arrière : descente cassée. À reprendre.', 'gout_ar+grilles', '', ['Grille véranda']], ['Garage : siphon de sol bouché. Côté jardin : descente OK, descente côté rue cassée.', '[Siphon de sol garage]+gout_av', '', ['Siphon de sol garage']]]],
      ['157, « évier qui ne fuit plus », « WC testé, résultat : conforme » : en règle', 'EU', [['RDC : évier neuf qui ne fuit pas. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : évier qui ne refoule plus. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : évier qui ne fuit plus mais bouché. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier qui ne s\'écoule plus. Étage : WC bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC neuf qui ne fuit pas, évier bouché.', 'evier', '', ['WC étage']], ['RDC : évier bouché. Étage : WC testé, résultat : conforme.', 'evier', '', ['WC étage']],
        ['RDC : évier bouché. Étage : WC testé, résultat : EU : conforme.', 'evier', '', ['WC étage']]]],
      ['158, « WC cassé. Évier testé. Non conforme. » : deux défauts ; « WC non vu. Évier testé. À reprendre. » : un seul', 'EU', [['Étage : WC cassé. Évier testé. Non conforme.', '[Évier étage]+wc', '', ['Évier étage']], ['RDC : WC cassé. Évier testé. Non conforme. Étage : WC OK.', 'wc+evier', '', ['WC étage']],
        ['RDC : évier bouché. WC testé. Non conforme. Étage : WC OK.', 'wc+evier', '', ['WC étage']], ['RDC : WC non vu. Évier testé. À reprendre. Étage : WC OK.', 'evier', '', ['WC étage']]]],
      ['158, « WC cassé. Évier testé. Non conforme. » : deux défauts ; « WC non vu. Évier testé. À reprendre. » : un seul, en eaux pluviales', 'EP', [['Cour : grille cassée. Siphon de sol testé. Non conforme.', '[Siphon de sol cour]+grilles', '', ['Siphon de sol cour']], ['Garage : grille cassée. Siphon de sol testé. Non conforme. Cour : grille OK.', 'grilles+siphon_sol', '', ['Grille cour']]]],
      ['159, « À basculer sur EP. », « À raccorder sur EU. » : une phrase à part qui dit un réseau parle de l\'installation qui la précède', 'EU', [['RDC : évier bouché. WC en bon état. À raccorder sur EU. Étage : WC OK.', 'wc+evier', '', ['WC étage']], ['Étage : évier bouché. WC en bon état. À raccorder sur EU.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC bouché, évier à évacuer sur EU.', '[WC étage]+evier', '', ['WC étage']], ['RDC : évier bouché. WC OK. Plus raccordé sur EP. Étage : WC OK.', 'evier', '', ['WC étage']]]],
      ['159, « À basculer sur EP. », « À raccorder sur EU. » : une phrase à part qui dit un réseau parle de l\'installation qui la précède, en eaux pluviales', 'EP', [['Garage : siphon de sol bouché. Grille OK. Doit aller sur EP. Cour : grille OK.', 'grilles+siphon_sol', '', ['Grille cour']], ['Garage : siphon de sol bouché. Grille OK. À basculer sur EP. Cour : grille OK.', 'grilles+siphon_sol', '', ['Grille cour']]]],
      ['160, « Raccordé sur la fosse. », « Colorant non retrouvé. » : de même, sauf ce qui n\'est pas de l\'eau (« Boîte non trouvée. ») et ce qui est nié', 'EU', [['RDC : évier bouché. WC en bon état. Raccordé sur la fosse. Étage : WC OK.', 'wc+evier', '', ['WC étage']], ['RDC : évier bouché. WC OK. Colorant non retrouvé. Étage : WC OK.', 'wc+evier', '', ['WC étage']],
        ['RDC : WC OK. Exutoire inconnu. Étage : WC bouché.', '[WC étage]+wc', '', ['WC étage']], ['RDC : WC OK. N\'est plus raccordé sur la fosse. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : WC OK. Fosse déconnectée. Étage : WC bouché.', '[WC étage]', '', ['WC étage']], ['RDC : WC OK. Boîte non trouvée. Étage : WC bouché.', '[WC étage]', '', ['WC étage']],
        ['RDC : WC OK. Année de construction inconnue. Étage : WC bouché.', '[WC étage]', '', ['WC étage']]]],
      ['160, « Raccordé sur la fosse. », « Colorant non retrouvé. » : de même, sauf ce qui n\'est pas de l\'eau (« Boîte non trouvée. ») et ce qui est nié, en eaux pluviales', 'EP', [['Garage : siphon de sol bouché. Grille OK. Rejet au fossé. Cour : grille OK.', 'grilles+siphon_sol', '', ['Grille cour']], ['Garage : siphon de sol bouché. Grille OK. Exutoire non localisé. Cour : grille OK.', 'grilles+siphon_sol', '', ['Grille cour']]]],
      ['161, « Colorant pas vu » n\'est pas un bon état, « WC non vu » si', 'EU', [['RDC : évier bouché. WC testé, colorant pas vu. Étage : WC OK.', 'wc+evier', '', ['WC étage']], ['RDC : WC non vu. Étage : WC bouché.', '[WC étage]', '', ['WC étage']]]],
      ['162, « À sceller. », « Encrassé. » : une tâche ou un défaut dit à part est celui de l\'installation qui précède ; « À reprendre. » parle du défaut déjà dit', 'EU', [['RDC : évier bouché. WC en bon état. À sceller. Étage : WC OK.', 'wc+evier', '', ['WC étage']], ['RDC : évier bouché. WC en bon état. À siphonner. Étage : WC OK.', 'wc+evier', '', ['WC étage']],
        ['RDC : évier bouché. WC en bon état. À reprendre. Étage : WC OK.', 'evier', '', ['WC étage']]]],
      ['162, « À sceller. », « Encrassé. » : une tâche ou un défaut dit à part est celui de l\'installation qui précède ; « À reprendre. » parle du défaut déjà dit, en eaux pluviales', 'EP', [['Garage : siphon de sol bouché. Grille en bon état. Encrassée. Cour : grille OK.', 'grilles+siphon_sol', '', ['Grille cour']]]],
      ['163, « évier vétuste, rejet dans la cour » : l\'eau part dehors ; « descente avant vétuste, en façade sur rue » : un endroit', 'EU', [['Étage : WC bouché, évier vétuste, rejet dans la cour.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC bouché, évier vétuste, dans la cour.', '[WC étage]', '', ['WC étage']]]],
      ['163, « évier vétuste, rejet dans la cour » : l\'eau part dehors ; « descente avant vétuste, en façade sur rue » : un endroit, en eaux pluviales', 'EP', [['Cour : grille bouchée, descente avant vétuste, sort dans le jardin.', '[Grille cour]+gout_av', '', ['Grille cour']], ['Cour : grille bouchée, descente avant vétuste, en façade sur rue.', '[Grille cour]', '', ['Grille cour']]]],
      ['164, « a évacué dans la boîte EU », « a débouché au réseau EP » : un fait ; « à évacuer sur EU » : à faire', 'EU', [['Étage : WC OK (a évacué dans la boîte EU). RDC : évier bouché.', 'evier', '', ['WC étage']], ['Étage : WC testé : a débouché sur EU. RDC : évier bouché.', 'evier', '', ['WC étage']],
        ['Étage : WC à débouché dans le réseau EU. RDC : évier bouché.', 'evier', '', ['WC étage']], ['Étage : WC à évacuer sur EU. RDC : évier bouché.', '[WC étage]+evier', '', ['WC étage']],
        ['Étage : WC a débouché sur EP. RDC : évier bouché.', '[WC étage]+evier', '', ['WC étage']], ['Étage : WC a débouché en urgence. RDC : évier bouché.', '[WC étage]+evier', '', ['WC étage']]]],
      ['164, « a évacué dans la boîte EU », « a débouché au réseau EP » : un fait ; « à évacuer sur EU » : à faire, en eaux pluviales', 'EP', [['Cour : grille a débouché au réseau EP. Garage : siphon de sol bouché.', 'siphon_sol', '', ['Grille cour']], ['Cour : grille OK, a évacué dans la boîte EP. Garage : siphon de sol bouché.', 'siphon_sol', '', ['Grille cour']]]]
    ]) await table('251 (' + d + ')', [].concat(...cas), res);
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet');
    /* 239 (T4, D7) : [nom, gel, règle : 0, m241 ; 1, d'avant] ; [observation, localisation, attendu par règle] ; les gouttières et les grilles comptées */
    const liees = (obs, loc, fige) => p.evaluate(([obs, loc, fige]) => { const T = window.__VT, v = Object.assign({}, T.S.visites[0], {constat: null});
      v.constat = T.constatEval(v, []).c; v.constat.rows.forEach(x => { if (/^(gout_|grilles)/.test(x.id)){ x.nb = '1'; x.raccord = 'EP_D'; } });
      if (fige){ v.constat.signeLe = '2026-12-01T08:00:00.000Z'; v.constat.fige = fige; }
      return T.constatEval(v, [{id: 'a-t4', etudeId: v.etudeId, visiteId: v.id, reseau: 'EP', observation: obs, localisation: loc, installation: '', categorie: 'autre'}])
        .rows.filter(x => x.anoms.length).map(x => x.r.id).join('+') || 'aucune'; }, [obs, loc, fige || null]);
    const GELS = [['non signé', null, 0], ['signé avec la marque 5', {mep: 3, mots: 5, conf: {}}, 0], ['signé avec la marque 4 (m235, v1.7.9)', {mep: 3, mots: 4, conf: {}}, 1], ['signé avec la marque 3', {mep: 3, mots: 3, conf: {}}, 1], ['signé avec la marque 2', {mep: 2, mots: 2, conf: {}}, 1],
      ['signé avec la marque 1', {mep: 2, mots: 1, conf: {}}, 1], ['signé sans la marque des mots', {mep: 2, conf: {}}, 1], ['signé en v1.7.1', {conf: {}}, 1]];
    for (const [obs, loc, att] of [[AVD, '', [AV, RIEN]], ['Façade arrière : descente obstruée', '', [AR, RIEN]], ['Raccordement des EP arrière sur le réseau EU', '', [AR, RIEN]], ['Descente EP obstruée', 'Côté jardin', [AR, RIEN]], ['Descente EP obstruée', 'Avant le regard', [RIEN, AV]],
      ['Grille à l\'avant bouchée, descente à l\'arrière percée', '', [AR + '+grilles', 'grilles']], ['Descente EP avant non visitable', '', [AV, AV]],
      [DEST, 'Façade arrière', [AR, AR]], ['Grille raccordée sur EU. EP à raccorder au réseau EP.', 'Façade arrière', ['grilles', 'grilles']], ['Grille de la descente de garage raccordée sur EU', 'Côté rue', ['grilles', 'grilles']],
      ['Stagnation d\'eaux pluviales dans la cour arrière', '', [RIEN, RIEN]], ['Descente non visitable', 'Arrière du garage', [AR, AR]]]){
      for (const [nom, fige, k] of GELS){ const e = await liees(obs, loc, fige);
        R.ok(e === att[k], '239 (T4, D7) constat ' + nom + ', « ' + obs + ' »' + (loc ? ', localisation « ' + loc + ' »' : '') + ' : anomalie liée à ' + e + (e === att[k] ? '' : ' (attendu ' + att[k] + ')')); }
    }
    /* 240 (T5) : constat de l'écran et PDF du constat, les deux gouttières déclarées en EP direct, une anomalie a-m241 */
    const lire = sm => lireEvier(p, sm, [[AV, 'Gouttiere(s) avant'], [AR, 'Gouttiere(s) arriere']]);
    const aller = (suite, sel) => p.evaluate(suite => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + suite; window.__VT.render(); }, suite)
      .then(() => p.waitForSelector(sel, {timeout: 10000})).then(() => C.pause(p, 600));
    const auConstat = () => aller('/constat', '[data-act="c-conf"][data-row="gout_av"]');
    const optionAuto = () => aller('/a/a-m241', 'select[data-af="installation"]').then(() => p.evaluate(() => { const o = document.querySelector('select[data-af="installation"] option'); return o ? o.textContent : 'aucune option'; }));
    const poser = q => p.evaluate(async q => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee';
      if (!v.constat){ v.constat = T.constatEval(v, []).c; v.constat.rows.forEach(x => { if (/^gout_/.test(x.id)){ x.nb = '1'; x.raccord = 'EP_D'; } }); }
      let a = T.S.anoms.find(x => x.id === 'a-m241'); if (!a) T.S.anoms.push(a = {id: 'a-m241', etudeId: v.etudeId, visiteId: v.id, reseau: 'EP', installation: '', categorie: 'autre', photos: [], photoNonRequise: true,
        localisation: '', preconisation: 'Déboucher la descente', createdAt: '2026-12-26T08:00:00.000Z', updatedAt: '2026-12-26T08:00:00.000Z'});
      delete a.arbitrer; Object.assign(a, {localisation: ''}, q); await T.flushSaves(); await T.DB.put('visites', v); await T.DB.put('anomalies', a); }, q).then(auConstat);
    for (const [nom, q, conf, num] of [['« ' + AVD + ' » : « Gouttière(s) avant » « Non », « Gouttière(s) arrière » « Oui »', {observation: AVD}, {gout_av: 'non', gout_ar: 'oui'}],
      ['la même « à arbitrer » : « Gouttière(s) avant » ni « Oui » ni « Non »', {observation: AVD, arbitrer: true}, {gout_av: '', gout_ar: 'oui'}],
      ['« ' + DEST + ' », localisation « Façade arrière », « à arbitrer » : « Gouttière(s) arrière » ni « Oui » ni « Non »', {observation: DEST, localisation: 'Façade arrière', arbitrer: true}, {gout_av: 'oui', gout_ar: ''}],
      ...[['Descente EP raccordée EU, prévoir raccordement EP côté rue', FA, 'non'], ['EP collectées par la grille raccordées sur EU', FA, 'oui'], ['Cour arrière : EP non évacuées', '', 'oui']].map(([observation, localisation, gout_ar]) => ['« ' + observation + ' »' + (localisation && ', localisation « ' + localisation + ' »')
        + ', comme avant m241 : « Gouttière(s) arrière » « ' + gout_ar + ' », « Gouttière(s) avant » « oui »', {observation, localisation}, {gout_av: 'oui', gout_ar}, '248 (T1)']),
      ...[['Descente avant conforme, descente arrière percée', '', 'oui', 'non'], ['Descente à l\'arrière : absence de regard en pied de chute', '', 'oui', 'non'], ['Descente à l\'avant bouchée. Voir photo.', 'Cour', 'non', 'oui'],
        ['Descente avant sur EP, regard bouché. Descente arrière sur EU.', '', 'non', 'non', '250 (écran, PDF)'], ['Descente avant sur EU. Descente arrière conforme. À raccorder sur EP.', '', 'non', 'oui', '250 (écran, PDF)'], ['Avant : descente bouchée arrière : grille bouchée', '', 'non', 'oui', '251 (écran, PDF)'],
        ['façade avant ok descente cote jardin bouchee', '', 'oui', 'oui', '251 (écran, PDF), le côté laissé dans le doute'], ['Façade avant : 2 descentes. Façade arrière : 1 descente bouchée.', '', 'oui', 'non', '251 (écran, PDF)']].map(([observation, localisation, gout_av, gout_ar, num]) => ['« ' + observation + ' »' + (localisation && ', localisation « ' + localisation + ' »')
        + ' : « Gouttière(s) avant » « ' + gout_av + ' », « Gouttière(s) arrière » « ' + gout_ar + ' »', {observation, localisation}, {gout_av, gout_ar}, num || '249 (T4)'])]){ await poser(q); const O = q.observation, N = num || '240 (T5)';
      const e = await lire(); R.ok(e.pret && bon(e, O, conf), N + ' croquis activé, ' + nom + ' (' + vuEvier(e) + ')');
      await reglageCroquis(p, false); const f = await lire(); R.ok(!f.pret && bon(f, O, conf), N + ' croquis désactivé, ' + nom + ' (' + vuEvier(f) + ')');
      await reglageCroquis(p, true); const g = await lire(true); R.ok(!g.pret && bon(g, O, conf), N + ' croquis absent (module retiré le temps de la lecture), ' + nom + ' (' + vuEvier(g) + ')'); }
    /* 248 (T3) : laissée dans le doute, l'anomalie donne le rappel de m255, qui n'empêche pas de signer */
    for (const t of ['Descente bouchée d\'avant en arrière', 'Cour arrière : EP non évacuées', 'Descente EP se déversant sur la pelouse arrière']){ await poser({observation: t});
      const dit = 'A1 « ' + t + ' » n\'est rangée sur aucune ligne du constat : vérifiez la conformité de l\'installation concernée, ou choisissez l\'installation dans l\'anomalie.', vu = await p.evaluate(() => { const T = window.__VT; return [T.constatIssues(T.S.visites[0], T.S.anoms), document.querySelector('#c-rappels').textContent]; });
      R.ok(vu[0].filter(x => x === dit).length === 1 && vu[1].indexOf(dit) >= 0, '248 (T3) « ' + t + ' » : le rappel « aucune ligne » (' + vu[0].join(' | ') + ')');
      await signerAffiche(p); const e = await lire(); R.ok(e.signe && e.conf === 'gout_av oui, gout_ar oui' && !e.change.length, '248 (T3) « ' + t + ' » : le rappel n\'empêche pas de signer (' + vuEvier(e) + ')'); await modifierSigne(p); }
    /* 241 (T4, D7) : éditeur de l'anomalie, signature, gels d'avant simulés, « Modifier » puis signer */
    const gelSimule = (mots, conf) => p.evaluate(async ([mots, conf]) => { const T = window.__VT, c = T.S.visites[0].constat;
      if (mots === null) delete c.fige.mots; else c.fige.mots = mots; Object.assign(c.fige.conf, conf); await T.flushSaves(); T.render(); }, [mots, conf]).then(() => C.pause(p, 600));
    const NEUF = {gout_av: 'non', gout_ar: 'oui'}, AVANT = {gout_av: 'oui', gout_ar: 'oui'}, LIGNE = 'Automatique : Gouttière(s) avant', SANS = 'Automatique, aucune trouvée';
    const suite = async (nom, mots, conf, auto) => { await auConstat(); const e = await lire(), o = await optionAuto(), x = Object.assign({}, e, {lignes: e.lignes.replace(/EP_D/g, 'EU_D')});
      R.ok(e.mots === mots && signeVu(x, conf, Object.fromEntries(Object.keys(conf).map(k => [k, conf[k] === 'non' ? lieeA(AVD) : 'oui']))) && o === auto, '241 (T4, D7) constat ' + nom + ' : rien n\'est dit changé ; éditeur de l\'anomalie : ' + JSON.stringify(o) + (o === auto ? '' : ' (attendu « ' + auto + ' »)') + ' (' + vuEvier(e) + ')'); };
    await poser({observation: AVD}); const o0 = await optionAuto(); R.ok(o0 === LIGNE, '241 (T4) éditeur de l\'anomalie « ' + AVD + ' », constat non signé : ' + JSON.stringify(o0));
    await auConstat(); await signerAffiche(p); await suite('signé par cette version, marque des mots 5, « Gouttière(s) avant » « non »', 5, NEUF, LIGNE);
    for (const mots of [4, 3, 2, 1, null]){ await auConstat(); await gelSimule(mots, AVANT); await suite((mots ? 'signé avec la marque ' + mots : 'signé sans la marque des mots') + ' (simulé), les deux gouttières « oui »', mots || 'absente', AVANT, SANS); }
    await auConstat(); await modifierSigne(p); await signerAffiche(p); await suite('« Modifier » puis signé de nouveau, marque des mots 5', 5, NEUF, LIGNE);
    /* 242 : la page servie avec une lecture qui échoue ; constat non signé */
    await auConstat(); await modifierSigne(p); await poser({observation: AVD});
    await A.ctx.route('**/index.html', async r => { const x = await r.fetch(); await r.fulfill({response: x, body: (await x.text()).replace(/function cotesLus\([^)]*\)\{/, '$& throw new Error(\'essai du filet\');')}); });
    const n = A.erreurs.length; await aller('', 'body'); await p.reload(); await p.waitForFunction(() => window.__VT && window.__VT.S.visites.length === 1 && window.__VT.S.anoms.length === 1, null, {timeout: 15000}); await C.pause(p, 600);
    await auConstat(); const e3 = await lire(), o3 = await optionAuto();
    R.ok(bon(e3, AVD, AVANT) && o3 === SANS, '242 (filet) « ' + AVD + ' », constat ouvert et imprimé, les deux gouttières « Oui » comme avant ; éditeur de l\'anomalie : ' + JSON.stringify(o3) + ' (' + vuEvier(e3) + ')');
    const dites = A.erreurs.filter((t, i) => i >= n && /^console : m241 Error: essai du filet/.test(t)); dites.forEach(t => A.erreurs.splice(A.erreurs.indexOf(t), 1));
    R.ok(dites.length > 0, '242 (filet) l\'erreur de la règle est dite à la console (' + dites.length + ' fois)');
  } catch (err){ R.ok(false, '234 à 242, 248, 249 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '234 à 242, 248, 249 : aucune autre erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}
/* m241 (même section, R1 et R2, T7) : une installation dite à son bon réseau dans une phrase à part (« WC sur EP. Salle de bain sur EU. ») ne compte pas
   (243, R1) ; la ligne ajoutée à la main reconnue seule laisse compter l'appareil énuméré avec elle, au même sort (« Évier et salle de bain étage sur EP »,
   244, R2) ; signé sans la marque 5, les lignes d'avant (245) ; constat de l'écran et PDF, croquis activé, désactivé, absent (246) ; filet : les deux
   lectures échouent exprès, la règle d'avant vaut (247). Dossier fictif ; formulaire complet rangé (m163) */
async function bonReseau(){
  const A = await C.ouvrir(), p = A.p, SDB = 'Salle de bain étage', BON = 'WC sur EP. Salle de bain sur EU.', DEUX = 'Évier et salle de bain étage sur EP';
  const meme = (att, aj, ...T) => T.map(o => [o, att, '', aj]);
  try {
    /* 243 : a) la tournure, sous ses formes ; b) une phrase d'un autre genre, ou un doute : comme avant */
    await rangees(p, '243 (R1)', [].concat(meme('wc', null, BON, 'Salle de bain sur EU. WC sur EP.', 'WC sur EP ; salle de bain sur EU', 'WC sur EP\nSalle de bain sur EU', '1. WC sur EP. 2. Salle de bain sur EU.', 'WC sur EP. Salle de bain raccordée EU.', 'WC sur EP. Salle de bain : rejet EU.',
      'WC sur EP. La salle de bain de l\'étage est bien raccordée sur le réseau des eaux usées.', 'W.C. sur EP. S.D.B. sur EU.', 'Douche sur EU. WC bouché.', 'WC sur EP. Lave-linge sur EU. Cuisine sur EU.'),
      [['Évacuation du WC sur EU. Évacuation de l\'évier sur EP.', 'evier'], ['Étage : WC sur EU. Salle de bain sur EP.', 'sdb'], ['WC sur EU ; évier sur EP ; lave-linge sur EU ; cuisine bouchée', 'evier+cuisine'], [BON, 'wc', 'Étage'], ['Douche sur EU. Lavabo de la salle de bain sur EP.', 'evier'],
        ['Salle de bain RDC sur EP. Salle de bain étage sur EU.', '[Salle de bain RDC]', '', ['Salle de bain RDC', SDB]], ['Salle de bain étage sur EU. WC sur EP.', 'wc', '', [SDB]]]), 'EU');
    await rangees(p, '243 (R1)', [['Descente avant sur EP. Descente arrière sur EU.', 'gout_ar'], ['Gouttière avant raccordée au réseau EP ; gouttière arrière raccordée au réseau EU', 'gout_ar'], ['Descente arrière sur EP. Descente avant bouchée.', 'gout_av'],
      ['Descente avant sur EP. Grille bouchée.', 'grilles'], ['Descentes avant et arrière sur EP. Grille bouchée.', 'grilles']], 'EP');
    await rangees(p, '243 (R1, comme avant)', [].concat(meme('wc+sdb', null, 'WC sur EP, salle de bain sur EU', 'WC sur EP et salle de bain sur EU', 'WC sur EU. Salle de bain sur EU.', 'WC sur EP. Salle de bain sur EU ?', 'WC sur EP. Salle de bain non raccordée sur EU.', 'WC sur EP. Salle de bain à raccorder sur EU.',
      'WC sur EP. Salle de bain mal raccordée sur EU.', 'WC sur EP. La salle de bain n\'est plus raccordée sur EU.', 'WC sur EP. Salle de bain sur EU, bouchée.', 'WC sur EP. Salle de bain sur EU et EP.', 'WC sur EP. Salle de bain sur EU sauf la douche.', 'WC sur EP. Salle de bain : rejet EU dans la cour.', 'WC sur EP. Salle de bain : rejet des eaux usées.', 'WC sur EP. Salle de bain sur EU. Fuite au siphon.', 'WC sur EP. Salle de bain sur EU. À reprendre.', 'WC sur EP. Salle de bain sur EU. Salle de bain bouchée.', 'WC sur EP. Salle de bain sur EU. Tout est bouché.'),
      [['WC sur EP. Salle de bain sur EU. Idem cuisine.', 'wc+sdb+cuisine'], ['WC sur EU. Évier sur EP. Les deux sont bouchés.', 'wc+evier'], ['WC sur EU. Cuvette et lavabo cassés.', 'wc+evier'], ['1 WC sur 2 sur EU. Évier sur EP.', 'wc+evier'], ['WC sur EU. Évier sur EP. Siphons absents.', 'wc+evier'], ['Collecteur EU sur EP. WC sur EU. Évier sur EP.', 'wc+evier'],
        ['Lave-vaisselle raccordé sur EU. Cuisine raccordée au réseau EP sauf évier.', 'evier+cuisine'], ['Douche sur EU. Salle de bain : fuite, lavabo sur EU.', 'evier+sdb'], ['WC et salle de bain sur EU ; évier sur EP', 'wc+evier'], ['WC sur EU.', 'wc'],
        ['Salle de bain sur EU.', 'sdb'], ['Regard cassé. Salle de bain sur EU.', 'sdb'], ['WC de l\'étage sur EU. Salle de bain sur EP.', '[' + SDB + ']', '', [SDB]]]), 'EU');
    await rangees(p, '243 (R1, comme avant)', [['Descente avant sur EP. Bouchée en pied. Descente arrière percée.', 'gout_av+gout_ar'], ['Descente avant non raccordée sur EP. Descente arrière sur EU.', 'gout_av+gout_ar'], ['Descente avant sur EP.', 'gout_av'], ['Descente avant sur EP. Regard bouché.', 'gout_av']], 'EP');
    /* 244 : a) l'appareil énuméré avec la ligne ajoutée ; b) il la situe, un autre sort, rien de connu, une phrase à part : comme avant */
    await rangees(p, '244 (R2)', [].concat(meme('[' + SDB + ']+evier', [SDB], DEUX, 'Salle de bain étage et évier sur EP', 'Évier + salle de bain (étage) raccordés sur EP', 'Lavabo et salle de bain étage bouchés', 'Rejets de l\'évier et de la salle de bain étage sur EP'), meme('[' + SDB + ']+wc', [SDB], 'WC et salle de bain étage sur EP', 'Toilettes et salle de bain étage bouchées'),
      meme('[' + SDB + ']+evier+wc', [SDB], 'Évier, WC et salle de bain étage sur EP', 'Salle de bain étage, évier et WC sur EP', 'Salle de bain étage, WC et évier sur EP'), [['Lave-linge et salle de bain étage sur EP', '[' + SDB + ']+lavelinge', '', [SDB]], ['Évier et cuisine étage sur EP', '[Cuisine étage]+evier', '', ['Cuisine étage']], ['WC étage et lave-linge sur EP', '[WC étage]+lavelinge', '', ['WC étage']],
        ['Évier et WC étage sur EP', '[WC étage]+evier', '', ['WC étage', SDB]], ['Évier et buanderie sur EP', '[Buanderie]+evier', '', ['Buanderie']], ['Étage : évier et salle de bain étage sur EP. RDC : WC bouché.', '[' + SDB + ']+wc+evier', '', [SDB]]]), 'EU');
    await rangees(p, '244 (R2, comme avant)', [].concat(meme('[' + SDB + ']', [SDB], 'Évier de la salle de bain étage sur EP', 'Salle de bain étage : évier bouché', 'Évier bouché dans la salle de bain étage', 'Salle de bain étage sur EP, évier sur EU', 'Évier et salle de bain étage sur EU', 'Évier et salle de bain étage', 'Évier et salle de bain étage conformes',
      'Évier bouché. Salle de bain étage sur EP.', 'Évier, salle de bain étage sur EP', 'Salle de bain étage sur EP', 'Évier réparé, salle de bain étage sur EP'), [['WC étage et salle de bain étage sur EP', '[WC étage]+[' + SDB + ']', '', ['WC étage', SDB]], ['Évier et salle de bain sur EP', 'evier+sdb', '', [SDB]]]), 'EU');
    await rangees(p, '244 (R2, comme avant)', [['Grille et descente abri bouchées', '[Descente abri]', '', ['Descente abri']]], 'EP');
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet');
    /* 245 : constat (constatEval, copie de la visite), WC, Évier, Salle de bain et au besoin la ligne ajoutée comptés ; [observation, ligne ajoutée, attendu, attendu d'avant (marques 4, 3, 2, 1, aucune, v1.7.1)] ; un appareil non compté ne prend rien */
    const liees = (obs, aj, fige, sans) => p.evaluate(([obs, aj, fige, sans]) => { const T = window.__VT, v = Object.assign({}, T.S.visites[0], {constat: null});
      v.constat = T.constatEval(v, []).c; v.constat.rows.forEach(x => { if (['wc', 'evier', 'sdb'].indexOf(x.id) >= 0 && x.id !== sans){ x.nb = '1'; x.raccord = 'EU_D'; } });
      if (aj) v.constat.rows.push({id: 'x1', groupe: 'EU', label: aj, std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []});
      if (fige){ v.constat.signeLe = '2026-12-01T08:00:00.000Z'; v.constat.fige = fige; }
      return T.constatEval(v, [{id: 'a-t7', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: obs, localisation: '', installation: '', categorie: 'autre'}]).rows.filter(x => x.anoms.length).map(x => x.r.id).join('+') || 'aucune'; }, [obs, aj, fige, sans]);
    const GELS = [['signé avec la marque 4 (m235, v1.7.9)', {mep: 3, mots: 4, conf: {}}], ['signé avec la marque 3', {mep: 3, mots: 3, conf: {}}], ['signé avec la marque 2', {mep: 2, mots: 2, conf: {}}], ['signé avec la marque 1', {mep: 2, mots: 1, conf: {}}], ['signé sans la marque des mots', {mep: 2, conf: {}}], ['signé en v1.7.1', {conf: {}}]];
    for (const [obs, aj, neuf, avant] of [[BON, '', 'wc', ['wc+sdb', 'wc+sdb', 'wc', 'wc+sdb', 'wc+sdb', 'wc+sdb']], [DEUX, SDB, 'evier+x1', ['x1', 'x1', 'x1', 'x1', 'x1', 'x1']]])
      for (const [nom, fige, att] of [['non signé', null, neuf], ['signé avec la marque 5', {mep: 3, mots: 5, conf: {}}, neuf]].concat(GELS.map((g, i) => [g[0], g[1], avant[i]]))){ const e = await liees(obs, aj, fige);
        R.ok(e === att, '245 (D7) constat ' + nom + ', « ' + obs + ' »' + (aj ? ', ligne ajoutée « ' + aj + ' »' : '') + ' : anomalie liée à ' + e + (e === att ? '' : ' (attendu ' + att + ')')); }
    const s0 = await liees(DEUX, SDB, null, 'evier'); R.ok(s0 === 'x1', '245 (R2) la ligne « Évier » non comptée : anomalie liée à ' + s0);
    /* 246 : constat de l'écran et PDF du constat, WC, Évier, Salle de bain et la ligne ajoutée déclarés en EU direct, une anomalie a-m241 */
    const lire = sm => lireEvier(p, sm, [['wc', 'WC'], ['evier', 'Evier'], ['sdb', 'Salle de bain'], ['x1', 'Salle de bain etage']].slice(0, sansX ? 3 : 4)); let sansX = true;
    const auConstat = () => p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; window.__VT.render(); }).then(() => p.waitForSelector('[data-act="c-conf"][data-row="sdb"]', {timeout: 10000})).then(() => C.pause(p, 600));
    const poser = (obs, aj) => p.evaluate(async ([obs, aj]) => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee';
      if (!v.constat){ v.constat = T.constatEval(v, []).c; v.constat.rows.forEach(x => { if (['wc', 'evier', 'sdb'].indexOf(x.id) >= 0){ x.nb = '1'; x.raccord = 'EU_D'; } }); }
      if (aj) v.constat.rows.push({id: 'x1', groupe: 'EU', label: aj, std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []});
      let a = T.S.anoms.find(x => x.id === 'a-m241'); if (!a) T.S.anoms.push(a = {id: 'a-m241', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', installation: '', categorie: 'autre', photos: [], photoNonRequise: true,
        localisation: '', preconisation: 'Reprendre le raccordement', createdAt: '2026-12-26T08:00:00.000Z', updatedAt: '2026-12-26T08:00:00.000Z'});
      a.observation = obs; await T.flushSaves(); await T.DB.put('visites', v); await T.DB.put('anomalies', a); }, [obs, aj]).then(auConstat);
    for (const [nom, obs, aj, conf] of [['« ' + BON + ' » : « WC » « Non », « Salle de bain » « Oui »', BON, '', {wc: 'non', evier: 'oui', sdb: 'oui'}], ['« ' + DEUX + ' » : « Évier » et la ligne ajoutée « Non », « Salle de bain » « Oui »', DEUX, SDB, {wc: 'oui', evier: 'non', sdb: 'oui', x1: 'non'}]]){
      await poser(obs, aj); sansX = !aj;
      const e = await lire(); R.ok(e.pret && bon(e, obs, conf), '246 croquis activé, ' + nom + ' (' + vuEvier(e) + ')');
      await reglageCroquis(p, false); const f = await lire(); R.ok(!f.pret && bon(f, obs, conf), '246 croquis désactivé, ' + nom + ' (' + vuEvier(f) + ')');
      await reglageCroquis(p, true); const g = await lire(true); R.ok(!g.pret && bon(g, obs, conf), '246 croquis absent (module retiré le temps de la lecture), ' + nom + ' (' + vuEvier(g) + ')'); }
    /* 247 : la page servie avec les deux lectures qui échouent ; constat non signé, la ligne ajoutée comptée */
    await A.ctx.route('**/index.html', async r => { const x = await r.fetch(); await r.fulfill({response: x, body: (await x.text()).replace(/function (?:sansBien|avecAppareils)\([^)]*\)\{\s*try \{/g, '$& throw new Error(\'essai du filet\');')}); });
    const n = A.erreurs.length; await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.reload(); await p.waitForFunction(() => window.__VT && window.__VT.S.visites.length === 1 && window.__VT.S.anoms.length === 1, null, {timeout: 15000}); await C.pause(p, 600);
    for (const [obs, conf] of [[BON, {wc: 'non', evier: 'oui', sdb: 'non', x1: 'oui'}], [DEUX, {wc: 'oui', evier: 'oui', sdb: 'oui', x1: 'non'}]]){ await poser(obs, '');
      const e = await lire(); R.ok(bon(e, obs, conf), '247 (filet) « ' + obs + ' », constat ouvert et imprimé, les lignes d\'avant (' + vuEvier(e) + ')'); }
    const dites = A.erreurs.filter((t, i) => i >= n && /^console : m241 Error: essai du filet/.test(t)); dites.forEach(t => A.erreurs.splice(A.erreurs.indexOf(t), 1));
    R.ok(dites.length > 0, '247 (filet) l\'erreur de la règle est dite à la console (' + dites.length + ' fois)');
  } catch (err){ R.ok(false, '243 à 247 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '243 à 247 : aucune autre erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* Plan PDF de l'état des lieux : ligne de conclusion imprimée (texte capté à l'appel de la bibliothèque PDF ; enregistrement simulé) */
async function conclusionPlan(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const v0 = await C.vue(p), els = [C.P('w', 'wc', v0.cx, v0.cy + 4), C.P('B', 'boite', v0.cx, v0.cy, {res: 'EU'})], I = C.index(els);
    els.push(C.L('t', 'tr', ['w', 'B'], I, {res: 'EU'}));
    await C.injecter(p, {el: els});
    await p.evaluate(() => { const S = window.__vcEd.etat; S.doc.rev = (S.doc.rev || 0) + 1; window.__vcEd.enregistrer();
      const J0 = window.jspdf.jsPDF; window.__txtPdf = []; window.__pdfFaits = 0;
      const W = function(){ const d = new J0(...arguments), ot = d.text; d.text = function(t){ try { window.__txtPdf.push([].concat(t).join(' ')); } catch (e){} return ot.apply(d, arguments); }; return d; };
      W.API = J0.API; window.jspdf.jsPDF = W; window.__VT_SAVE = async () => { window.__pdfFaits++; return true; }; });
    await C.pause(p, 500);
    const lu = () => p.evaluate(() => { const t = window.__txtPdf.filter(x => /^Conclusion/.test(x)).join(' | ') || 'aucune'; window.__txtPdf = []; return t; });
    /* bouton PDF du croquis (état des lieux) */
    const parBouton = async () => { const n = await p.evaluate(() => window.__pdfFaits); await p.evaluate(() => window.__vcEd.sortie('pdfEdl'));
      await p.waitForFunction(n => window.__pdfFaits > n, n, {timeout: 15000}); return lu(); };
    const parDossier = async () => { await p.evaluate(async () => { const T = window.__VT; await T.vcPdf(T.S.visites[0]); }); return lu(); };
    const parExport = async () => { const ok = await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; if (!T.vcPlansPdf) return false;
      await T.vcPlansPdf(v, T.S.anoms.filter(a => a.visiteId === v.id)); return true; }); return ok ? lu() : 'vcPlansPdf absent'; };
    const verif = (nom, vu, re) => R.ok(re.test(vu), nom + ' : ' + vu);
    verif('18 bouton PDF du croquis, aucune conclusion choisie (témoin)', await parBouton(), /^Conclusion proposée : Conformes$/);
    await C.fermerCroquis(p); await C.pause(p, 400);
    verif('18b plan du dossier, aucune conclusion choisie (témoin)', await parDossier(), /^Conclusion proposée : Conformes$/);
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; v.statut = 'visitee'; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
    await p.waitForSelector('[data-act="c-concl"][data-v="reserves"]'); await C.pause(p, 600);
    await p.click('[data-act="c-concl"][data-v="reserves"]'); await C.pause(p, 300);
    const choix = await p.evaluate(() => window.__VT.S.visites[0].constat.conclusion);
    R.ok(choix === 'reserves', 'conclusion « Conformes avec réserves » choisie dans le constat : ' + JSON.stringify(choix));
    verif('19 plan du dossier, conclusion choisie dans le constat', await parDossier(), /^Conclusion du constat : Conformes avec réserves$/);
    verif('20 plan de l\'export, conclusion choisie dans le constat', await parExport(), /^Conclusion du constat : Conformes avec réserves$/);
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]');
    await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400);
    verif('21 bouton PDF du croquis, conclusion choisie dans le constat', await parBouton(), /^Conclusion du constat : Conformes avec réserves$/);
    await C.fermerCroquis(p); await C.pause(p, 400);
    await p.evaluate(() => { window.__VT.S.visites[0].statut = 'absent'; });
    verif('22 visite non effectuée (absent), conclusion restée choisie (témoin)', await parDossier(), /^Conclusion proposée : Conformes$/);
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; v.statut = 'visitee'; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
    await p.waitForSelector('[data-act="c-concl"][data-v="reserves"]'); await C.pause(p, 600);
    await p.click('[data-act="c-concl"][data-v="reserves"]'); await C.pause(p, 300);
    verif('23 choix retiré (second toucher), plan du dossier (témoin)', await parDossier(), /^Conclusion proposée : Conformes$/);
    /* constat signé (état posé à la main) : la conclusion qu'il atteste */
    await p.evaluate(() => { const c = window.__VT.S.visites[0].constat; c.conclusion = 'non_conformes'; c.signeLe = '2026-11-07';
      c.fige = Object.assign({}, c.fige || {}, {conclusion: 'non_conformes', visite: {statut: 'visitee'}}); });
    verif('24 constat signé, conclusion choisie avant la signature', await parDossier(), /^Conclusion du constat : Non conformes$/);
    /* m115 (L2) : constat signé sans que le technicien ait touché la conclusion : la signature (geste « c-lock », signature du technicien
       fictive : une image vide d'un pixel) fige la conclusion proposée ; le croquis change ensuite (il reste modifiable) : une descente reliée
       à la boîte EU, non-conformité nouvelle ; le plan imprime la conclusion que le constat atteste */
    const sig = await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0], c = v.constat; c.conclusion = ''; delete c.signeLe; delete c.fige;
      const res = await T.vcResume(v); if (res) T.constatDepuisCroquis(v, res, false);
      c.sigTech = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
      await T.ACTIONS['c-lock']();
      return {choisie: c.conclusion || '', signe: !!c.signeLe, attestee: c.fige ? c.fige.conclusion : 'aucun gel'}; });
    R.ok(sig.signe && sig.choisie === '' && sig.attestee === 'conformes', 'constat signé (« c-lock ») sans conclusion choisie : conclusion attestée ' + JSON.stringify(sig.attestee)
      + ', choisie ' + JSON.stringify(sig.choisie) + (sig.signe ? '' : ', pas signé'));
    verif('41 constat signé sans conclusion choisie, plan du dossier', await parDossier(), /^Conclusion du constat : Conformes$/);
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]');
    await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400);
    const els2 = els.slice(0, 2).concat([C.P('d', 'descente', v0.cx + 4, v0.cy + 4, {cote: 'avant'})]), I2 = C.index(els2);
    els2.push(C.L('t', 'tr', ['w', 'B'], I2, {res: 'EU'}), C.L('td', 'tr', ['d', 'B'], I2, {res: ''}));
    await C.injecter(p, {el: els2});
    await p.evaluate(() => { const S = window.__vcEd.etat; S.doc.rev = (S.doc.rev || 0) + 1; window.__vcEd.enregistrer(); }); await C.pause(p, 600);
    const nc = await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; return T.S.anoms.filter(a => a.visiteId === v.id && T.anomNC(a)).length; });
    R.ok(nc >= 1, 'descente reliée à la boîte EU après la signature : ' + nc + ' non-conformité(s) au dossier');
    verif('42 bouton PDF du croquis, constat signé sans conclusion choisie, dessin changé après la signature', await parBouton(), /^Conclusion du constat : Conformes$/);
    await C.fermerCroquis(p); await C.pause(p, 400);
    verif('43 plan du dossier, même constat', await parDossier(), /^Conclusion du constat : Conformes$/);
    verif('44 plan de l\'export, même constat', await parExport(), /^Conclusion du constat : Conformes$/);
    /* témoins : visite figée non effectuée (absent) ; constat non signé, sans conclusion choisie : la conclusion proposée d'après le dessin */
    await p.evaluate(() => { window.__VT.S.visites[0].constat.fige.visite = {statut: 'absent'}; });
    verif('45 constat signé, visite figée non effectuée (absent) (témoin)', await parDossier(), /^Conclusion proposée : Non conformes$/);
    await p.evaluate(() => { const c = window.__VT.S.visites[0].constat; c.signeLe = ''; c.sigTech = ''; delete c.fige; });
    verif('46 constat non signé, sans conclusion choisie, dessin changé (témoin)', await parDossier(), /^Conclusion proposée : Non conformes$/);
  } finally { R.ok(!A.erreurs.length, 'conclusion du plan : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m119 (consigne du 13 nov. 2026 : une anomalie à arbitrer n'est jamais comptée conforme) : WC relié sans boîte au collecteur EU (« à arbitrer »
   d'office) et descente non visitable vers une boîte EP, mise « À arbitrer » ; constat, croquis désactivé, signatures, puis les deux anomalies
   écartées dans le croquis */
async function arbitrage(){
  const A = await C.ouvrir(), p = A.p, PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const v0 = await C.vue(p), x = v0.cx, y = v0.cy;
    const els = [C.P('w', 'wc', x - 3, y + 6), C.J('j', x - 3, y), C.P('d', 'descente', x + 4, y + 6, {visitable: 'non', cote: 'avant'}), C.P('BP', 'boite', x + 4, y + 2, {res: 'EP'})], I = C.index(els);
    els.push(C.L('tw', 'tr', ['w', 'j'], I), C.L('K', 'col', [[x - 12, y], 'j', [x + 12, y]], I, {res: 'EU'}), C.L('td', 'tr', ['d', 'BP'], I));
    await C.injecter(p, {el: els});
    const prep = await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat, T = window.__VT, v = T.S.visites[0];
      S.doc.decisions['dep-nv:d'] = {st: 'arbitrer'}; ed.synchroniser(); S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer();
      return {liste: S.liste.map(a => a.cle + ' ' + a.st).join(', '), dossier: T.S.anoms.filter(a => a.visiteId === v.id).map(a => a.croquis ? a.croquis.cle : 'à la main').join(', ')}; });
    R.ok(/sansboite:K:EU arbitrer/.test(prep.liste) && /dep-nv:d arbitrer/.test(prep.liste) && !prep.dossier,
      'arbitrage, croquis : sans boîte et descente non visitable à arbitrer, hors du dossier (' + JSON.stringify(prep) + ')');
    await C.pause(p, 500); await C.fermerCroquis(p); await C.pause(p, 600);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; T.constatDepuisCroquis(v, await T.vcResume(v), false); await T.flushSaves();
      location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
    const pret = async () => { await p.waitForSelector('.croq-fill'); await p.waitForFunction(() => window.__VT.VC_RESUMES.has(window.__VT.S.visites[0].id)); await C.pause(p, 900); };
    const rendre = async () => { await p.evaluate(() => window.__VT.render()); await pret(); };
    /* état du constat : conclusion proposée et retenue, lignes (raccordement et conformité), boutons pressés, rappels d'arbitrage, signature */
    const lire = () => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id), E = T.constatEval(v, L);
      const ligne = id => { const r = E.rows.find(q => q.r.id === id); return r ? (r.r.raccord || '-') + ' ' + JSON.stringify(r.conf) : 'absente'; };
      return {auto: E.auto, conclusion: E.conclusion, gout: ligne('gout_av'), wc: ligne('wc'), rappels: T.constatIssues(v, L).filter(t => /Conclusion non précisée|arbitrer/.test(t)),
        presses: [...document.querySelectorAll('[data-act="c-concl"][aria-pressed="true"], [data-act="c-conf"][data-row="gout_av"][aria-pressed="true"]')].map(b => b.dataset.act + ' ' + b.dataset.v),
        change: !!E.changed, pourquoi: E.changeWhy || [], signe: !!v.constat.signeLe, fige: v.constat.fige ? v.constat.fige.conclusion : null}; });
    const a = (e, re) => e.rappels.some(t => re.test(t));
    const RAP = /^Le croquis de terrain propose 2 anomalies « à arbitrer »/, NONP = /^Conclusion non précisée\.$/;
    const RLIG = /^Gouttière\(s\) avant : déclarée conforme alors qu'une anomalie reste à arbitrer : décidez dans le croquis \(Contrôles\)\.$/;
    const RCON = /^Conclusion « Conformes » choisie alors qu'une anomalie reste à arbitrer : décidez dans le croquis \(Contrôles\)\.$/;
    await pret();
    let e = await lire();
    R.ok(e.auto === '' && e.conclusion === '' && !e.presses.some(b => /^c-concl/.test(b)) && a(e, NONP) && a(e, RAP),
      '49 sans boîte et descente à arbitrer : conclusion proposée vide, aucune choisie ; rappels « Conclusion non précisée » et « à arbitrer » ('
      + JSON.stringify({auto: e.auto, conclusion: e.conclusion, presses: e.presses, rappels: e.rappels}) + ')');
    const ok50 = e.gout === 'EP_D ""' && !e.presses.some(b => /^c-conf/.test(b)) && e.wc === 'EU_D "oui"';
    await p.selectOption('select[data-cr="raccord"][data-row="gout_av"]', ''); await C.pause(p, 300);
    await p.selectOption('select[data-cr="raccord"][data-row="gout_av"]', 'EP_D'); await C.pause(p, 400);
    const e50 = await lire();
    R.ok(ok50 && e50.gout === 'EP_D ""' && !e50.presses.some(b => /^c-conf/.test(b)),
      '50 « Gouttière(s) avant » (descente à arbitrer) : raccordement EP_D gardé, ni « oui » ni « non », même ressaisi ; la ligne WC, que l\'absence de boîte ne vise pas, reste « oui » ('
      + JSON.stringify({gout: e.gout, wc: e.wc, ressaisi: e50.gout, presses: e50.presses}) + ')');
    await p.click('[data-act="c-conf"][data-row="gout_av"][data-v="oui"]'); await C.pause(p, 300);
    const e51a = await lire();
    await p.click('[data-act="c-concl"][data-v="conformes"]'); await C.pause(p, 300);
    const e51b = await lire();
    await p.click('[data-act="c-conf"][data-row="gout_av"][data-v="oui"]'); await C.pause(p, 300);
    await p.click('[data-act="c-concl"][data-v="conformes"]'); await C.pause(p, 300);
    const e51c = await lire();
    R.ok(a(e51a, RLIG) && e51b.conclusion === 'conformes' && a(e51b, RLIG) && a(e51b, RCON) && !a(e51c, RLIG) && !a(e51c, RCON) && e51c.conclusion === '',
      '51 « Oui » choisi pour la ligne, puis « Conformes » : les deux rappels ; choix retirés : plus de rappel ('
      + JSON.stringify({ligne: e51a.rappels, conclusion: [e51b.conclusion, e51b.rappels], retires: [e51c.conclusion, e51c.rappels]}) + ')');
    /* croquis désactivé (Réglages) : m216 (Q24 a du 20 déc. 2026), la lecture de l'arbitrage gardée avec le dossier au dernier résumé du
       croquis compte comme le résumé ; avant m216, « Conformes », comme en v1.5.1, sans rappel */
    const RDES = /^Le croquis de terrain, désactivé dans les Réglages, laisse 2 anomalies « à arbitrer », hors du dossier tant qu'elles ne sont pas retenues : réactivez-le pour en décider \(Contrôles\)\.$/;
    const e52 = await p.evaluate(() => { const T = window.__VT; T.S.croq.actif = false; T.VC_RESUMES.clear(); T.render(); return true; }).then(() => C.pause(p, 600)).then(lire);
    R.ok(e52.auto === '' && e52.conclusion === '' && e52.gout === 'EP_D ""' && a(e52, NONP) && a(e52, RDES), '52 croquis désactivé : conclusion proposée vide, '
      + 'descente ni « oui » ni « non », rappels « Conclusion non précisée » et « à arbitrer » de la lecture gardée (m216 ; échoue sur e0db980 : « Conformes », '
      + 'comme en v1.5.1, sans rappel) (' + JSON.stringify({auto: e52.auto, gout: e52.gout, rappels: e52.rappels}) + ')');
    /* 53 : constat signé comme avant m119 (calcul sans arbitrage : croquis désactivé à la signature, sans lecture gardée, comme avant m216), puis croquis réactivé */
    await p.evaluate(async png => { const T = window.__VT, v = T.S.visites[0], c = v.constat; delete v.croqArb; c.sigTech = png; await T.ACTIONS['c-lock'](); T.S.croq.actif = true; T.VC_RESUMES.clear(); }, PNG);
    await rendre();
    const e53 = await lire();
    R.ok(e53.signe && e53.fige === 'conformes' && e53.conclusion === 'conformes' && !e53.change,
      '53 constat signé avant (sans arbitrage, ni lecture gardée : comme avant m216), croquis réactivé : conclusion « Conformes » et signature intactes, pas « Le dossier a changé » ('
      + JSON.stringify({signe: e53.signe, fige: e53.fige, conclusion: e53.conclusion, change: e53.pourquoi}) + ')');
    /* 54 : signature retirée (comme « Modifier »), puis signé pendant l'arbitrage : conclusion attestée vide, rien de « changé », même sans le résumé */
    await p.evaluate(() => { const c = window.__VT.S.visites[0].constat; c.signeLe = ''; c.sigTech = ''; c.sigProp = ''; delete c.fige; });
    await rendre();
    await p.evaluate(async png => { const T = window.__VT, c = T.S.visites[0].constat; c.sigTech = png; await T.ACTIONS['c-lock'](); }, PNG);
    await pret();
    const e54 = await lire(), e54s = await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; T.VC_RESUMES.clear(); const E = T.constatEval(v, T.S.anoms.filter(a => a.visiteId === v.id)); return E.changeWhy || []; });
    R.ok(e54.signe && e54.fige === '' && !e54.change && !e54s.length,
      '54 signé pendant l\'arbitrage : conclusion attestée vide, pas « Le dossier a changé », ni après l\'effacement du résumé du croquis ('
      + JSON.stringify({signe: e54.signe, fige: e54.fige, change: e54.pourquoi, sansResume: e54s}) + ')');
    /* 55 : les deux anomalies écartées dans le croquis : le plan du dossier imprime la conclusion que propose le dessin */
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]');
    await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400);
    const ec = await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat;
      S.liste.filter(q => /^(sansboite|dep-nv):/.test(q.cle)).forEach(q => { S.doc.decisions[q.cle] = Object.assign(S.doc.decisions[q.cle] || {}, {st: 'ecartee'}); });
      ed.synchroniser(); S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); return S.liste.map(q => q.cle + ' ' + q.st).join(', '); });
    await C.pause(p, 500); await C.fermerCroquis(p); await C.pause(p, 400);
    const plan = await p.evaluate(async () => { const T = window.__VT, J0 = window.jspdf.jsPDF, txt = [];
      const W = function(){ const d = new J0(...arguments), ot = d.text; d.text = function(t){ try { txt.push([].concat(t).join(' ')); } catch (e){} return ot.apply(d, arguments); }; return d; };
      W.API = J0.API; window.jspdf.jsPDF = W; const S0 = window.__VT_SAVE; window.__VT_SAVE = async () => true;
      try { await T.vcPdf(T.S.visites[0]); } finally { window.jspdf.jsPDF = J0; window.__VT_SAVE = S0; }
      const c = T.S.visites[0].constat; return {conclusion: txt.filter(t => /^Conclusion/.test(t)).join(' | ') || 'aucune', signe: !!c.signeLe, fige: c.fige ? c.fige.conclusion : null}; });
    R.ok(/sansboite:K:EU ecartee/.test(ec) && /dep-nv:d ecartee/.test(ec) && plan.conclusion === 'Conclusion proposée : Conformes' && plan.signe && plan.fige === '',
      '55 puis sans boîte et descente écartées : le plan du dossier dit « Conclusion proposée : Conformes » ; constat signé intact (' + JSON.stringify({liste: ec, plan}) + ')');
    /* 56 : l'arbitrage tranché après la signature : « Le dossier a changé depuis la signature (anomalies à arbitrer) », au dossier, au
       constat, même quand le résumé du croquis arrive après l'affichage du constat, et à l'envoi, qui calcule le résumé s'il manque ; résumé
       pas prêt : rien n'est dit (témoin) */
    const e56 = await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id);
      const pourquoi = T.constatEval(v, L).changeWhy || [], msg = T.issuesOf(v, L).map(x => x.msg).filter(t => /^Le dossier a changé/.test(t));
      T.VC_RESUMES.clear(); const sans = T.constatEval(v, L).changeWhy || [];
      location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; return {pourquoi, msg, sans}; });
    await pret();
    const e56p = await p.evaluate(() => { const c = window.__VT.S.visites[0].constat;
      return {page: [...document.querySelectorAll('.inline-warn')].map(x => x.textContent).filter(t => /changé depuis la signature/.test(t)).join(' | '),
        signe: !!c.signeLe, sig: !!c.sigTech, fige: c.fige ? c.fige.conclusion : null}; });
    /* la fenêtre d'envoi, ouverte sans résumé du croquis (comme après le chargement de l'étude), le calcule et le dit aussi */
    await p.evaluate(() => { const T = window.__VT; T.VC_RESUMES.clear(); T.mailModal(T.S.visites[0]); });
    await p.waitForSelector('#modal-root .inline-warn', {timeout: 8000}).catch(() => null);
    const e56m = await p.evaluate(() => [...document.querySelectorAll('#modal-root .inline-warn')].map(x => x.textContent).filter(t => /changé depuis la signature/.test(t)).join(' | '));
    await p.click('#modal-root button:has-text("Annuler")').catch(() => null); await C.pause(p, 300);
    R.ok(e56.pourquoi.join(', ') === 'anomalies à arbitrer' && e56.msg.join() === 'Le dossier a changé depuis la signature du constat (anomalies à arbitrer).' && !e56.sans.length
      && /^Le dossier a changé depuis la signature \(anomalies à arbitrer\)\./.test(e56p.page) && e56p.signe && e56p.sig && e56p.fige === ''
      && /^Le dossier a changé depuis la signature \(anomalies à arbitrer\) : le constat joint est celui signé le /.test(e56m),
      '56 arbitrage tranché après la signature : « Le dossier a changé depuis la signature (anomalies à arbitrer) » au dossier, au constat et à l\'envoi, '
      + 'constat signé intact ; résumé pas prêt : rien (' + JSON.stringify({e56, e56p, e56m}) + ')');
  } finally { R.ok(!A.erreurs.length, 'arbitrage : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}
/* m119 : WC vers une fosse septique peut-être traversée (une arrivée « Tronçon EU » laissée libre dans le regard d'amont : fosse:F, « à
   arbitrer » d'office, posée sur la fosse) : au constat, la ligne du WC n'est pas « oui » d'office, même raccordement ressaisi ; « Oui »
   choisi : un rappel. Témoin : la fosse écartée dans le croquis, la ligne redevient « oui » d'office */
async function arbitrageFosse(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const v0 = await C.vue(p), x = v0.cx, y = v0.cy, EU = {res: 'EU'};
    const els = [C.P('w', 'wc', x, y + 12), C.P('R1', 'regard', x, y + 8), C.P('F', 'fosse', x, y + 5), C.P('R3', 'regard', x, y + 2)], I = C.index(els);
    els.push(C.L('L1', 'tr', ['w', 'R1'], I, EU), C.L('La', 'tr', ['R1', 'F'], I, EU), C.L('Lb', 'tr', ['F', 'R3'], I, EU), C.L('Ls', 'tr', ['R3', [x, y - 2]], I, EU),
      C.L('Arr', 'tr', [[x - 5, y + 8], 'R1'], I, EU));
    await C.injecter(p, {el: els});
    const prep = await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; ed.synchroniser(); S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer();
      return S.liste.map(a => a.cle + ' ' + a.st).join(', '); });
    await C.pause(p, 500); await C.fermerCroquis(p); await C.pause(p, 600);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; T.constatDepuisCroquis(v, await T.vcResume(v), false); await T.flushSaves(); });
    const constat = async () => { await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
      await p.waitForSelector('.croq-fill'); await p.waitForFunction(() => window.__VT.VC_RESUMES.has(window.__VT.S.visites[0].id)); await C.pause(p, 900); };
    const lire = () => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id), E = T.constatEval(v, L), r = E.rows.find(q => q.r.id === 'wc');
      return {wc: r ? (r.r.raccord || '-') + ' ' + JSON.stringify(r.conf) : 'absente', auto: E.auto, rappels: T.constatIssues(v, L).filter(t => /^WC : déclarée conforme/.test(t))}; });
    await constat();
    const e0 = await lire();
    await p.selectOption('select[data-cr="raccord"][data-row="wc"]', 'EU_D'); await C.pause(p, 400);
    const e1 = await lire();
    await p.click('[data-act="c-conf"][data-row="wc"][data-v="oui"]'); await C.pause(p, 300);
    const e2 = await lire();
    R.ok(/^fosse:F arbitrer$/.test(prep) && e0.wc === '- ""' && e0.auto === '' && e1.wc === 'EU_D ""' && !e1.rappels.length
      && e2.wc === 'EU_D "oui"' && e2.rappels.join() === 'WC : déclarée conforme alors qu\'une anomalie reste à arbitrer : décidez dans le croquis (Contrôles).',
      '57 WC vers une fosse peut-être traversée, à arbitrer : ligne du WC ni « oui » ni « non », même EU départemental ressaisi ; « Oui » choisi : un rappel ('
      + JSON.stringify({prep, avant: e0, ressaisi: e1, oui: e2}) + ')');
    /* témoin : « Oui » retiré, la fosse écartée dans le croquis : la ligne du WC redevient « oui » d'office */
    await p.click('[data-act="c-conf"][data-row="wc"][data-v="oui"]'); await C.pause(p, 300);
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]');
    await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400);
    await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.decisions['fosse:F'] = {st: 'ecartee'}; ed.synchroniser(); S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); });
    await C.pause(p, 500); await C.fermerCroquis(p); await C.pause(p, 600);
    await constat();
    const e3 = await lire();
    R.ok(e3.wc === 'EU_D "oui"' && !e3.rappels.length, '58 témoin, fosse écartée : ligne du WC « oui » d\'office (' + JSON.stringify(e3) + ')');
  } finally { R.ok(!A.erreurs.length, 'arbitrage d\'une fosse : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* Réglages de l'application, bloc « Aides au dessin » (m111) : texte de la case « Aides activées » et note sur le croquis */
async function reglagesAides(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await p.evaluate(() => { location.hash = '#/reglages'; });
    await p.waitForSelector('input[data-act="vc-aide"][data-k="actives"]', {state: 'attached', timeout: 10000});
    const t = await p.evaluate(() => {
      const c = document.querySelector('input[data-act="vc-aide"][data-k="actives"]'), o = c && c.closest('label') && c.closest('label').querySelector('.opt');
      const n = Array.from(document.querySelectorAll('p')).filter(x => /valent aussi dans le croquis/.test(x.textContent));
      return {opt: o ? o.textContent : '', note: n.map(x => x.textContent).join(' | ')};
    });
    const OPT = 'décoché : tracé libre, sans redressement ni accroche au bâti ; les tuyaux se raccordent toujours aux objets et aux autres tuyaux';
    const NOTE = 'Ces réglages valent aussi dans le croquis (bouton aimant et palette d\'accrochage, à droite du plan).';
    R.ok(t.opt === OPT, '25 Réglages de l\'application, « Aides activées » : ' + JSON.stringify(t.opt) + (t.opt === OPT ? '' : ' (attendu ' + JSON.stringify(OPT) + ')'));
    R.ok(t.note === NOTE, '26 Réglages de l\'application, note sur le croquis : ' + JSON.stringify(t.note) + (t.note === NOTE ? '' : ' (attendu ' + JSON.stringify(NOTE) + ')'));
  } finally { R.ok(!A.erreurs.length, 'réglages des aides : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* Réglages de l'application, nouveaux accrochages (m112, puis m113) : avec d'anciens réglages (sans leurs clés), cases présentes et
   décochées ; cochées seulement si la clé vaut true ; l'enregistrement garde les clés connues */
async function reglagesAccroches(){
  const A = await C.ouvrir(), p = A.p;
  const NOUV = [['accMilieu', 'Milieu d\'un côté'], ['accPerp', 'Perpendiculaire'], ['accParcelle', 'Limites de parcelle'], ['accProl', 'Prolongement d\'un côté'],
    ['accInter', 'Intersection']];
  const ANC = {actives: true, glisser: true, finir: true, parallele: true, bati: true, angles: true, orienter: true, coude: true};
  try {
    await C.etudeEtDossier(p);
    await p.evaluate(a => { window.__VT.S.croq.aides = a; location.hash = '#/reglages'; }, ANC);
    await p.waitForSelector('input[data-act="vc-aide"][data-k="actives"]', {state: 'attached', timeout: 10000});
    const cases = () => p.evaluate(() => Array.from(document.querySelectorAll('input[data-act="vc-aide"]')).map(c => {
      const s = c.closest('label') && c.closest('label').querySelector('span'); return {k: c.dataset.k, on: c.checked, lib: s && s.firstChild ? s.firstChild.textContent.trim() : ''}; }));
    const f = (cs, k) => cs.find(c => c.k === k), dit = (cs, k) => f(cs, k) ? JSON.stringify(f(cs, k).lib) + (f(cs, k).on ? ' cochée' : ' décochée') : k + ' absente';
    await p.evaluate(() => window.__VT.render()); await C.pause(p, 300);
    const c1 = await cases(), anc = Object.keys(ANC).every(k => f(c1, k) && f(c1, k).on);
    R.ok(NOUV.every(([k, lib]) => f(c1, k) && !f(c1, k).on && f(c1, k).lib === lib) && anc, '27 Réglages de l\'application, anciens réglages : '
      + NOUV.map(([k]) => dit(c1, k)).join(', ') + ' ; anciennes aides ' + (anc ? 'cochées' : 'pas toutes cochées'));
    /* une clé à true : cochée ; à null : décochée (lecture stricte) */
    await p.evaluate(a => { window.__VT.S.croq.aides = a; window.__VT.render(); }, Object.assign({}, ANC, {accPerp: true, accMilieu: null, accInter: true, accProl: null}));
    await C.pause(p, 300);
    const c2 = await cases(), oui = k => !!f(c2, k) && f(c2, k).on, non = k => !!f(c2, k) && !f(c2, k).on;
    R.ok(oui('accPerp') && non('accMilieu') && non('accParcelle') && oui('accInter') && non('accProl'), '28 clés accPerp et accInter à true, accMilieu et accProl à null, '
      + 'accParcelle absente : ' + NOUV.map(([k]) => dit(c2, k)).join(', ') + ' (attendu : seules « Perpendiculaire » et « Intersection » cochées)');
    /* un clic coche « Milieu d'un côté » : l'enregistrement garde les clés connues */
    let a3 = null;
    if (f(c2, 'accMilieu')){ await p.click('input[data-act="vc-aide"][data-k="accMilieu"]'); await C.pause(p, 400); a3 = await p.evaluate(() => Object.assign({}, window.__VT.S.croq.aides)); }
    const garde = !!a3 && a3.accMilieu === true && a3.accPerp === true && a3.accInter === true && Object.keys(ANC).every(k => a3[k] === true);
    R.ok(garde, '29 clic sur « Milieu d\'un côté » : aides enregistrées ' + (a3 ? JSON.stringify(a3) : 'aucune (case absente)') + ' (attendu : accMilieu, accPerp et accInter à true, '
      + 'anciennes clés gardées)');
  } finally { R.ok(!A.erreurs.length, 'réglages des accrochages : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* 69 et 70 (m132, D4) : chaudière et attente dessinées, ligne « Chaudière et attente » saisie à la main (prep remet à zéro le
   constat repris d'abord, puis le reprend). Les deux lignes du croquis la reconnaissent à son libellé ; elle ne va qu'à une seule, la
   première dans l'ordre de leur identifiant (« autre:Attente »), et l'autre ligne est créée, dans les deux ordres du dessin. Avant m132, la
   ligne saisie recevait les deux (la valeur de la dernière) et aucune ligne n'était créée. Puis la chaudière est mise « à arbitrer » dans
   le résumé du croquis : l'arbitrage vise sa ligne à elle, celle que la reprise remplit, et non la ligne saisie, liée à l'attente (sinon sa
   ligne pourrait être comptée conforme) */
const REMISE = "c.rows = c.rows.filter(r => r.std); c.rows.forEach(r => { r.nb = ''; r.raccord = ''; r.methodes = []; }); c.croqAuto = {};";
async function autresApparies(){
  const O = {ch: ['ch', 'chaudiere', -3, 0], at: ['at', 'attente', 3, 0]}, B = ['B', 'boite', 0, -4, {res: 'EU'}];
  const ATT = 'Chaudière et attente ×1 [autre:Attente] ; Chaudière (purge, condensat) ×1 [autre:Chaudière (purge, condensat)]';
  const prep = REMISE + " c.rows.push({id: 'au1', groupe: 'EU', label: 'Chaudière et attente', std: false, nb: '', raccord: '', conforme: '', methodes: []});"
    + " T.constatDepuisCroquis(v, T.VC_RESUMES.get(v.id), false);";
  /* chaudière « à arbitrer » dans le résumé du croquis : lignes du constat que l'évaluation marque (vcArbitrage) */
  const fin = p => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], res = T.VC_RESUMES.get(v.id);
    const s = res && (res.rows || []).find(x => x.id === 'autre:Chaudière (purge, condensat)'); if (!s) return 'résumé sans la chaudière';
    s.arbitrer = true; res.arbitrer = 1;
    return T.constatEval(v, T.S.anoms.filter(x => x.visiteId === v.id)).rows.filter(x => x.arbitrer).map(x => x.r.label).join(' ; ') || 'aucune'; });
  for (const [n, ordre] of [['69', ['ch', 'at']], ['70', ['at', 'ch']]]){
    const e = await constatVu(n, ordre.map(k => O[k]).concat([B]), [['Bc', 'ch', 'B'], ['Ba', 'at', 'B']], prep, false, false, {fin});
    R.ok(e.autres === ATT, n + ' chaudière et attente dessinées ' + (n === '69' ? 'dans cet ordre' : 'dans l\'ordre inverse') + ', « Chaudière et attente » saisie : '
      + 'liée à l\'attente seule, ligne « Chaudière (purge, condensat) » créée (obtenu ' + (e.autres || 'aucune ligne « Autres »') + ')');
    R.ok(e.fin === 'Chaudière (purge, condensat)', n + ' chaudière à arbitrer : seule sa ligne « Chaudière (purge, condensat) » est marquée à arbitrer, pas la ligne saisie '
      + '« Chaudière et attente », liée à l\'attente (obtenu ' + e.fin + ')');
  }
}
/* 71 (m132, D4) : « Bidet » et « Bidet suspendu » dessinés : deux lignes « Autres ». Sans l'appariement fait d'avance, la ligne « Bidet »,
   créée la première, recevait aussi le bidet suspendu (son libellé figure dans le nom) */
async function autresProches(){
  const e = await constatVu('71', [['b1', 'autre_eu', -3, 0, {nom: 'Bidet'}], ['b2', 'autre_eu', 3, 0, {nom: 'Bidet suspendu'}], ['B', 'boite', 0, -4, {res: 'EU'}]],
    [['T1', 'b1', 'B'], ['T2', 'b2', 'B']], '');
  const ATT = 'Bidet ×1 [autre:EU:bidet] ; Bidet suspendu ×1 [autre:EU:bidet suspendu]';
  R.ok(e.autres === ATT, '71 « Bidet » et « Bidet suspendu » dessinés : deux lignes « Autres » (obtenu ' + (e.autres || 'aucune ligne « Autres »') + ')');
}
/* 72 (m132, D4) : dossier laissé par la v1.7.0, simulé : elle ne comptait pas les autres appareils (type inconnu) ; « WC » 1 posé par le
   croquis, aucune ligne « Bidet ». À l'ouverture du constat, le suivi porte la ligne « WC » à 2 (le WC et l'urinoir de la ligne « WC ») sans
   créer de ligne ; l'écart rappelle le bidet ; « Reprendre du croquis » crée sa ligne et l'écart disparaît */
async function autresV170(){
  const objs = [['w', 'wc', -3, 0], ['u', 'autre_eu', 0, 0, {nom: 'Urinoir', row: 'wc'}], ['b', 'autre_eu', 3, 0, {nom: 'Bidet'}], ['B', 'boite', 0, -4, {res: 'EU'}]];
  const prep = "const P = c.croqAuto, au = c.rows.filter(r => !r.std); c.rows = c.rows.filter(r => r.std);"
    + " au.forEach(r => { delete P.crees[r.id]; delete P.rows[r.id]; }); const w = c.rows.find(r => r.id === 'wc'); w.nb = '1'; if (P.rows.wc) P.rows.wc.nb = '1';";
  const e = await constatVu('72', objs, [['Tw', 'w', 'B'], ['Tu', 'u', 'B'], ['Tb', 'b', 'B']], prep, false, false, {reprise: true});
  const ECART = 'Bidet : 1 sur le croquis de terrain, nombre non renseigné au constat.', a = e.avant || {}, b = e.apres || {};
  R.ok(/^wc ×2 /.test(a.rows) && a.autres === '' && (a.ecarts || []).indexOf(ECART) >= 0, '72 dossier laissé par la v1.7.0 : « WC » 2 à l\'ouverture du constat, aucune ligne « Autres », '
    + 'écart « ' + ECART + ' » (obtenu ' + JSON.stringify([a.rows, a.autres, a.ecarts]) + ')');
  R.ok(b.autres === 'Bidet ×1 [autre:EU:bidet]' && /^wc ×2 /.test(b.rows) && (b.ecarts || []).indexOf(ECART) < 0, '72 « Reprendre du croquis » : ligne « Bidet » ×1 créée, '
    + 'écart disparu (obtenu ' + JSON.stringify([b.rows, b.autres, b.ecarts]) + ')');
}
/* 73 (m132, D8) : sauvegarde restaurée (planValide) : les champs des autres appareils sont gardés tels quels, aucun n'est ajouté (ni art, ni
   ep, ni cst : ce ne sont pas des destinations) ; les replis se font à la lecture : nom vide « Autre appareil », nom de 300 caractères lu sur
   40, nom blanc en EP « Autre ouvrage EP », abréviation « ABCD » lue « Bi » ; jamais « Autre destination » */
async function autresRestaures(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    const LONG = 'Pompe  <b>fictive</b> & "x" ' + 'a'.repeat(272), L40 = LONG.replace(/\s+/g, ' ').slice(0, 40).trim();
    const vu = await p.evaluate(async LONG => {
      const T = window.__VT, V = window.VCroquis, e = JSON.parse(JSON.stringify(T.S.etude)), v0 = JSON.parse(JSON.stringify(T.S.visites[0]));
      e.id = 'etude-autres-fictive'; e.nom = 'Étude fictive des autres appareils';
      const v = Object.assign(JSON.parse(JSON.stringify(v0)), {id: 'visite-autres-1', etudeId: e.id, numero: '1', statut: 'visitee'});
      const pt = (id, t, x, y, q) => ({id, k: 'pt', t, x, y, p: Object.assign({st: 'existant', obs: ''}, q || {})});
      const tr = (id, a, b) => ({id, k: 'ln', t: 'tr', v: [{x: a.x, y: a.y, a: a.id}, {x: b.x, y: b.y, a: b.id}], p: {res: '', st: 'existant', sens: 0, obs: ''}});
      const Bu = pt('Bu', 'boite', 0, 0, {res: 'EU'}), Bp = pt('Bp', 'boite', 12, 0, {res: 'EP'});
      const A0 = pt('A0', 'autre_eu', -3, 6, {nom: ''}), A1 = pt('A1', 'autre_eu', 0, 6, {nom: 'Bidet', ab: 'ABCD'}), A2 = pt('A2', 'autre_eu', 3, 6, {nom: LONG, row: 'zz'});
      const A3 = pt('A3', 'autre_ep', 12, 6, {nom: '   '});
      const plan = Object.assign(V.nouveauDoc({nom: 'Croquis fictif', adresse: '12 rue Fictive', commune: 'Ville-Exemple', technicien: 'Nom Fictif'}),
        {visiteId: v.id, etudeId: e.id, el: [Bu, Bp, A0, A1, A2, A3, tr('t0', A0, Bu), tr('t1', A1, Bu), tr('t2', A2, Bu), tr('t3', A3, Bp)]});
      const avant = JSON.parse(JSON.stringify(plan)), zip = new window.JSZip();
      zip.file('Sauvegarde fictive/_sauvegarde/vede-terrain-sauvegarde.json', JSON.stringify({format: 'vede-terrain', version: 1, app: 'test', exportedAt: new Date().toISOString(),
        etude: e, visites: [v], anomalies: [], photos: [], biblio: [], plans: [plan], fonds: []}));
      const ok = await T.restoreZip(await zip.generateAsync({type: 'blob'})), apres = await T.DB.get('plans', v.id) || null;
      const ids = ['A0', 'A1', 'A2', 'A3'], de = (pl, id) => ((pl && pl.el) || []).find(x => x.id === id) || null;
      const sur = f => { try { return f(); } catch (err){ return 'exception : ' + err.message; } }, an = apres ? sur(() => V.analyser(JSON.parse(JSON.stringify(apres)), 'edl')) : null;
      return {ok, present: !!apres, changes: ids.filter(id => JSON.stringify((de(apres, id) || {}).p) !== JSON.stringify(de(avant, id).p)),
        libs: ids.map(id => sur(() => V.libDe(de(apres, id)))), ab1: sur(() => typeof V.abObj === 'function' ? V.abObj(de(apres, 'A1')) : 'VCroquis.abObj absente'),
        etiq: ids.map(id => sur(() => V.texteEtiquette(de(apres, id), an))), dest: ids.filter(id => V.estDest(de(apres, id) && de(apres, id).t))};
    }, LONG);
    R.ok(vu.ok === true && vu.present && !vu.changes.length && !vu.dest.length, '73 sauvegarde restaurée : les champs des autres appareils gardés tels quels, aucun ajouté (modifiés : '
      + JSON.stringify(vu.changes) + ')');
    const att = ['Autre appareil', 'Bidet', L40, 'Autre ouvrage EP'];
    R.ok(JSON.stringify(vu.libs) === JSON.stringify(att) && vu.ab1 === 'Bi', '73 lus « Autre appareil », « Bidet » (abréviation « ABCD » lue « Bi »), le nom de 300 caractères sur 40, '
      + '« Autre ouvrage EP » (obtenu ' + JSON.stringify(vu.libs).slice(0, 160) + ', ' + JSON.stringify(vu.ab1) + ')');
    R.ok(!vu.libs.concat(vu.etiq).some(t => /Autre destination|undefined/.test(String(t))), '73 aucun « Autre destination » (libellés et étiquettes : ' + JSON.stringify(vu.etiq).slice(0, 160) + ')');
  } catch (err){ R.ok(false, '73 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '73 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}
/* 74 (m132) : PDF du constat à dix lignes « Autres » (sept en EU, trois en EP ; vingt lignes, police 8 au-delà de 14) : chaque libellé
   imprimé sur une ligne, dans sa case (x 70,8 ; avant la colonne Nb, à 172,5), entre le haut et le bas du tableau (402 et 620,5), en
   6 pt au moins, sans chevauchement. Depuis m147 (D14) : sous le seul nom de l'appareil, aucun texte « Autres : » sur la page. Texte,
   position, taille, largeur et page relevés aux appels de la bibliothèque PDF. m163 : formulaire complet rangé, le défaut étant le
   délesté */
async function autresPdf(){
  const EU = ['Bidet', 'Urinoir', 'Climatisation', 'Fontaine', 'Adoucisseur', 'Pompe à chaleur', 'Abreuvoir'], EP = ['Avaloir de terrasse', 'Bassin d\'agrément', 'Pédiluve'];
  const objs = EU.map((n, i) => ['e' + i, 'autre_eu', 3 * i - 9, 0, {nom: n}]).concat(EP.map((n, i) => ['p' + i, 'autre_ep', 3 * i - 3, 8, {nom: n}]))
    .concat([['B', 'boite', 0, -4, {res: 'EU'}], ['Bp', 'boite', 0, 12, {res: 'EP'}]]);
  const tr = EU.map((n, i) => ['Te' + i, 'e' + i, 'B']).concat(EP.map((n, i) => ['Tp' + i, 'p' + i, 'Bp']));
  const fin = p => p.evaluate(async noms => {
    const T = window.__VT, v = T.S.visites[0], J0 = window.jspdf.jsPDF, rec = [];
    const W = function(){ const d = new J0(...arguments), ot = d.text;
      d.text = function(t, x, y){ let pg = 0; try { pg = d.internal.getCurrentPageInfo().pageNumber; } catch (e){}
        const s = [].concat(t).join(' '); rec.push({t: s, x, y, sz: d.getFontSize(), pg, w: d.getTextWidth(s)}); return ot.apply(d, arguments); };
      return d; };
    W.API = J0.API; window.jspdf.jsPDF = W;
    try { await T.constatPdfBlob(v); } finally { window.jspdf.jsPDF = J0; }
    return {n: (v.constat.rows || []).length, L: rec.filter(r => r.pg === 1 && Math.abs(r.x - 70.8) < 0.01 && noms.indexOf(r.t) >= 0),
      autres: rec.filter(r => r.pg === 1 && /^Autres :/.test(r.t)).map(r => r.t)};
  }, EU.concat(EP));
  const e = await constatVu('74', objs, tr, '', false, false, {fin, complet: true}), F = e.fin || {}, L = F.L || [], att = EU.concat(EP);
  const ys = L.slice().sort((a, b) => a.y - b.y), mal = L.filter(r => Math.abs(r.x - 70.8) > 0.01 || !(r.y > 402 && r.y < 620.5) || r.sz < 6 || r.x + r.w > 172.5);
  const serre = ys.filter((r, i) => i && r.y - ys[i - 1].y < 0.9 * Math.max(r.sz, ys[i - 1].sz));
  R.ok(JSON.stringify(L.map(r => r.t).sort()) === JSON.stringify(att.slice().sort()) && !mal.length && !serre.length && !(F.autres || ['?']).length, '74 PDF du constat, '
    + (F.n || 0) + ' lignes : dix libellés sous le seul nom de l\'appareil, une ligne chacun, dans leur case, en 6 pt au moins, sans chevauchement, aucun « Autres : » '
    + '(obtenu ' + L.length + ' libellés, ' + (ys.length ? ys[0].sz + ' pt' : '-') + ((F.autres || []).length ? ', « Autres : » : ' + JSON.stringify(F.autres.slice(0, 3)) : '')
    + (mal.length ? ', hors case : ' + JSON.stringify(mal.slice(0, 2)) : '') + (serre.length ? ', serrés : ' + JSON.stringify(serre.slice(0, 2)) : '')
    + (L.length !== att.length ? ', ' + JSON.stringify(L.map(r => r.t)) : '') + ')');
}
/* 75 et 76 (relecture de m132 ; consigne du 13 nov. 2026 : une anomalie à arbitrer n'est jamais comptée conforme) : chaudière et attente
   reliées à la boîte EU, anomalie saisie dans le croquis sur la chaudière, laissée « à arbitrer » ; au constat, jamais repris du croquis
   (sans croqAuto : le suivi ne crée rien), une ligne « Chaudière et attente » ×2, EU_D, saisie à la main. L'attente prend cette
   ligne (vcApparier), la chaudière n'en a pas : vcArbitrage se replie sur la ressemblance d'avant m132. Attendu : la ligne saisie marquée
   à arbitrer, ni « oui » ni « non » ; au PDF du constat, la seule croix de sa rangée est celle du raccordement, aucune sous « Oui » ni sous
   « Non » ; un constat signé avant m132 pendant cet arbitrage (la ligne saisie dans c.fige.arbitrer, simulé) ne se dit pas changé depuis.
   m163 : formulaire complet rangé, le défaut étant le délesté */
async function autresAvantReprise(){
  const O = {ch: ['ch', 'chaudiere', -3, 0], at: ['at', 'attente', 3, 0]}, B = ['B', 'boite', 0, -4, {res: 'EU'}];
  const anomManu = [{id: 'M1', objId: 'ch', reseau: 'EU', obs: 'Purge fictive à contrôler', preco: '', nc: true, st: 'arbitrer'}];
  const prep = "c.rows = c.rows.filter(r => r.std); c.rows.forEach(r => { r.nb = ''; r.raccord = ''; r.methodes = []; }); delete c.croqAuto;"
    + " c.rows.push({id: 'au1', groupe: 'EU', label: 'Chaudière et attente', std: false, nb: '2', raccord: 'EU_D', conforme: '', methodes: []});";
  const fin = p => p.evaluate(async () => {
    const T = window.__VT, v = T.S.visites[0], res = T.VC_RESUMES.get(v.id), L = T.S.anoms.filter(a => a.visiteId === v.id);
    const arb = ((res && res.rows) || []).filter(s => s.arbitrer).map(s => s.id).join(' ; ') || 'aucune';
    const x = T.constatEval(v, L).rows.find(q => q.r.id === 'au1');
    /* PDF du constat : croix de la rangée « Chaudière et attente », libellé sans « Autres : » depuis m147 (texte, position et page relevés aux
       appels de la bibliothèque ; le libellé à x 70,8 de la page 1) */
    const J0 = window.jspdf.jsPDF, rec = [];
    const W = function(){ const d = new J0(...arguments), ot = d.text;
      d.text = function(t, x, y){ let pg = 0; try { pg = d.internal.getCurrentPageInfo().pageNumber; } catch (e){}
        rec.push({t: [].concat(t).join(' '), x, y, pg}); return ot.apply(d, arguments); };
      return d; };
    W.API = J0.API; window.jspdf.jsPDF = W;
    try { await T.constatPdfBlob(v); } finally { window.jspdf.jsPDF = J0; }
    const r0 = rec.find(r => r.pg === 1 && Math.abs(r.x - 70.8) < 0.01 && r.t === 'Chaudière et attente'), hd = t => r0 ? rec.filter(r => r.pg === r0.pg && r.t === t && r.y < r0.y).pop() : null;
    const oui = hd('Oui'), non = hd('Non'), croix = r0 ? rec.filter(r => r.pg === r0.pg && r.t === 'X' && Math.abs(r.y - r0.y) < 4) : [];
    const pdf = !r0 || !oui || !non ? 'rangée ou en-têtes absents' : croix.map(r => Math.abs(r.x - oui.x) < 3 ? 'Oui' : Math.abs(r.x - non.x) < 3 ? 'Non' : 'raccordement').join(', ') || 'aucune';
    /* constat signé avant m132 pendant cet arbitrage, simulé : c.fige.arbitrer tel que l'écrivait 9ad0840, la ligne saisie */
    const c = v.constat, E0 = T.constatEval(v, L), conf = {}; E0.rows.forEach(q => { conf[q.r.id] = q.conf; });
    c.signeLe = '2026-11-15T10:00:00.000Z';
    c.fige = {conclusion: E0.conclusion, conf, precos: E0.precos, meth: E0.meth, observations: E0.obsText, reserves: E0.reservesText, soussigne: E0.soussigne,
      visite: {}, arbitrer: {n: 1, lignes: ['au1']}};
    const why = T.constatEval(v, L).changeWhy || [];
    delete c.signeLe; delete c.fige;
    return {arb, ligne: x ? JSON.stringify(x.conf) + (x.arbitrer ? ' à arbitrer' : '') : 'absente', pdf, change: why.indexOf('anomalies à arbitrer') >= 0};
  });
  for (const [n, ordre] of [['75', ['ch', 'at']], ['76', ['at', 'ch']]]){
    const e = await constatVu(n, ordre.map(k => O[k]).concat([B]), [['Bc', 'ch', 'B'], ['Ba', 'at', 'B']], prep, false, false, {fin, anomManu, complet: true}), F = e.fin || {};
    const dit = n + ' chaudière et attente dessinées ' + (n === '75' ? 'dans cet ordre' : 'dans l\'ordre inverse') + ', chaudière à arbitrer, constat jamais repris';
    R.ok(F.arb === 'autre:Chaudière (purge, condensat)' && e.autres === 'Chaudière et attente ×2' && F.ligne === '"" à arbitrer', dit + ' : la ligne saisie « Chaudière et '
      + 'attente » ×2 est marquée à arbitrer, ni « oui » ni « non », aucune ligne créée (obtenu ' + JSON.stringify([F.arb, e.autres, F.ligne]) + ')');
    R.ok(F.pdf === 'raccordement', dit + ' : PDF du constat, rangée de la ligne saisie sans croix sous « Oui » ni sous « Non » (croix : ' + F.pdf + ')');
    R.ok(F.change === false, dit + ' : constat signé avant m132 pendant cet arbitrage : pas de « Le dossier a changé depuis la signature (anomalies à arbitrer) » '
      + '(obtenu ' + JSON.stringify(F.change) + ')');
  }
}

/* 77 à 82 (m133 ; M2 de la relecture de m132, M3 de celle de m133) : « Bidet » et « Bidet suspendu » reliés à la boîte EU, anomalie
   saisie dans le croquis sur le bidet suspendu, retenue (non conforme). Reportée dans le dossier, elle est rangée sur la ligne
   « Bidet suspendu » que vcApparier lie à sa ligne du croquis (a.installation), notée dans croquis.auto.installation (ce n'est pas une
   retouche, rien n'est « à reporter »). m163 : formulaire complet rangé, le défaut étant le délesté */
const BIDETS = [['b1', 'autre_eu', -3, 0, {nom: 'Bidet'}], ['b2', 'autre_eu', 3, 0, {nom: 'Bidet suspendu'}], ['B', 'boite', 0, -4, {res: 'EU'}]];
const BIDETS_TR = [['T1', 'b1', 'B'], ['T2', 'b2', 'B']];
const BIDETS_ANOM = [{id: 'M1', objId: 'b2', reseau: 'EU', obs: 'Bidet suspendu : fuite au raccord', preco: 'Réparation du raccord', nc: true, st: 'retenue'}];
const SANS_LIGNE = 'Bidet suspendu : une anomalie du croquis de terrain n\'est rangée sur aucune ligne du constat ; « Reprendre du croquis » crée la ligne et l\'y range.';
/* état relevé : ligne de l'anomalie et sa valeur notée, ligne « Bidet suspendu » du constat, conformité des deux lignes et leurs
   croix au PDF du constat (rangées lues sous leur seul libellé depuis m147, à x 70,8 de la page 1), anomalies « à reporter » ; garde :
   constat signé, l'anomalie remise sans ligne n'est pas rangée */
const finBidets = p => p.evaluate(async () => {
  const T = window.__VT, v = T.S.visites[0], c = v.constat || {rows: []}, L = T.S.anoms.filter(a => a.visiteId === v.id), a = L[0], E = T.constatEval(v, L);
  const lig = lab => (c.rows || []).find(r => !r.std && r.label === lab) || null, bs = lig('Bidet suspendu');
  const conf = lab => { const x = E.rows.find(q => !q.r.std && q.r.label === lab); return x ? JSON.stringify(x.conf) + ' anomalies ' + x.anoms.length : 'absente'; };
  const J0 = window.jspdf.jsPDF, rec = [];
  const W = function(){ const d = new J0(...arguments), ot = d.text;
    d.text = function(t, x, y){ let pg = 0; try { pg = d.internal.getCurrentPageInfo().pageNumber; } catch (e){}
      rec.push({t: [].concat(t).join(' '), x, y, pg}); return ot.apply(d, arguments); };
    return d; };
  W.API = J0.API; window.jspdf.jsPDF = W;
  try { await T.constatPdfBlob(v); } finally { window.jspdf.jsPDF = J0; }
  const croix = t => { const r0 = rec.find(r => r.pg === 1 && Math.abs(r.x - 70.8) < 0.01 && r.t === t), hd = h => r0 ? rec.filter(r => r.pg === r0.pg && r.t === h && r.y < r0.y).pop() : null,
    oui = hd('Oui'), non = hd('Non');
    if (!r0 || !oui || !non) return 'rangée ou en-têtes absents';
    return rec.filter(r => r.pg === r0.pg && r.t === 'X' && Math.abs(r.y - r0.y) < 4).map(r => Math.abs(r.x - oui.x) < 3 ? 'Oui' : Math.abs(r.x - non.x) < 3 ? 'Non' : 'raccordement').join(', ') || 'aucune'; };
  const res = T.VC_RESUMES.get(v.id), out = {n: L.length, inst: a ? a.installation : null, auto: a && a.croquis && a.croquis.auto ? a.croquis.auto.installation : null,
    ligne: bs ? bs.id : null, bs: conf('Bidet suspendu'), bi: conf('Bidet'), pdfBs: croix('Bidet suspendu'), pdfBi: croix('Bidet'), concl: E.auto,
    aReporter: res ? res.aReporter : null};
  /* garde : constat signé (simulé), anomalie remise sans ligne : la reprise ne la range pas */
  if (a && a.croquis && a.croquis.auto && res){
    const i0 = a.installation, au0 = a.croquis.auto.installation; a.installation = ''; a.croquis.auto.installation = ''; c.signeLe = '2026-11-15T10:00:00.000Z';
    let nS = null; try { nS = T.constatDepuisCroquis(v, res, false); } catch (e){ nS = 'exception ' + e.message; }
    out.signe = {n: nS, inst: a.installation};
    delete c.signeLe; a.installation = i0; a.croquis.auto.installation = au0;
  }
  return out;
});
async function autresAnomalie(){
  /* 77 : constat repris du croquis */
  let e = await constatVu('77', BIDETS, BIDETS_TR, '', false, false, {anomManu: BIDETS_ANOM, fin: finBidets, complet: true}), F = e.fin || {};
  const dit = 'Bidet et Bidet suspendu dessinés, anomalie retenue sur le bidet suspendu';
  R.ok(F.n === 1 && !!F.ligne && F.inst === F.ligne && F.auto === F.ligne && F.aReporter === 0 && !e.ecarts.some(x => /ne suit pas encore|n'est rangée sur aucune ligne/.test(x)),
    '77 ' + dit + ', constat repris du croquis : l\'anomalie est rangée sur la ligne « Bidet suspendu », valeur notée (ni retouche ni « à reporter ») (obtenu '
    + JSON.stringify({n: F.n, inst: F.inst, auto: F.auto, ligne: F.ligne, aReporter: F.aReporter, ecarts: e.ecarts}) + ')');
  R.ok(F.bs === '"non" anomalies 1' && F.bi === '"oui" anomalies 0' && F.concl === 'non_conformes', '77 ' + dit + ' : ligne « Bidet suspendu » non conforme, avec l\'anomalie ; '
    + 'ligne « Bidet » conforme (obtenu ' + JSON.stringify({bs: F.bs, bi: F.bi, concl: F.concl}) + ')');
  const cx = t => String(t || '').split(', ');
  R.ok(cx(F.pdfBs).indexOf('Non') >= 0 && cx(F.pdfBs).indexOf('Oui') < 0 && cx(F.pdfBi).indexOf('Oui') >= 0 && cx(F.pdfBi).indexOf('Non') < 0, '77 ' + dit + ' : PDF du constat, '
    + 'croix sous « Non » pour « Bidet suspendu », sous « Oui » pour « Bidet », libellés sans « Autres : » (croix : ' + JSON.stringify({bs: F.pdfBs, bi: F.pdfBi}) + ')');
  R.ok(!!F.signe && F.signe.n === 0 && F.signe.inst === '', '77 garde : constat signé, l\'anomalie remise sans ligne n\'est pas rangée (obtenu ' + JSON.stringify(F.signe) + ')');

  /* 78 : croquis rouvert puis refermé : rien ne change */
  e = await constatVu('78', BIDETS, BIDETS_TR, '', true, false, {anomManu: BIDETS_ANOM, fin: finBidets, complet: true}); F = e.fin || {};
  R.ok(!!F.ligne && F.inst === F.ligne && F.auto === F.ligne && F.aReporter === 0 && e.apres && e.apres.inst === e.avant.inst && F.bs === '"non" anomalies 1' && F.bi === '"oui" anomalies 0'
    && !e.apres.ecarts.some(x => /ne suit pas encore|n'est rangée sur aucune ligne/.test(x)), '78 ' + dit + ', croquis rouvert puis refermé : l\'anomalie reste sur sa ligne, rien « à reporter » '
    + '(obtenu ' + JSON.stringify({inst: F.inst, auto: F.auto, ligne: F.ligne, aReporter: F.aReporter, bs: F.bs, bi: F.bi, ecarts: e.apres && e.apres.ecarts}) + ')');

  /* 79 et 80 : constat sans ces lignes, jamais repris du croquis : rappel ; « Reprendre du croquis » crée les lignes et y range l'anomalie */
  const prep = "c.rows = c.rows.filter(r => r.std); c.rows.forEach(r => { r.nb = ''; r.raccord = ''; r.methodes = []; }); delete c.croqAuto;"
    + " a.installation = ''; a.croquis = Object.assign({}, a.croquis, {auto: Object.assign({}, a.croquis.auto, {installation: ''})});";
  e = await constatVu('79', BIDETS, BIDETS_TR, prep, false, false, {anomManu: BIDETS_ANOM, fin: finBidets, reprise: true, complet: true}); F = e.fin || {};
  const av = e.avant || {}, ap = e.apres || {};
  R.ok(av.inst === '' && (av.ecarts || []).indexOf(SANS_LIGNE) >= 0 && !(av.ecarts || []).some(x => /^Bidet : une anomalie/.test(x)), '79 ' + dit + ', constat jamais repris, '
    + 'sans ligne « Autres » : rappel « ' + SANS_LIGNE + ' », aucun pour le bidet (obtenu ' + JSON.stringify({inst: av.inst, ecarts: av.ecarts}) + ')');
  R.ok(!!F.ligne && F.inst === F.ligne && F.auto === F.ligne && F.bs === '"non" anomalies 1' && F.bi === '"oui" anomalies 0' && (ap.ecarts || []).indexOf(SANS_LIGNE) < 0,
    '80 puis « Reprendre du croquis » : lignes créées, l\'anomalie rangée sur « Bidet suspendu », non conforme ; « Bidet » conforme ; plus de rappel (obtenu '
    + JSON.stringify({inst: F.inst, auto: F.auto, ligne: F.ligne, bs: F.bs, bi: F.bi, ecarts: ap.ecarts}) + ')');

  /* 81 et 82 (relecture de m133, M3) : le même constat, mais l'anomalie mise sur « Aucune » par le technicien (la valeur notée reste
     vide) : la reprise ne la range pas, aucun rappel ne le promet */
  const prepAucune = prep.replace("a.installation = '';", "a.installation = 'aucune';");
  e = await constatVu('81', BIDETS, BIDETS_TR, prepAucune, false, false, {anomManu: BIDETS_ANOM, fin: finBidets, reprise: true, complet: true}); F = e.fin || {};
  const av81 = e.avant || {}, ap81 = e.apres || {}, rappel = x => (x.ecarts || []).some(t => /sur aucune ligne du constat/.test(t));
  R.ok(prepAucune !== prep && av81.inst === 'aucune' && !rappel(av81), '81 ' + dit + ', constat jamais repris, l\'anomalie mise sur « Aucune » par le technicien : '
    + 'aucun rappel « … n\'est rangée sur aucune ligne du constat ; « Reprendre du croquis » … l\'y range » (obtenu ' + JSON.stringify({inst: av81.inst, ecarts: av81.ecarts}) + ')');
  R.ok(!!F.ligne && F.inst === 'aucune' && F.auto === '' && !rappel(ap81), '82 puis « Reprendre du croquis » : lignes créées, l\'anomalie reste sur « Aucune », '
    + 'le choix du technicien (obtenu ' + JSON.stringify({inst: F.inst, auto: F.auto, ligne: F.ligne, ecarts: ap81.ecarts}) + ')');
}

/* m137 (réponse du 16 nov. 2026 à E2, décision D1) : « Lavabo » retiré des puces de la feuille « Autre installation EU », croquis désactivé
   compris ; une ligne déjà saisie reste, et le libellé peut toujours être tapé à la main. Un lavabo est dessiné et relié à une boîte EU ;
   le croquis est désactivé dans les Réglages (case « Utiliser le croquis de terrain »), puis activé de nouveau. */
const SUGG_EU = ['Chaudière (purge, condensat)', 'Regard EU', 'Attente', 'Douche', 'Lave-vaisselle', 'Ballon d\'eau chaude', 'Fontaine'];
const SUGG_EP = ['Regard EP', 'Descente EP', 'Puisard', 'Drain', 'Caniveau-grille', 'Siphon de cour', 'Trop-plein'];
async function suggestionsAutres(){
  const A = await C.ouvrir(), p = A.p, MOD = '#modal-root .modal';
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const v0 = await C.vue(p), els = [C.P('la', 'lavabo', v0.cx, v0.cy), C.P('B', 'boite', v0.cx, v0.cy - 4, {res: 'EU'})], I = C.index(els);
    els.push(C.L('Bl', 'tr', ['la', 'B'], I));
    await C.injecter(p, {el: els});
    await p.evaluate(() => { const S = window.__vcEd.etat; S.doc.rev = (S.doc.rev || 0) + 1; window.__vcEd.enregistrer(); }); await C.pause(p, 500);
    await C.fermerCroquis(p); await C.pause(p, 600);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; T.constatDepuisCroquis(v, await T.vcResume(v), false); await T.flushSaves(); });
    /* case « Utiliser le croquis de terrain » des Réglages cochée (oui) ou décochée, puis le constat du dossier ; croquis activé : bloc et résumé prêts */
    const croquisActif = async oui => {
      await p.evaluate(() => { location.hash = '#/reglages'; }); await p.waitForSelector('input[data-act="vc-actif"]');
      if (await p.$eval('input[data-act="vc-actif"]', x => x.checked) !== oui) await p.click('input[data-act="vc-actif"]');
      await p.waitForFunction(o => !!window.__VT.S.croq.actif === o, oui); await C.pause(p, 300);
      await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
      await p.waitForSelector('[data-act="c-addrow"][data-g="EU"]');
      if (oui){ await p.waitForSelector('.croq-fill'); await p.waitForFunction(() => window.__VT.VC_RESUMES.has(window.__VT.S.visites[0].id)); }
      await C.pause(p, oui ? 900 : 600);
    };
    await croquisActif(false);
    /* feuille d'une ligne « Autres » : titre, puces, champ de saisie, état du croquis ; refermée par « Annuler », sauf si garder */
    const feuille = async (g, garder) => {
      await p.click('[data-act="c-addrow"][data-g="' + g + '"]'); await p.waitForSelector(MOD + ' .m-title');
      const f = await p.evaluate(M => { const m = document.querySelector(M);
        return {titre: m.querySelector('.m-title').textContent, puces: [...m.querySelectorAll('[data-m="sg"]')].map(b => b.textContent.trim()), saisie: !!m.querySelector('#m-lab'),
          bloc: !!document.querySelector('.croq-fill'), actif: !!window.__VT.S.croq.actif}; }, MOD);
      if (!garder){ await p.click(MOD + ' .m-foot [data-mi="0"]'); await p.waitForSelector(MOD, {state: 'detached'}); await C.pause(p, 300); }
      return f;
    };
    /* lignes « Autres » du constat (réseau, libellé, nombre) et celles que l'écran affiche */
    const lignes = () => p.evaluate(() => { const v = window.__VT.S.visites[0];
      return {autres: (v.constat.rows || []).filter(x => !x.std).map(x => x.groupe + ' ' + x.label + ' ×' + x.nb),
        ecran: [...document.querySelectorAll('[data-act="c-delrow"]')].map(b => b.getAttribute('aria-label'))}; });
    const vu = f => f.titre + ' : ' + JSON.stringify(f.puces) + (f.actif ? ', croquis activé' : ', croquis désactivé') + (f.bloc ? ', bloc du croquis affiché' : ', sans bloc du croquis');
    let f = await feuille('EU');
    R.ok(!f.actif && !f.bloc && f.titre === 'Autre installation EU' && f.puces.indexOf('Lavabo') < 0 && JSON.stringify(f.puces) === JSON.stringify(SUGG_EU),
      '83 croquis désactivé : la feuille « Autre installation EU » ne propose pas « Lavabo » ; les sept autres puces, dans l\'ordre (' + vu(f) + ')');
    const fp = await feuille('EP');
    R.ok(f.puces.indexOf('Douche') >= 0 && f.saisie && fp.titre === 'Autre installation EP' && JSON.stringify(fp.puces) === JSON.stringify(SUGG_EP),
      '84 témoins, croquis désactivé : « Douche » proposée, avec le champ « Ou saisissez le libellé » ; feuille EP inchangée (' + vu(fp) + ')');
    /* « Lavabo » tapé à la main, puis « Ajouter » */
    await feuille('EU', true); await p.fill(MOD + ' #m-lab', 'Lavabo'); await p.click(MOD + ' .m-foot .btn.primary');
    await p.waitForSelector(MOD, {state: 'detached'}); await C.pause(p, 600);
    const l1 = await lignes();
    R.ok(JSON.stringify(l1.autres) === JSON.stringify(['EU Lavabo ×1']) && l1.ecran.indexOf('Supprimer la ligne Lavabo') >= 0,
      '85 témoin, croquis désactivé : « Lavabo » tapé à la main ajoute la ligne « Lavabo » ×1 aux autres installations EU, affichée au constat (' + JSON.stringify(l1) + ')');
    /* croquis activé de nouveau dans les Réglages */
    await croquisActif(true);
    f = await feuille('EU');
    R.ok(f.actif && f.bloc && f.titre === 'Autre installation EU' && f.puces.indexOf('Lavabo') < 0 && JSON.stringify(f.puces) === JSON.stringify(SUGG_EU),
      '86 croquis activé, un lavabo dessiné : la feuille « Autre installation EU » ne propose pas « Lavabo » ; les sept autres puces, dans l\'ordre (' + vu(f) + ')');
    const l2 = await lignes();
    R.ok(f.puces.indexOf('Douche') >= 0 && JSON.stringify(l2.autres) === JSON.stringify(['EU Lavabo ×1']) && l2.ecran.indexOf('Supprimer la ligne Lavabo') >= 0,
      '87 témoins, croquis activé : « Douche » proposée ; la ligne « Lavabo » saisie à la main reste (' + JSON.stringify(l2) + ')');
  } finally { R.ok(!A.erreurs.length, '83 à 87 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* 88 à 94 (m143 ; décision D9 de `.claude/conception-v172.md`, réponse rangement-autres-par-texte du 16 nov. 2026, choix b) : une
   chaudière reliée à un puisard et deux points « Drain » reliés à la boîte EU ; anomalies du croquis retenues (« Chaudière : rejet dans
   un puisard », « Drain : rejet au réseau EU »). Elles vont sur la ligne du constat que vcApparier lie à la ligne « Autres » de leur objet
   (« Chaudière (purge, condensat) », « Drain »), comme celles d'un autre appareil depuis m133, et non plus d'après leur texte */
const CHD = [['ch', 'chaudiere', -3, 0], ['pu', 'puisard', -3, -5], ['d1', 'drain', 3, 0], ['d2', 'drain', 6, 0], ['B', 'boite', 4.5, -5, {res: 'EU'}]];
const CHD_TR = [['Tc', 'ch', 'pu'], ['T1', 'd1', 'B'], ['T2', 'd2', 'B']], CHD_L = 'Chaudière (purge, condensat)', FIOUL = 'Chaudière fioul';
const CHD_DRAIN = 'Drain : 2 anomalies du croquis de terrain ne sont rangées sur aucune ligne du constat ; « Reprendre du croquis » crée la ligne et les y range.';
/* ligne tapée par le technicien (libellé, nombre), ajoutée par prep */
const tapee = (lab, nb) => "c.rows.push({id: 'au9', groupe: 'EU', label: '" + lab + "', std: false, nb: '" + nb + "', raccord: 'EU_D', conforme: '', methodes: []});";
/* anomalie du croquis d'après sa clé, dans prep */
const ANOM_CROQ = "const croq = k => T.S.anoms.find(x => x.visiteId === v.id && x.croquis && x.croquis.cle === k);";
/* état relevé : pour chaque anomalie (clé du croquis, ou « dossier »), son installation, sa valeur notée et les lignes où l'application la
   range (anomRows) ; conformité et nombre d'anomalies des lignes « Autres » actives, leurs identifiants ; anomalies « à reporter ». signe :
   garde, constat signé (simulé), l'anomalie de la chaudière remise sans ligne : ni la reprise ni le suivi ne la rangent */
const finChd = (p, signe) => p.evaluate(async signe => {
  const T = window.__VT, v = T.S.visites[0], c = v.constat || {rows: []}, L = T.S.anoms.filter(a => a.visiteId === v.id), E = T.constatEval(v, L), res = T.VC_RESUMES.get(v.id);
  const out = {anom: {}, lignes: {}, ids: {}, aReporter: res ? res.aReporter : null};
  L.forEach(a => { out.anom[a.croquis && a.croquis.cle || 'dossier'] = {inst: a.installation, auto: a.croquis && a.croquis.auto ? a.croquis.auto.installation : null,
    ligne: T.anomRows(c, a).map(r => r.label).join(' + ') || 'aucune'}; });
  E.rows.filter(q => !q.r.std && String(q.r.nb || '').trim()).forEach(q => { out.lignes[q.r.label] = JSON.stringify(q.conf) + ' ' + q.anoms.length; });
  (c.rows || []).filter(r => !r.std).forEach(r => { out.ids[r.label] = r.id; });
  const a = L.find(x => x.croquis && x.croquis.cle === 'eu-inf:ch');
  if (signe && a && a.croquis.auto && res){
    const i0 = a.installation, au0 = a.croquis.auto.installation;
    a.installation = ''; a.croquis.auto.installation = ''; c.signeLe = '2026-11-15T10:00:00.000Z';
    let n1 = null, n2 = null; try { n1 = T.constatDepuisCroquis(v, res, false); n2 = T.constatDepuisCroquis(v, res, true); } catch (e){ n1 = 'exception ' + e.message; }
    out.signe = {n1, n2, inst: a.installation, auto: a.croquis.auto.installation};
    delete c.signeLe; a.installation = i0; a.croquis.auto.installation = au0;
  }
  return out;
}, !!signe);
/* croix de la rangée lab au PDF du constat (94), relevées comme dans finBidets : texte, position et page des appels de la bibliothèque ;
   la rangée : son libellé, sans « Autres : » depuis m147, à x 70,8 de la page 1 */
const croixPdf = (p, lab) => p.evaluate(async lab => {
  const T = window.__VT, v = T.S.visites[0], J0 = window.jspdf.jsPDF, rec = [];
  const W = function(){ const d = new J0(...arguments), ot = d.text;
    d.text = function(t, x, y){ let pg = 0; try { pg = d.internal.getCurrentPageInfo().pageNumber; } catch (e){}
      rec.push({t: [].concat(t).join(' '), x, y, pg}); return ot.apply(d, arguments); };
    return d; };
  W.API = J0.API; window.jspdf.jsPDF = W;
  try { await T.constatPdfBlob(v); } finally { window.jspdf.jsPDF = J0; }
  const r0 = rec.find(r => r.pg === 1 && Math.abs(r.x - 70.8) < 0.01 && r.t === lab), hd = h => r0 ? rec.filter(r => r.pg === r0.pg && r.t === h && r.y < r0.y).pop() : null;
  const oui = hd('Oui'), non = hd('Non');
  if (!r0 || !oui || !non) return 'rangée ou en-têtes absents';
  return rec.filter(r => r.pg === r0.pg && r.t === 'X' && Math.abs(r.y - r0.y) < 4).map(r => Math.abs(r.x - oui.x) < 3 ? 'Oui' : Math.abs(r.x - non.x) < 3 ? 'Non'
    : 'raccordement').join(', ') || 'aucune';
}, lab);
async function autresParObjet(){
  const js = x => JSON.stringify(x), dit = 'chaudière reliée à un puisard, deux points « Drain » reliés à la boîte EU';
  /* 88 et 89 : constat repris du croquis, puis une ligne « Chaudière fioul » ×1 tapée par le technicien ; 89 : croquis rouvert et refermé */
  let e = await constatVu('88', CHD, CHD_TR, tapee(FIOUL, '1'), true, false, {fin: p => finChd(p, true)}), F = e.fin || {};
  const A = F.anom || {}, ch = A['eu-inf:ch'] || {}, d1 = A['ep-eu:d1'] || {}, d2 = A['ep-eu:d2'] || {}, idCh = (F.ids || {})[CHD_L], idDr = (F.ids || {}).Drain;
  R.ok(!!idCh && ch.inst === idCh && ch.auto === idCh && ch.ligne === CHD_L && (F.lignes || {})[CHD_L] === '"non" 1' && (F.lignes || {})[FIOUL] === '"oui" 0',
    '88 ' + dit + ', constat repris, « ' + FIOUL + ' » tapée : l\'anomalie de la chaudière est rangée sur « ' + CHD_L + ' », la ligne liée à sa chaudière '
    + '(installation et valeur notée ; v1.7.1 : installation vide, rangée par le texte), aucune sur « ' + FIOUL + ' » (obtenu ' + js({ch, idCh, lignes: F.lignes}) + ')');
  R.ok(!!idDr && d1.inst === idDr && d2.inst === idDr && d1.auto === idDr && d2.auto === idDr && d1.ligne === 'Drain' && d2.ligne === 'Drain' && (F.lignes || {}).Drain === '"non" 2',
    '88 ' + dit + ' : les anomalies des deux drains, comptés sur la ligne « Drain », sont rangées sur elle (installation et valeur notée ; v1.7.1 : vides) (obtenu '
    + js({d1, d2, idDr, drain: (F.lignes || {}).Drain}) + ')');
  R.ok(F.aReporter === 0 && !!e.apres && !e.apres.ecarts.some(x => /ne suit pas encore|n'est rangée sur aucune ligne/.test(x)), '89 ' + dit + ', croquis rouvert puis refermé : '
    + 'rien « à reporter », aucun rappel (obtenu ' + js({aReporter: F.aReporter, ecarts: e.apres && e.apres.ecarts}) + ')');
  R.ok(!!F.signe && F.signe.n1 === 0 && F.signe.n2 === 0 && F.signe.inst === '' && F.signe.auto === '', '89 garde : constat signé, l\'anomalie de la chaudière remise sans ligne '
    + 'n\'est rangée ni par la reprise ni par le suivi (obtenu ' + js(F.signe) + ')');

  /* 90 : la même, sa localisation nomme la chaudière fioul : le texte ressemble aux deux lignes ; elle va sur celle de sa chaudière */
  e = await constatVu('90', CHD, CHD_TR, tapee(FIOUL, '1') + ANOM_CROQ + " croq('eu-inf:ch').localisation = 'Chaufferie, chaudière fioul';", false, false, {fin: p => finChd(p)});
  F = e.fin || {}; const ch90 = (F.anom || {})['eu-inf:ch'] || {}, id90 = (F.ids || {})[CHD_L];
  R.ok(!!id90 && ch90.inst === id90 && ch90.ligne === CHD_L && (F.lignes || {})[CHD_L] === '"non" 1' && (F.lignes || {})[FIOUL] === '"oui" 0', '90 ' + dit + ', « ' + FIOUL
    + ' » tapée, localisation « Chaufferie, chaudière fioul » : l\'anomalie de la chaudière va sur « ' + CHD_L + ' » (v1.7.1 : sur aucune ligne, son texte ressemble aux '
    + 'deux) (obtenu ' + js({ch: ch90, id: id90, lignes: F.lignes}) + ')');

  /* 91 et 92 : constat jamais repris du croquis (jamaisRepris), une ligne « Chaudière fioul » ×1 tapée, et une anomalie saisie au dossier
     « Chaudière fioul : … », sans croquis ; lus au suivi (premier affichage du constat, finAvant), puis après « Reprendre du croquis » */
  const jamaisRepris = "c.rows = c.rows.filter(r => r.std); c.rows.forEach(r => { r.nb = ''; r.raccord = ''; r.methodes = []; }); delete c.croqAuto;" + tapee(FIOUL, '1')
    + " T.S.anoms.filter(x => x.visiteId === v.id && x.croquis).forEach(x => { x.installation = ''; x.croquis = Object.assign({}, x.croquis, {auto: Object.assign({}, x.croquis.auto, {installation: ''})}); });";
  const prep91 = jamaisRepris + " T.S.anoms.push({id: 'a-fioul', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: 'Chaudière fioul : fuite au raccord (anomalie fictive)', preconisation: '',"
    + " localisation: '', installation: '', categorie: 'autre', photos: [], photoNonRequise: true, createdAt: '2026-11-08T08:00:00.000Z', updatedAt: '2026-11-08T08:00:00.000Z'});";
  e = await constatVu('91', CHD, CHD_TR, prep91, false, false, {finAvant: p => finChd(p), fin: p => finChd(p), reprise: true}); F = e.fin || {};
  const av = e.avant || {}, ap = e.apres || {}, Fa = av.fin || {}, cha = (Fa.anom || {})['eu-inf:ch'] || {}, dosa = (Fa.anom || {}).dossier || {}, idFa = (Fa.ids || {})[FIOUL];
  /* au suivi seul (constatDepuisCroquis sans croqAuto, puis vcRangerAutres) : la seule preuve de ce chemin quand une ligne est tapée */
  R.ok(!!idFa && cha.inst === idFa && cha.auto === idFa && cha.ligne === FIOUL && dosa.inst === '' && dosa.ligne === FIOUL && (Fa.lignes || {})[FIOUL] === '"non" 2'
    && !(av.ecarts || []).some(x => /^Chaudière.*sur aucune ligne/.test(x)), '91 ' + dit + ', constat jamais repris, « ' + FIOUL + ' » tapée : au suivi, avant toute reprise, '
    + 'l\'anomalie de la chaudière est rangée sur « ' + FIOUL + ' », la ligne liée à sa chaudière (installation et valeur notée ; v1.7.1 : sur aucune ligne, son texte ne '
    + 'nomme pas le fioul), aucun rappel ; l\'anomalie saisie au dossier « ' + FIOUL + ' : … » y est rangée par son texte, sans installation écrite (obtenu '
    + js({ch: cha, dossier: dosa, id: idFa, lignes: Fa.lignes, ecarts: av.ecarts}) + ')');
  const ch92 = (F.anom || {})['eu-inf:ch'] || {}, dos = (F.anom || {}).dossier || {}, idF = (F.ids || {})[FIOUL];
  R.ok(!!idF && idF === idFa && ch92.inst === idF && ch92.auto === idF && ch92.ligne === FIOUL && dos.inst === '' && dos.ligne === FIOUL && (F.lignes || {})[FIOUL] === '"non" 2'
    && !(CHD_L in (F.ids || {})), '91 ' + dit + ', puis « Reprendre du croquis » : l\'anomalie de la chaudière reste sur « ' + FIOUL + ' », aucune ligne « ' + CHD_L
    + ' » créée ; l\'anomalie saisie au dossier y reste rangée par son texte (obtenu ' + js({ch: ch92, dossier: dos, id: idF, lignes: F.lignes, ids: F.ids}) + ')');
  R.ok((av.ecarts || []).indexOf(CHD_DRAIN) >= 0 && (ap.ecarts || []).indexOf(CHD_DRAIN) < 0 && ((F.anom || {})['ep-eu:d1'] || {}).ligne === 'Drain'
    && ((F.anom || {})['ep-eu:d2'] || {}).ligne === 'Drain', '92 ' + dit + ', constat jamais repris, sans ligne « Drain » : rappel « ' + CHD_DRAIN + ' » ; puis « Reprendre '
    + 'du croquis » : ligne créée, les deux anomalies y sont rangées, plus de rappel (obtenu ' + js({avant: av.ecarts, apres: ap.ecarts, d1: (F.anom || {})['ep-eu:d1'],
    d2: (F.anom || {})['ep-eu:d2']}) + ')');

  /* 93 (garde) : constat repris, « Chaudière fioul » tapée ; le technicien a mis l'anomalie de la chaudière sur « Chaudière fioul », celle d'un
     drain sur « Aucune » : ni le suivi ni la reprise n'y touchent */
  const prep93 = tapee(FIOUL, '1') + ANOM_CROQ + " croq('eu-inf:ch').installation = 'au9'; croq('ep-eu:d1').installation = 'aucune';";
  e = await constatVu('93', CHD, CHD_TR, prep93, false, false, {fin: p => finChd(p), reprise: true}); F = e.fin || {};
  const ch93 = (F.anom || {})['eu-inf:ch'] || {}, d93 = (F.anom || {})['ep-eu:d1'] || {};
  R.ok(ch93.inst === 'au9' && ch93.ligne === FIOUL && d93.inst === 'aucune' && d93.ligne === 'aucune', '93 garde : lignes choisies par le technicien (« ' + FIOUL + ' » pour '
    + 'la chaudière, « Aucune » pour un drain) gardées après le suivi et la reprise (obtenu ' + js({ch: ch93, d1: d93}) + ')');

  /* 94 (témoin du livrable) : comme 91, sans l'anomalie saisie au dossier, lu au suivi, sans reprise : l'anomalie de la chaudière, rangée sur
     « Chaudière fioul », rend cette ligne non conforme, au constat comme au PDF du constat (v1.7.1 : sur aucune ligne, la ligne conforme).
     m163 : formulaire complet rangé, le défaut étant le délesté */
  e = await constatVu('94', CHD, CHD_TR, jamaisRepris, false, false, {fin: async p => Object.assign(await finChd(p), {pdf: await croixPdf(p, FIOUL)}), complet: true});
  F = e.fin || {}; const ch94 = (F.anom || {})['eu-inf:ch'] || {}, id94 = (F.ids || {})[FIOUL], cx = String(F.pdf || '').split(', ');
  R.ok(!!id94 && ch94.inst === id94 && ch94.ligne === FIOUL && !(F.anom || {}).dossier && (F.lignes || {})[FIOUL] === '"non" 1' && cx.indexOf('Non') >= 0 && cx.indexOf('Oui') < 0,
    '94 témoin du livrable : ' + dit + ', constat jamais repris, « ' + FIOUL + ' » tapée seule, sans anomalie saisie au dossier : au suivi, l\'anomalie de la chaudière '
    + 'rend « ' + FIOUL + ' » non conforme, au constat et au PDF du constat, croix sous « Non » (v1.7.1 : « oui », croix sous « Oui ») (obtenu '
    + js({ch: ch94, id: id94, lignes: F.lignes, pdf: F.pdf}) + ')');
}

/* 95 à 102 (m147 ; D13 à D15, S1 d et S2 b) : tableau des installations du PDF du constat (page 1), relevé aux appels de la bibliothèque
   PDF : traits de 65 à 544 entre le haut (402) et le bas (620,5) du tableau ; dans chaque bande, le libellé (textes à x 70,8, lignes
   jointes) et sa hauteur ; taille des libellés (la plus grande : celle du tableau) ; textes « Autres : » de la page ; lignes du constat ;
   marque de la présentation notée à la signature (c.fige.mep : « sans gel », « sans marque » ou sa valeur). sansModule : croquis absent,
   le module du croquis retiré le temps de l'impression, comme s'il n'était pas chargé ; pret : l'état vu à l'impression (croquis activé
   dans les Réglages et module chargé, comme vcPret). m163 : formulaire complet rangé, le défaut étant le délesté (99, signé sans
   gel, s'imprime dans la présentation de la v1.7.1, quel que soit le choix de l'étude) */
const SIG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
const tablePdf = (p, sansModule) => p.evaluate(async sm => {
  const T = window.__VT, v = T.S.visites[0], J0 = window.jspdf.jsPDF, tx = [], ln = [], M = Object.getOwnPropertyDescriptor(window, 'VCroquis');
  const page = d => { try { return d.internal.getCurrentPageInfo().pageNumber; } catch (e){ return 0; } };
  const W = function(){ const d = new J0(...arguments), ot = d.text, ol = d.line;
    d.text = function(t, x, y){ tx.push({t: [].concat(t).join(' '), x, y, sz: d.getFontSize(), pg: page(d)}); return ot.apply(d, arguments); };
    d.line = function(x1, y1, x2, y2){ ln.push({x1, y1, x2, y2, pg: page(d)}); return ol.apply(d, arguments); };
    return d; };
  W.API = J0.API; window.jspdf.jsPDF = W;
  /* module retiré sans passer par le crochet de commun.js (son setter), puis remis tel quel */
  if (sm) Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true});
  const pret = !!(T.S.croq && T.S.croq.actif && window.VCroquis && window.VCroquis.editeur && window.VCroquis.reconcilier);
  try { await T.constatPdfBlob(v); } finally { window.jspdf.jsPDF = J0; if (sm){ if (M) Object.defineProperty(window, 'VCroquis', M); else delete window.VCroquis; } }
  const c = v.constat || {}, lab = tx.filter(r => r.pg === 1 && Math.abs(r.x - 70.8) < 0.01 && r.y > 402 && r.y < 620.5);
  const ys = ln.filter(l => l.pg === 1 && l.x1 === 65 && l.x2 === 544 && l.y1 === l.y2 && l.y1 > 401.99 && l.y1 < 620.51).map(l => l.y1).sort((a, b) => a - b);
  return {rangees: ys.slice(1).map((y, i) => ({t: lab.filter(r => r.y > ys[i] && r.y < y).map(r => r.t).join(' '), h: Math.round((y - ys[i]) * 1000) / 1000})),
    sz: lab.length ? Math.max(...lab.map(r => r.sz)) : null, autres: tx.filter(r => r.pg === 1 && /^Autres :/.test(r.t)).map(r => r.t),
    rows: (c.rows || []).map(r => ({id: r.id, groupe: r.groupe, label: r.label, std: !!r.std})), signe: !!c.signeLe,
    mep: !c.fige ? 'sans gel' : c.fige.mep == null ? 'sans marque' : c.fige.mep, pret};
}, !!sansModule);
/* tableau attendu d'après les lignes du constat. Présentation 2 (v1.7.2) : lignes types puis lignes ajoutées de chaque groupe, sous leur
   libellé, sans ligne vide ; hauteur du formulaire de chaque ligne type (Évier 18, Salle de bain et Cuisine 21,5, les autres 17,5), 17,5
   pour une ligne ajoutée, le tout mis à l'échelle des 218,5 pt. Présentation 1 (v1.7.1) : « Autres : » devant chaque ligne ajoutée,
   lignes vides au bas des groupes (EU : 1, ou 2 sous six lignes types ; EP : 1 ; la première porte « Autres : »), hauteurs du
   formulaire à 12 rangées, sinon égales. Texte : 8 pt au-delà de 14 rangées, sinon 9,5 */
const H_FORM = {evier: 18, sdb: 21.5, cuisine: 21.5};
function tableauAttendu(rows, mep){
  const grp = (g, min) => {
    const std = rows.filter(r => r.groupe === g && r.std), au = rows.filter(r => r.groupe === g && !r.std);
    const out = std.map(r => ({t: r.label, h: H_FORM[r.id] || 17.5})).concat(au.map(r => ({t: (mep === 1 ? 'Autres : ' : '') + r.label, h: 17.5})));
    for (let i = au.length; mep === 1 && i < min; i++) out.push({t: i === 0 ? 'Autres :' : '', h: 17.5});
    return out;
  };
  const L = grp('EU', rows.filter(r => r.groupe === 'EU' && r.std).length >= 6 ? 1 : 2).concat(grp('EP', 1)), n = L.length, s = L.reduce((a, x) => a + x.h, 0);
  const hs = mep === 1 ? (n === 12 ? [17.5, 17.5, 18, 21.5, 21.5, 17.5, 17.5, 17.5, 17.5, 17.5, 17.5, 17.5] : L.map(() => 218.5 / n)) : L.map(x => x.h * 218.5 / s);
  return {rangees: L.map((x, i) => ({t: x.t, h: hs[i]})), sz: n > 14 ? 8 : 9.5};
}
/* première différence entre le tableau lu et l'attendu (nombre de rangées, libellé, hauteur à 0,01 pt près, taille du texte), ou '' */
function ecartTableau(lu, mep){
  if (!lu || !lu.rangees) return 'tableau non lu';
  const att = tableauAttendu(lu.rows, mep);
  if (lu.rangees.length !== att.rangees.length) return lu.rangees.length + ' rangées au lieu de ' + att.rangees.length + ' : ' + JSON.stringify(lu.rangees.map(r => r.t + ' ' + r.h));
  for (let i = 0; i < att.rangees.length; i++){
    const a = att.rangees[i], l = lu.rangees[i];
    if (l.t !== a.t) return 'rangée ' + (i + 1) + ' « ' + l.t + ' » au lieu de « ' + a.t + ' »';
    if (Math.abs(l.h - a.h) > 0.01) return 'rangée ' + (i + 1) + ' (' + a.t + ') : ' + l.h + ' pt au lieu de ' + a.h.toFixed(3);
  }
  return lu.sz === att.sz ? '' : 'texte en ' + lu.sz + ' pt au lieu de ' + att.sz;
}
/* résumé d'un tableau lu, pour les messages */
const vuTableau = lu => !lu ? 'non lu' : lu.rangees.length + ' rangées (' + lu.rangees.map(r => (r.t || '(vide)') + ' ' + r.h).join(' | ') + '), ' + lu.sz + ' pt, marque '
  + JSON.stringify(lu.mep) + (lu.autres.length ? ', « Autres : » : ' + JSON.stringify(lu.autres) : '');
/* présentation 2 vérifiée : tableau attendu, aucune rangée vide, aucun « Autres : » sinon ceux d'une ligne tapée ainsi (permis) */
const sans2 = (lu, permis) => { const d = ecartTableau(lu, 2); if (d) return d; if (lu.rangees.some(r => !r.t)) return 'rangée vide';
  const au = lu.autres.filter(t => (permis || []).indexOf(t) < 0); return au.length ? '« Autres : » imprimé : ' + JSON.stringify(au) : ''; };
const WC_EV = [['w', 'wc', -3, 0], ['e', 'evier', 3, 0], ['B', 'boite', 0, -4, {res: 'EU'}]], WC_EV_TR = [['Tw', 'w', 'B'], ['Te', 'e', 'B']];
const WC_BI = [['w', 'wc', -3, 0], ['b', 'autre_eu', 3, 0, {nom: 'Bidet'}], ['B', 'boite', 0, -4, {res: 'EU'}]], WC_BI_TR = [['Tw', 'w', 'B'], ['Tb', 'b', 'B']];
const signer = p => p.evaluate(async png => { const T = window.__VT, c = T.S.visites[0].constat; c.sigTech = png; await T.ACTIONS['c-lock'](); await T.flushSaves(); }, SIG);
/* signé en v1.7.1 (simulé) : marque retirée après le geste de signature */
const signerSansMarque = async p => {
  await signer(p);
  await p.evaluate(async () => { const T = window.__VT, c = T.S.visites[0].constat; if (c.fige) delete c.fige.mep; await T.flushSaves(); });
};
/* « Modifier le constat signé ? » confirmé (c-unlock) ; rend le texte de la fenêtre */
const modifierSigne = async p => {
  await p.evaluate(() => { window.__m147 = window.__VT.ACTIONS['c-unlock'](); });
  await p.waitForSelector('#modal-root .modal .m-foot [data-mi="1"]');
  const titre = await p.$eval('#modal-root .modal', x => x.textContent);
  await p.click('#modal-root .modal .m-foot [data-mi="1"]');
  await p.evaluate(async () => { await window.__m147; delete window.__m147; }); await C.pause(p, 400);
  return titre;
};
/* lignes tapées en EU (comme par la feuille « Autre installation EU ») : une installation chacune, raccordée en EU direct */
const taperEU = (p, labs) => p.evaluate(async L => { const T = window.__VT, c = T.S.visites[0].constat;
  L.forEach(l => c.rows.push({id: 'tp' + (c.rows.length + 1), groupe: 'EU', label: l, std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []}));
  await T.flushSaves(); }, labs);
async function constatImprime(){
  /* 95 : constat non signé, croquis activé, lignes types seules : dix rangées */
  let e = await constatVu('95', WC_EV, WC_EV_TR, '', false, false, {fin: tablePdf, complet: true}), F = e.fin;
  let d = sans2(F);
  R.ok(!!F && !F.signe && F.rangees.length === 10 && !d, '95 constat non signé, croquis activé, dix lignes types : dix rangées sous leur libellé, ni « Autres : » ni ligne vide, '
    + 'hauteurs du formulaire × 218,5 / 183,5, texte en 9,5 pt' + (d ? ' (écart : ' + d + ' ; lu : ' + vuTableau(F) + ')' : ''));

  /* 96 : lignes reprises du croquis (Bidet, Chaudière, Drain) et une tapée (Fontaine) : quatorze rangées sous leur seul libellé */
  const objs = [['w', 'wc', -6, 0], ['b', 'autre_eu', -3, 0, {nom: 'Bidet'}], ['ch', 'chaudiere', 0, 0], ['B', 'boite', -3, -5, {res: 'EU'}],
    ['dr', 'drain', 5, 0], ['Bp', 'boite', 5, -5, {res: 'EP'}]];
  const tr = [['Tw', 'w', 'B'], ['Tb', 'b', 'B'], ['Tc', 'ch', 'B'], ['Td', 'dr', 'Bp']];
  e = await constatVu('96', objs, tr, "c.rows.push({id: 'au1', groupe: 'EU', label: 'Fontaine', std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []});", false, false,
    {fin: tablePdf, complet: true}); F = e.fin; d = sans2(F);
  const ajout = F ? F.rows.filter(r => !r.std).map(r => r.groupe + ' ' + r.label).sort().join(' ; ') : '';
  R.ok(ajout === 'EP Drain ; EU Bidet ; EU Chaudière (purge, condensat) ; EU Fontaine' && F.rangees.length === 14 && !d, '96 « Bidet », « Chaudière (purge, condensat) » '
    + 'et « Drain » repris du croquis, « Fontaine » tapée : quatorze rangées, chacune sous son seul libellé, aucune ligne vide, hauteurs du formulaire mises à l\'échelle '
    + '(× 218,5 / 253,5), texte en 9,5 pt (lignes ajoutées : ' + (ajout || 'aucune') + (d ? ' ; écart : ' + d + ' ; lu : ' + vuTableau(F) : '') + ')');

  /* 98 et 101 : signé sans marque (signé en v1.7.1, simulé : marque retirée après le geste de signature), puis « Modifier le constat
     signé ? » et signé de nouveau */
  const fin101 = async p => {
    await signerSansMarque(p);
    const avant = await tablePdf(p);
    const titre = await modifierSigne(p);
    const libre = await tablePdf(p);
    await signer(p); await C.pause(p, 300);
    return {avant, titre, libre, apres: await tablePdf(p)};
  };
  e = await constatVu('98', WC_BI, WC_BI_TR, '', false, false, {fin: fin101, complet: true}); F = e.fin || {};
  const av = F.avant;
  d = ecartTableau(av, 1);
  R.ok(!!av && av.signe && av.mep === 'sans marque' && !d && av.rangees.some(r => r.t === 'Autres : Bidet') && av.rangees[11] && av.rangees[11].t === 'Autres :',
    '98 témoin : constat signé sans marque (en v1.7.1, simulé) : la présentation de la v1.7.1, « Autres : Bidet », la ligne vide « Autres : » au bas des EP, '
    + 'hauteurs du formulaire à douze rangées, texte en 9,5 pt' + (d ? ' (écart : ' + d + ')' : '') + ' (lu : ' + vuTableau(av) + ')');
  const li = F.libre, ap = F.apres, dl = sans2(li), da = sans2(ap);
  R.ok(/Modifier le constat signé \?/.test(F.titre || '') && !!li && !li.signe && li.mep === 'sans gel' && !dl && !!ap && ap.signe && ap.mep === 2 && !da,
    '101 « Modifier le constat signé ? » confirmé : non signé, la présentation de la v1.7.2 ; signé de nouveau : marque 2, la présentation de la v1.7.2 ('
    + (dl ? 'non signé : ' + dl + ' ; ' : '') + (da ? 'signé de nouveau : ' + da + ' ; ' : '') + 'lu : ' + vuTableau(ap) + ')');

  /* 99 (X2, garde) : signé sans gel (v1.3.0, simulé), le croquis rouvert le gèle (constatGeler) sans marque : présentation de la v1.7.1,
     avant comme après le gel */
  const prep99 = 'c.sigTech = ' + JSON.stringify(SIG) + "; c.signeLe = '2026-11-15T10:00:00.000Z'; delete c.fige;";
  e = await constatVu('99', WC_EV, WC_EV_TR, prep99, true, false, {finAvant: tablePdf, fin: tablePdf}); F = e.fin;
  const F0 = e.avant && e.avant.fin, d0 = ecartTableau(F0, 1);
  d = ecartTableau(F, 1);
  R.ok(!!F0 && F0.mep === 'sans gel' && !d0 && !!F && F.signe && F.mep === 'sans marque' && !d && F.rangees.filter(r => r.t === 'Autres :').length === 2,
    '99 garde : constat signé sans gel (v1.3.0), gelé sans marque à l\'ouverture du croquis : la présentation de la v1.7.1, deux lignes vides « Autres : », avant comme '
    + 'après le gel (' + (d0 ? 'avant le gel : ' + d0 + ' ; ' : '') + (d ? 'après : ' + d + ' ; ' : '') + 'lu : ' + vuTableau(F) + ' ; avant : marque ' + JSON.stringify(F0 && F0.mep) + ')');

  /* 100 : signé par le geste de signature (marque 2), puis croquis désactivé dans les Réglages : la présentation de la v1.7.2 gardée */
  const fin100 = async p => {
    await signer(p);
    const signe = await tablePdf(p);
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: false}); }); await C.pause(p, 500);
    const actif = await p.evaluate(() => !!(window.__VT.S.croq && window.__VT.S.croq.actif));
    return {signe, actif, sans: await tablePdf(p)};
  };
  e = await constatVu('100', WC_BI, WC_BI_TR, '', false, false, {fin: fin100, complet: true}); F = e.fin || {};
  const ds = sans2(F.signe), dd = sans2(F.sans);
  R.ok(!!F.signe && F.signe.signe && F.signe.mep === 2 && !ds && F.actif === false && !!F.sans && F.sans.mep === 2 && !dd && F.sans.rangees.some(r => r.t === 'Bidet'),
    '100 constat signé par le geste de signature : marque 2, la présentation de la v1.7.2 (« Bidet », aucune ligne vide) ; croquis désactivé ensuite : la même ('
    + (ds ? 'signé : ' + ds + ' ; ' : '') + (dd ? 'croquis désactivé : ' + dd + ' ; ' : '') + 'lu : ' + vuTableau(F.sans) + ', croquis ' + (F.actif ? 'activé' : 'désactivé') + ')');

  /* 102 (M1 de la relecture) : nombre de rangées imprimées et taille du texte. « Bidet » repris du croquis, « Fontaine » tapée : signé
     sans marque, treize rangées à parts égales, texte en 9,5 pt (présentation de la v1.7.1, témoin) ; « Modifier le constat signé ? »,
     deux lignes tapées de plus : quatorze rangées en 9,5 pt, la taille suit les rangées imprimées (la présentation de la v1.7.1 en
     aurait quinze, en 8 pt) ; une de plus : quinze rangées en 8 pt ; signé de nouveau, sans marque : seize rangées à parts égales, en
     8 pt (témoin) */
  const fin102 = async p => {
    await signerSansMarque(p); const s13 = await tablePdf(p);
    await modifierSigne(p); await taperEU(p, ['Abreuvoir', 'Arrosage']); const l14 = await tablePdf(p);
    await taperEU(p, ['Bassin']); const l15 = await tablePdf(p);
    await signerSansMarque(p); await C.pause(p, 300);
    return {s13, l14, l15, s16: await tablePdf(p)};
  };
  e = await constatVu('102', WC_BI, WC_BI_TR, "c.rows.push({id: 'au1', groupe: 'EU', label: 'Fontaine', std: false, nb: '1', raccord: 'EU_D', conforme: '', methodes: []});",
    false, false, {fin: fin102, complet: true}); F = e.fin || {};
  const egales = lu => !!lu && lu.rangees.every(r => Math.abs(r.h - 218.5 / lu.rangees.length) <= 0.01);
  const s13 = F.s13, d13 = ecartTableau(s13, 1);
  R.ok(!!s13 && s13.signe && s13.mep === 'sans marque' && !d13 && s13.rangees.length === 13 && egales(s13) && s13.sz === 9.5
    && ['Autres : Bidet', 'Autres : Fontaine'].every(t => s13.rangees.some(r => r.t === t)) && s13.rangees[12].t === 'Autres :',
    '102 témoin : constat signé sans marque (en v1.7.1, simulé), deux lignes EU ajoutées : treize rangées à parts égales (218,5 / 13), « Autres : Bidet », '
    + '« Autres : Fontaine », la ligne vide « Autres : » au bas des EP, texte en 9,5 pt' + (d13 ? ' (écart : ' + d13 + ')' : '') + ' (lu : ' + vuTableau(s13) + ')');
  const l14 = F.l14, d14 = sans2(l14), v1 = l14 ? tableauAttendu(l14.rows, 1) : null;
  R.ok(!!l14 && !l14.signe && !d14 && l14.rangees.length === 14 && l14.sz === 9.5 && !!v1 && v1.rangees.length === 15 && v1.sz === 8,
    '102 « Modifier le constat signé ? », quatre lignes EU ajoutées : quatorze rangées sous leur seul libellé, texte en 9,5 pt, d\'après les rangées imprimées '
    + '(la présentation de la v1.7.1 en aurait ' + (v1 ? v1.rangees.length : '?') + ', en ' + (v1 ? v1.sz : '?') + ' pt)' + (d14 ? ' (écart : ' + d14 + ')' : '')
    + ' (lu : ' + vuTableau(l14) + ')');
  const l15 = F.l15, d15 = sans2(l15);
  R.ok(!!l15 && !l15.signe && !d15 && l15.rangees.length === 15 && l15.sz === 8, '102 cinq lignes EU ajoutées : quinze rangées sous leur seul libellé, texte en 8 pt'
    + (d15 ? ' (écart : ' + d15 + ')' : '') + ' (lu : ' + vuTableau(l15) + ')');
  /* seize rangées de 13,66 pt : le libellé de la salle de bain, trop long pour deux lignes de 6,5 pt, est raccourci par « … » (cFit),
     comme en v1.7.1 ; un libellé raccourci compte s'il commence comme l'attendu */
  const s16 = F.s16, a16 = s16 ? tableauAttendu(s16.rows, 1) : null;
  const d16 = !s16 || !a16 ? 'tableau non lu' : s16.rangees.length !== a16.rangees.length ? s16.rangees.length + ' rangées au lieu de ' + a16.rangees.length
    : (a16.rangees.map((a, i) => { const t = s16.rangees[i].t; return t === a.t || (/…$/.test(t) && a.t.indexOf(t.slice(0, -1)) === 0) ? '' : 'rangée ' + (i + 1) + ' « '
      + t + ' » au lieu de « ' + a.t + ' »'; }).filter(Boolean)[0] || '');
  R.ok(!!s16 && s16.signe && s16.mep === 'sans marque' && !d16 && egales(s16) && s16.sz === 8 && a16.sz === 8,
    '102 témoin : signé de nouveau, sans marque : seize rangées à parts égales (218,5 / 16), « Autres : » devant les cinq lignes ajoutées, la ligne vide '
    + '« Autres : » au bas des EP, texte en 8 pt' + (d16 ? ' (écart : ' + d16 + ')' : '') + ' (lu : ' + vuTableau(s16) + ')');
}
/* 97 (S2 b) : croquis désactivé dans les Réglages, constat saisi à la main, « Autres : Fontaine » tapée dans la feuille « Autre
   installation EU » : la présentation de la v1.7.2, la ligne tapée gardée telle quelle (v1.7.1 : « Autres : Autres : Fontaine » et une
   ligne vide « Autres : » en EP) ; puis croquis réactivé, sans croquis commencé : la même ; puis croquis absent (module du croquis
   retiré le temps de l'impression, comme s'il n'était pas chargé : vcPret() faux, comme croquis désactivé) : la même.
   m163 : formulaire complet rangé, le défaut étant le délesté */
async function constatSansCroquis(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet'); /* m163 : formulaire complet rangé, le défaut étant le délesté */
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: false}); });
    const versConstat = async () => {
      await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
      await p.waitForSelector('[data-act="c-addrow"][data-g="EU"]'); await C.pause(p, 600);
    };
    await versConstat();
    await p.click('[data-act="c-addrow"][data-g="EU"]'); await p.waitForSelector('#m-lab');
    await p.fill('#m-lab', 'Autres : Fontaine'); await p.click('#modal-root .modal .m-foot [data-mi="1"]'); await C.pause(p, 500);
    const actif = () => p.evaluate(() => !!(window.__VT.S.croq && window.__VT.S.croq.actif));
    const a0 = await actif(), F = await tablePdf(p), d = sans2(F, ['Autres : Fontaine']);
    const tapee = F.rows.filter(r => !r.std).map(r => r.groupe + ' ' + r.label).join(' ; ');
    R.ok(a0 === false && F.pret === false && tapee === 'EU Autres : Fontaine' && !d && F.rangees.length === 11 && F.autres.join(' | ') === 'Autres : Fontaine', '97 croquis désactivé, '
      + '« Autres : Fontaine » tapée : onze rangées, la ligne tapée gardée telle quelle, ni autre « Autres : » ni ligne vide, hauteurs du formulaire × 218,5 / 201, texte '
      + 'en 9,5 pt (ligne : ' + (tapee || 'aucune') + (d ? ' ; écart : ' + d : '') + ' ; lu : ' + vuTableau(F) + ')');
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: true}); });
    await versConstat();
    const a1 = await actif(), G = await tablePdf(p), dg = sans2(G, ['Autres : Fontaine']);
    R.ok(a1 === true && G.pret === true && !dg && G.rangees.length === 11 && G.autres.join(' | ') === 'Autres : Fontaine', '97 croquis réactivé, aucun croquis '
      + 'commencé : la même présentation' + (dg ? ' (écart : ' + dg + ' ; lu : ' + vuTableau(G) + ')' : ''));
    /* croquis absent : le module du croquis retiré le temps de l'impression, le réglage « Utiliser le croquis de terrain » coché */
    const H = await tablePdf(p, true), dh = sans2(H, ['Autres : Fontaine']);
    const remis = await p.evaluate(() => !!(window.VCroquis && window.VCroquis.editeur && window.VCroquis.reconcilier));
    R.ok(H.pret === false && remis && !dh && H.rangees.length === 11 && H.autres.join(' | ') === 'Autres : Fontaine', '97 croquis absent (module du croquis retiré '
      + 'le temps de l\'impression, croquis activé dans les Réglages) : la même présentation' + (remis ? '' : ' (module non remis après l\'impression)')
      + (dh ? ' (écart : ' + dh + ' ; lu : ' + vuTableau(H) + ')' : ''));
  } catch (err){ R.ok(false, '97 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '97 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m150 (décision D18) : constat lu avec son PDF. constatEval : conformité des lignes comptées, préconisations proposées ; rappels avant
   signature (constatIssues) ; écran : liste « Raccordée sur » de la ligne (option « Puits » présente, valeur), bouton pressé et étiquette
   « proposé » ou « fixé » ; PDF du constat, page 1 : traits verticaux des colonnes de « Fosse septique » à « Gargouille » (x de 365 à 494,
   jusqu'au bas du tableau, avec leur haut : 371 ou 360), textes de leurs en-têtes (texte@x/y/taille, couleur de « Réseau EU » ou de
   « Réseau EP »), croix de quelques rangées (x des « X » de la bande, comme tablePdf ; lue par le début du libellé, sans accents).
   sansModule : croquis absent, le module retiré le temps de la lecture (écran non lu) */
const lirePuits = (p, sansModule) => p.evaluate(async sm => {
  const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id), M = Object.getOwnPropertyDescriptor(window, 'VCroquis');
  const J0 = window.jspdf.jsPDF, tx = [], ln = [], page = d => { try { return d.internal.getCurrentPageInfo().pageNumber; } catch (e){ return 0; } };
  const W = function(){ const d = new J0(...arguments), ot = d.text, ol = d.line;
    d.text = function(t, x, y){ tx.push({t: [].concat(t).join(' '), x, y, sz: d.getFontSize(), col: String(d.getTextColor()), pg: page(d)}); return ot.apply(d, arguments); };
    d.line = function(x1, y1, x2, y2){ ln.push({x1, y1, x2, y2, pg: page(d)}); return ol.apply(d, arguments); };
    return d; };
  W.API = J0.API; window.jspdf.jsPDF = W;
  /* module retiré sans passer par le crochet de commun.js (son setter), puis remis tel quel */
  if (sm) Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true});
  let E, pret, issues;
  try { pret = !!(T.S.croq && T.S.croq.actif && window.VCroquis && window.VCroquis.editeur && window.VCroquis.reconcilier); E = T.constatEval(v, L);
    issues = T.constatIssues(v, L); await T.constatPdfBlob(v); }
  finally { window.jspdf.jsPDF = J0; if (sm){ if (M) Object.defineProperty(window, 'VCroquis', M); else delete window.VCroquis; } }
  const sa = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, ''), r1 = x => Math.round(x * 10) / 10, p1 = tx.filter(r => r.pg === 1);
  const coul = t => (p1.find(r => r.t === t && r.y < 402) || {}).col, eu = coul('Réseau EU'), ep = coul('Réseau EP');
  const ys = ln.filter(l => l.pg === 1 && l.x1 === 65 && l.x2 === 544 && l.y1 === l.y2 && l.y1 > 401.99 && l.y1 < 620.51).map(l => l.y1).sort((a, b) => a - b);
  const croix = debut => {
    const r0 = p1.find(r => Math.abs(r.x - 70.8) < 0.01 && r.y > 402 && r.y < 620.5 && sa(r.t).indexOf(debut) === 0);
    const i = r0 ? ys.findIndex((y, k) => k < ys.length - 1 && r0.y > y && r0.y < ys[k + 1]) : -1;
    return i < 0 ? 'rangée introuvable' : p1.filter(r => r.t === 'X' && r.y > ys[i] && r.y < ys[i + 1]).map(r => r1(r.x)).join(' ') || 'aucune';
  };
  const ecran = id => { const s = document.querySelector('select[data-cr="raccord"][data-row="' + id + '"]'), el = s && s.closest('.inst');
    return !el ? 'absente' : {puits: [...s.options].some(o => o.value === 'PUITS' && o.textContent === 'Puits'), val: s.value,
      conf: [...el.querySelectorAll('[data-act="c-conf"][aria-pressed="true"]')].map(x => x.dataset.v).join('') || '-', tag: (el.querySelector('.tag-auto') || {}).textContent || ''}; };
  const c = v.constat || {};
  /* auto, concl, why (m193) : conclusion proposée et retenue ; ce qui a changé depuis la signature (null : non signé) */
  return {pret, conf: E.rows.filter(x => String(x.r.nb || '').trim()).map(x => x.r.id + ' ' + (x.conf || '-')).join(', '), auto: E.auto, concl: E.conclusion,
    why: E.changeWhy || null,
    precos: Object.keys(E.precos).filter(k => E.precos[k]).join(','), issues, signe: !!c.signeLe, mep: !c.fige ? 'sans gel' : c.fige.mep == null ? 'sans marque' : c.fige.mep,
    ecran: sm ? null : {gout_av: ecran('gout_av')},
    cols: ln.filter(l => l.pg === 1 && l.x1 === l.x2 && l.x1 > 365 && l.x1 < 494 && l.y2 === 620.5).sort((a, b) => a.x1 - b.x1).map(l => r1(l.x1) + '@' + l.y1).join(' '),
    tetes: p1.filter(r => r.y > 371 && r.y < 402 && r.x > 365.5 && r.x < 493).map(r => r.t + '@' + r1(r.x) + '/' + r1(r.y) + '/' + r.sz + (r.col === ep ? ' EP' : r.col === eu ? ' EU' : ' ?')).join(' | '),
    pdf: {wc: croix('WC'), gout_av: croix('Gouttiere(s) avant'), gout_ar: croix('Gouttiere(s) arriere')}};
}, !!sansModule);
/* présentation 2 (v1.7.2) : quatre colonnes dans la largeur des trois, traits à 397,4, 429,3 et 461,1 ; en-têtes en 8 pt, « Fosse /
   septique » rouge (couleur de « Réseau EU »), les autres verts (couleur de « Réseau EP ») ; présentation 1 (v1.7.1) : les trois colonnes,
   leurs en-têtes en 10 pt (« Gargouille » aussi : la taille de l'italique l'emporte) */
const COLS4 = '365.5@371 397.4@371 429.3@371 461.1@371 493@360', COLS3 = '365.5@371 408@371 450.5@371 493@360';
const TETES4 = 'Fosse@381.4/385.7/8 EU | septique@381.4/394.2/8 EU | Milieu@413.3/385.7/8 EP | naturel@413.3/394.2/8 EP | Puits@445.2/389.9/8 EP'
  + ' | Gar-@477.1/385.7/8 EP | gouille@477.1/394.2/8 EP';
const TETES3 = 'Fosse@386.9/384.6/10 EU | septique@386.9/395.2/10 EU | Milieu@429.4/384.6/10 EP | naturel@429.4/395.2/10 EP | Gargouille@471.8/389.9/10 EP';
const vuPuits = e => JSON.stringify({pret: e.pret, conf: e.conf, precos: e.precos, mep: e.mep, ecran: e.ecran, cols: e.cols, tetes: e.tetes, pdf: e.pdf,
  issues: (e.issues || []).filter(t => /^Gouttière/.test(t))});
/* 132 à 134 : « Gouttière(s) avant » (EP) mise à la main sur « Puits », sans anomalie ; 140 et 141 : constat signé. m163 : formulaire
   complet rangé, le défaut étant le délesté */
const RAP_PUITS = 'Gouttière(s) avant : déclarée conforme alors que son raccordement (puits) ne l\'est pas.';
async function puitsMain(){
  const A = await C.ouvrir(), p = A.p, SEL = 'select[data-cr="raccord"][data-row="gout_av"]';
  /* ligne lue « non » d'office, croix sous « Puits » (445,2) et sous « Non » (531,3), quatre colonnes */
  const nonPuits = e => e.conf === 'gout_av non' && e.cols === COLS4 && e.tetes === TETES4 && e.pdf.gout_av === '445.2 531.3'
    && (!e.ecran || (e.ecran.gout_av.puits && e.ecran.gout_av.val === 'PUITS' && e.ecran.gout_av.conf === 'non' && e.ecran.gout_av.tag === 'proposé'));
  try {
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet'); /* m163 : formulaire complet rangé, le défaut étant le délesté */
    /* dossier visité, « Gouttière(s) avant » comptée une fois, sans raccordement ni anomalie, puis le constat affiché */
    await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; v.constat = T.constatEval(v, []).c;
      v.constat.rows.forEach(x => { if (x.id === 'gout_av') x.nb = '1'; });
      location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
    await p.waitForSelector(SEL); await C.pause(p, 600);
    /* « Puits » choisi dans la liste, comme le technicien */
    const choisir = async () => { const ok = await p.$eval(SEL, s => [...s.options].some(o => o.value === 'PUITS'));
      if (ok){ await p.selectOption(SEL, 'PUITS'); await C.pause(p, 600); } return ok; };
    const opt = await choisir(), e132 = await lirePuits(p);
    R.ok(opt && e132.pret && nonPuits(e132), '132 « Gouttière(s) avant » (EP) mise à la main sur « Puits », sans anomalie, croquis activé : option « Puits » '
      + 'dans la liste, ligne « non » (bouton « Non » proposé), PDF du constat à quatre colonnes, croix sous « Puits » et sous « Non » (échoue sur 3035f1d : '
      + 'pas d\'option « Puits »)' + (opt ? '' : ' (option « Puits » absente)') + ' (' + vuPuits(e132) + ')');
    /* conformité fixée à la main : un geste du constat, gardé ; le rappel avant signature dit pourquoi le raccordement ne l'est pas */
    await p.click('[data-act="c-conf"][data-row="gout_av"][data-v="oui"]'); await C.pause(p, 500);
    const f132 = await lirePuits(p);
    R.ok(opt && f132.conf === 'gout_av oui' && f132.ecran.gout_av.tag === 'fixé' && f132.issues.indexOf(RAP_PUITS) >= 0 && f132.pdf.gout_av === '445.2 505.8',
      '132 conformité fixée à la main sur « Oui » : gardée (« fixé », croix sous « Oui »), avec le rappel « ' + RAP_PUITS + ' » (' + vuPuits(f132) + ')');
    await p.click('[data-act="c-conf"][data-row="gout_av"][data-v="oui"]'); await C.pause(p, 500);
    /* 133 : croquis désactivé dans les Réglages */
    await reglageCroquis(p, false);
    const e133 = await lirePuits(p);
    R.ok(opt && !e133.pret && nonPuits(e133), '133 croquis désactivé dans les Réglages : option « Puits », ligne « non », quatre colonnes au PDF du constat '
      + '(échoue sur 3035f1d) (' + vuPuits(e133) + ')');
    /* 134 : croquis absent (module retiré le temps de la lecture) */
    await reglageCroquis(p, true);
    const e134 = await lirePuits(p, true);
    R.ok(opt && !e134.pret && nonPuits(e134), '134 croquis absent (module du croquis retiré le temps de la lecture, croquis activé dans les Réglages) : '
      + 'ligne « non », quatre colonnes et croix sous « Puits » au PDF du constat (échoue sur 3035f1d) (' + vuPuits(e134) + ')');
  } catch (err){ R.ok(false, '132 à 134 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '132 à 134 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}
/* 135 à 139 : lignes venues du croquis (descente avant ou WC reliés à un puits) */
async function puitsCroquis(){
  const O = [['d', 'descente', 0, 0, {cote: 'avant', visitable: 'oui'}], ['W', 'puits', 0, -5]], L = [['Lw', 'd', 'W']];
  const vu = x => JSON.stringify({rows: x.rows, conf: x.conf, auto: x.auto, inst: x.inst, nc: x.nc, precos: x.precos, ecarts: x.ecarts});
  const MSG = 'Gouttière(s) avant : raccordement « Puits » sur le croquis de terrain, « Milieu naturel » au constat.';
  const rac = x => x.ecarts.filter(t => /raccordement « /.test(t));
  /* 135 : anomalie ep-puits écartée dans Contrôles : ligne « oui » (le dossier ne la retient pas) */
  let e = await constatVu('135', O, L, '', false, false, {decisions: {'ep-puits:d': {st: 'ecartee'}}});
  R.ok(e.rows === 'gout_av ×1 PUITS' && e.conf === 'gout_av "oui"' && e.inst === null && !rac(e).length,
    '135 descente avant reliée à un puits, anomalie écartée dans Contrôles : ligne PUITS « oui » (échoue sur 3035f1d : MILIEU) (' + vu(e) + ')');
  /* 136 : mise à arbitrer : jamais « oui » */
  e = await constatVu('136', O, L, '', false, false, {decisions: {'ep-puits:d': {st: 'arbitrer'}}});
  R.ok(e.rows === 'gout_av ×1 PUITS' && e.conf === 'gout_av ""' && !rac(e).length,
    '136 anomalie mise à arbitrer : ligne PUITS, pas « oui » (échoue sur 3035f1d : MILIEU) (' + vu(e) + ')');
  /* 137 : dossier de la v1.7.1 (MILIEU posé par le croquis, non retouché) : PUITS au suivi, à l'affichage du constat, sans écart */
  e = await constatVu('137', O, L, "const r = c.rows.find(x => x.id === 'gout_av'); r.raccord = 'MILIEU'; c.croqAuto.rows.gout_av.raccord = 'MILIEU';");
  R.ok(e.rows === 'gout_av ×1 PUITS' && e.conf === 'gout_av "non"' && !rac(e).length,
    '137 suivi d\'un dossier de la v1.7.1, MILIEU posé par le croquis et non retouché : PUITS à l\'affichage du constat, « non », aucun écart (échoue sur '
    + '3035f1d) (' + vu(e) + ')');
  /* 138 : « Milieu naturel » choisi à la main (le croquis n'a rien posé), puis retouché (le croquis avait posé EP_D) : gardé, l'écart le dit */
  e = await constatVu('138', O, L, "const r = c.rows.find(x => x.id === 'gout_av'); r.raccord = 'MILIEU'; delete c.croqAuto.rows.gout_av.raccord;");
  const e2 = await constatVu('138', O, L, "const r = c.rows.find(x => x.id === 'gout_av'); r.raccord = 'MILIEU'; c.croqAuto.rows.gout_av.raccord = 'EP_D';");
  R.ok(e.rows === 'gout_av ×1 MILIEU' && rac(e).join() === MSG && e2.rows === 'gout_av ×1 MILIEU' && rac(e2).join() === MSG,
    '138 « Milieu naturel » choisi à la main, puis retouché : gardé, l\'écart dit « ' + MSG + ' » (échoue sur 3035f1d) (' + vu(e) + ' ; ' + vu(e2) + ')');
  /* 139 : WC relié à un puits : ligne EU PUITS « non », suppMilieu proposé (avec raccEUsep, de l'anomalie) */
  e = await constatVu('139', [['w', 'wc', 0, 0], ['W', 'puits', 0, -5]], [['Lw', 'w', 'W']], '');
  R.ok(e.rows === 'wc ×1 PUITS' && e.conf === 'wc "non"' && /(^|,)suppMilieu(,|$)/.test(e.precos) && /(^|,)raccEUsep(,|$)/.test(e.precos),
    '139 WC relié à un puits : ligne PUITS « non », préconisations suppMilieu et raccEUsep proposées (échoue sur 3035f1d : MILIEU) (' + vu(e) + ')');
  /* 142 : ligne mêlée : deux descentes avant, l'une reliée à un puits, l'autre au milieu naturel : PUITS, le puits l'emporte (avant m150 :
     MILIEU ; la première version de m150 vidait le raccordement). Suivi d'un dossier de la v1.7.1 (MILIEU posé par le croquis, non
     retouché) : PUITS, anomalie retenue d'office, « non », sans écart ; anomalie écartée dans Contrôles : « oui » */
  const OM = [['d', 'descente', -3, 0, {cote: 'avant', visitable: 'oui'}], ['d2', 'descente', 3, 0, {cote: 'avant', visitable: 'oui'}], ['W', 'puits', -3, -5],
    ['M', 'milieu', 3, -5]], LM = [['Lw', 'd', 'W'], ['Lm', 'd2', 'M']];
  e = await constatVu('142', OM, LM, "const r = c.rows.find(x => x.id === 'gout_av'); r.raccord = 'MILIEU'; c.croqAuto.rows.gout_av.raccord = 'MILIEU';");
  const e3 = await constatVu('142', OM, LM, '', false, false, {decisions: {'ep-puits:d': {st: 'ecartee'}}});
  R.ok(e.rows === 'gout_av ×2 PUITS' && e.conf === 'gout_av "non"' && !rac(e).length && e3.rows === 'gout_av ×2 PUITS' && e3.conf === 'gout_av "oui"'
    && !rac(e3).length, '142 deux descentes avant, vers un puits et vers le milieu naturel : PUITS, « non » au suivi d\'un dossier de la v1.7.1, sans écart ; '
    + 'anomalie écartée : « oui » (échoue sur 3035f1d : MILIEU ; sur la première version de m150 : raccordement vidé) (' + vu(e) + ' ; ' + vu(e3) + ')');
}
/* 140 et 141 : constat signé, lignes saisies à la main : WC sur une fosse septique, gouttières avant sur le milieu naturel, arrière sur
   une gargouille. m163 : formulaire complet rangé, le défaut étant le délesté */
async function puitsSigne(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await C.formeConstat(p, 'complet'); /* m163 : formulaire complet rangé, le défaut étant le délesté */
    await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; v.constat = T.constatEval(v, []).c;
      const R0 = {wc: 'FOSSE', gout_av: 'MILIEU', gout_ar: 'GARG'};
      v.constat.rows.forEach(x => { if (R0[x.id]){ x.nb = '1'; x.raccord = R0[x.id]; x.methodes = ['visuel']; } });
      location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
    await p.waitForSelector('[data-act="c-conf"][data-row="gout_ar"]'); await C.pause(p, 600);
    /* 140 : signé par cette version (marque de la v1.7.2) : quatre colonnes */
    await signerAffiche(p);
    const e140 = await lirePuits(p);
    R.ok(e140.signe && e140.mep === 2 && e140.cols === COLS4 && e140.tetes === TETES4 && e140.pdf.wc === '381.4 531.3' && e140.pdf.gout_av === '413.3 505.8'
      && e140.pdf.gout_ar === '477.1 505.8', '140 constat signé par cette version (marque de la v1.7.2) : quatre colonnes, croix de la fosse vers 381,4, du milieu '
      + 'naturel vers 413,3, de la gargouille vers 477,1 (échoue sur 3035f1d) (' + vuPuits(e140) + ')');
    /* 141 : signé sans marque (gel de la v1.7.1 simulé) : les trois colonnes de la v1.7.1 */
    await p.evaluate(async () => { const T = window.__VT, c = T.S.visites[0].constat; delete c.fige.mep; await T.flushSaves(); T.render(); }); await C.pause(p, 600);
    const e141 = await lirePuits(p);
    R.ok(e141.signe && e141.mep === 'sans marque' && e141.cols === COLS3 && e141.tetes === TETES3 && e141.pdf.wc === '386.8 531.3' && e141.pdf.gout_av === '429.3 505.8'
      && e141.pdf.gout_ar === '471.8 505.8', '141 constat signé sans marque (gel de la v1.7.1 simulé) : les trois colonnes de la v1.7.1, traits à 408 et 450,5, '
      + 'en-têtes en 10 pt, croix vers 386,8, 429,3 et 471,8, aucun « Puits » (témoin, comme sur 3035f1d) (' + vuPuits(e141) + ')');
  } catch (err){ R.ok(false, '140 et 141 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '140 et 141 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* 154 à 165 (m193) : ligne EP posée sur « Puits » par le croquis, croquis désactivé ou absent ; lectures de lirePuits, formulaire complet
   rangé. o.fin : chaque état lu après le constat repris du croquis (constatVu) */
async function puitsSansCroquis(){
  const O = [['d', 'descente', 0, 0, {cote: 'avant', visitable: 'oui'}], ['W', 'puits', 0, -5]], L = [['Lw', 'd', 'W']];
  const OUI = '[data-act="c-conf"][data-row="gout_av"][data-v="oui"]';
  const resume = p => p.waitForFunction(() => window.__VT.VC_RESUMES.has(window.__VT.S.visites[0].id)).then(() => C.pause(p, 300));
  const vu = e => JSON.stringify({pret: e.pret, signe: e.signe, conf: e.conf, auto: e.auto, concl: e.concl, why: e.why, pdf: e.pdf,
    issues: (e.issues || []).filter(t => /^Gouttière|^WC/.test(t))});
  const cf = (e, id) => (e.conf.split(', ').find(s => s.indexOf(id + ' ') === 0) || ' ?').slice(id.length + 1);
  /* « non », « Non conformes », croix sous « Puits » et sous « Non » ; signé : rien de « changé » */
  const non = (e, signe) => cf(e, 'gout_av') === 'non' && e.auto === 'non_conformes' && e.concl === 'non_conformes' && e.pdf.gout_av === '445.2 531.3'
    && e.signe === !!signe && (!signe || (Array.isArray(e.why) && !e.why.length));
  /* à arbitrer, croquis activé : ni « oui » ni « non », conclusion vide, croix sous « Puits » seule */
  const vide = (e, signe) => cf(e, 'gout_av') === '-' && e.concl === '' && e.pdf.gout_av === '445.2' && e.signe === !!signe
    && (!signe || (Array.isArray(e.why) && !e.why.length));
  let f = (await constatVu('154', O, L, '', false, false, {complet: true, decisions: {'ep-puits:d': {st: 'arbitrer'}}, fin: async p => {
    const r = {actif: await lirePuits(p)};
    await reglageCroquis(p, false); r.des = await lirePuits(p);
    await p.click(OUI); await C.pause(p, 500); r.oui = await lirePuits(p); await p.click(OUI); await C.pause(p, 500);
    await reglageCroquis(p, true); await resume(p); r.abs = await lirePuits(p, true); r.re = await lirePuits(p);
    await signerAffiche(p); r.sA = await lirePuits(p);
    await reglageCroquis(p, false); r.sD = await lirePuits(p);
    await reglageCroquis(p, true); await resume(p); r.sX = await lirePuits(p, true);
    return r; }})).fin;
  R.ok(f.actif.pret && vide(f.actif) && f.actif.auto === '', '154 descente avant reliée à un puits, anomalie mise à arbitrer, croquis activé : ligne PUITS ni '
    + '« oui » ni « non », conclusion proposée vide, croix sous « Puits » seule (garde) (' + vu(f.actif) + ')');
  R.ok(!f.des.pret && non(f.des) && cf(f.oui, 'gout_av') === 'oui' && f.oui.issues.indexOf(RAP_PUITS) >= 0, '155 croquis désactivé dans les Réglages : '
    + 'ligne « non », « Non conformes », croix sous « Puits » et sous « Non » ; « Oui » fixé à la main : rappel « ' + RAP_PUITS + ' » (échoue sur fe28db7 : '
    + '« oui », « Conformes ») (' + vu(f.des) + ' ; ' + vu(f.oui) + ')');
  R.ok(!f.abs.pret && non(f.abs), '156 croquis absent (module retiré le temps de la lecture, croquis activé dans les Réglages) : la même chose '
    + '(échoue sur fe28db7) (' + vu(f.abs) + ')');
  R.ok(f.re.pret && vide(f.re) && f.re.auto === '', '157 croquis réactivé : comme 154 (garde) (' + vu(f.re) + ')');
  R.ok(f.sA.pret && vide(f.sA, true) && !f.sD.pret && vide(f.sD, true) && !f.sX.pret && vide(f.sX, true), '158 constat signé pendant l\'arbitrage, croquis '
    + 'activé, puis désactivé, puis absent : conformité et conclusion attestées vides, croix sous « Puits » seule, rien de « changé » (garde) ('
    + vu(f.sA) + ' ; ' + vu(f.sD) + ' ; ' + vu(f.sX) + ')');
  f = (await constatVu('159', O, L, '', false, false, {complet: true, decisions: {'ep-puits:d': {st: 'ecartee'}}, fin: async p => {
    const r = {actif: await lirePuits(p)};
    await reglageCroquis(p, false); r.des = await lirePuits(p);
    await signerAffiche(p); r.sD = await lirePuits(p);
    await reglageCroquis(p, true); await resume(p); r.sA = await lirePuits(p); r.sX = await lirePuits(p, true);
    return r; }})).fin;
  R.ok(f.actif.pret && cf(f.actif, 'gout_av') === 'oui' && f.actif.auto === 'conformes' && f.actif.pdf.gout_av === '445.2 505.8', '159 anomalie écartée '
    + 'dans Contrôles, croquis activé : ligne PUITS « oui », « Conformes », croix sous « Puits » et sous « Oui » (garde, comme 135) (' + vu(f.actif) + ')');
  R.ok(!f.des.pret && non(f.des), '160 croquis désactivé : « non », « Non conformes », croix sous « Puits » et sous « Non » (règle du puits [p] ; échoue sur '
    + 'fe28db7 : « oui ») (' + vu(f.des) + ')');
  R.ok(!f.sD.pret && non(f.sD, true) && f.sA.pret && non(f.sA, true) && !f.sX.pret && non(f.sX, true), '161 constat signé croquis désactivé, puis croquis '
    + 'réactivé, puis absent : « non » et « Non conformes » attestés, rien de « changé » (échoue sur fe28db7 : « oui » ; sans la marque de la signature : '
    + '« changé ») (' + vu(f.sD) + ' ; ' + vu(f.sA) + ' ; ' + vu(f.sX) + ')');
  /* réserve choisie au dossier pour la descente ; WC relié à un autre puits, anomalie eu-puits écartée */
  const OC = O.concat([['w', 'wc', 6, 0], ['W2', 'puits', 6, -5]]), LC = L.concat([['Lx', 'w', 'W2']]);
  f = (await constatVu('162', OC, LC, "const x = T.S.anoms.find(y => y.visiteId === v.id && y.croquis && /^ep-puits:/.test(y.croquis.cle)); if (x) x.nc = false;",
    false, false, {complet: true, decisions: {'eu-puits:w': {st: 'ecartee'}}, fin: async p => {
      const r = {actif: await lirePuits(p)};
      await reglageCroquis(p, false); r.des = await lirePuits(p);
      await reglageCroquis(p, true); await resume(p); r.abs = await lirePuits(p, true);
      return r; }})).fin;
  const wcNon = e => cf(e, 'wc') === 'non' && e.pdf.wc === '445.2 531.3' && e.auto === 'non_conformes';
  R.ok(f.actif.pret && cf(f.actif, 'gout_av') === 'oui' && f.actif.pdf.gout_av === '445.2 505.8' && wcNon(f.actif), '162 réserve choisie au dossier, '
    + 'WC relié à un autre puits, anomalie écartée, croquis activé : descente « oui », WC « non » (garde) (' + vu(f.actif) + ')');
  R.ok([f.des, f.abs].every(e => !e.pret && cf(e, 'gout_av') === 'non' && e.pdf.gout_av === '445.2 531.3' && wcNon(e)), '163 croquis désactivé, puis absent : '
    + 'descente « non » (règle du puits [p] ; échoue sur fe28db7 : « oui »), WC « non » (témoin) (' + vu(f.des) + ' ; ' + vu(f.abs) + ')');
  /* 164 et 165 (reprise) : deux touchers rapprochés de « Valider le constat signé », le second arrivé avant le rendu, pendant
     l'enregistrement du premier (second appel de « c-lock » après un setTimeout 0, croquis du constat déjà à jour, comme l'essai de la
     relecture) ; marques de la signature dans c.fige (arbitrer, m119 ; puitsSansCroquis) */
  const signerDeux = p => p.evaluate(async png => { const T = window.__VT, v = T.S.visites[0]; v.constat.sigTech = png; await T.croquisAJour(v);
    const a = T.ACTIONS['c-lock'](), b = new Promise(ok => setTimeout(ok, 0)).then(() => T.ACTIONS['c-lock']());
    await Promise.all([a, b]); await T.flushSaves(); T.render(); }, SIG).then(() => C.pause(p, 600));
  const marques = p => p.evaluate(() => { const g = window.__VT.S.visites[0].constat.fige || {};
    return {arbitrer: !!g.arbitrer, puits: Array.isArray(g.puitsSansCroquis) ? g.puitsSansCroquis.join(',') : null}; });
  f = (await constatVu('164', O, L, '', false, false, {complet: true, decisions: {'ep-puits:d': {st: 'arbitrer'}}, fin: async p => {
    await signerDeux(p); const r = {sA: await lirePuits(p), mA: await marques(p)};
    /* signatures retirées, comme « Modifier » (c-unlock), puis croquis désactivé */
    await p.evaluate(() => { const T = window.__VT, c = T.S.visites[0].constat; c.signeLe = ''; c.sigTech = ''; c.sigProp = ''; delete c.fige; T.render(); });
    await reglageCroquis(p, false); await signerDeux(p); r.sD = await lirePuits(p); r.mD = await marques(p);
    await reglageCroquis(p, true); await resume(p); r.sR = await lirePuits(p);
    return r; }})).fin;
  R.ok(f.sA.pret && vide(f.sA, true) && f.mA.arbitrer, '164 deux touchers rapprochés de « Valider le constat signé » (le second avant le rendu), '
    + 'anomalie à arbitrer, croquis activé : conformité et conclusion attestées vides, marque de l\'arbitrage gardée, rien de « changé » (échoue sur '
    + 'fe28db7 et sur la première version de m193 : marque effacée par un second gel, « changé ») (' + vu(f.sA) + ' ; ' + JSON.stringify(f.mA) + ')');
  R.ok(!f.sD.pret && non(f.sD, true) && f.mD.puits === 'gout_av' && f.sR.pret && non(f.sR, true), '165 le même geste, croquis désactivé : « non » et '
    + '« Non conformes » attestés, marque puitsSansCroquis gardée, rien de « changé », croquis désactivé puis réactivé (échoue sur la première version '
    + 'de m193 : marque effacée, « changé » ; sur fe28db7 : « oui ») (' + vu(f.sD) + ' ; ' + JSON.stringify(f.mD) + ' ; ' + vu(f.sR) + ')');
}
/* 166 à 168 (m194) : descente avant reliée à une autre destination aux EP conformes, case « Milieu naturel » ; lectures de lirePuits et
   anomalies du dossier, formulaire complet rangé. renommer : la destination du plan enregistré renommée « Puits d'infiltration » (dossier
   fait par une version qui jugeait ce nom comme un puits), le constat réaffiché ; rouvrir : le croquis rouvert puis refermé */
async function puitsInfiltration(){
  const F = {ab: 'Pu', art: 'le', ep: 'conforme', cst: 'MILIEU'}, L = [['Le', 'd', 'E']];
  const O = n => [['d', 'descente', 0, 0, {cote: 'avant', visitable: 'oui'}], ['E', 'exutoire', 0, -5, Object.assign({nom: n}, F)]];
  /* résumé du croquis recalculé (constat signé : il peut ne pas l'être, l'attente cesse au bout de 8 s) */
  const resume = p => p.waitForFunction(() => window.__VT.VC_RESUMES.has(window.__VT.S.visites[0].id), {timeout: 8000}).catch(() => null).then(() => C.pause(p, 300));
  const lire = async p => Object.assign(await lirePuits(p), await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0];
    return {anoms: T.S.anoms.filter(a => a.visiteId === v.id).map(a => (a.croquis && a.croquis.cle) || 'sans lien').join(', '),
      ecarts: [...document.querySelectorAll('#croq-ecarts li')].map(x => x.textContent)}; }));
  /* seconde reprise de m194 : rappels d'une anomalie du dossier que le croquis ne retient plus (intacte : l'éditeur la retire) ou ne produit plus
     (modifiée : il la garde et la signale), avant la signature (constatIssues) ; orph : rappel de l'anomalie A1 signalée par l'éditeur */
  const RETIRER = 'Le croquis de terrain ne retient plus une anomalie de la liste du dossier : ouvrez puis refermez le croquis pour l\'en retirer.';
  const SIGNALER = 'Le croquis de terrain ne produit plus une anomalie modifiée du dossier : ouvrez puis refermez le croquis pour la signaler, puis '
    + 'vérifiez-la ou supprimez-la.';
  const rappels = e => (e.issues || []).filter(t => /^Le croquis de terrain ne (retient|produit) plus/.test(t));
  const orph = e => (e.issues || []).filter(t => /^A1 « .* » : le croquis ne la produit plus/.test(t)).length;
  const renommer = (p, nom) => p.evaluate(async nom => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves();
    const d = await T.DB.get('plans', v.id), E = d.el.find(e => e.id === 'E'); E.p.nom = nom; await T.DB.put('plans', d);
    T.VC_RESUMES.delete(v.id); T.render(); }, nom || 'Puits d\'infiltration').then(() => resume(p));
  const rouvrir = async p => { await p.evaluate(() => { location.hash = '#/e/' + window.__VT.S.visites[0].etudeId + '/v/' + window.__VT.S.visites[0].id; });
    await p.waitForSelector('[data-act="vc-ouvrir"]'); await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 500);
    await C.fermerCroquis(p); await C.pause(p, 600);
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; }); await p.waitForSelector('.croq-fill'); await resume(p); };
  const vu = e => JSON.stringify({pret: e.pret, signe: e.signe, conf: e.conf, auto: e.auto, concl: e.concl, why: e.why, gout_av: e.pdf.gout_av, anoms: e.anoms,
    rappels: rappels(e), orph: orph(e)});
  /* « oui », « Conformes », croix sous « Milieu naturel » et sous « Oui », aucune anomalie */
  const oui = e => e.conf === 'gout_av oui' && e.auto === 'conformes' && e.pdf.gout_av === '413.3 505.8' && e.anoms === '' && !e.signe;
  let f = (await constatVu('166', O('Puits d\'infiltration'), L, '', false, false, {complet: true, fin: lire})).fin;
  R.ok(f.pret && oui(f), '166 descente avant reliée à une destination « Puits d\'infiltration » aux EP conformes, case « Milieu naturel » : jugée '
    + 'd\'après sa fiche, « oui », « Conformes », croix sous « Milieu naturel » et sous « Oui », jamais sous « Puits » (échoue sur 6fa0813 : '
    + '« rejet dans un puits », croix sous « Puits ») (' + vu(f) + ')');
  /* dossier non signé fait avec une destination « Puits » (anomalie « rejet dans un puits » au dossier), renommée */
  f = (await constatVu('167', O('Puits'), L, '', false, false, {complet: true, fin: async p => {
    const r = {avant: await lire(p)}; await renommer(p); r.ouv = await lire(p); await rouvrir(p); r.cro = await lire(p); return r; }})).fin;
  R.ok(f.avant.conf === 'gout_av non' && f.avant.pdf.gout_av === '445.2 531.3' && f.avant.anoms === 'ep-puits:d' && !rappels(f.avant).length
    && f.ouv.pdf.gout_av.split(' ')[0] === '413.3' && f.ouv.conf === 'gout_av non' && JSON.stringify(rappels(f.ouv)) === JSON.stringify([RETIRER])
    && f.ouv.ecarts.indexOf(RETIRER) >= 0 && oui(f.cro) && !rappels(f.cro).length, '167 dossier non signé fait quand le nom était jugé comme un puits '
    + '(« non », croix sous « Puits ») : à l\'ouverture, ligne sous « Milieu naturel », encore « non », et le rappel de l\'anomalie que le croquis ne '
    + 'retient plus, avant la signature et à l\'écran (échoue sur la première reprise de m194 : aucun rappel) ; croquis rouvert, l\'anomalie « rejet dans un '
    + 'puits » retirée, « oui », « Conformes », plus de rappel (échoue sur 6fa0813) (' + vu(f.avant) + ' ; ' + vu(f.ouv) + ' ; ' + vu(f.cro) + ')');
  /* constat signé : jamais modifié, rien de « changé » à l'ouverture */
  f = (await constatVu('168', O('Puits'), L, '', false, false, {complet: true, fin: async p => {
    await signerAffiche(p); const r = {s0: await lire(p)}; await renommer(p); r.s1 = await lire(p); await rouvrir(p); r.s2 = await lire(p); return r; }})).fin;
  const meme = (a, b, K) => K.every(k => JSON.stringify(a[k]) === JSON.stringify(b[k]));
  R.ok(f.s0.signe && f.s0.conf === 'gout_av non' && f.s0.pdf.gout_av === '445.2 531.3' && f.s1.signe && meme(f.s0, f.s1, ['conf', 'auto', 'concl', 'pdf', 'anoms'])
    && Array.isArray(f.s1.why) && !f.s1.why.length && f.s2.signe && meme(f.s0, f.s2, ['conf', 'concl', 'pdf']), '168 constat signé avec la ligne « non » sous '
    + '« Puits », puis le nom jugé comme un puits perdu : à l\'ouverture, constat inchangé, rien de « changé » ; croquis rouvert, constat inchangé (lignes, '
    + 'conclusion, PDF), le dossier, lui, suit la fiche comme toute règle changée (garde) (' + vu(f.s0) + ' ; ' + vu(f.s1) + ' ; ' + vu(f.s2) + ')');
  /* 169 (première reprise) : signé pendant l'arbitrage de l'anomalie « rejet dans un puits » (décision de Contrôles), fiche « Conforme »,
     puis « Non conforme » ; le nom jugé ensuite comme un puits perdu sans geste au plan (« Puits filtrant » : comme la mise à jour). arbi :
     anomalies à arbitrer du résumé du croquis et de la signature. ancien : signé avant m194 (révision du plan non notée, simulé), puis plan
     modifié après la signature (date de modification du plan enregistré), révision notée remise */
  const arbi = p => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], r = T.VC_RESUMES.get(v.id), c = v.constat || {};
    return {arb: r ? r.arbitrer : 'sans résumé', fa: c.fige && c.fige.arbitrer ? c.fige.arbitrer.n + ' ' + JSON.stringify(c.fige.arbitrer.lignes) : 'aucun'}; });
  const ancien = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0], c = v.constat, FA = c.fige.arbitrer, rev = FA.rev, r = {};
    const L = T.S.anoms.filter(a => a.visiteId === v.id), why = () => (T.constatEval(v, L).changeWhy || []).join(', ') || 'rien';
    delete FA.rev; r.sans = why();
    await T.flushSaves(); const d = await T.DB.get('plans', v.id); d.modifie = new Date(Date.parse(c.signeLe) + 1000).toISOString(); await T.DB.put('plans', d);
    T.VC_RESUMES.delete(v.id); await T.vcResume(v); r.apres = why(); if (rev !== undefined) FA.rev = rev; r.note = why(); return r; });
  for (const ep of ['conforme', 'nc']){
    const Oa = [['d', 'descente', 0, 0, {cote: 'avant', visitable: 'oui'}], ['E', 'exutoire', 0, -5, Object.assign({}, F, {nom: 'Puits', ep})]];
    f = (await constatVu('169 ' + ep, Oa, L, '', false, false, {complet: true, decisions: {'ep-puits:d': {st: 'arbitrer'}}, fin: async p => {
      await signerAffiche(p); const r = {s0: Object.assign(await lire(p), await arbi(p))}; await renommer(p, 'Puits filtrant');
      r.s1 = Object.assign(await lire(p), await arbi(p)); r.anc = await ancien(p); return r; }})).fin;
    const va = e => vu(e).slice(0, -1) + ',"arb":' + JSON.stringify(e.arb) + ',"fa":' + JSON.stringify(e.fa) + '}';
    R.ok(f.s0.signe && f.s0.arb === 1 && f.s0.fa === '1 ["gout_av"]' && Array.isArray(f.s0.why) && !f.s0.why.length && f.s1.signe && f.s1.arb === 0
      && meme(f.s0, f.s1, ['conf', 'auto', 'concl', 'pdf', 'anoms', 'fa']) && Array.isArray(f.s1.why) && !f.s1.why.length && f.anc.sans === 'rien'
      && f.anc.apres === 'anomalies à arbitrer' && f.anc.note === 'anomalies à arbitrer', '169 fiche « ' + ep + ' », constat signé pendant l\'arbitrage de '
      + 'l\'anomalie « rejet dans un puits », puis le nom jugé comme un puits perdu sans geste au plan : plus rien à arbitrer, constat inchangé, rien de '
      + '« changé » (échoue sur la première version de m194 : « anomalies à arbitrer ») ; signé avant m194 : de même ; plan modifié après la signature : '
      + '« anomalies à arbitrer », révision notée ou non (témoin) (' + va(f.s0) + ' ; ' + va(f.s1) + ' ; ' + JSON.stringify(f.anc) + ')');
  }
  /* 170 (seconde reprise de m194) : comme 167, l'anomalie « rejet dans un puits » modifiée (localisation) : à l'ouverture, ligne sous « Milieu
     naturel », « non », et le rappel de l'anomalie que le croquis ne produit plus ; croquis rouvert, elle reste au dossier, signalée (rappel
     de A1), sans le rappel d'avant */
  f = (await constatVu('170', O('Puits'), L, 'if (a) a.localisation = \'Façade avant\';', false, false, {complet: true, fin: async p => {
    const r = {avant: await lire(p)}; await renommer(p); r.ouv = await lire(p); await rouvrir(p); r.cro = await lire(p); return r; }})).fin;
  R.ok(f.avant.conf === 'gout_av non' && f.avant.anoms === 'ep-puits:d' && !rappels(f.avant).length && !orph(f.avant) && f.ouv.pdf.gout_av.split(' ')[0] === '413.3'
    && f.ouv.conf === 'gout_av non' && JSON.stringify(rappels(f.ouv)) === JSON.stringify([SIGNALER]) && f.ouv.ecarts.indexOf(SIGNALER) >= 0 && !orph(f.ouv)
    && f.cro.conf === 'gout_av non' && f.cro.anoms === 'ep-puits:d' && !rappels(f.cro).length && orph(f.cro) === 1, '170 dossier non signé fait quand le nom '
    + 'était jugé comme un puits, l\'anomalie « rejet dans un puits » modifiée (localisation) : à l\'ouverture, ligne sous « Milieu naturel », « non », '
    + 'et le rappel de l\'anomalie que le croquis ne produit plus (échoue sur la première reprise de m194 : aucun rappel) ; croquis rouvert, l\'anomalie gardée '
    + 'et signalée (rappel de A1), sans le rappel d\'avant (' + vu(f.avant) + ' ; ' + vu(f.ouv) + ' ; ' + vu(f.cro) + ')');
  /* 171 (m194, après la vérification de la seconde reprise) : comme 167, l'anomalie « rejet dans un puits » supprimée à la main (« Supprimer »
     de sa fiche) après le rappel : rappel effacé, « oui », « Conformes », sans rouvrir le croquis */
  f = (await constatVu('171', O('Puits'), L, '', false, false, {complet: true, fin: async p => {
    const r = {}; await renommer(p); r.ouv = await lire(p);
    await p.evaluate(() => { const v = window.__VT.S.visites[0], a = window.__VT.S.anoms.find(x => x.visiteId === v.id);
      location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/a/' + a.id; });
    await p.waitForSelector('[data-act="del-anom"]'); await C.pause(p, 300); await p.click('[data-act="del-anom"]');
    await p.waitForSelector('#modal-root .m-foot [data-mi="1"]'); await C.pause(p, 500); await p.click('#modal-root .m-foot [data-mi="1"]');
    await p.waitForFunction(() => !window.__VT.S.anoms.length, null, {timeout: 8000}); await C.pause(p, 500);
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
    await p.waitForSelector('.croq-fill'); await resume(p); r.sup = await lire(p); return r; }})).fin;
  R.ok(f.ouv.conf === 'gout_av non' && JSON.stringify(rappels(f.ouv)) === JSON.stringify([RETIRER]) && f.ouv.ecarts.indexOf(RETIRER) >= 0
    && oui(f.sup) && !rappels(f.sup).length && f.sup.ecarts.indexOf(RETIRER) < 0, '171 dossier non signé fait quand le nom était jugé comme un '
    + 'puits, l\'anomalie « rejet dans un puits » supprimée à la main après le rappel : plus de rappel, ni avant la signature ni à l\'écran, « oui », '
    + '« Conformes », sans rouvrir le croquis (échoue avant : le rappel restait jusqu\'à la réouverture du croquis ou de l\'étude) (' + vu(f.ouv)
    + ' ; ' + vu(f.sup) + ')');
}
/* 187 à 191 (m216, Q24 a du 20 déc. 2026 : rien n'est déclaré conforme d'office tant qu'une anomalie du croquis reste à arbitrer, même croquis
   désactivé ou absent) : descente avant reliée à un étang aux EP non conformes, case « Milieu naturel », anomalie mise « À arbitrer » dans
   Contrôles. Lectures de lirePuits (formulaire complet), lecture de l'arbitrage gardée avec le dossier (v.croqArb, dans la visite et dans la
   base) et arbitrage vu à la signature (c.fige.arbitrer : nombre et lignes). Rappels avant la signature (constatIssues) : celui du croquis
   désactivé (RD) ou absent (RA), « Conclusion non précisée », « déclarée conforme alors qu'une anomalie reste à arbitrer » (RLIG). T6 (ligne
   EP posée sur « Puits », m193) : 154 à 165, témoins */
async function arbitrageGarde(){
  const E0 = {nom: 'Étang', ab: 'Ét', art: 'l\'', ep: 'nc', cst: 'MILIEU'}, ARB = {'ep-exu:d': {st: 'arbitrer'}}, L = [['Le', 'd', 'E']];
  const O = q => [['d', 'descente', 0, 0, {cote: 'avant', visitable: 'oui'}], ['E', 'exutoire', 0, -5, Object.assign({}, E0, q)]];
  const OUI = '[data-act="c-conf"][data-row="gout_av"][data-v="oui"]';
  const resume = p => p.waitForFunction(() => window.__VT.VC_RESUMES.has(window.__VT.S.visites[0].id)).then(() => C.pause(p, 300));
  const lire = async (p, sm) => Object.assign(await lirePuits(p, sm), await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0], g = (v.constat || {}).fige;
    await T.flushSaves(); const d = await T.DB.get('visites', v.id), k = x => x == null ? null : JSON.stringify(x);
    return {garde: k(v.croqArb), base: k(d && d.croqArb), fige: g && g.arbitrer ? JSON.stringify({n: g.arbitrer.n, lignes: g.arbitrer.lignes}) : null}; }));
  const RD = 'Le croquis de terrain, désactivé dans les Réglages, laisse une anomalie « à arbitrer », hors du dossier tant qu\'elle n\'est pas retenue : '
    + 'réactivez-le pour en décider (Contrôles).';
  const RA = 'Le croquis de terrain, dont le module n\'est pas chargé sur cet appareil, laisse une anomalie « à arbitrer », hors du dossier tant '
    + 'qu\'elle n\'est pas retenue : décidez-en dans le croquis (Contrôles).';
  const RLIG = 'Gouttière(s) avant : déclarée conforme alors qu\'une anomalie reste à arbitrer : décidez dans le croquis (Contrôles).', NONP = 'Conclusion non précisée.';
  const rap = e => (e.issues || []).filter(t => /^Le croquis de terrain|^Conclusion non précisée|arbitrer/.test(t));
  const vu = e => JSON.stringify({pret: e.pret, signe: e.signe, conf: e.conf, auto: e.auto, concl: e.concl, why: e.why, pdf: e.pdf.gout_av, rap: rap(e),
    garde: e.garde, base: e.base, fige: e.fige});
  /* lecture gardée : n anomalies à arbitrer, sur la ligne « Gouttière(s) avant » (n = 1) ou sur aucune (n = 0), révision du plan lu notée, la
     même dans la visite et dans la base */
  const garde = (e, n) => { try { const x = JSON.parse(e.garde); return e.garde === e.base && x.n === n && JSON.stringify(x.lignes) === (n ? '["gout_av"]' : '[]')
    && x.rev > 0; } catch (err){ return false; } };
  /* à arbitrer : ni « oui » ni « non », conclusion proposée et retenue vides, croix sous « Milieu naturel » seule */
  const vide = e => e.conf === 'gout_av -' && e.auto === '' && e.concl === '' && e.pdf.gout_av === '413.3';
  /* « oui », conclusion c, croix sous « Milieu naturel » et sous « Oui » */
  const oui = (e, c) => e.conf === 'gout_av oui' && e.auto === c && e.concl === c && e.pdf.gout_av === '413.3 505.8';
  const sans = e => Array.isArray(e.why) && !e.why.length, a = (e, t) => rap(e).indexOf(t) >= 0;
  let f = (await constatVu('187', O(), L, '', false, false, {complet: true, decisions: ARB, fin: async p => {
    const r = {actif: await lire(p)};
    await reglageCroquis(p, false); r.des = await lire(p);
    await p.click(OUI); await C.pause(p, 500); r.oui = await lire(p); await p.click(OUI); await C.pause(p, 500);
    await reglageCroquis(p, true); await resume(p); r.abs = await lire(p, true); r.re = await lire(p);
    await reglageCroquis(p, false); await signerAffiche(p); r.sD = await lire(p);
    await reglageCroquis(p, true); await resume(p); r.sA = await lire(p); r.sX = await lire(p, true);
    return r; }})).fin;
  R.ok(f.actif.pret && vide(f.actif) && garde(f.actif, 1) && !f.des.pret && vide(f.des) && a(f.des, RD) && a(f.des, NONP) && !a(f.des, RA)
    && f.oui.conf === 'gout_av oui' && a(f.oui, RLIG), '187 (T1) ligne EP posée par le croquis sur « Milieu naturel », anomalie à arbitrer, résumé fait '
    + 'croquis activé (lecture gardée avec le dossier), puis croquis désactivé dans les Réglages : ligne ni « oui » ni « non », conclusion proposée vide, '
    + 'croix sous « Milieu naturel » seule, rappels « ' + RD + ' » et « ' + NONP + ' » ; « Oui » fixé à la main : rappel « ' + RLIG + ' » (échoue sur '
    + 'e0db980 : « oui », « Conformes », sans rappel) (' + vu(f.actif) + ' ; ' + vu(f.des) + ' ; ' + vu(f.oui) + ')');
  R.ok(!f.abs.pret && vide(f.abs) && a(f.abs, RA) && !a(f.abs, RD) && a(f.abs, NONP) && f.re.pret && vide(f.re) && garde(f.re, 1), '188 (T2) croquis absent '
    + '(module retiré le temps de la lecture, croquis activé dans les Réglages) : la même chose, rappel « ' + RA + ' » (échoue sur e0db980) ; module '
    + 'remis : comme croquis activé (garde) (' + vu(f.abs) + ' ; ' + vu(f.re) + ')');
  R.ok(f.sD.signe && !f.sD.pret && vide(f.sD) && f.sD.fige === '{"n":1,"lignes":["gout_av"]}' && sans(f.sD) && f.sA.signe && f.sA.pret && vide(f.sA)
    && sans(f.sA) && f.sX.signe && !f.sX.pret && vide(f.sX) && sans(f.sX), '189 (T5) signé croquis désactivé : conformité et conclusion attestées vides, '
    + 'croix sous « Milieu naturel » seule, arbitrage vu à la signature gardé (c.fige.arbitrer) ; croquis réactivé, puis absent : rien de « changé » '
    + '(échoue sur e0db980 : « oui » et « Conformes » attestés) (' + vu(f.sD) + ' ; ' + vu(f.sA) + ' ; ' + vu(f.sX) + ')');
  /* 190 (T3, D4) : l'arbitrage tranché dans Contrôles (croquis rouvert et refermé : résumé suivant), puis croquis absent, puis désactivé : la
     ligne suit la décision, comme croquis activé ; la lecture gardée, remplacée, n'a plus rien à arbitrer */
  const decider = async (p, d) => {
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]');
    await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400);
    await p.evaluate(d => { const ed = window.__vcEd, S = ed.etat; S.doc.decisions['ep-exu:d'] = d; ed.synchroniser(); S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }, d);
    await C.pause(p, 500); await C.fermerCroquis(p); await C.pause(p, 600);
    await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
    await p.waitForSelector('.croq-fill'); await resume(p); };
  /* réserve choisie pour l'anomalie retenue, déjà au dossier (comme la puce « Réserve » de Contrôles ou de l'éditeur de l'anomalie : nc,
     natChoix) */
  const reserve = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0], a = T.S.anoms.find(x => x.visiteId === v.id && x.croquis && /^ep-exu:/.test(x.croquis.cle));
    if (a){ a.nc = false; a.natChoix = true; await T.DB.put('anomalies', a); } T.VC_RESUMES.delete(v.id); T.render(); }).then(() => resume(p));
  const DEC = [['écartée dans Contrôles', p => decider(p, {st: 'ecartee'}), e => oui(e, 'conformes')],
    ['retenue dans Contrôles', p => decider(p, {st: 'retenue'}), e => e.conf === 'gout_av non' && e.auto === 'non_conformes' && e.concl === 'non_conformes' && e.pdf.gout_av === '413.3 531.3'],
    ['retenue, puis mise en réserve au dossier (comme la puce « Réserve »)', reserve, e => oui(e, 'reserves')]];
  f = (await constatVu('190', O(), L, '', false, false, {complet: true, decisions: ARB, fin: async p => {
    const r = {};
    for (const [k, geste] of DEC){ await geste(p); const x = {a: await lire(p), x: await lire(p, true)}; await reglageCroquis(p, false); x.b = await lire(p);
      await reglageCroquis(p, true); await resume(p); r[k] = x; }
    return r; }})).fin;
  const meme = (e, g) => ['conf', 'auto', 'concl'].every(k => e[k] === g[k]) && e.pdf.gout_av === g.pdf.gout_av;
  DEC.forEach(([k, geste, att]) => { const e = f[k];
    R.ok(e.a.pret && att(e.a) && garde(e.a, 0) && !e.x.pret && meme(e.x, e.a) && !a(e.x, RA) && !e.b.pret && meme(e.b, e.a) && !a(e.b, RD), '190 (T3) anomalie '
      + k + ' après la lecture gardée, puis croquis absent, puis désactivé : la ligne suit la décision, comme croquis activé, sans rappel ; '
      + 'lecture gardée remplacée, plus rien à arbitrer (échoue sur e0db980 : aucune lecture gardée) (' + vu(e.a) + ' ; ' + vu(e.x) + ' ; ' + vu(e.b) + ')'); });
  /* 191 (T4, témoins) : rien à arbitrer (étang aux EP conformes), croquis activé, absent, désactivé : « oui », « Conformes », aucune lecture
     écrite ; dossier sans lecture gardée (pas rouvert croquis activé depuis m216 : lecture retirée, simulé), croquis désactivé, puis absent :
     comme avant m216 (limite de D2) */
  f = (await constatVu('191', O({ep: 'conforme'}), L, '', false, false, {complet: true, fin: async p => {
    const r = {a: await lire(p), x: await lire(p, true)}; await reglageCroquis(p, false); r.b = await lire(p); return r; }})).fin;
  const g = (await constatVu('191 sans lecture', O(), L, '', false, false, {complet: true, decisions: ARB, fin: async p => {
    await reglageCroquis(p, false);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; delete v.croqArb; await T.flushSaves(); await T.DB.put('visites', v); T.render(); });
    await C.pause(p, 500); return {b: await lire(p), x: await lire(p, true)}; }})).fin;
  R.ok(f.a.pret && !f.x.pret && !f.b.pret && [f.a, f.x, f.b].every(e => oui(e, 'conformes') && !rap(e).length && e.garde === null && e.base === null)
    && [g.b, g.x].every(e => !e.pret && oui(e, 'conformes') && !rap(e).length && e.garde === null && e.base === null), '191 (T4, témoins) rien à arbitrer : '
    + '« oui », « Conformes », croquis activé, absent, désactivé, aucune lecture écrite ; dossier sans lecture gardée, croquis désactivé, puis absent : '
    + 'comme avant m216 (' + [f.a, f.x, f.b, g.b, g.x].map(vu).join(' ; ') + ')');
  /* 192 (T1, reprise de m216) : lecture écrite après le dernier export de l'étude (dossier dessiné avant m216, sans lecture gardée ; étude
     exportée, simulée comme exportEtude ; puis constat affiché croquis activé) : l'étude est marquée « modifications non exportées », pour que
     la sauvegarde suivante emporte la lecture ; la date du dossier ne change pas. Témoin : lecture inchangée au résumé suivant, étude non
     marquée */
  const exporte = (p, sansLecture) => p.evaluate(async sl => { const T = window.__VT, v = T.S.visites[0], e = T.S.etude;
    if (sl){ delete v.croqArb; await T.flushSaves(); await T.DB.put('visites', v); }
    e.lastExportAt = new Date(Date.now() - 1000).toISOString(); e.updatedAt = e.lastExportAt; await T.DB.put('etudes', e);
    const d0 = v.updatedAt; T.VC_RESUMES.delete(v.id); T.render(); return d0; }, !!sansLecture);
  const marque = (p, d0) => p.evaluate(async d0 => { const T = window.__VT, v = T.S.visites[0], e = T.S.etude; await T.flushSaves();
    const de = await T.DB.get('etudes', e.id), dv = await T.DB.get('visites', v.id);
    return {garde: JSON.stringify(v.croqArb), base: JSON.stringify(dv && dv.croqArb), marque: e.updatedAt > e.lastExportAt,
      marqueBase: !!de && de.updatedAt > de.lastExportAt, date: v.updatedAt === d0 && !!dv && dv.updatedAt === d0}; }, d0);
  const h = (await constatVu('192', O(), L, '', false, false, {complet: true, decisions: ARB, fin: async p => {
    const r = {}; let d0 = await exporte(p); await resume(p); r.meme = await marque(p, d0);
    d0 = await exporte(p, true); await resume(p); r.neuve = await marque(p, d0);
    await p.evaluate(() => { location.hash = '#/e/' + window.__VT.S.visites[0].etudeId; }); await p.waitForSelector('#lp-stats .exp-state');
    r.page = await p.$eval('#lp-stats .exp-state', x => x.textContent); return r; }})).fin;
  R.ok(garde(h.meme, 1) && !h.meme.marque && !h.meme.marqueBase && h.meme.date && garde(h.neuve, 1) && h.neuve.marque && h.neuve.marqueBase && h.neuve.date
    && /, modifications non exportées$/.test(h.page), '192 (T1, reprise) lecture gardée écrite après le dernier export de l\'étude (dossier sans lecture, '
    + 'constat affiché croquis activé) : étude marquée « modifications non exportées », date du dossier inchangée ; lecture inchangée au résumé suivant : '
    + 'étude non marquée (témoin) (échoue sur la première version de m216 : étude non marquée) (' + JSON.stringify(h) + ')');
}
/* 143 (m157) : rappels « déclarée conforme alors que… » avant la signature (constatIssues), mot pour mot ; dossier fictif visité, lignes
   « WC » et « Gouttière(s) avant » comptées, raccordées au réseau EU départemental et déclarées conformes à la main ; anomalie fictive
   non conforme saisie à la main sur la ligne « WC » */
async function rappelConforme(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    const lu = await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; v.constat = T.constatEval(v, []).c;
      v.constat.rows.forEach(x => { if (x.id === 'wc' || x.id === 'gout_av'){ x.nb = '1'; x.raccord = 'EU_D'; x.methodes = ['visuel']; x.conforme = 'oui'; } });
      T.S.anoms.push({id: 'a-m157', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', installation: 'wc', categorie: 'autre', nc: true,
        observation: 'WC : fuite au pied de la cuvette (anomalie fictive)', preconisation: '', photos: [], photoNonRequise: true,
        createdAt: '2026-11-23T08:00:00.000Z', updatedAt: '2026-11-23T08:00:00.000Z'});
      return T.constatIssues(v, T.S.anoms.filter(a => a.visiteId === v.id)).filter(t => /déclarée conforme/.test(t)); });
    const WC = 'WC : déclarée conforme alors qu\'une anomalie liée est une non-conformité.';
    const GA = 'Gouttière(s) avant : déclarée conforme alors que son raccordement (réseau eu départemental) ne l\'est pas.';
    R.ok(lu.indexOf(WC) >= 0 && !lu.some(t => /alors que une/.test(t)), '143 ligne déclarée conforme avec une anomalie liée non conforme : « ' + WC
      + ' » (échoue sur c5f8caf : « alors que une ») (lu : ' + JSON.stringify(lu) + ')');
    R.ok(lu.indexOf(GA) >= 0, '143 témoin, raccordement qui ne l\'est pas : « ' + GA + ' » (lu : ' + JSON.stringify(lu) + ')');
  } catch (err){ R.ok(false, '143 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '143 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* 144 à 153 (m175 ; M5 de la relecture de m174) : message « Plan coupé » de la fin de l'export de l'étude (avisPlansCoupes) et drapeaux
   de vcPlansPdf (coupe, renvoiApercu, renvoiReglages). D1 est dessiné par l'éditeur, sans fond, autour du centre de la vue ; chaque cas
   règle ensuite la base (échelle du dossier, échelle propre de l'avant-projet, tracé te de D2), lance l'export (enregistrement simulé) et
   note les messages de #toast pendant l'export */
async function planCoupe(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const v0 = await C.vue(p), cx = v0.cx, cy = v0.cy;
    const els = [C.P('w', 'wc', cx, cy + 4), C.P('B', 'boite', cx, cy, {res: 'EU'})], I = C.index(els);
    els.push(C.L('t', 'tr', ['w', 'B'], I, {res: 'EU'}), C.L('tp', 'tr', ['B', [cx + 30, cy]], I, {res: 'EU', st: 'projet'}));
    const te = C.L('te', 'tr', ['w', [cx - 30, cy + 4]], I, {res: 'EU'});
    await C.injecter(p, {el: els, echelle: 100});
    await p.evaluate(() => { const S = window.__vcEd.etat; S.doc.rev = (S.doc.rev || 0) + 1; window.__vcEd.enregistrer(); });
    await C.fermerCroquis(p);
    /* un cas : échelle du dossier (100 ou 0), doc.plans ({avp: {echelle: 100}} ou null), te pour D2 ; puis l'export, les messages
       « Plan coupé » notés et les drapeaux lus par vcPlansPdf (liste : les anomalies du dossier ; les drapeaux n'en dépendent pas) */
    const exporter = (echelle, plans, avecTe) => p.evaluate(async ([echelle, plans, te]) => {
      const T = window.__VT, v = T.S.visites[0]; await T.flushSaves();
      const d = await T.DB.get('plans', v.id); d.echelle = echelle; d.plans = plans;
      d.el = d.el.filter(e => e.id !== 'te'); if (te) d.el.push(te);
      await T.DB.put('plans', d);
      const vus = [], noter = r => { if (r.addedNodes.length) vus.push(Array.from(r.addedNodes).map(x => x.textContent).join('').trim()); };
      const mo = new MutationObserver(L => L.forEach(noter)), S0 = window.__VT_SAVE; let ok = null;
      mo.observe(document.querySelector('#toast'), {childList: true});
      window.__VT_SAVE = async () => true;
      try { ok = await T.exportEtude(); } finally { window.__VT_SAVE = S0; mo.takeRecords().forEach(noter); mo.disconnect(); }
      const pls = await T.vcPlansPdf(v, T.S.anoms.filter(a => a.visiteId === v.id));
      return {ok, n: v.numero, coupes: vus.filter(t => /^Plan coupé/.test(t)),
        drapeaux: JSON.stringify({coupe: pls.coupe, renvoiApercu: pls.renvoiApercu, renvoiReglages: pls.renvoiReglages})};
    }, [echelle, plans, avecTe ? te : null]);
    const unSeul = (r, t) => r.ok === true && r.coupes.length === 1 && r.coupes[0] === t;
    const vu = r => ' (lu : ' + JSON.stringify(r.coupes) + (r.ok === true ? '' : ' ; export : ' + JSON.stringify(r.ok)) + ')';
    const r1 = await exporter(100, null, false), n1 = r1.n;
    const T144 = 'Plan coupé pour 1 dossier (' + n1 + ') : vérifiez l\'échelle (Réglages du croquis) et qu\'aucun objet n\'a été posé loin du branchement.';
    R.ok(unSeul(r1, T144), '144 témoin, D1 au 1/100, avant-projet sans échelle propre (seul l\'avant-projet est coupé) : « ' + T144 + ' », mot pour mot' + vu(r1));
    const F145 = '{"coupe":true,"renvoiApercu":false,"renvoiReglages":true}';
    R.ok(r1.drapeaux === F145, '145 même cas, drapeaux de vcPlansPdf : ' + r1.drapeaux + (r1.drapeaux === F145 ? '' : ' (attendu ' + F145 + ')'));
    const r2 = await exporter(0, null, false);
    R.ok(r2.ok === true && !r2.coupes.length, '146 témoin, D1 en automatique, avant-projet sans échelle propre : export réussi, aucun « Plan coupé »' + vu(r2));
    const F147 = '{"coupe":false,"renvoiApercu":false,"renvoiReglages":false}';
    R.ok(r2.drapeaux === F147, '147 même cas, drapeaux de vcPlansPdf : ' + r2.drapeaux + (r2.drapeaux === F147 ? '' : ' (attendu ' + F147 + ')'));
    const r3 = await exporter(0, {avp: {echelle: 100}}, false), n3 = r3.n;
    const T148 = 'Plan coupé pour 1 dossier (' + n3 + ') : vérifiez l\'échelle de l\'avant-projet (aperçu du plan) et qu\'aucun objet n\'a été posé loin du '
      + 'branchement.';
    R.ok(unSeul(r3, T148), '148 D1 en automatique, avant-projet à son échelle propre 1/100 : « ' + T148 + ' », mot pour mot' + vu(r3));
    const F149 = '{"coupe":true,"renvoiApercu":true,"renvoiReglages":false}';
    R.ok(r3.drapeaux === F149, '149 même cas, drapeaux de vcPlansPdf : ' + r3.drapeaux + (r3.drapeaux === F149 ? '' : ' (attendu ' + F149 + ')'));
    const r4 = await exporter(100, {avp: {echelle: 100}}, true), n4 = r4.n;
    const T150 = 'Plan coupé pour 1 dossier (' + n4 + ') : vérifiez l\'échelle (Réglages du croquis ; aperçu du plan pour l\'avant-projet du dossier ' + n4
      + ') et qu\'aucun objet n\'a été posé loin du branchement.';
    R.ok(unSeul(r4, T150), '150 D2 au 1/100, avant-projet à son échelle propre 1/100 (les deux plans coupés) : « ' + T150 + ' », mot pour mot' + vu(r4));
    const F151 = '{"coupe":true,"renvoiApercu":true,"renvoiReglages":true}';
    R.ok(r4.drapeaux === F151, '151 même cas, drapeaux de vcPlansPdf : ' + r4.drapeaux + (r4.drapeaux === F151 ? '' : ' (attendu ' + F151 + ')'));
    /* 152 : la phrase seule, sur six listes ; fonction absente : null, un échec sans exception. Les deux dernières (M1 de la relecture de
       m175) : un mélange de huit dossiers, dont la liste de l'aperçu ne garde que ses cinq premiers numéros ; un dossier sans l'un ni
       l'autre, lu comme Réglages du croquis : avec un avant-projet à échelle propre, le message renvoie donc aux deux lieux */
    const lus = await p.evaluate(() => { const T = window.__VT; if (typeof T.avisPlansCoupes !== 'function') return null;
      const c = (numero, apercu, reglages) => ({numero, apercu, reglages});
      return [T.avisPlansCoupes([]), T.avisPlansCoupes([c('3', true, false), c('8', true, false)]),
        T.avisPlansCoupes([c('2', false, true), c('5', true, false), c('9', true, true)]),
        T.avisPlansCoupes(['1', '2', '3', '4', '5', '6', '7'].map(k => c(k, false, true))),
        T.avisPlansCoupes([c('1', false, true)].concat(['2', '3', '4', '5', '6', '7', '8'].map(k => c(k, true, false)))),
        T.avisPlansCoupes([c('4', false, false), c('6', true, false)])]; });
    const A152 = ['',
      'Plan coupé pour 2 dossiers (3, 8) : vérifiez l\'échelle des avant-projets (aperçu du plan) et qu\'aucun objet n\'a été posé loin du branchement.',
      'Plan coupé pour 3 dossiers (2, 5, 9) : vérifiez l\'échelle (Réglages du croquis ; aperçu du plan pour les avant-projets des dossiers 5, 9) et '
        + 'qu\'aucun objet n\'a été posé loin du branchement.',
      'Plan coupé pour 7 dossiers (1, 2, 3, 4, 5) : vérifiez l\'échelle (Réglages du croquis) et qu\'aucun objet n\'a été posé loin du branchement.',
      'Plan coupé pour 8 dossiers (1, 2, 3, 4, 5) : vérifiez l\'échelle (Réglages du croquis ; aperçu du plan pour les avant-projets des dossiers '
        + '2, 3, 4, 5, 6) et qu\'aucun objet n\'a été posé loin du branchement.',
      'Plan coupé pour 2 dossiers (4, 6) : vérifiez l\'échelle (Réglages du croquis ; aperçu du plan pour l\'avant-projet du dossier 6) et '
        + 'qu\'aucun objet n\'a été posé loin du branchement.'];
    R.ok(JSON.stringify(lus) === JSON.stringify(A152), '152 avisPlansCoupes, six listes (vide ; deux avant-projets à échelle propre ; mélange, le '
      + 'dossier 9 aux deux lieux ; sept dossiers, cinq numéros ; mélange de huit dossiers, cinq numéros dans chaque liste ; dossier 4 sans lieu, '
      + 'lu comme Réglages du croquis) : ' + (lus ? JSON.stringify(lus) : 'fonction absente')
      + (JSON.stringify(lus) === JSON.stringify(A152) ? '' : ' (attendu ' + JSON.stringify(A152) + ')'));
  } catch (err){ R.ok(false, '144 à 153 exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, '153 : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- m249 : saisie du constat, rien de saisi ni de signé n'est perdu ou faussé par un toucher (T3 : glissade.js ; T5 : sorties.js) ---------- */
/* constat du dossier affiché ; geste qui le redessine, attendu : une marque posée sur les signatures (propriété du nœud : la mise à jour en place, m261, la garde), que le rendu ôte */
const auConstat = async (p, o) => { await p.evaluate(o => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; if (o && !v.constat) v.constat = T.constatEval(v, []).c; Object.assign(v, o && o.v); Object.assign(v.constat || {}, o && o.c);
    ((o && o.lignes) || []).forEach(x => Object.assign(v.constat.rows.find(r => r.id === x.id), x)); location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; T.render(); }, o || null);
  await p.waitForSelector('[data-act="c-conf"][data-row="wc"]'); await C.pause(p, 600); };
const marquer = p => p.evaluate(() => { const s = document.querySelector('.sigs'); if (s) s.m249 = '1'; });
const redessine = async (p, fn) => { await marquer(p); await fn();
  await p.waitForFunction(() => { const s = document.querySelector('.sigs'); return !!s && !s.m249; }, null, {timeout: 10000}); };
/* 500 ms avant chaque toucher : plus vite, la page défilée amène la ligne suivante sous le même point et ce second toucher est ignoré (m250) */
const toucheConf = (p, id, v) => redessine(p, async () => { await C.pause(p, 500); await p.tap('[data-act="c-conf"][data-row="' + id + '"][data-v="' + v + '"]'); });
/* croix des rangées labs au PDF du constat, page 1 (libellé à x 70,8, entier ou son début s'il passe à la ligne ; colonne : l'en-tête « Oui » ou « Non »
   le plus proche au-dessus) : Oui, Non, - (rangée sans croix) ou absente */
const croixLignes = async (p, labs, o) => { const L = (await C.relevePdf(p, o)).filter(x => x[0] === 't' && x[1] === 1);
  return labs.map(lab => { const r = L.find(x => Math.abs(x[2] - 70.8) < 0.01 && lab.indexOf(x[4]) === 0 && x[4].length >= Math.min(lab.length, 15)); if (!r) return 'absente';
    const X = L.filter(x => x[4] === 'X' && Math.abs(x[3] - r[3]) < 8);
    return ['Oui', 'Non'].filter(h => { const t = L.filter(x => x[4] === h && x[3] < r[3]).pop(); return !!t && X.some(x => Math.abs(x[2] - t[2]) < 3); }).join('+') || '-'; }); };
/* T1 (D1, D2) : « Oui » ou « Non » touché sur une ligne sans nombre : le nombre passe à 1 ; retiré, le nombre reste ; nombre effacé ou à 0, réponse gardée : rappel */
const T1_LIGNES = [['wc', 'WC'], ['lavelinge', 'Lave-linge'], ['evier', 'Évier'], ['sdb', 'Salle de bain (douche ou baignoire et lavabo)'], ['cuisine', 'Cuisine (évier, lave-vaisselle)'],
  ['siphon', 'Siphon de garage'], ['gout_av', 'Gouttière(s) avant'], ['gout_ar', 'Gouttière(s) arrière'], ['grilles', 'Grilles'], ['siphon_sol', 'Siphon de sol']];
async function ouiNonSansNombre(){
  const t = 'm249 T1 ', A = await C.ouvrir(), p = A.p;
  /* état des lignes L ([id, libellé]) : nombre (celui du champ s'il diffère), réponse, rappel « nombre non précisé », croix au PDF ; conclusion proposée */
  const lire = async L => { const x = await croixLignes(p, L.map(l => l[1])), e = await p.evaluate(ids => { const T = window.__VT, v = T.S.visites[0], E = T.constatEval(v, []), R = [...document.querySelectorAll('.issues li')].map(x => x.textContent);
      return {concl: E.auto || '-', l: ids.map(id => { const r = v.constat.rows.find(x => x.id === id), n = String(r.nb || ''), ch = document.querySelector('[data-cr="nb"][data-row="' + id + '"]').value;
        return [(n || 'vide') + (ch === n ? '' : ' (champ ' + ch + ')'), r.conforme || '-', R.indexOf(r.label + ' : nombre non précisé.') >= 0 ? 'rappel' : '-']; })}; }, L.map(l => l[0]));
    return {concl: e.concl, l: e.l.map((y, i) => y.concat(x[i]).join(' '))}; };
  const nombre = v => async L => { for (const [id] of L) await p.fill('[data-cr="nb"][data-row="' + id + '"]', v); await redessine(p, () => p.evaluate(() => { window.__VT.render(); })); };
  const repond = v => async L => { for (const [id] of L) await toucheConf(p, id, v); };
  const suite = async (nom, L, P) => { for (const [quoi, fn, att, concl] of P){ for (const f of [].concat(fn)) await f(L); if (!att) continue;
      const e = await lire(L), d = e.l.map((x, i) => x === att ? '' : L[i][1] + ' : ' + x).filter(Boolean);
      R.ok(!d.length && e.concl === concl, t + nom + quoi + ' : ' + L.length + ' lignes [nombre, réponse, rappel, croix au PDF] ' + att + ', conclusion proposée ' + concl
        + (d.length || e.concl !== concl ? ' (obtenu : conclusion ' + e.concl + (d.length ? ' ; ' + d.length + ' lignes, dont ' + d.slice(0, 2).join(' | ') : '') + ')' : '')); } };
  try {
    await C.etudeEtDossier(p); await auConstat(p);
    await p.tap('[data-act="c-addrow"][data-g="EP"]'); await p.fill('#m-lab', 'Fontaine'); await redessine(p, () => p.tap('#modal-root button.primary'));
    const L = T1_LIGNES.concat([[await p.evaluate(() => (window.__VT.S.visites[0].constat.rows.find(r => !r.std) || {}).id), 'Fontaine']]);
    await suite('', L, [['', nombre('')], ['« Oui » touché, ligne sans nombre', repond('oui'), '1 oui - Oui', 'conformes'], ['« Oui » retiré : le nombre reste', repond('oui'), '1 - - -', '-'],
      ['« Non » touché', [nombre(''), repond('non')], '1 non - Non', 'non_conformes'], ['nombre effacé, « Non » gardé', nombre(''), 'vide non rappel absente', 'non_conformes'],
      ['nombre à 0, « Non » gardé', nombre('0'), '0 non rappel absente', 'non_conformes'], ['« Oui » touché sur 0', repond('oui'), '1 oui - Oui', 'conformes'],
      ['nombre effacé, « Oui » gardé', nombre(''), 'vide oui rappel absente', 'conformes'], ['(témoin) « Oui » retiré, nombre effacé : il reste vide', repond('oui'), 'vide - - absente', '-'],
      ['(témoin) nombre 3 puis « Non »', [nombre('3'), repond('non')], '3 non - Non', 'non_conformes'], ['(témoin) « Non » retiré', repond('non'), '3 - - -', '-'],
      ['(témoin) nombre effacé, sans réponse', nombre(''), 'vide - - absente', '-']]);
    const L2 = [L[0], L[8]], P2 = [['« Non » touché, ligne sans nombre', [nombre(''), repond('non')], '1 non - Non', 'non_conformes'], ['nombre effacé, « Non » gardé', nombre(''), 'vide non rappel absente', 'non_conformes'], ['', repond('non')]];
    await C.formeConstat(p, 'complet'); await suite('formulaire complet, ', L2, P2.slice(0, 1).concat(P2.slice(2))); await C.formeConstat(p, '');
    await reglageCroquis(p, false); await suite('croquis désactivé, ', L2, P2); await reglageCroquis(p, true);
    await redessine(p, () => p.evaluate(() => { Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true}); window.__VT.render(); })); await suite('croquis absent, ', L2, P2);
  } catch (err){ R.ok(false, t + 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, t + ': aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
  /* lignes venues du croquis (WC, bidet) : nombre effacé par le technicien, puis « Non » ; nombre changé, puis « Oui » (témoin) ; raccordement du croquis gardé */
  const e = await constatVu(t + 'croquis', WC_BI, WC_BI_TR, '', false, false, {fin: async p => { const vu = [];
    const lignes = () => p.evaluate(() => window.__VT.S.visites[0].constat.rows.filter(r => r.raccord).map(r => [r.id, r.label, [r.nb || 'vide', r.conforme || '-', r.raccord].join(' ')])), L = await lignes();
    for (const [n, v] of [['', 'non'], ['2', 'oui']]){
      for (const [id] of L){ await p.fill('[data-cr="nb"][data-row="' + id + '"]', n); await toucheConf(p, id, v); }
      const x = await croixLignes(p, L.map(l => l[1])); vu.push((await lignes()).map((l, i) => l[1] + ' : ' + l[2] + ' ' + x[i]).join(' ; ')); }
    return vu; }}), F = e.fin || [];
  R.ok(F[0] === 'WC : 1 non EU_D Non ; Bidet : 1 non EU_D Non', t + 'lignes du croquis, nombre effacé puis « Non » : ' + F[0]);
  R.ok(F[1] === 'WC : 2 oui EU_D Oui ; Bidet : 2 oui EU_D Oui', t + '(témoin) lignes du croquis, nombre 2 puis « Oui » : ' + F[1]);
}
/* fenêtre du dessus : titre, paragraphes et boutons ('' : aucune) ; un toucher à côté d'elle (fond, au bord gauche de la tablette), passé le délai du double appui */
const fenetreVue = p => p.evaluate(() => { const w = [...document.querySelectorAll('#modal-root .modal-back')].pop(); return w ? [w.querySelector('.m-title'), ...w.querySelectorAll('.m-body p')].map(x => x ? x.textContent : '')
  .concat([...w.querySelectorAll('.m-foot .btn')].map(b => b.textContent).join(', ')).join('|') : ''; });
const fenetres = p => p.evaluate(() => document.querySelectorAll('#modal-root .modal-back').length);
const aCote = async p => { await C.pause(p, 500); const f = await p.evaluate(() => { const e = document.elementFromPoint(12, 400); return !!e && e.classList.contains('modal-back'); }); if (!f) throw new Error('pas de fond de fenêtre en (12, 400)');
  await p.touchscreen.tap(12, 400); await C.pause(p, 350); };
const retour = async p => { await p.evaluate(() => { history.back(); }); await C.pause(p, 350); }, echap = async p => { await p.keyboard.press('Escape'); await C.pause(p, 350); };
/* T2 (D3) : « Reprendre les anomalies pour les modifier » et « Sans objet » (boîte) ne remplacent pas une autre saisie sans le demander */
async function reprendreSansPerdre(){
  const t = 'm249 T2 ', A = await C.ouvrir(), p = A.p, SO = JSON.stringify(['distEU', 'distEP', 'coteEU', 'coteEP', 'profEU', 'profEP', 'teEU', 'teEP'].map(k => k + '=sans objet').sort());
  const QO = 'Remplacer vos observations ?|Le texte saisi sera remplacé par la liste des anomalies.|Annuler, Remplacer', QB = 'Remplacer les mesures de la boîte ?|Les mesures saisies seront remplacées par « sans objet ».|Annuler, Remplacer';
  /* le bouton act touché, passé le délai du double appui : la fenêtre ouverte, ou '' si l'écran s'est redessiné sans rien demander */
  const touche = async act => { await C.pause(p, 500); await marquer(p); await p.tap('[data-act="' + act + '"]');
    await p.waitForFunction(() => document.querySelector('#modal-root .modal-back') || !document.querySelector('.sigs').m249, null, {timeout: 10000}); return fenetreVue(p); };
  const maj = () => p.evaluate(() => window.__VT.S.visites[0].updatedAt);
  const obs = {act: 'c-obs-fill', q: QO, poser: x => redessine(p, () => p.evaluate(x => { const T = window.__VT; T.S.visites[0].constat.observations = x; T.render(); }, x)), lire: () => p.evaluate(() => window.__VT.S.visites[0].constat.observations)};
  const boite = {act: 'c-boite-so', q: QB, poser: x => redessine(p, () => p.evaluate(x => { const T = window.__VT; T.S.visites[0].constat.boite = JSON.parse(JSON.stringify(x)); T.render(); }, x)),
    lire: () => p.evaluate(() => { const b = window.__VT.S.visites[0].constat.boite; return JSON.stringify(Object.keys(b).map(k => k + '=' + b[k]).sort()); })};
  const direct = async (o, nom, x, att) => { await o.poser(x); const f = await touche(o.act), v = await o.lire(); if (f) await echap(p);
    R.ok(!f && v === att, t + '(témoin) ' + nom + ' : rien n\'est demandé, le bouton écrit (' + (f ? 'fenêtre « ' + f + ' »' : v === att ? 'écrit' : 'obtenu ' + JSON.stringify(v)) + ')'); };
  /* fenêtre fermée sans « Remplacer » : la saisie et l'heure du dossier restent ; puis « Remplacer » */
  const demande = async (o, nom, x, att, sorties) => { await o.poser(x); const x0 = await o.lire(), m0 = await maj();
    for (const [par, fn] of sorties){ const f = await touche(o.act); if (f) await fn(); const v = await o.lire(), m = await maj(), n = await fenetres(p);
      R.ok(f === o.q && v === x0 && m === m0 && !n, t + nom + ', ' + par + ' : fenêtre « ' + o.q.split('|')[0] + ' », la saisie reste' + (f === o.q && v === x0 && m === m0 && !n ? '' : ' (obtenu : ' + JSON.stringify({f, saisie: v === x0 ? 'gardée' : 'remplacée', heure: m === m0 ? 'gardée' : 'changée', n}) + ')'));
      if (v !== x0) await o.poser(x); }
    const f = await touche(o.act); if (f) await redessine(p, () => p.tap('#modal-root .m-foot .primary')); const v = await o.lire(), n = await fenetres(p);
    R.ok(f === o.q && v === att && !n, t + nom + ', « Remplacer » : écrit' + (f === o.q && v === att && !n ? '' : ' (obtenu : ' + JSON.stringify({f, v: v === att ? 'écrit' : v, n}) + ')')); };
  const ANN = ['« Annuler »', () => p.tap('#modal-root [data-mi="0"]').then(() => C.pause(p, 350))], TOUT = [ANN, ['Échap', () => echap(p)], ['un toucher à côté', () => aCote(p)], ['Retour', () => retour(p)]];
  try {
    await C.etudeEtDossier(p);
    await constatAnomalie(p, ['cuisine'], {id: 'a-m249', observation: 'Évier : siphon fuyard', preconisation: 'Remplacer le siphon de l\'évier', localisation: 'Cuisine'});
    const P = await p.evaluate(() => document.querySelector('[data-cf="observations"]').placeholder);
    await direct(obs, 'observations vides', '', P); await direct(obs, 'observations faites d\'espaces', '  \n ', P); await direct(obs, 'observations égales au texte proposé', P, P);
    await direct(obs, 'observations égales au texte proposé, espaces et retours à la ligne en plus', '\n' + P.replace(/ /g, '  ') + ' \n', P);
    await demande(obs, 'observations différentes', 'Observation du technicien, à garder.', P, TOUT); await demande(obs, 'texte proposé complété à la main', P + ' ; revu sur place', P, [ANN]);
    await direct(boite, 'boîte vide', {}, SO); await direct(boite, 'boîte déjà « sans objet » (écriture de la main)', {distEU: 'Sans objet ', teEP: 'sans objet', profEP: ''}, SO);
    await demande(boite, 'distance saisie', {distEU: '0,80 m'}, SO, TOUT); await demande(boite, 'côté choisi', {coteEP: 'intérieur', distEU: 'sans objet'}, SO, [ANN]); await demande(boite, 'té saisi', {teEU: 'non'}, SO, [ANN]);
    for (const mode of ['désactivé', 'absent']){
      if (mode === 'désactivé') await reglageCroquis(p, false); else await redessine(p, () => p.evaluate(() => { Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true}); window.__VT.render(); }));
      await demande(obs, 'croquis ' + mode + ', observations différentes', 'Observation du technicien, à garder.', P, [ANN]); await demande(boite, 'croquis ' + mode + ', distance saisie', {distEP: '1,20 m'}, SO, [ANN]);
    }
  } catch (err){ R.ok(false, t + 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, t + ': aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}
/* T4 (D5) : chaque fenêtre de l'application qui se remplit : intacte, un toucher à côté la ferme, comme avant ; remplie (texte, choix, fichier, tracé), il ne la ferme
   plus et rien n'est perdu ; Échap et le retour de l'appareil la ferment, comme avant ; fenêtres sans saisie : fermées comme avant */
async function fenetresTouchees(){
  const t = 'm249 T4 ', A = await C.ouvrir(), p = A.p; let k = 0;
  const M = s => '#modal-root ' + s, val = s => () => p.evaluate(s => { const e = document.querySelector(s); return !e ? 'absent' : e.type === 'checkbox' || e.type === 'radio' ? String(e.checked) : e.getAttribute('aria-pressed') || e.value; }, M(s));
  const champ = (s, v) => ({dit: 'texte tapé (' + s + ')', fn: () => p.fill(M(s), v), lire: val(s), att: v}), coche = s => ({dit: 'choix coché (' + s + ')', fn: () => p.check(M(s)), lire: val(s), att: 'true'});
  const liste = (s, v) => ({dit: 'liste changée (' + s + ')', fn: () => p.selectOption(M(s), v), lire: val(s), att: v}), puce = s => ({dit: 'puce touchée (' + s + ')', fn: () => p.tap(M(s)), lire: val(s), att: 'true'});
  /* ouvrir : le geste qui ouvre la fenêtre ; gestes : ce qui la remplit, un par ouverture ; n0 : fenêtres ouvertes dessous (croquis de position) */
  const essai = async (nom, ouvrir, gestes, n0) => { n0 = n0 || 0;
    const ouvre = async () => { await ouvrir(); await p.waitForFunction(n => document.querySelectorAll('#modal-root .modal-back').length === n, n0 + 1, {timeout: 8000}); await C.pause(p, 120); };
    await ouvre(); await aCote(p); const b = await fenetres(p); if (b > n0) await echap(p);
    R.ok(b === n0, t + nom + ' (témoin) intacte, touchée à côté : fermée' + (b === n0 ? '' : ' (obtenu : ouverte)'));
    for (const g of gestes || []){ await ouvre(); await g.fn(); await C.pause(p, 100); await aCote(p); const c = await fenetres(p), v = c > n0 ? await g.lire() : 'perdu', par = k++ % 2 ? ['Retour', retour] : ['Échap', echap];
      if (c > n0) await par[1](p); const d = await fenetres(p);
      R.ok(c === n0 + 1 && v === g.att && d === n0, t + nom + ', ' + g.dit + ', touchée à côté : ouverte, rien de perdu ; ' + par[0] + ' la ferme' + (c === n0 + 1 && v === g.att && d === n0 ? '' : ' (obtenu : ' + (c > n0 ? 'ouverte' : 'fermée')
        + ', ' + JSON.stringify(v) + (d === n0 ? '' : ', encore ouverte après ' + par[0]) + ')')); } };
  const vers = async (h, s) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForSelector(s); await C.pause(p, 500); }, bouton = s => () => p.tap(s);
  const menu = (v, s) => async () => { await p.tap('[data-act="etude-menu"]'); await p.waitForSelector(M('[data-m="ch"][data-v="' + v + '"]')); await C.pause(p, 200); await p.tap(M('[data-m="ch"][data-v="' + v + '"]')); await p.waitForSelector(M(s)); };
  const encre = () => p.evaluate(() => { const c = document.querySelector('#modal-root canvas.sigpad'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; });
  try {
    await essai('« Nouvelle étude »', bouton('[data-act="etude-new"]'), [champ('#m-nom', 'Étude à garder')]);
    await C.etudeEtDossier(p);
    const E = await p.evaluate(() => { const v = window.__VT.S.visites[0]; return '#/e/' + v.etudeId; }), V = E + '/v/' + await p.evaluate(() => window.__VT.S.visites[0].id);
    await essai('fond de plan du croquis', bouton('[data-act="vc-ouvrir"]'), [{dit: 'fichier choisi, refusé', fn: () => p.setInputFiles(M('input[data-m="dxf"]'), {name: 'plan-fictif.dxf', mimeType: 'application/dxf', buffer: Buffer.from('fichier fictif')}).then(() => C.pause(p, 400)),
      lire: () => p.evaluate(() => /^Chargement impossible/.test(document.querySelector('#modal-root [data-m="etat"]').textContent) ? 'message lu' : 'aucun message'), att: 'message lu'}]);
    await essai('« Dossier 1 »', bouton('[data-act="v-edit"]'), [champ('#m-adr', '14 rue Fictive')]);
    await vers(E, '[data-act="v-new"]');
    await essai('« Nouveau dossier »', bouton('[data-act="v-new"]'), [champ('#m-adr', '16 rue Fictive')]);
    await essai('menu de l\'étude', bouton('[data-act="etude-menu"]'));
    await essai('« En-tête des fiches »', menu('entete', '#m-dep'), [champ('#m-dep', 'Département fictif'), liste('#m-cforme', 'complet')]);
    await essai('« Renommer l\'étude »', menu('rename', '#m-in'), [champ('#m-in', 'Autre étude fictive')]);
    await essai('« Exporter les fiches PDF »', menu('pdf', '#m-ph'), [coche('input[name="pf"][value="un"]'), coche('#m-ph')]);
    await essai('« Supprimer l\'étude ? »', async () => { await menu('delete', '.danger-solid')(); });
    /* constat : installation ajoutée à la main, valeur du tableau, signature ; anomalie saisie à la main */
    await p.evaluate(() => { window.__VT.S.visites[0].excel = [['Référence fictive', 'AB 123']]; }); await vers(V, '[data-act="v-edit"]');
    await constatAnomalie(p, ['wc'], {id: 'a-m249', observation: 'WC : siphon fuyard', preconisation: 'Remplacer le siphon', localisation: ''});
    await essai('« Autre installation EU »', bouton('[data-act="c-addrow"][data-g="EU"]'), [champ('#m-lab', 'Installation fictive')]);
    await essai('valeur du tableau', bouton('[data-act="c-xls"][data-k="refCad"]'));
    await p.evaluate(() => { const T = window.__VT, c = T.S.visites[0].constat; c.rows.push({id: 'rm249', groupe: 'EU', label: 'Bidet', std: false, nb: '1', raccord: '', conforme: '', methodes: []}); T.render(); }); await C.pause(p, 300);
    await essai('« Supprimer la ligne ? »', bouton('[data-act="c-delrow"][data-row="rm249"]'));
    const cdp = await p.context().newCDPSession(p); let n0 = -1;
    await essai('signature', bouton('[data-act="c-sign"][data-who="tech"]'), [{dit: 'tracée au doigt', lire: async () => (await encre()) === n0 && n0 > 0 ? 'gardée' : 'changée', att: 'gardée', fn: async () => {
      await C.pause(p, 500);   /* m256 : le cadre n'écrit rien dans les 450 ms de son ouverture */
      const b = await (await p.$('#modal-root canvas.sigpad')).boundingBox(), pt = (x, y) => [{x: b.x + b.width * x, y: b.y + b.height * y, id: 1}], ev = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', {type, touchPoints});
      await ev('touchStart', pt(0.3, 0.6)); for (const [x, y] of [[0.35, 0.4], [0.45, 0.6], [0.5, 0.35], [0.6, 0.5]]){ await ev('touchMove', pt(x, y)); await C.pause(p, 20); } await ev('touchEnd', []); await C.pause(p, 80); n0 = await encre(); }}]);
    /* croquis de position, plein écran : ses fenêtres par-dessus */
    await p.tap('[data-act="c-croquis"]'); await p.waitForSelector(M('[data-ce="other"]')); await C.pause(p, 400);
    await essai('« Autre texte » (croquis de position)', bouton(M('[data-ce="other"]')), [champ('#m-in', 'Texte fictif'), coche('#m-keep')], 1);
    await essai('menu du croquis de position', bouton(M('[data-ce="menu"]')), [], 1);
    await p.tap(M('[data-ce="done"]')); await p.waitForFunction(() => !document.querySelector('#modal-root .modal-back')); await C.pause(p, 400);
    await vers(V + '/a/a-m249', '[data-act="pick-type"]');
    await essai('« Anomalies types »', bouton('[data-act="pick-type"]'), [champ('#m-q', 'tampon'), puce('[data-m="cat"][data-v="all"]')]);
    await vers('#/bibliotheque', '[data-act="biblio-new"]');
    const DEUX = {dit: 'deux textes tapés', fn: async () => { await p.fill(M('#m-obs'), 'Anomalie fictive'); await p.fill(M('#m-pre'), 'Travaux fictifs'); }, lire: async () => (await val('#m-obs')()) + ' ; ' + await val('#m-pre')(), att: 'Anomalie fictive ; Travaux fictifs'};
    await essai('« Nouvelle anomalie type »', bouton('[data-act="biblio-new"][data-net="EU"]'), [DEUX, puce('[data-m="net"][data-v="EP"]'), puce('[data-m="nat"][data-v="reserve"]')]);
    await essai('« Modifier l\'anomalie type »', bouton('[data-act="biblio-edit"]'), [champ('#m-pre', 'Travaux fictifs')]);
    await p.evaluate(() => { window.__VT.S.croq.exutoires = [{id: 'dm249', nom: 'Étang', ab: 'Ét', art: 'l\'', ep: 'nc', cst: 'autre'}]; }); await vers('#/reglages', '[data-act="vc-exu-mod"]');
    await essai('« Modifier la destination »', bouton('[data-act="vc-exu-mod"]'), [champ('#m-dab', 'Eg')]);
    /* mail du constat signé */
    await p.evaluate(() => { const T = window.__VT; T.S.visites[0].contact = {nom: 'Nom Fictif', mail: 'nom.fictif@exemple.org'}; }); await vers(V + '/constat', '[data-act="c-sign"]'); await signer(p); await p.waitForSelector('[data-act="c-mail"]'); await C.pause(p, 300);
    await essai('mail du constat', bouton('[data-act="c-mail"]'), [champ('#m-msg', 'Message fictif'), champ('#m-add', 'autre@exemple.org')]);
    const x = await p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); const v = T.S.visites[0], b = await T.DB.all('biblio'); return [T.S.visites.length, v.adresse, T.S.etude.nom, JSON.stringify(T.S.etude.fiche), v.constat.rows.filter(r => !r.std).map(r => r.label).join(), T.S.croq.exutoires[0].ab,
      T.S.anoms.length, b.filter(i => /fictif/.test(i.observation + i.preconisation)).length].join(' ; '); }), att = ['1', '12 rue Fictive', 'Étude fictive', JSON.stringify({departement: '', commune: ''}), 'Bidet', 'Ét', '1', '0'].join(' ; ');
    R.ok(x === att, t + '(témoin) fenêtres fermées sans leur bouton : rien n\'est enregistré' + (x === att ? '' : ' (obtenu : ' + x + ')'));
  } catch (err){ R.ok(false, t + 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, t + ': aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}
/* T6 (D7) : un nombre, une observation, un nom tapés au clavier : la liste des points à vérifier suit en une seconde au plus après la dernière frappe ; l'écran n'est pas
   redessiné, le champ garde le focus (clavier ouvert), son curseur et sa place à l'écran */
async function listeAuFil(){
  const t = 'm249 T6 ', NB = 'Évier : nombre non précisé.', OB = 'Installations non conformes sans préconisation ni observation.', NO = 'Nom du signataire manquant (« Je, soussigné ») : renseignez la fiche contact ou le champ du constat.', OKL = 'Constat complet, prêt à signer';
  for (const [ecran, width, height, places] of [['tablette', 1280, 800, [0.5, 0.8]], ['téléphone', 412, 915, [0.6]]]){
    const A = await C.ouvrir({viewport: {width, height}}), p = A.p;
    try {
      await C.etudeEtDossier(p);
      for (const place of places){
        await auConstat(p, {v: {dateVisite: '2026-12-01', contact: {nom: 'Nom Fictif', rencontre: 'autre'}}, c: {reseau: 'departemental', observations: '', soussigne: ''},
          lignes: [{id: 'wc', nb: '1', raccord: 'EU_D', conforme: 'non', methodes: ['visuel']}, {id: 'evier', nb: '', raccord: 'EU_D', conforme: '', methodes: ['visuel']}]});
        const rappels = () => p.evaluate(() => [...document.querySelectorAll('.issues li, .okline')].map(x => x.textContent).join(' | ')), l0 = await rappels();
        R.ok(l0 === [NB, OB, NO].join(' | '), t + ecran + ' (témoin) liste de départ : ' + l0);
        /* frappes : texte tapé, puis deux flèches vers la gauche et une lettre au milieu : le curseur doit y rester ; efface : le champ vidé au clavier */
        const taper = async (quoi, sel, texte, milieu, liste, valeur) => {
          await p.evaluate(([sel, place]) => { const i = document.querySelector(sel), z = document.querySelector('#dp') || document.querySelector('#main'); i.focus({preventScroll: true}); i.setSelectionRange(0, i.value.length);
            z.scrollTop += i.getBoundingClientRect().top - innerHeight * place; document.querySelector('.sigs').m249 = '1';
            const m = window.__m249 = {i, blur: 0, frappe: 0, suite: 0, txt: ''}, lu = () => [...document.querySelectorAll('.issues li, .okline')].map(x => x.textContent).join(' | '); m.txt = lu();
            i.addEventListener('blur', () => { m.blur++; }); i.addEventListener('input', () => { m.frappe = performance.now(); m.suite = 0; m.haut = i.getBoundingClientRect().top; });
            new MutationObserver(() => { const x = lu(); if (x !== m.txt){ m.txt = x; m.suite = performance.now(); } }).observe(document.body, {childList: true, subtree: true, characterData: true}); }, [sel, place]);
          if (texte) await p.keyboard.type(texte, {delay: 40}); else await p.keyboard.press('Delete');
          if (milieu){ await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await p.keyboard.type(milieu); }
          await p.waitForFunction(() => window.__m249.suite, null, {timeout: 2500}).catch(() => null); await C.pause(p, 120);
          const e = await p.evaluate(() => { const m = window.__m249; return {liste: m.txt, ms: m.suite ? Math.round(m.suite - m.frappe) : null, actif: document.activeElement === m.i && m.i.isConnected, blur: m.blur, curseur: m.i.selectionStart, valeur: m.i.value,
            redessine: !(document.querySelector('.sigs') || {}).m249, dy: Math.round(m.i.getBoundingClientRect().top - m.haut)}; });
          const cur = milieu ? texte.length - 2 + milieu.length : valeur.length, ok1 = e.liste === liste && e.ms !== null && e.ms <= 1000, ok2 = e.actif && !e.blur && e.curseur === cur && e.valeur === valeur && !e.redessine && Math.abs(e.dy) <= 1;
          R.ok(ok1, t + ecran + ', champ à ' + place + ' : ' + quoi + ' : la liste suit (' + (e.ms === null ? 'inchangée après 2,5 s' : e.ms + ' ms') + ')' + (e.liste === liste ? '' : ' ; obtenu : ' + e.liste));
          R.ok(ok2, t + ecran + ', champ à ' + place + ' : ' + quoi + ' : focus, curseur et place du champ gardés, écran non redessiné' + (ok2 ? '' : ' (obtenu : ' + JSON.stringify(e) + ')'));
        };
        await taper('nombre', '[data-cr="nb"][data-row="evier"]', '12', '', [OB, NO].join(' | '), '12');
        await taper('observation', '[data-cf="observations"]', 'Revu sur place', 'x', NO, 'Revu sur plaxce');
        await taper('nom', '[data-cf="soussigne"]', 'Nom Fictif', 'x', OKL, 'Nom Fictxif');
        await taper('nom effacé', '[data-cf="soussigne"]', '', '', NO, '');
      }
    } catch (err){ R.ok(false, t + ecran + ' exception du test : ' + (err && err.stack || err)); }
    finally { R.ok(!A.erreurs.length, t + ecran + ' : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
  }
}
/* T7 (D8, témoin) : constat signé : ni liste ni « Constat complet », champs et boutons sans effet ; ligne « Non » sans nombre signée telle quelle : écran, gel et PDF inchangés */
async function signeInchange(){
  const t = 'm249 T7 (témoin) ', A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await constatAnomalie(p, ['cuisine'], {id: 'a-m249', observation: 'Évier : siphon fuyard', preconisation: 'Remplacer le siphon de l\'évier', localisation: 'Cuisine'});
    await p.evaluate(() => { const v = window.__VT.S.visites[0], c = v.constat; v.absences = ['2026-11-28']; c.observations = 'Observation du technicien.'; c.boite = {distEU: '0,80 m'}; c.rows.find(r => r.id === 'wc').conforme = 'non'; });
    await signerAffiche(p);
    const lire = async () => ({pdf: JSON.stringify(await C.relevePdf(p, {etat: true})), v: await p.evaluate(() => JSON.stringify(window.__VT.S.visites[0])), ecran: await p.evaluate(() => { const z = document.querySelector('[data-cf="observations"]').closest('.page') || document.querySelector('#main'); return z.innerHTML; }),
      vu: await p.evaluate(() => [document.querySelectorAll('.issues, .okline, #c-rappels').length, [...document.querySelectorAll('[data-cf],[data-cr],[data-act="c-conf"],[data-act="c-boite-so"],[data-act="c-obs-fill"],[data-act="c-absence"],[data-act="c-absence-undo"]')].filter(x => !x.disabled).length, window.__VT.S.visites[0].constat.rows.find(r => r.id === 'wc').nb || 'vide'].join(' ; '))});
    const a = await lire();
    await p.evaluate(async () => { const T = window.__VT; for (const s of ['[data-act="c-conf"][data-row="wc"][data-v="oui"]', '[data-act="c-boite-so"]', '[data-act="c-obs-fill"]', '[data-act="c-absence"]', '[data-act="c-absence-undo"]']){ const b = document.querySelector(s); await T.ACTIONS[b.dataset.act](b); }
      const i = document.querySelector('[data-cr="nb"][data-row="wc"]'); i.value = '4'; i.dispatchEvent(new Event('input', {bubbles: true})); }); await C.pause(p, 1200);
    const f = await fenetreVue(p); await p.evaluate(() => { window.__VT.render(); }); await C.pause(p, 400); const b = await lire();
    R.ok(a.vu === '0 ; 0 ; vide' && b.vu === a.vu && !f, t + 'constat signé : ni liste ni « prêt à signer », champs et boutons désactivés, nombre du WC vide : ' + b.vu + (f ? ' ; fenêtre « ' + f + ' »' : ''));
    R.ok(b.v === a.v && b.pdf === a.pdf && b.ecran === a.ecran, t + 'constat signé, gestes appelés quand même : dossier ' + (b.v === a.v ? 'inchangé' : 'changé') + ', PDF ' + (b.pdf === a.pdf ? 'inchangé' : 'changé') + ', écran ' + (b.ecran === a.ecran ? 'inchangé' : 'changé'));
  } catch (err){ R.ok(false, t + 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, t + ': aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* T8 (complément de m249) : le 1 posé par l'application (réponse ou méthode sur une ligne sans nombre) n'est pas une saisie : la première « Reprendre du croquis » y met le
   nombre du croquis, qu'il suit ensuite ; un nombre tapé, changé par + ou - ou effacé après la reprise reste au technicien. Croquis fictif : deux WC et un évier vers une boîte EU */
async function nombrePose(){
  const t = 'm249 T8 ', A = await C.ouvrir(), p = A.p, TR = [['T1', 'w1', 'B'], ['T3', 'e', 'B']], T2 = ['T2', 'w2', 'B'];
  /* dessin : w WC (0 à 2), un évier, une boîte EU ; puis retour au dossier et constat affiché */
  const dessiner = async w => { const v0 = await C.vue(p), els = [['w1', 'wc', -6, 0], ['w2', 'wc', -2, 0]].slice(0, w).concat([['e', 'evier', 3, 0], ['B', 'boite', 0, -4, {res: 'EU'}]]).map(([id, ty, x, y, q]) => C.P(id, ty, v0.cx + x, v0.cy + y, q)), I = C.index(els);
    TR.concat([T2]).forEach(([id, x, y]) => { if (I[x]) els.push(C.L(id, 'tr', [x, y], I)); });
    await C.injecter(p, {el: els}); await p.evaluate(() => { const S = window.__vcEd.etat; S.doc.rev = (S.doc.rev || 0) + 1; window.__vcEd.enregistrer(); }); await C.pause(p, 400); await C.fermerCroquis(p); await constat(); };
  const constat = async () => { await p.evaluate(() => { const v = window.__VT.S.visites[0]; v.statut = 'visitee'; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; }); await p.waitForSelector('[data-act="c-croq-fill"]'); await C.pause(p, 700); };
  const redessiner = async w => { await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]'); await C.pause(p, 300); await C.ouvrirCroquis(p, {dejaCommence: true}); await dessiner(w); };
  /* constat neuf, jamais repris, pour le même croquis */
  const neuf = async () => { await p.evaluate(() => { const T = window.__VT; T.S.visites[0].constat = null; T.render(); }); await p.waitForSelector('[data-act="c-croq-fill"]'); await C.pause(p, 400); };
  const lire = () => p.evaluate(() => { const v = window.__VT.S.visites[0], r = ((v.constat || {}).rows || []).find(x => x.id === 'wc') || {}, q = [...document.querySelectorAll('.issues li')].map(x => x.textContent).filter(x => /^WC : \d+ sur le croquis/.test(x));
    return [String(r.nb || 'vide'), r.conforme || '-', (r.methodes || []).join() || '-'].join(' ') + (q.length ? ' ; ' + q.join(' | ') : ''); });
  const tap = async s => { await p.locator(s).scrollIntoViewIfNeeded(); await p.tap(s); await C.pause(p, 450); };
  const oui = () => tap('[data-act="c-conf"][data-row="wc"][data-v="oui"]'), non = () => tap('[data-act="c-conf"][data-row="wc"][data-v="non"]'), meth = () => tap('[data-act="c-meth"][data-row="wc"][data-m="visuel"]'), plus = () => tap('[data-act="c-nb"][data-row="wc"][data-d="1"]'),
    taper = async x => { await p.fill('[data-cr="nb"][data-row="wc"]', x); await C.pause(p, 450); }, reprendre = async () => { await tap('[data-act="c-croq-fill"]'); await C.pause(p, 700); };
  const voir = async (quoi, att) => { const x = await lire(); R.ok(x === att, t + quoi + ' : ' + x + (x === att ? '' : ' (attendu : ' + att + ')')); };
  const ECART = n => ' ; WC : 2 sur le croquis de terrain, ' + n + ' au constat.';
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false}); await dessiner(2);
    await neuf(); await oui(); await voir('« Oui » avant toute reprise', '1 oui -' + ECART(1)); await reprendre(); await voir('« Oui », puis « Reprendre du croquis » (deux WC)', '2 oui eau');
    await neuf(); await non(); await reprendre(); await voir('« Non », puis reprise', '2 non eau');
    await neuf(); await meth(); await voir('méthode « Visuel » avant toute reprise', '1 - visuel' + ECART(1)); await reprendre(); await voir('méthode, puis reprise (la méthode du technicien reste)', '2 - visuel');
    await neuf(); await oui(); await taper('1'); await reprendre(); await voir('« Oui », puis 1 tapé : le nombre tapé reste', '1 oui eau' + ECART(1));
    await neuf(); await oui(); await plus(); await plus(); await reprendre(); await voir('« Oui », puis + deux fois : 3 reste', '3 oui eau' + ECART(3));
    await neuf(); await reprendre(); await taper(''); await oui(); await reprendre(); await voir('nombre repris puis effacé, « Oui », reprise : le 1 reste', '1 oui eau' + ECART(1));
    /* nombre tapé ensuite sur une tablette restée en v1.7.8, qui ne connaît pas la marque et la laisse : il n'est plus celui de l'application */
    await neuf(); await oui(); await p.evaluate(() => { window.__VT.S.visites[0].constat.rows.find(x => x.id === 'wc').nb = '3'; }); await reprendre(); await voir('« Oui », puis 3 tapé sur une tablette en v1.7.8 (marque laissée) : 3 reste', '3 oui eau' + ECART(3));
    /* le nombre repris suit le croquis : un WC de moins, plus aucun, puis deux */
    await neuf(); await oui(); await reprendre(); await redessiner(1); await voir('« Oui », reprise, puis un seul WC au croquis : le nombre suit', '1 oui eau');
    await redessiner(0); await voir('plus de WC au croquis : nombre vidé, réponse gardée', 'vide oui -'); await oui(); await non(); await voir('« Non » touché ensuite', '1 non -');
    await reprendre(); await voir('reprise d\'un croquis sans WC : le 1 reste', '1 non -'); await redessiner(2); await voir('deux WC dessinés de nouveau : le nombre suit', '2 non eau');
    const m = await p.evaluate(() => JSON.stringify(window.__VT.S.visites[0].constat).indexOf('nbPose')); R.ok(m < 0, t + 'nombre repris du croquis : la marque est ôtée');
  } catch (err){ R.ok(false, t + 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, t + ': aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m252 (D1 à D5) : liens entre le croquis et le constat, sur une seule page. Gestes communs : croquis injecté (objets, tracés, décisions de Contrôles),
   constat affiché, « Reprendre du croquis », croquis supprimé par son bouton (r : 1 « Supprimer » ou « La retirer aussi », 2 « Garder l'anomalie »), dossier
   remis à neuf. lire : lignes comptées (nombre, raccordement, conformité), conclusion proposée et retenue, réponse de la gouttière avant et phrases de
   l'écran, rappels, constat enregistré sans ses dates ; imprime : PDF (appels de dessin) et écran sans le bloc du croquis */
const gestesLiens = p => {
  const aller = async (q, sel) => { await p.evaluate(q => { const v = window.__VT.S.visites[0], h = '#/e/' + v.etudeId + '/v/' + v.id + q; if (location.hash !== h) location.hash = h; else window.__VT.render(); }, q); await p.waitForSelector(sel); await C.pause(p, 700); };
  const tap = async s => { await p.locator(s).scrollIntoViewIfNeeded(); await C.pause(p, 150); await p.tap(s); await C.pause(p, 500); };
  const G = {
    tap,
    constat: () => aller('/constat', '[data-cf="observations"]'),
    dessiner: async (objs, tr, dec, gest) => {
      await aller('', '[data-act="vc-ouvrir"]'); await C.ouvrirCroquis(p, await p.evaluate(() => window.__VT.planDe(window.__VT.S.visites[0].id)) ? {dejaCommence: true} : {fond: false});
      const v0 = await C.vue(p), els = objs.map(([id, t, x, y, q]) => C.P(id, t, v0.cx + x, v0.cy + y, q)), I = C.index(els); tr.forEach(([id, a, b]) => els.push(C.L(id, 'tr', [a, b], I)));
      await C.injecter(p, {el: els}); await p.evaluate(([d, g]) => { const ed = window.__vcEd, D = ed.etat.doc; D.decisions = d; if (g) D.gest = Object.assign({}, D.gest, g); ed.synchroniser(); D.rev = (D.rev || 0) + 1; ed.enregistrer(); }, [dec || {}, gest || null]);
      await C.pause(p, 400); await C.fermerCroquis(p); await C.pause(p, 400);
    },
    reprendre: async () => { await G.constat(); await tap('[data-act="c-croq-fill"]'); await C.pause(p, 300); return p.evaluate(() => (document.querySelector('#toast') || {}).textContent || ''); },
    supprimer: async r => {
      await aller('', '[data-act="vc-ouvrir"]'); await C.ouvrirCroquis(p, {dejaCommence: true}); await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(p, 400);
      await tap('.vc [data-a="docSuppr"]'); await tap('.vc .vc-modal [data-r="' + r + '"]'); await p.waitForFunction(() => !document.querySelector('#modal-root .vc'), null, {timeout: 10000}); await C.pause(p, 400);
    },
    neuf: async () => { await p.evaluate(async () => { const T = window.__VT, S = T.S, v = S.visites[0]; await T.flushSaves(); v.constat = null; Object.assign(v, {statut: 'visitee', dateVisite: '2026-12-02', absences: []});
      for (const a of S.anoms) await T.DB.del('anomalies', a.id); S.anoms = []; await T.DB.del('plans', v.id); S.plansV.delete(v.id); T.VC_RESUMES.clear(); await T.DB.put('visites', v); await T.flushSaves(); }); },
    lire: () => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], c = v.constat || {}, L = T.S.anoms.filter(a => a.visiteId === v.id), E = T.constatEval(v, L);
      return {lg: E.rows.filter(x => String(x.r.nb || '').trim()).map(x => (x.r.std ? x.r.id : x.r.label) + ' ×' + x.r.nb + ' ' + (x.r.raccord || '-') + ' ' + (x.conf || '-')).join(', '), auto: E.auto, concl: E.conclusion,
        av: [...document.querySelectorAll('[data-act="c-conf"][data-row="gout_av"][aria-pressed="true"]')].map(x => x.dataset.v).join('') || '-', ecarts: [...document.querySelectorAll('#croq-ecarts li')].map(x => x.textContent),
        rappels: T.constatIssues(v, L), signe: !!c.signeLe, meth: E.rows.filter(x => String(x.r.nb || '').trim()).map(x => (x.r.methodes || []).join('+') || '-').join(', '),
        json: JSON.stringify(c, (k, x) => typeof x === 'string' && /^\d{4}-\d\d-\d\dT\d\d:/.test(x) ? '(date)' : x)}; }),
    imprime: async () => ({pdf: JSON.stringify(await C.relevePdf(p, {etat: true})), ecran: await p.evaluate(() => { const x = (document.querySelector('[data-cf="observations"]').closest('.page') || document.querySelector('#main')).cloneNode(true);
      x.querySelectorAll('.croq-fill').forEach(b => b.remove()); return x.innerHTML; })}),
    signer: async () => { await G.constat(); await signerAffiche(p); },
    /* « Modifier » confirmé, puis le constat affiché (le suivi du croquis passé) */
    modifier: async () => { await G.constat(); await modifierSigne(p); await C.pause(p, 700); await G.constat(); }
  };
  return G;
};

/* m252 A (T1, D1) : gouttière avant que le croquis raccorde à un puits (« Puits », rejet écarté dans Contrôles : « Oui »), gouttière arrière vers la boîte EP
   par un regard au tampon béton (une réserve, que personne n'a modifiée). Constat signé, croquis supprimé (l'anomalie retirée, ou gardée), puis « Modifier » :
   en tout point l'état d'un croquis supprimé avant la signature, « Non » et « non conformes » (la base gardait « Oui »). Le constat signé ne change ni au
   dossier, ni à l'écran, ni au PDF quand on supprime le croquis (D5). Témoins : croquis gardé, puis désactivé et réactivé (m193) ; ligne que le technicien a
   retouchée ; croquis refait autrement avant « Modifier » ; sauvegarde restaurée, avec et sans son plan ; WC dans un puits */
async function croquisSupprime(){
  const t = 'm252 A ', A = await C.ouvrir(), p = A.p, G = gestesLiens(p), DEC = {'ep-puits:d': {st: 'ecartee'}};
  const AV = ['d', 'descente', 0, 0, {cote: 'avant', visitable: 'oui'}], OBJ = [AV, ['W', 'puits', 0, -5], ['e', 'descente', 8, 0, {cote: 'arriere', visitable: 'oui'}], ['r', 'regard', 8, -3, {tampon: 'beton'}], ['B', 'boite', 8, -6, {res: 'EP'}]];
  const TR = [['Ld', 'd', 'W'], ['Le', 'e', 'r'], ['Lr', 'r', 'B']], AR = ', gout_ar ×1 EP_D oui', OUI = 'gout_av ×1 PUITS oui' + AR, NON = 'gout_av ×1 PUITS non' + AR;
  const repris = async () => { await G.neuf(); await G.dessiner(OBJ, TR, DEC); await G.reprendre(); }, dit = x => x.lg + ' ; ' + x.auto + ' ; ' + x.concl + ' ; écran ' + x.av, OK = (l, c) => l + ' ; ' + c + ' ; ' + c + ' ; écran ' + (/PUITS non/.test(l) ? 'non' : 'oui');
  const ecart = (a, b) => ['json', 'pdf', 'ecran', 'rappels'].filter(k => JSON.stringify(a[k]) !== JSON.stringify(b[k])).join(', '), voir = async () => Object.assign(await G.lire(), await G.imprime());
  try {
    await C.etudeEtDossier(p);
    for (const [r, quoi] of [['1', '« La retirer aussi »'], ['2', '« Garder l\'anomalie »']]){
      await repris(); await G.supprimer(r); await G.signer(); await G.modifier(); const av = await voir();
      await repris(); await G.signer(); const s0 = await voir(); await G.supprimer(r); await G.constat(); const s1 = await voir(), n = await p.evaluate(() => window.__VT.S.anoms.length); await G.modifier(); const ap = await voir();
      /* une anomalie retirée du dossier : l'écran le dit (« Le dossier a changé depuis la signature »), le constat et son PDF ne changent pas */
      const d0 = ecart(s0, s1), avis = /Le dossier a changé depuis la signature \(conclusion, observations\)/.test(s1.ecran);
      R.ok(dit(s0) === OK(OUI, 'reserves') && s0.signe && s1.signe && s1.lg === OUI && s1.concl === 'reserves' && (r === '1' ? d0 === 'ecran' && avis : !d0 && !avis), t + quoi + ' : constat signé, croquis supprimé : constat et PDF inchangés, '
        + (r === '1' ? 'l\'écran dit que le dossier a changé (anomalie retirée)' : 'écran inchangé') + ' : ' + s1.lg + ' ; ' + s1.concl + (d0 ? ' ; diffèrent : ' + d0 : ''));
      R.ok(n === (r === '1' ? 0 : 1) && dit(ap) === OK(NON, 'non_conformes') && !ap.signe, t + quoi + ', signé, croquis supprimé, puis « Modifier » : ' + dit(ap));
      R.ok(dit(av) === OK(NON, 'non_conformes') && !ecart(av, ap), t + quoi + ' : même état qu\'un croquis supprimé avant la signature' + (ecart(av, ap) ? ' ; diffèrent : ' + ecart(av, ap) : '') + ' (' + dit(av) + ')');
    }
    /* constats signés par les versions d'avant (ce que leur gel n'avait pas est ôté) : supprimer le croquis ne change ni l'écran, ni le PDF, ni le constat (D5) */
    for (const [quoi, sans, mots] of [['avant la v1.7.2', ['mep', 'mots', 'telTxt', 'domTxt', 'arbitrer', 'resLignes', 'puitsSansCroquis'], 0], ['en v1.7.6', ['mots', 'telTxt', 'domTxt'], 0], ['en v1.7.8', ['telTxt', 'domTxt'], 3]]){
      await repris(); await G.signer(); await p.evaluate(async ([l, m]) => { const T = window.__VT, f = T.S.visites[0].constat.fige; l.forEach(k => { delete f[k]; }); if (m) f.mots = m; await T.flushSaves(); }, [sans, mots]);
      await G.constat(); const s0 = await voir(); await G.supprimer('2'); await G.constat(); const s1 = await voir(), d = ecart(s0, s1); await G.modifier(); const ap = await voir();
      R.ok(s0.signe && s1.signe && s0.lg === OUI && s0.concl === 'reserves' && !d, t + '(témoin) signé ' + quoi + ', croquis supprimé : écran, PDF et constat inchangés (' + s1.lg + ' ; ' + s1.concl + (d ? ' ; diffèrent : ' + d : '') + ')');
      R.ok(!ap.signe && dit(ap) === OK(NON, 'non_conformes'), t + 'signé ' + quoi + ', croquis supprimé, puis « Modifier » : ' + dit(ap));
    }
    /* témoins */
    await repris(); await G.signer(); await G.modifier(); const g0 = await G.lire(); await G.signer(); await reglageCroquis(p, false); await G.modifier(); const g1 = await G.lire(); await reglageCroquis(p, true); await G.constat(); await C.pause(p, 500); const g2 = await G.lire();
    R.ok(dit(g0) === OK(OUI, 'reserves') && dit(g1) === OK(NON, 'non_conformes') && dit(g2) === dit(g0), t + '(témoin) croquis gardé, « Modifier » : « oui » ; désactivé dans les Réglages : « non » ; réactivé : « oui » (' + [g0, g1, g2].map(dit).join(' | ') + ')');
    await repris(); await p.evaluate(async () => { const T = window.__VT, r = T.S.visites[0].constat.rows.find(x => x.id === 'gout_av'); r.raccord = 'EP_D'; r.nb = '2'; await T.flushSaves(); T.render(); }); await G.signer(); await G.supprimer('1'); await G.modifier(); const g3 = await G.lire();
    R.ok(g3.lg === 'gout_av ×2 EP_D oui' + AR, t + '(témoin) ligne que le technicien a retouchée : elle reste (' + g3.lg + ')');
    /* croquis supprimé pendant que le constat est signé, puis refait : descente avant vers la boîte EP. La ligne reste ce qu'elle était, comme écrite à la main, l'écart est dit */
    await repris(); await G.signer(); await G.supprimer('1'); await G.dessiner([AV, ['B', 'boite', 0, -5, {res: 'EP'}]], [['Lx', 'd', 'B']]); await G.modifier(); const g4 = await voir();
    await repris(); await G.supprimer('1'); await G.signer(); await G.dessiner([AV, ['B', 'boite', 0, -5, {res: 'EP'}]], [['Lx', 'd', 'B']]); await G.modifier(); const g5 = await voir(), sansPlan = x => Object.assign({}, x, {json: x.json.replace(/"plan":"[^"]*"/, '')});
    R.ok(g4.lg === NON && g4.concl === 'non_conformes' && g4.ecarts.some(x => /^Gouttière\(s\) avant : raccordement « Réseau EP départemental » sur le croquis de terrain, « Puits » au constat\.$/.test(x)) && !ecart(sansPlan(g4), sansPlan(g5)),
      t + 'croquis supprimé puis refait autrement, constat resté signé, puis « Modifier » : ' + dit(g4) + ' ; écarts : ' + JSON.stringify(g4.ecarts) + (ecart(sansPlan(g4), sansPlan(g5)) ? ' ; diffère du croquis supprimé avant la signature : ' + ecart(sansPlan(g4), sansPlan(g5)) : ''));
    /* sauvegardes : croquis supprimé après la signature ; croquis présent ; plan ôté du fichier (abîmé, ou autre programme), constat signé ou non */
    const garder = () => p.evaluate(async () => { const T = window.__VT, S0 = window.__VT_SAVE; let b = null; await T.flushSaves(); window.__VT_SAVE = async x => { b = x; return true; }; try { await T.exportEtude(); } finally { window.__VT_SAVE = S0; } window.__m252 = b; return !!b; });
    const rendre = async sansPlans => {
      await p.evaluate(async sp => { const T = window.__VT, z = await window.JSZip.loadAsync(window.__m252), n = Object.keys(z.files).find(x => /_sauvegarde\/vede-terrain-sauvegarde\.json$/.test(x)), j = JSON.parse(await z.file(n).async('string'));
        if (sp) j.plans = []; z.file(n, JSON.stringify(j)); window.__m252r = T.restoreZip(await z.generateAsync({type: 'blob'})); }, !!sansPlans);
      await p.waitForFunction(() => [...document.querySelectorAll('#modal-root .modal .m-title')].some(x => x.textContent === 'Remplacer l\'étude ?'), null, {timeout: 10000}); await C.pause(p, 400); await p.click('#modal-root .danger-solid');
      const ok = await p.evaluate(() => window.__m252r); await C.pause(p, 800); await p.evaluate(() => { const e = window.__VT.S.etude; if (!e || !window.__VT.S.visites.length) location.hash = '#/e/' + window.__VT.S.etudes[0].id; }); await p.waitForFunction(() => window.__VT.S.visites.length > 0); return ok; };
    await repris(); await G.signer(); await garder(); const o1 = await rendre(); await G.modifier(); const h1 = await G.lire(); await G.signer(); await garder(); const o2 = await rendre(true); await G.modifier(); const h2 = await G.lire();
    R.ok(o1 === true && dit(h1) === OK(OUI, 'reserves') && o2 === true && dit(h2) === OK(NON, 'non_conformes'), t + 'sauvegarde restaurée, puis « Modifier » : avec le croquis ' + dit(h1) + ' ; sans son plan ' + dit(h2));
    await repris(); await G.signer(); await G.supprimer('1'); await garder(); const o3 = await rendre(); await G.modifier(); const h3 = await G.lire(); await repris(); await garder(); const o4 = await rendre(true); await G.constat(); const h4 = await G.lire();
    R.ok(o3 === true && dit(h3) === OK(NON, 'non_conformes'), t + 'croquis supprimé après la signature, sauvegarde restaurée, puis « Modifier » : ' + dit(h3));
    R.ok(o4 === true && dit(h4) === OK(NON, 'non_conformes'), t + 'constat non signé restauré sans son plan : ' + dit(h4));
    /* un WC dans un puits : « non » dans tous les cas */
    await G.neuf(); await G.dessiner([['w', 'wc', 0, 0], ['W', 'puits', 0, -5]], [['Lw', 'w', 'W']], {'eu-puits:w': {st: 'ecartee'}}); await G.reprendre(); const w0 = await G.lire(); await G.signer(); await G.supprimer('1'); await G.modifier(); const w1 = await G.lire();
    R.ok(w0.lg === 'wc ×1 PUITS non' && w1.lg === w0.lg && w1.concl === 'non_conformes', t + '(témoin) WC dans un puits, rejet écarté : « non » avant et après (' + w0.lg + ' ; ' + w1.lg + ')');
  } catch (err){ R.ok(false, t + 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, t + ': aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m252 C (T3, D3) : ligne « Bidet » que le croquis a ajoutée, supprimée au constat, puis ajoutée de nouveau à la main : rien n'y est rempli d'office, et
   ce qui contredit le croquis (nombre, raccordement) est rappelé ; « Reprendre du croquis » la remplit. Sous un autre nom : ni remplie ni comparée ; sous
   un nom ressemblant (« Chaudière » pour « Chaudière (purge, condensat) ») : comparée. Une ligne déjà liée au croquis, dont l'appareil est effacé du dessin,
   suit l'appareil au nom voisin qui y reste, même si le technicien a supprimé la ligne de celui-ci (elle n'est ni vidée ni retirée) */
async function autreRemise(){
  const t = 'm252 C ', A = await C.ouvrir(), p = A.p, G = gestesLiens(p);
  const idDe = lab => p.evaluate(l => ((window.__VT.S.visites[0].constat.rows || []).find(r => !r.std && r.label === l) || {}).id || '', lab);
  const retirer = async lab => { await G.tap('[data-act="c-delrow"][data-row="' + await idDe(lab) + '"]'); await p.waitForSelector('#modal-root .modal .m-foot [data-mi="1"]'); await C.pause(p, 300); await p.tap('#modal-root .modal .m-foot [data-mi="1"]'); await C.pause(p, 500); };
  const ajouter = async lab => { await G.tap('[data-act="c-addrow"][data-g="EU"]'); await p.waitForSelector('#modal-root #m-lab'); await C.pause(p, 300); await p.fill('#modal-root #m-lab', lab); await p.tap('#modal-root .modal .m-foot [data-mi="1"]'); await C.pause(p, 700); };
  const poser = async (lab, champ, x) => { const id = await idDe(lab), s = '[data-cr="' + champ + '"][data-row="' + id + '"]'; if (!id) return; if (champ === 'raccord') await p.selectOption(s, x); else await p.fill(s, x); await C.pause(p, 700); };
  /* quitté puis affiché de nouveau : ce que le suivi du croquis aurait écrit */
  const revu = async () => { await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await C.pause(p, 400); await G.constat(); const x = await G.lire(); return {l: x.lg.split(', ').filter(y => y.indexOf('wc ') !== 0).join(', ') || 'aucune', e: x.ecarts}; };
  const pas = async (quoi, l, e) => { const x = await revu(); R.ok(x.l === l && JSON.stringify(x.e) === JSON.stringify(e), t + quoi + ' : ' + x.l + ' ; écarts ' + JSON.stringify(x.e) + (x.l === l && JSON.stringify(x.e) === JSON.stringify(e) ? '' : ' (attendu : ' + l + ' ; ' + JSON.stringify(e) + ')')); };
  const RAC = 'Bidet : raccordement « Réseau EU départemental » sur le croquis de terrain, « Réseau EP départemental » au constat.', N2 = 'Bidet : 1 sur le croquis de terrain, 2 au constat.';
  try {
    await C.etudeEtDossier(p); await G.neuf(); await G.dessiner(WC_BI, WC_BI_TR); await G.reprendre();
    await pas('ligne ajoutée par le croquis', 'Bidet ×1 EU_D oui', []); await retirer('Bidet'); await pas('ligne supprimée (le choix du technicien)', 'aucune', []);
    await ajouter('Bidet'); await pas('ajoutée de nouveau à la main : rien n\'est rempli d\'office', 'Bidet ×1 - -', []);
    await poser('Bidet', 'raccord', 'EP_D'); await pas('autre raccordement que le croquis', 'Bidet ×1 EP_D non', [RAC]);
    await poser('Bidet', 'nb', '2'); await pas('autre nombre aussi', 'Bidet ×2 EP_D non', [N2, RAC]);
    await poser('Bidet', 'raccord', 'EU_D'); await poser('Bidet', 'nb', '1'); await pas('même nombre et même raccordement', 'Bidet ×1 EU_D oui', []);
    await retirer('Bidet'); await ajouter('Fontaine fictive'); await poser('Fontaine fictive', 'raccord', 'EP_D'); await pas('ajoutée sous un autre nom : ni remplie ni comparée', 'Fontaine fictive ×1 EP_D non', []);
    await ajouter('bidet '); await poser('bidet', 'raccord', 'EP_D'); await pas('même nom à la casse près, à côté de l\'autre', 'Fontaine fictive ×1 EP_D non, bidet ×1 EP_D non', [RAC.replace('Bidet', 'bidet')]);
    await retirer('bidet'); await retirer('Fontaine fictive'); await ajouter('Bidet'); await G.reprendre(); await pas('« Reprendre du croquis » : remplie', 'Bidet ×1 EU_D oui', []);
    /* reprise, elle suit le croquis comme avant : le raccordement change avec lui ; le nombre, tapé à l'ajout, reste au technicien */
    await G.dessiner(WC_BI.concat([['b2', 'autre_eu', 6, 0, {nom: 'Bidet'}]]), WC_BI_TR.concat([['Tb2', 'b2', 'B']]), null, {EU: 'T'}); await pas('un second bidet dessiné, réseau EU territorial : la ligne reprise suit', 'Bidet ×1 EU_T oui', ['Bidet : 2 sur le croquis de terrain, 1 au constat.']);
    /* un appareil dessiné deux fois, sous deux noms voisins : une ligne est supprimée du constat, l'autre objet effacé du dessin */
    const W = ['w', 'wc', -4, 0], P2 = ['b2', 'autre_eu', 6, 0, {nom: 'Bidet PMR'}], BE = ['B', 'boite', 0, -5, {res: 'EU'}], BP = ['P', 'boite', 6, -5, {res: 'EP'}], TW = ['Tw', 'w', 'B'], EUEP = RAC.replace('EU', '#').replace('EP', 'EU').replace('#', 'EP');
    await G.neuf(); await G.dessiner([W, ['b', 'autre_eu', 3, 0, {nom: 'Bidet'}], P2, BE, BP], [TW, ['Tb', 'b', 'B'], ['T2', 'b2', 'B']]); await G.reprendre(); await retirer('Bidet PMR');
    await G.dessiner([W, P2, BE, BP], [TW, ['T2', 'b2', 'B']]); await pas('ligne « Bidet PMR » supprimée du constat, objet « Bidet » effacé du dessin : la ligne « Bidet » suit l\'appareil resté', 'Bidet ×1 EU_D oui', []);
    await G.dessiner([W, P2, BE, BP], [TW, ['T2', 'b2', 'P']]); await pas('cet appareil raccordé au réseau EP', 'Bidet ×1 EP_D non', []);
    const an = await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id); return T.constatEval(v, L).rows.map(x => x.anoms.map(a => x.r.label + ' < ' + a.observation).join(' ; ')).filter(Boolean).join(' | ') + ' (' + L.length + ' au dossier)'; });
    R.ok(/^Bidet < Bidet PMR : [^|;]*EP[^|;]* \(1 au dossier\)$/.test(an), t + 'son anomalie compte sur cette ligne : ' + an);
    await poser('Bidet', 'raccord', 'EU_D'); await pas('la même, retouchée à la main : comparée', 'Bidet ×1 EU_D non', [EUEP]);
    /* une ligne saisie à la main pour deux appareils, liée à l'attente ; celle de la chaudière est supprimée, puis l'attente effacée du dessin */
    const H = ['h', 'chaudiere', 0, 0], AT = ['a', 'attente', 4, 0], TH = ['Th', 'h', 'B'], CH = 'Chaudière (purge, condensat)', CR = RAC.replace('Bidet', 'Chaudière'), DEJA = 'Rien à reprendre : le constat porte déjà ces valeurs, ou vous les avez modifiées.';
    await G.neuf(); await G.constat(); await ajouter('Chaudière et attente'); await G.dessiner([H, AT, W, BE], [TH, ['Ta', 'a', 'B'], TW]); await G.reprendre(); await retirer(CH);
    await G.dessiner([H, W, BE], [TH, TW]); await pas('ligne « Chaudière et attente » saisie à la main, celle de la chaudière supprimée, attente effacée du dessin', 'Chaudière et attente ×1 EU_D oui', []);
    const m = await G.reprendre(); await pas('« Reprendre du croquis » (« ' + m + ' »), puis constat affiché de nouveau', 'Chaudière et attente ×1 EU_D oui', []); R.ok(m === DEJA, t + 'rien à reprendre sur cette ligne : « ' + m + ' »');
    /* ligne « Chaudière », que le croquis nomme « Chaudière (purge, condensat) » : supprimée, puis remise sous le même nom ; un libellé ne se modifie pas */
    await G.neuf(); await G.constat(); await ajouter('Chaudière'); await G.dessiner([H, W, BE, ['P', 'boite', 4, -5, {res: 'EP'}]], [['Th', 'h', 'P'], TW]); await G.reprendre(); await retirer('Chaudière'); await ajouter('Chaudière');
    await pas('ligne « Chaudière » saisie, supprimée, remise : rien n\'est rempli d\'office, l\'anomalie du croquis y compte', 'Chaudière ×1 - non', []); await poser('Chaudière', 'raccord', 'EP_D'); await pas('raccordement choisi à la main, comme le dessin', 'Chaudière ×1 EP_D non', []);
    await G.dessiner([H, W, BE], [TH, TW]); await pas('dessin corrigé, vers la boîte EU', 'Chaudière ×1 EP_D non', [CR]);
    await G.neuf(); await G.dessiner([H, W, BE], [TH, TW]); await G.reprendre(); await retirer(CH); await ajouter('Chaudière'); await poser('Chaudière', 'raccord', 'EP_D'); await pas('ligne « ' + CH + ' » du croquis supprimée, remise sous « Chaudière »', 'Chaudière ×1 EP_D non', [CR]);
  } catch (err){ R.ok(false, t + 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, t + ': aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m252 D (T4, D4) : chaque phrase de l'écran du constat dit ce que fait l'application, vérifié sur les appels de dessin des PDF (formulaires délesté et
   complet) : les préconisations sont sur la fiche Préco, jamais au constat ; ce que porte le constat d'une visite non effectuée, terme à terme ; les absences
   notées, imprimées alors seulement ; « Reprendre du croquis » d'un croquis dont aucune installation n'est comptée, et d'un constat déjà rempli */
async function phrasesConstat(){
  const t = 'm252 D ', A = await C.ouvrir(), p = A.p, G = gestesLiens(p), PRE = 'Pose d\'un clapet fictif', OBS = 'Regard fictif sans tampon';
  const page = () => p.evaluate(() => (document.querySelector('[data-cf="observations"]').closest('.page') || document.querySelector('#main')).textContent.replace(/\s+/g, ' '));
  const lu = async o => (await C.relevePdf(p, o)).filter(x => x[0] === 't').map(x => String(x[4])).join(' | ').replace(/\s+/g, ' ');
  const statut = async s => { await p.evaluate(async s => { const T = window.__VT; T.S.visites[0].statut = s; await T.flushSaves(); }, s); await G.constat(); };
  try {
    await C.etudeEtDossier(p); await G.neuf();
    await p.evaluate(async ([SIG, OBS, PRE]) => { const T = window.__VT, v = T.S.visites[0], c = v.constat = T.constatEval(v, []).c;
      Object.assign(v, {absences: ['2026-11-10', '2026-11-18'], nom: 'Nom Fictif', tel: '06 39 98 00 01', mail: 'nom.fictif@exemple.org', domicile: '7 rue Domicile', domVille: '99001 Ville-Domicile'});
      Object.assign(c, {demande: '01/12/2026', refCad: 'AB 106', typePropriete: 'maison fictive', nbLogements: '37', reseau: 'territorial', reseauGest: 'Gestion Fictive', reseauRue: 'allée Repère', observations: 'Portail fermé fictif', reserves: 'Réserves fictives saisies', desagr: 'oui', desagrLoc: 'sous-sol fictif', soussigne: 'Soussigné Fictif', sigTech: SIG, sigProp: SIG});
      c.boite = {distEU: '0,81 m', profEP: '1,84 m'}; Object.assign(c.rows.find(x => x.id === 'wc'), {nb: '9', raccord: 'EU_D', methodes: ['eau']});
      T.S.anoms = [{id: 'a-m252', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: OBS, preconisation: PRE, localisation: 'Cour fictive', installation: 'wc', nc: true, photos: [], photoNonRequise: true, brouillon: false, createdAt: '2026-12-02T10:00:00.000Z', updatedAt: '2026-12-02T10:00:00.000Z'}];
      await T.DB.put('anomalies', T.S.anoms[0]); await T.DB.put('visites', v); await T.flushSaves(); }, [SIG, OBS, PRE]);
    await G.constat(); const e1 = await page(), f1 = await lu({fiche: true}), pdf = {};
    for (const f of ['deleste', 'complet']){ await C.formeConstat(p, f); pdf[f] = await lu(); }
    R.ok(/Les autres travaux \(té, tampon, clapet…\) figurent sur la fiche Préco\./.test(e1) && !/figurent dans les observations/.test(e1) && f1.indexOf(PRE) >= 0 && f1.indexOf(OBS) >= 0 && Object.values(pdf).every(x => x.indexOf(PRE) < 0),
      t + 'autres travaux « … ' + ((/Les autres travaux[^.]*\./.exec(e1) || ['absente'])[0]) + ' » ; « ' + PRE + ' » : fiche ' + (f1.indexOf(PRE) >= 0 ? 'oui' : 'non') + ', constat ' + JSON.stringify(Object.keys(pdf).map(k => k + (pdf[k].indexOf(PRE) >= 0 ? ' oui' : ' non'))));
    R.ok(Object.values(pdf).every(x => x.indexOf('Absences : ') < 0 && x.indexOf('10/11/2026') < 0) && /Absences notées : 10\/11\/2026, 18\/11\/2026/.test(e1), t + 'visite effectuée : absences notées à l\'écran, pas au PDF');
    /* m263 (D2) : la phrase dit aussi la date de la demande et le réseau desservant, que le PDF porte dès qu'ils sont remplis */
    const VU = {demande: ['Demande du 01/12/2026'], motif: null, 'propriétaire': ['Nom Fictif', '06 39 98 00 01', 'nom.fictif@exemple.org', '7 rue Domicile'], 'propriété': ['12 rue Fictive', 'AB 106', 'maison fictive', '37'], 'absences notées': ['Absences : 10/11/2026, 18/11/2026'], 'réseau desservant': ['Habitation desservie par un réseau', 'Gestion Fictive', 'allée Repère'], observations: ['Portail fermé fictif'], 'signature du technicien': ['Signature du technicien']};
    const PAS = ['Réserves fictives saisies', 'sous-sol fictif', 'Soussigné Fictif', '0,81 m', '1,84 m', OBS, PRE, '02/12/2026'], MOTIF = {absent: 'absence', refus: 'refus', hors_zone: 'hors zone'};
    for (const s of ['absent', 'refus', 'hors_zone']){
      await statut(s); const e = await page(), ph = (/Visite non effectuée \([^)]*\) : [^.]*\./.exec(e) || ['absente'])[0], ims = {};
      R.ok(/ : le constat porte la date de la demande, les renseignements sur le propriétaire et la propriété, le motif, les absences notées, le réseau desservant, vos observations et la signature du technicien, sans installation ni conclusion\.$/.test(ph), t + s + ' : « ' + ph + ' »');
      for (const f of ['deleste', 'complet']){
        await C.formeConstat(p, f); const L = await C.relevePdf(p), x = L.filter(q => q[0] === 't').map(q => String(q[4])).join(' | ').replace(/\s+/g, ' '), bas = x.toLowerCase(), im = ims[f] = L.filter(q => q[0] === 'i').length;
        const manque = Object.keys(VU).filter(k => k === 'motif' ? bas.indexOf(MOTIF[s]) < 0 : VU[k].some(y => x.indexOf(y) < 0)), trop = PAS.filter(y => x.indexOf(y) >= 0), nb = L.some(q => q[0] === 't' && String(q[4]).trim() === '9');
        R.ok(!manque.length && !trop.length && !nb, t + s + ', formulaire ' + (f === 'deleste' ? 'délesté' : 'complet') + ' : le PDF porte ce que dit la phrase (manque : ' + JSON.stringify(manque) + ' ; en trop : ' + JSON.stringify(trop) + (nb ? ', nombre du WC' : '') + ' ; ' + im + ' images)');
      }
      const r = (await G.lire()).rappels.join(' | ');
      /* les mêmes champs vides : le formulaire délesté n'a ni demande, ni absences, ni réseau, ni conclusion ; le complet garde leurs libellés, sans valeur ; la signature du propriétaire n'y est jamais */
      const im = await p.evaluate(() => { const T = window.__VT, c = T.S.visites[0].constat, k = {}; window.__k = [c, k, T.S.visites[0].absences]; ['demande', 'reseau', 'reseauGest', 'reseauRue', 'observations', 'sigProp'].forEach(x => { k[x] = c[x]; c[x] = ''; }); T.S.visites[0].absences = []; return Object.keys(k).length; }), w = {};
      for (const f of ['deleste', 'complet']){ await C.formeConstat(p, f); const L = await C.relevePdf(p); w[f] = [L.filter(q => q[0] === 't').map(q => String(q[4])).join(' | ').replace(/\s+/g, ' '), L.filter(q => q[0] === 'i').length]; }
      await p.evaluate(() => { const [c, k, a] = window.__k; Object.assign(c, k); window.__VT.S.visites[0].absences = a; });
      R.ok(!/Demande du|Absences|Conclusion :|desservie|dans la rue|Observations :/.test(w.deleste[0]) && /Habitation desservie par un réseau/.test(w.complet[0]) && ['01/12/2026', '10/11/2026', 'Gestion Fictive', 'allée Repère', 'Portail fermé fictif'].every(y => w.complet[0].indexOf(y) < 0) && w.deleste[1] === ims.deleste && w.complet[1] === ims.complet,
        t + s + ', ' + im + ' champs vidés : rien de tout cela au formulaire délesté, aucune valeur au complet, autant d\'images sans la signature du propriétaire');
      R.ok(/ : passez-le en « Visitée » si la visite a eu lieu\. Les absences notées restent à l'écran du constat ; le PDF d'une visite effectuée ne les imprime pas\.$/.test(r), t + s + ', installations saisies : « ' + r + ' »');
    }
    /* « Reprendre du croquis » */
    await G.neuf(); await G.dessiner([['r', 'regard', 0, 0], ['B', 'boite', 0, -4, {res: 'EU'}]], [['T1', 'r', 'B']]); const m1 = await G.reprendre();
    await G.neuf(); await G.dessiner(WC_EV, WC_EV_TR); const m2 = await G.reprendre(), m3 = await G.reprendre();
    R.ok(m1 === 'Rien à reprendre : aucune installation du croquis n\'est comptée au constat.', t + 'croquis d\'un regard et d\'une boîte : « ' + m1 + ' »');
    R.ok(/^Constat complété depuis le croquis \(\d+ valeurs\)\.$/.test(m2) && m3 === 'Rien à reprendre : le constat porte déjà ces valeurs, ou vous les avez modifiées.', t + '(témoin) croquis d\'un WC et d\'un évier : « ' + m2 + ' », puis « ' + m3 + ' »');
  } catch (err){ R.ok(false, t + 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, t + ': aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* m252 B (T2, D2) : le panneau « Constat » du croquis montre ce que « Reprendre du croquis » écrit sur un constat neuf, colonne par colonne (nombre,
   raccordement, conformité, méthodes). Une seule page, croquis ouvert : chaque croquis est injecté, le panneau lu, puis comparé à la reprise faite sur un
   constat neuf (constatDepuisCroquis, constatEval) et à l'attendu écrit ici. Raccordement : le libellé du code écrit ; rien d'écrit : « à préciser » ou
   « plusieurs ». Ensuite le vrai geste (croquis fermé, bouton touché), et le croquis ouvert sans l'application (croquis/index.html) */
async function panneauReprise(){
  const t = 'm252 B : ', A = await C.ouvrir(), p = A.p, G = gestesLiens(p), ED = 'Réseau EU départemental', PD = 'Réseau EP départemental', PU = 'Puits : rejet dans un puits';
  const w = (x, q) => ['w', 'wc', x || 0, 0, q], d = (x, q) => ['d', 'descente', x || 0, 0, Object.assign({cote: 'arriere', visitable: 'oui'}, q)], NV = {visitable: 'non'}, B = (g, x) => ['B' + g, 'boite', x || 0, -5, {res: g}], TW = g => [['Tw', 'w', 'B' + g]], TD = g => [['Td', 'd', 'B' + g]];
  const st = (k, x) => ({dec: {[k]: {st: x}}}), bar = r => ({bar: {v: 1, regles: r, manu: {}}}), doss = x => ({doss: Object.assign({reseau: 'EU', observation: 'WC : fuyard', preconisation: 'Réparation', localisation: '', installation: ''}, x)});
  const FO = [w(0), ['R1', 'regard', 0, -4], ['F', 'fosse', -3, -7], ['R3', 'regard', 0, -10], B('EU')], FT = [['T0', 'w', 'R1'], ['T1', 'R1', 'F'], ['T2', 'F', 'R3'], ['T3', 'R3', 'BEU']], EU = {res: 'EU'}, DOUTE = [['T0', 'w', 'R1', EU], ['T1', 'R1', 'F', EU], ['T2', 'F', 'R3', EU], ['T3', 'R3', [0, -14], EU], ['Tx', [-5, -4], 'R1', EU]]; FO[4][3] = -14;
  const CAS = [
    /* témoins : le panneau disait déjà juste */
    ['WC vers les EU', [w(), B('EU')], TW('EU'), {}, ['EU WC | 1 | ' + ED + ' | Oui | E']],
    ['descente visitable vers les EP', [d(), B('EP')], TD('EP'), {}, ['EP Gouttière(s) arrière | 1 | ' + PD + ' | Oui | E']],
    ['WC vers les EP', [w(), B('EP')], TW('EP'), {}, ['EU WC | 1 | ' + PD + ' | Non | E']],
    ['WC vers les EP, rejet écarté', [w(), B('EP')], TW('EP'), st('eu-ep:w', 'ecartee'), ['EU WC | 1 | ' + PD + ' | Non | E']],
    ['WC vers les EP, à arbitrer', [w(), B('EP')], TW('EP'), bar({'eu-ep': 'arbitrer'}), ['EU WC | 1 | ' + PD + ' | Non | E']],
    ['descente vers les EU', [d(), B('EU')], TD('EU'), {}, ['EP Gouttière(s) arrière | 1 | ' + ED + ' | Non | E']],
    ['tampon béton en EP (réserve sur le regard)', [d(), ['r', 'regard', 0, -3, {tampon: 'beton'}], B('EP')], [['T1', 'd', 'r'], ['T2', 'r', 'BEP']], {}, ['EP Gouttière(s) arrière | 1 | ' + PD + ' | Oui | E']],
    ['tampon béton en EU (non-conformité du regard, pas du WC)', [w(), ['r', 'regard', 0, -3, {tampon: 'beton'}], B('EU')], [['T1', 'w', 'r'], ['T2', 'r', 'BEU']], {}, ['EU WC | 1 | ' + ED + ' | Oui | E']],
    ['fosse traversée', FO, FT, {}, ['EU WC | 1 | Fosse septique | Non | E']],
    ['fosse évitée par un by-pass', FO, FT.concat([['T4', 'R1', 'R3']]), {}, ['EU WC | 1 | ' + ED + ' | Oui | E']],
    ['WC au puits', [w(), ['W', 'puits', 0, -5]], [['Tw', 'w', 'W']], {}, ['EU WC | 1 | ' + PU + ' | Non | E']],
    ['WC au puits, rejet mis en réserve dans Contrôles', [w(), ['W', 'puits', 0, -5]], [['Tw', 'w', 'W']], {geste: 'eu-puits:w'}, ['EU WC | 1 | ' + PU + ' | Non | E']],
    ['descente au puits, rejet écarté', [d(), ['W', 'puits', 0, -5]], [['Td', 'd', 'W']], st('ep-puits:d', 'ecartee'), ['EP Gouttière(s) arrière | 1 | ' + PU + ' | Oui | E']],
    ['descente au puits, à arbitrer', [d(), ['W', 'puits', 0, -5]], [['Td', 'd', 'W']], st('ep-puits:d', 'arbitrer'), ['EP Gouttière(s) arrière | 1 | ' + PU + ' |  | E']],
    ['descente non visitable, anomalie écartée', [d(0, NV), B('EP')], TD('EP'), st('dep-nv:d', 'ecartee'), ['EP Gouttière(s) arrière | 1 | ' + PD + ' | Oui | E']],
    ['descente non visitable, à arbitrer', [d(0, NV), B('EP')], TD('EP'), st('dep-nv:d', 'arbitrer'), ['EP Gouttière(s) arrière | 1 | ' + PD + ' |  | E']],
    /* le panneau disait autre chose que la reprise */
    ['descente non visitable retenue', [d(0, NV), B('EP')], TD('EP'), {}, ['EP Gouttière(s) arrière | 1 | ' + PD + ' | Non | E']],
    ['deux descentes, une seule non visitable', [d(0, NV), ['e', 'descente', 3, 0, {cote: 'arriere', visitable: 'oui'}], B('EP')], TD('EP').concat([['Te', 'e', 'BEP']]), {}, ['EP Gouttière(s) arrière | 2 | ' + PD + ' | Non | E']],
    ['descente au puits, rejet retenu', [d(), ['W', 'puits', 0, -5]], [['Td', 'd', 'W']], {}, ['EP Gouttière(s) arrière | 1 | ' + PU + ' | Non | E']],
    ['descente au puits, rejet mis en réserve dans Contrôles', [d(), ['W', 'puits', 0, -5]], [['Td', 'd', 'W']], {geste: 'ep-puits:d'}, ['EP Gouttière(s) arrière | 1 | ' + PU + ' | Oui | E']],
    ['WC vers les EP, réserve réglée', [w(), B('EP')], TW('EP'), bar({'eu-ep': 'reserve'}), ['EU WC | 1 | ' + PD + ' | Oui | E']],
    ['WC vers les EP, réserve choisie dans Contrôles', [w(), B('EP')], TW('EP'), {geste: 'eu-ep:w'}, ['EU WC | 1 | ' + PD + ' | Oui | E']],
    ['anomalie de la liste rapide posée sur le WC', [w(), B('EU')], TW('EU'), {manu: [{id: 'm1', objId: 'w', reseau: 'EU', obs: 'WC : fuyard', preco: 'Réparation', nc: true, st: 'retenue'}]}, ['EU WC | 1 | ' + ED + ' | Non | E']],
    ['anomalie de la liste rapide posée sur le WC, mise en réserve dans Contrôles', [w(), B('EU')], TW('EU'), {manu: [{id: 'm1', objId: 'w', reseau: 'EU', obs: 'WC : fuyard', preco: 'Réparation', nc: true, st: 'retenue'}], geste: 'm1'}, ['EU WC | 1 | ' + ED + ' | Oui | E']],
    ['anomalie du réseau EP posée sur le WC', [w(), B('EU')], TW('EU'), {manu: [{id: 'm1', objId: 'w', reseau: 'EP', obs: 'Rejet fictif', preco: '', nc: true, st: 'retenue'}]}, ['EU WC | 1 | ' + ED + ' | Oui | E']],
    ['anomalie du dossier, saisie à la main', [w(), B('EU')], TW('EU'), doss({nc: true}), ['EU WC | 1 | ' + ED + ' | Non | E']],
    ['anomalie du dossier, à arbitrer', [w(), B('EU')], TW('EU'), doss({arbitrer: true}), ['EU WC | 1 | ' + ED + ' |  | E']],
    ['deux WC sur deux réseaux', [w(-3), ['v', 'wc', 3, 0], B('EU', -3), B('EP', 3)], TW('EU').concat([['Tv', 'v', 'BEP']]), {}, ['EU WC | 2 | plusieurs : ' + ED + ' ; ' + PD + ' | Non | E']],
    ['deux WC sur deux réseaux, rejet écarté', [w(-3), ['v', 'wc', 3, 0], B('EU', -3), B('EP', 3)], TW('EU').concat([['Tv', 'v', 'BEP']]), st('eu-ep:v', 'ecartee'), ['EU WC | 2 | plusieurs : ' + ED + ' ; ' + PD + ' |  | E']],
    ['deux descentes, vers les EP et la gargouille', [d(-3), ['e', 'descente', 3, 0, {cote: 'arriere', visitable: 'oui'}], B('EP', -3), ['g', 'gargouille', 3, -5]], TD('EP').concat([['Te', 'e', 'g']]), {}, ['EP Gouttière(s) arrière | 2 | plusieurs : ' + PD + ' ; Gargouille |  | E']],
    ['deux WC, un seul relié', [w(-3), ['v', 'wc', 3, 0], B('EU', -3)], TW('EU'), {}, ['EU WC | 2 | à préciser : ' + ED + ' |  | E']],
    ['WC sans tuyau', [w()], [], {}, ['EU WC | 1 | à préciser |  | E']],
    ['descente au puisard', [d(), ['q', 'puisard', 0, -5]], [['Td', 'd', 'q']], {}, ['EP Gouttière(s) arrière | 1 | à préciser : Puisard (infiltration à la parcelle) |  | E']],
    ['réseau privé', [w(), ['j', 'jonction', 0, -5], ['c', 'col', [[-10, -5], 'j', [10, -5]], {res: 'EU', gest: 'P'}]], [['Tw', 'w', 'j']], {}, ['EU WC | 1 | Réseau EU privé : aboutissement public à préciser |  | E']],
    ['fosse douteuse, à arbitrer', FO.slice(0, 4), DOUTE, {}, ['EU WC | 1 | à préciser : Fosse septique à arbitrer (sens d\'un tracé à indiquer) |  | E']],
    ['un puits et le milieu naturel sur la même ligne', [d(-3), ['e', 'descente', 3, 0, {cote: 'arriere', visitable: 'oui'}], ['W', 'puits', -3, -5], ['m', 'milieu', 3, -5]], [['Td', 'd', 'W'], ['Te', 'e', 'm']], {}, ['EP Gouttière(s) arrière | 2 | Puits (' + PU + ' ; Milieu naturel) | Non | E']],
    ['descente sans façade indiquée', [d(0, {cote: ''}), B('EP')], TD('EP'), {}, [], 'aucune indiquée'],
    ['autres appareils : chaudière vers les EU, bidet vers les EP', [['h', 'chaudiere', -3, 0], ['b', 'autre_eu', 3, 0, {nom: 'Bidet'}], B('EU', -3), B('EP', 3)], [['Th', 'h', 'BEU'], ['Tb', 'b', 'BEP']], {}, ['EU Chaudière (purge, condensat) | 1 | ' + ED + ' | Oui | ', 'EU Bidet | 1 | ' + PD + ' | Non | '], 'aucune indiquée'],
    ['autre appareil, anomalie de la liste rapide', [['b', 'autre_eu', 0, 0, {nom: 'Bidet'}], B('EU')], [['Tb', 'b', 'BEU']], {manu: [{id: 'm1', objId: 'b', reseau: 'EU', obs: 'Bidet : fuyard', preco: '', nc: true, st: 'retenue'}]}, ['EU Bidet | 1 | ' + ED + ' | Non | '], 'aucune indiquée'],
    ['méthodes caméra et déclaré, que le constat n\'a pas', [w(0, {meth: ['eau', 'fluo', 'camera', 'declare']}), B('EU')], TW('EU'), {}, ['EU WC | 1 | ' + ED + ' | Oui | E Fl'], 'eau, colorant'],
    ['vue « Après l\'avant-projet » : le WC passe des EP aux EU', [w(), B('EP', -3), B('EU', 3)], [['Ta', 'w', 'BEP', {st: 'supprimer'}], ['Tp', 'w', 'BEU', {st: 'projet'}]], {mode: 'avp'}, ['EU WC | 1 | ' + PD + ' | Non | E']]
  ];
  /* croquis injecté à la vue du moment : objets [id, type, x, y, fiche] ou réseau [id, 'col', points, fiche], tuyaux [id, de, à, fiche] ; décisions, barème, anomalies saisies au croquis (manu) et au dossier (doss) ;
     geste : « Réserve » touché dans Contrôles pour cette anomalie */
  const poser = async (q, v0, [, objs, tr, o]) => {
    const pt = a => typeof a === 'string' ? a : [v0.cx + a[0], v0.cy + a[1]], els = objs.filter(a => a[1] !== 'col').map(([id, ty, x, y, f]) => C.P(id, ty, v0.cx + x, v0.cy + y, f)), I = C.index(els);
    objs.filter(a => a[1] === 'col').forEach(([id, , v, f]) => els.push(C.L(id, 'col', v.map(pt), I, f))); tr.forEach(([id, a, b, f]) => els.push(C.L(id, 'tr', [pt(a), pt(b)], I, f)));
    await q.evaluate(async ([els, o]) => {
      const T = window.__VT, ed = window.__vcEd, S = ed.etat, D = S.doc, mettre = (el, x) => { S.panneau = null; S.sel = null; S.mode = x.mode || 'edl'; D.el = el; D.decisions = x.dec || {}; D.ordre = []; D.anomManu = x.manu || []; if (x.bar) D.bareme = x.bar; else delete D.bareme; ed.synchroniser(); };
      mettre([], {});
      if (T){ const v = T.VC.ctx.v; v.constat = null; for (const a of T.S.anoms.splice(0)) await T.DB.del('anomalies', a.id);
        if (o.doss) T.S.anoms.push(Object.assign({id: 'a-m252', etudeId: v.etudeId, visiteId: v.id, categorie: 'autre', photos: [], photoNonRequise: true, brouillon: false, createdAt: '2026-12-02T08:00:00.000Z', updatedAt: '2026-12-02T08:00:00.000Z'}, o.doss)); }
      mettre(els, o);
    }, [els, o]);
    if (o.geste){ await q.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(q, 500); await q.tap('.vc-panneau [data-a="decNc"][data-cle="' + o.geste + '"][data-v="0"]'); await C.pause(q, 300); }
  };
  const panneau = q => q.evaluate(() => { window.__vcEd.ouvrirPanneau('constat'); const c = document.querySelector('.vc-panneau .vc-pcorps'), x = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : '?';
    return {lg: [...c.querySelectorAll('table.vc-tab tbody tr')].map(r => [...r.cells].map(x).join(' | ')), meth: x([...c.querySelectorAll('p')].find(e => /^Méthodes de contrôle/.test(e.textContent))).replace(/^[^:]*: /, ''), notes: [...c.querySelectorAll('p.vc-muet')].slice(1).map(x), concl: x([...c.querySelectorAll('p')].find(e => /^Conclusion proposée/.test(e.textContent)))}; });
  /* phrases qui vont avec les lignes : rien de repris au raccordement ; vue « Après l'avant-projet » */
  const phrases = (a, avp) => a.notes.some(x => /^« À préciser » ou « plusieurs » : aucun raccordement n'est repris ;/.test(x)) === a.lg.some(x => /à préciser|\| plusieurs :/.test(x)) && a.notes.some(x => x === 'Le constat porte l\'état des lieux : ce panneau le montre, même dans la vue « Après l\'avant-projet ».') === avp;
  /* reprise sur un constat neuf (o.tel : constat tel qu'il est au dossier), écrite comme le panneau : libellé du code, ou rien */
  const repris = tel => p.evaluate(async tel => { const T = window.__VT, v = T.S.visites[0], L = {EU_D: 'Réseau EU départemental', EP_D: 'Réseau EP départemental', FOSSE: 'Fosse septique', MILIEU: 'Milieu naturel', PUITS: 'Puits', GARG: 'Gargouille'}, M = {visuel: 'V', eau: 'E', fluo: 'Fl', fumee: 'Fu', reso: 'R'};
    if (!tel){ v.constat = null; T.constatDepuisCroquis(v, await T.vcResume(v), false); }
    const E = T.constatEval(v, T.anomsOf(v.id)); return {lg: E.rows.filter(x => String(x.r.nb || '').trim()).map(x => [x.r.groupe + ' ' + x.r.label, x.r.nb, L[x.r.raccord] || x.r.raccord, x.conf === 'oui' ? 'Oui' : x.conf === 'non' ? 'Non' : '', (x.r.methodes || []).map(m => M[m] || m).join(' ')]), meth: Object.keys(E.meth).filter(k => E.meth[k]).map(k => ({eau: 'eau', fluo: 'colorant', visuel: 'visuel', fumee: 'fumée', reso: 'résonance'})[k]).join(', ') || 'aucune indiquée'}; }, !!tel);
  /* colonnes qui diffèrent, ligne par ligne */
  const ecart = (a, b) => { const out = [], COL = ['installation', 'nombre', 'raccordement', 'conformité', 'méthodes'], tri = x => x.slice().sort((x, y) => x[0] < y[0] ? -1 : 1), X = tri(a.lg.map(x => x.split(' | ').map(s => s.trim()))), Y = tri(b.lg);
    if (X.length !== Y.length) out.push(X.length + ' ligne(s) au panneau, ' + Y.length + ' au constat');
    X.forEach((x, i) => (Y[i] || []).forEach((y, k) => { if (k !== 2 ? (x[k] || '') !== y : y ? x[2].toLowerCase().indexOf(y.toLowerCase()) < 0 || /à préciser|^plusieurs/.test(x[2]) : !/à préciser|^plusieurs/.test(x[2])) out.push(x[0] + ', ' + COL[k] + ' : « ' + (x[k] || '') + ' », constat « ' + y + ' »'); }));
    if (a.meth !== b.meth) out.push('méthodes de contrôle : « ' + a.meth + ' », constat « ' + b.meth + ' »'); return out.join(' ; '); };
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false}); let v0 = await C.vue(p); const n0 = CAS.find(c => c[0] === 'descente non visitable retenue');
    /* croquis neuf, pas encore enregistré : le panneau dit déjà juste, et ne l'enregistre pas */
    await poser(p, v0, n0); const e0 = await panneau(p), s0 = await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; return [T.planDe(v.id), T.VC_RESUMES.has(v.id), !!v.constat].join(); });
    R.ok(JSON.stringify(e0.lg) === JSON.stringify(n0[4]) && s0 === 'false,false,false', t + 'croquis neuf, pas encore enregistré, ' + n0[0] + ' : « ' + e0.lg.join() + ' » ; plan, résumé, constat au dossier : ' + s0);
    await p.evaluate(() => { const ed = window.__vcEd, D = ed.doc(); D.rev = (D.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
    for (const cas of CAS){ await poser(p, v0, cas); const a = await panneau(p), b = await repris(), x = ecart(a, b);
      R.ok(JSON.stringify(a.lg) === JSON.stringify(cas[4]) && a.meth === (cas[5] || 'eau') && !x && phrases(a, cas[3].mode === 'avp'), t + cas[0] + ' : « ' + (a.lg.join(' » ; « ') || 'aucune ligne') + ' » ; méthodes : ' + a.meth + (x ? ' ; constat : ' + x : '')); }
    /* même panneau, conclusion proposée comprise, dans les deux vues du dernier croquis */
    const v1 = await panneau(p); await p.evaluate(() => { const ed = window.__vcEd; ed.etat.mode = 'edl'; ed.synchroniser(); }); const v2 = await panneau(p);
    R.ok(v1.lg.length === 1 && JSON.stringify([v1.lg, v1.meth, v1.concl]) === JSON.stringify([v2.lg, v2.meth, v2.concl]) && phrases(v2, false), t + 'mêmes lignes et même conclusion proposée dans les deux vues : « ' + v1.concl + ' » et « ' + v2.concl + ' »');
    /* le vrai geste : plusieurs lignes à la fois, croquis fermé, « Reprendre du croquis » touché */
    await poser(p, v0, ['', [w(-6), ['l', 'lavelinge', -3, 0], d(0, NV), ['g', 'grille', 3, 0], ['b', 'autre_eu', 6, 0, {nom: 'Bidet'}], B('EU', -3), B('EP', 3)], [['Tw', 'w', 'BEP'], ['Tl', 'l', 'BEU'], ['Td', 'd', 'BEP'], ['Tg', 'g', 'BEP'], ['Tb', 'b', 'BEU']], {}]);
    const a = await panneau(p); await p.evaluate(() => { const ed = window.__vcEd, D = ed.doc(); D.rev = (D.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400); await C.fermerCroquis(p); await C.pause(p, 400);
    const m = await G.reprendre(), b = await repris(true), x = ecart(a, b);
    R.ok(a.lg.length === 5 && /^Constat complété depuis le croquis/.test(m) && !x, t + 'croquis fermé, « Reprendre du croquis » touché : « ' + a.lg.join(' » ; « ') + ' »' + (x ? ' ; constat : ' + x : ''));
    /* croquis ouvert sans l'application : même règle avec ce qu'il connaît ; ses méthodes à lui restent toutes montrées */
    const q = await A.ctx.newPage(); q.on('pageerror', e => A.erreurs.push(String(e))); await q.goto(A.url + 'croquis/index.html'); await q.waitForFunction(() => window.__VCL && window.__VCL.demo, null, {timeout: 8000}); await q.evaluate(() => window.__VCL.demo());
    await q.waitForFunction(() => window.__vcEd && window.__vcEd.doc(), null, {timeout: 8000}); await C.pause(q, 300); v0 = await C.vue(q);
    for (const cas of CAS.filter(c => !(c[3].doss))){ await poser(q, v0, cas); const a = await panneau(q), cam = /caméra/.test(cas[0]), sans = /sans façade/.test(cas[0]);
      R.ok(JSON.stringify(a.lg) === JSON.stringify(cas[4].map(s => cam ? s + ' Ca D' : s)) && a.meth === (cam ? 'eau, colorant, caméra, déclaré' : sans ? 'eau' : cas[5] || 'eau') && phrases(a, cas[3].mode === 'avp'), t + 'croquis seul, ' + cas[0] + ' : « ' + (a.lg.join(' » ; « ') || 'aucune ligne') + ' » ; méthodes : ' + a.meth); }
  } catch (err){ R.ok(false, t + 'exception du test : ' + (err && err.stack || err)); }
  finally { R.ok(!A.erreurs.length, t + 'aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

(async () => {
  try {
    await reglagesAides();
    await reglagesAccroches();
    await conclusionPlan();
    await arbitrage();
    await arbitrageFosse();
    await motLavabo();
    await lavaboPiece();
    await evierPiece();
    await lavaboConstat();
    await pieceAutrement();
    await motsAppareil();
    await pieceDouble();
    await ligneAjoutee();
    await ligneAjouteeCroquis();
    await evierEtPiece();
    await evierEtPieceErreur();
    await lieuxEnTete();
    await coteDescente();
    await bonReseau();
    await nomGris();
    await cas('1 NC choisie en EP, dessin changé pendant le retrait puis rétabli', 'relier();', 'true', false, {nature: 'NC', constat: 'non_conformes'});
    await cas('2 réserve choisie en EU, dessin changé pendant le retrait puis rétabli', '', 'false', true, {nature: 'réserve', constat: 'reserves'});
    await lavabo();
    await telephones();
    await depuis162();
    await fosseSurLigne();
    await puits();
    await destination();
    await autresDouble();
    await laveMains();
    await autresApparies();
    await autresProches();
    await autresV170();
    await autresRestaures();
    await autresPdf();
    await autresAvantReprise();
    await autresAnomalie();
    await suggestionsAutres();
    await autresParObjet();
    await constatImprime();
    await constatSansCroquis();
    await puitsMain();
    await puitsCroquis();
    await puitsSigne();
    await puitsSansCroquis();
    await puitsInfiltration();
    await arbitrageGarde();
    await rappelConforme();
    await planCoupe();
    await ouiNonSansNombre();
    await reprendreSansPerdre();
    await fenetresTouchees();
    await listeAuFil();
    await signeInchange();
    await nombrePose();
    await croquisSupprime();
    await autreRemise();
    await phrasesConstat();
    await panneauReprise();
  } catch (e){ R.ok(false, 'exception du test : ' + (e && e.stack || e)); }
  R.fin();
})();
