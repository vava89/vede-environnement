// m203 (souhait 13, correctif 13.1 ; conception : .claude/conception-bareme.md, D5 et scénarios 13.1) : nature « À arbitrer » d'une anomalie
// du dossier, croquis désactivé, activé ou absent. Q14 a (réponse du 12 déc. 2026) : sans autre non-conformité, la conclusion proposée reste
// vide, la signature reste possible, « … (à arbitrer) » s'imprime aux observations automatiques et issuesOf ne change pas.
// Le scénario 7 (témoin) relève, sans a.arbitrer, le constat (calcul et écran), le PDF du constat et le plan PDF en empreintes ; relevé sur
// la version d'avant : node tests/navigateur/arbitrer.js --relever --app=<copie de cette version>. Données fictives seulement.
'use strict';
const C = require('./commun'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const R = C.rapport('arbitrer');
const RELEVER = process.argv.indexOf('--relever') >= 0;
const TEMOIN = path.join(__dirname, 'temoins', 'arbitrer.json');
/* signature fictive (image PNG d'un point), comme dans constat-deleste.js */
const SIG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
const H = s => 'h:' + crypto.createHash('sha256').update(String(s)).digest('hex').slice(0, 12);
const JS = x => JSON.stringify(x);
/* rappels propres au dossier (D5) ; ceux du croquis restent ceux de dossier.js */
const RLIG_D = n => 'WC : déclarée conforme alors que l\'anomalie A' + n + ' reste à arbitrer : choisissez sa nature dans l\'anomalie.';
const RCON_D = (lib, n) => 'Conclusion « ' + lib + ' » choisie alors que l\'anomalie A' + n + ' reste à arbitrer : choisissez sa nature dans l\'anomalie.';
const RLIG_C = 'Gouttière(s) avant : déclarée conforme alors qu\'une anomalie reste à arbitrer : décidez dans le croquis (Contrôles).';
const RCON_C = 'Conclusion « Conformes » choisie alors qu\'une anomalie reste à arbitrer : décidez dans le croquis (Contrôles).';

/* ---------- outils ---------- */

/* route du dossier ouvert (quoi : '', 'constat' ou 'a/<id>') ; déjà sur la route : rendue de nouveau */
const aller = async (p, quoi) => {
  await p.evaluate(async quoi => { const T = window.__VT, v = T.S.visites[0], h = '#/e/' + v.etudeId + '/v/' + v.id + (quoi ? '/' + quoi : '');
    if (location.hash !== h){ location.hash = h; await new Promise(r => setTimeout(r, 350)); } else T.render(); }, quoi);
  await C.pause(p, 250);
};
const versDossier = async p => { await aller(p, ''); await p.waitForSelector('[data-act="vc-ouvrir"]'); };
const versConstat = async p => { await aller(p, 'constat'); await p.waitForSelector('[data-act="c-concl"]'); await C.pause(p, 300); };
/* constat, croquis activé : résumé du croquis prêt (comme dossier.js) */
const pretCroquis = async p => { await p.waitForSelector('.croq-fill'); await p.waitForFunction(() => window.__VT.VC_RESUMES.has(window.__VT.S.visites[0].id)); await C.pause(p, 900); };
/* éditeur de l'anomalie id, rendu de nouveau (son texte affiché) */
const versAnomalie = async (p, id) => {
  await aller(p, 'a/' + id);
  await p.waitForFunction(id => { const a = window.__VT.S.anoms.find(x => x.id === id), t = document.querySelector('[data-af="observation"]'); return !!a && !!t && t.value === (a.observation || ''); }, id, {timeout: 5000});
  await C.pause(p, 150);
};
/* puces de la nature dans l'éditeur de l'anomalie : valeurs (« * » : pressée), libellés, plus petite hauteur (px) */
const puces = p => p.evaluate(() => { const B = [...document.querySelectorAll('[data-act="set-nat"]')];
  return {v: B.map(b => b.dataset.v + (b.getAttribute('aria-pressed') === 'true' ? '*' : '')).join(' '), t: B.map(b => b.textContent.trim()).join('|'),
    h: B.length ? Math.min(...B.map(b => Math.round(b.getBoundingClientRect().height))) : 0}; });
const choisir = async (p, v) => { await p.click('[data-act="set-nat"][data-v="' + v + '"]'); await C.pause(p, 250); };

/* dossier ouvert : visité le 18 nov. 2026, propriétaire et signataire « Nom Fictif » ; constat neuf, ou repris du croquis (o.croquis) ;
   lignes WC et évier (EU_D) et, sans croquis, gouttières avant (EP_D), méthode visuelle ; rend les lignes décrites */
const preparer = (p, o) => p.evaluate(async o => {
  const T = window.__VT, v = T.S.visites[0];
  Object.assign(v, {statut: 'visitee', dateVisite: '2026-11-18', nom: 'Nom Fictif'});
  delete v.constat;
  if (o.croquis) T.constatDepuisCroquis(v, await T.vcResume(v), false); else v.constat = T.constatEval(v, []).c;
  const c = v.constat, L = (id, x) => Object.assign(c.rows.find(r => r.id === id), x);
  L('wc', {nb: '1', raccord: 'EU_D', methodes: ['visuel']}); L('evier', {nb: '1', raccord: 'EU_D', methodes: ['visuel']});
  if (!o.croquis) L('gout_av', {nb: '2', raccord: 'EP_D', methodes: ['visuel']});
  c.soussigne = 'Nom Fictif';
  await T.DB.put('visites', v); await T.flushSaves();
  return c.rows.filter(r => +r.nb > 0).map(r => r.id + ' ' + r.raccord).join(', ');
}, o || {});
/* anomalie fictive n du dossier (identifiant « anom-fictive-n »), validée, sans photo requise ; o : champs en plus */
const creer = (p, n, o) => p.evaluate(async ([n, o]) => {
  const T = window.__VT, v = T.S.visites[0], t = '2026-11-18T10:0' + n + ':00.000Z';
  const a = Object.assign({id: 'anom-fictive-' + n, etudeId: v.etudeId, visiteId: v.id, reseau: 'EU', observation: '', preconisation: 'Préconisation fictive', localisation: '',
    photos: [], photoNonRequise: true, brouillon: false, createdAt: t, updatedAt: t}, o);
  await T.DB.put('anomalies', a); T.S.anoms.push(a); await T.flushSaves();
}, [n, o || {}]);
const retirer = (p, id) => p.evaluate(async id => { const T = window.__VT, i = T.S.anoms.findIndex(a => a.id === id); if (i >= 0) T.S.anoms.splice(i, 1); await T.DB.del('anomalies', id); }, id);
/* champs d'une anomalie modifiés en mémoire, puis enregistrés (null : clé retirée) */
const modifier = (p, id, o) => p.evaluate(async ([id, o]) => { const T = window.__VT, a = T.S.anoms.find(x => x.id === id);
  Object.keys(o).forEach(k => { if (o[k] === null) delete a[k]; else a[k] = o[k]; }); await T.DB.put('anomalies', a); await T.flushSaves(); }, [id, o]);
/* nature écrite d'une anomalie (nc, arbitrer, natType ; « absente » sans la clé), en mémoire et dans la base ; natureAnom ; clé du croquis */
const lireAnom = (p, id) => p.evaluate(async id => {
  const T = window.__VT; await T.flushSaves();
  const a = T.S.anoms.find(x => x.id === id), b = await T.DB.get('anomalies', id);
  const f = x => x ? ['nc', 'arbitrer', 'natType'].map(k => k + ' ' + (k in x ? JSON.stringify(x[k]) : 'absente')).join(', ') : 'introuvable';
  return {mem: f(a), base: f(b), nature: !a ? 'introuvable' : T.natureAnom ? T.natureAnom(a) : 'natureAnom absente', cle: a && a.croquis && a.croquis.cle || ''};
}, id);
/* constat du dossier : conclusion proposée et retenue, conformité des lignes décrites, observations et réserves automatiques, compteurs
   d'arbitrage (croquis, dossier), rappels, points à compléter, changement depuis la signature */
const evalC = p => p.evaluate(() => {
  const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id), E = T.constatEval(v, L), lg = {};
  E.rows.forEach(x => { if (+x.r.nb > 0 || x.anoms.length) lg[x.r.id] = x.conf; });
  return {auto: E.auto, conclusion: E.conclusion, lg, obs: E.obsText, res: E.reservesText, arbitrer: E.arbitrer, arbD: E.arbD,
    issues: T.constatIssues(v, L), points: T.issuesOf(v, L).map(m => m.msg), changed: !!E.changed, why: E.changeWhy || []};
});
/* textes du plan PDF du dossier (bouton « Plan PDF » : vcPdf) ; conclusion imprimée ; natures du tableau */
const textesPlan = p => p.evaluate(async () => {
  const T = window.__VT, J0 = window.jspdf.jsPDF, txt = [];
  const W = function(){ const d = new J0(...arguments), ot = d.text; d.text = function(t){ try { txt.push([].concat(t).join(' ')); } catch (e){} return ot.apply(d, arguments); }; return d; };
  W.API = J0.API; window.jspdf.jsPDF = W;
  try { await T.vcPdf(T.S.visites[0]); } finally { window.jspdf.jsPDF = J0; }
  return txt;
});
const conclPlan = t => t.filter(s => /^Conclusion/.test(s)).join(' | ');
const naturesPlan = t => t.map(s => s.trim()).filter(s => /^(À arbitrer|Réserve|Non-conformité)$/.test(s)).join(', ');
/* croquis ouvert : analyse et dossier mis à jour, plan enregistré ; rend la liste des anomalies (clé, état, nature à arbitrer) */
const enregistrerCroquis = p => p.evaluate(() => { const ed = window.__vcEd, S = ed.etat; ed.synchroniser(); S.doc.rev = (S.doc.rev || 0) + 1; ed.enregistrer();
  return S.liste.map(a => a.cle + ' ' + a.st + (a.natArb ? ' natArb' : '')).join(', '); });
