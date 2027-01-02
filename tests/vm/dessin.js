// Géométrie pure du plan (VCroquis.geo, m98 ; échoue sur 1e27c7b) : pose par cotes et mesure inverse (convention 11.1 de
// .claude/conception-outils-dessin.md : le technicien est dehors, face au bâtiment), bornes comprises (coin, mi-côté, point sur le côté,
// côtés obliques), côtés alignés d'une polyligne (un bâti donne les mêmes côtés quel que soit son sommet 0), point dans un polygone,
// distance au bord, pied de perpendiculaire, intersection de droites, milieu. Coordonnées du plan en mètres, y vers le nord. Aucune donnée réelle.
// Lignes de référence du plan (VCroquis.geo.lignesRef et normaleExt, m99 ; échoue sur df95377) : natures sur le fond fictif de
// VCroquis.demoDxf(), complété de polylignes fictives (bâti trouvé ; parcelle trouvée ; SECTION, SUBDFISC, SUBDSECT, ZONCOMM et TEX écartés ;
// PARCELLENFP gardé), calques masqués, décalage du fond, mêmes côtés que l'aide au dessin de df95377 (aretesFond), aire et normale
// extérieure d'un carré parcouru dans les deux sens et des bâtis de la démonstration, trait de complément ajouté au croquis de
// démonstration, aucune ligne pour un tronçon, un collecteur ou un escalier ; polyligne fermée sans intérieur (sommets alignés aux arrondis
// près, ruban de 5 mm : aire 0, aucune normale ; ruban de 2 cm gardé) ; éléments qui ne sont pas des objets sautés, sans exception.
// Nouveaux accrochages (m112 ; échoue sur e9e8b5d) : clés accMilieu, accPerp et accParcelle à false dans AIDES_DEFAUT, libellés, puces de la
// palette ; milieu d'un côté et pied de la perpendiculaire (VCroquis.geo.milieuSegs et piedSegs) : seuils, côtés de 20 cm au plus écartés,
// égalités, pied hors du côté, point précédent sur la droite du côté, entrées invalides.
// Nouveaux accrochages, second lot (m113 ; échoue sur 4691c1a) : clés accProl et accInter à false dans AIDES_DEFAUT, libellés (puce courte «
// Prolongement »), explications des Réglages de accProl et de accInter mot pour mot (m138 : « sans limite de longueur » et « à 30 m au plus
// de leurs bouts » ; échouent sur a3f86c6), huit puces ; prolongement d'un côté et intersection (VCroquis.geo.prolSegs et interSegs) : borne
// de 30 m de l'intersection (et longueur donnée), prolongement sans limite de longueur quand aucune n'est donnée (m138 ; échoue sur a3f86c6 :
// 30 m au plus ; témoins : une longueur donnée reste une borne, l'intersection garde 30 m), seuils, entre les bouts c'est le côté (côté
// aligné compris), un côté qui croise la droite n'empêche pas le prolongement (un côté proche aligné à 5° près l'empêche), angle de plus de
// 5° (dans les deux sens), coin existant (bouts qui se touchent, T, prolongement qui arrive au bout de l'autre, à 1 cm près ; témoins à 2 cm
// et à 0,5 m), côtés qui se croisent, égalités (même point par plusieurs côtés : le plus court prolongement, puis le premier), au plus 64
// côtés pour l'intersection (ceux dont la droite passe le plus près, où qu'ils soient dans la liste), côtés de 20 cm au plus écartés, entrées
// invalides (côté démesuré compris).
// Pose par deux cotes (VCroquis.geo.deuxCotes, m146 ; décision D12 de .claude/conception-v172.md ; échoue sur 72fd069) : exemple de D12
// (Solution 1 à gauche de 1 → 2, puis Solution 2) ; de B vers A, les solutions échangent leur côté ; cercles trop éloignés, cercle dans
// l'autre, cercles qui se manquent de 6 mm : aucune solution ; tangences extérieure et intérieure, distance nulle, cercles qui se
// manquent de 0,5 mm, cercles qui se manquent de 3 mm (6 et 4 entre des points à 10,003 m : la moitié du centimètre saisi n'est pas
// un refus ; la place partage l'écart entre les deux cotes, même entre des points à 1 m, cotes de 10 et 11,004 m : à 2 mm de chacune,
// où le point M de D12 serait à 4 cm), places à 0,9 mm de la droite des deux points : une seule (à 1,1 mm : deux) ; points confondus ou
// à 5 mm (témoin : à 2 cm),
// distance négative, valeur non numérique, point absent, valeurs démesurées : aucune, sans exception ; plan tourné : les deux places à
// d1 et d2 près de 1e-9, Solution 1 à gauche de 1 → 2.
// Disque de rotation (m154 ; décision D22 ; réponse S10 b ; échoue sur ee82072) : VCroquis.pivotant (quatorze types tournent : les trois
// types orientés et les onze symboles qui ne sont pas ronds ; ni WC, ni zone, ni infiltration au sol) ; à la pose, seuls les types
// orientés reçoivent un angle (témoin) ; DXF : un objet tourné est inséré à son angle (avant : à la rotation du plan), même tourné à 0°
// sur un plan tourné, pour les onze types ; témoins : jamais tourné, il reste à la rotation du plan (angle absent ou null : la valeur
// null, pas 0°), les types orientés, le WC et l'infiltration au sol ne changent pas ; puits tourné à 30° : sa barre en Z tourne, son
// cercle reste (primitives), INSERT à 30 ; fosse tournée : « FS » reste droit à l'écran (primitives), il est dans le bloc du DXF ; plan
// tourné d'un demi-radian : l'écran, le plan PDF et le DXF concordent pour un regard, un té et un puits tournés à 70° ; témoin : une
// boîte jamais tournée suit le plan à l'écran et au plan PDF, et reste insérée à la rotation du plan au DXF (écart antérieur, inchangé).
// Lettres d'un symbole tourné, au DXF (m196 ; réponse 9 b du 8 déc. 2026, suite de m154 ; échoue sur 22a41f9) : « FS » d'une fosse et
// l'abréviation d'une destination restent droites au DXF, à la rotation du plan, comme les étiquettes. Plan tourné de 30° : fosse à 75°,
// INSERT à 75 avec VEDE_FOSSE_R315 (entités de VEDE_FOSSE dans le même ordre, TEXT « FS » au code 50 = 315, centré à l'origine du bloc,
// même hauteur) ; destination fictive « Mare » (« MA ») à 200° : VEDE_EXUTOIRE_MA_R190 ; deux fosses à 75° partagent leur variante,
// une à 120° a la sienne, une à 75,3° (écart arrondi au même degré) une autre (_2), noms uniques de 31 caractères au plus ; une fosse
// jamais tournée garde VEDE_FOSSE, insérée à 30 ; plan droit, fosse à 90° : TEXT à 270 ; témoins : sans lettres tournées (fosse et
// destination jamais tournées, fosse tournée à la rotation du plan, regard, caniveau, WC), ni variante ni angle de TEXT dans les blocs,
// et la fosse tournée à la rotation du plan sort comme sans angle, octet pour octet ; relu par l'import de l'application
// (VCroquis.lireDxf) sans erreur ni entité ignorée : chaque « FS » et « MA » à sa place, à la rotation du plan, de même hauteur,
// calque et couleur que celui d'un symbole jamais tourné.
// Contenu du DXF d'export (m253, D5 ; relecture stricte du R12 : paires, calques, types et blocs déclarés, textes de 1 à 255 caractères) :
// trait de rappel d'une étiquette posée loin de son symbole, celui du plan PDF (nombre, longueur, direction), de la couleur du texte,
// calque VEDE-ETIQUETTES, dessin en m, mm et km, plan droit et tourné, aucun contre le symbole ; témoins : étiquette masquée, étiquette
// d'un tuyau, texte libre ; tuyau « plusieurs réseaux » de la couleur 32 du plan, comme son regard ; collecteur de 0,12 m au 1/200 dans
// cinq unités ; textes de 40, 120 et 300 mots, « mot » de 300 signes « ° », lignes vides : ni TEXT vide ni TEXT de plus de 255
// caractères, tous les mots, l'un sous l'autre. Avant m253 : 237/258 (12 rappels, le tuyau, 4 largeurs, 4 textes) ; après : 258/258.
// m259 : un signe que Windows-1252 n'a pas s'écrit comme au plan PDF, jamais « ? » (étiquette, texte libre, abréviation, sur le symbole comme
// dans l'étiquette commune de cinq appareils) ;
// témoin : les 218 signes de Windows-1252 et la tabulation, tels quels. Un dessin qui n'est pas en mètres dit son unité en tête du fichier
// (commentaire, code 999) : export de neuf unités, en repère local et en CC49, relu en fond et en réseaux à sa place et à sa taille ;
// témoins : export d'avant, commentaire d'un autre logiciel ou mal placé, unité nulle : lus comme avant. Avant m259 : 272/305 (17 signes,
// 16 unités) ; après : 305/305.
// usage : node tests/vm/dessin.js [-v] [--app=<dossier>]
'use strict';
const {charger, copie, rapport} = require('./charger.js');
const {mkRnd} = require('./generateur.js');
const {V, ctx} = charger(), R = rapport('dessin');
const G = V.geo;

const P = (x, y) => ({x, y});
const proche = (a, b, tol) => !!a && !!b && Math.abs(a.x - b.x) <= (tol || 1e-9) && Math.abs(a.y - b.y) <= (tol || 1e-9);
const fr = x => String(+x.toFixed(6)).replace('.', ','), ecrit = p => p ? '(' + fr(p.x) + ' ; ' + fr(p.y) + ')' : String(p);
/* mesure en clair ; d et e nuls écrits « 0 », un reste de calcul en notation scientifique */
const ecr = m => m ? m.mode + ', ' + m.coin + ', d ' + (m.d === 0 ? '0' : Math.abs(m.d) < 1e-6 ? m.d.toExponential(1) : fr(m.d)) + ', e '
  + (m.e === 0 ? '0' : Math.abs(m.e) < 1e-6 ? m.e.toExponential(1) : fr(m.e)) + ', ' + m.cote : String(m);
/* appel protégé : une exception devient le texte « exception : … » */
const sur = f => { try { return f(); } catch (e){ return 'exception : ' + e.message; } };

