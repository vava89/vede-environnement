// Aperçu du plan (lecture seule : m168 ; déplacer : m170 ; feuille : m172 et m173 ; échelle : m174 ; « Espacer » : m181 ; A5 à A8,
// A18, A21 et A23 de la conception de l'aperçu), dans Chromium : données fictives, fond fictif de VCroquis.demoDxf(), croquis de
// démonstration ou dessins construits ici.
// L'aperçu s'ouvre par le vrai chemin (panneau Sorties, toucher « Aperçu du plan », fin du calcul attendue sur aria-busy). Contrôles :
// a : surcouche (pas une .vc-modal), rôle et nom, titre, focus sur « Fermer », S.pp, bouton en tête de Sorties, calcul signalé par aria-busy ;
// b : rendu lu par getImageData (pixels sombres dans la boîte d'une étiquette, aucun dans un coin de la zone, hors de la page) ;
// c : livrable : ordres de la page 1 relevés = ordres que sortie('pdfEdl') ou sortie('pdfAvp') donne au vrai jsPDF (espion du constructeur,
//     premier niveau, nombres à 1e-9 ; en cas d'écart, la méthode et le rang seulement : le logo de l'hôte est une image base64 d'index.html) ;
//     bouton « PDF » ; fraîcheur après un changement du croquis ;
// d : compteur (aucun, 1, plusieurs chevauchements ; coupés par le cadre ; m178 : une étiquette posée d'office près d'un objet hors du
//     cadre, que le cadre masque en entier, n'est pas comptée, dessin horsPage ; m179 : la bulle posée d'office d'un tronçon qui se voit
//     en partie, son ancre hors du cadre, est comptée coupée et « › » la choisit, dessin tronconCourt (depuis m198 : vu sur moins de 2 cm ;
//     vu sur 2 cm au moins, dessin troncon, sa bulle se pose sur ce morceau, « Aucun chevauchement ») ; m180 : un regard tourné de 45°, son
//     étiquette placée à la main face à un coin, à 2,0 mm de son centre, est compté par sa forme réelle, tournée (« 1 chevauchement ») ;
//     « › » choisit l'étiquette, le contour de la forme se dessine, sa boîte va à 2,413 mm du centre, dessin regard45) ; « ‹ » et « › »
//     désactivés sans entrée ;
// e : parcours « ‹ › » dans l'ordre de lecture (de haut en bas, puis de gauche à droite, à 0,1 mm ; dessin « lecture », où il diffère de
//     celui du moteur, de l'ordre sans l'arrondi et de celui du centre du seul déplaçable), en boucle ; à chaque pas, la vue « × 2 » centrée
//     sur l'entrée (depuis « Page », × 4 ou la molette ; au bord de la page pour une étiquette qui en sort), son déplaçable choisi (entre deux
//     étiquettes, celle du dessus), seul marqué plus fort ; un toucher reprend la main ; après « › », un toucher au même endroit qu'avant est
//     un premier toucher ; textes de la ligne d'info, noms (étiquette, symbole par son libellé, rose du nord, bulle) ; m178 (question 11.5,
//     option a) : « Replacer » d'une étiquette placée à la main hors du cadre la rend ignorée (sans forme, hors du parcours, toujours
//     choisie, « · hors du cadre, comme son objet »), « Annuler » la rend coupée ;
// f : zoom (puces, molette bornée à 1 et 8, pince, déplacement au doigt borné, double toucher dans le vide ; un toucher après un glissé
//     n'en fait pas un ; trois doigts : lever un doigt de la pince la finit) ;
// g : surlignage orange (A17) : éléments en cause entourés dès l'ouverture (trait plein, pointillé si coupé), l'élément choisi plus fort
//     (épaisseur du trait) ; choix au toucher (étiquette, étiquette dessous au toucher suivant, double toucher, toucher dans le vide) ;
//     hauteur de la ligne d'info et échelle de la page gardées quand le texte s'allonge (1024 × 768) ;
// h : repères (tirets du cadre utile, aplat des zones réservées), échelle, bandeau du cadre (plan affiché seulement) ;
// i : clavier (Tab et Maj+Tab restent dans l'aperçu, aria-modal, reste de l'éditeur inerte ; Échap de l'hôte, Suppr, Entrée, Ctrl+Z), garde
//     de « Fermer » au-dessus de « Retour », ouvrir(), rien d'écrit à la fermeture ;
// j : gardes : croquis désactivé (pas d'éditeur, nulle part « Aperçu du plan ») ; jsPDF absent (message, pas de surcouche) ;
// k : positions propres à chaque plan (m169 ; P2, 1re partie), dans l'éditeur, sur des dessins construits : objet supprimé (Suppr), plan
//     tourné, statut « Projet », type changé, avec Ctrl+Z et Ctrl+Maj+Z ; ménage à la réouverture du croquis ; texte libre décalé à l'écran
//     (zone et toucher) ; garde : fermer puis rouvrir le croquis garde doc.plans et e.decal ;
// l : déplacer (m170 ; P2, 2e partie) : étiquette, bulle ou texte glissé au doigt ou à la souris, imprimé par le PDF là où on l'a lâché
//     (ramené dans le cadre ; positions relevées, et textes du vrai jsPDF espionné) ; pendant le glissé, la page sans lui et lui seul sur
//     le canevas de saisie ; les marques que le lâcher fait bouger entourées de bleu un instant ; dossier à projet (toast du gel une fois,
//     avant-projet inchangé, lâcher sur l'avant-projet seul) ; « Annuler » et « Rétablir » de l'aperçu (boutons, Ctrl+Z, Ctrl+Maj+Z,
//     garde d'identité, tracé du croquis jamais défait ; l'objet choisi et la saisie en cours du croquis gardés), « Annuler » du croquis
//     après « Fermer » ; abandons (second doigt, pointercancel, Échap, fenêtre redimensionnée) ; toast de la première ouverture
//     (navigateur à part) ; toast de « Replacer toutes les étiquettes » ; constat signé inchangé ; gardes de m168 : glissé de la page hors
//     de portée des marques, toucher de 3 px à la souris.
// m : feuille (m172 ; P2, 3e partie ; A7) : voisine de la zone, jamais dedans (la zone garde sa taille) ; un toucher sur une étiquette, une
//     bulle ou un texte ouvre sa feuille (titre, comment il est placé, du côté opposé à l'élément) ; « Replacer », « Affichée » et « Masquée »,
//     un pas chacun, que « Annuler » et « Rétablir » de l'aperçu défont et refont ; « Masquées (n) » et sa liste ; « ⋯ » : « Replacer toutes
//     les étiquettes de ce plan » et « Reprendre les positions de l'état des lieux », après leur dialogue ; dossier à projet (toast du gel
//     une fois par ouverture, « Comme l'état des lieux ») ; bulle et texte ; fermetures (vide, « × », Échap, changement de plan) et « ‹ › » ;
//     rien pendant un calcul ou un déplacement ; Tab et focus. i : la puce « Échelle » (m174), après « ⋯ », est le dernier bouton du tour.
// n : place de la feuille (m173 ; M5 de la relecture de m172), fenêtre de 600 × 500 : après un toucher et à chaque « ‹ › », la feuille
//     ne recouvre pas son élément (premier coin libre : en haut du côté opposé, en haut de l'autre côté, puis en bas) ; à × 2, la vue
//     glisse de ce que rend VCroquis.placeFeuille ; à × 1, et après un toucher, le coin qui le recouvre le moins, sans glisser (fin d'un
//     calcul comprise) ; rien pendant un geste (glissé, pince, molette) ni après une puce de zoom ; « Replacer » ; liste et « ⋯ » en haut
//     à droite ; fenêtre ramenée de 1280 × 800 à 600 × 500 ; double toucher sur un élément ; n11 (C1 de la relecture de m173) : le clic
//     qui suit le toucher qui ouvre la feuille sous le doigt ne presse aucun de ses boutons (toucher, double toucher et double clic de
//     souris, ces deux-là avec le message de la garde de la feuille, texte long à × 2, point de la boîte de toucher au-dessus de
//     l'élément, toucher suivi d'un rendu de 700 ms), le focus hors de la feuille, mais un second toucher 800 ms après le premier, ou à
//     30 px, et la touche Entrée agissent ; n12 (M1 de la même relecture) : à la fin d'un calcul, la feuille placée dans la zone
//     remesurée quand le nouveau texte du compteur en change la hauteur ; n13 (contre-vérification de la même relecture) : un appui
//     commencé pendant le calcul qui suit « Replacer » (écran figé, appui tenu dans la zone, appui sur la feuille d'avant) ne presse
//     aucun bouton de la feuille que la fin du calcul déplace, le focus hors de la feuille.
// o : échelle de chaque plan réglée dans l'aperçu (m174 ; P2, suite de m173 ; A21) : la puce « Échelle », dernière de la barre du bas, dit
//     celle du plan affiché (« Auto (1/E) », « 1/E », « (comme l'état des lieux) ») et ouvre sa feuille en haut à droite (titre du plan,
//     état, six puces « Auto » et 1/100 à 1/500, « Comme l'état des lieux » sur l'avant-projet ; une seule feuille à la fois ;
//     fermetures) ; chaque choix est un pas que « Annuler » et « Rétablir » de l'aperçu défont et refont ; la puce déjà pressée ne fait
//     rien (o4, M1 et M3 de la relecture de m174 : ni gel, ni échelle propre égale) ; sur l'état des lieux d'un dossier à projet,
//     l'avant-projet gelé garde la sienne (toast du gel une fois) ; sur l'avant-projet, une échelle propre que Sorties et les Réglages du
//     croquis disent ; avis du cadre (Sorties, Réglages, bandeau) qui disent où se règle l'échelle de chaque plan ; clavier ; rien pendant
//     un calcul ; o9 (C1 de la même relecture) : Sorties, resté ouvert sous l'aperçu, redessiné à sa fermeture (« Fermer », Échap, échec du
//     calcul). h : le bandeau dit « … pour ce plan. » ; i : la puce « Échelle » est le dernier bouton du tour (voir m).
// p : cache du fond de l'aperçu (m176 ; A23) : S.pp.cacheFond, un cache par plan ({edl, avp}), compte les calculs et les reprises des
//     ordres du fond ; à l'ouverture, un calcul ; une étiquette glissée, « Annuler », le retour à un plan déjà vu : une reprise ; une autre
//     échelle : un calcul ; fermé puis rouvert : un cache neuf ; à chaque pas, le relevé reste celui du livrable (Sorties, sans cache).
// q : « Espacer » (m181 ; P3 ; A18), sur des dessins construits à 1/200 tirés de la section (r) de tests/vm/apercu.js : le bouton entre
//     « Rétablir » et « PDF » (ordre du document et de Tab), son nom, grisé pendant un calcul et sans chevauchement à espacer ; à
//     1280 × 800 comme à 600 × 500, avec ou sans les puces de plan, aucun bouton des deux barres coupé, caché ni superposé ; un toucher :
//     un seul toast (VCroquis.messageEspacer, 4 s), un seul pas, un compteur qui ne monte pas, les places que VCroquis.espacerPlan
//     calcule sur le relevé de l'aperçu (à 1e-3 mm), le clignotement des seuls éléments déplacés ; « Annuler » rend les places et le
//     compteur d'avant, « Rétablir » celles du modèle ; des chevauchements entre éléments placés à la main : le message seul, rien
//     d'écrit, aucun pas ; à l'état des lieux d'un dossier à projet, la phrase du plan d'avant-projet au premier « Espacer » de
//     l'ouverture (5 s), et ce plan garde ses places ({auto: true}) et son PDF ; le PDF de l'état des lieux imprime le modèle, éléments
//     figés compris ; un constat signé reste intact. a, i et n passent tels quels : i rencontre « Espacer » dans son tour de Tab sans
//     le toucher ; la zone de n (fenêtre de 600 × 500, sans puces de plan) garde ses 600 × 284. q10 (C1 de la relecture de m181), dans un
//     navigateur à part, à 1/100 : sur l'avant-projet d'un dossier à projet, la place que pose « Espacer » pour l'étiquette d'un tracé
//     « Projet » (doc.plans.avp.lab) ; à l'écran du croquis, le glissé de cette étiquette (au doigt, outil « main »), « Affichée » et
//     « Replacer » de sa fiche l'ôtent ; « Replacer toutes les étiquettes » la garde, comme la place posée de l'étiquette d'un regard
//     existant (A13), avec son toast long ; « Annuler » rend chaque fois l'état d'après « Espacer ». l10 suit aussi M5 de la seconde
//     relecture de m181 : la place posée par « Espacer » d'un élément « Projet », seule valeur propre, rend ce toast long et reste.
// r : « Aperçu du plan » de la fiche du dossier (m197 ; réponse 11.3 b du 8 déc. au formulaire du 7 déc.), dessin parcours enregistré :
//     r1 carte « Croquis de terrain » d'un dossier avec plan : « Ouvrir le croquis », « Aperçu du plan » (loupe I.search), « Plan PDF »,
//     dans cet ordre ; r2 sans plan (« Commencer le croquis ») : pas de bouton ; r3 croquis désactivé dans les Réglages (case décochée) :
//     ni carte ni bouton, réactivé : les deux ; r4 un toucher ouvre l'éditeur sur l'aperçu (focus sur « Fermer », aucun panneau), même
//     contenu que par Sorties (titre, compteur, ligne d'info, échelle, puces ; ordres relevés identiques, ceux de sortie('pdfEdl')) ;
//     « Fermer » : l'éditeur reste, focus sur lui ; « Retour » : la fiche ; r5 (navigateur à part, première ouverture de l'aperçu)
//     constat signé : l'aperçu s'ouvre de même, son astuce, puis l'avis du constat signé 2,9 s après (il ne la remplace pas) ; Échap
//     ferme l'aperçu, l'éditeur reste ; constat, signature et dessin du constat inchangés, en mémoire et en base, éditeur ouvert puis
//     fermé ; r6 à 400 px de large, les trois boutons entiers, sans chevauchement ni défilement horizontal ; r7 jsPDF absent : le
//     message de Sorties, pas de surcouche, l'éditeur ouvert, focus sur lui.
// s : un texte libre est un obstacle des étiquettes posées d'office (m243), sans fond, par les gestes : s1 « Garage » écrit, puis un siphon
//     de garage posé à sa gauche : son étiquette se pose au-dessus, pas sur le texte, et le compteur dit « Aucun chevauchement » ; s2 la
//     même place à l'écran (zone de toucher, vue agrandie : l'écran ne dessine pas une étiquette trop petite), sur l'aperçu, au PDF
//     (ordres de l'aperçu) et au DXF ; s3 texte glissé plus loin dans l'aperçu : l'étiquette ne bouge pas ; « Replacer » la pose à
//     droite, la place écartée du texte compte ; « Annuler » deux fois : le croquis d'avant ; « Replacer » : au-dessus, comme en s1.
// Sur e1ce71f (avant m168) : 7/59, les six « aucune erreur dans la console » et la garde « croquis désactivé » ; « jsPDF absent » échoue
// faute de bouton « Aperçu du plan ». Avant la reprise du parcours (ordre de lecture, vue « × 2 », déplaçable choisi) : 47/59, les douze
// contrôles de e qu'elle change ou ajoute échouent ; après : 59/59. Sur 0e3a9e8 (avant m169) : 61/67 ; des huit contrôles de k, seuls
// la garde et « aucune erreur dans la console » passent ; après : 67/67. Sur fb184ea (avant m170) : 68/81 ; des quatorze contrôles de
// l, seuls les deux « aucune erreur dans la console » passent, et (a) échoue sur le sous-titre ; après : 81/81. Sur a73eea3 (avant m172) :
// 81/93 ; des douze contrôles de m, seul « aucune erreur dans la console » passe, et i échoue (« ⋯ » est le dernier bouton du tour) ;
// après : 93/93. Sur ae1286c (avant m173) : 97/106 ; des treize contrôles de n, seuls n5, n7, n9 et n10 passent ; après : 106/106.
// Sur 1d10df9 (avant m174) : 106/117 ; des onze contrôles de o, seuls o5 c et o8 (aucune erreur dans la console) passent, et h (bandeau) et
// i échouent ; après : 117/117. Sans la ligne « if (S.panneau) majPanneau(); » de fermerApercu (le redessin de Sorties) : 116/117, seul o9
// échoue ; sans la garde de la puce déjà pressée (agirEchelle) : 116/117, seul o4 échoue (poserO ferme l'aperçu qu'un contrôle en échec
// laisse ouvert). Sur 4c44867 (avant m176) : 118/124 ; des sept contrôles de p, seul p7 (aucune erreur dans la console) passe ;
// après : 124/124. Sur 484fcbe (avant m178) : 124/126 ; le cas horsPage du compteur (d) et le contrôle de « Replacer » (e, 11.5 a)
// échouent ; après : 126/126. Sur 9cd7187 (avant m179) : 126/127 ; seul le cas troncon du compteur (d) échoue (M1 de la relecture de
// m178 ; question 13, option a) ; après : 127/127. Le test de 9cd7187 sur ce code : 126/126. Sur 1a30c94 (avant m180) : 127/128 ; seul
// le cas regard45 du compteur (d) échoue (« Aucun chevauchement » : le carré ± R droit ; question 11.4, option a) ; après : 128/128.
// Le test de 1a30c94 sur ce code : 65/108 ; ses aides marques(), autour(i) et les bornes de mesureN et attenduN lisent la boîte b de
// chaque morceau, qu'un morceau {p, r} n'a pas (« TypeError » dans la page) : b, le cas troncon de d, trois contrôles de e, neuf de l,
// dix de m, douze de n, o1 et p2 échouent, p3 à p5 à la suite de p2, et les groupes compteur et choix s'arrêtent (108 contrôles sur
// 127) ; avec ces aides à jour (boiteMorceau), ses 127 contrôles passent. Sur 39634d3 (avant m181) : 129/139 ; des onze
// contrôles de q, seuls q9 et q11 (aucune erreur dans la console) passent, et l10 échoue (toast court) ; après : 139/139. q10 (C1 de
// la relecture de m181 : place posée par « Espacer » de l'étiquette d'un élément « Projet » sur l'avant-projet, puis gestes de l'écran
// du croquis) échoue avant la correction de C1 ; avant celle de M5 (seconde relecture : « Replacer toutes les étiquettes » ôtait cette
// place, toast court quand elle était seule), q10 et l10 échouent ; sans oterEspacerProjet dans le glissé, q10 échoue. Le test de
// 39634d3 sur ce code : 128/128.
// m185 : avant le glissé de q10, le panneau des Réglages est fermé, pour ajuster la vue au dessin sur tout le canevas (panneau ouvert,
// Ajuster cadre sur la partie qu'il ne cache pas, et le zoom avant, centré sur le canevas, poussait l'étiquette hors du plan : sans ce
// changement, q10 échoue après m185, « glisser : geste impossible », 138/139 ; il passe sur c94c2e1 avec et sans lui).
// Sur b029d59 (avant m197) : des neuf contrôles de r, seuls r2 et les deux « aucune erreur dans la console » passent (3/9) ; après,
// 9/9. Sans l'attente des avis de vcOuvrir (2,9 s après un message de l'aperçu), r5 échoue : l'avis remplace l'astuce 16 ms après.
// Sur 0df5d14 (avant m198) : des 24 contrôles du groupe du compteur (d et e), seul le cas troncon de d échoue (« 1 coupé par le
// cadre ») ; le cas tronconCourt, neuf, passe ; après : 24/24.
// Sur 92826f7 (v1.7.9, avant m243) : 150/153 ; des quatre contrôles de s, seul « aucune erreur dans la console » passe (étiquette à droite,
// sur « Garage », « 1 chevauchement ») ; après : 153/153.
// Ni capture d'écran ni image : les pixels se lisent dans la page.
// usage : node tests/navigateur/apercu.js [-v] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('apercu');

/* ---------- outils posés dans la page ---------- */
function outilsPage(){
  const MES = /^(get|splitTextToSize$|output$)/;
  /* copie profonde qui garde undefined et NaN */
  const cp = v => Array.isArray(v) ? v.map(cp) : v && typeof v === 'object' && Object.prototype.toString.call(v) === '[object Object]'
    ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cp(x)])) : v;
  function egal(x, y){
    if (typeof x === 'number' && typeof y === 'number') return Math.abs(x - y) <= 1e-9 || (isNaN(x) && isNaN(y));
    if (Array.isArray(x)) return Array.isArray(y) && x.length === y.length && x.every((v, i) => egal(v, y[i]));
    if (x && typeof x === 'object'){
      if (!y || typeof y !== 'object' || Array.isArray(y)) return false;
      const kx = Object.keys(x).filter(k => x[k] !== undefined).sort(), ky = Object.keys(y).filter(k => y[k] !== undefined).sort();
      return kx.join() === ky.join() && kx.every(k => egal(x[k], y[k]));
    }
    return x === y;
  }
  const S = () => window.__vcEd.etat;
  const pp = () => document.querySelector('.vc .vc-pp');
  const T = {
    /* boîte englobante (mm) d'un morceau de forme : disque {c}, boîte {b} et, depuis m180, cœur convexe {p} élargi de r */
    boiteMorceau(f){
      return f.c ? [f.c[0] - f.c[2], f.c[1] - f.c[2], f.c[0] + f.c[2], f.c[1] + f.c[2]] : f.p ? f.p.reduce((a, v) => [Math.min(a[0], v[0] - f.r),
        Math.min(a[1], v[1] - f.r), Math.max(a[2], v[0] + f.r), Math.max(a[3], v[1] + f.r)], [Infinity, Infinity, -Infinity, -Infinity]) : f.b;
    },
    /* état de l'aperçu, sans les données du relevé */
    etat(){
      const s = S(), o = pp(), q = sel => o && o.querySelector(sel), txt = sel => { const e = q(sel); return e ? e.textContent.replace(/\s+/g, ' ').trim() : null; };
      const cv = q('.vc-pp-cv'), z = q('.vc-pp-zone'), zr = z && z.getBoundingClientRect(), b = q('.vc-pp-bandeau');
      return {ouvert: !!o, pp: s.pp ? {mode: s.pp.mode, z: s.pp.z, k: s.pp.k, ox: s.pp.ox, oy: s.pp.oy, choix: s.pp.choix, iListe: s.pp.iListe, reperes: s.pp.reperes, calcul: s.pp.calcul} : null,
        compte: txt('.vc-pp-compte'), info: txt('.vc-pp-info'), echelle: txt('.vc-pp-echelle'), bandeau: b ? (b.hidden ? '' : b.textContent.trim()) : null,
        zone: zr ? {l: zr.left, t: zr.top, w: zr.width, h: zr.height} : null, transform: cv ? cv.style.transform : null, dpr: s.dpr, busy: o ? o.getAttribute('aria-busy') : null,
        prec: q('[data-pp="prec"]') ? q('[data-pp="prec"]').disabled : null, suiv: q('[data-pp="suiv"]') ? q('[data-pp="suiv"]').disabled : null,
        zoom: Array.from(o ? o.querySelectorAll('[data-pp="zoom"]') : []).map(e => e.textContent.trim() + ':' + e.getAttribute('aria-pressed')),
        plans: Array.from(o ? o.querySelectorAll('[data-pp="plan"]') : []).map(e => e.dataset.v + ':' + e.getAttribute('aria-pressed')),
        reperesBtn: q('[data-pp="reperes"]') ? q('[data-pp="reperes"]').getAttribute('aria-pressed') : null,
        nPaires: s.pp && s.pp.chev ? s.pp.chev.paires.length : -1, nCoupes: s.pp && s.pp.chev ? s.pp.chev.coupes.length : -1};
    },
    /* marques de la page 1 : indice, genre, id, clé d'une bulle (m170), centre et taille (mm), boîte englobante de la forme (mm) */
    marques(){
      const s = S().pp; if (!s || !s.rel) return [];
      return s.rel.marques.map((m, i) => {
        const F = s.chev && s.chev.formes ? s.chev.formes[i] : null;
        const b = F ? F.reduce((a, f) => { const r = T.boiteMorceau(f);
          return [Math.min(a[0], r[0]), Math.min(a[1], r[1]), Math.max(a[2], r[2]), Math.max(a[3], r[3])]; }, [Infinity, Infinity, -Infinity, -Infinity]) : null;
        return {i, k: m.k, id: m.id || m.cle, cle: m.cle, num: m.num, page: m.page, cx: m.cx, cy: m.cy, w: m.w, h: m.h, b};
      });
    },
    /* point de la page (mm) vers la fenêtre (pixels CSS) */
    versEcran(x, y){ const s = S().pp, z = pp().querySelector('.vc-pp-zone').getBoundingClientRect(); return {x: z.left + s.ox + x * s.k, y: z.top + s.oy + y * s.k}; },
    /* boîte de la page (mm) vers les pixels de l'appareil du canevas */
    boiteCv(b){ const s = S().pp, d = S().dpr; return [(s.ox + b[0] * s.k) * d, (s.oy + b[1] * s.k) * d, (s.ox + b[2] * s.k) * d, (s.oy + b[3] * s.k) * d]; },
    /* pixels d'une boîte du canevas (pixels de l'appareil) : sombres (luminance < 100), orange (#F76707), cyan (repères), bleu (#1971C2 : les
       marques qu'un lâcher a fait bouger, m170), encre (luminance < 200, m170 : le trait fin d'une étiquette vue à z = 1 n'est jamais
       sombre) ; chaque pixel est lu sur fond blanc (m170 : le canevas de la saisie est transparent hors de la marque) ; sel : un autre
       canevas de l'aperçu (m170 : celui de la saisie), sinon celui de la page */
    pixels(bx, sel){
      const cv = pp().querySelector(sel || '.vc-pp-cv'), c = cv.getContext('2d');
      const x0 = Math.max(0, Math.floor(bx[0])), y0 = Math.max(0, Math.floor(bx[1])), x1 = Math.min(cv.width, Math.ceil(bx[2])), y1 = Math.min(cv.height, Math.ceil(bx[3]));
      if (x1 <= x0 || y1 <= y0) return {n: 0, sombre: 0, orange: 0, cyan: 0, gris: 0, blanc: 0, bleu: 0, encre: 0};
      const d = c.getImageData(x0, y0, x1 - x0, y1 - y0).data, r = {n: 0, sombre: 0, orange: 0, cyan: 0, gris: 0, blanc: 0, bleu: 0, encre: 0};
      for (let i = 0; i < d.length; i += 4){
        const al = d[i + 3] / 255, R0 = d[i] * al + 255 * (1 - al), G = d[i + 1] * al + 255 * (1 - al), B = d[i + 2] * al + 255 * (1 - al);
        const lum = .2126 * R0 + .7152 * G + .0722 * B; r.n++;
        if (lum < 100) r.sombre++;
        if (lum < 200) r.encre++;
        if (Math.abs(R0 - 247) <= 14 && Math.abs(G - 103) <= 14 && Math.abs(B - 7) <= 14) r.orange++;
        if (R0 < 70 && G > 100 && B > 120 && G - R0 > 50 && B - R0 > 60) r.cyan++;
        if (Math.abs(R0 - 0xC9) <= 3 && Math.abs(G - 0xD0) <= 3 && Math.abs(B - 0xD5) <= 3) r.gris++;
        if (R0 > 250 && G > 250 && B > 250) r.blanc++;
        if (Math.abs(R0 - 0x19) <= 14 && Math.abs(G - 0x71) <= 14 && Math.abs(B - 0xC2) <= 14) r.bleu++;
      }
      return r;
    },
    /* ordres de la page 1 relevés par l'aperçu (gardés pour une comparaison plus tard) */
    garder(nom){ T[nom] = S().pp.rel.pages[0].ordres.map(o => ({m: o.m, a: cp(o.a)})); return T[nom].length; },
    /* ordres de la page 1 que sortie(a) donne au vrai jsPDF : espion du constructeur, premier niveau, arguments copiés avant l'appel */
    sortieEspionnee(a){
      const J0 = window.jspdf.jsPDF, pages = [[]]; let cur = 0, n = 0;
      const W = function(opts){
        const t = new J0(Object.assign({}, opts)); n++;
        const P = new Proxy(t, {get(tt, k){
          const v = tt[k]; if (typeof v !== 'function') return v;
          return function(...x){
            const ac = cp(x), r = v.apply(tt, x);
            if (k === 'addPage'){ pages.push([]); cur = pages.length - 1; }
            else if (k === 'setPage') cur = x[0] - 1;
            else if (!MES.test(k)) pages[cur].push({m: k, a: ac});
            return r === tt ? P : r;
          };
        }});
        return P;
      };
      W.API = J0.API; window.jspdf.jsPDF = W;
      try { window.__vcEd.sortie(a); } finally { window.jspdf.jsPDF = J0; }
      T.dernierLivrable = pages[0];
      return n;
    },
    /* écart entre deux listes d'ordres : la méthode et le rang seulement, jamais les arguments */
    ecart(A, B){
      if (!A || !B) return 'liste absente';
      for (let i = 0; i < Math.max(A.length, B.length); i++){
        const a = A[i], b = B[i];
        if (!a || !b || a.m !== b.m || !egal(a.a, b.a)) return 'rang ' + i + ' : ' + (a ? a.m : 'aucun') + ' / ' + (b ? b.m : 'aucun') + ' (' + A.length + ' et ' + B.length + ' ordres)';
      }
      return '';
    },
    ecartApercuLivrable(){ return T.ecart(S().pp.rel.pages[0].ordres.map(o => ({m: o.m, a: o.a})), T.dernierLivrable); },
    ecartGarde(nom){ return T.ecart(S().pp.rel.pages[0].ordres.map(o => ({m: o.m, a: o.a})), T[nom]); },
    /* état de l'éditeur que l'aperçu ne doit pas changer */
    editeur(){
      const s = S();
      return {sel: JSON.stringify(s.sel), panneau: s.panneau, mode: s.mode, brouillon: JSON.stringify(s.brouillon), vue: JSON.stringify({cx: s.vue.cx, cy: s.vue.cy, s: s.vue.s, rot: s.vue.rot}),
        undo: s.undo.length + ':' + JSON.stringify(s.undo).length, redo: s.redo.length, doc: JSON.stringify(s.doc)};
    },
    toast(){ const t = document.querySelector('.vc .vc-toast'); return t && t.classList.contains('on') ? t.textContent.trim() : ''; },
    /* pixels autour de la forme de la marque i (sa boîte englobante élargie de 8 px CSS), null sans forme ; orange et bleu (m170) */
    autour(i){
      const s = S().pp, d = S().dpr, F = s.chev.formes[i]; if (!F || !F.length) return null;
      const b = F.reduce((a, f) => { const r = T.boiteMorceau(f);
        return [Math.min(a[0], r[0]), Math.min(a[1], r[1]), Math.max(a[2], r[2]), Math.max(a[3], r[3])]; }, [Infinity, Infinity, -Infinity, -Infinity]);
      const c = T.boiteCv(b);
      return T.pixels([c[0] - 8 * d, c[1] - 8 * d, c[2] + 8 * d, c[3] + 8 * d]);
    },
    orangeAutour(i){ const r = T.autour(i); return r ? r.orange : -1; },
    bleuAutour(i){ const r = T.autour(i); return r ? r.bleu : -1; },
    /* bord haut de la (première) boîte de la marque i : part des pixels orange de sa rangée et nombre de traits d'un seul tenant (plein : 1 ;
       pointillé : plusieurs) */
    bordHaut(i){
      const s = S().pp, d = S().dpr, F = s.chev.formes[i], f = F && F[0]; if (!f || !f.b) return null;
      const X = x => (s.ox + x * s.k) * d, Y = y => (s.oy + y * s.k) * d, c = pp().querySelector('.vc-pp-cv').getContext('2d');
      const y = Math.floor(Y(f.b[1])), x0 = Math.ceil(X(f.b[0])) + 4, x1 = Math.floor(X(f.b[2])) - 4; if (x1 <= x0) return null;
      const D = c.getImageData(x0, y, x1 - x0, 1).data; let n = 0, o = 0, traits = 0, avant = false;
      for (let j = 0; j < D.length; j += 4){ n++; const on = Math.abs(D[j] - 247) <= 14 && Math.abs(D[j + 1] - 103) <= 14 && Math.abs(D[j + 2] - 7) <= 14; if (on) o++; if (on && !avant) traits++; avant = on; }
      return {part: o / n, traits};
    },
    /* épaisseur (px CSS) du trait orange au bord haut de la (première) boîte de la marque i : dans chaque colonne du milieu du bord, la somme
       des parts d'orange des pixels voisins, de 4 px au-dessus du bord jusqu'à moins de la mi-hauteur de la boîte (le trait du bord bas n'y
       entre pas) ; seul compte l'orange #F76707 mêlé au blanc de la page ; puis la médiane des colonnes ; -1 sans boîte */
    epaisseur(i){
      const s = S().pp, d = S().dpr, F = s.chev.formes[i], f = F && F[0]; if (!f || !f.b) return -1;
      const X = x => (s.ox + x * s.k) * d, Y = y => (s.oy + y * s.k) * d, c = pp().querySelector('.vc-pp-cv').getContext('2d');
      const ye = Math.round(Y(f.b[1])), x0 = Math.ceil(X(f.b[0])) + 6, x1 = Math.floor(X(f.b[2])) - 6, L = x1 - x0;
      const hh = Math.ceil(4 * d), hb = Math.max(1, Math.min(hh, Math.floor((Y(f.b[3]) - Y(f.b[1])) / 2) - 1)); if (L <= 0) return -1;
      const D = c.getImageData(x0, ye - hh, L, hh + hb + 1).data, cols = [];
      for (let x = 0; x < L; x++){
        let sm = 0;
        for (let y = 0; y <= hh + hb; y++){
          const j = (y * L + x) * 4, a = (255 - D[j + 2]) / 248;
          if (a >= 0.15 && Math.abs(D[j] - (255 - 8 * a)) <= 6 && Math.abs(D[j + 1] - (255 - 152 * a)) <= 12) sm += Math.min(1, a);
        }
        cols.push(sm);
      }
      cols.sort((a, b) => a - b);
      return cols[Math.floor(cols.length / 2)] / d;
    },
    /* pixels de l'aplat des repères sur la page blanche (rgba(12,133,153,.13) sur blanc), dans une boîte de la page (mm) */
    teinte(b){
      const cv = pp().querySelector('.vc-pp-cv'), c = cv.getContext('2d'), q = T.boiteCv(b);
      const x0 = Math.max(0, Math.ceil(q[0])), y0 = Math.max(0, Math.ceil(q[1])), x1 = Math.min(cv.width, Math.floor(q[2])), y1 = Math.min(cv.height, Math.floor(q[3]));
      if (x1 <= x0 || y1 <= y0) return {n: 0, t: 0};
      const D = c.getImageData(x0, y0, x1 - x0, y1 - y0).data; let n = 0, t = 0;
      for (let j = 0; j < D.length; j += 4){ n++; if (Math.abs(D[j] - 223) <= 5 && Math.abs(D[j + 1] - 239) <= 5 && Math.abs(D[j + 2] - 242) <= 5) t++; }
      return {n, t};
    },
    /* où est le focus : le bouton de l'aperçu (data-pp et data-v), ou « HORS » et l'élément hors de l'aperçu */
    foyer(){
      const a = document.activeElement, o = pp();
      if (o && a && o.contains(a) && a.tagName === 'BUTTON') return (a.dataset.pp || '?') + (a.dataset.v ? '/' + a.dataset.v : '');
      return 'HORS:' + (a ? a.tagName.toLowerCase() + (a.dataset && (a.dataset.a || a.dataset.p) ? '[' + (a.dataset.a || a.dataset.p) + ']' : '') : 'aucun');
    }
  };
  window.__ppT = T;
}

/* ---------- ouverture et dessins ---------- */
async function croquisNeuf(o){
  const A = await C.ouvrir(o); await C.etudeEtDossier(A.p); await C.ouvrirCroquis(A.p); await A.p.evaluate(outilsPage); return A;
}
/* croquis de démonstration (fond fictif), échelle automatique, état des lieux */
async function demo(p, ech){
  await p.evaluate(ech => {
    const ed = window.__vcEd, S = ed.etat, d = window.VCroquis.demoCroquis(S.fond);
    S.doc.el = d.el; S.doc.anomManu = d.anomManu || []; S.doc.decisions = d.decisions || {}; S.doc.ordre = d.ordre || []; S.doc.rot = d.rot || 0; S.doc.echelle = ech || 0;
    S.undo = []; S.redo = []; S.sel = null; S.panneau = null; S.mode = 'edl'; ed.synchroniser();
  }, ech || 0);
  await C.pause(p, 300);
}
/* regard fictif en (x, y) (mètres) ; t : texte de son étiquette ; lab : placée à la main {dx, dy} (mètres), null : placée d'office, absent : pas d'étiquette */
const Rg = (id, x, y, t, lab, st) => Object.assign(C.P(id, 'regard', x, y, Object.assign(t ? {etiq: t} : {}, st ? {st} : {})),
  {lab: lab === undefined ? {off: true} : lab === null ? null : Object.assign({main: true}, lab)});
/* m179 : anom (facultatif), les anomalies saisies à la main (anomManu) */
async function dessin(p, el, ech, anom){
  await C.injecter(p, {el, echelle: ech == null ? 200 : ech, mode: 'edl', anomManu: anom});
  await p.evaluate(() => { const ed = window.__vcEd; ed.etat.doc.rot = 0; ed.synchroniser(); });
  await C.pause(p, 300);
}
/* dessins construits, à 1/200, plan non tourné */
const D = {
  aucun: () => [Rg('A', -5, 0, 'Regard fictif A', null), Rg('B', 5, 0, 'Regard fictif B', null)],
  un: () => [Rg('A', 0, 0, 'Regard fictif A', {dx: 0, dy: 1.5}), Rg('B', 0.4, 0, 'Regard fictif B', {dx: 0, dy: 1.5})],
  trois: () => [Rg('A', 0, 0, 'Regard fictif A', {dx: 0, dy: 1.5}), Rg('B', 0.4, 0, 'Regard fictif B', {dx: 0, dy: 1.5}), Rg('Cr', 0.8, 0, 'Regard fictif C', {dx: 0, dy: 1.5})],
  /* étiquettes coupées : le dessin (41,2 m, soit 206 mm à 1/200) déborde de 0,5 mm de chaque côté du cadre (205 mm) ; l'ancre de Cc (et de Cs)
     est hors du cadre et son étiquette, posée à la main au-delà, n'y est pas ramenée (règle du moteur) : elle sort du cadre */
  coupe1: () => [Rg('Cc', 20.6, 0.6, 'Regard fictif C', {dx: 2, dy: 0}), Rg('Bs', -20.6, -0.6)],
  coupe2: () => [Rg('Cc', 20.6, 0.6, 'Regard fictif C', {dx: 2, dy: 0}), Rg('Cs', -20.6, -0.6, 'Regard fictif D', {dx: -2, dy: 0})],
  /* une paire (étiquettes de A et B) et une coupe (étiquette de Cc, comme dans coupe1) ; Dd, sans étiquette, garde le plan centré */
  parcours: () => [Rg('A', 0, 0, 'Regard fictif A', {dx: 0, dy: 1.5}), Rg('B', 0.4, 0, 'Regard fictif B', {dx: 0, dy: 1.5}),
    Rg('Cc', 20.6, 0.6, 'Regard fictif C', {dx: 2, dy: 0}), Rg('Dd', -20.6, -0.6)],
  /* reprise de m168 (A17) : l'ordre de lecture n'est pas celui du moteur. De haut en bas sur la page : l'étiquette de Cc, coupée par le cadre
     (à droite, comme dans coupe1) ; les paires A-B et E-F, à la même hauteur à 0,1 mm près (étiquettes qui se recouvrent de 1,7 à 1,9 mm ;
     A-B à gauche) ; l'étiquette de G sur le symbole de H. Les marques suivent l'ordre du croquis : le moteur range G-H, E-F, A-B, puis la
     coupe. Dd, sans étiquette, garde le plan centré. A est 1 cm plus haut et B 1,6 cm plus bas que E et F (0,05 et 0,08 mm sur la page) : le
     centre de la boîte de A-B (95,7355 mm du haut de la page) tombe dans la même case de 0,1 mm que celui d'E-F (95,7205 mm), mais plus bas :
     sans l'arrondi, E-F passerait d'abord ; le centre de B seul (95,8005 mm), le déplaçable de la paire, tombe dans la case suivante : une clé
     prise sur le seul déplaçable, et non sur l'union des formes de l'entrée, mettrait aussi E-F d'abord */
  lecture: () => [Rg('G', -3, -3, 'Regard fictif G', {dx: 3, dy: 0}), Rg('H', 0.6, -3),
    Rg('E', 6, 0, 'Regard fictif E', {dx: 0, dy: 1.5}), Rg('F', 8.6, 0, 'Regard fictif F', {dx: 0, dy: 1.5}),
    Rg('Cc', 20.6, 3, 'Regard fictif C', {dx: 2, dy: 0}),
    Rg('A', -12, 0.01, 'Regard fictif A', {dx: 0, dy: 1.5}), Rg('B', -9.4, -0.016, 'Regard fictif B', {dx: 0, dy: 1.5}), Rg('Dd', -20.6, -3)],
  /* reprise de m168 (A17, A8) : un regard posé loin à 1/200 ; le plan, centré sur l'étendue du dessin, met l'étiquette de A (placée d'office)
     hors de la page, à gauche ; celles de B et de Z sortent aussi du cadre, à gauche et à droite (toutes trois à la même hauteur). Depuis
     m178 (question 11.5, option a), les étiquettes de A et de Z, posées d'office près de leur regard hors du cadre et que le cadre masque en
     entier, ne sont plus comptées : seule celle de B, à cheval sur le bord gauche, l'est (« 1 coupé par le cadre ») */
  horsPage: () => [Rg('A', -5, 0, 'Regard fictif A', null), Rg('B', 5, 0, 'Regard fictif B', null), Rg('Z', 60, 0, 'Regard fictif Z', null)],
  /* m179 (M1 de la relecture de m178 ; question 13, option a) : regards P0, P1, P2 sans étiquette (l'emprise va de -40 à 60 m, le cadre de
     -10,5 à 30,5 m) ; tronçon T de P1 à (5, 0) puis à P2, sans étiquette, qui se voit sur 152,5 mm ; son ancre, le milieu de son plus long
     segment (32,5, 0), est hors du cadre. La bulle de l'anomalie saisie à la main sur T (ANOM.troncon), posée d'office près de cette ancre,
     sortait du cadre et était comptée (« 1 coupé par le cadre ») ; avec m178 seul, elle était ignorée (« Aucun chevauchement »). m198
     (réponse 13 b du 8 déc.) : T se voit sur 2 cm au moins, sa bulle se pose sur ce morceau, dans le cadre (« Aucun chevauchement ») */
  troncon: () => { const r = [Rg('P0', -40, 0), Rg('P1', 0, 0), Rg('P2', 60, 0)]; return r.concat([C.L('T', 'tr', ['P1', [5, 0], 'P2'], C.index(r), {res: 'EU'})]); },
  /* m198 : le cas de m179 garde son compte quand le tronçon se voit sur moins de 2 cm : T de (27,5, 0) à P2, vu sur 15 mm, son ancre
     (43,75, 0) hors du cadre ; la bulle de l'anomalie saisie à la main sur T (ANOM.tronconCourt), posée d'office près de cette ancre, sort
     du cadre et est comptée (« 1 coupé par le cadre ») */
  tronconCourt: () => { const r = [Rg('P0', -40, 0), Rg('P1', 0, 0), Rg('P2', 60, 0)]; return r.concat([C.L('T', 'tr', [[27.5, 0], 'P2'], C.index(r), {res: 'EU'})]); },
  /* m178 : horsPage, ses trois étiquettes placées à la main au-dessus de leur regard : toutes trois sortent du cadre et restent comptées
     (ce qui est placé à la main et sort du cadre est toujours compté coupé) */
  horsPageMain: () => [Rg('A', -5, 0, 'Regard fictif A', {dx: 0, dy: 1.5}), Rg('B', 5, 0, 'Regard fictif B', {dx: 0, dy: 1.5}), Rg('Z', 60, 0, 'Regard fictif Z', {dx: 0, dy: 1.5})],
  /* m180 (question 11.4, option a) : regard R tourné de 45° (p.a), son étiquette placée à la main à sa droite, bord gauche à 2,0 mm de
     son centre sur la page (comme le cas « regard à 45° » de (q) c dans tests/vm/apercu.js), face au coin droit du carré tracé : la
     forme réelle, tournée et élargie de son demi-trait, va à 1,6 √2 + 0,15 = 2,413 mm du centre (« 1 chevauchement ») ; le carré ± R
     droit d'avant m180 (1,7 mm) n'y touchait pas (« Aucun chevauchement ») */
  regard45: () => { const r = Rg('R', 0, 0, 'Regard fictif', {dx: 1.678819444, dy: 0.044}); r.p.a = 45; return [r]; },
  /* l'étiquette de A posée sur le symbole de B */
  symbole: () => [Rg('A', 0, 0, 'Regard fictif A', {dx: 3, dy: 0}), Rg('B', 3.6, 0)],
  /* l'étiquette de Hn sur le « N » de la rose du nord (comme dans tests/vm/apercu.js) : ancre hors du cadre, position donnée sans « main »,
     donc gardée telle quelle (une étiquette placée à la main serait ramenée dans le cadre, hors de la place du nord) */
  nord: () => [Rg('Hn', 21.1, 18.7, 'Regard N', {dx: -2.8, dy: 0, main: false}), Rg('Hs', -21.1, -18.7)],
  /* deux étiquettes au même endroit */
  superposees: () => [Rg('A', 0, 0, 'Regard fictif A', {dx: 0, dy: 1.5}), Rg('B', 0.4, 0, 'Regard fictif B', {dx: -0.4, dy: 1.5}), Rg('Lx', 8, 0, 'Regard loin', null)],
  /* un ouvrage projeté posé loin : seul l'avant-projet sort du cadre */
  projetLoin: () => [Rg('A', -5, 0, 'Regard fictif A', null), Rg('B', 5, 0, 'Regard fictif B', null), Rg('Z', 60, 0, null, undefined, 'projet')],
  /* un ouvrage posé loin : l'état des lieux sort du cadre */
  loin: () => [Rg('A', -5, 0, 'Regard fictif A', null), Rg('B', 5, 0, 'Regard fictif B', null), Rg('Z', 60, 0)],
  /* quatre étiquettes longues au même endroit : la ligne d'info de l'une nomme les trois autres (245 caractères, sur deux lignes à 1024 px de large) */
  longues: () => [1, 2, 3, 4].map(k => Rg('Ln' + k, (k - 1) * 0.4, 0, 'Regard fictif numéro ' + k + ' au fond de la cour fictive', {dx: -(k - 1) * 0.4, dy: 1.5}))
};

const etat = p => p.evaluate(() => window.__ppT.etat());
const marques = p => p.evaluate(() => window.__ppT.marques());
const centreDe = (p, s) => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({block: 'nearest'}); const r = e.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height}; }, s);
/* fin du calcul et du rendu : S.pp calculé, surcouche sans aria-busy, canevas sans transformation */
const attendre = (p, ms) => p.waitForFunction(() => { const S = window.__vcEd.etat, o = document.querySelector('.vc .vc-pp'), cv = o && o.querySelector('.vc-pp-cv');
  return !!S.pp && !S.pp.calcul && !!S.pp.rel && o.getAttribute('aria-busy') !== 'true' && !!cv && !cv.style.transform; }, null, {timeout: ms || 10000});
/* aperçu ouvert par le vrai chemin : panneau Sorties, toucher « Aperçu du plan » ; o.busy : relève les valeurs d'aria-busy de la surcouche */
async function ouvrirApercu(p, o){
  o = o || {};
  if (await p.evaluate(() => window.__vcEd.etat.panneau) !== 'sorties') await p.click('.vc .vc-barre [data-p="sorties"]');
  const b = await p.waitForSelector('.vc .vc-pcorps [data-a="apercu"]', {timeout: 2500}).catch(() => null);
  if (!b) throw new Error('pas de bouton « Aperçu du plan » dans Sorties');
  if (o.busy) await p.evaluate(() => {
    window.__ppBusy = [];
    const mo = new MutationObserver(() => { const s = document.querySelector('.vc .vc-pp'); if (s) window.__ppBusy.push(s.getAttribute('aria-busy')); });
    mo.observe(document.querySelector('.vc'), {subtree: true, childList: true, attributes: true, attributeFilter: ['aria-busy']}); window.__ppMo = mo;
  });
  const q = await centreDe(p, '.vc .vc-pcorps [data-a="apercu"]');
  await p.touchscreen.tap(q.x, q.y);
  await attendre(p);
  if (o.busy) return p.evaluate(() => { window.__ppMo.disconnect(); return window.__ppBusy; });
}
/* ms : 650 quand « Retour », découvert à 28 px de « Fermer », est touché ensuite (m236 : dans les 0,6 s, ce toucher est ignoré) */
async function fermerApercu(p, ms){
  if (!(await etat(p)).ouvert) return;
  await p.click('.vc .vc-pp [data-pp="fermer"]');
  await p.waitForFunction(() => !document.querySelector('.vc .vc-pp') && !window.__vcEd.etat.pp, null, {timeout: 3000});
  await C.pause(p, ms || 450);
}
/* ouverture au début d'un scénario : son échec est rendu par chacun des contrôles qui suivent (comptes justes avant m168) */
async function ouvrirOuNoter(p){ try { await ouvrirApercu(p); return ''; } catch (e){ return 'aperçu non ouvert : ' + String(e && e.message || e).split('\n')[0]; } }
/* bouton de l'aperçu (data-pp, data-v) cliqué ; puis l'état attendu */
async function bouton(p, pp, v){ await p.click('.vc .vc-pp [data-pp="' + pp + '"]' + (v != null ? '[data-v="' + v + '"]' : '')); }
const attendreQue = (p, fn, arg, ms) => p.waitForFunction(fn, arg, {timeout: ms || 4000}).then(() => true, () => false);
/* point de la zone (pixels CSS, depuis son coin haut gauche) vers la fenêtre */
const dansZone = (e, x, y) => ({x: e.zone.l + x, y: e.zone.t + y});
/* toucher (doigt) à un point de la fenêtre, puis une pause qui le sépare du suivant (pas de double toucher) */
async function toucher(p, q, ms){ await p.touchscreen.tap(q.x, q.y); await C.pause(p, ms == null ? 450 : ms); }
/* point de la zone hors de la page (marge grise à gauche, à mi-hauteur) */
const vide = e => dansZone(e, Math.max(4, e.pp.ox / 2), e.zone.h / 2);
/* m170 : un doigt qui glisse reste immobile LEVER ms avant de se lever (glisserDoigt, pincer, glisserEtapes ; le contrôle f « toucher,
   glisser, toucher » reste vif à dessein). Levé en mouvement, il lancerait dans Chromium une glissade inertielle (fling), invisible
   sous touch-action: none ; le toucher qui la suit tant qu'elle dure ne ferait que l'arrêter : pointerdown et pointerup arrivent
   (gestes de la zone), mais ni mousedown ni click (boutons, « Aperçu du plan »). Immobile 80 ms environ, le doigt est tenu pour
   arrêté et sa vitesse retombe à zéro [p] ; 150 ms gardent une marge (mesuré : aucun toucher perdu). C'était l'échec rare de l2. Un
   vrai doigt y était exposé de même [p] : m171 empêche cette glissade dans l'application (zone de l'aperçu et canevas du croquis ;
   navigateur/glissade.js) ; la pause reste, pour que les contrôles n'en dépendent pas (tests/LISEZMOI.md) */
const LEVER = 150;
/* glissé au doigt dans la fenêtre, de a à b en huit pas (événements tactiles de Chromium), puis LEVER ms immobile avant de lever */
async function glisserDoigt(p, a, b){
  const s = await p.context().newCDPSession(p), t = (type, q) => s.send('Input.dispatchTouchEvent', {type, touchPoints: q ? [{x: q.x, y: q.y, id: 1}] : []});
  try { await t('touchStart', a); for (let k = 1; k <= 8; k++) await t('touchMove', {x: a.x + (b.x - a.x) * k / 8, y: a.y + (b.y - a.y) * k / 8});
    await C.pause(p, LEVER); await t('touchEnd', null); }
  finally { await s.detach(); }
}
/* pince à deux doigts autour de c, de l'écart d0 à d1 (pixels, de chaque côté), puis LEVER ms immobiles avant de lever */
async function pincer(p, c, d0, d1){
  const s = await p.context().newCDPSession(p), t = (type, pts) => s.send('Input.dispatchTouchEvent', {type, touchPoints: pts});
  const pt = (dx, id) => ({x: c.x + dx, y: c.y, id});
  try {
    await t('touchStart', [pt(-d0, 1)]); await C.pause(p, 30);
    await t('touchStart', [pt(-d0, 1), pt(d0, 2)]);
    for (let k = 1; k <= 8; k++){ const d = d0 + (d1 - d0) * k / 8; await t('touchMove', [pt(-d, 1), pt(d, 2)]); }
    await C.pause(p, LEVER); await t('touchEnd', []);
  } finally { await s.detach(); }
}
/* point de la page au centre de la zone (mm) */
const centrePage = e => ({x: (e.zone.w / 2 - e.pp.ox) / e.pp.k, y: (e.zone.h / 2 - e.pp.oy) / e.pp.k});
const centree = e => Math.abs(e.pp.ox - (e.zone.w - 297 * e.pp.k) / 2) < 1e-6 && Math.abs(e.pp.oy - (e.zone.h - 210 * e.pp.k) / 2) < 1e-6;
/* point d'une entrée du parcours (reprise de m168) : centre (mm) de la boîte englobante des formes de ses marques ids (M : marques(p)) ; puis
   son écart (px CSS) au centre de la zone */
const centreMarques = (M, ids) => { const b = ids.map(i => M[i].b).reduce((a, r) => [Math.min(a[0], r[0]), Math.min(a[1], r[1]), Math.max(a[2], r[2]), Math.max(a[3], r[3])]);
  return {x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2}; };
const ecartCentre = (e, u) => ({dx: e.pp.ox + u.x * e.pp.k - e.zone.w / 2, dy: e.pp.oy + u.y * e.pp.k - e.zone.h / 2});
const INVITE = 'Touchez une étiquette, une bulle ou un texte pour voir ses chevauchements.';
const f3 = v => typeof v === 'number' ? v.toFixed(3) : String(v);
/* un contrôle : son échec ou son exception est compté, sans arrêter les suivants */
async function controle(nom, fn){
  let r;
  try { r = await fn(); } catch (e){ r = [false, 'exception : ' + String(e && e.message || e).split('\n')[0]]; }
  R.ok(r[0], nom + (r[1] ? ' (' + r[1] + ')' : ''));
}
const erreurs = (A, k) => R.ok(!A.erreurs.length, k + ' : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ').slice(0, 300) : ''));

/* ---------- a, b, c, h : démonstration ---------- */
async function demonstration(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await demo(p);
    let busy = null;
    await controle('a : « Aperçu du plan » en tête de Sorties, l\'aperçu par-dessus l\'éditeur (rôle, nom, titre, focus sur « Fermer », S.pp), aria-busy pendant le calcul', async () => {
      busy = await ouvrirApercu(p, {busy: true});
      const r = await p.evaluate(() => {
        const S = window.__vcEd.etat, o = document.querySelector('.vc .vc-pp'), b0 = document.querySelector('.vc .vc-pcorps .vc-sorties button');
        const f = o.querySelector('[data-pp="fermer"]'), cs = getComputedStyle(o), rr = document.querySelector('.vc').getBoundingClientRect(), ro = o.getBoundingClientRect();
        return {premier: b0 ? b0.dataset.a + ' | ' + b0.textContent.replace(/\s+/g, ' ').trim() : '', role: o.getAttribute('role'), nom: o.getAttribute('aria-label'), modal: o.classList.contains('vc-modal') || !!document.querySelector('.vc .vc-modal'),
          titre: (o.querySelector('.vc-pp-haut') || o).textContent, focus: document.activeElement === f, fermer: f ? f.getAttribute('aria-label') + ' | ' + f.textContent.trim() : '',
          z: cs.zIndex, couvre: Math.abs(ro.left - rr.left) < 1 && Math.abs(ro.top - rr.top) < 1 && Math.abs(ro.width - rr.width) < 1 && Math.abs(ro.height - rr.height) < 1,
          pp: S.pp ? [S.pp.mode, S.pp.z, S.pp.choix, S.pp.iListe, S.pp.reperes, S.pp.calcul].join(',') : 'absent', panneau: S.panneau, calcul: getComputedStyle(o.querySelector('.vc-pp-calcul')).opacity};
      });
      /* m170 : le sous-titre dit qu'on y déplace étiquettes, bulles et textes */
      const bon = r.premier === 'apercu | Aperçu du planLa page 1 du PDF, à l\'échelle du livrable : déplacez étiquettes, bulles et textes' && r.role === 'dialog' && r.nom === 'Aperçu du plan' && !r.modal && /Aperçu du plan/.test(r.titre)
        && r.focus && r.fermer === 'Fermer l\'aperçu | Fermer' && r.z === '9' && r.couvre && r.pp === 'edl,1,-1,-1,false,false' && r.panneau === 'sorties' && r.calcul === '0'
        && busy.indexOf('true') >= 0 && busy[busy.length - 1] !== 'true';
      return [bon, JSON.stringify(r).slice(0, 400) + ' ; aria-busy ' + JSON.stringify(busy)];
    });
    await controle('b : rendu : pixels sombres dans la boîte d\'une étiquette ; un coin de la zone, hors de la page, sans pixel sombre (gris #C9D0D5)', async () => {
      const e = await etat(p), M = (await marques(p)).filter(m => m.k === 'etiq' && m.page === 1 && m.b && m.cx > 10 && m.cx < 200).sort((a, b) => b.w * b.h - a.w * a.h);
      if (!M.length) return [false, 'aucune étiquette'];
      const m = M[0], bx = await p.evaluate(m => window.__ppT.boiteCv([m.cx - m.w / 2, m.cy - m.h / 2, m.cx + m.w / 2, m.cy + m.h / 2]), m);
      const px = await p.evaluate(bx => window.__ppT.pixels(bx), bx), d = e.dpr;
      const coin = await p.evaluate(b => window.__ppT.pixels(b), [1, 1, 9 * d, 9 * d]);
      return [px.sombre > 0 && coin.sombre === 0 && coin.gris === coin.n && coin.n > 0, 'étiquette ' + px.sombre + '/' + px.n + ' sombres ; coin ' + coin.sombre + ' sombres, ' + coin.gris + '/' + coin.n + ' gris'];
    });
    await controle('c : livrable, état des lieux : les ordres de la page 1 relevés sont ceux que sortie(\'pdfEdl\') donne au vrai jsPDF', async () => {
      const n = await p.evaluate(() => window.__ppT.sortieEspionnee('pdfEdl')), ec = await p.evaluate(() => window.__ppT.ecartApercuLivrable()), m = await p.evaluate(() => window.__ppT.garder('edl0'));
      return [n === 1 && !ec && m > 50, n + ' document(s), ' + m + ' ordres' + (ec ? ' ; écart ' + ec : '')];
    });
    await controle('c : bouton « PDF » : un fichier .pdf de plus dans les fichiers enregistrés, l\'aperçu reste ouvert', async () => {
      const n0 = await p.evaluate(() => window.__fichiers.length);
      const r = await p.evaluate(() => { const b = document.querySelector('.vc .vc-pp [data-pp="pdf"]'); return b ? b.getAttribute('aria-label') + ' | ' + b.getAttribute('title') : ''; });
      await bouton(p, 'pdf');
      const ok = await attendreQue(p, n0 => window.__fichiers.length > n0, n0, 8000);
      const f = await p.evaluate(() => { const f = window.__fichiers[window.__fichiers.length - 1]; return f ? {nom: /\.pdf$/.test(f.nom), debut: f.debut.slice(0, 4)} : null; }), e = await etat(p);
      return [ok && f && f.nom && f.debut === '%PDF' && e.ouvert && !!e.pp && r === 'Faire le PDF de ce plan | Faire le PDF de ce plan', (ok ? 'fichier ' + JSON.stringify(f) : 'aucun fichier') + ', ' + (e.ouvert ? 'ouvert' : 'fermé') + ', ' + r];
    });
    await controle('c : livrable, avant-projet (puce « Avant-projet ») : les ordres relevés sont ceux de sortie(\'pdfAvp\') ; puces « État des lieux » | « Avant-projet »', async () => {
      const e0 = await etat(p);
      await bouton(p, 'plan', 'avp');
      await attendreQue(p, () => { const S = window.__vcEd.etat; return S.pp && S.pp.mode === 'avp' && !S.pp.calcul; });
      await attendre(p);
      const e1 = await etat(p), n = await p.evaluate(() => window.__ppT.sortieEspionnee('pdfAvp')), ec = await p.evaluate(() => window.__ppT.ecartApercuLivrable());
      const dif = await p.evaluate(() => window.__ppT.ecartGarde('edl0'));
      return [e0.plans.join() === 'edl:true,avp:false' && e1.plans.join() === 'edl:false,avp:true' && e1.pp.mode === 'avp' && e1.pp.z === 1 && n === 1 && !ec && !!dif,
        e0.plans.join() + ' → ' + e1.plans.join() + ', ' + (ec ? 'écart ' + ec : 'mêmes ordres') + (dif ? '' : ', ordres de l\'état des lieux')];
    });
    await controle('h : « Repères » : tirets du cadre utile (cyan) et aplat des zones réservées (nord, échelle graphique) présents avec les repères, absents sans eux ; aria-pressed', async () => {
      await bouton(p, 'plan', 'edl'); await attendreQue(p, () => { const S = window.__vcEd.etat; return S.pp && S.pp.mode === 'edl' && !S.pp.calcul; }); await attendre(p);
      const ligne = () => p.evaluate(() => { const s = window.__vcEd.etat.pp, c = s.chev.cadre; const b = window.__ppT.boiteCv([c[0], c[1], c[2], c[1]]); return window.__ppT.pixels([b[0], b[1] - 2, b[2], b[1] + 3]); });
      /* l'intérieur des deux zones réservées (zonesReservees du cadre c, à 1 mm de leurs bords) : la place du nord en haut à droite, le début
         de celle de l'échelle graphique en bas à gauche (elle va au moins jusqu'à c[0] + 38 mm) ; part des pixels teintés par l'aplat */
      const zones = () => p.evaluate(() => { const c = window.__vcEd.etat.pp.chev.cadre, T = window.__ppT;
        return [T.teinte([c[2] - 21, c[1] + 2, c[2] - 1, c[1] + 22]), T.teinte([c[0] + 5, c[3] - 13, c[0] + 30, c[3] - 5])].map(z => z.n ? z.t / z.n : -1); });
      const sans = await ligne(), zs = await zones(), e0 = await etat(p);
      await bouton(p, 'reperes'); await attendreQue(p, () => window.__vcEd.etat.pp.reperes); await attendre(p);
      const avec = await ligne(), za = await zones(), e1 = await etat(p);
      await bouton(p, 'reperes'); await attendreQue(p, () => !window.__vcEd.etat.pp.reperes); await attendre(p);
      const apres = await ligne(), zp = await zones();
      const cadre = await p.evaluate(() => JSON.stringify(window.__vcEd.etat.pp.chev.cadre));
      return [sans.cyan === 0 && avec.cyan > 30 && apres.cyan === 0 && e0.reperesBtn === 'false' && e1.reperesBtn === 'true' && cadre === '[7,7,212,199]'
        && zs.every(z => z === 0) && za.every(z => z > 0.3) && zp.every(z => z === 0),
        'cyan ' + sans.cyan + ' → ' + avec.cyan + ' → ' + apres.cyan + ' ; zones teintées ' + [zs, za, zp].map(z => z.map(f3).join('/')).join(' → ') + ' ; ' + e0.reperesBtn + ' → ' + e1.reperesBtn + ' ; cadre ' + cadre];
    });
    await controle('h : échelle : « Échelle : Auto (1/E) » en automatique, « Échelle : 1/200 » à l\'échelle imposée ; pas de bandeau', async () => {
      const E = await p.evaluate(() => window.VCroquis.echellesPlans(window.__vcEd.etat.doc).edl), e0 = await etat(p);
      await fermerApercu(p);
      await p.evaluate(() => { const ed = window.__vcEd; ed.etat.doc.echelle = 200; ed.synchroniser(); });
      await ouvrirApercu(p);
      const e1 = await etat(p);
      await fermerApercu(p);
      await p.evaluate(() => { const ed = window.__vcEd; ed.etat.doc.echelle = 0; ed.synchroniser(); });
      return [e0.echelle === 'Échelle : Auto (1/' + E + ')' && e1.echelle === 'Échelle : 1/200' && e0.bandeau === '' && e1.bandeau === '', JSON.stringify([e0.echelle, e1.echelle, e0.bandeau, e1.bandeau])];
    });
    await controle('c : fraîcheur : fermer, déplacer un objet du croquis, rouvrir : les ordres sont de nouveau ceux de sortie(\'pdfEdl\') et diffèrent de ceux d\'avant', async () => {
      await fermerApercu(p);
      await p.evaluate(() => { const ed = window.__vcEd, e = ed.etat.doc.el.find(x => x.k === 'pt' && x.t !== 'jonction'); e.x += 1.5; e.y -= 1; ed.synchroniser(); });
      await ouvrirApercu(p);
      const n = await p.evaluate(() => window.__ppT.sortieEspionnee('pdfEdl')), ec = await p.evaluate(() => window.__ppT.ecartApercuLivrable()), dif = await p.evaluate(() => window.__ppT.ecartGarde('edl0'));
      return [n === 1 && !ec && !!dif, (ec ? 'écart avec le livrable : ' + ec : 'mêmes ordres que le livrable') + (dif ? ', différents d\'avant' : ', mêmes qu\'avant')];
    });
    erreurs(A, 'démonstration');
  } finally { await A.fermer(); }
}

/* ---------- f : zoom et gestes, sur la démonstration ---------- */
async function zoom(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await demo(p); const pb = await ouvrirOuNoter(p);
    await controle('f : puces « Page », « × 2 », « × 4 » : z et aria-pressed ; « Page » recentre ; × 2 et × 4 autour du centre de la zone', async () => {
      if (pb) return [false, pb];
      const e1 = await etat(p), c1 = centrePage(e1);
      await bouton(p, 'zoom', 2); await attendreQue(p, () => window.__vcEd.etat.pp.z === 2); await attendre(p); const e2 = await etat(p), c2 = centrePage(e2);
      await bouton(p, 'zoom', 4); await attendreQue(p, () => window.__vcEd.etat.pp.z === 4); await attendre(p); const e4 = await etat(p), c4 = centrePage(e4);
      await bouton(p, 'zoom', 1); await attendreQue(p, () => window.__vcEd.etat.pp.z === 1); await attendre(p); const e5 = await etat(p);
      const pres = (a, b) => Math.abs(a.x - b.x) < 1e-6 && Math.abs(a.y - b.y) < 1e-6;
      return [centree(e1) && e1.zoom.join() === 'Page:true,× 2:false,× 4:false' && e2.zoom.join() === 'Page:false,× 2:true,× 4:false' && e4.zoom.join() === 'Page:false,× 2:false,× 4:true'
        && Math.abs(e2.pp.k - 2 * e1.pp.k) < 1e-9 && Math.abs(e4.pp.k - 4 * e1.pp.k) < 1e-9 && pres(c1, c2) && pres(c1, c4) && centree(e5) && e5.zoom.join() === 'Page:true,× 2:false,× 4:false',
        [e1, e2, e4, e5].map(e => e.zoom.join('/')).join(' ; ') + ' ; centres ' + [c1, c2, c4].map(c => f3(c.x) + ',' + f3(c.y)).join(' ')];
    });
    await controle('f : molette : zoom autour du pointeur, borné à 8 puis à 1 (page recentrée) ; rendu 150 ms après le dernier cran', async () => {
      if (pb) return [false, pb];
      const e0 = await etat(p), c = dansZone(e0, e0.zone.w / 2 + 40, e0.zone.h / 2 - 30);
      await p.mouse.move(c.x, c.y); await p.mouse.wheel(0, -400); await C.pause(p, 40);
      const e1 = await etat(p);
      await attendre(p); const e2 = await etat(p);
      await p.mouse.wheel(0, -6000); await C.pause(p, 60); await attendre(p); const e3 = await etat(p);
      await p.mouse.wheel(0, 9000); await C.pause(p, 60); await attendre(p); const e4 = await etat(p);
      const z1 = Math.pow(1.0018, 400);
      return [Math.abs(e2.pp.z - z1) < 1e-6 && !!e1.transform && !e2.transform && e3.pp.z === 8 && e4.pp.z === 1 && centree(e4),
        'z ' + [e2, e3, e4].map(e => f3(e.pp.z)).join(' → ') + ' (attendu ' + f3(z1) + ', 8, 1) ; transformation pendant le geste : ' + (e1.transform ? 'oui' : 'non')];
    });
    await controle('f : pince à deux doigts (CDP) : z change, rendu refait à la fin (canevas sans transformation)', async () => {
      if (pb) return [false, pb];
      const e0 = await etat(p), c = dansZone(e0, e0.zone.w / 2, e0.zone.h / 2);
      await pincer(p, c, 40, 120); await attendre(p); const e1 = await etat(p);
      const cp1 = centrePage(e1);
      const bon = e1.pp.z > 2 && e1.pp.z <= 8 && !e1.transform && cp1.x >= 0 && cp1.x <= 297 && cp1.y >= 0 && cp1.y <= 210;
      await bouton(p, 'zoom', 1); await attendreQue(p, () => window.__vcEd.etat.pp.z === 1); await attendre(p); await C.pause(p, 450);
      return [bon, 'z ' + f3(e0.pp.z) + ' → ' + f3(e1.pp.z) + ', transformation « ' + e1.transform + ' »'];
    });
    await controle('f : déplacement au doigt : rien à × 1 ; à × 2, la page suit le doigt, bornée (le point du centre de la zone reste sur la page)', async () => {
      if (pb) return [false, pb];
      const e0 = await etat(p), c = dansZone(e0, e0.zone.w / 2, e0.zone.h / 2);
      await glisserDoigt(p, c, {x: c.x - 120, y: c.y - 80}); await C.pause(p, 100); await attendre(p); const e1 = await etat(p);
      await bouton(p, 'zoom', 2); await attendreQue(p, () => window.__vcEd.etat.pp.z === 2); await attendre(p); const e2 = await etat(p);
      await glisserDoigt(p, c, {x: c.x - 80, y: c.y - 50}); await attendre(p); const e3 = await etat(p);
      const a = dansZone(e0, e0.zone.w - 20, e0.zone.h - 20), b = dansZone(e0, 20, 20);
      await glisserDoigt(p, a, b); await attendre(p); const e4 = await etat(p), c4 = centrePage(e4);
      const dx = e3.pp.ox - e2.pp.ox, dy = e3.pp.oy - e2.pp.oy;
      return [e1.pp.ox === e0.pp.ox && e1.pp.oy === e0.pp.oy && Math.abs(dx + 80) < 1.5 && Math.abs(dy + 50) < 1.5 && Math.abs(c4.x - 297) < 1e-6 && c4.y >= -1e-6 && c4.y <= 210 + 1e-6 && e4.pp.z === 2,
        'à × 1 : ' + f3(e1.pp.ox - e0.pp.ox) + ', ' + f3(e1.pp.oy - e0.pp.oy) + ' ; à × 2 : ' + f3(dx) + ', ' + f3(dy) + ' ; borne : centre ' + f3(c4.x) + ', ' + f3(c4.y)];
    });
    await controle('f : double toucher dans le vide : × 1 → × 2 (autour du point) → × 1 (page recentrée)', async () => {
      if (pb) return [false, pb];
      await bouton(p, 'zoom', 1); await attendreQue(p, () => window.__vcEd.etat.pp.z === 1); await attendre(p); await C.pause(p, 450);
      const e0 = await etat(p), q = vide(e0);
      await toucher(p, q, 90); await toucher(p, q, 60); await attendre(p); const e1 = await etat(p);
      await C.pause(p, 400);
      const q1 = vide(e1);
      await toucher(p, q1, 90); await toucher(p, q1, 60); await attendre(p); const e2 = await etat(p);
      return [e0.pp.z === 1 && e1.pp.z === 2 && e2.pp.z === 1 && centree(e2) && e1.pp.choix === -1, 'z ' + [e0, e1, e2].map(e => e.pp.z).join(' → ')];
    });
    await controle('f : toucher, glisser, toucher au même endroit en moins de 380 ms : pas un double toucher (z gardé à × 4, le glissé appliqué)', async () => {
      if (pb) return [false, pb];
      /* × 4, le centre de la zone poussé contre le bord droit de la page (trois glissés vers la gauche, la borne arrête la page) : la droite
         de la zone est hors de la page, donc vide */
      await bouton(p, 'zoom', 4); await attendreQue(p, () => window.__vcEd.etat.pp.z === 4); await attendre(p);
      const e0 = await etat(p);
      for (let r = 0; r < 3; r++){ await glisserDoigt(p, dansZone(e0, e0.zone.w - 20, e0.zone.h / 2), dansZone(e0, 20, e0.zone.h / 2)); await attendre(p); await C.pause(p, 450); }
      const e1 = await etat(p), q = dansZone(e1, e1.zone.w * 0.8, e1.zone.h / 2), xq = (e1.zone.w * 0.8 - e1.pp.ox) / e1.pp.k;
      const s = await p.context().newCDPSession(p), t = (type, pts) => s.send('Input.dispatchTouchEvent', {type, touchPoints: pts});
      /* glissé vif à dessein, sans LEVER : la suite reste brève (moins de 330 ms), et le troisième toucher n'a besoin que de pointerdown
         et de pointerup, que la glissade laisse passer (il l'arrête) ; depuis m171, la zone n'en lance plus aucune */
      let dt = 0;
      try {
        const t0 = Date.now();
        await t('touchStart', [{x: q.x, y: q.y, id: 1}]); await t('touchEnd', []);
        await t('touchStart', [{x: q.x, y: q.y, id: 2}]);
        for (let k = 1; k <= 6; k++) await t('touchMove', [{x: q.x + 10 * k, y: q.y, id: 2}]);
        await t('touchEnd', []);
        dt = Date.now() - t0;
        await t('touchStart', [{x: q.x, y: q.y, id: 3}]); await t('touchEnd', []);
      } finally { await s.detach(); }
      await C.pause(p, 100); await attendre(p); const e2 = await etat(p);
      await bouton(p, 'zoom', 1); await attendreQue(p, () => window.__vcEd.etat.pp.z === 1); await attendre(p); await C.pause(p, 450);
      return [xq > 297 && dt < 330 && e2.pp.z === 4 && Math.abs(e2.pp.ox - e1.pp.ox - 60) < 1.5,
        'point touché à ' + f3(xq) + ' mm (hors de la page), ' + dt + ' ms jusqu\'au second toucher ; z ' + e2.pp.z + ', glissé de ' + f3(e2.pp.ox - e1.pp.ox) + ' px (attendus 60)'];
    });
    await controle('f : trois doigts : lever un doigt de la pince la finit (rendu refait, plus de transformation) ; les deux doigts restants ne bougent plus la page', async () => {
      if (pb) return [false, pb];
      const e0 = await etat(p), c = dansZone(e0, e0.zone.w / 2, e0.zone.h / 2);
      const s = await p.context().newCDPSession(p), t = (type, pts) => s.send('Input.dispatchTouchEvent', {type, touchPoints: pts});
      const pt = (dx, id) => ({x: c.x + dx, y: c.y, id}), d3 = {x: c.x, y: c.y + 100, id: 3};
      let e1 = null, e2 = null;
      try {
        await t('touchStart', [pt(-40, 1)]); await C.pause(p, 30);
        await t('touchStart', [pt(-40, 1), pt(40, 2)]);
        for (let k = 1; k <= 6; k++){ const d = 40 + 10 * k; await t('touchMove', [pt(-d, 1), pt(d, 2)]); }
        await t('touchStart', [pt(-100, 1), pt(100, 2), d3]);
        await t('touchEnd', [pt(-100, 1)]);
        await C.pause(p, 150); e1 = await etat(p);
        for (let k = 1; k <= 4; k++) await t('touchMove', [pt(100 + 15 * k, 2), {x: d3.x, y: d3.y + 15 * k, id: 3}]);
        await C.pause(p, 150); e2 = await etat(p);
        await t('touchEnd', []);
      } finally { await s.detach(); }
      await C.pause(p, 150); await attendre(p); const e3 = await etat(p);
      await bouton(p, 'zoom', 1); await attendreQue(p, () => window.__vcEd.etat.pp.z === 1); await attendre(p); await C.pause(p, 450);
      return [e1.pp.z > 1.5 && !e1.transform && !e2.transform && e2.pp.z === e1.pp.z && e2.pp.ox === e1.pp.ox && e3.pp.z === e1.pp.z && e3.pp.choix === -1,
        'z ' + f3(e0.pp.z) + ' → ' + f3(e1.pp.z) + ', transformation après le lever « ' + e1.transform + ' », puis « ' + e2.transform + ' » ; z ensuite ' + f3(e2.pp.z) + ', ' + f3(e3.pp.z)];
    });
    erreurs(A, 'zoom');
  } finally { await A.fermer(); }
}

/* ---------- d, e : compteur et parcours ---------- */
/* anomalies saisies à la main des dessins du compteur (m179 ; m198 : tronconCourt) */
const ANOM = {troncon: () => [{id: 'm1', objId: 'T', reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'}]};
ANOM.tronconCourt = ANOM.troncon;
async function compteur(){
  const A = await croquisNeuf(), p = A.p;
  try {
    const cas = [['aucun', 'Aucun chevauchement'], ['un', '1 chevauchement'], ['trois', /^[2-9] chevauchements$/], ['coupe1', 'Aucun chevauchement · 1 coupé par le cadre'],
      ['coupe2', 'Aucun chevauchement · 2 coupés par le cadre'], ['horsPage', 'Aucun chevauchement · 1 coupé par le cadre'],
      ['troncon', 'Aucun chevauchement'], ['tronconCourt', 'Aucun chevauchement · 1 coupé par le cadre'], ['regard45', '1 chevauchement']];
    /* m198 : dessins sans entrée, « ‹ » et « › » désactivés */
    const sansEntree = k => k === 'aucun' || k === 'troncon';
    /* m180 : distance du centre du regard de regard45 au bord de sa forme, en x comme en y : coin du carré de 3,2 mm tourné de 45°, plus
       le demi-trait de 0,3 mm */
    const D45 = 1.6 * Math.SQRT2 + .15;
    for (const [k, att] of cas){
      await controle('d : compteur, dessin « ' + k + ' » : ' + att + (sansEntree(k) ? ' ; « ‹ » et « › » désactivés' : '')
        + (k === 'troncon' ? ' ; une bulle, sa forme dans le cadre (m198 : la bulle d\'un tronçon vu sur 2 cm au moins, ancre hors du cadre, se pose sur ce morceau ; avant : « 1 coupé par le cadre »)' : '')
        + (k === 'tronconCourt' ? ' ; « › » choisit la bulle, « 1/1 · La bulle 1 sort du cadre. » (m179 : la bulle d\'un tronçon visible, ancre hors du cadre ; depuis m198, vu sur moins de 2 cm)' : '')
        + (k === 'regard45' ? ' ; « › » choisit l\'étiquette ; le contour du regard se dessine (orange à son coin gauche) ; la boîte de sa forme va à 1,6 √2 + 0,15 = 2,413 mm de son centre de chaque côté, à 1e-6 (m180 : forme réelle, tournée ; avant : « Aucun chevauchement »)' : ''), async () => {
        await fermerApercu(p); await dessin(p, D[k](), null, ANOM[k] && ANOM[k]()); await ouvrirApercu(p);
        const e = await etat(p), bon = typeof att === 'string' ? e.compte === att : att.test(e.compte);
        let suite = true, dit = '';
        /* m198 : la bulle de T, posée sur son morceau visible : la boîte de sa forme dans le cadre [7, 7, 212, 199] */
        if (k === 'troncon'){
          const b = (await marques(p)).filter(m => m.k === 'bulle'), B = b.length === 1 ? b[0].b : null;
          suite = !!B && B[0] >= 7 && B[1] >= 7 && B[2] <= 212 && B[3] <= 199;
          dit = ' ; ' + b.length + ' bulle(s)' + (B ? ', forme ' + B.map(f3).join(', ') : '');
        }
        /* m179 : « › » choisit la bulle coupée ; sa ligne d'info dit qu'elle sort du cadre, et non qu'elle est hors du cadre comme son objet */
        if (k === 'tronconCourt'){
          const M = await marques(p), b = M.filter(m => m.k === 'bulle'), ib = b.length === 1 ? b[0].i : -1;
          let e2 = null;
          if (e.suiv === false){ await bouton(p, 'suiv'); await attendreQue(p, () => window.__vcEd.etat.pp.iListe === 0); await attendre(p); e2 = await etat(p); }
          suite = !!e2 && ib >= 0 && e2.pp.iListe === 0 && e2.pp.choix === ib && e2.info === '1/1 · La bulle 1 sort du cadre.'
            && e2.info.includes('sort du cadre') && !e2.info.includes('hors du cadre, comme son objet');
          dit = ' ; ' + b.length + ' bulle(s), indice ' + ib + (e2 ? ' ; après « › » : rang ' + e2.pp.iListe + ', choix ' + e2.pp.choix + ', « ' + e2.info + ' »' : ' ; « › » désactivé');
        }
        /* m180 : « › » choisit l'étiquette, le déplaçable de la paire ; le contour de la forme du regard se dessine : pixels orange (getImageData)
           à ± 4 px CSS du coin gauche de sa forme, loin de l'étiquette ; la boîte de sa forme (marques()) va à D45 de son centre */
        if (k === 'regard45'){
          const M = await marques(p), s = M.find(m => m.k === 'symb' && m.id === 'R'), et = M.find(m => m.k === 'etiq' && m.id === 'R');
          let e2 = null, px = null;
          if (s && et && e.suiv === false){
            await bouton(p, 'suiv'); await attendreQue(p, () => window.__vcEd.etat.pp.iListe === 0); await attendre(p); e2 = await etat(p);
            px = await p.evaluate(([i, D45]) => {
              const S = window.__vcEd.etat, T = window.__ppT, A = S.pp.rel.marques[i].A, d = S.dpr, c = T.boiteCv([A.x - D45, A.y, A.x - D45, A.y]);
              return {A: [A.x, A.y], orange: T.pixels([c[0] - 4 * d, c[1] - 4 * d, c[2] + 4 * d, c[3] + 4 * d]).orange};
            }, [s.i, D45]);
          }
          const ecart = s && s.b && px ? Math.max(Math.abs(s.b[0] - px.A[0] + D45), Math.abs(s.b[1] - px.A[1] + D45), Math.abs(s.b[2] - px.A[0] - D45), Math.abs(s.b[3] - px.A[1] - D45)) : Infinity;
          suite = !!e2 && e2.pp.iListe === 0 && e2.pp.choix === et.i && px.orange > 5 && ecart < 1e-6;
          dit = ' ; regard ' + (s ? s.i : 'absent') + ', étiquette ' + (et ? et.i : 'absente') + (e2 ? ' ; après « › » : rang ' + e2.pp.iListe + ', choix ' + e2.pp.choix
            + ' ; orange au coin gauche : ' + px.orange + ' px' : ' ; « › » non pressé') + ' ; boîte de la forme du regard ' + (s && s.b ? s.b.map(f3).join(', ') : 'absente')
            + (px ? ' (centre ' + px.A.map(f3).join(', ') + ' ; écart ' + ecart.toExponential(2) + ')' : '');
        }
        return [bon && suite && (!sansEntree(k) || (e.prec === true && e.suiv === true)) && (sansEntree(k) || e.prec === false), '« ' + e.compte + ' » ; ‹ ' + e.prec + ', › ' + e.suiv + ' ; ' + e.nPaires + ' paires, ' + e.nCoupes + ' coupes' + dit];
      });
    }
    /* reprise de m168 (A17) : chaque pas choisit le déplaçable de l'entrée (avant : aucun) et nomme d'abord celui-ci : dans la paire de deux
       étiquettes, celle du dessus (B, la dernière dessinée). Ici, l'ordre de lecture est celui du moteur (la paire, plus haute, puis la coupe) */
    await controle('e : parcours « › », « › », « ‹ », boucle dans les deux sens ; textes « 1/2 · … se chevauchent. » (l\'étiquette du dessus nommée d\'abord) et « 2/2 · … sort du cadre. » ; à chaque pas, le déplaçable choisi (reprise : avant, aucun)', async () => {
      await fermerApercu(p); await dessin(p, D.parcours()); await ouvrirApercu(p);
      const M = await marques(p), et = id => { const m = M.find(m => m.k === 'etiq' && m.id === id); return m ? m.i : -1; };
      const pas = async b => { const i0 = (await etat(p)).pp.iListe; await bouton(p, b); await attendreQue(p, i0 => window.__vcEd.etat.pp.iListe !== i0, i0); return etat(p); };
      const e0 = await etat(p), s1 = await pas('suiv'), s2 = await pas('suiv'), s3 = await pas('prec'), s4 = await pas('prec'), s5 = await pas('suiv');
      const P = '1/2 · L\'étiquette « Regard fictif B » et l\'étiquette « Regard fictif A » se chevauchent.', Cq = '2/2 · L\'étiquette « Regard fictif C » sort du cadre.';
      const suite = [s1, s2, s3, s4, s5].map(e => e.pp.iListe).join(), ch = [s1, s2, s3, s4, s5].map(e => e.pp.choix).join(), att = [et('B'), et('Cc'), et('B'), et('Cc'), et('B')].join();
      return [e0.compte === '1 chevauchement · 1 coupé par le cadre' && e0.pp.iListe === -1 && suite === '0,1,0,1,0' && s1.info === P && s2.info === Cq && s3.info === P && s4.info === Cq
        && s5.info === P && et('B') > et('A') && ch === att,
        '« ' + e0.compte + ' » ; rangs ' + suite + ' ; choix ' + ch + ' (attendus ' + att + ') ; « ' + s1.info + ' » ; « ' + s2.info + ' »'];
    });
    await controle('e : « ‹ » depuis aucune entrée : la dernière, son élément coupé choisi (reprise) ; un toucher dans le vide efface le parcours (texte d\'invite)', async () => {
      const e0 = await etat(p), iC = ((await marques(p)).find(m => m.k === 'etiq' && m.id === 'Cc') || {i: -1}).i;
      await toucher(p, vide(e0)); const e1 = await etat(p);
      await bouton(p, 'prec'); await attendreQue(p, () => window.__vcEd.etat.pp.iListe === 1); const e2 = await etat(p);
      return [e1.pp.iListe === -1 && e1.pp.choix === -1 && e1.info === INVITE && e2.pp.iListe === 1 && e2.pp.choix === iC && e2.info === '2/2 · L\'étiquette « Regard fictif C » sort du cadre.',
        'rangs ' + e0.pp.iListe + ' → ' + e1.pp.iListe + ' → ' + e2.pp.iListe + ' ; choix ' + e2.pp.choix + ' (attendu ' + iC + ') ; « ' + e1.info + ' »'];
    });
    /* reprise de m168 (A17) : remplace « à × 4, « › » centre la vue … ; à × 1, rien ne bouge » ; le point de l'entrée est pris dans les marques
       attendues (la paire A-B, puis la coupe de Cc), plus dans l'ordre du moteur */
    await controle('e : « › » montre l\'entrée à × 2, centrée sur le centre de la boîte de ses formes (à 1 px près), depuis « Page » (× 1) comme depuis × 4 (reprise : avant, centrée à z > 1 seulement, z inchangé)', async () => {
      const M = await marques(p), et = id => { const m = M.find(m => m.k === 'etiq' && m.id === id); return m ? m.i : -1; }, res = [];
      for (const [z0, att, ids] of [[1, 0, [et('A'), et('B')]], [4, 1, [et('Cc')]]]){
        await bouton(p, 'zoom', z0); await attendreQue(p, z0 => window.__vcEd.etat.pp.z === z0, z0); await attendre(p);
        await bouton(p, 'suiv'); await attendreQue(p, att => window.__vcEd.etat.pp.iListe === att, att); await attendre(p);
        const e = await etat(p), d = ecartCentre(e, centreMarques(M, ids));
        res.push({z0, z: e.pp.z, dx: d.dx, dy: d.dy});
      }
      return [res.every(r => r.z === 2 && Math.abs(r.dx) <= 1 && Math.abs(r.dy) <= 1),
        res.map(r => 'depuis × ' + r.z0 + ' : z ' + f3(r.z) + ', écart ' + f3(r.dx) + ', ' + f3(r.dy) + ' px').join(' ; ')];
    });
    /* ---------- e, reprise de m168 (A17) : « ‹ › » dans l'ordre de lecture, vue « × 2 » centrée, déplaçable choisi (dessin « lecture ») ---------- */
    await fermerApercu(p); await dessin(p, D.lecture()); const pbL = await ouvrirOuNoter(p);
    const ML = pbL ? [] : await marques(p), et = id => { const m = ML.find(m => m.k === 'etiq' && m.id === id); return m ? m.i : -1; };
    const iH = (ML.find(m => m.k === 'symb' && m.id === 'H') || {i: -1}).i, TX = Object.fromEntries(D.lecture().filter(o => o.p.etiq).map(o => [o.id, o.p.etiq]));
    /* l'ordre attendu, écrit en dur : la coupe de Cc (la plus haute), les paires A-B puis E-F (même hauteur à 0,1 mm près ; A-B à gauche),
       l'étiquette de G sur le symbole de H (la plus basse) ; pour chacune, ses marques, le déplaçable choisi d'abord (dans une paire de deux
       étiquettes, celle du dessus, B ou F : vérifié plus bas), et le texte de sa ligne d'info */
    const ORDRE = [
      {nom: 'C', ids: [et('Cc')], info: 'L\'étiquette « Regard fictif C » sort du cadre.'},
      {nom: 'A-B', ids: [et('B'), et('A')], info: 'L\'étiquette « Regard fictif B » et l\'étiquette « Regard fictif A » se chevauchent.'},
      {nom: 'E-F', ids: [et('F'), et('E')], info: 'L\'étiquette « Regard fictif F » et l\'étiquette « Regard fictif E » se chevauchent.'},
      {nom: 'G-H', ids: [et('G'), iH], info: 'L\'étiquette « Regard fictif G » et le symbole « Regard » se chevauchent.'}];
    const ligne = k => (k + 1) + '/4 · ' + ORDRE[k].info;
    const ep = i => p.evaluate(i => window.__ppT.epaisseur(i), i);
    let av = [], ar = [];
    await controle('e : ordre de lecture (reprise, A17) : « › » fait le tour de haut en bas puis de gauche à droite (coupe de Cc, paires A-B et E-F à la même hauteur à 0,1 mm près, G sur le symbole de H) et revient à la première ; « ‹ » le parcourt à rebours ; l\'ordre écrit en dur est celui des centres des boîtes (à 0,1 mm), et pas celui du moteur, ni celui qu\'on aurait sans l\'arrondi ou avec le centre du seul déplaçable', async () => {
      if (pbL) return [false, pbL];
      const cle = ids => ids.slice().sort((a, b) => a - b).join('+'), att = ORDRE.map(o => cle(o.ids));
      const moteur = await p.evaluate(() => { const c = window.__vcEd.etat.pp.chev; return c.paires.map(x => x.a + '+' + x.b).concat(c.coupes.map(x => String(x.i))); });
      const ctr = ORDRE.map(o => { const u = centreMarques(ML, o.ids); return {x: Math.round(u.x * 10), y: Math.round(u.y * 10)}; });
      const lecture = ctr.every((c, k) => !k || ctr[k - 1].y < c.y || (ctr[k - 1].y === c.y && ctr[k - 1].x < c.x));
      /* le dessin met à l'épreuve l'arrondi et la clé prise sur l'union des formes : sans l'arrondi (centres bruts), ou avec le centre du seul
         déplaçable (B, F), E-F passerait avant A-B */
      const brut = ORDRE.map(o => centreMarques(ML, o.ids)), seul = ORDRE.map(o => centreMarques(ML, o.ids.slice(0, 1)));
      const piege = brut[1].y > brut[2].y && Math.round(seul[1].y * 10) > Math.round(seul[2].y * 10);
      const pas = async b => { const i0 = (await etat(p)).pp.iListe; await bouton(p, b); await attendreQue(p, i0 => window.__vcEd.etat.pp.iListe !== i0, i0); return etat(p); };
      for (let k = 0; k < 5; k++) av.push(await pas('suiv'));
      for (let k = 0; k < 5; k++) ar.push(await pas('prec'));
      const lAv = av.map(e => e.info), lAr = ar.map(e => e.info), tAv = [0, 1, 2, 3, 0].map(ligne), tAr = [3, 2, 1, 0, 3].map(ligne);
      const bon = moteur.slice().sort().join() === att.slice().sort().join() && moteur.join() !== att.join() && lecture && ctr[1].y === ctr[2].y && ctr[0].y < ctr[1].y
        && piege && lAv.join('|') === tAv.join('|') && lAr.join('|') === tAr.join('|');
      const ecart = (L, T) => { const k = L.findIndex((x, j) => x !== T[j]); return k < 0 ? '' : ' ; pas ' + (k + 1) + ' : « ' + L[k] + ' » au lieu de « ' + T[k] + ' »'; };
      return [bon, 'moteur ' + moteur.join(' ') + ', attendu ' + att.join(' ') + ' ; centres (0,1 mm) ' + ctr.map(c => c.x + ',' + c.y).join(' ') + (lecture ? '' : ' hors de l\'ordre de lecture')
        + ' ; hauteurs A-B ' + brut[1].y.toFixed(4) + ' (B seul ' + seul[1].y.toFixed(4) + '), E-F ' + brut[2].y.toFixed(4) + ' mm' + (piege ? '' : ' : le dessin ne met plus à l\'épreuve l\'arrondi ni la clé de l\'union')
        + ' ; rangs › ' + av.map(e => e.pp.iListe).join() + ', ‹ ' + ar.map(e => e.pp.iListe).join() + ecart(lAv, tAv) + ecart(lAr, tAr)];
    });
    await controle('e : déplaçable choisi à chaque pas (reprise, A17) : la coupe, son étiquette (Cc) ; une paire de deux étiquettes, celle du dessus (indice le plus grand : B, F), nommée la première ; l\'étiquette contre un symbole (G)', async () => {
      if (pbL) return [false, pbL];
      if (av.length < 4) return [false, 'parcours non fait'];
      const ch = av.slice(0, 4).map(e => e.pp.choix), att = ORDRE.map(o => o.ids[0]), dessus = et('B') === Math.max(et('A'), et('B')) && et('F') === Math.max(et('E'), et('F'));
      const premier = av.slice(0, 4).every((e, k) => { const m = ML[e.pp.choix]; return !!m && e.info.indexOf((k + 1) + '/4 · L\'étiquette « ' + TX[m.id] + ' »') === 0; });
      return [dessus && ch.join() === att.join() && premier && ar.slice(0, 4).every((e, k) => e.pp.choix === ORDRE[[3, 2, 1, 0][k]].ids[0]),
        'choix ' + ch.join() + ' (attendus ' + att.join() + ') ; à rebours ' + ar.slice(0, 4).map(e => e.pp.choix).join() + ' ; indices A ' + et('A') + ', B ' + et('B') + ', E ' + et('E') + ', F ' + et('F')];
    });
    await controle('e : « › » montre l\'entrée à × 2 (reprise, A17) : depuis « Page », depuis × 4 et après la molette, z = 2, puce « × 2 » pressée, le centre de la boîte de l\'entrée au centre de la zone (à 1 px près), son déplaçable choisi, la ligne d\'info du parcours', async () => {
      if (pbL) return [false, pbL];
      const res = [];
      const avant = [['Page', () => bouton(p, 'zoom', 1), z => z === 1], ['× 4', () => bouton(p, 'zoom', 4), z => z === 4],
        ['molette', async () => { const e = await etat(p), c = dansZone(e, e.zone.w / 2, e.zone.h / 2); await p.mouse.move(c.x, c.y); await p.mouse.wheel(0, -300); }, z => z > 2.5 && z < 8]];
      for (const [nom, fn, ok] of avant){
        await fn(); await C.pause(p, 60); await attendre(p);
        const e0 = await etat(p), i0 = e0.pp.iListe;
        await bouton(p, 'suiv'); await attendreQue(p, i0 => window.__vcEd.etat.pp.iListe !== i0, i0); await attendre(p);
        const e = await etat(p), k = e.pp.iListe, d = k >= 0 ? ecartCentre(e, centreMarques(ML, ORDRE[k].ids)) : {dx: NaN, dy: NaN};
        res.push({nom, avant: ok(e0.pp.z), z0: e0.pp.z, z: e.pp.z, zoom: e.zoom.join(' '), dx: d.dx, dy: d.dy, choix: k >= 0 && e.pp.choix === ORDRE[k].ids[0], info: k >= 0 && e.info === ligne(k), k});
      }
      return [res.length === 3 && res.every(r => r.avant && r.z === 2 && r.zoom === 'Page:false × 2:true × 4:false' && Math.abs(r.dx) <= 1 && Math.abs(r.dy) <= 1 && r.choix && r.info),
        res.map(r => r.nom + ' (z ' + f3(r.z0) + ') → rang ' + r.k + ', z ' + f3(r.z) + ', « ' + r.zoom + ' », écart ' + f3(r.dx) + ', ' + f3(r.dy) + ' px, choix ' + r.choix + ', ligne ' + r.info).join(' ; ')];
    });
    /* le contour de base se mesure dans la même vue : un toucher dans le vide efface le choix et le parcours sans bouger la vue ; trois « › »
       retrouvent ensuite la paire E-F, à la même vue, pour le contrôle suivant. Dans cette vue à × 2, le liseré fort n'épaissit le trait
       mesuré que d'environ 0,3 px (0,75 px à × 1, contrôle g) ; d'où les seuils : plus de 0,15 px pour F, moins de 0,1 px d'écart pour E
       (dans la même vue, son trait de base est le même) */
    await controle('e : pendant le parcours, le liseré fort (2,5 px sur un liseré blanc) entoure le seul déplaçable choisi (F) ; l\'autre étiquette de la paire (E) garde le contour de base, mesuré dans la même vue sans choix ni parcours (reprise : avant, rien n\'est choisi)', async () => {
      if (pbL) return [false, pbL];
      const e = await etat(p); if (e.pp.iListe !== 2) return [false, 'pas sur la paire E-F (rang ' + e.pp.iListe + ')'];
      const vue = x => [x.pp.z, x.pp.k, x.pp.ox, x.pp.oy].join(), eF = await ep(et('F')), eE = await ep(et('E'));
      await toucher(p, vide(e)); const e0 = await etat(p), bF = await ep(et('F')), bE = await ep(et('E'));
      for (let k = 0; k < 3; k++){ const i0 = (await etat(p)).pp.iListe; await bouton(p, 'suiv'); await attendreQue(p, i0 => window.__vcEd.etat.pp.iListe !== i0, i0); }
      await attendre(p); const e1 = await etat(p);
      const meme = vue(e0) === vue(e) && e0.pp.choix === -1 && e0.pp.iListe === -1 && vue(e1) === vue(e) && e1.pp.iListe === 2 && e1.pp.choix === et('F');
      return [e.pp.choix === et('F') && meme && bF > 1.2 && bE > 1.2 && eF - bF > 0.15 && Math.abs(eE - bE) < 0.1,
        'trait orange de F ' + f3(eF) + ' px, de E ' + f3(eE) + ' px ; même vue, sans choix ni parcours : F ' + f3(bF) + ', E ' + f3(bE) + ' px'
        + (meme ? '' : ' ; vue ou état changés (vue ' + vue(e) + ' | ' + vue(e0) + ' | ' + vue(e1) + ' ; rang ' + e1.pp.iListe + ', choix ' + e1.pp.choix + ')')];
    });
    await controle('e : après « › », un toucher sur l\'autre étiquette de la paire (E) prend la main (parcours effacé, texte du choix) ; un toucher dans le vide efface le choix et le parcours (invite)', async () => {
      if (pbL) return [false, pbL];
      const e0 = await etat(p), mE = ML[et('E')];
      const pre = e0.pp.iListe === 2 && e0.pp.choix === et('F') && e0.info === ligne(2);
      await toucher(p, await p.evaluate(([x, y]) => window.__ppT.versEcran(x, y), [mE.b[0] + 2, (mE.b[1] + mE.b[3]) / 2])); const e1 = await etat(p);
      await toucher(p, vide(e1)); const e2 = await etat(p);
      return [pre && e1.pp.choix === et('E') && e1.pp.iListe === -1 && e1.info === 'Étiquette « Regard fictif E » · chevauche l\'étiquette « Regard fictif F »'
        && e2.pp.choix === -1 && e2.pp.iListe === -1 && e2.info === INVITE,
        'avant : rang ' + e0.pp.iListe + ', choix ' + e0.pp.choix + ' ; toucher sur E : rang ' + e1.pp.iListe + ', choix ' + e1.pp.choix + ', « ' + e1.info + ' » ; dans le vide : rang ' + e2.pp.iListe + ', choix ' + e2.pp.choix + ', « ' + e2.info + ' »'];
    });
    await controle('e : « ‹ » depuis aucune entrée : la dernière de l\'ordre de lecture (G sur le symbole de H ; reprise : avant, la dernière du moteur, la coupe), à × 2 et centrée, son étiquette choisie', async () => {
      if (pbL) return [false, pbL];
      const e0 = await etat(p);
      await bouton(p, 'prec'); await attendreQue(p, () => window.__vcEd.etat.pp.iListe >= 0); await attendre(p); const e1 = await etat(p), d = ecartCentre(e1, centreMarques(ML, ORDRE[3].ids));
      return [e0.pp.iListe === -1 && e1.pp.iListe === 3 && e1.pp.choix === et('G') && e1.pp.z === 2 && Math.abs(d.dx) <= 1 && Math.abs(d.dy) <= 1 && e1.info === ligne(3),
        'rang ' + e0.pp.iListe + ' → ' + e1.pp.iListe + ', choix ' + e1.pp.choix + ' (attendu ' + et('G') + '), z ' + f3(e1.pp.z) + ', écart ' + f3(d.dx) + ', ' + f3(d.dy) + ' px ; « ' + e1.info + ' »'];
    });
    /* reprise de m168 (A17) : « ‹ › » efface le dernier toucher (ppTap). Le toucher qui suit est donc un premier toucher : il prend l'étiquette
       du dessus (B), même au même endroit que le toucher d'avant et dans la même vue ; sans cela, il passerait à celle de dessous (A) */
    await controle('e : après « › », un toucher au même endroit que le toucher d\'avant (même vue, plus de 380 ms après) est un premier toucher : il choisit l\'étiquette du dessus (B), pas celle de dessous (reprise)', async () => {
      await fermerApercu(p); await dessin(p, D.un()); const pb = await ouvrirOuNoter(p); if (pb) return [false, pb];
      const M = await marques(p), et = id => { const m = M.find(m => m.k === 'etiq' && m.id === id); return m ? m.i : -1; }, vue = x => [x.pp.z, x.pp.k, x.pp.ox, x.pp.oy].join();
      const suiv = async () => { await bouton(p, 'suiv'); await attendreQue(p, () => window.__vcEd.etat.pp.iListe === 0); await attendre(p); return etat(p); };
      const e1 = await suiv(), c = dansZone(e1, e1.zone.w / 2, e1.zone.h / 2);
      await toucher(p, c); const e2 = await etat(p);
      const e3 = await suiv(); await toucher(p, c); const e4 = await etat(p);
      return [et('B') > et('A') && e2.pp.choix === et('B') && e2.pp.iListe === -1 && e3.pp.iListe === 0 && vue(e3) === vue(e1) && e4.pp.choix === et('B') && e4.pp.iListe === -1
        && e4.info === 'Étiquette « Regard fictif B » · chevauche l\'étiquette « Regard fictif A »',
        'premier toucher : choix ' + e2.pp.choix + ' (B ' + et('B') + ', A ' + et('A') + ') ; « › » : rang ' + e3.pp.iListe + (vue(e3) === vue(e1) ? ', même vue' : ', vue changée')
        + ' ; toucher au même endroit : choix ' + e4.pp.choix + ', rang ' + e4.pp.iListe + ', « ' + e4.info + ' »'];
    });
    /* reprise de m168 (A17, A8) : la vue du parcours garde les bornes d'A8 (le point de la page au centre de la zone reste sur la page) :
       l'étiquette de A, hors de la page à gauche, est montrée au bord gauche de la page, à la hauteur de son centre, et non au centre de la
       zone. Question 11.5 (objet hors du cadre) réalisée par m178 à l'option a : sur horsPage, l'étiquette de A, posée d'office et masquée
       en entier par le cadre, n'est plus comptée ; le contrôle passe donc sur horsPageMain, où elle est placée à la main (toujours comptée) */
    await controle('e : « › » sur une étiquette qui sort de la page (regard posé loin, 1/200) : × 2, son étiquette choisie, la vue au bord gauche de la page (bornes d\'A8) et centrée en hauteur (reprise)', async () => {
      await fermerApercu(p); await dessin(p, D.horsPageMain()); const pb = await ouvrirOuNoter(p); if (pb) return [false, pb];
      const M = await marques(p), iA = (M.find(m => m.k === 'etiq' && m.id === 'A') || {i: -1}).i, mA = M[iA];
      if (!mA || !mA.b) return [false, 'pas d\'étiquette de A sur la page 1'];
      await bouton(p, 'suiv'); await attendreQue(p, () => window.__vcEd.etat.pp.iListe === 0); await attendre(p);
      const e = await etat(p), c = centrePage(e), d = ecartCentre(e, centreMarques(M, [iA]));
      return [mA.b[2] < 0 && e.pp.z === 2 && e.pp.choix === iA && Math.abs(c.x) < 1e-6 && Math.abs(d.dy) <= 1 && e.info === '1/3 · L\'étiquette « Regard fictif A » sort du cadre.',
        'boîte de A ' + mA.b.map(f3).join(', ') + ' mm ; z ' + f3(e.pp.z) + ', choix ' + e.pp.choix + ' (attendu ' + iA + ') ; centre de la vue ' + f3(c.x) + ', ' + f3(c.y)
        + ' mm ; écart de A au centre de la zone ' + f3(d.dx) + ', ' + f3(d.dy) + ' px ; « ' + e.info + ' »'];
    });
    /* m178 (question 11.5, option a) : « Replacer » remet l'étiquette de A (horsPageMain, placée à la main, sortie du cadre) à sa place
       d'office, que le cadre masque en entier près de son regard hors du cadre : elle n'est plus comptée (sans forme, ni paire ni coupe,
       donc hors du parcours, lu dans S.pp.chev) mais reste la marque suivie, choisie, la feuille sur elle ; « Annuler » de l'aperçu la rend
       coupée ; « Rétablir », puis « › » deux fois : le parcours n'a que les étiquettes de B et de Z */
    await controle('e : « Replacer » de l\'étiquette de A (horsPageMain) : 3 puis 2 coupés, A choisie, sans forme, ni paire ni coupe, « Étiquette « Regard fictif A » · hors du cadre, comme son objet », feuille « Posée d\'office » ; « Annuler » : 3 coupés, sa forme, « … · sort du cadre » ; « Rétablir » : parcours de B et Z seuls (11.5 a ; m178)', async () => {
      await fermerApercu(p); await dessin(p, D.horsPageMain()); const pb = await ouvrirOuNoter(p); if (pb) return [false, pb];
      const ko = [], iDe = async () => ((await marques(p)).find(m => m.k === 'etiq' && m.id === 'A') || {i: -1}).i;
      const surA = i => p.evaluate(i => { const s = window.__vcEd.etat.pp, c = s.chev, m = s.rel.marques[i] || {};
        return {forme: !!c.formes[i], paire: c.paires.some(x => x.a === i || x.b === i), coupe: c.coupes.some(x => x.i === i), statut: m.statut, k: m.k, id: m.id}; }, i);
      const e0 = await etat(p);
      if (e0.compte !== 'Aucun chevauchement · 3 coupés par le cadre') ko.push('à l\'ouverture : « ' + e0.compte + ' »');
      await bouton(p, 'suiv'); await attendreQue(p, () => window.__vcEd.etat.pp.iListe === 0); await attendre(p);
      if (!(await toucherMarque(p, 'etiq', 'A'))) return [false, ko.concat(['pas d\'étiquette de A']).join(' ; ')];
      const f0 = await etatM(p);
      if (!f0.vu || idM(f0) !== 'etiq:A' || f0.etat !== 'Placée à la main') ko.push('feuille au toucher : ' + JSON.stringify([f0.vu, idM(f0), f0.etat]));
      await boutonM(p, 'replacer');
      if (!(await apresLacher(p, 1))) return [false, ko.concat(['« Replacer » : pas non compté (pas ' + (await etatM(p)).pas + ')']).join(' ; ')];
      const i1 = await iDe(), e1 = await etat(p), f1 = await etatM(p), a1 = await surA(i1);
      if (e1.compte !== 'Aucun chevauchement · 2 coupés par le cadre' || e1.pp.choix !== i1 || a1.k !== 'etiq' || a1.id !== 'A' || a1.statut !== 'office' || a1.forme || a1.paire || a1.coupe
        || e1.info !== 'Étiquette « Regard fictif A » · hors du cadre, comme son objet')
        ko.push('après « Replacer » : « ' + e1.compte + ' », choix ' + e1.pp.choix + ' (A ' + i1 + '), ' + JSON.stringify(a1) + ', « ' + e1.info + ' »');
      if (!f1.vu || idM(f1) !== 'etiq:A' || f1.etat !== 'Posée d\'office') ko.push('feuille après « Replacer » : ' + JSON.stringify([f1.vu, idM(f1), f1.etat]));
      await boutonM(p, 'annuler');
      if (!(await apresLacher(p, 0))) return [false, ko.concat(['« Annuler » sans effet']).join(' ; ')];
      const i2 = await iDe(), e2 = await etat(p), f2 = await etatM(p), a2 = await surA(i2);
      if (e2.compte !== 'Aucun chevauchement · 3 coupés par le cadre' || e2.pp.choix !== i2 || a2.statut !== 'main' || !a2.forme || !a2.coupe
        || e2.info !== 'Étiquette « Regard fictif A » · sort du cadre')
        ko.push('après « Annuler » : « ' + e2.compte + ' », choix ' + e2.pp.choix + ' (A ' + i2 + '), ' + JSON.stringify(a2) + ', « ' + e2.info + ' »');
      if (!f2.vu || idM(f2) !== 'etiq:A' || f2.etat !== 'Placée à la main') ko.push('feuille après « Annuler » : ' + JSON.stringify([f2.vu, idM(f2), f2.etat]));
      await boutonM(p, 'refaire');
      if (!(await apresLacher(p, 1))) return [false, ko.concat(['« Rétablir » sans effet']).join(' ; ')];
      const lus = [];
      for (const r of [0, 1]){ await bouton(p, 'suiv'); await attendreQue(p, r => window.__vcEd.etat.pp.iListe === r, r); await attendre(p); lus.push((await etat(p)).info); }
      if (lus.join(' | ') !== '1/2 · L\'étiquette « Regard fictif B » sort du cadre. | 2/2 · L\'étiquette « Regard fictif Z » sort du cadre.') ko.push('parcours après « Rétablir » : ' + lus.join(' | '));
      if (A.erreurs.length) ko.push('console : ' + A.erreurs.slice(0, 2).join(' | ').slice(0, 300));
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('e : noms : l\'étiquette et le symbole « Regard » (son libellé), la rose du nord', async () => {
      const lu = [];
      for (const k of ['symbole', 'nord']){
        await fermerApercu(p); await dessin(p, D[k]()); await ouvrirApercu(p);
        await bouton(p, 'suiv'); await attendreQue(p, () => window.__vcEd.etat.pp.iListe === 0);
        lu.push((await etat(p)).info);
      }
      return [lu[0] === '1/1 · L\'étiquette « Regard fictif A » et le symbole « Regard » se chevauchent.' && lu[1] === '1/1 · L\'étiquette « Regard N » et la rose du nord se chevauchent.', lu.join(' | ')];
    });
    /* reprise de m168 (A17) : la paire de la bulle est cherchée en parcourant la liste (son rang n'est plus celui de chev.paires) ; le
       déplaçable choisi y est nommé le premier (la bulle si elle est dessus : « La bulle n et … ») ; puis on touche cette bulle-là */
    await controle('e : noms : une bulle (démonstration, avant-projet) : « la bulle n » dans la ligne de sa paire, nommée la première si elle est le déplaçable choisi (reprise) ; « Bulle n » quand on touche cette bulle (même n)', async () => {
      await fermerApercu(p); await demo(p); await ouvrirApercu(p);
      await bouton(p, 'plan', 'avp'); await attendreQue(p, () => { const S = window.__vcEd.etat; return S.pp && S.pp.mode === 'avp' && !S.pp.calcul; }); await attendre(p);
      const e0 = await etat(p), N = e0.nPaires + e0.nCoupes, RX = /^\d+\/\d+ · (?:La bulle (\d+) et .+|.+ et la bulle (\d+)) se chevauchent\.$/;
      let e1 = null, r = null;
      for (let k = 0; k < N && !r; k++){
        const i0 = (await etat(p)).pp.iListe; await bouton(p, 'suiv'); await attendreQue(p, i0 => window.__vcEd.etat.pp.iListe !== i0, i0); await attendre(p);
        e1 = await etat(p); r = RX.exec(e1.info);
      }
      if (!r) return [false, 'aucune paire avec une bulle en ' + N + ' pas'];
      const num = Number(r[1] || r[2]), M = await marques(p), B = M.filter(m => m.k === 'bulle' && m.page === 1 && m.b && m.num === num), mc = M[e1.pp.choix];
      if (B.length !== 1) return [false, B.length + ' bulle(s) n° ' + num + ' sur la page 1'];
      await toucher(p, await p.evaluate(([x, y]) => window.__ppT.versEcran(x, y), [B[0].cx, B[0].cy]));
      const e2 = await etat(p);
      return [!!mc && /^(etiq|tx|bulle)$/.test(mc.k) && (mc.i === B[0].i) === !!r[1] && e2.pp.choix === B[0].i && new RegExp('^Bulle ' + num + '(?!\\d)').test(e2.info),
        '« ' + e1.info + ' » (choix ' + e1.pp.choix + ', bulle ' + B[0].i + ') ; « ' + e2.info + ' »'];
    });
    erreurs(A, 'compteur');
  } finally { await A.fermer(); }
}

/* ---------- g : choix au toucher ---------- */
async function choix(){
  const A = await croquisNeuf(), p = A.p;
  try {
    /* éléments en cause entourés dès l'ouverture (A17) : ceux d'une paire en trait plein, un élément coupé par le cadre en pointillé */
    await dessin(p, D.parcours()); const pb0 = await ouvrirOuNoter(p);
    await controle('g : à l\'ouverture, sans choix ni parcours, chaque élément en cause est entouré d\'orange : trait plein pour les deux de la paire, pointillé pour l\'élément coupé', async () => {
      if (pb0) return [false, pb0];
      const r = await p.evaluate(() => { const s = window.__vcEd.etat.pp, T = window.__ppT, pr = s.chev.paires, cq = s.chev.coupes;
        const ids = pr.length === 1 && cq.length === 1 ? [pr[0].a, pr[0].b, cq[0].i] : [];
        return {choix: s.choix, iListe: s.iListe, n: [pr.length, cq.length], orange: ids.map(i => T.orangeAutour(i)), bords: ids.map(i => T.bordHaut(i))}; });
      const b = r.bords, bon = r.choix === -1 && r.iListe === -1 && r.orange.length === 3 && r.orange.every(o => o > 20)
        && b.every(x => !!x) && b[0].part > 0.95 && b[0].traits === 1 && b[1].part > 0.95 && b[1].traits === 1 && b[2].part < 0.85 && b[2].traits > 2;
      return [bon, r.n.join(' paire(s), ') + ' coupe(s) ; orange ' + r.orange.join('/') + ' ; bords hauts ' + b.map(x => x ? f3(x.part) + ' en ' + x.traits + ' trait(s)' : 'absent').join(' / ')];
    });
    await fermerApercu(p);
    await dessin(p, D.superposees()); const pb = await ouvrirOuNoter(p);
    const tout = pb ? [] : await marques(p), M = tout.filter(m => m.k === 'etiq' && /^(A|B)$/.test(m.id)), Lx = tout.find(m => m.k === 'etiq' && m.id === 'Lx');
    const haut = M.length === 2 ? Math.max(M[0].i, M[1].i) : -1, bas = M.length === 2 ? Math.min(M[0].i, M[1].i) : -1;
    const q = M.length ? await p.evaluate(([x, y]) => window.__ppT.versEcran(x, y), [M[0].cx, M[0].cy]) : null;
    const orange = i => p.evaluate(i => window.__ppT.orangeAutour(i), i), ep = i => p.evaluate(i => window.__ppT.epaisseur(i), i);
    /* surlignage à l'ouverture : la paire A et B entourée, Lx (hors de cause) non ; épaisseur du trait au bord haut de l'étiquette du dessus */
    const o0 = pb || !Lx ? null : {haut: await orange(haut), bas: await orange(bas), lx: await orange(Lx.i), ep: await ep(haut)};
    await controle('g : à l\'ouverture, les deux étiquettes superposées sont entourées d\'orange, pas l\'étiquette hors de cause (Lx)', async () => {
      if (pb) return [false, pb];
      if (!o0) return [false, 'étiquette Lx introuvable'];
      return [o0.haut > 20 && o0.bas > 20 && o0.lx === 0, 'orange : ' + JSON.stringify(o0)];
    });
    await controle('g : un toucher choisit l\'étiquette du dessus (indice le plus grand à égalité) : « Étiquette « … » · chevauche l\'étiquette « … » »', async () => {
      if (pb) return [false, pb];
      if (!q) return [false, 'étiquettes A et B introuvables'];
      await toucher(p, q); const e = await etat(p);
      return [e.pp.choix === haut && /^Étiquette « Regard fictif [AB] » · chevauche l'étiquette « Regard fictif [AB] »$/.test(e.info) && e.pp.iListe === -1, 'choix ' + e.pp.choix + ' (attendu ' + haut + ') ; « ' + e.info + ' »'];
    });
    await controle('g : l\'élément choisi est entouré d\'orange plus fort qu\'à l\'ouverture (2,5 px sur un liseré blanc, au lieu de 2 px)', async () => {
      if (pb) return [false, pb];
      if (!o0) return [false, 'pas de mesure à l\'ouverture'];
      const e1 = await ep(haut);
      return [o0.ep > 1.2 && e1 - o0.ep > 0.25, 'trait orange de ' + f3(e1) + ' px au bord haut de l\'étiquette choisie, ' + f3(o0.ep) + ' px à l\'ouverture'];
    });
    await controle('g : un toucher plus tardif au même endroit passe à l\'étiquette dessous, puis revient (boucle)', async () => {
      if (pb) return [false, pb];
      await toucher(p, q); const e1 = await etat(p);
      await toucher(p, q); const e2 = await etat(p);
      return [e1.pp.choix === bas && e2.pp.choix === haut, 'choix ' + e1.pp.choix + ' puis ' + e2.pp.choix + ' (attendus ' + bas + ', ' + haut + ')'];
    });
    await controle('g : le second toucher d\'un double toucher garde le choix et ne zoome pas', async () => {
      if (pb) return [false, pb];
      await toucher(p, q, 80); await toucher(p, q); const e = await etat(p);
      return [e.pp.choix === bas && e.pp.z === 1, 'choix ' + e.pp.choix + ' (attendu ' + bas + '), z ' + e.pp.z];
    });
    await controle('g : un toucher dans le vide efface le choix (texte d\'invite ; le surlignage redevient celui de l\'ouverture)', async () => {
      if (pb) return [false, pb];
      if (!o0) return [false, 'pas de mesure à l\'ouverture'];
      const e0 = await etat(p); await toucher(p, vide(e0)); const e = await etat(p);
      const o1 = {haut: await orange(haut), bas: await orange(bas), lx: await orange(Lx.i), ep: await ep(haut)};
      return [e.pp.choix === -1 && e.info === 'Touchez une étiquette, une bulle ou un texte pour voir ses chevauchements.' && JSON.stringify(o1) === JSON.stringify(o0),
        'choix ' + e.pp.choix + ', « ' + e.info + ' », orange ' + JSON.stringify(o1) + ' (ouverture ' + JSON.stringify(o0) + ')'];
    });
    await controle('g : un toucher sur l\'étiquette hors de cause (Lx) l\'entoure d\'orange ; un toucher dans le vide l\'efface', async () => {
      if (pb) return [false, pb];
      if (!Lx) return [false, 'étiquette Lx introuvable'];
      await toucher(p, await p.evaluate(([x, y]) => window.__ppT.versEcran(x, y), [Lx.cx, Lx.cy])); const e1 = await etat(p), n1 = await orange(Lx.i);
      await toucher(p, vide(e1)); const e2 = await etat(p), n2 = await orange(Lx.i);
      return [e1.pp.choix === Lx.i && /^Étiquette « Regard loin »$/.test(e1.info) && n1 > 20 && e2.pp.choix === -1 && n2 === 0,
        'choix ' + e1.pp.choix + ' (attendu ' + Lx.i + '), « ' + e1.info + ' », orange ' + n1 + ' puis ' + n2];
    });
    /* une ligne d'info longue (l'étiquette choisie en chevauche trois autres) ne change pas la hauteur de la zone, donc ni k ni la page */
    await controle('g : à 1024 × 768, choisir une étiquette dont la ligne d\'info est longue ne change ni la hauteur de la ligne d\'info ni l\'échelle de la page (k)', async () => {
      await fermerApercu(p); await p.setViewportSize({width: 1024, height: 768}); await C.pause(p, 400);
      await dessin(p, D.longues()); await ouvrirApercu(p);
      const h = () => p.evaluate(() => document.querySelector('.vc .vc-pp .vc-pp-info').getBoundingClientRect().height);
      const e0 = await etat(p), h0 = await h(), L = (await marques(p)).filter(m => m.k === 'etiq' && /^Ln/.test(m.id)).sort((a, b) => b.i - a.i);
      if (L.length !== 4) return [false, L.length + ' étiquettes longues sur 4'];
      await toucher(p, await p.evaluate(([x, y]) => window.__ppT.versEcran(x, y), [L[0].cx, L[0].cy])); await attendre(p);
      const e1 = await etat(p), h1 = await h();
      return [e1.pp.choix === L[0].i && e1.info.length > 150 && Math.abs(h1 - h0) < 0.5 && Math.abs(e1.pp.k - e0.pp.k) < 1e-9,
        'ligne d\'info de ' + e1.info.length + ' caractères ; hauteur ' + f3(h0) + ' → ' + f3(h1) + ' px ; k ' + f3(e0.pp.k) + ' → ' + f3(e1.pp.k)];
    });
    erreurs(A, 'choix');
  } finally { await A.fermer(); }
}

/* ---------- h : bandeau du cadre ---------- */
async function bandeau(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await controle('h : bandeau : absent pour un plan qui tient ; ouvrage projeté posé loin : absent à l\'état des lieux, présent à l\'avant-projet (plan affiché seulement)', async () => {
      await dessin(p, D.aucun()); await ouvrirApercu(p); const e0 = await etat(p);
      await fermerApercu(p); await dessin(p, D.projetLoin()); await ouvrirApercu(p); const e1 = await etat(p);
      await bouton(p, 'plan', 'avp'); await attendreQue(p, () => { const S = window.__vcEd.etat; return S.pp && S.pp.mode === 'avp' && !S.pp.calcul; }); await attendre(p); const e2 = await etat(p);
      /* m174 : dans l'aperçu, l'avis renvoie à l'échelle du plan affiché (« pour ce plan. »), qui s'y règle */
      const att = 'À 1/200, le dessin ne tient pas dans le cadre du plan d\'avant-projet : une partie manquera au PDF. Choisissez « Auto » ou une échelle plus petite pour ce plan.';
      return [e0.bandeau === '' && e0.plans.length === 0 && e1.bandeau === '' && e2.bandeau === att, JSON.stringify([e0.bandeau, e1.bandeau, e2.bandeau]).slice(0, 300)];
    });
    await controle('h : bandeau : ouvrage posé loin, état des lieux coupé : présent', async () => {
      await fermerApercu(p); await dessin(p, D.loin()); await ouvrirApercu(p); const e = await etat(p);
      return [/^À 1\/200, le dessin ne tient pas dans le cadre du plan de l'état des lieux/.test(e.bandeau), '« ' + e.bandeau + ' »'];
    });
    erreurs(A, 'bandeau');
  } finally { await A.fermer(); }
}

/* ---------- i : clavier, garde de « Fermer », ouvrir(), rien d'écrit ---------- */
async function clavier(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await dessin(p, D.trois());
    /* un pas d'annulation réel (objet Cr supprimé au clavier : la paire de A et B reste, « › » agit), puis l'objet A choisi, et le panneau
       Sorties ouvert */
    await p.evaluate(() => { window.__vcEd.selectionner('Cr'); document.querySelector('.vc').focus(); });
    await p.keyboard.press('Delete'); await C.pause(p, 200);
    await p.evaluate(() => window.__vcEd.selectionner('A')); await C.pause(p, 200);
    await p.click('.vc .vc-barre [data-p="sorties"]'); await C.pause(p, 700);
    const avant = await p.evaluate(() => window.__ppT.editeur());
    await controle('i : clavier, focus hors des boutons : Suppr avec un objet choisi ne supprime rien ; Ctrl+Z et Ctrl+Maj+Z n\'annulent rien (message) ; Entrée sans effet', async () => {
      await ouvrirApercu(p);
      const e0 = await etat(p); await toucher(p, vide(e0));
      const f = await p.evaluate(() => { const a = document.activeElement; const r = a && a.tagName !== 'BUTTON'; document.querySelector('.vc').focus(); return r; });
      await p.keyboard.press('Delete'); await p.keyboard.press('Backspace'); await C.pause(p, 150);
      const s1 = await p.evaluate(() => ({sel: !!window.__vcEd.etat.sel, a: !!window.__vcEd.etat.doc.el.find(e => e.id === 'A')}));
      await p.keyboard.press('Control+z'); const t1 = await p.evaluate(() => window.__ppT.toast());
      await p.keyboard.press('Control+Shift+z'); await C.pause(p, 150);
      await p.keyboard.press('Enter'); await C.pause(p, 150);
      const apres = await p.evaluate(() => window.__ppT.editeur()), e1 = await etat(p);
      return [f && s1.sel && s1.a && t1 === 'Rien à annuler dans l\'aperçu' && apres.undo === avant.undo && apres.redo === avant.redo && apres.doc === avant.doc && e1.ouvert,
        'focus hors des boutons ' + f + ', choix ' + s1.sel + ', A ' + (s1.a ? 'gardé' : 'supprimé') + ', message « ' + t1 + ' », annulation ' + (apres.undo === avant.undo ? 'intacte' : 'changée') + ', croquis ' + (apres.doc === avant.doc ? 'inchangé' : 'changé')];
    });
    await controle('i : Tab et Maj+Tab font le tour des boutons de l\'aperçu sans en sortir (ni boutons cachés de l\'éditeur, ni hôte) ; Entrée n\'agit que sur le bouton de l\'aperçu ; aria-modal, le reste de l\'éditeur inerte', async () => {
      const e0 = await etat(p); if (!e0.ouvert) return [false, 'aperçu fermé'];
      const av = await p.evaluate(() => ({ed: window.__ppT.editeur(), fichiers: window.__fichiers.length, reperes: window.__vcEd.etat.pp.reperes}));
      const m = await p.evaluate(() => { const o = document.querySelector('.vc .vc-pp'), R = document.querySelector('.vc'), autres = Array.from(R.children).filter(c => c !== o && !c.classList.contains('vc-toast'));
        return {modal: o.getAttribute('aria-modal'), inert: 'inert' in HTMLElement.prototype, inertes: autres.filter(c => c.inert).length, n: autres.length, toast: !!R.querySelector('.vc-toast').inert}; });
      await p.evaluate(() => document.querySelector('.vc .vc-pp [data-pp="fermer"]').focus());
      const vus = [];
      for (let k = 0; k < 14; k++){ await p.keyboard.press('Tab'); vus.push(await p.evaluate(() => window.__ppT.foyer())); }
      for (let k = 0; k < 14; k++){ await p.keyboard.press('Shift+Tab'); vus.push(await p.evaluate(() => window.__ppT.foyer())); }
      const retour = await p.evaluate(() => window.__ppT.foyer());
      await p.keyboard.press('Shift+Tab'); const dernier = await p.evaluate(() => window.__ppT.foyer());
      /* m174 : la puce « Échelle » (data-pp="echelle"), après « ⋯ », est le dernier bouton du tour (m172 : « ⋯ » ; « Masquées (0) »,
         grisé, est sauté) ; Maj+Tab, quatre fois au plus (« ⋯ », puis « Repères »), ramène à « Repères », où Entrée bascule l'état comme
         avant */
      let versReperes = 0;
      while (versReperes < 4 && await p.evaluate(() => window.__ppT.foyer()) !== 'reperes'){ await p.keyboard.press('Shift+Tab'); versReperes++; }
      await p.keyboard.press('Enter'); await C.pause(p, 300);
      const ap = await p.evaluate(() => ({ed: window.__ppT.editeur(), fichiers: window.__fichiers.length, reperes: window.__vcEd.etat.pp && window.__vcEd.etat.pp.reperes}));
      if (ap.reperes) { await p.keyboard.press('Enter'); await C.pause(p, 200); }
      await p.evaluate(() => document.querySelector('.vc').focus());
      const hors = vus.filter(v => /^HORS/.test(v)), dif = Object.keys(av.ed).filter(k => av.ed[k] !== ap.ed[k]);
      return [m.modal === 'true' && (!m.inert || m.inertes === m.n) && !m.toast && !hors.length && retour === 'fermer' && dernier === 'echelle' && ap.reperes === true && !dif.length && ap.fichiers === av.fichiers,
        'aria-modal ' + m.modal + ', inertes ' + m.inertes + '/' + m.n + (m.inert ? '' : ' (inert inconnu)') + ', message inerte ' + m.toast + ' ; ' + (hors.length ? hors.length + ' fois hors de l\'aperçu (' + hors.slice(0, 3).join(', ') + ')' : 'jamais hors de l\'aperçu')
          + ' ; tour : ' + vus.slice(0, 9).join(' ') + ' ; Maj+Tab depuis « Fermer » : ' + dernier + ' (puis ' + versReperes + ' Maj+Tab jusqu\'à « Repères »)' + ' ; Entrée : Repères ' + ap.reperes + ', ' + (dif.length ? 'changé : ' + dif.join(', ') : 'éditeur inchangé') + ', fichiers ' + av.fichiers + ' → ' + ap.fichiers];
    });
    await controle('i : Échap (fenêtre de l\'hôte, echapHote) ferme l\'aperçu, pas l\'éditeur ; le focus revient au bouton « Aperçu du plan » ; plus rien d\'inerte', async () => {
      await p.keyboard.press('Escape');
      const ok = await attendreQue(p, () => !document.querySelector('.vc .vc-pp') && !window.__vcEd.etat.pp, null, 3000);
      await C.pause(p, 300);
      const r = await p.evaluate(() => ({ed: !!document.querySelector('#modal-root .vc'), focus: !!document.activeElement && document.activeElement.dataset.a === 'apercu',
        inertes: Array.from(document.querySelectorAll('.vc *')).filter(c => c.inert).length}));
      return [ok && r.ed && r.focus && r.inertes === 0, JSON.stringify(r)];
    });
    await controle('i : à la fermeture, S.sel, S.panneau, S.mode, S.brouillon, S.vue, S.undo, S.redo et le croquis sont ceux d\'avant (après zoom, déplacement, choix, parcours)', async () => {
      await ouvrirApercu(p);
      const e0 = await etat(p), c = dansZone(e0, e0.zone.w / 2, e0.zone.h / 2);
      await bouton(p, 'zoom', 2); await attendreQue(p, () => window.__vcEd.etat.pp.z === 2); await attendre(p);
      await glisserDoigt(p, c, {x: c.x - 60, y: c.y + 40}); await attendre(p);
      await p.mouse.move(c.x, c.y); await p.mouse.wheel(0, -200); await C.pause(p, 60); await attendre(p);
      await bouton(p, 'suiv'); await bouton(p, 'reperes');
      await toucher(p, c);
      await fermerApercu(p); await C.pause(p, 700);
      const apres = await p.evaluate(() => window.__ppT.editeur()), dif = Object.keys(avant).filter(k => avant[k] !== apres[k]);
      return [!dif.length, dif.length ? 'changé : ' + dif.join(', ') : 'rien de changé'];
    });
    await controle('i : garde de « Fermer » : un toucher au même endroit 150 ms après est avalé (« Retour » dessous), un toucher 600 ms après agit', async () => {
      await ouvrirApercu(p);
      const r = await p.evaluate(() => { const b = document.querySelector('.vc .vc-barre [data-a="retour"]').getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, e = document.elementFromPoint(x, y);
        return {x, y, fermer: !!e && !!e.closest('[data-pp="fermer"]')}; });
      await p.evaluate(() => { window.__retours = 0; window.__retourFn = e => { window.__retours++; e.stopPropagation(); }; document.querySelector('.vc .vc-barre [data-a="retour"]').addEventListener('click', window.__retourFn, true); });
      await p.touchscreen.tap(r.x, r.y); await C.pause(p, 150);
      const sous = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return !!e && !!e.closest('[data-a="retour"]'); }, [r.x, r.y]);
      await p.touchscreen.tap(r.x, r.y); await C.pause(p, 100);
      const n1 = await p.evaluate(() => window.__retours), ed1 = await p.evaluate(() => !!document.querySelector('#modal-root .vc'));
      await C.pause(p, 400);
      await p.touchscreen.tap(r.x, r.y); await C.pause(p, 150);
      const n2 = await p.evaluate(() => window.__retours), ed2 = await p.evaluate(() => !!document.querySelector('#modal-root .vc'));
      await p.evaluate(() => document.querySelector('.vc .vc-barre [data-a="retour"]').removeEventListener('click', window.__retourFn, true));
      return [r.fermer && sous && n1 === 0 && ed1 && n2 === 1 && ed2, JSON.stringify({surFermer: r.fermer, retourDessous: sous, clicsAvales: n1 === 0, clicApres: n2, editeur: ed1 && ed2})];
    });
    await controle('i : Entrée pendant un tracé en cours : le tracé n\'est pas terminé', async () => {
      await p.evaluate(() => window.__vcEd.fermerNiveau()); await C.pause(p, 200);
      const v = await C.vue(p);
      await C.outil(p, {k: 'ln', id: 'tr', pal: 'tr'});
      await C.toucherCv(p, await C.ecranCv(p, v.cx - 2, v.cy - 3)); await C.toucherCv(p, await C.ecranCv(p, v.cx + 2, v.cy - 3));
      const b0 = await p.evaluate(() => { const S = window.__vcEd.etat; return S.brouillon ? S.brouillon.pts.length : 0; }), n0 = await p.evaluate(() => window.__vcEd.etat.doc.el.length);
      await ouvrirApercu(p);
      const e0 = await etat(p); await toucher(p, vide(e0)); await p.evaluate(() => document.querySelector('.vc').focus());
      await p.keyboard.press('Enter'); await C.pause(p, 200);
      const b1 = await p.evaluate(() => { const S = window.__vcEd.etat; return S.brouillon ? S.brouillon.pts.length : 0; }), n1 = await p.evaluate(() => window.__vcEd.etat.doc.el.length), e1 = await etat(p);
      await fermerApercu(p);
      return [b0 >= 2 && b1 === b0 && n1 === n0 && e1.ouvert, 'tracé ' + b0 + ' → ' + b1 + ' points, ' + n0 + ' → ' + n1 + ' éléments'];
    });
    await controle('i : ouvrir() pendant l\'aperçu le ferme', async () => {
      await ouvrirApercu(p);
      await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; ed.ouvrir(S.doc, S.fond, S.reseau); });
      const r = await p.evaluate(() => ({surcouche: !!document.querySelector('.vc .vc-pp'), pp: window.__vcEd.etat.pp}));
      return [!r.surcouche && r.pp === null, JSON.stringify(r)];
    });
    erreurs(A, 'clavier');
  } finally { await A.fermer(); }
}

/* ---------- j : gardes (passent aussi avant m168) ---------- */
async function gardes(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await controle('j : jsPDF absent : message « La bibliothèque PDF n\'est pas chargée », pas de surcouche', async () => {
      await demo(p);
      await p.click('.vc .vc-barre [data-p="sorties"]');
      const b = await p.waitForSelector('.vc .vc-pcorps [data-a="apercu"]', {timeout: 2500}).catch(() => null);
      if (!b) return [false, 'pas de bouton « Aperçu du plan »'];
      await p.evaluate(() => { window.__jspdf = window.jspdf; window.jspdf = undefined; });
      const q = await centreDe(p, '.vc .vc-pcorps [data-a="apercu"]'); await p.touchscreen.tap(q.x, q.y); await C.pause(p, 300);
      const r = await p.evaluate(() => ({toast: window.__ppT.toast(), surcouche: !!document.querySelector('.vc .vc-pp'), pp: window.__vcEd.etat.pp}));
      await p.evaluate(() => { window.jspdf = window.__jspdf; });
      return [r.toast === 'La bibliothèque PDF n\'est pas chargée' && !r.surcouche && !r.pp, JSON.stringify(r)];
    });
    await controle('j : croquis désactivé : pas d\'éditeur, nulle part « Aperçu du plan » (passe aussi avant m168)', async () => {
      await C.fermerCroquis(p);
      await p.evaluate(() => { const T = window.__VT; T.S.croq.actif = false; T.VC_RESUMES.clear(); T.render(); });
      await C.pause(p, 600);
      const b = await p.$('[data-act="vc-ouvrir"]');
      if (b){ await b.click().catch(() => {}); await C.pause(p, 600); }
      const r = await p.evaluate(() => ({editeur: !!document.querySelector('.vc'), texte: document.body.innerText.indexOf('Aperçu du plan') >= 0, bouton: !!document.querySelector('[data-a="apercu"]')}));
      await p.evaluate(() => { const T = window.__VT; T.S.croq.actif = true; T.VC_RESUMES.clear(); T.render(); });
      return [!r.editeur && !r.texte && !r.bouton, JSON.stringify(r)];
    });
  } finally { await A.fermer(); }
}

/* ---------- k : positions propres à chaque plan (m169 ; P2, 1re partie) ---------- */
/* égalité profonde, nombres à 1e-9 (positions relues de la page par JSON) */
function egalK(x, y){
  if (typeof x === 'number' && typeof y === 'number') return Math.abs(x - y) <= 1e-9;
  if (Array.isArray(x) || Array.isArray(y)) return Array.isArray(x) && Array.isArray(y) && x.length === y.length && x.every((v, i) => egalK(v, y[i]));
  if (x && y && typeof x === 'object' && typeof y === 'object'){
    const kx = Object.keys(x).sort(), ky = Object.keys(y).sort();
    return kx.join() === ky.join() && kx.every(k => egalK(x[k], y[k]));
  }
  return x === y;
}
/* axes du plan tourné de r (comme versPlan et depuisPlan du croquis) : un décalage noté dans les axes du plan d'avant (r0) et suivi par la
   rotation garde sa direction dans le repère du croquis */
const versK = (x, y, r) => ({x: x * Math.cos(r) + y * Math.sin(r), y: -x * Math.sin(r) + y * Math.cos(r)});
const depuisK = (x, y, r) => ({x: x * Math.cos(r) - y * Math.sin(r), y: x * Math.sin(r) + y * Math.cos(r)});
const suiviK = (v, r0, r1) => { const w = depuisK(v.dx, v.dy, r0), q = versK(w.x, w.y, r1); return Object.assign({}, v, {dx: q.x, dy: q.y}); };
/* dessin injecté à 1/200, plan non tourné ; plans : positions propres de l'avant-projet (doc.plans), null : aucune */
async function poserK(p, el, plans){
  await C.injecter(p, {el, echelle: 200, mode: 'edl'});
  await p.evaluate(plans => {
    const ed = window.__vcEd, S = ed.etat; S.doc.rot = 0; S.vue.rot = 0;
    if (plans === null) delete S.doc.plans; else S.doc.plans = plans;
    ed.synchroniser(); ed.redessiner();
  }, plans);
}
/* état relu : éléments, positions propres ('(absent)' sans doc.plans), orientation, longueur de l'historique, élément choisi */
const etatK = p => p.evaluate(() => { const S = window.__vcEd.etat;
  return JSON.parse(JSON.stringify({el: S.doc.el, plans: 'plans' in S.doc ? S.doc.plans : '(absent)', rot: S.doc.rot || 0, undo: S.undo.length, sel: S.sel ? S.sel.id : null})); });
const elK = (e, id) => e.el.filter(x => x.id === id)[0] || null;
const jsK = v => JSON.stringify(v, (k, x) => typeof x === 'number' ? +x.toFixed(4) : x);
/* croquis enregistré (comme après un geste), fermé par « Retour », puis rouvert depuis le dossier : attend le dossier relu (un autre objet) */
async function rouvrirK(p){
  await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); window.__kAncien = S.doc; });
  await C.fermerCroquis(p);
  await p.click('[data-act="vc-ouvrir"]');
  const ok = await attendreQue(p, () => { const ed = window.__vcEd; return !!ed && !!ed.doc() && ed.doc() !== window.__kAncien && !!document.querySelector('#modal-root .vc .vc-nav'); }, null, 10000);
  if (!ok) throw new Error('croquis non rouvert');
}
/* touches envoyées au plan : focus sur l'éditeur (Suppr n'agit que là) */
async function toucheK(p, k){ await p.evaluate(() => document.querySelector('.vc').focus()); await p.keyboard.press(k); }
async function positionsPropres(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await controle('k1 : objet supprimé (Suppr) : sa position propre de l\'avant-projet part avec lui, celle d\'un autre reste ; Ctrl+Z les rend, Ctrl+Maj+Z les ôte de nouveau', async () => {
      const avec = {avp: {lab: {A: {dx: 0, dy: 2, main: true}, B: {auto: true}}}}, sans = {avp: {lab: {B: {auto: true}}}}, ko = [];
      await poserK(p, [Rg('A', -5, 0, 'Regard fictif A', null), Rg('B', 5, 0, 'Regard fictif B', null)], avec);
      await p.evaluate(() => window.__vcEd.selectionner('A'));
      const pas = [['Delete', false, sans, 'Suppr'], ['Control+z', true, avec, 'Ctrl+Z'], ['Control+Shift+z', false, sans, 'Ctrl+Maj+Z']];
      for (const [k, la, att, nom] of pas){
        await toucheK(p, k);
        const ok = await attendreQue(p, la => window.__vcEd.etat.doc.el.some(e => e.id === 'A') === la, la);
        const e = await etatK(p);
        if (!ok || !elK(e, 'B') || !egalK(e.plans, att)) ko.push('après ' + nom + ' : ' + (ok ? '' : 'A ' + (la ? 'absent' : 'encore là') + ', ') + 'positions propres ' + jsK(e.plans));
      }
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('k2 : plan tourné (« Tourner le plan à gauche ») : les positions propres placées à la main et celles des textes, ainsi que l\'écart d\'un texte, suivent le dessin ; une position d\'office d\'un objet reste, celle d\'un tracé est reposée d\'office ; Ctrl+Z rend tout', async () => {
      const a = Rg('A', -5, 0, 'Regard fictif A', null), b = Rg('B', 5, 0, 'Regard fictif B', null), l1 = C.L('L1', 'tr', ['A', 'B'], C.index([a, b]), {res: 'EU'});
      const x = {id: 'X', k: 'tx', x: 2, y: 4, txt: 'Texte fictif', taille: 2.5, decal: {dx: 1, dy: 2}};
      const plans = {avp: {lab: {A: {dx: 0, dy: 2, main: true}, B: {dx: 0.5, dy: 0.5}, L1: {dx: 0, dy: 1, E: 200}, X: {dx: -1, dy: 1}}}}, ko = [];
      await poserK(p, [a, b, l1, x], plans);
      const e0 = await etatK(p);
      await p.evaluate(() => document.querySelector('.vc .vc-nav [data-a="rotg"]').click());
      if (!(await attendreQue(p, () => Math.abs(window.__vcEd.etat.doc.rot || 0) > 1e-9))) return [false, 'plan non tourné'];
      const e1 = await etatK(p), r0 = e0.rot, r1 = e1.rot, L = plans.avp.lab;
      const att = {avp: {lab: {A: suiviK(L.A, r0, r1), B: L.B, L1: {auto: true}, X: suiviK(L.X, r0, r1)}}}, dx = suiviK(x.decal, r0, r1);
      if (!egalK(e1.plans, att)) ko.push('positions propres ' + jsK(e1.plans) + ' au lieu de ' + jsK(att));
      if (!elK(e1, 'X') || !egalK(elK(e1, 'X').decal, dx)) ko.push('écart du texte ' + jsK(elK(e1, 'X') && elK(e1, 'X').decal) + ' au lieu de ' + jsK(dx));
      await toucheK(p, 'Control+z');
      if (!(await attendreQue(p, r0 => Math.abs((window.__vcEd.etat.doc.rot || 0) - r0) < 1e-12, r0))) ko.push('Ctrl+Z : plan non ramené');
      const e2 = await etatK(p);
      if (!egalK(e2.plans, plans) || !elK(e2, 'X') || !egalK(elK(e2, 'X').decal, x.decal)) ko.push('après Ctrl+Z : ' + jsK(e2.plans) + ', écart ' + jsK(elK(e2, 'X') && elK(e2, 'X').decal));
      return [!ko.length, (ko.join(' ; ') || 'rotation de ' + ((r1 - r0) * 180 / Math.PI).toFixed(1) + '°')];
    });
    await controle('k3 : statut « Projet » (puce de la fiche) : la position propre de l\'avant-projet devient l\'étiquette de l\'objet et son entrée est ôtée, en un seul pas d\'annulation ; Ctrl+Z rend tout', async () => {
      const plans = {avp: {lab: {A: {dx: 1, dy: 1, main: true}, B: {auto: true}}}}, ko = [];
      await poserK(p, [Rg('A', -5, 0, 'Regard fictif A', {dx: 0, dy: 1.5}), Rg('B', 5, 0, 'Regard fictif B', null)], plans);
      await p.evaluate(() => window.__vcEd.selectionner('A'));
      const puce = await p.waitForSelector('.vc .vc-pcorps [data-a="prop"][data-k="st"][data-v="projet"]', {timeout: 3000}).catch(() => null);
      if (!puce) return [false, 'pas de puce « Projet » dans la fiche de A'];
      const e0 = await etatK(p);
      await puce.click();
      if (!(await attendreQue(p, () => { const a = window.__vcEd.etat.doc.el.filter(e => e.id === 'A')[0]; return !!a && a.p.st === 'projet'; }))) return [false, 'statut non changé'];
      const e1 = await etatK(p), a1 = elK(e1, 'A');
      if (!egalK(a1.lab, {dx: 1, dy: 1, main: true})) ko.push('étiquette ' + jsK(a1.lab) + ' au lieu de la position propre');
      if (!egalK(e1.plans, {avp: {lab: {B: {auto: true}}}})) ko.push('positions propres ' + jsK(e1.plans));
      if (e1.undo !== e0.undo + 1) ko.push(e1.undo - e0.undo + ' pas d\'annulation');
      await toucheK(p, 'Control+z');
      if (!(await attendreQue(p, () => { const a = window.__vcEd.etat.doc.el.filter(e => e.id === 'A')[0]; return !!a && a.p.st === 'existant'; }))) ko.push('Ctrl+Z : statut non rendu');
      const e2 = await etatK(p);
      if (!egalK(elK(e2, 'A').lab, {dx: 0, dy: 1.5, main: true}) || !egalK(e2.plans, plans)) ko.push('après Ctrl+Z : étiquette ' + jsK(elK(e2, 'A').lab) + ', ' + jsK(e2.plans));
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('k4 : type changé (fiche) : la position propre placée de l\'objet est reposée d\'office, une étiquette masquée sur l\'avant-projet le reste', async () => {
      await poserK(p, [Rg('A', -5, 0, 'Regard fictif A', null), Rg('B', 5, 0, 'Regard fictif B', null)], {avp: {lab: {A: {dx: 1, dy: 1, main: true}, B: {off: true}}}});
      for (const id of ['A', 'B']){
        await p.evaluate(id => window.__vcEd.selectionner(id), id);
        const s = await p.waitForSelector('.vc .vc-pcorps select[data-a="type"]', {timeout: 3000}).catch(() => null);
        if (!s) return [false, 'pas de choix du type dans la fiche de ' + id];
        await s.selectOption('boite');
        if (!(await attendreQue(p, id => { const e = window.__vcEd.etat.doc.el.filter(x => x.id === id)[0]; return !!e && e.t === 'boite'; }, id))) return [false, id + ' : type non changé'];
      }
      const e = await etatK(p), att = {avp: {lab: {A: {auto: true}, B: {off: true}}}};
      return [egalK(e.plans, att), jsK(e.plans)];
    });
    await controle('k5 : croquis rouvert : la position propre d\'un élément absent est ôtée, celle d\'un élément présent gardée ; des positions propres illisibles sont ôtées', async () => {
      await poserK(p, [Rg('A', -5, 0, 'Regard fictif A', null), Rg('B', 5, 0, 'Regard fictif B', null)], {avp: {lab: {ZZ: {auto: true}, A: {auto: true}}}});
      await rouvrirK(p);
      const e1 = await etatK(p);
      await p.evaluate(() => { window.__vcEd.etat.doc.plans = 'x'; });
      await rouvrirK(p);
      const e2 = await etatK(p), ko = [];
      if (!egalK(e1.plans, {avp: {lab: {A: {auto: true}}}})) ko.push('élément absent : ' + jsK(e1.plans));
      if (e2.plans !== '(absent)') ko.push('illisibles : ' + jsK(e2.plans));
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('k6 : texte libre décalé (e.decal) : à l\'écran, sa zone est centrée sur son point plus l\'écart (0,5 px près) ; un toucher à cet endroit le choisit', async () => {
      await poserK(p, [{id: 'X1', k: 'tx', x: 0, y: 0, txt: 'Texte fictif', taille: 2.5, decal: {dx: 0, dy: 4}}], null);
      await C.outil(p, {k: 'main'});
      await C.regler(p, 0, 0, 30);
      /* dessin fait à la nouvelle vue (il est demandé pour l'image suivante) */
      if (!(await attendreQue(p, () => { const S = window.__vcEd.etat; return !S.dessinDemande && Math.abs(S.vue.s - 30) < 1e-9 && (S.zones || []).some(z => z.type === 'tx' && z.id === 'X1'); }))) return [false, 'pas de zone pour le texte'];
      const r = await p.evaluate(() => { const S = window.__vcEd.etat, z = S.zones.filter(z => z.type === 'tx' && z.id === 'X1')[0]; return {b: z.b, A: S.vue.ecran(0, 0), s: S.vue.s}; });
      const c = {x: (r.b[0] + r.b[2]) / 2, y: (r.b[1] + r.b[3]) / 2}, att = {x: r.A.x, y: r.A.y - 4 * r.s}, ko = [];
      if (Math.abs(c.x - att.x) > 0.5 || Math.abs(c.y - att.y) > 0.5) ko.push('zone centrée en ' + c.x.toFixed(1) + ', ' + c.y.toFixed(1) + ' au lieu de ' + att.x.toFixed(1) + ', ' + att.y.toFixed(1));
      await C.toucherCv(p, att);
      if (!(await attendreQue(p, () => !!window.__vcEd.etat.sel && window.__vcEd.etat.sel.id === 'X1'))) ko.push('toucher : choix ' + (await etatK(p)).sel);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('k7 : garde : croquis fermé puis rouvert : positions propres de l\'avant-projet et écart d\'un texte gardés (passe aussi avant m169)', async () => {
      const plans = {avp: {lab: {A: {dx: 1, dy: 2, main: true}, X1: {dx: -1, dy: 1}}, bulle: {m1: {dx: 1, dy: 1}}, echelle: 500}};
      await poserK(p, [Rg('A', -5, 0, 'Regard fictif A', null), {id: 'X1', k: 'tx', x: 2, y: 4, txt: 'Texte fictif', taille: 2.5, decal: {dx: 0.5, dy: -1}}], plans);
      await rouvrirK(p);
      const e = await etatK(p), x1 = elK(e, 'X1');
      return [egalK(e.plans, plans) && !!x1 && egalK(x1.decal, {dx: 0.5, dy: -1}), jsK(e.plans) + ', écart ' + jsK(x1 && x1.decal)];
    });
    erreurs(A, 'k : positions propres (passe aussi avant m169)');
  } finally { await A.fermer(); }
}

/* ---------- l : déplacer (m170 ; P2, 2e partie) ---------- */
/* glissé au doigt de a à b en o.pas pas (10 par défaut), par les événements tactiles de Chromium ; après le pas k, o.entre(k, t), où
   t(type, points) envoie un événement tactile de plus ; fin : o.fin = 'lever' (LEVER ms immobile, puis touchEnd ; par défaut),
   'annuler' (touchCancel, sans pause : une annulation ne lance pas de glissade [p]) ou une fonction(t) qui la fait (à elle de rester
   LEVER ms immobile avant un touchEnd, comme « second doigt » de l6) */
async function glisserEtapes(p, a, b, o){
  o = o || {}; const n = o.pas || 10;
  const s = await p.context().newCDPSession(p), t = (type, pts) => s.send('Input.dispatchTouchEvent', {type, touchPoints: pts});
  try {
    await t('touchStart', [{x: a.x, y: a.y, id: 1}]);
    for (let k = 1; k <= n; k++){
      await t('touchMove', [{x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n, id: 1}]);
      if (o.entre) await o.entre(k, t);
    }
    if (typeof o.fin === 'function') await o.fin(t);
    else if (o.fin === 'annuler') await t('touchCancel', []);
    else { await C.pause(p, LEVER); await t('touchEnd', []); }
  } finally { await s.detach(); }
}
/* glissé à la souris (bouton gauche) de a à b, en pas mouvements (10 par défaut) */
async function glisserSouris(p, a, b, pas){ await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.mouse.move(b.x, b.y, {steps: pas || 10}); await p.mouse.up(); }
/* messages de l'éditeur (toasts) notés dans l'ordre, un par appel (le texte posé) ; à reposer après chaque ouverture du croquis */
const noterToasts = p => p.evaluate(() => {
  const t = document.querySelector('.vc .vc-toast'); window.__lToasts = [];
  if (window.__lToastsMo) window.__lToastsMo.disconnect();
  window.__lToastsMo = new MutationObserver(L => L.forEach(r => { if (r.addedNodes.length) window.__lToasts.push(Array.from(r.addedNodes).map(n => n.textContent).join('').trim()); }));
  window.__lToastsMo.observe(t, {childList: true});
});
const toastsNotes = p => p.evaluate(() => (window.__lToasts || []).slice());
const combien = (L, t) => L.filter(x => x === t).length;
/* JSON du dossier, clés de premier niveau rangées, sans ce qui change sans geste de dessin (modifie, rev, vue) */
const docJ = p => p.evaluate(() => { const d = window.__vcEd.etat.doc, o = {};
  Object.keys(d).sort().forEach(k => { if (k !== 'modifie' && k !== 'rev' && k !== 'vue') o[k] = d[k]; }); return JSON.stringify(o); });
/* historique du croquis (S.undo en JSON, longueurs) */
const pileJ = p => p.evaluate(() => { const S = window.__vcEd.etat; return {undo: JSON.stringify(S.undo), nU: S.undo.length, nR: S.redo.length}; });
/* état propre au déplacement : compteurs, saisie, clignotement, choix, boutons « Annuler » et « Rétablir » (disabled, ou 'absent'), canevas
   de saisie (caché, transformation, taille) et taille du canevas de la page */
const etatL = p => p.evaluate(() => {
  const s = window.__vcEd.etat.pp, o = document.querySelector('.vc .vc-pp'), q = sel => o && o.querySelector(sel), cs = q('.vc-pp-saisie'), cv = q('.vc-pp-cv');
  const dis = sel => q(sel) ? q(sel).disabled : 'absent';
  return {ouvert: !!o, pas: s ? s.pas : null, redo: s ? s.redo : null, saisie: s ? s.saisie : null, flash: s && s.flash ? s.flash.slice() : null, choix: s ? s.choix : null,
    calcul: s ? s.calcul : null, busy: o ? o.getAttribute('aria-busy') : null, annuler: dis('[data-pp="annuler"]'), refaire: dis('[data-pp="refaire"]'),
    cs: cs ? {hidden: cs.hidden, transform: cs.style.transform, w: cs.width, h: cs.height} : null, cv: cv ? {w: cv.width, h: cv.height} : null};
});
/* marque de la page 1 d'un genre (k) et d'un id (pour une bulle : la clé de son anomalie ; un objet peut en porter plusieurs), ou null
   (M : marques(p)) ; cleDe : ce qui la désigne */
const marqueDe = (M, k, id) => M.filter(m => m.k === k && (k === 'bulle' ? m.cle : m.id) === id && m.page === 1)[0] || null;
const cleDe = m => m.k === 'bulle' ? m.cle : m.id;
/* point (mm) dans une boîte élargie de e (mm) */
const dansB = (b, x, y, e) => x >= b[0] - e && x <= b[2] + e && y >= b[1] - e && y <= b[3] + e;
/* boîte (mm) d'une marque : celle de ses formes, sinon celle de son texte */
const boiteM = m => m.b || [m.cx - m.w / 2, m.cy - m.h / 2, m.cx + m.w / 2, m.cy + m.h / 2];
/* pixels de la boîte d'une marque, dans le canevas de la page (sel absent) ou dans celui de la saisie ; {absent: true, sombre: 0, encre: 0} sans ce
   canevas */
const pixelsMarque = (p, m, sel) => p.evaluate(([b, sel]) => document.querySelector('.vc .vc-pp ' + (sel || '.vc-pp-cv')) ? window.__ppT.pixels(window.__ppT.boiteCv(b), sel)
  : {absent: true, sombre: 0, encre: 0}, [boiteM(m), sel || null]);
/* centre d'une marque à l'écran, arrondi au pixel (le glissé part d'un point entier : l'écart au lâcher est alors exact) */
const pointDe = (p, m) => p.evaluate(([x, y]) => window.__ppT.versEcran(x, y), [m.cx, m.cy]).then(q => ({x: Math.round(q.x), y: Math.round(q.y)}));
/* fin du calcul qui suit un lâcher accepté : le compteur attendu, puis le calcul et le rendu finis */
async function apresLacher(p, pas){
  const ok = await attendreQue(p, pas => { const s = window.__vcEd.etat.pp; return !!s && s.pas === pas; }, pas, 4000);
  await attendre(p);
  return ok;
}
/* glissé abandonné ou refusé : saisie close (S.pp.saisie = -1, canevas de saisie caché) */
const saisieClose = p => attendreQue(p, () => { const s = window.__vcEd.etat.pp, c = document.querySelector('.vc .vc-pp-saisie');
  return !!s && s.saisie === -1 && !!c && c.hidden; }, null, 3000);
/* ordres text de la marque i (page 1 du relevé) et ceux de même rang du dernier livrable espionné : le plus grand écart des points (mm), ou
   -1 (aucun texte, ou un autre ordre au même rang) */
const ecartTextes = (p, i) => p.evaluate(i => { const s = window.__vcEd.etat.pp, O = s.rel.pages[0].ordres, L = window.__ppT.dernierLivrable || [], mk = s.rel.marques[i]; let e = 0, n = 0;
  for (const j of mk.ordres){ const o = O[j]; if (o.m !== 'text') continue; const l = L[j]; if (!l || l.m !== 'text' || JSON.stringify(l.a[0]) !== JSON.stringify(o.a[0])) return -1; n++; e = Math.max(e, Math.abs(l.a[1] - o.a[1]), Math.abs(l.a[2] - o.a[2])); }
  return n ? e : -1; }, i);
/* fin du prochain calcul de l'aperçu (aria-busy ôté) : clignotement, saisie, compteur, choix et pixels bleus autour des marques qui
   clignotent, notés dans la tâche du rendu ; puis le clignotement 200 ms plus tard */
const guetterFin = p => p.evaluate(() => {
  window.__lFin = null; const o = document.querySelector('.vc .vc-pp');
  if (window.__lFinMo) window.__lFinMo.disconnect();
  const mo = window.__lFinMo = new MutationObserver(() => {
    const s = window.__vcEd.etat.pp; if (o.getAttribute('aria-busy') === 'true' || !s || s.calcul) return;
    mo.disconnect();
    const f = window.__lFin = {flash: s.flash ? s.flash.slice() : null, saisie: s.saisie, pas: s.pas, choix: s.choix, bleu: (s.flash || []).map(i => window.__ppT.bleuAutour(i)), flash200: 'non lu'};
    setTimeout(() => { const s2 = window.__vcEd.etat.pp; f.flash200 = s2 && s2.flash ? s2.flash.slice() : null; }, 200);
  });
  mo.observe(o, {attributes: true, attributeFilter: ['aria-busy']});
});
const ecartMm = (m, X, Y) => Math.max(Math.abs(m.cx - X), Math.abs(m.cy - Y));
const labDe = (p, id) => p.evaluate(id => { const e = window.__vcEd.etat.doc.el.filter(x => x.id === id)[0]; return e ? JSON.parse(JSON.stringify(e.k === 'tx' ? e.decal || null : e.lab)) : 'absent'; }, id);
const plansDe = p => p.evaluate(() => { const d = window.__vcEd.etat.doc; return 'plans' in d ? JSON.parse(JSON.stringify(d.plans)) : '(absent)'; });
/* cible d'un lâcher (mm de page) : le centre de la marque plus le premier des écarts (mm) qui garde sa boîte dans le milieu du cadre (loin de
   ses bords, de la rose du nord et de l'échelle graphique) */
function cibleDans(m, ecarts){
  const w = m.b ? m.b[2] - m.b[0] : m.w, h = m.b ? m.b[3] - m.b[1] : m.h;
  for (const [dx, dy] of ecarts){ const x = m.cx + dx, y = m.cy + dy; if (x - w / 2 > 40 && x + w / 2 < 180 && y - h / 2 > 30 && y + h / 2 < 175) return {x, y}; }
  return null;
}
/* glissé d'une marque (doigt ou souris) vers la cible (mm de page) : rend le point lâché attendu (mm), d'après l'écart entier en pixels */
async function glisserVers(p, m, cible, souris){
  const e = await etat(p), a = await pointDe(p, m), d = {x: Math.round((cible.x - m.cx) * e.pp.k), y: Math.round((cible.y - m.cy) * e.pp.k)}, b = {x: a.x + d.x, y: a.y + d.y};
  if (souris) await glisserSouris(p, a, b); else await glisserEtapes(p, a, b);
  return {X: m.cx + d.x / e.pp.k, Y: m.cy + d.y / e.pp.k};
}
const ASTUCE = 'Glissez une étiquette, une bulle ou un texte : le PDF l\'imprimera là.';
const GEL_LAB = 'Déplacée sur le plan de l\'état des lieux ; le plan d\'avant-projet garde la sienne.', GEL_TX = 'Déplacé sur le plan de l\'état des lieux ; le plan d\'avant-projet garde le sien.';
const RIEN_A = 'Rien à annuler dans l\'aperçu', RIEN_R = 'Rien à rétablir dans l\'aperçu';
const SIG_FICTIVE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
/* deux regards : l'étiquette de A placée à la main au-dessus de lui, celle de B posée d'office */
const deuxL = () => [Rg('A', -5, 0, 'Regard fictif A', {dx: 0, dy: 1.5}), Rg('B', 5, 0, 'Regard fictif B', null)];
async function deplacer(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await noterToasts(p);
    await controle('l1 : étiquette d\'un symbole glissée au doigt (état des lieux) : pendant le glissé, la page sans elle, elle seule sur le canevas de saisie (taille de la page), qui suit le doigt ; au lâcher, sa marque au point lâché (0,05 mm), choisie, S.pp.pas = 1, « Annuler » actif, aria-busy retombé, saisie close ; le PDF (jsPDF espionné) l\'imprime là ; lâchée au-delà du bord gauche, ramenée dans le cadre', async () => {
      await dessin(p, deuxL());
      await ouvrirApercu(p);
      const e0 = await etat(p), m0 = marqueDe(await marques(p), 'etiq', 'A'); if (!m0) return [false, 'pas d\'étiquette de A'];
      const a = await pointDe(p, m0), b = {x: a.x + 90, y: a.y + 60}, X = m0.cx + 90 / e0.pp.k, Y = m0.cy + 60 / e0.pp.k, ko = [];
      const px0 = await pixelsMarque(p, m0);
      let pendant = null;
      await glisserEtapes(p, a, b, {entre: async k => {
        if (k !== 5) return;
        const vu = await attendreQue(p, () => { const s = window.__vcEd.etat.pp, c = document.querySelector('.vc .vc-pp-saisie'), r = c && /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(c.style.transform);
          return !!s && s.saisie >= 0 && !c.hidden && !!r && Math.abs(r[1] - 45) < 0.5 && Math.abs(r[2] - 30) < 0.5; }, null, 2000);
        pendant = {vu, l: await etatL(p), page: await pixelsMarque(p, m0), saisie: await pixelsMarque(p, m0, '.vc-pp-saisie')};
      }});
      if (!pendant || !pendant.vu) ko.push('pendant le glissé : saisie ' + JSON.stringify(pendant && pendant.l));
      else {
        if (pendant.l.saisie !== m0.i || !pendant.l.cs || pendant.l.cs.w !== pendant.l.cv.w || pendant.l.cs.h !== pendant.l.cv.h) ko.push('saisie ' + JSON.stringify(pendant.l));
        if (!(px0.encre > 0 && pendant.page.encre <= Math.max(3, px0.encre / 10))) ko.push('page pendant le glissé : ' + pendant.page.encre + ' pixels d\'encre dans la boîte (avant : ' + px0.encre + ')');
        if (!(pendant.saisie.encre > 0)) ko.push('canevas de saisie sans l\'étiquette');
      }
      const ok = await apresLacher(p, 1), l1 = await etatL(p), M1 = await marques(p), m1 = marqueDe(M1, 'etiq', 'A');
      if (!ok || !m1) return [false, ko.concat(['lâcher non suivi : ' + JSON.stringify(l1)]).join(' ; ')];
      if (ecartMm(m1, X, Y) > 0.05) ko.push('marque en ' + f3(m1.cx) + ', ' + f3(m1.cy) + ' au lieu de ' + f3(X) + ', ' + f3(Y));
      if (l1.annuler !== false || l1.busy === 'true' || !l1.cs || !l1.cs.hidden || l1.saisie !== -1 || l1.choix !== m1.i) ko.push('après le lâcher : ' + JSON.stringify(l1));
      const lab = await labDe(p, 'A');
      if (!lab || lab.main !== true || lab.E !== 200) ko.push('étiquette écrite ' + JSON.stringify(lab));
      await p.evaluate(() => window.__ppT.sortieEspionnee('pdfEdl'));
      const et = await ecartTextes(p, m1.i);
      if (et < 0 || et > 0.05) ko.push('PDF : textes de l\'étiquette ' + (et < 0 ? 'absents ou à un autre rang' : 'à ' + f3(et) + ' mm'));
      /* lâchée à 2 mm du bord gauche de la page, au-delà du cadre (7 mm) : ramenée à 1 mm du cadre */
      const e1 = await etat(p), a2 = await pointDe(p, m1), xg = Math.round((2 - m1.cx) * e1.pp.k);
      await glisserEtapes(p, a2, {x: a2.x + xg, y: a2.y});
      const ok2 = await apresLacher(p, 2), m2 = marqueDe(await marques(p), 'etiq', 'A');
      if (!ok2 || !m2 || Math.abs(m2.cx - (8 + m2.w / 2)) > 0.05 || Math.abs(m2.cy - m1.cy) > 0.05) ko.push('au-delà du bord gauche : ' + (m2 ? f3(m2.cx) + ', ' + f3(m2.cy) + ' au lieu de ' + f3(8 + m2.w / 2) + ', ' + f3(m1.cy) : 'pas de marque') + ', pas ' + (await etatL(p)).pas);
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('l2 : démonstration, à la souris : le texte libre et une bulle de la page 1 lâchés à la place voulue (0,05 mm) ; 3 px puis lever sur une étiquette : un toucher (choisie, rien d\'écrit) ; à × 2, un appui hors des étiquettes qui glisse déplace la page (m168)', async () => {
      await fermerApercu(p);
      await demo(p);
      await ouvrirApercu(p);
      const ko = [], M = await marques(p), tx = M.filter(m => m.k === 'tx' && m.page === 1)[0], bu = M.filter(m => m.k === 'bulle' && m.page === 1 && m.b)[0];
      if (!tx || !bu) return [false, 'texte ' + !!tx + ', bulle ' + !!bu];
      const E = [[15, 10], [-15, 10], [15, -10], [-15, -10], [25, 0], [-25, 0]];
      let pas = 0;
      for (const [m, nom] of [[tx, 'texte'], [bu, 'bulle']]){
        const c = cibleDans(m, E); if (!c){ ko.push(nom + ' : pas de cible dans le milieu du cadre'); continue; }
        const v = await glisserVers(p, m, c, true);
        if (!(await apresLacher(p, ++pas))){ ko.push(nom + ' : lâcher non suivi'); pas = (await etatL(p)).pas || 0; continue; }
        const n = marqueDe(await marques(p), m.k, cleDe(m));
        if (!n || ecartMm(n, v.X, v.Y) > 0.05) ko.push(nom + ' en ' + (n ? f3(n.cx) + ', ' + f3(n.cy) : 'aucune marque') + ' au lieu de ' + f3(v.X) + ', ' + f3(v.Y));
      }
      /* 3 px à la souris puis lever, sur une étiquette dont le centre n'est dans la boîte d'aucune autre marque (elle est alors la plus proche
         du point), après un toucher dans le vide : un toucher */
      const e0 = await etat(p); await toucher(p, vide(e0));
      const M2 = await marques(p), libre = m => M2.every(o => o === m || o.page !== 1 || !dansB(boiteM(o), m.cx, m.cy, 1));
      const et = M2.filter(m => m.k === 'etiq' && m.page === 1 && m.b && m.cx > 40 && m.cx < 180 && libre(m)).sort((a, b) => (b.w * b.h) - (a.w * a.h))[0];
      if (!et) ko.push('pas d\'étiquette');
      else {
        const j0 = await docJ(p), q = await pointDe(p, et);
        await glisserSouris(p, q, {x: q.x + 3, y: q.y}, 1); await C.pause(p, 300);
        const l = await etatL(p), j1 = await docJ(p);
        if (l.choix !== et.i || j1 !== j0 || l.pas !== pas || l.saisie !== -1) ko.push('3 px : choix ' + l.choix + ' (attendu ' + et.i + '), pas ' + l.pas + ', dossier ' + (j1 === j0 ? 'inchangé' : 'changé'));
      }
      /* à × 2, appui dans le cartouche, à droite du cadre (212 mm) et à plus de 44 px de lui (aucune étiquette, aucun texte, aucune bulle à
         portée), à 60 px du bord droit de la zone au moins, à mi-hauteur de la page, qui glisse : la page suit (m168) */
      await bouton(p, 'zoom', 2); await attendreQue(p, () => window.__vcEd.etat.pp.z === 2); await attendre(p);
      const z0 = await etat(p), kz = z0.pp.k, xs = Math.min(250, (z0.zone.w - z0.pp.ox) / kz - 60 / kz);
      if (!(xs > 212 + 44 / kz)) ko.push('cartouche hors de la zone à × 2 (' + f3(xs) + ' mm)');
      else {
        const j2 = await docJ(p), q0 = await p.evaluate(x => window.__ppT.versEcran(x, 105), xs), a = {x: Math.round(q0.x), y: Math.round(q0.y)};
        await glisserSouris(p, a, {x: a.x - 40, y: a.y - 25}); await attendre(p);
        const z1 = await etat(p), j3 = await docJ(p), l = await etatL(p);
        if (Math.abs(z1.pp.ox - z0.pp.ox + 40) > 0.5 || Math.abs(z1.pp.oy - z0.pp.oy + 25) > 0.5 || j3 !== j2 || l.pas !== pas)
          ko.push('page : Δox ' + f3(z1.pp.ox - z0.pp.ox) + ', Δoy ' + f3(z1.pp.oy - z0.pp.oy) + ', dossier ' + (j3 === j2 ? 'inchangé' : 'changé') + ', pas ' + l.pas);
      }
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('l3 : dossier à projet : un lâcher sur l\'état des lieux montre le toast du gel une fois par ouverture ; doc.plans.avp porte la valeur gelée ; sur « Avant-projet », l\'étiquette à son ancienne place ; un lâcher sur l\'avant-projet ne change pas e.lab ; un texte : « Déplacé… le sien »', async () => {
      await fermerApercu(p);
      /* sans positions propres (poserK, null) : l2 en a laissé sur la démonstration (une bulle gelée), que dessin ne remet pas à zéro */
      await poserK(p, deuxL().concat([Rg('Z', 8, 4, null, undefined, 'projet'), {id: 'X1', k: 'tx', x: 0, y: -4, txt: 'Texte fictif', taille: 2.5}]), null);
      await noterToasts(p);
      await ouvrirApercu(p);
      const ko = [];
      await bouton(p, 'plan', 'avp'); await attendreQue(p, () => window.__vcEd.etat.pp.mode === 'avp' && !window.__vcEd.etat.pp.calcul); await attendre(p);
      const av0 = marqueDe(await marques(p), 'etiq', 'A'); if (!av0) return [false, 'pas d\'étiquette de A sur l\'avant-projet'];
      await bouton(p, 'plan', 'edl'); await attendreQue(p, () => window.__vcEd.etat.pp.mode === 'edl' && !window.__vcEd.etat.pp.calcul); await attendre(p);
      const m0 = marqueDe(await marques(p), 'etiq', 'A');
      await glisserVers(p, m0, {x: m0.cx + 16, y: m0.cy + 12});
      if (!(await apresLacher(p, 1))) return [false, 'premier lâcher non suivi'];
      const t1 = await toastsNotes(p), pl1 = await plansDe(p);
      if (combien(t1, GEL_LAB) !== 1) ko.push('premier lâcher : toasts ' + JSON.stringify(t1));
      if (!egalK(pl1, {avp: {lab: {A: {dx: 0, dy: 1.5, main: true}}}})) ko.push('gel : ' + jsK(pl1));
      const m1 = marqueDe(await marques(p), 'etiq', 'A');
      await glisserVers(p, m1, {x: m1.cx + 6, y: m1.cy});
      if (!(await apresLacher(p, 2))) ko.push('second lâcher non suivi');
      const t2 = await toastsNotes(p), lab2 = await labDe(p, 'A');
      if (combien(t2, GEL_LAB) !== 1) ko.push('second lâcher : ' + combien(t2, GEL_LAB) + ' toasts du gel');
      await bouton(p, 'plan', 'avp'); await attendreQue(p, () => window.__vcEd.etat.pp.mode === 'avp' && !window.__vcEd.etat.pp.calcul); await attendre(p);
      const av1 = marqueDe(await marques(p), 'etiq', 'A');
      if (!av1 || ecartMm(av1, av0.cx, av0.cy) > 1e-6) ko.push('avant-projet : A en ' + (av1 ? f3(av1.cx) + ', ' + f3(av1.cy) : 'aucune') + ' au lieu de ' + f3(av0.cx) + ', ' + f3(av0.cy));
      else {
        const v = await glisserVers(p, av1, {x: av1.cx - 10, y: av1.cy + 10});
        if (!(await apresLacher(p, 3))) ko.push('lâcher sur l\'avant-projet non suivi');
        const lab3 = await labDe(p, 'A'), pl3 = await plansDe(p), av2 = marqueDe(await marques(p), 'etiq', 'A'), t3 = await toastsNotes(p), P = pl3 && pl3.avp && pl3.avp.lab ? pl3.avp.lab.A : null;
        if (!egalK(lab3, lab2)) ko.push('e.lab changé par l\'avant-projet : ' + jsK(lab3));
        if (!P || P.main !== true || P.E !== 200 || egalK(P, {dx: 0, dy: 1.5, main: true})) ko.push('avant-projet : position propre ' + jsK(P));
        if (!av2 || ecartMm(av2, v.X, v.Y) > 0.05) ko.push('avant-projet : A en ' + (av2 ? f3(av2.cx) + ', ' + f3(av2.cy) : 'aucune') + ' au lieu de ' + f3(v.X) + ', ' + f3(v.Y));
        if (combien(t3, GEL_LAB) !== 1) ko.push('lâcher sur l\'avant-projet : ' + combien(t3, GEL_LAB) + ' toasts du gel');
      }
      /* nouvelle ouverture (sur l'état des lieux, le plan que l'éditeur montre) : le texte lâché, toast « Déplacé… le sien » */
      await fermerApercu(p); await ouvrirApercu(p);
      const e4 = await etat(p), x0 = marqueDe(await marques(p), 'tx', 'X1');
      if (e4.pp.mode !== 'edl' || !x0) ko.push('réouverture : plan ' + e4.pp.mode + ', texte ' + !!x0);
      else {
        await glisserVers(p, x0, {x: x0.cx + 12, y: x0.cy + 8});
        if (!(await apresLacher(p, 1))) ko.push('lâcher du texte non suivi');
        const t4 = await toastsNotes(p), pl4 = await plansDe(p);
        if (combien(t4, GEL_TX) !== 1) ko.push('texte : ' + combien(t4, GEL_TX) + ' toasts « Déplacé… le sien »');
        if (!pl4 || !pl4.avp || !pl4.avp.lab || !egalK(pl4.avp.lab.X1, {auto: true})) ko.push('gel du texte : ' + jsK(pl4));
      }
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('l4 : « Annuler » puis « Rétablir » de l\'aperçu (boutons, puis Ctrl+Z et Ctrl+Maj+Z) : dossier d\'avant le lâcher, puis d\'après ; compteurs ; garde d\'identité (chaîne étrangère en haut de S.undo : rien de défait, compteurs à 0) ; à 0, boutons grisés, Ctrl+Z et Ctrl+Maj+Z : « Rien à annuler / rétablir dans l\'aperçu »', async () => {
      await fermerApercu(p);
      await dessin(p, deuxL());
      await noterToasts(p);
      await ouvrirApercu(p);
      const ko = [], j0 = await docJ(p), m0 = marqueDe(await marques(p), 'etiq', 'A');
      await glisserVers(p, m0, {x: m0.cx + 14, y: m0.cy + 9});
      if (!(await apresLacher(p, 1))) return [false, 'lâcher non suivi'];
      const j1 = await docJ(p);
      if (j1 === j0) return [false, 'lâcher sans effet sur le dossier'];
      const pasA = async (nom, faire, j, pas, redo) => {
        await faire();
        const ok = await attendreQue(p, ([pas, redo]) => { const s = window.__vcEd.etat.pp; return !!s && s.pas === pas && s.redo === redo; }, [pas, redo], 4000);
        await attendre(p);
        const l = await etatL(p), jj = await docJ(p);
        if (!ok || jj !== j || l.annuler !== !pas || l.refaire !== !redo) ko.push(nom + ' : pas ' + l.pas + ', redo ' + l.redo + ', boutons ' + l.annuler + '/' + l.refaire + ', dossier ' + (jj === j ? 'attendu' : jj === j0 ? 'd\'avant' : jj === j1 ? 'd\'après' : 'autre'));
      };
      await pasA('« Annuler »', () => bouton(p, 'annuler'), j0, 0, 1);
      await pasA('« Rétablir »', () => bouton(p, 'refaire'), j1, 1, 0);
      await pasA('Ctrl+Z', () => p.keyboard.press('Control+z'), j0, 0, 1);
      await pasA('Ctrl+Maj+Z', () => p.keyboard.press('Control+Shift+z'), j1, 1, 0);
      /* garde d'identité : une chaîne étrangère en haut de S.undo */
      const u0 = await p.evaluate(() => { const S = window.__vcEd.etat; S.undo.push('{"etranger":true}'); return S.undo.length; });
      await noterToasts(p);
      await bouton(p, 'annuler'); await C.pause(p, 300);
      const g = await etatL(p), jg = await docJ(p), tg = await toastsNotes(p), u1 = await p.evaluate(() => { const S = window.__vcEd.etat; return {n: S.undo.length, haut: S.undo[S.undo.length - 1]}; });
      if (g.pas !== 0 || g.redo !== 0 || jg !== j1 || u1.n !== u0 || u1.haut !== '{"etranger":true}' || combien(tg, RIEN_A) !== 1 || g.annuler !== true)
        ko.push('garde d\'identité : pas ' + g.pas + ', redo ' + g.redo + ', dossier ' + (jg === j1 ? 'intact' : 'changé') + ', S.undo ' + u0 + ' → ' + u1.n + ', toasts ' + JSON.stringify(tg));
      await p.evaluate(() => { const S = window.__vcEd.etat; if (S.undo[S.undo.length - 1] === '{"etranger":true}') S.undo.pop(); });
      /* compteurs à 0 (nouvelle ouverture) */
      await fermerApercu(p); await ouvrirApercu(p); await noterToasts(p);
      const l0 = await etatL(p), jz = await docJ(p);
      await p.evaluate(() => document.querySelector('.vc').focus());
      await p.keyboard.press('Control+z'); await C.pause(p, 150); await p.keyboard.press('Control+Shift+z'); await C.pause(p, 300);
      const tz = await toastsNotes(p), jz2 = await docJ(p);
      if (l0.annuler !== true || l0.refaire !== true || l0.pas !== 0 || l0.redo !== 0) ko.push('à 0 : ' + JSON.stringify({pas: l0.pas, redo: l0.redo, annuler: l0.annuler, refaire: l0.refaire}));
      if (combien(tz, RIEN_A) !== 1 || combien(tz, RIEN_R) !== 1 || jz2 !== jz) ko.push('à 0, clavier : toasts ' + JSON.stringify(tz) + ', dossier ' + (jz2 === jz ? 'inchangé' : 'changé'));
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('l5 : un tracé dessiné sur le croquis, puis l\'aperçu : « Annuler » grisé, Ctrl+Z ne défait pas le tracé (« Rien à annuler dans l\'aperçu »)', async () => {
      await fermerApercu(p);
      await dessin(p, D.aucun());
      /* tracé de deux points, terminé (comme le contrôle « i : Entrée pendant un tracé en cours ») */
      await p.evaluate(() => window.__vcEd.fermerNiveau()); await C.pause(p, 200);
      const v = await C.vue(p);
      await C.outil(p, {k: 'ln', id: 'tr', pal: 'tr'});
      await C.toucherCv(p, await C.ecranCv(p, v.cx - 2, v.cy - 3)); await C.toucherCv(p, await C.ecranCv(p, v.cx + 2, v.cy - 3));
      await p.evaluate(() => window.__vcEd.terminerTrace()); await C.pause(p, 300);
      const n0 = await p.evaluate(() => ({el: window.__vcEd.etat.doc.el.filter(e => e.k === 'ln').length, undo: window.__vcEd.etat.undo.length}));
      await noterToasts(p);
      await ouvrirApercu(p);
      const l = await etatL(p);
      await p.evaluate(() => document.querySelector('.vc').focus());
      await p.keyboard.press('Control+z'); await C.pause(p, 300);
      const n1 = await p.evaluate(() => ({el: window.__vcEd.etat.doc.el.filter(e => e.k === 'ln').length, undo: window.__vcEd.etat.undo.length})), t = await toastsNotes(p);
      await fermerApercu(p);
      return [n0.el === 1 && n0.undo >= 1 && l.annuler === true && n1.el === 1 && n1.undo === n0.undo && combien(t, RIEN_A) === 1,
        'tracés ' + n0.el + ' → ' + n1.el + ', S.undo ' + n0.undo + ' → ' + n1.undo + ', « Annuler » grisé ' + l.annuler + ', toasts ' + JSON.stringify(t)];
    });
    await controle('l6 : abandons (second doigt, pointercancel, Échap, fenêtre redimensionnée) pendant le glissé : dossier et S.undo inchangés, saisie close, l\'étiquette redessinée à sa place ; après le premier Échap l\'aperçu reste ouvert, le second le ferme', async () => {
      await fermerApercu(p);
      await dessin(p, deuxL());
      await ouvrirApercu(p);
      const ko = [], j0 = await docJ(p), u0 = await pileJ(p);
      /* glissé de a à b en dix pas (cinq pour le second doigt, posé alors à 160 px à droite du premier, resté en b) */
      const cas = [
        ['second doigt', (a, b) => ({pas: 5, fin: async t => { await t('touchStart', [{x: b.x, y: b.y, id: 1}, {x: b.x + 160, y: b.y + 20, id: 2}]); await C.pause(p, LEVER); await t('touchEnd', []); }})],
        ['pointercancel', () => ({fin: 'annuler'})],
        ['Échap', () => ({entre: async k => { if (k === 5){ await p.keyboard.press('Escape'); await saisieClose(p); } }})],
        ['fenêtre redimensionnée', () => ({entre: async k => { if (k === 5){ await p.setViewportSize({width: 1100, height: 760}); await saisieClose(p); } }})]
      ];
      for (const [nom, opt] of cas){
        if (!(await etat(p)).ouvert) await ouvrirApercu(p);
        const m0 = marqueDe(await marques(p), 'etiq', 'A'), a = await pointDe(p, m0), b = {x: a.x + 100, y: a.y + 60};
        await glisserEtapes(p, a, b, opt(a, b));
        const clos = await saisieClose(p);
        if (nom === 'fenêtre redimensionnée'){ await p.setViewportSize({width: 1280, height: 800}); await C.pause(p, 400); }
        if ((await etat(p)).ouvert) await attendre(p);
        const l = await etatL(p), j = await docJ(p), u = await pileJ(p), m = marqueDe(await marques(p), 'etiq', 'A'), px = m ? await pixelsMarque(p, m) : {encre: 0};
        if (!clos || !l.ouvert || j !== j0 || u.undo !== u0.undo || !m || ecartMm(m, m0.cx, m0.cy) > 1e-9 || !(px.encre > 0) || l.pas !== 0)
          ko.push(nom + ' : ' + JSON.stringify({clos, ouvert: l.ouvert, dossier: j === j0 ? 'inchangé' : 'changé', undo: u.undo === u0.undo ? 'inchangé' : 'changé', pas: l.pas, encre: px.encre, place: m ? f3(m.cx) + ',' + f3(m.cy) : null}));
        /* second Échap, l'aperçu resté ouvert : il le ferme, pas l'éditeur */
        if (nom === 'Échap' && l.ouvert){
          await p.keyboard.press('Escape');
          if (!(await attendreQue(p, () => !document.querySelector('.vc .vc-pp') && !window.__vcEd.etat.pp, null, 3000))) ko.push('second Échap : aperçu encore ouvert');
          await C.pause(p, 300);
          if (!(await p.evaluate(() => !!document.querySelector('#modal-root .vc')))) ko.push('second Échap : éditeur fermé');
        }
      }
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('l7 : après « Fermer », « Annuler » du croquis remet l\'étiquette d\'avant le déplacement', async () => {
      await fermerApercu(p);
      await dessin(p, deuxL());
      const lab0 = await labDe(p, 'A');
      await ouvrirApercu(p);
      const m0 = marqueDe(await marques(p), 'etiq', 'A');
      await glisserVers(p, m0, {x: m0.cx + 12, y: m0.cy + 12});
      if (!(await apresLacher(p, 1))) return [false, 'lâcher non suivi'];
      const lab1 = await labDe(p, 'A');
      await fermerApercu(p);
      await p.click('.vc .vc-barre [data-a="annuler"]'); await C.pause(p, 300);
      const lab2 = await labDe(p, 'A');
      return [!egalK(lab1, lab0) && egalK(lab2, lab0), 'avant ' + jsK(lab0) + ', après le lâcher ' + jsK(lab1) + ', après « Annuler » ' + jsK(lab2)];
    });
    await controle('l9 : clignotement : un lâcher qui fait bouger de plus de 0,3 mm une étiquette posée d\'office la met dans S.pp.flash (entourée de bleu), pas l\'étiquette lâchée à sa place ; encore là 200 ms après, vidé ensuite (2 s au plus)', async () => {
      await fermerApercu(p);
      await dessin(p, deuxL());
      await ouvrirApercu(p);
      const M0 = await marques(p), a0 = marqueDe(M0, 'etiq', 'A'), b0 = marqueDe(M0, 'etiq', 'B');
      if (!a0 || !b0) return [false, 'étiquettes absentes'];
      await guetterFin(p);
      await glisserVers(p, a0, {x: b0.cx, y: b0.cy});
      const vu = await attendreQue(p, () => !!window.__lFin && window.__lFin.flash200 !== 'non lu', null, 6000);
      const f = await p.evaluate(() => window.__lFin), M1 = await marques(p), a1 = marqueDe(M1, 'etiq', 'A'), b1 = marqueDe(M1, 'etiq', 'B');
      const vide = await attendreQue(p, () => { const s = window.__vcEd.etat.pp; return !!s && s.flash === null; }, null, 2000);
      await C.pause(p, 100);
      const bleuApres = b1 ? await p.evaluate(i => window.__ppT.bleuAutour(i), b1.i) : -1;
      const bouge = b1 ? ecartMm(b1, b0.cx, b0.cy) : 0, jB = f && f.flash ? f.flash.indexOf(b1.i) : -1;
      const bon = vu && !!f && !!a1 && !!b1 && bouge > 0.3 && jB >= 0 && f.flash.indexOf(a1.i) < 0 && f.bleu[jB] > 0 && Array.isArray(f.flash200) && f.flash200.indexOf(b1.i) >= 0 && vide && bleuApres === 0;
      return [bon, 'B déplacée de ' + f3(bouge) + ' mm ; fin du calcul : ' + JSON.stringify(f) + ' ; vidé ' + vide + ', pixels bleus ensuite ' + bleuApres];
    });
    await controle('l10 : sous-titre de Sorties ; toast de « Replacer toutes les étiquettes » (Réglages) : simple sans position propre placée sur l\'avant-projet (aucune, d\'office, masquée, texte, élément « Projet » placé à la main), long avec une, ou avec la seule place posée par « Espacer » de l\'étiquette d\'un élément « Projet », que le geste garde (m181)', async () => {
      await fermerApercu(p);
      await dessin(p, deuxL());
      await p.click('.vc .vc-barre [data-p="sorties"]'); await C.pause(p, 400);
      const st = await p.evaluate(() => { const b = document.querySelector('.vc .vc-pcorps [data-a="apercu"] small'); return b ? b.textContent : null; });
      const replacer = async () => {
        await noterToasts(p);
        await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages'));
        const b = await p.waitForSelector('.vc .vc-pcorps [data-a="replacerTout"]', {timeout: 3000}).catch(() => null); if (!b) return null;
        await b.click(); await C.pause(p, 200);
        const t = await toastsNotes(p); return t[t.length - 1] || '';
      };
      const els = () => deuxL().concat([Rg('Z', 8, 4, 'Regard projeté Z', null, 'projet'), {id: 'X1', k: 'tx', x: 0, y: -4, txt: 'Texte fictif', taille: 2.5}]);
      const r = [];
      await poserK(p, els(), null); r.push(await replacer());
      await poserK(p, els(), {avp: {lab: {A: {dx: 1, dy: 1, main: true}}}}); r.push(await replacer());
      await poserK(p, els(), {avp: {lab: {X1: {dx: 1, dy: 1}, A: {auto: true}, B: {off: true}, Z: {dx: 1, dy: 1, main: true}}}}); r.push(await replacer());
      /* m181 (M5 de sa seconde relecture) : la place posée par « Espacer » de l'étiquette d'un élément « Projet » (placeEspacer) est une
         valeur propre, que le geste garde (A13) ; seule, elle rend le toast long */
      const G = {dx: 1, dy: 1, E: 200, ecart: true};
      await poserK(p, els(), {avp: {lab: {Z: G}}}); r.push(await replacer());
      const pG = await plansDe(p), zG = pG && pG.avp && pG.avp.lab ? pG.avp.lab.Z : null;
      const LONG = 'Étiquettes replacées ; celles réglées dans l\'aperçu de l\'avant-projet gardent leur place sur ce plan.';
      return [st === 'La page 1 du PDF, à l\'échelle du livrable : déplacez étiquettes, bulles et textes' && r[0] === 'Étiquettes replacées' && r[1] === LONG && r[2] === 'Étiquettes replacées'
        && r[3] === LONG && egalK(zG, G), 'sous-titre « ' + st + ' » ; toasts ' + JSON.stringify(r) + ' ; place « Espacer » de Z ensuite : ' + jsK(zG)];
    });
    await controle('l11 : constat signé dans l\'application (geste « c-lock ») : une étiquette déplacée ensuite dans l\'aperçu de son croquis ne change ni le constat signé ni ce que son PDF dessine', async () => {
      await fermerApercu(p);
      await dessin(p, deuxL());
      await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
      await C.fermerCroquis(p);
      await p.evaluate(() => { const v = window.__VT.S.visites[0]; v.statut = 'visitee'; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
      await p.waitForSelector('[data-act="c-concl"]'); await C.pause(p, 600);
      /* constat repris du croquis (ce qui le crée), puis signé (signature du technicien fictive : une image vide d'un pixel ; comme
         tests/navigateur/dossier.js) */
      const sig = await p.evaluate(async s => { const T = window.__VT, v = T.S.visites[0], res = await T.vcResume(v); if (res) T.constatDepuisCroquis(v, res, false);
        const c = v.constat; if (!c) return {signe: false, constat: 'absent'};
        c.sigTech = s; await T.ACTIONS['c-lock'](); return {signe: !!c.signeLe, fige: !!c.fige}; }, SIG_FICTIVE);
      if (!sig.signe || !sig.fige) return [false, 'constat non signé : ' + JSON.stringify(sig)];
      const lire = () => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; return {c: JSON.stringify(v.constat), d: JSON.stringify(T.constatPourDessin(v, T.anomsOf(v.id)))}; });
      const av = await lire();
      await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]');
      await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400);
      const lab0 = await labDe(p, 'A');
      await ouvrirApercu(p);
      const m0 = marqueDe(await marques(p), 'etiq', 'A'); if (!m0) return [false, 'pas d\'étiquette de A'];
      await glisserVers(p, m0, {x: m0.cx + 15, y: m0.cy + 10});
      const ok = await apresLacher(p, 1), lab1 = await labDe(p, 'A');
      await fermerApercu(p);
      await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 600);
      await C.fermerCroquis(p);
      const ap = await lire();
      return [ok && !egalK(lab0, lab1) && ap.c === av.c && ap.d === av.d, 'lâcher ' + (ok ? 'suivi' : 'non suivi') + ', étiquette ' + jsK(lab0) + ' → ' + jsK(lab1) + ', constat ' + (ap.c === av.c ? 'intact' : 'changé') + ', dessin du constat ' + (ap.d === av.d ? 'intact' : 'changé')];
    });
    await controle('l13 : « Annuler » et « Rétablir » de l\'aperçu ne défont et ne refont que le déplacement : l\'objet choisi et la saisie en cours du croquis (un tracé de deux points) restent tels quels, comme après « Fermer » (relecture de m170)', async () => {
      /* l11 ferme le croquis : il est rouvert depuis la fiche de la visite */
      if (await p.evaluate(() => !!document.querySelector('#modal-root .vc'))) await fermerApercu(p);
      else {
        await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]');
        await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400);
      }
      const ed = () => p.evaluate(() => { const S = window.__vcEd.etat; return {sel: JSON.stringify(S.sel), br: JSON.stringify(S.brouillon), n: S.brouillon ? S.brouillon.pts.length : 0}; });
      /* aperçu ouvert : l'étiquette de A glissée, puis « Annuler » et « Rétablir » de l'aperçu, puis « Fermer » ; à chaque pas, le dossier
         et ce que le croquis saisissait */
      const allerRetour = async () => {
        await ouvrirApercu(p);
        const r = {s0: await ed()}, avant = await docJ(p), m0 = marqueDe(await marques(p), 'etiq', 'A');
        if (!m0){ await fermerApercu(p); return null; }
        await glisserVers(p, m0, {x: m0.cx + 14, y: m0.cy + 9});
        const ok = await apresLacher(p, 1), apres = await docJ(p); r.lacher = ok && apres !== avant; r.s1 = await ed();
        await bouton(p, 'annuler'); r.annule = await attendreQue(p, () => { const s = window.__vcEd.etat.pp; return !!s && s.pas === 0 && s.redo === 1; }); await attendre(p);
        r.docA = await docJ(p) === avant; r.s2 = await ed();
        await bouton(p, 'refaire'); r.refait = await attendreQue(p, () => { const s = window.__vcEd.etat.pp; return !!s && s.pas === 1 && s.redo === 0; }); await attendre(p);
        r.docR = await docJ(p) === apres; r.s3 = await ed();
        await fermerApercu(p); r.s4 = await ed();
        return r;
      };
      const garde = (r, k, v0) => !!r && r.lacher && r.annule && r.docA && r.refait && r.docR && ['s0', 's1', 's2', 's3', 's4'].every(s => r[s][k] === v0);
      const dit = (r, k) => r ? 'lâcher ' + r.lacher + ', annulé ' + r.annule + '/' + r.docA + ', rétabli ' + r.refait + '/' + r.docR + ', ' + ['s0', 's1', 's2', 's3', 's4'].map(s => r[s][k]).join(' → ') : 'pas d\'étiquette de A';
      /* objet choisi (B, fiche ouverte), outil Main */
      await dessin(p, deuxL());
      await p.evaluate(() => { window.__vcEd.choisirOutil({k: 'main'}); window.__vcEd.selectionner('B'); }); await C.pause(p, 300);
      const sel0 = (await ed()).sel, r1 = await allerRetour();
      /* tracé en cours de deux points (outil Tracé), rien de choisi */
      await dessin(p, deuxL());
      await p.evaluate(() => window.__vcEd.fermerNiveau()); await C.pause(p, 200);
      const v = await C.vue(p);
      await C.outil(p, {k: 'ln', id: 'tr', pal: 'tr'});
      await C.toucherCv(p, await C.ecranCv(p, v.cx - 2, v.cy - 3)); await C.toucherCv(p, await C.ecranCv(p, v.cx + 2, v.cy - 3)); await C.pause(p, 300);
      const t0 = await ed(), r2 = await allerRetour();
      return [sel0 === JSON.stringify({id: 'B', sommet: null}) && garde(r1, 'sel', sel0) && t0.n === 2 && garde(r2, 'br', t0.br) && garde(r2, 'n', 2),
        'objet choisi : ' + dit(r1, 'sel') + ' ; tracé en cours : ' + dit(r2, 'n')];
    });
    erreurs(A, 'l12 : déplacer');
  } finally { await A.fermer(); }
}
/* ---------- m : feuille (m172 ; A7) ---------- */
/* dessin de m, à 1/200, plan non tourné : A (étiquette placée à la main, à gauche de la page), B (posée d'office, à droite), le texte libre
   X1 ; anomalies manuelles : m1 sur B (observation fictive, bulle posée d'office), m2 sur A (sans observation, bulle placée à la main).
   o.masque : le regard M, étiquette masquée ; o.projet : le regard projeté Z, étiquette posée d'office (dossier à projet) ; o.paire : P et
   Q, étiquettes qui se recouvrent (une entrée du parcours) ; o.decal : X1 décalé, et un second texte décalé, X2 ; o.sansAnom : sans
   anomalie */
const elM = o => [Rg('A', -5, 0, 'Regard fictif A', {dx: 0, dy: 1.5}), Rg('B', 25, 0, 'Regard fictif B', null),
  Object.assign({id: 'X1', k: 'tx', x: 10, y: -5, txt: 'Texte fictif', taille: 2.5}, o.decal ? {decal: {dx: 1, dy: 1}} : {})]
  .concat(o.decal ? [{id: 'X2', k: 'tx', x: 0, y: 5, txt: 'Second texte fictif', taille: 2.5, decal: {dx: 1, dy: 1}}] : [],
    o.masque ? [Rg('M', 10, 5, 'Regard fictif M')] : [], o.projet ? [Rg('Z', 15, 3, 'Regard projeté fictif', null, 'projet')] : [],
    o.paire ? [Rg('P', 3, -3, 'Regard fictif P', {dx: 0, dy: 1.5}), Rg('Q', 3.4, -3, 'Regard fictif Q', {dx: 0, dy: 1.5})] : []);
const anomM = () => [{id: 'm1', objId: 'B', reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'},
  {id: 'm2', objId: 'A', reseau: 'EU', obs: '', preco: '', nc: true, st: 'retenue', bulle: {dx: 1.2, dy: -1.6}}];
async function poserM(p, o){
  o = o || {};
  await C.injecter(p, {el: elM(o), anomManu: o.sansAnom ? [] : anomM(), echelle: 200, mode: 'edl'});
  await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rot = 0; S.vue.rot = 0; delete S.doc.plans; ed.synchroniser(); ed.redessiner(); });
  await C.pause(p, 300);
}
/* état de la feuille : présente, visible, nom, titre, état, boutons (data-pp, data-v, grisé, aria-pressed, texte), lignes de la liste
   (texte | puce | aria-pressed), à gauche ; « Masquées (n) » et « ⋯ » (texte, grisé, aria-expanded) ; S.pp.feuille, S.pp.pas ; le focus
   (foyer), dans la feuille ou sur la surcouche */
const etatM = p => p.evaluate(() => {
  const o = document.querySelector('.vc .vc-pp'), f = o && o.querySelector('.vc-pp-feuille'), s = window.__vcEd.etat.pp, a = document.activeElement;
  const tx = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : null;
  const bt = b => ({pp: b.dataset.pp, v: b.dataset.v === undefined ? null : b.dataset.v, dis: b.disabled, pr: b.getAttribute('aria-pressed'), t: tx(b)});
  const bm = o && o.querySelector('[data-pp="masquees"]'), bp = o && o.querySelector('[data-pp="plus"]');
  return {existe: !!f, vu: !!f && !f.hidden, nom: f ? f.getAttribute('aria-label') : null, titre: f ? tx(f.querySelector('.vc-pp-ftitre')) : null,
    etat: f ? tx(f.querySelector('.vc-pp-fetat')) : null, boutons: f ? Array.from(f.querySelectorAll('button')).map(bt) : [],
    lignes: f ? Array.from(f.querySelectorAll('.vc-pp-fligne')).map(l => { const b = l.querySelector('button'); return tx(l.querySelector('span')) + '|' + (b ? tx(b) + '|' + b.getAttribute('aria-pressed') : '-'); }) : [],
    gauche: !!f && f.classList.contains('gauche'), bas: !!f && f.classList.contains('bas'), masquees: bm ? {t: tx(bm), dis: bm.disabled, exp: bm.getAttribute('aria-expanded')} : null,
    plus: bp ? {t: tx(bp), dis: bp.disabled, exp: bp.getAttribute('aria-expanded'), nom: bp.getAttribute('aria-label'), titre: bp.getAttribute('title')} : null,
    feuille: s && s.feuille ? JSON.parse(JSON.stringify(s.feuille)) : null, pas: s ? s.pas : null, foyer: window.__ppT.foyer(),
    dansF: !!f && !!a && f.contains(a), surPP: !!o && a === o};
});
/* boutons de la feuille, résumés : data-pp/data-v, (grisé), [aria-pressed], texte */
const resumeM = f => f.boutons.map(b => b.pp + (b.v != null ? '/' + b.v : '') + (b.dis ? '(grisé)' : '') + (b.pr != null ? '[' + b.pr + ']' : '') + (b.t ? ' ' + b.t : '')).join(', ');
const idM = f => f.feuille && f.feuille.quoi === 'elem' ? f.feuille.id : f.feuille ? f.feuille.quoi : null;
/* bouton de l'aperçu cliqué s'il existe (sans attendre 30 s qu'il paraisse) */
async function boutonM(p, pp, v){
  const sel = '.vc .vc-pp [data-pp="' + pp + '"]' + (v != null ? '[data-v="' + v + '"]' : '');
  if (!(await p.$(sel))) throw new Error('pas de bouton ' + pp + (v != null ? '/' + v : ''));
  await p.click(sel, {timeout: 3000});
}
/* toucher au centre de la marque (k, id) de la page 1 ; si un autre candidat passe d'abord, un toucher plus tardif au même point prend le
   suivant (deux fois au plus) ; rend la marque, ou null sans elle. Un point que la feuille ouverte couvre ne se toucherait pas (le doigt
   tomberait sur la feuille) : la feuille est d'abord fermée par son « × » */
async function toucherMarque(p, k, id){
  const m = marqueDe(await marques(p), k, id); if (!m) return null;
  const q = await pointDe(p, m), cle = k + ':' + id;
  if (await p.evaluate(([x, y]) => { const f = document.querySelector('.vc .vc-pp-feuille'), e = document.elementFromPoint(x, y); return !!f && !f.hidden && !!e && f.contains(e); }, [q.x, q.y])){
    await boutonM(p, 'ffermer'); await C.pause(p, 150);
  }
  for (let n = 0; n < 3; n++){
    await toucher(p, q);
    const c = await p.evaluate(() => { const s = window.__vcEd.etat.pp, mq = s.choix >= 0 ? s.rel.marques[s.choix] : null; return mq ? mq.k + ':' + (mq.k === 'bulle' ? mq.cle : mq.id) : ''; });
    if (c === cle) break;
  }
  return m;
}
/* dialogue ouvert par « ⋯ » : titre, texte, boutons ; null sans dialogue (attendu 3 s) */
async function dialogueM(p){
  const d = await p.waitForSelector('.vc .vc-modal', {timeout: 3000}).catch(() => null); if (!d) return null;
  await C.pause(p, 120);
  return p.evaluate(() => { const m = document.querySelector('.vc .vc-modal'); return m && {titre: m.querySelector('h3').textContent, texte: m.querySelector('p') ? m.querySelector('p').textContent : '',
    boutons: Array.from(m.querySelectorAll('button')).map(b => b.textContent.trim()), foyer: document.activeElement && m.contains(document.activeElement) ? document.activeElement.textContent.trim() : 'hors du dialogue'}; });
}
/* objet trié par clés (comparaison des positions, quel que soit l'ordre des champs) */
const jsTri = v => v && typeof v === 'object' && !Array.isArray(v) ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + jsTri(v[k])).join(',') + '}' : JSON.stringify(v);
const T_TOUT = 'Replacer toutes les étiquettes de ce plan ?', T_TOUT_TXT = 'Les étiquettes imprimées sur ce plan sont reposées d\'office, celles placées à la main comprises ; les masquées, les textes et les bulles ne bougent pas. « Annuler » de l\'aperçu le défait.';
const T_REP = 'Reprendre les positions de l\'état des lieux ?', T_REP_TXT = 'Les étiquettes, les textes et les bulles du plan d\'avant-projet reprennent leur place de l\'état des lieux (les éléments au statut « Projet » gardent la leur) ; l\'échelle ne change pas. « Annuler » de l\'aperçu le défait.';
const G_REPLACEE = 'Replacée sur le plan de l\'état des lieux ; le plan d\'avant-projet garde la sienne.', G_REPLACE = 'Replacé sur le plan de l\'état des lieux ; le plan d\'avant-projet garde le sien.';
const G_MASQUEE = 'Masquée sur le plan de l\'état des lieux ; le plan d\'avant-projet garde la sienne.', G_AFFICHEE = 'Affichée sur le plan de l\'état des lieux ; le plan d\'avant-projet garde la sienne.';
const G_TOUT = 'Étiquettes replacées sur le plan de l\'état des lieux ; le plan d\'avant-projet garde les siennes.';
const GELS = [G_REPLACEE, G_REPLACE, G_MASQUEE, G_AFFICHEE];
const gels = L => L.filter(t => GELS.includes(t));
/* « ⋯ » puis l'action a, confirmée (ok) ou non ; rend le dialogue lu */
async function plusM(p, a, ok){
  await boutonM(p, 'plus'); await C.pause(p, 150);
  await boutonM(p, a);
  const d = await dialogueM(p); if (!d) return null;
  await p.click('.vc .vc-modal [data-r="' + (ok ? '1' : '0') + '"]'); await C.pause(p, 250);
  return d;
}
/* plan montré par la puce de plan, calcul fini */
async function planM(p, mode){
  await boutonM(p, 'plan', mode);
  await attendreQue(p, m => window.__vcEd.etat.pp.mode === m && !window.__vcEd.etat.pp.calcul, mode); await attendre(p);
}
async function feuille(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await noterToasts(p);
    await controle('m1 : la feuille (.vc-pp-feuille, role region, cachée) est voisine de la zone dans .vc-pp-milieu, jamais dedans ; le rectangle de la zone est celui de .vc-pp-milieu, inchangé quand la feuille s\'ouvre et se ferme (canevas aussi) ; elle défile, sans touch-action', async () => {
      await poserM(p); await ouvrirApercu(p);
      const lire = () => p.evaluate(() => {
        const o = document.querySelector('.vc .vc-pp'), z = o.querySelector('.vc-pp-zone'), m = o.querySelector('.vc-pp-milieu'), f = o.querySelector('.vc-pp-feuille'), cv = o.querySelector('.vc-pp-cv');
        const r = e => { if (!e) return null; const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map(v => Math.round(v * 10) / 10); };
        const cs = f && getComputedStyle(f);
        return {zone: r(z), milieu: r(m), cv: cv ? [cv.width, cv.height] : null, f: !!f, dansZone: !!f && !!z && z.contains(f), parent: f && f.parentNode ? f.parentNode.className : null,
          role: f ? f.getAttribute('role') : null, cache: !!f && f.hidden, touch: cs ? cs.touchAction : null, defile: cs ? cs.overflowY : null};
      });
      const a = await lire(); if (!a.f) return [false, 'pas de .vc-pp-feuille'];
      await toucherMarque(p, 'etiq', 'A');
      const b = await lire();
      await boutonM(p, 'ffermer'); await C.pause(p, 200);
      const c = await lire(), meme = (x, y) => JSON.stringify(x) === JSON.stringify(y);
      return [!a.dansZone && a.parent === 'vc-pp-milieu' && a.role === 'region' && a.cache && meme(a.zone, a.milieu) && !b.cache && meme(b.zone, a.zone) && meme(b.cv, a.cv)
        && c.cache && meme(c.zone, a.zone) && meme(c.cv, a.cv) && b.touch === 'auto' && b.defile === 'auto',
        JSON.stringify({a, b: {zone: b.zone, cv: b.cv, cache: b.cache, touch: b.touch, defile: b.defile}, c: {zone: c.zone, cv: c.cv, cache: c.cache}})];
    });
    await controle('m2 : un toucher sur une étiquette ouvre sa feuille, nommée par son titre : « Étiquette : Regard fictif A », « Placée à la main », « Replacer », « Affichée » ; du côté opposé à l\'élément (à droite pour A ; à gauche pour B, « Posée d\'office », « Replacer » grisé) ; le focus n\'y va pas ; rien d\'écrit', async () => {
      await fermerApercu(p); await poserM(p); await ouvrirApercu(p);
      const ko = [], j0 = await docJ(p), e = await etat(p);
      const cote = async (k, id) => {
        const m = await toucherMarque(p, k, id); if (!m) return null;
        const f = await etatM(p), q = await pointDe(p, m), r = await p.evaluate(() => { const f = document.querySelector('.vc .vc-pp-feuille'); if (!f) return null; const b = f.getBoundingClientRect(); return [b.left, b.right, b.top, b.bottom]; });
        return {f, droite: q.x - e.zone.l > e.zone.w / 2, dessous: !!r && q.x >= r[0] && q.x <= r[1] && q.y >= r[2] && q.y <= r[3]};
      };
      const a = await cote('etiq', 'A'); if (!a) return [false, 'pas d\'étiquette de A'];
      if (!a.f.vu || a.f.titre !== 'Étiquette : Regard fictif A' || a.f.nom !== a.f.titre || a.f.etat !== 'Placée à la main') ko.push('A : ' + JSON.stringify([a.f.vu, a.f.titre, a.f.nom, a.f.etat]));
      if (resumeM(a.f) !== 'ffermer, replacer Replacer, onoff/A[true] Affichée') ko.push('boutons de A : ' + resumeM(a.f));
      if (a.droite || a.f.gauche || a.dessous || a.f.dansF || idM(a.f) !== 'etiq:A') ko.push('A : à droite ' + a.droite + ', feuille à gauche ' + a.f.gauche + ', A dessous ' + a.dessous + ', focus dans la feuille ' + a.f.dansF + ', ' + idM(a.f));
      const b = await cote('etiq', 'B'); if (!b) return [false, ko.concat(['pas d\'étiquette de B']).join(' ; ')];
      if (b.f.titre !== 'Étiquette : Regard fictif B' || b.f.nom !== b.f.titre || b.f.etat !== 'Posée d\'office' || resumeM(b.f) !== 'ffermer, replacer(grisé) Replacer, onoff/B[true] Affichée') ko.push('B : ' + JSON.stringify([b.f.titre, b.f.etat, resumeM(b.f)]));
      if (!b.droite || !b.f.gauche || b.dessous || b.f.dansF || idM(b.f) !== 'etiq:B') ko.push('B : à droite ' + b.droite + ', feuille à gauche ' + b.f.gauche + ', B dessous ' + b.dessous + ', focus dans la feuille ' + b.f.dansF + ', ' + idM(b.f));
      if (await docJ(p) !== j0) ko.push('dossier changé');
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('m3 : « Replacer » d\'une étiquette placée à la main : « Posée d\'office » en un pas (e.lab sans main, à l\'échelle du plan), la feuille toujours sur elle ; « Annuler » de l\'aperçu le défait, « Rétablir » le refait ; un second « Replacer » : « L\'étiquette est déjà à sa place d\'office. », aucun pas', async () => {
      await fermerApercu(p); await poserM(p); await ouvrirApercu(p); await noterToasts(p);
      const ko = [], l0 = await labDe(p, 'A');
      if (!(await toucherMarque(p, 'etiq', 'A'))) return [false, 'pas d\'étiquette de A'];
      await boutonM(p, 'replacer');
      if (!(await apresLacher(p, 1))) return [false, 'pas non compté (pas ' + (await etatM(p)).pas + ')'];
      const f1 = await etatM(p), l1 = await labDe(p, 'A');
      if (f1.titre !== 'Étiquette : Regard fictif A' || f1.etat !== 'Posée d\'office' || idM(f1) !== 'etiq:A') ko.push('après « Replacer » : ' + JSON.stringify([f1.titre, f1.etat, idM(f1)]));
      if (!l1 || l1.main || l1.off || l1.E !== 200 || typeof l1.dx !== 'number' || typeof l1.dy !== 'number') ko.push('e.lab ' + JSON.stringify(l1));
      await boutonM(p, 'annuler');
      if (!(await apresLacher(p, 0))) ko.push('« Annuler » sans effet');
      const f2 = await etatM(p), l2 = await labDe(p, 'A');
      if (f2.etat !== 'Placée à la main' || idM(f2) !== 'etiq:A' || jsTri(l2) !== jsTri(l0)) ko.push('après « Annuler » : ' + JSON.stringify([f2.etat, idM(f2), l2]));
      await boutonM(p, 'refaire');
      if (!(await apresLacher(p, 1))) ko.push('« Rétablir » sans effet');
      const f3 = await etatM(p), l3 = await labDe(p, 'A');
      if (f3.etat !== 'Posée d\'office' || idM(f3) !== 'etiq:A' || jsTri(l3) !== jsTri(l1)) ko.push('après « Rétablir » : ' + JSON.stringify([f3.etat, idM(f3), l3]));
      const j0 = await docJ(p);
      await boutonM(p, 'replacer'); await C.pause(p, 400); await attendre(p);
      const t = await toastsNotes(p), f4 = await etatM(p);
      if (combien(t, 'L\'étiquette est déjà à sa place d\'office.') !== 1 || f4.pas !== 1 || await docJ(p) !== j0) ko.push('second « Replacer » : toasts ' + JSON.stringify(t) + ', pas ' + f4.pas);
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('m4 : la puce « Affichée » masque l\'étiquette, « Masquée » la rend (posée d\'office), un pas chacune ; « Masquées (n) » passe de 0 (grisé) à 1 puis à 0 ; l\'étiquette quitte la page 1 et revient ; la feuille reste sur elle (« Masquée : le PDF ne l\'imprime pas », sans « Replacer »)', async () => {
      await fermerApercu(p); await poserM(p, {sansAnom: true}); await ouvrirApercu(p);
      const ko = [], f0 = await etatM(p);
      if (!f0.masquees || f0.masquees.t !== 'Masquées (0)' || !f0.masquees.dis || f0.masquees.exp !== 'false') return [false, 'au départ : ' + JSON.stringify(f0.masquees)];
      if (!(await toucherMarque(p, 'etiq', 'A'))) return [false, 'pas d\'étiquette de A'];
      await boutonM(p, 'onoff', 'A');
      if (!(await apresLacher(p, 1))) return [false, 'masquer : pas non compté'];
      const f1 = await etatM(p), M1 = await marques(p), l1 = await labDe(p, 'A');
      if (marqueDe(M1, 'etiq', 'A')) ko.push('étiquette encore sur la page');
      if (f1.titre !== 'Étiquette : Regard fictif A' || f1.etat !== 'Masquée : le PDF ne l\'imprime pas' || resumeM(f1) !== 'ffermer, onoff/A[false] Masquée' || idM(f1) !== 'etiq:A') ko.push('masquée : ' + JSON.stringify([f1.titre, f1.etat, resumeM(f1), idM(f1)]));
      if (f1.masquees.t !== 'Masquées (1)' || f1.masquees.dis) ko.push('« Masquées » : ' + JSON.stringify(f1.masquees));
      if (jsTri(l1) !== '{"off":true}') ko.push('e.lab ' + JSON.stringify(l1));
      await boutonM(p, 'onoff', 'A');
      if (!(await apresLacher(p, 2))) return [false, ko.concat(['afficher : pas non compté']).join(' ; ')];
      const f2 = await etatM(p), M2 = await marques(p), l2 = await labDe(p, 'A');
      if (!marqueDe(M2, 'etiq', 'A')) ko.push('étiquette pas revenue');
      if (f2.etat !== 'Posée d\'office' || resumeM(f2) !== 'ffermer, replacer Replacer, onoff/A[true] Affichée' || idM(f2) !== 'etiq:A') ko.push('affichée : ' + JSON.stringify([f2.etat, resumeM(f2), idM(f2)]));
      if (f2.masquees.t !== 'Masquées (0)' || !f2.masquees.dis) ko.push('« Masquées » ensuite : ' + JSON.stringify(f2.masquees));
      if (!l2 || l2.off || l2.main || l2.E !== 200 || typeof l2.dx !== 'number') ko.push('e.lab ensuite ' + JSON.stringify(l2));
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('m5 : « Masquées (n) » ouvre la liste « Étiquettes masquées » (une ligne par étiquette, puce « Masquée »), focus sur son « × » ; sa puce affiche l\'étiquette en un pas : la ligne reste (« Affichée »), « Masquées (0) » reste actif tant que la liste est ouverte ; un second toucher la ferme ; liste vide (garde) : « Aucune étiquette masquée sur ce plan. »', async () => {
      await fermerApercu(p); await poserM(p, {masque: true, sansAnom: true}); await ouvrirApercu(p);
      const ko = [], f0 = await etatM(p);
      if (!f0.masquees || f0.masquees.t !== 'Masquées (1)' || f0.masquees.dis || f0.masquees.exp !== 'false') return [false, 'au départ : ' + JSON.stringify(f0.masquees)];
      await boutonM(p, 'masquees'); await C.pause(p, 200);
      const f1 = await etatM(p);
      if (!f1.vu || f1.titre !== 'Étiquettes masquées' || f1.nom !== f1.titre || JSON.stringify(f1.lignes) !== '["Regard fictif M|Masquée|false"]' || f1.masquees.exp !== 'true' || f1.foyer !== 'ffermer' || idM(f1) !== 'masquees')
        ko.push('liste : ' + JSON.stringify([f1.vu, f1.titre, f1.lignes, f1.masquees, f1.foyer, idM(f1)]));
      await boutonM(p, 'onoff', 'M');
      if (!(await apresLacher(p, 1))) return [false, ko.concat(['puce : pas non compté']).join(' ; ')];
      const f2 = await etatM(p);
      if (!marqueDe(await marques(p), 'etiq', 'M')) ko.push('étiquette de M pas affichée');
      if (JSON.stringify(f2.lignes) !== '["Regard fictif M|Affichée|true"]' || f2.masquees.t !== 'Masquées (0)' || f2.masquees.dis || f2.masquees.exp !== 'true' || idM(f2) !== 'masquees' || f2.foyer !== 'onoff/M')
        ko.push('après la puce : ' + JSON.stringify([f2.lignes, f2.masquees, idM(f2), f2.foyer]));
      await boutonM(p, 'masquees'); await C.pause(p, 200);
      const f3 = await etatM(p);
      if (f3.vu || f3.feuille || f3.masquees.t !== 'Masquées (0)' || !f3.masquees.dis || f3.masquees.exp !== 'false') ko.push('second toucher : ' + JSON.stringify([f3.vu, f3.feuille, f3.masquees]));
      await p.evaluate(() => { const b = document.querySelector('.vc .vc-pp [data-pp="masquees"]'); b.disabled = false; b.click(); }); await C.pause(p, 200);
      const f4 = await etatM(p);
      if (!f4.vu || f4.etat !== 'Aucune étiquette masquée sur ce plan.' || f4.lignes.length) ko.push('liste vide : ' + JSON.stringify([f4.vu, f4.etat, f4.lignes]));
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('m6 : « ⋯ » ouvre « Plus d\'actions » (focus sur son « × » ; sur l\'état des lieux, pas de « Reprendre… ») ; « Replacer toutes les étiquettes de ce plan » ferme la feuille et demande (titre, texte, « Annuler », « Replacer ») ; « Annuler » : rien, focus sur « ⋯ » ; « Replacer » : un pas, « Étiquettes replacées sur ce plan. », les étiquettes imprimées reposées d\'office, la masquée, les textes et les bulles inchangés, focus sur « ⋯ » ; une seconde fois : « Les étiquettes de ce plan sont déjà à leur place d\'office. », aucun pas ; « Annuler » de l\'aperçu le défait', async () => {
      await fermerApercu(p); await poserM(p, {masque: true}); await ouvrirApercu(p); await noterToasts(p);
      const ko = [], j0 = await docJ(p), avant = await p.evaluate(() => JSON.parse(JSON.stringify(window.__vcEd.etat.doc)));
      await boutonM(p, 'plus'); await C.pause(p, 200);
      const f1 = await etatM(p);
      if (!f1.vu || f1.titre !== 'Plus d\'actions' || f1.nom !== f1.titre || resumeM(f1) !== 'ffermer, replacerTout Replacer toutes les étiquettes de ce plan' || f1.plus.exp !== 'true' || f1.foyer !== 'ffermer'
        || f1.plus.t !== '⋯' || f1.plus.nom !== 'Plus d\'actions' || f1.plus.titre !== 'Plus d\'actions' || f1.plus.dis) ko.push('« ⋯ » : ' + JSON.stringify([f1.vu, f1.titre, resumeM(f1), f1.plus, f1.foyer]));
      await boutonM(p, 'replacerTout');
      const d1 = await dialogueM(p), f2 = await etatM(p);
      if (!d1 || d1.titre !== T_TOUT || d1.texte !== T_TOUT_TXT || JSON.stringify(d1.boutons) !== '["Annuler","Replacer"]') ko.push('dialogue : ' + JSON.stringify(d1));
      if (f2.vu || f2.feuille || f2.plus.exp !== 'false') ko.push('feuille pendant le dialogue : ' + JSON.stringify([f2.vu, f2.feuille, f2.plus]));
      if (d1){ await p.click('.vc .vc-modal [data-r="0"]'); await C.pause(p, 300); }
      const f3 = await etatM(p);
      if (await p.$('.vc .vc-modal') || await docJ(p) !== j0 || f3.pas !== 0 || f3.foyer !== 'plus') ko.push('annulé : dossier ' + (await docJ(p) === j0 ? 'inchangé' : 'changé') + ', pas ' + f3.pas + ', focus ' + f3.foyer);
      const d2 = await plusM(p, 'replacerTout', true);
      if (!d2 || !(await apresLacher(p, 1))) return [false, ko.concat(['confirmé : pas non compté']).join(' ; ')];
      const f4 = await etatM(p), t4 = await toastsNotes(p), apres = await p.evaluate(() => JSON.parse(JSON.stringify(window.__vcEd.etat.doc)));
      const el = (d, id) => d.el.filter(x => x.id === id)[0], lA = el(apres, 'A').lab, lB = el(apres, 'B').lab;
      if (combien(t4, 'Étiquettes replacées sur ce plan.') !== 1 || f4.foyer !== 'plus') ko.push('confirmé : toasts ' + JSON.stringify(t4) + ', focus ' + f4.foyer);
      if (!lA || lA.main || lA.E !== 200 || !lB || lB.E !== 200 || jsTri(el(apres, 'M').lab) !== '{"off":true}' || jsTri(el(apres, 'X1')) !== jsTri(el(avant, 'X1')) || jsTri(apres.anomManu) !== jsTri(avant.anomManu))
        ko.push('confirmé : A ' + JSON.stringify(lA) + ', B ' + JSON.stringify(lB) + ', M ' + JSON.stringify(el(apres, 'M').lab) + ', texte ' + (jsTri(el(apres, 'X1')) === jsTri(el(avant, 'X1')) ? 'inchangé' : 'changé') + ', bulles ' + (jsTri(apres.anomManu) === jsTri(avant.anomManu) ? 'inchangées' : 'changées'));
      await noterToasts(p);
      const j1 = await docJ(p), d3 = await plusM(p, 'replacerTout', true); await C.pause(p, 300); await attendre(p);
      const f5 = await etatM(p), t5 = await toastsNotes(p);
      if (!d3 || combien(t5, 'Les étiquettes de ce plan sont déjà à leur place d\'office.') !== 1 || f5.pas !== 1 || await docJ(p) !== j1) ko.push('seconde fois : toasts ' + JSON.stringify(t5) + ', pas ' + f5.pas);
      await boutonM(p, 'annuler');
      if (!(await apresLacher(p, 0)) || await docJ(p) !== j0) ko.push('« Annuler » de l\'aperçu : dossier ' + (await docJ(p) === j0 ? 'rendu' : 'pas rendu'));
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('m7 : dossier à projet. État des lieux : ni « Comme l\'état des lieux » ni « Reprendre… » ; la première action de la feuille qui écrit dit le gel, une fois par ouverture (« Replacée… la sienne », « Affichée… », « Masquée… », « Replacé… le sien ») ; l\'avant-projet garde la place gelée ; « Replacer toutes » le dit (« …garde les siennes. ») et l\'a dit pour la suite de l\'ouverture. Avant-projet : rien pour un « Projet » ; « Comme l\'état des lieux » ôte la valeur propre, puis « · comme l\'état des lieux » et grisé ; « Étiquettes replacées sur le plan d\'avant-projet. » ; « Reprendre les positions de l\'état des lieux » (dialogue, un pas, toast ; grisé ensuite)', async () => {
      await fermerApercu(p); await poserM(p, {projet: true, decal: true, masque: true, paire: true});
      const ko = [], l0 = await labDe(p, 'A'), b0 = await p.evaluate(() => JSON.parse(JSON.stringify(window.__vcEd.etat.doc.anomManu.filter(a => a.id === 'm2')[0].bulle)));
      const rouvrir = async () => { await fermerApercu(p); await ouvrirApercu(p); await noterToasts(p); };
      /* 1re ouverture : « Replacer » de A, puis de la bulle de A */
      await ouvrirApercu(p); await noterToasts(p);
      if (!(await toucherMarque(p, 'etiq', 'A'))) return [false, 'pas d\'étiquette de A'];
      const f1 = await etatM(p);
      if (f1.boutons.some(b => b.pp === 'commeEdl')) ko.push('« Comme l\'état des lieux » sur l\'état des lieux');
      await boutonM(p, 'replacer'); if (!(await apresLacher(p, 1))) return [false, ko.concat(['« Replacer » de A : pas non compté']).join(' ; ')];
      if (!(await toucherMarque(p, 'bulle', 'm2'))) ko.push('pas de bulle m2');
      else { await boutonM(p, 'replacer'); if (!(await apresLacher(p, 2))) ko.push('« Replacer » de la bulle : pas non compté'); }
      const t1 = gels(await toastsNotes(p)), P1 = await plansDe(p), av = P1 && P1.avp || {};
      if (JSON.stringify(t1) !== JSON.stringify([G_REPLACEE])) ko.push('1re ouverture : ' + JSON.stringify(t1));
      if (jsTri((av.lab || {}).A) !== jsTri(l0) || jsTri((av.bulle || {}).m2) !== jsTri(b0)) ko.push('gel : ' + JSON.stringify(P1));
      /* 2e : la puce de la liste affiche M, puis celle de A le masque */
      await rouvrir();
      await boutonM(p, 'masquees'); await C.pause(p, 200); await boutonM(p, 'onoff', 'M'); if (!(await apresLacher(p, 1))) ko.push('afficher M : pas non compté');
      if (await toucherMarque(p, 'etiq', 'A')){ await boutonM(p, 'onoff', 'A'); if (!(await apresLacher(p, 2))) ko.push('masquer A : pas non compté'); } else ko.push('pas d\'étiquette de A (2e)');
      const t2 = gels(await toastsNotes(p));
      if (JSON.stringify(t2) !== JSON.stringify([G_AFFICHEE])) ko.push('2e ouverture : ' + JSON.stringify(t2));
      /* 3e : la puce de B le masque */
      await rouvrir();
      if (await toucherMarque(p, 'etiq', 'B')){ await boutonM(p, 'onoff', 'B'); if (!(await apresLacher(p, 1))) ko.push('masquer B : pas non compté'); } else ko.push('pas d\'étiquette de B');
      const t3 = gels(await toastsNotes(p));
      if (JSON.stringify(t3) !== JSON.stringify([G_MASQUEE])) ko.push('3e ouverture : ' + JSON.stringify(t3));
      /* 4e : « Replacer toutes » (P et Q, placées à la main), puis « Replacer » du texte X2 */
      await rouvrir();
      await boutonM(p, 'plus'); await C.pause(p, 150);
      const f4 = await etatM(p);
      if (f4.boutons.some(b => b.pp === 'reprendreEdl')) ko.push('« Reprendre… » sur l\'état des lieux');
      await boutonM(p, 'plus'); await C.pause(p, 150);
      if (!(await plusM(p, 'replacerTout', true)) || !(await apresLacher(p, 1))) ko.push('« Replacer toutes » : pas non compté');
      if (await toucherMarque(p, 'tx', 'X2')){ await boutonM(p, 'replacer'); if (!(await apresLacher(p, 2))) ko.push('« Replacer » de X2 : pas non compté'); } else ko.push('pas de texte X2');
      const t4 = await toastsNotes(p);
      if (combien(t4, G_TOUT) !== 1 || gels(t4).length) ko.push('4e ouverture : ' + JSON.stringify(t4));
      /* 5e : « Replacer » du texte X1, puis l'avant-projet */
      await rouvrir();
      if (await toucherMarque(p, 'tx', 'X1')){ await boutonM(p, 'replacer'); if (!(await apresLacher(p, 1))) ko.push('« Replacer » de X1 : pas non compté'); } else ko.push('pas de texte X1');
      const t5 = gels(await toastsNotes(p));
      if (JSON.stringify(t5) !== JSON.stringify([G_REPLACE])) ko.push('5e ouverture : ' + JSON.stringify(t5));
      await planM(p, 'avp');
      const f6 = await etatM(p);
      if (f6.vu || f6.feuille) ko.push('feuille ouverte après le changement de plan');
      if (await toucherMarque(p, 'etiq', 'Z')){
        const fz = await etatM(p);
        if (fz.etat !== 'Posée d\'office' || fz.boutons.some(b => b.pp === 'commeEdl')) ko.push('« Projet » : ' + JSON.stringify([fz.etat, resumeM(fz)]));
      } else ko.push('pas d\'étiquette de Z sur l\'avant-projet');
      if (await toucherMarque(p, 'etiq', 'B')){
        const fb = await etatM(p);
        if (fb.etat !== 'Posée d\'office' || !fb.boutons.some(b => b.pp === 'commeEdl' && !b.dis)) ko.push('B gelée sur l\'avant-projet : ' + JSON.stringify([fb.etat, resumeM(fb)]));
        else {
          await boutonM(p, 'commeEdl');
          if (!(await apresLacher(p, 2))) ko.push('« Comme l\'état des lieux » : pas non compté');
          const fc = await etatM(p), Pc = await plansDe(p);
          if (fc.etat !== 'Masquée : le PDF ne l\'imprime pas · comme l\'état des lieux' || !fc.boutons.some(b => b.pp === 'commeEdl' && b.dis) || idM(fc) !== 'etiq:B' || ((Pc.avp || {}).lab || {}).B !== undefined)
            ko.push('« Comme l\'état des lieux » : ' + JSON.stringify([fc.etat, resumeM(fc), idM(fc), Pc]));
        }
      } else ko.push('pas d\'étiquette de B sur l\'avant-projet');
      await noterToasts(p);
      await boutonM(p, 'plus'); await C.pause(p, 150);
      const f7 = await etatM(p), rep = f7.boutons.filter(b => b.pp === 'reprendreEdl')[0];
      if (!rep || rep.dis || rep.t !== 'Reprendre les positions de l\'état des lieux') ko.push('« ⋯ » de l\'avant-projet : ' + resumeM(f7));
      await boutonM(p, 'plus'); await C.pause(p, 150);
      if (!(await plusM(p, 'replacerTout', true)) || !(await apresLacher(p, 3))) ko.push('« Replacer toutes » sur l\'avant-projet : pas non compté');
      const d8 = await plusM(p, 'reprendreEdl', true);
      if (!d8 || d8.titre !== T_REP || d8.texte !== T_REP_TXT || JSON.stringify(d8.boutons) !== '["Annuler","Reprendre"]') ko.push('dialogue de « Reprendre » : ' + JSON.stringify(d8));
      if (!(await apresLacher(p, 4))) ko.push('« Reprendre » : pas non compté');
      const t8 = await toastsNotes(p), P8 = await plansDe(p), f8 = await etatM(p);
      if (combien(t8, 'Étiquettes replacées sur le plan d\'avant-projet.') !== 1 || combien(t8, 'Positions de l\'état des lieux reprises sur le plan d\'avant-projet.') !== 1 || gels(t8).length) ko.push('toasts de l\'avant-projet : ' + JSON.stringify(t8));
      if (P8 !== '(absent)' && P8.avp && (P8.avp.lab || P8.avp.bulle)) ko.push('après « Reprendre » : ' + JSON.stringify(P8));
      if (f8.foyer !== 'plus') ko.push('focus après « Reprendre » : ' + f8.foyer);
      await boutonM(p, 'plus'); await C.pause(p, 150);
      const f9 = await etatM(p), rep9 = f9.boutons.filter(b => b.pp === 'reprendreEdl')[0];
      if (!rep9 || !rep9.dis) ko.push('« Reprendre… » pas grisé ensuite : ' + resumeM(f9));
      if (await toucherMarque(p, 'tx', 'X1')){
        const fx = await etatM(p);
        if (fx.etat !== 'À sa place du croquis · comme l\'état des lieux' || !fx.boutons.some(b => b.pp === 'commeEdl' && b.dis)) ko.push('X1 sur l\'avant-projet : ' + JSON.stringify([fx.etat, resumeM(fx)]));
      } else ko.push('pas de texte X1 sur l\'avant-projet');
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('m8 : bulle : « Bulle n : » et son observation (sans observation : « Bulle n »), son état ; « Replacer » grisé si elle est posée d\'office, sinon il la pose d\'office en un pas (grisé ensuite) ; ni puce ni « Comme l\'état des lieux » ; texte : « Texte : Texte fictif », « À sa place du croquis », « Replacer » grisé ; glissé au doigt, la feuille le suit : « Déplacé dans l\'aperçu » ; « Replacer » le remet à son point (e.decal ôté)', async () => {
      await fermerApercu(p); await poserM(p); await ouvrirApercu(p);
      const ko = [], M = await marques(p), b1 = marqueDe(M, 'bulle', 'm1'), b2 = marqueDe(M, 'bulle', 'm2');
      if (!b1 || !b2) return [false, 'bulles ' + !!b1 + ', ' + !!b2];
      await toucherMarque(p, 'bulle', 'm1');
      const f1 = await etatM(p);
      if (f1.titre !== 'Bulle ' + b1.num + ' : Anomalie fictive' || f1.nom !== f1.titre || f1.etat !== 'Posée d\'office' || resumeM(f1) !== 'ffermer, replacer(grisé) Replacer' || idM(f1) !== 'bulle:m1')
        ko.push('bulle m1 : ' + JSON.stringify([f1.titre, f1.etat, resumeM(f1), idM(f1)]));
      await toucherMarque(p, 'bulle', 'm2');
      const f2 = await etatM(p);
      if (f2.titre !== 'Bulle ' + b2.num || f2.etat !== 'Placée à la main' || resumeM(f2) !== 'ffermer, replacer Replacer' || idM(f2) !== 'bulle:m2') ko.push('bulle m2 : ' + JSON.stringify([f2.titre, f2.etat, resumeM(f2), idM(f2)]));
      else {
        await boutonM(p, 'replacer');
        if (!(await apresLacher(p, 1))) ko.push('« Replacer » de la bulle : pas non compté');
        const f3 = await etatM(p);
        if (f3.etat !== 'Posée d\'office' || resumeM(f3) !== 'ffermer, replacer(grisé) Replacer' || idM(f3) !== 'bulle:m2') ko.push('bulle replacée : ' + JSON.stringify([f3.etat, resumeM(f3), idM(f3)]));
      }
      const tx = await toucherMarque(p, 'tx', 'X1'); if (!tx) return [false, ko.concat(['pas de texte']).join(' ; ')];
      const f4 = await etatM(p);
      if (f4.titre !== 'Texte : Texte fictif' || f4.etat !== 'À sa place du croquis' || resumeM(f4) !== 'ffermer, replacer(grisé) Replacer' || idM(f4) !== 'tx:X1') ko.push('texte : ' + JSON.stringify([f4.titre, f4.etat, resumeM(f4), idM(f4)]));
      const pas0 = (await etatM(p)).pas, c = cibleDans(marqueDe(await marques(p), 'tx', 'X1'), [[15, 10], [-15, 10], [15, -10], [-15, -10], [25, 0], [-25, 0]]);
      if (!c) return [false, ko.concat(['pas de cible pour le texte']).join(' ; ')];
      await glisserVers(p, marqueDe(await marques(p), 'tx', 'X1'), c);
      if (!(await apresLacher(p, pas0 + 1))) return [false, ko.concat(['glissé du texte non suivi']).join(' ; ')];
      const f5 = await etatM(p);
      if (f5.etat !== 'Déplacé dans l\'aperçu' || resumeM(f5) !== 'ffermer, replacer Replacer' || idM(f5) !== 'tx:X1') ko.push('texte déplacé : ' + JSON.stringify([f5.etat, resumeM(f5), idM(f5)]));
      await boutonM(p, 'replacer');
      if (!(await apresLacher(p, pas0 + 2))) ko.push('« Replacer » du texte : pas non compté');
      const f6 = await etatM(p), dx = await labDe(p, 'X1');
      if (f6.etat !== 'À sa place du croquis' || dx !== null || idM(f6) !== 'tx:X1') ko.push('texte replacé : ' + JSON.stringify([f6.etat, dx, idM(f6)]));
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('m9 : la feuille se ferme par un toucher dans le vide, par son « × » (focus sur la surcouche), par Échap (le dialogue de « ⋯ » d\'abord, focus sur « ⋯ » ; puis la feuille ; puis l\'aperçu), au changement de plan ; « ‹ › » : la feuille d\'un élément suit l\'entrée choisie, la liste et « ⋯ » restent ouvertes, le parcours n\'ouvre jamais la feuille', async () => {
      await fermerApercu(p); await poserM(p, {projet: true, masque: true, paire: true}); await ouvrirApercu(p);
      const ko = [], e0 = await etat(p), ouverte = f => f.vu && !!f.feuille, fermee = f => !f.vu && !f.feuille;
      if (!(await toucherMarque(p, 'etiq', 'A'))) return [false, 'pas d\'étiquette de A'];
      if (!ouverte(await etatM(p))) return [false, 'feuille pas ouverte'];
      await toucher(p, vide(e0));
      if (!fermee(await etatM(p))) ko.push('toucher dans le vide : feuille ouverte');
      await toucherMarque(p, 'etiq', 'A'); await boutonM(p, 'ffermer'); await C.pause(p, 200);
      const f2 = await etatM(p);
      if (!fermee(f2) || !f2.surPP) ko.push('« × » : ' + JSON.stringify([f2.vu, f2.feuille, f2.foyer]));
      await boutonM(p, 'plus'); await C.pause(p, 150); await boutonM(p, 'replacerTout');
      if (!(await dialogueM(p))) ko.push('pas de dialogue');
      await p.keyboard.press('Escape'); await C.pause(p, 300);
      const f3 = await etatM(p), e3 = await etat(p);
      if (await p.$('.vc .vc-modal') || !e3.ouvert || f3.foyer !== 'plus' || f3.pas !== 0) ko.push('Échap sur le dialogue : ' + JSON.stringify({ouvert: e3.ouvert, foyer: f3.foyer, pas: f3.pas}));
      await toucherMarque(p, 'etiq', 'A');
      await p.keyboard.press('Escape'); await C.pause(p, 300);
      const f4 = await etatM(p), e4 = await etat(p);
      if (!fermee(f4) || !e4.ouvert) ko.push('Échap sur la feuille : ' + JSON.stringify({vu: f4.vu, ouvert: e4.ouvert}));
      await p.keyboard.press('Escape');
      if (!(await attendreQue(p, () => !document.querySelector('.vc .vc-pp') && !window.__vcEd.etat.pp, null, 3000))) ko.push('second Échap : aperçu ouvert');
      await C.pause(p, 300);
      await ouvrirApercu(p);
      for (const [quoi, ouvrir] of [['elem', () => toucherMarque(p, 'etiq', 'A')], ['plus', () => boutonM(p, 'plus')], ['masquees', () => boutonM(p, 'masquees')]]){
        await ouvrir(); await C.pause(p, 150);
        const fa = await etatM(p); if (!ouverte(fa) || fa.feuille.quoi !== quoi){ ko.push(quoi + ' : pas ouverte'); continue; }
        await planM(p, (await etat(p)).pp.mode === 'edl' ? 'avp' : 'edl');
        if (!fermee(await etatM(p))) ko.push(quoi + ' : ouverte après le changement de plan');
      }
      await planM(p, 'edl');
      await boutonM(p, 'suiv'); await C.pause(p, 200);
      const g1 = await etatM(p), c1 = await etat(p);
      if (c1.pp.choix < 0 || !fermee(g1)) ko.push('« › » sans feuille : choix ' + c1.pp.choix + ', feuille ' + JSON.stringify(g1.feuille));
      /* la feuille de A ouverte, « › » jusqu'à une entrée qui choisit un autre élément (six fois au plus) : à chaque pas, la feuille est
         celle de l'élément choisi, son titre de sa sorte */
      await toucherMarque(p, 'etiq', 'A');
      const suivis = [];
      for (let n = 0; n < 6; n++){
        await boutonM(p, 'suiv'); await C.pause(p, 200);
        const g = await etatM(p), ch = await p.evaluate(() => { const s = window.__vcEd.etat.pp, mq = s.choix >= 0 ? s.rel.marques[s.choix] : null; return mq ? mq.k + ':' + (mq.k === 'bulle' ? mq.cle : mq.id) : ''; });
        const sorte = ch.split(':')[0], titre = {etiq: /^Étiquette : /, tx: /^Texte : /, bulle: /^Bulle/}[sorte];
        suivis.push(ch);
        if (!ouverte(g) || idM(g) !== ch || !titre || !titre.test(g.titre || '')){ ko.push('« › » suivi : ' + JSON.stringify([idM(g), ch, g.titre])); break; }
        if (ch !== 'etiq:A') break;
      }
      if (!suivis.some(c => c !== 'etiq:A')) ko.push('« › » : toujours A (' + suivis.join(', ') + ')');
      for (const quoi of ['plus', 'masquees']){
        await boutonM(p, quoi); await C.pause(p, 150);
        await boutonM(p, 'prec'); await C.pause(p, 200);
        const g = await etatM(p);
        if (!ouverte(g) || g.feuille.quoi !== quoi) ko.push('« ‹ » : ' + quoi + ' ' + JSON.stringify(g.feuille));
      }
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('m10 : pendant un calcul, ni la feuille (la puce, « × »), ni « Masquées (n) », ni « ⋯ » n\'agissent ; pendant un déplacement non plus (« Replacer », la puce, « × », « Masquées (n) », « ⋯ ») ; la réponse du dialogue de « ⋯ » n\'agit pas pendant un calcul, ni l\'aperçu fermé', async () => {
      await fermerApercu(p); await poserM(p, {masque: true, paire: true}); await ouvrirApercu(p);
      const ko = [], clics = sels => p.evaluate(sels => { const o = document.querySelector('.vc .vc-pp'), s = window.__vcEd.etat.pp, r = {calcul: s.calcul, geste: null};
        sels.forEach(q => { const b = o.querySelector(q); if (b) b.click(); else r.manque = (r.manque || []).concat(q); });
        r.feuille = s.feuille ? JSON.stringify(s.feuille) : null; return r; }, sels);
      if (!(await toucherMarque(p, 'etiq', 'A'))) return [false, 'pas d\'étiquette de A'];
      /* même tâche : « Replacer » (le calcul commence), puis la puce, « × », « Masquées (1) », « ⋯ » */
      const r1 = await p.evaluate(() => { const o = document.querySelector('.vc .vc-pp'), s = window.__vcEd.etat.pp, q = sel => o.querySelector(sel); if (!q('.vc-pp-feuille [data-pp="replacer"]')) return null;
        q('.vc-pp-feuille [data-pp="replacer"]').click(); const calc = s.calcul;
        ['.vc-pp-feuille [data-pp="onoff"]', '.vc-pp-feuille [data-pp="ffermer"]', '[data-pp="masquees"]', '[data-pp="plus"]'].forEach(sel => { const b = q(sel); if (b) b.click(); });
        return {calc, feuille: JSON.stringify(s.feuille)}; });
      if (!r1) return [false, 'pas de « Replacer »'];
      const ok1 = await apresLacher(p, 1), f1 = await etatM(p), l1 = await labDe(p, 'A');
      if (!r1.calc || r1.feuille !== '{"quoi":"elem","id":"etiq:A"}' || !ok1 || idM(f1) !== 'etiq:A' || !l1 || l1.off || l1.main || f1.pas !== 1) ko.push('pendant le calcul : ' + JSON.stringify({r1, pas: f1.pas, feuille: idM(f1), lab: l1}));
      /* la feuille de P (placée à la main : « Replacer » et la puce actifs), pendant le glissé de l'étiquette de A : « Replacer », la puce,
         « × », « Masquées (1) », « ⋯ » ; au lâcher, la feuille suit A (l'élément déplacé), P n'a pas bougé */
      if (!(await toucherMarque(p, 'etiq', 'P'))) return [false, ko.concat(['pas d\'étiquette de P']).join(' ; ')];
      const lP = await labDe(p, 'P'), mA = marqueDe(await marques(p), 'etiq', 'A'); if (!mA) return [false, ko.concat(['pas d\'étiquette de A (glissé)']).join(' ; ')];
      const a = await pointDe(p, mA); let r2 = null;
      await glisserEtapes(p, a, {x: a.x - 60, y: a.y + 40}, {entre: async k => { if (k === 6) r2 = await clics(['.vc-pp-feuille [data-pp="replacer"]', '.vc-pp-feuille [data-pp="onoff"]', '.vc-pp-feuille [data-pp="ffermer"]', '[data-pp="masquees"]', '[data-pp="plus"]']); }});
      const ok2 = await apresLacher(p, 2), f2 = await etatM(p), l2 = await labDe(p, 'P');
      if (!r2 || r2.manque || r2.feuille !== '{"quoi":"elem","id":"etiq:P"}' || !ok2 || f2.pas !== 2 || idM(f2) !== 'etiq:A' || f2.masquees.exp !== 'false' || f2.plus.exp !== 'false'
        || jsTri(l2) !== jsTri(lP) || !marqueDe(await marques(p), 'etiq', 'P')) ko.push('pendant le glissé : ' + JSON.stringify({r2, pas: f2.pas, feuille: f2.feuille, labP: l2}));
      /* dialogue de « Replacer toutes » : « Annuler » de l'aperçu (un calcul), puis « Replacer » du dialogue, dans la même tâche */
      await boutonM(p, 'plus'); await C.pause(p, 150); await boutonM(p, 'replacerTout');
      if (!(await dialogueM(p))) ko.push('pas de dialogue (1)');
      else {
        await p.evaluate(() => { document.querySelector('.vc .vc-pp [data-pp="annuler"]').click(); document.querySelector('.vc .vc-modal [data-r="1"]').click(); });
        const ok3 = await apresLacher(p, 1); await C.pause(p, 300); await attendre(p);
        const f3 = await etatM(p), lB = await labDe(p, 'B');
        if (!ok3 || f3.pas !== 1 || lB !== null) ko.push('réponse pendant un calcul : ' + JSON.stringify({pas: f3.pas, labB: lB}));
      }
      /* dialogue de « Replacer toutes » : l'aperçu fermé, puis « Replacer » du dialogue */
      await boutonM(p, 'plus'); await C.pause(p, 150); await boutonM(p, 'replacerTout');
      if (!(await dialogueM(p))) ko.push('pas de dialogue (2)');
      else {
        const j0 = await docJ(p);
        await p.evaluate(() => { document.querySelector('.vc .vc-pp [data-pp="fermer"]').click(); document.querySelector('.vc .vc-modal [data-r="1"]').click(); });
        await C.pause(p, 500);
        const r4 = await p.evaluate(() => ({pp: !!window.__vcEd.etat.pp, modal: !!document.querySelector('.vc .vc-modal')}));
        if (r4.pp || r4.modal || await docJ(p) !== j0) ko.push('réponse l\'aperçu fermé : ' + JSON.stringify(r4) + ', dossier ' + (await docJ(p) === j0 ? 'inchangé' : 'changé'));
      }
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('m11 : Tab : barre du haut, puis la feuille (« × », ses boutons), puis la barre du bas, et Maj+Tab à l\'envers ; Entrée sur la puce : le focus y reste après le calcul (deux fois) ; sur « Replacer » d\'une bulle, qui devient grisé : il va au « × » ; Échap dans la liste ou dans « ⋯ » : la feuille se ferme, le focus revient à « Masquées (n) » ou à « ⋯ »', async () => {
      await fermerApercu(p); await poserM(p, {masque: true}); await ouvrirApercu(p);
      const ko = [], foyer = () => p.evaluate(() => window.__ppT.foyer());
      if (!(await toucherMarque(p, 'etiq', 'A'))) return [false, 'pas d\'étiquette de A'];
      await p.evaluate(() => document.querySelector('.vc .vc-pp [data-pp="pdf"]').focus());
      const vus = [];
      for (let k = 0; k < 4; k++){ await p.keyboard.press('Tab'); vus.push(await foyer()); }
      for (let k = 0; k < 4; k++){ await p.keyboard.press('Shift+Tab'); vus.push(await foyer()); }
      if (vus.join(' ') !== 'ffermer replacer onoff/A zoom/1 onoff/A replacer ffermer pdf') ko.push('Tab : ' + vus.join(' '));
      await p.evaluate(() => document.querySelector('.vc .vc-pp-feuille [data-pp="onoff"]').focus());
      await p.keyboard.press('Enter'); const ok1 = await apresLacher(p, 1), v1 = await foyer();
      await p.keyboard.press('Enter'); const ok2 = await apresLacher(p, 2), v2 = await foyer();
      if (!ok1 || !ok2 || v1 !== 'onoff/A' || v2 !== 'onoff/A') ko.push('Entrée sur la puce : ' + [ok1, ok2, v1, v2].join(', '));
      if (await toucherMarque(p, 'bulle', 'm2')){
        await p.evaluate(() => { const b = document.querySelector('.vc .vc-pp-feuille [data-pp="replacer"]'); if (b) b.focus(); });
        await p.keyboard.press('Enter'); const ok3 = await apresLacher(p, 3), v3 = await foyer();
        if (!ok3 || v3 !== 'ffermer') ko.push('« Replacer » grisé : ' + [ok3, v3].join(', '));
      } else ko.push('pas de bulle m2');
      for (const quoi of ['masquees', 'plus']){
        await p.evaluate(q => document.querySelector('.vc .vc-pp [data-pp="' + q + '"]').focus(), quoi);
        await p.keyboard.press('Enter'); await C.pause(p, 200);
        const a = await etatM(p);
        await p.keyboard.press('Escape'); await C.pause(p, 200);
        const b = await etatM(p), e = await etat(p);
        if (!a.vu || a.foyer !== 'ffermer' || b.vu || b.feuille || b.foyer !== quoi || !e.ouvert) ko.push(quoi + ' : ouvert ' + a.vu + ' (focus ' + a.foyer + '), Échap : ' + JSON.stringify({vu: b.vu, focus: b.foyer, apercu: e.ouvert}));
      }
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    erreurs(A, 'm12 : feuille');
  } finally { await A.fermer(); }
}
/* ---------- n : place de la feuille (m173 ; A7, A8 ; M5 de la relecture de m172) ---------- */
/* dessins de n, à 1/200, plan non tourné : N1 et N2, deux regards sans étiquette aux coins, fixent l'étendue du dessin, donc la place du plan
   sur la page (x : 109,5 mm + 5 mm par mètre ; y : 103 mm - 5 mm par mètre). o.t : T, étiquette placée à la main en haut, près du milieu
   (M5) ; o.paires : P et Q au centre de la page, R et U plus bas à droite, deux paires d'étiquettes qui se recouvrent (les deux entrées
   de « ‹ › ») ; o.l : L, étiquette placée à la main loin à gauche de son regard, dont la place d'office tombe en haut, près du milieu ;
   o.x : X, étiquette un peu au-dessus du centre de la page, à gauche ; o.e : E, étiquette au centre, son regard à o.e mètres (o.et : son
   texte) ; o.m : M, étiquette masquée ; o.el : ces éléments à la place des précédents (n12) */
const elN = o => [Rg('N1', -20, -12), Rg('N2', 20, 12)].concat(
  o.t ? [Rg('T', 7, 5.5, 'Regard fictif T', {dx: 0, dy: 1.5})] : [],
  o.paires ? [Rg('P', 7.6, -1.5, 'Regard fictif P', {dx: 0, dy: 1.5}), Rg('Q', 8, -1.5, 'Regard fictif Q', {dx: 0, dy: 1.5}),
    Rg('R', 18, -9, 'Regard fictif R', {dx: 0, dy: 1.5}), Rg('U', 18.4, -9, 'Regard fictif U', {dx: 0, dy: 1.5})] : [],
  o.l ? [Rg('L', 12, 8, 'Regard fictif L', {dx: -16, dy: 0})] : [],
  o.x ? [Rg('X', 4.16, -0.3, 'Regard fictif X', {dx: 0, dy: 1.5})] : [],
  o.e != null ? [Rg('E', 7.8, o.e, o.et || 'Regard fictif E', {dx: 0, dy: 1.5})] : [],
  o.m ? [Rg('M', -10, 5, 'Regard fictif M')] : []);
async function poserN(p, o){
  await C.injecter(p, {el: o.el || elN(o), anomManu: [], echelle: 200, mode: 'edl'});
  await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rot = 0; S.vue.rot = 0; delete S.doc.plans; ed.synchroniser(); ed.redessiner(); });
  await C.pause(p, 300);
}
/* mesure de n, dans le repère de la zone (px CSS) : taille de la zone (w, h), vue (z, k, ox, oy), parcours (iListe), feuille (id : celui
   de l'élément, sinon 'masquees' ou 'plus' ; classes gauche et bas ; rectangle F ; vu), l'élément de la feuille (côté de m172, g0 ; boîte B :
   celle de l'entrée parcourue qui contient sa marque, sinon celle de sa marque), son recouvrement par la feuille (aire, px²) et, pour
   chacun des quatre coins, dans l'ordre de placeFeuille (en haut du côté g0, en haut de l'autre côté, en bas du côté g0, en bas de l'autre),
   son rectangle r et l'aire a qu'il couvrirait */
const mesureN = p => p.evaluate(() => {
  const s = window.__vcEd.etat.pp, o = document.querySelector('.vc .vc-pp'), zr = o.querySelector('.vc-pp-zone').getBoundingClientRect(), fe = o.querySelector('.vc-pp-feuille');
  const w = zr.width, h = zr.height, r = fe.getBoundingClientRect(), f = s.feuille, M = s.rel.marques, Fm = s.chev.formes;
  const F = {x0: r.left - zr.left, y0: r.top - zr.top, x1: r.right - zr.left, y1: r.bottom - zr.top};
  let i = -1; if (f && f.quoi === 'elem') M.forEach((m, j) => { if (i < 0 && m.page === 1 && m.k + ':' + (m.k === 'bulle' ? m.cle : m.id) === f.id) i = j; });
  const bornes = ids => { let b = null; ids.forEach(j => (Fm[j] || []).forEach(g => { const q = window.__ppT.boiteMorceau(g);
    b = b ? [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])] : q.slice(); })); return b; };
  const paire = i < 0 || s.iListe < 0 ? null : s.chev.paires.filter(q => q.a === i || q.b === i)[0], bm = i < 0 ? null : bornes(paire ? [paire.a, paire.b] : [i]);
  const B = bm ? {x0: s.ox + bm[0] * s.k, y0: s.oy + bm[1] * s.k, x1: s.ox + bm[2] * s.k, y1: s.oy + bm[3] * s.k} : null;
  const aire = (a, b) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
  const g0 = i >= 0 && M[i].cx != null ? s.ox + M[i].cx * s.k > w / 2 : null;
  const coin = (g, bas) => { const x0 = g ? 8 : w - 8 - r.width, y0 = bas ? h - 8 - r.height : 8; return {x0, y0, x1: x0 + r.width, y1: y0 + r.height}; };
  const Cn = B && g0 != null ? [[g0, false], [!g0, false], [g0, true], [!g0, true]].map(([g, b]) => ({g, b, r: coin(g, b), a: aire(coin(g, b), B)})) : null;
  return {w, h, z: s.z, k: s.k, ox: s.ox, oy: s.oy, iListe: s.iListe, id: f ? (f.quoi === 'elem' ? f.id : f.quoi) : null,
    gauche: fe.classList.contains('gauche'), bas: fe.classList.contains('bas'), vu: !fe.hidden, F, g0, B, recouvre: B && !fe.hidden ? aire(F, B) : null, C: Cn};
});
/* n3 : la vue que « ‹ › » pose avant le glissement de m173 (× 2, centrée sur la boîte de l'entrée parcourue, aux bornes d'A8 près), la
   boîte de l'entrée vue ainsi (px), le côté de m172, les glissements que la vue permet (lim) et ce que VCroquis.placeFeuille rend pour eux ;
   les aires que les quatre coins couvriraient dans cette vue */
const attenduN = p => p.evaluate(() => {
  const s = window.__vcEd.etat.pp, o = document.querySelector('.vc .vc-pp'), zr = o.querySelector('.vc-pp-zone').getBoundingClientRect(), fr = o.querySelector('.vc-pp-feuille').getBoundingClientRect();
  const w = zr.width, h = zr.height, M = s.rel.marques, Fm = s.chev.formes, i = s.choix, k = s.k;
  if (i < 0 || s.iListe < 0) return null;
  const q = s.chev.paires.filter(x => x.a === i || x.b === i)[0];
  let b = null; (q ? [q.a, q.b] : [i]).forEach(j => (Fm[j] || []).forEach(g => { const r = window.__ppT.boiteMorceau(g);
    b = b ? [Math.min(b[0], r[0]), Math.min(b[1], r[1]), Math.max(b[2], r[2]), Math.max(b[3], r[3])] : r.slice(); }));
  const cl = (v, a, z) => Math.max(a, Math.min(z, v)), cx = cl((b[0] + b[2]) / 2, 0, 297), cy = cl((b[1] + b[3]) / 2, 0, 210), ox0 = w / 2 - cx * k, oy0 = h / 2 - cy * k;
  const B = {x0: ox0 + b[0] * k, y0: oy0 + b[1] * k, x1: ox0 + b[2] * k, y1: oy0 + b[3] * k}, g0 = ox0 + M[i].cx * k > w / 2, fw = fr.width, fh = fr.height;
  const lim = {dx0: w / 2 - ox0 - 297 * k, dx1: w / 2 - ox0, dy0: h / 2 - oy0 - 210 * k, dy1: h / 2 - oy0};
  const aires = [[g0, false], [!g0, false], [g0, true], [!g0, true]].map(([g, bas]) => { const x0 = g ? 8 : w - 8 - fw, y0 = bas ? h - 8 - fh : 8;
    return Math.max(0, Math.min(x0 + fw, B.x1) - Math.max(x0, B.x0)) * Math.max(0, Math.min(y0 + fh, B.y1) - Math.max(y0, B.y0)); });
  if (typeof window.VCroquis.placeFeuille !== 'function') return {erreur: 'VCroquis.placeFeuille absente', aires};
  return {ox0, oy0, r: window.VCroquis.placeFeuille(B, w, h, fw, fh, g0, lim), aires};
});
const fN = v => typeof v === 'number' ? v.toFixed(1) : String(v);
const boiteN = b => b ? '[' + [b.x0, b.y0, b.x1, b.y1].map(fN).join(',') + ']' : 'aucune';
const resumeN = m => m.id + ', z ' + fN(m.z) + ', feuille ' + (m.vu ? (m.bas ? 'en bas' : 'en haut') + (m.gauche ? ' à gauche ' : ' à droite ') + boiteN(m.F) : 'cachée')
  + ', élément ' + boiteN(m.B) + ', recouvrement ' + fN(m.recouvre);
const vueN = m => [m.z, m.ox, m.oy].map(fN).join(',');
const airesN = m => m.C ? m.C.map(c => fN(c.a)).join('/') : 'aucune';
/* pas de l'aperçu (S.pp.pas : actions écrites depuis l'ouverture, moins celles annulées) */
const nbPasN = p => p.evaluate(() => window.__vcEd.etat.pp.pas);
/* toucher de n au centre de la marque (k, id), repris comme toucherMarque jusqu'à ce que la marque soit choisie, mais sans fermer d'abord
   la feuille : celle que le toucher ouvre peut couvrir le point, et le clic que le navigateur envoie après le toucher tombe alors sur elle
   (m173, C1 de sa relecture : la garde de la feuille l'écarte ; n11). souris : un clic de souris à la place du toucher (son clic va à la
   zone, sous le bouton pressé, jamais à la feuille ouverte entre-temps) */
async function toucherDe(p, k, id, souris){
  const m = marqueDe(await marques(p), k, id); if (!m) return null;
  const q = await pointDe(p, m), cle = k + ':' + id;
  for (let n = 0; n < 3; n++){
    if (souris){ await p.mouse.click(q.x, q.y); await C.pause(p, 450); } else await toucher(p, q);
    const c = await p.evaluate(() => { const s = window.__vcEd.etat.pp, mq = s.choix >= 0 ? s.rel.marques[s.choix] : null; return mq ? mq.k + ':' + (mq.k === 'bulle' ? mq.cle : mq.id) : ''; });
    if (c === cle) break;
  }
  return m;
}
/* l'élément visible : la feuille montrée ne le recouvre pas, et il est dans la zone */
const libreN = m => !!m.B && m.vu && m.recouvre === 0 && m.B.x0 >= -1e-6 && m.B.y0 >= -1e-6 && m.B.x1 <= m.w + 1e-6 && m.B.y1 <= m.h + 1e-6;
/* m173 : les messages de la garde de la feuille (un appui refusé sur la feuille qui vient de s'ouvrir ou de bouger sous le doigt ou sous
   le pointeur), et ceux d'une liste de messages */
const MSG_DOIGT_N = 'La feuille vient de se placer sous le doigt : touchez-la de nouveau pour vous en servir.';
const MSG_POINTEUR_N = 'La feuille vient de se placer sous le pointeur : cliquez de nouveau pour vous en servir.';
const gardeN = L => L.filter(t => t === MSG_DOIGT_N || t === MSG_POINTEUR_N);
async function coinsFeuille(){
  const A = await croquisNeuf(), p = A.p;
  const taille = async (w, h) => { await p.setViewportSize({width: w, height: h}); await C.pause(p, 450); };
  /* dessin posé, aperçu ouvert dans une fenêtre w × h ; 600 × 500 par défaut : zone de 600 × 284 px, page à 1,24 px/mm à × 1, feuille
     d'étiquette de 340 × 146 px ; les coins de gauche et de droite se recouvrent de 252 à 348 px, ceux du haut et du bas de 130 à 154 px */
  const ouvrirN = async (o, w, h) => { await fermerApercu(p); await taille(w || 600, h || 500); await poserN(p, o); await ouvrirApercu(p); };
  const zoomN = async z => { await boutonM(p, 'zoom', z); await attendreQue(p, z => window.__vcEd.etat.pp.z === z, z); await attendre(p); await C.pause(p, 450); };
  const pasN = async b => { await boutonM(p, b); await attendre(p); await C.pause(p, 150); };
  try {
    await controle('n1 : M5 de la relecture de m172 (fenêtre de 600 × 500) : après un toucher sur l\'étiquette T, en haut près du milieu, puis à chaque « › » ou « ‹ » (deux entrées, en boucle), la feuille ne recouvre jamais son élément (l\'entrée parcourue entière), qui reste dans la zone', async () => {
      await ouvrirN({t: true, paires: true});
      if (!(await toucherMarque(p, 'etiq', 'T'))) return [false, 'pas d\'étiquette de T'];
      const ko = [], vus = [];
      const lire = async quoi => { const m = await mesureN(p); if (!libreN(m)) ko.push(quoi + ' : ' + resumeN(m)); else vus.push(quoi + ' ' + m.id); };
      await lire('toucher');
      for (const [b, quoi] of [['suiv', '›'], ['suiv', '› ›'], ['suiv', '› › ›'], ['prec', '‹']]){ await pasN(b); await lire(quoi); }
      return [!ko.length, ko.length ? ko.join(' ; ') : vus.join(', ')];
    });
    await controle('n2 : toucher sur T (en haut, près du milieu ; les deux coins du haut le recouvrent) : la feuille en bas (classe bas), du côté de la règle de m172, hors de T, sans glissement (z, ox et oy inchangés), et le toucher n\'écrit rien ; de même à × 2', async () => {
      await ouvrirN({t: true});
      const ko = [];
      for (const z of [1, 2]){
        if (z === 2) await zoomN(2);
        const e0 = await etat(p);
        if (!(await toucherMarque(p, 'etiq', 'T'))) return [false, ko.concat(['pas d\'étiquette de T à × ' + z]).join(' ; ')];
        const m = await mesureN(p);
        if (!m.C || !(m.C[0].a > 0) || !(m.C[1].a > 0) || m.C[2].a !== 0) ko.push('× ' + z + ' : cas mal construit, aires ' + airesN(m));
        else if (m.id !== 'etiq:T' || !m.bas || m.gauche !== m.g0 || !libreN(m) || m.z !== e0.pp.z || m.ox !== e0.pp.ox || m.oy !== e0.pp.oy)
          ko.push('× ' + z + ' : ' + resumeN(m) + ', côté de m172 ' + (m.g0 ? 'gauche' : 'droite') + ', vue ' + vueN(m) + ' (avant ' + vueN(e0.pp) + ')');
        /* le clic qui suit le toucher tombe hors de la feuille : il ne presse aucun de ses boutons (avant m173, « Replacer », sous T) */
        const n = await nbPasN(p); if (n !== 0) ko.push('× ' + z + ' : ' + n + ' pas écrit par le toucher');
      }
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('n3 : « › » puis « ‹ » (× 2, l\'entrée centrée dans la zone, sous les quatre coins) : la vue glisse de ce que rend VCroquis.placeFeuille pour la vue centrée sur l\'entrée, la feuille au coin rendu ; l\'entrée visible ; le centre de la zone reste sur la page', async () => {
      await ouvrirN({t: true, paires: true});
      if (!(await toucherMarque(p, 'etiq', 'T'))) return [false, 'pas d\'étiquette de T'];
      const ko = [], vus = [];
      for (const [b, quoi] of [['suiv', '›'], ['prec', '‹']]){
        await pasN(b);
        const m = await mesureN(p), x = await attenduN(p);
        if (!x){ ko.push(quoi + ' : pas d\'entrée parcourue'); continue; }
        if (!x.aires.every(a => a > 0)){ ko.push(quoi + ' : cas mal construit, aires ' + x.aires.map(fN).join('/')); continue; }
        if (x.erreur){ ko.push(quoi + ' : ' + x.erreur + ' ; ' + resumeN(m)); continue; }
        const c = {x: (m.w / 2 - m.ox) / m.k, y: (m.h / 2 - m.oy) / m.k}, r = x.r;
        if (!r || !(r.dx || r.dy) || Math.abs(m.ox - (x.ox0 + r.dx)) > 1e-6 || Math.abs(m.oy - (x.oy0 + r.dy)) > 1e-6 || m.gauche !== r.gauche || m.bas !== r.bas
          || !libreN(m) || m.z !== 2 || c.x < -1e-6 || c.x > 297 + 1e-6 || c.y < -1e-6 || c.y > 210 + 1e-6)
          ko.push(quoi + ' : ' + resumeN(m) + ' ; rendu ' + JSON.stringify(r) + ' depuis la vue ' + fN(x.ox0) + ',' + fN(x.oy0) + ' ; vue ' + vueN(m));
        else vus.push(quoi + ' : glissement ' + fN(r.dx) + ', ' + fN(r.dy) + (r.bas ? ', en bas' : ', en haut') + (r.gauche ? ' à gauche' : ' à droite'));
      }
      return [!ko.length, ko.length ? ko.join(' ; ') : vus.join(' ; ')];
    });
    await controle('n4 : à × 1, l\'étiquette E au centre, plus haute que basse sur la limite des coins du bas (aucun coin libre) : un toucher en son centre ouvre la feuille au coin qui la recouvre le moins (en bas), sans glissement, et n\'écrit rien ; de même à la fin des calculs de « Masquée » puis de « Annuler » (E reprend sa place ; la vue à × 1 ne glisse pas)', async () => {
      /* E posée d'abord à 0,2 m, puis placée d'après la mesure : le quart de sa hauteur sous le haut des coins du bas (h - 8 - fh). La
         mesure ouvre sa feuille d'un clic de souris, dont le clic va à la zone : elle ne dépend pas de la garde de la feuille (C1 de
         la relecture de m173) */
      await ouvrirN({e: 0.2});
      if (!(await toucherDe(p, 'etiq', 'E', true))) return [false, 'pas d\'étiquette de E'];
      const m0 = await mesureN(p); if (!m0.B) return [false, 'pas de boîte pour E : ' + resumeN(m0)];
      const lim = m0.h - 8 - (m0.F.y1 - m0.F.y0), ey = 0.2 - (lim + (m0.B.y1 - m0.B.y0) / 4 - m0.B.y1) / m0.k / 5;
      await ouvrirN({e: ey});
      const e0 = await etat(p), ko = [];
      /* toucher au centre de E, à 0,8 px au-dessus de la feuille qui s'ouvre en bas (n11 éprouve le clic qui tombe sur la feuille) */
      if (!(await toucherDe(p, 'etiq', 'E'))) return [false, 'pas d\'étiquette de E (' + fN(ey) + ' m)'];
      const verifier = (m, quoi) => {
        if (!m.C || !m.C.every(c => c.a > 0) || !(m.C[2].a < m.C[0].a - 1e-6)){ ko.push(quoi + ' : cas mal construit, aires ' + airesN(m)); return; }
        let j = 0; m.C.forEach((c, n) => { if (c.a < m.C[j].a - 1e-6) j = n; });
        const c = m.C[j], ici = Math.abs(m.F.x0 - c.r.x0) < 0.5 && Math.abs(m.F.y0 - c.r.y0) < 0.5;
        if (m.id !== 'etiq:E' || m.bas !== c.b || m.gauche !== c.g || !ici || m.z !== 1 || m.ox !== e0.pp.ox || m.oy !== e0.pp.oy)
          ko.push(quoi + ' : ' + resumeN(m) + ' ; attendu ' + (c.b ? 'en bas' : 'en haut') + (c.g ? ' à gauche' : ' à droite') + ' (aires ' + airesN(m) + ') ; vue ' + vueN(m) + ' (avant ' + vueN(e0.pp) + ')');
      };
      verifier(await mesureN(p), 'toucher');
      const n0 = await nbPasN(p); if (n0 !== 0) ko.push(n0 + ' pas écrit par le toucher');
      /* « Masquée » : la feuille reste ouverte, sans marque à placer ; « Annuler » rend E à sa place (« Affichée » la replacerait d'office) */
      for (const [b, v, n] of [['onoff', 'E', 1], ['annuler', undefined, 0]]){
        await boutonM(p, b, v);
        if (!(await apresLacher(p, n))) return [false, ko.concat(['pas ' + n + ' non atteint après « ' + b + ' »']).join(' ; ')];
        await C.pause(p, 150);
      }
      verifier(await mesureN(p), '« Masquée » puis « Annuler »');
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('n5 : rien pendant un geste ni après une puce de zoom : la feuille de X, ouverte à × 4 en haut à droite, X à sa gauche, y reste quand X passe dessous (glissé au doigt, pince, molette, « × 2 ») et la vue est celle du seul geste ; double toucher dans le vide : la feuille fermée au premier toucher (m172), la page à × 1 ; passe aussi avant m173', async () => {
      await ouvrirN({x: true});
      const ko = [];
      /* départ : × 4 depuis « Page », X touché : la feuille en haut à droite, X libre */
      const depart = async () => {
        await zoomN(1); await zoomN(4);
        if (!(await toucherMarque(p, 'etiq', 'X'))) return null;
        const m = await mesureN(p); if (m.id === 'etiq:X' && !m.bas && !m.gauche && m.recouvre === 0) return m;
        ko.push('départ : ' + resumeN(m)); return null;
      };
      /* point de la page (mm) sous le point (x, y) de la zone ; sous les doigts ou la souris, il est gardé à 0,15 mm près (les coordonnées
         des évènements peuvent être arrondies au pixel) */
      const sous = (m, x, y) => ({x: (x - m.ox) / m.k, y: (y - m.oy) / m.k});
      const fixe = (m0, m1, x, y) => { const a = sous(m0, x, y), b = sous(m1, x, y); return Math.hypot(a.x - b.x, a.y - b.y); };
      const gestes = [
        ['glissé au doigt de 60 px vers la droite', async (m, e) => glisserDoigt(p, dansZone(e, 430, 230), dansZone(e, 490, 230)),
          (m0, m1) => Math.abs(m1.ox - m0.ox - 60) < 1.5 && Math.abs(m1.oy - m0.oy) < 1.5 && m1.z === 4],
        ['pince (× 4 vers × 2 autour de 360, 170)', async (m, e) => pincer(p, dansZone(e, 360, 170), 120, 60), (m0, m1) => fixe(m0, m1, 360, 170) < 0.15 && m1.z < 3],
        ['molette (vers × 2 en 360, 170)', async (m, e) => { const c = dansZone(e, 360, 170); await p.mouse.move(c.x, c.y); await p.mouse.wheel(0, 385); await C.pause(p, 300); },
          (m0, m1) => fixe(m0, m1, 360, 170) < 0.15 && m1.z < 3],
        ['« × 2 »', async () => { await boutonM(p, 'zoom', 2); await attendreQue(p, () => window.__vcEd.etat.pp.z === 2); },
          (m0, m1) => fixe(m0, m1, m0.w / 2, m0.h / 2) < 1e-6 && m1.z === 2]];
      for (const [quoi, faire, vue] of gestes){
        const m0 = await depart(); if (!m0){ ko.push(quoi + ' : départ manqué'); continue; }
        await faire(m0, await etat(p)); await attendre(p); await C.pause(p, 200);
        const m1 = await mesureN(p);
        if (m1.id !== 'etiq:X' || m1.bas || m1.gauche || !(m1.recouvre > 0) || !vue(m0, m1)) ko.push(quoi + ' : ' + resumeN(m1) + ', vue ' + vueN(m1) + ' (avant ' + vueN(m0) + ')');
      }
      const m0 = await depart();
      if (!m0) ko.push('double toucher : départ manqué');
      else {
        const e = await etat(p), q = dansZone(e, 430, 230);
        await toucher(p, q, 80); await toucher(p, q); await attendre(p);
        const m1 = await mesureN(p), e1 = await etat(p);
        if (m1.id !== null || m1.vu || m1.z !== 1 || !centree(e1)) ko.push('double toucher dans le vide : ' + resumeN(m1) + ', vue ' + vueN(m1));
      }
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('n6 : « Replacer » de l\'étiquette L, placée à la main loin à gauche de son regard : sa place d\'office tombe sous la feuille ouverte (en haut à droite) ; à la fin du calcul, la feuille change de coin (ou la vue glisse) et L reste visible', async () => {
      await ouvrirN({l: true});
      if (!(await toucherMarque(p, 'etiq', 'L'))) return [false, 'pas d\'étiquette de L'];
      const m0 = await mesureN(p); if (!libreN(m0)) return [false, 'départ : ' + resumeN(m0)];
      await boutonM(p, 'replacer');
      if (!(await apresLacher(p, 1))) return [false, 'pas non compté'];
      await C.pause(p, 150);
      const m1 = await mesureN(p);
      const sous = m1.B ? Math.max(0, Math.min(m0.F.x1, m1.B.x1) - Math.max(m0.F.x0, m1.B.x0)) * Math.max(0, Math.min(m0.F.y1, m1.B.y1) - Math.max(m0.F.y0, m1.B.y0)) : 0;
      const bouge = m1.gauche !== m0.gauche || m1.bas !== m0.bas || m1.ox !== m0.ox || m1.oy !== m0.oy;
      return [m1.id === 'etiq:L' && sous > 0 && bouge && libreN(m1), 'avant : ' + resumeN(m0) + ' ; après : ' + resumeN(m1) + ', vue ' + vueN(m1) + ' ; place d\'office sous la feuille d\'avant : ' + fN(sous) + ' px²'];
    });
    await controle('n7 : la liste de « Masquées (n) » et les actions de « ⋯ » restent en haut à droite (ni gauche ni bas), ouvertes après une feuille d\'élément ; passe aussi avant m173', async () => {
      await ouvrirN({t: true, m: true});
      if (!(await toucherMarque(p, 'etiq', 'T'))) return [false, 'pas d\'étiquette de T'];
      const m0 = await mesureN(p), ko = [], vus = ['T ' + (m0.bas ? 'en bas' : 'en haut') + (m0.gauche ? ' à gauche' : ' à droite')];
      for (const q of ['plus', 'masquees']){
        await boutonM(p, q); await C.pause(p, 200);
        const m = await mesureN(p);
        if (m.id !== q || !m.vu || m.gauche || m.bas || Math.abs(m.F.x1 - (m.w - 8)) > 0.5 || Math.abs(m.F.y0 - 8) > 0.5) ko.push(q + ' : ' + resumeN(m) + ', zone ' + fN(m.w));
        else vus.push(q + ' en haut à droite');
      }
      return [!ko.length, ko.length ? ko.join(' ; ') : vus.join(', ')];
    });
    await controle('n8 : fenêtre de 1280 × 800 ramenée à 600 × 500, la feuille ouverte : celle de T (× 1, après un toucher), puis celle de l\'entrée P-Q (× 2, après « › ») dégagent leur élément, z gardé', async () => {
      await ouvrirN({t: true, paires: true}, 1280, 800);
      const ko = [], vus = [];
      for (const quoi of ['T', '›']){
        if (quoi === 'T'){ if (!(await toucherMarque(p, 'etiq', 'T'))) return [false, 'pas d\'étiquette de T']; }
        else { await taille(1280, 800); await attendre(p); await pasN('suiv'); }
        const m0 = await mesureN(p);
        if (m0.w < 1000 || !libreN(m0)){ ko.push(quoi + ' à 1280 × 800 : ' + resumeN(m0) + ', zone ' + fN(m0.w)); continue; }
        await taille(600, 500); await attendre(p); await C.pause(p, 200);
        const m1 = await mesureN(p);
        if (m1.w > 620 || !libreN(m1) || m1.z !== m0.z) ko.push(quoi + ' à 600 × 500 : ' + resumeN(m1) + ', zone ' + fN(m1.w));
        else vus.push(quoi + ' : ' + resumeN(m1));
      }
      await taille(600, 500);
      return [!ko.length, ko.length ? ko.join(' ; ') : vus.join(' ; ')];
    });
    await controle('n9 : double toucher à × 2 au centre de Q, Q au centre de la zone (aucun coin libre) : le premier toucher ouvre sa feuille au coin qui le recouvre le moins (sous le doigt), sans glissement ; le second, sur la feuille, garde le choix et la feuille, la vue inchangée, rien d\'écrit ; passe aussi avant m173 (le point n\'est sur aucun bouton de la feuille)', async () => {
      await ouvrirN({paires: true});
      await zoomN(2);
      const e0 = await etat(p), q = marqueDe(await marques(p), 'etiq', 'Q'); if (!q) return [false, 'pas d\'étiquette de Q'];
      /* au centre de Q (P, qu'elle recouvre, a un indice plus petit) : la feuille, qui s'ouvre en haut, le couvre, hors de ses boutons ; le
         clic du premier toucher et le second toucher tombent sur elle (n11 : sur un bouton) */
      const pt = await pointDe(p, q);
      await toucher(p, pt, 80); await toucher(p, pt); await attendre(p);
      const m = await mesureN(p), e1 = await etat(p), n = await nbPasN(p);
      let j = 0; if (m.C) m.C.forEach((c, i) => { if (c.a < m.C[j].a - 1e-6) j = i; });
      const bon = !!m.C && m.C.every(c => c.a > 0) && m.id === 'etiq:Q' && e1.pp.choix === q.i && m.vu && m.bas === m.C[j].b && m.gauche === m.C[j].g
        && m.z === 2 && m.ox === e0.pp.ox && m.oy === e0.pp.oy && n === 0;
      /* le cas n'éprouve la garde que si la feuille couvre le point touché */
      const sous = m.vu && m.F.x0 <= pt.x - e1.zone.l && pt.x - e1.zone.l <= m.F.x1 && m.F.y0 <= pt.y - e1.zone.t && pt.y - e1.zone.t <= m.F.y1;
      return [bon && sous, (sous ? '' : 'cas mal construit (point touché hors de la feuille) ; ') + resumeN(m) + ', ' + n + ' pas, choix ' + e1.pp.choix + ' (Q : ' + q.i + '), aires ' + airesN(m) + ', vue ' + vueN(m) + ' (avant ' + vueN(e0.pp) + ')'];
    });
    /* n11 : C1 de la relecture de m173. Le toucher qui choisit E ouvre sa feuille avant que le navigateur n'envoie son clic, au point du doigt.
       Cas : [nom, texte de E, z, place de E, région du point, geste, attendu]. E est calée à × 1 (n4) : le centre de sa boîte au milieu de
       la zone, où les quatre coins la recouvrent ; ou (« marge ») le haut de sa boîte 2,5 px sous le bas des coins du haut, le premier coin
       libre étant en haut. Une sonde au clic de souris sur le centre de E (son clic va à la zone) ouvre la feuille que le geste ouvrira
       (même vue, même choix) : le point du geste est pris sur l'un de ses boutons actifs, dans la région (le centre de E ; sa boîte d'encre ;
       sa boîte de toucher, au-dessus de sa boîte d'encre), et elementFromPoint dit le bouton qu'un clic y presserait (aucun : le cas est mal
       construit ; de même du second point de « loin », sur un bouton actif à 30 px du premier). Un toucher à 4 px du coin de la zone (la
       feuille en reste à 8 px) la ferme et efface le choix ; puis le geste. « rien » : la feuille de E ouverte, E choisie, rien d'écrit
       (pas 0, e.lab inchangé), la vue gardée, le focus hors de la feuille ; le message de la garde au second appui d'un double toucher
       (doigt) ou d'un double clic (pointeur), et à lui seul : le clic du toucher est écarté sans message. « agit » (bornes de la garde :
       un second toucher au même point 800 ms après le premier, ou à 30 px 80 ms après, ou la touche Entrée sur le bouton du point 80 ms
       après le toucher) : le bouton pressé (un pas, e.lab changé, ou la feuille de E fermée ou changée), sans message de la garde */
    await controle('n11 : C1 de la relecture de m173 : le clic qui suit le toucher qui ouvre la feuille de E sous le doigt ne presse aucun de ses boutons (toucher au centre de E ; double toucher ; double clic de souris ; texte long à × 2, le point sur E ; E juste sous la feuille du haut, le point au-dessus d\'elle, dans sa boîte de toucher ; toucher suivi d\'un rendu de 700 ms) : la feuille de E ouverte, E choisie, rien d\'écrit (pas 0, e.lab inchangé), la vue gardée, le focus hors de la feuille, le message de la garde au seul second appui ; bornes de la garde : un second toucher au même point 800 ms après, un second toucher à 30 px, Entrée sur le bouton, le pressent', async () => {
      const ko = [], vus = [], LONG = 'Regard fictif E, étiquette longue de démonstration', cales = {};
      /* le bouton actif de la feuille qu'un clic au point (x, y) de la fenêtre presserait, ou null */
      const boutonSous = q => p.evaluate(([x, y]) => { const f = document.querySelector('.vc .vc-pp-feuille'), e = document.elementFromPoint(x, y), b = e && e.closest('[data-pp]');
        return !!f && !f.hidden && !!b && f.contains(b) && !b.disabled ? b.dataset.pp : null; }, [q.x, q.y]);
      const boutonsF = () => p.evaluate(() => Array.from(document.querySelectorAll('.vc .vc-pp-feuille [data-pp]')).filter(b => !b.disabled && b.offsetParent !== null)
        .map(b => { const r = b.getBoundingClientRect(); return {x0: r.left, y0: r.top, x1: r.right, y1: r.bottom}; }));
      const focusDedans = () => p.evaluate(() => { const f = document.querySelector('.vc .vc-pp-feuille'), a = document.activeElement; return !!f && !!a && f.contains(a); });
      /* E calée : son regard à ey m, d'après la mesure à 0,2 m (5 mm de page par mètre, comme n4) ; cible(m) : la place voulue (px) du
         centre de sa boîte */
      const caler = async (t, cible) => {
        await ouvrirN({e: 0.2, et: t});
        if (!(await toucherDe(p, 'etiq', 'E', true))) return null;
        const m = await mesureN(p); if (!m.B) return null;
        return 0.2 + ((m.B.y0 + m.B.y1) / 2 - cible(m)) / m.k / 5;
      };
      const milieu = m => m.h / 2, sousHaut = m => 8 + (m.F.y1 - m.F.y0) + 2.5 + (m.B.y1 - m.B.y0) / 2;
      const gestes = {
        toucher: q => toucher(p, q),
        double: async q => { await toucher(p, q, 80); await toucher(p, q); },
        dblclic: async q => { await p.mouse.dblclick(q.x, q.y); await C.pause(p, 450); },
        /* « lent » : le premier remplissage du canevas de l'aperçu qui suit (le rendu du toucher) dure 700 ms, comme celui d'un grand fond
           de plan sur une tablette ; la garde se compte depuis la fin du traitement du toucher (window.__vcLentFait : ce rendu a eu lieu) */
        lent: async q => {
          await p.evaluate(() => {
            const P = CanvasRenderingContext2D.prototype, f = P.fillRect; window.__vcFill = f; window.__vcLentFait = false;
            P.fillRect = function(){
              if (this.canvas && this.canvas.classList.contains('vc-pp-cv')){
                P.fillRect = f; window.__vcFill = null; window.__vcLentFait = true; const t = performance.now() + 700; while (performance.now() < t);
              }
              return f.apply(this, arguments);
            };
          });
          await toucher(p, q);
          await p.evaluate(() => { if (window.__vcFill){ CanvasRenderingContext2D.prototype.fillRect = window.__vcFill; window.__vcFill = null; } });
        },
        /* bornes : le second toucher au même point 800 ms après le premier, ou à 30 px (q2) 80 ms après ; la touche Entrée sur le bouton du
           point, 80 ms après le toucher (le clavier n'est jamais filtré) */
        tard: async q => { await toucher(p, q, 800); await toucher(p, q); },
        loin: async (q, q2) => { await toucher(p, q, 80); await toucher(p, q2); },
        entree: async q => {
          await toucher(p, q, 80);
          await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y), b = e && e.closest('[data-pp]'); if (b) b.focus(); }, [q.x, q.y]);
          await p.keyboard.press('Enter'); await C.pause(p, 450);
        }};
      const cas = [
        ['toucher au centre de E', null, 1, milieu, 'centre', 'toucher', 'rien'],
        ['double toucher au centre de E', null, 1, milieu, 'centre', 'double', 'rien'],
        ['double clic de souris au centre de E', null, 1, milieu, 'centre', 'dblclic', 'rien'],
        ['texte long à × 2, toucher sur E', LONG, 2, milieu, 'encre', 'toucher', 'rien'],
        ['E juste sous la feuille du haut, toucher au-dessus d\'elle', null, 1, sousHaut, 'marge', 'toucher', 'rien'],
        ['toucher au centre de E suivi d\'un rendu de 700 ms', null, 1, milieu, 'centre', 'lent', 'rien'],
        ['second toucher au centre de E, 800 ms après le premier', null, 1, milieu, 'centre', 'tard', 'agit'],
        ['second toucher à 30 px du centre de E, 80 ms après le premier', null, 1, milieu, 'centre', 'loin', 'agit'],
        ['Entrée sur le bouton du centre de E, 80 ms après le toucher', null, 1, milieu, 'centre', 'entree', 'agit']];
      /* le message de la garde attendu : au second appui d'un double toucher (doigt) ou d'un double clic (pointeur) */
      const msgs = {double: [MSG_DOIGT_N], dblclic: [MSG_POINTEUR_N]};
      for (const [quoi, t, z, cible, region, geste, attendu] of cas){
        const cle = (t || '') + '|' + (cible === milieu ? 'milieu' : 'sousHaut');
        if (!(cle in cales)) cales[cle] = await caler(t, cible);
        const ey = cales[cle]; if (ey == null){ ko.push(quoi + ' : pas d\'étiquette de E à caler'); continue; }
        await ouvrirN({e: ey, et: t}); if (z !== 1) await zoomN(z);
        const mE = marqueDe(await marques(p), 'etiq', 'E'); if (!mE){ ko.push(quoi + ' : pas d\'étiquette de E (' + fN(ey) + ' m)'); continue; }
        /* sonde : la feuille de E, ouverte par un clic de souris sur son centre */
        const c = await pointDe(p, mE);
        await p.mouse.click(c.x, c.y); await C.pause(p, 450);
        const s0 = await mesureN(p), e = await etat(p), B = s0.B;
        if (s0.id !== 'etiq:E' || !B || !s0.vu){ ko.push(quoi + ' : sonde : ' + resumeN(s0)); continue; }
        const zx = e.zone.l, zy = e.zone.t, cx = (B.x0 + B.x1) / 2, cy = (B.y0 + B.y1) / 2, dx = Math.max((B.x1 - B.x0) / 2, 22), dy = Math.max((B.y1 - B.y0) / 2, 22);
        let q = null;
        if (region === 'centre') q = c;
        else {
          /* région (fenêtre, 1 px en dedans) : la boîte d'encre de E, ou sa boîte de toucher au-dessus de sa boîte d'encre */
          const R = region === 'encre' ? {x0: zx + B.x0 + 1, y0: zy + B.y0 + 1, x1: zx + B.x1 - 1, y1: zy + B.y1 - 1}
            : {x0: zx + cx - dx + 1, y0: zy + cy - dy + 1, x1: zx + cx + dx - 1, y1: zy + B.y0 - 1};
          for (const b of await boutonsF()){
            const I = {x0: Math.max(R.x0, b.x0 + 1), y0: Math.max(R.y0, b.y0 + 1), x1: Math.min(R.x1, b.x1 - 1), y1: Math.min(R.y1, b.y1 - 1)};
            if (!q && I.x0 <= I.x1 && I.y0 <= I.y1) q = {x: Math.round((I.x0 + I.x1) / 2), y: Math.round((I.y0 + I.y1) / 2)};
          }
        }
        const bt = q ? await boutonSous(q) : null;
        if (!bt){ ko.push(quoi + ' : cas mal construit (aucun bouton actif de la feuille sous le point' + (q ? ' ' + fN(q.x - zx) + ', ' + fN(q.y - zy) : '') + ') ; ' + resumeN(s0)); continue; }
        /* « loin » : le second point, sur un bouton actif à 30 px du premier (douze directions) */
        let q2 = null, bt2 = null;
        if (geste === 'loin') for (let i = 0; i < 12 && !q2; i++){
          const r = {x: Math.round(q.x + 30 * Math.cos(i * Math.PI / 6)), y: Math.round(q.y + 30 * Math.sin(i * Math.PI / 6))};
          if (Math.hypot(r.x - q.x, r.y - q.y) >= 29 && (bt2 = await boutonSous(r))) q2 = r;
        }
        if (geste === 'loin' && !q2){ ko.push(quoi + ' : cas mal construit (aucun bouton actif de la feuille à 30 px du point) ; ' + resumeN(s0)); continue; }
        /* la feuille fermée par un toucher dans le vide, puis le geste */
        await toucher(p, dansZone(e, 4, 4));
        const v = await mesureN(p); if (v.vu){ ko.push(quoi + ' : la feuille reste ouverte après le toucher dans le vide : ' + resumeN(v)); continue; }
        const e0 = await etat(p), l0 = JSON.stringify(await labDe(p, 'E'));
        await noterToasts(p);
        await gestes[geste](q, q2); await attendre(p); await C.pause(p, 150);
        const m = await mesureN(p), e1 = await etat(p), n = await nbPasN(p), l1 = JSON.stringify(await labDe(p, 'E')), fd = await focusDedans(), g = gardeN(await toastsNotes(p));
        if (geste === 'lent' && !(await p.evaluate(() => window.__vcLentFait))){ ko.push(quoi + ' : cas mal construit (pas de rendu lent pendant le toucher)'); continue; }
        const dit = '« ' + bt + ' » sous le point (' + fN(q.x - zx) + ', ' + fN(q.y - zy) + ')' + (q2 ? ', « ' + bt2 + ' » sous le second (' + fN(q2.x - zx) + ', ' + fN(q2.y - zy) + ')' : '')
          + ' ; ' + resumeN(m) + ', ' + n + ' pas, e.lab ' + l0 + (l1 !== l0 ? ' → ' + l1 : '') + ', choix ' + e1.pp.choix + ' (E : ' + mE.i + '), vue ' + vueN(m)
          + ' (avant ' + vueN(e0.pp) + ')' + (fd ? ', le focus dans la feuille' : '') + ', messages de la garde ' + JSON.stringify(g);
        if (attendu === 'agit'){
          const agi = n !== 0 || l1 !== l0 || m.id !== 'etiq:E' || !m.vu;
          if (!agi || g.length) ko.push(quoi + ' : ' + (agi ? '' : 'rien pressé ; ') + dit); else vus.push(quoi + ' : « ' + (bt2 || bt) + ' » pressé');
        }
        else if (m.id !== 'etiq:E' || !m.vu || e1.pp.choix !== mE.i || n !== 0 || l1 !== l0 || m.z !== e0.pp.z || m.ox !== e0.pp.ox || m.oy !== e0.pp.oy || fd
          || JSON.stringify(g) !== JSON.stringify(msgs[geste] || [])) ko.push(quoi + ' : ' + dit);
        else vus.push(quoi + ' : « ' + bt + ' » sous le point, rien pressé' + (g.length ? ', le message de la garde' : ''));
      }
      return [!ko.length, ko.length ? ko.join(' ; ') : vus.join(' ; ')];
    });
    /* n12 : M1 de la relecture de m173. Dans le dessin « parcours », à 600 px de large, le compteur tient sur plusieurs lignes de la barre
       du haut : le lâcher qui écarte l'une de l'autre les étiquettes de A et B en change le texte, donc la hauteur de la barre et celle de
       la zone, sans redimApercu. La feuille de l'étiquette lâchée, placée à la fin du calcul, doit la dégager dans la zone remesurée */
    await controle('n12 : M1 de la relecture de m173 (dessin « parcours », 600 × 500, × 2) : glissé à la souris de l\'étiquette choisie (A ou B, qui se recouvrent) vers (320, 162) px de la zone : à la fin du calcul, le nouveau texte du compteur change la hauteur de la zone, et la feuille, placée dans la zone remesurée, ne recouvre pas l\'étiquette, qui reste dans la zone', async () => {
      await ouvrirN({el: D.parcours()});
      await zoomN(2);
      const mA = marqueDe(await marques(p), 'etiq', 'A'); if (!mA) return [false, 'pas d\'étiquette de A'];
      /* un clic de souris sur A choisit A ou B (celle du dessus d'abord) : l'une ou l'autre convient */
      const c = await pointDe(p, mA); await p.mouse.click(c.x, c.y); await C.pause(p, 450);
      const m0 = await mesureN(p), e = await etat(p);
      if (!/^etiq:[AB]$/.test(m0.id) || !m0.B || !m0.vu) return [false, 'départ : ' + resumeN(m0)];
      const a = dansZone(e, Math.round((m0.B.x0 + m0.B.x1) / 2), Math.round((m0.B.y0 + m0.B.y1) / 2)), b = dansZone(e, 320, 162);
      const libre = await p.evaluate(([x, y]) => { const f = document.querySelector('.vc .vc-pp-feuille'), el = document.elementFromPoint(x, y); return !!el && !(f && f.contains(el)); }, [a.x, a.y]);
      if (!libre) return [false, 'cas mal construit : le départ du glissé est sous la feuille ; ' + resumeN(m0)];
      const compte = () => p.evaluate(() => document.querySelector('.vc .vc-pp-compte').textContent), t0 = await compte();
      await glisserSouris(p, a, b, 12);
      if (!(await apresLacher(p, 1))) return [false, 'pas non compté après le lâcher ; ' + resumeN(await mesureN(p))];
      await C.pause(p, 150);
      const m1 = await mesureN(p), t1 = await compte();
      const dit = '« ' + t0 + ' » → « ' + t1 + ' », zone de ' + fN(m0.h) + ' → ' + fN(m1.h) + ' px de haut ; ' + resumeN(m1) + ', vue ' + vueN(m1);
      if (Math.abs(m1.h - m0.h) < 1) return [false, 'cas mal construit : ' + dit];
      return [m1.id === m0.id && libreN(m1), dit];
    });
    /* n13 : un appui commencé pendant le calcul qui suit « Replacer » (contre-vérification de m173) ne presse aucun bouton de la feuille que
       la fin du calcul déplace. E calée au milieu de la zone (comme n11) : sa feuille passe du coin du haut à droite à celui du haut à
       gauche (à blanc : les places, les boutons et les messages de la feuille d'avant et d'après). « Replacer » est pressé d'un clic
       programmé, qui laisse le focus sur la surcouche, où l'a mis le clic sur E : un focus dans la feuille ne peut venir que de l'appui.
       « fige » : l'écran figé 900 ms à la fin du calcul, comme sur une tablette lente ; l'appui, créé pendant, n'est traité qu'après, sur la
       feuille déplacée (refusé, avec le message de la garde). « tenu » : le calcul retardé de 300 ms ; l'appui, traité pendant lui dans la
       zone, est relâché après sa fin, et le clic du toucher tombe sur la feuille déplacée (refusé, sans message). « dessus » : de même,
       l'appui sur la feuille d'avant, le clic sur un bouton de celle d'après (refusé, avec le message). Le point : sur un bouton de la
       feuille d'après (« Affichée » d'abord), hors de la feuille d'avant (fige, tenu) ou dedans (dessus : sur l'un de ses boutons s'il y
       en a un là).
       Le cas est mal construit sans ce point, avec le focus déjà dans la feuille, ou si l'appui n'est pas traité comme dit, ou si aucun clic
       ne tombe sur la feuille. Attendus :
       comme à blanc (le seul pas de « Replacer », la feuille de E au même coin, e.lab, les masquées), aucun focus dans la feuille, le
       message selon le cas */
    await controle('n13 : appui commencé pendant le calcul qui suit « Replacer » (l\'écran figé, l\'appui traité après lui ; l\'appui dans la zone ; l\'appui sur la feuille d\'avant), relâché après sa fin : aucun bouton de la feuille déplacée n\'est pressé, le focus reste hors d\'elle, le message de la garde quand l\'appui était sur la feuille', async () => {
      const dit = [];
      const boutonsF = () => p.evaluate(() => Array.from(document.querySelectorAll('.vc .vc-pp-feuille [data-pp]')).filter(b => !b.disabled && b.offsetParent !== null)
        .map(b => { const r = b.getBoundingClientRect(); return {pp: b.dataset.pp, v: b.dataset.v || null, x0: r.left, y0: r.top, x1: r.right, y1: r.bottom}; }));
      const focusDedans = () => p.evaluate(() => { const f = document.querySelector('.vc .vc-pp-feuille'), a = document.activeElement; return !!f && !!a && f.contains(a); });
      const masquees = () => p.evaluate(() => (window.__vcEd.etat.pp.rel.masquees || []).map(m => m.id));
      /* le bouton actif de la feuille sous le point (x, y) de la fenêtre, ou null */
      const boutonSous = q => p.evaluate(([x, y]) => { const f = document.querySelector('.vc .vc-pp-feuille'), e = document.elementFromPoint(x, y), b = e && e.closest('[data-pp]');
        return !!f && !f.hidden && !!b && f.contains(b) && !b.disabled ? b.dataset.pp : null; }, [q.x, q.y]);
      /* le point (x, y) de la fenêtre est sur la feuille montrée */
      const surF = q => p.evaluate(([x, y]) => { const f = document.querySelector('.vc .vc-pp-feuille'), e = document.elementFromPoint(x, y); return !!f && !f.hidden && !!e && f.contains(e); }, [q.x, q.y]);
      /* « Replacer » de la feuille pressé d'un clic programmé : le focus ne bouge pas */
      const replacerProg = () => p.evaluate(() => { const b = document.querySelector('.vc .vc-pp-feuille [data-pp="replacer"]'); if (!b) throw new Error('pas de bouton replacer'); b.click(); });
      /* E calée : son regard à ey m, d'après la mesure à 0,2 m (5 mm de page par mètre) ; ouvrirE : la feuille de E ouverte d'un clic de
         souris sur son centre, 700 ms avant la suite (hors de la garde du second appui), les messages notés depuis */
      await ouvrirN({e: 0.2});
      if (!(await toucherDe(p, 'etiq', 'E', true))) return [false, 'pas d\'étiquette de E à caler'];
      const mc = await mesureN(p); if (!mc.B) return [false, 'pas de boîte de E'];
      const ey = 0.2 + ((mc.B.y0 + mc.B.y1) / 2 - mc.h / 2) / mc.k / 5;
      const ouvrirE = async () => {
        await ouvrirN({e: ey});
        const mE = marqueDe(await marques(p), 'etiq', 'E'); if (!mE) return null;
        const c = await pointDe(p, mE); await p.mouse.click(c.x, c.y); await C.pause(p, 700);
        await noterToasts(p); return c;
      };
      /* à blanc */
      if (!(await ouvrirE())) return [false, 'à blanc : pas d\'étiquette de E'];
      const f0 = await mesureN(p), b0 = await boutonsF(), zr = await etat(p);
      if (f0.id !== 'etiq:E' || !f0.vu || f0.gauche || f0.bas || !b0.some(b => b.pp === 'replacer')) return [false, 'cas mal construit : à blanc, ' + resumeN(f0) + ', boutons ' + b0.map(b => b.pp).join(',')];
      await replacerProg(); await attendre(p); await C.pause(p, 300);
      const f1 = await mesureN(p), b1 = await boutonsF(), n1 = await nbPasN(p), lA = JSON.stringify(await labDe(p, 'E')), mA = JSON.stringify(await masquees()), tA = await toastsNotes(p);
      dit.push('à blanc : ' + resumeN(f0) + ' → ' + resumeN(f1) + ', ' + n1 + ' pas, e.lab ' + lA + ', masquées ' + mA + ', messages ' + JSON.stringify(tA));
      if (f1.id !== 'etiq:E' || !f1.vu || !f1.gauche || f1.bas || n1 !== 1 || gardeN(tA).length) return [false, 'cas mal construit : ' + dit.join(' ; ')];
      /* les points (fenêtre) : qz sur un bouton de la feuille d'après, hors de celle d'avant ; qd sur un bouton de la feuille d'après, dans
         celle d'avant, sur l'un de ses boutons s'il y en a un là (2 px au moins en dedans de chacun) */
      const zx = zr.zone.l, zy = zr.zone.t, Fa = {x0: zx + f0.F.x0, y0: zy + f0.F.y0, x1: zx + f0.F.x1, y1: zy + f0.F.y1};
      const hors = (x, y) => x < Fa.x0 - 2 || x > Fa.x1 + 2 || y < Fa.y0 - 2 || y > Fa.y1 + 2, nom = b => b.pp + (b.v ? '/' + b.v : '');
      let qz = null, cz = null, qd = null, cd = null, qf = null, cf = null;
      const dans = (R, b) => { const I = {x0: Math.max(R.x0, b.x0) + 2, y0: Math.max(R.y0, b.y0) + 2, x1: Math.min(R.x1, b.x1) - 2, y1: Math.min(R.y1, b.y1) - 2};
        return I.x1 - I.x0 >= 1 && I.y1 - I.y0 >= 1 ? {x: Math.round((I.x0 + I.x1) / 2), y: Math.round((I.y0 + I.y1) / 2)} : null; };
      for (const b of b1.filter(b => b.pp === 'onoff').concat(b1.filter(b => b.pp !== 'onoff'))){
        const y = Math.round((b.y0 + b.y1) / 2), x = [Math.round((b.x0 + b.x1) / 2), Math.round(b.x0 + 3), Math.round(b.x1 - 3)].find(x => hors(x, y));
        if (!qz && x != null){ qz = {x, y}; cz = nom(b); }
        for (const a of b0){ const r = dans(a, b); if (!qd && r){ qd = r; cd = nom(a) + ' de la feuille d\'avant, ' + nom(b) + ' de celle d\'après'; } }
        const r = dans(Fa, b); if (!qf && r){ qf = r; cf = 'la feuille d\'avant, ' + nom(b) + ' de celle d\'après'; }
      }
      if (!qd){ qd = qf; cd = cf; }
      const bts = B => B.map(b => nom(b) + ' [' + [b.x0, b.y0, b.x1, b.y1].map(v => fN(v)).join(',') + ']').join(', ');
      if (!qz || !qd) return [false, 'cas mal construit : ' + (qz ? '' : 'aucun bouton de la feuille d\'après hors de celle d\'avant ; ') + (qd ? '' : 'aucun bouton de la feuille d\'après dans celle d\'avant ; ')
        + 'boutons d\'avant ' + bts(b0) + ' ; d\'après ' + bts(b1) + ' ; ' + dit.join(' ; ')];
      let bon = true;
      for (const mode of ['fige', 'tenu', 'dessus']){
        const q = mode === 'dessus' ? qd : qz, cible = mode === 'dessus' ? cd : cz + ' de la feuille d\'après';
        if (!(await ouvrirE())) return [false, mode + ' : pas d\'étiquette de E'];
        const g0 = await mesureN(p), n0 = await nbPasN(p), sous0 = await boutonSous(q), surF0 = await surF(q), fd0 = await focusDedans();
        if (g0.id !== 'etiq:E' || !g0.vu || g0.gauche !== f0.gauche || g0.bas !== f0.bas || (mode === 'dessus') !== surF0 || fd0){
          dit.push(mode + ' : cas mal construit : ' + resumeN(g0) + ', le point ' + (surF0 ? 'sur la feuille' + (sous0 ? ' (« ' + sous0 + ' »)' : '') : 'hors de la feuille')
            + (fd0 ? ', le focus déjà dans la feuille' : '')); bon = false; continue;
        }
        /* journal des appuis et des clics (document, capture) ; « fige » : la seconde image du calcul suivie de 900 ms d'attente active
           (window.__busy : début et fin) ; « tenu », « dessus » : sa première image retardée de 300 ms */
        await p.evaluate(mode => {
          window.__j = []; window.__busy = []; window.__mode = mode;
          const fe = () => document.querySelector('.vc .vc-pp-feuille');
          if (!window.__journalN13){ window.__journalN13 = true;
            ['pointerdown', 'mousedown', 'click'].forEach(t => document.addEventListener(t, e => {
              const s = window.__vcEd.etat.pp, b = e.target && e.target.closest ? e.target.closest('[data-pp]') : null;
              window.__j.push({t, typ: e.pointerType || '', ts: e.timeStamp, now: performance.now(), calcul: !!(s && s.calcul), feuille: !!(fe() && fe().contains(e.target)), pp: b ? b.dataset.pp : '-'});
            }, true)); }
          if (!window.__raf0) window.__raf0 = window.requestAnimationFrame.bind(window);
          const raf0 = window.__raf0;
          /* le calcul de l'aperçu : deux images imbriquées (la première appelle image(), toutes deux citent releveurPdf) */
          window.requestAnimationFrame = function(f){
            const src = String(f), calc = src.indexOf('releveurPdf') >= 0, premier = src.indexOf('image(') >= 0;
            if (!calc || !window.__mode) return raf0(f);
            if (window.__mode !== 'fige' && premier){ window.__mode = ''; return raf0(t => setTimeout(() => f(t), 300)); }
            if (window.__mode === 'fige' && !premier){ window.__mode = ''; return raf0(t => { const b = [performance.now()]; f(t); const fin = performance.now() + 900; while (performance.now() < fin); b.push(performance.now()); window.__busy.push(b); }); }
            return raf0(f);
          };
        }, mode);
        const cdp = await p.context().newCDPSession(p);
        await replacerProg();
        let enCalcul = null;
        if (mode === 'fige'){
          await new Promise(r => setTimeout(r, 450));
          await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x: q.x, y: q.y}]});
          await new Promise(r => setTimeout(r, 60));
        } else {
          await new Promise(r => setTimeout(r, 100));
          await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x: q.x, y: q.y}]});
          enCalcul = await p.evaluate(() => window.__vcEd.etat.pp.calcul);
          await p.waitForFunction(() => !window.__vcEd.etat.pp.calcul, null, {timeout: 4000});
          await new Promise(r => setTimeout(r, 20));
        }
        await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
        await C.pause(p, 500); await attendre(p); await C.pause(p, 300);
        await p.evaluate(() => { window.__mode = ''; window.requestAnimationFrame = window.__raf0; });
        const g1 = await mesureN(p), n2 = await nbPasN(p), l1 = JSON.stringify(await labDe(p, 'E')), m1 = JSON.stringify(await masquees()), fd = await focusDedans(), T = await toastsNotes(p);
        const j = await p.evaluate(() => ({j: window.__j, busy: window.__busy}));
        await cdp.detach();
        const pd = j.j.filter(x => x.t === 'pointerdown' && x.typ === 'touch')[0], k = pd ? j.j.indexOf(pd) : -1;
        const ck = k < 0 ? null : j.j.slice(k).filter(x => x.t === 'click' && x.feuille).slice(-1)[0], md = k < 0 ? null : j.j.slice(k).filter(x => x.t === 'mousedown')[0];
        const b = j.busy[0], t0 = v => v == null ? '-' : v.toFixed(0);
        const construit = !!pd && !!ck && (mode === 'fige' ? !!b && pd.feuille && !pd.calcul && pd.ts >= b[0] && pd.ts < b[1] && pd.now >= b[1] : pd.calcul && pd.feuille === (mode === 'dessus'));
        const g = gardeN(T), autres = T.filter(t => !gardeN([t]).length);
        const ok = construit && g1.id === 'etiq:E' && g1.vu && g1.gauche === f1.gauche && g1.bas === f1.bas && n2 === n0 + 1 && l1 === lA && m1 === mA && !fd
          && JSON.stringify(g) === JSON.stringify(mode === 'tenu' ? [] : [MSG_DOIGT_N]) && JSON.stringify(autres) === JSON.stringify(tA);
        dit.push(mode + (construit ? '' : ' (cas mal construit)') + ' : point ' + fN(q.x - zx) + ', ' + fN(q.y - zy) + ' (« ' + cible + ' »)'
          + (b ? ', écran figé ' + t0(b[0]) + '-' + t0(b[1]) + ' ms' : '') + (enCalcul != null ? ', calcul en cours au toucher : ' + enCalcul : '')
          + ' ; appui ' + (pd ? 'créé à ' + t0(pd.ts) + ', traité à ' + t0(pd.now) + ', sur la feuille : ' + pd.feuille + ', calcul en cours : ' + pd.calcul + ', « ' + pd.pp + ' »' : 'absent')
          + ' ; mousedown ' + (md ? 'sur « ' + md.pp + ' »' : 'aucun') + ' ; clic sur la feuille : ' + (ck ? '« ' + ck.pp + ' »' : 'aucun')
          + ' ; après : ' + resumeN(g1) + ', ' + n0 + ' → ' + n2 + ' pas, e.lab ' + l1 + ', masquées ' + m1 + (fd ? ', le focus dans la feuille' : '') + ', messages ' + JSON.stringify(T)
          + (ok ? '' : ' : KO'));
        if (!ok) bon = false;
      }
      return [bon, dit.join(' ; ')];
    });
    erreurs(A, 'n10 : place de la feuille');
  } finally { await A.fermer(); }
}
/* ---------- o : l'échelle de chaque plan réglée dans l'aperçu (m174 ; P2, suite de m173 ; A21) ---------- */
/* puce « Échelle » de la barre du bas : texte, aria-expanded, cachée, grisée, dans la barre du bas, puce (.vc-chip), le bouton qui la
   précède (data-pp) ; null sans elle */
const puceO = p => p.evaluate(() => {
  const o = document.querySelector('.vc .vc-pp'), b = o && o.querySelector('[data-pp="echelle"]'); if (!b) return null;
  const av = b.previousElementSibling;
  return {t: b.textContent.replace(/\s+/g, ' ').trim(), exp: b.getAttribute('aria-expanded'), cache: b.hidden || b.offsetParent === null, dis: b.disabled,
    bas: !!b.closest('.vc-pp-bas'), puce: b.tagName === 'BUTTON' && b.classList.contains('vc-chip'), avant: av ? av.getAttribute('data-pp') : null};
});
/* boutons attendus de la feuille de l'échelle (resumeM) : « × », les six puces (E : l'échelle automatique du plan ; v0 : la puce pressée),
   puis, sur l'avant-projet, « Comme l'état des lieux » (edl : 'actif' ou 'grisé') */
const boutonsO = (E, v0, edl) => ['ffermer'].concat([0, 100, 150, 200, 250, 500].map(v => 'echelleV/' + v + '[' + (v === v0) + '] ' + (v ? '1/' + v : 'Auto (1/' + E + ')')),
  edl ? ['echelleEdl' + (edl === 'grisé' ? '(grisé)' : '') + ' Comme l\'état des lieux'] : []).join(', ');
/* dossier de m (elM(o) et ses anomalies ; o.el : ces éléments, sans anomalie), à 1/o.ech (200 par défaut ; 0 : Auto), doc.plans = o.plans
   (ôté sans o.plans), plan non tourné */
async function poserO(p, o){
  o = o || {};
  /* un aperçu laissé ouvert par un contrôle en échec (sortie avant sa fermeture) est d'abord fermé : l'échec ne gagne pas les suivants */
  await fermerApercu(p);
  await C.injecter(p,{el: o.el || elM(o), anomManu: o.el ? [] : anomM(), echelle: o.ech == null ? 200 : o.ech, mode: 'edl'});
  await p.evaluate(plans => { const ed = window.__vcEd, S = ed.etat; S.doc.rot = 0; S.vue.rot = 0; if (plans) S.doc.plans = plans; else delete S.doc.plans; ed.synchroniser(); ed.redessiner(); }, o.plans || null);
  await C.pause(p, 300);
}
/* dossier relu : doc.echelle, doc.plans ('(absent)' sans lui), S.pp.E (l'échelle du plan calculé), S.pp.pas */
const dossierO = p => p.evaluate(() => { const S = window.__vcEd.etat, d = S.doc;
  return {e: d.echelle, plans: 'plans' in d ? JSON.parse(JSON.stringify(d.plans)) : '(absent)', E: S.pp ? S.pp.E : null, pas: S.pp ? S.pp.pas : null}; });
/* échelles automatiques du dossier (VCroquis.echelleAuto) : {edl, avp} */
const autoO = p => p.evaluate(() => { const V = window.VCroquis, d = window.__vcEd.etat.doc; return {edl: V.echelleAuto(d, 'edl'), avp: V.echelleAuto(d, 'avp')}; });
/* textes des p.vc-muet de Sorties ; puis le panneau fermé */
async function sortiesO(p){
  await p.evaluate(() => window.__vcEd.ouvrirPanneau('sorties')); await C.pause(p, 250);
  const r = await p.evaluate(() => Array.from(document.querySelectorAll('.vc .vc-pcorps p.vc-muet')).map(x => x.textContent.replace(/\s+/g, ' ').trim()));
  await p.evaluate(() => window.__vcEd.ouvrirPanneau(null)); await C.pause(p, 150);
  return r;
}
/* champ de l'échelle des Réglages : libellé, puce pressée, texte de la puce « Auto », textes de ses p.vc-muet (null sans lui) ; puis le
   panneau fermé */
async function reglagesO(p){
  await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(p, 250);
  const r = await p.evaluate(() => {
    const b = document.querySelector('.vc .vc-pcorps [data-a="docEchelle"]'), c = b && b.closest('.vc-champ'); if (!c) return null;
    const tx = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : null, bs = Array.from(c.querySelectorAll('[data-a="docEchelle"]'));
    return {lib: tx(c.querySelector('.vc-lab')), presse: bs.filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.dataset.v).join(','),
      auto: tx(bs.filter(x => x.dataset.v === '0')[0]), muets: Array.from(c.querySelectorAll('p.vc-muet')).map(tx)};
  });
  await p.evaluate(() => window.__vcEd.ouvrirPanneau(null)); await C.pause(p, 150);
  return r;
}
/* la ligne d'échelle de Sorties, sans le compte des points à compléter qui peut la suivre */
const ligneO = (t, att) => t === att || (typeof t === 'string' && t.indexOf(att + ' ') === 0);
const G_ECHELLE = 'Échelle changée sur le plan de l\'état des lieux ; le plan d\'avant-projet garde la sienne.';
const AV_EDL = 'À 1/200, le dessin ne tient pas dans le cadre du plan de l\'état des lieux : une partie manquera au PDF. Choisissez « Auto » ou une échelle plus petite';
const AV_AVP = 'À 1/200, le dessin ne tient pas dans le cadre du plan d\'avant-projet : une partie manquera au PDF. Choisissez « Auto » ou une échelle plus petite';
const AV_DEUX = 'À 1/200, le dessin ne tient pas dans le cadre des plans de l\'état des lieux et d\'avant-projet : une partie manquera au PDF. Choisissez « Auto » ou une échelle plus petite';
/* le bandeau du cadre de chaque plan de l'aperçu (ouvert puis fermé) */
async function bandeauxO(p){
  await ouvrirApercu(p); const e = (await etat(p)).bandeau;
  let a = null; if ((await etat(p)).plans.length){ await planM(p, 'avp'); a = (await etat(p)).bandeau; }
  await fermerApercu(p);
  return {edl: e, avp: a};
}
async function echelleApercu(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await controle('o1 : la puce « Échelle » (dernière de la barre du bas, après « ⋯ ») dit « Échelle : 1/200 », aria-expanded faux ; elle ouvre la feuille « Échelle du plan » (sans projet) en haut à droite : « Choisie : 1/200 », six puces (« Auto (1/E) », de 1/100 à 1/500), 1/200 seule pressée, sans « Comme l\'état des lieux », le focus sur « × », aria-expanded vrai ; elle remplace la liste et « ⋯ », et inversement ; « › » la laisse, un toucher sur une étiquette la remplace ; un second toucher de la puce la ferme, comme un toucher dans le vide, Échap et « × » (le focus rendu à la puce)', async () => {
      await poserO(p, {masque: true, paire: true}); await ouvrirApercu(p);
      const ko = [], E = (await autoO(p)).edl, b0 = await puceO(p);
      if (!b0) return [false, 'pas de puce « Échelle » (data-pp="echelle")'];
      if (b0.t !== 'Échelle : 1/200' || b0.exp !== 'false' || b0.cache || b0.dis || !b0.bas || !b0.puce || b0.avant !== 'plus') ko.push('puce : ' + JSON.stringify(b0));
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      const f1 = await etatM(p), b1 = await puceO(p);
      if (!f1.vu || f1.titre !== 'Échelle du plan' || f1.nom !== f1.titre || f1.etat !== 'Choisie : 1/200' || resumeM(f1) !== boutonsO(E, 200) || idM(f1) !== 'echelle'
        || f1.foyer !== 'ffermer' || f1.gauche || f1.bas || b1.exp !== 'true' || f1.masquees.exp !== 'false' || f1.plus.exp !== 'false')
        ko.push('feuille : ' + JSON.stringify([f1.vu, f1.titre, f1.nom, f1.etat, idM(f1), f1.foyer, f1.gauche, f1.bas, b1.exp]) + ' ; ' + resumeM(f1));
      /* une seule feuille : la liste, puis la feuille de l'échelle, puis « ⋯ », puis de nouveau l'échelle */
      const suite = [];
      for (const q of ['masquees', 'echelle', 'plus', 'echelle']){
        await boutonM(p, q); await C.pause(p, 200);
        const f = await etatM(p), b = await puceO(p); suite.push(idM(f) + ':' + [b.exp, f.masquees.exp, f.plus.exp].join('/'));
      }
      if (suite.join(' ') !== 'masquees:false/true/false echelle:true/false/false plus:false/false/true echelle:true/false/false') ko.push('une seule feuille : ' + suite.join(' '));
      await boutonM(p, 'suiv'); await C.pause(p, 250);
      const f2 = await etatM(p); if (idM(f2) !== 'echelle' || !f2.vu) ko.push('« › » : ' + idM(f2));
      /* « Page » (la vue « × 2 » du parcours pourrait laisser A hors de la zone), puis un toucher sur l'étiquette de A */
      await boutonM(p, 'zoom', 1); await C.pause(p, 250);
      await toucherMarque(p, 'etiq', 'A');
      const f3 = await etatM(p), b3 = await puceO(p); if (idM(f3) !== 'etiq:A' || b3.exp !== 'false') ko.push('toucher sur A : ' + idM(f3) + ', aria-expanded ' + b3.exp);
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      const f4 = await etatM(p), b4 = await puceO(p);
      if (f4.vu || f4.feuille || b4.exp !== 'false') ko.push('second toucher : ' + JSON.stringify([f4.vu, f4.feuille, b4.exp]));
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      await toucher(p, vide(await etat(p)));
      const f5 = await etatM(p); if (f5.vu || f5.feuille) ko.push('toucher dans le vide : ' + JSON.stringify(f5.feuille));
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      const f6a = await etatM(p);
      await p.keyboard.press('Escape'); await C.pause(p, 250);
      const f6 = await etatM(p), e6 = await etat(p);
      if (f6a.foyer !== 'ffermer' || f6.vu || f6.feuille || f6.foyer !== 'echelle' || !e6.ouvert) ko.push('Échap : ' + JSON.stringify({avant: f6a.foyer, vu: f6.vu, focus: f6.foyer, apercu: e6.ouvert}));
      await boutonM(p, 'echelle'); await C.pause(p, 200); await boutonM(p, 'ffermer'); await C.pause(p, 200);
      const f7 = await etatM(p), b7 = await puceO(p);
      if (f7.vu || f7.feuille || f7.foyer !== 'echelle' || b7.exp !== 'false') ko.push('« × » : ' + JSON.stringify({vu: f7.vu, focus: f7.foyer, exp: b7.exp}));
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('o2 : sans projet, « 1/500 » : un pas (pas 1), doc.echelle 500, pas de doc.plans, aucun toast ; la puce « Échelle : 1/500 », la feuille « Choisie : 1/500 », 1/500 seule pressée, le focus sur elle ; S.pp.E 500 ; « 1/500 » de nouveau : aucun pas ; « Auto (1/E) » : doc.echelle 0, « Échelle : Auto (1/E) », « Automatique : 1/E » ; « Annuler » et « Rétablir » de l\'aperçu les défont et refont, la feuille ouverte', async () => {
      await poserO(p); await ouvrirApercu(p); await noterToasts(p);
      const ko = [];
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      await boutonM(p, 'echelleV', 500);
      if (!(await apresLacher(p, 1))) return [false, 'pas non compté (pas ' + (await dossierO(p)).pas + ')'];
      const d1 = await dossierO(p), f1 = await etatM(p), b1 = await puceO(p), E = (await autoO(p)).edl;
      if (d1.e !== 500 || d1.plans !== '(absent)' || d1.E !== 500 || b1.t !== 'Échelle : 1/500' || f1.etat !== 'Choisie : 1/500' || resumeM(f1) !== boutonsO(E, 500) || f1.foyer !== 'echelleV/500' || idM(f1) !== 'echelle')
        ko.push('1/500 : ' + JSON.stringify([d1, b1.t, f1.etat, f1.foyer]) + ' ; ' + resumeM(f1));
      /* au même point plus de 600 ms après : un second toucher, pas un double toucher (garde de la feuille) */
      const j1 = await docJ(p); await C.pause(p, 700);
      await boutonM(p, 'echelleV', 500); await C.pause(p, 400);
      const d2 = await dossierO(p);
      if (d2.pas !== 1 || await docJ(p) !== j1 || (await etat(p)).pp.calcul) ko.push('1/500 de nouveau : pas ' + d2.pas + ', dossier ' + (await docJ(p) === j1 ? 'inchangé' : 'changé'));
      await boutonM(p, 'echelleV', 0);
      if (!(await apresLacher(p, 2))) return [false, ko.concat(['Auto : pas non compté']).join(' ; ')];
      const d3 = await dossierO(p), f3 = await etatM(p), b3 = await puceO(p);
      if (d3.e !== 0 || d3.E !== E || b3.t !== 'Échelle : Auto (1/' + E + ')' || f3.etat !== 'Automatique : 1/' + E || resumeM(f3) !== boutonsO(E, 0) || f3.foyer !== 'echelleV/0')
        ko.push('Auto : ' + JSON.stringify([d3.e, d3.E, b3.t, f3.etat, f3.foyer]) + ' ; ' + resumeM(f3));
      await boutonM(p, 'annuler');
      if (!(await apresLacher(p, 1))) ko.push('« Annuler » sans effet');
      const d4 = await dossierO(p), f4 = await etatM(p), b4 = await puceO(p);
      if (d4.e !== 500 || d4.E !== 500 || b4.t !== 'Échelle : 1/500' || f4.etat !== 'Choisie : 1/500' || idM(f4) !== 'echelle') ko.push('« Annuler » : ' + JSON.stringify([d4.e, d4.E, b4.t, f4.etat, idM(f4)]));
      await boutonM(p, 'refaire');
      if (!(await apresLacher(p, 2))) ko.push('« Rétablir » sans effet');
      const d5 = await dossierO(p), f5 = await etatM(p), b5 = await puceO(p);
      if (d5.e !== 0 || b5.t !== 'Échelle : Auto (1/' + E + ')' || f5.etat !== 'Automatique : 1/' + E || idM(f5) !== 'echelle') ko.push('« Rétablir » : ' + JSON.stringify([d5.e, b5.t, f5.etat, idM(f5)]));
      const t = await toastsNotes(p); if (t.length) ko.push('toasts ' + JSON.stringify(t));
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('o3 : dossier à projet en Auto. État des lieux : feuille « Échelle du plan de l\'état des lieux » ; « 1/200 » : doc.echelle 200, l\'avant-projet gelé en Auto (doc.plans.avp.echelle 0), le toast « Échelle changée… la sienne. » une fois ; « 1/250 » : pas d\'autre toast. Le passage à l\'avant-projet ferme la feuille, la puce dit « Échelle : Auto (1/EA) » ; sa feuille : « Échelle du plan d\'avant-projet », « Automatique : 1/EA », Auto pressée, « Comme l\'état des lieux » actif ; celui-ci : « Échelle : 1/250 (comme l\'état des lieux) », « Choisie : 1/250 · comme l\'état des lieux », le bouton grisé, le focus sur « × », plus d\'échelle propre', async () => {
      await poserO(p, {projet: true, ech: 0}); await ouvrirApercu(p); await noterToasts(p);
      const ko = [], a0 = await autoO(p), b0 = await puceO(p);
      if (!b0) return [false, 'pas de puce « Échelle »'];
      if (b0.t !== 'Échelle : Auto (1/' + a0.edl + ')') ko.push('puce : ' + b0.t);
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      const f0 = await etatM(p);
      if (f0.titre !== 'Échelle du plan de l\'état des lieux' || f0.etat !== 'Automatique : 1/' + a0.edl || resumeM(f0) !== boutonsO(a0.edl, 0)) ko.push('feuille : ' + JSON.stringify([f0.titre, f0.etat]) + ' ; ' + resumeM(f0));
      await boutonM(p, 'echelleV', 200);
      if (!(await apresLacher(p, 1))) return [false, ko.concat(['1/200 : pas non compté']).join(' ; ')];
      const d1 = await dossierO(p), t1 = await toastsNotes(p), b1 = await puceO(p);
      if (d1.e !== 200 || !d1.plans.avp || d1.plans.avp.echelle !== 0 || combien(t1, G_ECHELLE) !== 1 || b1.t !== 'Échelle : 1/200') ko.push('1/200 : ' + JSON.stringify({e: d1.e, avp: d1.plans.avp ? d1.plans.avp.echelle : '(absent)', toasts: t1, puce: b1.t}));
      await boutonM(p, 'echelleV', 250);
      if (!(await apresLacher(p, 2))) return [false, ko.concat(['1/250 : pas non compté']).join(' ; ')];
      const d2 = await dossierO(p), t2 = await toastsNotes(p);
      if (d2.e !== 250 || d2.plans.avp.echelle !== 0 || t2.length !== 1) ko.push('1/250 : ' + JSON.stringify({e: d2.e, avp: d2.plans.avp.echelle, toasts: t2}));
      await planM(p, 'avp');
      const f3 = await etatM(p), b3 = await puceO(p), a3 = await autoO(p);
      if (f3.vu || f3.feuille || b3.t !== 'Échelle : Auto (1/' + a3.avp + ')' || b3.exp !== 'false') ko.push('avant-projet : ' + JSON.stringify([f3.vu, f3.feuille, b3.t, b3.exp]));
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      const f4 = await etatM(p);
      if (f4.titre !== 'Échelle du plan d\'avant-projet' || f4.nom !== f4.titre || f4.etat !== 'Automatique : 1/' + a3.avp || resumeM(f4) !== boutonsO(a3.avp, 0, 'actif'))
        ko.push('feuille de l\'avant-projet : ' + JSON.stringify([f4.titre, f4.etat]) + ' ; ' + resumeM(f4));
      await boutonM(p, 'echelleEdl');
      if (!(await apresLacher(p, 3))) return [false, ko.concat(['« Comme l\'état des lieux » : pas non compté']).join(' ; ')];
      const d5 = await dossierO(p), f5 = await etatM(p), b5 = await puceO(p), t5 = await toastsNotes(p);
      if (b5.t !== 'Échelle : 1/250 (comme l\'état des lieux)' || f5.etat !== 'Choisie : 1/250 · comme l\'état des lieux' || resumeM(f5) !== boutonsO(a3.avp, 250, 'grisé') || f5.foyer !== 'ffermer'
        || d5.e !== 250 || (d5.plans.avp && 'echelle' in d5.plans.avp) || d5.E !== 250 || t5.length !== 1)
        ko.push('« Comme l\'état des lieux » : ' + JSON.stringify({puce: b5.t, etat: f5.etat, focus: f5.foyer, e: d5.e, avp: d5.plans.avp, E: d5.E, toasts: t5}) + ' ; ' + resumeM(f5));
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('o4 : l\'avant-projet suit le dossier à 1/200 : les Réglages disent « Échelle du plan », Sorties « Échelle du plan : 1/200 · A4 paysage. » ; la puce déjà pressée ne fait rien : sur l\'état des lieux, « 1/200 » : ni pas, ni gel (pas de doc.plans), ni toast ; sur l\'avant-projet, « Échelle : 1/200 (comme l\'état des lieux) », sa feuille « Choisie : 1/200 · comme l\'état des lieux » (« Comme l\'état des lieux » grisé), puis « 1/200 » : ni pas, ni échelle propre, la puce et la feuille inchangées ; « 1/500 » : doc.echelle reste 200, doc.plans.avp.echelle 500, aucun toast, « Échelle : 1/500 » ; l\'aperçu fermé, les Réglages : « Échelle du plan de l\'état des lieux », 1/200 pressée, « Auto (1/E) », « Avant-projet : 1/500, réglée dans l\'aperçu du plan. » ; Sorties : « Échelle du plan de l\'état des lieux : 1/200 ; avant-projet : 1/500, réglée dans l\'aperçu du plan · A4 paysage. »', async () => {
      await poserO(p, {projet: true});
      const ko = [], a0 = await autoO(p), r0 = await reglagesO(p), s0 = await sortiesO(p);
      if (!r0 || r0.lib !== 'Échelle du plan' || r0.presse !== '200' || r0.muets.length || !ligneO(s0[0], 'Échelle du plan : 1/200 · A4 paysage.')) ko.push('au départ : ' + JSON.stringify({reglages: r0, sorties: s0}));
      await ouvrirApercu(p); await noterToasts(p);
      /* la puce déjà pressée ne fait rien (M1 et M3 de la relecture de m174) : sans la garde d'agirEchelle, « 1/200 » gèlerait ici
         l'avant-projet (doc.plans.avp.echelle 200 : un pas, le toast du gel), puis lui donnerait une échelle propre égale à celle du
         dossier */
      const j0 = await docJ(p);
      if (!(await puceO(p))) return [false, ko.concat(['pas de puce « Échelle »']).join(' ; ')];
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      const g0 = await etatM(p);
      await boutonM(p, 'echelleV', 200); await C.pause(p, 500);
      const g1 = await etatM(p), dg = await dossierO(p), tg = await toastsNotes(p);
      if (g0.titre !== 'Échelle du plan de l\'état des lieux' || resumeM(g0) !== boutonsO(a0.edl, 200) || dg.pas !== 0 || dg.plans !== '(absent)' || await docJ(p) !== j0 || tg.length
        || (await etat(p)).pp.calcul || idM(g1) !== 'echelle' || g1.etat !== 'Choisie : 1/200' || resumeM(g1) !== resumeM(g0))
        ko.push('état des lieux, « 1/200 » déjà pressée : ' + JSON.stringify({pas: dg.pas, plans: dg.plans, toasts: tg, feuille: idM(g1), etat: g1.etat}) + ' ; ' + resumeM(g1));
      await planM(p, 'avp');
      const b1 = await puceO(p);
      if (!b1) return [false, ko.concat(['pas de puce « Échelle »']).join(' ; ')];
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      const f1 = await etatM(p);
      if (b1.t !== 'Échelle : 1/200 (comme l\'état des lieux)' || f1.titre !== 'Échelle du plan d\'avant-projet' || f1.etat !== 'Choisie : 1/200 · comme l\'état des lieux' || resumeM(f1) !== boutonsO(a0.avp, 200, 'grisé'))
        ko.push('avant-projet : ' + JSON.stringify([b1.t, f1.titre, f1.etat]) + ' ; ' + resumeM(f1));
      await boutonM(p, 'echelleV', 200); await C.pause(p, 500);
      const h1 = await etatM(p), dh = await dossierO(p), bh = await puceO(p);
      if (dh.pas !== 0 || dh.plans !== '(absent)' || await docJ(p) !== j0 || (await etat(p)).pp.calcul || bh.t !== b1.t || idM(h1) !== 'echelle' || h1.etat !== f1.etat || resumeM(h1) !== resumeM(f1))
        ko.push('avant-projet, « 1/200 » déjà pressée : ' + JSON.stringify({pas: dh.pas, plans: dh.plans, puce: bh.t, feuille: idM(h1), etat: h1.etat}) + ' ; ' + resumeM(h1));
      await boutonM(p, 'echelleV', 500);
      if (!(await apresLacher(p, 1))) return [false, ko.concat(['1/500 : pas non compté']).join(' ; ')];
      const d2 = await dossierO(p), f2 = await etatM(p), b2 = await puceO(p), t2 = await toastsNotes(p);
      if (d2.e !== 200 || !d2.plans.avp || d2.plans.avp.echelle !== 500 || d2.E !== 500 || t2.length || b2.t !== 'Échelle : 1/500' || f2.etat !== 'Choisie : 1/500' || resumeM(f2) !== boutonsO(a0.avp, 500, 'actif'))
        ko.push('1/500 : ' + JSON.stringify({e: d2.e, avp: d2.plans.avp, E: d2.E, toasts: t2, puce: b2.t, etat: f2.etat}) + ' ; ' + resumeM(f2));
      await fermerApercu(p);
      const r3 = await reglagesO(p), s3 = await sortiesO(p);
      if (!r3 || r3.lib !== 'Échelle du plan de l\'état des lieux' || r3.presse !== '200' || r3.auto !== 'Auto (1/' + a0.edl + ')' || JSON.stringify(r3.muets) !== JSON.stringify(['Avant-projet : 1/500, réglée dans l\'aperçu du plan.']))
        ko.push('Réglages : ' + JSON.stringify(r3));
      if (!ligneO(s3[0], 'Échelle du plan de l\'état des lieux : 1/200 ; avant-projet : 1/500, réglée dans l\'aperçu du plan · A4 paysage.')) ko.push('Sorties : ' + JSON.stringify(s3));
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('o5 a : ouvrage projeté posé loin, l\'avant-projet à son échelle propre 1/200 : Sorties et Réglages disent « … une échelle plus petite (aperçu du plan). », le bandeau de l\'avant-projet « … pour ce plan. » ; la ligne de Sorties dit l\'échelle de chaque plan', async () => {
      await poserO(p, {el: D.projetLoin(), plans: {avp: {echelle: 200}}});
      const ko = [], s = await sortiesO(p), r = await reglagesO(p), b = await bandeauxO(p);
      if (!ligneO(s[0], 'Échelle du plan de l\'état des lieux : 1/200 ; avant-projet : 1/200, réglée dans l\'aperçu du plan · A4 paysage.') || s[1] !== AV_AVP + ' (aperçu du plan).') ko.push('Sorties : ' + JSON.stringify(s));
      if (!r || JSON.stringify(r.muets) !== JSON.stringify(['Avant-projet : 1/200, réglée dans l\'aperçu du plan.', AV_AVP + ' (aperçu du plan).'])) ko.push('Réglages : ' + JSON.stringify(r && r.muets));
      if (b.edl !== '' || b.avp !== AV_AVP + ' pour ce plan.') ko.push('bandeaux : ' + JSON.stringify(b));
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('o5 b : les deux plans coupés, l\'état des lieux à 1/200 choisi aux Réglages, l\'avant-projet à son échelle propre 1/200 : une phrase par plan, chacune dit où se règle son échelle (Sorties : « (Réglages du croquis). » puis « (aperçu du plan). » ; Réglages : « plus petite. » puis « (aperçu du plan). » ; bandeaux : « pour ce plan. »)', async () => {
      await poserO(p, {el: D.loin().concat([Rg('Zp', 1, 1, null, undefined, 'projet')]), plans: {avp: {echelle: 200}}});
      const ko = [], s = await sortiesO(p), r = await reglagesO(p), b = await bandeauxO(p);
      if (s[1] !== AV_EDL + ' (Réglages du croquis). ' + AV_AVP + ' (aperçu du plan).') ko.push('Sorties : ' + JSON.stringify(s[1]));
      if (!r || JSON.stringify(r.muets) !== JSON.stringify(['Avant-projet : 1/200, réglée dans l\'aperçu du plan.', AV_EDL + '. ' + AV_AVP + ' (aperçu du plan).'])) ko.push('Réglages : ' + JSON.stringify(r && r.muets));
      if (b.edl !== AV_EDL + ' pour ce plan.' || b.avp !== AV_AVP + ' pour ce plan.') ko.push('bandeaux : ' + JSON.stringify(b));
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('o5 c : garde : les deux plans coupés sans échelle propre : une seule phrase commune (Sorties : « …des plans de l\'état des lieux et d\'avant-projet… (Réglages du croquis). » ; Réglages : « … plus petite. ») ; Sorties dit « Échelle du plan : 1/200 · A4 paysage. » ; passe aussi avant m174', async () => {
      await poserO(p, {el: D.loin().concat([Rg('Zp', 1, 1, null, undefined, 'projet')])});
      const ko = [], s = await sortiesO(p), r = await reglagesO(p);
      if (!ligneO(s[0], 'Échelle du plan : 1/200 · A4 paysage.') || s[1] !== AV_DEUX + ' (Réglages du croquis).') ko.push('Sorties : ' + JSON.stringify(s));
      if (!r || r.lib !== 'Échelle du plan' || JSON.stringify(r.muets) !== JSON.stringify([AV_DEUX + '.'])) ko.push('Réglages : ' + JSON.stringify(r));
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('o6 : clavier : Entrée sur la puce « Échelle » ouvre la feuille, le focus sur « × » ; Tab jusqu\'à « 1/500 », Entrée : un pas, le focus y reste après le calcul ; Maj+Tab sur « 1/250 », Entrée : de même ; Échap ferme la feuille, le focus rendu à la puce, l\'aperçu ouvert', async () => {
      await poserO(p); await ouvrirApercu(p);
      const ko = [], foyer = () => p.evaluate(() => window.__ppT.foyer());
      if (!(await puceO(p))) return [false, 'pas de puce « Échelle »'];
      await p.evaluate(() => document.querySelector('.vc .vc-pp [data-pp="echelle"]').focus());
      await p.keyboard.press('Enter'); await C.pause(p, 200);
      const f1 = await etatM(p);
      if (!f1.vu || idM(f1) !== 'echelle' || f1.foyer !== 'ffermer') ko.push('Entrée sur la puce : ' + JSON.stringify([f1.vu, idM(f1), f1.foyer]));
      let n = 0; while (n < 8 && await foyer() !== 'echelleV/500'){ await p.keyboard.press('Tab'); n++; }
      await p.keyboard.press('Enter'); const ok1 = await apresLacher(p, 1), v1 = await foyer(), d1 = await dossierO(p);
      await p.keyboard.press('Shift+Tab'); const v2a = await foyer();
      await p.keyboard.press('Enter'); const ok2 = await apresLacher(p, 2), v2 = await foyer(), d2 = await dossierO(p);
      if (n !== 6 || !ok1 || v1 !== 'echelleV/500' || d1.e !== 500 || v2a !== 'echelleV/250' || !ok2 || v2 !== 'echelleV/250' || d2.e !== 250)
        ko.push('Tab et Entrée : ' + JSON.stringify({tabs: n, ok1, v1, e1: d1.e, v2a, ok2, v2, e2: d2.e}));
      await p.keyboard.press('Escape'); await C.pause(p, 250);
      const f3 = await etatM(p), e3 = await etat(p);
      if (f3.vu || f3.feuille || f3.foyer !== 'echelle' || !e3.ouvert) ko.push('Échap : ' + JSON.stringify({vu: f3.vu, focus: f3.foyer, apercu: e3.ouvert}));
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('o7 : pendant un calcul, rien : « 1/500 » commence le calcul ; dans la même tâche, « 1/250 », « Auto », « × » et la puce « Échelle » n\'agissent pas (un seul pas, la feuille ouverte) ; « Annuler » de l\'aperçu puis la puce : la feuille ne s\'ouvre pas', async () => {
      await poserO(p); await ouvrirApercu(p);
      const ko = [];
      if (!(await puceO(p))) return [false, 'pas de puce « Échelle »'];
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      const r1 = await p.evaluate(() => { const o = document.querySelector('.vc .vc-pp'), s = window.__vcEd.etat.pp, q = sel => o.querySelector(sel);
        q('.vc-pp-feuille [data-pp="echelleV"][data-v="500"]').click(); const calc = s.calcul;
        ['.vc-pp-feuille [data-pp="echelleV"][data-v="250"]', '.vc-pp-feuille [data-pp="echelleV"][data-v="0"]', '.vc-pp-feuille [data-pp="ffermer"]', '[data-pp="echelle"]'].forEach(sel => { const b = q(sel); if (b) b.click(); });
        return {calc, feuille: JSON.stringify(s.feuille)}; });
      const ok1 = await apresLacher(p, 1); await C.pause(p, 300);
      const d1 = await dossierO(p), f1 = await etatM(p);
      if (!r1.calc || r1.feuille !== '{"quoi":"echelle"}' || !ok1 || d1.e !== 500 || d1.pas !== 1 || idM(f1) !== 'echelle' || !f1.vu) ko.push('pendant le calcul : ' + JSON.stringify({r1, ok1, e: d1.e, pas: d1.pas, feuille: idM(f1)}));
      await boutonM(p, 'ffermer'); await C.pause(p, 200);
      const r2 = await p.evaluate(() => { const o = document.querySelector('.vc .vc-pp'), s = window.__vcEd.etat.pp;
        o.querySelector('[data-pp="annuler"]').click(); const calc = s.calcul; o.querySelector('[data-pp="echelle"]').click(); return {calc, feuille: JSON.stringify(s.feuille)}; });
      const ok2 = await apresLacher(p, 0); await C.pause(p, 300);
      const d2 = await dossierO(p), f2 = await etatM(p), b2 = await puceO(p);
      if (!r2.calc || r2.feuille !== 'null' || !ok2 || d2.e !== 200 || f2.vu || f2.feuille || b2.exp !== 'false') ko.push('« Annuler » puis la puce : ' + JSON.stringify({r2, ok2, e: d2.e, feuille: f2.feuille, exp: b2.exp}));
      await fermerApercu(p);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('o9 : Sorties, resté ouvert sous l\'aperçu, est redessiné à sa fermeture (C1 de la relecture de m174) : sans le rouvrir, il dit l\'échelle choisie dans l\'aperçu, le focus sur son bouton « Aperçu du plan » : « 1/500 », puis « Fermer » : « Échelle du plan : 1/500 · A4 paysage. » ; « 1/100 » (plan coupé), puis Échap : « Échelle du plan : 1/100 · A4 paysage. » et l\'avis « À 1/100, … plus petite (Réglages du croquis). » ; dossier à projet, l\'avant-projet à 1/500, puis « Fermer » : « Échelle du plan de l\'état des lieux : 1/200 ; avant-projet : 1/500, réglée dans l\'aperçu du plan · A4 paysage. » ; échec du calcul (jspdf illisible au calcul qui suit « 1/500 ») : toast « Aperçu impossible : … », aperçu fermé, « Échelle du plan : 1/500 · A4 paysage. », aucune erreur dans la console', async () => {
      /* Sorties tel qu'il est, sans le rouvrir : panneau ouvert, textes de ses p.vc-muet, bouton de Sorties qui a le focus (data-a) */
      const telO = () => p.evaluate(() => { const a = document.activeElement, c = document.querySelector('.vc .vc-pcorps');
        return {panneau: window.__vcEd.etat.panneau, muets: Array.from(c.querySelectorAll('p.vc-muet')).map(x => x.textContent.replace(/\s+/g, ' ').trim()),
          foyer: a && c.contains(a) ? a.getAttribute('data-a') : null}; });
      const juste = (t, l0, avis) => t.panneau === 'sorties' && ligneO(t.muets[0], l0) && t.muets[1] === avis && t.foyer === 'apercu';
      /* l'échelle v choisie dans la feuille de l'échelle, un pas (le n-ième de l'ouverture) */
      const choisir = async (v, n) => { await boutonM(p, 'echelle'); await C.pause(p, 200); await boutonM(p, 'echelleV', v); return apresLacher(p, n); };
      const ko = [];
      await poserO(p); await ouvrirApercu(p);
      if (!(await puceO(p))) return [false, 'pas de puce « Échelle »'];
      if (!(await choisir(500, 1))) return [false, '1/500 : pas non compté'];
      await fermerApercu(p);
      const t1 = await telO();
      if (!juste(t1, 'Échelle du plan : 1/500 · A4 paysage.', undefined)) ko.push('« Fermer » : ' + JSON.stringify(t1));
      await ouvrirApercu(p);
      if (!(await choisir(100, 1))) return [false, ko.concat(['1/100 : pas non compté']).join(' ; ')];
      const coupe = await p.evaluate(() => window.VCroquis.depasseCadre(window.__vcEd.etat.doc, 'edl'));
      for (let i = 0; i < 3 && (await etat(p)).ouvert; i++){ await p.keyboard.press('Escape'); await C.pause(p, 250); }
      await p.waitForFunction(() => !document.querySelector('.vc .vc-pp') && !window.__vcEd.etat.pp, null, {timeout: 3000}).catch(() => null); await C.pause(p, 450);
      const t2 = await telO();
      if (!coupe || !juste(t2, 'Échelle du plan : 1/100 · A4 paysage.', 'À 1/100, le dessin ne tient pas dans le cadre du plan de l\'état des lieux : une partie manquera au PDF. Choisissez « Auto » ou une échelle plus petite (Réglages du croquis).'))
        ko.push('Échap' + (coupe ? '' : ' (cas mal construit : plan non coupé à 1/100)') + ' : ' + JSON.stringify(t2));
      await poserO(p, {projet: true}); await ouvrirApercu(p); await planM(p, 'avp');
      if (!(await choisir(500, 1))) return [false, ko.concat(['avant-projet, 1/500 : pas non compté']).join(' ; ')];
      await fermerApercu(p);
      const t3 = await telO();
      if (!juste(t3, 'Échelle du plan de l\'état des lieux : 1/200 ; avant-projet : 1/500, réglée dans l\'aperçu du plan · A4 paysage.', undefined)) ko.push('avant-projet : ' + JSON.stringify(t3));
      /* échec du calcul : jspdf illisible au calcul qui suit « 1/500 » ; le catch du calcul appelle fermerApercu, qui redessine Sorties.
         jspdf est rendu même si un pas échoue */
      await poserO(p); await ouvrirApercu(p); await noterToasts(p);
      if (!(await puceO(p))) return [false, ko.concat(['échec du calcul : pas de puce « Échelle »']).join(' ; ')];
      const e0 = A.erreurs.length;
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      await p.evaluate(() => { window.__jspdfO9 = window.jspdf; Object.defineProperty(window, 'jspdf', {configurable: true, get(){ throw new Error('jspdf illisible (o9)'); }}); });
      try {
        await boutonM(p, 'echelleV', 500);
        await p.waitForFunction(() => !window.__vcEd.etat.pp, null, {timeout: 5000}).catch(() => null); await C.pause(p, 400);
      } finally {
        await p.evaluate(() => { Object.defineProperty(window, 'jspdf', {configurable: true, writable: true, value: window.__jspdfO9}); delete window.__jspdfO9; });
      }
      const t4 = await telO(), T4 = await toastsNotes(p), e4 = A.erreurs.slice(e0);
      const reste = await p.evaluate(() => !!window.__vcEd.etat.pp || !!document.querySelector('.vc .vc-pp'));
      if (reste || !juste(t4, 'Échelle du plan : 1/500 · A4 paysage.', undefined) || !T4.some(x => /^Aperçu impossible : jspdf illisible \(o9\)/.test(x)) || e4.length)
        ko.push('échec du calcul : ' + JSON.stringify({reste, t4, toasts: T4, erreurs: e4.slice(0, 2)}));
      return [!ko.length, ko.join(' ; ')];
    });
    erreurs(A, 'o8 : échelle dans l\'aperçu');
  } finally { await A.fermer(); }
}
/* ---------- p : cache du fond de l'aperçu (m176 ; A23) ---------- */
/* le cache du fond de chaque plan (S.pp.cacheFond, lu par window.__vcEd.etat) : ses clés, et pour chaque plan les compteurs et le nombre
   d'ordres gardés (-1 sans relevé gardé) ; null hors de l'aperçu ou sans cache */
const cacheP = p => p.evaluate(() => {
  const s = window.__vcEd.etat.pp; if (!s || !s.cacheFond || typeof s.cacheFond !== 'object') return null;
  const c = m => { const x = s.cacheFond[m]; return x && typeof x === 'object' ? {calculs: x.calculs, reprises: x.reprises, n: x.releve && x.releve.ordres ? x.releve.ordres.length : -1} : null; };
  return {cles: Object.keys(s.cacheFond).sort().join(), edl: c('edl'), avp: c('avp')};
});
const comptesP = (c, m) => c && c[m] ? c[m].calculs + '/' + c[m].reprises : 'absent';
/* le relevé de la page 1 égal à celui du livrable du plan (a : 'pdfEdl' ou 'pdfAvp') : '' ou l'écart */
async function livreP(p, a){
  const n = await p.evaluate(a => window.__ppT.sortieEspionnee(a), a), ec = await p.evaluate(() => window.__ppT.ecartApercuLivrable());
  return n !== 1 ? n + ' documents' : ec;
}
async function cacheDuFond(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await demo(p);
    const ouvert = await ouvrirOuNoter(p);
    await controle('p1 : démonstration avec son fond, aperçu ouvert : un cache par plan (edl, avp) ; celui de l\'état des lieux compte 1 calcul et 0 reprise et garde des ordres ; le relevé est celui du livrable', async () => {
      if (ouvert) return [false, ouvert];
      const c = await cacheP(p), e = await livreP(p, 'pdfEdl');
      return [!!c && c.cles === 'avp,edl' && comptesP(c, 'edl') === '1/0' && c.edl.n > 0 && !e, 'cache ' + JSON.stringify(c) + (e ? ' ; livrable : ' + e : '')];
    });
    await controle('p2 : une étiquette glissée et lâchée (la clé ne change pas : une étiquette ne compte ni dans l\'emprise ni dans l\'échelle automatique) : 1 reprise de plus, aucun calcul de plus ; le relevé est celui du livrable', async () => {
      const M = await marques(p), libre = m => M.every(o => o === m || o.page !== 1 || !dansB(boiteM(o), m.cx, m.cy, 1));
      const et = M.filter(m => m.k === 'etiq' && m.page === 1 && m.b && m.cx > 40 && m.cx < 180 && libre(m)).sort((a, b) => (b.w * b.h) - (a.w * a.h))[0];
      if (!et) return [false, 'pas d\'étiquette libre au milieu du cadre'];
      const cib = cibleDans(et, [[15, 10], [-15, 10], [15, -10], [-15, -10], [25, 0], [-25, 0]]);
      if (!cib) return [false, 'pas de cible dans le milieu du cadre'];
      const v = await glisserVers(p, et, cib, true);
      if (!(await apresLacher(p, 1))) return [false, 'lâcher non suivi'];
      const c = await cacheP(p), e = await livreP(p, 'pdfEdl'), m1 = marqueDe(await marques(p), 'etiq', et.id);
      const place = !!m1 && ecartMm(m1, v.X, v.Y) <= 0.05;
      return [comptesP(c, 'edl') === '1/1' && !e && place, 'cache ' + JSON.stringify(c) + (e ? ' ; livrable : ' + e : '') + (place ? '' : ' ; étiquette pas au point lâché')];
    });
    await controle('p3 : « Annuler » : encore 1 reprise, aucun calcul ; le relevé est celui du livrable', async () => {
      await bouton(p, 'annuler');
      const ok = await attendreQue(p, () => { const s = window.__vcEd.etat.pp; return !!s && s.pas === 0 && s.redo === 1; }, null, 4000);
      await attendre(p);
      const c = await cacheP(p), e = await livreP(p, 'pdfEdl');
      return [ok && comptesP(c, 'edl') === '1/2' && !e, (ok ? '' : 'annulation non suivie ; ') + 'cache ' + JSON.stringify(c) + (e ? ' ; livrable : ' + e : '')];
    });
    await controle('p4 : la puce « Avant-projet » : le cache de l\'avant-projet compte 1 calcul et 0 reprise, celui de l\'état des lieux ne bouge pas ; le relevé est celui du livrable de l\'avant-projet', async () => {
      await planM(p, 'avp');
      const c = await cacheP(p), e = await livreP(p, 'pdfAvp');
      return [comptesP(c, 'avp') === '1/0' && c.avp.n > 0 && comptesP(c, 'edl') === '1/2' && !e, 'cache ' + JSON.stringify(c) + (e ? ' ; livrable : ' + e : '')];
    });
    await controle('p5 : retour à l\'état des lieux : son cache reprend le fond (1 reprise de plus) ; puis la puce « Échelle », 1/500 (l\'état des lieux est en automatique) : 1 calcul de plus ; le relevé est celui du livrable', async () => {
      await planM(p, 'edl');
      const c1 = await cacheP(p), ko = [];
      if (comptesP(c1, 'edl') !== '1/3' || comptesP(c1, 'avp') !== '1/0') ko.push('retour : cache ' + JSON.stringify(c1));
      const E0 = await p.evaluate(() => window.__vcEd.etat.pp.E);
      if (E0 === 500) ko.push('échelle du moment déjà 1/500');
      await boutonM(p, 'echelle'); await C.pause(p, 200);
      await boutonM(p, 'echelleV', 500);
      if (!(await apresLacher(p, 1))) return [false, ko.concat(['choix de l\'échelle non suivi']).join(' ; ')];
      const c2 = await cacheP(p), e = await livreP(p, 'pdfEdl'), E1 = await p.evaluate(() => window.__vcEd.etat.pp.E);
      if (comptesP(c2, 'edl') !== '2/3' || comptesP(c2, 'avp') !== '1/0' || E1 !== 500) ko.push('1/500 : cache ' + JSON.stringify(c2) + ', échelle ' + E1);
      if (e) ko.push('livrable : ' + e);
      return [!ko.length, ko.join(' ; ')];
    });
    await controle('p6 : « Fermer » puis rouvrir : un cache neuf (un autre objet ; état des lieux : 1 calcul et 0 reprise ; avant-projet vide)', async () => {
      await p.evaluate(() => { window.__cacheP6 = window.__vcEd.etat.pp.cacheFond; });
      await fermerApercu(p);
      await ouvrirApercu(p);
      const c = await cacheP(p), autre = await p.evaluate(() => { const s = window.__vcEd.etat.pp, r = !!s && !!s.cacheFond && s.cacheFond !== window.__cacheP6; delete window.__cacheP6; return r; });
      await fermerApercu(p);
      return [autre && comptesP(c, 'edl') === '1/0' && !!c.avp && c.avp.calculs === undefined && c.avp.reprises === undefined, (autre ? '' : 'le même cache ; ') + 'cache ' + JSON.stringify(c)];
    });
    erreurs(A, 'p7 : cache du fond');
  } finally { await A.fermer(); }
}
/* l8 : toast de la première ouverture, dans un navigateur à part (chargement neuf de la page) */
async function astuce(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await noterToasts(p);
    await dessin(p, D.aucun());
    await controle('l8 : toast « Glissez une étiquette… » à la première ouverture de l\'aperçu depuis le chargement, pas à la deuxième, ni après le croquis fermé et rouvert', async () => {
      await ouvrirApercu(p); const t1 = await toastsNotes(p);
      await fermerApercu(p); await ouvrirApercu(p); const t2 = await toastsNotes(p);
      await fermerApercu(p, 650);
      await rouvrirK(p); await noterToasts(p);
      await ouvrirApercu(p); const t3 = await toastsNotes(p);
      await fermerApercu(p);
      return [combien(t1, ASTUCE) === 1 && combien(t2, ASTUCE) === 1 && combien(t3, ASTUCE) === 0, JSON.stringify({premiere: t1, deuxieme: t2, rouvert: t3})];
    });
    erreurs(A, 'l8 : toast de la première ouverture');
  } finally { await A.fermer(); }
}

/* ---------- q : « Espacer » (m181 ; P3 ; A18) ---------- */
const LIB_ESP = 'Espacer les étiquettes et les bulles qui se chevauchent', LIB_ESP0 = 'Aucun chevauchement à espacer';
const GEL_ESP = ' Le plan d\'avant-projet garde ses places.';
const MAIN_ESP = 'Ces chevauchements ne touchent que des éléments placés à la main ou des textes : glissez-les du doigt.';
/* dessins de q, à 1/200, plan non tourné, étiquettes posées d'office (lab null), tirés des cas de la section (r) de tests/vm/apercu.js :
   « type x y texte » (r : regard, b : boîte, d : descente ; texte : rang dans TXT_Q ou LONG_Q). passes : les 24 points de PASSES_R, textes
   longs, une anomalie saisie à la main sur P0 et sur P1 (bulles posées d'office), plus deux regards M1 et M2 à 2 mm, loin à droite, leurs
   étiquettes placées à la main l'une sur l'autre : un chevauchement qu'« Espacer » laisse. gel : les six points et les deux tronçons de
   GEL_R. paires : les quatre regards de pairesR (une paire, l'étiquette de P1 espacée) */
const TXT_Q = ['Regard fictif', 'Boîte fictive', 'R2', 'Tampon fonte fictif', 'B', 'Regard de visite fictif'];
const LONG_Q = ['Regard de visite fictif numéro un', 'Boîte de branchement fictive\nsur deux lignes', 'Tampon fonte fictif à desceller', 'Regard fictif'];
const TYPE_Q = {r: 'regard', b: 'boite', d: 'descente'};
const PASSES_Q = ['b 2.6 1.7 0', 'r 3.9 1.4 1', 'r 3.8 1.3 3', 'd 0.8 0.6 1', 'd 1.2 0 1', 'd 2.4 0.3 1', 'd 0.4 2 1', 'b 3.7 0 3', 'r 2.2 0.9 2', 'r 3.5 2 0',
  'r 3 0.3 2', 'r 1.9 1.4 3', 'r 2.5 2.4 1', 'r 0.5 1.4 0', 'd 3.9 2.7 2', 'r 3.5 1 1', 'r 0.6 0.2 1', 'r 1.9 2.4 3', 'r 3.9 2.5 2', 'r 1 0.3 3',
  'r 1.8 1.3 1', 'd 1.2 1.8 0', 'r 1.5 2.5 2', 'r 0.7 2.4 1'];
const GEL_Q = ['b 1.4 2.2 3', 'b 1.8 3 2', 'd 1.5 2.1 1', 'b 2.3 1.4 0', 'd 1.9 0.2 5', 'b 2.1 0.6 2'];
const tireQ = (lignes, txt) => lignes.map((s, i) => { const [t, x, y, k] = s.split(' ');
  return Object.assign(C.P('P' + i, TYPE_Q[t], Number(x), Number(y), {etiq: txt[Number(k)]}), {lab: null}); });
const manuQ = ids => ids.map((ob, i) => ({id: 'a' + i, objId: ob, reseau: 'EU', obs: 'Anomalie fictive', preco: '', nc: true, st: 'retenue'}));
const DQ = {
  passes: () => ({el: tireQ(PASSES_Q, LONG_Q).concat([Rg('M1', 8, 1, 'Regard fictif M1', {dx: 0, dy: 1.5}), Rg('M2', 8.4, 1, 'Regard fictif M2', {dx: 0, dy: 1.5})]),
    anom: manuQ(['P0', 'P1'])}),
  gel: () => { const el = tireQ(GEL_Q, TXT_Q), o = C.index(el);
    return {el: el.concat([C.L('L0', 'tr', ['P5', 'P2'], o, {res: 'EU'}), C.L('L1', 'tr', ['P5', 'P3'], o, {res: 'EU'})].map(e => Object.assign(e, {lab: null})))}; },
  paires: () => ({el: [['P0', 0.1, 0.4, 'Regard fictif'], ['P1', 0.8, 1.1, 'R2'], ['P2', 1.8, 1.4, 'Regard fictif'], ['P3', 0.2, 1.9, 'Regard de visite fictif']]
    .map(([id, x, y, t]) => Rg(id, x, y, t, null))}),
  /* cas 1 de C1 (relecture de m181 ; projetR de vm/apercu.js) : regard P2 (2,5 ; 4,7) et grille P19 (4,5 ; 4,7), tracé L3 « Projet » de
     P19 à P2, étiquettes posées d'office ; à poser à 1/100 */
  projet: () => { const pt = (id, t, x, y) => Object.assign(C.P(id, t, x, y, {meth: ['eau'], visitable: 'oui', cote: 'avant', tampon: 'fonte'}), {lab: null});
    const el = [pt('P2', 'regard', 2.5, 4.7), pt('P19', 'grille', 4.5, 4.7)];
    return {el: el.concat([Object.assign(C.L('L3', 'tr', ['P19', 'P2'], C.index(el), {res: 'EU', st: 'projet'}), {lab: null})])}; }
};
/* dessin injecté (anomalies saisies à la main : anom), 1/200, plan non tourné, sans positions propres (doc.plans ôté) */
async function poserQ(p, el, anom){
  await C.injecter(p, {el, echelle: 200, mode: 'edl', anomManu: anom});
  await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rot = 0; S.vue.rot = 0; delete S.doc.plans; ed.synchroniser(); ed.redessiner(); });
  await C.pause(p, 300);
}
/* le bouton « Espacer » : présent, grisé, aria-label, title, texte ; null sans lui */
const espQ = p => p.evaluate(() => { const b = document.querySelector('.vc .vc-pp [data-pp="espacer"]');
  return b ? {dis: b.disabled, lab: b.getAttribute('aria-label'), title: b.getAttribute('title'), txt: b.textContent.trim()} : null; });
/* toucher (doigt) au centre du bouton pp de l'aperçu ; faux sans lui (rien n'est attendu : la copie d'avant m181 n'a pas « Espacer ») */
async function toucherQ(p, pp){
  const q = await centreDe(p, '.vc .vc-pp [data-pp="' + pp + '"]'); if (!q) return false;
  await p.touchscreen.tap(q.x, q.y); return true;
}
/* avant un « Espacer » : le résultat de VCroquis.espacerPlan sur le relevé de l'aperçu (S.pp.rel, à l'échelle S.pp.E) et son message,
   gardés dans la page avec ce relevé (window.__qM) ; rend le message, T0, les déplacés (clés) et le nombre de passes. Le clignotement noté
   par un guetterFin d'avant est oublié (ses rangs sont ceux d'un autre relevé) */
const modeleQ = p => p.evaluate(() => {
  if (window.__lFinMo) window.__lFinMo.disconnect(); window.__lFin = null;
  const s = window.__vcEd.etat.pp, V = window.VCroquis, res = V.espacerPlan(s.rel, s.E), cle = m => m.k + ':' + (m.k === 'bulle' ? m.cle : m.id);
  window.__qM = {res, rel0: s.rel, msg: V.messageEspacer(res)};
  return {msg: window.__qM.msg, T0: res.T0, N: res.N, K: res.K, dep: res.deplaces.map(d => cle(s.rel.marques[d.i])), passes: res.passes};
});
/* après « Espacer » : chaque étiquette, texte ou bulle de la page 1 du relevé de l'aperçu comparé à sa place du modèle (window.__qM : les
   déplacés à leur place nouvelle, les autres à celle du relevé d'avant) : le plus grand écart (mm ; NaN s'il en manque une coordonnée),
   les manquantes, celles en trop, celles qui ont bougé de plus de 0,3 mm depuis le relevé d'avant, et les figées (posées d'office, écrites
   par appliquerEspacer sans être déplacées : lab ou bulle avec ecart, hors des déplacés) avec leur rang dans le relevé */
const placesQ = p => p.evaluate(() => {
  const S = window.__vcEd.etat, s = S.pp, M = window.__qM, cle = m => m.k + ':' + (m.k === 'bulle' ? m.cle : m.id);
  const vue = m => m.page === 1 && (m.k === 'etiq' || m.k === 'tx' || m.k === 'bulle'), mod = {}, av = {}, vus = {}, trop = [], bouge = [], rang = {};
  M.rel0.marques.forEach(m => { if (vue(m)){ mod[cle(m)] = [m.cx, m.cy]; av[cle(m)] = [m.cx, m.cy]; } });
  const dep = M.res.deplaces.map(d => { const c = cle(M.rel0.marques[d.i]); mod[c] = [d.cx, d.cy]; return c; });
  let e = 0;
  s.rel.marques.forEach((m, i) => {
    if (!vue(m)) return; const c = cle(m), x = mod[c]; if (!x){ trop.push(c); return; }
    vus[c] = true; rang[c] = i; e = Math.max(e, Math.hypot(m.cx - x[0], m.cy - x[1]));
    if (Math.hypot(m.cx - av[c][0], m.cy - av[c][1]) > 0.3) bouge.push(c);
  });
  const ecarts = [];
  S.doc.el.forEach(x => { if (x.lab && x.lab.ecart) ecarts.push('etiq:' + x.id); });
  (S.doc.anomManu || []).forEach(a => { if (a.bulle && a.bulle.ecart) ecarts.push('bulle:' + a.id); });
  return {e, n: Object.keys(vus).length, manque: Object.keys(mod).filter(c => !vus[c]), trop, dep, bouge, figes: ecarts.filter(c => dep.indexOf(c) < 0), rang,
    flash: window.__lFin && window.__lFin.flash ? window.__lFin.flash.map(i => cle(s.rel.marques[i])) : null};
});
/* durée du prochain toast : du texte posé à la classe « on » ôtée (performance.now) ; dureeQ l'attend (8 s au plus) et la rend, -1 sinon */
const guetterToastQ = p => p.evaluate(() => {
  const t = document.querySelector('.vc .vc-toast'), q = window.__qToast = {txt: null, t0: 0, t1: 0};
  if (window.__qToastMo) window.__qToastMo.disconnect();
  const mo = window.__qToastMo = new MutationObserver(L => L.forEach(r => {
    if (r.type === 'childList' && r.addedNodes.length){ q.txt = t.textContent.trim(); q.t0 = performance.now(); q.t1 = 0; }
    else if (r.type === 'attributes' && q.t0 && !q.t1 && !t.classList.contains('on')) q.t1 = performance.now();
  }));
  mo.observe(t, {childList: true, attributes: true, attributeFilter: ['class']});
});
async function dureeQ(p){
  const ok = await attendreQue(p, () => !!window.__qToast && window.__qToast.t1 > 0, null, 8000);
  return ok ? p.evaluate(() => { window.__qToastMo.disconnect(); return Math.round(window.__qToast.t1 - window.__qToast.t0); }) : -1;
}
const memesQ = (a, b) => a.length === b.length && a.slice().sort().join() === b.slice().sort().join();
/* barre de l'aperçu à la taille de la fenêtre : chaque bouton visible des barres du haut et du bas dans la surcouche et dans la fenêtre,
   son centre à lui (elementFromPoint : rien ne le cache), son texte entier (scrollWidth, scrollHeight ; son libellé dans sa boîte), aucun
   recouvrement de plus de 0,5 px avec un autre bouton, le titre ou le compteur ; rend les défauts, les boutons et le nombre de lignes de
   la barre du haut */
const barreQ = p => p.evaluate(() => {
  const o = document.querySelector('.vc .vc-pp'), ro = o.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight, h = o.querySelector('.vc-pp-haut');
  const B = Array.from(o.querySelectorAll('.vc-pp-haut button, .vc-pp-bas button')).filter(b => b.offsetParent !== null)
    .map(b => ({n: b.dataset.pp + (b.dataset.v ? '/' + b.dataset.v : ''), b, r: b.getBoundingClientRect()}));
  const autres = ['.vc-pp-titre', '.vc-pp-compte'].map(s => o.querySelector(s)).filter(e => e && e.offsetParent !== null).map(e => ({n: e.className, r: e.getBoundingClientRect()}));
  const sur = (a, c) => Math.min(a.right, c.right) - Math.max(a.left, c.left) > 0.5 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 0.5;
  const ko = [];
  B.forEach((a, i) => {
    const r = a.r;
    if (r.width < 1 || r.height < 1) ko.push(a.n + ' sans taille');
    if (r.left < Math.max(ro.left, 0) - 0.5 || r.right > Math.min(ro.right, W) + 0.5 || r.top < Math.max(ro.top, 0) - 0.5 || r.bottom > Math.min(ro.bottom, H) + 0.5) ko.push(a.n + ' hors de la surcouche');
    const e = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2);
    if (!e || e.closest('button') !== a.b) ko.push(a.n + ' caché par ' + (e ? e.tagName.toLowerCase() + (e.closest('[data-pp]') ? '[' + e.closest('[data-pp]').dataset.pp + ']' : '') : 'rien'));
    if (a.b.scrollWidth > a.b.clientWidth + 1 || a.b.scrollHeight > a.b.clientHeight + 1) ko.push(a.n + ' coupé (' + a.b.scrollWidth + ' > ' + a.b.clientWidth + ')');
    const sp = a.b.querySelector('span');
    if (sp){ const q = sp.getBoundingClientRect(); if (q.left < r.left - 0.5 || q.right > r.right + 0.5 || q.top < r.top - 0.5 || q.bottom > r.bottom + 0.5) ko.push(a.n + ' : libellé coupé'); }
    B.slice(i + 1).forEach(c => { if (sur(r, c.r)) ko.push(a.n + ' sur ' + c.n); });
    autres.forEach(c => { if (sur(r, c.r)) ko.push(a.n + ' sur ' + c.n); });
  });
  return {ko, n: B.length, noms: B.map(a => a.n), lignes: new Set(B.filter(a => h.contains(a.b)).map(a => Math.round(a.r.top))).size};
});
async function espacer(){
  const A = await croquisNeuf(), p = A.p;
  let q2 = null;
  try {
    await controle('q1 : « Espacer » (A18) dans la barre du haut, entre « Rétablir » et « PDF » (ordre du DOM), aria-label et title « ' + LIB_ESP + ' », texte « Espacer », une icône ; Tab de lui va à « PDF », Maj+Tab y revient ; à 1280 × 800 et à 600 × 500, sans et avec les puces de plan d\'un dossier à projet : visible, ni caché, ni coupé, ni superposé à un autre bouton, au titre ou au compteur', async () => {
      const ko = [], vus = [];
      for (const projet of [false, true]){
        await fermerApercu(p); await p.setViewportSize({width: 1280, height: 800}); await C.pause(p, 300);
        await poserQ(p, DQ.paires().el.concat(projet ? [Rg('Z', 8, 4, null, undefined, 'projet')] : []));
        await ouvrirApercu(p);
        const b = await p.evaluate(() => { const o = document.querySelector('.vc .vc-pp'), e = o.querySelector('[data-pp="espacer"]'), h = o.querySelector('.vc-pp-haut');
          if (!e) return null;
          const sib = x => x && x.dataset ? x.dataset.pp || null : null;
          return {dans: h.contains(e), avant: sib(e.previousElementSibling), apres: sib(e.nextElementSibling), lab: e.getAttribute('aria-label'), title: e.getAttribute('title'),
            txt: e.textContent.trim(), type: e.type, svg: !!e.querySelector('svg'), dis: e.disabled, plan: !!o.querySelector('[data-pp="plan"]')}; });
        if (!b){ ko.push('pas de bouton « Espacer »'); break; }
        if (!b.dans || b.avant !== 'refaire' || b.apres !== 'pdf' || b.lab !== LIB_ESP || b.title !== LIB_ESP || b.txt !== 'Espacer' || b.type !== 'button' || !b.svg || b.dis || b.plan !== projet)
          ko.push((projet ? 'avec' : 'sans') + ' puces de plan : ' + JSON.stringify(b));
        await p.evaluate(() => document.querySelector('.vc .vc-pp [data-pp="espacer"]').focus());
        await p.keyboard.press('Tab'); const t1 = await p.evaluate(() => window.__ppT.foyer());
        await p.keyboard.press('Shift+Tab'); const t2 = await p.evaluate(() => window.__ppT.foyer());
        await p.evaluate(() => document.querySelector('.vc').focus());
        if (t1 !== 'pdf' || t2 !== 'espacer') ko.push('Tab : ' + t1 + ', Maj+Tab : ' + t2);
        for (const [w, h] of [[1280, 800], [600, 500]]){
          await p.setViewportSize({width: w, height: h}); await C.pause(p, 450);
          const r = await barreQ(p);
          if (r.ko.length || r.noms.indexOf('espacer') < 0) ko.push((projet ? 'avec' : 'sans') + ' puces, ' + w + ' × ' + h + ' : ' + (r.ko.length ? r.ko.join(', ') : 'pas de bouton « Espacer » visible'));
          vus.push((projet ? 'avec' : 'sans') + ' puces, ' + w + ' × ' + h + ' : ' + r.n + ' boutons, ' + r.lignes + ' ligne(s) en haut');
        }
      }
      await fermerApercu(p); await p.setViewportSize({width: 1280, height: 800}); await C.pause(p, 400);
      return [!ko.length, ko.length ? ko.join(' ; ') : vus.join(' ; ')];
    });
    await controle('q2 : un toucher sur « Espacer » (dessin passes : 24 regards, boîtes et descentes aux étiquettes posées d\'office, deux bulles posées d\'office, deux étiquettes placées à la main l\'une sur l\'autre) : un seul toast, messageEspacer du résultat de VCroquis.espacerPlan sur le relevé d\'avant, 4 s ; un pas ; le compteur jamais plus haut, les paires N et les coupes K du résultat ; chaque étiquette, bulle ou texte de la page 1 à sa place du modèle (1e-3 mm : les déplacés à la leur, les autres, figés compris, à celle d\'avant) ; S.pp.flash : les déplacés qui ont bougé de plus de 0,3 mm, entourés de bleu, puis plus rien', async () => {
      await fermerApercu(p);
      const d = DQ.passes(); await poserQ(p, d.el, d.anom);
      await ouvrirApercu(p); await noterToasts(p);
      if (!(await espQ(p))) return [false, 'pas de bouton « Espacer »'];
      const e0 = await etat(p), j0 = await docJ(p), m = await modeleQ(p);
      await guetterFin(p); await guetterToastQ(p);
      if (!(await toucherQ(p, 'espacer'))) return [false, 'pas de bouton « Espacer »'];
      const ok = await apresLacher(p, 1), e1 = await etat(p), l1 = await etatL(p), j1 = await docJ(p), t = await toastsNotes(p), P = await placesQ(p), f = await p.evaluate(() => window.__lFin);
      const vide = await attendreQue(p, () => { const s = window.__vcEd.etat.pp; return !!s && s.flash === null; }, null, 2000), duree = await dureeQ(p);
      q2 = {j0, j1, e0, e1, m};
      const ko = [], T0 = e0.nPaires + e0.nCoupes, T1 = e1.nPaires + e1.nCoupes;
      if (!ok || l1.pas !== 1 || l1.redo !== 0 || l1.annuler !== false || j1 === j0) ko.push('pas : ' + ok + ', ' + l1.pas + '/' + l1.redo + ', « Annuler » grisé ' + l1.annuler + ', dossier ' + (j1 === j0 ? 'inchangé' : 'changé'));
      if (t.length !== 1 || t[0] !== m.msg) ko.push('toasts ' + JSON.stringify(t) + ' au lieu de « ' + m.msg + ' »');
      if (!(duree >= 3850 && duree <= 4600)) ko.push('toast affiché ' + duree + ' ms');
      if (m.T0 !== T0 || !(T1 <= T0) || e1.nPaires !== m.N || e1.nCoupes !== m.K || !m.dep.length || !(T1 > 0)) ko.push('compteur ' + T0 + ' → ' + T1 + ' (' + e1.compte + ') ; résultat T0 ' + m.T0 + ', N ' + m.N + ', K ' + m.K + ', ' + m.dep.length + ' déplacés');
      if (!(P.e <= 1e-3) || P.manque.length || P.trop.length) ko.push('modèle : écart ' + P.e + ' mm, manquantes ' + P.manque.join(' ') + ', en trop ' + P.trop.join(' '));
      if (!P.bouge.length || P.bouge.some(c => P.dep.indexOf(c) < 0) || !f || !f.flash || !memesQ(P.flash || [], P.bouge) || f.bleu.some(n => !(n > 0)) || !vide)
        ko.push('clignotement ' + JSON.stringify(P.flash) + ', bougé ' + P.bouge.join(' ') + ', bleu ' + (f ? JSON.stringify(f.bleu) : '-') + ', vidé ' + vide);
      return [!ko.length, ko.length ? ko.join(' ; ') : m.dep.length + ' déplacés en ' + m.passes + ' passes, figés ' + (P.figes.join(' ') || 'aucun') + ' ; compteur « ' + e0.compte + ' » → « ' + e1.compte + ' » ; toast « ' + t[0] + ' », ' + duree + ' ms ; ' + P.n + ' marques au modèle (écart ' + P.e.toExponential(1) + ' mm), ' + P.bouge.length + ' clignotent'];
    });
    await controle('q3 : un seul « Annuler » défait « Espacer » : le dossier d\'avant (positions et figés), le compteur de départ, chaque marque à sa place d\'avant, « Annuler » grisé ; « Rétablir » le refait : le dossier d\'après et son compteur', async () => {
      if (!q2) return [false, 'q2 n\'a pas abouti'];
      const ko = [];
      await bouton(p, 'annuler');
      const ok0 = await attendreQue(p, () => { const s = window.__vcEd.etat.pp; return !!s && s.pas === 0 && s.redo === 1; }, null, 4000); await attendre(p);
      /* chaque étiquette, texte ou bulle de la page 1 à sa place du relevé d'avant « Espacer » (NaN pour une marque inconnue) */
      const ja = await docJ(p), ea = await etat(p), la = await etatL(p), ma = await p.evaluate(() => { const s = window.__vcEd.etat.pp, M = window.__qM, cle = m => m.k + ':' + (m.k === 'bulle' ? m.cle : m.id);
        const vue = m => m.page === 1 && (m.k === 'etiq' || m.k === 'tx' || m.k === 'bulle'), av = {}; M.rel0.marques.forEach(m => { if (vue(m)) av[cle(m)] = [m.cx, m.cy]; });
        let e = 0, n = 0; s.rel.marques.forEach(m => { if (!vue(m)) return; const x = av[cle(m)]; n++; e = x ? Math.max(e, Math.hypot(m.cx - x[0], m.cy - x[1])) : NaN; });
        return {e: n === Object.keys(av).length ? e : NaN, n}; });
      if (!ok0 || ja !== q2.j0 || ea.nPaires !== q2.e0.nPaires || ea.nCoupes !== q2.e0.nCoupes || la.annuler !== true || la.refaire !== false || !(ma.e <= 1e-9))
        ko.push('« Annuler » : ' + ok0 + ', dossier ' + (ja === q2.j0 ? 'd\'avant' : ja === q2.j1 ? 'd\'après' : 'autre') + ', compteur « ' + ea.compte + ' » (départ « ' + q2.e0.compte + ' »), boutons ' + la.annuler + '/' + la.refaire + ', places ' + ma.e);
      await bouton(p, 'refaire');
      const ok1 = await attendreQue(p, () => { const s = window.__vcEd.etat.pp; return !!s && s.pas === 1 && s.redo === 0; }, null, 4000); await attendre(p);
      const jr = await docJ(p), er = await etat(p), P = await placesQ(p);
      if (!ok1 || jr !== q2.j1 || er.nPaires !== q2.e1.nPaires || er.nCoupes !== q2.e1.nCoupes || !(P.e <= 1e-3)) ko.push('« Rétablir » : ' + ok1 + ', dossier ' + (jr === q2.j1 ? 'd\'après' : 'autre') + ', compteur « ' + er.compte + ' », modèle ' + P.e);
      return [!ko.length, ko.length ? ko.join(' ; ') : 'compteur « ' + ea.compte + ' » puis « ' + er.compte + ' », ' + ma.n + ' marques à leur place d\'avant'];
    });
    await controle('q4 : « Espacer » grisé quand T = 0 (dès l\'ouverture d\'un dessin sans chevauchement ; après un « Espacer » qui les ôte tous, dessin gel), son aria-label et son title « ' + LIB_ESP0 + ' », son texte « Espacer » ; grisé pendant un calcul (aria-busy, après « Annuler »), où un clic forcé n\'écrit rien ; le libellé normal dès que T > 0', async () => {
      const ko = [], ok = b => !!b && b.txt === 'Espacer', dit = b => b ? (b.dis ? 'grisé' : 'actif') + ', « ' + b.lab + ' » / « ' + b.title + ' »' : 'absent';
      await fermerApercu(p); await poserQ(p, D.aucun()); await ouvrirApercu(p);
      const e0 = await etat(p), b0 = await espQ(p);
      if (!ok(b0) || !b0.dis || b0.lab !== LIB_ESP0 || b0.title !== LIB_ESP0 || e0.nPaires + e0.nCoupes !== 0) ko.push('sans chevauchement : ' + dit(b0) + ', compteur « ' + e0.compte + ' »');
      await fermerApercu(p); const g = DQ.gel(); await poserQ(p, g.el); await ouvrirApercu(p);
      const e1 = await etat(p), b1 = await espQ(p);
      if (!ok(b1) || b1.dis || b1.lab !== LIB_ESP || b1.title !== LIB_ESP || !(e1.nPaires + e1.nCoupes > 0)) ko.push('gel à l\'ouverture : ' + dit(b1) + ', compteur « ' + e1.compte + ' »');
      if (!b1) return [false, ko.join(' ; ')];
      await toucherQ(p, 'espacer'); const pas1 = await apresLacher(p, 1);
      const e2 = await etat(p), b2 = await espQ(p);
      if (!pas1 || !ok(b2) || !b2.dis || b2.lab !== LIB_ESP0 || b2.title !== LIB_ESP0 || e2.nPaires + e2.nCoupes !== 0) ko.push('gel espacé : pas ' + pas1 + ', ' + dit(b2) + ', compteur « ' + e2.compte + ' »');
      /* « Annuler » : le calcul qui suit ; pendant qu'aria-busy vaut true, le bouton est grisé, et un clic forcé (disabled ôté un instant)
         n'écrit rien et ne fait aucun pas */
      await p.evaluate(() => {
        const o = document.querySelector('.vc .vc-pp'), b = o.querySelector('[data-pp="espacer"]'), S = window.__vcEd.etat, r = window.__qBusy = {vus: [], force: null};
        const mo = window.__qBusyMo = new MutationObserver(() => {
          if (o.getAttribute('aria-busy') !== 'true') return;
          r.vus.push(b.disabled);
          if (!r.force){ const d0 = JSON.stringify(S.doc), p0 = S.pp.pas, u0 = S.undo.length; b.disabled = false; b.click(); b.disabled = true;
            r.force = {doc: JSON.stringify(S.doc) === d0, pas: S.pp.pas === p0, undo: S.undo.length === u0}; }
        });
        mo.observe(o, {attributes: true, attributeFilter: ['aria-busy']});
      });
      await bouton(p, 'annuler');
      const pas0 = await attendreQue(p, () => { const s = window.__vcEd.etat.pp; return !!s && s.pas === 0 && s.redo === 1; }, null, 4000); await attendre(p);
      const r = await p.evaluate(() => { window.__qBusyMo.disconnect(); return window.__qBusy; }), e3 = await etat(p), b3 = await espQ(p), l3 = await etatL(p);
      if (!pas0 || !r.vus.length || r.vus.some(v => v !== true) || !r.force || !r.force.doc || !r.force.pas || !r.force.undo || l3.pas !== 0 || l3.redo !== 1)
        ko.push('pendant le calcul : grisé ' + JSON.stringify(r.vus) + ', clic forcé ' + JSON.stringify(r.force) + ', pas ' + l3.pas + '/' + l3.redo);
      if (!ok(b3) || b3.dis || b3.lab !== LIB_ESP || b3.title !== LIB_ESP || e3.nPaires + e3.nCoupes !== e1.nPaires + e1.nCoupes) ko.push('après « Annuler » : ' + dit(b3) + ', compteur « ' + e3.compte + ' »');
      return [!ko.length, ko.length ? ko.join(' ; ') : 'sans chevauchement : ' + dit(b0) + ' ; gel : « ' + e1.compte + ' », ' + dit(b1) + ', puis « ' + e2.compte + ' », ' + dit(b2) + ' ; pendant le calcul : grisé ' + r.vus.length + ' fois, clic forcé sans effet ; après « Annuler » : ' + dit(b3)];
    });
    await controle('q5 : rien à déplacer (deux étiquettes placées à la main l\'une sur l\'autre) : « Espacer » actif, un toucher : le toast « ' + MAIN_ESP + ' » seul, rien d\'écrit, aucun pas, aucun calcul, « Annuler » toujours grisé', async () => {
      await fermerApercu(p); await poserQ(p, D.un()); await ouvrirApercu(p); await noterToasts(p);
      const b = await espQ(p); if (!b) return [false, 'pas de bouton « Espacer »'];
      const j0 = await docJ(p), e0 = await etat(p), u0 = await p.evaluate(() => { window.__qRel = window.__vcEd.etat.pp.rel; return window.__vcEd.etat.undo.length; });
      await toucherQ(p, 'espacer'); await C.pause(p, 600);
      const t = await toastsNotes(p), j1 = await docJ(p), l = await etatL(p), r = await p.evaluate(() => ({meme: window.__vcEd.etat.pp.rel === window.__qRel, undo: window.__vcEd.etat.undo.length}));
      return [!b.dis && t.length === 1 && t[0] === MAIN_ESP && j1 === j0 && l.pas === 0 && l.redo === 0 && l.annuler === true && r.meme && !l.calcul && l.busy !== 'true' && r.undo === u0,
        'bouton ' + (b.dis ? 'grisé' : 'actif') + ', compteur « ' + e0.compte + ' », toasts ' + JSON.stringify(t) + ', dossier ' + (j1 === j0 ? 'inchangé' : 'changé') + ', pas ' + l.pas + '/' + l.redo + ', « Annuler » grisé ' + l.annuler + ', relevé ' + (r.meme ? 'gardé' : 'recalculé')];
    });
    await controle('q6 : état des lieux d\'un dossier à projet : au premier « Espacer » de l\'ouverture, le toast finit par « Le plan d\'avant-projet garde ses places. », 5 s ; doc.plans.avp garde la place d\'office de chaque élément écrit ({auto: true}) ; le PDF de l\'avant-projet (sortie(\'pdfAvp\') espionnée) reste le même, ordre pour ordre ; après « Annuler », un nouvel « Espacer » de la même ouverture : son message seul, l\'avant-projet toujours le même', async () => {
      await fermerApercu(p);
      await poserQ(p, DQ.paires().el.concat([Rg('Z', 8, 4, null, undefined, 'projet')]));
      await ouvrirApercu(p); await noterToasts(p);
      if (!(await espQ(p))) return [false, 'pas de bouton « Espacer »'];
      const ko = [], avp = () => p.evaluate(() => { const T = window.__ppT; T.sortieEspionnee('pdfAvp'); return T.ecart(T.avp0, T.dernierLivrable); });
      const n0 = await p.evaluate(() => { const T = window.__ppT; T.sortieEspionnee('pdfAvp'); T.avp0 = T.dernierLivrable; return T.avp0.length; });
      const m1 = await modeleQ(p); await guetterToastQ(p);
      await toucherQ(p, 'espacer'); const ok1 = await apresLacher(p, 1);
      const t1 = await toastsNotes(p), pl = await plansDe(p), P = await placesQ(p), ec1 = await avp(), d1 = await dureeQ(p);
      const ecrits = P.dep.concat(P.figes), gel = ecrits.filter(c => { const [k, id] = c.split(':'), q = pl && pl.avp ? (k === 'bulle' ? pl.avp.bulle : pl.avp.lab) : null; return !q || !egalK(q[id], {auto: true}); });
      if (!ok1 || t1.length !== 1 || t1[0] !== m1.msg + GEL_ESP) ko.push('premier « Espacer » : pas ' + ok1 + ', toasts ' + JSON.stringify(t1) + ' (message « ' + m1.msg + ' »)');
      if (!(d1 >= 4850 && d1 <= 5600)) ko.push('toast du gel affiché ' + d1 + ' ms');
      if (!m1.dep.length || gel.length) ko.push('gel : ' + jsK(pl) + ' pour ' + ecrits.join(' '));
      if (ec1) ko.push('avant-projet changé : ' + ec1);
      await bouton(p, 'annuler');
      const ok2 = await attendreQue(p, () => { const s = window.__vcEd.etat.pp; return !!s && s.pas === 0 && s.redo === 1; }, null, 4000); await attendre(p);
      await noterToasts(p); const m2 = await modeleQ(p);
      await toucherQ(p, 'espacer'); const ok3 = await apresLacher(p, 1);
      const t2 = await toastsNotes(p), ec2 = await avp();
      if (!ok2 || !ok3 || t2.length !== 1 || t2[0] !== m2.msg) ko.push('second « Espacer » : annulé ' + ok2 + ', pas ' + ok3 + ', toasts ' + JSON.stringify(t2));
      if (ec2) ko.push('avant-projet changé au second : ' + ec2);
      return [!ko.length, ko.length ? ko.join(' ; ') : 'toasts « ' + t1[0] + ' » (' + d1 + ' ms) puis « ' + t2[0] + ' » ; gel ' + jsK(pl) + ' ; avant-projet : ' + n0 + ' ordres identiques'];
    });
    await controle('q7 : le PDF imprime le modèle (dessin passes) : après « Espacer », sortie(\'pdfEdl\') espionnée donne les ordres de la page 1 relevés par l\'aperçu (nombres à 1e-9), et les textes de chaque élément déplacé ou figé (au moins un figé) à moins de 0,05 mm de ceux de l\'aperçu', async () => {
      await fermerApercu(p);
      const d = DQ.passes(); await poserQ(p, d.el, d.anom); await ouvrirApercu(p);
      if (!(await espQ(p))) return [false, 'pas de bouton « Espacer »'];
      await modeleQ(p);
      await toucherQ(p, 'espacer'); const ok = await apresLacher(p, 1);
      const P = await placesQ(p), n = await p.evaluate(() => window.__ppT.sortieEspionnee('pdfEdl')), ec = await p.evaluate(() => window.__ppT.ecartApercuLivrable());
      const ko = [], vus = [];
      for (const c of P.dep.concat(P.figes)){ const e = P.rang[c] === undefined ? -1 : await ecartTextes(p, P.rang[c]); vus.push(e); if (!(e >= 0 && e <= 0.05)) ko.push(c + ' : ' + e); }
      return [ok && n === 1 && !ec && P.figes.length >= 1 && !ko.length && P.e <= 1e-3,
        'pas ' + ok + ', ' + n + ' document(s)' + (ec ? ', écart ' + ec : ', ordres identiques') + ' ; ' + P.dep.length + ' déplacés, figés ' + (P.figes.join(' ') || 'aucun') + ' ; textes à ' + Math.max(...vus.concat([0])).toFixed(4) + ' mm au plus' + (ko.length ? ' ; ' + ko.join(', ') : '')];
    });
    await controle('q8 : constat signé dans l\'application (geste « c-lock ») : « Espacer » dans l\'aperçu de son croquis ne change ni le constat signé ni ce que son PDF dessine', async () => {
      await fermerApercu(p);
      await poserQ(p, DQ.paires().el);
      await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
      await C.fermerCroquis(p);
      await p.evaluate(() => { const v = window.__VT.S.visites[0]; v.statut = 'visitee'; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
      await p.waitForSelector('[data-act="c-concl"]'); await C.pause(p, 600);
      const sig = await p.evaluate(async s => { const T = window.__VT, v = T.S.visites[0], res = await T.vcResume(v); if (res) T.constatDepuisCroquis(v, res, false);
        const c = v.constat; if (!c) return {signe: false, constat: 'absent'};
        c.sigTech = s; await T.ACTIONS['c-lock'](); return {signe: !!c.signeLe, fige: !!c.fige}; }, SIG_FICTIVE);
      if (!sig.signe || !sig.fige) return [false, 'constat non signé : ' + JSON.stringify(sig)];
      const lire = () => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; return {c: JSON.stringify(v.constat), d: JSON.stringify(T.constatPourDessin(v, T.anomsOf(v.id)))}; });
      const av = await lire();
      await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; }); await p.waitForSelector('[data-act="vc-ouvrir"]');
      await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400);
      const lab0 = await labDe(p, 'P1');
      await ouvrirApercu(p);
      if (!(await espQ(p))){ await fermerApercu(p); return [false, 'pas de bouton « Espacer »']; }
      await toucherQ(p, 'espacer');
      const ok = await apresLacher(p, 1), lab1 = await labDe(p, 'P1');
      await fermerApercu(p);
      await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 600);
      await C.fermerCroquis(p);
      const ap = await lire();
      return [ok && !egalK(lab0, lab1) && !!lab1 && lab1.ecart === true && ap.c === av.c && ap.d === av.d,
        '« Espacer » ' + (ok ? 'suivi' : 'non suivi') + ', étiquette de P1 ' + jsK(lab0) + ' → ' + jsK(lab1) + ', constat ' + (ap.c === av.c ? 'intact' : 'changé') + ', dessin du constat ' + (ap.d === av.d ? 'intact' : 'changé')];
    });
    erreurs(A, 'q9 : « Espacer »');
  } finally { await A.fermer(); }
}
/* q10 et q11 (C1 de la relecture de m181), dans un navigateur à part : sur l'avant-projet, la place posée par « Espacer » de l'étiquette d'un
   élément « Projet » est une valeur propre (doc.plans.avp.lab). Les gestes de l'écran du croquis qui écrivent cette seule étiquette l'ôtent
   (oterEspacerProjet) : le glissé (outil « main »), « Affichée » et « Replacer » de sa fiche. « Replacer toutes les étiquettes » des
   Réglages la garde, comme les places posées des étiquettes des éléments existants (A13 ; M5 de la seconde relecture de m181), et son
   toast le dit */
async function espacerProjet(){
  const A = await croquisNeuf(), p = A.p;
  try {
    await controle('q10 : avant-projet d\'un dossier à projet (cas 1 de C1, 1/100) : « Espacer » écrit la place de l\'étiquette du tracé « Projet » L3 dans doc.plans.avp.lab (ecart), et celle d\'au moins une étiquette d\'un élément existant, e.lab ne change pas ; à l\'écran du croquis, « Affichée » (masquer) et « Replacer » de la fiche de L3 et le glissé de son étiquette (outil « main ») l\'ôtent, l\'avant-projet imprime e.lab ; « Replacer toutes les étiquettes » des Réglages la garde, comme les places des éléments existants (A13), avec le toast long ; chaque fois, « Annuler » rend l\'état d\'après « Espacer »', async () => {
      await poserQ(p, DQ.projet().el);
      await p.evaluate(() => { const ed = window.__vcEd; ed.etat.doc.echelle = 100; ed.synchroniser(); ed.redessiner(); }); await C.pause(p, 200);
      await ouvrirApercu(p);
      await bouton(p, 'plan', 'avp'); await attendreQue(p, () => { const S = window.__vcEd.etat; return S.pp && S.pp.mode === 'avp' && !S.pp.calcul; }); await attendre(p);
      const b = await espQ(p);
      if (!b || b.dis){ await fermerApercu(p); return [false, 'bouton « Espacer » ' + (b ? 'grisé' : 'absent')]; }
      await toucherQ(p, 'espacer'); const ok = await apresLacher(p, 1);
      const pl = await plansDe(p), lab0 = await labDe(p, 'L3'), t0 = pl && pl.avp && pl.avp.lab ? pl.avp.lab : {}, v = t0.L3 || null;
      /* places posées par « Espacer » des étiquettes des éléments existants (P2, P19) : des valeurs propres, qu'aucun de ces gestes ne change */
      const autres = {}; Object.keys(t0).filter(k => k !== 'L3').sort().forEach(k => { autres[k] = t0[k]; });
      await fermerApercu(p);
      const ko = [];
      if (!ok || !v || v.ecart !== true || v.main || lab0 !== null) ko.push('« Espacer » : pas ' + ok + ', place ' + jsK(v) + ', e.lab ' + jsK(lab0));
      if (!Object.keys(autres).length) ko.push('« Espacer » n\'a posé l\'étiquette d\'aucun élément existant (' + jsK(t0) + ')');
      const etatL3 = () => p.evaluate(() => { const d = window.__vcEd.etat.doc, e = d.el.filter(x => x.id === 'L3')[0], t = d.plans && d.plans.avp && d.plans.avp.lab, o = {};
        Object.keys(t || {}).filter(k => k !== 'L3').sort().forEach(k => { o[k] = t[k]; });
        return JSON.parse(JSON.stringify({place: t && t.L3 ? t.L3 : null, lab: e.lab, avp: window.VCroquis.labPlan(d, e, 'avp'), autres: o})); });
      const clic = q => p.evaluate(q => { const x = document.querySelector(q); if (!x || x.disabled) return false; x.click(); return true; }, q);
      /* nom : le geste ; fn : le fait (faux : bouton ou étiquette introuvable) ; garde : la place reste (repose d'office, A13), e.lab est
         posée d'office ; sinon elle est ôtée et l'avant-projet imprime e.lab (masquée pour « masquer », à la main pour « glisser ») ; puis
         « Annuler » */
      const geste = async (nom, fn, garde) => {
        if (!(await fn())) ko.push(nom + ' : geste impossible (bouton ou étiquette introuvable)');
        await C.pause(p, 250);
        const a = await etatL3();
        await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 250);
        const r = await etatL3();
        if (!egalK(a.autres, autres)) ko.push(nom + ' : places des éléments existants ' + jsK(a.autres));
        if (garde ? !egalK(a.place, v) || !egalK(a.avp, v) || !a.lab || typeof a.lab.dx !== 'number' || !!a.lab.main
          : a.place || !egalK(a.avp, a.lab) || !a.lab || (nom === 'masquer' ? !a.lab.off : typeof a.lab.dx !== 'number' || (nom === 'glisser') !== (a.lab.main === true))) ko.push(nom + ' : ' + jsK(a));
        if (!egalK(r.place, v) || r.lab !== null || !egalK(r.avp, v) || !egalK(r.autres, autres)) ko.push(nom + ', « Annuler » : ' + jsK(r));
        return a;
      };
      const fiche = async a => { await p.evaluate(() => window.__vcEd.selectionner('L3')); await C.pause(p, 300); return clic('.vc .vc-pcorps button[data-a="' + a + '"]'); };
      const a1 = await geste('masquer', () => fiche('etiqOnOff'));
      const a2 = await geste('replacer', () => fiche('etiqReplacer'));
      const LONG = 'Étiquettes replacées ; celles réglées dans l\'aperçu de l\'avant-projet gardent leur place sur ce plan.';
      let toast = null;
      const a3 = await geste('replacer toutes', async () => {
        await p.evaluate(() => { window.__vcEd.selectionner(null); window.__vcEd.ouvrirPanneau('reglages'); });
        await p.waitForSelector('.vc .vc-pcorps [data-a="replacerTout"]', {timeout: 3000}).catch(() => null);
        await noterToasts(p);
        const fait = await clic('.vc .vc-pcorps [data-a="replacerTout"]'); await C.pause(p, 200);
        const t = await toastsNotes(p); toast = t[t.length - 1] || '';
        return fait;
      }, true);
      if (toast !== LONG) ko.push('replacer toutes : toast « ' + toast + ' »');
      /* glissé au doigt de l'étiquette de L3 (M2 de la seconde relecture), outil « main », L3 choisi, la vue ajustée au dessin puis
         agrandie (« Zoom avant ») jusqu'à une étiquette de L3 d'au moins 90 px de large (à la vue de poserQ, l'écran ne dessine pas les
         étiquettes : moins de 6,5 px de haut) : d'un point de sa boîte (S.zones) à plus de 20 px de ses sommets et à plus de 16 px du
         milieu de son segment (poignées de cibleGlisser : 18 et 14 px), le plus loin d'elles, jusqu'à 30 px à droite et 40 px plus haut,
         les deux points sur le canevas (pas sous la fiche). m185 : le panneau des Réglages, ouvert par le geste d'avant, est d'abord
         fermé, pour ajuster la vue sur tout le canevas, comme avant (panneau ouvert, Ajuster cadre sur la partie qu'il ne cache pas, et
         « Zoom avant », centré sur le canevas jusqu'à m213, pousserait l'étiquette hors du plan) */
      let q = null;
      const a4 = await geste('glisser', async () => {
        await p.evaluate(() => { const ed = window.__vcEd; ed.choisirOutil({k: 'main'}); ed.selectionner(null); ed.ouvrirPanneau(null); ed.ajusterVue(); }); await C.pause(p, 200);
        await C.zoomerJusqua(p, () => p.evaluate(() => { const z = window.__vcEd.etat.zones.filter(z => z.type === 'etiq' && z.id === 'L3')[0]; return !!z && z.b[2] - z.b[0] >= 90; }));
        await p.evaluate(() => window.__vcEd.selectionner('L3')); await C.pause(p, 650);
        q = await p.evaluate(() => {
          const S = window.__vcEd.etat, z = S.zones.filter(z => z.type === 'etiq' && z.id === 'L3')[0], e = S.doc.el.filter(x => x.id === 'L3')[0];
          if (!z || !e) return null;
          const P = e.v.map(w => S.vue.ecran(w.x, w.y)), M = P.slice(1).map((c, k) => ({x: (c.x + P[k].x) / 2, y: (c.y + P[k].y) / 2}));
          const r = document.querySelector('.vc .vc-cv').getBoundingClientRect();
          const surCv = (x, y) => { const h = document.elementFromPoint(r.left + x, r.top + y); return !!h && h.classList.contains('vc-cv'); };
          let best = null, bd = 0;
          for (let x = Math.ceil(z.b[0]) + 2; x <= z.b[2] - 2; x += 2) for (let y = Math.ceil(z.b[1]) + 2; y <= z.b[3] - 2; y += 2){
            const d = Math.min(...P.map(c => Math.hypot(c.x - x, c.y - y) - 20), ...M.map(c => Math.hypot(c.x - x, c.y - y) - 16));
            if (d > bd && surCv(x, y) && surCv(x + 30, y - 40)){ bd = d; best = {x, y}; }
          }
          return best;
        });
        if (!q) return false;
        await C.glisserDoigtCv(p, q, {x: q.x + 30, y: q.y - 40});
        return true;
      });
      return [!ko.length, ko.join(' ; ') || ('place ' + jsK(v) + ', éléments existants ' + jsK(autres) + ' ; masquer : ' + jsK(a1.lab) + ', replacer : ' + jsK(a2.lab)
        + ', glisser (depuis ' + jsK(q) + ') : ' + jsK(a4.lab) + ' : place ôtée ; replacer toutes : place gardée, e.lab ' + jsK(a3.lab) + ', toast long ; « Annuler » rend l\'état d\'après « Espacer »')];
    });
    erreurs(A, 'q11 : « Espacer » et gestes de l\'écran du croquis');
  } finally { await A.fermer(); }
}

/* ---------- r : « Aperçu du plan » depuis la fiche du dossier (m197 ; réponse 11.3 b du 8 déc. au formulaire du 7 déc.) ---------- */
/* boutons de la carte « Croquis de terrain » de la fiche, dans l'ordre : « data-act | texte » ; null sans carte */
const carteR = p => p.evaluate(() => { const c = document.querySelector('.vc-card');
  return c ? Array.from(c.querySelectorAll('button')).map(b => b.dataset.act + ' | ' + b.textContent.replace(/\s+/g, ' ').trim()) : null; });
/* fiche du dossier rendue (sa carte du constat, présente même croquis désactivé) */
async function ficheR(p){
  await p.evaluate(() => { const v = window.__VT.S.visites[0]; location.hash = '#/e/' + v.etudeId + '/v/' + v.id; });
  await p.waitForSelector('.cst-card'); await C.pause(p, 300);
}
/* dessin de r (D.parcours : une paire et une coupe), enregistré, puis le croquis fermé : retour à la fiche */
async function planR(p){
  await dessin(p, D.parcours());
  await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
  await C.fermerCroquis(p); await p.waitForSelector('[data-act="vc-pdf"]', {timeout: 5000});
}
/* toucher « Aperçu du plan » de la fiche, puis la fin du calcul de l'aperçu */
async function apercuFiche(p){
  const b = await p.waitForSelector('[data-act="vc-apercu"]', {timeout: 2500}).catch(() => null);
  if (!b) throw new Error('pas de bouton « Aperçu du plan » sur la fiche');
  const q = await centreDe(p, '[data-act="vc-apercu"]'); await p.touchscreen.tap(q.x, q.y);
  await p.waitForSelector('#modal-root .vc .vc-pp', {timeout: 8000}); await attendre(p);
}
/* ce que montre l'aperçu (titre, compteurs, ligne d'info, échelle, bandeau, puces), à comparer entre la fiche et Sorties */
const montreR = p => p.evaluate(() => { const e = window.__ppT.etat(), t = document.querySelector('.vc .vc-pp-titre');
  return {titre: t ? t.textContent.trim() : null, compte: e.compte, info: e.info, echelle: e.echelle, bandeau: e.bandeau, plans: e.plans, zoom: e.zoom, reperes: e.reperesBtn,
    prec: e.prec, suiv: e.suiv, nPaires: e.nPaires, nCoupes: e.nCoupes, mode: e.pp && e.pp.mode, z: e.pp && e.pp.z}; });
/* éditeur, surcouche, S.pp, panneau, focus (« fermer » : le bouton « Fermer » de l'aperçu ; « editeur » : la racine .vc) et route */
const lieuR = p => p.evaluate(() => { const S = window.__vcEd && window.__vcEd.etat, a = document.activeElement, f = document.querySelector('.vc .vc-pp [data-pp="fermer"]');
  return {editeur: !!document.querySelector('#modal-root .vc'), surcouche: !!document.querySelector('.vc .vc-pp'), pp: !!(S && S.pp), panneau: S ? S.panneau : null,
    focus: f && a === f ? 'fermer' : a && a === document.querySelector('#modal-root .vc') ? 'editeur' : a ? a.tagName.toLowerCase() + (a.dataset && a.dataset.act ? '[' + a.dataset.act + ']' : '') : 'aucun',
    route: location.hash === '#/e/' + window.__VT.S.visites[0].etudeId + '/v/' + window.__VT.S.visites[0].id, bouton: !!document.querySelector('[data-act="vc-apercu"]')}; });
async function fiche(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await controle('r2 : dossier sans plan (« Commencer le croquis ») : pas de bouton « Aperçu du plan » (passe aussi avant m197)', async () => {
      const b = await carteR(p);
      return [!!b && b.join() === 'vc-ouvrir | Commencer le croquis', JSON.stringify(b)];
    });
    await C.ouvrirCroquis(p); await p.evaluate(outilsPage);
    await planR(p);
    await controle('r1 : dossier avec plan : « Ouvrir le croquis », « Aperçu du plan », « Plan PDF », dans cet ordre ; la loupe de la fiche (I.search) pour l\'aperçu', async () => {
      const b = await carteR(p), ic = await p.evaluate(() => { const s = document.querySelector('[data-act="vc-apercu"] svg'); return s ? s.innerHTML : ''; });
      return [!!b && b.join() === 'vc-ouvrir | Ouvrir le croquis,vc-apercu | Aperçu du plan,vc-pdf | Plan PDF' && /<circle cx="11" cy="11" r="6"/.test(ic), JSON.stringify(b) + ' ; icône ' + ic];
    });
    await controle('r4 : toucher « Aperçu du plan » de la fiche : l\'éditeur s\'ouvre sur l\'aperçu, focus sur « Fermer », même contenu que par Sorties (titre, compteurs, ordres du livrable) ; « Fermer » : l\'éditeur reste, focus sur lui ; « Retour » : la fiche', async () => {
      /* référence : « Ouvrir le croquis », puis l'aperçu par Sorties */
      await p.click('[data-act="vc-ouvrir"]'); await p.waitForFunction(() => window.__vcEd && window.__vcEd.doc() && !!document.querySelector('#modal-root .vc')); await C.pause(p, 300);
      await ouvrirApercu(p);
      const ref = await montreR(p), nRef = await p.evaluate(() => window.__ppT.garder('sortiesR'));
      await fermerApercu(p, 650); await C.fermerCroquis(p);
      const l0 = await lieuR(p);
      await apercuFiche(p);
      const l1 = await lieuR(p), m = await montreR(p), ecS = await p.evaluate(() => window.__ppT.ecartGarde('sortiesR'));
      const n = await p.evaluate(() => window.__ppT.sortieEspionnee('pdfEdl')), ecL = await p.evaluate(() => window.__ppT.ecartApercuLivrable());
      await fermerApercu(p, 650);
      const l2 = await lieuR(p);
      await C.fermerCroquis(p);
      const l3 = await lieuR(p), ko = [];
      if (!(l0.route && l0.bouton && !l0.editeur)) ko.push('avant : ' + JSON.stringify(l0));
      if (!(l1.editeur && l1.surcouche && l1.pp && l1.panneau === null && l1.focus === 'fermer')) ko.push('ouvert depuis la fiche : ' + JSON.stringify(l1));
      if (JSON.stringify(m) !== JSON.stringify(ref) || ref.titre !== 'Aperçu du plan' || !/chevauchement/.test(ref.compte || '') || ref.compte === 'Aucun chevauchement')
        ko.push('contenu : fiche ' + JSON.stringify(m) + ' / Sorties ' + JSON.stringify(ref));
      if (ecS || !(nRef > 50)) ko.push('ordres relevés : ' + (ecS || nRef + ' ordres'));
      if (n !== 1 || ecL) ko.push('livrable : ' + n + ' document(s)' + (ecL ? ', écart ' + ecL : ''));
      if (!(l2.editeur && !l2.surcouche && !l2.pp && l2.focus === 'editeur')) ko.push('après « Fermer » : ' + JSON.stringify(l2));
      if (!(!l3.editeur && l3.route && l3.bouton)) ko.push('après « Retour » : ' + JSON.stringify(l3));
      return [!ko.length, ko.join(' ; ') || ('compteur « ' + m.compte + ' », ' + nRef + ' ordres, ceux du livrable')];
    });
    await controle('r7 : jsPDF absent : depuis la fiche, le message de Sorties (« La bibliothèque PDF n\'est pas chargée »), pas de surcouche, l\'éditeur ouvert, focus sur lui', async () => {
      await p.evaluate(() => { window.__jspdf = window.jspdf; window.jspdf = undefined; });
      let r = null, l = null;
      try {
        const b = await p.waitForSelector('[data-act="vc-apercu"]', {timeout: 2500}).catch(() => null);
        if (!b) return [false, 'pas de bouton « Aperçu du plan » sur la fiche'];
        const q = await centreDe(p, '[data-act="vc-apercu"]'); await p.touchscreen.tap(q.x, q.y);
        await p.waitForSelector('#modal-root .vc', {timeout: 8000}); await C.pause(p, 300);
        r = await p.evaluate(() => ({toast: window.__ppT.toast(), surcouche: !!document.querySelector('.vc .vc-pp'), pp: !!window.__vcEd.etat.pp})); l = await lieuR(p);
      } finally { await p.evaluate(() => { window.jspdf = window.__jspdf; }); }
      await C.fermerCroquis(p);
      return [r.toast === 'La bibliothèque PDF n\'est pas chargée' && !r.surcouche && !r.pp && l.editeur && l.focus === 'editeur', JSON.stringify(r) + ' ; ' + JSON.stringify(l)];
    });
    await controle('r3 : croquis désactivé dans les Réglages : ni carte ni bouton « Aperçu du plan » sur la fiche ; réactivé : la carte et le bouton reviennent', async () => {
      const actif = async oui => {
        await p.evaluate(() => { location.hash = '#/reglages'; }); await p.waitForSelector('input[data-act="vc-actif"]');
        if (await p.$eval('input[data-act="vc-actif"]', x => x.checked) !== oui) await p.click('input[data-act="vc-actif"]');
        await p.waitForFunction(o => !!window.__VT.S.croq.actif === o, oui); await ficheR(p);
        return p.evaluate(() => ({carte: !!document.querySelector('.vc-card'), bouton: !!document.querySelector('[data-act="vc-apercu"]'), texte: document.body.innerText.indexOf('Aperçu du plan') >= 0}));
      };
      const sans = await actif(false), avec = await actif(true);
      return [!sans.carte && !sans.bouton && !sans.texte && avec.carte && avec.bouton, 'désactivé ' + JSON.stringify(sans) + ', réactivé ' + JSON.stringify(avec)];
    });
    await controle('r6 : largeur d\'un téléphone (400 px) : les trois boutons de la carte tiennent, entiers, sans se chevaucher ni défilement horizontal', async () => {
      await p.setViewportSize({width: 400, height: 800}); await ficheR(p); await C.pause(p, 300);
      const r = await p.evaluate(() => {
        const c = document.querySelector('.vc-card'), B = c ? Array.from(c.querySelectorAll('button')) : [], W = document.documentElement.clientWidth, R = B.map(b => b.getBoundingClientRect());
        return {actes: B.map(b => b.dataset.act).join(), W, sw: document.documentElement.scrollWidth, bsw: document.body.scrollWidth,
          dedans: R.every(q => q.left >= 0 && q.right <= W + 0.5), coupes: B.filter(b => b.scrollWidth > b.clientWidth + 1).length,
          chevauche: R.some((a, i) => R.some((b, j) => j > i && a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5))};
      });
      await p.setViewportSize({width: 1280, height: 800}); await C.pause(p, 300);
      return [r.actes === 'vc-ouvrir,vc-apercu,vc-pdf' && r.sw <= r.W && r.bsw <= r.W && r.dedans && !r.coupes && !r.chevauche, JSON.stringify(r)];
    });
    erreurs(A, 'r : fiche du dossier');
  } finally { await A.fermer(); }
}
/* r5, dans un navigateur à part (la première ouverture de l'aperçu depuis le chargement : son astuce) : dossier au constat signé */
async function ficheSigne(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p); await p.evaluate(outilsPage);
    await planR(p);
    await controle('r5 : constat signé : l\'aperçu s\'ouvre de même depuis la fiche, son astuce puis l\'avis du constat signé ; constat, signature et dessin du constat inchangés (mémoire et base)', async () => {
      await p.evaluate(() => { const v = window.__VT.S.visites[0]; v.statut = 'visitee'; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
      await p.waitForSelector('[data-act="c-concl"]'); await C.pause(p, 600);
      const sig = await p.evaluate(async s => { const T = window.__VT, v = T.S.visites[0], res = await T.vcResume(v); if (res) T.constatDepuisCroquis(v, res, false);
        const c = v.constat; if (!c) return {signe: false, constat: 'absent'};
        c.sigTech = s; await T.ACTIONS['c-lock'](); await T.flushSaves(); return {signe: !!c.signeLe, fige: !!c.fige}; }, SIG_FICTIVE);
      if (!sig.signe || !sig.fige) return [false, 'constat non signé : ' + JSON.stringify(sig)];
      const lire = () => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0], b = await T.DB.get('visites', v.id);
        return {c: JSON.stringify(v.constat), base: JSON.stringify(b && b.constat), d: JSON.stringify(T.constatPourDessin(v, T.anomsOf(v.id))), signe: v.constat.signeLe, sig: v.constat.sigTech}; });
      const av = await lire();
      await ficheR(p);
      /* messages de l'éditeur (son .vc-toast, gardé par l'hôte entre deux ouvertures), avec leur instant */
      await p.evaluate(() => { const t = window.__VT.VC.hote.querySelector('.vc-toast'), t0 = performance.now(); window.__rToasts = [];
        window.__rMo = new MutationObserver(() => window.__rToasts.push({t: Math.round(performance.now() - t0), x: t.textContent.trim()})); window.__rMo.observe(t, {childList: true}); });
      await apercuFiche(p);
      const l1 = await lieuR(p), pendant = await lire();
      const vu = await attendreQue(p, () => (window.__rToasts || []).some(x => /^Constat signé/.test(x.x)), null, 9000);
      const M = await p.evaluate(() => { window.__rMo.disconnect(); return window.__rToasts.slice(); });
      /* Échap (de l'hôte) ferme l'aperçu, l'éditeur reste ; « Retour » le ferme */
      await p.keyboard.press('Escape'); await p.waitForFunction(() => !document.querySelector('.vc .vc-pp'), null, {timeout: 3000}).catch(() => {}); await C.pause(p, 300);
      const l2 = await lieuR(p);
      await C.fermerCroquis(p);
      const ap = await lire(), ko = [];
      const iA = M.findIndex(x => x.x === 'Glissez une étiquette, une bulle ou un texte : le PDF l\'imprimera là.'), iS = M.findIndex(x => x.x === 'Constat signé : les anomalies modifiées ici n\'y figureront pas sans nouvelle signature.');
      if (!(l1.editeur && l1.surcouche && l1.pp && l1.focus === 'fermer')) ko.push('ouvert depuis la fiche : ' + JSON.stringify(l1));
      if (!vu || iA < 0 || iS < iA || M[iS].t - M[iA].t < 2500) ko.push('messages ' + JSON.stringify(M));
      if (!(l2.editeur && !l2.surcouche && !l2.pp)) ko.push('après Échap : ' + JSON.stringify(l2));
      ['c', 'base', 'd', 'signe', 'sig'].forEach(k => { if (pendant[k] !== av[k]) ko.push(k + ' changé à l\'ouverture'); if (ap[k] !== av[k]) ko.push(k + ' changé après la fermeture'); });
      return [!ko.length, ko.join(' ; ') || ('messages ' + JSON.stringify(M.map(x => x.t + ' ms : ' + x.x.slice(0, 22))) + ' ; constat intact')];
    });
    erreurs(A, 'r5 : constat signé');
  } finally { await A.fermer(); }
}

/* ---------- s : un texte libre est un obstacle des étiquettes posées d'office (m243), par les gestes ---------- */
async function texteObstacle(){
  const A = await C.ouvrir(), p = A.p; await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false}); await p.evaluate(outilsPage);
  const HAUT = {dx: 1.1673, dy: .3441}, DROITE = {dx: 1.2323, dy: 0}, pres = (q, a) => !!q && Math.abs(q.dx - a.dx) < 1e-3 && Math.abs(q.dy - a.dy) < 1e-3;
  /* place de l'étiquette du siphon, en mètres depuis son point : enregistrée, à l'écran (zone de toucher), au DXF */
  const places = () => p.evaluate(() => {
    const S = window.__vcEd.etat, V = window.VCroquis, d = JSON.parse(JSON.stringify(S.doc)), e = d.el.find(x => x.t === 'siphon_garage'), z = S.zones.find(q => q.type === 'etiq' && q.id === e.id), a = S.vue.ecran(e.x, e.y);
    const an = V.analyser(d, 'edl'), x = new TextDecoder('latin1').decode(V.ecrireDxf(d, an, V.anomaliesDoc(d, an))).split('\r\n'), o = {id: e.id, lab: e.lab, ecran: z ? {dx: ((z.b[0] + z.b[2]) / 2 - a.x) / S.vue.s, dy: (a.y - (z.b[1] + z.b[3]) / 2) / S.vue.s} : null};
    let q = null, t = null; for (let i = 0; i + 1 < x.length && !t; i += 2){ const c = x[i].trim(), v = x[i + 1]; if (c === '0'){ if (q && q['1'] === 'Siphon de garage') t = q; q = v === 'TEXT' ? {} : null; } else if (q && !(c in q)) q[c] = v; }
    o.dxf = t ? {dx: +t['10'] - e.x, dy: +t['20'] - e.y} : null; return o;
  });
  /* même place sur l'aperçu : la marque de l'étiquette dans son relevé, son ancre, l'échelle du plan */
  const surPlan = id => p.evaluate(id => { const S = window.__vcEd.etat, M = S.pp.rel.marques, i = M.findIndex(m => m.k === 'etiq' && m.id === id && m.page === 1), m = M[i], E = window.VCroquis.echellePlan(S.doc, 'edl');
    return m ? {dx: (m.cx - m.A.x) * E / 1000, dy: (m.A.y - m.cy) * E / 1000, i} : null; }, id);
  const mm = o => jsK(o && {dx: o.dx, dy: o.dy});
  try {
    let P = null, X = 0, Y = 0;
    await controle('s1 : texte libre « Garage » écrit, puis un siphon de garage posé à sa gauche : l\'étiquette « Siphon de garage » se pose au-dessus, pas sur le texte ; aperçu : « Aucun chevauchement »', async () => {
      const v0 = await C.vue(p); X = v0.cx; Y = v0.cy;
      await C.outil(p, {k: 'tx', pal: 'ann'}); await C.toucher(p, X, Y);
      const c = await p.waitForSelector('.vc .vc-modal input', {timeout: 5000}); await c.fill('Garage'); await c.press('Enter'); await C.pause(p, 500);
      await C.outil(p, {k: 'pt', t: 'siphon_garage', pal: 'eu'}); await C.toucher(p, X - 1.6, Y); await C.outil(p, {k: 'main'});
      await C.zoomerJusqua(p, async () => !!(await places()).ecran);   // l'écran ne dessine pas une étiquette trop petite
      P = await places(); await ouvrirApercu(p); const e = await etat(p);
      return [pres(P.lab, HAUT) && e.compte === 'Aucun chevauchement', 'place ' + mm(P.lab) + ', compteur « ' + e.compte + ' »'];
    });
    await controle('s2 : la même place à l\'écran, sur l\'aperçu, au PDF (sortie(\'pdfEdl\') espionnée : ordres de l\'aperçu) et au DXF', async () => {
      const a = await surPlan(P.id), n = await p.evaluate(() => window.__ppT.sortieEspionnee('pdfEdl')), ec = await p.evaluate(() => window.__ppT.ecartApercuLivrable()), t = await ecartTextes(p, a.i);
      return [[P.ecran, a, P.dxf].every(q => pres(q, HAUT)) && n > 0 && !ec && t >= 0 && t < 1e-9, 'écran ' + mm(P.ecran) + ', aperçu ' + mm(a) + ', DXF ' + mm(P.dxf) + ', PDF ' + (ec || 'pareil') + ' (' + n + ' ordres)'];
    });
    await controle('s3 : texte glissé plus loin dans l\'aperçu : l\'étiquette ne bouge pas ; « Replacer » la pose à droite, sa place écartée compte ; « Annuler » deux fois : le texte et l\'étiquette d\'avant ; « Replacer » la laisse au-dessus', async () => {
      const j0 = await docJ(p), m = (await marques(p)).find(q => q.k === 'tx'), c = cibleDans(m, [[0, 30], [0, -30], [30, 30], [-30, -30]]); if (!c) return [false, 'pas de cible'];
      await glisserVers(p, m, c); if (!(await apresLacher(p, 1))) return [false, 'glissé non compté'];
      const a = await surPlan(P.id); await toucherMarque(p, 'etiq', P.id); await boutonM(p, 'replacer'); const r = await apresLacher(p, 2), b = await surPlan(P.id), n = (await etat(p)).compte;
      await bouton(p, 'annuler'); await apresLacher(p, 1); await bouton(p, 'annuler'); await apresLacher(p, 0); const j1 = await docJ(p);
      await toucherMarque(p, 'etiq', P.id); await boutonM(p, 'replacer'); await C.pause(p, 700); await attendre(p); const h = await surPlan(P.id);
      return [pres(a, HAUT) && r && pres(b, DROITE) && n === 'Aucun chevauchement' && j1 === j0 && pres(h, HAUT), 'texte glissé : ' + mm(a) + ' ; « Replacer » : ' + mm(b) + ', « ' + n + ' » ; annulé : ' + (j1 === j0 ? 'pareil' : 'différent') + ' ; « Replacer » : ' + mm(h)];
    });
    erreurs(A, 's');
  } finally { await A.fermer(); }
}

(async () => {
  for (const f of [demonstration, zoom, compteur, choix, bandeau, clavier, gardes, positionsPropres, deplacer, feuille, coinsFeuille, echelleApercu, cacheDuFond, astuce, espacer, espacerProjet, fiche, ficheSigne, texteObstacle]){
    try { await f(); } catch (e){ R.ok(false, f.name + ' : exception du test : ' + String(e && e.stack || e).split('\n').slice(0, 2).join(' ')); }
  }
  R.fin();
})();
