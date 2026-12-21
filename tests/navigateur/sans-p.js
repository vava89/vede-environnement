// m221 (cas rare n° 9 de la liste triée de .claude/conception-mineurs.md ; Q20 a du 20 déc. 2026) : croquis enregistré avec des éléments
// sans propriétés (« p » absent ou null : fichier ancien, copie ou dossier abîmé [p]), dans l'application. Plan fictif injecté et
// enregistré (WC, regard R, boîte EU B, raccord, collecteur EU ; tuyaux T0 à T2), puis, dans la base, le tuyau T1 entre le regard et la
// boîte sans p et le regard au p null.
// n1 (T1, T2) : résumé du dossier (vcResume) calculé, plan PDF (vcPdf) écrit ; réouverture par le bouton du dossier : l'éditeur reste
//      ouvert, sans « Croquis illisible » ; T1 et R ont le p de leur création (VCroquis.defautsLn, defautsPt) ; la base n'est pas réécrite à
//      la seule ouverture (D2 : croquis enregistré avec sa vue).
// n2 (T2) : toucher le regard : sa fiche s'ouvre ; « Fonte » choisi : gardé ; Contrôles s'ouvre.
// n3 (T3) : Annuler puis Rétablir après l'ouverture : sans exception, le tampon revient puis repart ; état d'annulation fabriqué avec un
//      tuyau sans p (restaurer) : sans exception, p complété ; à la fermeture, la forme complétée est enregistrée avec le changement.
// n4 (T4 ; relecture de m221, défaut 1) : dans un profil neuf, regard EU au tampon béton : anomalie « tampon béton » au dossier ; puis,
//      dans la base, le regard au p null : le rappel du dossier la compte à signaler (aucune à retirer) ; à l'ouverture, elle est gardée et
//      signalée, en mémoire et en base, sans copie de retrait ; fermeture, seconde ouverture : elle reste.
// n4 e (seconde reprise, D5) : descente EP D vers la destination « Mare » E, jugée non conforme : anomalie « Descente EP : rejet dans la
//      mare » au dossier ; constat signé. Puis, dans la base, E au p null et le tuyau sans p : la règle, encore produite, devient « à
//      arbitrer » d'office ; le rappel ne compte pas l'anomalie à retirer ; à la seule réouverture, après un geste ordinaire (la descente
//      déplacée d'un glissé), à une seconde ouverture et dans la sauvegarde restaurée dans un profil neuf, elle reste, avec son texte, son
//      réseau et sa nature, marquée garde et gardeP, sans copie de retrait ; « Écartée » dans Contrôles, puis « Retirer » confirmé : elle
//      est retirée, avec sa copie ; le constat signé ne change pas.
// n4 f à i (troisième reprise, D6) : même anomalie figée, dans un profil neuf. Le tuyau supprimé puis « Annuler » : enregistrement
//      identique (codes, préconisation gestEP, aucun rappel), en mémoire et en base, après fermeture et réouverture aussi (f) ; E jugée nc
//      sur sa fiche : la règle la retient de nouveau, sous un autre texte ; l'enregistrement ne change que par croquis.texte, qui suit le
//      dessin (texteGel null ; attente adaptée à la quatrième reprise, D7) ; « Annuler » : enregistrement d'avant, sans dialogue (g) ;
//      « Retenue », allumée, touchée : ni décision ni pas d'annulation (h) ; « Écartée » : le dialogue ne dit ni « complétée dans le
//      dossier » ni « telle quelle » ; confirmé : retirée, copie sans gardeP (i1) ; « Annuler » ne la rend pas ; « Retenue » la recrée,
//      ordinaire, au texte du dessin (i2).
// n4 j (quatrième reprise, D7) : même anomalie figée, profil neuf ; E rejugée nc sur sa fiche (vraie puce), « Supprimer ce croquis » des
//      Réglages du croquis, confirmé : déliée sous le texte du dessin ; nouveau croquis au même dessin : l'anomalie déliée est reprise,
//      une seule en mémoire et en base, préconisation gestEP une fois.
// n4 k (cinquième reprise, D8) : de même, mais le nouveau croquis refait le dessin d'origine (« Mare » jugée nc) : déliée sous le texte
//      du dessin et le texte d'avant (texteAv) ; la règle au texte d'avant la reprend : une seule anomalie en mémoire et en base, sans
//      regle ni texteAv, préconisation gestEP une fois.
// n4 l (sixième reprise, D8 complétée : le texte prime sur le texte d'avant) : la figée de n4 k, rejugée nc, « Supprimer ce croquis » :
//      déliée sous ses deux textes ; nouveau croquis au dessin « Lac » : anomalie ordinaire créée, sa localisation saisie ; ce croquis
//      corrigé (« Mare ») : son texte devient le texte d'avant de la figée ; supprimé à son tour : elle est déliée sous ce texte ; troisième
//      croquis comme le dernier dessin : elle est reprise par son texte ; deux anomalies en mémoire et en base, préconisation une fois.
// Aucune erreur dans la console. Données fictives seulement.
// Sur d090864 (avant m221) : 4/39 (la base non réécrite, n1 e ; l'anomalie avant la perte, n4 a et e1 ; le constat signé, n4 e8) : le
// résumé et le plan PDF lèvent l'exception de l'analyse (« sens »), la réouverture se referme sur « Croquis illisible », la suite ne peut
// se faire (n4 f1, j et k : exception, f2 à i2 non atteints). Sur la première version de m221 : 14/17 (n4 b à d : l'anomalie comptée à retirer,
// puis retirée de la mémoire et de la base à la seule ouverture). Sur sa première reprise : 20/26 (n4 e2 à e7 : l'anomalie « à arbitrer »
// d'office comptée à retirer, puis retirée à la seule réouverture). Sur sa seconde reprise : 27/33 (n4 f1 à i2 : codes vidés et rappel
// après « Annuler », gardeP ôtée par la règle qui la retient, décision « retenue » écrite par la puce allumée, dialogue faux ; i2 : suite des précédents).
// Sur sa troisième reprise : 33/35 (n4 g : croquis.texte ne suit pas le dessin ; n4 j : déliée sous le texte d'avant le gel, le nouveau
// croquis en crée une seconde). Sur sa quatrième reprise : 36/37 (n4 k : déliée sous le seul texte du dessin, le nouveau croquis au
// dessin d'origine en crée une seconde, en mémoire et en base). Sur sa cinquième reprise : 38/39 (n4 l : la figée et l'ordinaire
// s'empêchaient l'une l'autre, le troisième croquis créait une troisième anomalie, en mémoire et en base).
'use strict';
const C = require('./commun');
const R = C.rapport('sans-p');
const JS = x => JSON.stringify(x);

/* WC W → regard R → boîte EU B → raccord j du collecteur EU C, autour de (x, y) */
function plan(x, y){
  const o = [C.P('W', 'wc', x, y + 12, {niv: 'rdc'}), C.P('R', 'regard', x, y + 7), C.P('B', 'boite', x, y + 3, {res: 'EU'}), C.J('j', x, y)], I = C.index(o);
  return o.concat([C.L('T0', 'tr', ['W', 'R'], I, {res: 'EU'}), C.L('T1', 'tr', ['R', 'B'], I, {res: 'EU'}), C.L('T2', 'tr', ['B', 'j'], I, {res: 'EU'}),
    C.L('C', 'col', [[x - 10, y], 'j', [x + 10, y]], I)]);
}
/* p de T1 et de R dans le croquis ouvert (« absent » : pas de clé p) et ceux de leur création */
const pEditeur = p => p.evaluate(() => { const S = window.__vcEd && window.__vcEd.etat, d = S && S.doc, e = id => d && (d.el || []).find(x => x.id === id), V = window.VCroquis;
  const q = x => !x ? 'élément absent' : 'p' in x ? x.p : 'absent';
  return {T1: q(e('T1')), R: q(e('R')), T1c: V.defautsLn('tr'), Rc: V.defautsPt('regard')}; });
/* plan enregistré dans la base (après les écritures en attente) */
const planBase = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const d = await T.DB.get('plans', v.id);
  const e = id => d.el.find(x => x.id === id); return {rev: d.rev, T1: 'p' in e('T1') ? e('T1').p : 'absent', R: e('R').p, n: d.el.length}; });