function essais(){
  /* bâti (0,0) (10,0) (10,6) (0,6), parcouru dans le sens trigonométrique ; façade sud : la rue est au sud */
  const sud = {A: P(0, 0), B: P(10, 0), n: P(0, -1)};
  const cas = [
    ['prolongement au-delà de A (coin ouest), d 2, e 0,5, droite', {mode: 'prol', coin: 'A', d: 2, e: 0.5, cote: 'droite'}, P(-2, -0.5)],
    ['prolongement au-delà de A, d 2, e 0,5, gauche', {mode: 'prol', coin: 'A', d: 2, e: 0.5, cote: 'gauche'}, P(-2, 0.5)],
    ['prolongement au-delà de B (coin est), d 2, e 0,5, droite', {mode: 'prol', coin: 'B', d: 2, e: 0.5, cote: 'droite'}, P(12, 0.5)],
    ['le long depuis le coin gauche (A), d 3, e 1, devant', {mode: 'long', coin: 'A', d: 3, e: 1, cote: 'devant'}, P(3, -1)],
    ['le long depuis le coin droit (B), d 3, e 1, devant', {mode: 'long', coin: 'B', d: 3, e: 1, cote: 'devant'}, P(7, -1)],
  ];
  cas.forEach(([n, c, att]) => { const q = sur(() => G.placer(sud, c)); R.ok(proche(q, att), 'façade sud, ' + n + ' → ' + ecrit(att) + ' (obtenu ' + ecrit(q) + ')'); });
  R.ok(G.coinGauche(sud) === 'A', 'façade sud : le coin gauche vu du dehors est A (obtenu ' + G.coinGauche(sud) + ')');
  R.ok(G.coinGauche({A: P(0, 0), B: P(10, 0), n: P(0, 1)}) === 'B', 'même côté, dehors au nord : le coin gauche est B');
  /* même bâti tourné de 90° : A (0,0), B (0,10), dehors à l'est ; chaque point est l'image du premier par la rotation */
  const rot = {A: P(0, 0), B: P(0, 10), n: P(1, 0)}, r90 = p => P(-p.y, p.x);
  R.ok(proche(G.placer(rot, cas[0][1]), P(0.5, -2)), 'bâti tourné de 90°, au-delà de A, d 2, e 0,5, droite → (0,5 ; -2) (obtenu ' + ecrit(G.placer(rot, cas[0][1])) + ')');
  R.ok(cas.every(([, c, att]) => proche(G.placer(rot, c), r90(att))), 'bâti tourné de 90° : les cinq poses sont l\'image des poses de la façade sud');
  R.ok(G.coinGauche(rot) === 'A', 'bâti tourné de 90° : le coin gauche reste A');
  R.ok(G.placer({A: sud.A, B: sud.B}, cas[0][1]) !== null && proche(G.placer({A: sud.A, B: sud.B}, cas[0][1]), P(-2, -0.5)),
    'prolongement sans normale : même point (la normale ne sert pas au prolongement)');
  R.ok(G.placer({A: sud.A, B: sud.B}, cas[3][1]) === null, 'le long sans normale : pas calculable (null)');
  R.ok(proche(G.placer(sud, {mode: 'long', coin: 'A', d: 3, e: 1, cote: 'derriere'}), P(3, 1)), 'le long depuis A, d 3, e 1, derrière → (3 ; 1)');

  /* mesure inverse */
  const m = sur(() => G.mesurer(sud, P(-2, -0.5)));
  R.ok(!!m && m.mode === 'prol' && m.coin === 'A' && Math.abs(m.d - 2) < 1e-12 && Math.abs(m.e - 0.5) < 1e-12 && m.cote === 'droite',
    'mesure de (-2 ; -0,5) : prolongement, A, d 2, e 0,5, droite (obtenu ' + JSON.stringify(m) + ')');
  R.ok(!!m && Math.abs(m.s + 2) < 1e-12 && Math.abs(m.h - 0.5) < 1e-12, 'mesure de (-2 ; -0,5) : s = -2 le long du côté, h = 0,5 vers le dehors');
  const m7 = G.mesurer(sud, P(7, -1)), m7a = G.mesurer(sud, P(7, -1), {coin: 'A'});
  R.ok(!!m7 && m7.mode === 'long' && m7.coin === 'B' && Math.abs(m7.d - 3) < 1e-12 && Math.abs(m7.e - 1) < 1e-12 && m7.cote === 'devant',
    'mesure de (7 ; -1) : le long, depuis le coin le plus proche (B), d 3, e 1, devant');
  R.ok(!!m7a && m7a.coin === 'A' && Math.abs(m7a.d - 7) < 1e-12, 'mesure de (7 ; -1), coin A choisi : gardé (d 7)');
  R.ok(G.mesurer(sud, P(12, 0.5)).coin === 'B' && G.mesurer(sud, P(12, 0.5), {coin: 'A'}).coin === 'B',
    'au-delà de B, le coin est B même si A était choisi (le coin choisi ne vaut que le long)');
  const m0 = G.mesurer(sud, P(5, 0), {cote: 'derriere'}), m0d = G.mesurer(sud, P(5, 0)), mp0 = G.mesurer(sud, P(-2, 0), {cote: 'gauche'});
  R.ok(m0.e === 0 && m0.cote === 'derriere' && m0d.cote === 'devant' && mp0.e === 0 && mp0.cote === 'gauche' && G.mesurer(sud, P(-2, 0)).cote === 'droite',
    'e = 0 : le côté affiché est gardé (derrière, gauche), sinon devant ou droite');
  R.ok(m0d.coin === 'A' && G.mesurer({A: P(0, 0), B: P(10, 0), n: P(0, 1)}, P(5, 0)).coin === 'B', 'à mi-côté, le coin pris est le coin gauche vu du dehors');
  R.ok(G.mesurer({A: sud.A, B: sud.B}, P(3, -1)) === null && G.mesurer({A: sud.A, B: sud.B}, P(-2, -0.5)).h === null,
    'sans normale : pas de mesure le long (null) ; au-delà d\'un coin, h vaut null');

  /* bornes sur un côté oblique (cas ordinaire du cadastre) : le bruit de calcul (de l'ordre de 1e-16) ne change ni le côté affiché,
     ni le mode, ni le coin ; o = ce qui est affiché (coin et côté, sans le mode, comme une première mesure) */
  const ob = {A: P(0, 0), B: P(8, 6), n: P(0.6, -0.8)}; /* 10 m, dehors du côté de cw(t) */
  const reprise = (ref, c, o) => { const q = G.placer(ref, c); return q && G.mesurer(ref, q, o || {coin: c.coin, cote: c.cote}); };
  const redonne = (m, c) => !!m && m.mode === c.mode && m.coin === c.coin && m.cote === c.cote && Math.abs(m.d - c.d) <= 1e-9 && Math.abs(m.e - c.e) <= 1e-9;
  const bornes = [
    [ob, '(0 ; 0) (8 ; 6), le long, A, d 3, e 0, derrière', {mode: 'long', coin: 'A', d: 3, e: 0, cote: 'derriere'}],
    [ob, '(0 ; 0) (8 ; 6), prolongement, B, d 2, e 0, gauche', {mode: 'prol', coin: 'B', d: 2, e: 0, cote: 'gauche'}],
    [ob, '(0 ; 0) (8 ; 6), le long, A, d 10 (= |AB|), e 0,5, derrière', {mode: 'long', coin: 'A', d: 10, e: 0.5, cote: 'derriere'}],
    [ob, '(0 ; 0) (8 ; 6), le long, B, d 0, e 0,5, devant', {mode: 'long', coin: 'B', d: 0, e: 0.5, cote: 'devant'}],
    [{A: P(1, 1), B: P(4, 5), n: P(0.8, -0.6)}, '(1 ; 1) (4 ; 5), le long, A, d 0, e 0,5, devant', {mode: 'long', coin: 'A', d: 0, e: 0.5, cote: 'devant'}],
  ];
  bornes.forEach(([ref, n, c]) => { const mb = reprise(ref, c); R.ok(redonne(mb, c) && (c.e || mb.e === 0) && (c.d || mb.d === 0),
    'côté oblique ' + n + ' : redonné tel quel (obtenu ' + ecr(mb) + ')'); });
  const ob2 = {A: P(0.3, 0), B: P(5.2, 3.7)}; ob2.n = G.cw(G.unite(ob2.A, ob2.B));
  R.ok(G.mesurer(ob2, G.milieu(ob2.A, ob2.B)).coin === 'A' && G.coinGauche(ob2) === 'A',
    'côté (0,3 ; 0) (5,2 ; 3,7) : le milieu, mesuré sans coin choisi, part du coin gauche (A)');
  /* au coin, le mode affiché est gardé ; sans normale, un point au coin se mesure dans le prolongement (d 0) au lieu de null */
  const pa = {mode: 'prol', coin: 'A', d: 0, e: 0.5, cote: 'droite'}, mpa = reprise(ob, pa, {mode: 'prol', cote: 'droite'}), mpl = reprise(ob, pa, {});
  R.ok(redonne(mpa, pa) && !!mpl && mpl.mode === 'long' && mpl.coin === 'A' && mpl.d === 0 && Math.abs(mpl.e - 0.5) <= 1e-9 && mpl.cote === 'devant',
    'au coin : prolongement, A, d 0 gardé si le mode affiché est le prolongement ; sinon le long, A, d 0, devant (le même point)');
  const sansN = {A: sud.A, B: sud.B}, pb = {mode: 'prol', coin: 'B', d: 0, e: 0.5, cote: 'gauche'};
  R.ok(redonne(reprise(sansN, pa, {}), pa) && redonne(reprise(sansN, pb, {mode: 'long'}), pb),
    'sans normale, un point posé au coin (prolongement, d 0) est mesuré dans le prolongement, même si le mode affiché est le long');
  /* un point à moins de 1e-9 m du côté ou d'un coin, mesuré avec le côté affiché opposé : la mesure le replace à 1e-9 près */
  const rb = mkRnd(7), ub = (a, b) => a + (b - a) * rb(), tb = P(0.8, 0.6);
  let bPire = 0;
  for (let i = 0; i < 2000; i++){
    const s = i % 2 ? ub(-1e-9, 1e-9) : ub(1, 9), h = ub(-1e-9, 1e-9), q = P(s * tb.x + h * ob.n.x, s * tb.y + h * ob.n.y);
    const mq = G.mesurer(ob, q, {coin: rb() < 0.5 ? 'A' : 'B', cote: h > 0 ? 'derriere' : 'devant'}), q2 = mq && G.placer(ob, mq);
    bPire = Math.max(bPire, q2 ? Math.hypot(q2.x - q.x, q2.y - q.y) : Infinity);
  }
  R.ok(bPire <= 1e-9, 'points à moins de 1e-9 m du côté ou d\'un coin, côté affiché opposé : replacés à 1e-9 près sur 2000 (écart maximal ' + bPire.toExponential(1) + ')');

  /* aller-retour sur des côtés quelconques (graine fixe) */
  const rnd = mkRnd(98), u = (a, b) => a + (b - a) * rnd();
  let ar = 0, arPire = 0, ex = '', inv = 0, invEx = '', nE0 = 0, nD0 = 0, nDL = 0;
  for (let i = 0; i < 1000; i++){
    const A = P(u(-50, 50), u(-50, 50)), th = u(0, 2 * Math.PI), L = u(0.3, 30), B = P(A.x + L * Math.cos(th), A.y + L * Math.sin(th));
    const sg = rnd() < 0.5 ? 1 : -1, ref = {A, B, n: P(sg * Math.sin(th), -sg * Math.cos(th))}, Lr = Math.hypot(B.x - A.x, B.y - A.y);
    const q = P(A.x + u(-1, 2) * (B.x - A.x) + u(-12, 12) * ref.n.x, A.y + u(-1, 2) * (B.y - A.y) + u(-12, 12) * ref.n.y);
    const me = G.mesurer(ref, q, {coin: rnd() < 0.5 ? 'A' : 'B'}), q2 = me && G.placer(ref, me);
    const ec = q2 ? Math.hypot(q2.x - q.x, q2.y - q.y) : Infinity; arPire = Math.max(arPire, ec);
    if (!(ec <= 1e-9)){ ar++; if (!ex) ex = ' ; ex. ' + JSON.stringify({ref, q, me, q2}); }
    /* dans l'autre sens : une saisie posée puis mesurée (mode, coin et côté affichés) redonne la saisie, bornes comprises */
    const k = rnd(), e = rnd() < 0.3 ? 0 : u(0, 8);
    const c = rnd() < 0.5 ? {mode: 'prol', coin: rnd() < 0.5 ? 'A' : 'B', d: k < 0.25 ? 0 : u(0.01, 20), e, cote: rnd() < 0.5 ? 'droite' : 'gauche'}
      : {mode: 'long', coin: rnd() < 0.5 ? 'A' : 'B', d: k < 0.25 ? 0 : k < 0.5 ? Lr : u(0, Lr), e, cote: rnd() < 0.5 ? 'devant' : 'derriere'};
    if (e === 0) nE0++; if (c.d === 0) nD0++; if (c.d === Lr) nDL++;
    const pc = G.placer(ref, c), mc = pc && G.mesurer(ref, pc, {mode: c.mode, coin: c.coin, cote: c.cote});
    if (!redonne(mc, c)){ inv++; if (!invEx) invEx = ' ; ex. ' + JSON.stringify({ref, c, mc}); }
  }
  R.ok(ar === 0, 'aller-retour placer(mesurer(P)) = P à 1e-9 près sur 1000 points autour de côtés quelconques (écart maximal ' + arPire.toExponential(1) + ')' + ex);
  R.ok(inv === 0, 'mesurer(placer(saisie)) redonne la saisie (mode, coin, côté, d et e à 1e-9 près) sur 1000 saisies, dont ' + nE0 + ' avec e = 0, '
    + nD0 + ' avec d = 0 et ' + nDL + ' avec d = |AB| (' + inv + ' écarts)' + invEx);

  /* côtés alignés */
  const deg = Math.PI / 180, dir = (p, a, l) => P(p.x + l * Math.cos(a * deg), p.y + l * Math.sin(a * deg));
  const s1 = G.cotesAlignes([P(0, 0), P(10, 0), dir(P(10, 0), 1, 10)], false), s3 = G.cotesAlignes([P(0, 0), P(10, 0), dir(P(10, 0), 3, 10)], false);
  R.ok(Array.isArray(s1) && s1.length === 1 && s1[0].i0 === 0 && s1[0].i1 === 2 && proche(s1[0].A, P(0, 0)) && proche(s1[0].B, dir(P(10, 0), 1, 10)),
    'deux segments à 1° : un seul côté, du sommet 0 au sommet 2 (obtenu ' + JSON.stringify(s1) + ')');
  R.ok(Array.isArray(s3) && s3.length === 2 && s3[0].i1 === 1 && s3[1].i0 === 1, 'deux segments à 3° : deux côtés (obtenu ' + (s3 && s3.length) + ')');
  R.ok(G.cotesAlignes([P(0, 0), P(10, 0), dir(P(10, 0), 3, 10)], false, 4).length === 1, 'tolérance donnée (4°) : les deux segments à 3° sont fusionnés');
  const rep = G.cotesAlignes([P(0, 0), P(5, 0), P(5, 0), P(10, 0), P(10, 6)], false);
  R.ok(rep.length === 2 && rep[0].i0 === 0 && rep[0].i1 === 3 && rep[1].i0 === 3 && rep[1].i1 === 4, 'sommet répété ignoré : (0,0) (5,0) (5,0) (10,0) (10,6) donne deux côtés, 0-3 et 3-4');
  const repc = G.cotesAlignes([P(0, 0), P(10, 0), P(10, 0), P(10, 6)], false);
  R.ok(repc.length === 2 && repc[0].i1 === 1 && repc[1].i0 === 1, 'sommet répété sur un coin : les deux côtés se touchent au premier des deux');
  const f0 = G.cotesAlignes([P(5, 0), P(10, 0), P(10, 6), P(0, 6), P(0, 0)], true), der = f0 && f0[f0.length - 1];
  R.ok(!!f0 && f0.length === 4 && der.i0 === 4 && der.i1 === 1 && proche(der.A, P(0, 0)) && proche(der.B, P(10, 0)),
    'polyligne fermée dont le sommet 0 est au milieu d\'un côté : la fusion le traverse (côté 4-1, de (0,0) à (10,0)) (obtenu ' + JSON.stringify(f0) + ')');
  const fr = G.cotesAlignes([P(0, 0), P(10, 0), P(10, 6), P(0, 6), P(0, 0)], true);
  R.ok(fr.length === 4 && fr[3].i0 === 3 && fr[3].i1 === 0, 'polyligne fermée qui répète son premier sommet : quatre côtés, le dernier finit au sommet 0');
  R.ok(G.cotesAlignes([P(5, 0), P(10, 0), P(10, 6), P(0, 6), P(0, 0)], false).length === 4, 'même polyligne ouverte : pas de fusion par le sommet 0 (quatre côtés)');
  const z1 = dir(P(0, 0), 0.75, 10), z2 = dir(z1, -0.75, 10), zz = G.cotesAlignes([P(0, 0), z1, z2, dir(z2, 0.75, 10)], false);
  R.ok(zz.length === 1, 'mur tracé en zigzag de ±0,75° : un seul côté');
  const arc = G.cotesAlignes([P(0, 0), P(10, 0), dir(P(10, 0), 1.5, 10), dir(dir(P(10, 0), 1.5, 10), 3, 10)], false);
  R.ok(arc.length === 2, 'segments qui tournent de 1,5° chacun : pas de dérive (règle de la corde), deux côtés (obtenu ' + arc.length + ')');
  /* bâti dont la façade sud a un faux coin (1,9° puis −1°, que la fusion garde) : mêmes côtés quel que soit le sommet 0 */
  const q0 = P(0, 0), q1 = dir(q0, 0, 10), q2 = dir(q1, 1.9, 10), q3 = dir(q2, -1, 10), bat = [q0, q1, q2, q3, P(q3.x, 10), P(0, 10)];
  const cles = L => (G.cotesAlignes(L, true) || []).map(s => [s.A.x, s.A.y, s.B.x, s.B.y].map(v => v.toFixed(9)).join(' ')).sort().join(' | ');
  const tours = bat.map((_, r) => cles(bat.slice(r).concat(bat.slice(0, r))));
  R.ok(G.cotesAlignes(bat, true).length === 4 && tours.every(t => t === tours[0]),
    'bâti à faux coin donné depuis chacun de ses 6 sommets : les mêmes 4 côtés, la façade sud entière (obtenu ' + tours.map(t => t.split(' | ').length).join(', ') + ' côtés)');
  /* rectangle tourné : ses coins sont égaux à l'arrondi près, le départ peut donc être n'importe lequel ; l'ordre rendu n'en dépend pas */
  let horsOrdre = 0, exOrdre = '';
  for (let k = 0; k < 500; k++){
    const th = 0.01 + k * 0.0123, c = Math.cos(th), s = Math.sin(th), ox = 300 * Math.sin(k), oy = 200 * Math.cos(1.7 * k);
    const r = (x, y) => P(ox + x * c - y * s, oy + x * s + y * c), o = G.cotesAlignes([r(5, 0), r(10, 0), r(10, 6), r(0, 6), r(0, 0)], true);
    const ordre = o ? o.map(q => q.i0 + '-' + q.i1).join(' ') : String(o);
    if (ordre !== '1-2 2-3 3-4 4-1'){ horsOrdre++; exOrdre = exOrdre || ordre; }
  }
  R.ok(horsOrdre === 0, 'rectangle tourné de 500 façons, sommet 0 au milieu d\'un côté : côtés 1-2, 2-3, 3-4 et 4-1, dans l\'ordre des sommets'
    + ' (hors ordre : ' + horsOrdre + (exOrdre ? ', par exemple ' + exOrdre : '') + ')');

  /* polygone en U : le creux est dehors */
  const U = [P(0, 0), P(9, 0), P(9, 9), P(6, 9), P(6, 3), P(3, 3), P(3, 9), P(0, 9)];
  R.ok(G.dansPolygone(P(4.5, 6), U) === false, 'polygone en U : un point dans le creux est dehors');
  R.ok(G.dansPolygone(P(1.5, 6), U) === true && G.dansPolygone(P(7.5, 6), U) === true && G.dansPolygone(P(4.5, 1.5), U) === true, 'polygone en U : les deux branches et la base sont dedans');
  R.ok(G.dansPolygone(P(12, 4), U) === false && G.dansPolygone(P(-1, 9.5), U) === false, 'polygone en U : un point extérieur est dehors');
  R.ok(G.dansPolygone(P(9, 4), U) === false && G.dansPolygone(P(4.5, 3), U) === false && G.dansPolygone(P(0, 0), U) === false, 'un point sur le bord (ou sur un sommet) est dehors');
  R.ok(G.dansPolygone(P(5, 3), [P(0, 0), P(10, 0), P(10, 6), P(0, 6), P(0, 0)]) === true, 'polygone qui répète son premier sommet : dedans');
  const dp = G.distPolygone(P(5, 6), U), dpe = G.distPolygone(P(12, 4), U);
  R.ok(!!dp && Math.abs(dp.d - 1) < 1e-12 && dp.seg === 3 && proche(dp.proj, P(6, 6)), 'distance au bord depuis le creux : 1 m, côté 3, pied (6 ; 6) (obtenu ' + JSON.stringify(dp) + ')');
  R.ok(!!dpe && Math.abs(dpe.d - 3) < 1e-12 && dpe.seg === 1 && proche(dpe.proj, P(9, 4)), 'distance au bord depuis le dehors : 3 m, côté 1, pied (9 ; 4)');
  R.ok(Math.abs(G.distPolygone(P(-3, -4), U).d - 5) < 1e-12 && G.distPolygone(P(-3, -4), U).seg === 0, 'distance à un sommet : 5 m (premier côté à égalité)');

  /* pied de perpendiculaire, intersection, milieu */
  const pp = G.piedPerp(P(15, 3), P(0, 0), P(10, 0)), po = G.piedPerp(P(6, 2), P(1, 1), P(3, 3));
  R.ok(proche(pp, P(15, 0)) && Math.abs(pp.t - 1.5) < 1e-12 && proche(V.outils.projSeg(P(15, 3), P(0, 0), P(10, 0)), P(10, 0)),
    'pied de perpendiculaire hors du segment : (15 ; 0), t = 1,5 (la projection bornée donne (10 ; 0))');
  R.ok(proche(po, P(4, 4)) && Math.abs(po.t - 1.5) < 1e-12, 'pied de perpendiculaire sur une droite oblique : (4 ; 4)');
  R.ok(G.interDroites(P(0, 0), P(10, 0), P(0, 1), P(10, 1)) === null && G.interDroites(P(0, 0), P(10, 0), P(20, 0), P(30, 0)) === null,
    'droites parallèles ou confondues : null');
  const ix = G.interDroites(P(0, 0), P(10, 0), P(15, 1), P(15, 2)), iy = G.interDroites(P(0, 0), P(4, 4), P(0, 4), P(4, 0));
  R.ok(proche(ix, P(15, 0)) && Math.abs(ix.t - 1.5) < 1e-12 && Math.abs(ix.u + 1) < 1e-12 && proche(iy, P(2, 2)), 'intersection des droites, même hors des segments : (15 ; 0) et (2 ; 2)');
  R.ok(proche(G.milieu(P(0, 0), P(10, 6)), P(5, 3)) && proche(G.milieu(P(-2, 4), P(2, -4)), P(0, 0)), 'milieu de deux points');
  R.ok(proche(G.cw(P(1, 2)), P(2, -1)) && proche(G.ccw(P(1, 2)), P(-2, 1)), 'cw (droite de qui regarde selon v) et ccw (sa gauche)');
  R.ok(proche(G.unite(P(1, 1), P(4, 5)), P(0.6, 0.8)) && G.unite(P(1, 1), P(1, 1)) === null, 'vecteur unitaire de a vers b ; null si a = b');

  /* entrées invalides : null, sans exception */
  const c0 = {mode: 'prol', coin: 'A', d: 2, e: 0.5, cote: 'droite'};
  const invalides = [
    ['côté de longueur nulle', () => G.placer({A: P(1, 1), B: P(1, 1), n: P(0, -1)}, c0)],
    ['côté absent', () => G.placer(null, c0)],
    ['saisie absente', () => G.placer(sud, null)],
    ['d non fini', () => G.placer(sud, Object.assign({}, c0, {d: NaN}))],
    ['e infini', () => G.placer(sud, Object.assign({}, c0, {e: Infinity}))],
    ['d en texte', () => G.placer(sud, Object.assign({}, c0, {d: '2'}))],
    ['d négatif', () => G.placer(sud, Object.assign({}, c0, {d: -1}))],
    ['e négatif', () => G.placer(sud, Object.assign({}, c0, {e: -0.5}))],
    ['mode inconnu', () => G.placer(sud, Object.assign({}, c0, {mode: 'travers'}))],
    ['coin inconnu', () => G.placer(sud, Object.assign({}, c0, {coin: 'C'}))],
    ['côté « devant » en prolongement', () => G.placer(sud, Object.assign({}, c0, {cote: 'devant'}))],
    ['côté « droite » le long', () => G.placer(sud, {mode: 'long', coin: 'A', d: 3, e: 1, cote: 'droite'})],
    ['coordonnée non finie', () => G.placer({A: P(0, NaN), B: P(10, 0)}, c0)],
    ['normale parallèle au côté', () => G.placer({A: P(0, 0), B: P(10, 0), n: P(1, 0)}, c0)],
    ['normale non finie', () => G.placer({A: P(0, 0), B: P(10, 0), n: P(0, Infinity)}, c0)],
    ['mesure d\'un point non fini', () => G.mesurer(sud, P(NaN, 0))],
    ['mesure sans côté', () => G.mesurer(undefined, P(1, 1))],
    ['coin gauche sans normale', () => G.coinGauche({A: P(0, 0), B: P(10, 0)})],
    ['côtés d\'une polyligne absente', () => G.cotesAlignes(null, false)],
    ['côtés avec un sommet non fini', () => G.cotesAlignes([P(0, 0), P(Infinity, 0)], false)],
    ['tolérance négative', () => G.cotesAlignes([P(0, 0), P(1, 0)], false, -1)],
    ['point dans un polygone absent', () => G.dansPolygone(P(1, 1), null)],
    ['point absent', () => G.dansPolygone(null, U)],
    ['distance à un polygone vide', () => G.distPolygone(P(1, 1), [])],
    ['pied sur une droite de longueur nulle', () => G.piedPerp(P(1, 1), P(2, 2), P(2, 2))],
    ['intersection avec un point absent', () => G.interDroites(P(0, 0), null, P(1, 1), P(2, 2))],
    ['milieu avec un point absent', () => G.milieu(P(0, 0), {x: 1})],
    ['unitaire d\'un point absent', () => G.unite(undefined, P(1, 1))],
    ['cw d\'un vecteur absent', () => G.cw(null)],
  ];
  const mal = invalides.filter(([, f]) => sur(f) !== null).map(([n, f]) => n + ' → ' + JSON.stringify(sur(f)));
  R.ok(!mal.length, 'entrées invalides : null sans exception (' + invalides.length + ' cas)' + (mal.length ? ' ; faux : ' + mal.join(' | ') : ''));
  R.ok(JSON.stringify(G.cotesAlignes([P(1, 1)], false)) === '[]' && JSON.stringify(G.cotesAlignes([P(1, 1), P(1, 1)], true)) === '[]', 'polyligne d\'un seul sommet distinct : aucun côté');
  R.ok(G.dansPolygone(P(1, 1), [P(0, 0), P(5, 5)]) === false, 'polygone de deux sommets : rien n\'est dedans');
  R.ok(proche(G.placer(sud, {mode: 'prol', coin: 'A', d: 0, e: 0, cote: 'droite'}), P(0, 0)), 'd et e nuls permis : le point est le coin');
}

/* ---------- Lignes de référence (m99) ---------- */
/* repère de la démonstration (DEMO dans croquis.js) : u le long de la rue, v vers les maisons du nord ; le plan est tourné de 12° */
const DEMO = {x: 1700000, y: 8200000, th: 12 * Math.PI / 180};
const demoAbs = (u, v) => P(DEMO.x + u * Math.cos(DEMO.th) - v * Math.sin(DEMO.th), DEMO.y + u * Math.sin(DEMO.th) + v * Math.cos(DEMO.th));
/* point du plan d'un croquis d'origine o (u = 1) vers le repère de la démonstration */
const versDemo = (p, o) => { const x = p.x + o.x - DEMO.x, y = p.y + o.y - DEMO.y; return P(x * Math.cos(DEMO.th) + y * Math.sin(DEMO.th), -x * Math.sin(DEMO.th) + y * Math.cos(DEMO.th)); };
/* polyligne DXF R12 (comme demoDxf) aux points (u, v) de la démonstration ; ferme : drapeau 70 */
function polyDxf(lay, uv, ferme){
  const L = [], g = (c, v) => L.push(('   ' + c).slice(-3), String(v)), f = x => x.toFixed(3);
  g(0, 'POLYLINE'); g(8, lay); g(66, 1); g(10, '0.0'); g(20, '0.0'); g(30, '0.0'); g(70, ferme ? 1 : 0);
  uv.forEach(([u, v]) => { const p = demoAbs(u, v); g(0, 'VERTEX'); g(8, lay); g(10, f(p.x)); g(20, f(p.y)); g(30, '0.0'); });
  g(0, 'SEQEND'); g(8, lay);
  return L.join('\r\n') + '\r\n';
}
/* trait « Complément du fond » d'un croquis ; un sommet [x, y, id] est posé sur l'objet id */
const trait = (id, t, pts) => ({id, k: 'ln', t, v: pts.map(q => ({x: q[0], y: q[1], a: q[2] || null})), p: t === 'lim' ? {st: 'existant'} : {res: 'EU', st: 'existant'}, lab: null});

