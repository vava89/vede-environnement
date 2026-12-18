# Repli sur l'adresse (souhait 14) : conception de m209

## Objet et sources
- Texte présenté au formulaire du 12 déc. 2026 (mot pour mot) : « Depuis la v1.7.5, le plan se centre à l'ouverture sur la parcelle du dossier. Quand elle manque (pas de référence au tableau, ou numéro absent du plan), la vue reste celle d'avant (tout le fond). Le repli centrerait alors sur l'adresse du dossier : numéro de voirie et nom de la rue, lus dans les textes du plan ; rien ne quitte la tablette ; ni l'analyse, ni le constat, ni le PDF ne changent. Il ne sert que si vos plans DXF portent ces textes, ce que personne n'a encore vérifié. »
- Q17 « Sur vos plans DXF, que montre la ligne « Textes reconnus » ? » : d « Je n'ai pas regardé : faites-le quand même » ; note : « Comme a, essayé sur le plan de démonstration seulement ; sans effet sur un plan qui n'a pas ces textes. » ; a : « Repli sur le numéro et la rue : un ou deux correctifs, après le souhait 13. »
- Cadrage : cadrage-v170.md § 14, l. 344-361 (Q2 : « La première : centrer sur la mauvaise maison est pire qu'un toucher de plus. ») ; cartes m182 à m185 : conception-v173.md l. 462-492. Cadrage retenu sauf avis contraire (7 nov.) ; [p] : présomption.

## Repères (arbre de m208)
C: reperer 853, messageRepere 954 ; éditeur : aideOuEst 8233, reperage 8356, cadrerSur 8375, boutonAjuster 8398, allerAuDossier 8404, calquesHtml 8948, chargerFichier 9531, ouvrir 10681.
I: vcOuvrir 4424 (cible toujours donnée, refCad parfois vide) ; vcPreparer 4477 (doc.adresse à chaque ouverture). index.html ne change pas.

## Décisions
R1. Quand : seulement si la parcelle rend 'rien' (pas de référence, illisible, absente, plan sans n° de parcelle) ; 'trouve' et 'doute' l'emportent. Moments de m182 à m185 : première ouverture d'un croquis vide sans vue enregistrée, fond chargé dans un croquis vide, « Aller au dossier », Ajuster d'un croquis vide. Ni calage (le dessin posé ailleurs changerait le PDF), ni choix du fond, ni Chercher. Non faits (hors du texte) : désaccord parcelle-adresse (Q3), doute de parcelle départagé, Chercher par adresse, rue sans numéro [p].
R2. Il faut une cible, un numéro dans l'adresse et un texte 'numvoie' au moins (visible ou masqué) ; sinon rien ne change.
R3. lireAdresse (pure) : sans accents, majuscules ; tranches (« 12-14 », « 12 à 14 »…) → 12 ; code postal (5 chiffres) et suite ôtés. Numéro : premier nombre de 1 à 4 chiffres (pas 0 ; « 12B » admis) suivi, après un indice, d'un type de voie ; sinon le premier nombre. Indice : BIS, TER, QUATER (B, T, Q) ou lettre seule sauf R. Type : le mot suivant, s'il en est un (R, AV, BD… compris) ; plus loin, un type est un mot (« rue de la Place »). Nom : mots suivants jusqu'à un complément (BATIMENT, APPARTEMENT…) [p], sans articles (DE, DU, LA, L…) ni nombres, abréviations (ST, GAL…) développées. Clé : le mot le plus long (à égalité le premier), hors titres (SAINT, GENERAL…) s'il en reste un autre. Les voies du plan se lisent de même.
R4. Plan : chaque nombre d'un texte 'numvoie' compte, avec son indice (« 12-14 » : 12 et 14) ; le numéro avec l'indice du dossier, sinon sans ; un dossier sans indice ne prend pas « 12B ». Endroits comme reperer (contour, sinon 10 m). Deux mots s'accordent, égaux ou l'un début de l'autre sur 4 lettres au moins [p]. V+ : voies qui portent la clé, au meilleur score (mots du dossier, + 1 si même type) ; V- : les autres voies à mots ; d+, d- : distance au plus proche texte de V+, de V-.
R5. Choix : dossier sans nom ou plan sans voie à mots : doute, même pour un endroit (rien ne vérifie la rue ; Q2 ; amendé le 18 déc. [p]). V+ vide : doute, même pour un endroit. Sinon un endroit est retenu si d+ ≤ 1,5 × d- (V- vide : retenu) ; aucun → doute, tous proposés ; un → trouvé ; plusieurs → le plus proche si le suivant est au-delà de 2 × d+ + 20 m, sinon doute. Amendement : pas de plancher de 60 m, sinon « 12 allée des Essais » cadrerait le 12 de la rue Fictive (démonstration ; Q2) [p].
R6. Libellé : l'adresse à partir du numéro, sans code postal, coupée à 40 [p].
- Trouvé : cadrerSur, comme la parcelle ; « Plan centré sur le 12 rue Fictive » (4 s), suivi au besoin (6 s) de « ; parcelle AB 999 introuvable sur ce plan » (« parcelles … introuvables »), « ; référence cadastrale « x » non reconnue » ou « ; aucun n° de parcelle reconnu sur ce plan ». Chercher non prérempli.
- Doute : vue d'un doute de parcelle ; barre « Où est le 12 rue Fictive ? », pastilles « 1 · près de RUE FICTIVE » ; au-delà de 4 : « Le 12 rue Fictive figure à N endroits du plan : Fond > Chercher sur le plan » et Chercher prérempli du numéro ; sinon, message et préremplissage de la parcelle.
- Rien : avec une référence, comme avant ; sans : « 99 rue Fictive introuvable sur ce plan : Fond > Chercher sur le plan » (6 s), Chercher prérempli de « 99 ».
R7. Panneau Fond, repli possible : ligne « Dossier : 12 rue Fictive » même sans référence et puce « Aller au dossier », même si la référence ne se lit pas [p].
R8. Inchangés : analyse, constat, PDF (fait du dessin et du fond [p]), DXF, calage, choix du fond, Chercher, Textes reconnus, champs du dossier ; rien ne quitte la tablette ; rien à l'ouverture d'un croquis commencé ou à vue enregistrée, sans croquis, ni dans le module seul.
R9. Moteur pur exporté : lireAdresse ; repererAdresse(fond, adresse, off), de la forme de reperer, plus source 'adresse', num, indice, libelle (items vides) ; repererDossier(fond, cible, adresse, off) : reperer tel quel, sauf parcelle 'rien', repli possible et adresse trouvée, en doute, ou rien sans référence : alors l'adresse, avec parcelle (sa raison y reste ; celle de l'adresse vaut '' si trouvée). messageRepere lit source ; contours et endroits sortis de reperer, partagés. Éditeur : reperage (S.reperage.source), aideOuEst, boutonAjuster, allerAuDossier, calquesHtml.

