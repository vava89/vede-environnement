// Relecture d'ensemble de la v1.7.9 (24 déc. 2026, angle « saisie » ; section « Suites de la relecture d'ensemble de la v1.7.9 » de
// .claude/conception-mineurs.md) : sur une ligne d'installation du constat, « + », la liste du raccordement, « Oui » et « Non » restent à leur
// place quand l'étiquette à leur droite (« proposé », « fixé ») paraît, change ou disparaît. Avant, ils se décalaient de 24 à 66 px pour des
// boutons espacés de 64 px : « + » puis « Oui » touché à la place où il était affiché fixait « Non », imprimé au constat sans rappel.
// Cas 1 : place des boutons, neuf tailles d'écran, quatre états de la ligne. Cas 2 : « + », ou « Eau », puis le bouton visé là où il était
// affiché au moment du premier toucher. Cas 3 : « Oui » ou « Non » touché deux fois sur son bord : jamais l'autre bouton.
// Usage : node oui-non.js [-v] [--app=<dossier de l'application>] ; données fictives seulement.
'use strict';
const C = require('./commun');
const R0 = C.rapport('oui-non'), R = {ok: (bon, t, d) => R0.ok(bon, t + (bon || !d ? '' : ' : ' + d)), fin: () => R0.fin()};
const TAILLES = [[1280, 800], [800, 1280], [1920, 1200], [1340, 800], [1180, 820], [820, 1180], [1080, 810], [1024, 768], [412, 860]];

/* ligne « WC » mise dans un état donné : raccordement, nombre, conformité choisie */
const poser = async (p, rac, nb, conf) => {
  await p.evaluate(([rac, nb, conf]) => { const T = window.__VT, v = T.S.visites[0]; v.constat = null; v.constat = T.constatEval(v, []).c;
    const r = v.constat.rows.find(x => x.id === 'wc'); r.raccord = rac; r.nb = nb; r.conforme = conf; r.methodes = ['visuel']; T.render(); }, [rac, nb, conf]);
  await C.pause(p, 60);
};
const btn = (p, v) => p.locator('[data-act="c-conf"][data-row="wc"][data-v="' + v + '"]').first();
const plus = p => p.locator('[data-act="c-nb"][data-row="wc"][data-d="1"]').first();
/* bords gauches de « + », de la liste, de « Oui » et de « Non » dans leur ligne, et texte de l'étiquette */
const places = p => p.evaluate(() => { const o = document.querySelector('[data-act="c-conf"][data-row="wc"][data-v="oui"]'), l = o.closest('.inst'), x = s => Math.round(l.querySelector(s).getBoundingClientRect().left * 10) / 10;
  return {x: ['[data-act="c-nb"][data-d="1"]', 'select', '[data-v="oui"][data-act="c-conf"]', '[data-v="non"][data-act="c-conf"]'].map(x).join(' '), t: (l.querySelector('.inst-c .tag-auto') || {textContent: ''}).textContent}; });
const etat = p => p.evaluate(() => { const T = window.__VT, v = T.S.visites[0], q = T.constatEval(v, []).rows.find(z => z.r.id === 'wc'); return 'nombre ' + (q.r.nb || '-') + ', choisi ' + (q.r.conforme || '-'); });

(async () => {
  for (const [w, h] of TAILLES){
    const T = w + ' × ' + h, A = await C.ouvrir({fuseau: 'Europe/Paris', viewport: {width: w, height: h}}), p = A.p;
    try {
      await C.etudeEtDossier(p);
      await p.evaluate(() => { const v = window.__VT.S.visites[0]; v.statut = 'visitee'; v.dateVisite = '2026-12-10'; location.hash = '#/e/' + v.etudeId + '/v/' + v.id + '/constat'; });
      await p.waitForSelector('[data-act="c-conf"][data-row="wc"]'); await C.pause(p, 300);
      const cdp = await p.context().newCDPSession(p), t = (type, pts) => cdp.send('Input.dispatchTouchEvent', {type, touchPoints: pts});
      const tap = async (x, y) => { await t('touchStart', [{x, y, id: 1}]); await t('touchEnd', []); };
      const vus = [];
      for (const [nb, conf] of [['', ''], ['1', ''], ['1', 'oui'], ['1', 'non']]){ await poser(p, 'EU_D', nb, conf); vus.push(await places(p)); }
      R.ok(vus.map(v => v.t).join() === ',proposé,fixé,fixé', '1. ' + T + ' : étiquettes', vus.map(v => v.t).join());
      R.ok(vus.every(v => v.x === vus[0].x), '1. ' + T + ' : « + », la liste, « Oui » et « Non » ne bougent pas', vus.map(v => (v.t || 'vide') + ' ' + v.x).join(' ; '));
      if (w !== 1280 && w !== 800) continue;
      for (const [geste, un] of [['« + »', plus(p)], ['« Eau »', p.locator('[data-act="c-meth"][data-row="wc"][data-m="eau"]').first()]])
        for (const [rac, v] of [['EU_D', 'oui'], ['EP_D', 'non']]){
          await poser(p, rac, '', ''); await un.scrollIntoViewIfNeeded(); await C.pause(p, 80);
          const a = await un.boundingBox(), b = await btn(p, v).boundingBox();
          await tap(a.x + a.width / 2, a.y + a.height / 2); await C.pause(p, 500); await tap(b.x + b.width / 2, b.y + b.height / 2); await C.pause(p, 300);
          const e = await etat(p); R.ok(e === 'nombre 1, choisi ' + v, '2. ' + T + ' : ' + geste + ' puis « ' + v + ' » à la place où il était affiché', e);
        }
      for (const [nb, v, part] of [['1', 'non', .1], ['1', 'non', .25], ['1', 'oui', .9], ['', 'oui', .5]]){
        await poser(p, v === 'non' ? 'EP_D' : 'EU_D', nb, ''); await btn(p, v).scrollIntoViewIfNeeded(); await C.pause(p, 80);
        const b = await btn(p, v).boundingBox(), x = b.x + b.width * part, y = b.y + b.height / 2, autre = v === 'non' ? 'oui' : 'non';
        await tap(x, y); await C.pause(p, 500);
        const vise = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e && e.closest('[data-act="c-conf"]') ? e.closest('[data-act="c-conf"]').dataset.v : 'rien'; }, [x, y]);
        await tap(x, y); await C.pause(p, 300);
        const e = await etat(p); R.ok(vise === v && e.indexOf('choisi ' + autre) < 0, '3. ' + T + ' : « ' + v + ' » touché deux fois à ' + part * 100 + ' % de sa largeur' + (nb ? '' : ', ligne vide'), 'second toucher sur « ' + vise + ' », ' + e);
      }
    } finally { await A.fermer(); }
  }
  R.fin();
})().catch(e => { console.log('ÉCHEC', e && e.stack || e); process.exit(1); });