function lignes(){
  ctx.TextDecoder = TextDecoder; /* lecture du DXF dans le bac à sable */
  /* fond de démonstration, complété de calques fictifs du cadastre que la démonstration n'a pas (avant la fin de la section ENTITIES) */
  const fin = '  0\r\nENDSEC\r\n  0\r\nEOF\r\n', dxf0 = V.demoDxf();
  const ajout = polyDxf('1SECTION', [[-25, -50], [150, -50], [150, 50], [-25, 50]], true) + polyDxf('1SUBDFISC', [[64, 0], [76, 0], [76, 17], [64, 17]], true)
    + polyDxf('1SUBDSECT', [[0, -45], [120, -45], [120, 40], [0, 40]], true) + polyDxf('3PARCELLETEX', [[66, 20], [68, 22]], false)
    + polyDxf('1PARCELLENFP', [[40, 34], [52, 34], [52, 40]], false) + polyDxf('1PARCELLENFP', [[80, 40], [90, 40], [90, 48], [80, 48], [80, 40]], false);
  R.ok(dxf0.endsWith(fin), 'DXF de démonstration : il finit par la section ENTITIES (polylignes fictives ajoutées avant sa fin)');
  const fond = V.lireFondDxf(Buffer.from(dxf0.slice(0, -fin.length) + ajout + fin, 'utf8'), 'Plan fictif');
  const doc = copie(V.demoCroquis(fond)), o = fond.origine, cal = r => fond.calques[r.src.L] ? fond.calques[r.src.L].nom : '?';
  const lr = G.lignesRef(doc, fond), parNat = n => (lr || []).filter(r => r.nat === n);
  if (!R.ok(Array.isArray(lr), 'lignes de référence du fond de démonstration et du croquis de démonstration : une liste (obtenu ' + typeof lr + ')')) return;
  const bati = parNat('bati'), lim = parNat('limite'), compl = parNat('complement');
  const noms = a => Array.from(new Set(a.map(cal))).sort().join(', ');
  R.ok(bati.length === 23 && noms(bati) === '3BATIDUR, 3BATILEGER', 'bâti : 23 polylignes, calques 3BATIDUR et 3BATILEGER (obtenu ' + bati.length + ' : ' + noms(bati) + ')');
  R.ok(lim.length === 20 && noms(lim) === '1PARCELLE, 1PARCELLENFP', 'limites : les 18 parcelles et les 2 polylignes de 1PARCELLENFP (obtenu ' + lim.length + ' : ' + noms(lim) + ')');
  R.ok(compl.length === 0 && lr.length === bati.length + lim.length, 'croquis de démonstration sans trait de complément : aucune ligne de complément, aucune autre nature');
  const ecartes = ['1SECTION', '1SUBDFISC', '1SUBDSECT', '1ZONCOMM', '3PARCELLETEX', '3MURMI'];
  R.ok(ecartes.every(n => fond.calques.some(c => c.nom === n && c.nL > 0)) && !lr.some(r => ecartes.indexOf(cal(r)) >= 0),
    'calques écartés, bien présents dans le fond avec des polylignes : ' + ecartes.join(', '));
  /* chaque ligne du fond : sommets du fond (plus le décalage, nul ici), calque et rang de la polyligne */
  const malFond = lr.filter(r => { const l = fond.L[r.src.i]; return !l || l.c !== r.src.L || r.P.length !== l.n
    || r.P.some((q, k) => q.x !== fond.xy[2 * (l.d + k)] || q.y !== fond.xy[2 * (l.d + k) + 1]) || r.ferme !== (l.f === 1 || r.src.L === fond.calques.findIndex(c => c.nom === '1PARCELLENFP') && r.P.length === 5); });
  R.ok(!malFond.length, 'lignes du fond : sommets du fond dans l\'ordre, src = {L : calque, i : rang dans fond.L}, fermée si le DXF le dit ou si le dernier point répète le premier'
    + (malFond.length ? ' ; faux : ' + malFond.length + ', ex. ' + JSON.stringify(malFond[0]).slice(0, 200) : ''));
  /* bâti du croquis de démonstration (u 65,5 à 74,5, v 4 à 14), parcouru dans le sens trigonométrique ; bâti du sud parcouru dans l'autre sens */
  const centre = r => versDemo(P(r.P.slice(0, -1).reduce((s, q) => s + q.x, 0) / (r.P.length - 1), r.P.slice(0, -1).reduce((s, q) => s + q.y, 0) / (r.P.length - 1)), o);
  const pres = (r, u, v) => { const c = centre(r); return Math.abs(c.x - u) < 0.01 && Math.abs(c.y - v) < 0.01; };
  const b5 = bati.find(r => pres(r, 70, 9)), bs = bati.find(r => pres(r, 7, -19.5)), p5 = lim.find(r => pres(r, 70, 17));
  const rue = P(Math.sin(DEMO.th), -Math.cos(DEMO.th)), nord = P(-rue.x, -rue.y), est = P(Math.cos(DEMO.th), Math.sin(DEMO.th));
  /* le DXF arrondit les sommets au millimètre : directions à 1e-3 près, aires à 0,1 m² près */
  const vers = (n, d) => !!n && Math.abs(n.x - d.x) < 1e-3 && Math.abs(n.y - d.y) < 1e-3;
  R.ok(!!b5 && b5.ferme && Math.abs(b5.aire - 90) < 0.1 && vers(G.normaleExt(b5, 0), rue) && vers(G.normaleExt(b5, 1), est) && vers(G.normaleExt(b5, 2), nord),
    'bâti de démonstration (9 × 10 m, sens trigonométrique) : aire +90, normales extérieures vers la rue, l\'est et le nord'
    + (b5 ? ' (aire ' + b5.aire.toFixed(3) + ')' : ' (introuvable)'));
  R.ok(!!bs && bs.ferme && Math.abs(bs.aire + 121) < 0.1 && vers(G.normaleExt(bs, 0), nord) && vers(G.normaleExt(bs, 1), est),
    'bâti au sud de la rue (11 × 11 m, sens des aiguilles) : aire -121, façade sur rue vers le nord, côté suivant vers l\'est'
    + (bs ? ' (aire ' + bs.aire.toFixed(3) + ')' : ' (introuvable)'));
  R.ok(!!p5 && p5.ferme && Math.abs(p5.aire - 408) < 0.1 && vers(G.normaleExt(p5, 0), rue), 'parcelle de la démonstration (12 × 34 m) : aire +408, limite sur rue, dehors vers la rue');
  const nfp = lim.filter(r => cal(r) === '1PARCELLENFP'), nfpO = nfp.find(r => r.P.length === 3), nfpF = nfp.find(r => r.P.length === 5);
  R.ok(!!nfpO && !nfpO.ferme && nfpO.aire === 0 && G.normaleExt(nfpO, 0) === null && !!nfpF && nfpF.ferme && Math.abs(nfpF.aire - 80) < 0.1 && vers(G.normaleExt(nfpF, 3), P(-est.x, -est.y)),
    'polyligne ouverte : aire 0, pas de normale ; polyligne close par son dernier point (sans drapeau) : fermée, aire +80, normale extérieure');

  /* mêmes côtés que l'aide au dessin de df95377 (aretesFond : bâti et bâti léger des calques visibles, sommets du fond plus le décalage) */
  const off = {x: 3.25, y: -1.5}, ancien = [], neuf = [];
  fond.L.forEach(l => { const cq = fond.calques[l.c]; if ((cq.style !== 'bati' && cq.style !== 'batileger') || !cq.vis) return;
    for (let k = 1; k < l.n; k++){ const i0 = 2 * (l.d + k - 1), i1 = 2 * (l.d + k); ancien.push([fond.xy[i0] + off.x, fond.xy[i0 + 1] + off.y, fond.xy[i1] + off.x, fond.xy[i1 + 1] + off.y]); } });
  (G.lignesRef(doc, fond, off, ['bati']) || []).forEach(r => { for (let k = 1; k < r.P.length; k++) neuf.push([r.P[k - 1].x, r.P[k - 1].y, r.P[k].x, r.P[k].y]); });
  R.ok(ancien.length === 92 && JSON.stringify(neuf) === JSON.stringify(ancien), 'bâti : les mêmes ' + ancien.length + ' côtés, dans le même ordre et aux mêmes valeurs, que l\'aide au dessin de df95377 (obtenu ' + neuf.length + ')');
  /* décalage : celui du croquis par défaut (decalageFond), sinon celui donné */
  const doc2 = Object.assign({}, doc, {origine: {x: o.x + 10, y: o.y - 5}}), l2 = G.lignesRef(doc2, fond, null, ['bati']) || [], l3 = G.lignesRef(doc, fond, {x: -10, y: 5}, ['bati']) || [];
  R.ok(l2.length === 23 && JSON.stringify(l2) === JSON.stringify(l3) && proche(l2[0].P[0], P(bati[0].P[0].x - 10, bati[0].P[0].y + 5), 1e-9),
    'croquis d\'une autre origine : sommets décalés de (-10 ; 5), comme avec le décalage donné');
  /* calques masqués : écartés ; fond masqué (null) : les traits du croquis seulement */
  const iLeg = fond.calques.findIndex(c => c.nom === '3BATILEGER'), iPar = fond.calques.findIndex(c => c.nom === '1PARCELLE');
  fond.calques[iLeg].vis = false; fond.calques[iPar].vis = false;
  const lm = G.lignesRef(doc, fond) || [];
  fond.calques[iLeg].vis = true; fond.calques[iPar].vis = true;
  R.ok(lm.filter(r => r.nat === 'bati').length === 18 && lm.filter(r => r.nat === 'limite').length === 2, 'calques 3BATILEGER et 1PARCELLE masqués : 18 bâtis et les 2 lignes de 1PARCELLENFP');
  R.ok(JSON.stringify(G.lignesRef(doc, null)) === '[]', 'fond masqué (null) et croquis sans complément : aucune ligne');
  const nb = nats => { const l = G.lignesRef(doc, fond, null, nats); return l ? l.length + ':' + Array.from(new Set(l.map(r => r.nat))).join('+') : String(l); };
  R.ok(nb(['bati']) === '23:bati' && nb(['limite']) === '20:limite' && nb([]) === '0:', 'natures demandées : bâti seul, limites seules, aucune (obtenu ' + [nb(['bati']), nb(['limite']), nb([])].join(' ; ') + ')');

  /* trait de complément ajouté au croquis de démonstration (clôture au fond du jardin) ; tronçons, collecteurs : aucune ligne. 15 tracés
     depuis m192 (le tuyau de l'évier coupé en deux parties, et un tuyau projeté de son point de coupe) */
  const q = (u, v) => { const a = demoAbs(u, v); return [a.x - doc.origine.x, a.y - doc.origine.y]; };
  const docC = copie(doc), tr0 = docC.el.filter(e => e.k === 'ln').length;
  docC.el.push(trait('clo', 'lim', [q(64, 30), q(70, 31), q(76, 30)]));
  const lc = (G.lignesRef(docC, fond) || []).filter(r => r.nat === 'complement');
  R.ok(tr0 === 15 && lc.length === 1 && lc[0].src.id === 'clo' && Object.keys(lc[0].src).join() === 'id' && !lc[0].ferme && lc[0].aire === 0 && G.normaleExt(lc[0], 0) === null
    && lc[0].P.length === 3 && proche(lc[0].P[1], P(q(70, 31)[0], q(70, 31)[1]), 1e-9),
    'croquis de démonstration (' + tr0 + ' tronçons et collecteurs) et un trait de complément : une seule ligne de complément, src = {id}, ouverte, sommets du trait');
  /* carré de complément parcouru dans les deux sens (dernier point répété) ; un sommet posé sur un objet prend la place de l'objet */
  const docQ = {el: [{id: 'o1', k: 'pt', t: 'regard', x: 4, y: 4, p: {}, lab: null},
    trait('ccw', 'lim', [[0, 0], [4, 0], [4, 4, 'o1'], [0, 4], [0, 0]]), trait('cw', 'lim', [[0, 0], [0, 4], [9, 9, 'o1'], [4, 0], [0, 0]]),
    trait('ouv', 'lim', [[0, 0], [4, 0], [4, 4], [0, 4]]), trait('t1', 'tr', [[0, 0], [4, 0], [4, 4], [0, 0]]), trait('c1', 'col', [[-5, -1], [9, -1]]),
    trait('e1', 'esc', [[1, 1], [3, 1]])]};
  const lq = G.lignesRef(docQ, null) || [], cq = id => lq.find(r => r.src.id === id);
  const norm = (r, i) => { const n = G.normaleExt(r, i); return n ? Math.round(n.x) + ',' + Math.round(n.y) : String(n); };
  const tous = r => r ? [0, 1, 2, 3, 4].map(i => norm(r, i)).join(' ') : '';
  R.ok(lq.length === 3 && lq.every(r => r.nat === 'complement'), 'tronçon fermé, collecteur et escalier : aucune ligne ; les trois traits de complément seulement (obtenu ' + lq.map(r => r.src.id).join(', ') + ')');
  R.ok(!!cq('ccw') && cq('ccw').ferme && cq('ccw').aire === 16 && tous(cq('ccw')) === '0,-1 1,0 0,1 -1,0 null',
    'carré dans le sens trigonométrique : fermé, aire +16, normales extérieures sud, est, nord, ouest (obtenu ' + tous(cq('ccw')) + ')');
  R.ok(!!cq('cw') && cq('cw').ferme && cq('cw').aire === -16 && tous(cq('cw')) === '-1,0 0,1 1,0 0,-1 null' && proche(cq('cw').P[2], P(4, 4)),
    'carré dans l\'autre sens : aire -16, normales ouest, nord, est, sud ; sommet posé sur l\'objet en (4 ; 4) (obtenu ' + tous(cq('cw')) + ')');
  R.ok(!!cq('ouv') && !cq('ouv').ferme && cq('ouv').aire === 0 && tous(cq('ouv')) === 'null null null null null', 'carré ouvert (sans retour au départ) : aire 0, aucune normale');
  const sansErr = f => { try { return f(); } catch (e){ return 'exception : ' + e.message; } };
  const inv = [['fond sans polylignes', () => G.lignesRef(doc, {})], ['décalage non fini', () => G.lignesRef(doc, fond, {x: NaN, y: 0})],
    ['natures en texte', () => G.lignesRef(doc, fond, null, 'bati')], ['croquis sans éléments', () => G.lignesRef({}, null)],
    ['normale d\'une ligne absente', () => G.normaleExt(null, 0)], ['normale d\'un segment hors de la ligne', () => G.normaleExt(cq('ccw'), 5)],
    ['normale d\'un indice négatif', () => G.normaleExt(cq('ccw'), -1)], ['normale d\'un indice non entier', () => G.normaleExt(cq('ccw'), 0.5)]];
  const malI = inv.filter(([, f]) => sansErr(f) !== null).map(([n, f]) => n + ' → ' + JSON.stringify(sansErr(f)));
  R.ok(!malI.length, 'entrées invalides : null sans exception (' + inv.length + ' cas)' + (malI.length ? ' ; faux : ' + malI.join(' | ') : ''));
  R.ok(JSON.stringify(G.lignesRef(null, null)) === '[]', 'ni croquis ni fond : aucune ligne');
  /* éléments qui ne sont pas des objets : sautés, sans exception (polylignes du fond, éléments du croquis, trait dont un sommet est null) */
  const fondN = Object.assign({}, fond, {L: fond.L.concat([null, 7, 'x'])});
  const docN = {el: [null, 5].concat(copie(docQ.el), [trait('nul', 'lim', [[0, 0], [2, 0], [2, 2]])])};
  docN.el[docN.el.length - 1].v[1] = null;
  const lF = sansErr(() => G.lignesRef(null, fondN)), lN = sansErr(() => G.lignesRef(docN, null));
  R.ok(JSON.stringify(lF) === JSON.stringify(G.lignesRef(null, fond)), 'polylignes du fond qui ne sont pas des objets (null, nombre, texte) : sautées, sans exception, les autres lignes inchangées'
    + (Array.isArray(lF) ? '' : ' (obtenu ' + JSON.stringify(lF).slice(0, 80) + ')'));
  R.ok(JSON.stringify(lN) === JSON.stringify(lq), 'éléments du croquis qui ne sont pas des objets (null, nombre), trait dont un sommet est null : sautés, sans exception, les autres lignes inchangées'
    + (Array.isArray(lN) ? ' (traits gardés : ' + lN.map(r => r.src.id).join(', ') + ')' : ' (obtenu ' + JSON.stringify(lN).slice(0, 80) + ')'));

  /* polyligne fermée sans intérieur (GEO_MINCE : largeur moyenne de 1 cm au plus) : aire 0, aucune normale ; une polyligne mince
     de 2 cm garde son aire et ses normales */
  const brute = Q => { let s = 0; for (let k = 1; k < Q.length - 1; k++) s += (Q[k].x - Q[0].x) * (Q[k + 1].y - Q[0].y) - (Q[k + 1].x - Q[0].x) * (Q[k].y - Q[0].y); return s / 2; };
  const mm = x => Math.round(x * 1000) / 1000, sur12 = s => [mm(s * Math.cos(DEMO.th)), mm(s * Math.sin(DEMO.th))];
  const docM = {el: [trait('aligne', 'lim', [sur12(0), sur12(7.3), sur12(18.1), sur12(0)]),
    trait('ruban', 'lim', [[0, 0], [10, 0], [10, 0.005], [0, 0.005], [0, 0]]), trait('mince', 'lim', [[0, 0], [10, 0], [10, 0.02], [0, 0.02], [0, 0]])]};
  const lM = G.lignesRef(docM, null) || [], m = id => lM.find(r => r.src.id === id) || {P: []};
  const sansN = r => r.P.every((q, k) => G.normaleExt(r, k) === null);
  R.ok(m('aligne').ferme && m('aligne').aire === 0 && brute(m('aligne').P) !== 0 && sansN(m('aligne')),
    'trait de complément fermé aux sommets alignés (direction 12°, arrondis au millimètre) : fermé, aire 0 (bruit de calcul '
    + brute(m('aligne').P).toExponential(1) + ' m²), aucune normale');
  R.ok(m('ruban').ferme && m('ruban').aire === 0 && sansN(m('ruban')), 'ruban fermé de 10 m sur 5 mm : sans intérieur, aire 0, aucune normale');
  R.ok(m('mince').ferme && Math.abs(m('mince').aire - 0.2) < 1e-12 && norm(m('mince'), 0) === '0,-1' && norm(m('mince'), 1) === '1,0',
    'ruban fermé de 10 m sur 2 cm : aire +0,2 m², normales extérieures sud et est (obtenu ' + m('mince').aire + ')');
  /* même cas sur le fond : polyligne fermée par le drapeau du DXF, sommets alignés dans le repère tourné de la démonstration, arrondis au
     millimètre par le DXF, gardés en simple précision par le fond */
  const fond2 = V.lireFondDxf(Buffer.from(dxf0.slice(0, -fin.length) + polyDxf('1PARCELLE', [[30, 34], [36.4, 34], [47.9, 34]], true) + fin, 'utf8'), 'Plan fictif');
  const la = (G.lignesRef(null, fond2, null, ['limite']) || []).find(r => r.src.i === fond2.L.length - 1) || {P: []};
  R.ok(la.P.length === 4 && la.ferme && la.aire === 0 && brute(la.P) !== 0 && sansN(la),
    'polyligne du fond fermée par le drapeau, aux sommets alignés : fermée, aire 0 (bruit de calcul ' + brute(la.P).toExponential(1) + ' m²), aucune normale');
}
/* Nouveaux accrochages (m112 ; échoue sur e9e8b5d) : clés décochées d'origine, libellés, puces de la palette ; milieu d'un côté et pied de
   la perpendiculaire (VCroquis.geo.milieuSegs et piedSegs) sur des côtés [x0, y0, x1, y1] en mètres : seuil, côté de 20 cm au plus écarté,
   le plus proche puis le premier à égalité, pied hors du côté, point précédent sur la droite du côté ou tout près, entrées invalides */
