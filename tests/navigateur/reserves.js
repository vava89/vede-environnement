// m208 (souhait 13, correctif 13.4, seconde moitié : D10 de .claude/conception-bareme.md ; Q16 a du 12 déc. 2026) : ligne d'un rejet trouvé
// par le croquis et mis en réserve. Page A, cas 0 (test qui reproduit) : « Appareil EU : rejet au réseau EP » et « Fosse septique : eaux usées
// traversant la fosse » réglés « Réserve » dans les Réglages de la tablette, puis, sur un croquis neuf, WC vers une boîte EP et lave-linge à
// travers une fosse vers une boîte EU ; constat repris du croquis : lignes « WC » et « Lave-linge » « oui », conclusion proposée « Conformes
// avec réserves », aucun rappel (13.4.3) ; avant m208 : pas de puce « Réserve » sur les règles de rejet. Cas 1 à 4 (13.4.4) : raccordement
// retouché ; enregistrement remis en NC sans rouvrir le croquis (vcReserves le relit) ; « Non-conformité » choisie dans l'éditeur de
// l'anomalie, puis « Réserve » de nouveau ; croquis désactivé : « non ». Cas 4b (relecture) : anomalie non conforme saisie à la main sur la
// ligne « WC » en réserve comptée, conformité mise sur « Oui » : le rappel nomme l'anomalie liée, non le raccordement, conforme avec réserve
// (avant : raccOk, « son raccordement … ne l'est pas »). Cas 5 (13.4.6) : constat signé ensuite (fige.resLignes), puis croquis
// désactivé : inchangé. Page B, barème d'origine (eu-ep NC) : cas 6 (13.4.6) : réserve mise à la main comme en v1.7.6 (sans marque) : « non »,
// « Non conformes » ; cas 7 et 8 (13.4.5 sous a) : puce « Réserve » de Contrôles, puis de l'éditeur de l'anomalie : « oui », sans rappel ;
// cas 9 (13.4.6) : constat signé sans fige.resLignes (comme avant 13.4) : inchangé, sans « changé depuis la signature ». Page C (13.4.4,
// Q-N4) : sans croquis, rejet saisi à la main et mis en réserve : « non ». Plans fictifs injectés ; données fictives seulement.
'use strict';
const C = require('./commun');
const R = C.rapport('reserves');
const JS = x => JSON.stringify(x);
/* signature fictive (image PNG d'un point), comme dans arbitrer.js */
const SIG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

/* ---------- outils ---------- */

