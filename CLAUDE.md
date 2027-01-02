# VÉDÉ Terrain : consignes de travail

## Réponses
- En français. Une réponse factuelle commence par « - Fiabilité XX % - ». Signaler les présomptions.

## Données et sécurité (dépôt public)
- Jamais de données réelles dans le dépôt, les tests, les captures ou les PR (Excel, export, fiche, photo, dossier de commune, formulaire,
  plan DXF). Données fictives seulement : « 12 rue Fictive », « Ville-Exemple », « Nom Fictif », exemple.org, 06 39 98 xx xx, 01 99 00 xx xx ;
  fond de plan : `VCroquis.demoDxf()`. Les fichiers réels envoyés par l'utilisateur restent hors du dépôt ; les agents de relecture ne les ouvrent pas.
- Jamais de mot de passe, clé ou secret dans le code ou le fil (la clé d'envoi des mails reste sur la tablette).
- Aucune commune réelle comme valeur par défaut ; le logo VÉDÉ est le logo par défaut.
- Ne jamais afficher les lignes 370-371 d'`index.html` (images base64). Ne jamais tuer un processus qu'on n'a pas lancé. Pas de `rm -rf` sur une variable.

## Règles métier
- Descente non visitable = NC. Tampon béton : NC en EU, réserve en EP. Siphon de garage → EU ; siphon de sol → EP.
- Fosse septique hors fonction grâce à un by-pass : pas d'anomalie (elle ne compte que si l'eau ne peut pas l'éviter).
- Nature des anomalies (souhait 13 ; S14 b, S15 a, S16 b du 17 nov. 2026) : les anomalies types se règlent dans les Réglages (non-conformité,
  réserve ou à arbitrer, jamais « pas d'anomalie ») et valent partout. D'origine, trois réserves : « Descente EP obstruée », « Grille arrière
  bouchée (peinture) », « Réseau secondaire (grille arrière) encombré ». Restent imposés : descente non visitable, tampon béton, rejet dans un
  puits. La nature est écrite quand on choisit le type ; elle suit le réseau, et la règle imposée que porte le texte, tant que l'opérateur ne
  l'a pas choisie lui-même. La liste rapide et les règles du croquis se règlent aussi (réserves d'origine : « obstrué ou encombré » et
  « racines » sur un ouvrage EP) ; restent imposés en plus : by-pass, fosse douteuse. Un croquis garde le barème de sa création jusqu'à « Reprendre le barème des Réglages » (Q18 a du 12 déc. 2026) :
  ce qui n'a été ni décidé dans Contrôles ni choisi au dossier suit, liste rapide comprise. Choisir la nature d'une anomalie « à arbitrer »
  du croquis, dans Contrôles ou sur la fiche de l'objet, la retient aussitôt, sauf la fosse douteuse (Q42 a du 22 déc. 2026). Un rejet trouvé par le croquis et mis en
  réserve (réglé, ou choisi après la mise à jour dans Contrôles ou l'anomalie ; Q16 a) rend sa ligne du constat conforme, avec réserve,
  tant que le raccordement vient du croquis ; jamais celui des EU dans un puits.
- Rejet dans un puits (EP ou EU ; Q15 a du 12 déc. 2026) = NC, non modifiable dans la fiche ni les Réglages, sans exception aux gestes généraux de Contrôles ; un puits perdu
  se dessine en puisard. Une anomalie à arbitrer n'est jamais comptée conforme, au croquis comme au dossier (ni non-conformité ni réserve tant que sa nature n'est pas choisie ; Q14 a du 12 déc. 2026). Un drain qui reçoit un équipement EP disperse dans le sol (gestion
  des EP à la parcelle, aucun exutoire attendu, étiquette « dispersion dans le sol ») (décisions du 13 nov. 2026).
- Boîte au réseau indiqué : ce qui est dessiné après elle est jugé, quand il y a quelque chose (un puits devient non conforme) ; sinon le réseau
  indiqué compte (Q61 a du 23 déc. 2026). Sans collecteur, un regard public à l'autre réseau après elle (sa fiche, sinon le regard public ou
  le tuyau qui en repart) la met en défaut, et ses eaux vont à ce réseau (m265). Sur le chemin d'un collecteur, seule compte la boîte par où
  l'eau passe, jamais celle d'un voisin. Un regard sans
  réseau qui ne reçoit que des EP se juge comme en EP (m251).