function accrochages(){
  const D = V.AIDES_DEFAUT || {}, L = V.AIDES_LIB || [], A = V.ACCROCHES || [];
  [['accMilieu', 'Milieu d\'un côté'], ['accPerp', 'Perpendiculaire'], ['accParcelle', 'Limites de parcelle']].forEach(([k, lib]) => {
    const l = L.find(x => x[0] === k);
    R.ok(D[k] === false && !!l && l[1] === lib && typeof l[2] === 'string' && l[2].length > 10 && A.indexOf(k) >= 0, 'clé ' + k + ' : ' + D[k]
      + ' dans AIDES_DEFAUT (attendu false), libellé ' + JSON.stringify(l ? l[1] : null) + ' et explication dans AIDES_LIB, puce de la palette : ' + (A.indexOf(k) >= 0 ? 'oui' : 'non'));
  });
  R.ok(['bati', 'parallele', 'angles'].every((k, i) => A[i] === k), 'palette : les puces de m111 restent en tête (' + A.join(', ') + ')');
  if (!G || typeof G.milieuSegs !== 'function' || typeof G.piedSegs !== 'function'){ R.ok(false, 'VCroquis.geo.milieuSegs ou piedSegs absente'); return; }
  const sud = [0, 0, 10, 0], est = [10, 0, 10, 6], nord = [0, 0.4, 10, 0.4], q = (f, att, n) => { const r = sur(f); R.ok(att ? proche(r, att) : r === null, n + ' → ' + (att ? ecrit(att) : 'aucun') + ' (obtenu ' + (r && r.x != null ? ecrit(r) : String(r)) + ')'); return r; };
  /* milieu */
  const m1 = q(() => G.milieuSegs(P(5.1, 0.2), [est, sud], 0.35), P(5, 0), 'milieu : point à 0,22 m du milieu de la façade sud, seuil 0,35 m');
  R.ok(!!m1 && m1.s === sud && Math.abs(m1.d - Math.hypot(0.1, 0.2)) < 1e-12, 'milieu : côté rendu (la façade sud) et distance (' + (m1 ? m1.d : '?') + ')');
  q(() => G.milieuSegs(P(5, 0.5), [sud, est], 0.35), null, 'milieu : point à 0,5 m, au-delà du seuil');
  q(() => G.milieuSegs(P(20.05, 0.05), [[20, 0, 20.2, 0]], 0.35), null, 'milieu : côté de 20 cm écarté');
  q(() => G.milieuSegs(P(20.15, 0.05), [[20, 0, 20.3, 0]], 0.35), P(20.15, 0), 'milieu : côté de 30 cm gardé');
  const m2 = sur(() => G.milieuSegs(P(5, 0.2), [sud, nord], 0.35)), m3 = sur(() => G.milieuSegs(P(5, 0.2), [nord, sud], 0.35));
  R.ok(!!m2 && m2.s === sud && !!m3 && m3.s === nord, 'milieu : deux milieux à égalité : le premier côté de la liste (' + ecrit(m2) + ', puis ' + ecrit(m3) + ')');
  q(() => G.milieuSegs(P(5, 0.15), [nord, sud], 0.35), P(5, 0), 'milieu : le plus proche des deux');
  /* perpendiculaire */
  const f1 = q(() => G.piedSegs(P(5, 0.2), P(5, 3), [est, sud], 0.25), P(5, 0), 'pied : depuis (5 ; 3), point à 0,2 m du pied sur la façade sud, seuil 0,25 m');
  R.ok(!!f1 && f1.s === sud, 'pied : côté rendu (la façade sud)');
  q(() => G.piedSegs(P(4.9, 0.15), P(5, 3), [sud], 0.25), P(5, 0), 'pied : point en biais, à 0,18 m du pied');
  q(() => G.piedSegs(P(5, 0.3), P(5, 3), [sud], 0.25), null, 'pied : point à 0,3 m, au-delà du seuil');
  q(() => G.piedSegs(P(12, 0.1), P(12, 3), [sud], 0.25), null, 'pied hors du côté (sur son prolongement)');
  q(() => G.piedSegs(P(10, 0.1), P(10, 3), [sud], 0.25), P(10, 0), 'pied au bout du côté (compris)');
  q(() => G.piedSegs(P(3.1, 0.1), P(3, 0), [sud], 0.25), null, 'pied : point précédent sur la droite du côté');
  q(() => G.piedSegs(P(5, 0.05), P(5, 0.15), [sud], 0.25), null, 'pied : point précédent à 15 cm du côté');
  q(() => G.piedSegs(P(5, 0.1), null, [sud], 0.25), null, 'pied : sans point précédent');
  /* le pied tombe dans le côté de 20 cm (en son milieu), à 0,1 m du point : seule la longueur l'écarte ; le côté de longueur nulle n'a pas
     de pied ; témoin : même cas, côté de 30 cm gardé */
  q(() => G.piedSegs(P(0.1, 0.1), P(0.1, 3), [[0, 0, 0.2, 0], [3, 0, 3, 0]], 0.25), null, 'pied : côtés de 20 cm au plus écartés (pied dans le côté de 20 cm, à 0,1 m du point)');
  q(() => G.piedSegs(P(0.1, 0.1), P(0.1, 3), [[0, 0, 0.3, 0]], 0.25), P(0.1, 0), 'pied : même cas, côté de 30 cm gardé');
  /* entrées invalides : null, sans exception */
  const bad = [() => G.milieuSegs(null, [sud], 1), () => G.milieuSegs(P(1, 1), null, 1), () => G.milieuSegs(P(1, 1), [sud], NaN), () => G.milieuSegs(P(NaN, 1), [sud], 1),
    () => G.milieuSegs(P(5, 0), [null, [1, 2], 'x', [0, 0, NaN, 0], {x: 1}], 1), () => G.piedSegs(P(5, 0), P(5, 3), [null, [0, 0, Infinity, 0]], 1), () => G.piedSegs(P(5, 0), {x: '5', y: 3}, [sud], 1),
    () => G.piedSegs(undefined, P(5, 3), [sud], 1), () => G.piedSegs(P(5, 0), P(5, 3), 'côtés', 1)];
  const res = bad.map(f => sur(f));
  R.ok(res.every(r => r === null), 'entrées invalides : null sans exception (' + res.map(r => r === null ? 'null' : String(r && r.x != null ? ecrit(r) : r)).join(', ') + ')');
}
/* Nouveaux accrochages, second lot (m113 ; échoue sur 4691c1a) : clés accProl et accInter à false dans AIDES_DEFAUT, libellés, huit puces
   (les deux nouvelles à la fin) ; prolongement d'un côté et intersection (VCroquis.geo.prolSegs et interSegs) sur des côtés [x0, y0, x1, y1]
   en mètres. Chaque borne a son témoin, qui ne diffère que par elle : 29,9 m contre 30,1 m (intersection, ou longueur donnée), 4,9° contre
   5,1°, seuil ± 1 cm, côté de 20 cm contre 30 cm, coin existant contre bouts écartés, 63 copies contre 64. Sans longueur donnée, le
   prolongement d'un côté n'a plus de limite (m138) */
