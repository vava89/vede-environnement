// Photo de la façade (m199 ; souhait 1, décisions D1 à D5 et scénarios « m199 » de .claude/conception-facade.md), dans Chromium, sur
// des données fictives (« Étude fictive », dossiers « 12 rue Fictive » et « 14 rue Fictive », 99000 Ville-Exemple). Les images sont
// produites par un canevas de la page, jamais une photo réelle ; elles passent par le sélecteur de fichiers du navigateur (événement
// « filechooser » de Playwright), comme le choix du technicien.
// 1 dossier sans photo : encadré « Façade » sous le contact, ses deux boutons ; v.facade absent ; issuesOf et constatIssues inchangés,
//   aussi après la photo (2).
// 2 « Prendre la photo de la façade » : #in-camera ; v.facade {pid, createdAt} (mémoire et base) ; enregistrement (role 'facade',
//   anomalieId null, visiteId, etudeId) ; vignette ; message ; la toucher l'agrandit, avec « Fermer » seul.
// 3 « Depuis la galerie » (#in-gallery), deux images choisies : une seule photo, la première.
// 4 « Remplacer » : les deux mêmes sources ; la nouvelle photo en place, l'ancienne retirée du magasin.
// 4b « Remplacer » par une image que le navigateur ne sait pas lire (octets fictifs « photo-fictive.heic », type image/heic ou vide) :
//   refusée, « Image illisible : la photo de la façade n'a pas changé » ; l'ancienne photo reste, lisible (relecture de m199).
// 5 « Supprimer » : « Annuler » ne change rien ; confirmé, v.facade et la photo retirés, les deux boutons reviennent.
// 5b sans photo, la même image illisible : refusée, ni v.facade ni photo.
// 6 export : « <numéro>_facade.jpg » (« .png » selon le type) dans le dossier de la visite, entrée de photoIndex (anomalieId null,
//   visiteId, role) ; un dossier « À visiter » qui n'a que la photo est exporté avec elle et sa fiche PDF, qui l'imprime (m250, D6 ;
//   avant, relecture de m199 : la photo seule) ; récapitulatif Excel inchangé.
// 7 restoreZip (profil neuf) : photos remises avec role et visiteId, v.facade relié ; fichier de la façade retiré du zip : v.facade retiré
//   de ce dossier seul, sans erreur.
// 8 suppression du dossier créé à la main, puis de l'étude (deux fois : profil d'origine, profil restauré) : aucune photo ne reste.
// 9 photo d'anomalie juste après la façade, sélecteur de la façade abandonné compris, et l'inverse : chacune à sa cible ; les photos
//   d'anomalie ne changent pas.
// 10 témoin : sauvegarde d'avant m199 (sans rôle ni v.facade) restaurée, puis exportée, comme avant (passe aussi sur la version d'avant).
// 11 (m200) sauvegarde de la même étude restaurée par-dessus (étude du témoin 10, dossiers n° 3 et 4) : « Remplacer l'étude ? » annonce
//   la photo de façade de cet appareil qu'elle ne rend pas (a : v.facade gardé sans la photo, comme sur une tablette restée en v1.7.5,
//   « 1 photo de façade de cet appareil, absente de cette sauvegarde, sera effacée. » ; « Annuler » n'y touche pas ; « Remplacer »
//   l'efface, v.facade tombe, comme avant ; b : deux photos, pluriel) ; export de cet appareil (c) ou autre photo de façade rendue au
//   dossier (d) : aucune phrase.
// 12 (m200) LISEZMOI.txt : les deux puces de la fin de « MISE À JOUR DE L'APPLICATION » (photo de façade ; « Puits d'infiltration »,
//   « Puits filtrant », « Puits canadien »), mot pour mot, dans cet ordre.
// Sur c1a045d (avant m199) : 7/19 (2 à 6, 4b, 5b et 9 s'arrêtent ; passent 10, la console et deux contrôles sans façade) ; sur la
// première version de m199 : 17/30 (4b, 5b, la console « format non lisible », la fiche vierge du dossier « À visiter » ; 3, 5 et 6 à 9
// en cascade) ; après : 35/35. Sur a14af0d (avant m200) : 39/43 (11a et 11b : phrase absente ; 12 : les deux puces) ; après : 43/43.
// Sur b616998 (avant m250) : 42/43 (6 : dossier « À visiter » sans fiche) ; après : 43/43.
// usage : node tests/navigateur/facade.js [-v] [--app=<dossier>]
'use strict';
const C = require('./commun.js');
const R = C.rapport('facade');
const ATT = 8000;
const CLES_ANOM = 'id,anomalieId,visiteId,etudeId,data,type,w,h,createdAt';
const IDX_ANOM = 'id,anomalieId,visiteId,path,type,w,h,createdAt', IDX_FACADE = 'id,anomalieId,visiteId,role,path,type,w,h,createdAt';

/* image PNG produite par un canevas de la page : jamais une photo réelle */
async function image(p, w, h, coul){
  const b64 = await p.evaluate(([w, h, coul]) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = coul; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(w / 4, h / 4, w / 2, h / 2); return c.toDataURL('image/png').split(',')[1]; }, [w, h, coul]);
  return {name: 'image-fictive-' + w + 'x' + h + '.png', mimeType: 'image/png', buffer: Buffer.from(b64, 'base64')};
}
/* fichier fictif que le navigateur ne sait pas lire (ni JPEG ni PNG), nommé comme une photo HEIC ; type '' : aucun type donné par le système */
const illisible = type => ({name: 'photo-fictive.heic', mimeType: type, buffer: Buffer.from('octets fictifs illisibles, ni JPEG ni PNG')});
const ILLISIBLE_T = 'Image illisible : la photo de la façade n\'a pas changé';
/* clic qui ouvre le sélecteur de fichiers : rend l'identifiant du champ ouvert, après y avoir mis les fichiers (null : sélecteur abandonné) */
async function choisir(p, sel, fichiers){
  const [fc] = await Promise.all([p.waitForEvent('filechooser', {timeout: ATT}), p.click(sel)]);
  const id = await fc.element().evaluate(e => e.id);
  if (fichiers) await fc.setFiles(fichiers);
  return id;
}
/* état du dossier : v.facade (mémoire et base), photos de l'étude (sans les données : leur taille et leurs clés), photos des anomalies */
const etat = (p, vid) => p.evaluate(async vid => {
  const T = window.__VT, v = T.S.visites.find(x => x.id === vid), vb = await T.DB.get('visites', vid);
  const ph = v ? await T.DB.byIndex('photos', 'etudeId', v.etudeId) : [];
  return {facade: v && v.facade ? JSON.parse(JSON.stringify(v.facade)) : null, aFacade: !!v && 'facade' in v, base: vb && vb.facade ? vb.facade : null, baseA: !!vb && 'facade' in vb,
    photos: ph.map(x => ({id: x.id, anomalieId: x.anomalieId, visiteId: x.visiteId, etudeId: x.etudeId, role: x.role, type: x.type, w: x.w, h: x.h,
      n: x.data ? x.data.byteLength : 0, cles: Object.keys(x).join(',')})),
    anoms: T.S.anoms.filter(x => x.visiteId === vid).map(x => ({id: x.id, photos: (x.photos || []).slice()}))};
}, vid);
/* encadré « Façade » affiché */
const encadre = p => p.evaluate(() => {
  const b = document.querySelector('#facade-box'), t = s => b && b.querySelector(s) ? b.querySelector(s).textContent.trim() : null, im = b && b.querySelector('img');
  return {ok: !!b, titre: t('.lbl'), cam: t('[data-act="facade-cam"]'), gal: t('[data-act="facade-gal"]'), voir: !!(b && b.querySelector('[data-act="facade-voir"]')),
    rempl: t('[data-act="facade-rempl"]'), suppr: t('[data-act="facade-del"]'), img: !!(im && im.complete && im.naturalWidth > 0)};
});
/* vignette de la façade affichée (image chargée), autre que « avant » : rend son adresse */
const vignette = (p, avant) => p.waitForFunction(avant => { const i = document.querySelector('#facade-box img'); return !!i && i.src !== avant && i.complete && i.naturalWidth > 0 && i.src; },
  avant || '', {timeout: ATT}).then(h => h.jsonValue());
