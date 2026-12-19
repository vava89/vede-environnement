# Défauts mineurs connus (Q20 a, appliquée en attendant la réponse ; 19 déc. 2026)

Source : la liste « Restent » de l'état des travaux, l'archive (ligne 11) et les limites des cartes « Fait », triées le 19 déc.
Un correctif par défaut, par le gabarit .claude/workflows/correctif.js. Ceux qui demandent l'avis de l'utilisateur attendent le
formulaire ; les choix faits seul y vont ensuite (groupe « Choix faits seul »).

## Liste triée (19 déc.)

Sans avis, par impact : 1. « SDB », « salle d'eau », pluriels (m148) : m210. 2. Flèche à l'envers sur un tuyau qui part d'un exutoire
ou d'une boîte vers le réseau indiqué (trop-plein ; plan PDF ; .claude/cadrage-v170.md:157). 3. Étiquette « Projet » de l'aperçu ou
« Replacer toutes les étiquettes » : e.lab écrit, étiquettes de l'état des lieux déplacées (m181 lim. 2 ; conception-v173.md:460).
4. Bulle seule de l'avant-projet : son disque blanc cache le tuyau gardé ; étiquettes qui touchent les bulles (m186). 5. Étiquette
longue « Infiltration au sol » hors du cadre du PDF (m117). 6. « Rejoindre » perd les décisions de Contrôles (m189 lim. 3). 7. « Rejet
au sol » placé dans le bâti (m118). 8. Photo à orientation EXIF tournée sur la fiche Préco PDF (m205 lim. 1). 9. « e.p.st » d'un tracé
sans p. 10. Variante d'A1 (tests/navigateur/dossier.js:229). 11. Double toucher sur ZIP, Excel, CSV, « plans de l'étude », ed.sortie
(m202 lim. 1 et 3). 12. pickType ne rafraîchit pas les pastilles EU/EP ; l'indication « Réserves » liste les « (à arbitrer) » (m203
lim. 9 et 10). 13. Panneau ouvert : « Voir » centre sur tout le canevas (m185). 14. G5, G6 (gestes). 15. Ctrl+Z ou écran tourné
pendant un geste. 16. « W.C. », « W-C », « lave-linges », « machines à laver » non reconnus au rangement (limite de m210).