const ouvert = p => p.evaluate(() => !!document.querySelector('#modal-root .vc'));

/* n4 (relecture de m221, défaut 1) : WC → regard R au tampon béton → boîte EU → collecteur EU, dans un profil neuf ; anomalies du dossier
   (en mémoire et en base) : texte, réseau, marques garde et orpheline ; copies de retrait du plan ouvert */
const anomsN4 = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves();
  const f = a => a.observation + ' ' + a.reseau + (a.croquis && a.croquis.garde ? ' gardée' : '') + (a.croquis && a.croquis.orpheline ? ' signalée' : '');
  return {mem: T.S.anoms.filter(a => a.visiteId === v.id).map(f), db: (await T.DB.all('anomalies')).filter(a => a.visiteId === v.id).map(f)}; });
const rouvrir = async p => {
  await p.click('[data-act="vc-ouvrir"]');
  await p.waitForFunction(() => window.__vcEd && window.__vcEd.doc() && document.querySelector('#modal-root .vc'), null, {timeout: 8000}).catch(() => {});
  await C.pause(p, 1500);
};
async function n4(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p);
    const v0 = await C.vue(p), x = v0.cx, y = v0.cy;
    const o = [C.P('W', 'wc', x, y + 12, {niv: 'rdc'}), C.P('R', 'regard', x, y + 7, {tampon: 'beton'}), C.P('B', 'boite', x, y + 3, {res: 'EU'}), C.J('j', x, y)], I = C.index(o);
    await C.injecter(p, {el: o.concat([C.L('T0', 'tr', ['W', 'R'], I, {res: 'EU'}), C.L('T1', 'tr', ['R', 'B'], I, {res: 'EU'}), C.L('T2', 'tr', ['B', 'j'], I, {res: 'EU'}),
      C.L('C', 'col', [[x - 10, y], 'j', [x + 10, y]], I)])});
    await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
    await C.fermerCroquis(p);
    const UNE = 'Regard EU : tampon béton EU', a0 = await anomsN4(p);
    R.ok(JS(a0) === JS({mem: [UNE], db: [UNE]}), 'n4 a dossier : l\'anomalie NC « Regard EU : tampon béton » créée par le croquis, intacte (' + JS(a0) + ')');
    /* le regard perd son p dans la base ; résumé du dossier oublié */
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const d = await T.DB.get('plans', v.id);
      d.el.find(e => e.id === 'R').p = null; await T.DB.put('plans', d); T.VC_RESUMES.delete(v.id); T.render(); });
    await C.pause(p, 600);
    const rs = await p.evaluate(async () => { const T = window.__VT; try { const r = await T.vcResume(T.S.visites[0]); return r ? {aRetirer: r.aRetirer, aSignaler: r.aSignaler} : 'nul'; } catch (e){ return 'exception : ' + e.message; } });
    R.ok(JS(rs) === JS({aRetirer: 0, aSignaler: 1}), 'n4 b résumé du dossier : rien à retirer, une anomalie à signaler (' + JS(rs) + ')');
    await rouvrir(p);
    const a1 = await anomsN4(p), sv1 = await p.evaluate(() => { const S = window.__vcEd && window.__vcEd.etat; return S && S.doc ? Object.keys(S.doc.sauvegardes || {}) : 'éditeur fermé'; });
    const G = UNE + ' gardée signalée';
    R.ok(await ouvert(p) && JS(a1) === JS({mem: [G], db: [G]}) && JS(sv1) === '[]', 'n4 c réouverture par le bouton du dossier, sans rien toucher : l\'anomalie reste en mémoire et en base, '
      + 'gardée et signalée, sans copie de retrait (' + JS(a1) + ' ; copies ' + JS(sv1) + ')');
    if (await ouvert(p)) await C.fermerCroquis(p);
    const pR = await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const d = await T.DB.get('plans', v.id), r = d.el.find(e => e.id === 'R');
      return r.p && typeof r.p === 'object' ? 'objet' : JSON.stringify(r.p); });
    await rouvrir(p);
    const a2 = await anomsN4(p), ou2 = await ouvert(p);
    R.ok(pR === 'objet' && ou2 && JS(a2) === JS({mem: [G], db: [G]}), 'n4 d fermeture (forme complétée enregistrée : ' + pR + '), seconde ouverture : l\'anomalie reste en mémoire et en base ('
      + JS(a2) + ')');
    if (ou2) await C.fermerCroquis(p);
  } catch (e){ R.ok(false, 'n4 exception : ' + (e && e.message || e)); }
  finally { R.ok(!A.erreurs.length, 'n4 aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ').slice(0, 300) : '')); await A.fermer(); }
}

/* n4 e (seconde reprise de m221, D5) : descente EP D vers la destination « Mare » E, jugée non conforme sur sa fiche : anomalie « ep-exu:D »
   au dossier ; constat signé. Puis, dans la base, E au p null et le tuyau sans p : complétée, la destination n'est plus jugée ; la règle,
   toujours produite, devient « à arbitrer » d'office. Anomalies du dossier : texte, réseau, nature, marques garde, gardeP et orpheline */
const SIG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
const anomsMare = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves();
  const f = a => a.observation + ' ' + a.reseau + ' ' + T.natureAnom(a) + (a.croquis && a.croquis.garde ? ' gardée' : '') + (a.croquis && a.croquis.gardeP ? ' protégée' : '')
    + (a.croquis && a.croquis.orpheline ? ' signalée' : '');
  return {mem: T.S.anoms.filter(a => a.visiteId === v.id).map(f), db: (await T.DB.all('anomalies')).filter(a => a.visiteId === v.id).map(f)}; });
const copiesMare = p => p.evaluate(() => { const S = window.__vcEd && window.__vcEd.etat; return S && S.doc && document.querySelector('#modal-root .vc') ? Object.keys(S.doc.sauvegardes || {}) : 'éditeur fermé'; });
/* constat du dossier, en mémoire et en base */
const constatLu = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const b = await T.DB.get('visites', v.id);
  return {mem: JSON.stringify(v.constat), db: JSON.stringify(b && b.constat), signe: !!(v.constat && v.constat.signeLe && v.constat.fige)}; });
const versRoute = (p, quoi) => p.evaluate(async quoi => { const T = window.__VT, v = T.S.visites[0], h = '#/e/' + v.etudeId + '/v/' + v.id + (quoi ? '/' + quoi : '');
  if (location.hash !== h){ location.hash = h; await new Promise(r => setTimeout(r, 350)); } else T.render(); }, quoi);