/* route (« #/… » telle quelle ; sinon celle du dossier ouvert : '', 'constat' ou 'a/<id>') ; déjà sur la route : rendue de nouveau */
const aller = async (p, quoi) => {
  await p.evaluate(async quoi => { const T = window.__VT, v = T.S.visites[0], h = quoi.charAt(0) === '#' ? quoi : '#/e/' + v.etudeId + '/v/' + v.id + (quoi ? '/' + quoi : '');
    if (location.hash !== h){ location.hash = h; await new Promise(r => setTimeout(r, 350)); } else T.render(); }, quoi);
  await C.pause(p, 250);
};
const versDossier = async p => { await aller(p, ''); await p.waitForSelector('[data-act="vc-ouvrir"]'); };
const versConstat = async p => { await aller(p, 'constat'); await p.waitForSelector('[data-act="c-concl"]'); await C.pause(p, 300); };
/* constat, croquis activé : résumé du croquis prêt (comme arbitrer.js) */
const pretCroquis = async p => { await p.waitForSelector('.croq-fill'); await p.waitForFunction(() => window.__VT.VC_RESUMES.has(window.__VT.S.visites[0].id)); await C.pause(p, 900); };
/* résumé du croquis recalculé (vcResume), sans passer par l'écran */
const resume = p => p.evaluate(async () => { const T = window.__VT; await T.flushSaves(); await T.vcResume(T.S.visites[0]); });
/* éditeur de l'anomalie id, rendu de nouveau (son texte affiché) ; puce de nature touchée */
const versAnomalie = async (p, id) => {
  await aller(p, 'a/' + id);
  await p.waitForFunction(id => { const a = window.__VT.S.anoms.find(x => x.id === id), t = document.querySelector('[data-af="observation"]'); return !!a && !!t && t.value === (a.observation || ''); }, id, {timeout: 5000});
  await C.pause(p, 150);
};
const choisir = async (p, v) => { await p.click('[data-act="set-nat"][data-v="' + v + '"]'); await C.pause(p, 300); };
/* Réglages de la tablette : règles du croquis [clé, valeur], par leurs puces ; 500 ms entre deux (m250 : plus vite au même endroit, ignoré) */
const reglerTablette = async (p, lignes) => {
  await aller(p, '#/reglages'); await p.waitForSelector('#nat-regles', {state: 'attached', timeout: 5000});
  await p.evaluate(() => { document.getElementById('nat-regles').open = true; }); await C.pause(p, 150);
  for (const [k, v] of lignes){ await p.click('[data-bar="regles|' + k + '"] [data-act="bar-nat"][data-v="' + v + '"]'); await C.pause(p, 500); }
};
/* croquis activé ou désactivé dans les Réglages (comme dossier.js) */
const reglageCroquis = (p, actif) => p.evaluate(a => { const T = window.__VT; T.S.croq.actif = a; T.VC_RESUMES.clear(); T.render(); }, actif).then(() => C.pause(p, 600));
/* croquis ouvert : analyse et dossier mis à jour, plan enregistré ; les enregistrements des clés attendues créés */
const enregistrerCroquis = async (p, cles) => {
  await p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; ed.synchroniser(); S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer(); });
  await p.waitForFunction(cles => cles.every(k => window.__VT.S.anoms.some(a => a.croquis && a.croquis.cle === k)), cles, {timeout: 8000}).catch(() => {});
  await C.pause(p, 500);
};
const rouvrirCroquis = async p => { await versDossier(p); await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400); };
/* dossier visité le 18 nov. 2026, propriétaire et signataire « Nom Fictif » ; constat repris du croquis (o.croquis) ou neuf, WC posé sur le
   réseau EP départemental à la main ; rend les lignes décrites */
const preparer = (p, o) => p.evaluate(async o => {
  const T = window.__VT, v = T.S.visites[0];
  Object.assign(v, {statut: 'visitee', dateVisite: '2026-11-18', nom: 'Nom Fictif'});
  delete v.constat;
  if (o.croquis) T.constatDepuisCroquis(v, await T.vcResume(v), false);
  else { v.constat = T.constatEval(v, []).c; Object.assign(v.constat.rows.find(r => r.id === 'wc'), {nb: '1', raccord: 'EP_D', methodes: ['visuel']}); }
  v.constat.soussigne = 'Nom Fictif';
  await T.DB.put('visites', v); await T.flushSaves();
  return v.constat.rows.filter(r => +r.nb > 0).map(r => r.id + ' ' + r.raccord).join(', ');
}, o || {});
/* enregistrement du dossier relié à la clé k du croquis : identifiant */
const idDe = (p, k) => p.evaluate(k => { const a = window.__VT.S.anoms.find(x => x.croquis && x.croquis.cle === k); return a ? a.id : ''; }, k);
/* champs d'une anomalie modifiés en mémoire, puis enregistrés (null : clé retirée), sans toucher au résumé du croquis */
const modifier = (p, id, o) => p.evaluate(async ([id, o]) => { const T = window.__VT, a = T.S.anoms.find(x => x.id === id);
  Object.keys(o).forEach(k => { if (o[k] === null) delete a[k]; else a[k] = o[k]; }); await T.DB.put('anomalies', a); await T.flushSaves(); }, [id, o]);
