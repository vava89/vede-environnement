// Fiche et dossier (sans navigateur) : une anomalie retirée du dossier puis revenue avec un autre texte (m80a, v1.6.2). Croquis fictifs.
// usage : node tests/vm/copie.js [-v] [--app=<dossier>]
// Le dossier est simulé : les opérations de reconcilier (créer, mettre à jour, retirer) sont appliquées à une liste d'enregistrements.
// t : tampon béton d'un regard non relié (EU, NC), « fonte », puis regard relié au collecteur EP et « béton » : « Regard EP : tampon béton »,
//     EP, nature laissée à la règle (null : rien d'écrit, réserve en EP ; m127 : la nature de la copie, celle du dessin d'alors, n'est pas
//     un jugement) (avant : l'ancien texte, EU, NC, gardés jusqu'à la retouche suivante) ;
// d : descente avant non visitable, « visitable », puis arrière et non visitable : texte et ligne du constat de l'arrière ;
// w : WC « Tronçon EU » vers un regard et une sortie « Tronçon EP » laissée libre (présumé), sortie effacée puis tracée jusqu'au collecteur
//     EP : « WC : rejet au réseau EP » sans « (présumé) » ;
// e : témoin : observation retouchée dans le dossier, anomalie écartée, regard relié au collecteur EP, retenue de nouveau : la retouche
//     revient, le réseau suit le dessin, la nature est laissée à la règle (null, m127 : sur le texte retouché, « … fissuré » : non conforme
//     dans l'application) ; f : témoin sans copie (création ordinaire) ;
// g (m257, A) : anomalie gardée d'un croquis supprimé, reprise (sans « auto »), nature non écrite, barème « cunette en réserve » : écartée puis
//     retenue, elle revient comme elle était (NC, sans « auto ») ; ni les synchronisations suivantes, ni le regard passé en unitaire ne la
//     changent (le lien seul prend le texte de la règle) ; texte retouché au croquis entre-temps : la règle de l'application sur ce texte ;
//     ligne du constat : celle du dessin, ou celle choisie à la main, suit ou reste ensuite comme si rien n'avait été écarté ; jugement de
//     la destination choisi depuis (oublierJugement note le rang de la copie : surCopie.nat) : elle le suit, avec « auto » ;
// h, témoins : copie d'une version antérieure (sans « nat ») : lue comme avant (réserve du barème, « auto » du dessin) ; copie d'une
//     anomalie ordinaire (« auto ») : elle suit le barème d'aujourd'hui, comme en place (Q18 a du 12 déc. 2026) ;
// i (m257, E4) : croquis supprimé puis refait avec deux regards sans cunette : l'anomalie gardée n'est prise pour aucun des deux, même quand
//     l'anomalie neuve de l'un a été retouchée au dossier, « Écartée », mise « À arbitrer » ou supprimée (avant : elle passait alors sur
//     l'autre, dont l'anomalie disparaissait), ni pour un troisième dessiné ensuite ; témoins : un seul regard dès le départ, ou à la fin ;
//     l'autre tient une gardée placée à la main, ou n'a jamais eu d'anomalie au dossier (règle « à arbitrer ») ;
// j (m257, E1) : texte d'une anomalie qui est de l'opérateur (texteSaisi), dont « Supprimer ce croquis » annonce la perte ;
// k (m257, E2) : gardée en doute (croquis.doute : une jumelle retirée du même geste était sur une autre ligne du constat), descentes avant et
//     arrière vers le réseau EU : seule la prend une descente qui est sur sa ligne, quel que soit l'ordre ; la marque part à la reprise,
//     vcDelier et lienValide (lues dans index.html) la gardent sur une déliée seulement ; témoin sans doute : la première dessinée. m263 (D5) :
//     le lien écrit par vcDelier, passé par la v1.7.9 (qui n'en garde que codes, règle, texte et texte d'avant), n'est plus pris par personne :
//     ses textes sont dans texteDoute et texteAvDoute, qu'elle ne lit pas (avant : la première descente dessinée, l'arrière, le prenait).
'use strict';
const fs = require('fs'), path = require('path'), {charger, rapport} = require('./charger.js');
const {V, dir} = charger(), R = rapport('copie');
function base(){ return {format: 'vede-croquis', v: 1, id: 'd', nom: 'Croquis fictif', numero: 'F-1', adresse: '12 rue Fictive', commune: 'Ville-Exemple', date: '2026-11-02', technicien: 'Nom Fictif', fondId: null, reseauId: null, origine: {x: 0, y: 0}, u: 1, rot: 0, echelle: 0, vue: null, gest: {EU: 'D', EP: 'D', UN: 'D'}, el: [], decisions: {}, ordre: [], anomManu: [], cree: '', modifie: '', rev: 0}; }
const pt = (id, t, x, y, p) => ({id, k: 'pt', t, x, y, p: Object.assign({st: 'existant', obs: '', meth: ['eau'], visitable: 'oui', cote: 'avant', tampon: 'fonte'}, p || {}), lab: {off: true}});
function ln(d, id, t, res, v, sens){ const pos = {}; d.el.forEach(e => { if (e.k === 'pt') pos[e.id] = e; }); return {id, k: 'ln', t, v: v.map(q => typeof q === 'string' ? {x: pos[q].x, y: pos[q].y, a: q} : {x: q[0], y: q[1], a: null}), p: t === 'col' ? {res: res || 'EU', gest: 'D', st: 'existant'} : {res: res || '', st: 'existant', sens: sens || 0, obs: ''}, lab: {off: true}}; }
let k = 0;
function synchro(d, ext){
  const ops = V.reconcilier(d, null, ext);
  ops.retirer.forEach(id => { const i = ext.findIndex(r => r.id === id); if (i >= 0) ext.splice(i, 1); });
  ops.maj.forEach(m => { const r = ext.find(x => x.id === m.id); if (r) Object.assign(r, m.champs); });
  ops.creer.forEach(c => { ext.push(Object.assign({id: c.id || ('r' + (++k)), createdAt: c.createdAt || '2026-11-02'}, c)); });
  return ops;
}
const rec = (ext, cle) => ext.find(r => r.croquis && r.croquis.cle === cle);
const vu = r => r ? JSON.stringify({obs: r.observation, reseau: r.reseau, nc: r.nc, inst: r.installation || ''}) : 'absent';
function verifier(nom, r, attendu, apres){
  const s = vu(r), bon = s === JSON.stringify(attendu);
  R.ok(bon, nom + ' : ' + s + (bon ? '' : '  (attendu ' + JSON.stringify(attendu) + ')') + (apres ? ' | ' + apres : ''));
}
/* t : tampon béton */
(function(){
  const d = base(), ext = []; d.el.push(pt('r1', 'regard', 0, 4, {tampon: 'beton'})); synchro(d, ext);
  d.el[0].p.tampon = 'fonte'; synchro(d, ext);
  d.el.push(pt('j', 'jonction', 0, 0, {})); d.el.push(ln(d, 'b', 'tr', '', ['r1', 'j'])); d.el.push(ln(d, 'C', 'col', 'EP', [[-10, 0], 'j', [10, 0]]));
  d.el[0].p.tampon = 'beton'; synchro(d, ext);
  const r = rec(ext, 'tampon:r1'); verifier('t tampon béton revenu (regard relié au collecteur EP)', r, {obs: 'Regard EP : tampon béton', reseau: 'EP', nc: null, inst: ''});
  const s2 = vu(r); synchro(d, ext); verifier('t idem après une synchronisation de plus (inchangé)', rec(ext, 'tampon:r1'), JSON.parse(s2));
})();
/* d : descente non visitable */
(function(){
  const d = base(), ext = []; d.el.push(pt('de', 'descente', 0, 6, {visitable: 'non', cote: 'avant'})); d.el.push(pt('r1', 'regard', 0, 2)); d.el.push(ln(d, 'tD', 'tr', 'EP', ['de', 'r1'])); synchro(d, ext);
  const r0 = rec(ext, 'dep-nv:de'), inst0 = r0 ? r0.installation : '';
  d.el[0].p.visitable = 'oui'; synchro(d, ext);
  d.el[0].p.cote = 'arriere'; d.el[0].p.visitable = 'non'; synchro(d, ext);
  const r = rec(ext, 'dep-nv:de'), instAttendue = (inst0 || '').replace('_av', '_ar');
  verifier('d descente revenue non visitable, côté arrière', r, {obs: 'Descente EP arrière : non visitable', reseau: 'EP', nc: r && typeof r.nc === 'boolean' ? r.nc : r && r.nc, inst: instAttendue}, 'ligne d\'origine ' + inst0);
})();
/* w : présumé puis exutoire dessiné */
(function(){
  const d = base(), ext = []; d.el.push(pt('wc', 'wc', 0, 8), pt('R1', 'regard', 0, 4)); d.el.push(ln(d, 'tW', 'tr', 'EU', ['wc', 'R1'])); d.el.push(ln(d, 'sor', 'tr', 'EP', ['R1', [0, -2]])); synchro(d, ext);
  const r0 = rec(ext, 'eu-ep:wc');
  d.el = d.el.filter(e => e.id !== 'sor'); synchro(d, ext);
  d.el.push(pt('j', 'jonction', 0, -2, {})); d.el.push(ln(d, 'sor2', 'tr', 'EP', ['R1', 'j'])); d.el.push(ln(d, 'C', 'col', 'EP', [[-10, -2], 'j', [10, -2]])); synchro(d, ext);
  const r = rec(ext, 'eu-ep:wc');
  verifier('w NC revenue avec l\'exutoire EP dessiné', r, {obs: 'WC : rejet au réseau EP', reseau: 'EU', nc: true, inst: r0 ? r0.installation : ''}, 'avant : ' + (r0 ? r0.observation : 'absent'));
})();
/* e : témoin, observation retouchée par le technicien, écartée puis retenue de nouveau */
(function(){
  const d = base(), ext = []; d.el.push(pt('r1', 'regard', 0, 4, {tampon: 'beton'})); synchro(d, ext);
  const r0 = rec(ext, 'tampon:r1'); r0.observation = 'Regard : tampon béton fissuré (vu sur place)';
  d.decisions['tampon:r1'] = {st: 'ecartee'}; synchro(d, ext);
  d.el.push(pt('j', 'jonction', 0, 0, {})); d.el.push(ln(d, 'b', 'tr', '', ['r1', 'j'])); d.el.push(ln(d, 'C', 'col', 'EP', [[-10, 0], 'j', [10, 0]]));
  delete d.decisions['tampon:r1']; synchro(d, ext);
  const r = rec(ext, 'tampon:r1'); verifier('e observation retouchée revenue telle quelle, réseau du dessin d\'aujourd\'hui, nature laissée à la règle', r, {obs: 'Regard : tampon béton fissuré (vu sur place)', reseau: 'EP', nc: null, inst: ''}, 'même enregistrement : ' + (r && r.id === r0.id));
  const s2 = vu(rec(ext, 'tampon:r1')); synchro(d, ext); verifier('e idem après une synchronisation de plus (retouche gardée)', rec(ext, 'tampon:r1'), JSON.parse(s2));
})();
/* f : témoin sans copie */
(function(){
  const d = base(), ext = []; d.el.push(pt('r1', 'regard', 0, 4, {tampon: 'beton'})); d.el.push(pt('j', 'jonction', 0, 0, {})); d.el.push(ln(d, 'b', 'tr', '', ['r1', 'j'])); d.el.push(ln(d, 'C', 'col', 'EP', [[-10, 0], 'j', [10, 0]])); synchro(d, ext);
  verifier('f témoin : création ordinaire', rec(ext, 'tampon:r1'), {obs: 'Regard EP : tampon béton', reseau: 'EP', nc: false, inst: ''});
})();
/* g, h : regard sans cunette relié au collecteur EU (o.res), règle en réserve ; anomalie du dossier reprise d'un croquis d'avant (o.auto : une
   anomalie ordinaire), écartée puis retenue (o.entre : gestes entre les deux) */