/* sauvegarde de l'étude affichée (exportEtude ; le zip, capté à l'enregistrement, en base 64), puis sa restauration (restoreZip) : comme facade.js */
const exporter = p => p.evaluate(async () => {
  const T = window.__VT, S0 = window.__VT_SAVE; let blob = null;
  window.__VT_SAVE = async b => { blob = b; return true; };
  try { await T.exportEtude(); } finally { window.__VT_SAVE = S0; }
  if (!blob) return null;
  const u = new Uint8Array(await blob.arrayBuffer()); let s = '';
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, Array.from(u.subarray(i, i + 0x8000)));
  return btoa(s);
});
const restaurer = (p, b64) => p.evaluate(async b64 => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return window.__VT.restoreZip(new Blob([u], {type: 'application/zip'})); }, b64);
/* geste ordinaire : l'objet id choisi d'un toucher, puis déplacé d'un glissé du doigt (40 px vers la gauche) ; position et révision du plan */
async function deplacer(p, id){
  const pos = () => p.evaluate(id => { const S = window.__vcEd.etat, e = S.doc.el.find(x => x.id === id); return {x: e.x, y: e.y, rev: S.doc.rev || 0, sel: S.sel ? S.sel.id : null}; }, id);
  const e0 = await pos(), q0 = await C.ecranCv(p, e0.x, e0.y);
  await C.toucherCv(p, {x: Math.round(q0.x), y: Math.round(q0.y)});
  const e1 = await pos(), q1 = await C.ecranCv(p, e1.x, e1.y);
  await C.glisserDoigtCv(p, {x: Math.round(q1.x), y: Math.round(q1.y)}, {x: Math.round(q1.x) - 40, y: Math.round(q1.y)});
  const e2 = await pos();
  return {choisi: e1.sel, deplace: Math.hypot(e2.x - e0.x, e2.y - e0.y) > 0.1, rev: e2.rev > e0.rev};
}
async function n4e(){
  const A = await C.ouvrir(), p = A.p, MARE = 'ep-exu:D';
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p);
    const v0 = await C.vue(p), x = v0.cx, y = v0.cy;
    const o = [C.P('D', 'descente', x, y + 10, {visitable: 'oui', cote: 'avant'}), C.P('E', 'exutoire', x, y + 3, {nom: 'Mare', ab: 'Ma', art: 'la', ep: 'nc', cst: 'autre'})], I = C.index(o);
    await C.injecter(p, {el: o.concat([C.L('t1', 'tr', ['D', 'E'], I, {res: 'EP'})])});
    await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
    await C.fermerCroquis(p);
    const UNE = 'Descente EP : rejet dans la mare EP nc', a0 = await anomsMare(p);
    /* constat signé (geste « c-lock », signature fictive), puis retour au dossier */
    await p.evaluate(() => { window.__VT.S.visites[0].statut = 'visitee'; });
    await versRoute(p, 'constat'); await p.waitForSelector('[data-act="c-concl"]'); await C.pause(p, 300);
    const sig = await p.evaluate(async s => { const T = window.__VT, v = T.S.visites[0], res = await T.vcResume(v); if (res) T.constatDepuisCroquis(v, res, false);
      const c = v.constat; if (!c) return 'constat absent'; c.sigTech = s; await T.ACTIONS['c-lock'](); await T.flushSaves(); return c.signeLe && c.fige ? 'signé' : 'non signé'; }, SIG);
    await versRoute(p, ''); await p.waitForSelector('[data-act="vc-ouvrir"]'); await C.pause(p, 300);
    const cs0 = await constatLu(p);
    R.ok(JS(a0) === JS({mem: [UNE], db: [UNE]}) && sig === 'signé' && cs0.signe, 'n4 e1 dossier : l\'anomalie NC « Descente EP : rejet dans la mare » créée par le croquis, '
      + 'intacte ; constat signé (' + JS(a0) + ' ; ' + sig + ')');
    /* la destination perd son p, le tuyau le sien, dans la base ; résumé du dossier oublié */
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const d = await T.DB.get('plans', v.id);
      d.el.find(e => e.id === 'E').p = null; delete d.el.find(e => e.id === 't1').p; await T.DB.put('plans', d); T.VC_RESUMES.delete(v.id); T.render(); });
    await C.pause(p, 600);
    const rs = await p.evaluate(async () => { const T = window.__VT; try { const r = await T.vcResume(T.S.visites[0]); return r ? {aRetirer: r.aRetirer, aSignaler: r.aSignaler} : 'nul'; } catch (e){ return 'exception : ' + e.message; } });
    R.ok(JS(rs) === JS({aRetirer: 0, aSignaler: 0}), 'n4 e2 rappel du dossier : l\'anomalie n\'est pas comptée à retirer (' + JS(rs) + ')');
    const G = UNE + ' gardée protégée';
    await rouvrir(p);
    const a1 = await anomsMare(p), sv1 = await copiesMare(p);
    R.ok(await ouvert(p) && JS(a1) === JS({mem: [G], db: [G]}) && JS(sv1) === '[]', 'n4 e3 seule réouverture : l\'anomalie reste en mémoire et en base, avec son texte et sa nature, '
      + 'marquée (garde, gardeP), sans copie de retrait (' + JS(a1) + ' ; copies ' + JS(sv1) + ')');
    let dep = {};
    try { dep = await deplacer(p, 'D'); } catch (e){ dep = {err: e.message}; }
    const a2 = await anomsMare(p);
    R.ok(dep.choisi === 'D' && dep.deplace && dep.rev && JS(a2) === JS({mem: [G], db: [G]}), 'n4 e4 geste ordinaire ensuite (la descente choisie puis déplacée d\'un glissé) : '
      + 'l\'anomalie reste (' + JS(dep) + ' ; ' + JS(a2) + ')');
    if (await ouvert(p)) await C.fermerCroquis(p);
    await rouvrir(p);
    const a3 = await anomsMare(p);
    R.ok(await ouvert(p) && JS(a3) === JS({mem: [G], db: [G]}), 'n4 e5 fermeture, seconde ouverture : l\'anomalie reste (' + JS(a3) + ')');
    /* sauvegarde de l'étude, restaurée dans un profil neuf (restoreZip, lienValide) : l'anomalie y garde ses marques ; le rappel ne la compte
       pas à retirer ; à l'ouverture du croquis restauré, déjà complété (aucune complétion), elle reste */
    if (await ouvert(p)) await C.fermerCroquis(p);
    const zip = await exporter(p), Bq = await C.ouvrir(), q = Bq.p, e6 = {};
    try {
      e6.ok = zip ? await restaurer(q, zip) : 'pas d\'export';
      await q.waitForFunction(() => window.__VT.S.visites.length > 0, null, {timeout: 8000}).catch(() => {});
      await versRoute(q, ''); await q.waitForSelector('[data-act="vc-ouvrir"]'); await C.pause(q, 300);
      e6.avant = await anomsMare(q);
      e6.rappel = await q.evaluate(async () => { const T = window.__VT; try { const r = await T.vcResume(T.S.visites[0]); return r ? {aRetirer: r.aRetirer, aSignaler: r.aSignaler} : 'nul'; }
        catch (e){ return 'exception : ' + e.message; } });
      await rouvrir(q);
      e6.ouvert = await ouvert(q); e6.apres = await anomsMare(q);
      if (e6.ouvert) await C.fermerCroquis(q);
    } catch (e){ e6.err = String(e && e.message || e).split('\n')[0]; }
    finally { if (Bq.erreurs.length) e6.console = Bq.erreurs.slice(0, 2).join(' | ').slice(0, 200); await Bq.fermer(); }
    R.ok(e6.ok === true && e6.ouvert && JS(e6.avant) === JS({mem: [G], db: [G]}) && JS(e6.rappel) === JS({aRetirer: 0, aSignaler: 0}) && JS(e6.apres) === JS({mem: [G], db: [G]})
      && !e6.err && !e6.console, 'n4 e6 sauvegarde restaurée dans un profil neuf : l\'anomalie garde ses marques (garde, gardeP), le rappel ne la compte pas à retirer, '
      + 'elle reste à l\'ouverture ; aucune erreur dans la console de ce profil (' + JS(e6) + ')');
    await rouvrir(p);
    /* « Retirer » dans Contrôles : puce « Écartée », confirmation */
    await p.evaluate(() => { window.__vcEd.ouvrirPanneau('controles'); window.__vcEd.redessiner(); }); await C.pause(p, 400);
    const puce = v => '.vc .vc-chip[data-a="dec"][data-cle="' + MARE + '"][data-v="' + v + '"]';
    const lit = await p.evaluate(s => { const b = document.querySelector(s); return b ? b.getAttribute('aria-pressed') : 'absente'; }, puce('retenue'));
    let dlg = '';
    if (await p.$(puce('ecartee'))){
      await p.click(puce('ecartee')); await C.pause(p, 450);
      dlg = await p.evaluate(() => { const d = [...document.querySelectorAll('.vc .vc-modal')].pop(); return d ? d.textContent : ''; });
      if (dlg) { await p.click('.vc .vc-modal [data-r="1"]'); await C.pause(p, 800); }
    }
    const a4 = await anomsMare(p), sv4 = await copiesMare(p);
    R.ok(lit === 'true' && /Retirer l'anomalie A1 du dossier/.test(dlg) && JS(a4) === JS({mem: [], db: []}) && JS(sv4) === JS([MARE]), 'n4 e7 Contrôles : « Retenue » allumée ; '
      + '« Écartée », puis « Retirer » confirmé : l\'anomalie quitte la mémoire et la base, sa copie est écrite (puce ' + lit + ' ; dialogue ' + JS(dlg.slice(0, 60)) + ' ; '
      + JS(a4) + ' ; copies ' + JS(sv4) + ')');
    if (await ouvert(p)) await C.fermerCroquis(p);
    const cs1 = await constatLu(p);
    R.ok(cs1.signe && cs1.mem === cs0.mem && cs1.db === cs0.db, 'n4 e8 constat signé : son contenu figé ne change pas (mémoire et base, ' + (cs1.mem === cs0.mem) + ', ' + (cs1.db === cs0.db) + ')');
  } catch (e){ R.ok(false, 'n4 e exception : ' + (e && e.message || e)); }
  finally { R.ok(!A.erreurs.length, 'n4 e aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ').slice(0, 300) : '')); await A.fermer(); }
}