const toastVu = (p, txt) => p.waitForFunction(t => { const e = document.querySelector('#toast'); return !!e && e.textContent === t; }, txt, {timeout: ATT}).then(() => true, () => false);
const sansFenetre = async p => { await p.waitForFunction(() => !document.querySelector('#modal-root .modal'), null, {timeout: ATT}); await C.pause(p, 700); };
/* export de l'étude affichée : le zip, capté à l'enregistrement, en base 64 */
const exporter = p => p.evaluate(async () => {
  const T = window.__VT, S0 = window.__VT_SAVE; let blob = null;
  window.__VT_SAVE = async b => { blob = b; return true; };
  try { await T.exportEtude(); } finally { window.__VT_SAVE = S0; }
  if (!blob) return null;
  const u = new Uint8Array(await blob.arrayBuffer()); let s = '';
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, Array.from(u.subarray(i, i + 0x8000)));
  return btoa(s);
});
/* contenu d'un zip d'export : fichiers et tailles, photos et dossiers de la sauvegarde, feuilles du récapitulatif */
const lireZip = (p, b64) => p.evaluate(async b64 => {
  const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  const z = await JSZip.loadAsync(u), noms = Object.keys(z.files).filter(n => !z.files[n].dir).sort(), tailles = {};
  for (const n of noms) tailles[n] = (await z.file(n).async('uint8array')).length;
  const js = JSON.parse(await z.file(noms.find(n => /_sauvegarde\/vede-terrain-sauvegarde\.json$/.test(n))).async('string'));
  const rx = noms.find(n => /\/Recapitulatif - [^/]*\.xlsx$/.test(n)), wb = rx ? XLSX.read(await z.file(rx).async('uint8array'), {type: 'array'}) : null;
  return {noms, tailles, photos: js.photos, visites: js.visites, recap: wb ? JSON.stringify(wb.SheetNames.map(f => [f, XLSX.utils.sheet_to_json(wb.Sheets[f], {header: 1})])) : null};
}, b64);
const restaurer = (p, b64) => p.evaluate(async b64 => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return window.__VT.restoreZip(new Blob([u], {type: 'application/zip'})); }, b64);
const dossierDe = chemin => chemin.replace(/\/[^/]*$/, '');
async function cas(nom, fn){ try { await fn(); } catch (e){ R.ok(false, nom + ' : exception du test : ' + String(e && e.message || e).split('\n')[0]); } }

