// Drains, 1re à 3e et 5e parties (décisions D4, D6, D7, D8 et D9 de la conception « Rejets » ; m121, m122, m123, m129), sans navigateur. Un drain est un
// tronçon qui porte p.drain : 'collecte' (il recueille l'eau du sol) ou 'infiltration' (il la disperse dans le sol). Depuis m122, le drain
// d'infiltration est un exutoire linéaire : l'eau qui l'atteint est dispersée dans le sol. Depuis m123, le drain de collecte compte comme une
// source, à la manière d'un point « Drain » : sa sortie non dessinée prend le réseau de son tracé (EP), et il compte au constat.
// Croquis fictifs (12 rue Fictive, Ville-Exemple), tracés libres (aucun objet à leurs bouts ; un regard au sommet du milieu pour les cas
// « coupé par un regard »).
// d1 : defautsLn('tr', o) recopie o.drain s'il vaut 'collecte' ou 'infiltration', après les autres clés ; toute autre valeur est écartée, et un
//   tronçon sans drain garde exactement ses clés (res, st, diam, mat, pose, long, sens, obs) ; collecteur, trait et escalier n'en prennent
//   pas. VCroquis.drainDe lit le drain d'un tronçon ('' pour une autre valeur, pour un autre tracé ou pour un objet).
// d2 : à l'écran (canevas factice, 40 px par mètre), un peigne : une dent de 0,4 m par mètre réel, la première à 0,5 m du départ, de la couleur
//   du trait (vert pour l'infiltration, même sans réseau : m122 ; rouge s'il ne reçoit que des EU : m142, d18) ; à droite du tracé, en
//   suivant ses sommets, pour la collecte ; des deux côtés pour l'infiltration. Tracé droit de 10 m (10 dents),
//   tracé en L de 6 + 6 m (12 dents), plan et vue tournés d'un demi-radian ; drain « à supprimer » : ses dents et ses hachures (l'écran
//   les garde ; le plan PDF d'avant-projet ne le dessine plus depuis m186, voir d3) ; drain coupé
//   par un regard (deux pièces, de 5,25 et 4,75 m) : le pas continue d'une pièce à l'autre. Témoin : le même tracé sans p.drain, aucune dent.
// d3 : de même au plan PDF : au 1/200, dents de 2 mm tous les 5 mm ; au 1/500, dents de 0,8 mm tous les 2 mm ; au 1/2000, au moins 0,8 mm
//   tous les 2 mm sur le papier (1 m n'y fait que 0,5 mm : une dent de 0,2 mm resterait dans le trait de 0,45 mm) ; drain « à supprimer » :
//   absent du plan d'avant-projet (m186 : ni trait, ni dents, ni hachures ; avant : dents et hachures), et au plan de l'état des lieux, 10
//   dents tous les 5 mm, sans hachures ; drain coupé par un regard : pas continu. Témoin : sans p.drain, aucune dent.
// d4 : DXF : calque VEDE-DRAINS (couleur 3) déclaré seulement s'il sert ; la polyligne du drain y garde la couleur de son réseau (62) ; une
//   LINE par dent, de la même couleur ; drain « projet » sur VEDE-PROJET et drain « à supprimer » sur VEDE-A-SUPPRIMER, dents comprises, sans
//   VEDE-DRAINS ; les dents d'un drain « projet » en trait continu (6 = CONTINUOUS), car le calque est en tirets ; drain coupé par un regard :
//   pas continu, dents aux mêmes places que celles du même drain en projet ; fond en millimètres (u = 0,001) avec une origine : dents de 400
//   unités tous les 1 000. Témoins : sans p.drain, polyligne sur VEDE-EP, sans LINE ni VEDE-DRAINS ; un p.drain d'une autre valeur ne change
//   pas le texte du DXF. Un drain d'infiltration est en couleur 3 (EP, D9 ; m122), bien que la fiche lui retire son réseau (couleur 8 en m121).
//   Depuis m142, il est en couleur 1 s'il ne reçoit que des eaux usées (d18).
// d5 : légende du plan PDF (page 1 ; depuis m123, la page 2 nomme aussi chaque drain de collecte) : « Drain » et « Drain d'infiltration » une
//   fois chacune (deux drains de chaque sorte), après « Canalisation EP (eaux pluviales) », qui reste ; à gauche de chaque ligne, un
//   échantillon gris : un trait de 8 mm et 3 dents, d'un côté ou des deux. Témoin : sans drain, ni l'une ni l'autre.
// d6 (m122) : descente → tronçon → drain d'infiltration à bouts libres (raccord au sommet du milieu) : la descente est conforme, « Rejet :
//   dispersion dans le sol » ; ni « exutoire non dessiné », ni « À compléter », ni « extrémité libre ». Témoin : le même drain sans p.drain,
//   « sansexu », « incomplet » et l'extrémité libre.
// d7 : un WC à la place de la descente : « WC : rejet au sol (infiltration) », non conforme.
// d8 : source posée sur un sommet du drain, sans tronçon ; deux sources sur deux sommets ; regard au tampon béton tenu par le drain (au 1er
//   sommet, après une descente, ou seul au sommet du milieu) : il prend le réseau EP, donc « Regard EP : tampon béton » en réserve. Ce que le
//   drain tient, et ce qu'atteint un tuyau parti d'un de ses sommets, reste vu de toute source qui l'atteint, par n'importe quel sommet.
//   Depuis m129 (Q7 a), ce qu'elle n'atteint qu'au-delà du drain (par ses liens) garde sa règle et sa case, et elle reste ok:DISP (au-delà :
//   r.apres), « Infiltration diffuse » cochée : boîte EU au bout d'un tuyau parti du dernier sommet (descente arrivée au 1er par un
//   tronçon) ou sur le dernier sommet (descente au sommet du milieu), « Descente EP : rejet au réseau EU » NC, « non » au constat ; puits
//   sur le dernier sommet (descente posée sur le 1er), « rejet dans un puits » NC (au constat, à juger, comme sans drain) ; tuyau parti du
//   dernier sommet vers une boîte EP, « conformes », « oui » (jusqu'à m128 : deux exutoires, « multiple », « incomplet »). Un tuyau vers
//   une boîte EP parti du sommet de la descente atteint cet exutoire avant le drain : « multiple » (DISP, EP), « relié à plusieurs
//   réseaux », « incomplet », ni conformité ni « Infiltration diffuse ». Une 2e descente reliée au puits du drain reste ok:PUITS, « rejet
//   dans un puits » non conforme ; la 1re aussi, au-delà du drain. Une boîte de branchement sans réseau tenue par le drain garde « réseau
//   à indiquer » (ni EP, ni exutoire) : avec elle et un regard sur le drain, la descente reste ok:DISP, « conformes ».
// d9 : constat de la descente : sans code, conforme, « Drain d'infiltration (dispersion dans le sol) », case « Infiltration diffuse » ; du WC :
//   MILIEU, non conforme, « Drain d'infiltration : rejet au sol (milieu naturel) ». Étiquette « Dispersion dans le sol », suivie des détails
//   du tuyau (Ø100), avec ou sans analyse ; resLigne : EP seul, sans analyse, relié à une descente ; PRJ en projet ; DXF : polyligne en
//   couleur 3 en trait plein, étiquette sur VEDE-ETIQUETTES en couleur 3 ; plan PDF : l'étiquette. Témoins : un tronçon et un drain de collecte
//   sans détail n'ont pas d'étiquette ; le même tracé sans p.drain reste INC, seul sans analyse et relié à une descente.
// d10 (m123) : drain de collecte seul, « Tronçon EP » à bouts libres : ok, réseau EP présumé, aucune anomalie, « conformes », ni « extrémités
//   libres » ni rien à compléter ; au constat, une ligne « Drain », « Réseau EP départemental (présumé) », EP_D, « oui », méthode
//   « Eau » ; page 2 du plan PDF : le drain parmi les équipements. « Déduit » (sans réseau) : sansexu, « Drain : exutoire non dessiné »,
//   « incomplet », et, au plan d'avant-projet, « Après travaux : Drain n'a pas d'exutoire dessiné ». Sans méthode : « Drain : méthode de test
//   à indiquer », seul.
// d11 : il suit les règles d'une source EP : vers un puisard, ok:INF, « conformes », case puisard ; vers un regard, un « Tronçon EU » et une
//   boîte EU, « Drain : rejet au réseau EU » non conforme ; relié à un drain d'infiltration (sommet partagé ou tuyau), ok:DISP, « conformes »,
//   case « Infiltration diffuse » ; quand ce drain d'infiltration atteint aussi une boîte EP par un tuyau parti de son dernier sommet,
//   T=ok:DISP, au-delà du drain EP, « conformes », et au constat « Drain d'infiltration (dispersion dans le sol) » et « Réseau EP
//   départemental », conforme (m129, Q7 a ; jusqu'à m128 : « multiple » (DISP, EP), sans conformité).
// d12 : un point « Drain » sur un sommet (le 1er, ou celui du milieu) compte, et lui seul : une ligne, s=ok:EP présumé, aucun contrôle.
// d13 (témoin) : 400 croquis tirés, en état des lieux et en avant-projet (800 analyses) ; deux tronçons sur trois deviennent des drains de
//   collecte (un sur deux en EP, dans le croquis sans drain aussi) ; un drain sur quatre tient un point « Drain » sur son premier sommet
//   libre (dans le croquis sans drain aussi). Ce que fixe() relève ne change pas ; chaque drain compté a son résultat, et la ligne « Autres :
//   Drain » en compte un par drain et par point « Drain » (pas de double compte) ; aucun nœud « dr: » ni lien de drain ne reste. Depuis
//   m129 (Q6 b), comme dans g1, une source ponctuelle dont l'eau disperse au bout libre d'un drain de collecte prend « dispersion dans le
//   sol » au lieu d'un réseau présumé ou d'aucun ; fixe() laisse de côté ces sources, leurs fosses et le sens des pièces qu'elles atteignent.
//   Depuis m145 (D11), un drain de collecte compté est une arrivée possible pour un puisard ou une infiltration au sol (garde-fou) : le
//   trop-plein qui passe par lui n'est pas suivi, alors que le croquis sans drain le suit ; fixe() laisse aussi de côté ces sources, qui
//   gardent l'ouvrage pour rejet et y lisent moins au-delà de lui (r.apres), ou ne sont plus « multiple » par leur trop-plein. Depuis
//   m211, le sens d'une pièce du chemin du trop-plein est celui du trop-plein là où il est suivi : fixe() laisse aussi de côté le sens
//   des pièces du chemin du trop-plein de ces sources, de l'ouvrage à ce que seul le trop-plein atteint (cheminTp du témoin), pas celui
//   de leur chemin ordinaire. Depuis m251, un tronçon du croquis sans drain peut faire suivre une boîte au réseau indiqué, pas le drain qui
//   prend sa place (il lui amène son eau) : une analyse qui ne diffère que par le réseau de ses boîtes est laissée de côté (comparees),
//   comme le contrôle « réseau à indiquer » d'une boîte où s'arrête l'eau d'un drain.
// d14 : l'eau d'un drain de collecte sort par chacun de ses nœuds (bouts, regards, raccords), sauf par son bout amont quand son sens est
//   indiqué. Regard au sommet du milieu relié à une boîte EU (sens 1, -1, ou sans sens), ou raccord à sa place : « Drain : rejet au réseau
//   EU », NC ; drain orienté vers une boîte EP, regard du milieu vers une boîte EU : « multiple », « incomplet » ; regard du milieu vers un
//   puits : « Drain : rejet dans un puits », NC ; drain sans sens entre deux boîtes EP ou deux puisards, regard du milieu vers une boîte EU :
//   « multiple ». Témoin : boîte EU au bout amont d'un drain orienté, non vue (EP présumé, « conformes ») ; au bout aval, NC. Le contrôle
//   du réseau contredit nomme le drain : « Drain EP : le dessin le relie à réseau EU » (témoin, un tronçon : « Tronçon EP : … »).
// d15 : une descente et un drain de collecte d'identifiant plus petit vont au même collecteur EP, sans boîte, par deux raccords : « pas de
//   boîte de branchement » reste à l'entrée de la descente, comme sans le drain (un point source passe avant un drain).
// d16 (m129, Q6 b) : un équipement relié au bout libre d'un drain de collecte dont la sortie n'est pas dessinée disperse dans le sol, comme au
//   drain d'infiltration ; le drain suit le même rejet (même tuyau) et porte l'étiquette « Dispersion dans le sol » à l'écran, au plan PDF
//   et au DXF. Descente posée sur le 1er sommet, ou arrivée par un « Tronçon EP » sur un raccord au milieu du drain : s=ok:DISP et
//   T=ok:DISP, non présumés, aucune anomalie, « conformes », rien à compléter ; fiche « Rejet : dispersion dans le sol » ; au constat, la
//   descente et « Drain » conformes, « Drain d'infiltration (dispersion dans le sol) », case « Infiltration diffuse » ; étiquette
//   du drain avec l'analyse, aucune sans elle. WC → « Tronçon EU » → drain : « WC : rejet au sol (infiltration) » non conforme ; le drain
//   suit (T=ok:DISP, étiquette). Point « Drain » sur le 1er sommet, descente au sommet du milieu : P=ok:DISP et s=ok:DISP, « conformes »,
//   une ligne « Drain ». Témoins : un drain qu'aucun équipement n'atteint reste T=ok:EP présumé (Q3 b) ; un drain dont la sortie
//   est dessinée (boîte EP) garde s=ok:EP et T=ok:EP ; ni l'un ni l'autre n'a d'étiquette ; un drain indiqué « EU » garde son réseau
//   présumé (« rejet au réseau EU (présumé) », NC) ; une descente qui atteint le bout libre du drain et celui d'un « Tronçon EP » garde le
//   réseau EP présumé, le drain aussi, sans étiquette. Drain D1 dont la sortie est dessinée (regard) vers un drain D2 à bouts libres : s, D1
//   et D2 dispersent, l'étiquette sur D2 seul, dont le bout libre disperse. Point « Drain » relié par un tuyau au milieu du drain (choix
//   [p]) : il suit le drain (descente posée sur le drain : P, s et T dispersent ; seul, témoin : P et T gardent le réseau EP présumé).
//   Avant-projet : descente par un « Tronçon EU » ou un « Tronçon unitaire », WC par un « Tronçon EU », vers un drain « Déduit » à bouts
//   libres, puis les drains eux-mêmes (« Tronçon unitaire » entre deux drains « Déduit ») : ok:DISP, aucune sortie laissée libre (ni
//   contrôle sortielibre, ni ligne du plan PDF) ; témoin : une vraie sortie EU laissée libre à côté d'une boîte EP dessinée reste relevée.
// d17 (m129, Q7 a) : un drain d'infiltration qui atteint aussi un autre exutoire (ouvrage sur son dernier sommet, trop-plein parti de ce
//   sommet). La source posée sur son 1er sommet disperse dans le sol (le drain compte pour un) et chaque exutoire atteint au-delà garde sa
//   règle et sa case : boîte EP, « conformes », au constat « … et, au-delà du drain, réseau EP départemental », conforme ; boîte EU,
//   « Descente EP : rejet au réseau EU » NC ; puits, « rejet dans un puits » NC ; WC vers une boîte EP, « rejet au sol » et « rejet au
//   réseau EP », NC, sans case EP. La page 2 du plan PDF dit « au-delà du drain ». Bifurcation avant le drain (tuyau vers une boîte EP), avec
//   ou sans trop-plein du drain vers une boîte EU : « multiple » (DISP, EP), « incomplet », sans r.apres, et le message ne cite pas l'EU.
//   Autre destination aux EP « à arbitrer » au-delà du drain : son anomalie à arbitrer, le contrôle « … à arbitrer », « exu ». Depuis
//   m145 (D11), le trop-plein d'un puisard ou d'une infiltration au sol vers une boîte EU est lu (ok:INF, ok:SOL, au-delà EU, r.apresPar
//   'tp', « Descente EP : rejet au réseau EU » NC, « non_conformes » ; jusqu'à m144, témoins : non lu, « conformes », comme en v1.5.1).
//   Exutoires posés l'un derrière l'autre sur le drain (boîte EP puis puits, puisard puis puits, boîte EP puis boîte EU, boîte EP puis
//   raccord et trop-plein vers une boîte EU) : le drain ne s'arrête pas au premier, chacun compte (« rejet dans un puits » ou « rejet au
//   réseau EU », NC). Deux autres destinations au-delà du drain (deux trop-pleins, ou posées sur les sommets 1 et 2 ; réserve puis NC,
//   réserve puis à arbitrer, à arbitrer puis réserve, conforme puis NC) : leurs anomalies auraient la même clé ; « multiple » (DISP et les
//   deux), « incomplet », aucune anomalie de destination, comme avant m129 (décision D5).
// d18 (m142, décision D8 de la conception v1.7.2) : la couleur d'un drain d'infiltration suit les eaux qu'il reçoit, comptées dans
//   an.eauxDrains ({id du drain : {EU: n, EP: n}}, une de plus par source qui l'atteint ; un drain de collecte compté apporte des EP).
//   WC → tronçon → drain : {T: {EU: 1, EP: 0}}, resLigne EU, rouge (v1.7.1 : EP) ; sans analyse, EP. WC et descente sur le même drain :
//   {EU: 1, EP: 1}, EP, et leurs libellés ne changent pas (S5 a : WC « Drain d'infiltration : rejet au sol (milieu naturel) », MILIEU, NC ;
//   descente « Drain d'infiltration (dispersion dans le sol) », conforme, case « Infiltration diffuse »). Descente seule : {EU: 0, EP: 1},
//   EP ; drain qu'aucune source n'atteint : an.eauxDrains absent (état des lieux et avant-projet), EP. Drain « projet » que le WC atteint
//   au plan d'avant-projet : {EU: 1, EP: 0}, mais PRJ. Drain de collecte relié au drain : {EU: 0, EP: 1}, EP ; avec un WC aussi, EP ;
//   témoin, le WC seul : EU. Analyse de l'avant-projet [p] (couleurs de l'écran ; depuis m186, le plan PDF d'avant-projet ne dessine
//   plus un drain ni un tuyau « à supprimer ») : un drain gardé que plus rien n'atteint est vert (tuyau du WC « à supprimer » : EP) ; un
//   drain « à supprimer » garde la couleur de l'état des lieux, comme un tuyau (EU) ; tuyau du WC « projet » : EP à l'état des lieux, EU
//   à l'avant-projet. Drain rouge :
//   à l'écran, trait et 10 dents en rgb(224,0,0), étiquette « Dispersion dans le sol » (texte inchangé) en #c20000 ; au plan PDF (1/200),
//   trait et dents en 224,0,0, étiquette en 194,0,0 ; au DXF, polyligne et dents en couleur 1 sur VEDE-DRAINS (calque toujours en 3),
//   étiquette en couleur 1 sur VEDE-ETIQUETTES ; légende « Canalisation EU (eaux usées) », « Drain d'infiltration » une fois. Le tuyau
//   du WC (sans réseau indiqué) est rouge lui aussi depuis m165 (resLigne EU ; plus de ligne « Canalisation EP (eaux pluviales) » à la
//   légende ; jusqu'à m164, témoin : il restait vert, comme en v1.7.1). Témoins : un regard au tampon béton tenu par un drain rouge reste
//   EP, « Regard EP : tampon béton » en réserve, et le WC « rejet au sol » ; une anomalie déjà saisie à la main (réseau EP) sur un drain
//   devenu rouge garde son réseau.
// d19 (m165, réponse du 23 nov. 2026 : « Le passer en rouge ») : un tuyau sans réseau indiqué qui ne mène qu'à des drains d'infiltration
//   prend, pièce par pièce, la couleur des eaux qu'il porte, comme le drain : an.eauxPieces ({id de la pièce : {EU: n, EP: n}}, une de
//   plus par source dont l'eau y passe pour aller au drain, par les plus courts chemins ; ces seules pièces) et V.resMorceau (EU si la
//   pièce ne porte que des EU). WC → tuyau Ø100 → drain : {L:0: {EU: 1, EP: 0}}, resMorceau et resLigne EU, resPiece inchangé (EP
//   déduit) ; rouge à l'écran (trait rgb(224,0,0), étiquette « EU Ø100 » en #c20000), au plan PDF (1/200 : trait en 224,0,0, étiquette en
//   194,0,0) et au DXF (polyligne sur VEDE-EU, de la couleur du calque ; « EU %%c100 » en couleur 1) ; avec une descente sur le dernier
//   sommet du drain, drain vert et tuyau rouge : légende EU et EP. (a) WC et descente réunis avant le drain : tuyau du WC rouge, celui de
//   la descente et le tuyau commun verts. (b) WC → fosse → tuyau → drain, (c) WC → boîte sans réseau → tuyau → drain : les deux tuyaux
//   rouges. (d) Avant-projet : tuyau du WC « à supprimer » : rouge de l'état des lieux (an.ref) ; WC « à supprimer » : son tuyau, gardé,
//   ne porte plus rien : vert. (e) WC → puisard → trop-plein → drain : le trop-plein orienté vers le drain est rouge, le tuyau du puisard
//   vert ; sans sens, le trop-plein atteint aussi le puisard et reste vert. Si le WC va aussi au drain par un chemin direct orienté plus
//   long, ce chemin est rouge lui aussi (les plus courts chemins du parcours ordinaire comptent avec ceux du trop-plein), dans les deux
//   ordres du dessin. (f) Dans les deux ordres du dessin : en boucle, le plus court chemin rouge, la branche plus longue verte ; deux
//   tuyaux parallèles aussi courts, rouges tous deux. (g) Tuyau de trois pièces, une descente arrivant à la 2e : la 1re rouge, les autres
//   vertes ; resLigne EP ; la pièce rouge donne la ligne EU de la légende du plan PDF. Relecture de m165 : une source EP compte aussi sur
//   chaque tuyau orienté que son eau prend, puis jusqu'au drain, dans les deux ordres du dessin : (h) WC et descente sur des tuyaux
//   orientés, la descente atteignant le drain par un tuyau plus court et par celui du WC : celui-ci vert ; (i) WC et descente vers un
//   puisard dont le trop-plein orienté va au drain, la descente y allant aussi par un tuyau orienté plus court : trop-plein vert, que le
//   parcours du trop-plein de la descente soit laissé ou gardé (2e trop-plein vers un rejet en milieu naturel) ; trop-plein vers un
//   raccord, puis tuyau sans sens jusqu'au drain : verts tous deux. (k) Tuyau de deux pièces, l'une rouge, l'autre verte : EP, « EP
//   Ø100 », dans les deux sens du tracé. (r) Regard au tampon béton sur le tuyau du WC : les deux tuyaux rouges ; témoin, le regard reste
//   un regard EP (« Regard EP : tampon béton », réserve). Témoins (les deux versions) : descente seule, « Tronçon EP » d'un WC, tuyau
//   sans source : verts ; WC vers le drain et un collecteur EU : « plusieurs réseaux » ; sur les croquis de d19, resPiece et resObj de
//   v1.7.2, et mêmes anomalies, conclusion, constat déduit et boîtes du constat avec et sans an.eauxPieces ; an.eauxPieces absent ou
//   altéré (13 valeurs) : couleurs de v1.7.2, sans exception.
// d20 (m166, relecture d'ensemble de la v1.7.3 : CL1 et CL2) : ce que le drain d'infiltration atteint au-delà de lui ne change pas la couleur du
//   tuyau qui y mène (an.eauxPieces suit le parcours sans les liens du drain, refait seulement si la pièce atteint un drain et un autre
//   exutoire). WC → tuyau Ø100 → drain rouge, directement ou par une fosse septique, puis, au-delà du drain : (1) trop-plein parti du sommet du
//   milieu vers une boîte EP, (2) boîte EP sur le dernier sommet, (3) puisard sur le sommet du milieu, (4) puits, (5) infiltration au sol sur le
//   dernier sommet, (6) boîte sans réseau sur le dernier sommet, reliée à un collecteur EP : {L:0: {EU: 1, EP: 0}} (et L0:0 par la fosse),
//   resMorceau et resLigne EU (tête de la fiche « Réseau EU déduit », anomalie saisie à la main en EU), étiquette « EU Ø100 » ; rouge à l'écran,
//   au plan PDF (1/200) et au DXF (VEDE-EU, « EU %%c100 » en couleur 1). (r) Regard au tampon béton sur le tuyau du WC, ou sur le sommet du
//   milieu du drain, une boîte EP au-delà : tuyaux rouges ; témoin, le regard reste EP (« Regard EP : tampon béton », réserve), le WC NC (rejet
//   au sol et, au-delà du drain, au réseau EP). (d) CL1 et CL2 ensemble : descente reliée au tuyau du WC par un regard, une boîte EP au-delà du
//   drain (le cas (k) de d19) : la pièce du WC rouge, « Canalisation EP » et « Canalisation EU » à la légende. Témoins (les deux versions) : le
//   trop-plein de (1) et le tuyau de (6), au-delà du drain, verts ; trop-plein parti du sommet où arrive le tuyau du WC vers une boîte EP, avant
//   le drain : source « multiple », tuyaux verts ; collecteur EU au-delà du drain : « plusieurs réseaux » jusqu'à m217, rouge depuis m218
//   (d21) ; bifurcation avant le drain vers une boîte EP : verts ; descente de (d) : le tuyau, sa pièce commune et le tuyau de la descente
//   verts ; sur les croquis de CL1, résultat des sources (au-delà compris), resPiece et an.eauxDrains inchangés, et mêmes anomalies,
//   conclusion, constat déduit et boîtes du constat avec et sans an.eauxPieces. CL2 : tuyau rouge (resLigne EU) dont la dernière pièce,
//   verte, ne porte aucune eau : « Canalisation EU » et « Canalisation EP » à la légende du plan PDF, dans les deux sens du tracé ;
//   témoins : tuyau rouge de bout en bout, la seule ligne EU ; tuyau vert dont une pièce est rouge, EP et EU. À l'écran de
//   l'avant-projet, un tuyau « à supprimer » est d'une seule couleur, celle de l'état des lieux ; depuis m186, le plan PDF d'avant-projet
//   ne le dessine plus et sa légende n'a plus de ligne pour lui seul : (a) le tuyau de CL2, rouge à l'écran, « Canalisation EP » seule ;
//   (b) celui de (k) de d19, vert à l'écran, « Réseau non déterminé » et « Canalisation EP » (avant m186 : le tuyau dessiné de cette
//   couleur, avec sa ligne).
// d21 (m218, Q27 a du 20 déc. 2026 : « Oui, rouge comme les autres tuyaux de WC ») : le tuyau sans réseau d'un WC vers un drain
//   d'infiltration dont l'eau atteint au-delà de lui un réseau EU ou unitaire est rouge, comme les autres tuyaux de WC (jusqu'à m217 :
//   « plusieurs réseaux », brun) : sa pièce, MIX dans l'analyse, qui ne porte que des EU (an.eauxPieces), est EU pour resMorceau et
//   resLigne. T1-T2 : WC → tuyau Ø100 → drain, directement, par une fosse septique ou par une boîte sans réseau ; au-delà du drain, un
//   trop-plein sans réseau vers une boîte EU ou vers un collecteur unitaire : tuyaux du WC EU, étiquette « EU Ø100 », rouges à l'écran,
//   au plan PDF (1/200) et au DXF (VEDE-EU, « EU %%c100 » en couleur 1) ; trop-plein au réseau EU ou unitaire : la légende a
//   « Canalisation EU » (et « Canalisation unitaire »), puis, depuis m231, « Plusieurs réseaux atteints » pour un ouvrage brun (depuis
//   m262, la boîte sans réseau, ou le raccord d'un trop-plein unitaire : d26). T1 (r) tuyau du WC à deux pièces, un regard sur son sommet
//   du milieu : les deux pièces et le tuyau rouges (resLigne, étiquette « EU Ø100 »), « Canalisation EU » à la légende (de m231 à m261, le
//   brun du regard aussi), le regard « plusieurs réseaux » pour l'analyse ; témoin (relecture de
//   m218) : au tampon béton, sur le tuyau d'un WC (boîte EU ou collecteur unitaire au-delà du drain) ou d'une descente, « Regard : tampon
//   béton », non conforme, comme jusqu'à m217, et la puce « Drains » de croquis/LISEZMOI.txt le dit dans la phrase de « reste un regard EP
//   (tampon béton : réserve) » (contrôle de la notice).
//   T3 (a) descente et WC réunis avant le drain : le tuyau du WC rouge, celui de la descente vert (depuis m224, d22), le tuyau
//   commun « plusieurs réseaux ». Témoins : réseau EU atteint avant le drain par une bifurcation (au raccord, au 1er sommet du drain) :
//   source « multiple », tuyaux « plusieurs réseaux » ; trop-plein sans réseau au-delà du drain : « plusieurs réseaux » ; an.eauxPieces
//   absent ou altéré (14 valeurs, dont une entrée qui porte aussi des EP) : « plusieurs réseaux », sans exception ; sur les 17 croquis,
//   résultat des sources, resPiece, an.eauxDrains et réseau du regard inchangés, et mêmes anomalies, conclusion, constat déduit et boîtes
//   du constat avec et sans an.eauxPieces.
// d22 (m224, Q30 a du 21 déc. 2026 : « Oui, vert comme les autres tuyaux de descente ») : le même tuyau, d'une descente ou d'une grille (EP
//   seules dans an.eauxPieces), est vert, comme les autres tuyaux de descente (jusqu'à m223 : « plusieurs réseaux », brun). T1-T2 :
//   descente ou grille, reliée directement ou par une boîte sans réseau ; au-delà du drain, une boîte EU ou un collecteur unitaire :
//   resMorceau et resLigne EP, étiquette « EP Ø100 », vert à l'écran, au plan PDF (1/200) et au DXF (VEDE-EP, « EP %%c100 » en couleur 3) ;
//   légende « Canalisation EP » et celle de l'aval, puis le brun d'un ouvrage (m231 ; m262 : comme dans d21). T1 (r) deux pièces, un regard
//   au tampon béton entre elles : tuyau vert, le regard « plusieurs réseaux », non conforme. Majorité : la plupart des pièces vertes, une commune (brune)
//   ou une du WC (rouge) : tuyau vert ; à égalité, « plusieurs réseaux » ; la légende a la ligne de chaque couleur dessinée, brune comprise,
//   dans les deux sens du tracé. Tuyau coupé : les deux parties et leur raccord de passage verts. T3 (a), reprise : une pièce sans EU au
//   compte peut porter des eaux usées, il ne voit que les appareils dessinés, et les EU sur leurs seuls plus courts chemins. Restent
//   « plusieurs réseaux » les tuyaux où passent aussi l'eau d'un WC, par la branche la plus longue d'une boucle au sens indiqué (6 croquis,
//   dont le by-pass d'une fosse et un épandage à trois drains), ou celle d'un tuyau indiqué EU ou unitaire, sans appareil dessiné (9
//   croquis) ; restent verts ceux que la seule descente prend (9 croquis) ; an.eauxPieces garde ses comptes et n'énumère qu'eux (marque
//   « doute »). Témoins (les deux versions) : réseau EU atteint avant le drain, trop-plein sans réseau : « plusieurs réseaux » ;
//   an.eauxPieces absent ou altéré (15 valeurs) ; sur les croquis de d22, résultat de la source, resPiece, an.eauxDrains, réseau du regard,
//   anomalies, conclusion, ligne et boîtes du constat inchangés (rejet au réseau EU au-delà du drain non conforme).
// d23 (m231, points 22 et 23 de la liste triée de .claude/conception-mineurs.md) : la légende du plan PDF a « Plusieurs réseaux atteints »
//   dès qu'un ouvrage y est dessiné en brun, même sans tuyau brun (jusqu'à m228 : sa couleur n'était expliquée nulle part). T1 : regard sur
//   le tuyau rouge d'un WC (m218) ou vert d'une descente (m224) vers un drain qui rejoint un réseau unitaire (raccord du trop-plein brun) ou
//   les EU (plus rien de brun depuis m262 : pas de ligne). T2 : boîte sans réseau (brune) et fosse (rouge, m262) de même ;
//   puis chaque sorte d'ouvrage traversé (raccord, té, poste, clapet, regard public), seule brune du plan, « À supprimer » à l'état des
//   lieux. T3, témoins : tuyau brun et ouvrages bruns : une seule ligne, à la place que donne le tuyau ; aucune sans rien de brun, ni pour
//   un ouvrage « Projet » (deux modes) ou « À supprimer » (avant-projet), ni pour un raccord caché. Légende entière : même rang et même
//   trait que pour un tuyau brun. 60 croquis du générateur, deux modes : la ligne y est, une fois, si et seulement si le plan dessine du
//   brun. D4, témoin : un WC, une descente ou les deux vers un drain, un réseau EU ou unitaire au-delà : le regard du 1er sommet, où arrive
//   le tuyau, et celui du départ du trop-plein « plusieurs réseaux », tampon béton non conforme (le second du réseau atteint, non conforme
//   aussi, si le sens du trop-plein est indiqué ; ailleurs sur le drain, réserve) ; contrôle des deux notices, qui le disent juste après la
//   condition (un réseau EU ou unitaire atteint), sans se limiter au tuyau commun.
// d24 (m233 : trois défauts de couleur et de légende trouvés par la relecture d'ensemble du lot m215 à m228). T1 : le tuyau commun, sans
//   réseau, d'un WC et d'un tuyau indiqué EP ou unitaire sans appareil dessiné, vers un drain qui rejoint au-delà un réseau EU ou unitaire :
//   « plusieurs réseaux » (analyse, étiquette, écran, PDF, DXF ; jusqu'à m231 : rouge, « EU Ø100 »), le tuyau du WC rouge ; témoins, dont le
//   drain qui n'atteint rien ou qu'un réseau EP (règle de m165) ; 400 croquis au hasard. T2 : la légende du plan PDF a la ligne de bulle
//   seulement si une bulle touche le cadre du dessin. T3 : elle a une ligne par couleur que dessine un tuyau, une fois ; tuyau coupé.
//   T4 : 60 croquis du générateur, deux modes : couleurs et lignes concordent, bulles et ligne aussi.
// d25 (m239 ; Q55 a, « Oui : toute couleur dessinée est expliquée »). T1 : la couleur d'un symbole a sa ligne à la légende du plan PDF, même
//   sans tuyau ni collecteur de cette couleur : « Eaux usées (EU) », « Eaux pluviales (EP) », « Réseau unitaire », « Réseau non déterminé » ;
//   témoins : un tuyau ou un collecteur l'explique déjà. T2 : échantillon d'un type, couleur du premier objet dessiné qui n'est pas
//   « Projet », bleu si tous le sont (avec la ligne « Projet »). T3 : 150 croquis du générateur, deux modes : couleurs du dessin, lignes et
//   échantillons concordent. T4 : objets que le plan ne dessine pas, annotations, types inconnus ; ordre fixe des lignes.
// d26 (m262 ; Q65 a, « De la couleur de leur tuyau (rouge) ») : le regard, la fosse, le té, le poste, le clapet et le raccord posés sur un tuyau
//   d'eaux usées qui va vers un drain d'infiltration sont rouges comme lui, et leur étiquette aussi, sans réseau (jusqu'à m261 : verts, « Regard
//   EP », ou bruns quand le drain rejoint les EU), à l'écran, au plan PDF et au DXF ; légende et tableau « Ouvrages annotés » d'accord. T1 à
//   T12 ; témoins : descente, puisard, puits, infiltration au sol, collecteur, boîte, réseau indiqué, boîte sans réseau, regard public ;
//   anomalies, conclusion et constat d'un croquis fait à la main ; 900 croquis au hasard, règle écrite à part (l'ouvrage ne mène qu'à un drain
//   d'infiltration et à des exutoires de la couleur de ses tuyaux). T14 : « Regard » garde la place d'office de « Regard EP » : « Regard EU »,
//   écrit à l'avant-projet quand un tuyau « Projet » remplace le drain, n'y touche rien (42 croquis). T15 (m265) : de même, sans drain, quand la
//   boîte au réseau indiqué qui suit le regard va, sans collecteur, à un regard public de l'autre réseau ; deux boîtes dont une seule y va :
//   l'eau garde son réseau, ni brun ni ligne « Plusieurs réseaux atteints ».
// g1 (garde) : sur 40 croquis du générateur dont chaque tronçon devient un drain de collecte (état des lieux et avant-projet), aucune
//   exception (analyse, anomalies, conclusion, contrôles, constat déduit), et ce qui ne change pas reste tel quel (fixe() : résultat des
//   sources ponctuelles, contrôles et anomalies posés sur un objet, sauf « pas de boîte de branchement », réseau et sens des pièces, réseau
//   des regards et des objets). Jusqu'à m123, g1 comparait tout le résultat, drains compris : depuis m123, un drain de collecte a son propre
//   résultat, ses contrôles et ses anomalies, et il compte au constat. Depuis m129 (Q6 b), une source ponctuelle dont l'eau disperse au bout
//   libre d'un drain de collecte (r.drains) prend « dispersion dans le sol », non présumée, là où le témoin (tronçons ordinaires) n'a aucun
//   exutoire dessiné (réseau présumé, ou aucun) : dispersees() le vérifie, et fixe() laisse de côté ces sources, leurs fosses (le témoin
//   peut en voir une sur un chemin que la dispersion ne prend plus) et le sens des pièces qu'elles atteignent (l'eau y va vers les bouts du
//   drain).
// g2 (garde, m122) : sur les mêmes croquis, un tronçon sur deux devient un drain d'infiltration sans réseau ; témoin : les mêmes tronçons sans
//   réseau ni drain. Aucune exception ; seules changent les sources qui atteignent un drain d'infiltration (il y en a). Chacune d'elles
//   atteint encore chaque exutoire dessiné qu'elle atteint dans le témoin, et devient « multiple » si elle en atteint un avant le drain ;
//   depuis m129 (Q7 a), si elle ne les atteint qu'au-delà du drain, elle disperse dans le sol et les compte au-delà (r.apres ; il y en
//   a). Une conclusion
//   devenue « conformes » ne perd aucune NC retenue du témoin, sauf celle d'une source au réseau seulement présumé (sans exutoire dessiné :
//   le drain prime, comme tout exutoire dessiné, sur le réseau présumé d'un bout libre ; le bout libre reste signalé).
// Échouent sur b7ad8a4 (p.drain inconnu) : d1 à d5, sauf les témoins ; g1 y passe.
// Échouent sur 92919f4 (m121) : d6 à d9, g2 (aucune source n'y atteint un drain d'infiltration), et, pour la couleur du drain d'infiltration
//   (gris), les trois cas d'infiltration de d2 et de d3 et le cas d'infiltration de d4 ; les témoins et g1 y passent. Avant la relecture de
//   m122 (drain sans liens entre ses sommets), échouaient les cas « multiple » de d8 (sauf le tuyau parti du sommet de la descente), le
//   puits relié à une 2e descente, la boîte sans réseau et les exutoires gardés de g2.
// Échouent sur 841fd30 (m122) : d10, d11, d12, d14, d15, et les deux premiers cas de d13 (aucun drain compté) ; le 3e cas de d13, d5 et g1
//   y passent. Avant la relecture de m123 (drain relié à ses seuls bouts, ou à son seul bout aval s'il est orienté), échouaient les cas de
//   d14, sauf le drain sans sens relié par un regard du milieu à une boîte EU (bouts libres) et le témoin ; d15 échoue si un drain passe
//   avant une descente pour la place de « pas de boîte » (ordre des seuls identifiants).
// Échouent sur 00f4ac5 (m128) : les quatre cas d'au-delà de d8 et la 2e descente reliée au puits (« multiple »), le drain d'infiltration
//   relié à une boîte EP de d11, l'invariant d'au-delà de g2 (aucune source au-delà), d16 et d17 sauf leurs témoins, la bifurcation sans
//   trop-plein et les deux destinations au-delà par deux trop-pleins (déjà « multiple ») ; posées sur les sommets 1 et 2, la seconde y est
//   cachée par la première (« multiple » sans elle) ; d1 à d7, d9, d10, d12 à d15, g1, les autres cas de d8 et de d11 et les témoins y
//   passent.
// Échouent sur a7635a4 (m141) : les cas de d18 (aucun an.eauxDrains, drain d'infiltration toujours vert), témoins compris, car ils
//   vérifient aussi que le drain est rouge ; seuls les libellés de d18 (S5 a) y passent, comme d1 à d17, g1 et g2.
// Échouent sur f537268 (m144) : les deux cas de trop-plein de d17 (le trop-plein n'y est pas lu : « conformes ») ; d13 y passe.
// Échouent sur 37d48ba (m164) : la légende de d18 (le tuyau du WC y reste vert : ligne « Canalisation EP (eaux pluviales) ») et les cas
//   de d19 (aucun an.eauxPieces : tuyaux verts), sauf ses témoins ; d1 à d17, g1, g2 et les autres cas de d18 y passent. Avant la
//   relecture de m165, échouaient la légende de (g), (h), (i) et (k) de d19.
// Échouent sur 9142f36 (m165) : les six cas de CL1 de d20, analyse et rendus (tuyaux verts, « EP Ø100 »), son cas (r), son cas (d) (pièce du WC
//   verte, pas de ligne EU) et son cas de CL2 (pas de ligne EP), soit 15 contrôles ; les témoins de d20, d1 à d19, g1 et g2 y passent.
// Échouent sur d5afe03 (m217) : les six contrôles de T1-T2 de d21 (analyse, rendus, légende), ses cas T1 (r) et T3 (a) et le témoin
//   « collecteur EU au-delà du drain » de d20 (« plusieurs réseaux ») et le contrôle de la notice du croquis (sa puce « Drains » n'a pas
//   l'exception du regard), soit 10 contrôles ; les témoins de d21, d1 à d19, g1 et g2 y passent. Sur la première version de m218, seul le
//   contrôle de la notice échoue.
//   Sans l'extension de majoriteRes à MIX (resMorceau seul), les mêmes 9 contrôles du code échouent : le tuyau du WC reste MIX pour resLigne.
// Échouent sur fa845db (m223) : T3 (a) de d21 et treize contrôles de d22 (analyse, rendus et légende de T1-T2, T1 (r), majorité, tuyau coupé,
//   les quatre de T3 (a)), soit 14 contrôles sur 223 ; les témoins de T3 (b) et tout le reste y passent. Sur la première version de m224,
//   échouent la boucle, le tuyau indiqué EU et l'épandage de T3 (a) (tuyau commun vert) et les valeurs altérées, soit 4. Sans la règle verte
//   de majoriteRes, 13 (l'épandage passe) ; sans celle de la légende, le seul contrôle de la majorité (pas de ligne brune pour la pièce
//   brune d'un tuyau vert).
// Échouent sur 17de7c6 (m228) : T1, T2, la légende entière, le générateur (58 plans sur 120) et les notices de d23, et la légende de d21 et de
//   d22, où m231 ajoute la ligne des raccords du drain (T1-T2, T1 (r), majorité et témoins de T3 (a)), soit 13 contrôles sur 230 ; les
//   témoins de d23 (T3, D4) et tout le reste y passent. Sur la première version de m231, seul le contrôle des notices échoue (dans
//   LISEZMOI.txt, la phrase suivait celle du tuyau commun et ne disait rien du trop-plein au sens indiqué).
// Échouent sur c6d9870 (m231) : d24, sauf les témoins de T1, soit 5 contrôles sur 236 ; tout le reste y passe.
// Échouent sur c1f3e96 (v1.7.8) : d25, sauf ses témoins de T1, et la légende de d20 (CL2) et de d24 (T2), où m239 ajoute la ligne « Réseau
//   non déterminé » d'un regard sans tuyau, soit 7 contrôles sur 242 ; tout le reste y passe.
// Échouent sur 3cb8f41 (m261) : d26, sauf ses témoins de T9 et T14 (la place d'avant), et la légende de d21 et de d22 (T1-T2 d'un réseau EU,
//   T1 (r)), de d23 (T1 à T3) et de d24 (témoins de T1), où l'ouvrage brun a pris la couleur de son tuyau, soit 16 contrôles sur 252 ; tout le
//   reste y passe.
// Échoue sur 407b301 (v1.7.10) : T15 de d26, soit 1 contrôle sur 253.
'use strict';
const {charger, doc, copie, reordonne, rendus, rapport} = require('./charger.js');
const G = require('./generateur.js');
const ch = charger({pdf: true}), {V} = ch, R = rapport('drain'), {canevas, pdf, dxf, dessiner} = rendus(ch);
const sur = f => { try { return f(); } catch (e){ return 'exception : ' + e.message; } };
const EP = V.RES.EP.rgb.join(','), INC = V.RES.INC.rgb.join(','), css = c => 'rgb(' + c + ')';
const CLES = ['res', 'st', 'diam', 'mat', 'pose', 'long', 'sens', 'obs'];
const DROIT = [[0, 0], [10, 0]], EN_L = [[0, 0], [6, 0], [6, 6]], pts = v => v.map(q => ({x: q[0], y: q[1]}));

/* croquis d'un seul tracé libre T : sommets v, réseau, statut, propriétés en plus (p.drain) ; o : champs du croquis (rot, echelle, u, origine) */
const unTrace = (v, res, st, props, o) => Object.assign(doc({l: [['T', 'tr', res, st, v, 0, props]]}), o || {});
/* drain de collecte EP de 10 m, de statut st, coupé par un regard R à 5,25 m (sommet du milieu) : deux pièces, de 5,25 et 4,75 m */
const avecRegard = (st, o) => Object.assign(doc({o: [['R', 'regard', 5.25, 0, {res: 'EP'}]], l: [['T', 'tr', 'EP', st, [[0, 0], 'R', [10, 0]], 0, {drain: 'collecte'}]]}), o || {});
/* dents de longueur long seulement (t1 = long) : les côtés du carré du regard, plus courts, ne sont pas des dents */
const deLong = (D, long, tol) => D.filter(q => Math.abs(q.t1 - long) < tol);
/* écran en état des lieux : vue de 800 × 600 px centrée sur c, à s px par mètre, tournée comme le plan ; traits ramenés en mètres du croquis */
function ecran(d, s, c){
  const an = V.analyser(copie(d), 'edl'), vue = new V.Vue(800, 600); vue.s = s; vue.cx = c[0]; vue.cy = c[1]; vue.rot = d.rot || 0;
  const cv = canevas(); V.dessinerCroquis(cv.ctx, d, an, vue, 1, {});
  return cv.traits.map(t => ({a: vue.monde(t.a.x, t.a.y), b: vue.monde(t.b.x, t.b.y), coul: t.coul}));
}
/* segments des formes du plan PDF (en mm) */
const segments = F => [].concat(...F.map(f => f.pts.slice(1).map((q, i) => ({a: f.pts[i], b: q, coul: f.coul}))
  .concat(f.ferme && f.pts.length > 2 ? [{a: f.pts[f.pts.length - 1], b: f.pts[0], coul: f.coul}] : [])));
/* place d'un point q le long du tracé P : distance d, abscisse s depuis le départ, écart t compté positif à droite en suivant les sommets
   (basY : y vers le bas, papier ; sinon y vers le haut, croquis et DXF) */
function place(P, q, basY){
  let best = null, s0 = 0;
  for (let i = 1; i < P.length; i++){
    const a = P[i - 1], b = P[i], L = Math.hypot(b.x - a.x, b.y - a.y); if (!L) continue;
    const ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, k = Math.max(0, Math.min(L, (q.x - a.x) * ux + (q.y - a.y) * uy));
    const x = a.x + ux * k, y = a.y + uy * k, d = Math.hypot(q.x - x, q.y - y), nx = basY ? -uy : uy, ny = basY ? ux : -ux;
    if (!best || d < best.d - 1e-9) best = {d, s: s0 + k, t: (q.x - x) * nx + (q.y - y) * ny};
    s0 += L;
  }
  return best;
}
/* traits proches du tracé P (à moins de 2 × long) : ceux du trait (les deux bouts sur lui), les dents (les deux bouts à la même abscisse,
   l'un au moins hors du trait : {s, t0 ≤ t1, coul}, par abscisse croissante) et les autres (hachures) */
function peigne(traits, P, basY, tol, long){
  const r = {trait: [], dents: [], autres: []};
  traits.forEach(tr => {
    const A = place(P, tr.a, basY), B = place(P, tr.b, basY); if (!A || !B || Math.max(A.d, B.d) > 2 * long) return;
    if (A.d < tol && B.d < tol) r.trait.push(tr);
    else if (Math.abs(A.s - B.s) < tol) r.dents.push({s: (A.s + B.s) / 2, t0: Math.min(A.t, B.t), t1: Math.max(A.t, B.t), coul: tr.coul});
    else r.autres.push(tr);
  });
  r.dents.sort((x, y) => x.s - y.s);
  return r;
}
/* n dents régulières : abscisses pas × (k + 1/2), de 0 à long (à droite) ou de -long à long (des deux côtés), de la couleur coul */
const regulier = (D, n, pas, long, deux, coul, tol) => D.length === n && D.every((q, k) => Math.abs(q.s - pas * (k + .5)) < tol
  && Math.abs(q.t1 - long) < tol && Math.abs(q.t0 - (deux ? -long : 0)) < tol && q.coul === coul);
const f3 = v => +v.toFixed(3), fr = v => String(f3(v)).replace('.', ',');
const txtDents = D => D.length + ' dents' + (D.length ? ' (abscisses ' + D.slice(0, 3).map(q => f3(q.s)).join(', ') + (D.length > 3 ? '…' : '')
  + ' ; écarts ' + f3(D[0].t0) + ' à ' + f3(D[0].t1) + ' ; couleur ' + D[0].coul + ')' : '');

function defauts(){
  const cles = o => JSON.stringify(Object.keys(o));
  const ok = ['collecte', 'infiltration'].map(v => { const p = sur(() => V.defautsLn('tr', {drain: v})); return typeof p === 'object' && cles(p) === JSON.stringify(CLES.concat('drain')) && p.drain === v; });
  R.ok(ok[0] && ok[1], 'd1 defautsLn(\'tr\', {drain}) garde \'collecte\' et \'infiltration\', après les autres clés (obtenu '
    + ['collecte', 'infiltration'].map(v => JSON.stringify(sur(() => V.defautsLn('tr', {drain: v})))).join(' ; ') + ')');
  const autres = ['oui', 'Collecte', 'drain', true, 1, '', null, undefined], mauvais = autres.filter(v => { const p = V.defautsLn('tr', {drain: v, res: 'EP'}); return cles(p) !== JSON.stringify(CLES) || p.res !== 'EP'; });
  R.ok(!mauvais.length && cles(V.defautsLn('tr')) === JSON.stringify(CLES) && cles(V.defautsLn('tr', {res: 'EU', st: 'projet'})) === JSON.stringify(CLES),
    'd1 témoin : toute autre valeur de drain est écartée ; un tronçon sans drain garde exactement ses clés ' + CLES.join(', ') + (mauvais.length ? ' (gardées : ' + mauvais.map(String).join(', ') + ')' : ''));
  const t = ['col', 'lim', 'esc'].filter(x => 'drain' in V.defautsLn(x, {drain: 'collecte'}));
  R.ok(!t.length, 'd1 collecteur, trait et escalier ne prennent jamais de drain' + (t.length ? ' (pris : ' + t.join(', ') + ')' : ''));
  const de = x => typeof V.drainDe === 'function' ? sur(() => V.drainDe(x)) : 'VCroquis.drainDe absente';
  const L = (t, drain) => ({id: 'x', k: 'ln', t, v: [], p: {drain}}), vus = [de(L('tr', 'collecte')), de(L('tr', 'infiltration')), de(L('tr', 'oui')), de(L('tr')),
    de(L('col', 'collecte')), de(L('lim', 'infiltration')), de({id: 'y', k: 'pt', t: 'drain', x: 0, y: 0, p: {drain: 'collecte'}})];
  R.ok(JSON.stringify(vus) === JSON.stringify(['collecte', 'infiltration', '', '', '', '', '']),
    'd1 VCroquis.drainDe : \'collecte\', \'infiltration\', puis \'\' pour une autre valeur, sans drain, pour un collecteur, un trait et un objet (obtenu ' + JSON.stringify(vus) + ')');
}

function ecranPeigne(){
  [['collecte, tracé droit', DROIT, 'EP', 'collecte', {}, [5, 0], 10, css(EP)],
    ['infiltration, tracé droit', DROIT, '', 'infiltration', {}, [5, 0], 10, css(EP)],
    ['collecte, tracé en L', EN_L, 'EP', 'collecte', {}, [3, 3], 12, css(EP)],
    ['infiltration, tracé en L', EN_L, '', 'infiltration', {}, [3, 3], 12, css(EP)],
    ['collecte, plan tourné', EN_L, 'EP', 'collecte', {rot: .5}, [3, 3], 12, css(EP)],
    ['infiltration, plan tourné', EN_L, '', 'infiltration', {rot: .5}, [3, 3], 12, css(EP)]].forEach(([nom, v, res, drain, o, c, n, coul]) => {
    const r = peigne(ecran(unTrace(v, res, '', {drain}, o), 40, c), pts(v), false, 1e-6, .4), deux = drain === 'infiltration';
    R.ok(regulier(r.dents, n, 1, .4, deux, coul, 1e-6) && r.trait.length > 0 && r.trait.every(t => t.coul === coul) && !r.autres.length,
      'd2 écran, ' + nom + ' : ' + n + ' dents de 0,4 m tous les mètres, ' + (deux ? 'des deux côtés' : 'à droite') + ', de la couleur du trait ' + coul + ' (obtenu ' + txtDents(r.dents) + ')');
  });
  const s = peigne(ecran(unTrace(DROIT, 'EP', 'supprimer', {drain: 'collecte'}), 40, [5, 0]), pts(DROIT), false, 1e-6, .4);
  R.ok(regulier(s.dents, 10, 1, .4, false, css(EP), 1e-6) && s.autres.length >= 10 && s.autres.every(t => t.coul === css(EP)),
    'd2 écran, drain « à supprimer » : 10 dents et les hachures, de la couleur du trait (obtenu ' + txtDents(s.dents) + ', ' + s.autres.length + ' hachures)');
  const rg = peigne(ecran(avecRegard(''), 40, [5, 0]), pts(DROIT), false, 1e-6, .4), Drg = deLong(rg.dents, .4, 1e-6);
  R.ok(regulier(Drg, 10, 1, .4, false, css(EP), 1e-6) && rg.trait.length === 2,
    'd2 écran, drain coupé par un regard (pièces de 5,25 et 4,75 m) : le pas continue d\'une pièce à l\'autre, 10 dents à 0,5 m, 1,5 m… 9,5 m (obtenu '
    + rg.trait.length + ' pièces, ' + txtDents(Drg) + (Drg.length > 5 ? ', 6e à ' + f3(Drg[5].s) + ' m' : '') + ')');
  const t = peigne(ecran(unTrace(DROIT, 'EP', '', {}), 40, [5, 0]), pts(DROIT), false, 1e-6, .4);
  R.ok(!t.dents.length && !t.autres.length && t.trait.length > 0, 'd2 témoin : le même tracé sans p.drain, aucune dent (obtenu ' + txtDents(t.dents) + ')');
}

/* plan PDF d'un tracé droit de Lm mètres (10 par défaut) : le trait (forme de 2 sommets longue de Lm à l'échelle) qui porte le plus de dents */
async function surPapier(d, mode, Lm){
  Lm = Lm || 10;
  const r = await pdf(d, {mode}), m = d.echelle / 1000, S = segments(r.formes), long = Math.max(.4 / m, .8);
  const cand = r.formes.filter(f => f.pts.length === 2 && Math.abs(Math.hypot(f.pts[1].x - f.pts[0].x, f.pts[1].y - f.pts[0].y) - Lm / m) < 1e-6);
  let best = null;
  cand.forEach(f => { const pk = peigne(S.filter(q => q.coul === f.coul), f.pts, true, 1e-6, long); if (!best || pk.dents.length > best.dents.length) best = Object.assign(pk, {coul: f.coul}); });
  return {r, pk: best, m};
}
async function papierPeigne(){
  for (const [nom, res, st, drain, ech, mode, coul] of [['collecte au 1/200', 'EP', '', 'collecte', 200, 'edl', EP], ['infiltration au 1/200', '', '', 'infiltration', 200, 'edl', EP],
    ['collecte au 1/500', 'EP', '', 'collecte', 500, 'edl', EP], ['infiltration au 1/500', '', '', 'infiltration', 500, 'edl', EP]]){
    const {r, pk, m} = await surPapier(unTrace(DROIT, res, st, {drain}, {echelle: ech}), mode), deux = drain === 'infiltration';
    R.ok(!r.err.length && !!pk && pk.coul === coul && regulier(pk.dents, 10, 1 / m, .4 / m, deux, coul, 1e-6) && !pk.autres.length,
      'd3 plan PDF, ' + nom + ' : 10 dents de ' + fr(.4 / m) + ' mm tous les ' + fr(1 / m) + ' mm, ' + (deux ? 'des deux côtés' : 'à droite') + ', de la couleur du trait '
      + coul + ' (obtenu ' + (pk ? txtDents(pk.dents) : 'pas de trait') + ')' + (r.err.length ? ' ' + r.err.join(' | ') : ''));
  }
  /* au 1/2000, 1 m ne fait que 0,5 mm : le peigne garde au moins 0,8 mm tous les 2 mm sur le papier ; tracé de 100 m (50 mm) : 25 dents */
  for (const [nom, res, drain, coul] of [['collecte au 1/2000', 'EP', 'collecte', EP], ['infiltration au 1/2000', '', 'infiltration', EP]]){
    const {r, pk} = await surPapier(unTrace([[0, 0], [100, 0]], res, '', {drain}, {echelle: 2000}), 'edl', 100), deux = drain === 'infiltration';
    R.ok(!r.err.length && !!pk && pk.coul === coul && regulier(pk.dents, 25, 2, .8, deux, coul, 1e-6) && !pk.autres.length,
      'd3 plan PDF, ' + nom + ', tracé de 100 m : 25 dents de 0,8 mm tous les 2 mm, ' + (deux ? 'des deux côtés' : 'à droite') + ', qui sortent du trait de 0,45 mm (obtenu '
      + (pk ? txtDents(pk.dents) : 'pas de trait') + ')' + (r.err.length ? ' ' + r.err.join(' | ') : ''));
  }
  /* drain coupé par un regard, au 1/200 : ses deux pièces (traits horizontaux de 2 sommets, à la hauteur du plus long, ce qui écarte
     l'échantillon « Canalisation EP » de la légende) mises bout à bout */
  const rp = await pdf(avecRegard('', {echelle: 200}), {mode: 'edl'}), lg = f => Math.abs(f.pts[1].x - f.pts[0].x);
  const Hx = rp.formes.filter(f => f.coul === EP && f.pts.length === 2 && Math.abs(f.pts[1].y - f.pts[0].y) < 1e-9 && lg(f) > 5).sort((a, b) => lg(b) - lg(a));
  const H = Hx.filter(f => Math.abs(f.pts[0].y - Hx[0].pts[0].y) < 1e-9);
  const xs = [].concat(...H.map(f => f.pts.map(q => q.x))), Pr = H.length ? [{x: Math.min(...xs), y: H[0].pts[0].y}, {x: Math.max(...xs), y: H[0].pts[0].y}] : [];
  const Drp = H.length ? deLong(peigne(segments(rp.formes).filter(q => q.coul === EP), Pr, true, 1e-6, 2).dents, 2, 1e-6) : [];
  R.ok(!rp.err.length && H.length === 2 && Math.abs(Pr[1].x - Pr[0].x - 50) < 1e-6 && regulier(Drp, 10, 5, 2, false, EP, 1e-6),
    'd3 plan PDF, drain coupé par un regard au 1/200 : le pas continue d\'une pièce à l\'autre, 10 dents tous les 5 mm (obtenu ' + H.length + ' pièces, '
    + txtDents(Drp) + (Drp.length > 5 ? ', 6e à ' + f3(Drp[5].s) + ' mm' : '') + ')' + (rp.err.length ? ' ' + rp.err.join(' | ') : ''));
  /* m186 (souhait 5 de la v1.7.0) : le plan d'avant-projet ne dessine plus un drain « à supprimer » (avant : dents et hachures) ; le même
     drain au plan de l'état des lieux garde son peigne, sans hachures */
  const s = await surPapier(unTrace(DROIT, 'EP', 'supprimer', {drain: 'collecte'}, {echelle: 200}), 'avp');
  R.ok(!s.r.err.length && !s.pk,
    'd3 plan d\'avant-projet, drain « à supprimer » : absent, ni trait, ni dents, ni hachures (obtenu ' + (s.pk ? txtDents(s.pk.dents) + ', ' + s.pk.autres.length + ' hachures' : 'pas de trait') + ')'
    + (s.r.err.length ? ' ' + s.r.err.join(' | ') : ''));
  const se = await surPapier(unTrace(DROIT, 'EP', 'supprimer', {drain: 'collecte'}, {echelle: 200}), 'edl');
  R.ok(!se.r.err.length && !!se.pk && regulier(se.pk.dents, 10, 5, 2, false, se.pk.coul, 1e-6) && !se.pk.autres.length,
    'd3 plan de l\'état des lieux, drain « à supprimer » : 10 dents tous les 5 mm, sans hachures (obtenu ' + (se.pk ? txtDents(se.pk.dents) + ', ' + se.pk.autres.length + ' hachures' : 'pas de trait') + ')'
    + (se.r.err.length ? ' ' + se.r.err.join(' | ') : ''));
  const t = await surPapier(unTrace(DROIT, 'EP', '', {}, {echelle: 200}), 'edl');
  R.ok(!t.r.err.length && !!t.pk && !t.pk.dents.length && !t.pk.autres.length, 'd3 témoin : sans p.drain, aucune dent (obtenu ' + (t.pk ? txtDents(t.pk.dents) : 'pas de trait') + ')');
}

function dxfDrains(){
  const ents = (r, type, cal) => r.ents.filter(q => q.type === type && q.cal === cal);
  const dentsDxf = (r, cal, P, long) => peigne(ents(r, 'LINE', cal).map(q => ({a: q.a, b: q.b, coul: q.c['62']})), P, false, 1e-3, long).dents;
  const vu = r => Object.keys(r.calques).filter(n => /DRAINS|PROJET|SUPPRIMER|VEDE-EP|PRECISER/.test(n)).map(n => n + ':' + r.calques[n]).join(' ')
    + ' ; ' + r.ents.filter(q => q.type === 'POLYLINE' || q.type === 'LINE').map(q => q.type + '@' + q.cal + (q.c['62'] ? '/' + q.c['62'] : '')).filter((x, i, a) => a.indexOf(x) === i).join(' ');
  /* drain d'infiltration : réseau EP, donc couleur 3 (D9, m122), bien que la fiche lui retire son réseau */
  for (const [nom, res, drain, aci, deux] of [['de collecte', 'EP', 'collecte', '3', false], ['d\'infiltration', '', 'infiltration', '3', true]]){
    const r = dxf(unTrace(DROIT, res, '', {drain})), P = ents(r, 'POLYLINE', 'VEDE-DRAINS'), D = dentsDxf(r, 'VEDE-DRAINS', pts(DROIT), .4);
    R.ok(r.calques['VEDE-DRAINS'] === 3 && P.length === 1 && P[0].c['62'] === aci && P[0].sommets.length === 2 && ents(r, 'LINE', 'VEDE-DRAINS').length === 10
      && regulier(D, 10, 1, .4, deux, aci, 1e-3) && !r.ents.some(q => q.type === 'LINE' && q.cal !== 'VEDE-DRAINS'),
      'd4 DXF, drain ' + nom + ' : calque VEDE-DRAINS (3), polyligne dessus en couleur ' + aci + ', 10 LINE de 0,4 m tous les mètres, ' + (deux ? 'des deux côtés' : 'à droite')
      + ' (obtenu ' + vu(r) + ' ; ' + txtDents(D) + ')');
  }
  const pj = dxf(unTrace(DROIT, 'EP', 'projet', {drain: 'collecte'})), Dp = dentsDxf(pj, 'VEDE-PROJET', pts(DROIT), .4);
  R.ok(!('VEDE-DRAINS' in pj.calques) && ents(pj, 'POLYLINE', 'VEDE-PROJET').length === 1 && ents(pj, 'LINE', 'VEDE-PROJET').length === 10 && Dp.length === 10
    && Dp.every(q => q.coul === undefined) && !pj.ents.some(q => q.type === 'LINE' && q.cal !== 'VEDE-PROJET'),
    'd4 DXF, drain « projet » : polyligne et 10 dents sur VEDE-PROJET, couleur du calque, sans VEDE-DRAINS (obtenu ' + vu(pj) + ' ; ' + txtDents(Dp) + ')');
  const Lp = ents(pj, 'LINE', 'VEDE-PROJET'), Pj = ents(pj, 'POLYLINE', 'VEDE-PROJET'), lts = Lp.map(q => q.c['6'] || 'BYLAYER').filter((x, i, a) => a.indexOf(x) === i);
  R.ok(Lp.length === 10 && Lp.every(q => q.c['6'] === 'CONTINUOUS') && Pj.length === 1 && Pj[0].c['6'] === 'VEDE_PROJET',
    'd4 DXF, drain « projet » : dents en trait continu (6 = CONTINUOUS), car le calque est en tirets ; polyligne en VEDE_PROJET (obtenu dents en '
    + (lts.join(', ') || 'rien') + ', polyligne en ' + (Pj.length ? Pj[0].c['6'] || 'BYLAYER' : 'rien') + ')');
  const rx = dxf(avecRegard('')), Drx = dentsDxf(rx, 'VEDE-DRAINS', pts(DROIT), .4), rxp = dxf(avecRegard('projet')), Drxp = dentsDxf(rxp, 'VEDE-PROJET', pts(DROIT), .4);
  R.ok(ents(rx, 'POLYLINE', 'VEDE-DRAINS').length === 2 && regulier(Drx, 10, 1, .4, false, '3', 1e-3) && Drxp.length === 10 && Drxp.every((q, k) => Math.abs(q.s - Drx[k].s) < 1e-3),
    'd4 DXF, drain coupé par un regard : deux polylignes, le pas continue (10 dents à 0,5 m, 1,5 m… 9,5 m), aux mêmes places que celles du même drain en projet (obtenu '
    + ents(rx, 'POLYLINE', 'VEDE-DRAINS').length + ' polylignes, ' + txtDents(Drx) + (Drx.length > 5 ? ', 6e à ' + f3(Drx[5].s) + ' m' : '') + ' ; projet : ' + txtDents(Drxp) + ')');
  const sp = dxf(unTrace(DROIT, 'EP', 'supprimer', {drain: 'collecte'})), Ds = dentsDxf(sp, 'VEDE-A-SUPPRIMER', pts(DROIT), .4), Ps = ents(sp, 'POLYLINE', 'VEDE-A-SUPPRIMER');
  R.ok(!('VEDE-DRAINS' in sp.calques) && Ps.length === 1 && Ps[0].c['62'] === '3' && regulier(Ds, 10, 1, .4, false, '3', 1e-3) && !sp.ents.some(q => q.type === 'LINE' && q.cal !== 'VEDE-A-SUPPRIMER'),
    'd4 DXF, drain « à supprimer » : polyligne et 10 dents sur VEDE-A-SUPPRIMER, en couleur 3, sans VEDE-DRAINS (obtenu ' + vu(sp) + ' ; ' + txtDents(Ds) + ')');
  const O = {x: 1000, y: 2000}, mm = dxf(unTrace(DROIT, 'EP', '', {drain: 'collecte'}, {u: .001, origine: O}));
  const Dm = dentsDxf(mm, 'VEDE-DRAINS', [{x: O.x, y: O.y}, {x: O.x + 10000, y: O.y}], 400);
  R.ok(regulier(Dm, 10, 1000, 400, false, '3', 1e-3), 'd4 DXF, fond en millimètres (u = 0,001) avec une origine : 10 dents de 400 unités tous les 1 000, à droite (obtenu ' + txtDents(Dm) + ')');
  const t = dxf(unTrace(DROIT, 'EP', '', {})), t2 = dxf(unTrace(DROIT, 'EP', '', {drain: 'oui'}));
  R.ok(!('VEDE-DRAINS' in t.calques) && ents(t, 'POLYLINE', 'VEDE-EP').length === 1 && ents(t, 'POLYLINE', 'VEDE-EP')[0].c['62'] === undefined && !t.ents.some(q => q.type === 'LINE'),
    'd4 témoin : sans p.drain, polyligne sur VEDE-EP (couleur du calque), sans LINE ni VEDE-DRAINS (obtenu ' + vu(t) + ')');
  R.ok(t2.texte === t.texte, 'd4 témoin : un p.drain d\'une autre valeur (\'oui\') ne change pas le texte du DXF');
}

/* échantillon de la légende : formes à gauche du texte t, sur sa ligne (le texte est écrit 1 mm sous le milieu de la ligne, l'échantillon va de
   13 à 5 mm à sa gauche) */
function echantillon(r, t){
  const lab = r.pos.find(q => q.t === t); if (!lab) return null;
  const F = r.formes.filter(f => f.pts.every(p => p.x > lab.x - 12 && p.x < lab.x - 1 && Math.abs(p.y - (lab.y - 1)) < 1.6));
  return peigne(segments(F), [{x: lab.x - 10, y: lab.y - 1}, {x: lab.x - 2, y: lab.y - 1}], true, 1e-6, 1.2);
}
async function legendeDrains(){
  const d = doc({l: [['A', 'tr', 'EP', '', [[0, 0], [10, 0]], 0, {drain: 'collecte'}], ['B', 'tr', 'EP', '', [[0, 3], [10, 3]], 0, {drain: 'collecte'}],
    ['C', 'tr', '', '', [[0, 6], [10, 6]], 0, {drain: 'infiltration'}], ['D', 'tr', '', '', [[0, 9], [10, 9]], 0, {drain: 'infiltration'}], ['E', 'tr', 'EP', '', [[0, 12], [10, 12]]]]});
  /* la légende est sur la page 1 : la page 2 (dès son titre, avant « Anomalies et préconisations ») nomme chaque drain de collecte (m123) */
  const r = await pdf(d, {mode: 'edl'}), f2 = r.txt.indexOf('Anomalies et préconisations'), p1 = f2 > 0 ? r.txt.slice(0, f2 - 1) : r.txt;
  const n = t => p1.filter(x => x === t).length, i = t => p1.indexOf(t), CEP = 'Canalisation EP (eaux pluviales)';
  R.ok(!r.err.length && n('Drain') === 1 && n('Drain d\'infiltration') === 1 && n(CEP) === 1 && i(CEP) < i('Drain') && i('Drain') < i('Drain d\'infiltration'),
    'd5 légende de la page 1 : « Drain » et « Drain d\'infiltration » une fois chacune, après « ' + CEP + ' » (obtenu ' + n('Drain') + ', ' + n('Drain d\'infiltration') + ', ' + n(CEP)
    + ' ; rangs ' + [i(CEP), i('Drain'), i('Drain d\'infiltration')].join(', ') + ')' + (r.err.length ? ' ' + r.err.join(' | ') : ''));
  for (const [t, deux] of [['Drain', false], ['Drain d\'infiltration', true]]){
    const e = echantillon(r, t);
    R.ok(!!e && e.trait.length === 1 && e.trait[0].coul === INC && regulier(e.dents, 3, 2.5, 1.2, deux, INC, 1e-6) && !e.autres.length,
      'd5 échantillon de « ' + t + ' » : trait gris de 8 mm et 3 dents de 1,2 mm, ' + (deux ? 'des deux côtés' : 'd\'un côté') + ' (obtenu '
      + (e ? e.trait.length + ' trait(s), ' + txtDents(e.dents) + ', ' + e.autres.length + ' autre(s)' : 'pas de ligne') + ')');
  }
  const t = await pdf(doc({l: [['E', 'tr', 'EP', '', [[0, 0], [10, 0]]], ['F', 'tr', '', '', [[0, 3], [10, 3]]]]}), {mode: 'edl'});
  R.ok(!t.err.length && t.txt.indexOf('Drain') < 0 && t.txt.indexOf('Drain d\'infiltration') < 0 && t.txt.indexOf(CEP) >= 0,
    'd5 témoin : sans drain, ni « Drain » ni « Drain d\'infiltration » à la légende');
}

/* m122 : drain d'infiltration, exutoire linéaire. Source s à 8 m du drain T (10 m, bouts libres), tronçon L jusqu'au raccord J posé au
   milieu de T ; props : propriétés de T ({drain: 'infiltration'} par défaut ; {} pour le témoin) */
const INFIL = {drain: 'infiltration'}, FAM = /^(eu-|ep-|fosse|dep-nv|tampon|boite-col|sansboite)/;
const versDrain = (src, props) => doc({o: [['s', src, 0, 8], ['J', 'jonction', 0, 0]],
  l: [['L', 'tr', '', '', ['s', 'J']], ['T', 'tr', '', '', [[-5, 0], 'J', [5, 0]], 0, props || INFIL]]});
/* comme vm/regles.js : état et rejet de chaque source, anomalies des règles [clé, nc, texte, statut], conclusion proposée, clés des contrôles */
function juge(d){
  const an = V.analyser(copie(d), 'edl'), L = V.anomaliesDoc(copie(d), an);
  return {an, L, c: V.conclusion(L, an), ctl: an.controles.map(x => x.cle), manque: an.controles.filter(x => x.niveau === 'manque').map(x => x.txt),
    et: Object.keys(an.resObj).map(id => id + '=' + an.resObj[id].etat + (an.resObj[id].res ? ':' + an.resObj[id].res : '')).join(' '),
    a: L.filter(a => FAM.test(a.cle)).map(a => [a.cle, !!a.nc, a.obs, a.st])};
}
/* anomalies attendues [clé, nc, texte], retenues, et aucune autre */
const memesA = (vus, att) => vus.length === att.length && att.every(([cle, nc, obs]) => vus.some(v => v[0] === cle && v[1] === nc && v[2] === obs && v[3] === 'retenue'));
const txtJuge = k => k.et + ' | ' + k.c + ' | ' + (k.a.map(a => a[0] + (a[1] ? ' NC' : ' réserve') + ' « ' + a[2] + ' »').join(', ') || 'aucune anomalie')
  + ' | contrôles : ' + (k.ctl.join(', ') || 'aucun');

function reglesDrain(){
  /* d6 : la descente est conforme ; ni exutoire à dessiner, ni extrémités libres à relier sur le drain */
  const d6 = versDrain('descente'), k6 = juge(d6), es = sur(() => V.etatSource(copie(d6), k6.an, k6.L, 'edl', 's'));
  R.ok(k6.et === 's=ok:DISP' && k6.an.resObj.s.presume === false && !k6.a.length && k6.c === 'conformes' && k6.ctl.indexOf('libre:T') < 0 && !k6.manque.length,
    'd6 descente → tronçon → drain d\'infiltration à bouts libres : s=ok:DISP, non présumé, aucune anomalie, « conformes », ni « extrémités libres » sur le drain, '
    + 'rien à compléter (obtenu ' + txtJuge(k6) + (k6.manque.length ? ' ; à compléter : ' + k6.manque.join(' ; ') : '') + ')');
  R.ok(!!es && es.cls === 'ok' && es.txt === 'Rejet : dispersion dans le sol', 'd6 fiche de la descente : « Rejet : dispersion dans le sol » (obtenu ' + JSON.stringify(es) + ')');
  const t6 = juge(versDrain('descente', {}));
  R.ok(t6.et === 's=sansexu' && t6.c === 'incomplet' && t6.ctl.indexOf('libre:T') >= 0,
    'd6 témoin : sans p.drain, le même tracé reste sans exutoire (« incomplet », extrémités libres signalées) (obtenu ' + txtJuge(t6) + ')');
  /* d7 : un WC à la place de la descente */
  const k7 = juge(versDrain('wc'));
  R.ok(k7.et === 's=ok:DISP' && memesA(k7.a, [['eu-sol:s', true, 'WC : rejet au sol (infiltration)']]) && k7.c === 'non_conformes',
    'd7 un WC à la place de la descente : s=ok:DISP, « WC : rejet au sol (infiltration) » non conforme, « non_conformes » (obtenu ' + txtJuge(k7) + ')');
  /* d8 : descente posée sur le 1er sommet du drain, sans tronçon ; deux sources sur deux sommets ; regard au tampon béton sur un sommet (il
     suit l'exutoire, en EP : réserve), relié à une descente par un tronçon, puis seul */
  const k8a = juge(doc({o: [['s', 'descente', 0, 0]], l: [['T', 'tr', '', '', ['s', [10, 0]], 0, INFIL]]}));
  R.ok(k8a.et === 's=ok:DISP' && !k8a.a.length && k8a.c === 'conformes' && !k8a.manque.length,
    'd8 descente posée sur le 1er sommet du drain, sans tronçon : s=ok:DISP, « conformes » (obtenu ' + txtJuge(k8a) + ')');
  const k8b = juge(doc({o: [['s1', 'descente', 0, 0], ['s2', 'grille', 10, 0]], l: [['T', 'tr', '', '', ['s1', [5, 0], 's2'], 0, INFIL]]}));
  R.ok(k8b.et === 's1=ok:DISP s2=ok:DISP' && !k8b.a.length && k8b.c === 'conformes' && !k8b.manque.length,
    'd8 deux sources sur deux sommets du drain (descente au départ, grille au bout) : chacune ok:DISP, « conformes » (obtenu ' + txtJuge(k8b) + ')');
  const k8c = juge(doc({o: [['s', 'descente', 0, 8], ['R', 'regard', 0, 0, {tampon: 'beton'}]], l: [['L', 'tr', '', '', ['s', 'R']], ['T', 'tr', '', '', ['R', [10, 0]], 0, INFIL]]}));
  R.ok(k8c.et === 's=ok:DISP' && memesA(k8c.a, [['tampon:R', false, 'Regard EP : tampon béton']]) && k8c.c === 'reserves',
    'd8 descente → tronçon → regard au tampon béton sur le 1er sommet du drain : s=ok:DISP, « Regard EP : tampon béton » en réserve (obtenu ' + txtJuge(k8c) + ')');
  const k8d = juge(doc({o: [['R', 'regard', 5, 0, {tampon: 'beton'}]], l: [['T', 'tr', '', '', [[0, 0], 'R', [10, 0]], 0, INFIL]]}));
  R.ok(k8d.et === '' && memesA(k8d.a, [['tampon:R', false, 'Regard EP : tampon béton']]) && k8d.c === 'reserves',
    'd8 regard au tampon béton seul, sur le sommet du milieu du drain : « Regard EP : tampon béton » en réserve (obtenu ' + txtJuge(k8d) + ')');
}

/* d8, suite : ce que le drain tient, et ce qu'atteint un tuyau parti d'un de ses sommets, reste vu de toute source qui l'atteint, par
   n'importe quel sommet. Deux exutoires : « multiple » (réseaux triés), contrôle « relié à plusieurs réseaux », « incomplet » */
const multiple = (k, id, nets) => !!k.an.resObj[id] && k.an.resObj[id].etat === 'multiple' && k.an.resObj[id].nets.slice().sort().join(',') === nets
  && k.ctl.indexOf('multi:' + id) >= 0;
function avalDrain(){
  const J = (id, x) => [id, 'jonction', x, 0], apresDe = (k, id) => ((k.an.resObj[id] || {}).apres || []).map(x => x.res).join(',');
  /* m129 (Q7 a) : ce que le drain atteint au-delà de lui (tuyau parti d'un de ses sommets, ouvrage qu'il tient) compte avec son jugement ;
     la source disperse dans le sol (jusqu'à m128 : « multiple ») */
  [['boîte EU au bout d\'un tuyau parti du dernier sommet, descente arrivée au 1er sommet par un tronçon', 'EU', [['ep-eu:s', true, 'Descente EP : rejet au réseau EU']], 'non_conformes', 'non',
    doc({o: [['s', 'descente', 0, 8], J('J', 0), J('J2', 10), ['B', 'boite', 20, 0, {res: 'EU'}]],
      l: [['L', 'tr', '', '', ['s', 'J']], ['T', 'tr', '', '', ['J', [5, 0], 'J2'], 0, INFIL], ['L3', 'tr', '', '', ['J2', 'B']]]})],
  ['boîte EU sur le dernier sommet, descente arrivée au sommet du milieu', 'EU', [['ep-eu:s', true, 'Descente EP : rejet au réseau EU']], 'non_conformes', 'non',
    doc({o: [['s', 'descente', 0, 8], J('J', 0), ['B', 'boite', 10, 0, {res: 'EU'}]], l: [['L', 'tr', '', '', ['s', 'J']], ['T', 'tr', '', '', [[-5, 0], 'J', 'B'], 0, INFIL]]})],
  ['puits sur le dernier sommet, descente posée sur le 1er', 'PUITS', [['ep-puits:s', true, 'Descente EP : rejet dans un puits']], 'non_conformes', '',
    doc({o: [['s', 'descente', 0, 0], ['P', 'puits', 10, 0]], l: [['T', 'tr', '', '', ['s', [5, 0], 'P'], 0, INFIL]]})],
  ['tuyau parti du dernier sommet vers une boîte EP, descente posée sur le 1er', 'EP', [], 'conformes', 'oui',
    doc({o: [['s', 'descente', 0, 0], J('J2', 10), ['B', 'boite', 20, 0, {res: 'EP'}]], l: [['T', 'tr', '', '', ['s', [5, 0], 'J2'], 0, INFIL], ['Q', 'tr', '', '', ['J2', 'B']]]})]
  ].forEach(([nom, ap, anos, c, conf, d]) => {
    const k = juge(d), cd = V.constatDeduit(copie(d), V.analyser(copie(d), 'edl')), rd = cd.rows.find(r => r.id === 'gout_av');
    R.ok(k.et === 's=ok:DISP' && apresDe(k, 's') === ap && memesA(k.a, anos) && k.c === c && !!rd && rd.conforme === conf && cd.epRecup.infil === true,
      'd8 ' + nom + ' : s=ok:DISP, au-delà du drain ' + ap + ', ' + (anos.map(a => '« ' + a[2] + ' »').join(', ') || 'aucune anomalie') + ', « ' + c + ' » ; au constat, conforme « '
      + conf + ' », « Infiltration diffuse » cochée (m129, Q7 a ; jusqu\'à m128 : « multiple ») (obtenu ' + txtJuge(k) + ' ; au-delà ' + apresDe(k, 's') + ' ; constat '
      + (rd ? JSON.stringify({libs: rd.libs, conforme: rd.conforme}) : 'sans ligne') + ', ouvrages EP ' + JSON.stringify(cd.epRecup) + ')');
  });
  /* tuyau parti du sommet de la descente : un autre exutoire avant le drain, « multiple » */
  {
    const d = doc({o: [['s', 'descente', 10, 0], ['B', 'boite', 20, 0, {res: 'EP'}]], l: [['T', 'tr', '', '', [[0, 0], [5, 0], 's'], 0, INFIL], ['Q', 'tr', '', '', ['s', 'B']]]});
    const k = juge(d), cd = V.constatDeduit(copie(d), V.analyser(copie(d), 'edl')), rd = cd.rows.find(r => r.id === 'gout_av');
    R.ok(multiple(k, 's', 'DISP,EP') && !k.a.length && k.c === 'incomplet' && !!rd && rd.conforme !== 'oui' && !cd.epRecup.infil && !k.an.resObj.s.apres,
      'd8 tuyau vers une boîte EP parti du sommet de la descente (le dernier) : s=multiple (DISP,EP), « relié à plusieurs réseaux », aucune anomalie, « incomplet » ; au constat, '
      + 'la descente n\'est pas déclarée conforme et « Infiltration diffuse » n\'est pas cochée (obtenu ' + txtJuge(k) + ' ; constat '
      + (rd ? JSON.stringify({libs: rd.libs, conforme: rd.conforme}) : 'sans ligne') + ', ouvrages EP ' + JSON.stringify(cd.epRecup) + ')');
  }
  /* une 2e descente reliée au puits du drain : rejet dans un puits, non conforme (règle fixe) ; la 1re aussi, au-delà du drain (m129) */
  const kp = juge(doc({o: [['s1', 'descente', 0, 0], ['s2', 'descente', 10, 8], ['P', 'puits', 10, 0]], l: [['T', 'tr', '', '', ['s1', [5, 0], 'P'], 0, INFIL], ['L2', 'tr', '', '', ['s2', 'P']]]}));
  R.ok(kp.et === 's1=ok:DISP s2=ok:PUITS' && apresDe(kp, 's1') === 'PUITS'
    && memesA(kp.a, [['ep-puits:s1', true, 'Descente EP : rejet dans un puits'], ['ep-puits:s2', true, 'Descente EP : rejet dans un puits']]) && kp.c === 'non_conformes',
    'd8 s1 posée sur le 1er sommet du drain, s2 reliée au puits de son dernier sommet : s1=ok:DISP, au-delà du drain le puits, « Descente EP : rejet dans un puits » non conforme '
    + '(m129 ; jusqu\'à m128 : « multiple ») ; s2=ok:PUITS, de même ; « non_conformes » (obtenu ' + txtJuge(kp) + ')');
  /* boîte de branchement sans réseau et regard sur le drain : ni l'une ni l'autre n'est un exutoire ; le réseau de la boîte reste à indiquer */
  const kt = juge(doc({o: [['s', 'descente', 0, 0], ['Bx', 'boite', 5, 0], ['R', 'regard', 10, 0]], l: [['T', 'tr', '', '', ['s', 'Bx', 'R'], 0, INFIL]]}));
  R.ok(kt.et === 's=ok:DISP' && !kt.a.length && kt.c === 'conformes',
    'd8 descente au 1er sommet du drain, boîte de branchement sans réseau au sommet du milieu, regard au dernier : aucun 2e exutoire, s=ok:DISP, « conformes » (obtenu '
    + txtJuge(kt) + ')');
  R.ok(kt.an.resPt.Bx === 'INC' && kt.ctl.indexOf('boiteres:Bx') >= 0 && kt.an.resPt.R === 'EP',
    'd8 la boîte de branchement sans réseau tenue par le drain garde « Boîte de branchement : réseau à indiquer » (réseau INC) ; le regard prend EP (obtenu Bx '
    + kt.an.resPt.Bx + ', R ' + kt.an.resPt.R + ', contrôles : ' + (kt.ctl.join(', ') || 'aucun') + ')');
}

async function constatEtRendu(){
  /* d9 : constat déduit : la ligne de la descente sans code, conforme, case « Infiltration diffuse » ; celle du WC : MILIEU, non conforme */
  const cd = d => V.constatDeduit(copie(d), V.analyser(copie(d), 'edl')), lu = r => r ? JSON.stringify({codes: r.codes, oks: r.oks, libs: r.libs, conforme: r.conforme}) : 'ligne absente';
  const c1 = cd(versDrain('descente')), rd = c1.rows.find(r => r.id === 'gout_av');
  R.ok(!!rd && JSON.stringify(rd.codes) === '[""]' && JSON.stringify(rd.oks) === '[true]' && rd.libs.join(' ; ') === 'Drain d\'infiltration (dispersion dans le sol)'
    && rd.conforme === 'oui' && JSON.stringify(c1.epRecup) === '{"infil":true}',
    'd9 constat, descente : sans code, conforme, « Drain d\'infiltration (dispersion dans le sol) », case « Infiltration diffuse » (obtenu ' + lu(rd) + ', ouvrages EP ' + JSON.stringify(c1.epRecup) + ')');
  const c2 = cd(versDrain('wc')), rw = c2.rows.find(r => r.id === 'wc');
  R.ok(!!rw && JSON.stringify(rw.codes) === '["MILIEU"]' && JSON.stringify(rw.oks) === '[false]' && rw.libs.join(' ; ') === 'Drain d\'infiltration : rejet au sol (milieu naturel)' && rw.conforme === 'non',
    'd9 constat, WC : MILIEU, non conforme, « Drain d\'infiltration : rejet au sol (milieu naturel) » (obtenu ' + lu(rw) + ')');
  /* étiquette : « Dispersion dans le sol », suivie des détails du tuyau ; témoins : un tronçon et un drain de collecte sans détail n'en ont pas */
  const et = (res, props, st) => { const d = unTrace(DROIT, res, st || '', props); return [sur(() => V.texteEtiquette(d.el[0], V.analyser(copie(d), 'edl'))), sur(() => V.texteEtiquette(d.el[0]))]; };
  const e1 = et('', INFIL), e2 = et('', {drain: 'infiltration', diam: '100'});
  R.ok(e1.every(x => x === 'Dispersion dans le sol') && e2.every(x => x === 'Dispersion dans le sol Ø100'),
    'd9 étiquette du drain d\'infiltration : « Dispersion dans le sol », « Dispersion dans le sol Ø100 » avec un diamètre, avec ou sans analyse (obtenu ' + JSON.stringify(e1.concat(e2)) + ')');
  const e3 = et('', {}), e4 = et('EP', {drain: 'collecte'});
  R.ok(e3.concat(e4).every(x => x === ''), 'd9 témoin : un tronçon et un drain de collecte sans détail n\'ont pas d\'étiquette (obtenu ' + JSON.stringify(e3.concat(e4)) + ')');
  /* réseau du tracé : EP, relié ou non, avec ou sans analyse ; le statut « projet » prime ; témoin : le même tracé sans p.drain */
  const dl = unTrace(DROIT, '', '', INFIL), dr = versDrain('descente'), Tr = dr.el.find(e => e.id === 'T'), pj = unTrace(DROIT, '', 'projet', INFIL);
  const rl = [sur(() => V.resLigne(dl.el[0], V.analyser(copie(dl), 'edl'))), sur(() => V.resLigne(dl.el[0], null)), sur(() => V.resLigne(Tr, V.analyser(copie(dr), 'edl'))),
    sur(() => V.resLigne(pj.el[0], V.analyser(copie(pj), 'avp')))];
  R.ok(rl.join() === 'EP,EP,EP,PRJ', 'd9 resLigne du drain d\'infiltration : EP seul, sans analyse et relié à une descente ; PRJ en projet (obtenu ' + rl.join(', ') + ')');
  const td = versDrain('descente', {}), rt = [V.resLigne(unTrace(DROIT, '', '', {}).el[0], null), V.resLigne(td.el.find(e => e.id === 'T'), V.analyser(copie(td), 'edl'))];
  R.ok(rt.join() === 'INC,INC', 'd9 témoin : sans p.drain, le même tracé reste « à préciser » (obtenu ' + rt.join(', ') + ')');
  /* DXF et plan PDF, étiquette placée (lab nul) : polyligne en couleur 3 sur VEDE-DRAINS, en trait plein ; étiquette sur VEDE-ETIQUETTES */
  const dd = unTrace(DROIT, '', '', INFIL); dd.el[0].lab = null;
  const x = dxf(dd), P = x.ents.filter(q => q.type === 'POLYLINE' && q.cal === 'VEDE-DRAINS'), X = x.ents.filter(q => q.type === 'TEXT' && q.c['1'] === 'Dispersion dans le sol');
  R.ok(P.length === 1 && P[0].c['62'] === '3' && !P[0].c['6'] && X.length === 1 && X[0].cal === 'VEDE-ETIQUETTES' && X[0].c['62'] === '3',
    'd9 DXF : drain d\'infiltration en couleur 3 sur VEDE-DRAINS, en trait plein ; étiquette « Dispersion dans le sol » sur VEDE-ETIQUETTES, en couleur 3 (obtenu '
    + P.map(q => 'polyligne ' + q.c['62'] + (q.c['6'] ? ' ' + q.c['6'] : '')).join(', ') + ' ; ' + (X.map(q => q.cal + '/' + q.c['62']).join(', ') || 'pas d\'étiquette') + ')');
  const p = await pdf(dd, {mode: 'edl'});
  R.ok(!p.err.length && p.txt.indexOf('Dispersion dans le sol') >= 0, 'd9 plan PDF : étiquette « Dispersion dans le sol »' + (p.err.length ? ' (' + p.err.join(' | ') + ')' : ''));
}

/* garde : ce que l'analyse tire d'un croquis (les éléments du croquis n'y sont pas recopiés : seulement leurs identifiants) */
const uneSource = r => r.etat + ':' + (r.nets || []).join(',') + (r.presume ? '(p)' : '') + (r.fosse ? ' F=' + r.fosse : '') + (r.boite ? ' B=' + r.boite : '')
  + (r.conflit ? ' c=' + r.conflit.join(',') : '') + (r.ambigu ? ' a=' + r.ambigu.join(',') : '') + (r.sortiesLibres ? ' sl=' + r.sortiesLibres.length : '');
const tirage = g => doc(G.gen(g, {avp: g % 3 === 0, maxN: 2 + g % 7, exutoires: G.EXUTOIRES.concat(['infiltration', 'puits'])}));
function resultat(d, mode){
  try {
    const an = V.analyser(copie(d), mode), L = V.anomaliesDoc(copie(d), an), cd = V.constatDeduit(copie(d), an);
    const src = Object.keys(an.resObj).sort().map(id => id + '=' + uneSource(an.resObj[id])).join(' ');
    return [src, L.map(a => a.cle + '@' + a.objId + ':' + a.st + ':' + a.txt).sort().join(','), V.conclusion(L, an), an.controles.map(x => x.niveau + ':' + x.txt).sort().join(' ; '),
      an.pieces.map(p => p.id + (an.sensPiece[p.id] > 0 ? '>' : an.sensPiece[p.id] < 0 ? '<' : '=') + an.resPiece[p.id].res).sort().join(' ; '),
      JSON.stringify({rows: cd.rows, epRecup: cd.epRecup, sansCote: cd.sansCote, methodes: cd.methodes})].join(' | ');
  } catch (e){ return 'exception : ' + e.message; }
}
/* ce qu'un drain de collecte ne change pas (m123) : le résultat de chaque source ponctuelle ; les contrôles et les anomalies posés sur un
   objet, sauf « pas de boîte de branchement » (une par collecteur et réseau : un drain peut en atteindre un sans boîte) ; le réseau et le
   sens de chaque pièce ; le réseau des regards et des objets traversés. L : anomaliesDoc */
const PARTS = ['sources ponctuelles', 'contrôles des objets', 'anomalies des objets', 'pièces', 'regards et objets'];
function fixe(an, L, sauf, saufP, saufC){
  sauf = sauf || {}; saufP = saufP || {}; saufC = saufC || {};
  return [Object.keys(an.resObj).filter(id => an.objs[id] && !sauf[id]).sort().map(id => id + '=' + uneSource(an.resObj[id])).join(' '),
    an.controles.filter(c => an.objs[c.id] && !sauf[c.id] && !saufC[c.cle]).map(c => c.cle + ':' + c.txt).sort().join(' ; '),
    L.filter(a => a.objId && an.objs[a.objId] && !sauf[a.objId] && !/^sansboite:/.test(a.cle)).map(a => a.cle + '@' + a.objId + ':' + a.st + ':' + a.obs).sort().join(','),
    an.pieces.map(p => p.id + (saufP[p.id] ? '~' : an.sensPiece[p.id] > 0 ? '>' : an.sensPiece[p.id] < 0 ? '<' : '=') + JSON.stringify(an.resPiece[p.id])).sort().join(' ; '),
    JSON.stringify(an.resPt)];
}
/* première partie qui diffère, et l'endroit */
function ecartDe(a, b){
  const i = a.findIndex((x, k) => x !== b[k]); if (i < 0) return '';
  let j = 0; while (j < a[i].length && a[i][j] === b[i][j]) j++;
  return PARTS[i] + ' : …' + a[i].slice(Math.max(0, j - 30), j + 50) + '… > …' + b[i].slice(Math.max(0, j - 30), j + 50) + '…';
}
const fixeDe = (d, mode) => { const an = V.analyser(copie(d), mode); return fixe(an, V.anomaliesDoc(copie(d), an)); };
/* m129 (Q6 b) : sources ponctuelles dont l'eau disperse au bout libre d'un drain de collecte (r.drains) et leurs fosses (ids, sauf) ; fixe()
   les laisse de côté, et le sens des pièces qu'elles atteignent (saufP : l'eau y va vers les bouts du drain, plus vers un réseau présumé). Chacune y prend « dispersion dans le sol », non présumée ; son témoin (tronçons ordinaires) n'avait aucun exutoire
   dessiné : réseau présumé, ou aucun (ko : celles qui n'y répondent pas) */
function dispersees(d, dd, mode){
  const a = V.analyser(copie(d), mode), b = V.analyser(copie(dd), mode), sauf = {};
  const ids = Object.keys(b.resObj).filter(id => b.objs[id] && b.resObj[id].drains).sort();
  ids.forEach(id => { sauf[id] = true; [a.resObj[id], b.resObj[id]].forEach(r => { if (r && r.fosse) sauf[r.fosse] = true; if (r && r.fosseDouteuse) sauf[r.fosseDouteuse] = true; }); });
  const saufP = {}, TY = V.TYPES, term = n => /^[CD]:/.test(n) || (!!b.objs[n] && (!!TY[b.objs[n].t].exu || (!!TY[b.objs[n].t].boite && /^(EU|EP|UN)$/.test(b.objs[n].p.res || ''))));
  ids.forEach(id => { const vus = {[id]: true}, file = [id];
    while (file.length){ const n = file.shift(); if (n !== id && term(n)) continue;
      (b.adj[n] || []).forEach(p => { saufP[p.id] = true; [p.a, p.b].forEach(x => { if (!vus[x]){ vus[x] = true; file.push(x); } }); }); } });
  const ko = ids.filter(id => { const ra = a.resObj[id], rd = b.resObj[id];
    return !(rd.etat === 'ok' && rd.res === 'DISP' && !rd.presume && ra && (ra.etat === 'sansexu' || (ra.etat === 'ok' && ra.presume))); })
    .map(id => id + ' : ' + (a.resObj[id] ? uneSource(a.resObj[id]) : '?') + ' > ' + uneSource(b.resObj[id]));
  /* m145 (D11) : un drain de collecte compté est une arrivée possible pour un puisard ou une infiltration au sol (garde-fou) ; le
     trop-plein qui passe par lui n'est pas suivi, alors que le témoin le suit. Laissées de côté aussi (tp) : les sources ponctuelles qui
     gardent l'ouvrage pour rejet, et le reste de leur résultat, et y lisent moins au-delà de lui, ou ne sont plus « multiple » par lui */
  const lu = r => r.etat === 'ok' ? [r.res].concat((r.apres || []).map(x => x.res)) : r.nets || [];
  const reste = r => [r.presume, r.fosse, r.boite, r.conflit, r.ambigu, r.sortiesLibres].map(x => JSON.stringify(x === undefined ? null : x)).join('|');
  const tp = Object.keys(b.resObj).filter(id => { const ra = a.resObj[id], rb = b.resObj[id];
    if (!b.objs[id] || sauf[id] || !ra || (ra.etat === rb.etat && lu(ra).join() === lu(rb).join() && ra.apresPar === rb.apresPar)) return false;
    return rb.etat === 'ok' && /^(INF|SOL)$/.test(rb.res) && (ra.etat === 'ok' ? ra.res === rb.res && ra.apresPar === 'tp' : ra.etat === 'multiple')
      && lu(rb).every(k => lu(ra).indexOf(k) >= 0) && reste(ra) === reste(rb); }).sort();
  tp.forEach(id => { sauf[id] = true; });
  /* m211 : le sens des pièces du chemin du trop-plein est celui du trop-plein là où il est suivi (le témoin), pas dans le croquis avec
     drains : ces pièces sont laissées de côté aussi (saufP), comme sensTp les prend : plus courts chemins du témoin (cheminTp) depuis
     chaque fin que le parcours ordinaire n'atteint pas (term), jusqu'à l'ouvrage traversé (une fin) ; pas le chemin ordinaire */
  tp.forEach(id => { const c = a.resObj[id].cheminTp, ord = (a.resObj[id].term || []).map(t => t.noeud);
    if (c) c.fins.filter(f => ord.indexOf(f) < 0).forEach(f => { const vus = {[f]: true}, file = [f];
      while (file.length){ const v = file.shift(); (c.preds[v] || []).forEach(u => {
        (a.adj[v] || []).forEach(p => { if ((p.a === u && p.b === v) || (p.b === u && p.a === v)) saufP[p.id] = true; });
        if (!vus[u] && c.fins.indexOf(u) < 0){ vus[u] = true; file.push(u); } }); } }); });
  /* m251 (D3) : l'eau du drain lui-même peut s'arrêter à une boîte sans réseau indiqué (bouts) : « réseau à indiquer » y est alors (saufC) */
  const saufC = {}; Object.keys(b.resObj).forEach(id => { if (!b.objs[id]) (b.resObj[id].bouts || []).forEach(x => { saufC['boiteres:' + x] = true; }); });
  return {ids, tp, ko, ecart: ecartDe(fixe(a, V.anomaliesDoc(copie(d), a), sauf, saufP, saufC), fixe(b, V.anomaliesDoc(copie(dd), b), sauf, saufP, saufC))};
}
/* m251 (Q61 a) : l'eau traverse une boîte au réseau indiqué quand quelque chose la suit. Un tronçon témoin peut la faire suivre ; devenu drain de
   collecte, il lui amène son eau (une source) et rien ne la suit par lui. Un croquis qui ne diffère que par là (aucun écart une fois retiré
   le réseau de ses boîtes, dans les deux) est laissé de côté (parBoites) */
function comparees(d, dd, mode){
  const q = dispersees(d, dd, mode), indiquee = e => e.t === 'boite' && /^(EU|EP|UN)$/.test(e.p.res || ''); if (!q.ecart && !q.ko.length || !d.el.some(indiquee)) return q;
  const muette = x => { const y = copie(x); y.el.filter(indiquee).forEach(e => { e.p.res = ''; }); return y; }, m = dispersees(muette(d), muette(dd), mode);
  return m.ecart || m.ko.length ? q : Object.assign(q, {ecart: '', ko: [], parBoites: 1});
}
/* g1 : chaque tronçon devient un drain de collecte (réseau gardé) ; depuis m123, il compte comme une source : seul tient ce qui ne change pas
   (fixe), et aucune exception (analyse, anomalies, conclusion, contrôles, constat déduit) */
function garde(){
  let n = 0, drains = 0, disp = 0, trop = 0, bo = 0; const ecarts = [];
  for (let g = 1; g <= 40; g++){
    const d = tirage(g), dd = copie(d);
    dd.el.forEach(e => { if (e.k === 'ln' && e.t === 'tr'){ e.p.drain = 'collecte'; drains++; } });
    ['edl', 'avp'].forEach(mode => { n++;
      const rb = resultat(dd, mode); if (/^exception/.test(rb)){ ecarts.push(g + ' ' + mode + ' : ' + rb); return; }
      const q = comparees(d, dd, mode); disp += q.ids.length; trop += q.tp.length; bo += q.parBoites || 0; if (q.ecart) ecarts.push(g + ' ' + mode + ' : ' + q.ecart); q.ko.forEach(x => ecarts.push(g + ' ' + mode + ' ' + x)); });
  }
  R.ok(!ecarts.length && n === 80, 'g1 garde : un drain de collecte ne change ni les sources ponctuelles, ni les contrôles et anomalies des objets, ni les pièces, ni les regards,'
    + ' sauf les sources ponctuelles dont l\'eau disperse au bout libre d\'un drain (m129, Q6 b : « dispersion dans le sol » au lieu d\'un réseau présumé ou d\'aucun) (' + n + ' analyses, ' + drains + ' drains, ' + disp + ' sources dispersées, ' + trop + ' dont le trop-plein passe par un drain (m145), ' + bo + ' analyses où un drain arrive à une boîte que son tronçon ferait suivre (m251) ; écarts : ' + (ecarts.slice(0, 3).join(' ; ') || 'aucun'));
}

/* m123 : drain de collecte, source linéaire (Q3 b, Q4 b ; décisions D4, D6, D7). DC : ses propriétés (méthode « Eau ») */
const DC = {drain: 'collecte', meth: ['eau']};
const cdDe = (d, mode) => V.constatDeduit(copie(d), V.analyser(copie(d), mode || 'edl'));
/* lignes « Autres » du constat qui comptent ; la ligne « Drain » */
const autres = cd => cd.rows.filter(r => !r.std && r.nb).map(r => r.label + ' ×' + r.nb);
const ligneDrain = cd => cd.rows.find(r => r.id === 'autre:Drain');
const luLigne = r => r ? JSON.stringify({nb: r.nb, codes: r.codes, libs: r.libs, conforme: r.conforme, meth: r.meth}) : 'pas de ligne « Drain »';
async function drainCollecte(){
  /* d10 : drain de collecte seul, EP, bouts libres : sa sortie non dessinée est présumée au réseau EP, sans message ; il compte au constat */
  const d10 = unTrace(DROIT, 'EP', '', DC), k10 = juge(d10), c10 = cdDe(d10), r10 = ligneDrain(c10);
  R.ok(k10.et === 'T=ok:EP' && k10.an.resObj.T.presume === true && !k10.a.length && k10.c === 'conformes' && k10.ctl.indexOf('libre:T') < 0 && !k10.manque.length,
    'd10 drain de collecte seul (EP, bouts libres) : T=ok:EP présumé, aucune anomalie, « conformes », ni « extrémités libres », rien à compléter (obtenu ' + txtJuge(k10) + ')');
  R.ok(autres(c10).join() === 'Drain ×1' && !!r10 && r10.libs.join(' ; ') === 'Réseau EP départemental (présumé)' && r10.raccord === 'EP_D' && r10.conforme === 'oui' && r10.meth.join() === 'eau',
    'd10 constat : une ligne « Drain », « Réseau EP départemental (présumé) », EP_D, conforme « oui », méthode « Eau » (obtenu ' + (autres(c10).join(', ') || 'aucune ligne « Autres »')
    + ' ; ' + luLigne(r10) + ')');
  const p10 = await pdf(d10, {mode: 'edl'});
  R.ok(!p10.err.length && p10.txt.indexOf('réseau EP départemental (présumé)') >= 0 && p10.txt.indexOf('Aucun équipement dessiné.') < 0,
    'd10 page 2 du plan PDF : le drain parmi les équipements, « réseau EP départemental (présumé) »' + (p10.err.length ? ' (' + p10.err.join(' | ') + ')' : ''));
  /* « Déduit » (sans réseau) : rien à présumer ; exutoire à dessiner */
  const d10b = unTrace(DROIT, '', '', DC), k10b = juge(d10b);
  R.ok(k10b.et === 'T=sansexu' && k10b.c === 'incomplet' && k10b.manque.some(t => /^Drain : exutoire non dessiné/.test(t)) && k10b.ctl.indexOf('libre:T') < 0,
    'd10 drain de collecte « Déduit », bouts libres : T=sansexu, « Drain : exutoire non dessiné », « incomplet », ni « extrémités libres » (obtenu ' + txtJuge(k10b)
    + (k10b.manque.length ? ' ; à compléter : ' + k10b.manque.join(' ; ') : '') + ')');
  const p10b = await pdf(d10b, {mode: 'avp'}), apres = 'Après travaux : Drain n\'a pas d\'exutoire dessiné : raccordement à compléter dans le projet';
  R.ok(!p10b.err.length && p10b.txt.indexOf(apres) >= 0, 'd10 page 2 du plan PDF d\'avant-projet : « ' + apres + ' »' + (p10b.err.length ? ' (' + p10b.err.join(' | ') + ')' : ''));
  /* sans méthode : à indiquer, comme pour un point « Drain » */
  const k10c = juge(unTrace(DROIT, 'EP', '', {drain: 'collecte'}));
  R.ok(k10c.manque.join(' ; ') === 'Drain : méthode de test à indiquer' && k10c.ctl.indexOf('meth:T') >= 0,
    'd10 drain de collecte sans méthode : « Drain : méthode de test à indiquer », seul (obtenu ' + (k10c.manque.join(' ; ') || 'rien à compléter') + ')');

  /* d11 : il suit les règles d'une source EP (D6) */
  const d11a = doc({o: [['P', 'puisard', 10, 0]], l: [['T', 'tr', 'EP', '', [[0, 0], 'P'], 0, DC]]}), k11a = juge(d11a), c11a = cdDe(d11a), r11a = ligneDrain(c11a);
  R.ok(k11a.et === 'T=ok:INF' && !k11a.a.length && k11a.c === 'conformes' && !!r11a && r11a.nb === 1 && r11a.conforme === 'oui'
    && r11a.libs.join(' ; ') === 'Puisard (infiltration à la parcelle)' && c11a.epRecup.puisard === true,
    'd11 drain de collecte vers un puisard : T=ok:INF, « conformes » ; au constat, « Puisard (infiltration à la parcelle) », conforme, case puisard (obtenu ' + txtJuge(k11a)
    + ' ; ' + luLigne(r11a) + ', ouvrages EP ' + JSON.stringify(c11a.epRecup) + ')');
  const d11b = doc({o: [['R', 'regard', 10, 0], ['B', 'boite', 20, 0, {res: 'EU'}]], l: [['T', 'tr', 'EP', '', [[0, 0], 'R'], 0, DC], ['L', 'tr', 'EU', '', ['R', 'B']]]});
  const k11b = juge(d11b), r11b = ligneDrain(cdDe(d11b));
  R.ok(k11b.et === 'T=ok:EU' && memesA(k11b.a, [['ep-eu:T', true, 'Drain : rejet au réseau EU']]) && k11b.c === 'non_conformes' && !!r11b && r11b.conforme === 'non' && r11b.raccord === 'EU_D',
    'd11 drain de collecte → regard → Tronçon EU → boîte EU : « Drain : rejet au réseau EU » non conforme, « non_conformes » ; au constat, EU_D, « non » (obtenu ' + txtJuge(k11b)
    + ' ; ' + luLigne(r11b) + ')');
  /* relié à un drain d'infiltration : règles de m122 (dispersion dans le sol ; « multiple » avec un autre exutoire) */
  const DI = 'Drain d\'infiltration (dispersion dans le sol)';
  [['par un sommet partagé (regard)', doc({o: [['R', 'regard', 10, 0]], l: [['T', 'tr', 'EP', '', [[0, 0], 'R'], 0, DC], ['I', 'tr', '', '', ['R', [20, 0]], 0, INFIL]]})],
    ['par un tuyau', doc({o: [['K', 'regard', 0, 8], ['J', 'jonction', 0, 0]],
      l: [['T', 'tr', 'EP', '', [[-6, 8], 'K'], 0, DC], ['L', 'tr', '', '', ['K', 'J']], ['I', 'tr', '', '', [[-5, 0], 'J', [5, 0]], 0, INFIL]]})]
  ].forEach(([par, d]) => {
    const k = juge(d), cd = cdDe(d), r = ligneDrain(cd);
    R.ok(k.et === 'T=ok:DISP' && !k.a.length && k.c === 'conformes' && !!r && r.libs.join(' ; ') === DI && r.conforme === 'oui' && cd.epRecup.infil === true,
      'd11 drain de collecte relié à un drain d\'infiltration ' + par + ' : T=ok:DISP, « conformes » ; au constat, « ' + DI + ' », case « Infiltration diffuse » (obtenu ' + txtJuge(k)
      + ' ; ' + luLigne(r) + ')');
  });
  const d11d = doc({o: [['R', 'regard', 10, 0], ['J2', 'jonction', 20, 0], ['B', 'boite', 20, -6, {res: 'EP'}]],
    l: [['T', 'tr', 'EP', '', [[0, 0], 'R'], 0, DC], ['I', 'tr', '', '', ['R', [15, 0], 'J2'], 0, INFIL], ['Q', 'tr', '', '', ['J2', 'B']]]});
  const k11d = juge(d11d), r11d = ligneDrain(cdDe(d11d));
  /* m129 (Q7 a) : la boîte est au-delà du drain d'infiltration, elle compte avec son jugement (jusqu'à m128 : « multiple ») */
  R.ok(k11d.et === 'T=ok:DISP' && ((k11d.an.resObj.T || {}).apres || []).map(x => x.res).join() === 'EP' && !k11d.a.length && k11d.c === 'conformes' && !!r11d
    && r11d.conforme === 'oui' && r11d.libs.join(' ; ') === DI + ' ; Réseau EP départemental',
    'd11 le drain d\'infiltration atteint aussi une boîte EP par un tuyau parti de son dernier sommet : T=ok:DISP, au-delà du drain EP (m129, Q7 a ; jusqu\'à m128 : « multiple »), '
    + '« conformes » ; au constat, « ' + DI + ' » et « Réseau EP départemental », conforme (obtenu ' + txtJuge(k11d) + ' ; ' + luLigne(r11d) + ')');

  /* d12 : un point « Drain » posé sur un sommet du drain de collecte compte, et lui seul : une ligne, pas de double compte */
  [['au 1er sommet', 0, ['s', [10, 0]]], ['au sommet du milieu', 5, [[0, 0], 's', [10, 0]]]].forEach(([ou, x, v]) => {
    const d = doc({o: [['s', 'drain', x, 0]], l: [['T', 'tr', 'EP', '', v, 0, {drain: 'collecte'}]]}), k = juge(d), cd = cdDe(d);
    R.ok(k.et === 's=ok:EP' && k.an.resObj.s.presume === true && !k.a.length && k.c === 'conformes' && !k.ctl.length && autres(cd).join() === 'Drain ×1',
      'd12 point « Drain » ' + ou + ' du drain de collecte : une seule ligne « Drain », s=ok:EP présumé, « conformes », aucune aide ni rien à compléter (obtenu '
      + txtJuge(k) + ' ; lignes « Autres » : ' + (autres(cd).join(', ') || 'aucune') + ')');
  });
}
/* d14 : l'eau qu'un drain de collecte recueille sur toute sa longueur peut sortir par chacun de ses nœuds (bouts, regards, raccords), sauf
   par son bout amont quand son sens est indiqué. Un regard ou un raccord posé sur un sommet du milieu, d'où part un autre tuyau, est donc vu
   avec ou sans sens, comme depuis un point « Drain » en tête ; de même quand les deux bouts sont des exutoires (un exutoire n'est pas
   traversé). BEU : boîte EU ; VERS_B : tuyau du regard R vers elle */
const BEU = ['B', 'boite', 10, -10, {res: 'EU'}], VERS_B = ['L', 'tr', '', '', ['R', 'B']], EU_T = [['ep-eu:T', true, 'Drain : rejet au réseau EU']];
function noeudsDrain(){
  [1, -1, 0].forEach(s => {
    const k = juge(doc({o: [['R', 'regard', 10, 0], BEU], l: [['T', 'tr', 'EP', '', [[0, 0], 'R', [20, 0]], s, DC], VERS_B]}));
    R.ok(k.et === 'T=ok:EU' && memesA(k.a, EU_T) && k.c === 'non_conformes',
      'd14 drain de collecte ' + (s ? 'orienté (sens ' + s + ')' : 'sans sens') + ', regard au sommet du milieu relié à une boîte EU : « Drain : rejet au réseau EU », NC (obtenu '
      + txtJuge(k) + ')');
  });
  const kj = juge(doc({o: [['J', 'jonction', 10, 0], BEU], l: [['T', 'tr', 'EP', '', [[0, 0], 'J', [20, 0]], 1, DC], ['L', 'tr', '', '', ['J', 'B']]]}));
  R.ok(kj.et === 'T=ok:EU' && memesA(kj.a, EU_T) && kj.c === 'non_conformes',
    'd14 drain orienté, raccord au sommet du milieu relié à une boîte EU : « Drain : rejet au réseau EU », NC (obtenu ' + txtJuge(kj) + ')');
  const k2 = juge(doc({o: [['R', 'regard', 10, 0], BEU, ['R2', 'regard', 20, 0], ['B2', 'boite', 30, 0, {res: 'EP'}]],
    l: [['T', 'tr', 'EP', '', [[0, 0], 'R', 'R2'], 1, DC], VERS_B, ['L2', 'tr', '', '', ['R2', 'B2']]]}));
  R.ok(multiple(k2, 'T', 'EP,EU') && !k2.a.length && k2.c === 'incomplet',
    'd14 drain orienté vers une boîte EP, regard au sommet du milieu relié à une boîte EU : T=multiple (EP, EU), « relié à plusieurs réseaux », « incomplet » (obtenu '
    + txtJuge(k2) + ')');
  const kp = juge(doc({o: [['R', 'regard', 10, 0], ['P', 'puits', 10, -10]], l: [['T', 'tr', 'EP', '', [[0, 0], 'R', [20, 0]], 1, DC], ['L', 'tr', '', '', ['R', 'P']]]}));
  R.ok(kp.et === 'T=ok:PUITS' && memesA(kp.a, [['ep-puits:T', true, 'Drain : rejet dans un puits']]) && kp.c === 'non_conformes',
    'd14 drain orienté, regard au sommet du milieu relié à un puits : « Drain : rejet dans un puits », NC (obtenu ' + txtJuge(kp) + ')');
  [['entre deux boîtes EP', 'boite', {res: 'EP'}, 'EP,EU'], ['entre deux puisards', 'puisard', {}, 'EU,INF']].forEach(([entre, t, p, nets]) => {
    const k = juge(doc({o: [['E1', t, 0, 0, p], ['R', 'regard', 10, 0], ['E2', t, 20, 0, p], BEU], l: [['T', 'tr', 'EP', '', ['E1', 'R', 'E2'], 0, DC], VERS_B]}));
    R.ok(multiple(k, 'T', nets) && !k.a.length && k.c === 'incomplet',
      'd14 drain sans sens ' + entre + ', regard au sommet du milieu relié à une boîte EU : T=multiple (' + nets.split(',').join(', ') + '), « incomplet » (obtenu '
      + txtJuge(k) + ')');
  });
  /* témoin : la sortie du bout amont n'est pas vue quand le sens est indiqué (l'eau du drain s'en éloigne) ; elle l'est s'il est le bout aval */
  const amont = s => juge(doc({o: [['R0', 'regard', 0, 0], BEU], l: [['T', 'tr', 'EP', '', ['R0', [10, 0], [20, 0]], s, DC], ['L', 'tr', '', '', ['R0', 'B']]]}));
  const ka = amont(1), kb = amont(-1);
  R.ok(ka.et === 'T=ok:EP' && ka.an.resObj.T.presume === true && !ka.a.length && ka.c === 'conformes' && kb.et === 'T=ok:EU' && memesA(kb.a, EU_T),
    'd14 témoin : boîte EU au bout amont d\'un drain orienté (sens 1) non vue, T=ok:EP présumé, « conformes » ; au bout aval (sens -1), NC (obtenu ' + txtJuge(ka)
    + ' ; ' + txtJuge(kb) + ')');
  /* le contrôle « le dessin le relie à » nomme le drain « Drain », comme ses autres contrôles ; un tronçon reste « Tronçon » */
  const dit = props => V.analyser(copie(doc({o: [['R', 'regard', 10, 0], BEU], l: [['T', 'tr', 'EP', '', [[0, 0], 'R', [20, 0]], 1, props], VERS_B]})), 'edl')
    .controles.filter(x => /^contredit:/.test(x.cle)).map(x => x.txt).join(' ; ');
  const dd = dit(DC), dt = dit({});
  R.ok(dd === 'Drain EP : le dessin le relie à réseau EU' && dt === 'Tronçon EP : le dessin le relie à réseau EU',
    'd14 contrôle du réseau contredit : « Drain EP : le dessin le relie à réseau EU » ; témoin, un tronçon : « Tronçon EP : … » (obtenu ' + dd + ' ; ' + dt + ')');
}
/* d15 : « pas de boîte de branchement » se place à l'entrée d'un point source plutôt qu'à celle d'un drain de collecte, même d'identifiant
   plus petit : dessiner le drain ne la déplace pas. Une descente z et un drain A vont au même collecteur EP, sans boîte, par deux raccords */
function boiteDrain(){
  const sb = avec => { const k = juge(doc({o: [['z', 'descente', 0, 10], ['j1', 'jonction', 0, 0, {}], ['j2', 'jonction', 20, 0, {}]],
    l: [['C', 'col', 'EP', '', [[-10, 0], 'j1', 'j2', [30, 0]]], ['L1', 'tr', 'EP', '', ['z', 'j1']]].concat(avec ? [['A', 'tr', 'EP', '', [[20, 10], 'j2'], 0, DC]] : [])}));
    const ra = k.an.resObj.A;
    return {k, a: !ra ? 'A non compté' : ra.etat + ':' + ra.res + (ra.boite ? ' boîte' : ''), sb: k.L.filter(a => /^sansboite:/.test(a.cle)).map(a => a.cle + '@' + a.objId).join(', ')};
  };
  const sans = sb(false), avec = sb(true);
  R.ok(sans.sb === 'sansboite:C:EP@j1' && avec.a === 'ok:EP' && avec.sb === 'sansboite:C:EP@j1',
    'd15 descente et drain de collecte A vers le même collecteur EP sans boîte : « pas de boîte » reste à l\'entrée de la descente (j1), avec ou sans le drain '
    + '(obtenu ' + (sans.sb || 'aucune') + ' sans le drain ; ' + (avec.sb || 'aucune') + ' avec, drain ' + avec.a + ')');
}
/* d13 : témoin. 400 croquis tirés, en état des lieux et en avant-projet (800 analyses). Deux tronçons sur trois deviennent des drains de
   collecte ; un sur deux de ceux-là passe en EP, dans le témoin aussi (les mêmes tronçons, sans p.drain). Un drain sur quatre tient un point
   « Drain » (du même statut que lui) sur son premier sommet libre, dans le témoin aussi : ce point est une source ponctuelle, que fixe()
   compare. Aucune exception ; ce qui ne change pas (fixe) ne change pas ; chaque drain compté (sans point « Drain » sur un sommet, actif) a
   son résultat, et la ligne « Drain » en compte un par drain et par point « Drain » analysé (pas de double compte) ; aucun nœud
   'dr:' ne reste (résultats, sens, liens) */
function temoinCollecte(){
  let n = 0, drains = 0, comptes = 0, points = 0, poses = 0, disp = 0, trop = 0, bo = 0; const ecarts = [], lignesKo = [], restes = [];
  for (let g = 1; g <= 400; g++){
    const d = tirage(g), ids = []; let k = 0;
    d.el.forEach(e => { if (e.k === 'ln' && e.t === 'tr'){ if ((k + g) % 3){ ids.push(e.id); if (k % 2) e.p.res = 'EP'; } k++; } });
    ids.filter((id, i) => i % 4 === 0).forEach(id => {
      const e = d.el.find(x => x.id === id), v = e.v.find(w => !w.a); if (!v) return;
      d.el.push({id: 'pd' + id, k: 'pt', t: 'drain', x: v.x, y: v.y, p: {st: e.p.st || 'existant', obs: '', meth: ['eau']}, lab: {off: true}}); v.a = 'pd' + id; poses++;
    });
    const dd = copie(d); dd.el.forEach(e => { if (ids.indexOf(e.id) >= 0) e.p.drain = 'collecte'; }); drains += ids.length;
    ['edl', 'avp'].forEach(mode => { n++;
      const rb = resultat(dd, mode); if (/^exception/.test(rb)){ ecarts.push(g + ' ' + mode + ' : ' + rb); return; }
      const q = comparees(d, dd, mode); disp += q.ids.length; trop += q.tp.length; bo += q.parBoites || 0; if (q.ecart) ecarts.push(g + ' ' + mode + ' : ' + q.ecart); q.ko.forEach(x => ecarts.push(g + ' ' + mode + ' ' + x));
      const b = V.analyser(copie(dd), mode), L = b.lignes;
      const att = Object.keys(L).filter(id => V.drainDe(L[id]) === 'collecte' && L[id].v.length >= 2 && !L[id].v.some(v => v.a && b.objs[v.a] && b.objs[v.a].t === 'drain')).sort();
      const vus = Object.keys(b.resObj).filter(id => !b.objs[id]).sort(), pts = Object.keys(b.resObj).filter(id => b.objs[id] && b.objs[id].t === 'drain').length;
      comptes += vus.length; points += pts;
      const rd = ligneDrain(V.constatDeduit(copie(dd), b)), nb = rd ? rd.nb : 0;
      if (att.join() !== vus.join() || nb !== att.length + pts) lignesKo.push(g + ' ' + mode + ' : ' + att.length + ' drains, ' + vus.length + ' comptés, ' + pts + ' points « Drain », ligne ×' + nb);
      if (/dr:/.test(JSON.stringify(b.resObj)) || Object.keys(b.sensSource).concat(Object.keys(b.adj)).some(x => /^dr:/.test(x)) || Object.keys(b.adj).some(x => b.adj[x].some(p => p.virt)))
        restes.push(g + ' ' + mode);
    });
  }
  R.ok(!ecarts.length && n === 800 && comptes > 0, 'd13 témoin : des drains de collecte ne changent ni les sources ponctuelles, ni les contrôles et anomalies des objets, ni les pièces, '
    + 'ni les regards,' + ' sauf les sources ponctuelles dont l\'eau disperse au bout libre d\'un drain (m129, Q6 b : « dispersion dans le sol » au lieu d\'un réseau présumé ou d\'aucun) (' + n + ' analyses, ' + drains + ' drains, ' + disp + ' sources dispersées, ' + trop + ' dont le trop-plein passe par un drain (m145), ' + bo + ' analyses où un drain arrive à une boîte que son tronçon ferait suivre (m251) ; écarts : ' + (ecarts.slice(0, 3).join(' ; ') || 'aucun') + (ecarts.length > 3 ? ' (' + ecarts.length + ' en tout)' : ''));
  R.ok(!lignesKo.length && comptes > 0 && points > 0, 'd13 chaque drain compté a son résultat et sa place dans la ligne « Drain » (' + comptes + ' drains comptés, '
    + poses + ' points « Drain » posés sur un drain, ' + points + ' analysés) ; écarts : ' + (lignesKo.slice(0, 3).join(' ; ') || 'aucun') + (lignesKo.length > 3 ? ' (' + lignesKo.length + ' en tout)' : ''));
  R.ok(!restes.length, 'd13 aucun nœud « dr: » ni pièce virtuelle ne reste dans l\'analyse ; restes : ' + (restes.slice(0, 5).join(', ') || 'aucun'));
}
/* g2 : un tronçon sur deux devient un drain d'infiltration, sans réseau ; témoin : les mêmes tronçons sans réseau, sans drain. Seules changent les
   sources qui atteignent un drain d'infiltration (D:<id>, rejet DISP) ; aucune exception, ni dans l'analyse, ni dans les anomalies, la
   conclusion, les contrôles ou le constat déduit. Une source qui atteint le drain atteint encore chaque exutoire dessiné du témoin (term :
   les bouts libres n'y sont pas) et devient « multiple » si elle en atteint un ; une conclusion devenue « conformes » ne perd aucune NC
   retenue du témoin, sauf celle d'une source au réseau seulement présumé (le drain prime sur un bout libre, comme tout exutoire dessiné) */
function gardeInfiltration(){
  let n = 0, drains = 0, sources = 0, atteintes = 0, changees = 0, avecExu = 0, auDela = 0; const ecarts = [], perdus = [], ncPerdues = [];
  for (let g = 1; g <= 40; g++){
    const d = tirage(g), ids = []; let k = 0;
    d.el.forEach(e => { if (e.k === 'ln' && e.t === 'tr' && k++ % 2 === g % 2){ e.p.res = ''; ids.push(e.id); } });
    const dd = copie(d); dd.el.forEach(e => { if (ids.indexOf(e.id) >= 0) e.p.drain = 'infiltration'; }); drains += ids.length;
    ['edl', 'avp'].forEach(mode => { n++;
      const rb = resultat(dd, mode); if (/^exception/.test(rb)){ ecarts.push(g + ' ' + mode + ' : ' + rb); return; }
      const a = V.analyser(copie(d), mode), b = V.analyser(copie(dd), mode);
      Object.keys(b.resObj).forEach(id => { sources++; const ra = a.resObj[id], rd = b.resObj[id], tb = rd.term || [], vers = tb.some(t => t.res === 'DISP'); if (vers) atteintes++;
        if (!ra || uneSource(ra) !== uneSource(rd)){ changees++; if (!vers) ecarts.push(g + ' ' + mode + ' ' + id + ' : ' + (ra ? uneSource(ra) : '?') + ' > ' + uneSource(rd)); }
        if (!vers || !ra) return;
        const ta = ra.term || [], manque = ta.filter(t => !tb.some(u => u.noeud === t.noeud)); if (ta.length) avecExu++;
        /* m129 (Q7 a) : « multiple » si la source atteint un autre exutoire avant le drain ; sinon, elle disperse dans le sol et compte chaque
           exutoire du témoin au-delà du drain (apres) */
        const loin = ta.length > 0 && rd.etat === 'ok' && rd.res === 'DISP' && ta.every(t => (rd.apres || []).some(x => x.res === t.res)); if (loin) auDela++;
        if (manque.length || (ta.length && rd.etat !== 'multiple' && !loin))
          perdus.push(g + ' ' + mode + ' ' + id + ' : ' + uneSource(ra) + ' > ' + uneSource(rd) + (manque.length ? ', perd ' + manque.map(t => t.res + '@' + t.noeud).join(',') : ''));
      });
      const La = V.anomaliesDoc(copie(d), a), Lb = V.anomaliesDoc(copie(dd), b);
      if (V.conclusion(Lb, b) === 'conformes')
        La.filter(x => x.nc && x.st === 'retenue' && !(a.resObj[x.objId] && a.resObj[x.objId].presume)).forEach(x => ncPerdues.push(g + ' ' + mode + ' ' + x.cle + ' (' + V.conclusion(La, a) + ')'));
    });
  }
  R.ok(!ecarts.length && n === 80 && atteintes > 0 && changees > 0, 'g2 garde : un drain d\'infiltration ne change que les sources qui l\'atteignent (' + n + ' analyses, '
    + drains + ' drains, ' + sources + ' sources, dont ' + atteintes + ' l\'atteignent et ' + changees + ' changent) ; écarts : ' + (ecarts.slice(0, 3).join(' ; ') || 'aucun'));
  R.ok(!perdus.length && avecExu > 0 && auDela > 0, 'g2 garde : une source qui atteint un drain d\'infiltration atteint encore chaque exutoire dessiné du témoin et devient « multiple », ou, '
    + 's\'il est au-delà du drain, disperse dans le sol et le compte au-delà (m129, Q7 a) (' + avecExu + ' sources en atteignent un dans le témoin, dont ' + auDela
    + ' au-delà du drain) ; écarts : ' + (perdus.slice(0, 3).join(' ; ') || 'aucun') + (perdus.length > 3 ? ' (' + perdus.length + ' en tout)' : ''));
  R.ok(!ncPerdues.length, 'g2 garde : une conclusion devenue « conformes » ne perd aucune NC retenue du témoin, hors source au réseau seulement présumé ; perdues : '
    + (ncPerdues.slice(0, 3).join(' ; ') || 'aucune') + (ncPerdues.length > 3 ? ' (' + ncPerdues.length + ' en tout)' : ''));
}

/* d16 (m129, Q6 b, décision du 13 nov. 2026) : un drain de collecte dont la sortie n'est pas dessinée et qu'atteint un équipement disperse
   son eau dans le sol, comme un drain d'infiltration (m122) ; la coupure se fait à son bout libre, après tout Tronçon EP qui y mène. Le drain
   (ou le point « Drain » qu'il tient) suit le même tuyau : même rejet, étiquette « Dispersion dans le sol » à l'écran, au PDF et au DXF
   (avec l'analyse ; sans elle, rien ne change). Témoins : drain qu'aucun équipement n'atteint, drain à la sortie dessinée, drain indiqué
   « EU », descente qui atteint aussi le bout libre d'un Tronçon EP : rien ne change */
const DIS = 'Drain d\'infiltration (dispersion dans le sol)';
const ligneDeSrc = (cd, id) => cd.rows.find(r => r.objets.indexOf(id) >= 0);
const etiqDe = (d, id, an) => sur(() => V.texteEtiquette(d.el.find(e => e.id === id), an));
async function dispersionCollecte(){
  /* source s reliée par le tuyau L (réseau res) au raccord J posé au sommet du milieu du drain de collecte T (EP, bouts libres) */
  const vers = (src, res) => doc({o: [['s', src, 0, 8], ['J', 'jonction', 0, 0]], l: [['L', 'tr', res, '', ['s', 'J']], ['T', 'tr', 'EP', '', [[-5, 0], 'J', [5, 0]], 0, DC]]});
  [['descente posée sur le 1er sommet du drain', doc({o: [['s', 'descente', 0, 0]], l: [['T', 'tr', 'EP', '', ['s', [10, 0]], 0, DC]]})],
    ['descente → Tronçon EP → raccord au sommet du milieu du drain', vers('descente', 'EP')]].forEach(([nom, d]) => {
    const k = juge(d), cd = cdDe(d), rs = ligneDeSrc(cd, 's'), rt = ligneDrain(cd), es = sur(() => V.etatSource(copie(d), k.an, k.L, 'edl', 's'));
    const et = [etiqDe(d, 'T', k.an), etiqDe(d, 'T')];
    R.ok(k.et === 's=ok:DISP T=ok:DISP' && k.an.resObj.s.presume === false && k.an.resObj.T.presume === false && !k.a.length && k.c === 'conformes' && !k.manque.length,
      'd16 ' + nom + ' : s=ok:DISP et T=ok:DISP, non présumés, aucune anomalie, « conformes », rien à compléter (obtenu ' + txtJuge(k)
      + (k.manque.length ? ' ; à compléter : ' + k.manque.join(' ; ') : '') + ')');
    R.ok(!!es && es.cls === 'ok' && es.txt === 'Rejet : dispersion dans le sol' && !!rs && rs.conforme === 'oui' && rs.libs.join(' ; ') === DIS && cd.epRecup.infil === true
      && !!rt && rt.nb === 1 && rt.conforme === 'oui' && rt.libs.join(' ; ') === DIS,
      'd16 ' + nom + ' : fiche « Rejet : dispersion dans le sol » ; au constat, la descente et « Drain » conformes, « ' + DIS + ' », case « Infiltration diffuse » (obtenu '
      + JSON.stringify(es) + ' ; descente ' + (rs ? JSON.stringify({libs: rs.libs, conforme: rs.conforme}) : 'sans ligne') + ' ; ' + luLigne(rt) + ', ouvrages EP ' + JSON.stringify(cd.epRecup) + ')');
    R.ok(et[0] === 'Dispersion dans le sol' && et[1] === '', 'd16 ' + nom + ' : étiquette du drain « Dispersion dans le sol » avec l\'analyse ; sans elle, aucune, comme avant (obtenu '
      + JSON.stringify(et) + ')');
  });
  /* WC : rejet au sol, non conforme ; le drain suit le même tuyau */
  const dw = vers('wc', 'EU'), kw = juge(dw), rw = cdDe(dw).rows.find(r => r.id === 'wc');
  R.ok(kw.et === 's=ok:DISP T=ok:DISP' && memesA(kw.a, [['eu-sol:s', true, 'WC : rejet au sol (infiltration)']]) && kw.c === 'non_conformes' && !!rw && rw.conforme === 'non'
    && etiqDe(dw, 'T', kw.an) === 'Dispersion dans le sol',
    'd16 WC → Tronçon EU → drain de collecte à bouts libres : s=ok:DISP, « WC : rejet au sol (infiltration) » non conforme ; le drain suit le même tuyau (T=ok:DISP, étiquette '
    + '« Dispersion dans le sol ») (obtenu ' + txtJuge(kw) + ' ; étiquette ' + JSON.stringify(etiqDe(dw, 'T', kw.an)) + ')');
  /* point « Drain » posé sur le 1er sommet : il suit le drain qui le tient ; une seule ligne « Drain » */
  const dp = doc({o: [['P', 'drain', 0, 0], ['s', 'descente', 5, 8], ['J', 'jonction', 5, 0]], l: [['L', 'tr', 'EP', '', ['s', 'J']], ['T', 'tr', 'EP', '', ['P', 'J', [10, 0]], 0, {drain: 'collecte'}]]});
  const kp = juge(dp), rp = ligneDrain(cdDe(dp));
  R.ok(kp.et === 'P=ok:DISP s=ok:DISP' && !kp.a.length && kp.c === 'conformes' && !!rp && rp.nb === 1 && rp.conforme === 'oui' && rp.libs.join(' ; ') === DIS
    && etiqDe(dp, 'T', kp.an) === 'Dispersion dans le sol',
    'd16 point « Drain » sur le 1er sommet du drain, descente au sommet du milieu : P=ok:DISP et s=ok:DISP, « conformes », une ligne « Drain » « ' + DIS + ' », étiquette du drain '
    + '« Dispersion dans le sol » (obtenu ' + txtJuge(kp) + ' ; ' + luLigne(rp) + ' ; étiquette ' + JSON.stringify(etiqDe(dp, 'T', kp.an)) + ')');
  /* écran, plan PDF et DXF, étiquette placée (lab nul) ; témoin : le drain seul n'en a pas */
  const dl = vers('descente', 'EP'), tl = unTrace(DROIT, 'EP', '', DC); dl.el.find(e => e.id === 'T').lab = null; tl.el[0].lab = null;
  const vu = d => dessiner(d, 40, [0, 4]).textes.some(t => t.t === 'Dispersion dans le sol'), dx = d => dxf(d).ents.some(q => q.type === 'TEXT' && q.c['1'] === 'Dispersion dans le sol');
  const pl = await pdf(dl, {mode: 'edl'}), pt = await pdf(tl, {mode: 'edl'}), aupdf = p => p.txt.some(t => t.indexOf('Dispersion dans le sol') >= 0);
  const r = [vu(dl), aupdf(pl), dx(dl), vu(tl), aupdf(pt), dx(tl)];
  R.ok(!pl.err.length && !pt.err.length && r.join() === 'true,true,true,false,false,false',
    'd16 étiquette « Dispersion dans le sol » du drain atteint par la descente, à l\'écran, au plan PDF et au DXF ; témoin : le drain seul n\'en a nulle part (obtenu ' + r.join(', ')
    + (pl.err.length || pt.err.length ? ' ; ' + pl.err.concat(pt.err).join(' | ') : '') + ')');
  /* témoins : rien ne change */
  const t1 = unTrace(DROIT, 'EP', '', DC), k1 = juge(t1);
  const t2 = doc({o: [['s', 'descente', 0, 0], ['B', 'boite', 10, 0, {res: 'EP'}]], l: [['T', 'tr', 'EP', '', ['s', [5, 0], 'B'], 0, DC]]}), k2 = juge(t2);
  R.ok(k1.et === 'T=ok:EP' && k1.an.resObj.T.presume === true && etiqDe(t1, 'T', k1.an) === '' && k2.et === 's=ok:EP T=ok:EP' && !k2.an.resObj.s.presume && !k2.an.resObj.T.presume
    && etiqDe(t2, 'T', k2.an) === '',
    'd16 témoins : un drain qu\'aucun équipement n\'atteint reste T=ok:EP présumé (Q3 b) ; un drain dont la sortie est dessinée (boîte EP) garde s=ok:EP et T=ok:EP ; ni l\'un ni '
    + 'l\'autre n\'a d\'étiquette (obtenu ' + txtJuge(k1) + ' ; ' + txtJuge(k2) + ')');
  const t3 = doc({o: [['s', 'descente', 0, 0]], l: [['T', 'tr', 'EU', '', ['s', [10, 0]], 0, DC]]}), k3 = juge(t3);
  R.ok(k3.et === 's=ok:EU T=ok:EU' && memesA(k3.a, [['ep-eu:s', true, 'Descente EP : rejet au réseau EU (présumé)'], ['ep-eu:T', true, 'Drain : rejet au réseau EU (présumé)']])
    && etiqDe(t3, 'T', k3.an) === '',
    'd16 témoin : un drain de collecte indiqué « EU » garde son réseau présumé (s et T=ok:EU, « rejet au réseau EU (présumé) », NC), sans étiquette (obtenu ' + txtJuge(k3) + ')');
  const t4 = doc({o: [['s', 'descente', 0, 8], ['R', 'regard', 0, 0]], l: [['L', 'tr', 'EP', '', ['s', 'R']], ['T', 'tr', 'EP', '', ['R', [10, 0]], 0, DC], ['Q', 'tr', 'EP', '', ['R', [-10, 0]]]]});
  const k4 = juge(t4);
  R.ok(k4.et === 's=ok:EP T=ok:EP' && k4.an.resObj.s.presume === true && k4.an.resObj.T.presume === true && etiqDe(t4, 'T', k4.an) === '',
    'd16 témoin : une descente qui atteint le bout libre du drain et celui d\'un Tronçon EP garde le réseau EP présumé, le drain aussi, sans étiquette (obtenu ' + txtJuge(k4) + ')');
  /* drain dont la sortie est dessinée (regard) vers un second drain à bouts libres : il suit le rejet (dispersion dans le sol), sans
     l'étiquette, que porte le seul drain dont le bout libre disperse */
  const t5 = doc({o: [['s', 'descente', 0, 0], ['R', 'regard', 10, 0]], l: [['D1', 'tr', 'EP', '', ['s', [5, 0], 'R'], 0, DC], ['D2', 'tr', 'EP', '', ['R', [15, 0], [20, 0]], 0, DC]]});
  const k5 = juge(t5), e5 = [etiqDe(t5, 'D1', k5.an), etiqDe(t5, 'D2', k5.an)];
  R.ok(k5.et === 's=ok:DISP D1=ok:DISP D2=ok:DISP' && !k5.a.length && k5.c === 'conformes' && e5[0] === '' && e5[1] === 'Dispersion dans le sol',
    'd16 descente → drain D1 → regard → drain D2 à bouts libres : s, D1 et D2 dispersent (ok:DISP), « conformes » ; étiquette sur D2 seul, dont le bout libre disperse (obtenu '
    + txtJuge(k5) + ' ; étiquettes ' + JSON.stringify(e5) + ')');
  /* point « Drain » que le drain ne tient pas, relié par un tuyau au raccord du milieu (choix [p]) : il suit le drain, comme celui qu'il
     tient. Seul, il garde le réseau EP présumé (Q3 b, témoin) ; avec une descente qui disperse au bout du drain, il disperse aussi */
  const t6 = des => doc({o: [['P', 'drain', 0, 8], ['J', 'jonction', 0, 0]].concat(des ? [['s', 'descente', 3, 0]] : []),
    l: [['L', 'tr', '', '', ['P', 'J']], ['T', 'tr', 'EP', '', [[-5, 0], 'J'].concat(des ? ['s'] : [], [[5, 0]]), 0, DC]]});
  const k6 = juge(t6(false)), k7 = juge(t6(true));
  R.ok(k6.et === 'P=ok:EP T=ok:EP' && k6.an.resObj.P.presume === true && k6.an.resObj.T.presume === true && !k6.a.length && etiqDe(t6(false), 'T', k6.an) === '',
    'd16 témoin : point « Drain » relié par un tuyau au milieu du drain, sans équipement : P et T gardent le réseau EP présumé, sans étiquette (obtenu ' + txtJuge(k6) + ')');
  R.ok(k7.et === 'P=ok:DISP s=ok:DISP T=ok:DISP' && !k7.a.length && k7.c === 'conformes' && etiqDe(t6(true), 'T', k7.an) === 'Dispersion dans le sol',
    'd16 point « Drain » relié par un tuyau au milieu du drain, descente posée sur le drain : P, s et T dispersent, « conformes », étiquette du drain (obtenu ' + txtJuge(k7) + ')');
  /* avant-projet : une source qui disperse au bout libre d'un drain de collecte n'a pas d'exutoire dessiné ; chaque bout libre qui porte un
     réseau est un bout où l'eau disperse (au réseau « Déduit », il prend celui du tronçon qui y mène), jamais une « sortie laissée libre à
     côté de l'exutoire dessiné ». Tuyau EU ou unitaire vers un drain « Déduit », puis les drains eux-mêmes (Tronçon unitaire entre deux
     drains « Déduit ») ; témoin : une vraie sortie EU laissée libre au regard, à côté d'une boîte EP dessinée, reste relevée */
  const slDe = an => an.controles.filter(x => /^sortielibre:/.test(x.cle)).map(x => x.cle), libreAuPdf = p => p.txt.some(t => /laissées? libres?|garde (une|des) sortie/.test(t));
  const luAvp = (an, p) => Object.keys(an.resObj).map(id => { const r = an.resObj[id]; return id + '=' + r.etat + ':' + (r.res || '') + (r.presume ? ' (présumé)' : '') + (r.sortiesLibres ? ' SL[' + r.sortiesLibres + ']' : ''); }).join(' ')
    + ' ; contrôles ' + (slDe(an).join(', ') || 'aucune sortie libre') + ' ; PDF : ' + (p.txt.filter(t => /laissée|travaux/i.test(t)).join(' | ') || 'rien') + (p.err.length ? ' ; ' + p.err.join(' | ') : '');
  for (const [src, res] of [['descente', 'EU'], ['descente', 'UN'], ['wc', 'EU']]){
    const d = doc({o: [['s', src, 0, 8], ['J', 'jonction', 0, 0]], l: [['L', 'tr', res, '', ['s', 'J']], ['T', 'tr', '', '', [[-5, 0], 'J', [5, 0]], 0, DC]]});
    const an = V.analyser(copie(d), 'avp'), r = an.resObj.s, p = await pdf(d, {mode: 'avp'});
    const fin = src === 'wc' ? /^Reste après travaux : WC : rejet au sol \(infiltration\)$/ : /ne fait plus apparaître d'anomalie de raccordement/;
    R.ok(!!r && r.etat === 'ok' && r.res === 'DISP' && !r.presume && !r.sortiesLibres && !slDe(an).length && !p.err.length && !libreAuPdf(p) && p.txt.some(t => fin.test(t)),
      'd16 avant-projet, ' + (src === 'wc' ? 'WC' : 'descente') + ' → Tronçon ' + res + ' → drain de collecte « Déduit » à bouts libres : s=ok:DISP, non présumé, aucune sortie laissée libre '
      + '(contrôle, plan PDF), ' + (src === 'wc' ? '« Reste après travaux : WC : rejet au sol (infiltration) »' : '« Après travaux, le dessin ne fait plus apparaître d\'anomalie de raccordement »')
      + ' (obtenu ' + luAvp(an, p) + ')');
  }
  const t8 = doc({o: [['s', 'descente', 0, 8], ['J1', 'jonction', 0, 0], ['J2', 'jonction', 10, 0], ['J3', 'jonction', 10, 10]],
    l: [['L', 'tr', 'EP', '', ['s', 'J1']], ['D1', 'tr', '', '', [[-5, 0], 'J1', 'J2', [15, 0]], 0, DC], ['U', 'tr', 'UN', '', ['J2', 'J3']], ['D2', 'tr', '', '', [[5, 10], 'J3', [15, 10]], 0, DC]]});
  const a8 = V.analyser(copie(t8), 'avp'), p8 = await pdf(t8, {mode: 'avp'});
  R.ok(['s', 'D1', 'D2'].every(id => !!a8.resObj[id] && a8.resObj[id].etat === 'ok' && a8.resObj[id].res === 'DISP' && !a8.resObj[id].sortiesLibres) && !slDe(a8).length && !p8.err.length && !libreAuPdf(p8),
    'd16 avant-projet, descente → Tronçon EP → drain D1 « Déduit » → Tronçon unitaire → drain D2 « Déduit » : s, D1 et D2 dispersent, aucune sortie laissée libre (contrôle, plan PDF) (obtenu '
    + luAvp(a8, p8) + ')');
  const t9 = doc({o: [['s', 'descente', 0, 0], ['R', 'regard', 5, 0], ['B', 'boite', 10, 0, {res: 'EP'}]], l: [['A', 'tr', 'EP', '', ['s', 'R', 'B']], ['L', 'tr', 'EU', '', ['R', [5, -10]]]]});
  const a9 = V.analyser(copie(t9), 'avp'), p9 = await pdf(t9, {mode: 'avp'});
  R.ok(slDe(a9).join() === 'sortielibre:s' && !p9.err.length && libreAuPdf(p9),
    'd16 témoin, avant-projet : une sortie EU laissée libre au regard, à côté de la boîte EP dessinée, reste relevée (contrôle et plan PDF) (obtenu ' + luAvp(a9, p9) + ')');
}

/* d17 (m129, Q7 a) : drain d'infiltration qui atteint aussi un autre exutoire. La source disperse dans le sol (le drain compte pour un), et
   chaque exutoire que le drain atteint au-delà (tuyau parti d'un de ses sommets, ouvrage qu'il tient) compte avec son jugement, sa règle et
   sa case (résultat : apres) ; « multiple » seulement quand la source atteint un autre exutoire avant le drain (bifurcation), et le message
   ne cite que ceux-là. Le trop-plein d'un puisard ou d'une infiltration au sol est lu de même depuis m145 (D11 : « par le trop-plein ») */
async function auDelaDrain(){
  const J = (id, x, y) => [id, 'jonction', x, y || 0], apres = (k, id) => ((k.an.resObj[id] || {}).apres || []).map(x => x.res).join(',');
  /* source posée sur le 1er sommet du drain ; dernier : son dernier sommet ; o : objets ajoutés ; Q : tuyau parti du dernier sommet */
  const auBout = (src, dernier, o, Q) => doc({o: [['s', src, 0, 0]].concat(o), l: [['T', 'tr', '', '', ['s', [5, 0], dernier], 0, INFIL]].concat(Q ? [Q] : [])});
  const boite = (res, src) => auBout(src || 'descente', 'J2', [J('J2', 10), ['B', 'boite', 20, 0, {res}]], ['Q', 'tr', '', '', ['J2', 'B']]);
  [['trop-plein vers une boîte EP', boite('EP'), 'EP', [], 'conformes', 'oui', 'gout_av', 'Rejet : dispersion dans le sol et, au-delà du drain, réseau EP départemental'],
    ['trop-plein vers une boîte EU', boite('EU'), 'EU', [['ep-eu:s', true, 'Descente EP : rejet au réseau EU']], 'non_conformes', 'non', 'gout_av'],
    ['puits sur le dernier sommet du drain', auBout('descente', 'P', [['P', 'puits', 10, 0]]), 'PUITS', [['ep-puits:s', true, 'Descente EP : rejet dans un puits']], 'non_conformes', '', 'gout_av'],
    ['WC, trop-plein vers une boîte EP', boite('EP', 'wc'), 'EP', [['eu-sol:s', true, 'WC : rejet au sol (infiltration)'], ['eu-ep:s', true, 'WC : rejet au réseau EP']], 'non_conformes', 'non', 'wc']
  ].forEach(([nom, d, ap, anos, c, conf, row, fiche]) => {
    const k = juge(d), cd = cdDe(d), rl = cd.rows.find(r => r.id === row), es = sur(() => V.etatSource(copie(d), k.an, k.L, 'edl', 's'));
    R.ok(k.et === 's=ok:DISP' && apres(k, 's') === ap && memesA(k.a, anos) && k.c === c && !!rl && rl.conforme === conf && (row === "wc" ? !cd.epRecup.infil : cd.epRecup.infil === true)
      && (!fiche || rl.libs.join(" ; ") === DIS + " ; Réseau EP départemental")
      && !!es && /^Rejet : dispersion dans le sol et, au-delà du drain, /.test(es.txt) && (!fiche || (es.txt === fiche && es.cls === 'ok')),
      'd17 ' + nom + ' : s=ok:DISP, au-delà du drain ' + ap + ', ' + (anos.map(a => '« ' + a[2] + ' »').join(', ') || 'aucune anomalie') + ', « ' + c + ' » ; au constat, conforme « '
      + conf + ' », case « Infiltration diffuse » pour la descente' + (fiche ? ' (« ' + DIS + ' », « Réseau EP départemental »)' : '') + ' ; fiche « Rejet : dispersion dans le sol et, au-delà du drain, … » (obtenu ' + txtJuge(k) + ' ; au-delà ' + apres(k, 's')
      + ' ; constat ' + (rl ? JSON.stringify({libs: rl.libs, non: rl.non, conforme: rl.conforme}) : 'sans ligne') + ', ouvrages EP ' + JSON.stringify(cd.epRecup) + ' ; fiche ' + JSON.stringify(es) + ')');
  });
  /* page 2 du plan PDF : le rejet constaté nomme ce que le drain atteint au-delà */
  const p2 = await pdf(boite('EU'), {mode: 'edl'}), t2 = p2.txt.join(' ');
  R.ok(!p2.err.length && t2.indexOf('au-delà du') >= 0, 'd17 page 2 du plan PDF : le rejet constaté de la descente dit « au-delà du drain »' + (p2.err.length ? ' (' + p2.err.join(' | ') + ')' : ''));
  /* bifurcation avant le drain : la descente atteint aussi une boîte EP par un autre tuyau, « multiple » (DISP, EP) ; avec de plus un
     trop-plein vers une boîte EU au-delà du drain, le message ne cite que les exutoires atteints avant lui */
  const bif = trop => doc({o: [['s', 'descente', 0, 8], J('J0', 0, 4), J('J', 0, 0), ['B', 'boite', 10, 4, {res: 'EP'}]].concat(trop ? [J('J2', 10), ['B2', 'boite', 20, 0, {res: 'EU'}]] : []),
    l: [['L', 'tr', '', '', ['s', 'J0']], ['L1', 'tr', '', '', ['J0', 'J']], ['L2', 'tr', '', '', ['J0', 'B']], ['T', 'tr', '', '', ['J', [5, 0], trop ? 'J2' : [10, 0]], 0, INFIL]]
      .concat(trop ? [['Q', 'tr', '', '', ['J2', 'B2']]] : [])});
  [false, true].forEach(trop => {
    const k = juge(bif(trop)), m = k.an.controles.find(x => x.cle === 'multi:s');
    R.ok(multiple(k, 's', 'DISP,EP') && !k.a.length && k.c === 'incomplet' && !!m && !/EU/.test(m.txt) && !k.an.resObj.s.apres,
      'd17 bifurcation avant le drain (tuyau vers une boîte EP)' + (trop ? ', trop-plein vers une boîte EU au-delà du drain' : '') + ' : s=multiple (DISP, EP), « incomplet », message '
      + 'sans le réseau EU (obtenu ' + txtJuge(k) + (m ? ' ; « ' + m.txt + ' »' : '') + ')');
  });
  /* autre destination aux EP « à arbitrer » au-delà du drain : son anomalie à arbitrer et le contrôle, comme si la descente y allait */
  const dx = auBout('descente', 'J2', [J('J2', 10), ['X', 'exutoire', 20, 0, {nom: 'Mare Fictive', ab: 'MF', art: 'la', ep: 'arbitrer', cst: 'autre'}]], ['Q', 'tr', '', '', ['J2', 'X']]);
  const kx = juge(dx), ax = kx.L.find(a => a.cle === 'ep-exu:s');
  R.ok(kx.et === 's=ok:DISP' && /^X:/.test(apres(kx, 's')) && !!ax && ax.st === 'arbitrer' && kx.ctl.indexOf('exuarbitrer:s') >= 0 && kx.c === 'exu',
    'd17 autre destination aux EP « à arbitrer » au-delà du drain : s=ok:DISP, son anomalie à arbitrer, le contrôle « … à arbitrer », « exu » (obtenu ' + txtJuge(kx) + ')');
  /* exutoires posés l'un derrière l'autre sur le drain : le drain ne s'arrête pas au premier, chacun compte avec sa règle (un exutoire tenu
     n'est pas traversé, un lien le saute) */
  const tenus = (o, pts, Q) => doc({o: [['s', 'descente', 0, 0]].concat(o), l: [['T', 'tr', '', '', ['s'].concat(pts), 0, INFIL]].concat(Q ? [Q] : [])});
  const PUITS = ['ep-puits:s', true, 'Descente EP : rejet dans un puits'], EU = ['ep-eu:s', true, 'Descente EP : rejet au réseau EU'];
  [['boîte EP (sommet 1), puits (sommet 2)', tenus([['B', 'boite', 10, 0, {res: 'EP'}], ['P', 'puits', 20, 0]], ['B', 'P']), 'EP,PUITS', [PUITS]],
    ['puisard (sommet 1), puits (sommet 2)', tenus([['K', 'puisard', 10, 0], ['P', 'puits', 20, 0]], ['K', 'P']), 'INF,PUITS', [PUITS]],
    ['boîte EP (sommet 1), boîte EU (sommet 2)', tenus([['B', 'boite', 10, 0, {res: 'EP'}], ['B2', 'boite', 20, 0, {res: 'EU'}]], ['B', 'B2']), 'EP,EU', [EU]],
    ['boîte EP (sommet 1), raccord (sommet 2), trop-plein vers une boîte EU', tenus([['B', 'boite', 10, 0, {res: 'EP'}], J('J2', 20), ['B2', 'boite', 30, 0, {res: 'EU'}]], ['B', 'J2'],
      ['Q', 'tr', '', '', ['J2', 'B2']]), 'EP,EU', [EU]]
  ].forEach(([nom, d, ap, anos]) => {
    const k = juge(d), vus = apres(k, 's').split(',').sort().join(',');
    R.ok(k.et === 's=ok:DISP' && vus === ap && memesA(k.a, anos) && k.c === 'non_conformes',
      'd17 ' + nom + ' : le drain ne s\'arrête pas au premier exutoire ; s=ok:DISP, au-delà ' + ap + ', ' + anos.map(a => '« ' + a[2] + ' »').join(', ') + ', « non_conformes » (obtenu '
      + txtJuge(k) + ' ; au-delà ' + apres(k, 's') + ')');
  });
  /* deux autres destinations ou plus au-delà du drain : leurs anomalies auraient la même clé (ep-exu, une par source) et une seule
     compterait ; la source reste « multiple » (DISP et les deux), « incomplet », comme avant m129 (décision D5), jamais « reserves »,
     « conformes » ni une NC qui en oublie une. Par deux trop-pleins partis du dernier sommet, ou posées sur les sommets 1 et 2 */
  const DST = (nom, ep) => ({nom, ab: nom.slice(0, 2), art: 'la', ep, cst: 'autre'});
  const deux = (forme, e1, e2) => forme === 'trop'
    ? doc({o: [['s', 'descente', 0, 0], J('J2', 10), ['E1', 'exutoire', 20, 0, DST('Étang Fictif', e1)], ['E2', 'exutoire', 10, 10, DST('Mare Fictive', e2)]],
      l: [['T', 'tr', '', '', ['s', [5, 0], 'J2'], 0, INFIL], ['Q', 'tr', '', '', ['J2', 'E1']], ['Q2', 'tr', '', '', ['J2', 'E2']]]})
    : doc({o: [['s', 'descente', 0, 0], ['E1', 'exutoire', 10, 0, DST('Étang Fictif', e1)], ['E2', 'exutoire', 20, 0, DST('Mare Fictive', e2)]],
      l: [['T', 'tr', '', '', ['s', 'E1', 'E2'], 0, INFIL]]});
  ['trop', 'tenu'].forEach(forme => [['reserve', 'nc'], ['reserve', 'arbitrer'], ['arbitrer', 'reserve'], ['conforme', 'nc']].forEach(([e1, e2]) => {
    const k = juge(deux(forme, e1, e2)), r = k.an.resObj.s;
    R.ok(!!r && r.etat === 'multiple' && r.nets.length === 3 && r.nets.indexOf('DISP') >= 0 && r.nets.filter(x => /^X:/.test(x)).length === 2 && !r.apres
      && k.ctl.indexOf('multi:s') >= 0 && k.c === 'incomplet' && !k.L.some(a => /^ep-exu:/.test(a.cle)),
      'd17 deux autres destinations au-delà du drain (' + (forme === 'trop' ? 'deux trop-pleins' : 'posées sur les sommets 1 et 2') + ', ' + e1 + ' puis ' + e2 + ') : s=multiple '
      + '(DISP et les deux), sans r.apres, contrôle « relié à plusieurs réseaux », « incomplet », aucune anomalie de destination (obtenu ' + txtJuge(k)
      + (r ? ' ; réseaux ' + (r.nets || []).join(', ') + ' ; au-delà ' + apres(k, 's') : '') + ')');
  }));
  /* m145 (D11) : le trop-plein d'un puisard ou d'une infiltration au sol est lu (jusqu'à m144, témoins : non lu, « conformes ») */
  [['puisard', 'INF'], ['infiltration', 'SOL']].forEach(([t, code]) => {
    const k = juge(doc({o: [['s', 'descente', 0, 8], ['P', t, 0, 0], ['B', 'boite', 10, 0, {res: 'EU'}]], l: [['L', 'tr', '', '', ['s', 'P']], ['Q', 'tr', '', '', ['P', 'B']]]}));
    R.ok(k.et === 's=ok:' + code && apres(k, 's') === 'EU' && k.an.resObj.s.apresPar === 'tp' && memesA(k.a, [['ep-eu:s', true, 'Descente EP : rejet au réseau EU']]) && k.c === 'non_conformes',
      'd17 trop-plein ' + (t === 'puisard' ? 'd\'un puisard' : 'd\'une infiltration au sol') + ' vers une boîte EU, lu (m145) : s=ok:' + code + ', au-delà EU par le trop-plein, '
      + '« Descente EP : rejet au réseau EU » NC, « non_conformes » (obtenu ' + txtJuge(k) + ' ; au-delà ' + apres(k, 's') + ' par ' + k.an.resObj.s.apresPar + ')');
  });
}

/* d18 (m142, décision D8 de la conception v1.7.2 ; réponse drain-infiltration-dessin du 16 nov. 2026 : « Tenir compte du réseau, si
   uniquement des EU alors drain en rouge, si au moins un EP alors vert ») : couleur du drain d'infiltration d'après les eaux qu'il reçoit
   (an.eauxDrains : pour chaque drain atteint, le nombre de sources EU et EP) */
const EU = V.RES.EU.rgb.join(','), TXT_EU = V.TXT_RES.EU;
const eaux = an => an.eauxDrains === undefined ? 'absent' : JSON.stringify(an.eauxDrains);
const rlDe = (d, id, an) => sur(() => V.resLigne(d.el.find(e => e.id === id), an));
/* WC s à 8 m du raccord J, premier sommet du drain T de 10 m (vers [10, 0]) : rien d'autre près du drain, pour son peigne */
const wcAuBout = () => doc({o: [['s', 'wc', 0, 8], ['J', 'jonction', 0, 0]], l: [['L', 'tr', '', '', ['s', 'J']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
async function eauxDrain(){
  /* WC seul : EU seules, rouge (v1.7.1 : vert) ; sans analyse, vert */
  const dw = versDrain('wc'), aw = V.analyser(copie(dw), 'edl'), rw = [rlDe(dw, 'T', aw), rlDe(dw, 'T', null)];
  R.ok(eaux(aw) === '{"T":{"EU":1,"EP":0}}' && rw.join() === 'EU,EP',
    'd18 WC → tronçon → drain d\'infiltration : an.eauxDrains {T: {EU: 1, EP: 0}}, resLigne EU, rouge (v1.7.1 : EP) ; sans analyse, EP (obtenu ' + eaux(aw) + ' ; ' + rw.join(', ') + ')');
  /* WC et descente sur le même drain : vert dès un EP ; le constat ne change pas (S5 a : chaque source garde son libellé) */
  const d2 = doc({o: [['s', 'wc', 0, 8], ['d', 'descente', 3, 8], ['J', 'jonction', 0, 0], ['K', 'jonction', 3, 0]],
    l: [['L', 'tr', '', '', ['s', 'J']], ['M', 'tr', '', '', ['d', 'K']], ['T', 'tr', '', '', [[-5, 0], 'J', 'K', [5, 0]], 0, INFIL]]});
  const a2 = V.analyser(copie(d2), 'edl'), c2 = V.constatDeduit(copie(d2), V.analyser(copie(d2), 'edl')), lw = c2.rows.find(r => r.id === 'wc'), ld = c2.rows.find(r => r.id === 'gout_av');
  const lu = r => r ? JSON.stringify({codes: r.codes, oks: r.oks, libs: r.libs, conforme: r.conforme}) : 'ligne absente';
  R.ok(eaux(a2) === '{"T":{"EU":1,"EP":1}}' && rlDe(d2, 'T', a2) === 'EP',
    'd18 WC et descente sur le même drain : {T: {EU: 1, EP: 1}}, resLigne EP, vert (obtenu ' + eaux(a2) + ' ; ' + rlDe(d2, 'T', a2) + ')');
  R.ok(!!lw && JSON.stringify(lw.codes) === '["MILIEU"]' && JSON.stringify(lw.oks) === '[false]' && lw.libs.join(' ; ') === 'Drain d\'infiltration : rejet au sol (milieu naturel)'
    && lw.conforme === 'non' && !!ld && JSON.stringify(ld.codes) === '[""]' && JSON.stringify(ld.oks) === '[true]' && ld.libs.join(' ; ') === DIS && ld.conforme === 'oui'
    && JSON.stringify(c2.epRecup) === '{"infil":true}',
    'd18 libellés inchangés (S5 a), sur ce drain vert : WC « Drain d\'infiltration : rejet au sol (milieu naturel) », MILIEU, non conforme ; descente « ' + DIS + ' », sans code, '
    + 'conforme, case « Infiltration diffuse » (obtenu WC ' + lu(lw) + ' ; descente ' + lu(ld) + ' ; ouvrages EP ' + JSON.stringify(c2.epRecup) + ')');
  /* descente seule ; drain seul (rien n'est écrit dans l'analyse, état des lieux ou avant-projet) ; projet */
  const dd = versDrain('descente'), ad = V.analyser(copie(dd), 'edl'), ds = unTrace(DROIT, '', '', INFIL), as = V.analyser(copie(ds), 'edl'), asp = V.analyser(copie(ds), 'avp');
  const r3 = [rlDe(dd, 'T', ad), rlDe(ds, 'T', as), rlDe(ds, 'T', asp)];
  R.ok(eaux(ad) === '{"T":{"EU":0,"EP":1}}' && eaux(as) === 'absent' && eaux(asp) === 'absent' && eaux(asp.ref) === 'absent' && r3.join() === 'EP,EP,EP',
    'd18 descente seule : {T: {EU: 0, EP: 1}}, EP ; drain qu\'aucune source n\'atteint : an.eauxDrains absent (état des lieux et avant-projet), EP (obtenu '
    + [eaux(ad), eaux(as), eaux(asp), eaux(asp.ref)].join(' ; ') + ' ; ' + r3.join(', ') + ')');
  const dp = doc({o: [['s', 'wc', 0, 8], ['J', 'jonction', 0, 0]], l: [['L', 'tr', '', 'projet', ['s', 'J']], ['T', 'tr', '', 'projet', [[-5, 0], 'J', [5, 0]], 0, INFIL]]});
  const ap = V.analyser(copie(dp), 'avp');
  R.ok(eaux(ap) === '{"T":{"EU":1,"EP":0}}' && rlDe(dp, 'T', ap) === 'PRJ',
    'd18 drain « projet » que le WC atteint au plan d\'avant-projet : {T: {EU: 1, EP: 0}}, mais resLigne PRJ, comme tout projet (obtenu ' + eaux(ap) + ' ; ' + rlDe(dp, 'T', ap) + ')');
  /* drain de collecte compté : une source EP [p] ; témoin : sans lui, le WC seul fait un drain rouge */
  const coll = (avecC, avecW) => doc({o: [['K', 'regard', 0, 8], ['J', 'jonction', 0, 0]].concat(avecW ? [['w', 'wc', 3, 8], ['J2', 'jonction', 3, 0]] : []),
    l: (avecC ? [['C', 'tr', 'EP', '', [[-6, 8], 'K'], 0, DC]] : []).concat([['L', 'tr', '', '', ['K', 'J']]], avecW ? [['M', 'tr', '', '', ['w', 'J2']]] : [],
      [['I', 'tr', '', '', avecW ? [[-5, 0], 'J', 'J2', [5, 0]] : [[-5, 0], 'J', [5, 0]], 0, INFIL]])});
  const k1 = coll(true, false), b1 = V.analyser(copie(k1), 'edl'), k2 = coll(true, true), b2 = V.analyser(copie(k2), 'edl'), k3 = coll(false, true), b3 = V.analyser(copie(k3), 'edl');
  const r4 = [rlDe(k1, 'I', b1), rlDe(k2, 'I', b2), rlDe(k3, 'I', b3)];
  R.ok(eaux(b1) === '{"I":{"EU":0,"EP":1}}' && eaux(b2) === '{"I":{"EU":1,"EP":1}}' && eaux(b3) === '{"I":{"EU":1,"EP":0}}' && r4.join() === 'EP,EP,EU',
    'd18 drain de collecte compté relié au drain d\'infiltration : une source EP ({I: {EU: 0, EP: 1}}, EP) ; avec un WC aussi, {EU: 1, EP: 1}, EP ; témoin, le WC sans le drain '
    + 'de collecte : EU (obtenu ' + [eaux(b1), eaux(b2), eaux(b3)].join(' ; ') + ' ; ' + r4.join(', ') + ')');
  /* avant-projet [p] : un drain gardé sans source y est vert ; un drain « à supprimer », absent de cette analyse, prend la couleur de l'état
     des lieux (an.ref), comme un tuyau */
  const vp = (stL, stT) => doc({o: [['s', 'wc', 0, 8], ['J', 'jonction', 0, 0]], l: [['L', 'tr', '', stL, ['s', 'J']], ['T', 'tr', '', stT, [[-5, 0], 'J', [5, 0]], 0, INFIL]]});
  const v1 = vp('supprimer', ''), e1 = V.analyser(copie(v1), 'avp'), v2 = vp('', 'supprimer'), e2 = V.analyser(copie(v2), 'avp'), v3 = vp('projet', ''), e3 = V.analyser(copie(v3), 'avp');
  const r5 = [rlDe(v1, 'T', e1), rlDe(v2, 'T', e2), rlDe(v3, 'T', V.analyser(copie(v3), 'edl')), rlDe(v3, 'T', e3)];
  R.ok(eaux(e1) === 'absent' && eaux(e1.ref) === '{"T":{"EU":1,"EP":0}}' && eaux(e2) === 'absent' && eaux(e3) === '{"T":{"EU":1,"EP":0}}' && r5.join() === 'EP,EU,EP,EU',
    'd18 plan d\'avant-projet : tuyau du WC « à supprimer », le drain gardé n\'a plus de source et devient vert [p] ; drain « à supprimer » : rouge de l\'état '
    + 'des lieux, comme un tuyau ; tuyau du WC « projet » : vert à l\'état des lieux, rouge à l\'avant-projet (obtenu ' + [eaux(e1), eaux(e1.ref), eaux(e2), eaux(e3)].join(' ; ') + ' ; ' + r5.join(', ') + ')');
  /* rendus d'un drain rouge : écran (trait, dents, couleur de l'étiquette), plan PDF, DXF, légende ; le texte de l'étiquette ne change pas */
  const dr = wcAuBout(), ar = V.analyser(copie(dr), 'edl');
  const k = peigne(ecran(dr, 40, [5, 4]), pts(DROIT), false, 1e-6, .4);
  R.ok(eaux(ar) === '{"T":{"EU":1,"EP":0}}' && regulier(k.dents, 10, 1, .4, true, css(EU), 1e-6) && k.trait.length > 0 && k.trait.every(t => t.coul === css(EU)) && !k.autres.length,
    'd18 écran, drain relié au seul WC : trait et 10 dents des deux côtés en rouge ' + css(EU) + ' (obtenu ' + eaux(ar) + ' ; trait ' + k.trait.map(t => t.coul).filter((x, i, a) => a.indexOf(x) === i).join(', ')
    + ' ; ' + txtDents(k.dents) + ' ; ' + k.autres.length + ' autre(s))');
  const de = wcAuBout(); de.el.find(e => e.id === 'T').lab = null;
  const te = dessiner(de, 40, [5, 4]).textes.filter(t => t.t === 'Dispersion dans le sol');
  R.ok(te.length === 1 && te[0].coul === TXT_EU && etiqDe(de, 'T', V.analyser(copie(de), 'edl')) === 'Dispersion dans le sol',
    'd18 écran : étiquette « Dispersion dans le sol » (texte inchangé), écrite en rouge ' + TXT_EU + ' (obtenu ' + JSON.stringify(te.map(t => t.coul)) + ')');
  const pp = Object.assign(wcAuBout(), {echelle: 200}); pp.el.find(e => e.id === 'T').lab = null;
  /* l'étiquette est écrite deux fois : d'abord son halo blanc (en contour), puis le texte, de sa couleur : on lit la dernière */
  const {r: rp, pk} = await surPapier(pp, 'edl'), labs = rp.pos.filter(q => q.t === 'Dispersion dans le sol'), lab = labs[labs.length - 1], rgbEU = TXT_EU.slice(1).match(/../g).map(h => parseInt(h, 16)).join(',');
  R.ok(!rp.err.length && !!pk && pk.coul === EU && regulier(pk.dents, 10, 5, 2, true, EU, 1e-6) && !pk.autres.length && !!lab && lab.coul === rgbEU,
    'd18 plan PDF au 1/200 : trait et 10 dents de 2 mm tous les 5 mm, des deux côtés, en ' + EU + ' ; étiquette « Dispersion dans le sol » en ' + rgbEU + ' (obtenu '
    + (pk ? pk.coul + ', ' + txtDents(pk.dents) : 'pas de trait') + ' ; étiquette ' + (lab ? lab.coul : 'absente') + ')' + (rp.err.length ? ' ' + rp.err.join(' | ') : ''));
  const x = dxf(de), P = x.ents.filter(q => q.type === 'POLYLINE' && q.cal === 'VEDE-DRAINS'), Ld = x.ents.filter(q => q.type === 'LINE' && q.cal === 'VEDE-DRAINS');
  const X = x.ents.filter(q => q.type === 'TEXT' && q.c['1'] === 'Dispersion dans le sol');
  R.ok(x.calques['VEDE-DRAINS'] === 3 && P.length === 1 && P[0].c['62'] === '1' && !P[0].c['6'] && Ld.length === 10 && Ld.every(q => q.c['62'] === '1')
    && X.length === 1 && X[0].cal === 'VEDE-ETIQUETTES' && X[0].c['62'] === '1',
    'd18 DXF : polyligne du drain sur VEDE-DRAINS (calque toujours en 3) en couleur 1, en trait plein, ses 10 dents en couleur 1 ; étiquette « Dispersion dans le sol » sur '
    + 'VEDE-ETIQUETTES en couleur 1 (obtenu ' + P.map(q => 'polyligne ' + q.c['62']).join(', ') + ' ; dents ' + Ld.map(q => q.c['62']).filter((v, i, a) => a.indexOf(v) === i).join(', ')
    + ' (' + Ld.length + ') ; ' + (X.map(q => q.cal + '/' + q.c['62']).join(', ') || 'pas d\'étiquette') + ')');
  const lg = await pdf(wcAuBout(), {mode: 'edl'}), f2 = lg.txt.indexOf('Anomalies et préconisations'), p1 = f2 > 0 ? lg.txt.slice(0, f2 - 1) : lg.txt, CEU = 'Canalisation EU (eaux usées)';
  /* le tuyau du WC, sans réseau indiqué : depuis m165 (réponse du 23 nov. 2026 : « Le passer en rouge »), il prend la couleur des eaux
     qu'il porte, comme le drain, et devient rouge ; rien d'autre n'étant vert, la légende n'a plus de ligne « Canalisation EP » (jusqu'à
     m164, témoin : il restait vert, de la couleur de la dispersion dans le sol, et la légende avait cette ligne) */
  const CEP = 'Canalisation EP (eaux pluviales)', rL = rlDe(dr, 'L', ar);
  R.ok(!lg.err.length && p1.indexOf(CEU) >= 0 && p1.indexOf(CEP) < 0 && rL === 'EU' && p1.filter(t => t === 'Drain d\'infiltration').length === 1,
    'd18 légende du plan PDF : « ' + CEU + ' » pour le drain rouge et le tuyau du WC, rouge lui aussi depuis m165 (resLigne EU ; jusqu\'à m164, EP) ; plus de « ' + CEP
    + ' », rien d\'autre n\'étant vert ; « Drain d\'infiltration » une fois, inchangée (obtenu '
    + [p1.indexOf(CEU) >= 0, rL, p1.indexOf(CEP) >= 0, p1.filter(t => t === 'Drain d\'infiltration').length].join(', ') + ')' + (lg.err.length ? ' ' + lg.err.join(' | ') : ''));
  /* témoin regard-suit-exutoire (réponse du 16 nov. 2026) : un regard au tampon béton tenu par un drain rouge reste jugé en EP, en réserve */
  const dg = doc({o: [['s', 'wc', 0, 8], ['R', 'regard', 0, 0, {tampon: 'beton'}]], l: [['L', 'tr', '', '', ['s', 'R']], ['T', 'tr', '', '', ['R', [10, 0]], 0, INFIL]]}), kg = juge(dg);
  R.ok(eaux(kg.an) === '{"T":{"EU":1,"EP":0}}' && rlDe(dg, 'T', kg.an) === 'EU' && kg.an.resPt.R === 'EP'
    && memesA(kg.a, [['tampon:R', false, 'Regard EP : tampon béton'], ['eu-sol:s', true, 'WC : rejet au sol (infiltration)']]),
    'd18 témoin : regard au tampon béton sur le 1er sommet d\'un drain rouge (WC seul) : le regard reste EP, « Regard EP : tampon béton » en réserve ; le WC « rejet au sol », '
    + 'non conforme (obtenu ' + eaux(kg.an) + ' ; drain ' + rlDe(dg, 'T', kg.an) + ', regard ' + kg.an.resPt.R + ' ; ' + txtJuge(kg) + ')');
  /* témoin : une anomalie déjà saisie à la main sur le drain garde son réseau (rien n'est réécrit) */
  const dm = Object.assign(wcAuBout(), {anomManu: [{id: 'M1', objId: 'T', reseau: 'EP', obs: 'Tronçon : présumé cassé ou déboîté', preco: '', nc: true, st: 'retenue'}]});
  const am = V.analyser(copie(dm), 'edl'), m1 = V.anomaliesDoc(copie(dm), am).find(a => a.cle === 'M1');
  R.ok(rlDe(dm, 'T', am) === 'EU' && !!m1 && m1.reseau === 'EP' && dm.anomManu[0].reseau === 'EP',
    'd18 témoin : une anomalie déjà saisie à la main (réseau EP) sur un drain devenu rouge garde son réseau (obtenu drain ' + rlDe(dm, 'T', am) + ', anomalie '
    + (m1 ? m1.reseau : 'absente') + ')');
}

/* d19 (m165, réponse du 23 nov. 2026 : « Le passer en rouge ») : un tuyau sans réseau indiqué qui ne mène qu'à des drains d'infiltration
   prend la couleur des eaux qu'il porte, comme le drain (an.eauxPieces : pour chaque pièce de cette règle, le nombre de sources EU et EP
   dont l'eau y passe pour aller au drain) ; resPiece, resObj, les anomalies, le constat et le regard ne changent pas */
const trie = o => JSON.stringify(Object.keys(o).sort().reduce((x, k) => Object.assign(x, {[k]: o[k]}), {}));
const ePcs = an => an.eauxPieces === undefined ? 'absent' : trie(an.eauxPieces);
const rls = (d, an, ids) => ids.map(id => id + ':' + rlDe(d, id, an)).join(' ');
/* couleurs, sans doublon, des traits de l'écran posés sur le segment [a, b] du croquis (les deux bouts sur lui) */
const coulSur = (tr, a, b) => peigne(tr, pts([a, b]), false, 1e-6, .4).trait.map(t => t.coul).filter((c, i, x) => x.indexOf(c) === i).join(', ') || 'aucun trait';
/* réseau de chaque pièce (resPiece : déduit ou indiqué, réseaux atteints) ; état et rejet de chaque source (resObj) */
const sigP = an => an.pieces.map(p => { const r = an.resPiece[p.id]; return p.id + '=' + r.res + (r.deduit ? '/déduit/' : '/indiqué/') + r.nets.join('+') + (r.contredit ? '/contredit' : ''); }).join(' ');
const sigO = an => Object.keys(an.resObj).map(id => id + '=' + an.resObj[id].etat + (an.resObj[id].res ? ':' + an.resObj[id].res : '')).join(' ');
/* WC s → tuyau L (Ø100, sans réseau, étiquette affichée) → 1er sommet J du drain d'infiltration T de 10 m */
const wcD = () => { const d = wcAuBout(), L = d.el.find(e => e.id === 'L'); L.p.diam = '100'; L.lab = null; return d; };
/* WC s → ouvrage O de type t (fosse, boîte sans réseau, puisard) → raccord J, 1er sommet du drain T ; sens du second tuyau */
const viaO = (t, sens) => doc({o: [['s', 'wc', 0, 12], ['O', t, 0, 6], ['J', 'jonction', 0, 0]],
  l: [['L1', 'tr', '', '', ['s', 'O']], ['L2', 'tr', '', '', ['O', 'J'], sens || 0], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
async function tuyauVersDrain(){
  /* cas principal : la pièce et le tuyau sont EU (rouges), resPiece garde EP déduit (la dispersion dans le sol) */
  const d = wcD(), an = V.analyser(copie(d), 'edl'), pL = an.pieces.find(p => p.id === 'L:0'), rm = sur(() => V.resMorceau(pL, an)), rp = JSON.stringify(an.resPiece['L:0']);
  R.ok(ePcs(an) === '{"L:0":{"EU":1,"EP":0}}' && rm === 'EU' && rls(d, an, ['L', 'T']) === 'L:EU T:EU' && rp === '{"res":"EP","deduit":true,"nets":["EP"],"contredit":false}',
    'd19 WC → tuyau Ø100 sans réseau → drain d\'infiltration : an.eauxPieces {L:0: {EU: 1, EP: 0}}, pièce et tuyau EU (resMorceau, resLigne), rouges comme le drain '
    + '(v1.7.2 : EP) ; resPiece inchangé, EP déduit (obtenu ' + ePcs(an) + ' ; resMorceau ' + rm + ' ; ' + rls(d, an, ['L', 'T']) + ' ; resPiece ' + rp + ')');
  const vu = dessiner(d, 40, [5, 4]), te = vu.textes.filter(t => /Ø100/.test(t.t)), ce = coulSur(vu.traits, [0, 8], [0, 0]);
  R.ok(etiqDe(d, 'L', an) === 'EU Ø100' && te.length === 1 && te[0].t === 'EU Ø100' && te[0].coul === TXT_EU && ce === css(EU),
    'd19 écran : trait du tuyau en rouge ' + css(EU) + ', sans vert ; étiquette « EU Ø100 » écrite en ' + TXT_EU + ' (v1.7.2 : « EP Ø100 », en vert ; obtenu trait ' + ce
    + ' ; étiquette ' + JSON.stringify(te.map(t => [t.t, t.coul])) + ')');
  /* plan PDF au 1/200 : le tuyau de 8 m y fait 40 mm ; l'étiquette est écrite deux fois (halo, puis texte) : on lit la dernière */
  const rq = await pdf(Object.assign(wcD(), {echelle: 200}), {mode: 'edl'}), lq = q => Math.hypot(q.pts[1].x - q.pts[0].x, q.pts[1].y - q.pts[0].y);
  const f40 = rq.formes.filter(q => q.pts.length === 2 && Math.abs(lq(q) - 40) < 1e-6), eq = rq.pos.filter(q => /Ø100/.test(q.t)), le = eq[eq.length - 1];
  const rgbT = TXT_EU.slice(1).match(/../g).map(h => parseInt(h, 16)).join(',');
  R.ok(!rq.err.length && f40.length === 1 && f40[0].coul === EU && !!le && le.t === 'EU Ø100' && le.coul === rgbT,
    'd19 plan PDF au 1/200 : trait du tuyau (40 mm) en ' + EU + ' ; étiquette « EU Ø100 » en ' + rgbT + ' (obtenu ' + JSON.stringify(f40.map(q => q.coul)) + ' ; étiquette '
    + (le ? le.t + ' en ' + le.coul : 'absente') + ')' + (rq.err.length ? ' ' + rq.err.join(' | ') : ''));
  const x = dxf(d), PL = x.ents.filter(q => q.type === 'POLYLINE' && q.cal !== 'VEDE-DRAINS'), X = x.ents.filter(q => q.type === 'TEXT' && /%%c100$/.test(q.c['1']));
  R.ok(x.calques['VEDE-EU'] === 1 && PL.length === 1 && PL[0].cal === 'VEDE-EU' && !PL[0].c['62'] && X.length === 1 && X[0].c['1'] === 'EU %%c100'
    && X[0].cal === 'VEDE-ETIQUETTES' && X[0].c['62'] === '1',
    'd19 DXF : polyligne du tuyau sur VEDE-EU (calque en couleur 1), de la couleur du calque ; étiquette « EU %%c100 » (Ø100) sur VEDE-ETIQUETTES en couleur 1 '
    + '(v1.7.2 : VEDE-EP, couleur 3 ; obtenu ' + PL.map(q => q.cal + '/' + (q.c['62'] || 'du calque')).join(', ') + ' ; '
    + (X.map(q => q.c['1'] + ' ' + q.cal + '/' + q.c['62']).join(', ') || 'pas d\'étiquette') + ')');
  /* légende : une descente posée sur le dernier sommet rend le drain vert ; le tuyau du WC, rouge, donne la ligne EU */
  const dq = doc({o: [['s', 'wc', 0, 8], ['J', 'jonction', 0, 0], ['q', 'descente', 10, 0]], l: [['L', 'tr', '', '', ['s', 'J']], ['T', 'tr', '', '', ['J', 'q'], 0, INFIL]]});
  const aq = V.analyser(copie(dq), 'edl'), lg = await pdf(dq, {mode: 'edl'}), f2 = lg.txt.indexOf('Anomalies et préconisations'), pg = f2 > 0 ? lg.txt.slice(0, f2 - 1) : lg.txt;
  const CEU = 'Canalisation EU (eaux usées)', CEP = 'Canalisation EP (eaux pluviales)';
  R.ok(!lg.err.length && ePcs(aq) === '{"L:0":{"EU":1,"EP":0}}' && rls(dq, aq, ['L', 'T']) === 'L:EU T:EP' && pg.indexOf(CEU) >= 0 && pg.indexOf(CEP) >= 0,
    'd19 légende du plan PDF, drain vert (une descente sur son dernier sommet) et tuyau du WC rouge : « ' + CEU + ' » pour le tuyau, « ' + CEP + ' » pour le drain '
    + '(v1.7.2 : tuyau vert, pas de ligne EU ; obtenu ' + ePcs(aq) + ' ; ' + rls(dq, aq, ['L', 'T']) + ' ; ' + [pg.indexOf(CEU) >= 0, pg.indexOf(CEP) >= 0].join(', ') + ')'
    + (lg.err.length ? ' ' + lg.err.join(' | ') : ''));
  /* (a) WC et descente réunis par un raccord avant le drain (drain vert) */
  const da = doc({o: [['s', 'wc', 0, 8], ['d', 'descente', 6, 8], ['J1', 'jonction', 3, 4], ['J2', 'jonction', 3, 0]],
    l: [['L1', 'tr', '', '', ['s', 'J1']], ['L2', 'tr', '', '', ['d', 'J1']], ['L3', 'tr', '', '', ['J1', 'J2']], ['T', 'tr', '', '', ['J2', [13, 0]], 0, INFIL]]});
  const aa = V.analyser(copie(da), 'edl'), va = ecran(da, 40, [5, 4]), ca = [coulSur(va, [0, 8], [3, 4]), coulSur(va, [6, 8], [3, 4]), coulSur(va, [3, 4], [3, 0])];
  R.ok(ePcs(aa) === '{"L1:0":{"EU":1,"EP":0},"L2:0":{"EU":0,"EP":1},"L3:0":{"EU":1,"EP":1}}' && rls(da, aa, ['L1', 'L2', 'L3', 'T']) === 'L1:EU L2:EP L3:EP T:EP'
    && ca.join(' | ') === [css(EU), css(EP), css(EP)].join(' | '),
    'd19 (a) WC et descente réunis avant le drain : tuyau du WC rouge (EU), celui de la descente et le tuyau commun verts (EP), drain vert (obtenu ' + ePcs(aa) + ' ; '
    + rls(da, aa, ['L1', 'L2', 'L3', 'T']) + ' ; écran ' + ca.join(' | ') + ')');
  /* (b) WC → fosse septique → tuyau → drain ; (c) WC → boîte de branchement sans réseau → tuyau → drain : les deux tuyaux rouges */
  [['b', 'fosse', 'fosse septique'], ['c', 'boite', 'boîte de branchement sans réseau']].forEach(([n, t, nom]) => {
    const db = viaO(t), ab = V.analyser(copie(db), 'edl'), vb = ecran(db, 40, [3, 6]), cb = [coulSur(vb, [0, 12], [0, 6]), coulSur(vb, [0, 6], [0, 0])];
    R.ok(ePcs(ab) === '{"L1:0":{"EU":1,"EP":0},"L2:0":{"EU":1,"EP":0}}' && rls(db, ab, ['L1', 'L2', 'T']) === 'L1:EU L2:EU T:EU' && cb.join(' | ') === css(EU) + ' | ' + css(EU),
      'd19 (' + n + ') WC → ' + nom + ' → tuyau → drain : les deux tuyaux rouges (EU) (obtenu ' + ePcs(ab) + ' ; ' + rls(db, ab, ['L1', 'L2', 'T']) + ' ; écran ' + cb.join(' | ') + ')');
  });
  /* (d) plan d'avant-projet : tuyau du WC « à supprimer », absent de cette analyse : couleur de l'état des lieux (an.ref, même règle) ;
     WC « à supprimer » et tuyau gardé : plus aucune eau n'y passe, il redevient vert (rouge à l'état des lieux) */
  const vp = (stL, stS) => doc({o: [['s', 'wc', 0, 8, {st: stS}], ['J', 'jonction', 0, 0]], l: [['L', 'tr', '', stL, ['s', 'J']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
  const v1 = vp('supprimer', 'existant'), w1 = V.analyser(copie(v1), 'avp'), v2 = vp('', 'supprimer'), w2 = V.analyser(copie(v2), 'avp'), e2 = V.analyser(copie(v2), 'edl');
  const r5 = [rlDe(v1, 'L', w1), rlDe(v2, 'L', w2), rlDe(v2, 'L', e2)];
  R.ok(ePcs(w1) === 'absent' && ePcs(w1.ref) === '{"L:0":{"EU":1,"EP":0}}' && ePcs(w2) === 'absent' && ePcs(e2) === '{"L:0":{"EU":1,"EP":0}}' && r5.join() === 'EU,EP,EU',
    'd19 (d) plan d\'avant-projet : tuyau du WC « à supprimer », rouge de l\'état des lieux (an.ref) ; WC « à supprimer » : son tuyau, gardé, ne porte plus d\'eau et '
    + 'redevient vert, rouge à l\'état des lieux (obtenu ' + [ePcs(w1), ePcs(w1.ref), ePcs(w2), ePcs(e2)].join(' ; ') + ' ; ' + r5.join(', ') + ')');
  /* (e) trop-plein d'un puisard vers le drain : orienté du puisard vers le drain, il suit les eaux qu'il porte (rouge) ; sans sens, il
     atteint aussi le puisard et garde sa couleur [p] ; le tuyau du WC au puisard la garde toujours */
  const t1 = viaO('puisard', 1), b1 = V.analyser(copie(t1), 'edl'), t0 = viaO('puisard'), b0 = V.analyser(copie(t0), 'edl'), ct = coulSur(ecran(t1, 40, [3, 6]), [0, 6], [0, 0]);
  R.ok(ePcs(b1) === '{"L2:0":{"EU":1,"EP":0}}' && rls(t1, b1, ['L1', 'L2', 'T']) === 'L1:EP L2:EU T:EU' && ct === css(EU) && ePcs(b0) === 'absent'
    && rls(t0, b0, ['L1', 'L2', 'T']) === 'L1:EP L2:EP T:EU',
    'd19 (e) WC → puisard → trop-plein → drain : le trop-plein orienté vers le drain est rouge (EU), à l\'écran aussi ; sans sens, il atteint aussi le puisard et reste '
    + 'vert [p] ; le tuyau du WC au puisard reste vert (obtenu ' + ePcs(b1) + ' ; ' + rls(t1, b1, ['L1', 'L2', 'T']) + ' ; écran ' + ct + ' ; sans sens ' + ePcs(b0) + ' ; '
    + rls(t0, b0, ['L1', 'L2', 'T']) + ')');
  /* (e) suite : le WC va aussi au drain par un chemin direct orienté (D1 → D2 → D3), plus long que celui du trop-plein du puisard (qui
     mène aussi à un rejet en milieu naturel : le WC est « multiple ») : les plus courts chemins du parcours ordinaire et ceux du
     trop-plein comptent tous deux [p] ; dans les deux ordres du dessin */
  const t2 = doc({o: [['s', 'wc', 0, 12], ['P', 'puisard', -6, 12], ['M', 'milieu', -6, 4], ['K1', 'jonction', 0, 8], ['K2', 'jonction', 0, 4], ['J', 'jonction', 0, 0]],
    l: [['L1', 'tr', '', '', ['s', 'P']], ['TP', 'tr', '', '', ['P', 'J'], 1], ['TM', 'tr', '', '', ['P', 'M'], 1], ['D1', 'tr', '', '', ['s', 'K1'], 1],
      ['D2', 'tr', '', '', ['K1', 'K2'], 1], ['D3', 'tr', '', '', ['K2', 'J'], 1], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
  const ex = [t2, reordonne(t2, 1)].map(x => { const b = V.analyser(copie(x), 'edl');
    return ePcs(b) + ' ; ' + rls(x, b, ['L1', 'TP', 'TM', 'D1', 'D2', 'D3', 'T']) + ' ; écran ' + coulSur(ecran(x, 40, [3, 6]), [0, 12], [0, 0]); });
  const exa = '{"D1:0":{"EU":1,"EP":0},"D2:0":{"EU":1,"EP":0},"D3:0":{"EU":1,"EP":0},"TP:0":{"EU":1,"EP":0}} ; L1:EP TP:EU TM:EP D1:EU D2:EU D3:EU T:EU ; écran ' + css(EU);
  R.ok(ex[0] === exa && ex[1] === exa,
    'd19 (e) WC → puisard → trop-plein orienté → drain, et WC → chemin direct orienté plus long → drain : le trop-plein et le chemin direct rouges, le tuyau du puisard '
    + 'et celui du rejet en milieu naturel verts, dans les deux ordres du dessin (obtenu ' + ex.join(' | ') + ')');
  /* (f) tuyaux en boucle : seuls comptent les chemins que suit l'analyse, les plus courts (en pièces) ; la branche plus longue reste verte.
     Deux tuyaux parallèles d'un regard au drain, aussi courts l'un que l'autre : tous deux rouges. Dans les deux ordres du dessin [p] */
  const df = doc({o: [['s', 'wc', 0, 12], ['J1', 'jonction', 0, 9], ['J2', 'jonction', 0, 6], ['J3', 'jonction', 4, 9], ['J4', 'jonction', 4, 6], ['J', 'jonction', 0, 0]],
    l: [['L1', 'tr', '', '', ['s', 'J1']], ['LA', 'tr', '', '', ['J1', 'J2']], ['LB', 'tr', '', '', ['J1', 'J3']], ['LC', 'tr', '', '', ['J3', 'J4']], ['LD', 'tr', '', '', ['J4', 'J2']],
      ['LE', 'tr', '', '', ['J2', 'J']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
  const dpar = doc({o: [['s', 'wc', 0, 12], ['R', 'regard', 0, 8], ['J', 'jonction', 0, 0]],
    l: [['L', 'tr', '', '', ['s', 'R']], ['P1', 'tr', '', '', ['R', [-2, 4], 'J']], ['P2', 'tr', '', '', ['R', [2, 4], 'J']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
  const lit = (x, ids) => [x, reordonne(x, 1)].map(y => { const a = V.analyser(copie(y), 'edl'); return ePcs(a) + ' ' + rls(y, a, ids); });
  const rf = lit(df, ['L1', 'LA', 'LB', 'LC', 'LD', 'LE']), rpar = lit(dpar, ['L', 'P1', 'P2']);
  const ATF = '{"L1:0":{"EU":1,"EP":0},"LA:0":{"EU":1,"EP":0},"LE:0":{"EU":1,"EP":0}} L1:EU LA:EU LB:EP LC:EP LD:EP LE:EU';
  const ATP = '{"L:0":{"EU":1,"EP":0},"P1:0":{"EU":1,"EP":0},"P2:0":{"EU":1,"EP":0}} L:EU P1:EU P2:EU';
  R.ok(rf.every(z => z === ATF) && rpar.every(z => z === ATP),
    'd19 (f) boucle : le chemin le plus court (L1, LA, LE) rouge, la branche plus longue (LB, LC, LD) verte ; deux tuyaux parallèles aussi courts du regard au drain : '
    + 'tous deux rouges ; dans les deux ordres du dessin (obtenu ' + rf.concat(rpar).join(' | ') + ')');
  /* (g) un tuyau de plusieurs pièces peut être en partie rouge : WC → R1 → R2 → drain, une descente arrive à R1 */
  const dg = doc({o: [['s', 'wc', 0, 12], ['R1', 'regard', 0, 8], ['R2', 'regard', 0, 4], ['d', 'descente', 4, 8], ['J', 'jonction', 0, 0]],
    l: [['L', 'tr', '', '', ['s', 'R1', 'R2', 'J']], ['M', 'tr', '', '', ['d', 'R1']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
  const ag = V.analyser(copie(dg), 'edl'), vg = ecran(dg, 40, [2, 6]), cg = [coulSur(vg, [0, 12], [0, 8]), coulSur(vg, [0, 8], [0, 4]), coulSur(vg, [0, 4], [0, 0])];
  const rmg = ['L:0', 'L:1', 'L:2'].map(id => sur(() => V.resMorceau(ag.pieces.find(p => p.id === id), ag))).join(',');
  R.ok(ePcs(ag) === '{"L:0":{"EU":1,"EP":0},"L:1":{"EU":1,"EP":1},"L:2":{"EU":1,"EP":1},"M:0":{"EU":0,"EP":1}}' && rmg === 'EU,EP,EP' && rls(dg, ag, ['L', 'M', 'T']) === 'L:EP M:EP T:EP'
    && cg.join(' | ') === [css(EU), css(EP), css(EP)].join(' | '),
    'd19 (g) tuyau de trois pièces (WC → R1 → R2 → drain, une descente à R1) : la 1re pièce rouge, les deux autres vertes ; resLigne EP (la couleur de la plupart '
    + 'de ses pièces) (obtenu ' + ePcs(ag) + ' ; resMorceau ' + rmg + ' ; ' + rls(dg, ag, ['L', 'M', 'T']) + ' ; écran ' + cg.join(' | ') + ')');
  /* (g) suite (relecture de m165, M4) : la 1re pièce, rouge, donne la ligne EU de la légende du plan PDF, bien que le tuyau reste vert */
  const lgg = await pdf(dg, {mode: 'edl'}), fg = lgg.txt.indexOf('Anomalies et préconisations'), pgg = fg > 0 ? lgg.txt.slice(0, fg - 1) : lgg.txt;
  R.ok(!lgg.err.length && pgg.indexOf(CEU) >= 0 && pgg.indexOf(CEP) >= 0,
    'd19 (g) légende du plan PDF : « ' + CEU + ' » pour la 1re pièce du tuyau, rouge, bien que le tuyau reste vert, et « ' + CEP + ' » (avant la relecture '
    + 'de m165 : pas de ligne EU ; obtenu ' + [pgg.indexOf(CEU) >= 0, pgg.indexOf(CEP) >= 0].join(', ') + ')' + (lgg.err.length ? ' ' + lgg.err.join(' | ') : ''));
  /* (h) relecture de m165 (M1) : l'eau d'une source EP prend chaque tuyau orienté qu'elle trouve, pas seulement ses plus courts chemins.
     WC s → A → K → B → J (1er sommet du drain T) ; descente d → C → R, puis E de R au 2e sommet du drain et F de R à K, tous orientés :
     l'eau de la descente passe aussi par F et B ; A rouge, B, C, E et F verts ; dans les deux ordres du dessin */
  const dh = doc({o: [['s', 'wc', 0, 12], ['K', 'jonction', 0, 6], ['J', 'jonction', 0, 0], ['J2', 'jonction', 10, 0], ['d', 'descente', 8, 12], ['R', 'regard', 8, 8]],
    l: [['A', 'tr', '', '', ['s', 'K'], 1], ['B', 'tr', '', '', ['K', 'J'], 1], ['C', 'tr', '', '', ['d', 'R'], 1], ['E', 'tr', '', '', ['R', 'J2'], 1],
      ['F', 'tr', '', '', ['R', 'K'], 1], ['T', 'tr', '', '', ['J', 'J2'], 0, INFIL]]});
  const rh = lit(dh, ['A', 'B', 'C', 'E', 'F', 'T']);
  const ATH = '{"A:0":{"EU":1,"EP":0},"B:0":{"EU":1,"EP":1},"C:0":{"EU":0,"EP":1},"E:0":{"EU":0,"EP":1},"F:0":{"EU":0,"EP":1}} A:EU B:EP C:EP E:EP F:EP T:EP';
  R.ok(rh.every(z => z === ATH),
    'd19 (h) tuyaux orientés, la descente atteint le drain par E (plus court) et par F puis B : le tuyau du WC (A) rouge, B, que l\'eau de la descente prend aussi, '
    + 'vert, comme C, E et F ; dans les deux ordres du dessin (avant la relecture de m165 : B rouge ; obtenu ' + rh.join(' | ') + ')');
  /* (i) relecture de m165 (M1) : WC s et descente d vont au puisard P, dont le trop-plein orienté TP va au drain ; la descente y va aussi
     par le tuyau orienté M2, plus court : son eau passe aussi par le puisard et TP, vert. Parcours du trop-plein de la descente laissé (il
     n'atteint rien de plus), ou gardé (un 2e trop-plein TM vers un rejet en milieu naturel). Puis TP vers un raccord K, suivi d'un tuyau
     sans sens Z jusqu'au drain : Z vert aussi (plus courts chemins du bout aval de TP jusqu'au drain). Dans les deux ordres du dessin [p] */
  const di = tm => doc({o: [['s', 'wc', -4, 12], ['d', 'descente', 4, 12], ['P', 'puisard', 0, 8], ['J', 'jonction', 0, 0], ['M', 'milieu', -8, 8]],
    l: [['L1', 'tr', '', '', ['s', 'P']], ['M1', 'tr', '', '', ['d', 'P']], ['M2', 'tr', '', '', ['d', 'J'], 1], ['TP', 'tr', '', '', ['P', 'J'], 1]]
      .concat(tm ? [['TM', 'tr', '', '', ['P', 'M'], 1]] : []).concat([['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]])});
  const dj = doc({o: [['s', 'wc', -4, 12], ['d', 'descente', 4, 12], ['P', 'puisard', 0, 8], ['K', 'jonction', 0, 4], ['J', 'jonction', 0, 0]],
    l: [['L1', 'tr', '', '', ['s', 'P']], ['M1', 'tr', '', '', ['d', 'P']], ['M2', 'tr', '', '', ['d', 'J'], 1], ['TP', 'tr', '', '', ['P', 'K'], 1], ['Z', 'tr', '', '', ['K', 'J']],
      ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
  const ri = [lit(di(false), ['L1', 'M1', 'M2', 'TP', 'T']), lit(di(true), ['L1', 'M1', 'M2', 'TP', 'TM', 'T']), lit(dj, ['L1', 'M1', 'M2', 'TP', 'Z', 'T'])];
  const ATI = ['{"M2:0":{"EU":0,"EP":1},"TP:0":{"EU":1,"EP":1}} L1:EP M1:EP M2:EP TP:EP T:EP', '{"M2:0":{"EU":0,"EP":1},"TP:0":{"EU":1,"EP":1}} L1:EP M1:EP M2:EP TP:EP TM:EP T:EP',
    '{"M2:0":{"EU":0,"EP":1},"TP:0":{"EU":1,"EP":1},"Z:0":{"EU":1,"EP":1}} L1:EP M1:EP M2:EP TP:EP Z:EP T:EP'];
  R.ok(ri.every((z, i) => z.every(y => y === ATI[i])),
    'd19 (i) WC et descente vers un puisard, trop-plein orienté vers le drain, la descente allant aussi au drain par un tuyau orienté plus court : le trop-plein '
    + 'vert (parcours du trop-plein de la descente laissé, ou gardé avec un 2e trop-plein) ; trop-plein vers un raccord puis tuyau sans sens jusqu\'au drain : les deux '
    + 'verts ; dans les deux ordres du dessin (avant la relecture de m165 : trop-plein et tuyau sans sens rouges ; obtenu ' + ri.map(z => z.join(' / ')).join(' | ') + ')');
  /* (k) relecture de m165 (M2) : tuyau L de deux pièces (WC s → regard R → drain), une descente arrive à R : la 1re pièce rouge, la 2e
     verte ; à égalité, le tuyau est vert (EP, « EP Ø100 »), qu'il soit tracé du WC vers le drain ou du drain vers le WC */
  const dk = inv => doc({o: [['s', 'wc', 0, 12], ['R', 'regard', 0, 6], ['d', 'descente', 4, 6], ['J', 'jonction', 0, 0]],
    l: [['L', 'tr', '', '', inv ? ['J', 'R', 's'] : ['s', 'R', 'J']], ['M', 'tr', '', '', ['d', 'R']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
  const rk = [false, true].map(inv => { const x = dk(inv), a = V.analyser(copie(x), 'edl'); x.el.find(e => e.id === 'L').p.diam = '100';
    return a.pieces.filter(p => p.l.id === 'L').map(p => p.id + '=' + sur(() => V.resMorceau(p, a))).join(' ') + ' ; ' + rls(x, a, ['L', 'M', 'T']) + ' ; ' + etiqDe(x, 'L', a); });
  R.ok(rk[0] === 'L:0=EU L:1=EP ; L:EP M:EP T:EP ; EP Ø100' && rk[1] === 'L:0=EP L:1=EU ; L:EP M:EP T:EP ; EP Ø100',
    'd19 (k) tuyau de deux pièces, l\'une rouge (WC seul), l\'autre verte (une descente au regard du milieu) : resLigne EP et étiquette « EP Ø100 » dans les deux sens '
    + 'du tracé (avant la relecture de m165 : EU tracé du WC vers le drain ; obtenu ' + rk.join(' | ') + ')');
  /* (r) relecture de m165 (M3, M8) : regard R au tampon béton sur le tuyau du WC (WC s → L1 → R → L2 → drain) : les deux tuyaux rouges ;
     témoin (les deux versions) : le regard reste un regard EP, « Regard EP : tampon béton » en réserve, et le WC « rejet au sol » (NC) */
  const dr = doc({o: [['s', 'wc', 0, 12], ['R', 'regard', 0, 6, {tampon: 'beton'}], ['J', 'jonction', 0, 0]],
    l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'J']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
  const kr = juge(dr), ar = [ePcs(kr.an), rls(dr, kr.an, ['L1', 'L2', 'T'])].join(' ; ');
  R.ok(ar === '{"L1:0":{"EU":1,"EP":0},"L2:0":{"EU":1,"EP":0}} ; L1:EU L2:EU T:EU',
    'd19 (r) regard au tampon béton sur le tuyau du WC : les deux tuyaux rouges (EU), comme le drain (v1.7.2 : verts ; obtenu ' + ar + ')');
  R.ok(kr.an.resPt.R === 'EP' && memesA(kr.a, [['eu-sol:s', true, 'WC : rejet au sol (infiltration)'], ['tampon:R', false, 'Regard EP : tampon béton']]),
    'd19 (r) témoin : le regard au tampon béton du tuyau rouge reste un regard EP, « Regard EP : tampon béton » en réserve ; WC « rejet au sol (infiltration) », NC '
    + '(obtenu regard ' + kr.an.resPt.R + ' ; ' + txtJuge(kr) + ')');
  /* témoins (les deux versions) : descente seule vers le drain (depuis m165, son tuyau porte des EP : entrée {EU: 0, EP: 1}) ; « Tronçon
     EP » d'un WC vers le drain ; tuyau d'un WC vers le drain et un collecteur EU ; tuyau vers le drain sans source (pas d'entrée) */
  const dt = {
    'descente seule : vert': [doc({o: [['s', 'descente', 0, 8], ['J', 'jonction', 0, 0]], l: [['L', 'tr', '', '', ['s', 'J']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]}), 'EP',
      '{"EU":0,"EP":1}'],
    '« Tronçon EP » d\'un WC : vert': [doc({o: [['s', 'wc', 0, 8], ['J', 'jonction', 0, 0]], l: [['L', 'tr', 'EP', '', ['s', 'J']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]}), 'EP'],
    'tuyau d\'un WC vers le drain et un collecteur EU : « plusieurs réseaux », comme en v1.7.2': [doc({o: [['s', 'wc', 0, 8], ['J', 'jonction', 0, 0], ['K', 'jonction', 0, -6]],
      l: [['L', 'tr', '', '', ['s', 'J']], ['M', 'tr', '', '', ['J', 'K']], ['C', 'col', 'EU', '', [[-5, -6], 'K', [5, -6]]], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]}), 'MIX'],
    'tuyau vers le drain sans source : vert': [doc({o: [['J', 'jonction', 0, 0]], l: [['L', 'tr', '', '', [[0, 8], 'J']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]}), 'EP']
  };
  Object.keys(dt).forEach(n => {
    const [x, att, ent] = dt[n], a = V.analyser(copie(x), 'edl'), c = coulSur(ecran(x, 40, [5, 4]), [0, 8], [0, 0]);
    const sans = a.eauxPieces === undefined || !Object.prototype.hasOwnProperty.call(a.eauxPieces, 'L:0');
    R.ok(rlDe(x, 'L', a) === att && a.resPiece['L:0'].res === att && c === css(V.RES[att].rgb.join(',')) && (sans || !!ent && JSON.stringify(a.eauxPieces['L:0']) === ent),
      'd19 témoin, ' + n + ' (resLigne ' + att + ', trait de cette couleur, ' + (ent ? 'an.eauxPieces sans entrée L:0 ou avec ' + ent : 'pas d\'entrée dans an.eauxPieces')
      + ' ; obtenu ' + rlDe(x, 'L', a) + ' ; ' + c + ' ; ' + ePcs(a) + ')');
  });
  /* témoins : resPiece et resObj de v1.7.2 ; avec et sans an.eauxPieces, mêmes anomalies, conclusion, constat déduit et boîtes du constat */
  const LOT = [['principal', wcD(), 'edl', 's=ok:DISP'], ['a', da, 'edl', 's=ok:DISP d=ok:DISP'], ['b', viaO('fosse'), 'edl', 's=ok:DISP'], ['c', viaO('boite'), 'edl', 's=ok:DISP'],
    ['d', v1, 'avp', 's=nonrelie'], ['d', v2, 'avp', ''], ['e', t1, 'edl', 's=ok:INF'], ['f', df, 'edl', 's=ok:DISP'], ['f', dpar, 'edl', 's=ok:DISP'], ['g', dg, 'edl', 's=ok:DISP d=ok:DISP'],
    ['h', dh, 'edl', 's=ok:DISP d=ok:DISP'], ['i', di(false), 'edl', 's=ok:INF d=multiple'], ['i', di(true), 'edl', 's=ok:INF d=multiple'], ['i', dj, 'edl', 's=ok:INF d=multiple'],
    ['k', dk(false), 'edl', 's=ok:DISP d=ok:DISP'], ['k', dk(true), 'edl', 's=ok:DISP d=ok:DISP'], ['r', dr, 'edl', 's=ok:DISP']];
  const ec = [];
  LOT.forEach(([n, x, mode, o]) => {
    const a = V.analyser(copie(x), mode), a0 = Object.assign({}, a); delete a0.eauxPieces;
    const lu = b => sur(() => { const L = V.anomaliesDoc(copie(x), b); return JSON.stringify([L, V.conclusion(L, b), V.constatDeduit(copie(x), b), V.boitesConstat(copie(x), b)]); });
    const pOk = a.pieces.every(p => JSON.stringify(a.resPiece[p.id]) === '{"res":"EP","deduit":true,"nets":["EP"],"contredit":false}');
    if (!pOk || sigO(a) !== o || lu(a) !== lu(a0) || /^exception/.test(lu(a))) ec.push(n + ' (' + mode + ') : ' + sigP(a) + ' | ' + sigO(a) + (lu(a) !== lu(a0) ? ' | diffère sans an.eauxPieces' : ''));
  });
  R.ok(!ec.length, 'd19 témoins : sur les croquis de d19, chaque pièce garde resPiece {res: EP, deduit, nets: [EP]} et chaque source son résultat ; avec et sans '
    + 'an.eauxPieces, mêmes anomalies, conclusion, constat déduit et boîtes du constat' + (ec.length ? ' (écarts : ' + ec.join(' ; ') + ')' : ''));
  /* témoins : analyse sans an.eauxPieces (faite avant m165), ou avec un an.eauxPieces altéré : couleurs de v1.7.2, sans exception */
  const ALT = [undefined, null, 'EU', 7, [], {}, {'L:0': null}, {'L:0': 'EU'}, {'L:0': [1, 0]}, {'L:0': {EU: '1', EP: 0}}, {'L:0': {EU: 1}}, {'L:0': {EU: 1, EP: '0'}}, {'L:0': {EU: 0, EP: 0}}];
  const ea = [];
  ALT.forEach((v, i) => {
    const a = Object.assign({}, V.analyser(copie(d), 'edl')); if (v === undefined) delete a.eauxPieces; else a.eauxPieces = v;
    const vue = new V.Vue(800, 600); vue.s = 40; vue.cx = 5; vue.cy = 4; const cv = canevas();
    const z = sur(() => { V.dessinerCroquis(cv.ctx, d, a, vue, 1, {}); return [V.resLigne(d.el.find(e => e.id === 'L'), a), V.texteEtiquette(d.el.find(e => e.id === 'L'), a)].join(', '); });
    const c = coulSur(cv.traits.map(t => ({a: vue.monde(t.a.x, t.a.y), b: vue.monde(t.b.x, t.b.y), coul: t.coul})), [0, 8], [0, 0]);
    if (z !== 'EP, EP Ø100' || c !== css(EP)) ea.push(i + ' ' + JSON.stringify(v === undefined ? 'absent' : v) + ' : ' + z + ' ; ' + c);
  });
  R.ok(!ea.length, 'd19 témoins : sans an.eauxPieces, ou avec un an.eauxPieces altéré (' + ALT.length + ' valeurs : null, texte, nombre, tableau, entrée nulle, '
    + 'de mauvais type, sans EP, sans eau…), le tuyau garde la couleur de v1.7.2 (EP, « EP Ø100 », trait vert), sans exception' + (ea.length ? ' (écarts : ' + ea.join(' ; ') + ')' : ''));
}
/* d20 (m166, relecture d'ensemble de la v1.7.3, CL1) : WC s → tuyau L Ø100 sans réseau (8 m, de (0, 8) à J) → 1er sommet J du drain
   d'infiltration T [J, mi, fin] ; o, l : ce que le drain atteint au-delà de lui. Par une fosse F en (0, 8), le WC est en (0, 15) et le
   tuyau L0, du WC à la fosse, fait 7 m */
const auDela = (fin, o, l, fosse, mi) => {
  const d = doc({o: [['s', 'wc', 0, fosse ? 15 : 8]].concat(fosse ? [['F', 'fosse', 0, 8]] : [], [['J', 'jonction', 0, 0]], o),
    l: (fosse ? [['L0', 'tr', '', '', ['s', 'F']]] : []).concat([['L', 'tr', '', '', [fosse ? 'F' : 's', 'J']], ['T', 'tr', '', '', ['J', mi || [5, 0], fin], 0, INFIL]], l)});
  const L = d.el.find(e => e.id === 'L'); L.p.diam = '100'; L.lab = null; return d;
};
/* état et rejet de chaque source, et ce qu'elle atteint au-delà du drain (r.apres, r.apresPar) */
const sigOA = an => Object.keys(an.resObj).map(id => { const r = an.resObj[id];
  return id + '=' + r.etat + (r.res ? ':' + r.res : '') + (r.apres ? '>' + r.apres.map(x => x.res).join('+') : '') + (r.apresPar ? '/' + r.apresPar : ''); }).join(' ');
/* lignes « Canalisation … » de la légende du plan PDF (page 1), dans l'ordre */
async function lignesLg(d, mode, marque){
  const lg = await pdf(d, {mode, marque}), f = lg.txt.indexOf('Anomalies et préconisations'), pg = f > 0 ? lg.txt.slice(0, f - 1) : lg.txt;
  return lg.err.join(' | ') + pg.filter(s => /^(Canalisation |Plusieurs réseaux atteints$|Réseau non déterminé$)/.test(s)).join(' + ');
}
/* traits de l'écran du plan d'avant-projet, en mètres du croquis (comme ecran, avec l'analyse de l'avant-projet) */
function ecranAvp(d, s, c){
  const an = V.analyser(copie(d), 'avp'), vue = new V.Vue(800, 600); vue.s = s; vue.cx = c[0]; vue.cy = c[1];
  const cv = canevas(); V.dessinerCroquis(cv.ctx, d, an, vue, 1, {});
  return cv.traits.map(t => ({a: vue.monde(t.a.x, t.a.y), b: vue.monde(t.b.x, t.b.y), coul: t.coul}));
}
/* longueur d'une forme du plan PDF (mm) ou d'une polyligne du DXF (m) */
const lgF = v => v.slice(1).reduce((s, z, i) => s + Math.hypot(z.x - v[i].x, z.y - v[i].y), 0);
async function tuyauAuDelaDrain(){
  const CEU = 'Canalisation EU (eaux usées)', CEP = 'Canalisation EP (eaux pluviales)', MIX = V.RES.MIX.rgb.join(',');
  const rgbT = TXT_EU.slice(1).match(/../g).map(h => parseInt(h, 16)).join(','), rmDe = (an, id) => sur(() => V.resMorceau(an.pieces.find(p => p.id === id), an));
  /* formes à deux points du plan PDF au 1/200 et polylignes à deux sommets du DXF (hors drains), de m mètres : couleur, calque */
  const pdfDe = (rq, m) => rq.formes.filter(q => q.pts.length === 2 && Math.abs(lgF(q.pts) - m * 5) < 1e-6).map(q => q.coul).join('/') || 'aucune forme';
  const dxfDe = (x, m) => x.ents.filter(q => q.type === 'POLYLINE' && q.cal !== 'VEDE-DRAINS' && q.sommets.length === 2 && Math.abs(lgF(q.sommets) - m) < 1e-6)
    .map(q => q.cal + '/' + (q.c['62'] || 'du calque')).join('/') || 'aucune polyligne';
  /* CL1 : ce que le drain atteint au-delà de lui ne compte pas pour la couleur du tuyau qui y mène, comme pour la source (m129) */
  const AU = [
    ['(1) trop-plein Q parti du sommet du milieu K vers une boîte EP', f => auDela([10, 0], [['K', 'jonction', 5, 0], ['B', 'boite', 5, -6, {res: 'EP'}]],
      [['Q', 'tr', '', '', ['K', 'B']]], f, 'K')],
    ['(2) boîte EP sur le dernier sommet', f => auDela('B', [['B', 'boite', 10, 0, {res: 'EP'}]], [], f)],
    ['(3) puisard sur le sommet du milieu', f => auDela([10, 0], [['P', 'puisard', 5, 0]], [], f, 'P')],
    ['(4) puits sur le dernier sommet', f => auDela('P', [['P', 'puits', 10, 0]], [], f)],
    ['(5) infiltration au sol sur le dernier sommet', f => auDela('P', [['P', 'infiltration', 10, 0]], [], f)],
    ['(6) boîte sans réseau sur le dernier sommet, reliée par le tuyau M au collecteur EP', f => auDela('B', [['B', 'boite', 10, 0], ['K', 'jonction', 20, 0]],
      [['M', 'tr', '', '', ['B', 'K']], ['C', 'col', 'EP', '', [[20, -5], 'K', [20, 5]]]], f)]
  ];
  const ANA = ['direct : {"L:0":{"EU":1,"EP":0}} ; resMorceau EU ; L:EU T:EU ; EU Ø100',
    'par la fosse : {"L0:0":{"EU":1,"EP":0},"L:0":{"EU":1,"EP":0}} ; resMorceau EU,EU ; L0:EU L:EU T:EU ; EU Ø100'];
  const RND = ['direct : écran ' + css(EU) + ' ; EU Ø100 en ' + TXT_EU + ' ; PDF ' + EU + ' ; EU Ø100 en ' + rgbT + ' ; DXF VEDE-EU/du calque (couleur 1) ; EU %%c100 VEDE-ETIQUETTES/1',
    'par la fosse : écran ' + css(EU) + ', ' + css(EU) + ' ; EU Ø100 en ' + TXT_EU + ' ; PDF ' + EU + ', ' + EU + ' ; EU Ø100 en ' + rgbT
    + ' ; DXF VEDE-EU/du calque, VEDE-EU/du calque (couleur 1) ; EU %%c100 VEDE-ETIQUETTES/1'];
  for (const [n, fab] of AU){
    const va = [], vr = [];
    for (const f of [false, true]){
      const d = fab(f), an = V.analyser(copie(d), 'edl'), ids = f ? ['L0', 'L'] : ['L'], m = f ? [7, 8] : [8], qui = f ? 'par la fosse : ' : 'direct : ';
      va.push(qui + ePcs(an) + ' ; resMorceau ' + ids.map(id => rmDe(an, id + ':0')).join(',') + ' ; ' + rls(d, an, ids.concat(['T'])) + ' ; ' + etiqDe(d, 'L', an));
      const vu = dessiner(d, 25, [5, 4]), te = vu.textes.filter(t => /Ø100/.test(t.t)), ce = (f ? [[[0, 15], [0, 8]]] : []).concat([[[0, 8], [0, 0]]]).map(s => coulSur(vu.traits, s[0], s[1]));
      const rq = await pdf(Object.assign(fab(f), {echelle: 200}), {mode: 'edl'}), eq = rq.pos.filter(q => /Ø100/.test(q.t)), le = eq[eq.length - 1], x = dxf(d);
      const X = x.ents.filter(q => q.type === 'TEXT' && /%%c100$/.test(q.c['1'])).map(q => q.c['1'] + ' ' + q.cal + '/' + q.c['62']);
      vr.push(qui + 'écran ' + ce.join(', ') + ' ; ' + (te.map(t => t.t + ' en ' + t.coul).join(', ') || 'pas d\'étiquette') + ' ; PDF ' + m.map(z => pdfDe(rq, z)).join(', ') + ' ; '
        + (le ? le.t + ' en ' + le.coul : 'pas d\'étiquette') + ' ; DXF ' + m.map(z => dxfDe(x, z)).join(', ') + ' (couleur ' + x.calques['VEDE-EU'] + ') ; ' + (X.join(', ') || 'pas d\'étiquette')
        + (rq.err.length ? ' ' + rq.err.join(' | ') : ''));
    }
    R.ok(va.join(' | ') === ANA.join(' | '),
      'd20 ' + n + ', WC relié directement ou par une fosse septique : an.eauxPieces, pièces et tuyaux EU (resMorceau, resLigne, que lisent la tête de la fiche, '
      + '« Réseau EU déduit », et une anomalie saisie à la main, en EU), étiquette « EU Ø100 » ; drain rouge (v1.7.3 d\'avant m166 : tuyaux verts, « EP Ø100 » ; '
      + 'obtenu ' + va.join(' | ') + ')');
    R.ok(vr.join(' | ') === RND.join(' | '),
      'd20 ' + n + ', rendus, WC relié directement ou par une fosse septique : trait rouge ' + css(EU) + ' et étiquette « EU Ø100 » en ' + TXT_EU + ' à l\'écran ; trait '
      + 'en ' + EU + ' et étiquette en ' + rgbT + ' au plan PDF (1/200) ; polyligne sur VEDE-EU et « EU %%c100 » en couleur 1 au DXF (v1.7.3 d\'avant m166 : verts ; '
      + 'obtenu ' + vr.join(' | ') + ')');
  }
  /* (r) regard R au tampon béton sur le tuyau du WC (WC s → L1 → R → L2 → drain), ou sur le sommet du milieu du drain ; une boîte EP
     sur le dernier sommet du drain, au-delà de lui : tuyaux rouges */
  const dr1 = doc({o: [['s', 'wc', 0, 12], ['R', 'regard', 0, 6, {tampon: 'beton'}], ['J', 'jonction', 0, 0], ['B', 'boite', 10, 0, {res: 'EP'}]],
    l: [['L1', 'tr', '', '', ['s', 'R']], ['L2', 'tr', '', '', ['R', 'J']], ['T', 'tr', '', '', ['J', [5, 0], 'B'], 0, INFIL]]});
  const dr2 = doc({o: [['s', 'wc', 0, 8], ['J', 'jonction', 0, 0], ['R', 'regard', 5, 0, {tampon: 'beton'}], ['B', 'boite', 10, 0, {res: 'EP'}]],
    l: [['L', 'tr', '', '', ['s', 'J']], ['T', 'tr', '', '', ['J', 'R', 'B'], 0, INFIL]]});
  const kr = [juge(dr1), juge(dr2)], vr = [ePcs(kr[0].an) + ' ' + rls(dr1, kr[0].an, ['L1', 'L2']), ePcs(kr[1].an) + ' ' + rls(dr2, kr[1].an, ['L'])];
  R.ok(vr[0] === '{"L1:0":{"EU":1,"EP":0},"L2:0":{"EU":1,"EP":0}} L1:EU L2:EU' && vr[1] === '{"L:0":{"EU":1,"EP":0}} L:EU',
    'd20 (r) regard au tampon béton sur le tuyau du WC, ou sur le sommet du milieu du drain, une boîte EP au-delà du drain : tuyaux rouges (EU) (v1.7.3 '
    + 'd\'avant m166 : verts ; obtenu ' + vr.join(' | ') + ')');
  const AR = [['eu-sol:s', true, 'WC : rejet au sol (infiltration)'], ['eu-ep:s', true, 'WC : rejet au réseau EP'], ['tampon:R', false, 'Regard EP : tampon béton']];
  R.ok(kr.every(k => k.an.resPt.R === 'EP' && memesA(k.a, AR)),
    'd20 (r) témoin (les deux versions) : le regard au tampon béton, sur le tuyau rouge ou sur le drain, reste un regard EP, « Regard EP : tampon béton » en '
    + 'réserve ; le WC, « rejet au sol (infiltration) » et, au-delà du drain, « rejet au réseau EP », NC (obtenu ' + kr.map(k => 'regard ' + k.an.resPt.R + ' ; ' + txtJuge(k)).join(' | ') + ')');
  /* témoins (les deux versions) : le trop-plein Q de (1) et le tuyau M de la boîte au collecteur de (6), au-delà du drain, restent verts */
  const tv = [], TV = [];
  for (const f of [false, true]) for (const [k, id, a, b, m] of [[0, 'Q', [5, 0], [5, -6], 6], [5, 'M', [10, 0], [20, 0], 10]]){
    const d = AU[k][1](f), an = V.analyser(copie(d), 'edl'), rq = await pdf(Object.assign(AU[k][1](f), {echelle: 200}), {mode: 'edl'}), x = dxf(d);
    tv.push(id + (f ? ' (fosse)' : '') + ' : ' + rlDe(d, id, an) + ', ' + rmDe(an, id + ':0') + ', écran ' + coulSur(ecran(d, 25, [5, 4]), a, b) + ', PDF ' + pdfDe(rq, m) + ', DXF ' + dxfDe(x, m)
      + (rq.err.length ? ' ' + rq.err.join(' | ') : ''));
    TV.push(id + (f ? ' (fosse)' : '') + ' : EP, EP, écran ' + css(EP) + ', PDF ' + EP + ', DXF VEDE-EP/du calque');
  }
  R.ok(tv.join(' | ') === TV.join(' | '),
    'd20 témoin (les deux versions) : le trop-plein parti du sommet du drain (1) et le tuyau de la boîte au collecteur EP (6), au-delà du drain, restent verts '
    + '(resLigne, resMorceau, écran, plan PDF, DXF ; obtenu ' + tv.join(' | ') + ')');
  /* témoin (les deux versions) : trop-plein Q parti du sommet J où arrive le tuyau du WC, vers une boîte EP : il est avant le drain
     (bifurcation, comme pour la source, m129) : la source est « multiple », les tuyaux du WC et Q restent verts, sans entrée dans
     an.eauxPieces ; le drain, rouge */
  const fj = f => auDela([10, 0], [['B', 'boite', 0, -6, {res: 'EP'}]], [['Q', 'tr', '', '', ['J', 'B']]], f);
  const tj = [false, true].map(f => { const d = fj(f), an = V.analyser(copie(d), 'edl'), vu = ecran(d, 25, [5, 4]);
    return sigOA(an) + ' ' + ePcs(an) + ' ' + rls(d, an, (f ? ['L0', 'L'] : ['L']).concat(['Q', 'T'])) + ' écran '
      + (f ? [[[0, 15], [0, 8]]] : []).concat([[[0, 8], [0, 0]], [[0, 0], [0, -6]]]).map(s => coulSur(vu, s[0], s[1])).join(', '); });
  const TJ = ['s=multiple absent L:EP Q:EP T:EU écran ' + css(EP) + ', ' + css(EP), 's=multiple absent L0:EP L:EP Q:EP T:EU écran ' + [EP, EP, EP].map(css).join(', ')];
  R.ok(tj.join(' | ') === TJ.join(' | '),
    'd20 témoin (les deux versions) : trop-plein parti du sommet où arrive le tuyau du WC vers une boîte EP, WC relié directement ou par une fosse '
    + 'septique : avant le drain, source « multiple », tuyaux verts sans entrée dans an.eauxPieces (obtenu ' + tj.join(' | ') + ')');
  /* témoins (les deux versions) : WC vers le drain, qui atteint au-delà de lui un collecteur EU (trop-plein Q de son dernier sommet) :
     « plusieurs réseaux » jusqu'à m217, rouge depuis m218 (Q27 a, d21) ; bifurcation avant le drain (raccord K, puis tuyau N vers une
     boîte EP) : verts, comme avant ;
     descente reliée au même tuyau L, par un regard (dde) : L, sa pièce commune L:1 et le tuyau M verts ; la pièce du WC, L:0, verte
     sur 9142f36, est rouge depuis m166 (contrôle (d) ci-dessous) */
  const fm = f => auDela('J2', [['J2', 'jonction', 10, 0], ['K', 'jonction', 20, 0]], [['Q', 'tr', '', '', ['J2', 'K']], ['C', 'col', 'EU', '', [[20, -5], 'K', [20, 5]]]], f);
  const dbi = doc({o: [['s', 'wc', 0, 8], ['K', 'jonction', 0, 4], ['B', 'boite', -6, 4, {res: 'EP'}], ['J', 'jonction', 0, 0], ['B2', 'boite', 10, 0, {res: 'EP'}]],
    l: [['L', 'tr', '', '', ['s', 'K']], ['M', 'tr', '', '', ['K', 'J']], ['N', 'tr', '', '', ['K', 'B']], ['T', 'tr', '', '', ['J', [5, 0], 'B2'], 0, INFIL]]});
  const dde = doc({o: [['s', 'wc', 0, 12], ['R', 'regard', 0, 6], ['d', 'descente', 4, 6], ['J', 'jonction', 0, 0], ['B', 'boite', 10, 0, {res: 'EP'}]],
    l: [['L', 'tr', '', '', ['s', 'R', 'J']], ['M', 'tr', '', '', ['d', 'R']], ['T', 'tr', '', '', ['J', [5, 0], 'B'], 0, INFIL]]});
  const tm = [false, true].map(f => { const d = fm(f), an = V.analyser(copie(d), 'edl');
    return rls(d, an, f ? ['L0', 'L'] : ['L']) + ' ' + rmDe(an, 'L:0') + ' écran ' + coulSur(ecran(d, 25, [5, 4]), [0, 8], [0, 0]); });
  const ab = V.analyser(copie(dbi), 'edl'), vb = ecran(dbi, 25, [5, 4]), ad = V.analyser(copie(dde), 'edl'), vd = ecran(dde, 25, [5, 4]);
  const tb = ePcs(ab) + ' ' + rls(dbi, ab, ['L', 'M', 'N']) + ' écran ' + [coulSur(vb, [0, 8], [0, 4]), coulSur(vb, [0, 4], [0, 0]), coulSur(vb, [0, 4], [-6, 4])].join(', ');
  const td = rls(dde, ad, ['L', 'M']) + ' ' + rmDe(ad, 'L:1') + ',' + rmDe(ad, 'M:0') + ' écran ' + [coulSur(vd, [0, 6], [0, 0]), coulSur(vd, [4, 6], [0, 6])].join(', ');
  R.ok(tm.join(' | ') === ['L:EU', 'L0:EU L:EU'].map(z => z + ' EU écran ' + css(EU)).join(' | ') && tb === 'absent L:EP M:EP N:EP écran ' + [css(EP), css(EP), css(EP)].join(', ')
    && td === 'L:EP M:EP EP,EP écran ' + css(EP) + ', ' + css(EP),
    'd20 témoins (les deux versions) : collecteur EU au-delà du drain, rouge depuis m218 (Q27 a ; jusqu\'à m217 : « plusieurs réseaux ») ; bifurcation avant le '
    + 'drain vers une boîte EP : verts, sans entrée '
    + 'dans an.eauxPieces ; descente reliée au tuyau du WC par un regard : tuyau vert, sa pièce commune et le tuyau de la descente verts (obtenu ' + tm.join(' | ')
    + ' | ' + tb + ' | ' + td + ')');
  /* (d) CL1 et CL2 ensemble, le cas (k) de d19 avec une boîte EP au-delà du drain (dde) : sur 9142f36, les deux pièces de L sont vertes
     et la légende n'a que « Canalisation EP » ; depuis m166, la pièce du WC (L:0) est rouge et la légende a aussi « Canalisation EU » */
  const tdd = ePcs(ad) + ' ; ' + rmDe(ad, 'L:0') + ' ; écran ' + coulSur(vd, [0, 12], [0, 6]) + ' ; légende ' + await lignesLg(copie(dde), 'edl');
  R.ok(tdd === '{"L:0":{"EU":1,"EP":0},"L:1":{"EU":1,"EP":1},"M:0":{"EU":0,"EP":1}} ; EU ; écran ' + css(EU) + ' ; légende ' + CEP + ' + ' + CEU,
    'd20 (d) descente reliée au tuyau du WC par un regard, une boîte EP au-delà du drain : la pièce du WC rouge (resMorceau EU, trait ' + css(EU) + ' à l\'écran), '
    + '« ' + CEP + ' » et « ' + CEU + ' » à la légende du plan PDF (v1.7.3 d\'avant m166 : les deux pièces vertes, « ' + CEP + ' » seule ; obtenu ' + tdd + ')');
  /* témoins (les deux versions) : rejets (résultat des sources, avec ce qu'elles atteignent au-delà du drain), réseau des pièces
     (resPiece) et eaux des drains (an.eauxDrains) ; avec et sans an.eauxPieces, mêmes anomalies, conclusion, constat déduit et boîtes
     du constat */
  const EPD = '{"res":"EP","deduit":true,"nets":["EP"],"contredit":false}', MXD = '{"res":"MIX","deduit":true,"nets":["EU","EP"],"contredit":false}';
  const D1 = '{"T":{"EU":1,"EP":0}}', LOT = [];
  AU.forEach(([n, fab], i) => [false, true].forEach(f => LOT.push([n + (f ? ' (fosse)' : ''), fab(f), 's=ok:DISP>' + ['EP', 'EP', 'INF', 'PUITS', 'SOL', 'EP'][i] + ' ' + D1, {}])));
  [false, true].forEach(f => LOT.push(['collecteur EU au-delà' + (f ? ' (fosse)' : ''), fm(f), 's=ok:DISP>EU ' + D1, {'L0:0': MXD, 'L:0': MXD, 'Q:0': MXD}]));
  LOT.push(['bifurcation', dbi, 's=multiple ' + D1, {}], ['descente', dde, 's=ok:DISP>EP d=ok:DISP>EP {"T":{"EU":1,"EP":1}}', {}], ['regard sur le tuyau', dr1, 's=ok:DISP>EP ' + D1, {}],
    ['regard sur le drain', dr2, 's=ok:DISP>EP ' + D1, {}]);
  const ec = [];
  LOT.forEach(([n, x, o, exc]) => {
    const a = V.analyser(copie(x), 'edl'), a0 = Object.assign({}, a); delete a0.eauxPieces;
    const lu = b => sur(() => { const L = V.anomaliesDoc(copie(x), b); return JSON.stringify([L, V.conclusion(L, b), V.constatDeduit(copie(x), b), V.boitesConstat(copie(x), b)]); });
    const pOk = a.pieces.every(p => JSON.stringify(a.resPiece[p.id]) === (exc[p.id] || EPD));
    if (!pOk || sigOA(a) + ' ' + eaux(a) !== o || lu(a) !== lu(a0) || /^exception/.test(lu(a))) ec.push(n + ' : ' + sigP(a) + ' | ' + sigOA(a) + ' ' + eaux(a) + (lu(a) !== lu(a0) ? ' | diffère sans an.eauxPieces' : ''));
  });
  R.ok(!ec.length, 'd20 témoins (les deux versions) : sur les croquis de CL1, chaque source garde son résultat (et ce qu\'elle atteint au-delà du drain), chaque '
    + 'pièce resPiece, le drain an.eauxDrains ; avec et sans an.eauxPieces, mêmes anomalies, conclusion, constat déduit et boîtes du constat'
    + (ec.length ? ' (écarts : ' + ec.join(' ; ') + ')' : ''));
  /* CL2 : un tuyau dont une pièce est dessinée en rouge (resMorceau) sans être EU dans l'analyse a la ligne de chaque couleur que
     dessinent ses pièces. WC s → regard R → J, 1er sommet du drain, → bout libre : les deux premières pièces rouges, la 3e verte
     (aucune eau n'y passe) ; resLigne EU ; tuyau tracé du WC au bout libre, ou à l'envers */
  const dB = (inv, st) => doc({o: [['s', 'wc', 0, 8], ['R', 'regard', 0, 4], ['J', 'jonction', 0, 0]],
    l: [['L', 'tr', '', st || '', inv ? [[0, -3], 'J', 'R', 's'] : ['s', 'R', 'J', [0, -3]]], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
  const lb = [];
  for (const inv of [false, true]){
    const d = dB(inv), a = V.analyser(copie(d), 'edl'), vu = ecran(d, 40, [5, 3]);
    lb.push(a.pieces.filter(p => p.l.id === 'L').map(p => sur(() => V.resMorceau(p, a))).join(',') + ' ; ' + rls(d, a, ['L', 'T']) + ' ; écran ' + coulSur(vu, [0, 8], [0, 4]) + ', '
      + coulSur(vu, [0, 0], [0, -3]) + ' ; légende ' + await lignesLg(d, 'edl'));
  }
  const LB = ['EU,EU,EP', 'EP,EU,EU'].map(z => z + ' ; L:EU T:EU ; écran ' + css(EU) + ', ' + css(EP) + ' ; légende ' + CEU + ' + ' + CEP);
  R.ok(lb.join(' | ') === LB.join(' | '),
    'd20 CL2 tuyau rouge (resLigne EU) dont la dernière pièce, verte, ne porte aucune eau : la légende du plan PDF a « ' + CEU + ' » et « ' + CEP + ' », dans les '
    + 'deux sens du tracé (v1.7.3 d\'avant m166 : pas de ligne EP ; obtenu ' + lb.join(' | ') + ')');
  /* témoins (les deux versions) : tuyau rouge de bout en bout (EU seul) ; tuyau resté vert dont une pièce est rouge, comme (k) de d19,
     dans les deux sens du tracé (EP et EU). Puis un tuyau « à supprimer » : à l'écran de l'avant-projet, d'une seule couleur (celle de
     l'état des lieux, an.ref) ; m186 (souhait 5 de la v1.7.0) : le plan PDF d'avant-projet ne le dessine plus (aucune forme) et sa
     légende n'a plus de ligne pour lui seul (avant : sa forme de cette couleur et sa ligne) : (a) le tuyau de CL2, rouge à l'écran,
     « Canalisation EP » seule ; (b) celui de (k), vert à l'écran, « Réseau non déterminé » et « Canalisation EP » */
  const dK = (inv, st) => doc({o: [['s', 'wc', 0, 12], ['R', 'regard', 0, 6], ['d', 'descente', 4, 6], ['J', 'jonction', 0, 0]],
    l: [['L', 'tr', '', st || '', inv ? ['J', 'R', 's'] : ['s', 'R', 'J']], ['M', 'tr', '', '', ['d', 'R']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]});
  const lt = [await lignesLg(wcD(), 'edl'), await lignesLg(dK(false), 'edl'), await lignesLg(dK(true), 'edl')];
  R.ok(lt.join(' | ') === [CEU, CEP + ' + ' + CEU, CEP + ' + ' + CEU].join(' | '),
    'd20 CL2 témoins (les deux versions) : tuyau rouge de bout en bout, « ' + CEU + ' » seule ; tuyau vert dont une pièce est rouge, « ' + CEP + ' » et « ' + CEU
    + ' », dans les deux sens du tracé (obtenu ' + lt.join(' | ') + ')');
  const sa = [], SA = [];
  for (const [d, segs, np, m, c, att] of [[dB(false, 'supprimer'), [[0, 8], [0, 4], [0, 0], [0, -3]], 4, 11, EU, CEP + ' + Réseau non déterminé'],
    [dK(false, 'supprimer'), [[0, 12], [0, 6], [0, 0]], 3, 12, EP, 'Réseau non déterminé + ' + CEP]]){
    const vu = ecranAvp(d, 40, [5, 4]), rq = await pdf(Object.assign(copie(d), {echelle: 200}), {mode: 'avp'});
    const fq = rq.formes.filter(q => q.pts.length === np && Math.abs(lgF(q.pts) - m * 5) < 1e-6).map(q => q.coul).join('/') || 'aucune forme';
    sa.push('écran ' + segs.slice(1).map((b, i) => coulSur(vu, segs[i], b)).join(', ') + ' ; PDF ' + fq + ' ; légende ' + await lignesLg(d, 'avp')
      + (rq.err.length ? ' ' + rq.err.join(' | ') : ''));
    SA.push('écran ' + segs.slice(1).map(() => css(c)).join(', ') + ' ; PDF aucune forme ; légende ' + att);
  }
  R.ok(sa.join(' | ') === SA.join(' | '),
    'd20 CL2 (m186) : un tuyau « à supprimer » est dessiné d\'une seule couleur (celle de l\'état des lieux) à l\'écran de l\'avant-projet, mais plus au plan PDF '
    + 'd\'avant-projet, dont la légende n\'a plus de ligne pour lui seul : (a) le tuyau de CL2, rouge à l\'écran (« Réseau non déterminé » : le regard, resté sans tuyau, m239) ; (b) celui de (k) de d19, vert à l\'écran (obtenu '
    + sa.join(' | ') + ')');
}

/* d21 (m218, Q27 a du 20 déc. 2026 : « Oui, rouge comme les autres tuyaux de WC ») : WC s → tuyau L Ø100 sans réseau (8 m, de (0, 8)
   à J) → 1er sommet J du drain d'infiltration T [J, K, (10, 0)] ; par une fosse septique ou une boîte sans réseau O en (0, 8) (v :
   'fosse', 'boite'), où n'arrive que le WC, le WC est en (0, 15) et le tuyau L0, du WC à O, fait 7 m ; o, l : ce que le drain atteint
   au-delà de lui ; src : une autre source que le WC (d22) */
const versEU = (v, o, l, src) => {
  const d = doc({o: [['s', src || 'wc', 0, v ? 15 : 8]].concat(v ? [['O', v, 0, 8]] : [], [['J', 'jonction', 0, 0], ['K', 'jonction', 5, 0]], o),
    l: (v ? [['L0', 'tr', '', '', ['s', 'O']]] : []).concat([['L', 'tr', '', '', [v ? 'O' : 's', 'J']], ['T', 'tr', '', '', ['J', 'K', [10, 0]], 0, INFIL]], l)});
  const L = d.el.find(e => e.id === 'L'); L.p.diam = '100'; L.lab = null; return d;
};
const rmDe = (an, id) => sur(() => V.resMorceau(an.pieces.find(p => p.id === id), an));
/* au-delà du drain, un trop-plein Q, parti de son sommet du milieu K, au réseau q (sans réseau par défaut), mène à une boîte EU ou à un
   collecteur unitaire (réseau de l'aval) */
const AUDELA = [
  ['trop-plein vers une boîte EU', (v, q, src) => versEU(v, [['B', 'boite', 5, -6, {res: 'EU'}]], [['Q', 'tr', q || '', '', ['K', 'B']]], src), 'EU'],
  ['trop-plein vers un collecteur unitaire', (v, q, src) => versEU(v, [['K2', 'jonction', 5, -6]], [['Q', 'tr', q || '', '', ['K', 'K2']],
    ['C', 'col', 'UN', '', [[0, -6], 'K2', [10, -6]]]], src), 'UN']];
/* analyse, rendus, et légende avec le trop-plein au réseau rq0, d'un croquis fab de AUDELA (v : 'fosse', 'boite' ou rien ; src : la
   source). Au plan PDF (1/200), les formes à deux points, et au DXF, les polylignes à deux sommets (hors drains), de la longueur du tuyau :
   couleur, calque */
async function luAuDela(fab, v, rq0, src){
  const pdfDe = (rq, m) => rq.formes.filter(q => q.pts.length === 2 && Math.abs(lgF(q.pts) - m * 5) < 1e-6).map(q => q.coul).join('/') || 'aucune forme';
  const dxfDe = (x, m) => x.ents.filter(q => q.type === 'POLYLINE' && q.cal !== 'VEDE-DRAINS' && q.sommets.length === 2 && Math.abs(lgF(q.sommets) - m) < 1e-6)
    .map(q => q.cal + '/' + (q.c['62'] || 'du calque')).join('/') || 'aucune polyligne';
  const d = fab(v, '', src), an = V.analyser(copie(d), 'edl'), ids = v ? ['L0', 'L'] : ['L'], m = v ? [7, 8] : [8];
  const vu = dessiner(d, 25, [5, 4]), te = vu.textes.filter(t => /Ø100/.test(t.t)), ce = (v ? [[[0, 15], [0, 8]]] : []).concat([[[0, 8], [0, 0]]]).map(s => coulSur(vu.traits, s[0], s[1]));
  const rq = await pdf(Object.assign(fab(v, '', src), {echelle: 200}), {mode: 'edl'}), eq = rq.pos.filter(q => /Ø100/.test(q.t)), le = eq[eq.length - 1], x = dxf(d);
  const X = x.ents.filter(q => q.type === 'TEXT' && /%%c100$/.test(q.c['1'])).map(q => q.c['1'] + ' ' + q.cal + '/' + q.c['62']), cx = m.map(z => dxfDe(x, z));
  return {
    ana: ePcs(an) + ' ; resMorceau ' + ids.map(id => rmDe(an, id + ':0')).join(',') + ' ; ' + rls(d, an, ids.concat(['T'])) + ' ; ' + etiqDe(d, 'L', an),
    rnd: 'écran ' + ce.join(', ') + ' ; ' + (te.map(t => t.t + ' en ' + t.coul).join(', ') || 'pas d\'étiquette') + ' ; PDF ' + m.map(z => pdfDe(rq, z)).join(', ') + ' ; '
      + (le ? le.t + ' en ' + le.coul : 'pas d\'étiquette') + ' ; DXF ' + cx.join(', ') + ' (couleur ' + x.calques[cx[0].split('/')[0]] + ') ; ' + (X.join(', ') || 'pas d\'étiquette')
      + (rq.err.length ? ' ' + rq.err.join(' | ') : ''),
    leg: await lignesLg(fab(v, rq0, src), 'edl')};
}
/* un réseau EU atteint avant le drain, par une bifurcation au raccord K1 (s → L → K1, K1 → N → boîte EU, K1 → M → J) ou au 1er sommet J du
   drain (trop-plein Q de J vers une boîte EU) : croquis, tuyaux et leurs tracés */
const avantDrain = src => [
  [doc({o: [['s', src, 0, 8], ['K1', 'jonction', 0, 4], ['BE', 'boite', -6, 4, {res: 'EU'}], ['J', 'jonction', 0, 0]],
    l: [['L', 'tr', '', '', ['s', 'K1']], ['M', 'tr', '', '', ['K1', 'J']], ['N', 'tr', '', '', ['K1', 'BE']], ['T', 'tr', '', '', ['J', [5, 0], [10, 0]], 0, INFIL]]}),
  ['L', 'M', 'N'], [[[0, 8], [0, 4]], [[0, 4], [0, 0]], [[0, 4], [-6, 4]]]],
  [versEU('', [['B', 'boite', 0, -6, {res: 'EU'}]], [['Q', 'tr', '', '', ['J', 'B']]], src), ['L', 'Q'], [[[0, 8], [0, 0]], [[0, 0], [0, -6]]]]];
/* témoins « plusieurs réseaux » [croquis, tuyaux, tracés, source et an.eauxPieces attendus] : résultat de la source, an.eauxPieces,
   réseau des tuyaux (resLigne, resMorceau) et couleur à l'écran ; ce qu'on attend */
const BRUN = css(V.RES.MIX.rgb.join(','));
const luMix = ([d, ids, segs]) => { const an = V.analyser(copie(d), 'edl'), vu = ecran(d, 25, [5, 4]);
  return sigOA(an) + ' ' + ePcs(an) + ' ' + rls(d, an, ids) + ' ' + ids.map(id => rmDe(an, id + ':0')).join(',') + ' écran ' + segs.map(s => coulSur(vu, s[0], s[1])).join(', '); };
const attMix = ([, ids, segs, o]) => o + ' ' + ids.map(id => id + ':MIX').join(' ') + ' ' + ids.map(() => 'MIX').join(',') + ' écran ' + segs.map(() => BRUN).join(', ');
/* les valeurs de vals qui, à la place de an.eauxPieces, ne laissent pas « plusieurs réseaux » (MIX, « Ø100 », trait brun) le tuyau L de d */
const altereEaux = (d, vals) => vals.map((v, i) => {
  const a = Object.assign({}, V.analyser(copie(d), 'edl')); if (v === undefined) delete a.eauxPieces; else a.eauxPieces = v;
  const vue = new V.Vue(800, 600); vue.s = 25; vue.cx = 5; vue.cy = 4; const cv = canevas(), L = d.el.find(e => e.id === 'L');
  const z = sur(() => { V.dessinerCroquis(cv.ctx, d, a, vue, 1, {}); return [V.resLigne(L, a), V.texteEtiquette(L, a)].join(', '); });
  const c = coulSur(cv.traits.map(t => ({a: vue.monde(t.a.x, t.a.y), b: vue.monde(t.b.x, t.b.y), coul: t.coul})), [0, 8], [0, 0]);
  return z !== 'MIX, Ø100' || c !== BRUN ? i + ' ' + JSON.stringify(v === undefined ? 'absent' : v) + ' : ' + z + ' ; ' + c : '';
}).filter(Boolean);
async function euAuDelaDrain(){
  const CEU = 'Canalisation EU (eaux usées)', CEP = 'Canalisation EP (eaux pluviales)', CUN = 'Canalisation unitaire', PRA = 'Plusieurs réseaux atteints';
  const MIX = V.RES.MIX.rgb.join(','), rgbT = TXT_EU.slice(1).match(/../g).map(h => parseInt(h, 16)).join(',');
  /* T1 et T2 : WC relié directement, par une fosse septique ou par une boîte sans réseau (VER) ; au-delà du drain, AUDELA */
  const AU = AUDELA.map(([n, fab, rq0], i) => [n, fab, rq0, v => (i ? CEU + ' + ' + CUN : CEU) + (i || v === 'boite' ? ' + ' + PRA : '')]);
  const VER = [['', 'direct : '], ['fosse', 'par la fosse : '], ['boite', 'par la boîte : ']];
  const ANA = VER.map(([v, qui]) => qui + (v ? '{"L0:0":{"EU":1,"EP":0},"L:0":{"EU":1,"EP":0}} ; resMorceau EU,EU ; L0:EU L:EU T:EU'
    : '{"L:0":{"EU":1,"EP":0}} ; resMorceau EU ; L:EU T:EU') + ' ; EU Ø100');
  const RND = VER.map(([v, qui]) => qui + 'écran ' + (v ? css(EU) + ', ' : '') + css(EU) + ' ; EU Ø100 en ' + TXT_EU + ' ; PDF ' + (v ? EU + ', ' : '') + EU + ' ; EU Ø100 en '
    + rgbT + ' ; DXF ' + (v ? 'VEDE-EU/du calque, ' : '') + 'VEDE-EU/du calque (couleur 1) ; EU %%c100 VEDE-ETIQUETTES/1');
  for (const [n, fab, rq0, lg0] of AU){
    const va = [], vr = [], vl = [];
    for (const [v, qui] of VER){ const q = await luAuDela(fab, v, rq0); va.push(qui + q.ana); vr.push(qui + q.rnd); vl.push(qui + q.leg); }
    R.ok(va.join(' | ') === ANA.join(' | '),
      'd21 T1-T2 ' + n + ' sans réseau, au-delà du drain ; WC relié directement, par une fosse septique ou par une boîte sans réseau : an.eauxPieces, pièces et tuyaux '
      + 'du WC EU (resMorceau ; resLigne, que lisent la tête de la fiche et une anomalie saisie à la main), étiquette « EU Ø100 » ; drain rouge (jusqu\'à m217 : '
      + '« plusieurs réseaux », MIX, « Ø100 » ; obtenu ' + va.join(' | ') + ')');
    R.ok(vr.join(' | ') === RND.join(' | '),
      'd21 T1-T2 ' + n + ', rendus : trait rouge ' + css(EU) + ' et étiquette « EU Ø100 » en ' + TXT_EU + ' à l\'écran ; trait en ' + EU + ' et étiquette en ' + rgbT
      + ' au plan PDF (1/200) ; polyligne sur VEDE-EU et « EU %%c100 » en couleur 1 au DXF (jusqu\'à m217 : bruns, « Ø100 » ; obtenu ' + vr.join(' | ') + ')');
    R.ok(vl.join(' | ') === VER.map(([v, qui]) => qui + lg0(v)).join(' | '),
      'd21 T1-T2 ' + n + ' au réseau ' + rq0 + ' : la légende du plan PDF a « ' + lg0('boite') + ' », le brun en dernier (m231), pour ' + (rq0 === 'UN' ? 'le raccord d\'où part le trop-plein'
      : 'la boîte sans réseau, et pas sans elle : le raccord et la fosse ont la couleur de leur tuyau (m262)') + ' ; jusqu\'à m217 : en premier, pour le tuyau du WC (obtenu ' + vl.join(' | ') + ')');
  }
  /* T3 (a) descente d et WC s réunis au raccord K1 avant le drain (s → L1 → K1, d → M → K1, K1 → N → J), un réseau EU au-delà du drain
     (trop-plein Q de K vers une boîte EU) : la pièce du WC, qui ne porte que des EU, rouge ; celle de la descente (EP seules), verte
     (depuis m224, d22) ; la pièce commune N (EU et EP) reste « plusieurs réseaux » */
  const BQ = [['K', 'jonction', 5, 0], ['B', 'boite', 5, -6, {res: 'EU'}]], TQ = q => [['T', 'tr', '', '', ['J', 'K', [10, 0]], 0, INFIL], ['Q', 'tr', q || '', '', ['K', 'B']]];
  const dR = doc({o: [['s', 'wc', 0, 12], ['K1', 'jonction', 0, 6], ['d', 'descente', 4, 6], ['J', 'jonction', 0, 0]].concat(BQ),
    l: [['L1', 'tr', '', '', ['s', 'K1']], ['M', 'tr', '', '', ['d', 'K1']], ['N', 'tr', '', '', ['K1', 'J']]].concat(TQ())});
  const aR = V.analyser(copie(dR), 'edl'), vR = ecran(dR, 25, [5, 4]);
  const tR = ePcs(aR) + ' ; resMorceau ' + ['L1', 'M', 'N'].map(id => rmDe(aR, id + ':0')).join(',') + ' ; ' + rls(dR, aR, ['L1', 'M', 'N']) + ' ; écran '
    + [coulSur(vR, [0, 12], [0, 6]), coulSur(vR, [4, 6], [0, 6]), coulSur(vR, [0, 6], [0, 0])].join(', ') + ' ; légende ' + await lignesLg(copie(dR), 'edl');
  R.ok(tR === '{"L1:0":{"EU":1,"EP":0},"M:0":{"EU":0,"EP":1},"N:0":{"EU":1,"EP":1}} ; resMorceau EU,EP,MIX ; L1:EU M:EP N:MIX ; écran '
    + [css(EU), css(EP), css(MIX)].join(', ') + ' ; légende ' + [CEU, CEP, PRA].join(' + '),
    'd21 T3 (a) descente et WC réunis avant le drain, un réseau EU au-delà : le tuyau du WC (EU seules) rouge ; celui de la descente (EP seules) vert ; le tuyau commun '
    + '(EU et EP) reste « plusieurs réseaux » ; légende « ' + CEU + ' », « ' + CEP + ' » et « ' + PRA + ' » (jusqu\'à m217 : les trois tuyaux « plusieurs réseaux » ; '
    + 'jusqu\'à m223, celui de la descente ; obtenu ' + tR + ')');
  /* T1 (r) tuyau L du WC à deux pièces, un regard R sur son sommet du milieu (s → R → J), un réseau EU au-delà du drain : les deux pièces
     rouges, et le tuyau aussi (resLigne : ses pièces, MIX dans l'analyse, sont rouges ; étiquette « EU Ø100 ») ; trop-plein au réseau
     EU : « Canalisation EU » seule à la légende (de m231 à m261, une ligne brune, pour le regard et les raccords du drain ; depuis m262, ils
     sont de la couleur de leur tuyau, d26) ; le regard garde le réseau de l'analyse (an.resPt), et ses anomalies (LOT ci-dessous) */
  const dRg = q => { const d = doc({o: [['s', 'wc', 0, 12], ['R', 'regard', 0, 6], ['J', 'jonction', 0, 0]].concat(BQ), l: [['L', 'tr', '', '', ['s', 'R', 'J']]].concat(TQ(q))});
    const L = d.el.find(e => e.id === 'L'); L.p.diam = '100'; L.lab = null; return d; };
  const dG = dRg(), aG = V.analyser(copie(dG), 'edl'), vG = ecran(dG, 25, [5, 4]);
  const tG = ePcs(aG) + ' ; resMorceau ' + rmDe(aG, 'L:0') + ',' + rmDe(aG, 'L:1') + ' ; ' + rls(dG, aG, ['L']) + ' ; ' + etiqDe(dG, 'L', aG) + ' ; écran '
    + coulSur(vG, [0, 12], [0, 6]) + ', ' + coulSur(vG, [0, 6], [0, 0]) + ' ; regard ' + aG.resPt.R + ' ; légende ' + await lignesLg(dRg('EU'), 'edl');
  R.ok(tG === '{"L:0":{"EU":1,"EP":0},"L:1":{"EU":1,"EP":0}} ; resMorceau EU,EU ; L:EU ; EU Ø100 ; écran ' + css(EU) + ', ' + css(EU) + ' ; regard MIX ; légende ' + CEU,
    'd21 T1 (r) tuyau du WC à deux pièces, un regard sur son sommet du milieu, un réseau EU au-delà du drain : les deux pièces et le tuyau rouges (resMorceau ; '
    + 'resLigne : la plupart de ses pièces sont rouges), étiquette « EU Ø100 », « ' + CEU + ' » (trop-plein au réseau EU) seule à la légende (m262 ; de m231 à m261, « '
    + PRA + ' » aussi, pour le regard et les raccords du drain) ; le regard reste « plusieurs réseaux » pour l\'analyse (jusqu\'à m217 : tuyau « plusieurs réseaux », « Ø100 » ; obtenu ' + tG + ')');
  /* T1 (r), tampon béton (relecture de m218) : un regard R au tampon béton sur le tuyau qui mène au drain (s → R → J), un réseau EU ou
     unitaire au-delà du drain (trop-plein sans réseau de K vers la boîte EU ou le collecteur unitaire) : le regard reste « plusieurs
     réseaux », « Regard : tampon béton » non conforme, que le tuyau soit rouge (WC) ou vert (descente, depuis m224), comme jusqu'à m217
     (témoin) ; la puce « Drains » de croquis/LISEZMOI.txt le dit dans la phrase de « reste un regard EP (tampon béton : réserve) »
     (première version de m218 : non, la phrase s'arrêtait là) */
  const dTb = (src, u) => doc({o: [['s', src, 0, 12], ['R', 'regard', 0, 6, {tampon: 'beton'}], ['J', 'jonction', 0, 0], ['K', 'jonction', 5, 0],
    u ? ['K2', 'jonction', 5, -6] : ['B', 'boite', 5, -6, {res: 'EU'}]], l: [['L', 'tr', '', '', ['s', 'R', 'J']], ['T', 'tr', '', '', ['J', 'K', [10, 0]], 0, INFIL],
    ['Q', 'tr', '', '', ['K', u ? 'K2' : 'B']]].concat(u ? [['C', 'col', 'UN', '', [[0, -6], 'K2', [10, -6]]]] : [])});
  const kTb = [['wc', 0, 'WC, boîte EU'], ['wc', 1, 'WC, collecteur unitaire'], ['descente', 0, 'descente, boîte EU']].map(([src, u, n]) => {
    const d = dTb(src, u), k = juge(d), t = k.a.filter(a => /^tampon/.test(a[0]));
    return {n, t, tuyau: rls(d, k.an, ['L']), s: n + ' : regard ' + k.an.resPt.R + ' ; ' + t.map(a => a[0] + (a[1] ? ' NC' : ' réserve') + ' « ' + a[2] + ' » ' + a[3]).join(', ')}; });
  R.ok(kTb.map(k => k.s).join(' | ') === kTb.map(k => k.n + ' : regard MIX ; tampon:R NC « Regard : tampon béton » retenue').join(' | '),
    'd21 T1 (r) témoin, tampon béton : un regard au tampon béton sur le tuyau qui mène au drain, un réseau EU ou unitaire au-delà du drain, reste « plusieurs '
    + 'réseaux », « Regard : tampon béton » non conforme, que le tuyau soit rouge (WC) ou vert (descente, depuis m224), comme jusqu\'à m217 (obtenu '
    + kTb.map(k => k.s + ' (tuyau ' + k.tuyau + ')').join(' | ') + ')');
  const nDr = sur(() => require('fs').readFileSync(require('path').join(ch.dir, 'croquis', 'LISEZMOI.txt'), 'utf8').split('\n').find(x => /^- Drains :/.test(x)) || '');
  const iRg = nDr.indexOf('reste un regard EP (tampon béton : réserve)'), phRg = iRg < 0 ? '' : nDr.slice(iRg).split('. ')[0], aTb = kTb[0].t[0] || [];
  R.ok(/réseau EU ou unitaire/.test(phRg) && phRg.indexOf('« plusieurs réseaux »') >= 0 && phRg.indexOf('« ' + aTb[2] + ' », ' + (aTb[1] ? 'non conforme' : 'en réserve')) >= 0,
    'd21 notice du croquis (relecture de m218) : la puce « Drains » de croquis/LISEZMOI.txt, après « un regard posé sur ce tuyau […] reste un regard EP (tampon '
    + 'béton : réserve) », dans la même phrase, donne l\'exception du témoin ci-dessus : un réseau EU ou unitaire au-delà du drain, le regard « plusieurs réseaux », « '
    + (aTb[2] || '?') + ' », ' + (aTb[1] ? 'non conforme' : 'en réserve') + ' (première version de m218 : la phrase s\'arrêtait là ; obtenu « ' + (phRg || 'phrase absente') + ' »)');
  /* T3 (b) témoins : un réseau EU atteint avant le drain, par une bifurcation au raccord K1 (s → L → K1, K1 → N → boîte EU, K1 → M → J)
     ou au 1er sommet J du drain (trop-plein Q de J vers une boîte EU) : source « multiple », sans entrée dans an.eauxPieces, tuyaux
     « plusieurs réseaux », comme avant ; sur les croquis de T1 (WC relié directement), le trop-plein sans réseau, au-delà du drain, aussi */
  const TB = avantDrain('wc').map(q => q.concat('s=multiple absent')), dbE = TB[0][0], djE = TB[1][0];
  AU.forEach(([, fab, rq0]) => TB.push([fab(''), ['Q'], [[[5, 0], [5, -6]]], 's=ok:DISP>' + rq0 + ' {"L:0":{"EU":1,"EP":0}}']));
  const tb = TB.map(luMix);
  R.ok(tb.join(' | ') === TB.map(attMix).join(' | '),
    'd21 T3 (b) témoins : réseau EU atteint avant le drain par une bifurcation, au raccord ou au 1er sommet du drain : source « multiple », sans entrée dans '
    + 'an.eauxPieces, tuyaux « plusieurs réseaux » ; trop-plein sans réseau au-delà du drain de T1 (boîte EU, collecteur unitaire) : « plusieurs réseaux » '
    + '(obtenu ' + tb.join(' | ') + ')');
  /* témoins : sans an.eauxPieces (analyse faite avant m165), ou avec un an.eauxPieces altéré, dont une entrée qui porte aussi des EP : le
     tuyau du WC reste « plusieurs réseaux », sans exception (croquis de T1 : trop-plein vers une boîte EU, WC relié directement) */
  const ALT = [undefined, null, 'EU', 7, [], {}, {'L:0': null}, {'L:0': 'EU'}, {'L:0': [1, 0]}, {'L:0': {EU: '1', EP: 0}}, {'L:0': {EU: 1}}, {'L:0': {EU: 1, EP: '0'}},
    {'L:0': {EU: 0, EP: 0}}, {'L:0': {EU: 1, EP: 1}}], ea = altereEaux(AU[0][1](''), ALT);
  R.ok(!ea.length, 'd21 témoins : sans an.eauxPieces, ou avec un an.eauxPieces altéré (' + ALT.length + ' valeurs, dont une entrée qui porte aussi des EP), le tuyau '
    + 'du WC reste « plusieurs réseaux » (MIX, « Ø100 », trait brun), sans exception' + (ea.length ? ' (écarts : ' + ea.join(' ; ') + ')' : ''));
  /* témoins : rejets (résultat des sources, avec ce qu'elles atteignent au-delà du drain), réseau des pièces (resPiece), eaux des drains
     (an.eauxDrains) et réseau du regard (an.resPt) de toujours ; avec et sans an.eauxPieces, mêmes anomalies, conclusion, constat déduit
     et boîtes du constat */
  const MX = (ids, nets) => ids.map(id => id + '=MIX/déduit/' + nets).join(' '), LOT = [];
  AU.forEach(([n, fab, rq0], i) => VER.forEach(([v, qui]) => [false, true].forEach(ind => { const nets = i ? 'EP+UN' : 'EU+EP';
    LOT.push([n + ', ' + qui + (ind ? 'trop-plein ' + rq0 : 'trop-plein sans réseau'), fab(v, ind ? rq0 : ''), 's=ok:DISP>' + rq0 + ' {"T":{"EU":1,"EP":0}} | '
      + MX((v ? ['L0:0'] : []).concat(['L:0']), nets) + ' Q:0=' + (ind ? rq0 + '/indiqué/' : 'MIX/déduit/') + nets]); })));
  LOT.push(['T3 (a)', dR, 's=ok:DISP>EU d=ok:DISP>EU {"T":{"EU":1,"EP":1}} | ' + MX(['L1:0', 'M:0', 'N:0', 'Q:0'], 'EU+EP')],
    ['T1 (r)', dRg(), 's=ok:DISP>EU {"T":{"EU":1,"EP":0}} | ' + MX(['L:0', 'L:1', 'Q:0'], 'EU+EP') + ' | R:MIX'],
    ['T1 (r), trop-plein EU', dRg('EU'), 's=ok:DISP>EU {"T":{"EU":1,"EP":0}} | ' + MX(['L:0', 'L:1'], 'EU+EP') + ' Q:0=EU/indiqué/EU+EP | R:MIX'],
    ['T3 (b) raccord', dbE, 's=multiple {"T":{"EU":1,"EP":0}} | ' + MX(['L:0', 'M:0', 'N:0'], 'EU+EP')],
    ['T3 (b) 1er sommet', djE, 's=multiple {"T":{"EU":1,"EP":0}} | ' + MX(['L:0', 'Q:0'], 'EU+EP')]);
  const ec = [];
  LOT.forEach(([n, x, o]) => {
    const a = V.analyser(copie(x), 'edl'), a0 = Object.assign({}, a); delete a0.eauxPieces;
    const lu = b => sur(() => { const L = V.anomaliesDoc(copie(x), b); return JSON.stringify([L, V.conclusion(L, b), V.constatDeduit(copie(x), b), V.boitesConstat(copie(x), b)]); });
    const s = sigOA(a) + ' ' + eaux(a) + ' | ' + sigP(a) + (a.resPt.R ? ' | R:' + a.resPt.R : '');
    if (s !== o || lu(a) !== lu(a0) || /^exception/.test(lu(a))) ec.push(n + ' : ' + s + (lu(a) !== lu(a0) ? ' | diffère sans an.eauxPieces' : ''));
  });
  R.ok(!ec.length, 'd21 témoins : sur les ' + LOT.length + ' croquis de T1 à T3, chaque source garde son résultat (et ce qu\'elle atteint au-delà du drain), chaque '
    + 'pièce resPiece, le drain an.eauxDrains, le regard son réseau ; avec et sans an.eauxPieces, mêmes anomalies, conclusion, constat déduit et boîtes du constat'
    + (ec.length ? ' (écarts : ' + ec.join(' ; ') + ')' : ''));
}

/* d22 (m224, Q30 a du 21 déc. 2026 : « Oui, vert comme les autres tuyaux de descente ») : les croquis de d21, la source s étant une
   descente ou une grille, reliée directement ou par une boîte sans réseau où n'arrive qu'elle */
async function epAuDelaDrain(){
  const CEU = 'Canalisation EU (eaux usées)', CEP = 'Canalisation EP (eaux pluviales)', CUN = 'Canalisation unitaire', PRA = 'Plusieurs réseaux atteints', CPR = 'Canalisation projetée';
  const TXT_EP = V.TXT_RES.EP, rgbT = TXT_EP.slice(1).match(/../g).map(h => parseInt(h, 16)).join(',');
  const VER = [['descente', '', 'descente directe : '], ['descente', 'boite', 'descente par la boîte : '], ['grille', '', 'grille directe : '], ['grille', 'boite', 'grille par la boîte : ']];
  const ANA = VER.map(([, v, qui]) => qui + (v ? '{"L0:0":{"EU":0,"EP":1},"L:0":{"EU":0,"EP":1}} ; resMorceau EP,EP ; L0:EP L:EP T:EP'
    : '{"L:0":{"EU":0,"EP":1}} ; resMorceau EP ; L:EP T:EP') + ' ; EP Ø100');
  const RND = VER.map(([, v, qui]) => qui + 'écran ' + (v ? css(EP) + ', ' : '') + css(EP) + ' ; EP Ø100 en ' + TXT_EP + ' ; PDF ' + (v ? EP + ', ' : '') + EP + ' ; EP Ø100 en '
    + rgbT + ' ; DXF ' + (v ? 'VEDE-EP/du calque, ' : '') + 'VEDE-EP/du calque (couleur 3) ; EP %%c100 VEDE-ETIQUETTES/3');
  for (const [n, fab, rq0] of AUDELA){
    const va = [], vr = [], vl = [], lg0 = v => CEP + ' + ' + (rq0 === 'UN' ? CUN : CEU) + (rq0 === 'UN' || v ? ' + ' + PRA : '');
    for (const [src, v, qui] of VER){ const q = await luAuDela(fab, v, rq0, src); va.push(qui + q.ana); vr.push(qui + q.rnd); vl.push(qui + q.leg); }
    R.ok(va.join(' | ') === ANA.join(' | '),
      'd22 T1-T2 ' + n + ' sans réseau, au-delà du drain ; descente ou grille reliée directement ou par une boîte sans réseau : an.eauxPieces, pièces et tuyaux EP '
      + '(resMorceau ; resLigne, que lisent la tête de la fiche et une anomalie saisie à la main), étiquette « EP Ø100 » ; drain vert (jusqu\'à m223 : « plusieurs '
      + 'réseaux », MIX, « Ø100 » ; obtenu ' + va.join(' | ') + ')');
    R.ok(vr.join(' | ') === RND.join(' | '),
      'd22 T1-T2 ' + n + ', rendus : trait vert ' + css(EP) + ' et étiquette « EP Ø100 » en ' + TXT_EP + ' à l\'écran ; trait en ' + EP + ' et étiquette en ' + rgbT
      + ' au plan PDF (1/200) ; polyligne sur VEDE-EP et « EP %%c100 » en couleur 3 au DXF (jusqu\'à m223 : bruns, « Ø100 » ; obtenu ' + vr.join(' | ') + ')');
    R.ok(vl.join(' | ') === VER.map(([, v, qui]) => qui + lg0(v)).join(' | '),
      'd22 T1-T2 ' + n + ' au réseau ' + rq0 + ' : la légende du plan PDF a « ' + lg0('boite') + ' », le brun en dernier (m231), pour ' + (rq0 === 'UN' ? 'le raccord d\'où part le trop-plein'
      : 'la boîte sans réseau, et pas sans elle : les raccords ont la couleur de leur tuyau (m262)') + ' ; jusqu\'à m223 : en premier, pour le tuyau de la descente (obtenu ' + vl.join(' | ') + ')');
  }
  /* L (Ø100) par les sommets v (inv : tracé à l'envers) ; o, l : ce qui s'y joint ; un réseau EU au-delà du drain T (trop-plein Q de K vers
     une boîte EU) ; drain et trop-plein au statut st */
  const dL = (v, inv, o, l, st) => { const d = doc({o: o.concat([['J', 'jonction', 0, 0], ['K', 'jonction', 5, 0], ['B', 'boite', 5, -6, {res: 'EU'}]]),
    l: [['L', 'tr', '', '', inv ? v.slice().reverse() : v]].concat(l, [['T', 'tr', '', st || '', ['J', 'K', [10, 0]], 0, INFIL], ['Q', 'tr', st ? '' : 'EU', st || '', ['K', 'B']]])});
    const L = d.el.find(e => e.id === 'L'); L.p.diam = '100'; L.lab = null; return d; };
  const couls = {[css(EU)]: 'rouge', [css(EP)]: 'vert', [BRUN]: 'brun'};
  const luL = async (d, mode) => { const an = V.analyser(copie(d), mode), vu = (mode === 'avp' ? ecranAvp : ecran)(d, 25, [2, 6]), W = d.el.find(e => e.id === 'L').v;
    return an.pieces.filter(p => p.l.id === 'L').map(p => sur(() => V.resMorceau(p, an))).join(',') + ' ; L:' + rlDe(d, 'L', an) + ' ; ' + etiqDe(d, 'L', an) + ' ; écran '
      + W.slice(1).map((q, i) => { const c = coulSur(vu, [W[i].x, W[i].y], [q.x, q.y]); return couls[c] || c; }).join(', ') + ' ; légende ' + await lignesLg(copie(d), mode); };
  /* T1 (r) deux pièces, un regard R au tampon béton entre elles : pièces et tuyau verts, le regard garde le réseau de l'analyse */
  const dT = [false, true].map(inv => dL(['s', 'R', 'J'], inv, [['s', 'descente', 0, 12], ['R', 'regard', 0, 6, {tampon: 'beton'}]], [])), rT = [];
  for (const d of dT){ const k = juge(d); rT.push(await luL(d, 'edl') + ' ; regard ' + k.an.resPt.R + ' ; ' + k.a.filter(a => /^tampon/.test(a[0])).map(a => '« ' + a[2] + ' »' + (a[1] ? ' NC ' : ' réserve ') + a[3]).join(', ')); }
  R.ok(rT.every(t => t === 'EP,EP ; L:EP ; EP Ø100 ; écran vert, vert ; légende ' + CEP + ' + ' + CEU + ' ; regard MIX ; « Regard : tampon béton » NC retenue'),
    'd22 T1 (r) tuyau de la descente à deux pièces, un regard au tampon béton sur son sommet du milieu, un réseau EU au-delà du drain, dans les deux sens du tracé : pièces '
    + 'et tuyau verts, « EP Ø100 », « ' + CEP + ' » et « ' + CEU + ' » (trop-plein) seules à la légende (m262 ; de m231 à m261, « ' + PRA + ' » aussi, pour le regard et les raccords '
    + 'du drain) ; le regard reste « plusieurs réseaux » pour l\'analyse, « Regard : tampon béton » non conforme (jusqu\'à m223 : tuyau brun ; obtenu ' + rT.join(' | ') + ')');
  /* tuyau de plusieurs couleurs : au sommet R arrive aussi l'eau d'un WC w (par M) : la pièce d'au-delà, commune, reste « plusieurs
     réseaux » ; au 1er sommet J du drain, l'eau d'un WC arrive par la dernière pièce du même tracé. La plupart de ses pièces vertes : le
     tuyau est vert ; à égalité, il reste « plusieurs réseaux ». La légende a la ligne de chaque couleur dessinée, brune comprise (m231 : en
     dernier, pour les seuls raccords du drain), et celle du tuyau ; drain et trop-plein « Projet » (avant-projet), la ligne EP ne vient que du tuyau */
  const wR = [['w', 'wc', 4, 6], ['R', 'regard', 0, 6]], M = [['M', 'tr', '', '', ['w', 'R']]], CAS = [
    ['deux pièces de la descente, une commune', inv => dL(['s', 'R0', 'R', 'J'], inv, [['s', 'descente', 0, 18], ['R0', 'regard', 0, 12]].concat(wR), M), 'edl', 'EP,EP,MIX', 'EP', [CEP, PRA, CEU]],
    ['une pièce de la descente, une commune, drain « Projet »', inv => dL(['s', 'R', 'J'], inv, [['s', 'descente', 0, 12]].concat(wR), M, 'projet'), 'avp', 'EP,MIX', 'MIX', [PRA, CEP, CEU, CPR]],
    ['deux pièces de la descente, une du WC', inv => dL(['s', 'R', 'J', 'w'], inv, [['s', 'descente', 0, 12], ['R', 'regard', 0, 6], ['w', 'wc', -6, 0]], []), 'edl', 'EP,EP,EU', 'EP', [CEP, CEU, PRA]],
    ['une pièce de la descente, une du WC', inv => dL(['s', 'J', 'w'], inv, [['s', 'descente', 0, 12], ['w', 'wc', -6, 0]], []), 'edl', 'EP,EU', 'MIX', [PRA, CEU, CEP]]];
  const rC = [], RC = [], NOMC = {EU: 'rouge', EP: 'vert', MIX: 'brun'};
  for (const [n, fab, mode, pcs, r, lg] of CAS) for (const inv of [false, true]){
    const P = inv ? pcs.split(',').reverse() : pcs.split(',');
    rC.push(n + (inv ? ', à l\'envers : ' : ' : ') + await luL(fab(inv), mode));
    RC.push(n + (inv ? ', à l\'envers : ' : ' : ') + P.join(',') + ' ; L:' + r + ' ; ' + (r === 'EP' ? 'EP ' : '') + 'Ø100 ; écran ' + P.map(k => NOMC[k]).join(', ') + ' ; légende ' + lg.join(' + '));
  }
  const ecC = rC.filter((t, i) => t !== RC[i]);
  R.ok(!ecC.length, 'd22 majorité et légende : un tuyau dont la plupart des pièces sont vertes est vert (resLigne, « EP Ø100 »), à égalité il reste « plusieurs réseaux » '
    + '(« Ø100 »), dans les deux sens du tracé ; la légende du plan PDF a la ligne de chaque couleur dessinée : « ' + PRA + ' » pour la pièce brune d\'un tuyau vert, « '
    + CEP + ' » pour la pièce verte d\'un tuyau resté « plusieurs réseaux », même si le drain est « Projet » (' + CAS.length + ' cas ; jusqu\'à m223 : tuyaux bruns'
    + (ecC.length ? ' ; écarts : ' + ecC.join(' | ') : '') + ')');
  /* tuyau coupé (m187) : les deux parties et le raccord de passage ont la couleur du tuyau (S15), l'étiquette sur la seule partie gardée */
  const dC = AUDELA[0][1]('', '', 'descente'); dC.el.forEach(e => { if (e.t === 'jonction'){ e.p = V.defautsPt('jonction'); e.auto = true; } });
  const cp = V.couper(dC, 'L', {seg: {x: 0, y: 4}, cote: 0}), aC = V.analyser(copie(dC), 'edl'), pC = [cp.garde.id, cp.neuve.id];
  const tC = pC.map(id => rlDe(dC, id, aC) + ' « ' + etiqDe(dC, id, aC) + ' »').join(', ') + ' ; raccord ' + aC.resPt[cp.raccord.id] + ' ; ' + txtJuge(juge(dC));
  R.ok(tC === 'EP « EP Ø100 », EP «  » ; raccord EP ; s=ok:DISP | non_conformes | ep-eu:s NC « Descente EP : rejet au réseau EU » | contrôles : aucun',
    'd22 tuyau de la descente coupé en deux : les deux parties et leur raccord de passage verts, « EP Ø100 » sur une seule partie ; « Descente EP : rejet au réseau EU » non '
    + 'conforme, sans autre anomalie (jusqu\'à m223 : « plusieurs réseaux » ; obtenu ' + tC + ')');
  /* T3 (a), reprise : « aucune EU » au compte (an.eauxPieces) ne prouve pas qu'il n'en passe aucune : il ne voit que les appareils
     dessinés, et les EU sur leurs seuls plus courts chemins (m165). Descente s et WC w au regard R, drain T (J, K, H), un réseau EU au-delà
     (trop-plein Q de H vers une boîte EU). Reste « plusieurs réseaux » le tuyau où passe aussi l'eau du WC (branche longue d'une boucle au
     sens indiqué, fosse en by-pass) ou celle d'un tuyau indiqué EU ou unitaire, sans appareil ; est vert celui que la descente a pour elle.
     Un tuyau : ses pièces, resLigne, l'étiquette et le trait à l'écran, d'accord ; la ligne brune à la légende si et seulement si le plan
     dessine du brun, la dernière si c'est un ouvrage seulement (m231 ; depuis m262, ceux des tuyaux d'une seule couleur ne le sont plus) */
  const tr = (id, a, b, sens, res) => [id, 'tr', res || '', '', [a, b], sens || 0], dS = ['s', 'descente', 4, 12], dW = ['w', 'wc', -4, 12], Rg = ['R', 'regard', 0, 6];
  const LD = tr('LD', 's', 'R'), LW = tr('LW', 'w', 'R'), dRt = tr('C', 'R', 'J'), X = [['X1', 'regard', 3, 4], ['X2', 'regard', 5, 3]], BL = [-6, 8];
  const bcl = (a, b, c) => [tr('C', 'R', 'J', a), tr('M1', 'R', 'X1', b), tr('M2', 'X1', 'X2', c), tr('M3', 'X2', 'K', c)];
  const fE = (o, l) => { const d = doc({o, l}); d.el.forEach(e => { if (e.k === 'ln' && !e.p.drain){ e.p.diam = '100'; e.lab = null; } }); return d; };
  const tE = (o, l) => fE(o.concat([['J', 'jonction', 0, 0], ['K', 'jonction', 5, 0], ['H', 'jonction', 10, 0], ['B', 'boite', 10, -6, {res: 'EU'}]]),
    l.concat([['T', 'tr', '', '', ['J', 'K', 'H', [15, 0]], 0, INFIL], tr('Q', 'H', 'B', 0, 'EU')]));
  /* épandage : WC et fosse F, descente au regard de répartition R, trois drains réunis au regard Z ; la branche 2 passe par deux regards */
  const epd = fE([dW, ['F', 'fosse', 0, 12], dS, ['R', 'regard', 0, 9], ['X1', 'regard', 1.5, 6], ['X2', 'regard', 3, 5], ['Z', 'regard', 15, 4], ['B', 'boite', 20, 4, {res: 'EU'}]]
    .concat([1, 2, 3].map(i => ['J' + i, 'jonction', 5, 10 - 3 * i])), [tr('LW', 'w', 'F', 1), tr('FR', 'F', 'R', 1), tr('LD', 's', 'R', 1), tr('P1', 'R', 'J1', 1), tr('P2', 'R', 'X1', 1),
    tr('P3', 'X1', 'X2', 1), tr('P4', 'X2', 'J2', 1), tr('P5', 'R', 'J3', 1), tr('Q', 'Z', 'B', 0, 'EU')].concat([1, 2, 3].map(i => ['T' + i, 'tr', '', '', ['J' + i, 'Z'], 0, INFIL])));
  const COULT = {['EP EP « EP Ø100 » ' + css(EP)]: 'vert', ['MIX MIX « Ø100 » ' + BRUN]: 'brun', ['EU EU « EU Ø100 » ' + css(EU)]: 'rouge'};
  const luE = async d => { const an = V.analyser(copie(d), 'edl'), vu = ecran(d, 25, [5, 4]), lg = await lignesLg(copie(d), 'edl');
    const t = d.el.filter(e => e.k === 'ln' && e.t === 'tr' && !e.p.res && !e.p.drain).map(e => { const k = [an.pieces.filter(p => p.l.id === e.id).map(p => sur(() => V.resMorceau(p, an))).join('+'),
      rlDe(d, e.id, an), '« ' + etiqDe(d, e.id, an) + ' »', coulSur(vu, [e.v[0].x, e.v[0].y], [e.v[1].x, e.v[1].y])].join(' '); return e.id + ' ' + (COULT[k] || '[' + k + ']'); }).join(', ');
    const b = (await luBrun(copie(d), 'edl')).O.length; return t + ((/ brun/.test(t) ? lg.indexOf(PRA) >= 0 : b ? lg.endsWith(' + ' + PRA) : lg.indexOf(PRA) < 0) ? '' : ' ; légende ' + lg); };
  const lotE = async (n, cas) => { const e = []; for (const [q, d, o] of cas){ const t = await luE(d); if (t !== o) e.push(q + ' : ' + t); }
    R.ok(!e.length, 'd22 T3 (a) ' + n + ' (' + cas.length + ' croquis' + (e.length ? ' ; écarts : ' + e.join(' | ') : '') + ')'); };
  await lotE('boucle : descente et WC réunis au regard d\'où partent plusieurs tuyaux vers le drain, sens indiqué : la branche la plus longue, qui reçoit aussi l\'eau du WC, '
    + 'reste « plusieurs réseaux », comme la plus courte (première version : « EP Ø100 », verte)', [
    ['deux branches', tE([dS, dW, Rg].concat(X), [LD, LW].concat(bcl(1, 1, 1))), 'LD vert, LW rouge, C brun, M1 brun, M2 brun, M3 brun'],
    ['deux branches, sens au seul départ de la longue', tE([dS, dW, Rg].concat(X), [LD, LW].concat(bcl(0, 1, 0))), 'LD vert, LW rouge, C brun, M1 brun, M2 brun, M3 brun'],
    ['deux branches, sens indiqué après le premier tuyau de la longue', tE([dS, dW, Rg].concat(X), [LD, LW].concat(bcl(0, 0, 1))), 'LD vert, LW rouge, C brun, M1 brun, M2 brun, M3 brun'],
    ['un tuyau direct, une fosse', tE([dS, dW, Rg, ['F', 'fosse', 3, 4]], [LD, LW, tr('C', 'R', 'J', 1), tr('F1', 'R', 'F', 1), tr('F2', 'F', 'K', 1)]), 'LD vert, LW rouge, C brun, F1 brun, F2 brun'],
    ['fosse et by-pass', tE([dS, dW, Rg, ['F', 'fosse', 3, 4.5], ['R2', 'regard', 0, 3]], [LD, LW, tr('P', 'R', 'R2'), tr('F1', 'R', 'F', 1), tr('F2', 'F', 'R2', 1), tr('C', 'R2', 'J')]),
      'LD vert, LW rouge, P brun, F1 brun, F2 brun, C brun'],
    ['épandage à trois drains', epd, 'LW rouge, FR rouge, LD vert, P1 brun, P2 brun, P3 brun, P4 brun, P5 brun']]);
  await lotE('tuyau E indiqué EU ou unitaire, sans appareil dessiné, qui arrive au regard (ou au puisard) R de la descente : le tuyau commun, de R au drain, reste « plusieurs '
    + 'réseaux » ; en amont de R, celui de la descente est vert (première version : le tuyau commun aussi, « EP Ø100 »)', [
    ['EU, d\'un bout libre', tE([dS, Rg], [LD, dRt, tr('E', BL, 'R', 0, 'EU')]), 'LD vert, C brun'],
    ['unitaire, d\'un bout libre', tE([dS, Rg], [LD, dRt, tr('E', BL, 'R', 0, 'UN')]), 'LD vert, C brun'],
    ['EU, fléché vers R', tE([dS, Rg], [LD, dRt, tr('E', BL, 'R', 1, 'EU')]), 'LD vert, C brun'],
    ['EU, tracé à l\'envers, fléché vers R', tE([dS, Rg], [LD, dRt, tr('E', 'R', BL, -1, 'EU')]), 'LD vert, C brun'],
    ['EU, d\'un regard sans appareil', tE([dS, Rg, ['U', 'regard'].concat(BL)], [LD, dRt, tr('E', 'U', 'R', 0, 'EU')]), 'LD vert, C brun'],
    ['EU, en aval d\'un premier regard', tE([dS, Rg, ['R0', 'regard', 0, 9]], [tr('LD', 's', 'R0'), tr('C0', 'R0', 'R'), dRt, tr('E', BL, 'R', 0, 'EU')]), 'LD vert, C0 vert, C brun'],
    ['EU, flèche du plan vers R ; la descente le prend aussi à l\'inverse, vers un second drain', tE([dS, Rg, ['U', 'regard'].concat(BL), ['U2', 'regard', -9, 5], ['J3', 'jonction', -9, 1]],
      [LD, dRt, tr('E', 'R', 'U', 0, 'EU'), tr('G', 'U', 'U2'), tr('G2', 'U2', 'J3'), ['T3', 'tr', '', '', ['J3', [-16, 1]], 0, INFIL]]), 'LD vert, C brun, G brun, G2 brun'],
    ['EU, fléché vers un puisard, trop-plein fléché vers le drain', tE([dS, ['R', 'puisard', 0, 6]], [LD, tr('C', 'R', 'J', 1), tr('E', BL, 'R', 1, 'EU')]), 'LD vert, C brun'],
    ['EU, deux branches au sens indiqué', tE([dS, Rg].concat(X), [LD].concat(bcl(1, 1, 1), [tr('E', BL, 'R', 0, 'EU')])), 'LD vert, C brun, M1 brun, M2 brun, M3 brun']]);
  const col = [['c', 'jonction', 10, -9]], lcol = [tr('Bc', 'B', 'c', 0, 'EU'), ['CO', 'col', 'EU', '', [[-10, -9], 'c', [20, -9]]]];
  await lotE('témoins : aucune eau usée sur les tuyaux de la descente, verts, même s\'il y en a ailleurs : boucle où n\'arrive que la descente ; tuyau indiqué EP, ou drain de collecte '
    + '(EP, quel que soit son réseau saisi : m142), qui la rejoint ; WC ou tuyau indiqué EU qui va droit au drain ; tuyau indiqué EU en aval, ou fléché vers un bout libre ; deux '
    + 'drains, trop-plein indiqué EU vers une boîte reliée au collecteur', [
    ['descente seule, deux branches', tE([dS, Rg].concat(X), [LD].concat(bcl(1, 1, 1))), 'LD vert, C vert, M1 vert, M2 vert, M3 vert'],
    ['tuyau EP', tE([dS, Rg], [LD, dRt, tr('E', BL, 'R', 0, 'EP')]), 'LD vert, C vert'],
    ['drain de collecte, réseau saisi EU', tE([dS, Rg], [LD, dRt, tr('E', BL, 'R', 0, 'EU').concat({drain: 'collecte'})]), 'LD vert, C vert'],
    ['WC au drain, deux branches', tE([dS, dW, Rg].concat(X), [LD, tr('LW', 'w', 'K')].concat(bcl(1, 1, 1))), 'LD vert, LW rouge, C vert, M1 vert, M2 vert, M3 vert'],
    ['tuyau EU au drain', tE([dS, Rg], [LD, dRt, tr('E', [12, 6], 'K', 0, 'EU')]), 'LD vert, C vert'],
    ['tuyau EU en aval', tE([dS, Rg, ['R2', 'regard', 0, 3]], [LD, tr('C', 'R', 'R2'), tr('E', 'R2', 'J', 0, 'EU')]), 'LD vert, C vert'],
    ['tuyau EU fléché vers un bout libre', tE([dS, Rg], [LD, dRt, tr('E', 'R', BL, 1, 'EU')]), 'LD vert, C vert'],
    ['deux drains, collecteur', tE([dS, Rg, ['J3', 'jonction', -5, 3]].concat(col), [LD, dRt, tr('C2', 'R', 'J3'), ['T3', 'tr', '', '', ['J3', [-12, 3]], 0, INFIL]].concat(lcol)), 'LD vert, C vert, C2 vert'],
    ['deux drains, tuyau EU dans l\'un', tE([dS, Rg, ['J3', 'jonction', -5, 3]], [LD, dRt, tr('C2', 'R', 'J3'), ['T3', 'tr', '', '', ['J3', [-12, 3]], 0, INFIL], tr('E', [-6, 9], 'J3', 0, 'EU')]),
      'LD vert, C vert, C2 vert']]);
  /* le doute n'est pas un compte : an.eauxPieces garde les siens (EU, EP), seuls énumérés */
  const aE = V.analyser(copie(epd), 'edl'), eE = aE.eauxPieces || {}, kE = Object.keys(eE).map(k => k + '=' + Object.keys(eE[k]).join('+') + (eE[k].doute ? '?' : '')).join(' ');
  const jE = 'LW:0=1/0 FR:0=1/0 LD:0=0/1 P1:0=1/1 P2:0=0/1 P3:0=0/1 P4:0=0/1 P5:0=1/1', tJ = Object.keys(eE).map(k => k + '=' + Object.values(eE[k]).join('/')).join(' ');
  R.ok(tJ === jE && kE === jE.replace(/\d\/\d/g, 'EU+EP').replace(/(P[234]:0=EU\+EP)/g, '$1?'),
    'd22 T3 (a) épandage à trois drains : an.eauxPieces garde ses comptes (EU/EP) et n\'énumère qu\'eux ; les trois pièces de la branche longue, sans EU au compte, portent en plus '
    + 'la marque « doute », hors énumération (obtenu ' + tJ + ' ; ' + kE + ')');
  /* T3 (b) témoins, comme dans d21 : un réseau EU atteint avant le drain, au raccord ou au 1er sommet du drain ; trop-plein sans réseau */
  const TB = avantDrain('descente').map(q => q.concat('s=multiple absent'))
    .concat(AUDELA.map(([, fab, rq0]) => [fab('', '', 'descente'), ['Q'], [[[5, 0], [5, -6]]], 's=ok:DISP>' + rq0 + ' {"L:0":{"EU":0,"EP":1}}']));
  const tb = TB.map(luMix);
  R.ok(tb.join(' | ') === TB.map(attMix).join(' | '),
    'd22 T3 (b) témoins : descente dont l\'eau atteint un réseau EU avant le drain par une bifurcation, au raccord ou au 1er sommet du drain : source « multiple », sans '
    + 'entrée dans an.eauxPieces, tuyaux « plusieurs réseaux » ; trop-plein sans réseau au-delà du drain (boîte EU, collecteur unitaire) : « plusieurs réseaux » (obtenu '
    + tb.join(' | ') + ')');
  const ALT = [undefined, null, 'EP', 7, [], {}, {'L:0': null}, {'L:0': 'EP'}, {'L:0': [0, 1]}, {'L:0': {EU: 0, EP: '1'}}, {'L:0': {EP: 1}}, {'L:0': {EU: '0', EP: 1}},
    {'L:0': {EU: 0, EP: 0}}, {'L:0': {EU: 1, EP: 1}}, {'L:0': {EU: 0, EP: 1, doute: true}}], ea = altereEaux(AUDELA[0][1]('', '', 'descente'), ALT);
  R.ok(!ea.length, 'd22 témoins : sans an.eauxPieces, ou avec un an.eauxPieces altéré (' + ALT.length + ' valeurs, dont EP nul, une entrée qui porte aussi des EU et une marquée d\'un doute), le '
    + 'tuyau de la descente reste « plusieurs réseaux » (MIX, « Ø100 », trait brun), sans exception' + (ea.length ? ' (écarts : ' + ea.join(' ; ') + ')' : ''));
  /* témoins : analyse (résultat des sources et ce qu'elles atteignent au-delà du drain, resPiece, an.eauxDrains, regards), anomalies,
     conclusion et ligne du constat de toujours ; les mêmes, et les mêmes boîtes, avec et sans an.eauxPieces */
  const LOT = [];
  AUDELA.forEach(([n, fab, rq0]) => VER.forEach(([src, v, qui]) => ['', rq0].forEach(q => { const nets = rq0 === 'EU' ? 'EU+EP' : 'EP+UN';
    LOT.push([n + ', ' + qui + 'trop-plein ' + (q || 'sans réseau'), fab(v, q, src), 's=ok:DISP>' + rq0 + ' {"T":{"EU":0,"EP":1}} | ' + (v ? ['L0:0', 'L:0'] : ['L:0'])
      .concat(q ? [] : ['Q:0']).map(id => id + '=MIX/déduit/' + nets).concat(q ? ['Q:0=' + q + '/indiqué/' + nets] : []).join(' ') + ' | '
      + (rq0 === 'EU' ? 'ep-eu:s NC « ' + (src === 'grille' ? 'Grille' : 'Descente EP') + ' : rejet au réseau EU », non_conformes ; EU_D non'
        : (v ? 'conformes' : 'sansboite:C:UN NC « Branchement unitaire : pas de boîte de branchement en limite de propriété », boite') + ' ; UN_D oui')]); })));
  dT.forEach((d, i) => LOT.push(['T1 (r) ' + i, d, 's=ok:DISP>EU {"T":{"EU":0,"EP":1}} | L:0=MIX/déduit/EU+EP L:1=MIX/déduit/EU+EP Q:0=EU/indiqué/EU+EP | R:MIX | '
    + 'ep-eu:s NC « Descente EP : rejet au réseau EU », tampon:R NC « Regard : tampon béton », non_conformes ; EU_D non']));
  avantDrain('descente').forEach(([d], i) => LOT.push(['T3 (b) ' + i, d, 's=multiple {"T":{"EU":0,"EP":1}} | ' + (i ? ['L:0', 'Q:0'] : ['L:0', 'M:0', 'N:0']).map(id => id + '=MIX/déduit/EU+EP').join(' ')
    + ' | incomplet ;  ']));
  const ec = [];
  LOT.forEach(([n, x, o]) => {
    const a = V.analyser(copie(x), 'edl'), a0 = Object.assign({}, a); delete a0.eauxPieces;
    const lu = b => sur(() => { const L = V.anomaliesDoc(copie(x), b); return JSON.stringify([L, V.conclusion(L, b), V.constatDeduit(copie(x), b), V.boitesConstat(copie(x), b)]); });
    const L = V.anomaliesDoc(copie(x), a), r = ligneDeSrc(cdDe(x), 's') || {codes: [], conforme: ''};
    const s = sigOA(a) + ' ' + eaux(a) + ' | ' + sigP(a) + (a.resPt.R ? ' | R:' + a.resPt.R : '') + ' | ' + L.map(y => y.cle + (y.nc ? ' NC' : ' réserve') + ' « ' + y.obs + ' », ').join('')
      + V.conclusion(L, a) + ' ; ' + (r.codes[1] || '') + ' ' + r.conforme;
    if (s !== o || lu(a) !== lu(a0) || /^exception/.test(lu(a))) ec.push(n + ' : ' + s + (lu(a) !== lu(a0) ? ' | diffère sans an.eauxPieces' : ''));
  });
  R.ok(!ec.length, 'd22 témoins : sur ' + LOT.length + ' croquis, la source garde son résultat (et ce qu\'elle atteint au-delà du drain), les pièces resPiece, le drain '
    + 'an.eauxDrains, le regard son réseau ; rejet au réseau EU au-delà du drain non conforme, au constat aussi (réseau unitaire : conforme) ; avec et sans an.eauxPieces, '
    + 'mêmes anomalies, conclusion, constat déduit et boîtes du constat' + (ec.length ? ' (écarts : ' + ec.join(' ; ') + ')' : ''));
}
/* d23 (m231, points 22 et 23 de la liste triée de .claude/conception-mineurs.md). Plan PDF d'un mode : les lignes de sa légende (lignesLg)
   et ce qu'il dessine en brun, « plusieurs réseaux » : O, ses ouvrages (marques « symb » du plan, couleurPt), puis T, ses tuyaux dont une
   pièce est brune (resMorceau ; un tuyau « Projet » est bleu) */
async function luBrun(d, mode){
  const an = V.analyser(copie(d), mode), vus = [], lg = await lignesLg(d, mode, q => { if (q && q.k === 'symb') vus.push(q.id); });
  const O = vus.filter(id => V.couleurPt(d.el.find(e => e.id === id), an) === V.RES.MIX.rgb);
  const T = an.pieces.filter(p => p.l.t === 'tr' && p.l.p.st !== 'projet' && V.resMorceau(p, an) === 'MIX').map(p => p.l.id);
  return {lg, O, T, t: lg + ' ; bruns : ' + (O.concat(T).join(' ') || 'aucun')};
}
async function ouvrageBrun(){
  const CEU = 'Canalisation EU (eaux usées)', CEP = 'Canalisation EP (eaux pluviales)', CUN = 'Canalisation unitaire', PRA = 'Plusieurs réseaux atteints', CPR = 'Canalisation projetée', MIX = V.RES.MIX.rgb.join(',');
  const lot = async (n, cas) => { const e = []; for (const [q, d, mode, lg, b] of cas){ const v = await luBrun(d, mode); if (v.t !== lg.join(' + ') + ' ; bruns : ' + b) e.push(q + ' : ' + v.t); }
    R.ok(!e.length, 'd23 ' + n + ' (' + cas.length + ' plans' + (e.length ? ' ; écarts : ' + e.join(' | ') : '') + ')'); };
  /* croquis de m218 (WC) et de m224 (descente) : source s → tuyau L, un ouvrage O sur son sommet du milieu → 1er sommet J du drain T, dont le
     trop-plein Q, au réseau q, va de K à une boîte (unitaire si Q l'est, sinon EU) : jusqu'à m261, O et les raccords J et K étaient bruns ;
     depuis m262, chacun a la couleur de ses tuyaux quand elle est rouge ou verte (d26) : restent bruns O s'il est une boîte sans réseau, K
     si Q est unitaire ou sans réseau, et Q s'il n'a pas de réseau */
  const vers = (src, t, q) => doc({o: [['s', src, 0, 12], ['O', t, 0, 6], ['J', 'jonction', 0, 0], ['K', 'jonction', 5, 0], ['B', 'boite', 5, -6, {res: q || 'EU'}]],
    l: [['L', 'tr', '', '', ['s', 'O', 'J']], ['T', 'tr', '', '', ['J', 'K', [10, 0]], 0, INFIL], ['Q', 'tr', q, '', ['K', 'B']]]});
  /* O, seul brun, entre un WC et une boîte au réseau EP, sur deux tuyaux L et M indiqués EU : réseau EU (indiqué) et réseau EP (atteint) ;
     bout : le raccord O au bout du seul tuyau M, posé d'office (caché) ou à la main (auto false : montré) */
  const seul = (t, p, stL) => doc({o: [['s', 'wc', 0, 12], ['O', t, 0, 6, p], ['B', 'boite', 0, 0, {res: 'EP'}]], l: [['L', 'tr', 'EU', stL || '', ['s', 'O']], ['M', 'tr', 'EU', '', ['O', 'B']]]});
  const bout = auto => { const d = seul('jonction'); d.el = d.el.filter(e => e.id !== 's' && e.id !== 'L'); d.el[0].auto = auto; return d; };
  const TROIS = ['regard', 'boite', 'fosse'], SORTES = TROIS.concat(['jonction', 'te', 'pr', 'clapet', 'regard_pub']);
  await lot('T1 regard sur le tuyau rouge d\'un WC (cas de m218) ou vert d\'une descente (cas de m224) vers un drain, un réseau unitaire au-delà : le raccord d\'où part le trop-plein est '
    + 'brun, et aucun tuyau ; la légende du plan PDF a « ' + PRA + ' », une fois, après les « Canalisation … » (jusqu\'à m228 : pas de ligne, le brun expliqué nulle part) ; un réseau EU '
    + 'au-delà : rien de brun, pas de ligne (m262 ; jusqu\'à m261, le regard et les raccords du drain bruns)', [
    ['WC, unitaire', vers('wc', 'regard', 'UN'), 'edl', [CEU, CUN, PRA], 'K'], ['WC, unitaire, avant-projet', vers('wc', 'regard', 'UN'), 'avp', [CEU, CUN, PRA], 'K'],
    ['descente, unitaire', vers('descente', 'regard', 'UN'), 'edl', [CEP, CUN, PRA], 'K'], ['WC', vers('wc', 'regard', 'EU'), 'edl', [CEU], 'aucun'],
    ['WC, avant-projet', vers('wc', 'regard', 'EU'), 'avp', [CEU], 'aucun'], ['descente', vers('descente', 'regard', 'EU'), 'edl', [CEP, CEU], 'aucun']]);
  await lot('T2 de même, une boîte sans réseau sur ces tuyaux, un réseau EU au-delà (une fosse, rouge depuis m262 : pas de ligne), puis chaque sorte d\'ouvrage traversé, seule brune du plan (raccord compris ; « À supprimer » : à l\'état des '
    + 'lieux)', [['WC, boîte', vers('wc', 'boite', 'EU'), 'edl', [CEU, PRA], 'O'], ['WC, fosse', vers('wc', 'fosse', 'EU'), 'edl', [CEU], 'aucun'],
    ['descente, boîte', vers('descente', 'boite', 'EU'), 'edl', [CEP, CEU, PRA], 'O'], ['raccord posé à la main, au bout d\'un seul tuyau', bout(false), 'edl', [CEU, PRA], 'O'],
    ['raccord, tuyau du WC « Projet », avant-projet', seul('jonction', {}, 'projet'), 'avp', [CPR, CEU, PRA], 'O'],
    ['raccord, tuyau du WC « À supprimer »', seul('jonction', {}, 'supprimer'), 'edl', [CEU, PRA], 'O']]
    .concat(SORTES.map(t => [t, seul(t), 'edl', [CEU, PRA], 'O']), TROIS.map(t => [t + ' « À supprimer »', seul(t, {st: 'supprimer'}), 'edl', [CEU, PRA], 'O'])));
  const der = vers('wc', 'regard', ''), pre = vers('wc', 'regard', ''); pre.el.unshift(pre.el.pop());
  await lot('T3 témoins : tuyau brun et ouvrages bruns : une seule ligne, à la place que donne le tuyau ; aucune ligne sans rien de brun, ni pour un ouvrage « Projet » (absent de l\'état '
    + 'des lieux, bleu à l\'avant-projet) ou « À supprimer » (avant-projet), ni pour un raccord caché', [
    ['trop-plein brun, dessiné le dernier', der, 'edl', [CEU, PRA], 'K Q'], ['trop-plein brun, dessiné le premier', pre, 'edl', [PRA, CEU], 'K Q'],
    ['rien au-delà du drain', doc({o: [['s', 'wc', 0, 12], ['O', 'regard', 0, 6], ['J', 'jonction', 0, 0]], l: [['L', 'tr', '', '', ['s', 'O', 'J']], ['T', 'tr', '', '', ['J', [10, 0]], 0, INFIL]]}),
      'edl', [CEU], 'aucun'],
    ['raccord caché, tuyau du WC « Projet »', seul('jonction', {}, 'projet'), 'edl', [CEU], 'aucun'],
    ['raccord caché, tuyau du WC « À supprimer », avant-projet', seul('jonction', {}, 'supprimer'), 'avp', [CEU], 'aucun']]
    .concat(['edl', 'avp'].map(m => ['raccord caché, au bout d\'un seul tuyau, ' + m, bout(), m, [CEU], 'aucun']), ...TROIS.map(t => [[t + ' « Projet »', seul(t, {st: 'projet'}), 'edl', [CEU], 'aucun'],
      [t + ' « Projet », avant-projet', seul(t, {st: 'projet'}), 'avp', [CEU], 'aucun'], [t + ' « À supprimer », avant-projet', seul(t, {st: 'supprimer'}), 'avp', [CEU], 'aucun']])));
  /* D1 et D2 : même rang et même échantillon que pour un tuyau brun : la légende entière et le trait de la ligne (couleur/épaisseur), un
     ouvrage seul brun (boîte sans réseau, m262), puis le trop-plein aussi, dessiné le dernier */
  const ech = [], att = CEU + ' ; ' + PRA + ' ; Drain d\'infiltration ; WC ; WC ; Boîte de branchement ; Sens d\'écoulement ; 1 ; Anomalie, voir la page 2 : '
    + MIX + '/0.45 sur 8 mm';
  for (const q of ['EU', '']){
    const r = await pdf(vers('wc', 'boite', q), {mode: 'edl'}), lab = r.pos.find(p => p.t === PRA), e = echantillon(r, PRA);
    const k = lab ? r.formes.findIndex(f => f.pts.every(p => p.x > lab.x - 12 && p.x < lab.x - 1 && Math.abs(p.y - (lab.y - 1)) < 1.6)) : -1;
    ech.push(r.txt.slice(r.txt.indexOf('Légende') + 1, r.txt.findIndex(t => /^Équipements déclarés/.test(t))).join(' ; ') + ' : ' + (e ? e.trait.map(t => r.traits[k] + ' sur '
      + fr(Math.abs(t.b.x - t.a.x)) + ' mm').join(', ') + (e.dents.length || e.autres.length ? ', et autre chose' : '') : 'pas de ligne'));
  }
  R.ok(ech.every(t => t === att), 'd23 légende entière, ouvrages seuls bruns, puis tuyau brun aussi : « ' + PRA + ' » au même rang, après « ' + CEU + ' » et avant le drain et les symboles, avec le '
    + 'même trait brun (obtenu ' + ech.join(' | ') + ')');
  /* croquis du générateur, plans des deux modes : la ligne est à la légende, une fois, si et seulement si le plan dessine du brun */
  const n = {'un ouvrage': 0, 'un tuyau': 0, rien: 0}, ec = [];
  for (let g = 1; g <= 60; g++) for (const mode of ['edl', 'avp']){
    const v = await luBrun(tirage(g), mode), x = v.T.length ? 'un tuyau' : v.O.length ? 'un ouvrage' : 'rien'; n[x]++;
    if (v.lg.split(' + ').filter(t => t === PRA).length !== (x === 'rien' ? 0 : 1)) ec.push(g + ' ' + mode);
  }
  R.ok(!ec.length && n['un ouvrage'] > 20 && n['un tuyau'] > 5 && n.rien > 20, 'd23 générateur, 60 croquis, plans des deux modes : « ' + PRA + ' » à la légende, une fois, si et seulement si le '
    + 'plan dessine du brun (un tuyau : ' + n['un tuyau'] + ' ; un ouvrage seul : ' + n['un ouvrage'] + ' ; rien : ' + n.rien + ')' + (ec.length ? ' (écarts, ' + ec.length + ' : ' + ec.slice(0, 6).join(', ') + '…)' : ''));
  /* D4 : regards au tampon béton sur le drain T : J, son 1er sommet, où arrive le tuyau L (d'un WC, d'une descente, des deux) ; M ; K, d'où
     part son trop-plein Q vers un réseau EU ou unitaire. J et K sont « plusieurs réseaux », non conformes, avec ou sans eaux mêlées dans L ;
     K est du réseau atteint, non conforme aussi, si le sens de Q est indiqué ; M reste un regard EP, en réserve */
  const p = {tampon: 'beton'}, NCB = ' MIX NC « Regard : tampon béton »', sd = [];
  for (const srcs of [['wc'], ['descente'], ['wc', 'descente']]) for (const u of ['EU', 'UN']) for (const sens of [0, 1]){
    const k = juge(doc({o: srcs.map((s, i) => ['s' + i, s, 3 * i, 12]).concat([['A', 'jonction', 0, 6], ['J', 'regard', 0, 0, p], ['M', 'regard', 5, 0, p], ['K', 'regard', 10, 0, p],
      u === 'UN' ? ['X', 'jonction', 10, -6] : ['X', 'boite', 10, -6, {res: 'EU'}]]), l: srcs.map((s, i) => ['L' + i, 'tr', '', '', ['s' + i, 'A']]).concat([['L', 'tr', '', '', ['A', 'J']],
      ['T', 'tr', '', '', ['J', 'M', 'K', [15, 0]], 0, INFIL], ['Q', 'tr', '', '', ['K', 'X'], sens]], u === 'UN' ? [['C', 'col', 'UN', '', [[5, -6], 'X', [15, -6]]]] : [])}));
    const v = ['J', 'M', 'K'].map(id => id + ' ' + k.an.resPt[id] + ' ' + k.a.filter(a => a[0] === 'tampon:' + id).map(a => (a[1] ? 'NC' : 'réserve') + ' « ' + a[2] + ' »').join(', ')).join(' ; ');
    if (v !== 'J' + NCB + ' ; M EP réserve « Regard EP : tampon béton » ; K' + (!sens ? NCB : ' ' + u + ' NC « Regard ' + (u === 'UN' ? 'unitaire' : u) + ' : tampon béton »'))
      sd.push(srcs.join(' et ') + ', ' + u + (sens ? ', sens indiqué' : '') + ' : ' + v);
  }
  R.ok(!sd.length, 'd23 témoin (D4) : un WC, une descente ou les deux vers un drain, une boîte EU ou un collecteur unitaire au-delà : le regard au tampon béton posé au 1er sommet du drain '
    + '(J) ou au départ de son trop-plein (K) est « plusieurs réseaux », non conforme (K du réseau atteint, non conforme aussi, si le sens du trop-plein est indiqué) ; ailleurs sur le drain (M), '
    + 'regard EP, en réserve (12 croquis' + (sd.length ? ' ; écarts : ' + sd.join(' | ') : '') + ')');
  /* les notices : la phrase suit celle qui pose la condition (un réseau EU ou unitaire atteint par le drain), sans le tuyau commun, car elle vaut
     aussi sans lui ; elle donne le cas du trop-plein au sens indiqué */
  const phr = ['croquis/LISEZMOI.txt', 'LISEZMOI.txt'].map(f => { const t = sur(() => require('fs').readFileSync(require('path').join(ch.dir, f), 'utf8')).replace(/\s+/g, ' ').split('. ');
    const i = t.findIndex(x => /au premier sommet du drain/.test(x) && /au départ de son trop-plein/.test(x)); return i < 1 ? ['', 'phrase absente'] : [t[i - 1], t[i]]; });
  R.ok(phr.every(([av, x]) => /quand le drain atteint [^,;]*réseau EU ou unitaire/i.test(av) && !/tuyau commun/.test(av) && /^Dans ce cas, /.test(x) && /« plusieurs réseaux »/.test(x)
    && /\(tampon béton : non conforme ; de même au départ d'un trop-plein au sens indiqué, où il est du réseau atteint\)/.test(x)), 'd23 notices (D4) : croquis/LISEZMOI.txt (puce « Drains ») et '
    + 'LISEZMOI.txt le disent, juste après « quand le drain atteint […] un réseau EU ou unitaire » et avant le tuyau commun (jusqu\'à m228 : non ; obtenu '
    + phr.map(([av, x]) => av ? '« […] ' + av.slice(-90) + '. ' + x + ' »' : x).join(' | ') + ')');
}

/* d24 (m233 : trois défauts trouvés par la relecture d'ensemble du lot m215 à m228). Plan PDF d'un mode : les couleurs de tuyau qu'il dessine
   (traits de .45 mm, colonne de la légende à part), les lignes de réseau de sa légende, dans l'ordre, ses bulles, celles qui touchent le
   cadre du dessin, et la ligne de bulle */
const LIBR = {'Canalisation EU (eaux usées)': 'EU', 'Canalisation EP (eaux pluviales)': 'EP', 'Canalisation unitaire': 'UN', 'Réseau non déterminé': 'INC',
  'Plusieurs réseaux atteints': 'MIX', 'Canalisation projetée': 'PRJ'}, TRAITR = Object.keys(LIBR).reduce((o, t) => Object.assign(o, {[V.RES[LIBR[t]].rgb.join(',') + '/0.45']: LIBR[t]}), {});
async function luPlan(d, mode){
  const B = [], r = await pdf(d, {mode, marque: q => { if (q && q.k === 'bulle') B.push(q); }}), xl = (r.pos.find(q => q.t === 'Légende') || {}).x, tx = r.txt.slice(r.txt.indexOf('Légende'));
  const T = r.formes.map((f, i) => f.pts.every(q => q.x < xl - 4) && TRAITR[r.traits[i]]).filter((k, i, x) => k && x.indexOf(k) === i).sort(), L = tx.map(t => LIBR[t]).filter(Boolean);
  const bc = B.filter(q => q.cx + q.r > 7 && q.cx - q.r < 212 && q.cy + q.r > 7 && q.cy - q.r < 199).length, lb = tx.filter(t => /, voir la page 2$/.test(t)).join(', ');
  return {r, T, L, bc, lb, t: r.err.join(' ') + 'dessin ' + T.join(' ') + ' ; légende ' + L.join(' '), b: B.length + ' bulle, ' + bc + ' dans le cadre, ' + (lb || 'pas de ligne')};
}
async function couleursEtLegende(){
  const tr = (id, a, b, sens, res, p) => [id, 'tr', res || '', '', [a, b], sens || 0].concat(p || []), NOM = {[css(EU)]: 'rouge', [css(EP)]: 'vert', [BRUN]: 'brun'};
  const lot = async (n, cas, lu) => { const e = []; for (const [q, d, mode, o] of cas){ const v = await lu(d, mode); if (v !== o) e.push(q + ', ' + mode + ' : ' + v); }
    R.ok(!e.length, 'd24 ' + n + ' (' + cas.length + ' plans' + (e.length ? ' ; écarts, ' + e.length + ' : ' + e.slice(0, 4).join(' | ') : '') + ')'); };
  const deux = (n, d, o, p) => [[n, d, 'edl', o], [n, d, 'avp', p === undefined ? o : p]];
  /* T1 : WC w → LW → regard R (0, 6) → tuyau commun C (Ø100, seul étiqueté) → 1er sommet J d'un drain T (J, K, H, bout libre), trop-plein Q
     de H vers une boîte, tous deux au réseau q (null : rien au-delà du drain) ; l, o : ce qui s'y joint ; pu : R est
     un puisard, C son trop-plein fléché */
  const BL = [-6, 8], tA = (l, o, q, pu) => { const d = doc({o: [['w', 'wc', 4, 12], ['R', pu ? 'puisard' : 'regard', 0, 6], ['J', 'jonction', 0, 0], ['K', 'jonction', 5, 0], ['H', 'jonction', 10, 0]].concat(q === null ? []
    : [['B', 'boite', 10, -6, {res: q || 'EU'}]], o || []), l: [tr('LW', 'w', 'R'), tr('C', 'R', 'J', pu ? 1 : 0), ['T', 'tr', '', '', ['J', 'K', 'H', [15, 0]], 0, INFIL]].concat(q === null ? [] : [tr('Q', 'H', 'B', 0, q || 'EU')], l)});
    const C = d.el.find(e => e.id === 'C'); C.p.diam = '100'; C.lab = null; return d; };
  /* C et LW : pièces, tuyau et étiquette ; traits à l'écran ; au plan PDF (1/200) et au DXF, C est le trait de 6 m le plus à gauche */
  const luC = async (d, mode) => {
    const an = V.analyser(copie(d), mode), vu = (mode === 'avp' ? ecranAvp : ecran)(d, 25, [2, 4]), p = await luPlan(Object.assign(copie(d), {echelle: 200}), mode), x = dxf(d);
    const gauche = (F, pts, m) => F.filter(f => pts(f) && pts(f).length === 2 && Math.abs(lgF(pts(f)) - m) < 1e-6).sort((a, b) => pts(a)[0].x - pts(b)[0].x)[0] || {}, cp = gauche(p.r.formes, f => f.pts, 30).coul;
    return 'LW ' + rmDe(an, 'LW:0') + ', C ' + rmDe(an, 'C:0') + ' ' + rlDe(d, 'C', an) + ' « ' + etiqDe(d, 'C', an) + ' » ; écran ' + [coulSur(vu, [4, 12], [0, 6]), coulSur(vu, [0, 6], [0, 0])].map(k => NOM[k] || k).join(', ')
      + ' ; PDF ' + (NOM[css(cp)] || cp) + ' « ' + p.r.pos.filter(q => /Ø100/.test(q.t)).map(q => q.t).filter((t, i, y) => y.indexOf(t) === i).join(', ') + ' » ; légende ' + p.L.join(' ') + ' ; DXF '
      + gauche(x.ents, q => q.sommets, 6).cal + ' « ' + x.ents.filter(q => q.type === 'TEXT' && /%%c100$/.test(q.c['1'])).map(q => q.c['1']).join(', ') + ' »'; };
  const brun = (lg, w) => 'LW ' + (w || 'EU') + ', C MIX MIX « Ø100 » ; écran ' + (w ? 'vert' : 'rouge') + ', brun ; PDF brun « Ø100 » ; légende ' + lg + ' ; DXF VEDE-RESEAU-A-PRECISER « %%c100 »';
  const rouge = lg => 'LW EU, C EU EU « EU Ø100 » ; écran rouge, rouge ; PDF rouge « EU Ø100 » ; légende ' + lg + ' ; DXF VEDE-EU « EU %%c100 »';
  const U = [['U', 'regard'].concat(BL)], P2 = [['P2', 'puisard', -4, 9], ['g', 'grille', -6, 12]];
  await lot('T1 WC et tuyau E au réseau EP ou unitaire indiqué, sans appareil dessiné, réunis au regard R ; le drain où mène le tuyau commun C rejoint au-delà un réseau EU ou unitaire : C '
    + '« plusieurs réseaux » (pièce, tuyau, étiquette « Ø100 » ; trait brun à l\'écran, au plan PDF et au DXF ; légende), le tuyau du WC rouge, à l\'état des lieux et à l\'avant-projet ; de même '
    + 'si l\'eau d\'une grille ou d\'un drain de collecte peut y passer sans être au compte (jusqu\'à m231 : C rouge, « EU Ø100 »)', [].concat(
    deux('E EP, d\'un bout libre', tA([tr('E', BL, 'R', 0, 'EP')]), brun('EU MIX EP')), deux('E unitaire', tA([tr('E', BL, 'R', 0, 'UN')]), brun('EU MIX UN')),
    deux('E EP, fléché vers R', tA([tr('E', BL, 'R', 1, 'EP')]), brun('EU MIX EP')), deux('E EP, tracé à l\'envers, fléché vers R', tA([tr('E', 'R', BL, -1, 'EP')]), brun('EU MIX EP')),
    deux('E EP, d\'un regard sans appareil', tA([tr('E', 'U', 'R', 0, 'EP')], U), brun('EU MIX EP')), deux('réseau unitaire au-delà du drain', tA([tr('E', BL, 'R', 0, 'EP')], [], 'UN'), brun('EU MIX UN EP')),
    deux('grille, par le trop-plein sans sens d\'un puisard', tA([tr('G', 'g', 'P2', 1), tr('F', 'P2', 'R')], P2, 'EU', true), brun('EP MIX EU', 'EP')),
    ...['regard', 'drain'].map(t => deux('drain de collecte, par son bout le plus loin' + (t === 'drain' ? ', un point « Drain » à l\'autre' : ''), tA([tr('D', 'U', 'U2', 0, '', {drain: 'collecte'}), tr('F', 'U', 'R'), tr('F2', 'U2', 'K')],
      U.concat([['U2', t, 6, 7]])), brun('EU MIX EP')))), luC);
  await lot('T1 témoins : C reste rouge si E est indiqué EU, s\'il est fléché de R vers son bout libre, s\'il va droit au drain, avec le WC seul ; et quand le drain n\'atteint rien ou qu\'un réseau EP (m165 : '
    + 'pièce EP, règle inchangée depuis la v1.7.3)', [].concat(
    deux('E EU', tA([tr('E', BL, 'R', 0, 'EU')]), rouge('EU')), deux('E EP, fléché de R vers son bout libre', tA([tr('E', 'R', BL, 1, 'EP')]), rouge('EU EP MIX')),
    deux('E EP, droit au drain', tA([tr('E', [5, 8], 'K', 0, 'EP')]), rouge('EU EP')), deux('WC seul', tA([]), rouge('EU')),
    deux('rien au-delà', tA([tr('E', BL, 'R', 0, 'EP')], [], null), rouge('EU EP')), deux('réseau EP au-delà', tA([tr('E', BL, 'R', 0, 'EP')], [], 'EP'), rouge('EU EP'))), luC);
  /* au hasard : regards et puisards R0… en file vers le drain T, boucles, WC, parfois une descente, tuyaux E au réseau indiqué ; trop-plein
     vers une boîte EU. mene : l'eau peut-elle aller de x à un des nœuds de buts par les pièces P, sens indiqués suivis, sans la pièce q ?
     Partent d'une source EP ou d'un tuyau indiqué EP ou unitaire (ses bouts, l'aval seul s'il est fléché ; surs : ceux-là) les eaux de E.
     Une pièce MIX sans EP au compte est brune seulement si une telle eau peut y passer vers le drain, et l'est toujours si elle est fléchée
     et qu'une eau sûre y mène par des tuyaux fléchés */
  const hasard = g => { const r = G.mkRnd(g * 7919 + 3), p = q => r() < q, pick = a => a[Math.floor(r() * a.length)], N = [], o = [['w', 'wc', 0, 14]], l = []; let k = 0;
    const tuy = (a, b, res) => l.push(tr('L' + (++k), a, b, p(.5) ? (p(.8) ? 1 : -1) : 0, res));
    for (let i = 0; i < 2 + g % 3; i++){ o.push(['R' + i, p(.15) ? 'puisard' : 'regard', 3 * i - 4, 3 + 2 * i]); tuy('R' + i, i && p(.6) ? pick(N) : pick(['J', 'K'])); if (p(.5)) tuy('R' + i, i && p(.5) ? pick(N) : pick(['J', 'K', 'H'])); N.push('R' + i); }
    tuy('w', pick(N)); if (p(.3)){ o.push(['g', 'descente', 5, 14]); tuy('g', pick(N)); } for (let i = 0; i < 2; i++) if (p(.6)) tuy([-9, 8 + 2 * i], pick(N), pick(['EP', 'EP', 'UN', 'EU']));
    return doc({o: o.concat([['J', 'jonction', 0, 0], ['K', 'jonction', 5, 0], ['H', 'jonction', 10, 0], ['B', 'boite', 10, -6, {res: 'EU'}]]), l: l.concat([['T', 'tr', '', '', ['J', 'K', 'H', [15, 0]], 0, INFIL], tr('Q', 'H', 'B', 0, 'EU')])}); };
  const mene = (P, x, buts, q) => { const vu = [x], va = n => { if (!vu.includes(n)) vu.push(n); }; for (const n of vu) P.forEach(p => { if (p !== q && p.a === n && p.sens !== -1) va(p.b); if (p !== q && p.b === n && p.sens !== 1) va(p.a); }); return buts.some(b => vu.includes(b)); };
  const nb = {brunes: 0, rouges: 0, sures: 0}, ec = [];
  for (let g = 1; g <= 400; g++){
    const d = hasard(g), an = V.analyser(copie(d), 'edl'), P = an.pieces, E = P.filter(p => /^(EP|UN)$/.test(p.l.p.res)), src = d.el.some(e => e.id === 'g') ? ['g'] : [];
    const surs = src.concat(E.filter(p => p.sens).map(p => p.sens === 1 ? p.b : p.a)), dep = src.concat(...E.map(p => p.sens === 1 ? [p.b] : p.sens === -1 ? [p.a] : [p.a, p.b])), F = P.filter(p => p.sens), D = P.concat([['J', 'K'], ['K', 'H']].map(z => ({a: z[0], b: z[1], sens: 0})));
    P.filter(p => (an.eauxPieces || {})[p.id] && an.resPiece[p.id].res === 'MIX' && !an.eauxPieces[p.id].EP).forEach(p => {
      const c = V.resMorceau(p, an), sens = [[p.a, p.b, p.sens !== -1], [p.b, p.a, p.sens !== 1]].filter(z => z[2]);
      const peut = sens.some(z => dep.some(x => mene(D, x, [z[0]], p)) && mene(D, z[1], ['J', 'K', 'H'], p)), sur = !!p.sens && surs.some(x => mene(F, x, [sens[0][0]], p));
      nb[c === 'EU' ? 'rouges' : 'brunes']++; if (sur) nb.sures++; if (!/^(EU|MIX)$/.test(c) || (c === 'MIX' && !peut) || (c === 'EU' && sur)) ec.push(g + ' ' + p.id + ' ' + c); });
  }
  R.ok(!ec.length && nb.brunes > 60 && nb.rouges > 200 && nb.sures > 10, 'd24 T1 au hasard, 400 croquis : une pièce au compte « EU seules » dont le drain rejoint les EU est brune seulement si l\'eau d\'une '
    + 'source EP, ou d\'un tuyau indiqué EP ou unitaire, peut y passer ; elle l\'est toujours si elle est fléchée et que des tuyaux fléchés l\'y mènent (' + JSON.stringify(nb) + (ec.length ? ' ; écarts, ' + ec.length + ' : '
    + ec.slice(0, 6).join(', ') : '') + ')');
  /* T2 : l'unique anomalie, saisie à la main, sur l'objet id */
  const luB = async (d, mode) => { const p = await luPlan(d, mode); return p.t + ' ; ' + p.b; }, AN = 'Anomalie, voir la page 2', PR = 'Préconisation, voir la page 2';
  const manu = (id, o, l, x) => Object.assign(doc({o, l}), {anomManu: [{id: 'm1', cle: 'manu', manuel: true, objId: id, obs: 'Ouvrage fictif à reprendre', st: 'retenue', nc: true, res: 'EP', etage: 'RDC'}]}, x || {});
  const g2 = [['s', 'grille', 0, 5], ['b', 'boite', 10, 5, {res: 'EP'}]], EPs = 'dessin EP ; légende EP ; ';
  await lot('T2 la légende du plan PDF a la ligne de bulle seulement si une bulle touche le cadre du dessin : pas à l\'état des lieux quand la seule anomalie est celle d\'un regard « Projet » ou d\'un '
    + 'raccord caché, qui n\'y ont pas de bulle, ni quand la seule bulle est hors du cadre (jusqu\'à m231 : « ' + AN + ' » dans les trois cas) ; témoins : regard existant, avant-projet', [].concat(
    deux('regard existant', manu('R', g2.concat([['R', 'regard', 5, 5]]), [tr('L', 's', 'R', 0, 'EP'), tr('M', 'R', 'b', 0, 'EP')]), EPs + '1 bulle, 1 dans le cadre, ' + AN, EPs + '1 bulle, 1 dans le cadre, ' + PR),
    deux('regard « Projet »', manu('R', g2.concat([['R', 'regard', 5, 5, {st: 'projet'}]]), [tr('L', 's', 'b', 0, 'EP')]), EPs + '0 bulle, 0 dans le cadre, pas de ligne', EPs + '1 bulle, 1 dans le cadre, ' + PR),
    deux('raccord caché', manu('J', g2.concat([['J', 'jonction', 5, 5]]), [['L', 'tr', 'EP', '', ['s', 'J', 'b']], ['P', 'tr', 'EP', 'projet', ['J', [5, 0]]]]), EPs + '0 bulle, 0 dans le cadre, pas de ligne',
      'dessin EP PRJ ; légende EP PRJ ; 1 bulle, 1 dans le cadre, ' + PR),
    deux('WC hors du cadre', manu('Wf', g2.concat([['Wf', 'wc', 60, 5], ['Rg', 'regard', -60, 5]]), [tr('L', 's', 'b', 0, 'EP')], {echelle: 100}), 'dessin EP ; légende EP INC ; 1 bulle, 0 dans le cadre, pas de ligne')), luB); /* INC : le regard Rg, isolé, est gris (m239) */
  /* T3 : tuyau T fléché de la source s au bout libre (5, -6), par le raccord J d'où part un tuyau Q : vers une boîte au réseau q, ou vers un drain
     d'infiltration (q vide) ; M : un regard de plus, de s à J ; bl false : sans le bout libre. cp : T coupé en J, sa partie du bout libre au statut st */
  const tC = (s, q, M, bl, pr) => doc({o: [['s', s, 0, 5], ['J', 'jonction', 5, 0], ['b'].concat(q ? ['boite', 10, 0, {res: q}] : ['jonction', 10, 0])].concat(M ? [['M', 'regard', 2.5, 2.5]] : []),
    l: [['T', 'tr', '', '', ['s'].concat(M ? ['M'] : [], ['J'], bl === false ? [] : [[5, -6]]), 1].concat(pr || []), tr('Q', 'J', 'b', 1, q)].concat(q ? [] : [['D', 'tr', '', '', ['b', [20, 0]], 0, INFIL]])});
  const cp = (s, q, st) => { const d = tC(s, q, true); V.couper(d, 'T', {som: 2, cote: 0}); d.el.find(e => e.k === 'ln' && !e.p.drain && e.v.some(v => !v.a)).p.st = st; return d; };
  const E = (t, l) => 'dessin ' + t + ' ; légende ' + (l || t), SUP = ', coupé, « À supprimer »', PRO = ', coupé, « Projet »';
  await lot('T3 la légende a la ligne de chaque couleur qu\'un tuyau dessine, une fois, celle du tuyau d\'abord : tuyau d\'une grille ou d\'un WC, ou drain de collecte, qui finit au-delà du raccord J par '
    + 'un bout libre, gris (jusqu\'à m231 : pas de ligne « Réseau non déterminé ») ; de même coupé en J ; pas de ligne pour la partie que le plan ne dessine pas (« À supprimer » à l\'avant-projet, « Projet » '
    + 'à l\'état des lieux) ou dessine en bleu (« Projet » à l\'avant-projet ; jusqu\'à m231, la ligne grise y était si le tuyau d\'un WC menait à un drain) ; témoins : tuyau d\'une seule couleur', [].concat(
    deux('grille', tC('grille', 'EP'), E('EP INC')), deux('WC', tC('wc', 'EU'), E('EU INC')), deux('drain de collecte', tC('grille', 'EP', false, true, {drain: 'collecte'}), E('EP INC')),
    deux('grille, coupé', cp('grille', 'EP', 'existant'), E('EP INC')), deux('grille, coupé, « Présumé »', cp('grille', 'EP', 'presume'), E('EP INC')), deux('grille' + SUP, cp('grille', 'EP', 'supprimer'), E('EP INC'), E('EP')),
    deux('grille' + PRO, cp('grille', 'EP', 'projet'), E('EP'), E('EP PRJ')), deux('WC vers un drain, coupé', cp('wc', '', 'existant'), E('EU INC')), deux('WC vers un drain' + SUP, cp('wc', '', 'supprimer'), E('EU INC'), E('EU')),
    deux('WC vers un drain' + PRO, cp('wc', '', 'projet'), E('EU'), E('EU PRJ')), deux('témoin, grille', tC('grille', 'EP', true, false), E('EP')), deux('témoin, WC', tC('wc', 'EU', true, false), E('EU'))), async (d, mode) => (await luPlan(d, mode)).t);
  /* T4 : croquis du générateur, tuyaux sans réseau réunis bout à bout (plusieurs couleurs par tuyau) ; anomalies calculées écartées, une seule à la
     main, sur un ouvrage « Projet » s'il y en a. Une ligne sans trait de sa couleur : celle d'un ouvrage brun (m231) ou gris (m239 ; d25 T3 en juge) ou
     de l'étiquette d'un tuyau */
  const c = {plans: 0, 'de plusieurs couleurs': 0, 'sans bulle': 0}, faux = [];
  for (let g = 1; g <= 60; g++){
    const d = doc(G.gen(g, {avp: true, maxN: 2 + g % 7, exutoires: G.EXUTOIRES.concat(['infiltration', 'puits'])})), r = G.mkRnd(g * 31 + 5), tu = d.el.filter(e => e.k === 'ln' && e.t === 'tr' && !e.p.res), P = d.el.filter(e => e.k === 'pt'), pj = P.filter(e => e.p.st === 'projet'), Q = pj.length ? pj : P;
    tu.forEach(a => tu.forEach(b => { if (a === b || !a.v.length || !b.v.length || !b.v[0].a || a.v[a.v.length - 1].a !== b.v[0].a || (a.p.st || '') !== (b.p.st || '') || b.v.slice(1).some(v => v.a && a.v.some(w => w.a === v.a))) return;
      a.v = a.v.concat(b.v.slice(1)); a.p.sens = 1; b.v = []; }));
    d.el = d.el.filter(e => !e.v || e.v.length); V.anomaliesDoc(copie(d), V.analyser(copie(d), 'edl')).forEach(a => { d.decisions[a.cle] = {st: 'ecartee'}; });
    Object.assign(d, manu(Q[Math.floor(r() * Q.length)].id, [], [], {el: d.el}));
    for (const mode of ['edl', 'avp']){ const p = await luPlan(d, mode), an = V.analyser(copie(d), mode), dom = d.el.filter(e => e.k === 'ln' && e.t === 'tr').map(e => rlDe(d, e.id, an)), n = g + ' ' + mode;
      c.plans++; if (p.T.length > 1) c['de plusieurs couleurs']++; if (!p.bc) c['sans bulle']++; if (p.L.length !== new Set(p.L).size || !!p.lb !== p.bc > 0) faux.push(n + ' (' + p.t + ' ; ' + p.b + ')');
      const m = p.T.filter(k => !p.L.includes(k)), t = p.L.filter(k => !p.T.includes(k) && !/^(INC|MIX)$/.test(k) && !dom.includes(k)); if (m.length || t.length) faux.push(n + ' (' + p.t + ')'); }
  }
  R.ok(!faux.length && c['de plusieurs couleurs'] > 60 && c['sans bulle'] > 5, 'd24 T4 au hasard, 60 croquis, deux modes : chaque couleur de tuyau dessinée a sa ligne, une fois ; ligne de bulle si et seulement si une bulle touche '
    + 'le cadre (' + JSON.stringify(c) + (faux.length ? ' ; écarts, ' + faux.length + ' : ' + faux.slice(0, 4).join(' | ') : '') + ')');
}

/* d25 (m239 ; Q55 a : « Oui : toute couleur dessinée est expliquée »). Plan PDF d'un mode, relevé par VCroquis.releveurPdf sans rien reprendre
   de la légende qu'il juge : s, la couleur de chaque symbole (ordres de sa marque) ; e, la première ligne de chaque étiquette et la couleur
   de ce texte (clé de TXT_RES ; d26) ; t, celles des tuyaux et des collecteurs (traits de .45 et de .7 mm du dessin, hors marque) ; l, les
   lignes de la légende : libellé, couleur de l'échantillon et, si c'est un seul trait de 8 mm, ce trait (épaisseur et tirets). Couleurs :
   clés de VCroquis.RES */
const LIBL = Object.assign({'Eaux usées (EU)': 'EU', 'Eaux pluviales (EP)': 'EP', 'Réseau unitaire': 'UN', Projet: 'PRJ', 'Collecteur EU': 'EU', 'Collecteur EP': 'EP', 'Collecteur unitaire': 'UN'}, LIBR);
const CLER = Object.keys(V.RES).reduce((o, k) => Object.assign(o, {[V.RES[k].rgb.join(',')]: k}), {}), nomC = a => CLER[a.join(',')] || a.join(',');
function luLegende(d, mode){
  const rel = V.releveurPdf(ch.ctx.jspdf.jsPDF, {strict: true}), s = {}, t = {}, l = [], e = {}; V.pdfPlan(copie(d), null, {mode, cible: rel, marque: rel.marque});
  const P = rel.pages[0].ordres, iL = P.findIndex(q => q.m === 'text' && q.lignes[0].t === 'Légende'), xL = P[iL].lignes[0].x; let c = '', ct = '', ep = 0, ti = '', ce = '', F = [];
  P.forEach((q, i) => {
    const m = q.mq < 0 ? {} : rel.marques[q.mq], k = /^set(Draw|Fill|Text)Color$/.test(q.m) && q.a.join() !== '255,255,255' ? nomC(q.a) : '';
    if (q.m === 'setDrawColor') c = nomC(q.a); else if (q.m === 'setLineWidth') ep = q.a[0]; else if (q.m === 'setLineDashPattern') ti = q.a[0].join(' ');
    if (k && m.k === 'symb' && s[m.id] !== k) s[m.id] = (s[m.id] ? s[m.id] + '/' : '') + k;
    if (q.m === 'setTextColor') ct = '#' + q.a.map(v => ('0' + v.toString(16)).slice(-2)).join(''); if (m.k === 'etiq' && q.m === 'text' && (!e[m.id] || e[m.id].t === q.lignes[0].t)) e[m.id] = {t: q.lignes[0].t, c: cleT(ct)};
    if (i <= iL){ if (q.m === 'lines' && !m.k && (ep === .45 || ep === .7)) t[c] = 1; if (i === iL) ce = ''; return; }
    if (q.m === 'text' && Math.abs(q.lignes[0].x - xL - 10) < 1e-6){ l.push({lib: q.lignes.map(z => z.t).join(' '), res: ce, trait: F.length === 1 ? F[0] : ''}); ce = ''; F = []; return; }
    if (k && !ce) ce = k; if (/^(circle|line|lines|rect|text|triangle)$/.test(q.m)) F.push(q.m === 'line' && Math.abs(q.a[2] - q.a[0] - 8) < 1e-6 ? ep + (ti && ', tirets ' + ti) : '');
  });
  return {s, t: Object.keys(t).sort(), l, e};
}
function couleurDesSymboles(){
  const CEU = 'Canalisation EU (eaux usées)', CEP = 'Canalisation EP (eaux pluviales)', CPR = 'Canalisation projetée', EUS = 'Eaux usées (EU)', EPS = 'Eaux pluviales (EP)', UNS = 'Réseau unitaire', IND = 'Réseau non déterminé',
    PRA = 'Plusieurs réseaux atteints', PRO = 'Projet', PRJ = {st: 'projet'}, SUP = {st: 'supprimer'};
  /* « objet couleur … ; tuyaux et collecteurs ; lignes d'échantillon à un trait », puis l'échantillon de chaque libellé de plus */
  const dit = (r, L) => Object.keys(r.s).map(id => id + ' ' + r.s[id]).join(' ') + ' ; ' + r.t.join(' ') + ' ; ' + r.l.filter(q => q.trait).map(q => q.lib).join(' + ')
    + (L || []).map(lib => ' ; ' + lib + ' : ' + r.l.filter(q => q.lib === lib).map(q => q.res).join(', ')).join('');
  const lot = (n, cas) => { const e = []; cas.forEach(([q, d, mode, o, L]) => { const v = sur(() => dit(luLegende(d, mode), L)); if (v !== o) e.push(q + ', ' + mode + ' : ' + v); });
    R.ok(!e.length, 'd25 ' + n + ' (' + cas.length + ' plans' + (e.length ? ' ; écarts, ' + e.length + ' : ' + e.slice(0, 5).join(' | ') : '') + ')'); };
  const deux = (n, d, o, p, L) => [[n, d, 'edl', o, L], [n, d, 'avp', p === undefined ? o : p, L]];
  const vers = (o, res) => doc({o: o.map((t, i) => [t.slice(0, 1), t, 4 * i, 6]).concat([['b', 'boite', 0, 0, {res}]]), l: o.map((t, i) => ['L' + i, 'tr', '', '', [t.slice(0, 1), 'b']])});
  const col = res => ['C', 'col', res, '', [[-5, -6], [5, -6]]], seul = (id, t, p) => doc({o: [[id, t, 0, 0, p]]});
  /* raccord J posé à la main sur le passage du tuyau d'un WC vers une boîte EU : gris ; le tuyau coupé sur lui, de sa couleur (m187) */
  const rac = coupe => { const d = doc({o: [['w', 'wc', 0, 0], ['J', 'jonction', 3, 0], ['b', 'boite', 6, 0, {res: 'EU'}]], l: [['L', 'tr', '', '', ['w', 'J', 'b']]]}); d.el[1].auto = false; if (coupe) V.couper(d, 'L', {som: 1, cote: 0}); return d; };
  lot('T1 plan PDF, la couleur de chaque symbole a sa ligne à la légende : sans tuyau ni collecteur de cette couleur, une ligne de plus, « ' + [EUS, EPS, UNS, IND].join(' », « ') + ' » (jusqu\'à la v1.7.8 : pas de ligne)', [].concat(
    deux('descente vers une boîte EU', vers(['descente'], 'EU'), 'd EP b EU ; EU ; ' + [CEU, EPS].join(' + ')),
    deux('WC et descente vers une boîte unitaire', vers(['wc', 'descente'], 'UN'), 'w EU d EP b UN ; UN ; ' + ['Canalisation unitaire', EUS, EPS].join(' + ')),
    deux('WC seul', seul('w', 'wc'), 'w EU ;  ; ' + EUS), deux('regard isolé', seul('r', 'regard'), 'r INC ;  ; ' + IND), deux('puisard seul', seul('p', 'puisard'), 'p EP ;  ; ' + EPS),
    deux('boîte unitaire seule', seul('b', 'boite', {res: 'UN'}), 'b UN ;  ; ' + UNS), deux('raccord posé sur un tuyau', rac(), 'w EU J INC b EU ; EU ; ' + [CEU, IND].join(' + ')),
    deux('collecteur unitaire, WC et descente sans tuyau', doc({o: [['w', 'wc', 0, 0], ['d', 'descente', 3, 0]], l: [col('UN')]}), 'w EU d EP ; UN ; ' + ['Collecteur unitaire', EUS, EPS].join(' + '))));
  lot('T1 témoins : une ligne de tuyau, ou de collecteur, du même réseau l\'explique déjà : aucune ligne de plus', [].concat(
    deux('descente et tuyau EP', vers(['descente'], 'EP'), 'd EP b EP ; EP ; ' + CEP), deux('collecteur EP, descente sans tuyau', doc({o: [['d', 'descente', 0, 0]], l: [col('EP')]}), 'd EP ; EP ; Collecteur EP'),
    deux('raccord posé sur un tuyau coupé là', rac(true), 'w EU J EU b EU ; EU ; ' + CEU)));
  /* T2 : r « Projet » (bleu), R existant sur le tuyau d'un WC (rouge), avant ou après lui ; de même deux destinations et deux appareils de même nom */
  const wR = av => { const d = doc({o: [['r', 'regard', 9, 0, PRJ], ['w', 'wc', 0, 6], ['R', 'regard', 0, 0]], l: [['L', 'tr', 'EU', '', ['w', 'R']]]}); if (!av) d.el.push(d.el.shift()); return d; };
  const paire = (t, p) => doc({o: [['p', t, 0, 0, Object.assign({}, p, PRJ)], ['x', t, 5, 0, p]]}), ET = {nom: 'Étang', ab: 'Ét'}, BI = {nom: 'Bidet', ab: 'Bi'};
  lot('T2 avant-projet, échantillon d\'un type : bleu si le plan n\'en dessine que des objets « Projet » (jusqu\'à la v1.7.8 : gris, rouge ou vert), et la ligne « Projet » s\'il n\'y a pas de « ' + CPR + ' » ; '
    + 'sinon, couleur du premier objet qui n\'est pas « Projet »', [].concat(
    deux('regard « Projet » seul', seul('r', 'regard', PRJ), ' ;  ;  ; Regard : ', 'r PRJ ;  ; Projet ; Regard : PRJ', ['Regard']),
    deux('regard et tuyau « Projet »', doc({o: [['r', 'regard', 0, 0, PRJ]], l: [['L', 'tr', '', 'projet', ['r', [8, 0]]]]}), ' ;  ;  ; Regard : ', 'r PRJ ; PRJ ; ' + CPR + ' ; Regard : PRJ', ['Regard']),
    deux('« Projet », puis existant', wR(true), 'w EU R EU ; EU ; ' + CEU + ' ; Regard : EU', 'r PRJ w EU R EU ; EU ; ' + CEU + ' + Projet ; Regard : EU', ['Regard']),
    deux('existant, puis « Projet »', wR(false), 'w EU R EU ; EU ; ' + CEU + ' ; Regard : EU', 'w EU R EU r PRJ ; EU ; ' + CEU + ' + Projet ; Regard : EU', ['Regard']),
    ...[['destination', 'exutoire', ET, 'Étang (Ét)', 'EP', EPS], ['autre appareil', 'autre_eu', BI, 'Bidet (Bi)', 'EU', EUS]].map(([n, t, p, L, k, S]) => [].concat(
      deux(n + ' « Projet » seule de son nom', seul('p', t, Object.assign({}, p, PRJ)), ' ;  ;  ; ' + L + ' : ', 'p PRJ ;  ; Projet ; ' + L + ' : PRJ', [L]),
      deux(n + ' « Projet », puis existante', paire(t, p), 'x ' + k + ' ;  ; ' + S + ' ; ' + L + ' : ' + k, 'p PRJ x ' + k + ' ;  ; ' + S + ' + Projet ; ' + L + ' : ' + k, [L])))));
  /* T3 : oracle au hasard. Chaque couleur dessinée (symboles, tuyaux, collecteurs) a sa ligne ; chaque ligne, une seule fois, l'échantillon de
     son réseau, d'une couleur dessinée ; une ligne sans « Canalisation » seulement sans tuyau ni collecteur de ce réseau, après eux et dans
     l'ordre fixe ; l'échantillon d'un type (sans les noms libres, vus en T2) : la couleur, au dessin, de son premier objet qui n'est pas « Projet » */
  const ORD = ['EU', 'EP', 'UN', 'INC', 'MIX', 'PRJ'], DEPLUS = [EUS, EPS, UNS, PRO], n = {plans: 0, 'avec une ligne de plus': 0, 'avec deux ou plus': 0}, faux = [];
  const libT = x => { const y = V.TYPES[x.t]; return y.lib + (y.ab && y.ab !== y.lib ? ' (' + y.ab + ')' : ''); };
  for (let g = 1; g <= 150; g++) for (const mode of ['edl', 'avp']){
    const d = doc(G.gen(g, {avp: true, maxN: 1 + g % 8, maxS: 1 + g % 5, sources: G.SOURCES.concat(['autre_eu', 'autre_ep', 'caniveau']), exutoires: G.EXUTOIRES.concat(['infiltration', 'puits', 'exutoire'])}));
    const r = luLegende(d, mode), K = r.l.filter(q => LIBL[q.lib]), e = [], vus = [...new Set(Object.values(r.s).concat(r.t))], plus = K.findIndex(q => DEPLUS.includes(q.lib)), types = {};
    vus.forEach(k => { if (!K.some(q => LIBL[q.lib] === k)) e.push(k + ' sans ligne'); });
    K.forEach((q, i) => {
      const k = LIBL[q.lib], cl = /^Collecteur/.test(q.lib), J = K.filter(z => LIBL[z.lib] === k);
      if (q.res !== k || q.trait !== (cl ? .7 : .45) + (k === 'INC' ? ', tirets 1.6 1.2' : '')) e.push('échantillon de « ' + q.lib + ' »');
      if (!vus.includes(k) && !(cl && d.el.some(x => x.t === 'col' && x.p.res === k && x.p.st === 'projet'))) e.push('« ' + q.lib + ' » de trop');
      if (J.some(z => z !== q && (z.lib === q.lib || DEPLUS.includes(q.lib)))) e.push('« ' + q.lib + ' » en double');
      if (plus >= 0 && i > plus && (/^C/.test(q.lib) || ORD.indexOf(k) <= ORD.indexOf(LIBL[K[i - 1].lib]))) e.push('« ' + q.lib + ' » mal placée');
    });
    d.el.forEach(x => { if (r.s[x.id] && !/^(jonction|exutoire|autre_e[up])$/.test(x.t) && (types[libT(x)] || 'PRJ') === 'PRJ') types[libT(x)] = r.s[x.id]; });
    Object.keys(types).forEach(t => { if (!r.l.some(q => q.lib === t && !q.trait && q.res === types[t])) e.push('échantillon de « ' + t + ' »'); });
    const p = K.filter(q => DEPLUS.includes(q.lib)).length; n.plans++; if (p) n['avec une ligne de plus']++; if (p > 1) n['avec deux ou plus']++; if (e.length) faux.push(g + ' ' + mode + ' (' + e.join(', ') + ')');
  }
  R.ok(!faux.length && n['avec une ligne de plus'] > 60 && n['avec deux ou plus'] > 5, 'd25 T3 au hasard, 150 croquis, deux modes : chaque couleur que dessinent un symbole, un tuyau ou un collecteur a sa ligne, une '
    + 'fois, avec un trait de cette couleur ; aucune ligne d\'une couleur absente du dessin ; ordre fixe ; échantillon de chaque type (' + JSON.stringify(n) + (faux.length ? ' ; écarts, ' + faux.length + ' : ' + faux.slice(0, 5).join(' | ') : '') + ')');
  /* T4 : bout(auto) : raccord O au bout du tuyau M, indiqué EU, d'une boîte B au réseau EP : brun, caché (posé d'office) ou montré (à la main) */
  const bout = auto => { const d = doc({o: [['O', 'jonction', 0, 6], ['B', 'boite', 0, 0, {res: 'EP'}]], l: [['M', 'tr', 'EU', '', ['O', 'B']]]}); d.el[0].auto = auto; return d; };
  const wd = p => doc({o: [['w', 'wc', 0, 0], ['d', 'descente', 4, 0, p]]}), ANN = ['Point de test', 'Zone suspecte'];
  lot('T4 pas de ligne pour un objet que le plan ne dessine pas (raccord caché, « Projet » à l\'état des lieux, « À supprimer » à l\'avant-projet), ni pour une annotation, que sa propre ligne explique ; un objet '
    + 'd\'un type inconnu est dessiné en gris, ou en bleu : ligne de cette couleur', [].concat(
    deux('raccord caché', bout(), 'B EP ; EU ; ' + [CEU, EPS].join(' + ')), deux('raccord montré', bout(false), 'O MIX B EP ; EU ; ' + [CEU, EPS, PRA].join(' + ')),
    deux('descente « Projet »', wd(PRJ), 'w EU ;  ; ' + EUS, 'w EU d PRJ ;  ; ' + [EUS, PRO].join(' + ')), deux('descente « À supprimer »', wd(SUP), 'w EU d EP ;  ; ' + [EUS, EPS].join(' + '), 'w EU ;  ; ' + EUS),
    deux('annotations', doc({o: [['z', 'zone', 0, 0], ['t', 'test', 5, 5]]}), 't ANN ;  ;  ; ' + ANN.map(t => t + ' : ANN').join(' ; '), undefined, ANN),
    deux('annotations « Projet » (fichier modifié)', doc({o: [['z', 'zone', 0, 0, PRJ], ['t', 'test', 5, 5, PRJ]]}), ' ;  ;  ; ' + ANN.map(t => t + ' : ').join(' ; '), 't PRJ ;  ; Projet ; Point de test : PRJ ; Zone suspecte : ANN', ANN),
    deux('type inconnu', seul('x', 'inconnu'), 'x INC ;  ; ' + IND), deux('type inconnu « Projet »', seul('x', 'inconnu', PRJ), ' ;  ; ', 'x PRJ ;  ; Projet'),
    deux('collecteur « Projet » (fichier modifié)', doc({l: [['C', 'col', 'EU', 'projet', [[-5, 0], [5, 0]]]]}), ' ;  ; ', ' ; PRJ ; Collecteur EU + Projet')));
  /* ordre : tuyau présumé M au réseau m, du raccord O (montré, brun) à une boîte B au réseau q ; WC, descente, boîte unitaire, regard et grille
     « Projet » sans tuyau ; le croquis dans six ordres */
  const six = (m, q, k) => { const d = doc({o: [['g', 'grille', 8, 0, PRJ], ['r', 'regard', 12, 0], ['U', 'boite', 16, 0, {res: 'UN'}], ['O', 'jonction', 0, 6], ['B', 'boite', 0, 0, {res: q}], ['d', 'descente', 20, 0], ['w', 'wc', 24, 0]],
    l: [['M', 'tr', m, 'presume', ['O', 'B']]]}); d.el[3].auto = false; const e = k % 2 ? d.el.slice().reverse() : d.el; d.el = e.slice(k).concat(e.slice(0, k)); return d; };
  const mal = []; let vus = 0;
  [['EU', 'EP', [CEU, EPS, UNS, IND, PRA]], ['EP', 'EU', [CEP, EUS, UNS, IND, PRA]], ['UN', 'EP', ['Canalisation unitaire', EUS, EPS, IND, PRA]]].forEach(([m, q, o]) => ['edl', 'avp'].forEach(mode => { for (let k = 0; k < 6; k++){
    const att = o.concat(mode === 'avp' ? [PRO] : [], 'Tracé présumé (tirets)'), v = sur(() => luLegende(six(m, q, k), mode).l.map(z => z.lib).slice(0, att.length).join(' + ')); vus++; if (v !== att.join(' + ')) mal.push(m + ' ' + mode + ' ' + k + ' : ' + v); } }));
  R.ok(!mal.length, 'd25 T4 ordre fixe, quel que soit celui des objets : le tuyau, puis « ' + [EUS, EPS, UNS, IND, PRA, PRO].join(' », « ') + ' », puis « Tracé présumé (tirets) » (' + vus + ' plans'
    + (mal.length ? ' ; écarts, ' + mal.length + ' : ' + mal.slice(0, 3).join(' | ') : '') + ')');
}

/* d26 (m262 ; Q65 a du 26 déc. 2026 : « De la couleur de leur tuyau (rouge) » ; « Le dessin seulement : l'anomalie et la conclusion ne changent
   pas »). Ce que chaque support montre des ouvrages traversés, dans l'ordre du dessin : couleur du symbole et étiquette (sa première ligne, dans sa
   couleur), à l'écran, au plan PDF (voie de l'aperçu) et, à l'état des lieux, au DXF. « R rouge « Regard » » : tous s'accordent ; « R écran bleu […],
   plan […] » : non, ou le plan ne le dessine pas (« absent »). Puis les lignes de réseau de la légende du plan ; l'échantillon d'une sorte d'ouvrage
   a la couleur de son premier symbole (sinon : dit) */
const NOMR = {EU: 'rouge', EP: 'vert', MIX: 'brun', PRJ: 'bleu', INC: 'gris', UN: 'violet'}, cleT = c => Object.keys(V.TXT_RES).find(k => V.TXT_RES[k].toLowerCase() === c) || c, cleA = n => Object.keys(V.RES).find(k => V.RES[k].aci === +n) || n;
const dessus = e => e.k === 'pt' && (V.TYPES[e.t] || {}).role === 'passage';
function voit(d, mode){
  const an = V.analyser(copie(d), mode), P = luLegende(d, mode), X = mode === 'edl' ? dxf(d).ents : [], O = d.el.filter(dessus);
  const dit = (c, t, k) => (NOMR[c] || c || 'absent') + (c && t ? ' « ' + t + ' »' + (k === c ? '' : ' en ' + (NOMR[k] || k)) : '');
  const l = O.map(e => {
    const seul = Object.assign({}, d, {el: [e]}), vue = new V.Vue(800, 600), a = canevas(), b = canevas(); vue.s = 60; vue.cx = e.x; vue.cy = e.y;
    V.dessinerCroquis(a.ctx, seul, an, vue, 1, {etiquettes: false}); V.dessinerCroquis(b.ctx, seul, an, vue, 1, {});
    const s = [...new Set(a.traits.map(t => t.coul).concat(a.ctx.strokeStyle, a.ctx.fillStyle).map(c => CLER[(/^rgb\((.*)\)$/.exec(c) || ['', ''])[1].replace(/ /g, '')]).filter(Boolean))].join('/');
    const T = b.textes.filter(t => cleT(t.coul) !== t.coul), t1 = String(V.texteEtiquette(e, an) || '').split('\n')[0], p = P.e[e.id] || {}, vus = [dit(s, T.length ? T[0].t : '', T.length ? cleT(T[0].coul) : ''), dit(P.s[e.id], p.t, p.c)];
    if (mode === 'edl'){ const i = X.find(q => q.type === 'INSERT' && Math.hypot(q.a.x - e.x, q.a.y - e.y) < 1e-3), te = X.filter(q => q.cal === 'VEDE-ETIQUETTES' && /TEXT/.test(q.type) && t1 && q.c['1'].split('\\P')[0] === t1);
      vus.push(dit(i && cleA(i.c['62']), te.length ? t1 : '', [...new Set(te.map(q => cleA(q.c['62'])))].join('/'))); }
    return e.id + ' ' + (new Set(vus).size === 1 ? vus[0] : ['écran ', 'plan ', 'DXF '].slice(0, vus.length).map((n, i) => n + vus[i]).join(', '));
  }), sortes = [...new Set(O.filter(e => P.s[e.id] && e.t !== 'jonction').map(e => e.t))];
  return l.join(' ') + ' ; ' + P.l.filter(q => LIBL[q.lib]).map(q => q.lib).join(' + ') + sortes.map(t => {
    const lib = V.TYPES[t].lib + (V.TYPES[t].ab ? ' (' + V.TYPES[t].ab + ')' : ''), q = P.l.find(z => z.lib === lib), e = O.find(z => z.t === t && P.s[z.id] && z.p.st !== 'projet');
    return e && (!q || q.res !== P.s[e.id]) ? ' ; échantillon de « ' + lib + ' » : ' + (q ? q.res : 'aucun') : ''; }).join('');
}
function ouvrageDuTuyau(){
  const CEU = 'Canalisation EU (eaux usées)', CEP = 'Canalisation EP (eaux pluviales)', CPR = 'Canalisation projetée', EUS = 'Eaux usées (EU)', EPS = 'Eaux pluviales (EP)', PRA = 'Plusieurs réseaux atteints', PRJ = {st: 'projet'}, SUP = {st: 'supprimer'};
  /* cas : [nom, croquis, attendu à l'état des lieux, à l'avant-projet (le même par défaut ; null : non regardé)] */
  const lot = (n, cas) => { let vus = 0; const e = []; cas.forEach(([q, d, o, a]) => [['edl', o], ['avp', a === undefined ? o : a]].forEach(([m, at]) => { if (at === null) return; const v = sur(() => voit(d, m)); vus++;
    if (v !== at) e.push(q + ', ' + m + ' : ' + v); })); R.ok(!e.length, 'd26 ' + n + ' (' + vus + ' plans' + (e.length ? ' ; écarts, ' + e.length + ' : ' + e.slice(0, 5).join(' | ') : '') + ')'); };
  const lot2 = (n, cas) => { const e = []; cas.forEach(([q, d, m, o]) => { const v = sur(() => annotes(d, m)); if (v !== o) e.push(q + ', ' + m + ' : ' + v); }); R.ok(!e.length, 'd26 ' + n + ' (' + cas.length + ' plans' + (e.length ? ' ; écarts, ' + e.length + ' : ' + e.slice(0, 5).join(' | ') : '') + ')'); };
  const cr = (o, l) => { const d = doc({o, l}); d.el.forEach(e => { if (e.k === 'pt') e.lab = null; if (e.t === 'jonction') e.auto = false; }); return d; };
  const tu = (id, v, res, st, sens) => [id, 'tr', res || '', st || '', v, sens || 0], dr = (v, st) => ['T', 'tr', '', st || '', v, 0, INFIL], RD = (p, t) => ['R', t || 'regard', 0, 6, p], J = ['J', 'jonction', 0, 0], FIN = [10, 0];
  /* sources s, réunies en R (p : ses propriétés ; t : sa sorte), un tuyau M de R au raccord J, premier sommet du drain ; res, st : réseau et
     statut des tuyaux */
  const vers = (s, p, t, res, st) => cr(s.map((q, i) => ['s' + i, q, 4 * i, 12]).concat([RD(p, t), J]), s.map((q, i) => tu('L' + i, ['s' + i, 'R'], res, st)).concat([tu('M', ['R', 'J'], res, st), dr(['J', FIN])]));
  const surDrain = s => cr([['s', s, 0, 12], ['R', 'regard', 0, 0], ['M', 'regard', 4, 0], ['r', 'jonction', 7, 0], ['B', 'regard', 10, 0]].slice(s ? 0 : 1), (s ? [tu('L', ['s', 'R'])] : []).concat([dr(['R', 'M', 'r', 'B'])]));
  const REG = 'R rouge « Regard » J rouge ; ' + CEU, VERT = 'R vert « Regard EP » J vert ; ';
  lot('T1 à T4 l\'ouvrage posé sur le tuyau d\'un WC qui va vers un drain d\'infiltration est rouge comme lui, et son étiquette (« Regard », sans « EP »), à l\'écran, au plan PDF et au DXF ; la légende du plan n\'a plus de '
    + 'ligne « ' + EPS + ' » (jusqu\'à m261 : vert, « Regard EP »)', [
    ['T1 regard entre deux tuyaux', vers(['wc']), REG], ['T1 étiquette écrite par l\'opérateur', vers(['wc'], {etiq: 'Regard EP fictif'}), 'R rouge « Regard EP fictif » J rouge ; ' + CEU],
    ['T1 regard sur le passage du tuyau', cr([['s', 'wc', 0, 12], RD(), J], [tu('L', ['s', 'R', 'J']), dr(['J', FIN])]), REG],
    ['T2 fosse, puis regard', cr([['s', 'wc', 0, 12], ['F', 'fosse', 0, 9], RD(), J], [tu('L', ['s', 'F']), tu('M', ['F', 'R']), tu('N', ['R', 'J']), dr(['J', FIN])]), 'F rouge « Fosse septique » ' + REG]]
    .concat(['te', 'pr', 'clapet'].map(t => ['T2 ' + t, vers(['wc'], {}, t), 'R rouge « ' + V.TYPES[t].lib + ' » J rouge ; ' + CEU]), [
    ['T3 WC et douche réunis à un raccord', vers(['wc', 'douche'], {}, 'jonction'), 'R rouge J rouge ; ' + CEU],
    ['T4 regards en tête, au milieu et au bout du drain, raccord sur son passage', surDrain('wc'), 'R rouge « Regard » M rouge « Regard » r rouge B rouge « Regard » ; ' + CEU],
    ['boîte EU que l\'eau traverse avant le drain', cr([['s', 'wc', 0, 12], RD(), ['B', 'boite', 0, 3, {res: 'EU'}], J], [tu('L', ['s', 'R']), tu('M', ['R', 'B']), tu('N', ['B', 'J']), dr(['J', FIN])]),
      'R rouge « Regard » B rouge « Boîte de branchement EU » J rouge ; ' + CEU]]));
  /* au-delà du drain, un trop-plein Q au réseau q, de K à une boîte EU ou à un collecteur unitaire (u) */
  const plus = (s, q, u) => { const d = vers(s), e = cr([['K', 'jonction', 5, 0], u ? ['X', 'jonction', 5, -6] : ['X', 'boite', 5, -6, {res: 'EU'}]], [tu('Q', ['K', 'X'], q)].concat(u ? [['C', 'col', 'UN', '', [[0, -6], 'X', FIN.map((x, i) => i ? -6 : x)]]] : []));
    d.el[d.el.length - 1].v.splice(1, 0, {x: 5, y: 0, a: 'K'}); d.el = d.el.concat(e.el); return d; };
  const BEU = ' X rouge « Boîte de branchement EU » ; ';
  lot('T5 à T8 tuyaux de couleurs différentes : couleur du réseau jugé, comme avant ; descente seule : vert, « Regard EP » ; réseau EU au-delà du drain : rouge sur le tuyau du WC, vert sur celui de la descente, brun sur le tuyau '
    + 'commun ; drain vert : rouge sur le tuyau du WC, vert sur le drain', [
    ['T5 WC et descente', vers(['wc', 'descente']), VERT + [CEU, CEP].join(' + ')], ['T6 descente', vers(['descente']), VERT + CEP],
    ['T6 descente, regards du drain', surDrain('descente'), 'R vert « Regard EP » M vert « Regard EP » r vert B vert « Regard EP » ; ' + CEP], ['T6 drain sans source', surDrain(''), 'R vert « Regard EP » M vert « Regard EP » r vert B vert « Regard EP » ; ' + CEP],
    ['T7 WC', plus(['wc'], 'EU'), 'R rouge « Regard » J rouge K rouge' + BEU + CEU], ['T7 WC, trop-plein sans réseau', plus(['wc'], ''), 'R rouge « Regard » J rouge K brun' + BEU + [CEU, PRA].join(' + ')],
    ['T7 descente', plus(['descente'], 'EU'), 'R vert « Regard » J vert K rouge' + BEU + [CEP, CEU].join(' + ')], ['T7 WC et descente', plus(['wc', 'descente'], 'EU'), 'R brun « Regard » J brun K rouge' + BEU + [CEU, CEP, PRA].join(' + ')],
    ['T11 WC, collecteur unitaire au-delà', plus(['wc'], 'UN', true), 'R rouge « Regard » J rouge K brun X brun ; ' + ['Collecteur unitaire', CEU, 'Canalisation unitaire', PRA].join(' + ')],
    ['T8 descente plus loin sur le drain', cr([['s', 'wc', 0, 12], RD(), J, ['d', 'descente', 5, 12], ['S', 'regard', 5, 0], ['Z', 'regard', 8, 0]], [tu('L', ['s', 'R']), tu('M', ['R', 'J']), tu('N', ['d', 'S']), dr(['J', 'S', 'Z', FIN])]),
      'R rouge « Regard » J rouge S vert « Regard EP » Z vert « Regard EP » ; ' + [CEU, CEP].join(' + ')]]);
  /* témoins : le même tuyau vers autre chose qu'un drain d'infiltration */
  const autre = (x, l, res, s) => cr([['s', s || 'wc', 0, 12], RD()].concat(x), [tu('L', ['s', 'R'], res), tu('M', ['R', 'X'], res)].concat(l || [])), EXU = Object.keys(V.TYPES).filter(t => V.TYPES[t].exu);
  lot('T9 témoins, comme avant : tuyau d\'un WC vers chaque exutoire (' + EXU.join(', ') + '), vers un drain de collecte, vers un collecteur EP ; tuyau au réseau EU indiqué qui contredit une boîte EP, un collecteur EP, un puisard (derrière une boîte, ou à côté du drain)', [
    ['drain de collecte', autre([['X', 'jonction', 0, 0], ['B', 'boite', 10, 0, {res: 'EP'}]], [['D', 'tr', '', '', ['X', 'B'], 0, {drain: 'collecte'}]]), 'R vert « Regard EP » X vert B vert « Boîte de branchement EP » ; ' + [CEP, EUS].join(' + ')],
    ['collecteur EP', autre([['X', 'jonction', 0, 0]], [['C', 'col', 'EP', '', [[-5, 0], 'X', [5, 0]]]]), 'R vert « Regard EP » X vert ; ' + ['Collecteur EP', CEP, EUS].join(' + ')],
    ['tuyau indiqué EU d\'une descente, boîte EP', autre([['X', 'boite', 0, 0, {res: 'EP'}]], [], 'EU', 'descente'), 'R brun « Regard » X vert « Boîte de branchement EP » ; ' + [CEU, EPS, PRA].join(' + ')],
    ['tuyaux orientés, l\'un vers un collecteur EU, l\'autre, indiqué EU, vers un collecteur EP', cr([['s', 'wc', 0, 12], RD(), ['X', 'jonction', 0, 0], ['Y', 'jonction', 10, 6]], [tu('L', ['s', 'R'], '', '', 1), tu('M', ['R', 'X'], '', '', 1),
      tu('N', ['R', 'Y'], 'EU', '', 1), ['C', 'col', 'EU', '', [[-5, 0], 'X', [5, 0]]], ['E', 'col', 'EP', '', [[10, 0], 'Y', [10, 12]]]]), 'R brun « Regard » X rouge Y brun ; ' + ['Collecteur EU', 'Collecteur EP', PRA, CEU].join(' + ')],
    ['tuyau indiqué EU sans appareil, derrière une boîte EP qui mène à un puisard', cr([['A', 'regard', 0, 8], RD(), ['K', 'boite', 0, 0, {res: 'EP'}], ['X', 'puisard', 10, 0]], [tu('L', ['A', 'R'], 'EU'), tu('M', ['R', 'K']), tu('N', ['K', 'X'])]), 'A brun « Regard » R brun « Regard » K vert « Boîte de branchement EP » ; ' + [CEU, CEP, PRA].join(' + ')],
    ['tuyau indiqué EU, puisard et drain', autre([['X', 'puisard', -4, 0], J], [tu('N', ['R', 'J'], 'EU'), dr(['J', FIN])], 'EU'), 'R brun « Regard » J brun ; ' + [CEU, EPS, PRA].join(' + ')]]
    .concat(EXU.map(t => [t, autre([['X', t, 0, 0]]), 'R vert « Regard EP » ; ' + [CEP, EUS].join(' + ')])));
  lot('T9 la boîte de branchement sans réseau et le regard public posés sur le tuyau d\'un WC vers un drain, le regard que tiennent un drain rouge et un collecteur EP gardent leur couleur et leur texte [p] ; le raccord du drain, au bout '
    + 'de ce tuyau, est rouge', ['boite', 'regard_pub'].map(t =>
    [t, vers(['wc'], {}, t), 'R vert « ' + V.TYPES[t].lib + ' EP » J rouge ; ' + [CEU, EPS].join(' + ')])
    .concat([['regard', cr([['s', 'wc', 0, 12], J, ['R', 'regard', 5, 0]], [tu('L', ['s', 'J']), dr(['J', 'R']), ['C', 'col', 'EP', '', [[5, -5], 'R', [5, 5]]]]), 'J rouge R vert « Regard EP » ; ' + ['Collecteur EP', CEU].join(' + ')]]));
  lot('T9 [p] tuyau au réseau EU indiqué vers le seul drain, une boîte EP entre eux ou non : de même, l\'ouvrage est rouge comme lui (jusqu\'à m261 : brun) ; brun s\'il mène aussi à un puisard', [
    ['WC', vers(['wc'], {}, 'regard', 'EU'), REG], ['descente', vers(['descente'], {}, 'regard', 'EU'), REG + ' + ' + CEP],
    ['boîte EP que l\'eau traverse avant le drain, où arrive aussi un regard relié à un puisard', cr([['s', 'wc', 0, 12], RD(), ['K', 'boite', 0, 0, {res: 'EP'}], ['d', 'descente', -8, 6], ['P', 'regard', -8, 0], ['X', 'puisard', -8, -6]],
      [tu('L', ['s', 'R'], 'EU'), tu('M', ['R', 'K'], 'EU'), tu('N', ['d', 'P']), tu('O', ['P', 'K']), tu('Q', ['P', 'X']), dr(['K', FIN])]), 'R rouge « Regard » K vert « Boîte de branchement EP » P vert « Regard EP » ; ' + [CEU, CEP].join(' + ')],
    ['boîte EP qui mène à un puisard et au drain', cr([['s', 'wc', 0, 12], ['K', 'boite', 0, 9, {res: 'EP'}], ['X', 'puisard', -8, 9], RD(), ['F', 'fosse', 0, 0]], [tu('L', ['s', 'K']), tu('Q', ['K', 'X']), tu('M', ['K', 'R'], 'EU'), tu('N', ['R', 'F'], 'EU'), dr(['F', FIN])]), 'K vert « Boîte de branchement EP » R brun « Regard » F rouge « Fosse septique » ; ' + [CEP, CEU, PRA].join(' + ')]]);
  /* T10 : le jugement ne suit pas la couleur */
  const T10 = vers(['wc'], {tampon: 'beton'}), k10 = juge(T10), a10 = k10.L.filter(a => a.cle === 'tampon:R');
  R.ok(a10.length === 1 && a10[0].obs === 'Regard EP : tampon béton' && a10[0].nc === false && k10.an.resPt.R === 'EP' && sur(() => voit(T10, 'edl')) === REG, 'd26 T10 tampon béton sur le regard rouge : toujours jugé en EP, « Regard EP : tampon béton », en réserve ('
    + a10.map(a => a.obs + ', ' + (a.nc ? 'NC' : 'réserve')).join(' | ') + ' ; ' + sur(() => voit(T10, 'edl')) + ')');
  /* T11 : avant-projet et tuyau coupé */
  const coupe = (o, v, som) => { const d = cr(o, [tu('L', v), dr(['J', FIN])]); d.el.find(e => e.id === 'J').auto = false; V.couper(d, 'L', {som, cote: 0}); return d; };
  lot('T11 avant-projet : un ouvrage « Projet » reste bleu, « Projet : Regard EP » ; un ouvrage « À supprimer » suit la couleur que son tuyau a à l\'état des lieux ; l\'ouvrage existant garde celle de son tuyau quand la suite est « Projet » ; '
    + 'tuyau coupé : l\'ouvrage posé entre ses deux parties est de leur couleur', [
    ['regard « Projet »', vers(['wc'], PRJ), 'R écran bleu « Projet : Regard », plan absent, DXF bleu « Projet : Regard » J rouge ; ' + CEU, 'R bleu « Projet : Regard EP » J rouge ; ' + [CEU, 'Projet'].join(' + ')],
    ['regard « À supprimer »', vers(['wc'], SUP), REG, 'R écran rouge « À supprimer : Regard », plan absent J rouge ; ' + CEU],
    ['tuyau et drain « Projet »', cr([['s', 'wc', 0, 12], RD(), J], [tu('L', ['s', 'R']), tu('M', ['R', 'J'], '', 'projet'), dr(['J', FIN], 'projet')]), 'R gris « Regard » J gris ; ' + ['Réseau non déterminé', EUS].join(' + '), 'R rouge « Regard » J rouge ; ' + [CEU, CPR].join(' + ')],
    ['regard que seul un drain « Projet » tient', cr([['s', 'wc', 0, 12], J, ['R', 'regard', 5, 0]], [tu('L', ['s', 'J']), dr(['J', 'R', FIN], 'projet')]), 'J gris R gris « Regard » ; ' + ['Réseau non déterminé', EUS].join(' + '), 'J rouge R rouge « Regard » ; ' + [CEU, CPR].join(' + ')],
    ['tuyau coupé au regard', coupe([['s', 'wc', 0, 12], RD(), J], ['s', 'R', 'J'], 1), REG],
    ['tuyau coupé avant le regard', coupe([['s', 'wc', 0, 12], ['C', 'jonction', 0, 9], RD(), J], ['s', 'C', 'R', 'J'], 1), 'C rouge ' + REG]]);
  /* T12 : tableau « Ouvrages annotés » du plan PDF : « ouvrage | réseau » de chaque ligne (textes de 8 pt en maigre sous son titre) */
  const annotes = (d, mode) => { d = copie(d); d.el.forEach(e => { e.p.obs = 'Note fictive ' + e.id; }); const rel = V.releveurPdf(ch.ctx.jspdf.jsPDF, {strict: true}), c = []; let ici = false; V.pdfPlan(d, null, {mode, cible: rel});
    rel.pages.forEach(p => p.ordres.filter(o => o.m === 'text').forEach(o => { const t = o.lignes.map(l => l.t).join(' '); if (/^Page \d/.test(t)) return; if (o.police.pt !== 8) ici = t === 'Ouvrages annotés'; else if (ici && o.police.style === 'normal') c.push(t); }));
    return c.reduce((L, t, i) => { if (i % 3 < 2) L.push(t); return L; }, []).map((t, i, L) => i % 2 ? '' : t + ' | ' + L[i + 1]).filter(Boolean).join(' ; '); };
  const FR = cr([['s', 'wc', 0, 12], ['F', 'fosse', 0, 9], RD(), J], [tu('L', ['s', 'F']), tu('M', ['F', 'R', 'J']), dr(['J', FIN])]), TD = ' ; Tronçon | EU ; Tronçon | EU ; Drain d\'infiltration | EU';
  lot2('T12 tableau « Ouvrages annotés » : aucun réseau pour l\'ouvrage dont la couleur n\'est pas celle du réseau jugé (jamais « EU » ; jusqu\'à m261 : « EP » ou « plusieurs réseaux ») ; « Projet » : le réseau de l\'avant-projet, comme son étiquette', [
    ['fosse, regard et raccord', FR, 'edl', 'Fosse septique |  ; Regard |  ; Raccord | ' + TD], ['descente', vers(['descente']), 'edl', 'Regard | EP ; Raccord | EP ; Tronçon | EP ; Tronçon | EP ; Drain d\'infiltration | EP'],
    ['regard « À supprimer »', vers(['wc'], SUP), 'avp', 'Regard (À supprimer) | '], ['regard « Projet »', vers(['wc'], PRJ), 'avp', 'Regard (Projet) | EP'],
    ['boîte sans réseau', vers(['wc'], {}, 'boite'), 'edl', 'Boîte de branchement | EP ; Raccord | ' + TD]]);
  /* T15 (m265) : de même quand le regard public V qui suit une boîte B au réseau indiqué est au réseau contraire : le tuyau a la couleur de ce réseau,
     l'ouvrage du branchement reste jugé à celui de la boîte (vm/regles.js). Deux boîtes, une seule en défaut : rien de brun, l'eau garde son réseau */
  const VB = (s, b, v, l, o) => cr([['s', s, 0, 12], RD(), ['B', 'boite', 0, 0, {res: b}], ['V', 'regard_pub', 0, -6, {res: v}]].concat(o || []), [tu('L', ['s', 'R']), tu('M', ['R', 'B']), tu('N', ['B', 'V'])].concat(l || []));
  const B2 = (x, v) => [['C', 'boite', 6, 0, {res: x}]].concat(v ? [['W', 'regard_pub', 6, -6, {res: v}]] : []), BB = (c, n, r) => ' ' + n + ' ' + c + ' « Boîte de branchement ' + r + ' »', VV = (c, n, r) => ' ' + n + ' ' + c + ' « Regard public ' + r + ' »';
  lot('T15 (m265) boîte suivie, sans collecteur, d\'un regard public à l\'autre réseau : le regard du branchement a la couleur de ses tuyaux, sans réseau dans son étiquette ; deux boîtes dont une seule en défaut : « ' + PRA + ' » n\'est plus à la légende', [
    ['WC, boîte « EU », regard public « EP »', VB('wc', 'EU', 'EP'), 'R vert « Regard »' + BB('rouge', 'B', 'EU') + VV('vert', 'V', 'EP') + ' ; ' + [CEP, EUS].join(' + ')],
    ['descente, boîte « EP », regard public « EU »', VB('descente', 'EP', 'EU'), 'R rouge « Regard »' + BB('vert', 'B', 'EP') + VV('rouge', 'V', 'EU') + ' ; ' + [CEU, EPS].join(' + ')],
    ['deux boîtes « EU », une seule au regard public « EP »', VB('wc', 'EU', 'EP', [tu('M2', ['R', 'C'])], B2('EU')), 'R rouge « Regard EU »' + BB('rouge', 'B', 'EU') + VV('vert', 'V', 'EP') + BB('rouge', 'C', 'EU') + ' ; ' + [CEU, CEP].join(' + ')],
    ['deux boîtes « EP », une seule au regard public « EU »', VB('descente', 'EP', 'EU', [tu('M2', ['R', 'C'])], B2('EP')), 'R vert « Regard EP »' + BB('vert', 'B', 'EP') + VV('rouge', 'V', 'EU') + BB('vert', 'C', 'EP') + ' ; ' + [CEP, CEU].join(' + ')],
    ['deux boîtes « EU », chacune à un regard public « EP »', VB('wc', 'EU', 'EP', [tu('M2', ['R', 'C']), tu('N2', ['C', 'W'])], B2('EU', 'EP')), 'R vert « Regard »' + BB('rouge', 'B', 'EU') + VV('vert', 'V', 'EP') + BB('rouge', 'C', 'EU') + VV('vert', 'W', 'EP') + ' ; ' + [CEP, EUS].join(' + ')],
    ['témoin, regard public « EU »', VB('wc', 'EU', 'EU'), 'R rouge « Regard EU »' + BB('rouge', 'B', 'EU') + VV('rouge', 'V', 'EU') + ' ; ' + CEU]]);
  /* T14 (T13, un croquis déjà fait : tests/navigateur/drain.js, c4) : regard sans tampon ni dimensions, sur le tuyau d'un WC ; un drain
     « À supprimer », à l'angle a, un tuyau « Projet » vers une boîte EU, à l'angle b (huitièmes de tour) ; étiquettes posées d'office comme par
     l'éditeur (e.lab, la même place sur les deux plans). etiq : le même croquis, « Regard EP » écrit par l'opérateur (le texte d'office
     jusqu'à m261) */
  const travaux = (a, b, etiq) => { const xy = (r, t) => [r * Math.cos(t * Math.PI / 4), r * Math.sin(t * Math.PI / 4)], d = cr([['s', 'wc', -6, 0], ['R', 'regard', 0, 0, {tampon: '', etiq}], ['B', 'boite', ...xy(8, b), {res: 'EU', tampon: ''}]],
    [tu('L', ['s', 'R']), ['T', 'tr', '', 'supprimer', ['R', xy(6, a)], 0, INFIL], tu('P', ['R', 'B'], '', 'projet')]), I = V.indexDoc(d); d.echelle = 100;
    d.el.forEach(e => { e.lab = V.placerEtiquette(d, V.analyser(d, e.p.st === 'projet' ? 'avp' : 'edl'), e, 100, I); }); return d; };
  const mal = [], DIR = [0, 1, 2, 3, 5, 6, 7], boites = (d, m) => JSON.stringify(V.obstaclesPlan(d, V.analyser(d, m), 100, V.indexDoc(d), null, m)); let nb = 0;
  DIR.forEach(a => DIR.filter(b => b !== a).forEach(b => {
    const d = travaux(a, b), t = travaux(a, b, 'Regard EP'), rel = V.releveurPdf(ch.ctx.jspdf.jsPDF, {strict: true}); V.pdfPlan(copie(d), null, {mode: 'avp', cible: rel, marque: rel.marque}); nb++;
    const c = V.chevauchementsPlan(rel), v = [V.texteEtiquette(d.el[1], V.analyser(d, 'avp')), c.paires.length + c.coupes.length + ' chevauchement', JSON.stringify(d.el[1].lab) === JSON.stringify(t.el[1].lab) ? 'même place' : 'autre place',
      ['edl', 'avp'].every(m => boites(d, m) === boites(t, m)) ? 'mêmes boîtes' : 'autres boîtes'].join(', '); if (v !== 'Regard EU, 0 chevauchement, même place, mêmes boîtes') mal.push(a + ' ' + b + ' : ' + v);
  }));
  R.ok(!mal.length, 'd26 T14 étiquette d\'office de ce regard rouge, quand un tuyau « Projet » vers une boîte EU remplace son drain : « Regard EU », à l\'avant-projet, ne touche ni son symbole ni rien d\'autre ; sa place, et celle que les autres '
    + 'étiquettes et les bulles évitent, sont celles de « Regard EP », comme avant m262 (' + nb + ' croquis' + (mal.length ? ' ; écarts, ' + mal.length + ' : ' + mal.slice(0, 4).join(' | ') : '') + ')');
  /* au hasard : la couleur attendue est dite sans suivre l'eau (V.resMorceau : couleur dessinée d'une pièce de tuyau, vue en d20 à d23). Celle
     du réseau jugé, sauf si toutes les pièces de l'ouvrage ont la même, c, rouge ou verte, et si le croquis privé de ses drains d'infiltration
     lui donne ce réseau, ou aucun (une boîte que l'eau traversait vers le drain y perd le sien) : c ; sans tuyau, rouge si tous les drains qui le
     tiennent ne reçoivent que des EU */
  const VISES = ['regard', 'fosse', 'te', 'pr', 'clapet', 'jonction'], n = {}, faux = []; let plans = 0, seuls = 0;
  const attendu = (d, e, an, X) => {
    const A = an.resPt[e.id] ? an : an.ref, r = A && A.resPt[e.id]; if (!/^(EP|MIX)$/.test(r) || !VISES.includes(e.t) || e.p.st === 'projet') return [r, r, 'réseau jugé'];
    const ps = A.pieces.filter(p => p.a === e.id || p.b === e.id), c = [...new Set(ps.map(p => V.resMorceau(p, A)))], de = k => k === r ? 'réseau jugé' : NOMR[k] + ' au lieu de ' + NOMR[r];
    if (!ps.length){ const k = Object.values(A.lignes).filter(l => l.v.some(v => v.a === e.id)).every(l => { const q = l.p.drain === 'infiltration' && (A.eauxDrains || {})[l.id] || {}; return q.EU && !q.EP; }) ? 'EU' : r; return [k, r, 'drain seul : ' + de(k)]; }
    if (c.length > 1 || !/^(EU|EP)$/.test(c[0]) || c[0] === r) return [r, r, c.length > 1 ? 'tuyaux de deux couleurs' : 'réseau jugé'];
    const s = copie(d); s.el = s.el.filter(x => !(x.k === 'ln' && x.p.drain === 'infiltration')); s.el.forEach(x => { if (A.suite[x.id]) x.p.res = ''; });
    const b = (X[A.mode] = X[A.mode] || V.analyser(s, A.mode).resPt)[e.id]; return b === c[0] || b === 'INC' ? [c[0], r, 'tuyau : ' + de(c[0])] : [r, r, 'autre exutoire avant le drain'];
  };
  for (let g = 1; g <= 900; g++){
    const q = G.gen(g, {avp: g % 3 > 0, drains: true, maxN: 1 + g % 6, pRes: g % 2 ? .1 : .3, exutoires: ['puisard', 'milieu']}), X = {};
    q.l.forEach((l, i) => { if (l[1] === 'col' && (g + i) % 3){ l[1] = 'tr'; l[2] = ''; l[6] = INFIL; } }); /* deux collecteurs sur trois : des drains d'infiltration */
    const d = cr(q.o, q.l);
    ['edl', 'avp'].slice(0, g % 3 ? 2 : 1).forEach(mode => {
      const an = V.analyser(copie(d), mode), P = g % 9 ? null : luLegende(d, mode), nom = g + ' ' + mode, vus = P && [...new Set(Object.values(P.s).concat(P.t))], leg = P && P.l.filter(z => LIBL[z.lib]).map(z => LIBL[z.lib]); plans++;
      d.el.filter(dessus).forEach(e => {
        const [k, r, genre] = attendu(d, e, an, X), v = nomC(V.couleurPt(e, an)), t = V.texteEtiquette(e, an).split('\n')[0], at = e.p.st === 'projet' ? 'PRJ' : V.RES[k] ? k : 'INC'; n[genre] = (n[genre] || 0) + 1;
        if (v !== at) faux.push(nom + ' ' + e.id + ' ' + v + ', pas ' + at + ' (' + genre + ')'); if (/ (EU|EP|unitaire)$/.test(t) !== (!!V.TYPES[e.t].regard && k === r && /^(EU|EP|UN)$/.test(r))) faux.push(nom + ' ' + e.id + ' « ' + t + ' »');
        if (P && P.s[e.id] && (P.s[e.id] !== at || P.e[e.id] && P.e[e.id].c !== at)) faux.push(nom + ' ' + e.id + ' au plan : ' + P.s[e.id] + ', texte ' + (P.e[e.id] || {}).c);
      });
      if (P){ seuls++; if (vus.some(k => !leg.includes(k)) || P.l.some(z => LIBL[z.lib] && !/^Coll/.test(z.lib) && !vus.includes(LIBL[z.lib]))) faux.push(nom + ' légende ' + leg.join() + ' pour ' + vus.join()); }
    });
  }
  R.ok(!faux.length && n['tuyau : rouge au lieu de vert'] > 60 && n['tuyau : rouge au lieu de brun'] > 20 && n['tuyau : vert au lieu de brun'] > 3 && n['drain seul : rouge au lieu de vert'] > 40 && n['autre exutoire avant le drain'] > 20 && n['tuyaux de deux couleurs'] > 200,
    'd26 au hasard, 900 croquis à drains d\'infiltration, ' + plans + ' analyses des deux modes : couleur et étiquette de chaque ouvrage traversé, et, sur ' + seuls + ' plans, son symbole, son texte de la même couleur et une légende sans ligne de trop ('
    + JSON.stringify(n) + (faux.length ? ' ; écarts, ' + faux.length + ' : ' + faux.slice(0, 5).join(' | ') : '') + ')');
}

(async () => {
  try {
    defauts();
    ecranPeigne();
    await papierPeigne();
    dxfDrains();
    await legendeDrains();
    reglesDrain();
    avalDrain();
    await constatEtRendu();
    await drainCollecte();
    noeudsDrain();
    boiteDrain();
    temoinCollecte();
    garde();
    gardeInfiltration();
    await dispersionCollecte();
    await auDelaDrain();
    await eauxDrain();
    await tuyauVersDrain();
    await tuyauAuDelaDrain();
    await euAuDelaDrain();
    await epAuDelaDrain();
    await ouvrageBrun();
    await couleursEtLegende();
    couleurDesSymboles();
    ouvrageDuTuyau();
  } catch (e){ R.ok(false, 'exception : ' + (e && e.stack || e)); }
  R.fin();
})();