/* n4 f à i (troisième reprise de m221, D6) : l'anomalie « ep-exu:D » figée comme en n4 e (E au p null, tuyau sans p, réouverture : garde
   et gardeP), dans un profil neuf. Enregistrements de la visite, en mémoire et en base, clés triées, sans la date de mise à jour (sauf
   avecDate) ; au dossier, préconisations proposées au constat (precosAuto) et rappels « le croquis ne la produit plus » (issuesOf,
   constatIssues) */
const recsMare = (p, avecDate) => p.evaluate(async avecDate => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves();
  const tri = x => x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, k) => { o[k] = tri(x[k]); return o; }, {}) : x;
  const f = a => { const b = Object.assign({}, a); if (!avecDate) delete b.updatedAt; return JSON.stringify(tri(b)); };
  return {mem: T.S.anoms.filter(a => a.visiteId === v.id).map(f), db: (await T.DB.all('anomalies')).filter(a => a.visiteId === v.id).map(f)}; }, !!avecDate);
const dossierMare = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const L = T.anomsOf(v.id), prod = m => /produit plus/.test(m);
  return {precosAuto: Array.from(T.constatEval(v, L).precosAuto || []).sort(), rappels: T.issuesOf(v, L).map(i => i.msg || String(i)).filter(prod).length
    + (T.constatIssues(v, L) || []).map(x => typeof x === 'string' ? x : x.msg || JSON.stringify(x)).filter(prod).length}; });
const croquisDe = r => { try { return JSON.parse(r.mem[0]).croquis || {}; } catch (e){ return {}; } };
/* enregistrements lus par recsMare, leur lien « croquis » complété de champs (clés triées comme recsMare) */
const triCles = x => x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, k) => { o[k] = triCles(x[k]); return o; }, {}) : x;
const avecLien = (r, champs) => { const f = s => { const o = JSON.parse(s); o.croquis = Object.assign({}, o.croquis, champs); return JSON.stringify(triCles(o)); };
  return {mem: r.mem.map(f), db: r.db.map(f)}; };