const rouvrirCroquis = async p => { await versDossier(p); await C.ouvrirCroquis(p, {dejaCommence: true}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400); };
/* descente avant vers un regard à tampon béton, puis une boîte EP (coordonnées fixes : témoin) : regard EP, réserve (tampon:R) */
function dessinRegard(){
  const els = [C.P('S', 'descente', 0, 10, {visitable: 'oui', cote: 'avant'}), C.P('R', 'regard', 0, 6, {tampon: 'beton', cunette: 'oui', acces: 'oui'}), C.P('B', 'boite', 0, 2, {res: 'EP'})], I = C.index(els);
  els.push(C.L('t1', 'tr', ['S', 'R'], I), C.L('t2', 'tr', ['R', 'B'], I));
  return els;
}

/* ---------- A : croquis désactivé (0 à 4, 8) ---------- */
async function pageA(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: false}); });
    const lignes = await preparer(p);
    await creer(p, 1, {observation: 'Fuite fictive sur le WC', installation: 'wc'});
    await versAnomalie(p, 'anom-fictive-1');
    const pu0 = await puces(p), e0 = await evalC(p);
    /* 0 : reproduit le défaut (avant le correctif : pas de puce « À arbitrer ») */
    if (!(await p.$('[data-act="set-nat"][data-v="arbitrer"]'))){
      R.ok(false, '0 croquis désactivé : puce « À arbitrer » absente de l\'éditeur de l\'anomalie du dossier (' + JS({lignes, puces: pu0.v, auto: e0.auto}) + ')'); return;
    }
    await choisir(p, 'arbitrer');
    const e1 = await evalC(p);
    R.ok(e0.auto === 'non_conformes' && e1.auto === '' && e1.lg.wc === '', '0 croquis désactivé, anomalie du WC mise « À arbitrer » : conclusion proposée vide (avant : non conformes), ligne du WC ni oui ni non ('
      + JS({avant: e0.auto, apres: e1.auto, wc: e1.lg.wc}) + ')');

    /* 1 : éditeur, trois puces */
    R.ok(pu0.v === 'nc* reserve arbitrer' && pu0.t === 'Non-conformité|Réserve|À arbitrer' && pu0.h >= 44,
      '1 trois puces de 44 px au moins ; sans nature écrite, Non-conformité allumée (' + JS(pu0) + ')');
    let l = await lireAnom(p, 'anom-fictive-1'), pv = await puces(p);
    R.ok(l.mem === 'nc absente, arbitrer true, natType absente' && l.base === l.mem && l.nature === 'arbitrer' && pv.v === 'nc reserve arbitrer*',
      '1 « À arbitrer » : a.arbitrer true, a.nc retirée, en mémoire et dans la base (' + JS({l, puces: pv.v}) + ')');
    await choisir(p, 'reserve'); l = await lireAnom(p, 'anom-fictive-1'); pv = await puces(p);
    R.ok(l.mem === 'nc false, arbitrer absente, natType absente' && l.base === l.mem && l.nature === 'reserve' && pv.v === 'nc reserve* arbitrer',
      '1 « Réserve » : a.nc false, a.arbitrer retirée (' + JS({l, puces: pv.v}) + ')');
    await choisir(p, 'nc'); l = await lireAnom(p, 'anom-fictive-1');
    R.ok(l.mem === 'nc true, arbitrer absente, natType absente' && l.base === l.mem && l.nature === 'nc', '1 « Non-conformité » : a.nc true (' + JS(l) + ')');
    await creer(p, 9, {reseau: 'EP', observation: 'Regard fictif : tampon béton'});
    await versAnomalie(p, 'anom-fictive-9'); const pt = await puces(p);
    await modifier(p, 'anom-fictive-9', {croquis: {cle: 'tampon:R', objId: 'R', codes: []}});
    await versAnomalie(p, 'anom-fictive-9'); const pl = await puces(p);
    await modifier(p, 'anom-fictive-9', {arbitrer: true});
    await versAnomalie(p, 'anom-fictive-9'); const pla = await puces(p);
    R.ok(pt.v === 'nc reserve* arbitrer' && pl.v === 'nc reserve*' && pla.v === 'nc reserve',
      '1 EP « … tampon béton » sans nature écrite : Réserve allumée ; relié au croquis : deux puces ; relié et à arbitrer : aucune allumée (' + JS([pt.v, pl.v, pla.v]) + ')');
    await retirer(p, 'anom-fictive-9');
    /* puces qui suivent le texte saisi (relecture de m203) : la puce allumée par la règle, touchée, n'écrit rien ; une puce éteinte à
       l'écran, touchée, écrit sa nature, même si la règle la donne déjà (écran laissé en retard : texte changé sans saisie) */
    await creer(p, 8, {reseau: 'EP', observation: ''});
    await versAnomalie(p, 'anom-fictive-8'); const ps0 = await puces(p);
    await p.fill('[data-af="observation"]', 'Regard EP fictif : tampon béton'); await C.pause(p, 300);
    const ps1 = await puces(p);
    await choisir(p, 'reserve'); await choisir(p, 'reserve'); const ps2 = await puces(p), ls2 = await lireAnom(p, 'anom-fictive-8');
    await p.evaluate(() => { window.__VT.S.anoms.find(x => x.id === 'anom-fictive-8').observation = 'Regard EP fictif : fissure'; });
    await choisir(p, 'nc'); const ps3 = await puces(p), ls3 = await lireAnom(p, 'anom-fictive-8');
    R.ok(ps0.v === 'nc* reserve arbitrer' && ps1.v === 'nc reserve* arbitrer' && ps2.v === ps1.v && ls2.mem === 'nc absente, arbitrer absente, natType absente' && ls2.nature === 'reserve'
      && ps3.v === 'nc* reserve arbitrer' && ls3.mem === 'nc true, arbitrer absente, natType absente' && ls3.base === ls3.mem,
      '1 EP saisie « … tampon béton » : Réserve allumée (règle), touchée deux fois sans rien écrire ; « Non-conformité » éteinte à l\'écran, touchée : a.nc true ('
      + JS({puces: [ps0.v, ps1.v, ps2.v, ps3.v], reserve: ls2.mem, nc: ls3.mem}) + ')');
    await retirer(p, 'anom-fictive-8');

    /* 2 : constat (Q14 a) */
    await versAnomalie(p, 'anom-fictive-1'); await choisir(p, 'arbitrer');
    const e2 = await evalC(p);
    await creer(p, 2, {observation: 'Fuite fictive sur l\'évier', installation: 'evier', nc: true});
    const e3 = await evalC(p);
    await modifier(p, 'anom-fictive-2', {nc: false});
    const e4 = await evalC(p);
    R.ok(e2.auto === '' && e2.lg.wc === '' && e2.lg.gout_av === 'oui' && e2.lg.evier === 'oui' && e2.arbD === 1 && e3.auto === 'non_conformes' && e4.auto === '' && e4.lg.wc === '',
      '2 A1 à arbitrer : conclusion proposée vide, ligne du WC vide ; avec une NC en plus : non conformes ; avec une réserve en plus : vide ('
      + JS({seule: [e2.auto, e2.lg, e2.arbD], nc: e3.auto, reserve: [e4.auto, e4.lg.wc]}) + ')');
    await p.evaluate(() => { window.__VT.S.visites[0].constat.rows.find(r => r.id === 'wc').raccord = 'EP_D'; });
    const e5 = await evalC(p);
    await p.evaluate(() => { window.__VT.S.visites[0].constat.rows.find(r => r.id === 'wc').raccord = 'EU_D'; });
    R.ok(e5.lg.wc === 'non', '2 ligne du WC raccordée aux EP : « non » reste (' + e5.lg.wc + ')');
    R.ok(e4.obs.indexOf('Fuite fictive sur le WC (à arbitrer)') >= 0 && e4.res.indexOf('Fuite fictive sur le WC') < 0 && e4.res.indexOf('Fuite fictive sur l\'évier') >= 0,
      '2 observations automatiques « … (à arbitrer) » ; le texte des réserves ne la contient pas (' + JS({obs: e4.obs, res: e4.res}) + ')');

    /* 3 : rappels du dossier (textes de D5) ; points à compléter et export CSV inchangés */
    const poser = o => p.evaluate(o => { const c = window.__VT.S.visites[0].constat; c.rows.find(r => r.id === 'wc').conforme = o.wc; c.conclusion = o.conclusion; }, o);
    await poser({wc: 'oui', conclusion: 'conformes'}); const r1 = await evalC(p);
    await poser({wc: 'oui', conclusion: 'reserves'}); const r2 = await evalC(p);
    await poser({wc: '', conclusion: ''});
    const tous = r1.issues.concat(r2.issues), arb = tous.filter(t => /arbitrer/.test(t));
    R.ok(r1.issues.indexOf(RLIG_D(1)) >= 0 && r1.issues.indexOf(RCON_D('Conformes', 1)) >= 0 && r2.issues.indexOf(RCON_D('Conformes avec réserves', 1)) >= 0
      && !tous.some(t => /décidez dans le croquis/.test(t)), '3 ligne déclarée conforme, puis « Conformes » et « Conformes avec réserves » choisies : rappels du dossier (' + JS(arb) + ')');
    const pointsCsv = () => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id);
      return {points: T.issuesOf(v, L).map(m => m.msg), csv: T.etudeCsv(T.S.etude, T.S.visites, T.S.anoms)}; });
    const pa = await pointsCsv();
    await modifier(p, 'anom-fictive-1', {arbitrer: null, nc: true}); const pn = await pointsCsv();
    await modifier(p, 'anom-fictive-1', {nc: null, arbitrer: true});
    R.ok(JS(pa) === JS(pn) && pa.csv.length > 100, '3 points à compléter et export CSV identiques, A1 à arbitrer ou non conforme (' + JS(pa.points) + ')');

    /* 4 : signature pendant l'arbitrage, puis nature choisie */
    await versConstat(p);
    const s = await p.evaluate(async png => { const T = window.__VT, v = T.S.visites[0], c = v.constat; c.sigTech = png; c.sigProp = png;
      await T.ACTIONS['c-lock'](); await T.flushSaves(); const L = T.S.anoms.filter(a => a.visiteId === v.id);
      return {signe: !!c.signeLe, obs: c.fige ? c.fige.observations : null, concl: c.fige ? c.fige.conclusion : null, points: T.issuesOf(v, L).map(m => m.msg)}; }, SIG);
    R.ok(s.signe && /Fuite fictive sur le WC \(à arbitrer\)/.test(s.obs || '') && !s.points.length,
      '4 signature pendant l\'arbitrage : possible ; observations gelées « … (à arbitrer) » ; plus rien à compléter (' + JS(s) + ')');
    await versAnomalie(p, 'anom-fictive-1'); await choisir(p, 'reserve');
    const e6 = await evalC(p), ch = e6.points.find(t => /^Le dossier a changé depuis la signature du constat \(/.test(t)) || '';
    R.ok(e6.changed && /installations ou anomalies/.test(ch) && /observations/.test(ch), '4 puis « Réserve » choisie : « Le dossier a changé depuis la signature » (' + JS({why: e6.why, msg: ch}) + ')');

    /* 8 : restauration (étude fictive d'un autre identifiant) : a.arbitrer revient tel quel ; seule la valeur true se lit « à arbitrer » */
    const rs = await p.evaluate(async () => {
      const T = window.__VT, e = JSON.parse(JSON.stringify(T.S.etude)), v = JSON.parse(JSON.stringify(T.S.visites[0]));
      e.id = 'etude-sauvegarde-fictive'; e.nom = 'Étude fictive restaurée'; Object.assign(v, {id: 'visite-sauvegarde-fictive', etudeId: e.id}); delete v.constat;
      const t = '2026-11-18T10:00:00.000Z', an = [true, 'oui', 1, false, true].map((x, i) => Object.assign({id: 'anom-sauvegarde-' + (i + 1), etudeId: e.id, visiteId: v.id, reseau: 'EU',
        observation: 'Fuite fictive ' + (i + 1), preconisation: 'Préconisation fictive', localisation: '', photos: [], photoNonRequise: true, brouillon: false, createdAt: t, updatedAt: t, arbitrer: x}, i === 4 ? {nc: false} : {}));
      const zip = new window.JSZip();
      zip.file('Sauvegarde fictive/_sauvegarde/vede-terrain-sauvegarde.json', JSON.stringify({format: 'vede-terrain', version: 1, app: 'test', exportedAt: new Date().toISOString(),
        etude: e, visites: [v], anomalies: an, photos: [], biblio: [], plans: [], fonds: []}));
      const ok = await T.restoreZip(await zip.generateAsync({type: 'blob'})), out = [];
      for (let i = 1; i <= 5; i++){ const a = await T.DB.get('anomalies', 'anom-sauvegarde-' + i); out.push(a ? JSON.stringify(a.arbitrer) + ('nc' in a ? '/' + a.nc : '') + ' ' + T.natureAnom(a) : 'absente'); }
      return {ok: !!ok, out: out.join(', ')};
    });
    R.ok(rs.out === 'true arbitrer, "oui" nc, 1 nc, false nc, true/false arbitrer', '8 restauration : a.arbitrer tel quel ; seule la valeur true se lit « à arbitrer » (' + JS(rs) + ')');
  } finally { R.ok(!A.erreurs.length, 'A : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- B : croquis activé (3, 5) ---------- */
async function pageB(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const v0 = await C.vue(p), x = v0.cx, y = v0.cy;
    const els = [C.P('d', 'descente', x + 4, y + 6, {visitable: 'non', cote: 'avant'}), C.P('BP', 'boite', x + 4, y + 2, {res: 'EP'})], I = C.index(els);
    els.push(C.L('td', 'tr', ['d', 'BP'], I));
    await C.injecter(p, {el: els});
    await p.evaluate(() => { window.__vcEd.etat.doc.decisions['dep-nv:d'] = {st: 'arbitrer'}; });
    const liste = await enregistrerCroquis(p);
    await C.pause(p, 500); await C.fermerCroquis(p);
    const lignes = await preparer(p, {croquis: true});
    await creer(p, 1, {observation: 'Fuite fictive sur le WC', installation: 'wc', arbitrer: true});
    await versConstat(p); await pretCroquis(p);
    /* 3 : une anomalie à arbitrer au croquis (descente non visitable), une au dossier : quatre rappels distincts */
    await p.evaluate(() => { const c = window.__VT.S.visites[0].constat; ['wc', 'gout_av'].forEach(id => { c.rows.find(r => r.id === id).conforme = 'oui'; }); c.conclusion = 'conformes'; });
    const e = await evalC(p), vus = [RLIG_C, RCON_C, RLIG_D(1), RCON_D('Conformes', 1)].map(t => e.issues.filter(u => u === t).length);
    await p.evaluate(() => { const c = window.__VT.S.visites[0].constat; c.rows.forEach(r => { if (r.conforme === 'oui') r.conforme = ''; }); c.conclusion = ''; });
    R.ok(/dep-nv:d arbitrer/.test(liste) && vus.join() === '1,1,1,1' && e.arbitrer === 1 && e.arbD === 1,
      '3 croquis activé, une anomalie à arbitrer au croquis et une au dossier : quatre rappels distincts (' + JS({liste, lignes, vus, rappels: e.issues.filter(t => /arbitrer/.test(t))}) + ')');

    /* 5 : descente écartée : seule l'anomalie du dossier reste à arbitrer */
    await rouvrirCroquis(p);
    await p.evaluate(() => { window.__vcEd.etat.doc.decisions['dep-nv:d'] = {st: 'ecartee'}; });
    await enregistrerCroquis(p); await C.pause(p, 500); await C.fermerCroquis(p);
    const t1 = await textesPlan(p);
    R.ok(naturesPlan(t1) === 'À arbitrer' && conclPlan(t1) === 'Conclusion proposée : À compléter : une anomalie reste à arbitrer',
      '5 plan PDF : nature « À arbitrer » ; conclusion « À compléter : une anomalie reste à arbitrer » (' + JS({natures: naturesPlan(t1), conclusion: conclPlan(t1)}) + ')');
    await rouvrirCroquis(p);
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 400);
    const SEL = '.vc-chip[data-a="decNc"][data-cle="app:anom-fictive-1"]';
    const ctl = () => p.evaluate(sel => { const B = [...document.querySelectorAll(sel)], S = window.__vcEd.etat, an = B.length ? B[0].closest('.vc-anom') : null;
      return {puces: B.map(b => b.dataset.v + (b.getAttribute('aria-pressed') === 'true' ? '*' : '')).join(' '), orig: an && an.querySelector('.vc-auto') ? an.querySelector('.vc-auto').textContent : '',
        concl: window.VCroquis.conclusion(S.liste, S.an)}; }, SEL);
    const k1 = await ctl();
    R.ok(k1.puces === '1 0' && / · nature à arbitrer/.test(k1.orig) && k1.concl === 'arbitrer', '5 Contrôles : aucune puce allumée, « nature à arbitrer » ; conclusion du croquis à arbitrer (' + JS(k1) + ')');
    await p.click(SEL + '[data-v="0"]'); await C.pause(p, 600);
    const l5 = await lireAnom(p, 'anom-fictive-1'), k2 = await ctl();
    R.ok(l5.mem === 'nc false, arbitrer absente, natType absente' && l5.base === l5.mem && k2.puces === '1 0*' && k2.concl === 'reserves',
      '5 « Réserve » touchée dans Contrôles : a.nc false, clés arbitrer et natType absentes ; conclusion du croquis : réserves (' + JS({l5, k2}) + ')');
    const toast = await p.evaluate(() => { window.__vcEd.annuler(); const t = document.querySelector('.vc-toast'); return t ? t.textContent : ''; });
    await C.pause(p, 300); const l6 = await lireAnom(p, 'anom-fictive-1');
    R.ok(/^Le dernier changement porte sur une anomalie du dossier : « Annuler » ne le défait pas/.test(toast) && l6.mem === l5.mem && l6.base === l5.base,
      '5 « Annuler » ensuite : message de l\'anomalie du dossier, rien n\'est défait (' + JS({toast: toast.slice(0, 90), l6: l6.mem}) + ')');
    await C.fermerCroquis(p);
    const t2 = await textesPlan(p);
    R.ok(naturesPlan(t2) === 'Réserve' && conclPlan(t2) === 'Conclusion proposée : Conformes avec réserves',
      '5 plan PDF ensuite : « Réserve » ; « Conclusion proposée : Conformes avec réserves » (' + JS({natures: naturesPlan(t2), conclusion: conclPlan(t2)}) + ')');
  } finally { R.ok(!A.erreurs.length, 'B : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- C : enregistrement délié repris (6, S-N5) ---------- */
async function pageC(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    await C.injecter(p, {el: dessinRegard()});
    const l0 = await enregistrerCroquis(p); await C.pause(p, 500); await C.fermerCroquis(p);
    const rec = await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; return T.S.anoms.filter(a => a.visiteId === v.id).map(a => ({id: a.id, cle: a.croquis && a.croquis.cle, nc: T.anomNC(a)})); });
    const rid = rec.length === 1 && rec[0].cle === 'tampon:R' && rec[0].nc === false ? rec[0].id : null;
    if (!R.ok(!!rid, '6 regard EP à tampon béton dessiné : réserve reliée au dossier (' + JS({liste: l0, rec}) + ')')) return;
    /* « Nouveau croquis » : plan retiré, croquis recommencé sans fond (l'enregistrement est délié), puis fermé */
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); await T.DB.del('plans', v.id); T.S.plansV.delete(v.id); T.VC_RESUMES.delete(v.id); T.render(); });
    await C.pause(p, 300); await C.ouvrirCroquis(p, {fond: false}); await C.fermerCroquis(p);
    const dl = await p.evaluate(id => { const a = window.__VT.S.anoms.find(x => x.id === id); return a ? {cle: a.croquis && a.croquis.cle || '', regle: a.croquis && a.croquis.regle || ''} : null; }, rid);
    await versAnomalie(p, rid); const pc = await puces(p);
    await choisir(p, 'arbitrer'); const la = await lireAnom(p, rid);
    /* même dessin refait */
    await versDossier(p);
    const deja = await p.evaluate(() => window.__VT.planDe(window.__VT.S.visites[0].id));
    await C.ouvrirCroquis(p, deja ? {dejaCommence: true} : {fond: false}); await p.waitForSelector('#modal-root .vc'); await C.pause(p, 400);
    await C.injecter(p, {el: dessinRegard()});
    const l1 = await enregistrerCroquis(p);
    const k = await p.evaluate(rid => { const S = window.__vcEd.etat, it = S.liste.find(a => a.cle === 'tampon:R'); return {it: it ? [it.st, it.appId === rid, !!it.natArb].join(' ') : 'absente', concl: window.VCroquis.conclusion(S.liste, S.an)}; }, rid);
    await C.pause(p, 500); await C.fermerCroquis(p);
    const lf = await lireAnom(p, rid);
    await preparer(p, {croquis: true}); const e = await evalC(p);
    await versAnomalie(p, rid); const pf = await puces(p);
    R.ok(dl && !dl.cle && dl.regle === 'tampon' && pc.v === 'nc reserve* arbitrer' && la.mem === 'nc absente, arbitrer true, natType absente',
      '6 « Nouveau croquis » : enregistrement délié, trois puces ; mis « À arbitrer » (' + JS({dl, puces: pc.v, la: la.mem}) + ')');
    R.ok(k.it === 'retenue true true' && k.concl === 'arbitrer' && lf.mem === la.mem && lf.base === la.mem && lf.cle === 'tampon:R' && e.auto === '' && pf.v === 'nc reserve',
      '6 regard redessiné : enregistrement repris, toujours à arbitrer (nc jamais envoyée) ; conclusion vide ; deux puces, aucune allumée ('
      + JS({liste: l1, it: k.it, concl: k.concl, lf: lf.mem, cle: lf.cle, auto: e.auto, puces: pf.v}) + ')');

    /* 6 suite (relecture de m203) : retiré du dossier (« Écartée », confirmé) puis « Annuler », ou « Retenue » : la copie le rend tel quel,
       toujours à arbitrer, comme sa nature écrite (message de la confirmation : « la retenir de nouveau la rend telle quelle ») */
    await rouvrirCroquis(p);
    const DEC = v => '.vc-chip[data-a="dec"][data-cle="tampon:R"][data-v="' + v + '"]';
    const controles = async () => { await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 400); };
    /* « Écartée » touchée ; fenêtre de confirmation (titre et texte) acceptée */
    const ecarter = async () => { await controles(); await p.click(DEC('ecartee')); await C.pause(p, 300);
      const t = await p.evaluate(() => { const d = document.querySelector('.vc-modal'); return d ? d.textContent : ''; });
      if (t) { await p.click('.vc-modal [data-r="1"]'); await C.pause(p, 700); }
      return t; };
    const etatC = () => p.evaluate(rid => { const S = window.__vcEd.etat, it = S.liste.find(a => a.cle === 'tampon:R'), sv = (S.doc.sauvegardes || {})['tampon:R'];
      return {it: it ? [it.st, it.appId === rid, !!it.natArb].join(' ') : 'absente', concl: window.VCroquis.conclusion(S.liste, S.an), copie: sv ? JSON.stringify(sv.arbitrer) : 'aucune'}; }, rid);
    const d1 = await ecarter(), r1 = await lireAnom(p, rid), c1 = await etatC();
    await p.evaluate(() => window.__vcEd.annuler()); await C.pause(p, 800);
    const r2 = await lireAnom(p, rid), c2 = await etatC();
    R.ok(/^Retirer l'anomalie A1 du dossier \?/.test(d1) && r1.mem === 'introuvable' && c1.copie === 'true' && r2.mem === 'nc absente, arbitrer true, natType absente' && r2.base === r2.mem
      && c2.it === 'retenue true true' && c2.concl === 'arbitrer',
      '6 « Écartée » confirmée, puis « Annuler » : enregistrement rendu tel quel, toujours à arbitrer ; conclusion du croquis à arbitrer ('
      + JS({fenetre: d1.slice(0, 40), retire: r1.mem, c1, annule: r2.mem, c2}) + ')');
    /* de nouveau « Écartée » : confirmation (saisie du dossier) ; « Supprimer ce croquis » dit la saisie perdue ; puis « Retenue » */
    const d3 = await ecarter();
    await p.evaluate(() => window.__vcEd.ouvrirPanneau('reglages')); await C.pause(p, 300);
    await p.click('[data-a="docSuppr"]'); await C.pause(p, 300);
    const s3 = await p.evaluate(() => { const d = document.querySelector('.vc-modal'); return d ? d.textContent : ''; });
    if (s3) { await p.click('.vc-modal [data-r="0"]'); await C.pause(p, 300); }
    await controles(); await p.click(DEC('retenue')); await C.pause(p, 800);
    const r4 = await lireAnom(p, rid), c4 = await etatC();
    await C.fermerCroquis(p); const e4 = await evalC(p);
    R.ok(/^Retirer l'anomalie A1 du dossier \?.*complétée dans le dossier/.test(d3) && /Une anomalie écartée ou à arbitrer garde, dans le croquis seulement, la saisie faite dans le dossier/.test(s3)
      && r4.mem === 'nc absente, arbitrer true, natType absente' && r4.base === r4.mem && c4.it === 'retenue true true' && c4.concl === 'arbitrer' && e4.auto === '',
      '6 de nouveau « Écartée » : confirmée (complétée dans le dossier), saisie dite perdue si le croquis est supprimé ; « Retenue » : toujours à arbitrer ; conclusion vide ('
      + JS({fenetre: d3.slice(0, 80), suppr: /écartée ou à arbitrer garde/.test(s3), retenue: r4.mem, c4, auto: e4.auto}) + ')');
  } finally { R.ok(!A.erreurs.length, 'C : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- D : témoin des sorties sans a.arbitrer (7) ---------- */

/* constat : calcul (champs d'avant le correctif seulement) et écran (anomalies liées, observations et réserves, conclusion proposée) */
const evalTemoin = p => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], L = T.S.anoms.filter(a => a.visiteId === v.id), E = T.constatEval(v, L);
  return {auto: E.auto, conclusion: E.conclusion, arbitrer: E.arbitrer, rows: E.rows.map(x => [x.r.id, x.auto, x.conf, x.anoms.map(a => L.indexOf(a))]), obs: E.obsText, res: E.reservesText,
    issues: T.constatIssues(v, L), points: T.issuesOf(v, L).map(m => m.msg), changed: !!E.changed}; });