Avec avis (formulaire) : étiquette d'une partie coupée (m190 lim. 8) ; M1 de m136 ; noms de puits (m194 lim. 1) ; choix égal à la
valeur calculée, non gardé (m204 lim. 12, m207 lim. 3) ; croquis désactivé : EP « à arbitrer » restée « oui » (m193 lim. 5) ; égalité
dans resLigne ; pièce MIX ne portant que des EU ; M7 ; M8 ; limites du repli de m209 (résidences, lots, tranches). Choix faits seul :
m210 D1 (salle d'eau = salle de bain), D4, D6 (WC ou lave-linge nommé avec la pièce : uniformiser ?).

## m210 : pièce nommée autrement (« SDB », « salle d'eau », pluriels)

Défaut (limite de m148, .claude/conception-v172.md:1064) : une anomalie saisie au dossier dont le texte ou la localisation nomme la
pièce par « SDB », « salle d'eau » ou un pluriel (« salles de bain », « cuisines ») n'est rangée sur la ligne d'aucune pièce : la ligne
de la pièce s'imprime conforme (constat faux). Code : index.html, ROW_KW et anomRows (sans), éditeur de l'anomalie (« Automatique »),
constatEval, signature (c.fige), constatGeler.

Décisions (prises seul [p] ; au formulaire ensuite, « Choix faits seul ») :
- D1. Salle de bain : « salle(s) de bain(s) », « salle(s) d'eau », « SDB » (« S.D.B. », « sdb »). Cuisine : « cuisine(s) ». Mêmes règles
  qu'aujourd'hui pour « salle de bain » et « cuisine » (m115, m148 : nommée avec un lavabo ou un évier, la pièce le situe seulement quand
  la ligne « Évier » est comptée ; douche, baignoire et lave-vaisselle lient toujours leur ligne). « bain », « eau » ou « salle » seuls :
  rien ne change.
- D2. Partout où le texte d'une anomalie désigne la pièce : rangement du constat, « sans » d'anomRows, option « Automatique » de
  l'éditeur de l'anomalie.
- D3. Un constat signé n'est jamais modifié : signé avant m210, il garde les mots d'avant (une marque notée à la signature, comme
  c.fige.mep) ; la règle de la v1.7.1 (marque 1, v171) ne change pas.
- D4. Croquis activé, désactivé ou absent : même règle (CLAUDE.md : les nouveautés du constat de la v1.7.2 valent sans croquis).
- D5. Avant la ligne 3863 d'index.html, lignes modifiées en place, sans en ajouter ni en retirer (lignes fixes du constat).
- D6 (reprise : majeur 1 de la relecture ; seconde reprise : majeur restant de la contre-vérification). Nommée par les seuls mots de
  m210 (« SDB », « salle(s) d'eau », pluriels) avec un WC (toilettes) ou un lave-linge (machine à laver) dont la ligne est comptée, la
  pièce le situe seulement, comme l'évier et le lavabo : ligne de l'appareil seule, comme avant m210. Nommée aussi par les mots d'avant
  (« salle de bain », « cuisine ») : règle de la v1.5.1 inchangée, l'appareil et la pièce (sans croquis, la v1.5.1 prime ; uniformiser
  passe par le formulaire, « Choix faits seul » [p]). Un évier ou un lavabo nommé avec eux : la ligne « Évier » en décide ; douche,
  baignoire et lave-vaisselle lient toujours la leur ; appareil non compté : ligne de la pièce. Signé sans la marque des mots : rangement
  d'avant (D3).
  NOM_MOTS du croquis refuse aussi « SDB » dans le nom d'un autre appareil (mineur 2).

Scénarios de test :
- T1. EU « Siphon fuyard », localisation « SDB » : ligne « Salle de bain » non conforme (avant : aucune ligne, pièce conforme).
- T2. « Fuite en salle d'eau », « S.D.B. étage », « Salles de bain : écoulement lent », « Cuisines » : ligne de la pièce.
- T3. « Lavabo de la SDB » : ligne « Évier » seule quand elle est comptée ; sinon ligne « Salle de bain ».
- T4. Constat signé avant m210 (sans la marque) avec « SDB » : rangement d'avant ; signé après : ligne de la pièce.
- T5. Témoins inchangés : « Bain », « eau stagnante », « salle » seuls ; une anomalie EP qui nomme la salle d'eau (réseau EP : aucune
  ligne de pièce, comme aujourd'hui pour la salle de bain).
- T6. Croquis désactivé : T1 donne le même résultat.
- T7. WC, Lave-linge et Salle de bain comptés : « Lave-linge : rejet au réseau EP » localisé « SDB » : ligne « Lave-linge » seule ; « WC :
  rejet au réseau EP » localisé « SDB » ou « Salle d'eau », « Lave-linge… » localisé « Cuisines » : ligne de l'appareil seule ; localisé
  « Salle de bain » ou « Salle de bain (SDB) », « Toilettes de la salle de bain… », « Machine à laver… » localisée « Cuisine » : l'appareil
  et la pièce (v1.5.1), signé avec ou sans la marque ; témoins : « Douche et WC de la SDB »
  (WC et Salle de bain), « Lave-linge et lavabo de la SDB » sans ligne « Évier » (Lave-linge et Salle de bain), signé sans la marque des
  mots (WC et Salle de bain, comme avant). Croquis : nom « Bidet SDB » refusé, « Bidet » permis.

### Carte « Fait » de m210
- **m210 Pièce nommée autrement (limite de m148)**. Fait : 19 déc., reprise comprise (majeur 1 : D6 ; mineur 2 : « SDB » refusé au croquis) ; seconde reprise au fil principal (majeur restant de la contre-vérification : D6 limitée aux mots de m210) ; batterie, commit et envoi au fil principal. Lignes fixes du constat inchangées (empreintes comparées) ; avant 3863, lignes modifiées en place ; 4 ajoutées après (c-lock).
  - Fichiers : index.html (ROW_KW : « SDB », « S.D.B. », « salle(s) d'eau », pluriels, apostrophe de l'iPad comprise ; anomRows : sans(t, m), fonction : D6, WC et lave-linge comptés, pièce nommée par les seuls mots de m210 (m : aussi par ceux d'avant, v1.5.1) ; anomRows et anomRow : av210 ; constatEval et « Automatique » de l'éditeur lisent la marque ; c-lock : c.fige.mots = 1, jamais au gel) ; croquis/croquis.js (NOM_MOTS : « SDB ») ; tests/navigateur/dossier.js (pieceAutrement, 172 à 180 ; lireEvier lit la marque) ; tests/vm/equipements.js (g7) ; tests/LISEZMOI.md.
  - Tests : seconde reprise : pieceAutrement 34/54 sur fd9ecd2, 54/54 ; essai différentiel contre fd9ecd2 (anomRows, 1 360 combinaisons) : aucune ligne perdue, aucun écart signé sans la marque, 208 lignes de pièce ajoutées (mots de m210). Avant : pieceAutrement 27/50 sur fd9ecd2, 42/50 sur la première version (180 : 6 rangements et 2 constats), 50/50 après (mutants : sans le cas de l'évier ou du lavabo, 48/50 ; D6 sans la garde de D3, 48/50) ; vm equipements 298/300 sur la première version (g7), 300/300 ; navigateur : dossier 330/330, constat-deleste 668/668, constat-boite 119/119, equipements 180/180 ; vm constat 23/23, bareme 85/85, rejets 217/217, compat 280/280, regles 51/51.
  - Limites [p] : D6 ne vaut que pour les mots de m210 : « WC… » localisé « SDB » va sur la ligne WC seule, localisé « Salle de bain » sur WC et Salle de bain (v1.5.1) ; uniformiser : au formulaire, « Choix faits seul » ; « W.C. », « W-C », « lave-linges », « machines à laver » ne nomment pas l'appareil (mots d'avant de ROW_KW) : avec « SDB », l'anomalie va sur la ligne de la pièce seule (avant : aucune ligne ; mineur de la contre-vérification, correctif à part) ; « SDB1 » (chiffre collé), « SdE », « cuis. » ne nomment pas la pièce ; la salle d'eau compte sur la ligne « Salle de bain » ; un nom d'appareil « SDB » venu d'un fichier reste lu tel quel (son anomalie va sur « Salle de bain » avant « Reprendre du croquis ») ; un constat signé avant m210, ou gelé par constatGeler, garde le rangement d'avant ; « Modifier » puis signer, ou non signé (écarts du croquis compris) : celui du jour.
