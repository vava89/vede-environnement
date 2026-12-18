# Souhait 13 : nature des anomalies réglable (brouillon de conception, v3 du 12 déc. 2026)

Sources :
- le cadrage (.claude/cadrage-v170.md, CA:318-338), recommandations retenues le 7 nov. ; cadrage-13-presomptions « D'accord » (16 nov.) ; cadrage-sans-croquis (etat-archive l. 63) ;
- S14 b, S15 a et S16 b (17 nov.) ; cadrage-13-reserve (« Toutes sauf l'apport d'humidité ») ; le barème permissif refusé ; conception-v172.md:1385-1397 ;
- 7 nov. : « EU vers une destination ajoutée toujours NC », avec un réglage global laissé au souhait 13 (cadrage-v170.md:124-126), que S14 b ouvre ;
- 13 nov. : Q5.1 ; pas d'exception aux gestes de Contrôles ; une anomalie « à arbitrer » n'est jamais comptée conforme ; « si rejet dans un puits = non conforme et non modifiable » ; m119 ; D18 (m150) ;
- formulaire d14 du 12 déc., qui fait foi : Q14 (d14-q1), Q15 (d14-q2), Q16 (d14-q3) ;
- contre-lecture de la v1 (A0 à A9, B0 à B9) ; relecture de la v2 (Q-N1 à Q-N9, S-N1 à S-N9). Suivi en fin.
- Notations : numéros à b8ccc5c (v1.7.6) ; I: = index.html, C: = croquis/croquis.js ; [p] = présomption.

## Décisions

D1. Valeurs
- Trois valeurs : 'nc', 'reserve', 'arbitrer' (S14 b). Jamais « pas d'anomalie » : CA:324-326 n'est pas construit.
- Valeur absente ou inconnue : barème d'origine.

D2. Ce qui se règle et ce qui reste verrouillé (Q15)
- Réglables :
  - les anomalies types : 56 SEEDS (I:465) et types ajoutés. Elles valent partout, croquis désactivé ou absent compris (S15 a) ;
  - la liste rapide (BIBLIO_MANU, C:5010-5016) : 16 entrées, 18 lignes. « obstrué ou encombré » et « racines » ont une ligne EP et une ligne « autres réseaux » (S16 b) ;
  - 14 règles (reglesAnomalies, C:2469-2534) : eu-ep, eu-inf, eu-sol, eu-garg, eu-milieu, eu-exu, ep-eu, fosse sûre (C:2505), ep-fosse sûre (C:2509), sansboite, sanstampon, cunette, acces, boite-col. Leur origine est la nature et le statut d'aujourd'hui : NC, sauf sansboite et sanstampon, à arbitrer d'office (C:2634-2638).
