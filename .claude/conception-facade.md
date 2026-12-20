# Souhait 1 : photo de la façade (conception du 12 déc. 2026)

Sources :
- le cadrage (.claude/cadrage-v170.md, l. 280-297, recommandations retenues le 7 nov.) ;
- S13 c (17 nov.) : « Oui, sur le constat complet comme sur l'abrégé » ;
- cadrage-sans-croquis : la photo vaut aussi croquis désactivé ; sans photo, les sorties sont celles de la v1.5.1 ;
- D13 (.claude/conception-v172.md) ;
- la carte du code du 12 déc. (numéros de ligne d'index.html et de croquis.js à cette date).

Questions posées au formulaire du 12 déc. (identifiants d12-) :
- place sur le constat complet ;
- place sur le constat délesté.
Tant qu'elles n'ont pas de réponse, m199 et m205 avancent : ils n'en dépendent pas.

## Décisions

D1. Données
- v.facade = {pid, createdAt}, sur la visite.
- L'enregistrement du magasin « photos » garde sa forme : {id, anomalieId: null, visiteId, etudeId, role: 'facade', data, type, w, h,
  createdAt}.
- anomalieId null : la photo n'est pas rangée dans l'index anomalieId, donc aucune lecture par anomalie ne la voit.
- Ni nouvel index ni nouvelle version de la base.
- v.facade absent : pas de photo, rien ne change.

D2. Page du dossier (visitHtml, index.html vers l. 1498-1538)
- Un encadré « Façade » sous le bloc du contact (.contact-l).
- Sans photo, deux boutons :
  - « Prendre la photo de la façade » : appareil arrière, champ #in-camera ;
  - « Depuis la galerie » : une seule image ; si plusieurs sont choisies, la première.
- Avec photo :
  - la vignette ; la toucher l'agrandit (viewPhoto ou son équivalent, sans « Supprimer » d'anomalie) ;
  - « Remplacer » (mêmes deux sources) ;
  - « Supprimer », après la confirmation habituelle de l'application.
- Compression : compressImage, comme une photo d'anomalie (1 600 px, JPEG 0,82).
- Gardes : VIS_SUPPR et dossier supprimé, comme addPhotos.
- Les champs #in-camera et #in-gallery sont partagés avec les anomalies : une photo d'anomalie va toujours à son anomalie, même juste
  après un passage par la façade, et inversement.
- Remplacer : la nouvelle photo est enregistrée d'abord, puis l'ancienne est supprimée du magasin.
- Image que le navigateur ne sait pas lire (non décodée, octets ni JPEG ni PNG : HEIC dans Chrome sur PC) : refusée, message
  « Image illisible : la photo de la façade n'a pas changé » ; la photo en place reste (relecture de m199). Une photo JPEG ou PNG
  gardée brute (délai de 12 s dépassé) est acceptée : m205 la trouve avec w = h = 0.

D3. La photo reste facultative
- Rien dans issuesOf ni constatIssues : l'état des dossiers existants ne change pas.