const RES = {v: 1, regles: {cunette: 'reserve'}, manu: {}}, OB = 'Regard EU : sans cunette', DOS = 'Préconisation fictive du dossier';
function rendue(o){
  const d = base(), ext = [], c = 'cunette:r1'; d.bareme = o.auto ? {v: 1, regles: {}, manu: {}} : RES;
  d.el.push(pt('wc', 'wc', 0, 8), pt('r1', 'regard', 0, 4, {cunette: 'non'}), pt('j', 'jonction', 0, 0, {})); d.el.push(ln(d, 'a', 'tr', '', ['wc', 'r1']), ln(d, 'b', 'tr', '', ['r1', 'j']), ln(d, 'C', 'col', 'EU', [[-10, 0], 'j', [10, 0]]));
  if (o.auto) synchro(d, ext); else ext.push({id: 'g1', createdAt: '2026-11-01', reseau: o.reseau || 'EU', observation: OB, localisation: '', installation: '', categorie: 'regard', photos: [], croquis: {codes: [], regle: 'cunette', texte: OB, ligne: ''}});
  ext[0].preconisation = DOS; synchro(d, ext); const av = JSON.stringify([ext[0].nc == null, ext[0].croquis.cle, !!ext[0].croquis.auto]);
  d.decisions[c] = {st: 'ecartee'}; synchro(d, ext); const hors = ext.length, sv = d.sauvegardes[c]; if (o.entre) o.entre(d, sv);
  d.decisions[c].st = 'retenue'; synchro(d, ext); const r = rec(ext, c), lu = () => [V.ncAnomalie(r) ? 'NC' : 'réserve', r.nc == null ? 'non écrite' : 'écrite', r.reseau, r.observation, r.preconisation, 'auto' in r.croquis ? 'auto' : 'sans auto', r.croquis.texte || '-', 'ligne' in r.croquis ? r.croquis.ligne : '-'].join(' | ');
  const un = lu(); synchro(d, ext); const deux = lu(); d.el.find(e => e.id === 'C').p.res = 'UN'; synchro(d, ext); return {av, hors, un, deux, trois: lu(), nat: sv.nat, id: r.id};
}
(function(){
  const NC = 'NC | non écrite | EU | ' + OB + ' | ' + DOS + ' | sans auto | ', a = rendue({}), bon = a.av === '[true,"cunette:r1",false]' && a.hors === 0 && a.nat === true && a.id === 'g1' && a.un === NC + OB + ' | ' && a.deux === a.un && a.trois === NC + OB.replace('EU', 'unitaire') + ' | ';
  R.ok(bon, 'g gardée reprise, écartée puis retenue, règle en réserve : la nature du retrait, sans les valeurs du dessin ; ni une synchronisation de plus ni le regard passé en unitaire ne la changent (' + JSON.stringify(a) + ')');
  const retouche = (t, res) => rendue({reseau: res, entre: (d, sv) => { Object.assign(d.decisions['cunette:r1'], {obs: t, surCopie: {obs: sv.seq}}); }}).un.split(' | ').slice(0, 4).join(' | ');
  R.ok(retouche('Texte fictif') === 'NC | non écrite | EU | Texte fictif' && retouche('Regard EP : tampon béton', 'EP') === 'réserve | non écrite | EP | Regard EP : tampon béton',
    'g de même, texte retouché dans Contrôles avant « Retenue » : la règle de l\'application sur ce texte (' + retouche('Texte fictif') + ' ; ' + retouche('Regard EP : tampon béton', 'EP') + ')');
  /* descente avant vers le collecteur EU, gardée puis reprise (choix : ligne choisie à la main), passée à l'arrière pendant qu'elle est écartée
     (ou non), puis remise à l'avant */
  const cotes = (choix, ecartee) => {
    const d = base(), ext = [], c = 'ep-eu:de', t = 'Descente EP : rejet au réseau EU', vus = [], cote = q => { d.el[0].p.cote = q; synchro(d, ext); };
    d.el.push(pt('de', 'descente', 0, 6), pt('j', 'jonction', 0, 0, {})); d.el.push(ln(d, 'a', 'tr', '', ['de', 'j']), ln(d, 'C', 'col', 'EU', [[-10, 0], 'j', [10, 0]]));
    ext.push({id: 'g1', createdAt: '2026-11-01', reseau: 'EP', observation: t, preconisation: DOS, localisation: '', installation: 'gout_av', categorie: 'inversion', photos: [], croquis: {codes: [], regle: 'ep-eu', texte: t, ligne: 'gout_av'}}); synchro(d, ext);
    if (choix) ext[0].installation = choix; if (ecartee){ d.decisions[c] = {st: 'ecartee'}; synchro(d, ext); vus.push(ext.length); } cote('arriere'); if (ecartee){ d.decisions[c].st = 'retenue'; synchro(d, ext); }
    const lu = () => { const r = rec(ext, c); return !r ? 'absente' : [r.id, r.installation, 'auto' in r.croquis ? 'auto' : 'notée ' + r.croquis.ligne].join(' '); }; vus.push(lu()); cote('avant'); vus.push(lu()); return vus.join(' ; ');
  };
  [['celle du dessin', '', 'g1 gout_ar notée gout_ar ; g1 gout_av notée gout_av'], ['choisie à la main, celle de l\'autre côté', 'gout_ar', 'g1 gout_ar notée gout_av ; g1 gout_ar notée gout_av'], ['choisie à la main, une autre', 'evier', 'g1 evier notée gout_av ; g1 evier notée gout_av']].forEach(l => {
    const x = cotes(l[1], true), y = cotes(l[1], false); R.ok(x === '0 ; ' + l[2] && y === l[2], 'g de même, ligne du constat (' + l[0] + '), façade changée entre-temps : comme en place (' + x + (y === l[2] ? '' : ' ; en place ' + y) + ')'); });
  const J0 = q => rendue({entre: (d, sv) => { d.decisions['cunette:r1'].surCopie = {nat: sv.seq + q}; }}), n0 = J0(0), n1 = J0(-1);
  R.ok(/^réserve \| écrite \| EU \| .* \| auto \| - \| -$/.test(n0.un) && n0.deux === n0.un && n1.un === a.un, 'g jugement choisi après le retrait (surCopie.nat au rang de la copie) : elle suit la règle d\'aujourd\'hui, avec « auto » ; noté sur une copie d\'avant : sans effet (' + JSON.stringify([n0.un, n1.un]) + ')');
  const v = rendue({entre: (d, sv) => { delete sv.nat; }});
  R.ok(/^réserve \| écrite \| EU \| .* \| auto \| - \| -$/.test(v.un) && v.deux === v.un, 'h, témoin : copie d\'une version antérieure, sans « nat » : lue comme avant (' + v.un + ')');
  const w = rendue({auto: true, entre: d => { d.bareme = RES; }});
  R.ok(w.av === '[false,"cunette:r1",true]' && w.nat === undefined && /^réserve \| écrite \| EU \| .* \| auto \| /.test(w.un) && w.deux === w.un, 'h, témoin : anomalie ordinaire écartée, barème repris, retenue : elle suit le barème, comme en place (' + JSON.stringify([w.av, w.nat, w.un]) + ')');
})();
/* i : regards (ids) sans cunette en chaîne, anomalies gardées (g) d'un croquis d'avant, puis gestes ; lien de chaque anomalie du dossier */
function refait(ids, g, ...gestes){
  const d = Object.assign(base(), this ? {bareme: this} : {}), ext = g.map(id => ({id, createdAt: '2026-11-01', reseau: 'EU', observation: 'Regard côté rue sans cunette (fictif)', preconisation: DOS, localisation: '', installation: '', categorie: 'regard', photos: [], croquis: {codes: [], regle: 'cunette', texte: OB, ligne: ''}}));
  d.el.push(pt('wc', 'wc', 0, 12), pt('j', 'jonction', 0, 0, {})); ids.forEach((id, i) => d.el.push(pt(id, 'regard', 0, 10 - 2 * i, {cunette: 'non'})));
  const ch = ['wc'].concat(ids, 'j'); for (let i = 1; i < ch.length; i++) d.el.push(ln(d, 'L' + i, 'tr', '', [ch[i - 1], ch[i]])); d.el.push(ln(d, 'C', 'col', 'EU', [[-10, 0], 'j', [10, 0]]));
  const lu = () => ext.map(r => (g.indexOf(r.id) >= 0 ? r.id : 'neuve') + ' ' + (r.croquis.cle ? r.croquis.cle.slice(8) : 'sans lien')).sort().join(', '), vus = [];
  synchro(d, ext); vus.push(lu()); gestes.forEach(f => { f(d, ext); synchro(d, ext); synchro(d, ext); vus.push(lu()); }); return vus.join(' ; ');
}
(function(){
  const dos = (id, ch) => (d, ext) => Object.assign(rec(ext, 'cunette:' + id), ch), vue = id => d => { d.el.find(e => e.id === id).p.cunette = 'oui'; }, placer = (g, id) => (d, ext) => { const r = ext.find(x => x.id === g); r.croquis = {codes: [], texte: OB, cle: 'cunette:' + id, objId: id}; ext.splice(ext.findIndex(x => x !== r && x.croquis.cle === 'cunette:' + id), 1); };
  const troisieme = d => { d.el.push(pt('r3', 'regard', 0, 1, {cunette: 'non'})); d.el.find(e => e.id === 'L3').v = [{x: 0, y: 8, a: 'r2'}, {x: 0, y: 1, a: 'r3'}]; d.el.push(ln(d, 'L4', 'tr', '', ['r3', 'j'])); }, A = 'g1 sans lien, neuve r1, neuve r2', B = 'g1 sans lien, neuve r2';
  const puce = (id, st) => d => { d.decisions['cunette:' + id] = {st}; }, supprimee = id => (d, ext) => { V.ecarterAnomalie(d, 'cunette:' + id); ext.splice(ext.indexOf(rec(ext, 'cunette:' + id)), 1); }, autre = d => { d.el.push(pt('r3', 'regard', 0, 5, {cunette: 'non'})); d.el.find(e => e.id === 'L2').v = [{x: 0, y: 10, a: 'r1'}, {x: 0, y: 5, a: 'r3'}]; d.el.push(ln(d, 'L3', 'tr', '', ['r3', 'j'])); };
  [['i préconisation', dos('r1', {preconisation: 'Préconisation fictive de r1'})], ['i nature', dos('r1', {nc: false, natChoix: true, natFixe: true})], ['i photo', dos('r1', {photos: ['photo-fictive']})], ['i, limite, sur l\'autre regard : préconisation', dos('r2', {preconisation: 'Préconisation fictive de r2'})]].forEach(c => {
    const x = refait(['r1', 'r2'], ['g1'], c[1]); R.ok(x === [A, A].join(' ; '), c[0] + ' de l\'anomalie neuve changée au dossier : la gardée reste sans lien (' + x + ')'); });
  [['i troisième regard sans cunette, dessiné ensuite : la gardée ne lui est pas donnée', ['r1', 'r2'], ['g1'], [troisieme], A + ' ; g1 sans lien, neuve r1, neuve r2, neuve r3'],
    ['i neuve de r1 retouchée, cunette de r2 vue ensuite : r1 garde l\'anomalie retouchée', ['r1', 'r2'], ['g1'], [dos('r1', {preconisation: 'Préconisation fictive de r1'}), vue('r2')], [A, A, 'g1 sans lien, neuve r1'].join(' ; ')],
    ['i neuve de r1 « Écartée » : la gardée ne passe pas sur r2, dont l\'anomalie reste ; de même quand elle est retenue de nouveau', ['r1', 'r2'], ['g1'], [puce('r1', 'ecartee'), puce('r1', 'retenue')], [A, B, A].join(' ; ')],
    ['i neuve de r1 mise « À arbitrer » : de même', ['r1', 'r2'], ['g1'], [puce('r1', 'arbitrer'), puce('r1', 'retenue')], [A, B, A].join(' ; ')],
    ['i neuve de r1 complétée, puis « Écartée » : de même', ['r1', 'r2'], ['g1'], [dos('r1', {preconisation: 'Préconisation fictive de r1'}), puce('r1', 'ecartee')], [A, A, B].join(' ; ')],
    ['i neuve de r1 supprimée au dossier : de même', ['r1', 'r2'], ['g1'], [supprimee('r1')], [A, B].join(' ; ')],
    ['i neuve de r1 supprimée au dossier, cunette de r2 vue ensuite : r1, « Écartée », ne prend pas la gardée', ['r1', 'r2'], ['g1'], [supprimee('r1'), vue('r2')], [A, B, 'g1 sans lien'].join(' ; ')],
    ['i neuve de r1 complétée, « Écartée », cunette de r2 vue, puis « Retenue » : elle revient, la gardée ne prend pas sa place', ['r1', 'r2'], ['g1'], [dos('r1', {preconisation: 'Préconisation fictive de r1'}), puce('r1', 'ecartee'), vue('r2'), puce('r1', 'retenue')], [A, A, B, 'g1 sans lien', 'g1 sans lien, neuve r1'].join(' ; ')],
    ['i, témoin : rien de retouché, cunette de r2 vue ensuite : r1, sans doute, reprend la gardée', ['r1', 'r2'], ['g1'], [vue('r2')], A + ' ; g1 r1'],
    ['i, témoin : un seul regard, reprise aussitôt', ['r1'], ['g1'], [], 'g1 r1'],
    ['i, témoin : deux gardées de même texte, l\'une placée à la main sur r1 : l\'autre, sans doute, est reprise par r2', ['r1', 'r2'], ['g1', 'g2'], [placer('g2', 'r1')], 'g1 sans lien, g2 sans lien, neuve r1, neuve r2 ; g1 r2, g2 r1'],
    ['i, témoin : la même, « Écartée » sur r1 ; un regard dessiné ensuite, sans doute, reprend l\'autre', ['r1'], ['g1', 'g2'], [placer('g2', 'r1'), puce('r1', 'ecartee'), autre], 'g1 sans lien, g2 sans lien, neuve r1 ; g1 sans lien, g2 r1 ; g1 sans lien ; g1 r3'],
    ['i, témoin : règle « à arbitrer », r2 « Écartée » sans être jamais entrée au dossier : r1, retenue, reprend la gardée', ['r1', 'r2'], ['g1'], [puce('r2', 'ecartee'), puce('r1', 'retenue')], 'g1 sans lien ; g1 sans lien ; g1 r1', {v: 1, regles: {cunette: 'arbitrer'}, manu: {}}]].forEach(c => {
    const x = refait.call(c[5], c[1], c[2], ...c[3]); R.ok(x === c[4], c[0] + ' (' + x + ')'); });
})();
(function(){
  const d = base(), dessin = q => Object.assign({obs: OB, preco: 'Création d\'une cunette', r0: {obs: OB, preco: 'Création d\'une cunette'}}, q), manu = (objId, obs, preco) => ({manu: true, objId, obs, preco}), CA = 'Regard : cassé ou fissuré', RE = 'Réhabilitation du regard';
  d.el.push(pt('r1', 'regard', 0, 10), pt('j', 'jonction', 0, 0, {})); d.el.push(ln(d, 'C', 'col', 'EU', [[-10, 0], 'j', [10, 0]]));
  [['du dessin', dessin(), false], ['du dessin, observation récrite', dessin({obs: 'Texte fictif'}), true], ['du dessin, préconisation vidée', dessin({preco: null}), true], ['liste rapide d\'un regard', manu('r1', CA, RE), false], ['liste rapide, préconisation récrite', manu('r1', CA, 'Texte fictif'), true],
    ['liste rapide d\'un collecteur (« Tronçon »)', manu('C', 'Tronçon : racines', 'Curage et réparation'), false], ['saisie libre', manu('r1', 'Texte fictif', ''), true], ['sans objet (croquis ancien)', manu(null, CA, RE), true]].forEach(c => {
    const x = typeof V.texteSaisi === 'function' ? V.texteSaisi(d, c[1]) : 'non lu'; R.ok(x === c[2], 'j ' + c[0] + ' : ' + (c[2] ? 'texte de l\'opérateur' : 'rien à annoncer') + ' (' + x + ')'); });
})();
/* k : gardée au lien l ; pas : descentes [id, façade], posées et raccordées au collecteur EU, ou de façade changée ; « ? » : en doute */
(function(){
  const T = 'Descente EP : rejet au réseau EU', AV = 'avant', AR = 'arriere', LG = {ligne: 'gout_av', doute: true};
  const essai = (l, ...pas) => {
    const d = base(), ext = [{id: 'g1', createdAt: '2026-11-01', reseau: 'EP', observation: T, preconisation: DOS, localisation: '', installation: l.ligne == null ? 'gout_av' : l.ligne, categorie: 'inversion', photos: [], croquis: Object.assign({codes: []}, l.regle ? {} : {regle: 'ep-eu', texte: T}, l)}];
    d.el.push(pt('j', 'jonction', 0, 0, {})); d.el.push(ln(d, 'C', 'col', 'EU', [[-10, 0], 'j', [10, 0]]));
    return pas.map(p => { p.forEach(([id, cote]) => { const e = d.el.find(x => x.id === id); if (e) e.p.cote = cote; else { d.el.push(pt(id, 'descente', d.el.length, 6, {cote})); d.el.push(ln(d, 't' + id, 'tr', '', [id, 'j'])); } }); synchro(d, ext); synchro(d, ext);
      return ext.map(r => (r.id === 'g1' ? 'g1 ' : 'neuve ') + (r.croquis.cle ? r.croquis.cle.slice(6) : 'sans lien') + (['doute', 'texteDoute', 'texteAvDoute'].some(k => k in r.croquis) ? ' ?' : '')).sort().join(', '); }).join(' ; ');
  };
  [['gardée en doute (« Gouttière(s) avant »), l\'arrière d\'abord : elle attend la descente avant', LG, [[['r', AR]], [['a', AV]]], 'g1 sans lien ?, neuve r ; g1 a, neuve r'], ['gardée en doute (« Gouttière(s) avant »), l\'avant d\'abord', LG, [[['a', AV]], [['r', AR]]], 'g1 a ; g1 a, neuve r'], ['gardée en doute (« Gouttière(s) avant »), les deux d\'un coup', LG, [[['r', AR], ['a', AV]]], 'g1 a, neuve r'],
    ['gardée en doute (« Gouttière(s) avant »), façades choisies ensuite', LG, [[['a', ''], ['r', '']], [['r', AR]], [['a', AV]]], 'g1 sans lien ?, neuve a, neuve r ; g1 sans lien ?, neuve a, neuve r ; g1 a, neuve r'], ['gardée en doute (« Gouttière(s) avant »), deux descentes avant d\'un coup : elle reste sans lien', LG, [[['a', AV], ['b', AV]]], 'g1 sans lien ?, neuve a, neuve b'],
    ['gardée en doute, sans ligne notée : aucune descente ne la prend', {ligne: '', doute: true}, [[['a', '']], [['a', AV]]], 'g1 sans lien ?, neuve a ; g1 sans lien ?, neuve a'], ['gardée en doute, sur une ligne « Autres » : de même', {ligne: 'ligne-fictive', doute: true}, [[['a', AV]]], 'g1 sans lien ?, neuve a'],
    ['témoin, gardée sans doute, l\'arrière d\'abord : la première dessinée la prend', {ligne: 'gout_av'}, [[['r', AR]], [['a', AV]]], 'g1 r ; g1 r, neuve a']].forEach(c => { const x = essai(c[1], ...c[2]); R.ok(x === c[3], 'k ' + c[0] + ' (' + x + ')'); });
  const L = fs.readFileSync(path.join(dir, 'index.html'), 'utf8').split('\n'), app = nom => { const i = L.findIndex(l => l.indexOf('function ' + nom + '(') === 0); return new Function('PRECO_ALL', 'return ' + L.slice(i, L.indexOf('}', i) + 1).join('\n'))([]); };
  const delier = app('vcDelier'), valide = app('lienValide'), lie = {codes: [], cle: 'ep-eu:a', objId: 'a', auto: {obs: T, preco: '', reseau: 'EP', nc: true, installation: 'gout_av'}}, deliee = Object.assign({codes: [], regle: 'ep-eu', texte: T}, LG);
  const del = (c, q) => { const a = {croquis: Object.assign({}, c)}; delier(a, new Set(), q); return JSON.stringify(a.croquis.doute) + ' ' + a.croquis.ligne; }, val = c => JSON.stringify(valide(c).doute);
  const z = [del(lie, true), del(lie, false), del(deliee), del(Object.assign({doute: true}, lie)), val(deliee), val(Object.assign({objId: 'a'}, deliee)), val(Object.assign({doute: true}, lie)), val(Object.assign({}, deliee, {doute: 'oui'}))];
  R.ok(JSON.stringify(z) === JSON.stringify(['true gout_av', 'undefined gout_av', 'true gout_av', 'undefined gout_av', 'true', 'true', undefined, undefined]), 'k vcDelier note le doute et le garde sur une déliée, l\'ôte d\'une reliée ; lienValide (sauvegarde restaurée) de même (' + JSON.stringify(z) + ')');
  /* m263 (D5) : v179, ce que la v1.7.9 garde du lien d'une déliée (son lienValide) ; figée : anomalie complétée dont le texte a suivi le dessin, reprise par celui d'avant (m221) */
  const lien = (c, q) => { const a = {croquis: JSON.parse(JSON.stringify(c))}; delier(a, new Set(), q); return a.croquis; }, v179 = c => { const o = {}; ['codes', 'regle', 'texte', 'texteAv', 'cleAvant'].forEach(k => { if (c[k] != null) o[k] = c[k]; }); return o; };
  const figee = {codes: [], cle: 'ep-eu:a', objId: 'a', auto: Object.assign({}, lie.auto, {obs: 'Autre texte fictif du dessin'}), gardeP: true, texteGel: T}, PAS = [[['r', AR]], [['a', AV]]], ATTEND = 'g1 sans lien ?, neuve r ; g1 a, neuve r', PERSONNE = 'g1 sans lien, neuve r ; g1 sans lien, neuve a, neuve r';
  [['en doute', lien(lie, true), ATTEND], ['en doute, sauvegarde restaurée', valide(lien(lie, true)), ATTEND], ['en doute, déliée une seconde fois', lien(lien(lie, true)), ATTEND], ['en doute, passée par la v1.7.9 : aucune descente ne la prend', v179(lien(lie, true)), PERSONNE],
    ['figée, en doute', lien(figee, true), ATTEND], ['figée, en doute, sauvegarde restaurée', valide(lien(figee, true)), ATTEND], ['figée, en doute, déliée une seconde fois', lien(lien(figee, true)), ATTEND], ['figée, en doute, passée par la v1.7.9', v179(lien(figee, true)), PERSONNE], ['témoin, sans doute, passée par la v1.7.9', v179(lien(lie, false)), 'g1 r ; g1 r, neuve a']]
    .forEach(c => { const x = essai(c[1], ...PAS); R.ok(x === c[2], 'k lien écrit par vcDelier, l\'arrière d\'abord, ' + c[0] + ' (' + x + ')'); });
  const D = lien(lie, true), y = [D, Object.assign({objId: 'a'}, D), Object.assign({}, D, {texteDoute: 'x'.repeat(500)}), Object.assign({}, D, {texteDoute: 5}), Object.assign({}, D, {doute: false}), Object.assign({cle: 'ep-eu:a'}, D, {regle: undefined})].map(c => valide(c).texteDoute || '');
  R.ok(JSON.stringify(y) === JSON.stringify([T, T, '', '', '', '']), 'k lienValide garde ce texte d\'une anomalie en doute, placée à la main ou non, s\'il est un texte de moins de 500 signes (' + JSON.stringify(y) + ')');
  const amb = app('vcAmbigus'), w = [[Object.assign({objId: 'a'}, D), lie], [Object.assign({objId: 'a'}, D)], [Object.assign({objId: 'a'}, D, {doute: false}), lie]].map(l => Array.from(amb(l.map(c => ({croquis: c})))));
  R.ok(JSON.stringify(w) === JSON.stringify([['ep-eu|' + T], [], []]), 'k en doute, placée à la main : son texte compte encore entre deux anomalies de même règle du croquis supprimé (' + JSON.stringify(w) + ')');
})();
R.fin();
