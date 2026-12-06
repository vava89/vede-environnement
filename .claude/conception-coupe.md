# Souhait 6 de la v1.7.0 : « à supprimer » sur une partie d'un tronçon

- Fiabilité 80 % -

*5 déc. 2026 ; base lue 8142ddb (m186 compris) ; conventions : C = croquis/croquis.js, I = index.html, [p] = présomption, code en ES5, données fictives seulement.*

## Demande et décisions de l'utilisateur

**Titre du souhait** (liste de la v1.7.0, 6 nov. 2026) : « Ne classer « à supprimer » qu'une partie d'un tronçon, puis tracer le tronçon « projet » ». Cadrage : .claude/cadrage-v170.md, l.254-274 [L, 4 correctifs, dépend de 5, 16, 17]. Les souhaits 5 (m186), 16 et 17 sont faits.

**Proposition du cadrage** (cadrage, l.254-274, résumée) : deux tracés, que l'analyse voit comme un seul ; « Couper » dans la fiche ; barre « À supprimer côté <objet du bout 1> », « … côté <objet du bout 2> », « Couper seulement », « Annuler » ; « Couper ici » sur un sommet ; outil Projet depuis le raccord ; la gardée garde id, p, lab, p.etiq ; la retirée : nouvel id, st « supprimer », coupeDe ; raccord marqué coupe, caché sur le plan de l'état des lieux, aucun sur un regard ; état des lieux, constat et anomalies inchangés ; corbeille d'une partie : conseiller « À supprimer » ; « Rejoindre » en option ; quatre correctifs ; tests/vm/coupe.js sur 3 000 graines. Écartés : statut partiel, repli S. Écarts de cette conception : C1 à C23.

**Les cinq questions du cadrage (mot pour mot).**
- Q : Où peut-on couper ?
  - options : N'importe où sur le tracé, et sur un sommet choisi (« Couper ici ») | Seulement sur un sommet (ajouter d'abord un point avec le rond du milieu)
  - recommandation : N'importe où, et sur un sommet : c'est le geste naturel au doigt, et la projection sur le tracé coûte peu de plus.
- Q : Quand choisit-on la partie à supprimer ?
  - options : Dans la même action (« À supprimer côté … », « Couper seulement ») | Couper d'abord, puis changer le statut de la partie voulue dans sa fiche
  - recommandation : Dans la même action : un toucher de moins, et chaque côté est nommé par l'objet de son bout.