async function n4f(){
  const A = await C.ouvrir(), p = A.p, MARE = 'ep-exu:D', dlgNav = [];
  /* cas de n4 f à i : une exception compte le premier cas non atteint, puis les suivants, pour un compte égal sur toute version */
  const CAS = ['n4 f1', 'n4 f2', 'n4 g', 'n4 h', 'n4 i1', 'n4 i2'], vus = [];
  const ok = (c, t) => { vus.push(CAS.find(k => t.indexOf(k + ' ') === 0)); R.ok(c, t); };
  p.on('dialog', async d => { dlgNav.push(d.type() + ' : ' + d.message().slice(0, 80)); await d.dismiss(); });
  const puce = v => '.vc .vc-chip[data-a="dec"][data-cle="' + MARE + '"][data-v="' + v + '"]';
  const controles = async () => { await p.evaluate(() => { window.__vcEd.ouvrirPanneau('controles'); window.__vcEd.redessiner(); }); await C.pause(p, 400); };
  const annuler = async () => { await p.click('.vc [data-a="annuler"]'); await C.pause(p, 900); };
  const modales = () => p.evaluate(() => document.querySelectorAll('.vc .vc-modal').length);
  /* règle de l'anomalie dans l'éditeur : texte et « à arbitrer » d'office */
  const regle = () => p.evaluate(m => { const a = (window.__vcEd.etat.an.anomalies || []).find(x => x.cle === m); return a ? {obs: a.obs, arbitrer: !!a.arbitrer} : null; }, MARE);
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p);
    const v0 = await C.vue(p), x = v0.cx, y = v0.cy;
    const o = [C.P('D', 'descente', x, y + 10, {visitable: 'oui', cote: 'avant'}), C.P('E', 'exutoire', x, y + 3, {nom: 'Mare', ab: 'Ma', art: 'la', ep: 'nc', cst: 'autre'})], I = C.index(o);
    await C.injecter(p, {el: o.concat([C.L('t1', 'tr', ['D', 'E'], I, {res: 'EP'})])});
    await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
    await C.fermerCroquis(p);
    await p.evaluate(() => { window.__VT.S.visites[0].statut = 'visitee'; });
    const ds0 = await dossierMare(p);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const d = await T.DB.get('plans', v.id);
      d.el.find(e => e.id === 'E').p = null; delete d.el.find(e => e.id === 't1').p; await T.DB.put('plans', d); T.VC_RESUMES.delete(v.id); T.render(); });
    await C.pause(p, 600);
    await rouvrir(p);
    const G = 'Descente EP : rejet dans la mare EP nc gardée protégée', a0 = await anomsMare(p), r0 = await recsMare(p), fige = JS(a0) === JS({mem: [G], db: [G]});
    /* f : le tuyau choisi, « Supprimer » puis « Annuler » (boutons de l'éditeur) : le dessin ne produit plus la clé, puis la produit de nouveau */
    await p.evaluate(() => window.__vcEd.selectionner('t1')); await C.pause(p, 400);
    const sup = await p.$('.vc [data-a="supprimer"]'); if (sup){ await sup.click(); await C.pause(p, 800); }
    const sansT1 = await p.evaluate(() => !window.__vcEd.etat.doc.el.some(e => e.id === 't1')), c1 = croquisDe(await recsMare(p));
    await annuler();
    const avecT1 = await p.evaluate(() => window.__vcEd.etat.doc.el.some(e => e.id === 't1')), r2 = await recsMare(p);
    ok(fige && ds0.precosAuto.indexOf('gestEP') >= 0 && sansT1 && c1.orpheline === true && JS(c1.codes) === JS(['gestEP']) && avecT1 && JS(r2) === JS(r0),
      'n4 f1 anomalie figée ; le tuyau supprimé : orpheline, ses codes gardés ; « Annuler » : enregistrement identique à celui d\'avant la suppression, en mémoire et en base ('
      + JS({fige, precos: ds0.precosAuto, sansT1, orpheline: c1.orpheline, codes: c1.codes, avecT1, identique: JS(r2) === JS(r0)}) + ')');
    await C.fermerCroquis(p);
    const r3 = await recsMare(p), ds3 = await dossierMare(p);
    await rouvrir(p);
    const r4 = await recsMare(p), ds4 = await dossierMare(p), ou4 = await ouvert(p);
    ok(JS(r3) === JS(r0) && JS(ds3) === JS({precosAuto: ['gestEP'], rappels: 0}) && ou4 && JS(r4) === JS(r0) && JS(ds4) === JS(ds3), 'n4 f2 fermeture, puis réouverture : '
      + 'enregistrement identique, préconisation « gestEP » proposée au constat, aucun rappel « le croquis ne la produit plus » au dossier ni au constat (' + JS({fermé: ds3, rouvert: ds4,
        identique: [JS(r3) === JS(r0), JS(r4) === JS(r0)]}) + ')');
    /* g : la destination jugée non conforme sur sa fiche (puce du jugement des EP) : la règle retient de nouveau l'anomalie ; puis « Annuler » */
    await p.evaluate(() => window.__vcEd.selectionner('E')); await C.pause(p, 400);
    const sel = '.vc [data-a="dest"][data-k="ep"][data-v="nc"]';
    if (!await p.$(sel)){ await p.evaluate(() => { try { window.__vcEd.ouvrirPanneau('fiche'); } catch (e){} }); await C.pause(p, 400); }
    const puceNc = await p.$(sel); if (puceNc){ await puceNc.click(); await C.pause(p, 900); }
    const g1 = await regle(), r5 = await recsMare(p), m0 = await modales();
    await annuler();
    const g2 = await regle(), r6 = await recsMare(p), m1 = await modales(), c0 = croquisDe(r0);
    /* quatrième reprise (D7) : la règle retient l'anomalie figée sous un autre texte ; seul croquis.texte suit le dessin, l'ancien noté (texteGel) */
    const r5att = avecLien(r0, {texte: g1 && g1.obs, texteGel: c0.texte !== undefined ? c0.texte : null});
    ok(!!puceNc && g1 && !g1.arbitrer && g2 && g2.arbitrer && JS(r5) === JS(r5att) && JS(r6) === JS(r0) && !m0 && !m1 && !dlgNav.length, 'n4 g destination jugée non conforme : la règle '
      + 'retient de nouveau l\'anomalie (texte « ' + (g1 && g1.obs) + ' »), dont l\'enregistrement ne change que par croquis.texte, qui suit le dessin (gardeP gardée ; D7) ; '
      + '« Annuler » : elle reste, en mémoire et en base, identique à celle d\'avant le jugement, sans dialogue (' + JS({puce: !!puceNc, regle: [g1 && g1.arbitrer, g2 && g2.arbitrer],
        texte: [croquisDe(r5).texte, croquisDe(r5).texteGel], identique: [JS(r5) === JS(r5att), JS(r6) === JS(r0)], dialogues: [m0, m1, dlgNav.length]}) + ')');
    /* h : Contrôles, la puce « Retenue », allumée, touchée : aucun pas d'annulation, aucune décision ni mise à jour du dossier */
    await controles();
    const lit = await p.evaluate(s => { const b = document.querySelector(s); return b ? b.getAttribute('aria-pressed') : 'absente'; }, puce('retenue'));
    const u0 = await p.evaluate(() => window.__vcEd.etat.undo.length), rd0 = await recsMare(p, true);
    if (lit !== 'absente'){ await p.click(puce('retenue')); await C.pause(p, 900); }
    const u1 = await p.evaluate(() => window.__vcEd.etat.undo.length), rd1 = await recsMare(p, true), a1 = await anomsMare(p);
    const dec = await p.evaluate(m => JSON.stringify(window.__vcEd.etat.doc.decisions[m] || null), MARE);
    ok(lit === 'true' && u1 === u0 && JS(rd1) === JS(rd0) && dec === 'null' && JS(a1) === JS({mem: [G], db: [G]}), 'n4 h « Retenue », allumée, touchée : rien ne change '
      + '(pas d\'annulation ' + u0 + ' → ' + u1 + ', décision ' + dec + ', enregistrement identique, date comprise : ' + (JS(rd1) === JS(rd0)) + ' ; ' + JS(a1) + ')');
    /* i : « Écartée », puis « Retirer » confirmé ; « Annuler » ; « Retenue » */
    let dlg = '';
    if (await p.$(puce('ecartee'))){
      await p.click(puce('ecartee')); await C.pause(p, 450);
      dlg = await p.evaluate(() => { const d = [...document.querySelectorAll('.vc .vc-modal')].pop(); return d ? d.textContent : ''; });
      if (dlg){ await p.click('.vc .vc-modal [data-r="1"]'); await C.pause(p, 800); }
    }
    const a7 = await anomsMare(p), sv7 = await p.evaluate(m => { const s = (window.__vcEd.etat.doc.sauvegardes || {})[m]; return s ? {garde: s.garde, gardeP: 'gardeP' in s} : null; }, MARE);
    ok(/Retirer l'anomalie A1 du dossier/.test(dlg) && !/complétée dans le dossier|telle quelle/.test(dlg) && JS(a7) === JS({mem: [], db: []}) && JS(sv7) === JS({garde: true, gardeP: false}),
      'n4 i1 « Écartée », puis « Retirer » : le dialogue ne dit ni « complétée dans le dossier » ni « telle quelle » ; confirmé, l\'anomalie quitte la mémoire et la base, sa copie '
      + 'est écrite sans gardeP (dialogue ' + JS(dlg.slice(0, 220)) + ' ; ' + JS(a7) + ' ; copie ' + JS(sv7) + ')');
    await annuler();
    const a8 = await anomsMare(p);
    await controles();
    const g9 = await regle();
    if (await p.$(puce('retenue'))){ await p.click(puce('retenue')); await C.pause(p, 900); }
    const a9 = await anomsMare(p), c9 = croquisDe(await recsMare(p)), A9 = g9 ? g9.obs + ' EP ' : '?';
    ok(JS(a8) === JS({mem: [], db: []}) && a9.mem.length === 1 && JS(a9.mem) === JS(a9.db) && a9.mem[0].indexOf(A9) === 0 && !('gardeP' in c9) && c9.cle === MARE,
      'n4 i2 « Annuler » ne la rend pas (règle « à arbitrer » d\'office) ; « Retenue » la recrée depuis sa copie, sans gardeP, avec le texte du dessin (' + JS(a8) + ' ; ' + JS(a9)
      + ' ; marques ' + JS({garde: c9.garde, gardeP: c9.gardeP}) + ')');
    if (await ouvert(p)) await C.fermerCroquis(p);
  } catch (e){
    const reste = CAS.filter(k => vus.indexOf(k) < 0), msg = 'exception : ' + (e && e.message || e);
    reste.forEach((k, n) => R.ok(false, k + (n ? ' non atteint (exception plus haut)' : ' ' + msg)));
    if (!reste.length) R.ok(false, 'n4 f à i ' + msg);
  }
  finally { R.ok(!A.erreurs.length, 'n4 f à i aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ').slice(0, 300) : '')); await A.fermer(); }
}

/* n4 j (quatrième reprise de m221, D7 ; défaut M-C) : l'anomalie « ep-exu:D » figée comme en n4 f, dans un profil neuf ; la destination
   rejugée non conforme sur sa fiche (vraie puce) : la règle la retient sous un autre texte, que croquis.texte suit ; « Supprimer ce
   croquis » (Réglages du croquis, confirmé ; « Délier » : vcDelier) ; puis un nouveau croquis au dessin identique : l'anomalie déliée est
   reprise, une seule anomalie en mémoire et en base, préconisation une fois (avant D7 : déliée sous le texte d'avant le gel, une seconde
   anomalie créée). Anomalies du dossier : texte, puis clé, règle, texte et codes du lien */
const lienMare = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves();
  const f = a => a.observation + ' | ' + JSON.stringify(a.croquis ? {cle: a.croquis.cle || null, regle: a.croquis.regle || null, texte: a.croquis.texte || null, codes: a.croquis.codes || null} : null);
  return {mem: T.S.anoms.filter(a => a.visiteId === v.id).map(f), db: (await T.DB.all('anomalies')).filter(a => a.visiteId === v.id).map(f)}; });