const ecranTemoin = p => p.evaluate(() => { const q = s => document.querySelector(s), ch = s => q(s) ? [q(s).placeholder, q(s).value] : null;
  return {inst: [...document.querySelectorAll('.inst-a')].map(e => e.textContent), obs: ch('[data-cf="observations"]'), res: ch('[data-cf="reserves"]'),
    concl: ([...document.querySelectorAll('.lbl')].find(e => /^Installations considérées/.test(e.textContent)) || {}).textContent || null}; });
const LIB = {eval: 'constat (calcul)', ecran: 'constat à l\'écran', pdfA: 'PDF du constat, croquis activé', plan: 'plan PDF', evalD: 'constat (calcul), croquis désactivé',
  pdfD: 'PDF du constat, croquis désactivé', pdfX: 'PDF du constat, croquis absent'};
/* relevé dans un profil neuf : dessin du regard (A1, réserve reliée), A2 NC sur le WC, A3 réserve sur l'évier ; variante 2 : A2 en réserve.
   Chaque relevé : [nombre d'appels, empreinte], identifiants (étude, dossier, anomalies) et date du jour remplacés */
async function releveTemoin(){
  const A = await C.ouvrir({fuseau: 'Europe/Paris'}), p = A.p, T = {};
  let prep = '';
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    await C.injecter(p, {el: dessinRegard()});
    prep = await enregistrerCroquis(p); await C.pause(p, 500); await C.fermerCroquis(p);
    prep += ' ; ' + await preparer(p, {croquis: true});
    await creer(p, 2, {observation: 'Fuite fictive sur le WC', installation: 'wc', nc: true});
    await creer(p, 3, {observation: 'Fuite fictive sur l\'évier', installation: 'evier', nc: false});
    const ids = await p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], d = new Date();
      return [T.S.etude.id, v.id].concat(T.S.anoms.filter(a => a.visiteId === v.id).map(a => a.id), [d.toLocaleDateString('fr-FR'), d.toISOString().slice(0, 10)]); });
    prep += ' ; ' + (ids.length - 4) + ' anomalies, sans arbitrer : ' + await p.evaluate(() => window.__VT.S.anoms.every(a => !('arbitrer' in a)));
    const emp = x => { let s = JSON.stringify(x); ids.forEach(id => { if (id) s = s.split(id).join('ID'); }); return [Array.isArray(x) ? x.length : 1, H(s)]; };
    for (const n of [1, 2]){
      if (n === 2) await modifier(p, 'anom-fictive-2', {nc: false});
      await versConstat(p); await pretCroquis(p);
      const V = T['v' + n] = {};
      V.eval = emp(await evalTemoin(p)); V.ecran = emp(await ecranTemoin(p));
      V.pdfA = emp(await C.relevePdf(p)); V.plan = emp(await C.relevePdf(p, {plan: true}));
      await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: false}); }); await C.pause(p, 300);
      V.evalD = emp(await evalTemoin(p)); V.pdfD = emp(await C.relevePdf(p));
      await p.evaluate(async () => { await window.__VT.ACTIONS['vc-actif']({checked: true}); }); await C.pause(p, 300);
      V.pdfX = emp(await C.relevePdf(p, {sansModule: true}));
    }
  } finally { await A.fermer(); }
  return {T, prep, erreurs: A.erreurs.length};
}
/* contrôle du témoin : chaque relevé [nombre, empreinte], rien d'autre */
const controle = T => Object.keys(T).reduce((f, n) => f.concat(Object.keys(T[n]).filter(k => { const x = T[n][k];
  return !(Array.isArray(x) && x.length === 2 && typeof x[0] === 'number' && /^h:[0-9a-f]{12}$/.test(x[1])); }).map(k => n + '.' + k)), []);