D4. Export et sauvegarde (exportEtude, restoreZip)
- Export : « <numéro>_facade.jpg » (ou .png selon le type), dans le dossier de la visite.
- Dossier « À visiter » resté vide qui n'a que la photo : exporté avec elle seule, sans fiche PDF (relecture de m199).
- photoIndex : {id, anomalieId: null, visiteId, role: 'facade', path, type, w, h, createdAt}.
- Le récapitulatif Excel ne change pas (sa colonne « Fichiers photos » ne liste que les photos d'anomalie).
- Restauration : la photo revient avec role et visiteId. v.facade n'est gardé que si sa photo est revenue, comme a.photos.
- Une sauvegarde antérieure (sans role) se restaure comme avant.

D5. Suppressions
- effacerDossier supprime aussi la photo de v.facade.
- La suppression d'une étude la supprime déjà, par l'index etudeId : à vérifier par un test.

D6. Sorties (réponses du 12 déc. à Q8 et Q9 : « La photo est intégrée au dossier mais n'est pas publiée sur les constats et plans » ;
elles remplacent S13 c du 17 nov.)
- Ni constat (complet ou délesté, signé ou non) ni plan PDF (état des lieux, avant-projet, aperçu) : ils ne changent pas, le DXF non plus.
- Fiche Préco, page 1 (drawFiche) [p : retenue par le cadrage, annoncée par le formulaire, non écartée par la réponse ; Q13 a du 12 déc. : « Oui, sous l'identification »] :
  - photo sous les cinq champs de l'identification, avant le tableau ;
  - cadre de 150 pt de haut au plus, proportions gardées, centré ; le tableau descend d'autant (drawTable gère la suite) ;
  - l'aperçu de la fiche (ficheInner) montre la vignette au même endroit ;
  - sans photo : la même suite de textes et d'images qu'avant ;
  - photo gardée brute (w = h = 0, voir D2) : mesurée au chargement ; illisible : fiche sans photo, sans erreur ;
  - la photo est posée telle qu'enregistrée, avec un alias d'image : un seul exemplaire par PDF.

D7. Découpage
- m199 : D1 à D5 (page du dossier, données, export, restauration, suppressions), sans aucune sortie PDF.
- m205 : fiche Préco et son aperçu (Q13 a, 12 déc.) ; m200 a servi à la relecture.
- Plan PDF et constat : abandonnés (réponses du 12 déc.).

## Scénarios de test
Image produite par un canvas, jamais une photo réelle ; données fictives.

m199 (navigateur) :
1. Dossier sans photo : l'encadré et ses deux boutons ; v.facade absent ; issuesOf inchangé.
2. « Prendre » (fichier injecté dans #in-camera) :
   - v.facade.pid posé ;
   - enregistrement avec role 'facade', anomalieId null, visiteId et etudeId justes ;
   - vignette affichée.
3. Galerie avec deux images : une seule photo retenue.
4. Remplacer : la nouvelle photo est en place, l'ancienne n'est plus dans le magasin. Image illisible (« .heic » fictif, type
   image/heic ou vide) : refusée, l'ancienne photo reste ; sans photo, aucune n'est posée (relecture de m199).
5. Supprimer après confirmation : v.facade retiré, photo retirée du magasin. Sans confirmation : rien ne change.
6. Export : « <numéro>_facade.jpg » et son entrée photoIndex ; un dossier « À visiter » vide n'y a que sa photo, sans fiche.
7. restoreZip : la photo est remise et reliée. Si le fichier manque : v.facade retiré, sans erreur.
8. Suppression d'un dossier manuel puis d'une étude : aucune photo orpheline.
9. Photo d'anomalie juste après une photo de façade, et inversement : chacune à sa cible ; les photos d'anomalie sont inchangées.
10. Ancien dossier sans v.facade : export et sauvegarde identiques à avant.

m205 (navigateur et vm) :
1. Fiche avec photo portrait, puis paysage :
   - addImage sous l'identification, 150 pt au plus, proportions gardées ;
   - le tableau descend ; si son en-tête et sa première ligne EP n'y tiennent plus, il commence à la page suivante (reprise).
2. Fiche sans photo : suite de textes et d'images identique à avant (interception de jsPDF).
3. Photo enregistrée avec w = h = 0 (JPEG valide) : la fiche la pose avec ses vraies proportions.
4. Photo illisible : fiche sans photo, sans erreur.
5. Constat et plan PDF : ordres identiques avec ou sans photo (empreintes, compat).

- **m205 Photo de la façade sur la fiche Préco (souhait 1, suite de m199 ; Q13 a du 12 déc. : « Oui, sous l'identification » ; D6, D7 et scénarios « m205 »)**. Fait : 18 déc. (commit et envoi au fil principal).
  - Fichiers : index.html (FICHE_CSS : .f-facade ; ficheInner(e, v, list, fa) et ficheViewHtml : vignette entre l'identification et le tableau ; facadeFiche, facadeApercu et facadePdf, neuves, l. 1851-1871 ; drawFiche(…, fa) : photo à y + 8, cadre de 150 pt de haut et de la largeur utile au plus, centrée, tableau descendu de h + 10 ; drawTable(…, photo) (reprise) : photo posée et plus la place pour l'en-tête et la première ligne EP (mesure du premier ensure), le tableau commence à la page suivante, à y = 40 ; fichePdfDoc : photo mesurée par getImageProperties, alias « facade-<pid> ») ; LISEZMOI.txt (une puce) ; tests/navigateur/fiche-facade.js et temoins/fiche-facade.json (neufs) ; tests/tout.sh ; tests/LISEZMOI.md.
  - Lignes fixes du constat : 370-371 en place ; les autres décalées de 36 : 3238, 3804-3806, 3810, 3858-3859, 3862-3863 ; contenu vérifié par empreintes sha1.
  - Tests : navigateur/fiche-facade.js 12/26 sur 3699e30 (KO : 1, 1b, 1c, 1d, 3 en JPEG et en PNG, la photo après le constat signé, 6), 24/26 sur la première version (KO : 1d, préconisation EP de 30 lignes et observation EP de 30 lignes), 26/26 après ; témoin relevé deux fois sur 3699e30 ; reprise : sorties 37/37, constat-deleste 668/668, vm/compat 280/280 ; première version : facade 43/43, dossier 280/280, rejets 116/116 ; batterie complète verte (18 déc.).
  - Limites [p] : (1) une photo brute à orientation EXIF est posée telle qu'enregistrée au PDF, redressée dans l'aperçu ; (2) l'aperçu n'agrandit pas une image plus petite que son cadre, le PDF si ; (3) un JPEG abîmé dont l'en-tête est lisible est posé tel quel au PDF ; (4) aperçu : au-delà de 3 s de décodage, la vignette est montrée sans contrôle ; (5) les fiches réunies en un seul PDF portent chacune sa photo : fichier plus lourd ; (6) sans photo, une première ligne EP de plus de 41 lignes environ laisse toujours l'en-tête seul en bas de la page 1 (mécanisme antérieur de drawTable, gardé : fiche sans photo inchangée) ; (7) levée au fil principal : CLAUDE.md nomme la photo de la façade parmi les exceptions du croquis désactivé ou absent (au dossier et sur la fiche Préco ; ni constat ni plan).