async function n4j(){
  const A = await C.ouvrir(), p = A.p, MARE = 'ep-exu:D', dlgNav = [];
  p.on('dialog', async d => { dlgNav.push(d.type() + ' : ' + d.message().slice(0, 80)); await d.dismiss(); });
  const regle = () => p.evaluate(m => { const a = (window.__vcEd.etat.an.anomalies || []).find(x => x.cle === m); return a ? {obs: a.obs, arbitrer: !!a.arbitrer} : null; }, MARE);
  const lien = s => { try { return JSON.parse(String(s).split(' | ')[1]) || {}; } catch (e){ return {}; } };
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p);
    const v0 = await C.vue(p), x = v0.cx, y = v0.cy;
    const o = [C.P('D', 'descente', x, y + 10, {visitable: 'oui', cote: 'avant'}), C.P('E', 'exutoire', x, y + 3, {nom: 'Mare', ab: 'Ma', art: 'la', ep: 'nc', cst: 'autre'})], I = C.index(o);
    await C.injecter(p, {el: o.concat([C.L('t1', 'tr', ['D', 'E'], I, {res: 'EP'})])});
    await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
    await C.fermerCroquis(p);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const d = await T.DB.get('plans', v.id);
      d.el.find(e => e.id === 'E').p = null; delete d.el.find(e => e.id === 't1').p; await T.DB.put('plans', d); T.VC_RESUMES.delete(v.id); T.render(); });
    await C.pause(p, 600);
    await rouvrir(p);
    const G = 'Descente EP : rejet dans la mare EP nc gardée protégée', fige = JS(await anomsMare(p)) === JS({mem: [G], db: [G]});
    await p.evaluate(() => window.__vcEd.selectionner('E')); await C.pause(p, 400);
    const sel = '.vc [data-a="dest"][data-k="ep"][data-v="nc"]';
    if (!await p.$(sel)){ await p.evaluate(() => { try { window.__vcEd.ouvrirPanneau('fiche'); } catch (e){} }); await C.pause(p, 400); }
    const puceNc = await p.$(sel); if (puceNc){ await puceNc.click(); await C.pause(p, 900); }
    const g1 = await regle(), dessin = await p.evaluate(() => JSON.parse(JSON.stringify(window.__vcEd.etat.doc.el)));
    await p.evaluate(() => { window.__vcEd.ouvrirPanneau('reglages'); window.__vcEd.redessiner(); }); await C.pause(p, 400);
    const bs = await p.$('.vc [data-a="docSuppr"]');
    if (bs){ await bs.click(); await C.pause(p, 500); await p.click('.vc .vc-modal [data-r="1"]');
      await p.waitForFunction(() => !document.querySelector('#modal-root .vc'), null, {timeout: 10000}).catch(() => {}); await C.pause(p, 800); }
    const supprime = !!bs && !await ouvert(p), l2 = await lienMare(p);
    await C.ouvrirCroquis(p);
    await C.injecter(p, {el: dessin});
    await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 600);
    const g2 = await regle();
    await C.fermerCroquis(p);
    const l3 = await lienMare(p), ds3 = await dossierMare(p);
    const autreTexte = !!g1 && !g1.arbitrer && g1.obs !== 'Descente EP : rejet dans la mare';
    const D2 = 'Descente EP : rejet dans la mare | ' + JS({cle: null, regle: 'ep-exu', texte: g1 && g1.obs, codes: ['gestEP']});
    const delie = JS(l2) === JS({mem: [D2], db: [D2]}), refait = !!g2 && !g2.arbitrer && g2.obs === (g1 && g1.obs);
    const une = l3.mem.length === 1 && JS(l3.db) === JS(l3.mem) && lien(l3.mem[0]).cle === MARE && JS(lien(l3.mem[0]).codes) === JS(['gestEP']);
    R.ok(fige && !!puceNc && autreTexte && supprime && delie && refait && une && JS(ds3.precosAuto) === JS(['gestEP']) && !dlgNav.length, 'n4 j destination rejugée non conforme '
      + '(règle retenue, texte « ' + (g1 && g1.obs) + ' »), « Supprimer ce croquis » : déliée sous ce texte ; nouveau croquis au même dessin : l\'anomalie déliée est reprise, une seule '
      + 'en mémoire et en base, préconisation une fois (' + JS({fige, puce: !!puceNc, supprime, déliée: l2.mem, refait: g2, anomalies: l3.mem, base: l3.db.length,
        precos: ds3.precosAuto, dialogues: dlgNav.length}) + ')');
  } catch (e){ R.ok(false, 'n4 j exception : ' + (e && e.message || e)); }
  finally { R.ok(!A.erreurs.length, 'n4 j aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ').slice(0, 300) : '')); await A.fermer(); }
}

/* lien de l'anomalie, texte d'avant compris (D8, croquis.texteAv) */
const lienMareAv = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves();
  const f = a => a.observation + ' | ' + JSON.stringify(a.croquis ? {cle: a.croquis.cle || null, regle: a.croquis.regle || null, texte: a.croquis.texte || null,
    texteAv: a.croquis.texteAv || null, codes: a.croquis.codes || null} : null);
  return {mem: T.S.anoms.filter(a => a.visiteId === v.id).map(f), db: (await T.DB.all('anomalies')).filter(a => a.visiteId === v.id).map(f)}; });
/* n4 k (cinquième reprise, D8 ; défaut M-D) : comme n4 j, mais le nouveau croquis refait le dessin d'origine (« Mare » jugée non
   conforme) : la déliée garde aussi le texte d'avant le jugement (texteAv) ; la règle qui le porte la reprend : une seule anomalie en
   mémoire et en base, sans regle ni texteAv, préconisation une fois */
async function n4k(){
  const A = await C.ouvrir(), p = A.p, MARE = 'ep-exu:D', ORIG = 'Descente EP : rejet dans la mare', dlgNav = [];
  p.on('dialog', async d => { dlgNav.push(d.type() + ' : ' + d.message().slice(0, 80)); await d.dismiss(); });
  const regle = () => p.evaluate(m => { const a = (window.__vcEd.etat.an.anomalies || []).find(x => x.cle === m); return a ? {obs: a.obs, arbitrer: !!a.arbitrer} : null; }, MARE);
  const lien = s => { try { return JSON.parse(String(s).split(' | ')[1]) || {}; } catch (e){ return {}; } };
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p);
    const v0 = await C.vue(p), x = v0.cx, y = v0.cy;
    const dessin0 = () => { const o = [C.P('D', 'descente', x, y + 10, {visitable: 'oui', cote: 'avant'}), C.P('E', 'exutoire', x, y + 3, {nom: 'Mare', ab: 'Ma', art: 'la', ep: 'nc', cst: 'autre'})];
      return o.concat([C.L('t1', 'tr', ['D', 'E'], C.index(o), {res: 'EP'})]); };
    await C.injecter(p, {el: dessin0()});
    await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
    await C.fermerCroquis(p);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const d = await T.DB.get('plans', v.id);
      d.el.find(e => e.id === 'E').p = null; delete d.el.find(e => e.id === 't1').p; await T.DB.put('plans', d); T.VC_RESUMES.delete(v.id); T.render(); });
    await C.pause(p, 600);
    await rouvrir(p);
    const G = ORIG + ' EP nc gardée protégée', fige = JS(await anomsMare(p)) === JS({mem: [G], db: [G]});
    await p.evaluate(() => window.__vcEd.selectionner('E')); await C.pause(p, 400);
    const sel = '.vc [data-a="dest"][data-k="ep"][data-v="nc"]';
    if (!await p.$(sel)){ await p.evaluate(() => { try { window.__vcEd.ouvrirPanneau('fiche'); } catch (e){} }); await C.pause(p, 400); }
    const puceNc = await p.$(sel); if (puceNc){ await puceNc.click(); await C.pause(p, 900); }
    const g1 = await regle();
    await p.evaluate(() => { window.__vcEd.ouvrirPanneau('reglages'); window.__vcEd.redessiner(); }); await C.pause(p, 400);
    const bs = await p.$('.vc [data-a="docSuppr"]');
    if (bs){ await bs.click(); await C.pause(p, 500); await p.click('.vc .vc-modal [data-r="1"]');
      await p.waitForFunction(() => !document.querySelector('#modal-root .vc'), null, {timeout: 10000}).catch(() => {}); await C.pause(p, 800); }
    const supprime = !!bs && !await ouvert(p), l2 = await lienMareAv(p);
    await C.ouvrirCroquis(p);
    await C.injecter(p, {el: dessin0()});
    await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 600);
    const g2 = await regle();
    await C.fermerCroquis(p);
    const l3 = await lienMareAv(p), ds3 = await dossierMare(p), l = lien(l3.mem[0]);
    const autreTexte = !!g1 && !g1.arbitrer && g1.obs !== ORIG;
    const D2 = ORIG + ' | ' + JS({cle: null, regle: 'ep-exu', texte: g1 && g1.obs, texteAv: ORIG, codes: ['gestEP']});
    const delie = JS(l2) === JS({mem: [D2], db: [D2]}), refait = !!g2 && !g2.arbitrer && g2.obs === ORIG;
    const une = l3.mem.length === 1 && JS(l3.db) === JS(l3.mem) && l.cle === MARE && l.regle === null && l.texteAv === null && JS(l.codes) === JS(['gestEP']);
    R.ok(fige && !!puceNc && autreTexte && supprime && delie && refait && une && JS(ds3.precosAuto) === JS(['gestEP']) && !dlgNav.length, 'n4 k destination rejugée non conforme '
      + '(texte « ' + (g1 && g1.obs) + ' »), « Supprimer ce croquis » : déliée sous ce texte et le texte d\'avant (texteAv) ; nouveau croquis au dessin d\'origine : l\'anomalie '
      + 'déliée est reprise, une seule en mémoire et en base, sans regle ni texteAv, préconisation une fois (' + JS({fige, puce: !!puceNc, supprime, déliée: l2.mem, refait: g2,
        anomalies: l3.mem, base: l3.db.length, precos: ds3.precosAuto, dialogues: dlgNav.length}) + ')');
  } catch (e){ R.ok(false, 'n4 k exception : ' + (e && e.message || e)); }
  finally { R.ok(!A.erreurs.length, 'n4 k aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ').slice(0, 300) : '')); await A.fermer(); }
}