/* nature écrite d'un enregistrement (nc, natChoix ; « absente » sans la clé), en mémoire et dans la base */
const lireAnom = (p, id) => p.evaluate(async id => {
  const T = window.__VT; await T.flushSaves();
  const a = T.S.anoms.find(x => x.id === id), b = await T.DB.get('anomalies', id);
  const f = x => x ? ['nc', 'natChoix'].map(k => k + ' ' + (k in x ? JSON.stringify(x[k]) : 'absente')).join(', ') : 'introuvable';
  return {mem: f(a), base: f(b)};
}, id);
/* constat du dossier : conformité des lignes décrites, conclusion proposée et retenue, rappels des lignes et de la conclusion (dont ceux de
   vcEcarts), changement depuis la signature, lignes en réserve vues (resL) ou gardées à la signature (fige.resLignes) ; lignes du résumé du
   croquis jugées ou en réserve ; anomalies du dossier reliées au croquis (clé, nature, marque natChoix) */
const evalC = p => p.evaluate(() => {
  const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id), E = T.constatEval(v, L), lg = {}, c = v.constat, res = T.VC_RESUMES.get(v.id);
  E.rows.forEach(x => { if (+x.r.nb > 0) lg[x.r.id] = x.conf; });
  return {lg: JSON.stringify(lg), auto: E.auto, conclusion: E.conclusion, rappels: T.constatIssues(v, L).filter(t => /^(WC|Lave-linge) :|croquis de terrain|^Conclusion « /.test(t)),
    changed: !!E.changed, why: E.changeWhy || [], resL: (E.resL || []).slice().sort().join(','),
    fige: c.fige ? ('resLignes' in c.fige ? c.fige.resLignes.slice().sort().join(',') : 'absentes') : 'non signé',
    croquis: res ? res.rows.filter(s => s.resB || s.conforme).map(s => s.label + ':' + (s.conforme || '-') + (s.resB ? ':resB ' + (s.resCles || []).join('+') : '')).join(', ') : 'sans résumé',
    dossier: L.filter(a => a.croquis).map(a => a.croquis.cle + ':' + T.natureAnom(a) + (a.natChoix ? ':choix' : '')).sort().join(', ')};
});
/* signature (c-lock) du constat affiché ; lignes gardées (fige.resLignes) ; texte des réserves gardé (fige.reserves), celui du constat */
const signer = async p => { await versConstat(p);
  return p.evaluate(async png => { const T = window.__VT, v = T.S.visites[0], c = v.constat, E = T.constatEval(v, T.S.anoms.filter(a => a.visiteId === v.id));
    c.sigTech = png; c.sigProp = png; await T.ACTIONS['c-lock'](); await T.flushSaves();
    return {signe: !!c.signeLe, lignes: c.fige ? ('resLignes' in c.fige ? c.fige.resLignes.slice().sort().join(',') : 'absentes') : 'sans fige',
      texte: !!c.fige && typeof c.fige.reserves === 'string' && c.fige.reserves === E.reservesText}; }, SIG); };
/* WC vers une boîte EP (rejet au réseau EP, clé eu-ep:w) ; o.fosse : lave-linge à travers une fosse vers une boîte EU (clé fosse:F) */
function dessin(o){
  const els = [C.P('w', 'wc', 0, 10), C.P('BP', 'boite', 0, 4, {res: 'EP'})];
  if (o && o.fosse) els.push(C.P('ll', 'lavelinge', 8, 14, {meth: ['eau'], niv: ''}), C.P('F', 'fosse', 8, 9), C.P('BE', 'boite', 8, 4, {res: 'EU'}));
  const I = C.index(els); els.push(C.L('t1', 'tr', ['w', 'BP'], I));
  if (o && o.fosse) els.push(C.L('t2', 'tr', ['ll', 'F'], I), C.L('t3', 'tr', ['F', 'BE'], I));
  return els;
}
const OUI2 = JS({wc: 'oui', lavelinge: 'oui'});