function accrochages113(){
  const D = V.AIDES_DEFAUT || {}, L = V.AIDES_LIB || [], A = V.ACCROCHES || [];
  /* [clé, libellé, libellé court de la puce (4e élément, facultatif)] */
  [['accProl', 'Prolongement d\'un côté', 'Prolongement'], ['accInter', 'Intersection', undefined]].forEach(([k, lib, court]) => {
    const l = L.find(x => x[0] === k);
    R.ok(D[k] === false && !!l && l[1] === lib && typeof l[2] === 'string' && l[2].length > 10 && l[3] === court, 'clé ' + k + ' : ' + D[k]
      + ' dans AIDES_DEFAUT (attendu false), libellé ' + JSON.stringify(l ? l[1] : null) + ' et explication dans AIDES_LIB, puce ' + JSON.stringify(l ? l[3] || l[1] : null));
  });
  /* m138 (échoue sur a3f86c6 : « jusqu'à 30 m ») : explication des Réglages, mot pour mot ; libellés gardés (contrôle ci-dessus) */
  const lp = L.find(x => x[0] === 'accProl');
  R.ok(!!lp && lp[2] === 'le point se cale sur le prolongement d\'un côté, au-delà de l\'un de ses bouts, sans limite de longueur',
    'Réglages : explication de « Prolongement d\'un côté » sans limite de longueur (m138) : ' + JSON.stringify(lp ? lp[2] : null));
  /* m138 (échoue sur a3f86c6 et sur la première version de m138) : explication de l'Intersection, mot pour mot ; sa borne de 30 m reste
     dite, à côté du prolongement sans limite */
  const li = L.find(x => x[0] === 'accInter');
  R.ok(!!li && li[2] === 'le point se cale où deux côtés, ou leurs prolongements, se croisent, à 30 m au plus de leurs bouts',
    'Réglages : explication de « Intersection » avec sa borne de 30 m (m138) : ' + JSON.stringify(li ? li[2] : null));
  const ORDRE = ['bati', 'parallele', 'angles', 'accMilieu', 'accPerp', 'accParcelle', 'accProl', 'accInter'];
  R.ok(JSON.stringify(A) === JSON.stringify(ORDRE), 'palette : huit puces, les deux nouvelles à la fin (' + A.join(', ') + ')');
  if (!G || typeof G.prolSegs !== 'function' || typeof G.interSegs !== 'function'){ R.ok(false, 'VCroquis.geo.prolSegs ou interSegs absente (prolongement d\'un côté, intersection)'); return; }
  const sud = [0, 0, 10, 0], ex = r => r == null ? '?' : fr(r);
  const dit = r => r && r.x != null ? ecrit(r) + (r.s2 !== undefined ? ', bouts ' + ecrit(r.bout) + ' et ' + ecrit(r.bout2) + ', prolongements ' + ex(r.ext) + ' et ' + ex(r.ext2) + ' m'
    : ', bout ' + ecrit(r.bout) + ', prolongement ' + ex(r.ext) + ' m') : String(r);
  const q = (f, att, n) => { const r = sur(f); R.ok(att ? proche(r, att) : r === null, n + ' → ' + (att ? ecrit(att) : 'aucun') + ' (obtenu ' + (r && r.x != null ? ecrit(r) : String(r)) + ')'); return r; };
  const vaut = (a, b) => typeof a === 'number' && Math.abs(a - b) < 1e-12;
  /* prolongement : au-delà des bouts seulement, sans limite de longueur (m138), à 0,25 m au plus de la droite (seuil donné) */
  const p1 = q(() => G.prolSegs(P(13, 0.2), [sud], 0.25), P(13, 0), 'prolongement au-delà de B : point à 0,2 m de la droite, 3 m après le bout, seuil 0,25 m');
  R.ok(!!p1 && p1.s === sud && proche(p1.bout, P(10, 0)) && vaut(p1.ext, 3) && vaut(p1.d, 0.2), 'prolongement : côté, bout (10 ; 0), longueur 3 m et distance 0,2 m rendus (' + dit(p1) + ')');
  const p2 = q(() => G.prolSegs(P(-3, -0.2), [sud], 0.25), P(-3, 0), 'prolongement au-delà de A');
  R.ok(!!p2 && proche(p2.bout, P(0, 0)) && vaut(p2.ext, 3), 'prolongement au-delà de A : bout (0 ; 0), 3 m (' + dit(p2) + ')');
  q(() => G.prolSegs(P(5, 0.2), [sud], 0.25), null, 'prolongement : point entre les bouts, à 0,2 m du côté (c\'est le côté)');
  q(() => G.prolSegs(P(10.15, 0.1), [sud], 0.25), null, 'prolongement : point 0,15 m après le bout, à 0,18 m de lui (c\'est encore le côté)');
  q(() => G.prolSegs(P(39.9, 0.1), [sud], 0.25), P(39.9, 0), 'prolongement : 29,9 m après le bout');
  q(() => G.prolSegs(P(40.1, 0.1), [sud], 0.25), P(40.1, 0), 'prolongement : 30,1 m après le bout : sur la droite (m138, sans limite ; avant : rien, 30 m au plus)');
  /* m138 (échoue sur a3f86c6 : 30 m au plus) : sans longueur donnée, aucune limite de longueur. Point à 5 cm de la droite, 40 m après le
     bout : sur la droite, prolongement de 40 m ; de même 10 km après. Témoins : une longueur donnée reste une borne (30 m : rien ; 40,1 m :
     sur la droite) ; Infinity donnée vaut l'absence de longueur ; l'intersection garde 30 m (rencontre 40 m après le bout : rien ; avec une
     longueur donnée de 40,1 m : à la rencontre) */
  const p40 = q(() => G.prolSegs(P(50, 0.05), [sud], 0.25), P(50, 0), 'prolongement sans longueur donnée : 40 m après le bout, à 5 cm de la droite (m138)');
  R.ok(!!p40 && p40.s === sud && proche(p40.bout, P(10, 0)) && Math.abs(p40.ext - 40) < 1e-9 && Math.abs(p40.d - 0.05) < 1e-9, 'prolongement de 40 m : côté, bout (10 ; 0), '
    + 'longueur 40 m et distance 0,05 m rendus (' + dit(p40) + ')');
  const pkm = q(() => G.prolSegs(P(10010, 0.05), [sud], 0.25), P(10010, 0), 'prolongement sans longueur donnée : 10 km après le bout (m138)');
  R.ok(!!pkm && Math.abs(pkm.ext - 10000) < 1e-6, 'prolongement de 10 km : longueur rendue (' + dit(pkm) + ')');
  q(() => G.prolSegs(P(50, 0.05), [sud], 0.25, 30), null, 'prolongement : longueur maximale donnée de 30 m, point 40 m après le bout (témoin : rien)');
  q(() => G.prolSegs(P(50, 0.05), [sud], 0.25, 40.1), P(50, 0), 'prolongement : longueur maximale donnée de 40,1 m, point 40 m après le bout (témoin)');
  q(() => G.prolSegs(P(50, 0.05), [sud], 0.25, Infinity), P(50, 0), 'prolongement : longueur Infinity donnée, comme sans longueur (témoin)');
  q(() => G.interSegs(P(50, 0.01), [sud, [50, 2, 50, 10]], 0.35), null, 'intersection : rencontre 40 m après le bout du premier côté : rien (témoin, 30 m gardés)');
  q(() => G.interSegs(P(50, 0.01), [sud, [50, 2, 50, 10]], 0.35, 40.1), P(50, 0), 'intersection : la même, longueur maximale donnée de 40,1 m (témoin)');
  q(() => G.prolSegs(P(13, 0.24), [sud], 0.25), P(13, 0), 'prolongement : point à 0,24 m de la droite, seuil 0,25 m');
  q(() => G.prolSegs(P(13, 0.26), [sud], 0.25), null, 'prolongement : point à 0,26 m de la droite, au-delà du seuil');
  q(() => G.prolSegs(P(13, 0.1), [sud], 0.25, 2), null, 'prolongement : longueur maximale donnée de 2 m, point 3 m après le bout');
  q(() => G.prolSegs(P(13, 0.1), [sud], 0.25, 5), P(13, 0), 'prolongement : longueur maximale donnée de 5 m, point 3 m après le bout');
  /* côtés alignés : entre les bouts de l'un, c'est ce côté, même sur le prolongement d'un autre ; un même point par plusieurs prolongements :
     le plus court (1 mm près), puis le premier */
  const al = [20, 0, 30, 0], loin = [-20, 0, -10, 0];
  q(() => G.prolSegs(P(25, 0.1), [sud, al], 0.25), null, 'prolongement : point entre les bouts d\'un côté aligné (15 m après le bout du premier) : c\'est ce côté');
  /* un côté qui croise la droite, à 0,15 m du point, n'empêche pas le prolongement : sur la droite, dans les deux ordres de la liste ;
     témoin, sans lui : le même point. Un côté proche aligné (à 5° près) l'empêche : c'est ce côté. Côté passant par (13,2 ; 0) : à 5,1°, sur
     la droite ; à 4,9°, rien ; de même parcouru en sens contraire */
  const tr = [13.15, -3, 13.15, 3];
  const ob = a => { const r = a * Math.PI / 180; return [13.2 - 3 * Math.cos(r), -3 * Math.sin(r), 13.2 + 3 * Math.cos(r), 3 * Math.sin(r)]; };
  q(() => G.prolSegs(P(13, 0.1), [sud], 0.25), P(13, 0), 'prolongement : témoin, côté seul');
  q(() => G.prolSegs(P(13, 0.1), [sud, tr], 0.25), P(13, 0), 'prolongement : un côté croise la droite 0,15 m plus loin, à 0,15 m du point : sur la droite');
  q(() => G.prolSegs(P(13, 0.1), [tr, sud], 0.25), P(13, 0), 'prolongement : de même, le côté qui croise en tête de liste');
  q(() => G.prolSegs(P(13, 0.1), [sud, ob(5.1)], 0.25), P(13, 0), 'prolongement : un côté à 5,1° de la droite passe à 0,12 m du point : sur la droite');
  q(() => G.prolSegs(P(13, 0.1), [sud, ob(4.9)], 0.25), null, 'prolongement : un côté à 4,9° de la droite (aligné) passe à 0,12 m du point : c\'est ce côté');
  q(() => G.prolSegs(P(13, 0.1), [sud, ob(174.9)], 0.25), P(13, 0), 'prolongement : côté à 5,1°, parcouru en sens contraire : sur la droite');
  q(() => G.prolSegs(P(13, 0.1), [sud, ob(175.1)], 0.25), null, 'prolongement : côté à 4,9°, parcouru en sens contraire : c\'est ce côté');
  const p3 = sur(() => G.prolSegs(P(13, 0.1), [loin, al, sud], 0.25));
  R.ok(!!p3 && p3.s === sud && proche(p3, P(13, 0)) && vaut(p3.ext, 3), 'prolongement : trois côtés alignés, même point (prolongements de 23, 7 et 3 m) : le plus court, '
    + 'celui du dernier côté de la liste (' + dit(p3) + ')');
  const p4 = sur(() => G.prolSegs(P(15, 0.1), [sud, al], 0.25)), p5 = sur(() => G.prolSegs(P(15, 0.1), [al, sud], 0.25));
  R.ok(!!p4 && p4.s === sud && !!p5 && p5.s === al, 'prolongement : deux prolongements de 5 m à égalité : le premier côté de la liste (' + dit(p4) + ', puis ' + dit(p5) + ')');
  const ve = [13.1, 1, 13.1, 5], p6 = sur(() => G.prolSegs(P(13, 0.15), [sud, ve], 0.25));
  R.ok(!!p6 && p6.s === ve && proche(p6, P(13.1, 0.15)) && proche(p6.bout, P(13.1, 1)), 'prolongement : le plus proche de deux (0,1 m contre 0,15 m ; ' + dit(p6) + ')');
  q(() => G.prolSegs(P(3, 0.1), [[0, 0, 0.2, 0]], 0.25), null, 'prolongement : côté de 20 cm écarté');
  q(() => G.prolSegs(P(3, 0.1), [[0, 0, 0.3, 0]], 0.25), P(3, 0), 'prolongement : côté de 30 cm gardé');
  /* intersection : deux côtés, ou leurs prolongements (30 m au plus chacun), à plus de 5° l'un de l'autre, à 0,35 m au plus du point */
  const ve2 = [13, 2, 13, 10];
  const i1 = q(() => G.interSegs(P(13.1, 0.1), [sud, ve2], 0.35), P(13, 0), 'intersection de deux prolongements (3 m après (10 ; 0), 2 m avant (13 ; 2)), point à 0,14 m, seuil 0,35 m');
  R.ok(!!i1 && i1.s === sud && i1.s2 === ve2 && proche(i1.bout, P(10, 0)) && proche(i1.bout2, P(13, 2)) && vaut(i1.ext, 3) && vaut(i1.ext2, 2) && vaut(i1.d, Math.hypot(0.1, 0.1)),
    'intersection : côtés, bouts, prolongements et distance rendus (' + dit(i1) + ')');
  q(() => G.interSegs(P(5, 0.5), [sud, [0, 1, 10, 1]], 0.35), null, 'intersection : côtés parallèles, à 1 m l\'un de l\'autre');
  q(() => G.interSegs(P(15, 0.1), [sud, [20, 0.2, 30, 0.2]], 0.35), null, 'intersection : prolongements parallèles, à 0,2 m l\'un de l\'autre');
  const oblique = a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [13 + 2 * c, 2 * s, 13 + 10 * c, 10 * s]; };
  q(() => G.interSegs(P(13, 0.01), [sud, oblique(5.1)], 0.35), P(13, 0), 'intersection : droites à 5,1°');
  q(() => G.interSegs(P(13, 0.01), [sud, oblique(4.9)], 0.35), null, 'intersection : droites à 4,9° (5° au plus : presque parallèles)');
  q(() => G.interSegs(P(13, 0.01), [sud, oblique(174.9)], 0.35), P(13, 0), 'intersection : droites à 5,1°, le second côté en sens contraire');
  q(() => G.interSegs(P(13, 0.01), [sud, oblique(175.1)], 0.35), null, 'intersection : droites à 4,9°, le second côté en sens contraire');
  q(() => G.interSegs(P(39.9, 0.01), [sud, [39.9, 2, 39.9, 10]], 0.35), P(39.9, 0), 'intersection : prolongement de 29,9 m du premier côté');
  q(() => G.interSegs(P(40.1, 0.01), [sud, [40.1, 2, 40.1, 10]], 0.35), null, 'intersection : prolongement de 30,1 m du premier côté');
  q(() => G.interSegs(P(13, 0.01), [sud, [13, 29.9, 13, 40]], 0.35), P(13, 0), 'intersection : prolongement de 29,9 m du second côté');
  q(() => G.interSegs(P(13, 0.01), [sud, [13, 30.1, 13, 40]], 0.35), null, 'intersection : prolongement de 30,1 m du second côté');
  q(() => G.interSegs(P(13.1, 0.1), [sud, ve2], 0.35, 2.5), null, 'intersection : longueur maximale donnée de 2,5 m (prolongement de 3 m)');
  q(() => G.interSegs(P(13, 0.34), [sud, ve2], 0.35), P(13, 0), 'intersection : point à 0,34 m, seuil 0,35 m');
  q(() => G.interSegs(P(13, 0.36), [sud, ve2], 0.35), null, 'intersection : point à 0,36 m, au-delà du seuil');
  /* coin existant (deux côtés qui se touchent déjà, à 1 cm près) : écarté, le coin s'en charge ; témoins : bouts écartés */
  q(() => G.interSegs(P(10.1, 0.1), [sud, [10, 0, 10, 6]], 0.35), null, 'intersection : coin existant (les deux côtés se touchent en (10 ; 0))');
  q(() => G.interSegs(P(5.1, 0.1), [sud, [5, 0, 5, 6]], 0.35), null, 'intersection : en T, le bout d\'un côté posé sur l\'autre : coin existant');
  q(() => G.interSegs(P(13.1, 0.1), [sud, [13, 0, 13, 6]], 0.35), null, 'intersection : le prolongement d\'un côté arrive au bout de l\'autre : coin existant');
  q(() => G.interSegs(P(10.1, 0.1), [sud, [10.008, -3, 10.008, 3]], 0.35), null, 'intersection : un côté croise le prolongement de l\'autre 8 mm après son bout : coin existant');
  q(() => G.interSegs(P(10.1, 0.1), [sud, [10.02, -3, 10.02, 3]], 0.35), P(10.02, 0), 'intersection : témoin, 2 cm après le bout');
  const t1 = q(() => G.interSegs(P(5.1, 0.1), [sud, [5, 0.5, 5, 6]], 0.35), P(5, 0), 'intersection : témoin du T, côté arrêté à 0,5 m de l\'autre');
  R.ok(!!t1 && t1.ext === 0 && t1.bout === null && proche(t1.bout2, P(5, 0.5)) && vaut(t1.ext2, 0.5), 'intersection sur le premier côté (aucun prolongement, bout null), '
    + 'prolongement du second depuis (5 ; 0,5) (' + dit(t1) + ')');
  const x1 = q(() => G.interSegs(P(5.1, 0.1), [sud, [5, -3, 5, 3]], 0.35), P(5, 0), 'intersection : deux côtés qui se croisent');
  R.ok(!!x1 && x1.ext === 0 && x1.ext2 === 0 && x1.bout === null && x1.bout2 === null, 'intersection de deux côtés qui se croisent : aucun prolongement (' + dit(x1) + ')');
  /* égalité : un même point par deux paires : le plus court prolongement ; deux points : le plus proche */
  const ve3 = [13, 20, 13, 25], e1 = sur(() => G.interSegs(P(13.1, 0.1), [sud, ve3, ve2], 0.35));
  R.ok(!!e1 && e1.s === sud && e1.s2 === ve2 && vaut(e1.ext2, 2), 'intersection : même point par deux paires (prolongements de 3 + 20 m et de 3 + 2 m) : le plus court ('
    + dit(e1) + ')');
  const ve4 = [13.2, 2, 13.2, 10], e2 = sur(() => G.interSegs(P(13.15, 0.05), [sud, ve2, ve4], 0.35));
  R.ok(!!e2 && proche(e2, P(13.2, 0)) && e2.s2 === ve4, 'intersection : la plus proche de deux (0,07 m contre 0,16 m ; ' + dit(e2) + ')');
  /* coût : au plus 64 côtés comptent, ceux dont la droite passe le plus près du point. Un côté vertical, dont la droite passe à 0,15 m du
     point, croise en (13,25 ; 0) la droite de copies d'un côté horizontal, qui passe à 0,1 m : 63 copies (64 côtés), à la rencontre ;
     64 copies (65 côtés), il n'est plus gardé : rien. La rencontre la plus proche reste trouvée quand ses deux droites sont les plus
     proches : 300 côtés de plus, dont les droites passent à 0,2 m au moins du point, ne la changent pas */
  const cp = n => Array.from({length: n}, () => [-20, 0, -10, 0]), vx = [13.25, 2, 13.25, 10];
  q(() => G.interSegs(P(13.1, 0.1), cp(63).concat([vx]), 0.35), P(13.25, 0), 'intersection : 64 côtés, tous gardés : à la rencontre');
  q(() => G.interSegs(P(13.1, 0.1), cp(64).concat([vx]), 0.35), null, 'intersection : 65 côtés, les 64 plus proches gardés (des copies parallèles) : rien');
  const plus = Array.from({length: 300}, (z, n) => {
    const a = n * Math.PI / 300, h = 0.2 + 0.1 * n / 300, c = P(13.1 - h * Math.sin(a), 0.1 + h * Math.cos(a));
    return [c.x - 5 * Math.cos(a), c.y - 5 * Math.sin(a), c.x + 5 * Math.cos(a), c.y + 5 * Math.sin(a)];
  });
  const i9 = sur(() => G.interSegs(P(13.1, 0.1), [sud, ve2].concat(plus), 0.35));
  R.ok(!!i9 && i9.s === sud && i9.s2 === ve2 && proche(i9, P(13, 0)), 'intersection : 300 côtés de plus, dont les droites passent plus loin : même rencontre ('
    + dit(i9) + ')');
  /* les mêmes 300 côtés en tête de liste : ce sont les plus proches qui sont gardés, pas les premiers */
  const i10 = sur(() => G.interSegs(P(13.1, 0.1), plus.concat([sud, ve2]), 0.35));
  R.ok(!!i10 && i10.s === sud && i10.s2 === ve2 && proche(i10, P(13, 0)), 'intersection : les 300 côtés en tête de liste : même rencontre (' + dit(i10) + ')');
  q(() => G.interSegs(P(13.1, 0.1), [sud, [13, 1, 13, 1.2]], 0.35), null, 'intersection : côté de 20 cm écarté');
  q(() => G.interSegs(P(13.1, 0.1), [sud, [13, 1, 13, 1.3]], 0.35), P(13, 0), 'intersection : côté de 30 cm gardé');
  /* entrées invalides : null, sans exception */
  const bad = [() => G.prolSegs(null, [sud], 1), () => G.prolSegs(P(13, 0), null, 1), () => G.prolSegs(P(13, 0), [sud], NaN), () => G.prolSegs(P(NaN, 0), [sud], 1),
    () => G.prolSegs(P(13, 0.1), [null, [1, 2], 'x', [0, 0, NaN, 0], {x: 1}, [0, 0, Infinity, 0]], 1), () => G.prolSegs(P(13, 0.1), [sud], 1, NaN), () => G.prolSegs(P(13, 0.1), [sud], 1, -1),
    () => G.prolSegs(P(13, 0.1), 'côtés', 1), () => G.prolSegs(P(13, 0.1), [sud], -1), () => G.prolSegs({x: '13', y: 0}, [sud], 1),
    () => G.interSegs(null, [sud, ve2], 1), () => G.interSegs(P(13, 0), null, 1), () => G.interSegs(P(13, 0), [sud, ve2], NaN), () => G.interSegs(P(13, NaN), [sud, ve2], 1),
    () => G.interSegs(P(13, 0.1), [sud, null, [1, 2], 'x', [13, 2, NaN, 10], {x: 1}], 1), () => G.interSegs(P(13, 0.1), [sud, ve2], 1, NaN), () => G.interSegs(P(13, 0.1), [sud, ve2], 1, -1),
    () => G.interSegs(P(13, 0.1), 'côtés', 1), () => G.interSegs(P(13, 0.1), [sud, ve2], -1), () => G.interSegs(P(13, 0.1), [sud], 1),
    /* côté démesuré (un dossier abîmé) : le carré de sa longueur n'est plus un nombre fini, son pied n'existe pas */
    () => G.prolSegs(P(13, 0.1), [[0, 0, 1e155, 0]], 1), () => G.interSegs(P(13, 0.1), [[0, 0, 1e155, 0], ve2], 1)];
  const res = bad.map(f => sur(f));
  R.ok(res.every(r => r === null), 'prolongement et intersection, entrées invalides : null sans exception (' + res.map(r => r === null ? 'null' : String(r && r.x != null ? ecrit(r) : r)).join(', ') + ')');
}
/* m146 : pose par deux cotes (VCroquis.geo.deuxCotes, D12) : [], [P] ou [P1, P2] ; P1 (Solution 1) à gauche de 1 → 2 */
function deuxPoints(){
  const D = (A, B, d1, d2) => sur(() => G.deuxCotes(A, B, d1, d2));
  const dit = s => Array.isArray(s) ? '[' + s.map(ecrit).join(', ') + ']' : String(s);
  const A = P(0, 0), B = P(10, 0);
  /* exemple de D12 : Solution 1, à gauche de 1 → 2, puis Solution 2 */
  const s1 = D(A, B, 6, 8);
  R.ok(Array.isArray(s1) && s1.length === 2 && proche(s1[0], P(3.6, 4.8)) && proche(s1[1], P(3.6, -4.8)),
    'deux cotes : A (0 ; 0), B (10 ; 0), 6 et 8 : [(3,6 ; 4,8), (3,6 ; -4,8)], Solution 1 puis Solution 2 (' + dit(s1) + ')');
  R.ok(JSON.stringify([A, B]) === '[{"x":0,"y":0},{"x":10,"y":0}]', 'deux cotes : les deux points donnés ne changent pas (' + JSON.stringify([A, B]) + ')');
  /* de B vers A : les mêmes places, les solutions échangent leur côté */
  const s2 = D(B, A, 8, 6);
  R.ok(Array.isArray(s2) && s2.length === 2 && proche(s2[0], P(3.6, -4.8)) && proche(s2[1], P(3.6, 4.8)),
    'deux cotes : de B vers A (8 et 6) : les solutions échangent leur côté, [(3,6 ; -4,8), (3,6 ; 4,8)] (' + dit(s2) + ')');
  /* cercles sans point commun : aucune solution (des cercles qui se manquent de plus de 5 mm, ici 6 mm, ne se touchent pas) */
  for (const [d1, d2, lib] of [[3, 4, 'cercles trop éloignés (3 + 4 < 10)'], [20, 5, 'cercle du point 2 dans celui du point 1'], [2, 15, 'cercle du point 1 dans celui du point 2'],
    [6, 3.994, 'cercles qui se manquent de 6 mm, dehors'], [16.006, 6, 'cercles qui se manquent de 6 mm, dedans']]){
    const s = D(A, B, d1, d2);
    R.ok(Array.isArray(s) && s.length === 0, 'deux cotes : ' + lib + ' : aucune solution (' + dit(s) + ')');
  }
  /* tangences : une seule solution, sur la droite des deux points ; des cercles qui se manquent de 0,5 mm aussi */
  for (const [d1, d2, M, tol, lib] of [[6, 4, P(6, 0), 1e-9, 'tangence extérieure (6 + 4 = 10)'], [16, 6, P(16, 0), 1e-9, 'tangence intérieure (16 - 6 = 10)'],
    [6, 16, P(-6, 0), 1e-9, 'tangence intérieure, avant le point 1'], [0, 10, P(0, 0), 1e-9, 'distance nulle depuis le point 1'],
    [6, 3.9995, P(6, 0), 0.001, 'cercles qui se manquent de 0,5 mm, dehors'], [16.0005, 6, P(16, 0), 0.001, 'cercles qui se manquent de 0,5 mm, dedans']]){
    const s = D(A, B, d1, d2);
    R.ok(Array.isArray(s) && s.length === 1 && proche(s[0], M, tol), 'deux cotes : ' + lib + ' : une seule solution, ' + ecrit(M) + ' (' + dit(s) + ')');
  }
  /* cotes au centimètre, cercles qui se manquent de 3 ou 4 mm : une seule solution, le point de la droite des deux points qui partage
     l'écart entre les deux cotes (refusé à 1 mm près, le message « à 10,00 m l'un de l'autre » contredisait 6 + 4 = 10 ; au point M de
     D12, sur l'axe radical, l'écart grandit quand les points sont proches : 4,4 et 4 cm pour des points à 1 m, cotes de 10 et 11,004 m) */
  for (const [Bx, d1, d2, M, ec, lib] of [[10.003, 6, 4, P(6.0015, 0), 0.0015, '6 et 4 entre des points à 10,003 m (dehors)'],
    [9.997, 16, 6, P(15.9985, 0), 0.0015, '16 et 6 entre des points à 9,997 m (dedans)'],
    [1, 10, 11.004, P(-10.002, 0), 0.002, '10 et 11,004 entre des points à 1 m (avant le point 1)'],
    [1, 11.004, 10, P(11.002, 0), 0.002, '11,004 et 10 entre des points à 1 m (après le point 2)']]){
    const B1 = P(Bx, 0), s = D(A, B1, d1, d2), q = Array.isArray(s) && s.length === 1 ? s[0] : null;
    const e = q && isFinite(q.x) && isFinite(q.y) ? [Math.abs(Math.hypot(q.x - A.x, q.y - A.y) - d1), Math.abs(Math.hypot(q.x - B1.x, q.y - B1.y) - d2)] : null;
    R.ok(!!e && proche(q, M) && e.every(x => x <= ec + 1e-9), 'deux cotes : ' + lib + ' : une seule solution, ' + ecrit(M)
      + ', à ' + (ec * 1000).toFixed(1).replace('.', ',') + ' mm de chaque cote (' + dit(s) + (e ? ', écarts ' + e.map(x => (x * 1000).toFixed(2)).join(' / ') + ' mm' : '') + ')');
  }
  /* seuil de la tangence (D12 : h sous 1 mm) : places à 0,9 mm de la droite des deux points, une seule sur elle ; à 1,1 mm, deux */
  for (const [h, n] of [[0.0009, 1], [0.0011, 2]]){
    const Q = P(6, h), s = D(A, B, Math.hypot(Q.x - A.x, Q.y - A.y), Math.hypot(Q.x - B.x, Q.y - B.y));
    R.ok(Array.isArray(s) && s.length === n && (n === 1 ? proche(s[0], P(6, 0)) : proche(s[0], Q) && proche(s[1], P(6, -h))),
      'deux cotes : place à ' + (h * 1000).toFixed(1).replace('.', ',') + ' mm de la droite des deux points : ' + (n === 1 ? 'une seule solution, sur elle' : 'deux solutions') + ' (' + dit(s) + ')');
  }
  /* entrées refusées : aucune solution, sans exception ; témoin : deux points à 2 cm */
  const refus = [[A, P(0, 0), 3, 3, 'points confondus'], [A, P(0.005, 0), 3, 3, 'points à 5 mm'], [A, B, -6, 8, 'distance 1 négative'], [A, B, 6, -8, 'distance 2 négative'],
    [A, B, '6', 8, 'distance en texte'], [A, B, NaN, 8, 'NaN'], [A, B, 6, Infinity, 'distance infinie'], [A, B, 6, undefined, 'distance absente'], [A, B, null, 8, 'distance null'],
    [null, B, 6, 8, 'point 1 absent'], [A, {x: '10', y: 0}, 6, 8, 'coordonnée en texte'], [A, P(10, NaN), 6, 8, 'coordonnée NaN'], [A, 'B', 6, 8, 'point en texte'],
    [A, P(1e155, 0), 1e155, 1e155, 'valeurs démesurées']];
  const r = refus.map(x => ({lib: x[4], s: D(x[0], x[1], x[2], x[3])}));
  R.ok(r.every(x => Array.isArray(x.s) && x.s.length === 0), 'deux cotes : entrées refusées, aucune solution, sans exception (' + r.map(x => x.lib + ' ' + dit(x.s)).join(', ') + ')');
  const s5 = D(A, P(0.02, 0), 3, 3);
  R.ok(Array.isArray(s5) && s5.length === 2, 'deux cotes : témoin, deux points à 2 cm : deux solutions (' + dit(s5) + ')');
  /* plan tourné : les deux places à d1 et d2 près de 1e-9, Solution 1 à gauche de 1 → 2 */
  const A2 = P(12.3, -4.5), B2 = P(-7.1, 20.2), s6 = D(A2, B2, 15, 18), cr = q => (B2.x - A2.x) * (q.y - A2.y) - (B2.y - A2.y) * (q.x - A2.x);
  const ec = q => [Math.hypot(q.x - A2.x, q.y - A2.y) - 15, Math.hypot(q.x - B2.x, q.y - B2.y) - 18];
  R.ok(Array.isArray(s6) && s6.length === 2 && s6.every(q => ec(q).every(e => Math.abs(e) <= 1e-9)) && cr(s6[0]) > 0 && cr(s6[1]) < 0,
    'deux cotes, plan tourné : A (12,3 ; -4,5), B (-7,1 ; 20,2), 15 et 18 : les deux places à 15 et 18 m près de 1e-9, Solution 1 à gauche de 1 → 2 (' + dit(s6)
    + (Array.isArray(s6) && s6.every(q => q && isFinite(q.x)) ? ', écarts ' + s6.map(q => ec(q).map(e => e.toExponential(1)).join(' / ')).join(', ') : '') + ')');
}
if (!G || typeof G.placer !== 'function') R.ok(false, 'VCroquis.geo absent (fonctions de géométrie du plan)');
else { try { essais(); } catch (e){ R.ok(false, 'exception : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); } }
if (!G || typeof G.lignesRef !== 'function' || typeof G.normaleExt !== 'function') R.ok(false, 'VCroquis.geo.lignesRef ou normaleExt absente (lignes de référence du plan)');
else { try { lignes(); } catch (e){ R.ok(false, 'exception : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); } }
try { accrochages(); } catch (e){ R.ok(false, 'exception : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); }
try { accrochages113(); } catch (e){ R.ok(false, 'exception : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); }
if (!G || typeof G.deuxCotes !== 'function') R.ok(false, 'VCroquis.geo.deuxCotes absente (pose par deux cotes, m146)');
else { try { deuxPoints(); } catch (e){ R.ok(false, 'exception : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); } }

/* --- Disque de rotation (m154 ; décision D22 de .claude/conception-v172.md ; réponse S10 b) : objets qui tournent, DXF, rendu --- */
/* canevas factice qui relève, à chaque stroke, les lignes brisées du chemin (sommets en pixels, fermée ou non) ; sur le modèle de celui de
   vm/rejets.js (m152) */
function traceur(){
  const traces = [], etat = {}; let chemin = [], cour = null;
  const m = {
    beginPath(){ chemin = []; cour = null; },
    moveTo(x, y){ cour = {pts: [{x, y}], f: false}; chemin.push(cour); },
    lineTo(x, y){ if (!cour){ cour = {pts: [], f: false}; chemin.push(cour); } cour.pts.push({x, y}); },
    closePath(){ if (cour) cour.f = true; },
    arc(){ cour = null; },
    stroke(){ chemin.forEach(q => traces.push({pts: q.pts.slice(), f: q.f})); },
    measureText(){ return {width: 10}; }
  };
  return {ctx: new Proxy(etat, {get: (t, k) => k in m ? m[k] : k in t ? t[k] : () => {}, set: (t, k, v) => { t[k] = v; return true; }}), traces};
}
async function pivot(){
  const CH = require('./charger.js'), ch = CH.charger({pdf: true}), W = ch.V, {pdf, dxf} = CH.rendus(ch), doc = CH.doc;
  const DEG = 180 / Math.PI, mod = a => ((a % 360) + 360) % 360, ecart = (a, b) => { const d = mod(a - b); return Math.min(d, 360 - d); }, pr = v => +(+v).toFixed(3);
  const piv = t => typeof W.pivotant === 'function' ? sur(() => W.pivotant(t)) : 'VCroquis.pivotant absente';
  /* les types qui tournent : les trois types orientés (caniveau, clapet, gargouille) et les onze symboles qui ne sont pas ronds (S10 b) */
  const att = {regard: true, caniveau: true, wc: false, zone: false, infiltration: false, 'type inconnu': false};
  R.ok(Object.keys(att).every(t => piv(t) === att[t]), 'disque : VCroquis.pivotant vrai pour regard et caniveau, faux pour WC, zone, infiltration au sol et un type inconnu ('
    + Object.keys(att).map(t => t + ' : ' + piv(t)).join(', ') + ')');
  const PIV = ['boite', 'exutoire', 'fosse', 'grille', 'puits', 'regard', 'siphon_cour', 'siphon_garage', 'siphon_sol', 'te', 'test'], ORI = ['caniveau', 'clapet', 'gargouille'];
  const tous = Object.keys(W.TYPES).filter(t => piv(t) === true).sort(), ori = Object.keys(W.TYPES).filter(t => W.TYPES[t].oriente).sort();
  R.ok(tous.join() === PIV.concat(ORI).sort().join() && ori.join() === ORI.join(),
    'disque : quatorze types tournent, les trois types orientés et onze symboles qui ne sont pas ronds ; les types orientés restent trois (' + (tous.join(', ') || 'aucun')
    + ' ; orientés : ' + ori.join(', ') + ')');
  /* témoin : à la pose, seuls les types orientés reçoivent un angle ; un objet pivotant n'en a pas tant qu'on ne le tourne pas */
  const dp = t => sur(() => { const p = W.defautsPt(t); return 'a' in p ? String(p.a) : 'sans angle'; });
  R.ok(PIV.every(t => dp(t) === 'sans angle') && ORI.every(t => dp(t) === '0'), 'disque, témoin : à la pose, un angle (0) pour les seuls types orientés ('
    + PIV.concat(ORI).map(t => t + ' : ' + dp(t)).join(', ') + ')');

  /* DXF : angle de l'INSERT de l'objet id (le seul INSERT à sa place ; nombres écrits avec quatre décimales) */
  const a50 = (d, id) => {
    const e = d.el.find(q => q.id === id), x = sur(() => dxf(d)); if (typeof x === 'string') return NaN;
    const i = x.ents.filter(q => q.type === 'INSERT' && Math.abs(q.a.x - e.x) < 1e-3 && Math.abs(q.a.y - e.y) < 1e-3); return i.length === 1 ? +i[0].c['50'] : NaN;
  };
  const seul = (t, p, rot) => { const d = doc({o: [['X', t, 3, 2, p]]}); d.rot = rot || 0; return d; }, vaut = (x, y) => Math.abs(x - y) < 1e-3;
  const ROT = -0.6, RD = ROT * DEG, ins = (t, p, rot) => a50(seul(t, p, rot), 'X');
  const r30 = [ins('regard', {a: 30}), ins('regard', {a: 30}, ROT)];
  R.ok(vaut(r30[0], 30) && vaut(r30[1], 30), 'disque, DXF : un regard tourné à 30° est inséré à 30°, plan droit ou tourné de -0,6 rad (' + r30.map(pr).join(' et ')
    + ' ; avant : la rotation du plan, 0 et ' + pr(RD) + ')');
  const r0 = ins('regard', {a: 0}, ROT);
  R.ok(vaut(r0, 0), 'disque, DXF : un regard tourné puis remis à 0° sur un plan tourné est inséré à 0°, comme à l\'écran (' + pr(r0) + ' ; avant : ' + pr(RD) + ')');
  const p30 = PIV.map(t => [t, ins(t, {a: 30}, ROT)]);
  R.ok(p30.every(q => vaut(q[1], 30)), 'disque, DXF : chacun des onze types pivotants, tourné à 30° sur un plan tourné, est inséré à 30° ('
    + p30.map(q => q[0] + ' ' + pr(q[1])).join(', ') + ')');
  /* témoins : un objet jamais tourné reste inséré à la rotation du plan (D22 : son DXF ne change pas) ; un angle absent ou null (la
     valeur null, pas 0°) n'est pas un angle donné ; les types orientés, le WC (rond) et l'infiltration au sol (droite) ne changent pas */
  const j = PIV.map(t => [t, ins(t, {}, ROT)]), jn = [ins('regard', {}), ins('regard', {a: null}, ROT)];
  R.ok(j.every(q => vaut(q[1], RD)) && vaut(jn[0], 0) && vaut(jn[1], RD), 'disque, DXF, témoin : jamais tourné, chacun des onze types reste inséré à la rotation du plan ('
    + j.map(q => q[0] + ' ' + pr(q[1])).join(', ') + ' ; regard sur un plan droit ' + pr(jn[0]) + ', regard d\'angle nul (null) ' + pr(jn[1]) + ')');
  const o = [ins('caniveau', {a: 30}, ROT), ins('clapet', {a: 30}, ROT), ins('gargouille', {a: 30}, ROT), ins('wc', {a: 30}, ROT), ins('infiltration', {a: 30}, ROT)];
  const cs = seul('caniveau', {}, ROT); delete cs.el[0].p.a; const o0 = a50(cs, 'X');
  R.ok(o.slice(0, 3).every(x => vaut(x, 30)) && vaut(o[3], RD) && vaut(o[4], RD) && vaut(o0, 0),
    'disque, DXF, témoin : caniveau, clapet et gargouille à 30° insérés à 30°, caniveau sans angle à 0° ; WC et infiltration au sol, même avec un angle venu d\'un fichier, à la rotation du plan ('
    + o.map(pr).join(', ') + ' ; caniveau sans angle ' + pr(o0) + ')');

  /* puits tourné à 30° (m152 : cercle et barre à manivelles) : la barre en Z tourne de 30° autour du centre, le cercle reste (primitives,
     témoin) ; INSERT du DXF à 30 (avant : la rotation du plan) */
  const ZP = [-2.1, .8, -2.1, 0, 2.1, 0, 2.1, -.8];
  const tourne = a => { const q = []; for (let i = 0; i < ZP.length; i += 2) q.push(ZP[i] * Math.cos(a) - ZP[i + 1] * Math.sin(a), ZP[i] * Math.sin(a) + ZP[i + 1] * Math.cos(a)); return q; };
  const Pp = sur(() => W.primitives({k: 'pt', t: 'puits', p: {st: 'existant', obs: '', a: 30}}, W.RES.EP.rgb)), Z30 = tourne(30 / DEG);
  R.ok(Array.isArray(Pp) && Pp.length === 2 && Pp[0].k === 'c' && Pp[0].r === 1.4 && Pp[0].x === 0 && Pp[0].y === 0 && Pp[1].k === 'p' && !Pp[1].f && Pp[1].pts.length === 8
    && Pp[1].pts.every((v, i) => Math.abs(v - Z30[i]) < 1e-9),
    'disque, témoin : puits tourné à 30°, sa barre en Z tourne de 30°, son cercle reste (' + (Array.isArray(Pp) ? Pp.map(q => q.k === 'c' ? 'c r ' + q.r : 'p ' + q.pts.map(pr).join(',')).join(' | ') : Pp)
    + ' ; attendu ' + Z30.map(pr).join(',') + ')');
  const u30 = [ins('puits', {a: 30}), ins('puits', {a: 30}, ROT)];
  R.ok(vaut(u30[0], 30) && vaut(u30[1], 30), 'disque, DXF : un puits tourné à 30° est inséré à 30°, plan droit ou tourné (' + u30.map(pr).join(' et ') + ' ; avant : 0 et ' + pr(RD) + ')');
  /* fosse tournée : « FS » reste droit à l'écran et au plan PDF (primitives ne tourne que les tracés, témoin) ; au DXF, il est dans le
     bloc VEDE_FOSSE (TEXT), qui reste défini (témoin) ; depuis m196, la fosse tournée est insérée avec une variante de ce bloc, où il
     reste droit (lettresDxf) */
  const Pf = sur(() => W.primitives({k: 'pt', t: 'fosse', p: {st: 'existant', obs: '', a: 30}}, W.RES.EU.rgb)), tf = Array.isArray(Pf) ? Pf.filter(q => q.k === 't') : [];
  const xf = sur(() => dxf(seul('fosse', {a: 30})).texte), bf = typeof xf === 'string' ? (xf.match(/\n\s*0\nBLOCK\n[\s\S]*?\n\s*0\nENDBLK/g) || []).filter(b => /\n\s*2\nVEDE_FOSSE\n/.test(b)) : [];
  R.ok(tf.length === 1 && tf[0].s === 'FS' && tf[0].x === 0 && tf[0].y === 0 && !('a' in tf[0]) && bf.length === 1 && /\n\s*0\nTEXT\n[\s\S]*\n\s*1\nFS\n/.test(bf[0]),
    'disque, témoin : fosse tournée, « FS » reste droit dans les primitives (écran, plan PDF) ; au DXF, il est dans le bloc VEDE_FOSSE, qui reste défini (texte des primitives '
    + JSON.stringify(tf) + ' ; blocs VEDE_FOSSE avec « FS » : ' + bf.filter(b => /\n\s*1\nFS\n/.test(b)).length + ')');

  /* plan tourné d'un demi-radian : regard, té et puits tournés à 70° au disque, boîte jamais tournée. Angle d'un symbole vu sur le papier
     (y vers le haut) : à l'écran et au plan PDF, celui de son premier côté (regard, boîte), de sa barre (té) ou du milieu de sa barre en Z
     (puits) ; au DXF, l'angle de l'INSERT moins la rotation du plan (vue tournée comme le plan). Les trois concordent pour un objet tourné :
     70° moins la rotation du plan. */
  const R5 = 0.5, RD5 = R5 * DEG, dd = doc({o: [['R', 'regard', 0, 0, {a: 70}], ['T', 'te', -8, 0, {a: 70}], ['I', 'puits', 0, -8, {a: 70}], ['B', 'boite', 8, 0]]}); dd.rot = R5;
  const vue = new W.Vue(800, 600), cv = traceur(); vue.s = 20; vue.rot = R5;
  const exE = sur(() => { W.dessinerCroquis(cv.ctx, copie(dd), W.analyser(copie(dd), 'edl'), vue, 1, {}); return ''; });
  const dir = (a, b) => Math.atan2(-(b.y - a.y), b.x - a.x) * DEG, lg = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
  const autour = id => { const e = dd.el.find(q => q.id === id), c = vue.ecran(e.x, e.y); return cv.traces.filter(q => q.pts.length > 1 && q.pts.every(s => Math.hypot(s.x - c.x, s.y - c.y) < 14)); };
  const eR = autour('R').find(q => q.f && q.pts.length === 4), eT = autour('T').find(q => !q.f && q.pts.length === 2), eI = autour('I').find(q => !q.f && q.pts.length === 4);
  const eB = autour('B').find(q => q.f && q.pts.length === 4);
  const E = {R: eR ? dir(eR.pts[0], eR.pts[1]) : NaN, T: eT ? dir(eT.pts[0], eT.pts[1]) : NaN, I: eI ? dir(eI.pts[1], eI.pts[2]) : NaN, B: eB ? dir(eB.pts[0], eB.pts[1]) : NaN};
  const p = await pdf(dd, {mode: 'edl'}), carre = L => p.formes.filter(q => q.ferme && q.pts.length === 4 && q.pts.every((s, i) => Math.abs(lg(s, q.pts[(i + 1) % 4]) - L) < 1e-6));
  /* au plan PDF, le symbole du plan est tracé avant celui de la légende (droit) : le premier de chaque sorte */
  const pR = carre(3.2)[0], pB = carre(3.6)[0], pT = p.formes.filter(q => !q.ferme && q.pts.length === 2 && Math.abs(lg(q.pts[0], q.pts[1]) - 1.5) < 1e-6)[0];
  const pI = p.formes.filter(q => !q.ferme && q.pts.length === 4 && Math.abs(lg(q.pts[1], q.pts[2]) - 4.2) < 1e-6)[0];
  const F = {R: pR ? dir(pR.pts[0], pR.pts[1]) : NaN, T: pT ? dir(pT.pts[0], pT.pts[1]) : NaN, I: pI ? dir(pI.pts[1], pI.pts[2]) : NaN, B: pB ? dir(pB.pts[0], pB.pts[1]) : NaN};
  const X = {R: a50(dd, 'R') - RD5, T: a50(dd, 'T') - RD5, I: a50(dd, 'I') - RD5, B: a50(dd, 'B') - RD5};
  const dit3 = k => k + ' : écran ' + pr(mod(E[k])) + ', plan PDF ' + pr(mod(F[k])) + ', DXF ' + pr(mod(X[k]));
  const meme = k => ecart(E[k], 70 - RD5) < 1e-6 && ecart(F[k], E[k]) < 1e-4 && ecart(X[k], E[k]) < 1e-3;
  R.ok(!exE && !p.err.length && meme('R') && meme('T') && meme('I'),
    'disque, plan tourné d\'un demi-radian : pour un regard, un té et un puits tournés à 70°, l\'écran, le plan PDF et le DXF concordent, à ' + pr(70 - RD5) + '° sur le papier ('
    + (exE || p.err.join(' | ') || ['R', 'T', 'I'].map(dit3).join(' ; ')) + ')');
  R.ok(!exE && !p.err.length && ecart(E.B, -RD5) < 1e-6 && ecart(F.B, E.B) < 1e-4 && ecart(X.B, 0) < 1e-3,
    'disque, témoin : une boîte jamais tournée suit le plan à l\'écran et au plan PDF (' + pr(mod(-RD5)) + '° sur le papier) et reste insérée à la rotation du plan au DXF (droite sur une vue tournée comme le plan : écart antérieur, inchangé ; '
    + (exE || p.err.join(' | ') || dit3('B')) + ')');
}
/* --- Lettres d'un symbole tourné, au DXF (m196 ; réponse 9 b du 8 déc. 2026 au formulaire du 7 déc., Q9 ; suite de m154) --- */
/* blocs du DXF (section BLOCKS), en paires [code, valeur] : B, nom → {tete : de BLOCK à la première entité ; corps : ses entités, sans
   ENDBLK} ; L : les noms, dans l'ordre */
function blocsDxf(texte){
  const B = {}, L = [];
  (texte.match(/\n\s*0\nBLOCK\n[\s\S]*?\n\s*0\nENDBLK/g) || []).forEach(s => {
    const x = s.slice(1).split('\n'), P = [];
    for (let i = 0; i + 1 < x.length; i += 2) P.push([x[i].trim(), x[i + 1]]);
    let k = 1; while (k < P.length && P[k][0] !== '0') k++;
    const nom = (P.slice(0, k).find(p => p[0] === '2') || [])[1];
    B[nom] = {tete: P.slice(0, k), corps: P.slice(k, -1)}; L.push(nom);
  });
  return {B, L};
}
/* entités d'un corps de bloc : {type, P : ses paires, c : la première valeur de chaque code} */
const entsBloc = corps => { const E = []; corps.forEach(p => { if (p[0] === '0') E.push({type: p[1], P: [p], c: {}}); else if (E.length){ const e = E[E.length - 1]; e.P.push(p); if (!(p[0] in e.c)) e.c[p[0]] = p[1]; } }); return E; };
function lettresDxf(){
  const CH = require('./charger.js'), ch = CH.charger({pdf: true}), W = ch.V, {dxf} = CH.rendus(ch), doc = CH.doc;
  const DEG = 180 / Math.PI, R30 = 30 / DEG, mod = a => ((a % 360) + 360) % 360, pr = v => +(+v).toFixed(4);
  const seul = (t, p, rot) => { const d = doc({o: [['X', t, 3, 2, p]]}); d.rot = rot || 0; return d; };
  /* INSERT de l'objet id (le seul à sa place) */
  const ins = (x, d, id) => { const e = d.el.find(q => q.id === id), i = x.ents.filter(q => q.type === 'INSERT' && Math.abs(q.a.x - e.x) < 1e-3 && Math.abs(q.a.y - e.y) < 1e-3); return i.length === 1 ? i[0] : null; };
  /* '' si le bloc v est le bloc b (en-tête au nom près ; mêmes entités dans le même ordre) dont chaque TEXT a de plus le code 50, à ang ;
     sinon ce qui diffère */
  const variante = (v, b, ang) => {
    if (!v || !b) return 'bloc absent';
    const sn = P => JSON.stringify(P.filter(p => p[0] !== '2' && p[0] !== '3'));
    if (sn(v.tete) !== sn(b.tete)) return 'en-tête';
    const ev = entsBloc(v.corps), eb = entsBloc(b.corps);
    if (ev.length !== eb.length) return ev.length + ' entités contre ' + eb.length;
    for (let k = 0; k < ev.length; k++){
      const a = ev[k], o = eb[k];
      if (a.type !== o.type) return 'entité ' + k + ' : ' + a.type + ' contre ' + o.type;
      if (a.type !== 'TEXT'){ if (JSON.stringify(a.P) !== JSON.stringify(o.P)) return a.type + ' ' + k + ' différente'; continue; }
      if ('50' in o.c) return 'TEXT du bloc d\'origine avec un angle (' + o.c['50'] + ')';
      const sans = a.P.filter(p => p[0] !== '50');
      if (a.P.length - sans.length !== 1 || JSON.stringify(sans) !== JSON.stringify(o.P)) return 'TEXT ' + k + ' : autre chose que l\'angle (' + a.P.map(p => p.join('=')).join(' ') + ')';
      if (Math.abs(+a.c['50'] - ang) > 1e-4) return 'TEXT ' + k + ' à ' + a.c['50'];
    }
    return ev.some(q => q.type === 'TEXT') ? '' : 'aucun TEXT';
  };
  const textes = v => v ? entsBloc(v.corps).filter(q => q.type === 'TEXT') : [];
  const dit = i => i ? i.c['2'] + ' à ' + pr(i.c['50']) : 'INSERT introuvable';

  /* 1. plan tourné de 30° (fictif), fosse tournée à 75° : INSERT à 75 avec VEDE_FOSSE_R315, les entités de VEDE_FOSSE, « FS » au code
     50 = 315 (75 + 315 ≡ 30), centré à l'origine du bloc (11/21 à 0, 72 = 1, 73 = 2), de même hauteur */
  const d1 = seul('fosse', {a: 75}, R30), x1 = dxf(d1), b1 = blocsDxf(x1.texte), i1 = ins(x1, d1, 'X'), v1 = i1 && b1.B[i1.c['2']];
  const e1 = variante(v1, b1.B.VEDE_FOSSE, 315), t1 = textes(v1), o1 = textes(b1.B.VEDE_FOSSE), c1 = t1.length === 1 ? t1[0].c : {};
  R.ok(!!i1 && i1.c['2'] === 'VEDE_FOSSE_R315' && +i1.c['50'] === 75 && !e1 && c1['1'] === 'FS' && +c1['50'] === 315 && Math.abs(mod(+i1.c['50'] + +c1['50']) - 30) < 1e-4
    && +c1['10'] === 0 && +c1['20'] === 0 && +c1['11'] === 0 && +c1['21'] === 0 && c1['72'] === '1' && c1['73'] === '2' && o1.length === 1 && c1['40'] === o1[0].c['40'],
    'lettres, DXF : plan tourné de 30°, fosse tournée à 75° : INSERT à 75 avec VEDE_FOSSE_R315, les entités de VEDE_FOSSE, « FS » à 315 (75 + 315 ≡ 30), centré à l\'origine du bloc, même hauteur ('
    + dit(i1) + ' ; ' + (e1 || 'mêmes entités') + ' ; TEXT ' + (t1.length === 1 ? ['1', '50', '10', '20', '11', '21', '72', '73', '40'].map(k => k + '=' + c1[k]).join(' ') : t1.length + ' TEXT')
    + ', hauteur de VEDE_FOSSE ' + (o1.length ? o1[0].c['40'] : '?') + ' ; avant : VEDE_FOSSE, « FS » sans angle, tourné avec l\'INSERT)');
  /* 2. autre destination fictive « Mare » (abréviation « MA ») tournée à 200° : VEDE_EXUTOIRE_MA_R190, « MA » à 190 (200 + 190 ≡ 30) */
  const d2 = seul('exutoire', {nom: 'Mare', ab: 'MA', a: 200}, R30), x2 = dxf(d2), b2 = blocsDxf(x2.texte), i2 = ins(x2, d2, 'X'), v2 = i2 && b2.B[i2.c['2']];
  const e2 = variante(v2, b2.B.VEDE_EXUTOIRE_MA, 190), t2 = textes(v2);
  R.ok(!!i2 && i2.c['2'] === 'VEDE_EXUTOIRE_MA_R190' && +i2.c['50'] === 200 && !e2 && t2.length === 1 && t2[0].c['1'] === 'MA' && +t2[0].c['50'] === 190,
    'lettres, DXF : plan tourné de 30°, destination « Mare » tournée à 200° : INSERT à 200 avec VEDE_EXUTOIRE_MA_R190, les entités de VEDE_EXUTOIRE_MA, « MA » à 190 ('
    + dit(i2) + ' ; ' + (e2 || 'mêmes entités') + ' ; ' + t2.map(q => q.c['1'] + ' à ' + q.c['50']).join(', ') + ')');
  /* 3. deux fosses à 75° partagent leur variante ; une à 120° a la sienne ; une à 75,3° (écart de 314,7°, arrondi au même degré que 315°)
     une autre (_2) ; noms uniques de 31 caractères au plus ; une fosse jamais tournée garde VEDE_FOSSE, insérée à la rotation du plan ;
     témoin : un regard tourné (sans lettres) garde VEDE_REGARD, à son angle */
  const d3 = doc({o: [['F1', 'fosse', 0, 0, {a: 75}], ['F2', 'fosse', 10, 0, {a: 75}], ['F3', 'fosse', 20, 0, {a: 120}], ['F4', 'fosse', 30, 0], ['F5', 'fosse', 40, 0, {a: 75.3}],
    ['G', 'regard', 50, 0, {a: 45}]]}); d3.rot = R30;
  const x3 = dxf(d3), b3 = blocsDxf(x3.texte), I3 = {}; ['F1', 'F2', 'F3', 'F4', 'F5', 'G'].forEach(id => { I3[id] = ins(x3, d3, id); });
  const nm = id => I3[id] ? I3[id].c['2'] : '?', an = id => I3[id] ? pr(I3[id].c['50']) : NaN, fos = b3.L.filter(n => /^VEDE_FOSSE/.test(n)).sort();
  const e3 = [['VEDE_FOSSE_R315', 315], ['VEDE_FOSSE_R270', 270], ['VEDE_FOSSE_R315_2', 314.7]].map(q => variante(b3.B[q[0]], b3.B.VEDE_FOSSE, q[1])).filter(s => s);
  R.ok(nm('F1') === 'VEDE_FOSSE_R315' && nm('F2') === nm('F1') && nm('F3') === 'VEDE_FOSSE_R270' && nm('F5') === 'VEDE_FOSSE_R315_2' && nm('F4') === 'VEDE_FOSSE'
    && an('F1') === 75 && an('F2') === 75 && an('F3') === 120 && an('F5') === 75.3 && an('F4') === 30 && nm('G') === 'VEDE_REGARD' && an('G') === 45
    && fos.join() === 'VEDE_FOSSE,VEDE_FOSSE_R270,VEDE_FOSSE_R315,VEDE_FOSSE_R315_2' && new Set(b3.L).size === b3.L.length && b3.L.every(n => n.length <= 31)
    && !b3.L.some(n => /^VEDE_REGARD_/.test(n)) && !e3.length,
    'lettres, DXF : deux fosses à 75° partagent VEDE_FOSSE_R315, une à 120° a VEDE_FOSSE_R270, une à 75,3° VEDE_FOSSE_R315_2 ; une fosse jamais tournée garde VEDE_FOSSE, à 30 ; un regard tourné garde VEDE_REGARD ; noms uniques de 31 caractères au plus ('
    + ['F1', 'F2', 'F3', 'F4', 'F5', 'G'].map(id => id + ' ' + nm(id) + ' à ' + an(id)).join(', ') + ' ; blocs ' + b3.L.join(', ') + (e3.length ? ' ; ' + e3.join(' | ') : '') + ')');
  /* 4. plan droit, fosse tournée à 90° : « FS » à 270 */
  const d4 = seul('fosse', {a: 90}), x4 = dxf(d4), b4 = blocsDxf(x4.texte), i4 = ins(x4, d4, 'X'), e4 = variante(i4 && b4.B[i4.c['2']], b4.B.VEDE_FOSSE, 270);
  R.ok(!!i4 && i4.c['2'] === 'VEDE_FOSSE_R270' && +i4.c['50'] === 90 && !e4,
    'lettres, DXF : plan droit, fosse tournée à 90° : INSERT à 90 avec VEDE_FOSSE_R270, « FS » à 270 (' + dit(i4) + ' ; ' + (e4 || 'mêmes entités, « FS » à 270') + ')');
  /* 5. témoins : sans symbole à lettres tourné (fosse et destination jamais tournées, fosse tournée à la rotation du plan à 4e-15 près,
     regard et caniveau tournés, WC avec un angle venu d'un fichier), ni variante ni angle de TEXT dans les blocs, chaque INSERT à son
     bloc d'origine ; la fosse tournée à la rotation du plan sort comme sans angle, octet pour octet */
  const d5 = doc({o: [['F', 'fosse', 0, 0], ['D', 'exutoire', 10, 0, {nom: 'Mare', ab: 'MA'}], ['G', 'regard', 20, 0, {a: 45}], ['C', 'caniveau', 30, 0, {a: 60}],
    ['W', 'wc', 40, 0, {a: 50}], ['E', 'fosse', 50, 0, {a: 30}]]}); d5.rot = R30;
  const d5b = copie(d5); delete d5b.el.find(e => e.id === 'E').p.a;
  const x5 = dxf(d5), b5 = blocsDxf(x5.texte), x5b = dxf(d5b), a50 = b5.L.filter(n => textes(b5.B[n]).some(q => '50' in q.c));
  const n5 = ['F', 'D', 'G', 'C', 'W', 'E'].map(id => { const i = ins(x5, d5, id); return i ? i.c['2'] : '?'; });
  R.ok(b5.L.join() === 'VEDE_FOSSE,VEDE_EXUTOIRE_MA,VEDE_REGARD,VEDE_CANIVEAU,VEDE_WC' && !a50.length && n5.join() === 'VEDE_FOSSE,VEDE_EXUTOIRE_MA,VEDE_REGARD,VEDE_CANIVEAU,VEDE_WC,VEDE_FOSSE'
    && x5.texte === x5b.texte,
    'lettres, DXF, témoin : sans lettres tournées, les blocs d\'origine seuls, sans angle de TEXT, et la fosse tournée à la rotation du plan sort comme sans angle (blocs '
    + b5.L.join(', ') + ' ; INSERT ' + n5.join(', ') + (a50.length ? ' ; TEXT avec angle : ' + a50.join(', ') : '') + ' ; ' + (x5.texte === x5b.texte ? 'sortie identique' : 'sorties différentes') + ')');
  /* 6. relu par l'import de l'application (VCroquis.lireDxf) : sans erreur ni entité ignorée ; chaque « FS » et « MA » à la place de son
     symbole, à la rotation du plan (comme les étiquettes), de même hauteur, calque et couleur que celui de son jumeau jamais tourné */
  const lus = (d, J) => {
    const r = sur(() => W.lireDxf(Buffer.from(W.ecrireDxf(copie(d))))); if (typeof r === 'string') return r;
    const ign = Object.keys(r.ignores || {}); if (ign.length) return 'ignorés : ' + ign.join(', ');
    const rotD = (d.rot || 0) * DEG, A = [];
    const txt = id => { const e = d.el.find(q => q.id === id), T = r.textes.filter(t => Math.abs(t.x - e.x) < 1e-6 && Math.abs(t.y - e.y) < 1e-6); return T.length === 1 ? T[0] : null; };
    for (const [id, j, s] of J){
      const t = txt(id), tj = txt(j), a = t ? mod(t.r * DEG - rotD) : NaN;
      if (!t || !tj) return id + ' : texte absent ou double';
      if (t.t !== s || !(Math.min(a, 360 - a) < 1e-6) || Math.abs(t.h - tj.h) > 1e-9 || t.lay !== tj.lay || t.aci !== tj.aci || String(t.rgb) !== String(tj.rgb))
        return id + ' : « ' + t.t + ' » à ' + pr(mod(t.r * DEG)) + '°, hauteur ' + pr(t.h) + ', ' + t.lay + ' (' + j + ' : ' + pr(mod(tj.r * DEG)) + '°, hauteur ' + pr(tj.h) + ', ' + tj.lay + ')';
      A.push(id + ' « ' + t.t + ' » à ' + pr(mod(t.r * DEG)) + '°');
    }
    return A;
  };
  const d6 = doc({o: [['F1', 'fosse', 0, 0, {a: 75}], ['F2', 'fosse', 10, 0, {a: 75}], ['F3', 'fosse', 20, 0, {a: 120}], ['F4', 'fosse', 30, 0], ['F5', 'fosse', 40, 0, {a: 75.3}],
    ['D1', 'exutoire', 50, 0, {nom: 'Mare', ab: 'MA', a: 200}], ['D0', 'exutoire', 60, 0, {nom: 'Mare', ab: 'MA'}]]}); d6.rot = R30;
  const d7 = doc({o: [['F1', 'fosse', 0, 0, {a: 90}], ['F0', 'fosse', 10, 0]]});
  const l6 = lus(d6, [['F1', 'F4', 'FS'], ['F2', 'F4', 'FS'], ['F3', 'F4', 'FS'], ['F5', 'F4', 'FS'], ['F4', 'F4', 'FS'], ['D1', 'D0', 'MA'], ['D0', 'D0', 'MA']]), l7 = lus(d7, [['F1', 'F0', 'FS'], ['F0', 'F0', 'FS']]);
  R.ok(Array.isArray(l6) && Array.isArray(l7),
    'lettres, import : le DXF se relit par VCroquis.lireDxf sans erreur ni entité ignorée, chaque « FS » et « MA » à la place de son symbole, à la rotation du plan, même hauteur, calque et couleur que sur un symbole jamais tourné (plan tourné de 30° : '
    + (Array.isArray(l6) ? l6.join(', ') : l6) + ' ; plan droit : ' + (Array.isArray(l7) ? l7.join(', ') : l7) + ' ; avant : à l\'angle de l\'INSERT)');
}
/* --- Contenu du DXF d'export (m253, D5) : trait de rappel, couleur « plusieurs réseaux », largeur des collecteurs, textes ; signes et unité (m259) --- */
async function contenuDxf(){
  const CH = require('./charger.js'), ch = CH.charger({pdf: true}), W = ch.V, {dxf, pdf} = CH.rendus(ch), doc = CH.doc, RD = Math.PI / 180;
  const ent = (x, type, cal) => x.ents.filter(q => q.type === type && (!cal || q.cal === cal)), pr = v => +(+v).toFixed(3);
  /* lecture stricte d'un R12 : paires code et valeur (commentaires, code 999, passés), sections, calques, types de ligne et blocs déclarés,
     coordonnées écrites, polylignes d'au moins deux sommets, textes de 1 à 255 caractères, « EOF » à la fin ; '' si tout est juste */
  const strict = texte => {
    const L = texte.split('\n'), P = [], dec = {LAYER: [], LTYPE: [], STYLE: [], BLOCK: []}; if (L.pop() !== '' || L.length % 2) return 'nombre de lignes';
    for (let i = 0; i < L.length; i += 2){ if (!/^ {0,2}\d{1,3}$/.test(L[i]) || L[i].length < 3) return 'code « ' + L[i] + ' »'; if (+L[i] !== 999) P.push([+L[i], L[i + 1]]); }
    if (P[P.length - 1].join() !== '0,EOF' || P.filter(p => p[0] === 0 && p[1] === 'SECTION').length !== P.filter(p => p[0] === 0 && p[1] === 'ENDSEC').length) return 'sections ou fin';
    const E = []; let sec = ''; P.forEach(p => { if (p[0] === 0) E.push({t: p[1], sec, P: []}); else { if (E[E.length - 1].t === 'SECTION') sec = p[1]; E[E.length - 1].P.push(p); } });
    const v = (e, c) => (e.P.find(p => p[0] === c) || [])[1]; E.forEach(e => { if (dec[e.t] && (e.sec === 'TABLES' || e.sec === 'BLOCKS')) dec[e.t].push(v(e, 2)); });
    let n = 0;
    for (const e of E.filter(q => q.sec === 'ENTITIES' || q.sec === 'BLOCKS')){
      if (/^(SECTION|ENDSEC|EOF)$/.test(e.t)) continue;
      if (dec.LAYER.indexOf(v(e, 8)) < 0) return e.t + ' : calque ' + v(e, 8);
      if (v(e, 6) !== undefined && dec.LTYPE.indexOf(v(e, 6)) < 0) return e.t + ' : type de ligne ' + v(e, 6);
      if (e.P.some(p => p[0] >= 10 && p[0] < 60 && !/^-?\d+\.\d+$/.test(p[1]))) return e.t + ' : nombre ' + e.P.map(p => p.join(' ')).join(' ; ');
      if (e.t === 'INSERT' && dec.BLOCK.indexOf(v(e, 2)) < 0) return 'bloc ' + v(e, 2);
      if (e.t === 'TEXT' && (!(v(e, 1) || '').trim() || v(e, 1).length > 255)) return 'TEXT de ' + (v(e, 1) || '').length + ' caractères';
      if (e.t === 'POLYLINE') n = 0; if (e.t === 'VERTEX') n++; if (e.t === 'SEQEND' && n < 2) return 'polyligne de ' + n + ' sommet';
    }
    return '';
  };
  /* 1. trait de rappel : étiquettes posées à la main (écarts en mm du papier, au 1/100) ; même nombre de traits qu'au plan PDF, de même
     longueur et de même direction, du bord du symbole vers son étiquette, sur le calque et de la couleur du texte */
  const SY = ['descente', 'regard', 'puits', 'fosse', 'evier', 'boite'].map((t, i) => ['o' + i, t, 8 * i, 0]);
  const PL = [['loin, en haut', [10, 32], 6], ['en biais, dessous', [-14, -20], 6], ['à droite', [30, 0], 6], ['contre le symbole', [1, 3], 0]];
  for (const [u, nu, rot] of [[1, 'mètres', 0], [1, 'mètres', 30], [.001, 'millimètres', 30], [1000, 'kilomètres', 0]]) for (const [nom, [mx, my], nb] of PL){
    const d = doc({o: SY}); d.echelle = 100; d.u = u; d.rot = rot * RD; d.origine = {x: 1700000 / u, y: 8200000 / u}; d.el.forEach(e => { e.lab = {dx: mx / 10, dy: my / 10, E: 100}; });
    const x = dxf(d), p = await pdf(d, {}), A = ent(x, 'LINE', 'VEDE-ETIQUETTES'), T = ent(x, 'TEXT', 'VEDE-ETIQUETTES'), larg = p.traits.map((t, i) => /\/0?\.15$/.test(t) && !/^215,220,224/.test(t) ? i : -1).filter(i => i >= 0);
    const vec = (a, b, k, s, r) => { const X = (b.x - a.x) * k, Y = (b.y - a.y) * k * s; return [X * Math.cos(r) + Y * Math.sin(r), -X * Math.sin(r) + Y * Math.cos(r)]; };
    const D = A.map(q => vec(q.a, q.b, u * 10, 1, rot * RD)), F = p.formes.filter((f, i) => larg.indexOf(i) >= 0 && f.pts.length === 2 && !f.ferme).map(f => vec(f.pts[0], f.pts[1], 1, -1, 0));
    const tol = Math.max(.02, 20 * u / 1e4), ec = D.map(a => F.length ? Math.min(...F.map(b => Math.hypot(a[0] - b[0], a[1] - b[1]))) : 1e9);
    /* départ au bord du symbole, vers le texte ; couleur du texte */
    const bon = A.every(q => { const e = d.el.find(o => Math.hypot(q.a.x * u - d.origine.x * u - o.x, q.a.y * u - d.origine.y * u - o.y) < .4); if (!e) return false;
      const t = T.find(z => Math.hypot(z.b.x * u - d.origine.x * u - e.x, z.b.y * u - d.origine.y * u - e.y) < Math.hypot(mx, my) / 10 + .1); return !!t && t.c['62'] === q.c['62']; });
    R.ok(!p.err.length && A.length === nb && F.length === nb && T.length >= SY.length && ec.every(v => v < tol) && bon && !strict(x.texte),
      'contenu du DXF : six symboles, étiquette ' + nom + ' (dessin en ' + nu + ', plan tourné de ' + rot + '°) : ' + nb + ' traits de rappel, ceux du plan PDF, sur le calque des étiquettes et de la couleur du texte (DXF '
      + A.length + ', PDF ' + F.length + ', écart ' + pr(Math.max(0, ...ec)) + ' mm au plus ; ' + (strict(x.texte) || 'relecture stricte juste') + (p.err.length ? ' ; ' + p.err[0] : '') + ')');
  }
  /* étiquette masquée, étiquette d'un tuyau et texte libre : pas de trait, comme au plan PDF */
  const d1 = doc({o: [['w', 'wc', 0, 0], ['r', 'regard', 8, 0]], l: [['t', 'tr', '', 'existant', ['w', 'r']]]}); d1.echelle = 100; d1.el[2].lab = {dx: 0, dy: 4, E: 100}; d1.el.push({id: 'x', k: 'tx', x: 3, y: -3, txt: 'Repère fictif', p: {}, decal: {dx: 3, dy: 3, E: 100}});
  R.ok(!ent(dxf(d1), 'LINE', 'VEDE-ETIQUETTES').length && ent(dxf(d1), 'TEXT').length > 0, 'contenu du DXF, témoin : étiquettes masquées, étiquette d\'un tuyau, texte libre : aucun trait de rappel');

  /* 2. couleur des tuyaux : « plusieurs réseaux » de la couleur du plan, comme son regard ; les autres suivent leur calque, comme avant */
  const d2 = doc({o: [['w', 'wc', 0, 0], ['de', 'descente', 0, 4], ['r', 'regard', 8, 2], ['j1', 'jonction', 14, 2], ['j2', 'jonction', 16, 6], ['k', 'wc', 0, 12], ['q', 'regard', 6, 12], ['i1', 'regard', 0, 20], ['i2', 'regard', 6, 20]],
    l: [['c1', 'col', 'EU', 'existant', [[14, -6], 'j1', [14, 10]]], ['c2', 'col', 'EP', 'existant', [[16, -6], 'j2', [16, 10]]], ['a', 'tr', '', 'existant', ['w', 'r']], ['b', 'tr', '', 'existant', ['de', 'r']],
      ['m', 'tr', '', 'existant', ['r', 'j1']], ['m2', 'tr', '', 'existant', ['r', 'j2']], ['e', 'tr', '', 'existant', ['k', 'q']], ['i', 'tr', '', 'existant', ['i1', 'i2']], ['p', 'tr', 'EU', 'projet', [[0, 30], [6, 30]]], ['s', 'tr', 'EP', 'supprimer', [[0, 32], [6, 32]]]]});
  const an2 = W.analyser(copie(d2), 'edl'), x2 = dxf(d2), RESEAU = {EU: ['VEDE-EU'], EP: ['VEDE-EP'], UN: ['VEDE-UNITAIRE'], INC: ['VEDE-RESEAU-A-PRECISER'], MIX: ['VEDE-RESEAU-A-PRECISER', String(W.RES.MIX.aci)]};
  const pl = id => { const v = d2.el.find(e => e.id === id).v; return ent(x2, 'POLYLINE').find(q => q.sommets.length === v.length && q.sommets.every((s, i) => Math.hypot(s.x - v[i].x, s.y - v[i].y) < 1e-3)); };
  const res2 = ['a', 'b', 'm', 'm2', 'e', 'i'].map(id => [id, W.resLigne(d2.el.find(e => e.id === id), an2), pl(id)]), insR = ent(x2, 'INSERT').find(q => Math.hypot(q.a.x - 8, q.a.y - 2) < 1e-3);
  const faux2 = res2.filter(([, r, q]) => !q || !RESEAU[r] || q.cal !== RESEAU[r][0] || q.c['62'] !== RESEAU[r][1]).map(([id, r, q]) => id + ' ' + r + ' : ' + (q ? q.cal + ' ' + q.c['62'] : 'absent'));
  R.ok(!faux2.length && res2.some(q => q[1] === 'MIX') && insR && insR.c['62'] === String(W.RES.MIX.aci) && pl('p').c['62'] === undefined && pl('s').c['62'] === String(W.RES.EP.aci),
    'contenu du DXF : un tuyau « plusieurs réseaux » a la couleur ' + W.RES.MIX.aci + ' du plan, comme son regard (avant : le gris du calque « à préciser ») ; les autres suivent leur calque, un tuyau « à supprimer » garde la couleur de son réseau ('
    + (faux2.join(', ') || res2.map(q => q[0] + ' ' + q[1]).join(', ')) + ' ; regard ' + (insR ? insR.c['62'] : 'absent') + ')');

  /* 3. largeur des collecteurs : 0,6 mm du papier, dans l'unité du dessin */
  [[1, 'mètres'], [.001, 'millimètres'], [.01, 'centimètres'], [1000, 'kilomètres'], [.3048, 'pieds']].forEach(([u, nu]) => {
    const d = doc({l: [['c', 'col', 'EU', 'existant', [[0, 0], [20, 0]]]]}); d.u = u; d.echelle = 200; const x = dxf(d), c = ent(x, 'POLYLINE', 'VEDE-COLLECTEURS')[0] || {c: {}, sommets: []};
    const L = c.sommets.length ? Math.hypot(c.sommets[1].x - c.sommets[0].x, c.sommets[1].y - c.sommets[0].y) * u : 0;
    R.ok(Math.abs(+c.c['40'] * u - .12) < 1e-3 && c.c['40'] === c.c['41'] && Math.abs(L - 20) < .2 && !strict(x.texte), 'contenu du DXF : collecteur de 20 m au 1/200, dessin en ' + nu + ' : 0,12 m de large (écrit ' + c.c['40'] + ', soit ' + pr(+c.c['40'] * u) + ' m ; ' + (strict(x.texte) || 'relecture stricte juste') + ')');
  });

  /* 4. textes : ni TEXT vide ni TEXT de plus de 255 caractères écrits (° : « %%d ») ; tous les mots, l'un sous l'autre */
  const lib = txt => { const d = doc({}); d.echelle = 200; d.el.push({id: 'x', k: 'tx', x: 5, y: 5, txt, p: {}}); return dxf(d); };
  const lus = x => ent(x, 'TEXT', 'VEDE-ANNOTATIONS').map(q => ({t: q.c['1'], x: q.b.x, y: q.b.y, h: +q.c['40']}));
  const mots = n => Array.from({length: n}, (_, i) => 'mot' + (i % 7 ? i : i + '°')).join(' '), clair = s => s.replace(/%%d/g, '°');
  const h = 2.5 * .72 * .2, pas = h * 1.6;
  [['texte de 40 mots', mots(40)], ['texte de 120 mots', mots(120)], ['texte de 300 mots sur deux lignes', mots(150) + '\n' + mots(150)]].forEach(([nom, s]) => {
    const x = lib(s), T = lus(x), n = T.length, y = T.map(q => q.y), ecarts = y.slice(1).map((v, i) => y[i] - v);
    R.ok(T.map(q => clair(q.t)).join(' ') === s.replace('\n', ' ') && T.every(q => q.t.length <= 255) && T.every(q => Math.abs(q.x - 5) < 1e-3) && ecarts.every(v => Math.abs(v - pas) < 2e-3) && Math.abs((y[0] + y[n - 1]) / 2 - 5) < 2e-3 && (s.length > 255 || n === 1) && !strict(x.texte),
      'contenu du DXF : ' + nom + ' : ' + n + ' TEXT de 255 caractères au plus, coupés entre deux mots, l\'un sous l\'autre, centrés sur le point, tous les mots (' + T.map(q => q.t.length).join(', ') + ')');
  });
  const x5 = lib('°'.repeat(300)), T5 = lus(x5);
  R.ok(clair(T5.map(q => q.t).join('')) === '°'.repeat(300) && T5.every(q => /^(%%d)+$/.test(q.t)) && !strict(x5.texte), 'contenu du DXF : un seul « mot » de 300 signes « ° » : coupé sans couper « %%d » (' + T5.map(q => q.t.length).join(', ') + ')');
  const x6 = lib('Haut\n\n   \nBas'), T6 = lus(x6);
  R.ok(T6.map(q => q.t).join() === 'Haut,Bas' && Math.abs(T6[0].y - T6[1].y - 3 * pas) < 2e-3 && Math.abs((T6[0].y + T6[1].y) / 2 - 5) < 2e-3 && !strict(x6.texte), 'contenu du DXF : lignes vides ou faites d\'espaces : pas de TEXT vide, les autres lignes à leur place (' + T6.map(q => q.t + ' à ' + pr(q.y)).join(', ') + ')');
  /* relu par l'application : rien d'ignoré, fichier complet, autant de textes et de traits */
  const b = W.lireDxf(Buffer.from(W.ecrireDxf(copie(d2)))); R.ok(!Object.keys(b.ignores).length && !b.incomplet && b.u === 1 && !b.uIgnore && b.textes.length >= ent(x2, 'TEXT').length, 'contenu du DXF : relu par l\'application sans rien d\'ignoré, complet, en mètres');

  /* 5. signes (m259) : ce que Windows-1252 n'a pas est écrit comme au plan PDF (pdfTxt ; sur un symbole : pdfNu), jamais « ? » ; étiquette,
     texte libre et abréviation ; textes décodés des octets écrits */
  const w1252 = new TextDecoder('windows-1252'), ecrits = d => { const L = w1252.decode(W.ecrireDxf(copie(d))).split('\r\n'), T = []; let e = ''; for (let i = 0; i + 1 < L.length; i += 2){ if (+L[i] === 0) e = L[i + 1]; else if (+L[i] === 1 && e === 'TEXT') T.push(L[i + 1]); } return T; };
  const libre = txt => { const d = doc({}); d.el.push({id: 'x', k: 'tx', x: 5, y: 5, txt, p: {}}); return d; }, etiq = txt => { const d = doc({o: [['r', 'regard', 0, 0, {etiq: txt}]]}); d.el[0].lab = {dx: 1, dy: 1, E: 100}; return d; };
  const plan = s => W.pdfTxt(s).replace(/Ø/g, '%%c').replace(/°/g, '%%d').replace(/±/g, '%%p');
  const SIGNES = [['Chute ≤ 2 cm', 'Chute <= 2 cm'], ['Pente ≥ 2 %', 'Pente >= 2 %'], ['EU → rue', 'EU -> rue'], ['PVC ⌀100', 'PVC %%c100'], ['À ≈ 2 m', 'À environ 2 m'], ['−0,80', '-0,80'], ['amiante‑ciment, ⅔ du mur', 'amiante-ciment, 2/3 du mur'],
    ['e\u0301te\u0301, Łódź', 'été, Lódz'], ['clé 😀 au voisin', 'clé au voisin']];
  SIGNES.forEach(([s, v]) => { const a = ecrits(etiq(s)), b = ecrits(libre(s)); R.ok(a.join() === v && b.join() === v && plan(s) === v && !strict(dxf(libre(s)).texte), 'signes du DXF : « ' + s + ' » : « ' + v + ' », comme au plan PDF (étiquette « ' + a.join() + ' », texte libre « ' + b.join() + ' »)'); });
  const dest = ab => { const d = doc({o: [['e', 'exutoire', 0, 0, {nom: 'Fossé ≤ fictif', ab}], ['a', 'autre_eu', 9, 0, {nom: 'Appareil ≤ fictif', ab}]]}); return ecrits(d); };
  const AB = [['B≈', 'B~'], ['B↑', 'B'], ['B→', 'B->'], ['Bé', 'Bé'], ['B°', 'B%%d']];
  AB.forEach(([ab, v]) => { const T = dest(ab), P = T.filter(t => t.length < 5); R.ok(P.length === 2 && P.every(t => t === v), 'signes du DXF : abréviation « ' + ab + ' » d\'une destination et d\'un autre appareil : « ' + v + ' » sur le symbole, comme au plan (' + P.join(', ') + ')'); });
  /* étiquette commune de cinq appareils : leurs lettres, celles du symbole, jamais des mots ; « ‰ », de Windows-1252, y reste comme sur le symbole */
  const commune = ab => { const d = doc({o: ['wc', 'evier', 'lavevaisselle', 'lavelinge', 'autre_eu'].map((t, i) => [t, t, i * 2, 0, i ? {nom: 'Bassin fictif', ab, etiqAvec: 'wc'} : {}])}); d.el[0].lab = null; return ecrits(d); };
  AB.concat([['B≠', 'B='], ['B‰', 'B‰']]).forEach(([ab, v]) => { const T = commune(ab); R.ok(T.filter(t => t === v).length === 1 && T.filter(t => t.length > 5).join() === 'Év, WC, LV, LL, ' + v, 'signes du DXF : abréviation « ' + ab + ' » dans l\'étiquette commune de cinq appareils : « ' + v + ' », comme sur le symbole (' + T.join(' | ') + ')'); });
  const x7 = libre('😀\n≤'), x8 = ecrits(libre('≤ '.repeat(200).trim()));
  R.ok(ecrits(x7).join() === '<=' && !strict(dxf(x7).texte), 'signes du DXF : une ligne faite d\'un seul émoji : pas de TEXT (' + ecrits(x7).join(', ') + ')');
  R.ok(x8.every(t => t.length <= 255) && x8.length > 1 && x8.join(' ') === '<= '.repeat(200).trim(), 'signes du DXF : 200 « ≤ » : coupés après le remplacement, 255 caractères au plus (' + x8.map(t => t.length).join(', ') + ')');
  /* témoin : les 218 signes de Windows-1252, « ‰ » et « ™ » compris, que la police du plan n'a pas, écrits comme avant m259 */
  const tous = Array.from({length: 256}, (_, i) => i).filter(i => i > 31 && [127, 129, 141, 143, 144, 157].indexOf(i) < 0).map(i => w1252.decode(Uint8Array.of(i))).join(''), lu = ecrits(libre('«' + tous + '»\tfin')).join('|');
  R.ok(tous.length === 218 && lu === '«' + tous.replace('Ø', '%%c').replace('°', '%%d').replace('±', '%%p').replace('\u00a0', ' ') + '»\tfin', 'signes du DXF, témoin : les 218 signes de Windows-1252 et la tabulation écrits tels quels (« Ø » : « %%c », « ° » : « %%d », « ± » : « %%p »)');

  /* 6. unité (m259) : un dessin qui n'est pas en mètres la dit en tête du fichier (commentaire, code 999), et l'application la relit : fond d'un
     croquis neuf et réseaux du même croquis à leur place et à leur taille ; en mètres, rien d'ajouté */
  const UN = [[1, 6, 'mètres'], [.001, 4, 'millimètres'], [.01, 5, 'centimètres'], [.1, 14, 'décimètres'], [1000, 7, 'kilomètres'], [.3048, 2, 'pieds'], [.0254, 1, 'pouces'], [.9144, 10, 'yards'], [1609.344, 3, 'miles']];
  const planU = (u, ins, x, y) => { const L = [0, 'SECTION', 2, 'HEADER', 9, '$INSUNITS', 70, ins, 0, 'ENDSEC', 0, 'SECTION', 2, 'ENTITIES'], q = v => (v / u).toFixed(8);
    [[-30, -30, 30, -30], [30, -30, 30, 30], [30, 30, -30, 30], [-30, 30, -30, -30]].forEach(s => L.push(0, 'LINE', 8, 'BATI', 10, q(x + s[0]), 20, q(y + s[1]), 11, q(x + s[2]), 21, q(y + s[3]))); return Buffer.from(L.concat(0, 'ENDSEC', 0, 'EOF').join('\r\n') + '\r\n'); };
  const lire = (o, f) => { try { return f(o); } catch (e){ return {err: e.message}; } }, emp = f => f.err ? [f.err] : [f.origine.x * f.u + f.bbox[0], f.origine.y * f.u + f.bbox[1], f.origine.x * f.u + f.bbox[2], f.origine.y * f.u + f.bbox[3]], ecart = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
  for (const [lieu, x, y] of [['local', 40, 60], ['CC49', 1700000, 8200000]]) for (const [u, ins, nu] of UN){
    const f = W.lireFondDxf(planU(u, ins, x, y), 'plan fictif'), d = doc({o: [['w', 'wc', -4, 0], ['r', 'regard', 0, 2], ['b', 'boite', 5, 2]], l: [['t', 'tr', 'EU', '', ['w', 'r']], ['s', 'tr', 'EU', '', ['r', 'b']]]});
    const cx = x - f.origine.x * f.u, cy = y - f.origine.y * f.u; d.u = f.u; d.origine = f.origine; d.echelle = 100; d.el.forEach(e => (e.v || [e]).forEach(p => { p.x += cx; p.y += cy; }));
    const enM = W.lireFondDxf(W.ecrireDxf(Object.assign(copie(d), {u: 1, origine: {x: f.origine.x * u, y: f.origine.y * u}})), 'x'), vrai = emp(enM);
    const oct = W.ecrireDxf(copie(d)), txt = w1252.decode(oct), tete = /^999\r\n(.*)\r\n/.exec(txt), n = lire(oct, o => W.lireFondDxf(o, 'x')), r = lire(oct, o => W.lireReseau(o, 'x', f)), de = r.err ? null : W.decalageFond(r, d);
    const enF = n.err ? 1e9 : ecart(emp(n), vrai), enR = de ? ecart([r.bbox[0] + de.x, r.bbox[1] + de.y, r.bbox[2] + de.x, r.bbox[3] + de.y], vrai.map((v, i) => v - (i % 2 ? f.origine.y : f.origine.x) * u)) : 1e9;
    R.ok(f.u === u && n.u === u && !n.uIgnore && enF < .02 && enR < .02 && !strict(txt.replace(/\r/g, '')) && (tete ? u !== 1 && tete[1] === 'VEDE Terrain : 1 unite = ' + u + ' m' : u === 1) && /^(999\r\n.*\r\n)? {2}0\r\nSECTION\r\n/.test(txt),
      'unité du DXF : croquis sur un plan en ' + nu + ' (' + lieu + ') : ' + (u === 1 ? 'aucun commentaire' : 'unité dite en tête') + ', export relu en fond et en réseaux à sa place et à sa taille (' + (tete ? '« ' + tete[1] + ' »' : 'pas de commentaire') + ' ; lu ' + (n.err || n.u) + ' m par unité ; écart du fond ' + pr(enF) + ' m, des réseaux ' + (r.err || (de ? pr(enR) + ' m' : 'refusés')) + ')');
  }
  /* témoins : sans ce commentaire (export d'avant), avec celui d'un autre logiciel, ou plus loin que la première ligne : lu comme avant */
  const dm = doc({o: [['w', 'wc', 0, 0], ['r', 'regard', 9, 0]]}); dm.u = .001; dm.origine = {x: 5e6, y: 3e6}; const mm = w1252.decode(W.ecrireDxf(dm)).replace(/^999\r\n.*\r\n/, ''), DIT = 'VEDE Terrain : 1 unite = 0.001 m';
  const relu = t => { const f = W.lireDxf(Buffer.from(t, 'latin1')); return f.u + (f.uIgnore ? ' ignorée' : ''); }, INS = '  9\r\n$INSUNITS\r\n 70\r\n4\r\n';
  [['sans commentaire', mm, '1'], ['commentaire d\'un autre logiciel', '999\r\ndxflib 3.26.4.0\r\n' + mm, '1'], ['commentaire de l\'unité ailleurs qu\'en tête', mm.replace('$INSBASE', '$INSBASE\r\n999\r\n' + DIT), '1'], ['unité nulle', '999\r\n' + DIT.replace('0.001', '0') + '\r\n' + mm, '1'],
    ['autre logiciel, annoncé en millimètres', '999\r\ndxflib 3.26.4.0\r\n' + mm.replace('  9\r\n$INSBASE', INS + '  9\r\n$INSBASE'), '0.001']].forEach(([nom, t, v]) => { const l = relu(t); R.ok(l === v, 'unité du DXF, témoin : ' + nom + ' : lu comme avant (' + l + ' m par unité)'); });
}
pivot().catch(e => R.ok(false, 'disque : exception : ' + e.message + ' ' + (e.stack || '').split('\n')[1])).then(() => {
  try { lettresDxf(); } catch (e){ R.ok(false, 'lettres : exception : ' + e.message + ' ' + (e.stack || '').split('\n')[1]); }
}).then(() => contenuDxf()).catch(e => R.ok(false, 'contenu du DXF : exception : ' + e.message + ' ' + (e.stack || '').split('\n')[1])).then(() => R.fin());