/* n4 l (sixième reprise, D8 complétée ; défaut M-E) : la figée de n4 k, rejugée sur sa fiche puis déliée (texte du dessin, texte d'avant
   « mare ») ; un croquis B au dessin « Lac » crée une anomalie ordinaire, dont la localisation est saisie ; B corrigé (« Mare », comme
   l'original) : son texte devient le texte d'avant de la figée ; B supprimé à son tour : elle est déliée sous ce texte ; un croquis C comme
   le dernier dessin de B : elle est reprise par son texte, que le texte d'avant de la figée ne gêne pas (le texte prime) ; deux anomalies
   en mémoire et en base, rien de créé, préconisation une fois */
const anomsLoc = p => p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves();
  const f = a => { const c = a.croquis || {}; return JSON.stringify({id: a.id, obs: a.observation, loc: a.localisation || '', cle: c.cle || null, regle: c.regle || null,
    texte: c.texte || null, texteAv: c.texteAv || null, codes: c.codes || null}); };
  return {mem: T.S.anoms.filter(a => a.visiteId === v.id).map(f).sort(), db: (await T.DB.all('anomalies')).filter(a => a.visiteId === v.id).map(f).sort()}; });
async function n4l(){
  const A = await C.ouvrir(), p = A.p, MARE = 'ep-exu:D', ORIG = 'Descente EP : rejet dans la mare', LOC = 'Jardin (fictif)', dlgNav = [];
  p.on('dialog', async d => { dlgNav.push(d.type() + ' : ' + d.message().slice(0, 80)); await d.dismiss(); });
  const enregistrer = async () => { await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 600); };
  /* « Supprimer ce croquis » des Réglages du croquis, anomalies gardées */
  const supprimer = async () => {
    await p.evaluate(() => { window.__vcEd.ouvrirPanneau('reglages'); window.__vcEd.redessiner(); }); await C.pause(p, 400);
    const bs = await p.$('.vc [data-a="docSuppr"]'); if (!bs) return false;
    await bs.click(); await C.pause(p, 500);
    await p.click(await p.$('.vc .vc-modal [data-r="2"]') ? '.vc .vc-modal [data-r="2"]' : '.vc .vc-modal [data-r="1"]');
    await p.waitForFunction(() => !document.querySelector('#modal-root .vc'), null, {timeout: 10000}).catch(() => {}); await C.pause(p, 800);
    return !await ouvert(p);
  };
  const lu = l => l.map(s => JSON.parse(s)), de = (l, loc) => lu(l).filter(a => a.loc === loc);
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p);
    const v0 = await C.vue(p), x = v0.cx, y = v0.cy;
    const dessin = pE => { const o = [C.P('D', 'descente', x, y + 10, {visitable: 'oui', cote: 'avant'}), C.P('E', 'exutoire', x, y + 3, pE)];
      return JSON.parse(JSON.stringify(o.concat([C.L('t1', 'tr', ['D', 'E'], C.index(o), {res: 'EP'})]))); };
    const dMare = () => dessin({nom: 'Mare', ab: 'Ma', art: 'la', ep: 'nc', cst: 'autre'}), dLac = () => dessin({nom: 'Lac', ab: 'La', art: 'le', ep: 'nc', cst: 'autre'});
    /* croquis A ; dans la base, E au p null (la règle la fige) ; E rejugée nc sur sa fiche ; A supprimé */
    await C.injecter(p, {el: dMare()}); await enregistrer(); await C.fermerCroquis(p);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const d = await T.DB.get('plans', v.id);
      d.el.find(e => e.id === 'E').p = null; await T.DB.put('plans', d); T.VC_RESUMES.delete(v.id); T.render(); });
    await C.pause(p, 600); await rouvrir(p);
    await p.evaluate(() => window.__vcEd.selectionner('E')); await C.pause(p, 400);
    const sel = '.vc [data-a="dest"][data-k="ep"][data-v="nc"]';
    if (!await p.$(sel)){ await p.evaluate(() => { try { window.__vcEd.ouvrirPanneau('fiche'); } catch (e){} }); await C.pause(p, 400); }
    const puceNc = await p.$(sel); if (puceNc){ await puceNc.click(); await C.pause(p, 900); }
    const supA = await supprimer(), lA = await anomsLoc(p), a0 = lu(lA.mem)[0] || {};
    const fige = lA.mem.length === 1 && JS(lA.db) === JS(lA.mem) && a0.obs === ORIG && a0.cle === null && a0.regle === 'ep-exu' && !!a0.texte && a0.texte !== ORIG
      && a0.texteAv === ORIG && JS(a0.codes) === JS(['gestEP']);
    /* croquis B (« Lac ») : anomalie ordinaire créée ; l'opérateur saisit sa localisation */
    await C.ouvrirCroquis(p); await C.injecter(p, {el: dLac()}); await enregistrer(); await C.fermerCroquis(p);
    const n1 = await p.evaluate(async o => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves();
      const a = T.S.anoms.find(x => x.visiteId === v.id && x.croquis && x.croquis.cle === o.m); if (!a) return null;
      a.localisation = o.l; a.updatedAt = new Date().toISOString(); await T.DB.put('anomalies', a); return a.id; }, {m: MARE, l: LOC});
    /* B corrigé : la destination redevient « Mare » */
    await rouvrir(p); await C.injecter(p, {el: dMare()}); await enregistrer(); await C.fermerCroquis(p);
    const lB = await anomsLoc(p), b1 = de(lB.mem, LOC)[0] || {};
    const corrige = lB.mem.length === 2 && JS(de(lB.mem, '')) === JS([a0]) && b1.id === n1 && b1.obs === ORIG && b1.cle === MARE;
    /* B supprimé : l'ordinaire est déliée sous son texte */
    await rouvrir(p); const supB = await supprimer(), lB2 = await anomsLoc(p), b2 = de(lB2.mem, LOC)[0] || {};
    const deliee = lB2.mem.length === 2 && JS(lB2.db) === JS(lB2.mem) && JS(de(lB2.mem, '')) === JS([a0]) && b2.id === n1 && b2.cle === null && b2.regle === 'ep-exu'
      && b2.texte === ORIG && b2.texteAv === null;
    /* croquis C, comme le dernier dessin de B */
    await C.ouvrirCroquis(p); await C.injecter(p, {el: dMare()}); await enregistrer(); await C.fermerCroquis(p);
    const lC = await anomsLoc(p), ds = await dossierMare(p), c1 = de(lC.mem, LOC)[0] || {};
    const reprise = lC.mem.length === 2 && JS(lC.db) === JS(lC.mem) && JS(de(lC.mem, '')) === JS([a0]) && c1.id === n1 && c1.cle === MARE && c1.regle === null
      && c1.texteAv === null && JS(c1.codes) === JS(['gestEP']);
    R.ok(fige && !!puceNc && supA && !!n1 && corrige && supB && deliee && reprise && JS(ds.precosAuto) === JS(['gestEP']) && !dlgNav.length, 'n4 l figée déliée (texte '
      + '« ' + a0.texte + ' », texte d\'avant), puis anomalie ordinaire d\'un croquis B, localisée, au texte d\'avant de la figée une fois B corrigé, déliée par une '
      + 'autre suppression ; croquis C comme le dernier dessin de B : elle est reprise par son texte, que le texte d\'avant de la figée ne gêne pas ; deux anomalies en '
      + 'mémoire et en base, rien de créé, préconisation une fois (' + JS({fige, puce: !!puceNc, supprimes: [supA, supB], corrige, deliee, anomalies: lu(lC.mem).map(a =>
        (a.id === n1 ? 'n1' : a.id === a0.id ? 'a0' : 'autre') + ' ' + (a.cle || 'déliée') + (a.loc ? ' localisée' : '')), base: lC.db.length, precos: ds.precosAuto,
      dialogues: dlgNav.length}) + ')');
  } catch (e){ R.ok(false, 'n4 l exception : ' + (e && e.message || e)); }
  finally { R.ok(!A.erreurs.length, 'n4 l aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ').slice(0, 300) : '')); await A.fermer(); }
}