- Le PDF est le livrable. Un constat signé n'est jamais modifié. Croquis désactivé ou absent : comportement de la v1.5.1, sauf l'anomalie « à arbitrer » du dossier (S14 b du 17 nov. 2026, cadrage-sans-croquis), la nature réglée des anomalies types (S15 a) et la photo de la façade (souhait 1 : au dossier,
  et sur la fiche Préco sous l'identification ; ni constat ni plan, Q8, Q9 et Q13 a du 12 déc. 2026) ; une anomalie
  saisie à la main qui nomme un lavabo : ligne « Évier », comme sur le croquis (décision du 7 nov. 2026) ; la suggestion « Lavabo » est
  retirée partout, et une valeur de la boîte trop large pour sa case en 9,5 pt, mais qui tient en 7 pt, s'imprime au constat sur la ligne
  de son libellé, comme en v1.7.0 (réponses du 16 nov. 2026) ; les nouveautés du constat de la v1.7.2 y valent aussi : ni « Autres : »
  ni ligne laissée vide pour écrire à la main, une anomalie qui nomme l'évier ou le lavabo (« c'est pareil », réponse du 18 nov. 2026) et la cuisine
  ou la salle de bain (texte ou localisation) compte sur la ligne de la pièce, ou seulement sur la ligne « Évier » quand celle-ci est comptée, sauf si
  elle nomme aussi un appareil de la pièce (lave-vaisselle ; douche ou baignoire) ou si le texte énumère les deux (« Évier et salle de bain ») ou dit
  de la pièce, à part, un défaut connu (« Évier bouché. Salle de bain sur EP. » ; Q51 b du 23 déc. 2026),
  ligne « Boîte à l'intérieur ou à l'extérieur de la propriété », colonne « Puits » (réponses du 17 nov. 2026) ; le constat délesté
  de la v1.7.3 y vaut aussi : délesté par défaut, formulaire complet au choix de l'étude, quel que soit le croquis ;
  m171 aussi : un toucher qui suit de près un glissé vif n'est pas avalé (réponse du 8 déc. 2026) ; m210 aussi : « SDB », « salle
  d'eau » (comptée comme une salle de bain) et les pluriels (« cuisines ») sont reconnus (Q31 a et Q32 a du 21 déc. 2026) ; m215 aussi :
  « W.C. », « W-C », « lave-linges », « machines à laver » sont reconnus, et la pièce écrite en entier situe aussi le WC ou le
  lave-linge compté (Q21 a et Q22 a du 20 déc. 2026), sauf quand seule la localisation le nomme (« Salle de bain - W.C. ») : l'anomalie
  compte alors sur les deux lignes (Q29 a du 21 déc. 2026) ; m216 aussi : une anomalie du croquis restée « à arbitrer » à sa dernière
  lecture, croquis activé, n'est toujours pas comptée conforme (Q24 a du 20 déc. 2026) ; m217 aussi : le texte gris du champ
  « Réserves » montre ce qui s'imprimera, les seules réserves (Q26 a du 20 déc. 2026) ; m228 aussi : celui du champ « Observations » est,
  constat signé, le texte de la signature, et ne reprend pas les anomalies quand la visite n'est pas effectuée (Q20 a du 20 déc. 2026) ;
  m229 aussi : un champ « Réserves », « Observations » ou « Je, soussigné » fait d'espaces seuls est montré vide, avec ce texte gris (les
  espaces s'effacent quand on le quitte), et « Réserves » n'en a pas quand la visite n'est pas effectuée (Q20 a du 20 déc. 2026) ;
  m234 aussi : une ligne ajoutée à la main est reconnue quelle que soit l'écriture (« W.C. extérieur », « WC à l'étage », « WC 2 »), et chaque
  installation que le texte énumère garde sa ligne (« WC et salle de bain », « WC à l'étage et lave-linge » : les deux) ; ce que la v1.7.7
  rangeait l'est encore, à trois exceptions près (section m234, D8) ; visite non effectuée, « Je, soussigné » ne montre plus de nom gris
  (relecture d'ensemble du 22 déc. 2026) ;
  m249 aussi : « Oui » ou « Non » sur une ligne sans nombre met le nombre à 1, et une question précède le remplacement d'observations ou
  de mesures de la boîte déjà saisies (défauts trouvés le 23 déc. 2026) ;
  m247 aussi : la fiche Préco imprime ses textes en entier, un téléphone annoté ou étranger est gardé tel que saisi, et le second
  téléphone s'imprime, au constat et sur la fiche, quand le premier est vide (Q57 a du 23 déc. 2026) ;
  m242 aussi : une photo en cours d'enregistrement reste à l'anomalie ou à la façade pour laquelle on l'a prise ; une anomalie neuve
  quittée avant la fin est gardée, une anomalie supprimée ne revient pas (défauts trouvés le 23 déc. 2026) ;
  m244 aussi : deux affichages ouverts sur la même tablette (onglet et application installée) : l'ancien relit ce que l'autre a enregistré
  au lieu de l'écraser (défaut trouvé le 23 déc. 2026) ;
  m246 aussi : le tableau est lu juste (dates d'un .ods, CSV, cellules fusionnées, cases en erreur, export de l'application redonné), la ville
  du domicile n'est écrite qu'une fois, et une mise à jour garde ce que le tableau ne donne pas et montre avant de confirmer les dossiers
  commencés dont l'adresse changerait (Q64 a du 23 déc. 2026) ;
  m245 aussi : place manquante sur la tablette : une restauration qui échoue laisse l'étude en place, une saisie refusée est gardée puis
  réécrite, et l'écran le dit (défauts trouvés le 23 déc. 2026) ;
  m248 aussi : au constat et sur la fiche, « Demande du » et le « Nombre » de la catégorie trop longs sont réduits au lieu d'en recouvrir
  d'autres, un signe que la police n'a pas (« Ÿ », « ≤ ») s'imprime par son équivalent, et « Observations trop longues » paraît quand le
  PDF coupe (défauts trouvés le 23 déc. 2026) ;
  m252 aussi : les phrases de l'écran du constat disent ce que le PDF imprime ; croquis activé, « Modifier » un constat signé dont le
  croquis a été supprimé depuis le rend comme si la suppression avait précédé la signature (défauts trouvés le 23 déc. 2026) ;
  m250 aussi : un second toucher rapide au même endroit n'agit plus sur l'écran que le premier vient d'ouvrir, un réglage tapé juste avant
  de quitter la page est gardé, la catégorie et la case « Ajouter à mes anomalies types » suivent le texte, et les exports sont complets
  : fiche au ZIP dès qu'un dossier a une observation, colonnes au même nom toutes gardées, vrai nom des photos (défauts trouvés le 23
  déc. 2026 ; Q62 a et Q63 b) ;
  m240 aussi : une anomalie qui dit plusieurs lieux en tête de phrase (« RDC : évier bouché. Étage : WC descellé. ») se range lieu par
  lieu quand une ligne est ajoutée à la main, et un lieu dit en règle n'y range rien ; « exutoire EP », « pollution du réseau EP » en fin
  de texte se lisent comme une connexion au réseau EP (limite de m234 et défauts trouvés le 23 déc. 2026) ;
  m258 aussi : des observations ou des réserves écrites ou reprises, que le dossier dépasse ensuite, donnent un point à vérifier (anomalie
  ajoutée, changée ou retirée) qui ne bloque rien, et un constat signé dont les observations sont remplies dit lui aussi que le dossier a
  changé (défaut trouvé à la relecture d'ensemble de la v1.7.9) ;
  m256 aussi : une photo que l'appareil n'a plus est dite « Photo introuvable », avec sa croix, et ne compte plus comme photo ; « Pas de
  photo » montre ce qui est enregistré ; un téléphone étranger ou annoté s'appelle depuis l'en-tête du dossier ; le tableau est lu sous
  des en-têtes fusionnés, avec « Section cadastrale » et l'adresse du propriétaire ; « Retirer la dernière » absence rend le statut
  qu'elle avait remplacé ; un point seul ne vaut pas signature ; de deux façades choisies dans deux affichages, la dernière choisie reste
  (défauts trouvés le 23 déc. 2026) ;
  m255 aussi : « Valider » dit ce qui a changé au constat depuis la signature du propriétaire et propose de le faire signer à nouveau (on
  peut passer outre ; signé avant : rien) ; une anomalie saisie à la main rangée sur aucune ligne, ou sur une ligne sans nombre, donne un
  point à vérifier qui ne bloque rien ; visite non effectuée, l'adresse ou le nom manquants y sont dits (Q58 a et Q59 a du 23 déc. 2026) ;
  m261 aussi : l'écran du constat suit la frappe (réponses, conclusion, préconisations), comme le PDF ; une fiche ou un export attend la
  photo en cours d'enregistrement, et le dit ; une localisation qui ne fait que redire l'installation du texte (« WC de l'étage », « WC »)
  n'ajoute pas la ligne du formulaire (au moindre doute, les deux lignes, comme avant) ; une étude ancienne aux colonnes du même nom se
  met à jour sans perte ; « oe » trouve « œ » ; la catégorie « Automatique » d'une anomalie type suit son libellé ; les dossiers voisins
  gardent leur place ; au clavier d'un ordinateur, le bouton actionné garde le focus (défauts trouvés à la relecture d'ensemble du 26 déc.
  2026) ;
  m263 aussi : un motif (« Absent », « Refus », « Hors zone ») choisi au dossier, puis ôté au constat, rend le statut qu'il avait remplacé
  ; la liste de gauche suit la fiche contact et ne ralentit plus la frappe au constat ; visite non effectuée, la phrase de l'écran dit
  aussi la date de la demande et le réseau desservant ; la catégorie d'un type choisi en v1.7.9 est gardée (défauts trouvés à la relecture
  d'ensemble du 26 déc. 2026) ;
  m241 aussi : une descente dite « à l'avant », « en façade arrière », « côté rue » ou « côté jardin » (texte ou localisation) se range à
  sa ligne de gouttière, « EP arrière » aussi, quand tout le texte est compris ; au moindre doute, la lecture d'avant (Q60 a du 23 déc.
  2026) ; une phrase qui dit seulement une installation à son bon réseau (« Salle de bain sur EU. ») ne la met plus en non-conformité
  quand une autre est en défaut, et une ligne ajoutée à la main n'efface plus l'évier, le WC ou le lave-linge énuméré avec elle (défauts
  trouvés le 23 déc. 2026) ;
  m264 aussi : deux côtés d'une descente dits l'un après l'autre sans ponctuation ne se confondent plus, une descente seulement nommée à
  côté d'une autre en défaut ne compte plus, « à raccordé » et « OK ? » ne se lisent plus en règle ; quand une ligne est ajoutée à la
  main, l'installation d'un lieu dit en règle reste conforme, la ligne est reconnue à son lieu par un autre mot (« Étage : toilettes sur
  EP. » et « WC étage », lavabo et évier, SDB et salle de bain), et une installation dite à deux lieux (« WC du RDC et de l'étage »)
  compte aux deux, chacun selon son état ; la salle de bain ou la cuisine énumérée avec elle (« Étage : WC et cuisine sur EP. ») garde sa
  ligne, comme toute installation dite en défaut au même lieu (« Étage : WC bouché, évier bouché. ») ; un champ qu'une extension du
  navigateur marque garde la saisie (défauts trouvés à la relecture d'ensemble du 26 déc. 2026) ;
  m266 aussi : la date de visite écrite par l'application devient celle du jour quand le dossier repasse en « Visitée » un autre jour
  (motif ôté au constat compris, sauf le jour même où il a été posé) sans que rien n'y ait été noté ; la personne rencontrée est une note,
  le reste de la fiche contact non ; sinon, ou si l'opérateur l'a choisie, elle reste, et le message le dit (défaut trouvé le 2 janv.
  2027) ;
  m267 aussi : une photo que l'appareil n'a plus ou ne sait plus lire n'arrête plus l'étude complète, les fiches ni la restauration : elle
  seule y manque, classeur et CSV compris, l'avis final nomme son dossier, la sauvegarde garde son lien, et une sauvegarde qui la contient
  la rend sur le même appareil ; la fiche d'un dossier dit l'erreur quand la base est fermée, au lieu de sortir sans sa façade (défauts
  trouvés le 2 janv. 2027) ;
  m280 aussi : tablette en mode sombre, les mots, les boutons et les contours trop pâles (« Oui », « Non », « Supprimer », « Non signé »,
  texte gris des champs) se lisent ; en clair, aucune couleur ne change, et les PDF sont les mêmes (défauts trouvés le 2 janv. 2027).

## Façon de travailler
- Correctifs numérotés (m76, m77…), au plus 20 sans fusion ; mise en ligne par lots, sans redemander : chaque lot fini, relu en entier, tous
  les essais repassés (Q79 a du 2 janv. 2027) ; la fusion ne bloque pas le travail. Pour chaque correctif : un test qui
  reproduit le défaut, la batterie verte (`sh tests/tout.sh --navigateur`), un commit en français, l'envoi sur la branche de travail.
- Pas d'identifiant de modèle dans les commits ni les PR.
- Relectures économes : deux relecteurs, contre-vérification seulement des défauts majeurs ou bloquants.
- Tenir à jour `.claude/etat-travaux.md` à chaque envoi, dans le commit envoyé (pas de commit à part) : il est remis dans le contexte après chaque résumé du fil (hooks de `.claude/settings.json`).
- Questions à trancher : toutes par l'artefact-formulaire, comme le 16 nov. ; l'utilisateur n'ouvre pas les PR (7 déc. 2026).
- Le quota hebdomadaire est la limite ; il prime sur le mode « ultracode » (7 déc.) et se dépense à rythme égal, du vendredi au vendredi, un
  septième par jour : la part du jour dépensée, rien n'est lancé avant le lendemain (2 janv. 2027). Sans baisse de qualité : écrire le nécessaire
  (commit de 10 à 15 lignes ; carte « Fait » : fichiers, limites, tests ; ni commit « lancé » ; PR d'un écran ; conception : décisions
  et scénarios de test) ; peu d'étapes (commandes groupées, aucune attente active : batterie en arrière-plan) ; lecture et mise en œuvre
  lourdes par des agents à petit contexte, effort réduit pour les seules tâches mécaniques ; quota relevé avant et après chaque correctif.
- Économie de contexte : sorties courtes (`head`, `cut`, recherche ciblée) ; jamais `croquis/croquis.js` (1 Mo) ni `index.html` en entier.

# Compact instructions
Garder les consignes ci-dessus, l'état des travaux, la tâche en cours et la prochaine étape, les commits et les défauts en cours ;
laisser les sorties brutes des outils et le contenu des fichiers déjà dans le dépôt.