- eu-exu est réglable, d'origine NC comme eu-milieu (B0 ; catégorie 'inversion', case MILIEU, C:1097-1098, C:1377-1380). Q15 et Q16 annoncent à l'utilisateur que la destination ajoutée devient réglable (A4).
- Les neuf premières règles jugent une ligne : ce sont les « règles de rejet » de D10. « Réserve » ne leur est offerte qu'avec 13.4, et jamais sous Q16 d. Avant, elles n'offrent que NC ou « à arbitrer », et une valeur 'reserve' s'y lit comme l'origine.
- Verrouillés, avec cadenas et mention « Règle imposée » (CA:330-332) : dep-nv (NC) ; tampon béton (NC en EU, réserve en EP) ; by-pass (pas d'anomalie) ; fosse douteuse et ep-fosse douteuse (à arbitrer, C:2507-2508) ; ep-puits (NC) ; eu-puits (NC, Q15 a).
- Q15 : a, réponse du 12 déc. : eu-puits et les types EU qui nomment un puits sont verrouillés NC.
  - b : ils deviennent réglables, avec trois valeurs (la réserve d'eu-puits seulement avec 13.4). La ligne reste « non » (D18, I:2021), car eu-puits n'est jamais une réserve comptée (D10). Réglé en réserve, le constat dit « Non conformes » pendant que le croquis propose « avec réserves », comme l'option l'annonce.
  - c : de même, mais eu-puits devient une règle de rejet (D10), et sa ligne suit Q16 comme celle des autres. La règle « Puits » de raccOk (I:2021, D18) reste : seule une ligne de vcReserves passe à « oui ».
- Verrous des types : motifs cherchés sur o = norm(observation), tirets remplacés comme dans anomNC (I:2046). Le premier qui s'applique donne la nature :
  1. descente : o contient /\bdesc(entes?)?\b/ et /\b(non visitables?|invisitables?|non accessibles?|inaccessibles?)\b/, dans n'importe quel ordre → NC, quel que soit le réseau (CLAUDE.md l. 15) ;
  2. puits : nomPuitsApp(observation) vaut 'puits' → NC, pour un type EP, et pour un type EU sous Q15 a. « puits perdu », « d'infiltration », « filtrant » et « canadien » restent réglables (m194) ;
  3. tampon : /\btampons?\b[^.;]*\bbeton\b/ → la nature reste celle d'anomNC.
- Le motif de la descente reconnaît :
  - le pluriel, « desc. » et « arr. » ;
  - « : non visitable » (C:2515) et « non-visitable » ;
  - l'ordre inverse, et « avant visitable ; arrière non visitable » (Q-N2, S-N7).
- Ni le point ni le point-virgule n'arrêtent la recherche : « Descente EP obstruée. Regard EP non visitable » est verrouillé NC, même dans une SEEDS 9 retouchée ainsi. C'est l'erreur sans risque : un verrou de trop laisse NC. Faux positif admis : « descente de garage … inaccessible ».
- Sur les 56 SEEDS, seuls les n° 7 et 8 sont verrouillés ; les n° 9, 16 et 17 restent réglables.
- Puits contre tampon (S-N7) : le puits passe avant. Le type EP « Puits : tampon béton » est NC, alors qu'anomNC le dit réserve (I:2047). C'est le seul cas où un type verrouillé écrit une nature (D4).
- nomPuits ne peut pas vivre en un seul endroit : index.html doit marcher sans le module, croquis.js doit rester autonome, et un fichier partagé de plus coûterait trop pour quatre lignes.
  - index.html porte donc nomPuitsApp, copie mot pour mot de nomCle et de nomPuits (C:1150, C:1175-1178), et s'en sert toujours.
  - tests/vm/bareme.js extrait cette copie, comme regleApp extrait anomNC (tests/vm/rejets.js l. 1073-1079). Il la compare à VC.nomPuits (C:1413) sur les noms des tests de m194.
- ep-exu n'a pas de ligne au barème : il est jugé destination par destination (DEST_EPS, C:1162 ; C:1378, C:8255, I:4409-4411).
- Les verrous ne valent que pour le barème. Sur une anomalie, l'éditeur et Contrôles restent libres (13 nov.).

D3. Données
- Type :
  - b.nature ; absent, il vaut l'origine. Il suit biblioForm (Object.assign, I:5878) et part dans la sauvegarde (I:5608) ;
  - natureOrigine(b) : 'reserve' pour un type EP dont la clé reseau|norm(observation) est celle des SEEDS 9, 10 ou 26 (D6) ; sinon anomNC. La préconisation n'entre pas dans la clé ;
  - natureType(b) : le verrou s'il y en a un, sinon b.nature s'il est valide, sinon l'origine. Elle se lit type par type.
- Règles et liste rapide : meta {k: 'anomBareme', v: {regles: {préfixe: valeur}, manu: {'fam|libellé[:EP|:autres]': valeur}}}.
  - On ne garde que les écarts, hors sauvegarde, comme croquisConfig (I:4006-4007, I:5187).
  - La famille (famDe, C:5017) reste dans la clé par prudence [p] : aujourd'hui, aucun libellé n'est commun à deux familles (A9).
- Croquis : doc.bareme = {v: 1, regles, manu}, copie complète des lignes réglables, posée à la création (I:4338).
  - Absent (plans existants, module autonome) : barème d'origine.
  - Une sauvegarde restaurée donne le même jugement sur toute tablette (CA:322).
- Anomalie du dossier :
  - a.nc garde son sens ; a.arbitrer === true, a.nc étant alors retiré (une version antérieure lit la règle) ;
  - a.natType = {reseau, nature} marque une nature venue d'un type (D4) ;
  - a.natChoix === true : nature choisie à partir de 13.4, seulement sous Q16 a (D10) ;
  - natureAnom(a) rend 'arbitrer' si a.arbitrer === true, sinon la nature selon anomNC. anomNC reste inchangée, car regleApp l'extrait.
- Côté croquis :
  - depuisRec (C:2670) transmet natArb, et natChoix sous Q16 a ;
  - une anomalie de règle ou de liste rapide porte natBareme quand doc.bareme change sa nature d'origine (D7, D8) ;
  - r0 (C:2699) et reglesInteg (C:2676) recopient natBareme (S-N3).
- Rien n'est réécrit : ni les anomalies, ni les types, ni les croquis existants. Un constat signé reste figé.

D4. Nature venue d'un type ; ncJugee (A0, B1, A2, A6, A7 ; S-N3, S-N4, S-N5, S-N9)
- pickType (I:1712, écriture en I:1753) suit la convention de vcAppliquer (I:4077) :
  - enregistrement relié au croquis (croquis.cle) et type « à arbitrer » : seul le texte est copié, la nature ne change pas ;
  - sinon, pickType retire a.nc, a.arbitrer et a.natType, copie le texte et prend n = natureType(type). Si n diffère d'anomNC, calculée sur le texte et le réseau copiés :
    - il écrit a.nc = (n === 'nc'), ou a.arbitrer si n vaut 'arbitrer' ;
    - puis il pose a.natType = {reseau: type.reseau, nature: n}.
  - Si n est égal à anomNC, il n'écrit aucune nature ;
  - un type verrouillé n'écrit donc une nature que si celle qu'impose le verrou diffère d'anomNC. Seul cas : le puits avec tampon béton en EP (D2) ;
  - quand la nature écrite changerait, la fenêtre de I:1752 devient « Remplacer le texte et la nature ? », avec « Nature : Réserve → Non-conformité ». Elle s'ouvre aussi quand seule une nature choisie serait remplacée (S-N9).
- Conséquence (A6) : aucun arbitrer venu d'un type n'arrive jamais dans copieRetrait (C:2777-2783), la recréation (C:2718-2728), la branche creer (I:4069-4080) ni vcRetireesSaisies (I:4162).
- Enregistrement libre que integEdl reprend (libres, C:2689-2696), après vcDelier (I:4121-4128) ou « Nouveau croquis » (I:4338-4340) : il garde a.arbitrer (S-N5).
  - Contrôles l'affiche « nature à arbitrer » (D5). Ni la reprise ni le suivi (C:2858-2862) ne lui envoient nc.
  - Retiré puis retenu de nouveau dans Contrôles, ou son retrait annulé : il revient à arbitrer (la copie garde a.arbitrer), comme une nature écrite revient telle quelle (texte de la confirmation ; décidé à m203).
  - Le reprendre évite un doublon invisible : vcDoublons (I:4133-4142) ne le voit pas, faute de croquis.objId.
- set-net (I:5929-5937), tant que a.natType est présent :
  - réseau différent de celui du type → a.nc et a.arbitrer sont retirés, et anomNC décide (tampon béton ou SEEDS 26 en EU : NC) ;
  - retour au réseau du type → la nature du type est réappliquée.
- a.natType est retiré par les puces du dossier, par un autre type, et par la branche maj de vcAppliquer (I:4062-4067).
  - La branche maj retire a.arbitrer et a.natType dès qu'elle reçoit nc booléen. set-net ne défait donc plus une nature choisie dans Contrôles (S-N4).
  - Une retouche du texte ne recalcule rien [p].
- Le barème n'agit qu'au moment du choix (CA:328-329). La pose de la liste rapide (C:9061) suit doc.bareme. Les règles lisent doc.bareme, figé jusqu'à « Reprendre » (D9).
- Ne changent pas :
  - le suivi d'un enregistrement intact (C:2850-2863) et l'écriture à la création (I:4077), qui copient le croquis ;
  - anomNC pour une nature jamais écrite ;
  - la saisie libre, NC (C:9061).
- biblioForm (I:5863) reçoit des puces Nature.
  - À l'enregistrement, b.nature prend la valeur de la puce si elle diffère de natureOrigine du texte enregistré ; sinon, il est retiré. Une SEEDS 9, 10 ou 26 dont on retouche l'observation garde donc la réserve affichée (A2).
  - Changer le réseau recalcule la puce tant qu'on n'y a pas touché [p] : passée en EU, elle devient NC (S16 b).
- ncJugee (C:2682) : « (!!d.nc || res === 'EP') » devient « (!!d.nc || res === 'EP' || (d.natBareme === true && res === d.reseau)) ».
  - Sans barème, rien ne change (A7, vérifié) :
    - une saisie manuelle EU, mise en réserve dans Contrôles puis recréée d'une copie sans nature, reste NC ;
    - une anomalie EU dont l'enregistrement passe en EP garde sa réserve ;
    - x6, x7 et les plans v1.7.5 restent identiques.
  - Avec un barème, r0 et reglesInteg portent natBareme. Le suivi (C:2858) et la recréation (C:2727) écrivent donc sur l'enregistrement la réserve réglée d'une règle EU, tant qu'il garde ce réseau. Exemple (S-N3) : la cunette (C:2525) réglée en Réserve, puis « Reprendre » : l'enregistrement intact suit.

D5. « À arbitrer » au dossier, croquis activé, désactivé ou absent (Q14 ; S14 b, cadrage-sans-croquis ; modèle m119)
- Éditeur (anomHtml, I:1554) : la case de I:1567 devient trois puces de 44 px (Non-conformité, Réserve, À arbitrer). Un enregistrement relié au croquis n'en a que deux : son arbitrage passe par Contrôles.
- constatEval (I:2119) lit natureAnom :
  - l'anomalie à arbitrer ne compte ni comme NC ni comme réserve ;
  - sa ligne n'est jamais « oui » d'office, mais « non » reste (comme I:2136-2137) ;
  - un nouveau compteur, E.arbD, la compte. E.arbitrer, E.arbA et fige.arbitrer restent ceux du croquis.
- Q14 : a, réponse du 12 déc. :
  - sans autre NC, la conclusion automatique est vide (« Conclusion non précisée », I:2238), et la signature reste possible ;
  - « … (à arbitrer) » s'imprime aux observations automatiques du constat signé (constatObsAuto, I:2179) ; l'anomalie reste hors du texte des réserves ;
  - issuesOf (I:552) ne change pas : une fois signé, le dossier n'est plus « à compléter » (visitEtat, I:437-438 ; Excel, I:5349 et I:5354 ; CSV, I:5377 et I:5381) ;
  - la note de l'option a de Q14 annonce ces deux effets (Q-N9).
- Q14 b : l'anomalie à arbitrer compte comme NC pour la conclusion, pas pour sa ligne : 'non_conformes'. conclusion() du croquis compte natArb de même. Scénario 13.1.2 : « Non conformes ».
- Q14 c : comme a, mais issuesOf ajoute deux points.
  - « A2 : nature à arbitrer », pour chaque anomalie du dossier à arbitrer ;
  - « Croquis : anomalie à arbitrer (Contrôles) », quand vcArbitrage en compte.
  - Le dossier reste « à compléter » même signé, colonne « Points à compléter » comprise. Les scénarios 13.1.3 et 13.1.4 s'inversent.
- Rappels de constatIssues (I:2212) : un par source (A3).
  - Croquis : I:2230, I:2237 et I:4854-4855 ne changent pas ; dossier.js:896, 897 et 1004 restent verts.
  - Dossier, nouveaux textes : « WC : déclarée conforme alors que l'anomalie A2 reste à arbitrer : choisissez sa nature dans l'anomalie. » et « Conclusion « Conformes » choisie alors que l'anomalie A2 reste à arbitrer : choisissez sa nature dans l'anomalie. »
- Une nature choisie après la signature déclenche « le dossier a changé depuis la signature » (I:560, I:2167-2172).
- À l'écran : « Anomalie liée … (à arbitrer) » (I:2263). La fiche Préco, l'Excel et le CSV n'impriment aucune nature.
- Côté croquis :
  - conclusion() (C:2624-2641) compte natArb comme à arbitrer : ni NC ni réserve ;
  - le plan PDF (C:11257) affiche « À arbitrer » ;
  - Contrôles (C:8640) n'allume aucune puce et affiche « nature à arbitrer ».
- Une puce touchée dans Contrôles passe par decNc (C:9010), dont la condition devient « cur.natArb || nature différente ».
  - decNc envoie {nc} par majDossier, hors de l'annulation, comme aujourd'hui (barrière C:5172, message C:5180) (A5, B7).
  - La branche maj retire a.arbitrer et a.natType (D4).
- addToBiblio (I:1704-1710) : b.nature = natureAnom(a) si elle diffère de l'origine du nouveau type [p].

D6. Réserves d'origine (cadrage-13-reserve)
- Anomalies types : SEEDS 9 « Descente EP obstruée », 10 « Grille arrière bouchée (peinture) » et 26 « Réseau secondaire (grille arrière) encombré ». La numérotation part de 1 : les n° 7 et 8 sont les descentes non visitables de CA:320.
- Liste rapide sur un ouvrage EP : « obstrué ou encombré » (Regards) et « racines » (Tronçons). Leurs lignes « autres réseaux » restent NC.
- Exclue : SEEDS 6 (apport d'humidité). Les 53 autres SEEDS suivent anomNC.

D7. Pose de la liste rapide (C:9055-9063)
- Ligne EP si le réseau de pose est EP (C:9060), sinon ligne « autres réseaux ».
- m.nc et m.st suivent doc.bareme. À arbitrer : m.st 'arbitrer' et m.nc d'origine.
- m.natBareme est posé si la nature diffère de l'origine ; reglesInteg le recopie (S-N3).
- Saisie libre : NC.

D8. Règles : passe finale de reglesAnomalies, par préfixe de clé, après le dédoublonnage d'ajoute (C:2472)
- 'nc' → nc true ; 'reserve' → nc false ; dans les deux cas, a.arbitrer est retiré. 'arbitrer' → a.arbitrer, avec la nature d'origine si l'anomalie est retenue ensuite.
- natBareme est posé quand la nature finale diffère de l'origine.
- Les clés verrouillées et le drapeau douteuse sont ignorés, même forcés dans doc.bareme.
- Une fosse douteuse qu'ajoute fusionne avec une fosse sûre (drapeau effacé) suit la valeur de 'fosse'.
- Les décisions de Contrôles priment (C:2698, C:2732).
- Sans doc.bareme, regles.js, aleatoire.js et fosse-oracle.js restent inchangés.

D9. « Reprendre le barème des Réglages » (reglagesHtml, C:8789 ; 13.4)
- Le barème de l'appareil arrive par les options d'ed.ouvrir (I:4285). Sans elles (croquis/index.html), pas de bouton.
- doc.bareme est remplacé. Les natures et les statuts par défaut des anomalies non décidées suivent le nouveau barème. Les décisions de Contrôles (doc.decisions) restent, et rien n'y est écrit.
- Liste rapide déjà posée (B5) : une entrée suit le nouveau barème si deux conditions tiennent.
  - Son texte est encore celui de sa ligne : nom de l'objet, « : », libellé.
  - Sa nature et son statut sont ceux que donnait l'ancien barème.
  - Les autres entrées gardent les leurs. Un choix fait dans Contrôles et égal à l'ancien barème ne se distingue pas, et suit aussi [p].
- Pourquoi les statuts suivent : « Reprendre » est le geste de l'opérateur qu'exige CA:329. Garder les statuts ferait trois défauts :
  - l'ancien et le nouveau WC d'un même croquis divergeraient ;
  - une boîte manquante réglée NC resterait à arbitrer ;
  - des statuts jamais choisis deviendraient des pseudo-décisions.
  - Ce choix est posé au formulaire le 12 déc. (Q18, d14-q5 ; version 8) ; réponse a du 12 déc. (B5).
- La confirmation nomme les anomalies qui entrent au dossier, celles qui en sortent et les natures qui changent. Un retrait qui emporte des photos ou une saisie retouchée passe par la confirmation de C:9012-9018 (forcer).
- Un seul pas d'annulation (instantane, puis changement, C:9021-9024).
  - etatCourant (C:5133-5137) et restaurer (C:5144-5151) gardent bareme, pour « Annuler » comme pour « Rétablir » (S-N6).
  - Les photos supprimées ne reviennent pas, comme aujourd'hui.
- Les enregistrements intacts suivent (D4, S-N3) ; les retouchés sont gardés.

D10. Ligne d'un rejet en réserve (13.4 ; Q16 a, réponse du 12 déc.)
- Dans tous les cas (contexte de Q16) :
  - sans croquis prêt (vcPret faux), ou si le raccordement a été retouché, la ligne suit le raccordement saisi. Une anomalie type « Rejet … » réglée en réserve laisse donc la ligne « non » (SEEDS « Rejet … », I:465) ;
  - un rejet écarté laisse la ligne « non », car le raccordement reste à corriger. Seule une ligne EP que le croquis a posée sur un puits passe à « oui » quand son anomalie est écartée (I:2015-2016) ;
  - un constat signé ne change pas.
- Réserve comptée : une anomalie qui remplit trois conditions.
  - Elle est retenue (etatAnomalie, C:2922-2928) et fait partie de l'ensemble E défini plus bas.
  - Elle est en réserve.
  - Cette réserve vient du barème (natBareme, nature non retouchée) ou est marquée (natChoix, sous a seulement).
- Option a (recommandée) : toute réserve comptée vaut, qu'elle vienne du réglage ou d'un choix fait après la mise à jour.
  - C'est déjà le sort d'une réserve, même mise à la main, sur la ligne EP d'un puits posée par le croquis (I:2015-2016, I:2021, I:2135). La v3 abandonne l'analogie inversée de la v2 et sa phrase « une réserve mise à la main n'en est pas une » (Q-N1).
  - Code : la marque a.natChoix, posée seulement à partir de 13.4.
    - decNc la pose dans ses deux branches : sur l'enregistrement (C:9010, champs {nc, natChoix: true}) et dans decisions ou anomManu (C:9023, cibleN.natChoix).
    - Les puces de l'éditeur la posent aussi, et pickType quand il écrit une réserve.
    - depuisRec la transmet ; copieRetrait (C:2777-2783) la garde avec nc, et creer (I:4077) la réécrit [p].
    - Elle n'est jamais retirée et ne compte qu'avec une réserve.
  - Une réserve choisie avant 13.4 n'a pas de marque : rien ne change pour elle.
  - Tests : 13.4, scénarios 3 à 6.
- Option b : seule compte la réserve du barème. Le code est celui de a, sans la marque.
  - Une réserve choisie à la main laisse la ligne « non » et le constat « Non conformes », pendant que Contrôles et le plan proposent « avec réserves ». Deux réserves identiques donnent donc deux constats, et la ligne d'un rejet ne suit pas la règle du puits.
  - Tests : 13.4, scénarios 3, 4 et 6 ; scénario 5, variante b.
- Options a et b, côté croquis :
  - constatDeduit(doc, an, nat) : nat est facultatif. Il donne, par clé, la nature au dossier ({nc, arb, choix}).
    - L'éditeur le tire de S.liste pour le panneau Constat (C:8686-8691), et vcResumeCalc (I:4508) le tire des enregistrements reliés.
    - Sans nat (module autonome, tests vm), la nature et la marque viennent de an et de doc.decisions.
    - Ce paramètre est nécessaire : pour une anomalie du dossier, decNc n'écrit la nature que sur l'enregistrement (C:9010), que constatDeduit ne lit pas ;
  - resBareme est calculé une fois par source, sur l'ensemble E.
    - E réunit les anomalies de rejet dont l'objId est la source, celles de r.apres comprises (rejetsDe, C:1393). Préfixes : eu-ep, eu-inf, eu-sol, eu-garg, eu-milieu, eu-exu, eu-puits, ep-eu, ep-fosse et ep-puits.
    - Pour une source EU, E contient aussi la fosse du raccordement FOSSE, d'objId la fosse (C:2505-2507) : 'fosse:' + r.fosse, ou 'fosse:' + r.fosseDouteuse quand fosseArbitrage (C:2536-2545) rend 'retenue' (S-N1).
    - dep-nv, qui ne juge pas le raccordement, et ep-exu, dont ok n'est jamais false (C:2982), n'y entrent pas ;
  - resBareme est vrai si E n'est pas vide et que chacune de ses anomalies est une réserve comptée.
    - ep-puits (verrouillé) et une fosse ou une ep-fosse douteuse non fusionnée ne sont jamais des réserves du barème (D2, D8). Sous a, ils comptent s'ils sont marqués.
    - eu-puits ne compte jamais sous Q15 a ou b (D18), ni réglé ni marqué ; sous Q15 c, il compte comme les autres rejets.
    - Fusionnée par ajoute (C:2472), la fosse douteuse suit la fosse sûre ;
  - raccInfo reçoit resBareme : ok false devient null dans les branches FOSSE (C:2974), exutoire (C:2982-2983) et réseau (C:2988-2991). resBareme est passé à l'appel principal (C:3020) et à chaque appel au-delà (C:3025) (S-N2) ;
  - row.resB et row.resCles :
    - la ligne porte row.resB quand une de ses sources a resBareme et qu'aucun ok de la ligne n'est false, qu'il vienne de l'appel principal ou d'un appel au-delà (C:3030, C:3036) ;
    - elle porte aussi row.resCles, les clés des ensembles E de ses sources ;
    - ces deux champs ne sont posés que sur une ligne resB, pour que les autres restent identiques (tests vm) ;
    - une ligne resB ne vaut ni 'non' ni 'oui' (C:3051), et le panneau Constat l'affiche vide [p].
- Options a et b, côté application :
  - vcResumeCalc (I:4511) garde resB et resCles. Un changement de nature d'un enregistrement relié (puces, pickType, set-net) efface le résumé (VC_RESUMES.delete, comme en I:5967) ;
  - vcReserves(v, c) suit le modèle de vcArbitrage (I:4587-4596 : vcPret, VC_RESUMES, vcApparier I:4553). Il rend les lignes du constat remplies par une ligne resB, à une condition : chaque clé de resCles doit avoir un enregistrement (croquis.cle) en réserve comptée, relu au moment du calcul. Réserve comptée, côté dossier :
    - natureAnom 'reserve' ;
    - pour une réserve du barème, a.nc === false et croquis.auto.nc === false ;
    - sous a, a.natChoix suffit aussi ;
  - une fosse remise en NC au dossier ou dans Contrôles fait donc sortir la ligne de la liste, même si le résumé est ancien. vcReserves couvre la fosse, que ligneDe ne lie à aucune ligne (C:2802-2809) ;
  - constatEval : une ligne de vcReserves a raccOk vrai à deux conditions.
    - Son raccordement a été posé par le croquis et n'a pas été retouché (puitsDuCroquis généralisé, I:2025 : c.croqAuto.rows[r.id].raccord === r.raccord, non vide).
    - Aucune anomalie liée n'est NC ou à arbitrer.
    - Elle est alors « oui », et la conclusion est « Conformes avec réserves » s'il n'y a pas d'autre NC.
    - Une ligne hors de la liste ne change pas, avec ou sans anomalie liée. Une anomalie de rejet retouchée fait déjà sortir la ligne de la liste (Q-N8, S-N8) ;
  - vcEcarts : la ligne du croquis ne vaut plus 'non', donc le rappel de I:4820-4823 n'apparaît pas ;
  - signature : la liste vue est figée dans fige.resLignes (constatFigeCalc, I:2187-2200), comme fige.arbitrer (I:2193) et puitsSansCroquis (I:2196-2199). Un constat signé sans elle, donc avant 13.4, ne change pas (liveConf contre F.conf, I:2161-2167).
- Option c : raccInfo, constatEval et vcEcarts ne changent pas.
  - conclusion() (C:2624) reçoit les lignes de constatDeduit de ses trois appelants (C:8665, C:8724, C:11271) : une ligne 'non' donne 'non_conformes'.
  - Cela change aussi la conclusion proposée d'un rejet écarté sans autre NC : aujourd'hui, « Conformes » au croquis et « Non conformes » au constat. Les témoins concernés sont à mettre à jour [p].
  - Tests : 13.4, scénario 7.
- Option d : les règles de rejet n'offrent que NC ou à arbitrer, définitivement, et une valeur 'reserve' s'y lit comme l'origine (13.3.2).
  - 13.4 se réduit à « Reprendre ».
  - Les types « Rejet … » restent réglables : leur ligne suit le raccordement saisi.
  - Tests : 13.4, scénarios 1 et 7.

D11. Réglages (viewReglages, I:5188)
- Nouvelle carte « Nature des anomalies », après celle du croquis (croqReglagesHtml, I:4396, insérée en I:5193).
- Replis :
  - « Anomalies types », groupé EU / EP puis par catégorie (CATS), comme viewBiblio (I:5839) ;
  - « Liste rapide du croquis » et « Règles du croquis », seulement si le module est chargé et le croquis actif (comme en I:4402). Libellés et origines sont lus dans VC.BAREME.
- Chaque ligne porte :
  - le texte et le réseau ;
  - trois puces de 44 px, ou deux pour les règles de rejet avant 13.4 ou sous Q16 d ;
  - le cadenas « Règle imposée » et la marque « modifiée ».
- « Revenir au barème d'origine », après confirmation : retire meta anomBareme et tous les b.nature.
- Bibliothèque : étiquette « Réserve » ou « À arbitrer » sur la ligne ; puces Nature dans biblioForm.

D12. Sauvegarde et restauration
- meta anomBareme reste hors export ; b.nature part avec la bibliothèque.
- doc.bareme part avec le plan. L'assainissement (planValide, I:5433-5474) le garde s'il est un objet, sinon le retire ; une valeur inconnue se lit comme l'origine.
- a.arbitrer, a.natType, a.natChoix et natBareme passent tels quels. Ils ne sont lus que valides : === true, ou {reseau, nature} connus.
- Doublons (B9) :
  - chaque tablette donne ses propres id aux SEEDS (seedBiblio, I:5881-5896), et restoreZip n'ajoute un type que si son id manque (I:5732-5733) ;
  - désormais, restoreZip n'ajoute pas non plus un type dont la clé de seedBiblio existe déjà (réseau|norm(observation)|norm(préconisation), I:5891). La tablette garde le sien, avec sa nature [p] ;
  - les tablettes sont supposées à jour (S11).
- Deux types au même texte saisis sur la tablette : natureType se lit type par type. Chacun garde sa nature, montrée par son étiquette, et pickType prend celle du type choisi.

## Questions du formulaire d14 : renvois
- Réponses du 12 déc. (formulaire d14, 17:23 à 17:29 UTC), mot pour mot : Q14 a « Aucune conclusion, comme au croquis ; la signature reste possible » ; Q15 a « Oui, imposée comme pour les eaux pluviales (cadenas « Règle imposée » dans les Réglages) » ; Q16 a « « Oui », que la réserve vienne du réglage ou d'un choix fait après la mise à jour (Contrôles ou anomalie) » ; Q18 a « Oui : elle suit le nouveau barème ». Les autres options restent décrites pour mémoire.
- Q14 (d14-q1), « à arbitrer » sans autre NC : voir D5 (a, m203). Q15 (d14-q2), eaux usées dans un puits : voir D2 (a, verrou ; l. 17 amendée en 13.2).
- Q16 (d14-q3), ligne d'un rejet en réserve : voir D10 ; a, avec ses tests en 13.4. À trancher seulement avant 13.4 (Q-N7) : quelle que soit la réponse, 13.3 n'offre aux rejets que NC ou « à arbitrer ».
- Posée le 12 déc. : D9 (les statuts par défaut suivent « Reprendre »), Q18 (d14-q5) ; réponse a.

## Découpage

Quatre correctifs, livrables chacun seul. Les numéros sont donnés au lancement.
- Chaque amendement de CLAUDE.md part avec le correctif qui change le comportement (B6).
- La « Réserve » des règles de rejet n'arrive qu'avec 13.4, plutôt que de livrer 13.3 et 13.4 dans une même fusion :
  - chaque correctif est relu et passe la batterie seul, et la limite de 20 correctifs par fusion peut séparer 13.3 de 13.4 ;
  - avec la réserve dès 13.3, le croquis proposerait « avec réserves » pendant que le constat dirait « Non conformes » (B3) ;
  - « À arbitrer » n'a pas ce défaut : il ne propose jamais de conformité ;
  - sous Q16 c ou d, il n'y a rien à défaire.

13.1 « À arbitrer » au dossier (D5 ; D3, D4 et D12 pour a.arbitrer ; Q14 a)
- index.html : anomHtml et ses puces, natureAnom, constatEval, constatObsAuto, constatIssues, écran du constat, vcAppliquer (branche maj : arbitrer retiré quand nc arrive).
- croquis.js :
  - depuisRec (natArb), conclusion, Contrôles, decNc, plan PDF ;
  - integEdl : libre repris à arbitrer, et suivi qui ne lui envoie pas nc.
- LISEZMOI.txt ; CLAUDE.md l. 18, et l. 20 pour la partie « à arbitrer ».
- Test qui reproduit (navigateur) : croquis désactivé, anomalie mise « À arbitrer » : la conclusion proposée reste vide. Il échoue avant le correctif, faute de puce.
- **m203 « À arbitrer » au dossier (13.1 ; Q14 a, réponse du 12 déc.)**. Fait : 12 déc. (commit et envoi au fil principal).
  - Fichiers : index.html (natureAnom et natureSuffixe ; natureHtml, trois puces, pucesNat et geste set-nat ; puces recalculées par onAnomField et pickType ; constatEval, constatObsAuto, constatIssues, écran du constat ; vcAppliquer, branche maj : arbitrer retiré quand nc arrive, branche creer : arbitrer rendu ; vcRetireesSaisies ; issuesOf : commentaire Q14 seul ; lignes fixes décalées de 32, contenu inchangé : limite 8) ; croquis/croquis.js (depuisRec : natArb ; recIntact ; integEdl, copieRetrait et reconcilier : arbitrer gardé puis rendu ; anomaliesInteg ; conclusion ; suivi sans nc ; Contrôles ; decNc ; plan PDF) ; tests/navigateur/arbitrer.js et temoins/arbitrer.json (neufs), commun.js (relevePdf : o.plan) ; tests/tout.sh, tests/LISEZMOI.md, LISEZMOI.txt.
  - Reprise (relecture) : (1) la copie d'un retrait garde a.arbitrer : « Annuler » ou « Retenue » rend l'anomalie à arbitrer (elle revenait en réserve) ; une nature à arbitrer rendue est une saisie (confirmation au retrait, copie gardée) ; (2) puces recalculées dès la saisie ; set-nat n'ignore que la puce allumée de la nature en vigueur ou une nature déjà écrite ; (3) lignes fixes : limite (8).
  - Tests : navigateur/arbitrer.js 23/29 sur e33eceb (KO 0 : puce « À arbitrer » absente, conclusion « non_conformes » ; KO 3, trois KO 5, page C interrompue faute de puce ; témoin vert), 43/46 sur la première version (KO 1 : puces figées à la saisie, puce de la nouvelle règle sans effet ; deux KO 6 : « Annuler » puis « Retenue » rendent une réserve), 46/46 après ; témoin relevé sur e33eceb (constat calculé et à l'écran, PDF du constat croquis activé, désactivé ou absent, plan PDF : identiques). Verts après la reprise : navigateur arbitrer 46, dossier 280, fumee 10 ; vm rejets 217, analyse 68, copie 7, constat 23, compat 280, aleatoire 8, avant-projet 105, equipements 299, coupe 140. Première version : navigateur dossier 280, constat-deleste 668, constat-boite 119, fumee 10, rejets 116, apercu 149, facade 43, cadrage 99.
  - Limites [p] : (1) CLAUDE.md l. 18 et l. 20 amendés au commit ; (2) un rappel de conclusion par anomalie à arbitrer ; (3) natType (13.2) : seule son absence est vérifiée ; (4) Excel non relevé : points à compléter et CSV identiques ; (5) la copie rend a.arbitrer, retenue de nouveau comme annulée (comme nc et le texte de la confirmation) : D4 amendé ; (6) commentaires « Q14 » sur b et c : à retirer en 13.2 (Q14 a répondue) ; (7) une tablette en v1.7.6 lit « À arbitrer » selon la règle (notice) ; (8) lignes fixes décalées de 32, vérifiées par empreintes : état des travaux mis à jour ; (9) écran en retard simulé en mémoire dans le test ; pickType ne rafraîchit pas les puces EU/EP (antérieur) ; (10) antérieur : le texte grisé du champ « Réserves » reprend toutes les anomalies avec leur suffixe, « (à arbitrer) » compris ; le constat n'imprime que les réserves.
  - Batterie verte (12 déc.).

13.2 Barème des types (D2, D3, D4 sauf ncJugee, D6, D11 et D12 pour les types ; Q15 a)
- index.html :
  - natureOrigine, natureType, verrous (descente, puits, tampon), nomPuitsApp ;
  - pickType et sa fenêtre, set-net, vcAppliquer (maj : natType retiré), addToBiblio ;
  - biblioForm, viewBiblio, carte et repli des Réglages, restoreZip.
- Nouveau fichier tests/vm/bareme.js ; LISEZMOI.txt.
- CLAUDE.md : paragraphe « Nature des anomalies » pour les types ; partie types de la l. 20 ; l. 17 (Q15 a).
- Test qui reproduit : « Descente EP obstruée » choisie, croquis désactivé : « Conformes avec réserves ». Il échoue avant : « Non conformes ».
- **m204 Barème des types (13.2 ; Q15 a, réponse du 12 déc.)**. Fait : 12 déc. (commit et envoi au fil principal) ; reprise du 12 déc. : les six défauts de la relecture corrigés (quatre majeurs, deux mineurs) ; seconde reprise (fil principal) : le majeur resté ouvert (règle imposée figée à la frappe, sur un enregistrement relié ou par une maj du croquis), corrigé.
  - Fichiers : index.html (natureOrigine, verrouType, natureType, nomPuitsApp, natLib ; pickType : nature du type écrite si elle diffère de la règle, et toujours sur un enregistrement relié au croquis ; a.natType, fenêtre « Remplacer le texte et la nature ? » ; natSuitReseau : a.natType suit le réseau et le texte du moment, recalculé à chaque changement (set-net, saisie, maj du croquis sans nature : réseau ou texte) ; règle imposée du texte écrite si anomNC ne la donne pas ou sur un enregistrement relié, a.natType gardé ; onAnomField : natSuitReseau à chaque saisie du texte ; set-nat (puce allumée comprise), un autre type et une maj avec nature le retirent ; vcAppliquer (creer) : a.natType rendu par la copie si la nature rendue est celle du type ; CSS : seules les puces inactives des types (nat-type, fiche) estompées ; addToBiblio ; biblioForm : puces et cadenas « Règle imposée » ; viewBiblio : étiquette ; Réglages : carte « Nature des anomalies », repli « Anomalies types », gestes nat-type et nat-origine ; restoreZip sans doublon : cleType, partagée avec seedBiblio ; __VT.natureType ; commentaires Q14 a) ; croquis/croquis.js (copie d'un retrait : natType gardé par copieRetrait et natTypeCopie, rendu par integEdl sauf nature retouchée depuis dans Contrôles, passé par reconcilier ; commentaire Q14 a) ; LISEZMOI.txt (« Anomalies types et nature des anomalies » ; texte qui porte une règle imposée) ; CLAUDE.md (paragraphe « Nature des anomalies », l. 17 avec Q15 a, l. 20) ; tests/navigateur/arbitrer.js et tests/LISEZMOI.md (« en attendant la réponse » retiré) ; tests/vm/bareme.js et tests/navigateur/bareme.js (neufs) ; tests/tout.sh ; tests/LISEZMOI.md.
  - Lignes fixes du constat : 370-371 en place (CSS sur des lignes existantes) ; les autres décalées de 58 : 3202, 3768-3770, 3774, 3822-3823, 3826-3827 ; contenu vérifié par empreintes.
  - Tests : vm/bareme.js 0/1 sur b0720f2 (KO b0 : fonctions absentes), 12/12 après (scénarios 1 et 2) ; navigateur/bareme.js 2/3 sur b0720f2 (KO 0 : « Non conformes »), 28/28 en première version ; reprise : 30/39 sur la première version (9 KO, cas R1 à R6), 39/39 après (page B : plan fictif réconcilié par VCroquis.reconcilier ; console sans erreur) ; mutation (filtre !apres('nc') d'integEdl retiré) : 38/39, témoin R4 KO ; seconde reprise : 37/42 sur la première reprise (KO R7 : frappe ; R8 : enregistrement relié, tampon béton et réseau ; R9 : maj {observation} ; R1 : a.natType désormais gardé), 42/42 après. Verts après la reprise : vm bareme 12, copie 7, compat 280, rejets 217, constat 23, avant-projet 105, regles 51, dessin 229, boite 203, escalier 75 ; navigateur arbitrer 46, fumee 10, dossier 280, rejets 116, constat-boite 119. Batterie verte (12 déc.).
  - Limites [p] : (1) une retouche du texte sans règle imposée garde la nature du type (voulu) ; (2) la fiche d'un type garde la nature affichée, même si la retouche lève un verrou ; (3) en texte seul (type à arbitrer, enregistrement relié), a.natType n'est pas retiré ; (4) sans texte saisi, nature choisie aux puces : le titre dit encore « Remplacer le texte et la nature ? » ; (5) Réglages : deux types de même texte et réseau ne se distinguent pas (préconisation non montrée) ; (6) restauration : un type de même clé n'est pas ajouté, la nature de la tablette est gardée ; (7) « Revenir au barème d'origine » ne touche pas meta anomBareme (13.3) ; (8) et (9) : levées au commit ; (10) Contrôles : toucher la nature déjà en vigueur (decNc) ne retire pas a.natType (il faudrait le dire au croquis) ; (11) un nc: null reçu du croquis garde a.natType ; (12) enregistrement relié : une nature du type égale au jugement du dessin suit ensuite le dessin (r.nc === au.nc).

13.3 Barème du croquis (D2, D6, D7, D8 ; D3 pour meta, doc.bareme et natBareme ; D4 pour ncJugee, r0 et reglesInteg ; D11 pour les replis ; D12 pour doc.bareme)
- croquis.js : VC.BAREME, reglesAnomalies (passe finale), ncJugee, integEdl (r0), reglesInteg, pose de la liste rapide.
- index.html : meta anomBareme, nouveau croquis (I:4338), options d'ed.ouvrir (I:4285), replis, assainissement du plan.
- tests/vm/bareme.js ; CLAUDE.md, partie croquis.
- Test qui reproduit (vm) : cunette réglée en réserve : nature réserve, conclusion 'reserves'. Il échoue avant : NC.
- **m206 Barème du croquis (13.3)**. Fait : 18 déc. ; batterie complète verte (18 déc.).
  - Fichiers : croquis.js (VC.BAREME, valeurBareme, passe finale baremeRegles, natureManu pour la pose de la liste rapide, ncJugee, natBareme recopié par r0 et reglesInteg) ; index.html (meta anomBareme : barLire, barEcrire, barValeur, barCroquis ; vcPreparer pose doc.bareme ; replis « Liste rapide du croquis » et « Règles du croquis », geste bar-nat ; nat-origine efface aussi anomBareme ; planValide retire un doc.bareme qui n'est pas un objet) ; LISEZMOI.txt.
  - Reprise (relecture : un mineur) : barLigneHtml (index.html) donne la bande EP et « (ouvrage EP) » aux deux lignes de la famille « Ouvrages EP » de la liste rapide (avant : bande EU, sans mention). Test navigateur/bareme.js C7b : 53/54 sur la première version, 54/54 après ; vm/bareme.js 55/55.
  - Lignes fixes du constat inchangées (ajouts après la l. 4135) : 370-371, 3238, 3804-3806, 3810, 3858-3859, 3862-3863.
  - Tests : vm/bareme.js 23/34 avant (c1 qui reproduit : NC), 55/55 après (c1 à c7 : scénarios 1 à 5 et 9 ; démo et 30 graines identiques sans barème, avec l'origine ou un barème mal formé ; plan PDF de la démo identique) ; navigateur/bareme.js : page C (scénarios 6 à 8, « Revenir ») en exception avant (#nat-regles absent), 54/54 après (42 + 12, C7b de la reprise compris) ; vm regles, aleatoire, fosse-oracle, rejets, copie, compat, fosse-contournee, drain, avant-projet verts sans changement ; navigateur arbitrer 46/46, drain 48/48, fumee 10/10, dossier 280/280.
  - Limites [p] : (1) CLAUDE.md amendé par le fil principal, au commit ; (2) aucune option passée à ed.ouvrir : le barème de l'appareil servira à « Reprendre » (13.4) ; (3) la réserve d'origine de la liste rapide en EP vaut aussi sans doc.bareme (D6) ; (4) un croquis commencé ne prend un réglage fait ensuite qu'avec « Reprendre » (13.4) : c5 simule ce changement en vm ; (5) le module seul (croquis/index.html) garde l'origine ; (6) meta anomBareme reste hors sauvegarde ; (7) « (ouvrage EP) » redouble « Ouvrage EP : » sur les deux lignes de cette famille, comme « (EP) » sur les règles EP.

13.4 « Reprendre » et la ligne d'un rejet en réserve (D9 ; D10 selon Q16)
- Coupé en deux correctifs (18 déc.) : m207, « Reprendre » (D9) ; m208, la ligne d'un rejet en réserve (D10 ; Q16 a). Le test qui reproduit de m207 est celui de d ; m208 garde celui de a.
- croquis.js, dans tous les cas : reglagesHtml et l'action « Reprendre », etatCourant et restaurer, liste rapide qui suit, integEdl et reglesInteg (suivi). Puis, selon Q16 :
  - a ou b : constatDeduit (nat, resBareme, row.resB, row.resCles), raccInfo, panneau Constat, replis (« Réserve » offerte) ; sous a, la marque (decNc, depuisRec, copieRetrait) ;
  - c : conclusion() et ses trois appelants ;
  - d : rien de plus.
- index.html, sous a ou b :
  - vcResumeCalc et l'effacement du résumé, vcReserves, constatEval, puitsDuCroquis généralisé, constatFigeCalc ;
  - sous a, la marque (puces, pickType, creer).
- CLAUDE.md : la ligne d'un rejet en réserve, selon Q16.
- Test qui reproduit, selon Q16 :
  - a ou b : WC vers le réseau EP, doc.bareme avec eu-ep à 'reserve' : la ligne « WC » dit « oui ». Il échoue avant : la réserve est lue comme l'origine, et la ligne dit « non » ;
  - c : la conclusion proposée par le croquis dit « Non conformes », contre « avec réserves » avant ;
  - d : « Reprendre » fait suivre une cunette non décidée.
- **m207 « Reprendre le barème des Réglages » (13.4, première moitié : D9 ; Q18 a)**. Fait : 18 déc. ; batterie complète verte (18 déc.).
  - Fichiers : croquis.js (baremeComplet ; suivreListeRapide, B5 ; S.baremeApp lu par ouvrir ; memeBareme ; bilanBareme ; bouton de reglagesHtml, rubrique « Nature des anomalies », et action baremeReprendre ; o.liste de demander, .vc-mliste ; bareme dans etatCourant et restaurer) ; index.html (vcPreparer lit barCroquis(await barLire()) avant sa dernière garde et le rend, prep.bareme ; vcOuvrir le passe à ed.ouvrir, option bareme) ; LISEZMOI.txt ; tests/tout.sh, tests/LISEZMOI.md.
  - Reprise (relecture : deux majeurs, trois mineurs) : suivreListeRapide(doc, ancien, recs) garde l'entrée dont la nature a été choisie au dossier (enregistrement relié : arbitrer, ou nc écrite autre que croquis.auto.nc) ; croquis sans barème : la pose de la v1.7.6 (NC, retenue) est intacte aussi, comme l'origine ; LISEZMOI au texte de B5 ; barème de la tablette lu dans vcPreparer, avant la garde.
  - Confirmation : « Entre au dossier : … (nature) », « Sort du dossier : Ax … » (photos supprimées, ou saisie complétée gardée dans le croquis), « Change de nature : Ax …, n0 → n1 » ; forcer : les retraits à photos dus au nouveau barème seulement. Bouton inactif, avec « Le croquis suit déjà le barème des Réglages. », quand les barèmes complets sont égaux (choix de la spec [p]).
  - Lignes fixes du constat inchangées (ajouts en I:4509-4511) : 370-371, 3238, 3804-3806, 3810, 3858-3859, 3862-3863.
  - Tests : navigateur/reprendre.js 2/4 avant (cas 0, qui reproduit, et cas 5 : pas de bouton), 11/11 après (scénarios 13.4 n° 1 et 2) ; reprise (page B) : le fichier entier 13/17 sur la première version (KO : 7, défaut 1 ; 8, défaut 2 ; « 7 et 8 » ; 9, défauts 4 et 5), 17/17 après ; vm bareme 55/55, analyse 68/68, copie 7/7 ; navigateur bareme 54/54, arbitrer 46/46, fumee 10/10, dossier 280/280 ; gestes 123/123, accroches 221/221, equipements 180/180, coupe 108/108 sur la première version, non relancés.
  - Limites [p] : (1) CLAUDE.md amendé par le fil principal, au commit ; (2) suivi champ par champ inchangé (D4) : un enregistrement au texte retouché, nature non choisie, voit sa nature suivre ; (3) un choix égal à l'ancien barème (croquis sans barème : à l'origine ou à la pose de la v1.7.6, NC et retenue) suit (B5) ; (4) un enregistrement à photos que le croquis retirerait déjà reste gardé jusqu'à sa propre confirmation ; (5) « Annuler » ne rend pas les photos supprimées ; (6) bilan impossible : rien de forcé, ni « Aucune anomalie du dossier ne change. » ; (7) croquis d'avant m206, tablette à l'origine : bouton inactif, ses entrées EP posées NC en v1.7.6 restent NC.
- **m208 Ligne d'un rejet en réserve (13.4, seconde moitié : D10 ; Q16 a)**. Fait : 18 déc. ; batterie complète verte (18 déc.).
  - Fichiers : croquis.js (valeurBareme accepte 'reserve' ; reserveComptee, REJETS_E, resBareme, natDossier et VC.natDossier ; raccInfo(…, resB) ; constatDeduit(doc, an, nat) : row.resB, row.resCles ; marque natChoix : depuisRec, copieRetrait, integEdl, reconcilier, anomaliesInteg, decNc ; panneau Constat) ; index.html (barValeur, barLigneHtml à trois puces, bar-nat, aide des Règles du croquis ; vcReserves, raccDuCroquis, constatEval (x.ok), constatIssues, constatFigeCalc ; vcResumeCalc, effacé par set-nat, set-net et pickType ; marque : set-nat, pickType, vcAppliquer ; vcConstatApres) ; LISEZMOI.txt ; tests/tout.sh, tests/LISEZMOI.md.
  - Écart de la conception (D10, B2) : la liste vue à la signature est figée dans fige.resLignes, non dans fige.reserves, qui porte déjà le texte imprimé des réserves (défaut vu par le cas 5 de navigateur/reserves.js).
  - Reprise (relecture, mineur) : le rappel « déclarée conforme alors… » d'une ligne en réserve comptée accusait le raccordement (raccOk) ; constatIssues lit l'ok ajusté de constatEval (x.ok) et nomme l'anomalie liée non conforme.
  - Lignes fixes du constat inchangées (empreintes) : 370-371, 3238, 3804-3806, 3810, 3858-3859, 3862-3863.
  - Tests : vm/bareme.js 69/85 avant (d1, qui reproduit : ligne « WC » sans resB ; c2, d2, d3, d4), 85/85 après ; navigateur/reserves.js (nouveau ; scénarios 13.4 n° 3 à 6) 7/10 avant (KO : cas 0, 7, 8), 17/17 après ; cas 4b de la reprise (anomalie NC manuelle, conformité « Oui ») : 17/18 sur la première version, 18/18 après, avec arbitrer 46/46, dossier 280/280, facade 43/43, vm drain 194/194 ; reprendre.js 19/19 (page C : « Reprendre », non-conformité → réserve, ligne « oui ») ; navigateur/bareme.js 54/54 (C7, C8 mis à jour) ; vm rejets 217/217, boite 203/203, analyse 68/68, les autres verts ; navigateur arbitrer 46/46, rejets 116/116, constat-deleste 668/668, constat-boite 119/119, dossier 280/280, sorties 37/37, fiche-facade 26/26, fumee 10/10.
  - Limites [p] : (1) CLAUDE.md amendé par le fil principal, au commit ; (2) c2 de vm/bareme.js et C7, C8 de navigateur/bareme.js (m206) changent : la réserve d'un rejet est lue ; (3) panneau Constat du croquis : case vide, sans phrase ; (4) fosse douteuse : dans E seulement retenue (fosseArbitrage) ; à arbitrer, sa ligne n'est pas conforme tant que sa nature n'est pas choisie (Q14 a) ; (5) constat signé : seule la liste figée compte, une réserve devenue comptée ensuite n'y est pas signalée ; (6) option a seule : une réserve choisie avant 13.4, sans marque, ne compte pas ; la marque n'est jamais retirée.

## Scénarios de test

Données fictives (« 12 rue Fictive », « Ville-Exemple ») ; fond de plan VCroquis.demoDxf().

13.1 (navigateur)
1. Éditeur, trois puces :
   - sans nature écrite, la puce d'anomNC est allumée ;
   - « À arbitrer » : a.arbitrer true, a.nc retiré ; « Réserve » : a.nc false, a.arbitrer retiré ;
   - enregistrement relié au croquis : deux puces.
2. Croquis désactivé, une anomalie à arbitrer (Q14 a) :
   - conclusion vide ; avec une NC en plus : « Non conformes » ; avec une réserve en plus : vide. Sous Q14 b : « Non conformes » dans les trois cas ;
   - sa ligne n'est jamais « oui » d'office ;
   - observations « … (à arbitrer) » ; le texte des réserves ne la contient pas.
3. Rappels :
   - « Conformes » choisi, ou ligne déclarée conforme : textes du dossier ;
   - une anomalie à arbitrer au croquis et une au dossier : deux rappels distincts ;
   - dossier.js:896, 897 et 1004 restent verts ;
   - issuesOf, le statut et « Points à compléter » (Excel, CSV) ne changent pas. Sous Q14 c : « A2 : nature à arbitrer ».
4. Signature pendant l'arbitrage : possible, et le dossier n'est plus « à compléter » (sous Q14 c, il le reste). Nature choisie ensuite : « le dossier a changé depuis la signature ».
5. Croquis activé, anomalie du dossier à arbitrer :
   - Contrôles l'affiche sans puce allumée ;
   - « Réserve » touchée : a.nc false ; les clés arbitrer et natType sont absentes ;
   - « Annuler » ensuite : message de C:5180, rien n'est défait ;
   - plan PDF : « À arbitrer », puis « Réserve » ; conclusion du croquis : à arbitrer, puis réserves.
6. Enregistrement délié repris (S-N5) :
   - « Nouveau croquis », puis un enregistrement délié mis « À arbitrer », puis le regard EP à tampon béton redessiné ;
   - l'enregistrement est repris, toujours à arbitrer, et la conclusion reste vide.
7. Témoins sans a.arbitrer : constat, PDF du constat et plan PDF identiques (empreintes) ; regleApp extrait toujours anomNC.
8. Restauration : a.arbitrer revient ; toute autre valeur que true se lit comme absente.

13.2 (navigateur, vm)
1. natureType :
   - SEEDS 9, 10 et 26 en réserve, les 53 autres en NC ;
   - verrouillés NC :
     - SEEDS 7 et 8 ;
     - « Descente EP arrière : non visitable », « Descentes EP avant et arrière non visitables » ;
     - « Desc. EP arr. non visitable », « Descentes EP inaccessibles », « Non visitable : descente EP », « Descente EU invisitable » ;
     - « Rejet des EP dans un puits », « Rejet des EU dans un puits » (Q15 a) ;
   - un type « tampon … béton » garde la nature d'anomNC ;
   - réglables, module chargé puis absent : SEEDS 9, 16 et 17, « … puits perdu », « … puits d'infiltration », « … puits canadien ».
2. vm : nomPuitsApp rend la même chose que VC.nomPuits sur les noms des tests de m194 ; le verrou de la descente est essayé sur les textes du scénario 1.
3. Type EP « Puits : tampon béton » : cadenas, NC ; une fois choisi, pickType écrit a.nc true (S-N7).
4. Réglages : « Réserve » sur un type donne b.nature 'reserve' et la marque « modifiée ». Type verrouillé : puces inactives.
5. pickType :
   - SEEDS 9 → a.nc false et a.natType ; type NC → rien d'écrit ;
   - type à arbitrer → a.arbitrer ; le même type sur un enregistrement relié → texte seul, deux puces ;
   - réserve choisie aux puces, puis type EU d'origine NC : fenêtre « Remplacer le texte et la nature ? » ; annulée, rien ne change (S-N9) ;
   - puces à jour sans nouveau rendu.
6. Changement de réseau (A0, B1) :
   - type « tampon … béton » choisi en EP, puis passé en EU → NC ;
   - SEEDS 26 en EP, puis en EU → NC, puis de nouveau en EP → réserve ;
   - nature choisie aux puces, ou dans Contrôles (S-N4), puis réseau changé → nature gardée.
7. Croquis désactivé : SEEDS 9 → « Conformes avec réserves » ; SEEDS 6 → « Non conformes ».
8. biblioForm :
   - observation de la SEEDS 9 retouchée → réserve gardée, b.nature écrit ;
   - passée en EU sans toucher la puce → NC, sans b.nature ;
   - préconisation retouchée → réserve, sans b.nature.
9. « Ajouter à mes anomalies types » depuis une anomalie à arbitrer : b.nature 'arbitrer'.
10. « Revenir au barème d'origine » : confirmé, les b.nature sont retirés ; annulé, rien ne change.
11. Sauvegarde d'une autre tablette restaurée : aucun doublon des SEEDS, nature locale gardée ; un type nouveau est ajouté avec sa nature.
12. Anomalies d'avant (sans a.nc) : nature et constat inchangés ; seedVersion inchangée.

13.3 (vm, navigateur)
1. vm, sans doc.bareme : regles.js, aleatoire.js, fosse-oracle.js, rejets.js (x6, x7) et copie.js inchangés ; les deux cas d'A7 aussi.
2. vm, avec doc.bareme :
   - cunette 'reserve' → nc false, natBareme, conclusion 'reserves' ;
   - sansboite 'nc' → retenue, créée au dossier ;
   - eu-ep et eu-exu 'arbitrer' → st 'arbitrer' ;
   - eu-sol vaut pour l'infiltration au sol comme pour le drain ;
   - eu-ep 'reserve' → lu comme l'origine.
3. vm :
   - verrous forcés dans doc.bareme (dep-nv, tampon, ep-puits, eu-puits, fosse douteuse) : sans effet ; by-pass : toujours sans anomalie ;
   - fosse sûre et fosse douteuse, dans les quatre ordres du dessin : mêmes anomalies ; fosse douteuse fusionnée : valeur de 'fosse'.
4. vm : cunette EU en réserve, enregistrement intact : a.nc false écrit (r0 porte natBareme) ; regard passé en EP puis revenu : réserve.
5. Liste rapide :
   - « obstrué ou encombré » sur un regard EP → réserve ; sur un regard EU ou unitaire → NC ; « racines » sur un tronçon EP → réserve ;
   - ligne « autres réseaux » réglée en réserve → réserve en EU, même après recréation depuis une copie (reglesInteg porte natBareme) ;
   - à arbitrer → st 'arbitrer' ; saisie libre : NC.
6. Nouveau croquis : doc.bareme = barème de l'appareil. Des Réglages changés ensuite ne changent pas ce croquis.
7. Réglages : replis absents si le croquis est désactivé ou le module absent ; cadenas sur les règles imposées ; règles de rejet à deux puces.
8. Restauration :
   - doc.bareme revient, avec les mêmes anomalies et le même plan PDF ;
   - doc.bareme en tableau ou en chaîne : retiré ;
   - valeur inconnue : lue comme l'origine.
9. Plan sans doc.bareme (sauvegarde v1.7.5) : même conclusion, même plan PDF (empreintes).

13.4 (navigateur ; vm pour constatDeduit)
1. « Reprendre » :
   - la confirmation nomme ce qui entre au dossier, ce qui en sort et les natures qui changent ; doc.bareme est remplacé ;
   - une cunette non décidée passe en réserve, et son enregistrement intact suit (S-N3) ;
   - une sansboite réglée NC passe en retenue et entre au dossier ;
   - une décision de Contrôles et un enregistrement retouché sont gardés ;
   - « obstrué ou encombré » posé sur un regard EU avant le réglage : il suit s'il n'a pas été retouché, sinon il garde sa nature (B5) ;
   - un retrait qui emporte une photo passe par la confirmation (C:9012-9018) ;
   - « Annuler » remet le croquis, le dossier et doc.bareme ; « Rétablir » refait le tout (S-N6).
2. Pas de bouton dans croquis/index.html.
3. Options a et b : dans chacun des cas suivants, la ligne dit « oui » et la conclusion « Conformes avec réserves ». La ligne du croquis n'est ni 'non' ni 'oui', et vcEcarts n'affiche aucun rappel :
   - eu-ep réglé en Réserve, WC vers le réseau EP ;
   - ep-eu en Réserve, descente EP avant vers le réseau EU (Q-N4) ;
   - eu-exu en Réserve, WC vers une destination ajoutée ;
   - fosse sûre en Réserve, WC dont les eaux traversent la fosse puis vont au réseau EU (aucune anomalie liée à la ligne) ;
   - eu-sol et eu-milieu en Réserve, WC vers un drain d'infiltration qui atteint au-delà le milieu naturel (S-N2) ;
   - eu-inf et eu-milieu en Réserve, WC vers un puisard dont le trop-plein va au milieu naturel (S-N2) ;
   - fosse retenue d'office par fusion avec la fosse sûre d'un lave-linge, avec la fosse sûre et l'eu-ep « (présumé) » en Réserve : WC « oui » (S-N1).
4. La ligne reste « non », sous a comme sous b :
   - raccordement retouché ; croquis désactivé ; anomalie type « Rejet … » réglée en réserve, sans croquis (Q-N4) ;
   - eu-ep NC, écartée ou à arbitrer ; retouchée en NC, ou mise en réserve avant 13.4 ;
   - eu-sol en Réserve et eu-milieu NC (S-N2) ;
   - fosse douteuse retenue dans Contrôles, avec eu-ep « (présumé) » en Réserve : WC « non » (S-N1) ;
   - fosse retenue d'office par fusion avec une fosse sûre NC : WC et lave-linge « non » (S-N1) ;
   - fosse sûre en Réserve, puis « Non-conformité » choisie dans l'éditeur de l'anomalie du dossier, sans rouvrir le croquis : WC « non », car vcReserves relit l'enregistrement. Même chose depuis Contrôles.
5. Puce Réserve de Contrôles, ou puce Réserve de l'éditeur, sur une eu-ep d'origine NC, après 13.4 (Q-N1) :
   - sous a, la ligne dit « oui », sans aucun rappel ; en vm, dans le module autonome, une réserve marquée dans doc.decisions donne row.resB ;
   - sous b, la ligne reste « non », le constat dit « Non conformes » et Contrôles propose « avec réserves ».
6. Témoins :
   - dossier v1.7.6 avec une réserve mise à la main sur eu-ep : ligne et conclusion inchangées ;
   - constat signé avant 13.4 : aucun « changé depuis la signature » ;
   - constat signé après (fige.resLignes), puis croquis désactivé : inchangé.
7. Options c et d :
   - c : eu-ep en réserve → ligne « non », « Non conformes » au constat comme au croquis, « (réserve) » aux observations. Rejet écarté sans autre NC : le croquis propose « Non conformes » ;
   - d : règles de rejet à deux puces ; 'reserve' forcé dans doc.bareme est lu comme l'origine.

## CLAUDE.md : amendements, chacun avec son correctif

- 13.1 (Q14 a) :
  - l. 18, après « Une anomalie à arbitrer n'est jamais comptée conforme », ajouter « , au croquis comme au dossier (ni non-conformité ni réserve tant que sa nature n'est pas choisie) ». Sous Q14 b, ajouter aussi « ; au dossier, elle donne « Non conformes » ». Sous Q14 c, ajouter « ; le dossier reste « à compléter » » ;
  - l. 20, après « comportement de la v1.5.1, sauf », insérer « l'anomalie « à arbitrer » du dossier (S14 b du 17 nov. 2026, cadrage-sans-croquis) ; ».
- 13.2 :
  - après la l. 16, ajouter : « Nature des anomalies (souhait 13 ; S14 b, S15 a, S16 b du 17 nov. 2026) : les anomalies types se règlent dans les Réglages (non-conformité, réserve ou à arbitrer, jamais « pas d'anomalie ») et valent partout. D'origine, trois réserves : « Descente EP obstruée », « Grille arrière bouchée (peinture) », « Réseau secondaire (grille arrière) encombré ». Restent imposés : descente non visitable, tampon béton, rejet dans un puits. La nature est écrite quand on choisit le type ; elle suit le réseau tant que l'opérateur ne l'a pas choisie lui-même. » ;
  - l. 20 : insérer aussi « la nature réglée des anomalies types (S15 a) ; » ;
  - l. 17 (Q15 a) : « Rejet des EP dans un puits = NC » devient « Rejet dans un puits (eaux pluviales ou eaux usées) = NC ». Sous Q15 b ou c, la l. 17 reste telle quelle, et le paragraphe ci-dessus dit « rejet des EP dans un puits ».
- 13.3, compléter : « La liste rapide et les règles du croquis se règlent aussi (réserves d'origine : « obstrué ou encombré » et « racines » sur un ouvrage EP) ; restent imposés en plus : by-pass, fosse douteuse. Un croquis garde le barème de sa création. »
- 13.4, compléter par « … jusqu'à « Reprendre le barème des Réglages ». », puis, selon Q16 :
  - a : « Un rejet trouvé par le croquis et mis en réserve, réglé ou choisi après la mise à jour, rend sa ligne conforme, avec réserve, tant que le raccordement vient du croquis. » ;
  - b : la même phrase, avec « réglé en réserve dans les Réglages » ;
  - c : « La ligne d'un rejet en réserve reste non conforme ; la conclusion proposée par le croquis lit aussi les lignes. » ;
  - d : « Les rejets trouvés par le croquis : non-conformité ou à arbitrer seulement. »
- « EU vers une destination ajoutée » ne figure plus parmi les règles imposées (B0).

## Défauts → suivi

Contre-lecture de la v1 :
| Défaut | Où |
|---|---|
| A0, B1 | D4 (convention d'I:4077, a.natType, set-net) ; 13.2, scénarios 5 et 6 |
| A1 | D10 (fosse dans E et dans vcReserves) ; 13.4, scénarios 3 et 4 |
| A2 | D4 (biblioForm) ; 13.2, scénario 8 |
| A3 | D5 (deux sources, deux textes, tests verts) ; 13.1, scénario 3 |
| A4 | D2 (eu-exu réglable, annoncé par Q15 et Q16) ; Q15 (eu-puits) |
| A5, B7 | D5 (decNc hors de l'annulation ; branche maj) ; 13.1, scénario 5 |
| A6 | D4 (aucun arbitrer venu d'un type sur un enregistrement relié) ; 13.2, scénario 5 |
| A7 | D4 (ncJugee limitée à natBareme) ; 13.3, scénarios 1, 4 et 5 |
| A8 | D2 (nomPuitsApp, test d'égalité) ; D12 (doublons) ; 13.2, scénarios 1, 2 et 11 |
| A9 | D10 (rejet écarté, ligne hors liste) ; D3 (famille dans la clé) |
| B0 | D2 (eu-exu) ; amendements de CLAUDE.md |
| B2 | D10 (réserve comptée, relue sur le dossier, fige.resLignes) ; 13.4, scénarios 3 à 6 |
| B3 | Découpage (réserve des rejets avec 13.4) ; Q16 |
| B4 | D2 (motifs, nomPuitsApp) ; 13.2, scénarios 1 et 2 |
| B5 | D9 (statuts qui suivent, liste rapide, Annuler) ; 13.4, scénario 1 |
| B6 | Découpage (CLAUDE.md avec chaque correctif) ; amendements |
| B8 | D5 (issuesOf inchangé sous Q14 a, annoncé par sa note) ; 13.1, scénarios 3 et 4 |
| B9 | D12 ; 13.2, scénario 11 |

Relecture de la v2 :
| Défaut | Suite |
|---|---|
| Q-N1 | Traité : D10 a (réserve comptée des deux côtés ; marque posée par decNc, les puces et pickType ; depuisRec) ; analogie du puits dans le bon sens, phrase retirée ; D10 b avec sa conséquence ; 13.4, scénarios 4 à 6 ; amendement « réglé ou choisi » |
| Q-N2 | Traité : D2 (pluriel, « desc. », « arr. », ordre libre, ponctuation, conséquence dite) ; 13.2, scénarios 1 et 2 |
| Q-N3 | Traité : D10 décrit l'option d sans la comparer à une ligne à arbitrer (règles de rejet à NC ou à arbitrer seulement) |
| Q-N4 | Traité : (1) D10, cas communs : écarter ne donne « oui » que pour la ligne EP d'un puits posée par le croquis ; (2) option c décrite ; (3) D10 b dit ce que b change ; (4) D10, cas communs, et 13.4.4 ; (5) ep-eu en 13.4.3 |
| Q-N5, Q-N6 | Traités par le formulaire : Q15 cite le 13 nov. et a son option c ; textes sans codes internes |
| Q-N7 | Traité : renvois (Q16 avant 13.4 seulement) |
| Q-N8, S-N8 | Traités : D10 (ligne de vcReserves ; une ligne hors liste ne change pas, avec ou sans anomalie liée) |
| Q-N9 | Traité : note de l'option a de Q14 ; D5 cite Q14 au lieu d'un [p] ; option c décrite |
| S-N1 | Traité : D10 (fosse retenue dans E, E vide → faux, relecture du dossier) ; 13.4, scénarios 3 et 4 |
| S-N2 | Traité : D10 (calcul une fois par source, appels au-delà, row.oks) ; 13.4, scénarios 3 et 4 |
| S-N3 | Traité : D3, D4 (r0, reglesInteg) ; 13.3, scénarios 4 et 5 ; 13.4, scénario 1 |
| S-N4 | Traité : D4 (la branche maj retire natType) ; 13.2, scénario 6 |
| S-N5 | Traité : D4 (libre repris à arbitrer) ; 13.1, scénario 6 |
| S-N6 | Traité : D9 (etatCourant, restaurer) ; 13.4, scénario 1 |
| S-N7 | Traité : (1) comme Q-N2 ; (2) D2 (le puits passe avant le tampon), D4 ; 13.2, scénario 3 |
| S-N9 | Traité : D4 (fenêtre « texte et nature ») ; 13.2, scénario 5 |
| Partiels du suivi (A1, A9, B3 et B4 côté Q ; A4, B2 et B5 côté S) | Traités par les lignes ci-dessus. B5 : posée le 12 déc. (Q18, d14-q5) ; D9 reste [p] jusqu'à la réponse |
| Constat de la v3 | constatDeduit ne lisait pas la nature écrite sur les enregistrements (decNc, C:9010) : ajout de nat, de resCles et de la relecture par vcReserves (D10) |