(async () => {
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p);
    const v0 = await C.vue(p), els = plan(v0.cx, v0.cy), Rg = els.find(e => e.id === 'R');
    await C.injecter(p, {el: els});
    await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); }); await C.pause(p, 400);
    await C.fermerCroquis(p);
    /* tuyau T1 sans p et regard au p null, dans la base ; résumé du dossier oublié */
    const av = await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves();
      const d = await T.DB.get('plans', v.id), e = id => d.el.find(x => x.id === id);
      delete e('T1').p; e('R').p = null; await T.DB.put('plans', d); T.VC_RESUMES.delete(v.id); T.render(); return {rev: d.rev}; });
    await C.pause(p, 600);

    /* ---------- n1 : résumé, plan PDF, réouverture ---------- */
    const res = await p.evaluate(async () => { const T = window.__VT; try { const r = await T.vcResume(T.S.visites[0]); return r ? 'calculé' : 'nul'; } catch (e){ return 'exception : ' + e.message; } });
    R.ok(res === 'calculé', 'n1 a résumé du dossier (vcResume) calculé (' + res + ')');
    const pdf = await p.evaluate(async () => { const T = window.__VT, n0 = window.__fichiers.length; try { await T.vcPdf(T.S.visites[0]); } catch (e){ return 'exception : ' + e.message; }
      const f = window.__fichiers.slice(n0); return f.length === 1 && /\.pdf$/.test(f[0].nom) && f[0].debut.slice(0, 4) === '%PDF' ? 'écrit' : f.length + ' fichier(s)'; });
    R.ok(pdf === 'écrit', 'n1 b plan PDF (vcPdf) écrit (' + pdf + ')');
    await p.click('[data-act="vc-ouvrir"]');
    await p.waitForFunction(() => window.__vcEd && window.__vcEd.doc(), null, {timeout: 8000}).catch(() => {});
    await C.pause(p, 900);
    const ouv = await ouvert(p), illisible = await p.evaluate(() => { const t = document.querySelector('#toast'); return !!t && /illisible/i.test(t.textContent); });
    R.ok(ouv && !illisible, 'n1 c réouverture par le bouton du dossier : l\'éditeur reste ouvert (' + ouv + '), sans « Croquis illisible » (' + !illisible + ')');
    if (ouv) await C.sansRepli(p);
    const pe = await pEditeur(p);
    R.ok(JS(pe.T1) === JS(pe.T1c) && JS(pe.R) === JS(pe.Rc), 'n1 d le tuyau et le regard ont le p de leur création (' + JS({T1: pe.T1, R: pe.R}) + ')');
    const b1 = await planBase(p);
    R.ok(b1.T1 === 'absent' && b1.R === null && b1.rev === av.rev, 'n1 e la base n\'est pas réécrite à la seule ouverture (' + JS(b1) + ')');

    /* ---------- n2 : fiche du regard, Contrôles ---------- */
    let fiche = 'éditeur fermé';
    if (ouv){
      try { await C.toucher(p, Rg.x, Rg.y); } catch (e){ fiche = 'toucher : ' + e.message; }
      fiche = await p.evaluate(() => { const S = window.__vcEd.etat; return (S.sel ? S.sel.id : 'rien') + ' ' + (S.panneau || 'aucun panneau') + (document.querySelector('.vc .vc-pcorps') ? ' corps' : ''); });
    }
    R.ok(fiche === 'R fiche corps', 'n2 a toucher le regard : sa fiche s\'ouvre (' + fiche + ')');
    let tampon = 'éditeur fermé';
    if (ouv){
      const b = await p.$('.vc .vc-pcorps button.vc-chip[data-a="prop"][data-k="tampon"][data-v="fonte"]');
      if (b){ await b.click(); await C.pause(p, 600); }
      tampon = await p.evaluate(() => { const r = window.__vcEd.etat.doc.el.find(x => x.id === 'R'); return r && r.p ? r.p.tampon : 'sans p'; });
      if (!b) tampon = 'puce « Fonte » absente';
    }
    R.ok(tampon === 'fonte', 'n2 b tampon « Fonte » choisi dans la fiche : gardé (' + tampon + ')');
    const ctl = !ouv ? 'éditeur fermé' : await p.evaluate(() => { try { const ed = window.__vcEd; ed.ouvrirPanneau('controles'); ed.redessiner(); return ed.etat.panneau; } catch (e){ return 'exception : ' + e.message; } });
    R.ok(ctl === 'controles', 'n2 c Contrôles s\'ouvre (' + ctl + ')');

    /* ---------- n3 : Annuler, Rétablir, état d'annulation sans p ---------- */
    const ar = !ouv ? 'éditeur fermé' : await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat, t = () => { const r = S.doc.el.find(x => x.id === 'R'); return r && r.p ? r.p.tampon : 'sans p'; };
      try { ed.annuler(); const a = t(); ed.refaire(); return a + ' puis ' + t(); } catch (e){ return 'exception : ' + e.message; } });
    R.ok(ar === ' puis fonte', 'n3 a Annuler puis Rétablir : sans exception, le tampon revient (vide) puis repart (' + ar + ')');
    const fab = !ouv ? 'éditeur fermé' : await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat, V = window.VCroquis;
      const el = JSON.parse(JSON.stringify(S.doc.el)); delete el.find(x => x.id === 'T1').p; el.find(x => x.id === 'B').p = null;
      S.undo.push(JSON.stringify({el, decisions: S.doc.decisions, ordre: S.doc.ordre, anomManu: S.doc.anomManu, rot: S.doc.rot, echelle: S.doc.echelle || 0, gest: S.doc.gest || null}));
      try { ed.annuler(); } catch (e){ return 'annuler : exception : ' + e.message; }
      const e = id => S.doc.el.find(x => x.id === id), ok = JSON.stringify(e('T1').p) === JSON.stringify(V.defautsLn('tr')) && JSON.stringify(e('B').p) === JSON.stringify(V.defautsPt('boite'));
      try { ed.refaire(); } catch (e){ return 'rétablir : exception : ' + e.message; }
      return (ok ? 'complété' : 'non complété : ' + JSON.stringify(e('T1').p)) + ', tampon ' + e('R').p.tampon; });
    R.ok(fab === 'complété, tampon fonte', 'n3 b état d\'annulation avec un tuyau sans p et une boîte au p null : sans exception, p complété ; Rétablir rend le tampon (' + fab + ')');
    if (ouv) await C.fermerCroquis(p);
    const b2 = await planBase(p);
    R.ok(b2.R && b2.R.tampon === 'fonte' && JS(b2.T1) === JS(pe.T1c) && b2.rev > av.rev,
      'n3 c fermeture : la forme complétée est enregistrée avec le changement (' + JS({rev: [av.rev, b2.rev], T1: b2.T1, tampon: b2.R && b2.R.tampon}) + ')');
  } catch (e){ R.ok(false, 'exception : ' + (e && e.message || e)); }
  finally { R.ok(!A.erreurs.length, 'aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ').slice(0, 300) : '')); await A.fermer(); }
  await n4();
  await n4e();
  await n4f();
  await n4j();
  await n4k();
  await n4l();
  R.fin();
})();