/* Profil d'origine : 1 à 6, 8 et 9 ; rend ce que le profil restauré vérifie */
async function profilOrigine(p){
  const out = {zip: null};
  await C.etudeEtDossier(p);
  const ids = await p.evaluate(() => { const T = window.__VT, v = T.S.visites.find(x => x.id === T.S.route.vid); return {e: v.etudeId, v: v.id}; });
  out.ids = ids;
  const vers = h => p.evaluate(h => { location.hash = h; }, h);
  const dossier = async vid => { await vers('#/e/' + ids.e + '/v/' + vid);
    await p.waitForFunction(vid => { const r = window.__VT.S.route; return !!r && r.vid === vid && !r.aid && !!document.querySelector('[data-act="vc-ouvrir"]'); }, vid, {timeout: ATT}); await C.pause(p, 300); };
  const anomalie = async aid => { await vers('#/e/' + ids.e + '/v/' + ids.v + '/a/' + aid); await p.waitForSelector('[data-act="photo-cam"]'); await C.pause(p, 300); };
  const problemes = () => p.evaluate(vid => { const T = window.__VT, v = T.S.visites.find(x => x.id === vid), l = T.anomsOf(vid); return JSON.stringify([T.issuesOf(v, l), T.constatIssues(v, l)]); }, ids.v);
  const pb0 = await problemes();

  await cas('1', async () => {
    const e1 = await encadre(p), s1 = await etat(p, ids.v);
    const place = await p.evaluate(() => { const b = document.querySelector('#facade-box'), c = document.querySelector('.contact-l'), st = document.querySelector('#lbl-st');
      return !!(b && c && st) && !!(c.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) && !!(b.compareDocumentPosition(st) & Node.DOCUMENT_POSITION_FOLLOWING); });
    R.ok(e1.ok && e1.titre === 'Façade' && e1.cam === 'Prendre la photo de la façade' && e1.gal === 'Depuis la galerie' && !e1.voir && e1.rempl === null && e1.suppr === null && place,
      '1 dossier sans photo : encadré « Façade » sous le contact (avant le statut), « Prendre la photo de la façade » et « Depuis la galerie », sans vignette ('
      + JSON.stringify(e1) + (place ? '' : ' ; place fausse') + ')');
    R.ok(!s1.aFacade && !s1.baseA && !s1.photos.length, '1 v.facade absent (mémoire et base), aucune photo (' + JSON.stringify(s1) + ')');
  });

  let pid2 = null;
  await cas('2', async () => {
    const id2 = await choisir(p, '#facade-box [data-act="facade-cam"]', await image(p, 64, 48, '#c33'));
    await vignette(p, '');
    const t2 = await toastVu(p, 'Photo de la façade enregistrée'), s2 = await etat(p, ids.v), e2 = await encadre(p), pr = s2.photos[0] || {};
    pid2 = s2.facade && s2.facade.pid;
    R.ok(id2 === 'in-camera' && !!pid2 && Object.keys(s2.facade).join(',') === 'pid,createdAt' && !!s2.base && s2.base.pid === pid2 && s2.base.createdAt === s2.facade.createdAt,
      '2 « Prendre la photo de la façade » ouvre #in-camera ; v.facade = {pid, createdAt}, en mémoire et en base (' + id2 + ' ; ' + JSON.stringify(s2.facade) + ' ; ' + JSON.stringify(s2.base) + ')');
    R.ok(s2.photos.length === 1 && pr.id === pid2 && pr.role === 'facade' && pr.anomalieId === null && pr.visiteId === ids.v && pr.etudeId === ids.e && pr.type === 'image/jpeg'
      && pr.w === 64 && pr.h === 48 && pr.n > 0, '2 enregistrement : role « facade », anomalieId null, visiteId et etudeId du dossier, JPEG 64 × 48 (' + JSON.stringify(pr) + ')');
    R.ok(e2.img && e2.voir && e2.rempl === 'Remplacer' && e2.suppr === 'Supprimer' && e2.cam === null && e2.gal === null && t2,
      '2 vignette affichée, « Remplacer » et « Supprimer », « Photo de la façade enregistrée » (' + JSON.stringify(e2) + ' ; message : ' + t2 + ')');
    R.ok((await problemes()) === pb0, '2 issuesOf et constatIssues inchangés par la photo (' + pb0 + ')');
    await p.click('#facade-box [data-act="facade-voir"]');
    await p.waitForSelector('#modal-root .modal');
    const m = await p.evaluate(() => { const w = document.querySelector('#modal-root .modal'), im = w.querySelector('img.photo-full');
      return {titre: (w.querySelector('.m-title') || {}).textContent, img: !!im, boutons: Array.from(w.querySelectorAll('.m-foot button')).map(b => b.textContent.trim())}; });
    await C.pause(p, 500); await p.click('#modal-root .m-foot button'); await sansFenetre(p);
    R.ok(m.titre === 'Photo de la façade' && m.img && JSON.stringify(m.boutons) === '["Fermer"]', '2 toucher la vignette l\'agrandit : « Photo de la façade », « Fermer » seul (' + JSON.stringify(m) + ')');
  });

  let pid4 = null;
  await cas('4', async () => {
    const src = await p.evaluate(() => { const i = document.querySelector('#facade-box img'); return i ? i.src : ''; }), ib = await image(p, 48, 64, '#36c');
    await p.click('#facade-box [data-act="facade-rempl"]');
    await p.waitForSelector('#modal-root [data-m="ch"]');
    const m4 = await p.evaluate(() => ({titre: (document.querySelector('#modal-root .m-title') || {}).textContent,
      choix: Array.from(document.querySelectorAll('#modal-root [data-m="ch"]')).map(b => b.dataset.v + ' : ' + b.textContent.trim()),
      pied: Array.from(document.querySelectorAll('#modal-root .m-foot button')).map(b => b.textContent.trim())}));
    await C.pause(p, 500);
    const id4 = await choisir(p, '#modal-root [data-m="ch"][data-v="gal"]', ib);
    await sansFenetre(p); await vignette(p, src);
    const s4 = await etat(p, ids.v), pr = s4.photos.find(x => s4.facade && x.id === s4.facade.pid) || {};
    pid4 = s4.facade && s4.facade.pid;
    R.ok(m4.titre === 'Remplacer la photo de la façade' && JSON.stringify(m4.choix) === '["cam : Prendre la photo de la façade","gal : Depuis la galerie"]' && JSON.stringify(m4.pied) === '["Annuler"]' && id4 === 'in-gallery',
      '4 « Remplacer » propose les deux mêmes sources ; « Depuis la galerie » ouvre #in-gallery (' + JSON.stringify(m4) + ' ; ' + id4 + ')');
    R.ok(!!pid4 && pid4 !== pid2 && pr.role === 'facade' && pr.w === 48 && pr.h === 64 && s4.photos.length === 1 && !s4.photos.some(x => x.id === pid2) && s4.base && s4.base.pid === pid4,
      '4 nouvelle photo en place (48 × 64, en base), l\'ancienne retirée du magasin (' + JSON.stringify(s4.photos) + ')');
  });

  await cas('4b', async () => {
    /* « Remplacer » par une image illisible (galerie, type image/heic ; appareil, type vide) : refusée, la photo en place reste */
    for (const [type, src] of [['image/heic', 'gal'], ['', 'cam']]){
      await p.evaluate(() => { document.querySelector('#toast').textContent = ''; });
      await p.click('#facade-box [data-act="facade-rempl"]');
      await p.waitForSelector('#modal-root [data-m="ch"]'); await C.pause(p, 500);
      const id = await choisir(p, '#modal-root [data-m="ch"][data-v="' + src + '"]', illisible(type));
      await sansFenetre(p);
      const t = await toastVu(p, ILLISIBLE_T), vu = await vignette(p, '').then(() => true, () => false), s = await etat(p, ids.v);
      R.ok(id === (src === 'gal' ? 'in-gallery' : 'in-camera') && t && vu && !!s.facade && s.facade.pid === pid4 && !!s.base && s.base.pid === pid4
        && s.photos.length === 1 && s.photos[0].id === pid4, '4b « Remplacer » par « photo-fictive.heic » illisible (type « ' + type + ' ») : refusée, « ' + ILLISIBLE_T
        + ' » ; l\'ancienne photo reste, lisible (message : ' + t + ' ; vignette : ' + vu + ' ; ' + JSON.stringify(s.photos.map(x => [x.id === pid4 ? 'ancienne' : 'neuve', x.type, x.w, x.h])) + ')');
    }
  });

  await cas('5', async () => {
    await p.click('#facade-box [data-act="facade-del"]');
    await p.waitForSelector('#modal-root .m-title');
    const m5 = await p.evaluate(() => ({titre: document.querySelector('#modal-root .m-title').textContent, pied: Array.from(document.querySelectorAll('#modal-root .m-foot button')).map(b => b.textContent.trim())}));
    await C.pause(p, 500); await p.click('#modal-root .m-foot button:not(.danger-solid)'); await sansFenetre(p);
    const s5a = await etat(p, ids.v), e5a = await encadre(p);
    R.ok(m5.titre === 'Supprimer la photo de la façade ?' && JSON.stringify(m5.pied) === '["Annuler","Supprimer"]' && !!s5a.facade && s5a.facade.pid === pid4
      && s5a.photos.some(x => x.id === pid4) && e5a.img && e5a.suppr === 'Supprimer', '5 « Supprimer » : « Supprimer la photo de la façade ? » ; « Annuler » ne change rien ('
      + JSON.stringify(m5) + ' ; ' + JSON.stringify(s5a.facade) + ')');
    await p.click('#facade-box [data-act="facade-del"]');
    await p.waitForSelector('#modal-root .danger-solid');
    await C.pause(p, 500); await p.click('#modal-root .danger-solid');
    await p.waitForSelector('#facade-box [data-act="facade-cam"]');
    const t5 = await toastVu(p, 'Photo de la façade supprimée'), s5 = await etat(p, ids.v), e5 = await encadre(p);
    R.ok(!s5.aFacade && !s5.baseA && !s5.photos.length && e5.cam === 'Prendre la photo de la façade' && e5.gal === 'Depuis la galerie' && !e5.voir && t5,
      '5 confirmé : v.facade retiré (mémoire et base), photo retirée du magasin, les deux boutons reviennent, « Photo de la façade supprimée » (' + JSON.stringify(s5) + ')');
  });

  await cas('5b', async () => {
    /* sans photo, la même image illisible n'en pose aucune */
    await p.evaluate(() => { document.querySelector('#toast').textContent = ''; });
    const id = await choisir(p, '#facade-box [data-act="facade-cam"]', illisible('image/heic'));
    const t = await toastVu(p, ILLISIBLE_T); await C.pause(p, 300);
    const s = await etat(p, ids.v), e = await encadre(p);
    R.ok(id === 'in-camera' && t && !s.aFacade && !s.baseA && !s.photos.length && e.cam === 'Prendre la photo de la façade' && !e.voir,
      '5b sans photo, « photo-fictive.heic » illisible : refusée, « ' + ILLISIBLE_T + ' » ; ni v.facade ni photo (message : ' + t + ' ; ' + JSON.stringify(s) + ')');
  });

  await cas('3', async () => {
    const id3 = await choisir(p, '#facade-box [data-act="facade-gal"]', [await image(p, 80, 40, '#c90'), await image(p, 40, 80, '#909')]);
    await vignette(p, '');
    const s3 = await etat(p, ids.v), fa = s3.photos.filter(x => x.role === 'facade');
    R.ok(id3 === 'in-gallery' && fa.length === 1 && s3.photos.length === 1 && !!s3.facade && fa[0].id === s3.facade.pid && fa[0].w === 80 && fa[0].h === 40,
      '3 « Depuis la galerie » (#in-gallery), deux images choisies : une seule photo, la première (80 × 40) (' + id3 + ' ; ' + JSON.stringify(s3.photos) + ')');
  });

  /* 9 : une anomalie du dossier (fictive), ouverte par son adresse */
  const aid = 'a-facade-fictive';
  await cas('9', async () => {
    await p.evaluate(async ([vid, aid]) => { const T = window.__VT, v = T.S.visites.find(x => x.id === vid), t = new Date().toISOString();
      const a = {id: aid, etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: 'Regard EU : tampon béton (anomalie fictive)', preconisation: 'Remplacer le tampon (fictif)',
        localisation: '', installation: '', categorie: 'autre', photos: [], photoNonRequise: false, brouillon: false, createdAt: t, updatedAt: t};
      await T.DB.put('anomalies', a); T.S.anoms.push(a); }, [ids.v, aid]);
    await anomalie(aid);
    const f0 = (await etat(p, ids.v)).facade || {};
    const id9a = await choisir(p, '[data-act="photo-cam"]', await image(p, 50, 30, '#066'));
    await p.waitForFunction(() => document.querySelectorAll('#ph-grid .ph img').length === 1, null, {timeout: ATT});
    const s9a = await etat(p, ids.v), an9a = s9a.anoms.find(x => x.id === aid) || {photos: []}, ph9a = s9a.photos.find(x => x.id === an9a.photos[0]) || {};
    R.ok(id9a === 'in-camera' && an9a.photos.length === 1 && ph9a.anomalieId === aid && ph9a.cles === CLES_ANOM && ph9a.w === 50 && !!s9a.facade && s9a.facade.pid === f0.pid
      && s9a.photos.filter(x => x.role === 'facade').length === 1, '9 photo d\'anomalie juste après celle de la façade : à l\'anomalie, enregistrement sans rôle (' + JSON.stringify(ph9a)
      + ') ; la façade ne change pas');
    /* sélecteur de la façade ouvert puis abandonné (« Remplacer », appareil), puis photo d'anomalie depuis la galerie */
    await dossier(ids.v); await vignette(p, '');
    await p.click('#facade-box [data-act="facade-rempl"]'); await p.waitForSelector('#modal-root [data-m="ch"]'); await C.pause(p, 500);
    const id9b = await choisir(p, '#modal-root [data-m="ch"][data-v="cam"]', null);
    await sansFenetre(p);
    await anomalie(aid);
    const id9b2 = await choisir(p, '[data-act="photo-gal"]', await image(p, 30, 50, '#660'));
    await p.waitForFunction(() => document.querySelectorAll('#ph-grid .ph img').length === 2, null, {timeout: ATT});
    const s9b = await etat(p, ids.v), an9b = s9b.anoms.find(x => x.id === aid) || {photos: []}, ph9b = s9b.photos.find(x => x.id === an9b.photos[1]) || {};
    R.ok(id9b === 'in-camera' && id9b2 === 'in-gallery' && an9b.photos.length === 2 && ph9b.anomalieId === aid && ph9b.cles === CLES_ANOM && ph9b.w === 30
      && !!s9b.facade && s9b.facade.pid === f0.pid && s9b.photos.filter(x => x.role === 'facade').length === 1,
      '9 sélecteur de la façade abandonné, puis photo d\'anomalie depuis la galerie : à l\'anomalie (' + JSON.stringify(ph9b) + ') ; la façade ne change pas');
    /* l'inverse : sélecteur de l'anomalie abandonné, puis « Remplacer » de la façade depuis la galerie */
    const id9c = await choisir(p, '[data-act="photo-cam"]', null);
    await C.pause(p, 300);
    await dossier(ids.v);
    const src = await vignette(p, '');
    await p.click('#facade-box [data-act="facade-rempl"]'); await p.waitForSelector('#modal-root [data-m="ch"]'); await C.pause(p, 500);
    const id9c2 = await choisir(p, '#modal-root [data-m="ch"][data-v="gal"]', await image(p, 70, 35, '#a50'));
    await sansFenetre(p); await vignette(p, src);
    const s9c = await etat(p, ids.v), an9c = s9c.anoms.find(x => x.id === aid) || {photos: []}, fc = s9c.photos.find(x => s9c.facade && x.id === s9c.facade.pid) || {};
    const anomInchangees = JSON.stringify(an9c.photos) === JSON.stringify(an9b.photos)
      && JSON.stringify(s9c.photos.filter(x => x.anomalieId === aid)) === JSON.stringify(s9b.photos.filter(x => x.anomalieId === aid));
    R.ok(id9c === 'in-camera' && id9c2 === 'in-gallery' && fc.role === 'facade' && fc.w === 70 && fc.h === 35 && fc.id !== f0.pid && !s9c.photos.some(x => x.id === f0.pid) && anomInchangees,
      '9 sélecteur d\'une anomalie abandonné, puis « Remplacer » de la façade depuis la galerie : à la façade (' + JSON.stringify(fc) + ') ; les photos d\'anomalie ne changent pas');
    out.aid = aid; out.aPhotos = an9c.photos; out.f1 = {pid: fc.id, n: fc.n};
  });

  await cas('6', async () => {
    /* second dossier, « À visiter », sans anomalie : sa seule photo de façade, enregistrée en PNG (repli de compressImage) */
    const v2 = await p.evaluate(async vid => { const T = window.__VT, v1 = T.S.visites.find(x => x.id === vid), t = new Date().toISOString(), v2 = JSON.parse(JSON.stringify(v1));
      delete v2.facade; delete v2.constat;
      Object.assign(v2, {id: 'v-facade-fictif-2', numero: '2', adresse: '14 rue Fictive', ordre: (v1.ordre || 0) + 1, statut: 'a_visiter', dateVisite: '', aucuneAnomalie: false, createdAt: t, updatedAt: t});
      await T.DB.put('visites', v2); T.S.visites.push(v2); return v2.id; }, ids.v);
    ids.v2 = v2;
    await dossier(v2);
    await choisir(p, '#facade-box [data-act="facade-cam"]', await image(p, 60, 60, '#555'));
    await vignette(p, '');
    out.f2 = await p.evaluate(async vid => { const T = window.__VT, v = T.S.visites.find(x => x.id === vid), r = await T.DB.get('photos', v.facade.pid);
      r.type = 'image/png'; await T.DB.put('photos', r); return {pid: r.id, n: r.data.byteLength}; }, v2);
    const recapSans = await p.evaluate(() => { const T = window.__VT, vs = T.S.visites.map(v => { const c = Object.assign({}, v); delete c.facade; return c; });
      const wb = XLSX.read(T.recapXlsx(T.S.etude, vs, T.S.anoms), {type: 'array'});
      return JSON.stringify(wb.SheetNames.map(f => [f, XLSX.utils.sheet_to_json(wb.Sheets[f], {header: 1})])); });
    out.zip = await exporter(p);
    const z = out.zip ? await lireZip(p, out.zip) : null;
    if (!z){ R.ok(false, '6 export : aucun fichier'); return; }
    const f1 = z.noms.find(n => /\/1_facade\.jpg$/.test(n)), f2 = z.noms.find(n => /\/2_facade\.png$/.test(n));
    const i1 = z.photos.find(x => out.f1 && x.id === out.f1.pid) || {}, i2 = z.photos.find(x => out.f2 && x.id === out.f2.pid) || {}, ia = z.photos.filter(x => x.anomalieId === aid);
    R.ok(!!f1 && z.noms.some(n => n === dossierDe(f1) + '/1_A1_1.jpg') && z.noms.some(n => n === dossierDe(f1) + '/1_A1_2.jpg') && z.tailles[f1] === (out.f1 || {}).n,
      '6 « 1_facade.jpg » dans le dossier de la visite, avec ses photos d\'anomalie, octets inchangés (' + f1 + ')');
    R.ok(Object.keys(i1).join(',') === IDX_FACADE && i1.anomalieId === null && i1.visiteId === ids.v && i1.role === 'facade' && i1.path === f1 && i1.type === 'image/jpeg' && i1.w === 70 && i1.h === 35,
      '6 photoIndex : {id, anomalieId: null, visiteId, role: « facade », path, type, w, h, createdAt} (' + JSON.stringify(i1) + ')');
    R.ok(ia.length === 2 && ia.every(x => Object.keys(x).join(',') === IDX_ANOM && !('role' in x)), '6 photos d\'anomalie : entrées de photoIndex inchangées (' + JSON.stringify(ia.map(x => Object.keys(x).join(','))) + ')');
    const d2 = f2 ? z.noms.filter(n => dossierDe(n) === dossierDe(f2)) : [];
    R.ok(!!f2 && /^2 - /.test(dossierDe(f2).replace(/^.*\//, '')) && d2.length === 2 && d2.some(n => /\/Préco 2 - [^/]*\.pdf$/.test(n)) && i2.role === 'facade' && i2.path === f2 && i2.type === 'image/png',
      '6 dossier « À visiter » qui n\'a que la photo : exporté avec elle, « 2_facade.png » selon le type, et sa fiche PDF (' + JSON.stringify(d2) + ' ; ' + JSON.stringify(i2) + ')');
    const vz = z.visites.find(x => x.id === ids.v) || {}, s6 = await etat(p, ids.v);
    R.ok(JSON.stringify(vz.facade) === JSON.stringify(s6.facade) && z.recap === recapSans, '6 sauvegarde : v.facade du dossier ; récapitulatif Excel identique à celui des dossiers sans v.facade');
  });

  await cas('8', async () => {
    await dossier(ids.v);
    await p.click('[data-act="v-del"]');
    await p.waitForSelector('#modal-root .danger-solid');
    const txt = await p.evaluate(() => document.querySelector('#modal-root .m-body').textContent);
    await C.pause(p, 500); await p.click('#modal-root .danger-solid');
    await p.waitForFunction(vid => !window.__VT.S.visites.some(x => x.id === vid) && !document.querySelector('#modal-root .modal'), ids.v, {timeout: ATT});
    await C.pause(p, 700);
    const r = await p.evaluate(async ids => { const T = window.__VT, tout = await T.DB.all('photos');
      return {v1: tout.filter(x => x.visiteId === ids.v).length, a: (await T.DB.keysByIndex('photos', 'anomalieId', ids.a)).length, reste: tout.filter(x => x.etudeId === ids.e).length}; }, Object.assign({a: aid}, ids));
    R.ok(/ses 3 photos/.test(txt) && r.v1 === 0 && r.a === 0 && r.reste === 1, '8 dossier créé à la main supprimé (« ses 3 photos » : deux d\'anomalie et la façade) : aucune de ses photos ne reste ; '
      + 'celle de l\'autre dossier, oui (' + JSON.stringify(r) + ' ; « ' + txt + ' »)');
    const d = await p.evaluate(async e => { const T = window.__VT; await T.deleteEtudeData(e); return {index: (await T.DB.keysByIndex('photos', 'etudeId', e)).length, tout: (await T.DB.all('photos')).length}; }, ids.e);
    R.ok(!d.index && !d.tout, '8 étude supprimée (deleteEtudeData) : aucune photo ne reste (' + JSON.stringify(d) + ')');
  });
  return out;
}

/* Profil neuf : 7, 8 (étude restaurée), 10 */
async function profilRestaure(q, o){
  await cas('7', async () => {
    if (!o.zip){ R.ok(false, '7 restoreZip : pas d\'export du profil d\'origine'); return; }
    const ok = await restaurer(q, o.zip);
    await C.pause(q, 800);
    const lire = () => q.evaluate(async ids => { const T = window.__VT, v1 = await T.DB.get('visites', ids.v), v2 = await T.DB.get('visites', ids.v2), a = await T.DB.get('anomalies', ids.a);
      const ph = await T.DB.byIndex('photos', 'etudeId', ids.e);
      return {v1: !!v1, f1: v1 && v1.facade, a1: !!v1 && 'facade' in v1, f2: v2 && v2.facade, aPhotos: a && a.photos,
        photos: ph.map(x => ({id: x.id, anomalieId: x.anomalieId, visiteId: x.visiteId, etudeId: x.etudeId, role: x.role, type: x.type, w: x.w, h: x.h, n: x.data.byteLength, cles: Object.keys(x).join(',')}))}; },
      Object.assign({a: o.aid}, o.ids));
    const r = await lire(), p1 = r.photos.find(x => r.f1 && x.id === r.f1.pid) || {}, p2 = r.photos.find(x => r.f2 && x.id === r.f2.pid) || {};
    R.ok(ok === true && !!r.f1 && r.f1.pid === o.f1.pid && p1.role === 'facade' && p1.anomalieId === null && p1.visiteId === o.ids.v && p1.etudeId === o.ids.e && p1.w === 70 && p1.h === 35 && p1.n === o.f1.n,
      '7 restoreZip (profil neuf) : photo de la façade remise avec role et visiteId, v.facade relié (' + JSON.stringify(p1) + ')');
    R.ok(!!r.f2 && r.f2.pid === o.f2.pid && p2.role === 'facade' && p2.visiteId === o.ids.v2 && p2.type === 'image/png' && p2.n === o.f2.n, '7 second dossier : sa photo de façade aussi (' + JSON.stringify(p2) + ')');
    const pa = r.photos.filter(x => x.anomalieId === o.aid);
    R.ok(JSON.stringify(r.aPhotos) === JSON.stringify(o.aPhotos) && pa.length === 2 && pa.every(x => x.cles === CLES_ANOM), '7 photos d\'anomalie restaurées comme avant (' + JSON.stringify(pa.map(x => x.cles)) + ')');
    /* fichier de la façade du dossier 1 retiré du zip ; l'étude, supprimée d'abord, est restaurée sans question */
    const chemin = await q.evaluate(async b64 => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
      const z = await JSZip.loadAsync(u); return Object.keys(z.files).find(n => /\/1_facade\.jpg$/.test(n)) || ''; }, o.zip);
    const zip2 = await q.evaluate(async ([b64, chemin]) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
      const z = await JSZip.loadAsync(u); z.remove(chemin); const b = await z.generateAsync({type: 'uint8array'}); let t = '';
      for (let i = 0; i < b.length; i += 0x8000) t += String.fromCharCode.apply(null, Array.from(b.subarray(i, i + 0x8000))); return btoa(t); }, [o.zip, chemin]);
    const d = await q.evaluate(async e => { const T = window.__VT, n0 = (await T.DB.keysByIndex('photos', 'etudeId', e)).length; await T.deleteEtudeData(e);
      return {avant: n0, index: (await T.DB.keysByIndex('photos', 'etudeId', e)).length, tout: (await T.DB.all('photos')).length}; }, o.ids.e);
    R.ok(d.avant === 4 && !d.index && !d.tout, '8 étude restaurée supprimée (deux photos de façade, deux d\'anomalie) : aucune photo ne reste (' + JSON.stringify(d) + ')');
    const ok2 = await restaurer(q, zip2);
    await C.pause(q, 800);
    const r2 = await lire();
    R.ok(!!chemin && ok2 === true && r2.v1 && !r2.a1 && !r2.photos.some(x => x.visiteId === o.ids.v && x.role === 'facade') && !!r2.f2 && r2.f2.pid === o.f2.pid
      && JSON.stringify(r2.aPhotos) === JSON.stringify(o.aPhotos), '7 fichier de la façade absent du zip : v.facade retiré de ce dossier, sans erreur ; l\'autre dossier et les photos d\'anomalie restent ('
      + JSON.stringify({ok2, f1: r2.f1, f2: r2.f2, aPhotos: r2.aPhotos}) + ')');
  });

  await cas('10', async () => {
    const r = await q.evaluate(async () => {
      const T = window.__VT, t = '2026-11-08T08:00:00.000Z', c = document.createElement('canvas'); c.width = 40; c.height = 30;
      const g = c.getContext('2d'); g.fillStyle = '#393'; g.fillRect(0, 0, 40, 30);
      const jpg = new Uint8Array(await (await new Promise(r => c.toBlob(r, 'image/jpeg', 0.8))).arrayBuffer());
      const e = {id: 'e-ancienne-fictive', nom: 'Étude ancienne fictive', createdAt: t, updatedAt: t};
      const v3 = {id: 'v-ancien-3', etudeId: e.id, ordre: 0, numero: '3', adresse: '16 rue Fictive', commune: '99000 Ville-Exemple', nom: 'Nom Fictif', tel: '', mail: '', domicile: '', domVille: '',
        rdv: '', excel: [], refCad: '', demande: '', typeProp: '', nbLog: '', statut: 'visitee', dateVisite: '2026-11-08', aucuneAnomalie: false, obsEP: '', obsEU: '', observations: '',
        absentDernierImport: false, createdAt: t, updatedAt: t};
      const v4 = Object.assign({}, v3, {id: 'v-ancien-4', ordre: 1, numero: '4', adresse: '18 rue Fictive', statut: 'a_visiter', dateVisite: ''});
      const a = {id: 'a-ancienne-fictive', etudeId: e.id, visiteId: v3.id, reseau: 'EU', observation: 'Regard EU : tampon béton (anomalie fictive)', preconisation: 'Remplacer le tampon (fictif)',
        localisation: '', installation: '', categorie: 'autre', photos: ['ph-ancienne-fictive'], photoNonRequise: false, brouillon: false, createdAt: t, updatedAt: t};
      const root = 'Obs & preco - Etude ancienne fictive', chemin = root + '/3 - 16 rue Fictive/3_A1_1.jpg', z = new JSZip();
      z.file(chemin, jpg);
      z.file(root + '/_sauvegarde/vede-terrain-sauvegarde.json', JSON.stringify({format: 'vede-terrain', version: 1, app: '1.7.5', exportedAt: t, etude: e, visites: [v3, v4], anomalies: [a],
        photos: [{id: 'ph-ancienne-fictive', anomalieId: a.id, visiteId: v3.id, path: chemin, type: 'image/jpeg', w: 40, h: 30, createdAt: t}], biblio: [], plans: [], fonds: []}));
      const ok = await T.restoreZip(await z.generateAsync({type: 'blob'}));
      const ph = await T.DB.get('photos', 'ph-ancienne-fictive'), vs = await T.DB.byIndex('visites', 'etudeId', e.id);
      return {ok, n: jpg.length, cles: ph ? Object.keys(ph).join(',') : '', pn: ph ? ph.data.byteLength : 0, facade: vs.some(v => 'facade' in v), nv: vs.length};
    });
    R.ok(r.ok === true && r.cles === CLES_ANOM && r.pn === r.n && !r.facade && r.nv === 2, '10 sauvegarde d\'avant m199 (sans rôle ni v.facade) restaurée comme avant : enregistrement sans rôle, dossiers sans v.facade ('
      + JSON.stringify(r) + ')');
    await q.waitForFunction(() => { const T = window.__VT; return !!T.S.etude && T.S.etude.id === 'e-ancienne-fictive' && T.S.visites.length === 2; }, null, {timeout: ATT});
    await C.pause(q, 300);
    const zip = await exporter(q), z = zip ? await lireZip(q, zip) : null;
    if (!z){ R.ok(false, '10 export : aucun fichier'); return; }
    const rel = z.noms.map(n => n.replace(/^[^/]*\//, '')), jpg = z.noms.filter(n => /\.jpg$/.test(n));
    R.ok(rel.length === 5 && !rel.some(n => /facade/i.test(n)) && !rel.some(n => /^4 - /.test(n)) && jpg.length === 1 && /\/3 - 16 rue Fictive\/3_A1_1\.jpg$/.test(jpg[0]) && z.tailles[jpg[0]] === r.n
      && rel.some(n => /^3 - 16 rue Fictive\/Préco 3[^/]*\.pdf$/.test(n)),
      '10 export : mêmes fichiers qu\'avant (la photo d\'anomalie, la fiche du dossier visité, le récapitulatif, le CSV, la sauvegarde ; rien pour le dossier « À visiter » vide) (' + JSON.stringify(rel) + ')');
    R.ok(z.photos.length === 1 && Object.keys(z.photos[0]).join(',') === IDX_ANOM && z.visites.every(v => !('facade' in v)), '10 sauvegarde : photoIndex et dossiers comme avant ('
      + JSON.stringify(z.photos.map(x => Object.keys(x).join(','))) + ')');
  });

  /* 11 (m200) : sauvegarde de la même étude restaurée par-dessus ; « Remplacer l'étude ? » annonce les photos de façade de cet appareil
     qu'elle ne rend pas. Dossiers n° 3 et 4 de l'étude du témoin 10 */
  await cas('11', async () => {
    const E = 'e-ancienne-fictive', V3 = 'v-ancien-3', V4 = 'v-ancien-4', AUTRE = 'ph-facade-autre-fictive';
    const UNE = '1 photo de façade de cet appareil, absente de cette sauvegarde, sera effacée.', DEUX = '2 photos de façade de cet appareil, absentes de cette sauvegarde, seront effacées.';
    const facadeDit = t => /photos? de façade/.test(t);
    /* photo de la façade prise dans le dossier ; rend son identifiant, lu en base */
    const photographier = async (vid, coul) => {
      await q.evaluate(h => { location.hash = h; }, '#/e/' + E + '/v/' + vid);
      await q.waitForFunction(vid => { const r = window.__VT.S.route; return !!r && r.vid === vid && !r.aid && !!document.querySelector('#facade-box [data-act="facade-cam"]'); }, vid, {timeout: ATT});
      await C.pause(q, 300);
      await choisir(q, '#facade-box [data-act="facade-cam"]', await image(q, 40, 30, coul)); await vignette(q, ''); await C.pause(q, 500);
      return q.evaluate(async vid => { const v = await window.__VT.DB.get('visites', vid); return v && v.facade ? v.facade.pid : null; }, vid);
    };
    /* état en base : les deux dossiers et les photos de façade de l'étude (identifiant et taille) */
    const lire = () => q.evaluate(async ([E, V3, V4]) => { const T = window.__VT, v3 = await T.DB.get('visites', V3), v4 = await T.DB.get('visites', V4);
      const ph = (await T.DB.byIndex('photos', 'etudeId', E)).filter(x => x.role === 'facade');
      return {v3: JSON.stringify(v3 || null), v4: JSON.stringify(v4 || null), f3: v3 && v3.facade ? v3.facade.pid : null, a3: !!v3 && 'facade' in v3, f4: v4 && v4.facade ? v4.facade.pid : null,
        photos: ph.map(x => x.id + ' : ' + x.data.byteLength).sort()}; }, [E, V3, V4]);
    /* sauvegarde refaite : 'v175', comme sur une tablette restée en v1.7.5 (ni fichier ni entrée de photoIndex pour la façade, v.facade gardé) ;
       'autre', la photo de façade du dossier n° 3 sous un autre identifiant */
    const refaire = (b64, mode) => q.evaluate(async ([b64, mode, V3, AUTRE]) => {
      const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
      const z = await JSZip.loadAsync(u), nj = Object.keys(z.files).find(n => /_sauvegarde\/vede-terrain-sauvegarde\.json$/.test(n)), js = JSON.parse(await z.file(nj).async('string'));
      if (mode === 'v175'){ js.photos.filter(x => x.role === 'facade').forEach(x => z.remove(x.path)); js.photos = js.photos.filter(x => x.role !== 'facade'); }
      else { const v = js.visites.find(x => x.id === V3), ph = js.photos.find(x => !!v && !!v.facade && x.id === v.facade.pid); if (!ph) return null; ph.id = AUTRE; v.facade.pid = AUTRE; }
      z.file(nj, JSON.stringify(js));
      const b = await z.generateAsync({type: 'uint8array'}); let t = '';
      for (let i = 0; i < b.length; i += 0x8000) t += String.fromCharCode.apply(null, Array.from(b.subarray(i, i + 0x8000)));
      return btoa(t); }, [b64, mode, V3, AUTRE]);
    /* restauration jusqu'à « Remplacer l'étude ? » : texte de la fenêtre, puis « Annuler » ou « Remplacer » ; rend le texte et le résultat de restoreZip */
    const remplacer = async (b64, bouton) => {
      await q.evaluate(b64 => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
        window.__m200 = window.__VT.restoreZip(new Blob([u], {type: 'application/zip'})); }, b64);
      const texte = await q.waitForFunction(() => { const m = Array.from(document.querySelectorAll('#modal-root .modal')).find(x => (x.querySelector('.m-title') || {}).textContent === 'Remplacer l\'étude ?');
        return m ? m.querySelector('.m-body').textContent : false; }, null, {timeout: ATT}).then(h => h.jsonValue());
      await C.pause(q, 500);
      await q.click(bouton === 'Remplacer' ? '#modal-root .danger-solid' : '#modal-root .m-foot button:not(.danger-solid)');
      const ok = await q.evaluate(() => window.__m200);
      await C.pause(q, 800);
      return {texte, ok};
    };
    /* (1) photo de façade au dossier n° 3 ; la sauvegarde « v1.7.5 » ne la rend pas */
    const pid3 = await photographier(V3, '#c33'), zip1 = await exporter(q), z175 = zip1 ? await refaire(zip1, 'v175') : null;
    if (!pid3 || !z175){ R.ok(false, '11 préparation : photo du dossier n° 3 (' + pid3 + ') ou sauvegarde absente'); return; }
    const s0 = await lire(), r1 = await remplacer(z175, 'Annuler'), s1 = await lire();
    R.ok(r1.texte.indexOf('L\'étude « Étude ancienne fictive » existe déjà sur cet appareil.') === 0 && r1.texte.endsWith('. ' + UNE),
      '11a sauvegarde de la même étude sans la photo de façade du dossier n° 3 (v.facade gardé, fichier absent, comme sur une tablette restée en v1.7.5) : '
      + '« Remplacer l\'étude ? » finit par « ' + UNE + ' » (obtenu : « ' + r1.texte + ' »)');
    R.ok(r1.ok === false && s0.photos.length === 1 && s1.f3 === pid3 && s1.v3 === s0.v3 && JSON.stringify(s1.photos) === JSON.stringify(s0.photos),
      '11a « Annuler » : la photo et le dossier restent intacts (' + JSON.stringify({ok: r1.ok, f3: s1.f3, photos: s1.photos}) + ')');
    const r1b = await remplacer(z175, 'Remplacer'), s1b = await lire();
    R.ok(r1b.ok === true && r1b.texte === r1.texte && s1b.v3 !== 'null' && !s1b.a3 && !s1b.photos.length,
      '11a « Remplacer » : la photo est effacée et v.facade tombe, comme avant (' + JSON.stringify({ok: r1b.ok, a3: s1b.a3, photos: s1b.photos}) + ')');
    /* (2) photos de façade aux dossiers n° 3 et 4, toutes deux absentes de la sauvegarde : pluriel */
    const pid3b = await photographier(V3, '#36c'), pid4 = await photographier(V4, '#c90');
    const s2a = await lire(), r2 = await remplacer(z175, 'Annuler'), s2 = await lire();
    R.ok(!!pid3b && !!pid4 && r2.ok === false && r2.texte.endsWith('. ' + DEUX) && r2.texte.indexOf(UNE) < 0 && s2.f3 === pid3b && s2.f4 === pid4 && s2.v3 === s2a.v3 && s2.v4 === s2a.v4
      && s2.photos.length === 2, '11b deux photos de façade absentes de la sauvegarde : « ' + DEUX + ' » ; « Annuler » n\'y touche pas (obtenu : « ' + r2.texte + ' »)');
    /* (3) sauvegarde qui contient les photos (export de cet appareil) : aucune phrase sur la façade ; « Remplacer » les rend */
    const zip3 = await exporter(q), r3 = zip3 ? await remplacer(zip3, 'Remplacer') : {texte: '', ok: null}, s3 = await lire();
    R.ok(r3.ok === true && !facadeDit(r3.texte) && s3.f3 === pid3b && s3.f4 === pid4 && JSON.stringify(s3.photos) === JSON.stringify(s2.photos),
      '11c sauvegarde qui contient les photos de façade (export) : aucune phrase sur la façade ; « Remplacer » les rend (obtenu : « ' + r3.texte + ' » ; ' + JSON.stringify(s3.photos) + ')');
    /* (4) la sauvegarde rend au dossier n° 3 une autre photo de façade : aucune phrase */
    const zAutre = zip3 ? await refaire(zip3, 'autre') : null, r4 = zAutre ? await remplacer(zAutre, 'Remplacer') : {texte: '', ok: null}, s4 = await lire();
    R.ok(r4.ok === true && !facadeDit(r4.texte) && s4.f3 === AUTRE && s4.f4 === pid4 && !s4.photos.some(x => x.indexOf(pid3b + ' : ') === 0),
      '11d sauvegarde dont le dossier n° 3 a une autre photo de façade : aucune phrase ; « Remplacer » pose cette photo, l\'ancienne effacée (obtenu : « ' + r4.texte + ' » ; '
      + JSON.stringify(s4.photos) + ')');
  });
}

/* 12 (m200) : LISEZMOI.txt de l'application lue (--app compris), fin de « MISE À JOUR DE L'APPLICATION » : les deux puces, mot pour mot (espaces
   réduits), dans cet ordre, juste après celle qui finit par « mettez d'abord la tablette à jour. » */
const PUCE_FACADE = '- Mettez aussi à jour toutes les tablettes avant de prendre une photo de façade : une tablette restée en v1.7.5, ou plus ancienne, ne la '
  + 'montre pas et ne l\'exporte pas. Une sauvegarde faite sur elle, restaurée sur une tablette à jour, efface la photo de la façade ; la restauration le '
  + 'signale avant de remplacer l\'étude.';
const PUCE_PUITS = '- Mettez aussi à jour toutes les tablettes avant d\'ouvrir le croquis ou le constat d\'un dossier où une destination s\'appelle « Puits '
  + 'd\'infiltration », « Puits filtrant » ou « Puits canadien » : une tablette restée en v1.7.2, v1.7.3, v1.7.4 ou v1.7.5 la juge encore comme un puits '
  + '(anomalie « rejet dans un puits », non conforme) et met à jour le constat non signé qui suit le croquis, à l\'ouverture du constat comme à la '
  + 'fermeture du croquis ; n\'y signez pas un tel constat.';
function notice(){
  const fs = require('fs'), path = require('path'), n = s => String(s).replace(/\s+/g, ' ');
  let t = ''; try { t = fs.readFileSync(path.join(C.dossierApp(), 'LISEZMOI.txt'), 'utf8'); } catch (e){}
  const i = t.indexOf('MISE À JOUR DE L\'APPLICATION'), maj = i >= 0 ? n(t.slice(i)) : '';
  const a = maj.indexOf('mettez d\'abord la tablette à jour. ' + PUCE_FACADE) >= 0, b = maj.indexOf(PUCE_FACADE + ' ' + PUCE_PUITS) >= 0;
  R.ok(a, '12 LISEZMOI.txt, « MISE À JOUR DE L\'APPLICATION », après « mettez d\'abord la tablette à jour. » : « ' + PUCE_FACADE + ' » (section '
    + (i >= 0 ? 'trouvée' : 'absente') + ')');
  R.ok(b, '12 LISEZMOI.txt, puis : « ' + PUCE_PUITS + ' »');
}

(async () => {
  let A = null, B = null, o = {zip: null};
  await cas('12', async () => notice());
  try {
    A = await C.ouvrir(); A.p.setDefaultTimeout(ATT);
    o = await profilOrigine(A.p);
    R.ok(!A.erreurs.length, 'profil d\'origine : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 3).join(' | ') : ''));
  } catch (e){ R.ok(false, 'exception du test (profil d\'origine) : ' + (e && e.stack || e)); }
  finally { if (A) await A.fermer(); }
  try {
    B = await C.ouvrir(); B.p.setDefaultTimeout(ATT);
    await profilRestaure(B.p, o);
    R.ok(!B.erreurs.length, 'profil restauré : aucune erreur dans la console' + (B.erreurs.length ? ' : ' + B.erreurs.slice(0, 3).join(' | ') : ''));
  } catch (e){ R.ok(false, 'exception du test (profil restauré) : ' + (e && e.stack || e)); }
  finally { if (B) await B.fermer(); R.fin(); }
})();