- Q : Que garantir sur l'état des lieux après une coupe ?
  - options : Identique par construction (le raccord de coupe est ignoré par l'analyse) | Refus de la coupe quand l'état des lieux changerait (repli S : environ 0,7 % des cas, plan edl un peu différent) | Changement accepté (anomalies et conclusion peuvent bouger ; un constat signé serait à resigner)
  - recommandation : Identique par construction : seul ce choix laisse intacts le constat et les anomalies. Coût : L au lieu de S.
- Q : Que devient la longueur mesurée du tronçon (p.long, étiquette « L x m ») ?
  - options : Répartie au prorata du dessin, avec le message « longueurs à vérifier » | Gardée entière sur la partie conservée, rien sur la partie retirée | Effacée sur les deux parties
  - recommandation : Au prorata, signalée à vérifier : chaque étiquette reste plausible, et l'opérateur corrige s'il a mesuré.
- Q : Que deviennent les anomalies posées sur le tronçon coupé (anomalie manuelle, anomalie du dossier placée dessus) ?
  - options : Elles restent sur la partie gardée (même id), bulle à la même place | Elles suivent la partie où se trouve leur bulle (l'objet de l'anomalie du dossier est réécrit) | L'opérateur choisit au moment de la coupe
  - recommandation : Elles restent sur la partie gardée : aucune donnée du dossier n'est réécrite et la bulle ne bouge pas.

**Décisions qui s'appliquent.**
- 7 nov. 2026 : les recommandations du cadrage (ci-dessus) sont retenues « sauf avis contraire ».
- 6 nov. 2026 : « le croquis compte ce que l'opérateur a dessiné, sans regrouper ni interpréter (deux objets = deux installations, même voisins) ». L'appliquer aux tuyaux est une lecture [p] : l'opérateur a dessiné un tuyau, puis l'a coupé ; la marque dit que les deux traits sont ce tuyau (S1). Deux traits dessinés sans coupe ne sont jamais réunis d'office (S2).
- Drains (.claude/conception-v172.md, l.1375-1378) : « un drain coupé garde p.drain et sa couleur sur ses deux parties [p] ; l'escalier, jamais un réseau, ne se coupe pas [p], comme collecteurs et limites ». Le cas des « deux traits » y est renvoyé à cette conception.

## Fabrication

- Cartes du workflow wf_e7deb59d-95a (lecture seule du dépôt à e0fe328, avant m186) : cinq lecteurs (analyse, modele, pieces, rendu, editeur), dont « analyse », auteur d'un prototype mesuré de la contraction, hors dépôt ; puis une critique qui tranche leurs contradictions (Q1 à Q22, C1 à C23, M1 à M14).
- Cette conception (workflow wf_54dd8c5d-f59) : écrite sur 8142ddb, dont le code fait foi (lignes des cartes recalées), relue par deux relecteurs et corrigée.

Relecture : deux relecteurs, exactitude (9 défauts, dont 0 bloquant et 1 majeur ; fiabilité 80 %) et conformité (14 défauts, dont 0 bloquant et 5 majeurs ; fiabilité 75 %). Majeurs contre-vérifiés : 6, tous confirmés (F3 sauf f, F4 pour a, F5 sauf deux points). Corrigés : 23 (E3 avec F1) ; écartés : aucun en entier, 4 en partie (F3 f, F4 b, F5 deux points, F9 pour S37).

Relecture du chef (5 déc.) : citations du code contrôlées par sondage (analyser, l.1648-1652 et 2226-2238 ; jonctionSur, l.4209-4224 ; VC.ops, l.4315) ; S55 gagne la variante « sommet tenu par une zone suspecte » (jonctionSur, l.4213-4214 : la zone ne relie rien, le sommet reçoit un raccord neuf, S21).

## Conception

### 1. Principe : deux tracés que l'analyse voit comme un seul

- **S1.** Une coupe produit deux tracés 'tr' dans doc.el, reliés par un point marqué coupe. L'analyse remplace la chaîne des parties par un tracé virtuel (id et p de la référence, sommets bout à bout, point de coupe une fois) : elle voit « le tuyau d'origine plus un sommet libre », réponse « identique par construction » retenue le 7 nov.
- **S2.** Seules les paires marquées se contractent : deux traits dessinés sans coupe, même bout à bout sur un raccord, restent deux tuyaux (décision du 6 nov.). Critique (3 000 graines) : 177 raccords, dans 168 croquis, ne tiennent que deux tronçons par leurs bouts (25 fusionnables) ; la fusion change 5 analyses sur 29, aucune conclusion ; dans compat, seul gen-6 en a un, non fusionnable ni posé d'office. Une réunion d'office serait un correctif à part, avec un témoin neuf (hors lot).
- **S3.** L'écran garde deux tracés, chacun avec sa fiche et sa sélection ; les rendus (écran, PDF, DXF) colorent, fléchent et étiquettent la chaîne comme un seul tuyau, et les plans PDF cachent le point de coupe inutile (m188, S47).

Pourquoi la contraction (prototype du lecteur « analyse ») :
- sans elle, une coupe au milieu d'un segment (côté 2) change 231 signatures sur 1 846 (12,5 %), 457 avec les flèches (24,8 %), et toujours le résultat complet de l'analyse ; « Couper seulement » sur l'avant-projet : 483 ; coude libre : 38 sur 243 (70 avec les flèches) ; regard partagé : 220 (contrôles seulement) ; drains de collecte : 690 sur 690, dont 126 aux anomalies et 4 à la conclusion ; d'infiltration : 1 sur 449 ;
- avec elle : 18 924 essais sur 3 000 graines, 0 écart, 0 exception, hors l'étiquette vide du raccord neuf ;
- elle tombe si l'on oublie le sens d'une seule partie (145 sur 413), le réseau (358 sur 598) ou la réécriture des paires à la recoupe (207 sur 598) : d'où S11, S22 et S45.

### 2. Modèle

- **S4.** Format inchangé (v: 1). Trois marques facultatives, sur l'élément, jamais dans p : coupe et ins sur le point de coupe (S5), coupeDe sur la partie neuve ; aucune fiche ne les montre, ni la propagation (S45) ni la copie de p (S6) ne les emportent.
- **S5.** Le point de coupe X :
  - sur un segment ou un sommet libre : un raccord comme ceux de jonctionSur (l.4215, 4222), plus la paire, poussé en fin de doc.el : {id: uid(), k: 'pt', t: 'jonction', x, y, p: defautsPt('jonction'), lab: {off: true}, auto: true, coupe: [G.id, N.id]} ; au milieu d'un segment, aussi ins: G.id (sommet inséré, S30 ; un id, pour qu'une autre paire posée sur ce point ne retire pas le sommet de l'autre tuyau) [p] ;
  - sur un objet existant (regard, raccord) : l'objet reçoit la paire ; s'il en porte déjà une, coupe devient une liste de paires [[A, B], [C, D]] ;
  - seule pairesCoupe(o) lit la marque [p] : elle rend toujours une liste et ignore les entrées mal formées.

```js
function pairesCoupe(o){
  var c = o && o.coupe, r = [];
  if (!Array.isArray(c) || !c.length) return r;
  (typeof c[0] === 'string' ? [c] : c).forEach(function(q){
    if (Array.isArray(q) && q.length === 2 && typeof q[0] === 'string' && typeof q[1] === 'string' && q[0] !== q[1]) r.push(q); });
  return r;
}
```

- **S6.** La partie neuve N :
  - id par uid() (l.10), comme tout élément neuf (l.4203, 4215, 11586) ;
  - juste après G dans doc.el [p] (cet ordre règle celui de certains messages ; S55 teste cinq ordres) ;
  - p = copie(G.p) (l.19) sans etiq ; lab {off: true} ; coupeDe = G.id ;
  - statut « supprimer » aux côtés 1 et 2, celui de G au côté 0 (« Couper seulement »).
- **S7.** La partie gardée G reste le même objet (id, p, lab, p.etiq, anomalies qui la nomment). Tracé de n sommets coupé au sommet k (0 < k < n−1) :
  - côtés 0 et 2 : G = v[0..k], N = v[k..n−1] ; avec « Couper seulement », la partie du côté de v[0] garde donc l'id [p] ;
  - côté 1 : N = v[0..k], G = v[k..n−1].
  L'ordre des sommets ne change pas : les parties gardent le sens du dessin, donc p.sens. Le sommet k devient deux objets sommet, chacun avec a = X.id.
- **S8.** La coupe n'écrit rien dans doc.decisions, doc.anomManu, doc.plans ni la fiche d'un autre objet. Les anomalies manuelles et du dossier restent sur G ; leur bulle garde sa place par l'ancre de chaîne (S30), sans recalcul de décalage.
- **S9.** Longueur mesurée, au prorata :
  - L = num(G.p.long) (l.16) ; dg, dn = longueurs dessinées des parties (longueur, l.1638) ;
  - l1 au cm, l2 = L − l1 (code ci-dessous), donc l1 + l2 = L ; écrits par frNum (l.17) [p] ;
  - L illisible ou vide : G garde son texte, N reçoit '' ;
  - couperTrace rend longueurs: true seulement si L est lisible.

```js
var l1 = Math.round(L * dg / (dg + dn) * 100) / 100, l2 = Math.round((L - l1) * 1e6) / 1e6;
G.p.long = frNum(l1); N.p.long = frNum(l2);
```

- **S10.** Une paire pendante (partie supprimée, id inconnu, partie devenue autre chose qu'un 'tr') est ignorée par l'analyse (S11) et gardée : planValide (I, l.5328-5370) garde les champs inconnus sans les vérifier ; aucune réparation au chargement.

Noms (M10). Ceux de la critique sont gardés ; ajoutés : pairesCoupe, ins, ancreDe (son « ancre de chaîne »), rejoindreTrace. Aucun ne se confond avec out.coupe d'I (« Plan coupé », l.5302, 5314, 5482) ni, dans C, avec coupe(s, n) (l.13), coupe(a) (l.11026), X.coupe (l.11038, 11094, 11120) ou coupePlan (l.4152), qui ne lisent pas doc.el. Le résultat de couperTrace a un champ neuve, non retiree : au côté 0, rien n'est retiré.

### 3. Analyse

- **S11.** liensCoupe(X, lignes) rend les paires valides de X dans le mode. Une paire [A, B] vaut si :
  - A et B sont dans lignes (donc actifs dans le mode), distincts, de type 'tr' ;
  - chacun tient X exactement une fois, à un bout ;
  - même réseau (p.res || '') et même drainDe (l.1588) : un drain ne se contracte qu'avec un drain du même genre [p] ;
  - sens compatibles : versX(A, eA) === −versX(B, eB), où e vaut 1 si X est au dernier sommet, 0 au premier ; sens lu comme à la l.1706 (1 ou -1, sinon 0).

```js
function versX(l, e){ var s = l.p && (l.p.sens === 1 || l.p.sens === -1) ? l.p.sens : 0; return e === 1 ? s : -s; }
```

- **S12.** contracterCoupes(objs, lignes, idx), en neuf pas :
  1. les points marqués de idx, actifs ou non, triés par id ;
  2. leurs paires valides (S11) ;
  3. un bout réclamé par deux paires annule les deux ;
  4. composantes par parcours des liens ; une composante qui boucle est sautée ;
  5. référence : parmi les parties dont le coupeDe est hors de la chaîne, la plus petite id, sinon la plus petite id de la chaîne (coupe simple : la partie gardée), quel que soit l'ordre de doc.el ou de lignes ;
  6. la chaîne prend l'orientation de la référence et se parcourt depuis le bout du côté du premier sommet de celle-ci ; une partie dessinée à l'envers est retournée (rev) ;
  7. tracé virtuel : {id: réf.id, k: 'ln', t: 'tr', v, p: réf.p, lab: réf.lab, parts: [{id, rev, j0, j1}], chaine: true}, v mettant les sommets bout à bout (le point de coupe une fois), j0 et j1 bornant chaque partie dans v ;
  8. lignes reconstruit dans l'ordre de ses clés, le virtuel à la place de la référence, sans les autres parties ;
  9. résultat : [{id, parts, raccords}].
  Les parts ne gardent que des ids [p] : l'analyse ne modifie aucun objet du dossier.
- **S13.** Un seul appel dans analyser (l.1648), après le remplissage de objs et lignes (l.1651), avant les destinations (l.1652), tenuPar (l.1674) et prises (l.1678). Sans autre changement :
  - le raccord neuf tient un seul sommet intermédiaire du virtuel : prises === 1, raccord de passage (raccordDePassage, l.1679, m95), qui ne coupe pas les pièces (l.1682) ;
  - un ouvrage apparié reste un nœud, comme sur le tuyau d'origine qui le traversait ;
  - un troisième tracé actif tenu par le point de coupe en fait un nœud, comme sur le tuyau d'origine : on contracte quand même ;
  - arriveePossible (l.1835), contredit (l.2472), libre (l.2474-2481), drainsDuBout (l.2020), srcObj (l.1595), traversees et libresDe lisent le virtuel et restent justes.
- **S14.** Après le calcul des eaux (l.2230-2233), s'il existe une chaîne (sinon an ne change pas) :
  - an.chaines[réf] = {ref, parts, raccords, long}, long = somme des num(p.long) des parties, arrondie à 1e-6, si toutes sont lisibles, sinon null [p] ;
  - an.partDe[id] = {ref, j0, j1, rev} pour chaque partie, référence comprise (au côté 1, son j0 dépasse 0).
- **S15.** Au même endroit (resMorceau, l.3093, lit an.resPiece et an.eauxPieces) : un raccord de chaîne 'jonction' avec prises === 1 prend le resMorceau de la pièce virtuelle qui le contient [p] ; sur une chaîne de drain d'infiltration, sans pièces (l.1694-1700), il garde le resPt actuel (l.2228 : EP). Les nœuds gardent leur calcul (resPt, l.2215-2223).
- **S16.** Chaque analyse contracte ses chaînes dans chaque mode où les parties sont actives, avant-projet compris. Après un retrait, N est inactive en avant-projet : pas de chaîne ; le point de coupe, bout de G, est un nœud ; tant qu'aucun tuyau projeté n'en part, le contrôle dit « exutoire non dessiné » (l.2439). an.ref.partDe (analyse de l'état des lieux) sert aux replis de l'avant-projet (S28).
- **S17.** Coût : nul sans marque (un test par point) ; sinon, linéaire en sommets des parties.
- **S18.** Aucun changement à controles (l.2237), reglesAnomalies (l.2236), reconcilier, constatDeduit, boitesConstat, ni dans I (vcResumeCalc, l.4430-4431 ; planValide). Les contrôles sont justes dès m187, par construction.

### 4. Opération de coupe

- **S19.** couperTrace(doc, id, o), fonction pure, sans instantané ni message affiché, exportée en VC.couper et VC.ops.couper (VC.ops, l.4315) :
  - o = {som: k} ou {seg: {x, y}} (le point touché, sans numéro de segment), et o.cote : 0 (« Couper seulement »), 1 (à supprimer côté du premier sommet), 2 (côté du dernier) ;
  - le point se projette sur tout le tracé comme dans jonctionSur (l.4209 ; projSeg, l.20 ; t < 1e-6 ou t > 1−1e-6 : un sommet) ; un pied à moins de 1 cm d'un sommet (Math.hypot(…) < .01, comme garderRaccord, l.4300) prend ce sommet ;
  - toutes les vérifications passent avant la première écriture ;
  - résultat : {ok: true, garde: G, neuve: N, raccord: X, longueurs} ou {ok: false, code, msg}.
- **S20.** Refus : aucune écriture (JSON du dossier identique). Codes et messages [p] :
  - 'absent' : « Tuyau introuvable. »
  - 'type' : « Seul un tronçon se coupe (pas un collecteur, une limite ni un escalier). »
  - 'statut' : « Ce tuyau est « Projet » ou « À supprimer » en entier : il ne se coupe pas. », suivi pour « À supprimer » de « Pour n'en retirer qu'une partie, repassez-le d'abord en « Existant ». »
  - 'cote' : « Côté de la coupe inconnu. »
  - 'point' : « Point de coupe introuvable. »
  - 'bout' : « On ne coupe pas un tuyau à son extrémité. »
  - 'ouvrage' : « Ce point est tenu par un ouvrage projet ou à supprimer : coupez ailleurs. »
  - 'court' (une partie de moins de 1 cm) : « Partie trop courte : coupez plus loin de l'extrémité. »
  - 'double' (le tuyau tient ailleurs l'objet du point : paire invalide, S11) : « Ce tuyau passe deux fois par ce point : coupez ailleurs. »
  Un tronçon existant ou présumé se coupe, drain compris.
- **S21.** Lieu de la coupe :
  - milieu d'un segment : sommet inséré comme dans jonctionSur, raccord neuf (S5) ;
  - sommet libre ou tenu par une zone : raccord neuf ;
  - sommet tenu par un ouvrage existant ou par un raccord nœud : pas de raccord, l'objet reçoit la paire (sans elle, 220 signatures changent) ;
  - sommet tenu par un raccord de passage : il reçoit la paire [p] ;
  - sommet tenu par un ouvrage « Projet » ou « À supprimer » : refus 'ouvrage'.
- **S22.** Recoupe : quand le bout de G tenu par un point de coupe passe à N (nouvelle coupe de G entre ce bout et l'autre), les paires et ins de ce point sont réécrits (G.id → N.id). Une partie se recoupe comme un tuyau entier, si son statut le permet (S20).
- **S23.** aProjet (l.3629) devient vrai après une coupe avec retrait : le plan d'avant-projet naît comme pour un tuyau entier « à supprimer », sans code nouveau.
- **S24.** supprimerElement (l.4246) : un objet qui porte une paire valide est remplacé, quel que soit son rôle, par un raccord posé d'office qui reprend ses paires [p] (aujourd'hui, la l.4256 ne remplace qu'un objet de rôle passage, exutoire ou note qui tient plus d'un tracé). Le raccord de coupe supprimé sépare les parties comme aujourd'hui (S44).
- **S25.** poserObjet (l.6216) : quand un ouvrage prend la place d'un raccord posé d'office (l.6279-6281), il en reprend la paire seule (marque coupe), sans la marque ins [p] : son sommet est désormais celui de l'ouvrage, qui compte pour l'ancre de l'étiquette (S30), comme un ouvrage coupé sur place (S21). L'analyse voit alors le tuyau d'origine traversant l'ouvrage. Changé à m189 par la relecture (défaut C2 : un regard qui reprenait ins était ignoré par l'ancre de l'étiquette).
- **S26.** Dans l'éditeur, couper, couperIci et rejoindre prennent chacune un seul instantané (instantane, l.4571), avant l'écriture ; un refus ne laisse ni écriture ni instantané [p]. Défaire (Ctrl+Z) rend le tracé d'origine d'un coup.

### 5. Rendu

- **S27.** morceauxDe(e, an) rend les morceaux colorés d'un tracé :
  - si an.partDe[e.id] existe : les pièces q de la référence (q.l.id === ref) qui recouvrent la plage de la partie, ramenées à ses indices ;
  - sinon : les pièces où q.l.id === e.id, comme aujourd'hui.
  L'écran (l.3963, 3981-3982), le PDF (l.10043, 10055-10056) et le DXF (l.11389-11390) l'appellent au lieu de parLigne[e.id].

```js
var a = Math.max(q.i0, d.j0), b = Math.min(q.i1, d.j1);
if (a < b) out.push({q: q, i0: d.rev ? d.j1 - b : a - d.j0, i1: d.rev ? d.j1 - a : b - d.j0});
```

- **S28.** resLigne (l.3097) lit la chaîne :
  - une partie d'une chaîne du mode, tête comprise, prend le réseau de la référence : majorité (l.3121-3122) sur toutes les pièces du virtuel (q.l.id === ref), comme avant la coupe ; drain d'infiltration : an.eauxDrains[ref] (l.3113) ;
  - une partie absente du mode (replis des l.3116 et 3123 : N « à supprimer » sur l'avant-projet) : majorité sur les pièces de sa plage dans an.ref (an.ref.partDe, S27), et non resLigne(e, an.ref), qui rendrait le réseau du tuyau entier ; drain d'infiltration : resLigne(e, an.ref) ;
  - les traits restent colorés par morceaux (S27, resMorceau).
  L'étiquette (S29 ; texte et couleur : couleurTexte, l.9838-9839 ; écran l.4026, PDF l.10095, DXF l.11420), la tête de fiche (l.7726, 7753), la légende (S33, l.10255) et le réseau proposé à une anomalie (l.8215) nomment ainsi le réseau d'avant la coupe (M4).
- **S29.** texteEtiquette (l.3263) :
  - la tête d'une chaîne du mode (la référence) porte « L » + frNum(an.chaines[ref].long) + « m » (l.3305), rien si long est null [p] ;
  - une autre partie rend '' : une seule étiquette par tuyau ;
  - « Dispersion dans le sol » (l.3309, drain d'infiltration) et drainsDisp (l.3311, drain de collecte) se lisent par la référence ;
  - sans chaîne dans le mode (avant-projet après un retrait), G porte sa propre étiquette, avec sa longueur l1, et N a lab {off: true} ; statuts échangés (G « À supprimer », N active) : N porte l'étiquette de G (lab et p.etiq de G, sa propre longueur) [p].
- **S30.** ancreDe(e, idx, an) : pour la tête d'une chaîne, règle d'ancre de la l.3525 (milieu du plus long segment) sur les points du virtuel (an.lignes[ref]), sans les sommets insérés par la coupe (ins nomme une partie de la chaîne, S5) encore alignés (aligne, 1 cm) ; un sommet d'avant la coupe (regard, raccord, sommet libre, même aligné) compte ; sinon, ancre propre. Étiquette et bulles gardent leur place d'avant la coupe, sans recalcul de décalage (decalLab dépend de l'échelle). VC.ancre(e, idx) (l.3532, lue par tests/vm/apercu.js) garde son sens. Passent par ancreDe : l.3539, 3887, 4024, 5492, 6978, 8056 (avec S.an), 10094, 11419 ; ancreBulle (l.3534) reçoit an de ses appels (l.4046, 4069, 4073, 10148, 11426).
- **S31.** Écran (dessinerCroquis, l.3960) :
  - couleurs par morceauxDe ;
  - une flèche par pièce virtuelle, au milieu de la pièce entière, peinte avec la partie peinte en dernier [p] ;
  - dents du peigne (l.3986) calculées sur le virtuel, chaque partie dessinant celles de sa plage [p] ;
  - tirets (l.3987-3992) : une partie « À supprimer » prend ceux de la référence (présumée, ou INC), une partie existante ou présumée garde les siens [p] ;
  - hachures « à supprimer » propres à chaque partie.
- **S32.** pdfPlan (l.9882) : même règle que l'écran ; seuil de la flèche (l.10072, mi.L > 6) sur la pièce entière ; pour la tête d'une chaîne, morceauVisible (l.9929) et appuiEtiquette (l.9943) lisent les points de ancreDe, et traceVu (l.9957) est vrai si un segment d'une des parties est vu (sg[4] parmi leurs ids), sinon objHors (l.10124) masquerait l'étiquette ; la marque 'masquee' (l.10093) ne va que sur la tête, sinon « Masquées (n) » compterait une étiquette de trop.
- **S33.** legende (l.10245) : réseau par resLigne (l.10255, donc S28) ; « Tracé présumé (tirets) » (l.10256, l.10283) selon les tirets vraiment dessinés (S31) ; les pièces de m165 (l.10262) par morceauxDe.
- **S34.** DXF (ecrireDxf, l.11266) : une polyligne par partie ; la partie « À supprimer » sur VEDE-A-SUPPRIMER (l.11393), à l'aci de son morceau (réseau déduit) ; type de ligne présumé (l.11394) selon S31 ; un SOLID de flèche par pièce virtuelle (l.11396-11399, seuil sur la pièce entière), émis avec la dernière partie ; INSERT du point de coupe gardé (l.11409), à la couleur de son resPt (S15).
- **S35.** sensEau (l.6204), lu par poserObjet pour un exutoire (l.6274) : p.sens de la partie d'abord ; sinon, pour une partie, la pièce de la référence qui couvre les indices c0, c1 = rev ? (j1−k1, j1−k0) : (j0+k0, j0+k1), avec le signe inversé si rev.

### 6. Interface (libellés exacts)

- **S36.** Bouton « Couper » dans la rangée d'actions de la fiche (div vc-fact, l.7796), avant « Supprimer », pour un 'tr' seulement (bloc du tronçon, l.7752-7771), drain compris ; sur un tuyau « Projet » ou « À supprimer », il affiche le message 'statut' (toast, l.7415) [p]. Aucun pour un collecteur, une limite ou un escalier.
- **S37.** Mode S.couper = {id, etape: 'toucher' ou 'choix', k ou seg, pt, t0}, bâti sur Réunir (entrerReunir, fermerReunir, quitterReunir, l.7086-7104) :
  - entrée : fermerPanneau, outil main, majAide ;
  - fermé par les mêmes fermetures que Réunir (l.4592, 4608 et 4613 : Annuler et Rétablir, 6412, 7009, 8029, 9563, 9574) ; à la l.4592, si la partie S.couper.id a disparu ;
  - tapPlan (l.5726) l'aiguille près de la l.5749, comme Réunir ; repère dans la surcouche (l.4677, près de la l.4700) ;
  - gardes du disque de rotation (l.4795) et de plusSous (l.5437) : ni rotation ni menu pendant le mode.
- **S38.** Toucher : un sommet du tuyau à moins de 18 px ; sinon une accroche de la palette (accrochesNouvelles, l.4985 : intersection, dont la limite de parcelle, et milieu) qui tombe sur le tuyau à 1 cm près, montrée par le repère comme en traçant [p] ; sinon le point le plus proche du tuyau (segmentProche, l.5427). Hors du tuyau : toast « Touchez le tuyau lui-même. » [p]. Extrémité ou point refusé : message de S20, l'étape reste « toucher ». Un nouveau toucher déplace le repère [p].
- **S39.** Barre (majAide, l.7218, comme pour Réunir, l.7223-7227) :
  - étape « toucher » : « <strong>Touchez le tuyau à l'endroit de la coupe</strong> », bouton « Annuler » ;
  - étape « choix » : « À supprimer côté <nom du bout 1> », « À supprimer côté <nom du bout 2> », « Couper seulement », « Annuler » ; le nom est libDe de l'objet du bout (l.2247 ; un raccord donne « Raccord »), ou « extrémité libre » ;
  - deux noms égaux : suivis de « (amont) » et « (aval) » si le sens est connu, sinon de « (début) » et « (fin) » ; chaque bouton éclaire sa partie à l'appui [p] ;
  - les boutons ne répondent qu'après 0,5 s, contre le double toucher [p].
- **S40.** « Couper ici » : dans la fiche du sommet (l.7773-7777, avec « Retirer ce point » et « Détacher ») et dans le menu de poignée (ouvrirMenu, l.5265-5276), pour un sommet intermédiaire d'un tuyau qui se coupe ; il ouvre l'étape « choix ».
- **S41.** Après la coupe :
  - toast « Tuyau coupé : longueurs à vérifier » si longueurs, sinon « Tuyau coupé » ;
  - après un retrait : outil Projet (choisirOutil, l.7005 ; trPrj d'OUTILS_LN, l.4387), premier point posé sur le point de coupe (ajouterPointTrace, l.5945, avec {type: 'obj', id: X.id, x, y}) ; barre « Tracez le tuyau projeté jusqu'au regard » et « Abandonner », qui quitte l'outil et garde la coupe ;
  - le tuyau projeté part d'un objet, jamais d'un prolongement de partie (l.5953 : seulement depuis un bout libre) ;
  - après « Couper seulement », la partie gardée reste choisie [p].
- **S42.** rejoindreTrace(doc, xId), pure, exportée en VC.rejoindre et VC.ops.rejoindre [p] :
  - survivante : la partie dont le coupeDe n'est pas l'autre, sinon la première de la paire ; sommets bout à bout ; longueur : somme si les deux sont lisibles, sinon celle de la survivante ;
  - anomalies manuelles de l'autre partie passées à la survivante [p] ; anomalie du dossier placée sur l'autre partie (r.croquis.objId) : refus, toast « Une anomalie du dossier est placée sur l'autre partie : retirez-la du plan, puis « Rejoindre ». » [p], vérifié par l'éditeur (S.liste, comme gardesJ, l.5623), car rejoindreTrace ne voit pas le dossier ;
  - paires et coupeDe qui nomment l'autre partie réécrits vers la survivante ; raccord posé d'office ôté s'il ne tient pas de troisième tracé, son sommet retiré s'il est marqué ins et encore aligné (sinon gardé, libre) ; un ouvrage reste, sans la paire ;
  - refus si réseau, drain ou sens diffèrent [p] ; statuts différents : demander (l.7418) « Les deux parties n'ont pas le même statut : le tuyau rejoint prend celui de la partie gardée. » [p] ;
  - aussi sur un raccord posé d'office sans marque qui ne tient que deux tronçons fusionnables [p].
  Dans la fiche d'une partie et, sur un bout de coupe, à la place de « Détacher ». Écart au cadrage, dit : il vaut aussi quand le point de coupe tient un troisième tracé ou est un ouvrage (critique Q14), la paire y restant contractée (S13).
- **S43.** Bout de coupe (sommet de bout d'une partie tenu par un point de coupe) :
  - le glissé déplace le point de coupe avec les deux parties : la règle des l.5482-5488 (sommet sur un raccord où arrive un autre tracé) s'étend à ce bout ; aujourd'hui, la l.5489 le détache (g.quitte) et nettoyerJonctions ôte le raccord ;
  - « Retirer ce point » (fiche), « Retirer le point » (menu) et Suppr (l.5647 ; refus dans supprimerSel, l.7562, avant le test e.v.length > 2, sinon une partie de deux sommets partirait entière) : refusés, motif « Point de coupe : « Rejoindre » réunit les deux parties. » [p] (boutonMenu, l.5261, motif en title) ;
  - « Détacher » (l.5658, fiche et menu) devient « Rejoindre ».
  Ces gestes défont aujourd'hui une coupe en silence : quitterRaccord (l.5638), puis garderRaccord (l.4296) et nettoyerJonctions (l.4277) ; retirerSommet (l.5649) ; detacherSommet (l.5658).
- **S44.** Corbeille :
  - d'une partie : demander « Supprimer une partie d'un tuyau coupé change l'état des lieux. Pour la retirer de l'avant-projet seulement, passez-la plutôt « À supprimer ». », bouton « Supprimer quand même » [p] ; puis supprimerElement et nettoyerJonctions, et le toast « Longueur à vérifier » pour l'autre partie [p] ;
  - du point de coupe : proposer « Rejoindre » ; « Supprimer quand même » sépare les parties comme aujourd'hui [p].
- **S45.** Fiche d'une partie :
  - réseau, drain, méthode, sens, diamètre, matériau, pose et observation se propagent à toutes les parties de la chaîne (sens inversé sur une partie retournée) ;
  - le statut reste propre à chaque partie, présumé compris ; « Projet » est refusé sur une partie (l'état des lieux changerait), toast « Une partie de tuyau coupé ne passe pas en « Projet » : tracez le tuyau projeté depuis le point de coupe. » [p] ;
  - « Longueur mesurée (m) » (l.7768) : indication « longueurs à vérifier » pour une partie d'une chaîne [p] ;
  - « Rejoindre » près de « Couper ».
- **S46.** memeTrace et dansPlanOutil (l.5867-5891) ne changent pas : une partie reste un tracé à part entière pour la sélection et les outils.

### 7. Plan, notices et démonstration

- **S47.** raccordsCaches (l.4109) cache aussi un point de coupe, par une aide raccordsDeCoupe(doc, mode), qui construit les lignes actives du mode, lance contracterCoupes sur une table neuve et rend ses raccords. Un raccord posé d'office se cache s'il est contracté dans le mode, ne tient pas d'autre tracé actif que ses deux parties (n − prj sur l'état des lieux, n − sup sur l'avant-projet, égal à 2) et ne porte pas d'anomalie (porte) :
  - retrait puis tuyau projeté : caché sur l'état des lieux, visible en avant-projet (départ du projet) ;
  - « Couper seulement » : caché sur les deux plans ;
  - troisième tracé, ou anomalie sur le raccord : visible.
  Un ouvrage apparié reste visible. La condition « rien d'autre d'actif » du cadrage ne sert qu'ici.
- **S48.** obstaclesPlan (l.3877) ignore la boîte d'un point de coupe caché (raccordsDeCoupe) ; les autres raccords cachés restent comptés, pour ne changer aucun plan existant [p].
- **S49.** Notices :
  - LISEZMOI.txt : section « Couper un tuyau » (geste, côtés, « Couper seulement », « Rejoindre », longueurs à vérifier, tuyau projeté) et, comme aux l.610, 672 et 681, « Mettez aussi à jour toutes les tablettes avant de couper un tuyau, un drain surtout : une tablette non mise à jour change le constat d'un drain coupé » ; l'annonce donne les chiffres de S52 ;
  - croquis/LISEZMOI.txt : menu de poignée (l.34) et avant-projet (l.63-68), à relire à m190.
- **S50.** Démonstration (demoCroquis, l.11582-11610) :
  - le tuyau de l'évier (l.11598) passe en existant, puis couperTrace({som: 1, cote: 2}) le coupe au sommet (72,8 ; 5,5) : la partie côté du regard bEP devient « à supprimer » ;
  - le tuyau projeté (l.11599) part du point de coupe vers R1 (géométrie à choisir [p]) ;
  - la descente d1 (l.11601-11602) ne change pas [p].
  Le raccord se construit par couperTrace, jamais à la main : compat.js met lab à null (l.75, 96, 106) et charger.js donne {off: true} (l.36, 42).

### 8. Anciens dossiers, tablettes non mises à jour, constat signé, croquis désactivé

- **S51.** Un dossier sans marque ne change pas : contracterCoupes ne fait rien, an n'a ni chaines ni partDe, et tous les rendus prennent l'ancien chemin. Les témoins compat restent identiques de m187 à m189 (S59).
- **S52.** Une tablette en v1.7.4 voit dans un dossier coupé deux tuyaux reliés par un raccord (marques gardées, S10), sans contraction : les écarts mesurés au §1 (cartes « analyse » et « modele » ; S2 mesure l'inverse). Hors drains, des contrôles « info » seulement, sans anomalie, conclusion ni ligne du constat changées ; drain de collecte : ligne « Drain » du constat de 1 à 2 (690 sur 690), anomalies changées dans 126 cas, conclusion dans 4. Or elle met à jour, à la fermeture du croquis, un constat non signé suivi du croquis (I l.4228, l.4580-4584) : le chiffre du cadrage (« 22 sur 3 000, dont 5 conclusions », cadrage l.258) sous-estime le risque, sauf pour les conclusions. Parade : notice et annonce chiffrées (S49), qui demandent de mettre toutes les tablettes à jour avant de couper, un drain surtout. Ce qu'elle modifie (partie supprimée) laisse au pire une paire pendante, ignorée de la nouvelle version.
- **S53.** Constat signé : gelé (constatGeler, I l.4202 ; message l.4220 ; vcResumeCalc, l.4228). La coupe ne change pas l'état des lieux (S1, S18), ni donc le constat. Une partie supprimée (S44) peut le changer : le message de la l.4220 vaut alors, comme aujourd'hui.
- **S54.** Croquis désactivé ou absent : pas de coupe possible ; comportement de la v1.5.1 et constat délesté inchangés.

### 9. Tests par correctif

- **S55.** m187 : tests/vm/coupe.js, dans tout.sh (l.14) et le tableau de tests/LISEZMOI.md (l.41-43) :
  - 1 500 graines dans la batterie (environ 1 min), 3 000 à la main avant la fusion [p] ;
  - oracle : le tuyau d'avant la coupe, plus un sommet libre si la coupe tombe au milieu d'un segment ; signature d'aleatoire.js (l.59-72, avec parSommets) ;
  - état des lieux : signature, constatDeduit (l.2880) et résultat complet d'analyser identiques, hors chaines, partDe, raccord neuf (objs, resPt, étiquette vide) et, dans le virtuel, parts, chaine et marque a du sommet de coupe ; avant-projet (graine % 3 === 0) : identique au côté 0 ; aux côtés 1 et 2, structure [p] (N absente, point de coupe nœud, « exutoire non dessiné » levé par le tuyau projeté) ;
  - reconcilier (l.2673), ext synchronisé sur le dossier d'avant la coupe (comme dossier(), aleatoire.js l.74-82) avec un enregistrement sur le tuyau : creer, maj et retirer vides après la coupe ; doc.decisions, doc.anomManu et doc.plans identiques (JSON) ;
  - cinq ordres de doc.el ; milieu de segment (ins), sommet libre, « + point » puis coupe (sans ins), regard, raccord nœud ou de passage, sommet tenu par une zone suspecte ; côtés 0, 1, 2 ; recoupe ; drains des deux genres ; troisième tracé ; chaque contrôle sur chaque variante et chaque ordre ;
  - refus (codes, dont 'double' ; JSON identique) ; prorata exact (l1 + l2 = L) ; suppression d'un regard apparié (S24) ; sans marque, an sans chaines ni partDe (S59 tient lieu de comparaison complète) ;
  - défaut reproduit : la même coupe, faite par une aide du test, analysée par la version d'avant (--contre=<dossier>, aleatoire.js l.47) : signature différente de l'oracle pour au moins une coupe, sans taux fixé ; aucun écart sur m187.
- **S56.** m188 : test vm du rendu, comparé par ensembles à l'écran (contexte espion), au PDF et au DXF, hors symbole du raccord : segments (couleur, motif), flèches, étiquette (texte, couleur), bulles, « Masquées (n) », SOLID, calques (partie retirée sur VEDE-A-SUPPRIMER, l'autre sur son calque d'origine), resLigne de chaque partie, légende. Oracle : le tuyau d'avant la coupe [p], ancres comprises, aussi pour un regard dans une ligne droite et pour « + point » puis « Couper ici ». Cas construits : tuyau sans réseau, à pièces EU, MIX, MIX, coupé dans son premier segment (côté 0 : « L 18 m », pas de « Canalisation EU » à la légende ; côté 1 : N reste MIX) ; statuts échangés (S29) ; tests du plan (S58). Au navigateur (sensEau est dans l'éditeur) : gargouille posée sur la partie neuve d'une coupe côté 1, orientée comme sur le tuyau d'origine (S35). Défaut reproduit sur m187 : deux flèches, une partie grise, une étiquette déplacée, le point de coupe visible.
- **S57.** m189 : tests/navigateur/coupe.js, dans tout.sh (l.19), au doigt (toucherCv, tests/navigateur/commun.js l.166) et à la souris :
  - « Couper », toucher au milieu d'un segment et sur un sommet (18 px), barre, trois choix, « Annuler » et Échap (rien d'écrit) ; chaque refus de S20 et S38, avec son message ; « Couper ici » par la fiche et le menu ;
  - bout de coupe : glissé (le point suit) ; « Rejoindre » au lieu de « Détacher » ; « Retirer ce point », « Retirer le point » et Suppr (parties de deux sommets et plus) refusés, rien de supprimé ;
  - regard posé sur le point de coupe (S25) : un tuyau traversant, analyse identique ; « Projet » refusé sur une partie (S45) ; sens changé sur une partie : propagé, analyse identique ;
  - corbeille ; « Rejoindre », refusé pour une anomalie du dossier sur l'autre partie (S42) ; outil Projet depuis le point de coupe ; propagation de la fiche ; fermetures du mode (S37, dont Annuler et Rétablir) ;
  - une seule annulation (Ctrl+Z ou bouton « Annuler », l.4501) rend le JSON d'avant la coupe.
  tests/vm/coupe.js gagne rejoindreTrace : « Couper » puis « Rejoindre » rend le tuyau d'origine, ancre comprise (S30, S42). tests/navigateur/souris.js revu pour la nouvelle entrée du menu (l.318, 500-504, 521-531). Défaut reproduit sur m188 : pas de « Couper » ; le glissé d'un bout défait la coupe.
- **S58.** Tests du plan, à m188 (S60) : point de coupe caché ou non (S47), emprise et obstacles (S48), bulle d'un raccord à anomalie ; défaut reproduit sur m187 : point de coupe visible sur le plan de l'état des lieux. m190 : tests qui lisent la démonstration revus (vm : apercu, boite, compat, dessin, escalier ; navigateur : apercu, cotes, dessin, glissade) ; défaut reproduit sur m189 : démonstration sans tuyau coupé.

### 10. Témoins compat

- **S59.** De m187 à m189, tests/vm/compat.js reste à 280/280 sans régénération. À m190, seule la démonstration change (entree, analyse-edl, analyse-avp, etiquettes, dxf-entites, pdf-plan) ; constat (s'il ne cite aucun id) et dxf-tables restent identiques [p]. Recette :
  1. compat.js sans --regenerer : seul demo diffère ;
  2. --detail sur les deux versions, puis diff -r ;
  3. --regenerer avec l'origine « 1e27c7b (v1.7.0, m97) ; constat : 52cd3c8 ; pdf-plan : 1ac2088 (avant m167) ; avant-projet sans « à supprimer » : m186 ; démonstration coupée : m190 », et la recette des l.21-32 sur --grep='^m190 ' ;
  4. git diff de compat.json : seules les lignes de demo changent.

### 11. Découpage

- **S60.** Cinq correctifs (découpage revu le 6 déc.), 14/20 depuis la fusion de la v1.7.4 (m178 à m191) :
  - m187 : modèle, analyse et opération, sans interface (S4 à S24, S55) ;
  - m188 : rendu (écran, PDF, DXF), sensEau, point de coupe caché, emprise (S27 à S35, S47, S48, S56, tests du plan de S58) ;
  - m189 : « Rejoindre » sans interface (rejoindreTrace, S42) et l'ouvrage posé sur un point de coupe (S25), avec leurs tests ;
  - m190 : interface et gestes (S26, S36 à S41, S43 à S46, S57), après l'arbitrage de M2 de m187 ;
  - m191 : notices et démonstration (S49, S50, S58, S59).
  Ailleurs dans ce document, écrit avant ce découpage : « m189 » vaut m189 pour S25 et S42, m190 pour le reste ; « m190 » vaut m191.
  Écart au découpage du cadrage, dit : le raccord caché passe du correctif 4 au 2, pour qu'aucune version où l'on coupe (dès m189) n'imprime le point de coupe.

### 12. Risques et limites [p]

- Une fonction oubliée qui lit les pièces ou an.lignes dessinerait faux une partie ; lecteurs d'an.lignes hors d'analyser : l.2474-2477 (libre), 2991-2996 (sources linéaires), 3116 (repli de resLigne). Parade : S27, S28, S56.
- Avant-projet après un retrait : l'étiquette de G se place sur G seule (ancre propre), donc bouge par rapport à l'état des lieux. Voulu [p].
- Une partie supprimée, ou un sens ou un réseau changé hors de la fiche (autre version), défait la contraction : l'analyse revoit « deux traits ».
- Le prototype est hors du dépôt : m187 le réécrit, S55 refait les mesures.

## Décisions (D1 à D22 : les questions Q1 à Q22 de la critique)

- D1 (Q1). « Deux traits » hors lot ; « Rejoindre » aussi sur un raccord sans marque entre deux tronçons fusionnables [p]. S2, S42 ; m189.
- D2 (Q2). Tracé virtuel. S1, S12 ; m187.
- D3 (Q3). Drains admis, du même genre, drain et méthodes propagés ; rendu au correctif 2 [p]. S11, S20, S28, S45 ; m187 à m189.
- D4 (Q4). Tuyau « Projet » ou « À supprimer » : coupe refusée, avec un message [p]. S20, S36 ; m187, m189.
- D5 (Q5). On contracte avec un troisième tracé. S13 ; m187.
- D6 (Q6). Ancre de chaîne sans les sommets insérés par la coupe (ins) encore alignés, sinon ancre propre. S5, S30 ; m187, m188.
- D7 (Q7). L = somme des parties si toutes en ont une, sinon rien ; avant-projet : celle de la gardée [p]. S14, S29 ; m187, m188.
- D8 (Q8). Tirets : une partie « À supprimer » prend ceux de la référence, une existante ou présumée garde les siens (Q8 affinée pour Q22) ; hachures propres [p]. S31 ; m188.
- D9 (Q9). Réseau d'un raccord de chaîne : celui de la pièce virtuelle [p]. S15 ; m187.
- D10 (Q10). Un raccord qui porte une anomalie reste visible. S47 ; m188.
- D11 (Q11). Paire sur l'ouvrage, liste de paires au besoin. S5, S21 ; m187.
- D12 (Q12). « Couper seulement » : la partie du côté de v[0] garde id, lab, p.etiq et anomalies [p]. S7 ; m187.
- D13 (Q13). Marques sur l'élément, jamais dans p. S4 ; m187.
- D14 (Q14). « Rejoindre » au correctif 3 ; anomalies manuelles de l'autre partie passées [p] ; refus si une anomalie du dossier est placée sur l'autre partie ; demande si les statuts diffèrent. S42 ; m189.
- D15 (Q15). Corbeille d'une partie : demande, suppression, « longueur à vérifier » ; du raccord : « Rejoindre » proposé [p]. S44 ; m189.
- D16 (Q16). Glissé du bout : le raccord suit ; « Retirer » refusé ; « Détacher » devient « Rejoindre ». S43 ; m189.
- D17 (Q17). « exutoire non dessiné » gardé ; outil Projet depuis le point de coupe. S16, S41 ; m187, m189.
- D18 (Q18). L'ouvrage posé prend la place du raccord et sa paire seule, sans la marque ins (relecture de m189) [p]. S25 ; m189.
- D19 (Q19). Démonstration coupée au sommet (72,8 ; 5,5), projet du point de coupe à R1 ; seules les empreintes de demo régénérées. S50, S59 ; m190.
- D20 (Q20). 1 500 graines dans la batterie, 3 000 à la main avant la fusion [p]. S55 ; m187.
- D21 (Q21). Tablette en v1.7.4 : notice et annonce chiffrées (S52) ; paires pendantes ignorées. S10, S49, S52 ; m190.
- D22 (Q22). Champs de la fiche propagés sauf le statut ; « Projet » refusé sur une partie. S45 ; m189.

## Contradictions tranchées (C1 à C23)

- C1. Tracé virtuel plutôt que la pièce fondue du cadrage : les lecteurs du tracé restent justes. S1, S12, S13 ; m187.
- C2. Référence = partie gardée, pas la première (sinon la gardée deviendrait INC, la retirée étant en amont). S12 ; m187.
- C3. Contrôles justes dès m187, par construction. S18 ; m187.
- C4. resLigne au correctif du rendu. S28 ; m188.
- C5. Réseau d'un raccord de chaîne par la pièce virtuelle [p]. S15 ; m187.
- C6. Coupe sur un ouvrage : la paire va sur l'ouvrage (« l'analyse ne change pas », du cadrage, est faux). S21 ; m187.
- C7. Sommet tenu par un ouvrage « Projet » ou « À supprimer » : refus motivé. S20 ; m187.
- C8. Drains admis, même drainDe exigé [p]. S11 ; m187.
- C9. Contraction même avec un troisième tracé ; « rien d'autre d'actif » ne sert qu'à cacher le raccord. S13, S47 ; m187, m188.
- C10. Un raccord qui porte une anomalie reste visible. S47 ; m188.
- C11. Partie neuve juste après la gardée [p]. S6 ; m187.
- C12. Ancre de chaîne (sans les sommets ins encore alignés), sans décalage recalculé (le cadrage le recalculait). S5, S8, S30 ; m187, m188.
- C13. sensEau au correctif du rendu. S35 ; m188.
- C14. Prorata au cm, l2 = L − l1, rien si p.long est illisible [p]. S9 ; m187.
- C15. Contraction dans chaque mode où les parties sont actives. S16 ; m187.
- C16. Le DXF garde l'INSERT du raccord, couleur de son resPt. S34 ; m188.
- C17. Prolongement depuis un bout libre seulement : le tuyau projeté part du point de coupe comme d'un objet. S41 ; m189.
- C18. Ids par uid() (le cadrage disait « seq », rang d'une copie des anomalies, l.2664). S6 ; m187.
- C19. Lignes des cartes (e0fe328) et du cadrage recalées sur 8142ddb. Tout le document ; aucun correctif.
- C20. Message réel : « exutoire non dessiné » (l.2439), pas « plus d'exutoire ». S16 ; m187.
- C21. Refus des gestes au correctif de l'interface. S43 ; m189.
- C22. La paire seule (marque coupe, sans ins) passe à l'ouvrage posé sur le raccord (relecture de m189) [p]. S25 ; m189.
- C23. « 22 sur 3 000, dont 5 conclusions » (cadrage l.258) non retrouvé ; on garde les mesures des cartes « analyse » et « modele » (§1), non S2, qui mesure l'inverse. S52 ; m190.

## Manques (M1 à M14)

- M1. pdfPlan recalcule l'ancre sur le seul tracé (l.9929, 9943, 9957). S30, S32 ; m188.
- M2. Appels d'ancre de l'éditeur sans le mode (l.5492, 6978, 8056) ; VC.ancre (l.3532) lue par tests/vm/apercu.js. S30 ; m188.
- M3. obstaclesPlan (l.3877) compte les boîtes de tous les points, raccords cachés compris. S48 ; m188.
- M4. Repli de resLigne : partie hors référence INC sur l'état des lieux, an.ref en avant-projet, EP pour un drain d'infiltration. S28 ; m188.
- M5. Marque 'masquee' (l.10093) posée sur la partie neuve. S32 ; m188.
- M6. legende : l.10256, 10262, 10283. S33 ; m188.
- M7. memeTrace et dansPlanOutil (l.5867-5891) : inchangés. S46 ; m189.
- M8. aProjet (l.3629) : une coupe avec retrait crée le plan d'avant-projet, sans code. S23 ; m187.
- M9. Gestes qui défont une coupe (glissé, Retirer, Détacher, Suppr, poserObjet). S25, S43, S44 ; m189.
- M10. Noms sans ambiguïté avec le « Plan coupé » d'I et coupe() de C : paragraphe « Noms » du §2. S4, S5 ; m187.
- M11. planValide garde coupe et coupeDe sans les vérifier. S10 ; aucun changement.
- M12. compat.js (lab à null) et charger.js (lab {off: true}) : raccords par couperTrace. S50, S55 ; m187, m190.
- M13. sensEau (l.6204-6214), lu par poserObjet. S35 ; m188.
- M14. « Longueur mesurée » (l.7768) : « longueurs à vérifier ». S45 ; m189.

## Questions à poser à l'utilisateur

Sans réponse, les recommandations s'appliquent, comme le 7 nov.

1. **Longueur d'un tuyau coupé sur le plan.** Vous coupez un tuyau dont la longueur est mesurée. Quelle longueur le plan de l'état des lieux affiche-t-il ?
   - a. Une seule étiquette, avec la somme des deux parties : le plan reste comme avant la coupe.
   - b. Une étiquette par partie, chacune avec sa longueur : deux étiquettes sur un même tuyau.
   - c. La longueur de la partie gardée seulement : l'étiquette change après la coupe (lecture du cadrage retenu le 7 nov.).
   - Recommandation : a, qui laisse inchangé le plan de l'état des lieux (écart au cadrage, qui donnait c).
2. **Couper un drain.** Peut-on couper un drain (collecte ou infiltration) ?
   - a. Oui : les deux parties restent des drains du même genre ; on peut supprimer un bout de drain et tracer la suite en projet ; une tablette non mise à jour change alors le constat (ligne « Drain »).
   - b. Non : « Couper » est refusé sur un drain ; pour en retirer un bout, il faut le redessiner en deux drains.
   - Recommandation : a.
3. **Partie coupée mise à la corbeille.** Que faire quand on supprime une partie d'un tuyau coupé ?
   - a. Demander confirmation, en conseillant « À supprimer » : l'état des lieux et le constat peuvent changer, l'opérateur est prévenu.
   - b. Refuser : il faut d'abord « Rejoindre », puis supprimer le tuyau entier.
   - c. Supprimer sans question, comme un autre tuyau : l'état des lieux et le constat peuvent changer sans avertissement.
   - Recommandation : a.
4. **Tuyaux déjà dessinés en deux traits.** Deux tuyaux dessinés bout à bout sur un raccord, sans « Couper », avec le même réseau, statut et sens : que faire ?
   - a. Rien d'office ; « Rejoindre » proposé sur leur raccord : rien ne change à l'ouverture ; « Rejoindre » peut changer quelques contrôles du croquis, jamais la conclusion dans les essais.
   - b. Rien du tout : ils restent deux tuyaux, comme aujourd'hui, sans bouton « Rejoindre ».
   - c. Les réunir d'office à l'ouverture : dans les essais, les contrôles du croquis changent dans environ un cas sur six, jamais la conclusion ; un correctif à part.
   - Recommandation : a.
5. **Tirets d'un tuyau présumé coupé.** Un tuyau présumé (en tirets) est coupé, une partie passe « À supprimer ». Comment la dessiner sur le plan de l'état des lieux ?
   - a. En tirets, comme le reste du tuyau : le tuyau garde un seul aspect.
   - b. En trait plein, comme aujourd'hui un tuyau entier « À supprimer » : cette partie perd ses tirets.
   - Recommandation : a.
6. **Regard posé sur le point de coupe.** Après une coupe, on pose un regard sur le point de coupe. Que devient le tuyau ?
   - a. Un seul tuyau qui traverse le regard : contrôles et étiquette comme pour un tuyau entier passant par ce regard.
   - b. Deux tuyaux qui finissent au regard : les contrôles et les étiquettes peuvent changer.
   - Recommandation : a.
