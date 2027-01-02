// m203 (souhait 13, correctif 13.1 ; conception : .claude/conception-bareme.md, D5 et scénarios 13.1) : nature « À arbitrer » d'une anomalie
// du dossier, croquis désactivé, activé ou absent. Q14 a (réponse du 12 déc. 2026) : sans autre non-conformité, la conclusion proposée reste
// vide, la signature reste possible, « … (à arbitrer) » s'imprime aux observations automatiques et issuesOf ne change pas.
// Le scénario 7 (témoin) relève, sans a.arbitrer, le constat (calcul et écran), le PDF du constat et le plan PDF en empreintes ; relevé sur
// la version d'avant : node tests/navigateur/arbitrer.js --relever --app=<copie de cette version>. Données fictives seulement.
// m217 (Q26 a du 20 déc. 2026 ; section m217 de .claude/conception-mineurs.md, D1 à D3, T1 à T4) : conclusion « Conformes avec réserves »,
// champ « Réserves » vide : son texte gris est le texte que le PDF du constat y imprime, les seules réserves, sans « (réserve) », avec ou
// sans croquis. 9 (T1) : une réserve, une anomalie à arbitrer, une non-conformité, croquis activé, sans dessin puis avec (réserve déduite
// du croquis), PDF délesté et complet ; 10 (T2) : croquis désactivé, puis absent ; 11 (T3) : aucune réserve, aucun texte gris ; 12 (T4,
// témoins) : texte gris des observations, PDF, champ rempli à la main (imprimé tel quel), puis vidé (le texte gris redit ce qui s'imprime) ;
// 13 (D2) : constat signé, une réserve ajoutée ensuite : le texte gris reste celui que le constat signé imprime. Le témoin (7) ne relève
// plus ce texte gris (il a changé) ; relevé de nouveau sur e33eceb : seule l'empreinte v2.ecran change. Sur 8691153 : pages E et F 4/11
// (9, 10, 11, 12 vidé et 13 en échec ; témoins passés) ; après m217 : 11/11.
// m228 (cas rare n° 20, Q20 a ; section m228 de .claude/conception-mineurs.md, D1 à D6, T1 à T4) : champ « Observations » vide : son texte gris
// est le texte que le PDF du constat y imprime. 14 (T1) : constat signé, une anomalie ajoutée au dossier ; 15 (T2) : une de ses anomalies
// supprimée : le texte gris reste celui de la signature, croquis activé, désactivé, absent. 16 (T3, T3 bis) : visite refusée, absente ou hors
// zone, signée ou non : « Observations », sans la mention « vide : reprend les anomalies du dossier », rien d'imprimé ; visite faite : comme avant.
// 17 (T4) : signé sans anomalie, puis une anomalie ajoutée ; témoins : constat non signé, signé sans gel (v1.3.0), saisie à la main. Le témoin (7)
// ne change pas. Sur 98bba4b : pages F et G 15/22 (14, 15, 16 sauf ses trois témoins, 17 signé sans anomalie en échec) ; après m228 : 22/22.
// m229 (cas rares n° 19 et 28, Q20 a ; section m229 de .claude/conception-mineurs.md, D1 à D4, T1 à T4) : page H. Un champ fait de blancs seuls
// est vide pour le PDF. 18 (T1, « Réserves »), 19 (T2, « Observations », « Je, soussigné ») : blancs tapés, puis champ quitté : il est vidé, à
// l'écran et au dossier, sans nouveau rendu de la page, et son texte gris, celui que le PDF imprime, paraît ; dossier enregistré avec ces blancs
// par une version d'avant : montrés vides, gardés au dossier ; croquis activé, désactivé, absent. 20 (T3) : texte tapé après un espace, gardé ;
// bouton touché juste après les blancs, qui agit ; « Je, soussigné » rempli d'office, remplacé par des blancs, comme vidé à la main ; constat
// signé avec ces blancs, montrés vides, rien d'écrit ; page d'un autre dossier ouverte, champ encore actif : cet autre dossier ne change pas.
// 21 (T4) : visite refusée, absente ou hors zone, signée ou non : pas de texte gris dans « Réserves » ; visite faite : il reparaît. Le témoin (7)
// ne change pas. Sur 17de7c6 : page H 7/19 (six témoins et la console passés) ; après m229 : 19/19.
// m251 (section m251 de .claude/conception-mineurs.md, D4, T5) : page I. Une fosse septique que les eaux d'un appareil traversent se lit sur la
// fiche de l'appareil et à la page 2 du plan PDF comme ses autres anomalies. 22 : fosse douteuse, à arbitrer, puis « Retenue » dans Contrôles :
// fiche en rouge, avec le numéro. 23 : WC, fosse, boîte, collecteur EU : fiche en rouge avec le numéro ; à arbitrer, en attente ; écartée, en
// vert (témoin). La section « Anomalies » de cette fiche montre l'anomalie, avec « Voir » la fosse, et se décide là ; celle de la fosse n'a pas
// « Voir », celle de la boîte est vide (témoins). Constat repris du croquis (« Fosse septique », non) et page 2 du plan d'accord avec la fiche.
// Le témoin (7) ne change pas. Avant m251 : page I 3/9 (les trois témoins, console comprise) ; après : 9/9.
// m260 (section m260 de .claude/conception-mineurs.md, D1 à D4) : page J. Derrière une boîte au réseau indiqué, une ancienne fosse septique que
// l'eau peut éviter ne compte pas. 24 : by-pass par une seconde boîte où arrive la cuisine. 25 : by-pass parti d'un regard, la boîte dessus : pas
// de question « Pas de boîte de branchement ». 26 : fosse contournée entre deux boîtes, collecteur non dessiné. 27 : deux appareils, chacun sa
// boîte, une fosse pour les deux et la rue en bouts libres, rien après la boîte au bout de la fosse. Pour chacun : fiches des appareils,
// anomalies du croquis, constat repris par le bouton, page 2 et conclusion du plan. Avant m260 : page J 1/5 (la console) ; après : 5/5.
// m264 (section m264 de .claude/conception-mineurs.md, G) : page J, deux boîtes « EU » et l'ancienne fosse entre elles. 28 : by-pass jusqu'à un regard
// public : conforme. 29 : by-pass qui s'arrête sans réseau ni sens : la question « à arbitrer », partout. Avant m264 : page J 5/7 ; après : 7/7.
// m265 (section m265 de .claude/conception-mineurs.md, D1 et D2) : page K. Boîte « EU » suivie d'un regard public, sans collecteur. 30 : le regard
// public réglé sur « EP » dans sa fiche : barre, Contrôles, fiches, constat repris par le bouton et plan disent le mauvais réseau ; remis sans
// réseau, tout redevient comme avant. 31 : croquis déjà au dossier, jugé conforme par une version d'avant : rien n'est écrit tant qu'il n'est
// pas rouvert ; rouvert puis fermé, les deux anomalies sont au dossier et le constat dit l'écart. 32 : même croquis, constat signé avant : le
// constat et son PDF ne changent pas. Avant m265 : page K 4/9 ; après : 9/9.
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
      /* une saisie juste avant : la liste des dossiers doit se mettre à jour 400 ms plus tard, au moment où la restauration a retiré l'étude (page occupée 450 ms) ;
         elle ne doit rien écrire dans la console (relevé à la fin de A ; 90/91 à coup sûr sans la garde de refreshListPane) */
      const champ = document.querySelector('[data-af="localisation"]'), garde = navigator.storage.persist;
      const saisie = setInterval(() => champ.dispatchEvent(new Event('input', {bubbles: true})), 100); champ.dispatchEvent(new Event('input', {bubbles: true}));
      navigator.storage.persist = () => { clearInterval(saisie); const t0 = performance.now(); while (performance.now() - t0 < 450); return Promise.resolve(false); };
      const ok = await T.restoreZip(await zip.generateAsync({type: 'blob'})), out = [];
      clearInterval(saisie); navigator.storage.persist = garde;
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
/* m217 : du champ « Réserves », la valeur seule ; son texte gris, changé par m217 (Q26 a), est vérifié par 9 à 13 contre le texte imprimé */
const ecranTemoin = p => p.evaluate(() => { const q = s => document.querySelector(s), ch = s => q(s) ? [q(s).placeholder, q(s).value] : null;
  return {inst: [...document.querySelectorAll('.inst-a')].map(e => e.textContent), obs: ch('[data-cf="observations"]'), res: q('[data-cf="reserves"]') ? [q('[data-cf="reserves"]').value] : null,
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

/* ---------- E : texte gris du champ « Réserves » (9 à 13 ; m217) ---------- */

/* m228 : texte que le PDF du constat (relevé L) imprime dans « Observations » : ses lignes, entre le titre souligné et le cadre des
   signatures, mises bout à bout ; '' : les pointillés (formulaire complet) ; null : pas de rubrique (délesté, rien à imprimer) */
const obsImprimees = L => { const i = L.findIndex(x => x[0] === 't' && x[4] === 'Observations :'), t = [];
  for (let j = i + 2; i >= 0 && L[j] && L[j][0] === 't'; j++) t.push(L[j][4]); return i < 0 ? null : t.join(' '); };
/* m229 : nom que ce PDF imprime après « Je, soussigné » ; '' : les pointillés ; null : pas de ligne (délesté, visite non effectuée) */
const nomImprime = L => { const i = L.findIndex(x => x[0] === 't' && /^Je, soussigné\s*$/.test(x[4])), n = L[i + 1];
  return i < 0 ? null : n && n[0] === 't' && n[3] === L[i][3] ? n[4] : ''; };
/* constat affiché : champ « Réserves » ([texte gris, valeur] ; null : absent) et texte gris des observations, l'écran rendu de nouveau
   (o.rendre === false : lu tel quel) ; conclusion, texte des réserves (E.reservesText) et observations automatiques du calcul, sur les
   anomalies de l'écran (anomsOf) ; croquis prêt ; bloc du croquis à l'écran (avec dessin, croquis prêt) ; texte que le PDF du constat
   imprime dans le champ : celui qui suit « conformes avec réserves » sur sa ligne ('' : rien ou les pointillés ; null : case introuvable).
   m228 : valeur et libellé (HTML) du champ « Observations », état de son bouton de reprise, et pdfObs, son texte imprimé (obsImprimees).
   m229 : champ « Je, soussigné » ([texte gris, valeur]) et pdfSous, le nom imprimé (nomImprime).
   o.complet : formulaire complet le temps du relevé (sinon le délesté, forme par défaut) ; o.sansModule : croquis absent, le module retiré
   le temps de la lecture (écran et PDF), l'écran rendu ensuite avec lui */
const lireReserves = async (p, o) => {
  o = o || {};
  if (o.complet) await C.formeConstat(p, 'complet');
  const e = await p.evaluate(async ([sm, rendre]) => {
    const T = window.__VT, v = T.S.visites[0], M = Object.getOwnPropertyDescriptor(window, 'VCroquis'), attendre = ms => new Promise(r => setTimeout(r, ms));
    if (sm) Object.defineProperty(window, 'VCroquis', {value: undefined, configurable: true, writable: true});
    try {
      /* render est asynchrone (il attend les enregistrements) : attendu, le module encore retiré */
      if (rendre){ await T.render(); await attendre(100); }
      const q = s => document.querySelector(s), f = q('[data-cf="reserves"]'), ob = q('[data-cf="observations"]'), E = T.constatEval(v, T.anomsOf(v.id));
      const b = q('[data-act="c-obs-fill"]'), so = q('[data-cf="soussigne"]');
      return {champ: f ? [f.placeholder, f.value] : null, grisObs: ob ? ob.placeholder : null, concl: E.conclusion, res: E.reservesText, obs: E.obsText,
        valObs: ob ? ob.value : null, libObs: ob ? ob.closest('label').querySelector('.lbl').innerHTML : null, bouton: b ? (b.disabled ? 'désactivé' : 'actif') : 'absent',
        sous: so ? [so.placeholder, so.value] : null,
        pret: !!(T.S.croq && T.S.croq.actif && window.VCroquis && window.VCroquis.editeur && window.VCroquis.reconcilier), bloc: !!q('.croq-fill')};
    } finally { if (sm){ if (M) Object.defineProperty(window, 'VCroquis', M); else delete window.VCroquis; if (rendre){ await T.render(); await attendre(100); } } }
  }, [!!o.sansModule, o.rendre !== false]);
  const L = await C.relevePdf(p, {sansModule: !!o.sansModule});
  if (o.complet) await C.formeConstat(p, '');
  const i = L.findIndex(x => x[0] === 't' && /^conformes avec réserves\s*$/.test(x[4])), s = i < 0 ? null : L[i + 1];
  e.pdf = i < 0 ? null : s && s[0] === 't' && s[1] === L[i][1] && s[3] === L[i][3] ? s[4] : '';
  e.pdfObs = obsImprimees(L); e.pdfSous = nomImprime(L);
  return e;
};
/* croquis activé ou désactivé dans les Réglages, puis le constat affiché de nouveau */
const croquisActif = async (p, on) => { await p.evaluate(async on => { await window.__VT.ACTIONS['vc-actif']({checked: on}); }, on); await C.pause(p, 300); await versConstat(p); };
/* lectures : croquis activé (a : PDF délesté ; c : complet), désactivé (d), puis absent (x : activé, module retiré) ; apres : attente
   une fois le croquis réactivé */
const lectures = async (p, apres) => {
  const a = await lireReserves(p), c = await lireReserves(p, {complet: true});
  await croquisActif(p, false); const d = await lireReserves(p);
  await croquisActif(p, true); if (apres) await apres();
  return {a, c, d, x: await lireReserves(p, {sansModule: true})};
};
/* chaque lecture : « Conformes avec réserves », champ vide, texte gris = t = texte des réserves = texte imprimé ; croquis prêt pour a et c seuls */
const pareil = (G, t) => Object.keys(G).every(k => { const r = G[k];
  return r.concl === 'reserves' && JS(r.champ) === JS([t, '']) && r.res === t && r.pdf === t && r.pret === (k === 'a' || k === 'c'); });
const vu = G => Object.keys(G).map(k => k + ' ' + JS({gris: G[k].champ && G[k].champ[0], pdf: G[k].pdf, res: G[k].res, pret: G[k].pret, bloc: G[k].bloc})).join(' ; ');
const choisirReserves = async p => { await p.click('[data-act="c-concl"][data-v="reserves"]'); await C.pause(p, 300); };
/* m228 : chaque lecture : champ « Observations » vide, texte gris t et texte imprimé t (t vide : « Observations » en gris, rien d'imprimé) */
const obsPareil = (G, t) => Object.keys(G).every(k => G[k].valObs === '' && G[k].grisObs === (t || 'Observations') && (G[k].pdfObs || '') === t);
/* m228 : chaque lecture : libellé du champ, avec ou sans sa mention, et état du bouton « Reprendre les anomalies pour les modifier » */
const libellePareil = (G, mention, bouton) => Object.keys(G).every(k => G[k].bouton === bouton
  && G[k].libObs === 'Observations' + (mention ? ' <span class="opt">vide : reprend les anomalies du dossier</span>' : ''));
const vuObs = G => Object.keys(G).map(k => k + ' ' + JS({gris: G[k].grisObs, pdf: G[k].pdfObs, champ: G[k].valObs, lib: G[k].libObs, bouton: G[k].bouton})).join(' ; ');
/* constat signé par son geste (c-lock), signatures fictives (seul : celle du technicien) ; observations et statut figés */
const signer = (p, seul) => p.evaluate(async ([png, seul]) => { const T = window.__VT, c = T.S.visites[0].constat; c.sigTech = png; if (!seul) c.sigProp = png;
  await T.ACTIONS['c-lock'](); await T.flushSaves(); return {signe: !!c.signeLe, obs: c.fige ? c.fige.observations : null, statut: c.fige ? c.fige.visite.statut : null, mep: c.fige ? c.fige.mep : null}; }, [SIG, !!seul]);
/* « Modifier » du constat signé touché, puis confirmé */
const reprendreSigne = async p => { await p.click('[data-act="c-unlock"]'); await p.waitForSelector('#modal-root .danger-solid'); await C.pause(p, 400);
  await p.click('#modal-root .danger-solid'); await p.waitForSelector('[data-act="c-unlock"]', {state: 'detached'}); await C.pause(p, 400); };
/* motif d'une visite non effectuée touché (le même de nouveau : retour à la visite faite) */
const motif = async (p, m) => { await p.click('[data-act="c-motif"][data-v="' + m + '"]'); await C.pause(p, 400); };

/* sans dessin : 11 (aucune réserve), puis 9 et 10 (une réserve saisie au dossier) */
async function pageE(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p);
    const lignes = await preparer(p);
    await creer(p, 2, {observation: 'Fuite fictive sur le WC', installation: 'wc', arbitrer: true});
    await creer(p, 3, {observation: 'Fuite fictive sur l\'évier', installation: 'evier', nc: true});
    await versConstat(p); await choisirReserves(p);
    const r0 = await lectures(p);
    R.ok(pareil(r0, ''), '11 aucune réserve (une anomalie à arbitrer, une non-conformité), « Conformes avec réserves » choisie, champ vide : pas de texte '
      + 'gris, rien d\'imprimé dans le champ ; croquis activé (PDF délesté, complet), désactivé, absent (' + vu(r0) + ' ; lignes ' + lignes + ')');
    await creer(p, 1, {observation: 'Grille fictive encombrée', localisation: 'Cour', installation: 'gout_av', reseau: 'EP', nc: false});
    const r1 = await lectures(p), t = 'Grille fictive encombrée (Cour)';
    R.ok(pareil({a: r1.a, c: r1.c}, t), '9 sans dessin, croquis activé, une réserve, une anomalie à arbitrer, une non-conformité : texte gris « ' + t
      + ' » seul, sans « (réserve) », le texte imprimé (PDF délesté, complet ; avant : les trois, avec leurs mentions) (' + vu({a: r1.a, c: r1.c}) + ')');
    R.ok(pareil({d: r1.d, x: r1.x}, t), '10 sans dessin, croquis désactivé, puis absent : de même (' + vu({d: r1.d, x: r1.x}) + ')');
  } finally { R.ok(!A.erreurs.length, 'E : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* avec dessin (regard EP à tampon béton : réserve A1 déduite du croquis) : 9, 12, 10, puis 13 à 15 (constat signé ; 14, 15 : observations, m228) */
async function pageF(){
  const A = await C.ouvrir(), p = A.p;
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    await C.injecter(p, {el: dessinRegard()});
    let prep = await enregistrerCroquis(p); await C.pause(p, 500); await C.fermerCroquis(p);
    prep += ' ; ' + await preparer(p, {croquis: true});
    await creer(p, 2, {observation: 'Fuite fictive sur le WC', installation: 'wc', arbitrer: true});
    await creer(p, 3, {observation: 'Fuite fictive sur l\'évier', installation: 'evier', nc: true});
    await versConstat(p); await pretCroquis(p); await choisirReserves(p);
    /* natures des anomalies de l'écran (A1 : sa clé du croquis) */
    const natures = () => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0];
      return T.anomsOf(v.id).map(a => (a.croquis && a.croquis.cle || String(a.id).replace('anom-fictive-', 'A')) + ' ' + T.natureAnom(a)).join(', '); });
    const nat = await natures();
    const a = await lireReserves(p), c = await lireReserves(p, {complet: true}), t = a.res;
    const trois = JS([t + ' (réserve)', 'Fuite fictive sur le WC (à arbitrer)', 'Fuite fictive sur l\'évier'].sort()), obs3 = s => JS(String(s).split(' ; ').sort()) === trois;
    const okPrep = /^tampon:R retenue ; .*wc EU_D/.test(prep) && /tampon:R reserve/.test(nat) && /A2 arbitrer/.test(nat) && /A3 nc/.test(nat);
    R.ok(okPrep && !!t && !/\((réserve|à arbitrer)\)|Fuite fictive/.test(t) && obs3(a.obs) && pareil({a, c}, t) && a.bloc && c.bloc, '9 avec dessin, croquis activé : réserve '
      + 'A1 (tampon béton du regard EP), A2 à arbitrer, A3 non conforme : texte gris = la seule réserve, sans « (réserve) », le texte imprimé (PDF délesté, '
      + 'complet ; avant : les trois, avec leurs mentions) (' + JS({prep, nat}) + ' ; ' + vu({a, c}) + ')');
    /* 12 (T4) : témoins */
    R.ok(a.grisObs === a.obs && obs3(a.grisObs) && a.pdf === t && c.pdf === t, '12 texte gris des observations inchangé (les trois anomalies, avec leurs '
      + 'mentions) ; le PDF imprime la seule réserve, comme avant (' + JS({gris: a.grisObs, pdf: a.pdf, complet: c.pdf}) + ')');
    const SAISI = 'Réserve fictive saisie à la main';
    await p.fill('[data-cf="reserves"]', SAISI); await C.pause(p, 300);
    const m1 = await lireReserves(p, {rendre: false}), m1c = await lireReserves(p, {complet: true});
    await p.fill('[data-cf="reserves"]', ''); await C.pause(p, 300);
    const m2 = await lireReserves(p, {rendre: false});
    R.ok(m1.champ && m1.champ[1] === SAISI && m1.res === SAISI && m1.pdf === SAISI && m1c.champ && m1c.champ[1] === SAISI && m1c.pdf === SAISI,
      '12 champ rempli à la main : imprimé tel quel (PDF délesté, complet) (' + JS({champ: m1.champ, pdf: m1.pdf, complet: m1c.pdf}) + ')');
    R.ok(pareil({a: m2}, t), '12 puis vidé à la main, l\'écran rendu pendant la saisie : le texte gris redit la réserve qui s\'imprime de nouveau, '
      + 'pas le texte saisi (' + vu({a: m2}) + ')');
    /* 10 (T2) avec dessin */
    await croquisActif(p, false); const d = await lireReserves(p);
    await croquisActif(p, true); await pretCroquis(p); const x = await lireReserves(p, {sansModule: true});
    R.ok(pareil({d, x}, t) && !d.bloc && !x.bloc, '10 avec dessin, croquis désactivé, puis absent (écran sans le bloc du croquis) : de même (' + vu({d, x}) + ')');
    /* 13 (D2) : signé champ vide, puis une réserve ajoutée au dossier : l'écran montre ce que le constat signé imprime */
    const sg = await p.evaluate(async png => { const T = window.__VT, v = T.S.visites[0], c = v.constat; c.sigTech = png; c.sigProp = png;
      await T.ACTIONS['c-lock'](); await T.flushSaves(); return {signe: !!c.signeLe, concl: c.fige ? c.fige.conclusion : null, res: c.fige ? c.fige.reserves : null,
        obs: c.fige ? c.fige.observations : null}; }, SIG);
    await creer(p, 4, {observation: 'Grille fictive encombrée', reseau: 'EP', nc: false});
    await versConstat(p);
    const s = await lireReserves(p), nat4 = await natures();
    R.ok(sg.signe && sg.concl === 'reserves' && sg.res === t && /A4 reserve/.test(nat4) && pareil({a: s}, t), '13 constat signé champ vide, puis une '
      + 'réserve ajoutée au dossier : le texte gris reste la réserve signée, celle que le constat imprime (' + JS({sg, nat4}) + ' ; ' + vu({a: s}) + ')');
    /* 14 (m228, T1) : la même anomalie A4, ajoutée après la signature, n'entre pas non plus dans le texte gris des observations */
    const r4 = await lectures(p);
    R.ok(obs3(sg.obs) && /A2 .*A3 .*A4 /.test(nat4) && obsPareil(r4, sg.obs) && libellePareil(r4, true, 'désactivé'), '14 constat signé « Observations » vide (trois '
      + 'anomalies), puis une anomalie ajoutée : le texte gris reste celui de la signature, le texte imprimé ; croquis activé, désactivé, absent (' + vuObs(r4) + ')');
    /* 15 (m228, T2) : A4 retirée, puis A2, qui était au constat signé */
    await retirer(p, 'anom-fictive-4'); await retirer(p, 'anom-fictive-2'); await versConstat(p);
    const r5 = await lectures(p), nat5 = await natures();
    R.ok(/A3 nc/.test(nat5) && !/A2|A4/.test(nat5) && obsPareil(r5, sg.obs) && libellePareil(r5, true, 'désactivé'), '15 puis une anomalie du constat signé supprimée du '
      + 'dossier : de même (' + nat5 + ' ; ' + vuObs(r5) + ')');
  } finally { R.ok(!A.erreurs.length, 'F : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- G : texte gris du champ « Observations » (16 et 17 ; m228) ---------- */

/* sans dessin : 17 (témoins, constat signé sans anomalie), 16 (visite non effectuée, non signée puis signée), puis 17 (saisie à la main) */
async function pageG(){
  const A = await C.ouvrir(), p = A.p, SAISI = 'Observation fictive saisie à la main';
  const EVIER = 'Fuite fictive sur l\'évier', WC = 'Fuite fictive sur le WC (à arbitrer)', GRILLE = 'Grille fictive encombrée (réserve)';
  /* mêmes anomalies, dans n'importe quel ordre */
  const memes = (t, L) => JS(String(t).split(' ; ').sort()) === JS(L.slice().sort());
  try {
    await C.etudeEtDossier(p); await preparer(p); await versConstat(p);
    /* 17 (T4) : rien au dossier à la signature (formulaire complet), puis une anomalie ajoutée */
    const n0 = await lireReserves(p);
    await C.formeConstat(p, 'complet'); const s0 = await signer(p); await C.formeConstat(p, '');
    await creer(p, 3, {observation: EVIER, installation: 'evier', nc: true}); await versConstat(p);
    const n1 = await lireReserves(p);
    R.ok(obsPareil({n0}, '') && libellePareil({n0}, true, 'absent') && s0.signe && s0.mep === 2 && s0.obs === '' && obsPareil({n1}, '') && n1.pdfObs === ''
      && libellePareil({n1}, true, 'désactivé'), '17 constat signé sans aucune anomalie (formulaire complet), puis une anomalie ajoutée : « Observations » en gris, '
      + 'les seuls pointillés imprimés (' + vuObs({n0, n1}) + ')');
    /* 17 (D3) : signé avant que la signature ne fige (v1.3.0) : le constat imprime les anomalies du jour, le texte gris aussi */
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; delete v.constat.fige; await T.DB.put('visites', v); await T.flushSaves(); });
    const n2 = await lireReserves(p);
    R.ok(obsPareil({n2}, EVIER) && libellePareil({n2}, true, 'désactivé'), '17 témoin : signé sans gel (v1.3.0) : le texte gris est celui du jour, que ce constat imprime (' + vuObs({n2}) + ')');
    /* 17 (T4) : non signé, une anomalie ajoutée */
    await reprendreSigne(p); const n3 = await lireReserves(p);
    await creer(p, 2, {observation: 'Fuite fictive sur le WC', installation: 'wc', arbitrer: true}); await versConstat(p);
    const r2 = await lectures(p), deux = r2.a.obs;
    R.ok(obsPareil({n3}, EVIER) && memes(deux, [EVIER, WC]) && obsPareil(r2, deux) && libellePareil(Object.assign({n3}, r2), true, 'actif'), '17 témoin : constat non '
      + 'signé, une anomalie ajoutée : le texte gris la montre, avec sa mention ; croquis activé (PDF délesté, complet), désactivé, absent (' + vuObs(Object.assign({n3}, r2)) + ')');
    /* saisie à la main, l'écran rendu, puis vidée sans nouveau rendu */
    await p.fill('[data-cf="observations"]', SAISI); await C.pause(p, 300); const m0 = await lireReserves(p);
    await p.fill('[data-cf="observations"]', ''); await C.pause(p, 300); const m1 = await lireReserves(p, {rendre: false});
    R.ok(m0.valObs === SAISI && m0.pdfObs === SAISI && obsPareil({m1}, deux), '17 témoin : saisie à la main, puis vidée : le texte gris redit les anomalies, imprimées de nouveau ('
      + vuObs({m0, m1}) + ')');
    /* 16 (T3, T3 bis) : visite refusée, non signée ; absente, hors zone ; signée ; retour à une visite faite */
    await motif(p, 'refus'); const r = await lectures(p);
    R.ok(obsPareil(r, '') && r.a.pdfObs === null && r.c.pdfObs === '', '16 visite refusée, deux anomalies au dossier : « Observations » en gris, rien d\'imprimé ; croquis activé '
      + '(PDF délesté, complet), désactivé, absent (' + vuObs(r) + ')');
    await motif(p, 'absent'); const ab = await lireReserves(p); await motif(p, 'hors_zone'); const hz = await lireReserves(p);
    R.ok(obsPareil({ab, hz}, ''), '16 propriétaire absent, hors zone : de même (' + vuObs({ab, hz}) + ')');
    R.ok(libellePareil(Object.assign({ab, hz}, r), false, 'actif'), '16 visite refusée, absente ou hors zone : libellé sans « vide : reprend les anomalies du dossier », bouton de reprise gardé');
    await motif(p, 'hors_zone'); const vf = await lireReserves(p);
    R.ok(obsPareil({vf}, deux) && libellePareil({vf}, true, 'actif'), '16 motif retiré, visite faite : le texte gris montre de nouveau les anomalies, avec la mention du libellé (' + vuObs({vf}) + ')');
    await motif(p, 'refus'); await p.click('[data-act="c-obs-fill"]'); await C.pause(p, 300); const rp = await lireReserves(p);
    R.ok(rp.valObs === deux && rp.pdfObs === deux, '16 témoin : visite refusée, bouton de reprise touché : les anomalies deviennent la saisie, imprimée (' + vuObs({rp}) + ')');
    await p.fill('[data-cf="observations"]', ''); await C.pause(p, 300);
    const s1 = await signer(p, true), g1 = await lireReserves(p);
    /* dossier passé en « Visitée » et une anomalie ajoutée après la signature du refus */
    await creer(p, 1, {observation: 'Grille fictive encombrée', reseau: 'EP', nc: false});
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; delete v.statutAvantMotif; await T.DB.put('visites', v); await T.flushSaves(); });
    await versConstat(p); const g2 = await lireReserves(p);
    R.ok(s1.signe && s1.statut === 'refus' && s1.mep === 3 && obsPareil({g1, g2}, '') && libellePareil({g1, g2}, false, 'désactivé'), '16 refus signé, puis dossier passé en « Visitée » avec une '
      + 'anomalie de plus : « Observations » en gris, sans la mention, rien d\'imprimé (' + JS(s1) + ' ; ' + vuObs({g1, g2}) + ')');
    await reprendreSigne(p); const g3 = await lireReserves(p), trois = g3.obs;
    R.ok(memes(trois, [EVIER, WC, GRILLE]) && obsPareil({g3}, trois) && libellePareil({g3}, true, 'actif'),
      '16 « Modifier », visite faite, non signée : le texte gris montre de nouveau les anomalies, avec la mention du libellé (' + vuObs({g3}) + ')');
    /* 17 (T4) : saisie à la main, puis signée, puis une anomalie supprimée */
    await p.fill('[data-cf="observations"]', SAISI); await C.pause(p, 300);
    const s2 = await signer(p); await retirer(p, 'anom-fictive-1'); await versConstat(p); const m2 = await lireReserves(p);
    R.ok(s2.signe && s2.obs === SAISI && m2.valObs === SAISI && m2.pdfObs === SAISI && libellePareil({m2}, true, 'désactivé'), '17 témoin : observations saisies à la main, '
      + 'puis signées : le champ montre la saisie, imprimée (' + JS(s2) + ' ; ' + vuObs({m2}) + ')');
  } finally { R.ok(!A.erreurs.length, 'G : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- H : champs faits de blancs seuls (18 à 20) ; « Réserves », visite non effectuée (21) ; m229 ---------- */

const CHAMPS = ['reserves', 'observations', 'soussigne'], BLANCS = {reserves: '   ', observations: '  \n ', soussigne: '  '};
/* champ k : à l'écran, valeur, texte gris, visible ou non, champ actif, même élément que celui touché par taper (la page n'a pas été rendue de
   nouveau) ; au dossier, en mémoire et dans la base */
const lireChamp = (p, k) => p.evaluate(async k => { const T = window.__VT, v = T.S.visites[0], f = document.querySelector('[data-cf="' + k + '"]'); await T.flushSaves();
  const b = await T.DB.get('visites', v.id);
  return {val: f.value, gris: f.placeholder, visible: f.matches(':placeholder-shown'), actif: document.activeElement === f, meme: !!f.__touche, mem: v.constat[k], base: b.constat[k]}; }, k);
/* texte tapé au clavier, touche par touche (« \n » : Entrée), dans le champ actif ; taper : le champ k est d'abord touché */
const frapper = async (p, texte) => { for (const x of texte) await p.keyboard.press(x === ' ' ? 'Space' : x === '\n' ? 'Enter' : x); };
const taper = async (p, k, texte) => { const f = p.locator('[data-cf="' + k + '"]'); await f.tap(); await f.evaluate(e => { e.__touche = true; }); await frapper(p, texte); };
/* champ quitté : un titre de la page touché (rien n'y réagit) */
const quitter = async p => { await p.locator('h2.h2', {hasText: /^Conclusion$/}).tap(); await C.pause(p, 150); };
/* champs du constat écrits au dossier tels quels, sans passer par l'écran (dossier enregistré par une version d'avant) */
const poser = (p, o) => p.evaluate(async o => { const T = window.__VT, v = T.S.visites[0]; Object.assign(v.constat, o); await T.DB.put('visites', v); await T.flushSaves(); }, o);
/* dossier i : son constat en mémoire et dans la base, et leurs dates de modification (JSON) */
const garde = (p, i) => p.evaluate(async i => { const T = window.__VT, v = T.S.visites[i]; await T.flushSaves(); const b = await T.DB.get('visites', v.id);
  return JSON.stringify([v.constat || null, b.constat || null, v.updatedAt, b.updatedAt]); }, i || 0);
/* module du croquis retiré (croquis absent), puis remis ; l'écran rendu de nouveau */
const croquisAbsent = (p, oui) => p.evaluate(async oui => { if (oui) window.__module = Object.getOwnPropertyDescriptor(window, 'VCroquis');
  Object.defineProperty(window, 'VCroquis', oui ? {value: undefined, configurable: true, writable: true} : window.__module); await window.__VT.render(); }, oui);
/* chaque lecture : les trois champs vides à l'écran, chacun avec son texte gris t[k], celui que le PDF imprime */
const sousPareil = (G, t) => Object.keys(G).every(k => JS(G[k].sous) === JS([t, '']) && G[k].pdfSous === t);
const troisPareil = (G, t) => pareil(G, t.reserves) && obsPareil(G, t.observations) && sousPareil(G, t.soussigne);
/* visite non effectuée, chaque lecture : champ « Réserves » là, vide, sans texte gris ; rien d'imprimé (ni conclusion, ni réserves) */
const sansReserves = G => Object.keys(G).every(k => G[k].concl === 'reserves' && JS(G[k].champ) === JS(['', '']) && !G[k].pdf);
const vuTrois = G => Object.keys(G).map(k => k + ' ' + JS({res: G[k].champ, pdf: G[k].pdf, obs: [G[k].grisObs, G[k].valObs], pdfObs: G[k].pdfObs, sous: G[k].sous, pdfSous: G[k].pdfSous})).join(' ; ');

/* sans dessin ; une réserve (A1), une non-conformité (A3), « Conformes avec réserves » ; autre personne nommée dans la fiche contact */
async function pageH(){
  const A = await C.ouvrir(), p = A.p, SAISI = 'Texte fictif';
  const ATT = {reserves: 'Grille fictive encombrée (Cour)', observations: 'Grille fictive encombrée (Cour) (réserve) ; Fuite fictive sur l\'évier', soussigne: 'Autre Nom Fictif, locataire'};
  try {
    await C.etudeEtDossier(p); await preparer(p);
    await creer(p, 1, {observation: 'Grille fictive encombrée', localisation: 'Cour', reseau: 'EP', nc: false});
    await creer(p, 3, {observation: 'Fuite fictive sur l\'évier', installation: 'evier', nc: true});
    await p.evaluate(() => { window.__VT.S.visites[0].contact = {rencontre: 'autre', rNom: 'Autre Nom Fictif', rQualite: 'Locataire'}; });
    await poser(p, {soussigne: ''}); await versConstat(p); await choisirReserves(p);
    /* 18, 19 (D2, D3) : blancs tapés, puis champ quitté ; croquis activé, désactivé, absent */
    const F = {reserves: [], observations: [], soussigne: []}, G = {};
    for (const [a, c] of [['a', 'c'], ['d', 'dc'], ['x', 'xc']]){
      if (a === 'd') await croquisActif(p, false);
      if (a === 'x'){ await croquisActif(p, true); await croquisAbsent(p, true); }
      for (const k of CHAMPS){ await taper(p, k, BLANCS[k]); const f0 = await lireChamp(p, k); await quitter(p); F[k].push([f0, await lireChamp(p, k)]); }
      G[a] = await lireReserves(p, {rendre: false}); G[c] = await lireReserves(p, {rendre: false, complet: true});
      if (a === 'x') await croquisAbsent(p, false);
    }
    const quitteVide = k => F[k].every(([f, q]) => f.val === BLANCS[k] && f.mem === BLANCS[k] && f.base === BLANCS[k] && !f.visible && f.actif && f.meme
      && q.val === '' && q.gris === ATT[k] && q.visible && !q.actif && q.meme && q.mem === '' && q.base === '');
    R.ok(quitteVide('reserves') && pareil(G, ATT.reserves), '18 « Réserves » rempli de trois espaces : rien ne bouge pendant la frappe ; champ quitté : vidé à l\'écran et au dossier, sans nouveau '
      + 'rendu de la page, le texte gris paraît, celui que le PDF imprime ; croquis activé, désactivé, absent (PDF délesté, complet) (' + JS(F.reserves) + ' ; ' + vu(G) + ')');
    R.ok(quitteVide('observations') && obsPareil(G, ATT.observations), '19 « Observations » rempli d\'espaces et d\'un retour à la ligne : de même (' + JS(F.observations) + ' ; ' + vuObs(G) + ')');
    R.ok(quitteVide('soussigne') && sousPareil(G, ATT.soussigne), '19 « Je, soussigné » rempli d\'espaces, une personne nommée dans la fiche contact : de même (' + JS(F.soussigne) + ' ; '
      + JS(Object.keys(G).map(k => [k, G[k].sous, G[k].pdfSous])) + ')');
    await versConstat(p); const r0 = await lireReserves(p);
    R.ok(troisPareil({a: r0}, ATT), '18, 19 page affichée de nouveau : de même (' + vuTrois({a: r0}) + ')');
    /* 18, 19 (D1, D3) : dossier enregistré avec ces blancs par une version d'avant, l'application rouverte ; ils restent au dossier */
    await poser(p, BLANCS); await p.reload(); await p.waitForSelector('[data-act="c-concl"]'); await C.pause(p, 500);
    const g0 = await garde(p), r1 = await lectures(p), g1 = await garde(p), b1 = JSON.parse(g1).slice(0, 2);
    R.ok(troisPareil(r1, ATT), '18, 19 dossier enregistré avec ces blancs par une version d\'avant : les trois champs montrés vides, chacun avec le texte gris que le PDF imprime ; croquis activé '
      + '(PDF délesté, complet), désactivé, absent (' + vuTrois(r1) + ')');
    R.ok(g1 === g0 && b1.every(c => CHAMPS.every(k => c[k] === BLANCS[k])), '18, 19 témoin : cet affichage n\'écrit rien, les blancs enregistrés restent au dossier');
    /* 20 (T3) : texte tapé après un espace ; il reste tel quel */
    await poser(p, {reserves: '', observations: '', soussigne: ''}); await versConstat(p);
    const S = [], tel = (x, t, actif) => x.val === t && x.mem === t && x.base === t && !x.visible && x.actif === actif && x.meme;
    for (const k of CHAMPS){ await taper(p, k, ' '); const s0 = await lireChamp(p, k); await frapper(p, SAISI); const s1 = await lireChamp(p, k); await quitter(p); S.push([s0, s1, await lireChamp(p, k)]); }
    const t0 = await lireReserves(p), t1 = await lireReserves(p, {complet: true}), imprime = x => x.pdf === SAISI && x.pdfObs === SAISI && x.pdfSous === SAISI
      && x.champ[1] === ' ' + SAISI && x.valObs === ' ' + SAISI && x.sous[1] === ' ' + SAISI;
    R.ok(S.every(([x, y, z]) => tel(x, ' ', true) && tel(y, ' ' + SAISI, true) && tel(z, ' ' + SAISI, false)) && imprime(t0) && imprime(t1), '20 témoin : espace, puis texte tapés dans chacun '
      + 'des trois champs : gardés tels quels pendant la frappe, champ quitté et page affichée de nouveau ; imprimés sans l\'espace (PDF délesté, complet) (' + JS(S) + ' ; ' + vuTrois({t0, t1}) + ')');
    /* 20 (T3) : blancs tapés, puis un bouton touché aussitôt, qui fait quitter le champ : il agit (toucher bref ; clic lent de la souris, qu'un
       rendu de la page entre l'appui et le relâché ferait perdre) */
    await poser(p, {reserves: '', observations: '', soussigne: ''}); await versConstat(p);
    const B = [];
    for (const [k, r, lent] of [['reserves', 'departemental'], ['reserves', 'territorial', true], ['observations', 'departemental', true], ['soussigne', 'territorial', true]]){
      await taper(p, k, BLANCS[k]); const b = p.locator('[data-act="c-set"][data-k="reseau"][data-v="' + r + '"]');
      if (!lent) await b.tap();
      else { await b.scrollIntoViewIfNeeded(); const q = await b.boundingBox(); await p.mouse.move(q.x + q.width / 2, q.y + q.height / 2); await p.mouse.down(); await C.pause(p, 250); await p.mouse.up(); }
      /* le bouton agit : la page est rendue de nouveau, lui pressé (attendu 3 s au plus) */
      await p.waitForFunction(r => { const x = document.querySelector('[data-act="c-set"][data-k="reseau"][data-v="' + r + '"]'); return !!x && x.getAttribute('aria-pressed') === 'true'; }, r, {timeout: 3000}).catch(() => {});
      const x = await lireChamp(p, k); B.push([k, r, await p.evaluate(() => window.__VT.S.visites[0].constat.reseau), await b.getAttribute('aria-pressed'), x.val, x.visible, x.mem]);
    }
    R.ok(B.every(x => x[2] === x[1] && x[3] === 'true'), '20 blancs tapés, puis un bouton touché aussitôt (toucher bref, clic lent) : le bouton agit (' + JS(B) + ')');
    R.ok(B.every(x => x[4] === '' && x[5] && x[6] === ''), '20 et le champ, quitté par ce toucher, est vidé, texte gris visible');
    /* 20 (D2) : « Je, soussigné » rempli d'office à la signature du propriétaire (soussigneAuto), remplacé par des blancs : comme vidé à la main */
    const V = [];
    for (const t of ['  ', null]){
      await poser(p, {soussigne: ATT.soussigne, soussigneAuto: true, sigProp: SIG}); await versConstat(p);
      const f = p.locator('[data-cf="soussigne"]'); await f.tap(); await p.keyboard.press('ControlOrMeta+a'); if (t) await frapper(p, t); else await p.keyboard.press('Delete');
      await quitter(p); V.push(await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; await T.flushSaves(); const b = await T.DB.get('visites', v.id);
        return JSON.stringify([v.constat, b.constat].map(c => [c.soussigne, 'soussigneAuto' in c, !!c.sigProp])); }));
    }
    R.ok(V[0] === V[1] && V[0] === JS([['', false, true], ['', false, true]]), '20 « Je, soussigné » rempli d\'office à la signature du propriétaire, puis remplacé par des blancs : comme '
      + 'vidé à la main (nom, marque soussigneAuto, signature ; en mémoire et dans la base) (' + V.join(' ; ') + ')');
    /* 20 (T3) : constat signé avec ces blancs (dossier d'une version d'avant ; ceux de « Réserves » tapés, le champ encore actif à la signature),
       puis une réserve ajoutée au dossier : rien d'écrit dans le constat signé, ni par le champ que ce rendu retire, ni par l'affichage */
    await poser(p, Object.assign({}, BLANCS, {reserves: '', sigProp: '', reseau: ''})); await versConstat(p); await taper(p, 'reserves', BLANCS.reserves);
    const s0 = await signer(p); await C.pause(p, 300);
    await creer(p, 4, {observation: 'Tampon fictif cassé', localisation: 'Cour', reseau: 'EP', nc: false}); await versConstat(p);
    const g2 = await garde(p), r2 = await lectures(p), g3 = await garde(p), b3 = JSON.parse(g3).slice(0, 2);
    const signe = Object.keys(r2).every(k => JS(r2[k].sous) === JS(['nom du propriétaire ou de son représentant', ATT.soussigne]) && r2[k].pdfSous === ATT.soussigne);
    R.ok(s0.signe && s0.obs === ATT.observations && pareil(r2, ATT.reserves) && obsPareil(r2, ATT.observations) && signe, '20 constat signé avec des blancs dans les trois champs, puis une '
      + 'réserve ajoutée au dossier : « Réserves » et « Observations » montrés vides, avec le texte signé en gris, celui que le PDF imprime ; « Je, soussigné » : le nom signé (' + vuTrois(r2) + ')');
    R.ok(g3 === g2 && b3.every(c => c.signeLe && CHAMPS.every(k => c[k] === BLANCS[k])), '20 témoin : rien d\'écrit dans le constat signé, ni par le champ « Réserves » encore actif à la '
      + 'signature, ni par l\'affichage : les blancs y restent');
    /* 21 (T4, D4) : visite refusée, absente, hors zone ; « Conformes avec réserves », une réserve au dossier, champ vide */
    await retirer(p, 'anom-fictive-4'); await reprendreSigne(p); await poser(p, {reserves: '', observations: '', soussigne: ''}); await versConstat(p);
    const v0 = await lireReserves(p);
    await motif(p, 'refus'); const v1 = await lectures(p); await motif(p, 'absent'); const ab = await lireReserves(p); await motif(p, 'hors_zone'); const hz = await lireReserves(p);
    R.ok(pareil({a: v0}, ATT.reserves) && sansReserves(v1), '21 visite refusée, une réserve au dossier : pas de texte gris dans « Réserves », rien d\'imprimé ; croquis activé (PDF délesté, '
      + 'complet), désactivé, absent (' + vu(v1) + ')');
    R.ok(sansReserves({ab, hz}), '21 propriétaire absent, hors zone : de même (' + vu({ab, hz}) + ')');
    await p.fill('[data-cf="reserves"]', SAISI); await C.pause(p, 300); const m0 = await lireReserves(p);
    await p.fill('[data-cf="reserves"]', ''); await C.pause(p, 300);
    R.ok(m0.champ && m0.champ[1] === SAISI && !m0.pdf, '21 témoin : hors zone, « Réserves » se remplit toujours à la main ; le PDF ne l\'imprime toujours pas (' + vu({m0}) + ')');
    /* signée (délesté), puis le dossier passé en « Visitée » ; « Modifier » ; refusée de nouveau, signée (formulaire complet) ; « Modifier », motif retiré */
    const s1 = await signer(p, true), w1 = await lireReserves(p);
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; v.statut = 'visitee'; delete v.statutAvantMotif; await T.DB.put('visites', v); await T.flushSaves(); });
    await versConstat(p); const w2 = await lireReserves(p); await reprendreSigne(p); const v2 = await lireReserves(p);
    await motif(p, 'refus'); await C.formeConstat(p, 'complet'); const s2 = await signer(p, true); await C.formeConstat(p, ''); const w3 = await lireReserves(p);
    await reprendreSigne(p); const v3 = await lireReserves(p); await motif(p, 'refus'); const v4 = await lireReserves(p);
    R.ok(s1.signe && s1.statut === 'hors_zone' && s1.mep === 3 && s2.signe && s2.statut === 'refus' && s2.mep === 2 && sansReserves({w1, w2, w3}) && w1.pdf === null && w3.pdf === '',
      '21 une fois signée (délesté, puis le dossier passé en « Visitée » ; formulaire complet) : de même (' + JS([s1, s2]) + ' ; ' + vu({w1, w2, w3}) + ')');
    R.ok(pareil({a: v2}, ATT.reserves) && sansReserves({v3}) && pareil({a: v4}, ATT.reserves), '21 « Modifier », visite faite, non signée : le texte gris montre de nouveau la réserve, imprimée ; '
      + 'encore refusée : toujours aucun ; motif retiré : il reparaît (' + vu({v2, v3, v4}) + ')');
    /* 20 (D2) : page quittée sans quitter le champ (retours rapides) : le champ retiré par le nouvel affichage n'écrit rien dans l'autre dossier */
    const ids = await p.evaluate(async () => { const T = window.__VT, v1 = T.S.visites[0], t = '2026-11-18T09:00:00.000Z', ids = [];
      for (const n of [2, 3]){ const v = JSON.parse(JSON.stringify(v1)); Object.assign(v, {id: 'v-fictive-' + n, numero: String(n), adresse: '14 rue Fictive', ordre: (v1.ordre || 0) + n, createdAt: t, updatedAt: t});
        if (n === 2) v.constat.reserves = 'Autre réserve fictive'; else delete v.constat; await T.DB.put('visites', v); T.S.visites.push(v); ids.push('#/e/' + v.etudeId + '/v/' + v.id); }
      return ids; });
    const N = [];
    for (const [i, h, attendu] of [[1, ids[0] + '/constat', '[data-cf="reserves"]'], [2, ids[1], '[data-act="vc-ouvrir"]']]){
      await poser(p, {reserves: ''}); await versConstat(p); const g = await garde(p, i); await taper(p, 'reserves', BLANCS.reserves);
      const actif = (await lireChamp(p, 'reserves')).actif; await p.evaluate(h => { location.hash = h; }, h);
      await p.waitForFunction(([h, q]) => window.__VT.S.shownHash === h && !!document.querySelector(q), [h, attendu]); await C.pause(p, 400);
      N.push([actif, await garde(p, i) === g, JSON.parse(g)[0] === null]);
    }
    R.ok(JS(N) === JS([[true, true, false], [true, true, true]]), '20 témoin : blancs tapés, champ encore actif, puis page d\'un autre dossier (« Réserves » rempli ; sans constat) : cet autre '
      + 'dossier ne change pas, aucun constat n\'y est créé (' + JS(N) + ')');
  } finally { R.ok(!A.erreurs.length, 'H : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- I : fiche d'un appareil dont les eaux traversent une fosse septique (m251 ; 22, 23) ---------- */

async function pageI(){
  const A = await C.ouvrir(), p = A.p, REJ = 'Rejet : réseau EU départemental', DOU = ' · fosse septique à arbitrer : une extrémité laissée libre ou un ouvrage sans suite peut être une arrivée',
    ANO = 'A1, Fosse septique, Retenue, Non-conformité, Voir F', ANO2 = v => ANO.replace('A1', '–').replace('Retenue', v);
  /* tête de la fiche du WC : couleur, puis texte */
  const fiche = async () => { await p.evaluate(() => window.__vcEd.selectionner('w')); await C.pause(p, 300);
    return p.evaluate(() => { const e = document.querySelector('.vc .vc-ftete .vc-etat'); return e ? e.className.replace('vc-etat', '').trim() + ' ' + e.textContent : 'aucune fiche'; }); };
  /* section « Anomalies » de la fiche de l'objet id : numéro, puces pressées et objet du bouton « Voir » de chaque anomalie, ou son texte sans anomalie */
  const section = async id => { await p.evaluate(id => window.__vcEd.selectionner(id), id); await C.pause(p, 300);
    return p.evaluate(() => { const s = [...document.querySelectorAll('.vc .vc-champ')].find(x => (x.querySelector('.vc-lab') || {}).textContent === 'Anomalies'); if (!s) return 'pas de section';
      const l = [...s.querySelectorAll('.vc-anom')].map(a => { const v = a.querySelector('[data-a="voir"]');
        return [a.querySelector('.vc-anum').textContent, a.querySelector('[data-k="obs"]').value.split(' :')[0], ...[...a.querySelectorAll('.vc-chip[aria-pressed="true"]')].map(b => b.textContent), ...(v ? ['Voir ' + v.dataset.id] : [])].join(', '); });
      return l.join(' | ') || s.querySelector('.vc-muet').textContent; }); };
  /* décision touchée dans Contrôles, ou sur la fiche déjà ouverte (ici) (retrait confirmé s'il est demandé), puis fiche */
  const decider = async (v, ici) => { const q = '.vc-chip[data-a="dec"][data-cle="fosse:F"][data-v="' + v + '"]';
    if (!ici || !(await p.$(q))){ await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 400); }
    await p.click(q); await C.pause(p, 400);
    if (await p.$('.vc-modal [data-r="1"]')) { await p.click('.vc-modal [data-r="1"]'); await C.pause(p, 500); }
    return fiche(); };
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    /* 22 : WC > regard > fosse > regard > tuyau « Tronçon EU » au bout libre ; dans le premier regard, une arrivée laissée libre */
    const d = [C.P('w', 'wc', 0, 12), C.P('R1', 'regard', 0, 8), C.P('F', 'fosse', 0, 6), C.P('R3', 'regard', 0, 2)], D = C.index(d), eu = {res: 'EU'};
    d.push(C.L('l1', 'tr', ['w', 'R1'], D, eu), C.L('l2', 'tr', ['R1', 'F'], D, eu), C.L('l3', 'tr', ['F', 'R3'], D, eu), C.L('l4', 'tr', ['R3', [0, -2]], D, eu), C.L('l5', 'tr', [[-6, 8], 'R1'], D, eu));
    await C.injecter(p, {el: d});
    const f1 = await fiche(), f2 = await decider('retenue'), f3 = await section('w');
    R.ok(f1 === 'att ' + REJ + ' (d\'après le tronçon)' + DOU && f2 === 'ko ' + REJ + ' (d\'après le tronçon) · anomalie n° 1',
      '22 fosse douteuse : fiche du WC à arbitrer, puis « Retenue » dans Contrôles : en rouge, avec le numéro (' + JS([f1, f2]) + ')');
    R.ok(f3 === ANO, '22 fosse douteuse retenue : la section « Anomalies » de la fiche du WC la montre (' + JS(f3) + ')');
    /* 23 : WC > fosse > boîte > collecteur EU */
    const e = [C.P('w', 'wc', 0, 12), C.P('F', 'fosse', 0, 6), C.P('B', 'boite', 0, 0), C.J('J', 0, -4)], I = C.index(e);
    e.push(C.L('t1', 'tr', ['w', 'F'], I), C.L('t2', 'tr', ['F', 'B'], I), C.L('t3', 'tr', ['B', 'J'], I), C.L('C', 'col', [[-10, -4], 'J', [10, -4]], I));
    await C.injecter(p, {el: e});
    const g1 = await fiche(), s1 = await section('w'), g2 = await decider('arbitrer'), s2 = await section('w'), g3 = await decider('ecartee', true), s3 = await section('w'), g4 = await decider('retenue');
    R.ok(g1 === 'ko ' + REJ + ' · anomalie n° 1' && g4 === g1, '23 fosse traversée : fiche du WC en rouge, « · anomalie n° 1 » ; de même après « Retenue » dans Contrôles (' + JS([g1, g4]) + ')');
    R.ok(g2 === 'att ' + REJ + ' · anomalie à arbitrer', '23 « À arbitrer » dans Contrôles : fiche en attente (' + JS(g2) + ')');
    R.ok(g3 === 'ok ' + REJ, '23 témoin, « Écartée » : fiche en vert (' + JS(g3) + ')');
    const S1 = [s1, s2, s3], s4 = [await section('F'), await section('B')];
    R.ok(JS(S1) === JS([ANO, ANO2('À arbitrer'), ANO2('Écartée')]), '23 la section « Anomalies » de la fiche du WC s\'accorde avec sa tête : l\'anomalie de la fosse, « Voir » la fosse ; « À arbitrer », puis « Écartée » touchée sur cette fiche (' + JS(S1) + ')');
    R.ok(JS(s4) === JS([ANO.replace(', Voir F', ''), 'Aucune anomalie sur cet objet.']), '23 témoins : la même sur la fiche de la fosse, sans « Voir » ; aucune sur celle de la boîte (' + JS(s4) + ')');
    await enregistrerCroquis(p); await C.pause(p, 500); await C.fermerCroquis(p);
    /* constat repris du croquis : ligne du WC (nombre, raccordement, conformité), conclusion proposée ; plan PDF, page 2 : rejet constaté */
    const c = await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; T.constatDepuisCroquis(v, await T.vcResume(v), false);
      const E = T.constatEval(v, T.S.anoms.filter(a => a.visiteId === v.id)), l = E.rows.find(x => x.r.id === 'wc'); return [l.r.nb, l.r.raccord, l.conf, E.auto].join(' '); });
    const t = (await textesPlan(p)).filter(s => /^réseau EU départemental/.test(s)).join(' | ');
    R.ok(c === '1 FOSSE non non_conformes' && t === 'réseau EU départemental · anomalie n° 1', '23 le constat (WC, fosse septique, non conforme) et la page 2 du plan PDF, avec le numéro (' + JS([c, t]) + ')');
  } finally { R.ok(!A.erreurs.length, 'I : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- J : ancienne fosse contournée derrière une boîte au réseau indiqué, boîte sur le by-pass (m260 ; 24 à 27), by-pass jusqu'à un regard
   public ou qui s'arrête sans dire où il va (m264 ; 28 et 29) ---------- */

async function pageJ(){
  const A = await C.ouvrir(), p = A.p, EU = 'réseau EU départemental';
  /* croquis en abrégé (« a-b » : tuyau sans sens, « a>b » : orienté, « _ » : bout libre « Tronçon EU », « ~ » : sans réseau ; J1 et J2 : raccords au collecteur EU),
     posé dans l'éditeur ouvert */
  const POS = {w: ['wc', -3, 12], s: ['sdb', 0, 12], k: ['cuisine', 10, 8], B1: ['boite', 0, 8], R: ['regard', 0, 8], F: ['fosse', 0, 3], B2: ['boite', 6, 3], B3: ['boite', 3, -3], V: ['regard_pub', -5, 2], J1: ['', 0, -4], J2: ['', 6, -4]};
  const poser = txt => { const T = txt.split(' ').map(x => x.split(/[->]/)), e = [];
    [...new Set([].concat(...T))].filter(id => id !== '_' && id !== '~').forEach(id => { const q = POS[id]; e.push(q[0] ? C.P(id, q[0], q[1], q[2], q[0] === 'boite' ? {res: 'EU'} : {}) : C.J(id, q[1], q[2])); });
    const I = C.index(e), vers = (a, b) => b === '_' || b === '~' ? [POS[a][1] + 4, POS[a][2] - 4] : b;
    txt.split(' ').forEach((x, i) => { const [a, b] = T[i]; e.push(C.L('t' + i, 'tr', [a, vers(a, b)], I, {res: b === '_' ? 'EU' : '', sens: x.indexOf('>') > 0 ? 1 : 0})); });
    if (I.J1) e.push(C.L('C', 'col', [[-10, -4], 'J1', 'J2', [14, -4]], I)); return C.injecter(p, {el: e}); };
  /* tête des fiches du WC et de la salle de bain (ou de la cuisine), anomalies du croquis ; constat repris par « Reprendre du croquis » : lignes, conclusion
     proposée ; plan PDF, page 2 : rejets constatés, conclusion */
  const fiche = async id => { await p.evaluate(id => window.__vcEd.selectionner(id), id); await C.pause(p, 300);
    return p.evaluate(() => { const e = document.querySelector('.vc .vc-ftete .vc-etat'); return e ? e.className.replace('vc-etat', '').trim() + ' ' + e.textContent : 'aucune fiche'; }); };
  const lire = async (txt, autre) => { await poser(txt); const f = [await fiche('w'), await fiche(autre || 's')], l = await enregistrerCroquis(p); await C.pause(p, 500); await C.fermerCroquis(p);
    await versConstat(p); await pretCroquis(p); await p.click('[data-act="c-croq-fill"]'); await C.pause(p, 1200);
    const c = await evalC(p), t = await textesPlan(p); await rouvrirCroquis(p);
    return JS([f, l, c.lg, c.auto, t.filter(x => x.indexOf(EU) === 0).join(' | '), conclPlan(t)]); };
  const att = (lg, n) => JS([['ok Rejet : ' + EU, 'ok Rejet : ' + EU], '', lg, 'conformes', Array(n).fill(EU).join(' | '), 'Conclusion proposée : Conformes']);
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    const a = await lire('w-B1 s-B1 B1-F F-J1 B1-B2 B2-J2 k-B2'), b = await lire('w-R s-R R-F F-J1 R-B2 B2-J2'), d = await lire('w-B1 s-B1 B1-F F-B2 B1-B2');
    const g = await lire('w>B1 k>B2 B1>F B2>F F-B3 B1>B3 B2>_ B3>_', 'k');
    const v = await lire('w-B1 s-B1 B1-F F-B2 B1-V'), m = await lire('w-B1 s-B1 B1-F F-B2 B1-~');
    R.ok(a === att({wc: 'oui', sdb: 'oui', cuisine: 'oui'}, 3), '24 boîte « EU », ancienne fosse jusqu\'au collecteur, by-pass par une seconde boîte où arrive la cuisine : conforme sur les fiches, au constat repris et au plan (' + a + ')');
    R.ok(b === att({wc: 'oui', sdb: 'oui'}, 2), '25 by-pass parti d\'un regard, la boîte dessus : pas de question « Pas de boîte de branchement », conforme (' + b + ')');
    R.ok(d === att({wc: 'oui', sdb: 'oui'}, 2), '26 deux boîtes « EU », l\'ancienne fosse contournée entre elles, collecteur non dessiné : conforme (' + d + ')');
    R.ok(g === att({wc: 'oui', cuisine: 'oui'}, 2), '27 chacun sa boîte « EU », une ancienne fosse pour les deux, la rue en bouts libres « Tronçon EU », rien après la boîte au bout de la fosse : conforme (' + g + ')');
    R.ok(v === att({wc: 'oui', sdb: 'oui'}, 2), '28 deux boîtes « EU », le by-pass de l\'ancienne fosse jusqu\'à un regard public : conforme (' + v + ')');
    const FD = 'fosse septique à arbitrer', LIB = 'une extrémité laissée libre ou un ouvrage sans suite peut être une arrivée', attente = 'att Rejet : ' + EU + ' · ' + FD + ' : ' + LIB;
    R.ok(m === JS([[attente, attente], 'fosse:F arbitrer', {wc: '', sdb: ''}, '', EU + ' | ' + EU, 'Conclusion proposée : À compléter : ' + FD + ' (' + LIB + ')']), '29 deux boîtes « EU », un by-pass qui s\'arrête sans réseau ni sens : à arbitrer partout (' + m + ')');
  } finally { R.ok(!A.erreurs.length, 'J : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

/* ---------- K : boîte « EU » suivie d'un regard public au réseau « EP », sans collecteur (m265 ; 30 à 32) ---------- */

async function pageK(){
  const A = await C.ouvrir(), p = A.p, EU = 'réseau EU départemental', EP = 'réseau EP départemental';
  const OBS = ['WC : rejet au réseau EP', 'Boîte de branchement EU : rejet au réseau EP'];
  /* WC > boîte « EU » > regard public V, au réseau res */
  const dessin = res => { const e = [C.P('w', 'wc', 0, 12), C.P('B1', 'boite', 0, 6, {res: 'EU'}), C.P('V', 'regard_pub', 0, 0, {res})], I = C.index(e);
    e.push(C.L('t1', 'tr', ['w', 'B1'], I), C.L('t2', 'tr', ['B1', 'V'], I)); return C.injecter(p, {el: e}); };
  const fiche = async id => { await p.evaluate(id => window.__vcEd.selectionner(id), id); await C.pause(p, 300);
    return p.evaluate(() => { const e = document.querySelector('.vc .vc-ftete .vc-etat'); return e ? e.className.replace('vc-etat', '').trim() + ' ' + e.textContent : 'aucune fiche'; }); };
  /* éditeur ouvert : compteur de la barre, conclusion et anomalies de Contrôles, tête des fiches du WC et de la boîte */
  const editeur = async () => { await p.evaluate(() => window.__vcEd.ouvrirPanneau('controles')); await C.pause(p, 400);
    const c = await p.evaluate(() => { const b = document.querySelector('.vc .vc-badge'); return [b.hidden ? '' : b.textContent, document.querySelector('.vc .vc-concl').textContent,
      [...document.querySelectorAll('.vc .vc-anom')].map(a => a.querySelector('[data-k="obs"]').value + [...a.querySelectorAll('.vc-chip[aria-pressed="true"]')].map(x => ', ' + x.textContent).join(''))]; });
    return c.concat(await fiche('w'), await fiche('B1')); };
  /* « EP » touchée dans la fiche du regard public (touchée de nouveau : aucun réseau) */
  const toucherEP = async () => { await p.evaluate(() => window.__vcEd.selectionner('V')); await C.pause(p, 300); await p.click('.vc [data-a="prop"][data-k="res"][data-v="EP"]'); await C.pause(p, 400); };
  /* dossier : anomalies ; constat : ligne du WC (nombre, raccordement, conformité), conclusion proposée, rappels du croquis */
  const dossier = () => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0]; return T.S.anoms.filter(a => a.visiteId === v.id).map(a => a.observation).sort(); });
  const constat = async () => { const c = await evalC(p), l = await p.evaluate(() => { const r = window.__VT.S.visites[0].constat.rows.find(x => x.id === 'wc'); return [r.nb, r.raccord].join(' '); });
    return [l + ' ' + c.lg.wc, c.auto, c.issues.filter(t => /croquis/i.test(t))]; };
  /* « EP » écrit dans la base sur le regard public du croquis enregistré, puis page rechargée : le dossier tel qu'une version d'avant l'a laissé */
  const ancien = async () => { await p.evaluate(async () => { const T = window.__VT, d = await T.DB.get('plans', T.S.visites[0].id); d.el.find(e => e.id === 'V').p.res = 'EP'; await T.DB.put('plans', d); });
    await versDossier(p); await p.reload(); await p.waitForSelector('[data-act="vc-ouvrir"]'); await C.pause(p, 500); };
  const fermer = async () => { await enregistrerCroquis(p); await C.pause(p, 500); await C.fermerCroquis(p); };
  const lireConstat = async () => { await versConstat(p); await pretCroquis(p); return constat(); };
  const texteConstat = () => p.evaluate(() => JSON.stringify(window.__VT.S.visites[0].constat));
  const SAIN = JS(['', 'Conclusion proposée : Conformes', [], 'ok Rejet : ' + EU, 'ok Réseau EU']), NC = ', Retenue, Non-conformité',
    FAUX = JS(['2', 'Conclusion proposée : Non conformes', OBS.map(o => o + NC), 'ko Rejet : ' + EP + ' · anomalie n° 1', 'ok Réseau EU']), DEUX = JS(OBS.slice().sort());
  const OUI = JS(['1 EU_D oui', 'conformes', []]), NON = JS(['1 EP_D non', 'non_conformes', []]), rejets = t => JS([t.filter(x => x.indexOf('réseau E') === 0).join(' | '), conclPlan(t)]);
  try {
    await C.etudeEtDossier(p); await C.ouvrirCroquis(p, {fond: false});
    /* 30 : V sans réseau, puis « EP » touchée, touchée de nouveau, touchée encore ; croquis fermé, « Reprendre du croquis », plan PDF */
    await dessin(''); const a = JS(await editeur()); await toucherEP(); const b = JS(await editeur()); await toucherEP(); const c = JS(await editeur()); await toucherEP(); await fermer();
    await versConstat(p); await pretCroquis(p); await p.click('[data-act="c-croq-fill"]'); await C.pause(p, 1200);
    const k = JS(await constat()), t = rejets(await textesPlan(p)), d = JS(await dossier());
    R.ok(b === FAUX, '30 regard public réglé sur « EP » dans sa fiche : deux non-conformités à la barre et dans Contrôles, « Non conformes », fiche du WC en rouge au réseau EP (' + b + ')');
    R.ok(a === SAIN && c === SAIN, '30 témoin : regard public sans réseau, ou « EP » touchée de nouveau : conforme (' + a + ' ; ' + c + ')');
    R.ok(k === NON && d === DEUX && t === JS([EP + ' · anomalie n° 1', 'Conclusion proposée : Non conformes']), '30 constat repris par le bouton : WC au réseau EP, non conforme ; les deux anomalies au dossier ; '
      + 'page 2 et conclusion du plan d\'accord (' + [k, d, t].join(' ; ') + ')');
    /* 31 : croquis remis sans réseau, dossier et constat conformes, puis « EP » écrit dans la base : ce qu'une version d'avant a laissé */
    await rouvrirCroquis(p); await toucherEP(); await fermer(); const k0 = JS(await lireConstat()), d0 = JS(await dossier());
    await ancien(); const d1 = JS(await dossier()), k1 = JS(await lireConstat()), d2 = JS(await dossier());
    await rouvrirCroquis(p); const e1 = JS(await editeur()); await fermer(); const d3 = JS(await dossier()), k2 = JS(await lireConstat());
    R.ok(k0 === OUI && d0 === '[]', '31 témoin : regard public remis sans réseau, croquis fermé : constat conforme, aucune anomalie au dossier (' + [k0, d0].join(' ; ') + ')');
    R.ok(d1 === '[]' && d2 === '[]' && k1 === JS(['1 EP_D non', 'non_conformes', ['Le croquis de terrain retient 2 anomalies absentes de la liste du dossier : ouvrez puis refermez le croquis pour les y reprendre.']]),
      '31 croquis d\'avant, pas encore rouvert : rien d\'ajouté au dossier, le constat suit le croquis et invite à l\'ouvrir (' + [d1, k1, d2].join(' ; ') + ')');
    R.ok(e1 === FAUX && d3 === DEUX && k2 === NON, '31 le même, rouvert puis fermé : les deux anomalies au dossier, constat non conforme, plus de rappel (' + [e1, d3, k2].join(' ; ') + ')');
    /* 32 : de même, constat signé quand le croquis était conforme */
    await rouvrirCroquis(p); await toucherEP(); await fermer(); await lireConstat();
    await p.evaluate(async () => { const T = window.__VT, v = T.S.visites[0]; Object.assign(v, {statut: 'visitee', dateVisite: '2026-11-18', nom: 'Nom Fictif'}); v.constat.soussigne = 'Nom Fictif'; await T.DB.put('visites', v); await T.flushSaves(); });
    const s = await signer(p); await versConstat(p); const c0 = await texteConstat(), p0 = await C.relevePdf(p);
    await ancien(); await versConstat(p); await C.pause(p, 1200); const c1 = await texteConstat(), p1 = await C.relevePdf(p);
    await rouvrirCroquis(p); const e2 = JS(await editeur()); await fermer(); const d4 = JS(await dossier()); await versConstat(p); await C.pause(p, 1200); const c2 = await texteConstat(), p2 = await C.relevePdf(p);
    const ec = [C.premierEcart(p1, p0), C.premierEcart(p2, p0)];
    R.ok(s.signe && c1 === c0 && c2 === c0 && !ec[0] && !ec[1], '32 constat signé avant : ni lui ni son PDF ne changent, croquis rouvert compris (' + JS([s.signe, c1 === c0, c2 === c0, p0.length + ' appels', ec]) + ')');
    R.ok(e2 === FAUX && d4 === DEUX, '32 le croquis rouvert, lui, dit les deux anomalies, reprises au dossier (' + [e2, d4].join(' ; ') + ')');
  } finally { R.ok(!A.erreurs.length, 'K : aucune erreur dans la console' + (A.erreurs.length ? ' : ' + A.erreurs.slice(0, 2).join(' | ') : '')); await A.fermer(); }
}

(async () => {
  if (!RELEVER) for (const f of [pageA, pageB, pageC, pageE, pageF, pageG, pageH, pageI, pageJ, pageK]){ try { await f(); } catch (e){ R.ok(false, f.name + ' : exception : ' + (e && e.message || e)); } }
  try { await temoin(); } catch (e){ R.ok(false, 'témoin : exception : ' + (e && e.message || e)); }
  R.fin();
})();