## Tests existants
commun.js : etudeEtDossier prend o.adresse (défaut « 12 rue Fictive ») ; ouvrirCroquis, sauf o.repli, à chaque ouverture : si S.reperage.source vaut 'adresse', S.reperage, S.repere, S.vueDossier, S.ouEst, S.chercheInit à null, message éteint et vidé, ajusterVue(), redessiner() ; puis cible sans référence → null (inerte avant m209). cadrage.js : n4, n8 bis, n12 (AB 999), n15 : o.adresse « 99 rue Fictive » ; n5, n11 (sans référence) : o.repli et « rue Fictive » ; attendus inchangés.

## Scénarios (démonstration ou fonds écrits ; dossiers fictifs)
T1 (reproduit). vm, section l : repererDossier(demo, {refCad: ''}, '12 rue Fictive', O0) → trouvé, source 'adresse', cadre = boiteDemo(64, 76), marque dans la 106, libellé « 12 rue Fictive » (avant : « not a function », sans plantage). Navigateur n24 : sans référence, {repli: true} → vue de « AB 106 » (comme n1), « Plan centré sur le 12 rue Fictive », cercle, Chercher vide (avant : vue d'Ajuster, aucun message).
T2 « AB 101 » : la parcelle l'emporte ; vm : repererDossier égale reperer.
T3 « AB 999 » : vue de la 106, message de R6 (6 s) ; « AB 998, AB 999 » : pluriel.
T4 « x » illisible : message de R6, ligne « … (référence non reconnue) » et puce.
T5 « 99 rue Fictive » sans référence : vue d'Ajuster, message de R6, Chercher « 99 » ; avec « AB 999 » : comme n4.
T6 deux rues à 200 m (« RUE FICTIVE », « RUE DES ESSAIS »), un « 12 » à 10 m de chacune : chaque adresse cadre son 12.
T7 deux « 12 » à 30 et 40 m de « RUE FICTIVE » : doute, deux pastilles ; à 10 et 100 m : le premier.
T8 démonstration, « 12 allée des Essais » ou « 12 avenue Inconnue » : doute, une pastille « 1 · près de RUE FICTIVE ».
T9 fond sans voie : un « 12 » → doute, une pastille « 1 » ; deux → doute ; adresse « 12 » seule (démonstration) → doute, une pastille « 1 · près de RUE FICTIVE » ; touchée : vue de T1.
T10 lectures (vm) : « 12 bis rue Fictive », « 12B r. Fictive » (12, B, RUE) ; « 12-14 » (12) ; « N° 12, av. du Gal Fictif » (AVENUE, FICTIF) ; « 8 rue du 8 Mai 1945 » (MAI) ; « 4 rue de la Place » (PLACE) ; « Bâtiment B, 12 rue Fictive 99000 Ville-Exemple » (12, FICTIVE) ; « rue Fictive », null (sans numéro) ; plan « R DES EXEMPL » pour « rue des Exemplaires » : accord.
T11 sans référence : ligne « Dossier : 12 rue Fictive » et puce « Aller au dossier » (vue de T1) ; fond DOUTE (sans n° de voirie) : ni l'une ni l'autre.
T12 Ajuster d'un croquis vide : tout le plan, puis l'adresse.
T13 fond chargé par le panneau (croquis vide, sans référence) : message du fond puis celui de R6.
T14 témoins : fonds DOUTE, CINQ ; adresse sans numéro ; croquis commencé ; module seul ; n14, n17, n18 ; vm a à k, compat, aleatoire ; PDF, constat.
T15 vm : fond et cible intacts ; fond de f plus n° de voirie et voies, parcelle absente : médiane de 5 appels sous 100 ms [p].

## Découpage
Un seul correctif, m209 (9e depuis la fusion de la v1.7.6 [p]).

## Carte « Fait » de m209
(à remplir)
