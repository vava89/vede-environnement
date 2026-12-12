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
Tant qu'elles n'ont pas de réponse, m199 et m200 avancent : ils n'en dépendent pas.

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
  gardée brute (délai de 12 s dépassé) est acceptée : m200 la trouve avec w = h = 0.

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
- Fiche Préco et son aperçu (Q13 a, 12 déc.) : correctif à numéroter au lancement (m200 a servi à la relecture).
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

m200 (navigateur et vm) :
1. Fiche avec photo portrait, puis paysage :
   - addImage sous l'identification, 150 pt au plus, proportions gardées ;
   - le tableau descend.
2. Fiche sans photo : suite de textes et d'images identique à avant (interception de jsPDF).
3. Photo enregistrée avec w = h = 0 (JPEG valide) : la fiche la pose avec ses vraies proportions.
4. Photo illisible : fiche sans photo, sans erreur.
5. Constat et plan PDF : ordres identiques avec ou sans photo (empreintes, compat).