/* ---------- A : règles de rejet réglées « Réserve » avant le croquis (0 à 5) ---------- */
async function pageA(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    /* 0 : puces des règles de rejet ; le rejet dans un puits reste imposé (Q15 a) */
    await aller(p, '#/reglages'); await p.waitForSelector('#nat-regles', {state: 'attached', timeout: 5000});
    const pu = await p.evaluate(() => ['eu-ep', 'fosse', 'ep-eu', 'eu-puits', 'ep-puits'].map(k => { const l = document.querySelector('[data-bar="regles|' + k + '"]');
      return k + ':' + (!l ? 'absente' : [...l.querySelectorAll('[data-act="bar-nat"]')].map(b => b.dataset.v).join('/') || (l.querySelector('.nat-lock') ? 'imposée' : 'rien')); }).join(', '));
    if (!R.ok(pu === 'eu-ep:nc/reserve/arbitrer, fosse:nc/reserve/arbitrer, ep-eu:nc/reserve/arbitrer, eu-puits:imposée, ep-puits:imposée',
      '0 Réglages : les règles de rejet offrent « Réserve » ; le rejet dans un puits reste imposé (' + pu + ')')) return;
    await reglerTablette(p, [['eu-ep', 'reserve'], ['fosse', 'reserve']]);
    const tab = await p.evaluate(async () => { const m = await window.__VT.DB.get('meta', 'anomBareme'); return JSON.stringify(m && m.v && m.v.regles); });
    await versDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const bar = await p.evaluate(() => { const b = window.__vcEd.doc().bareme || {}; return (b.regles || {})['eu-ep'] + ' ' + (b.regles || {}).fosse; });
    await C.injecter(p, {el: dessin({fosse: true})});
    await enregistrerCroquis(p, ['eu-ep:w', 'fosse:F']); await C.fermerCroquis(p);
    const lignes = await preparer(p, {croquis: true});
    await versConstat(p); await pretCroquis(p);
    const e0 = await evalC(p);
    R.ok(tab === JS({'eu-ep': 'reserve', fosse: 'reserve'}) && bar === 'reserve reserve' && e0.lg === OUI2 && e0.auto === 'reserves' && e0.conclusion === 'reserves'
      && !e0.rappels.length && e0.dossier === 'eu-ep:w:reserve, fosse:F:reserve' && /WC:-:resB eu-ep:w/.test(e0.croquis) && /Lave-linge:-:resB fosse:F/.test(e0.croquis)
      && e0.resL === 'lavelinge,wc',
      '0 rejet au réseau EP et fosse réglés « Réserve » (Réglages, puis croquis neuf) : lignes « WC » et « Lave-linge » « oui », « Conformes avec réserves », '
      + 'aucun rappel ; lignes du croquis ni « non » ni « oui » (' + JS({tab, bar, lignes, e0}) + ')');

    /* 1 : raccordement retouché (réseau EP territorial au lieu de départemental, ou l'inverse) : la ligne est jugée sur lui, « non » */
    const r0 = await p.evaluate(() => { const r = window.__VT.S.visites[0].constat.rows.find(x => x.id === 'wc'), a = r.raccord; r.raccord = a === 'EP_D' ? 'EP_T' : 'EP_D'; return a; });
    const e1 = await evalC(p);
    await p.evaluate(a => { window.__VT.S.visites[0].constat.rows.find(x => x.id === 'wc').raccord = a; }, r0);
    const e1b = await evalC(p);
    R.ok(/^EP_[DT]$/.test(r0) && e1.lg === JS({wc: 'non', lavelinge: 'oui'}) && e1.auto === 'non_conformes' && e1b.lg === OUI2,
      '1 raccordement de la ligne « WC » retouché : « non », « Non conformes » ; remis : « oui » (' + JS({r0, e1: e1.lg, auto: e1.auto, e1b: e1b.lg}) + ')');

    /* 2 : fosse remise en NC dans l'enregistrement du dossier, sans rouvrir le croquis ni recalculer son résumé : vcReserves relit
       l'enregistrement, « Lave-linge » « non » ; remise en réserve telle que le croquis l'a écrite : « oui » */
    const idF = await idDe(p, 'fosse:F');
    await modifier(p, idF, {nc: true}); const e2 = await evalC(p);
    await modifier(p, idF, {nc: false}); const e2b = await evalC(p);
    R.ok(!!idF && e2.lg === JS({wc: 'oui', lavelinge: 'non'}) && e2.auto === 'non_conformes' && /Lave-linge:-:resB/.test(e2.croquis) && e2b.lg === OUI2,
      '2 fosse remise en NC dans le dossier, résumé du croquis inchangé : « Lave-linge » « non » (enregistrement relu) ; remise en réserve : « oui » ('
      + JS({e2: e2.lg, croquis: e2.croquis, e2b: e2b.lg}) + ')');

    /* 3 : « Non-conformité » choisie dans l'éditeur de l'anomalie du rejet au réseau EP : « non » ; « Réserve » ensuite (marque natChoix) : « oui » */
    const idW = await idDe(p, 'eu-ep:w');
    await versAnomalie(p, idW); await choisir(p, 'nc'); const l3 = await lireAnom(p, idW);
    await versConstat(p); await pretCroquis(p); const e3 = await evalC(p);
    await versAnomalie(p, idW); await choisir(p, 'reserve'); const l3b = await lireAnom(p, idW);
    await versConstat(p); await pretCroquis(p); const e3b = await evalC(p);
    R.ok(l3.mem === 'nc true, natChoix true' && l3.base === l3.mem && e3.lg === JS({wc: 'non', lavelinge: 'oui'}) && e3.auto === 'non_conformes' && /WC:non/.test(e3.croquis) && !e3.rappels.length,
      '3 « Non-conformité » choisie dans l\'éditeur de l\'anomalie : « WC » « non » au constat comme au croquis, sans rappel (' + JS({l3, e3: e3.lg, croquis: e3.croquis, rappels: e3.rappels}) + ')');
    R.ok(l3b.mem === 'nc false, natChoix true' && l3b.base === l3b.mem && e3b.lg === OUI2 && e3b.auto === 'reserves' && !e3b.rappels.length && e3b.dossier === 'eu-ep:w:reserve:choix, fosse:F:reserve',
      '3 puis « Réserve » choisie dans l\'éditeur (marque natChoix) : « oui », « Conformes avec réserves », sans rappel (' + JS({l3b, e3b}) + ')');

    /* 4 : croquis désactivé : lignes jugées sur leur raccordement, « non » ; réactivé : « oui » */
    await reglageCroquis(p, false); const e4 = await evalC(p);
    await reglageCroquis(p, true); await versConstat(p); await pretCroquis(p); const e4b = await evalC(p);
    R.ok(e4.lg === JS({wc: 'non', lavelinge: 'non'}) && e4.auto === 'non_conformes' && e4b.lg === OUI2 && e4b.auto === 'reserves',
      '4 croquis désactivé : « non » ; réactivé : « oui » (' + JS({e4: e4.lg, auto: e4.auto, e4b: e4b.lg}) + ')');

    /* 4b (relecture de m208) : anomalie non conforme saisie à la main, liée à la ligne « WC » en réserve comptée (installation « WC »), puis
       conformité de la ligne mise sur « Oui » (c-conf) : le rappel nomme l'anomalie liée, non le raccordement (conforme avec réserve) ;
       conformité remise et anomalie retirée : « oui », sans rappel */
    const AM = 'anom-fictive-4b', CONF = {dataset: {row: 'wc', v: 'oui'}};
    await p.evaluate(async ([id, el]) => { const T = window.__VT, v = T.S.visites[0], t = '2026-11-18T10:00:00.000Z';
      const a = {id, etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: 'WC : fuyard', preconisation: 'Préconisation fictive', localisation: '',
        installation: 'wc', nc: true, photos: [], photoNonRequise: true, brouillon: false, createdAt: t, updatedAt: t};
      await T.DB.put('anomalies', a); T.S.anoms.push(a); await T.flushSaves(); T.ACTIONS['c-conf'](el); await T.flushSaves(); }, [AM, CONF]);
    await C.pause(p, 300); const e4c = await evalC(p);
    await p.evaluate(async ([id, el]) => { const T = window.__VT; T.ACTIONS['c-conf'](el);
      T.S.anoms.splice(T.S.anoms.findIndex(a => a.id === id), 1); await T.DB.del('anomalies', id); await T.flushSaves(); T.render(); }, [AM, CONF]);
    await C.pause(p, 300); const e4d = await evalC(p);
    R.ok(e4c.lg === OUI2 && e4c.auto === 'non_conformes' && e4c.resL === 'lavelinge,wc'
      && JS(e4c.rappels) === JS(['WC : déclarée conforme alors qu\'une anomalie liée est une non-conformité.'])
      && e4d.lg === OUI2 && e4d.auto === 'reserves' && !e4d.rappels.length,
      '4b anomalie non conforme saisie à la main sur la ligne « WC » en réserve comptée, conformité mise sur « Oui » : rappel de l\'anomalie liée, '
      + 'non du raccordement ; conformité remise, anomalie retirée : « oui », sans rappel (' + JS({e4c: [e4c.lg, e4c.auto, e4c.resL, e4c.rappels], e4d: [e4d.lg, e4d.auto, e4d.rappels]}) + ')');

    /* 5 : constat signé ensuite : lignes gardées (fige.resLignes ; le texte des réserves reste dans fige.reserves) ; puis croquis désactivé :
       inchangé, rien de changé depuis la signature */
    const s5 = await signer(p), e5 = await evalC(p);
    await reglageCroquis(p, false); const e5b = await evalC(p); await reglageCroquis(p, true);
    R.ok(s5.signe && s5.lignes === 'lavelinge,wc' && s5.texte && e5.lg === OUI2 && e5.conclusion === 'reserves' && !e5.changed && e5b.lg === OUI2 && e5b.conclusion === 'reserves' && !e5b.changed,
      '5 constat signé : lignes gardées, texte des réserves intact ; « oui », « Conformes avec réserves », puis croquis désactivé : inchangé, rien de changé depuis la signature ('
      + JS({s5, e5: [e5.lg, e5.conclusion, e5.why], e5b: [e5b.lg, e5b.conclusion, e5b.why]}) + ')');
  } finally { R.ok(!A.erreurs.length, 'A : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- B : barème d'origine, rejet au réseau EP NC (6 à 9) ---------- */
async function pageB(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    await C.injecter(p, {el: dessin()});
    await enregistrerCroquis(p, ['eu-ep:w']); await C.fermerCroquis(p);
    const lignes = await preparer(p, {croquis: true}), id = await idDe(p, 'eu-ep:w');
    await versConstat(p); await pretCroquis(p);
    const b0 = await evalC(p);
    if (!R.ok(!!id && b0.lg === JS({wc: 'non'}) && b0.auto === 'non_conformes' && b0.dossier === 'eu-ep:w:nc' && !b0.rappels.length,
      'B préparation : barème d\'origine, WC vers une boîte EP : « non », « Non conformes » (' + JS({lignes, b0}) + ')')) return;

    /* 6 : réserve mise à la main comme en v1.7.6 (a.nc false, sans marque) : ligne et conclusion inchangées */
    await modifier(p, id, {nc: false}); await resume(p); const e6 = await evalC(p);
    R.ok(e6.lg === JS({wc: 'non'}) && e6.auto === 'non_conformes' && e6.dossier === 'eu-ep:w:reserve' && /WC:non/.test(e6.croquis) && !/resB/.test(e6.croquis) && !e6.rappels.length,
      '6 réserve mise à la main sans marque (dossier v1.7.6) : « non », « Non conformes », au constat comme au croquis (' + JS(e6) + ')');

    /* 7 : de nouveau NC, puis puce « Réserve » de Contrôles : enregistrement marqué, « oui », sans rappel */
    await modifier(p, id, {nc: true});
    await rouvrirCroquis(p);
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 400);
    const SEL = '.vc-chip[data-a="decNc"][data-cle="eu-ep:w"]';
    const k0 = await p.evaluate(sel => [...document.querySelectorAll(sel)].map(b => b.dataset.v + (b.getAttribute('aria-pressed') === 'true' ? '*' : '')).join(' '), SEL);
    await p.click(SEL + '[data-v="0"]'); await C.pause(p, 600);
    const l7 = await lireAnom(p, id);
    await C.fermerCroquis(p); await versConstat(p); await pretCroquis(p); const e7 = await evalC(p);
    R.ok(k0 === '1* 0' && l7.mem === 'nc false, natChoix true' && l7.base === l7.mem && e7.lg === JS({wc: 'oui'}) && e7.auto === 'reserves' && !e7.rappels.length
      && /WC:-:resB eu-ep:w/.test(e7.croquis),
      '7 puce « Réserve » de Contrôles sur le rejet au réseau EP d\'origine NC : marque natChoix ; « oui », « Conformes avec réserves », sans rappel (' + JS({k0, l7, e7}) + ')');

    /* 8 : de nouveau NC sans marque, puis puce « Réserve » de l'éditeur de l'anomalie : marquée, « oui », sans rappel */
    await modifier(p, id, {nc: true, natChoix: null}); await resume(p); const e8a = await evalC(p);
    await versAnomalie(p, id); await choisir(p, 'reserve'); const l8 = await lireAnom(p, id);
    await versConstat(p); await pretCroquis(p); const e8 = await evalC(p);
    R.ok(e8a.lg === JS({wc: 'non'}) && l8.mem === 'nc false, natChoix true' && l8.base === l8.mem && e8.lg === JS({wc: 'oui'}) && e8.auto === 'reserves' && !e8.rappels.length,
      '8 puce « Réserve » de l\'éditeur de l\'anomalie : marque natChoix ; « oui », « Conformes avec réserves », sans rappel (' + JS({avant: e8a.lg, l8, e8}) + ')');

    /* 9 : réserve sans marque, constat signé (sans fige.resLignes, comme avant 13.4) : « non » ; marque posée ensuite : inchangé, rien de
       changé depuis la signature */
    await modifier(p, id, {nc: false, natChoix: null}); await resume(p);
    const s9 = await signer(p), e9 = await evalC(p);
    await modifier(p, id, {natChoix: true}); await resume(p); const e9b = await evalC(p);
    R.ok(s9.signe && s9.lignes === 'absentes' && s9.texte && e9.lg === JS({wc: 'non'}) && e9.conclusion === 'non_conformes' && !e9.changed
      && e9b.lg === JS({wc: 'non'}) && e9b.conclusion === 'non_conformes' && !e9b.changed,
      '9 constat signé sans fige.resLignes (comme avant 13.4) : « non », « Non conformes » ; réserve comptée ensuite : inchangé, rien de changé depuis la signature ('
      + JS({s9, e9: [e9.lg, e9.conclusion, e9.why], e9b: [e9b.lg, e9b.conclusion, e9b.why]}) + ')');
  } finally { R.ok(!A.erreurs.length, 'B : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- C : sans croquis (Q-N4) ---------- */
async function pageC(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    const lignes = await preparer(p, {});
    await p.evaluate(async () => {
      const T = window.__VT, v = T.S.visites[0], t = '2026-11-18T10:00:00.000Z';
      const a = {id: 'anom-fictive-1', etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: 'Rejet fictif des eaux usées au réseau EP', preconisation: 'Préconisation fictive',
        localisation: '', installation: 'wc', nc: false, natChoix: true, natType: {reseau: 'EU', nature: 'reserve'}, photos: [], photoNonRequise: true, brouillon: false, createdAt: t, updatedAt: t};
      await T.DB.put('anomalies', a); T.S.anoms.push(a); await T.flushSaves();
    });
    await versConstat(p); const e = await evalC(p);
    R.ok(lignes === 'wc EP_D' && e.lg === JS({wc: 'non'}) && e.auto === 'non_conformes',
      '10 sans croquis : rejet au réseau EP saisi à la main, mis en réserve (marqué) : « WC » « non », « Non conformes » (' + JS({lignes, e: [e.lg, e.auto]}) + ')');
  } finally { R.ok(!A.erreurs.length, 'C : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

(async () => {
  try { await pageA(); } catch (e){ R.ok(false, 'pageA : exception : ' + (e && e.message || e)); }
  try { await pageB(); } catch (e){ R.ok(false, 'pageB : exception : ' + (e && e.message || e)); }
  try { await pageC(); } catch (e){ R.ok(false, 'pageC : exception : ' + (e && e.message || e)); }
  R.fin();
})();