const ecarts = (a, b) => Object.keys(a).reduce((f, n) => f.concat(Object.keys(a[n]).filter(k => JS(a[n][k]) !== JS((b[n] || {})[k])).map(k => n + '.' + k)), []);

async function temoin(){
  const a = await releveTemoin(), okPrep = /^tampon:R retenue ; .*wc EU_D.* ; 3 anomalies, sans arbitrer : true$/.test(a.prep);
  R.ok(okPrep && !a.erreurs, '7 témoin : dessin et dossier préparés (' + a.prep + ' ; ' + a.erreurs + ' erreur(s) de la page)');
  if (RELEVER){
    const b = await releveTemoin(), ec = ecarts(a.T, b.T);
    R.ok(!ec.length, '7 témoin : un second relevé, dans un profil neuf, est identique au premier' + (ec.length ? ' (' + ec.join(', ') + ')' : ''));
    if (!ec.length && okPrep && !a.erreurs){
      fs.mkdirSync(path.dirname(TEMOIN), {recursive: true});
      fs.writeFileSync(TEMOIN, '{\n' + Object.keys(a.T).map(n => JS(n) + ': ' + JS(a.T[n])).join(',\n') + '\n}\n');
      R.info('témoin écrit : ' + path.relative(C.RACINE, TEMOIN));
    } else R.info('témoin non écrit');
    return;
  }
  let tem = null;
  try { tem = JSON.parse(fs.readFileSync(TEMOIN, 'utf8')); } catch (e){}
  if (!R.ok(!!tem, '7 témoin présent et lisible (' + path.relative(C.RACINE, TEMOIN) + ' ; relevé sur la version d\'avant par --relever --app=<copie>)')) return;
  const f = controle(tem);
  R.ok(!f.length && Object.keys(tem).join() === 'v1,v2', '7 le témoin ne garde que des nombres et des empreintes' + (f.length ? ' (' + f.join(', ') + ')' : ''));
  for (const n of ['v1', 'v2']) Object.keys(LIB).forEach(k => {
    const x = (a.T[n] || {})[k], t = (tem[n] || {})[k];
    R.ok(!!x && JS(x) === JS(t), '7 témoin, variante ' + n.slice(1) + (n === 'v1' ? ' (A2 NC)' : ' (A2 en réserve)') + ', ' + LIB[k] + ' : identique (' + (x ? x[0] : 0) + ' appels)');
  });
}

(async () => {
  if (!RELEVER) for (const f of [pageA, pageB, pageC]){ try { await f(); } catch (e){ R.ok(false, f.name + ' : exception : ' + (e && e.message || e)); } }
  try { await temoin(); } catch (e){ R.ok(false, 'témoin : exception : ' + (e && e.message || e)); }
  R.fin();
})();
