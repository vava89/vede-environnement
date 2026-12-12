export const meta = {
  name: 'correctif',
  description: 'Correctif VÉDÉ : test qui reproduit, correction, deux relecteurs, contre-vérification des défauts majeurs, une reprise au plus',
  whenToUse: "Chaque correctif numéroté. args : num, spec, conception ; facultatifs : sauvegarde, effort, lignes_fixes. La batterie, le commit et l'envoi restent au fil principal.",
  phases: [
    { title: 'Programme', detail: 'test qui reproduit, correction, tests ciblés' },
    { title: 'Relecture', detail: 'exactitude et règles métier ; régressions écran, PDF, DXF' },
    { title: 'Contre-vérification', detail: 'défauts majeurs ou bloquants seulement' },
    { title: 'Reprise', detail: 'une au plus, puis vérification' },
  ],
}

// Gabarit du 7 déc. 2026 (CLAUDE.md, « Façon de travailler »). Lancement :
//   Workflow({ name: 'correctif', args: { num: 'm190', spec: '…', conception: '.claude/conception-coupe.md' } })
// Puis, au fil principal : sh tests/tout.sh --navigateur en arrière-plan ; batterie verte : commit (état compris) et envoi.

if (!args || !args.num || !args.spec) throw new Error('args.num et args.spec sont requis')
const NUM = args.num
const EFFORT = args.effort || 'max'
const SAUVE = args.sauvegarde || 'ton dossier temporaire (scratchpad)'
const FIXES = args.lignes_fixes || '370-371, 3112, 3678-3680, 3684, 3732-3733, 3736-3737'
const CONCEPTION = args.conception ? `Conception : ${args.conception} (lis seulement la section utile).` : ''
const DIFF = 'le travail non commis (git status --porcelain et git diff, fichiers neufs compris)'
const REGLES = `N'affiche jamais les lignes ${FIXES} d'index.html (images et textes fixes du constat) ; aucune capture ni aucun rendu en image d'un constat, d'un plan ou d'un aperçu ; rien sous /root/.claude/uploads ; jamais rm (mv -n).`

const RAPPORT = {
  type: 'object',
  properties: {
    fichiers: { type: 'array', items: { type: 'string' } },
    test: { type: 'string', description: 'fichier et nom du test qui reproduit le défaut' },
    echoue_avant: { type: 'boolean', description: "vrai si ce test échouait sur le code d'avant" },
    tests_cibles: { type: 'string', description: 'commandes lancées et résultats, en bref' },
    limites: { type: 'array', items: { type: 'string' } },
    carte: { type: 'string', description: 'carte « Fait » : fichiers, limites, tests ; 10 lignes au plus' },
  },
  required: ['fichiers', 'test', 'echoue_avant', 'tests_cibles', 'limites', 'carte'],
}
const DEFAUTS = {
  type: 'object',
  properties: {
    defauts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          gravite: { type: 'string', enum: ['bloquant', 'majeur', 'mineur'] },
          fichier: { type: 'string' },
          ligne: { type: 'integer' },
          constat: { type: 'string' },
          scenario: { type: 'string', description: 'saisie concrète, puis mauvais résultat' },
          correction: { type: 'string' },
          ne_du_correctif: { type: 'boolean', description: 'faux si le défaut existait avant ce correctif' },
        },
        required: ['gravite', 'fichier', 'constat', 'scenario', 'ne_du_correctif'],
      },
    },
  },
  required: ['defauts'],
}
const VERDICT = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['confirme', 'refute', 'incertain'] },
    raison: { type: 'string' },
  },
  required: ['verdict', 'raison'],
}
const RESTANTS = {
  type: 'object',
  properties: { restants: { type: 'array', items: { type: 'string' } } },
  required: ['restants'],
}

const court = (d) => `${d.gravite} ${d.fichier}:${d.ligne || '?'} ${d.constat}`
const carte = args.conception
  ? ` Écris la carte « Fait » (fichiers, limites, tests ; 10 lignes au plus) à la fin de la section du correctif dans ${args.conception}.`
  : ''
const programme = (extra) => [
  `Correctif ${NUM} de VÉDÉ Terrain, sur la branche courante (ES5 ; module VCroquis dans croquis/croquis.js).`,
  args.spec,
  CONCEPTION,
  extra,
  "1. Écris d'abord le test qui reproduit le défaut (ou fixe le comportement voulu) et vérifie qu'il échoue sur le code d'avant ; tests/tout.sh montre comment lancer un fichier de test seul.",
  `2. Fais la plus petite modification qui suffit, dans le style du fichier ; avant de modifier un fichier du dépôt, copie-le avec cp --update=none dans ${SAUVE}.`,
  '3. Lance le test neuf et les tests du code touché, pas la batterie complète : elle tourne ensuite à part.',
  `4. Ni commit ni envoi ; ne touche ni à CLAUDE.md ni à .claude/etat-travaux.md.${carte}`,
  REGLES,
  'Rends le compte rendu sous le schéma, en phrases courtes.',
].filter(Boolean).join('\n')

const ANGLES = [
  { cle: 'exactitude', angle: 'exactitude du code et respect des règles métier de CLAUDE.md et de la conception : comptes et conclusions du constat, anomalies, EU et EP, cas limites des saisies' },
  { cle: 'regressions', angle: 'régressions hors du cas visé : autres appelants des fonctions touchées ; écran (tablette, toucher, annuler et rétablir) ; PDF (constat, plan) ; export DXF ; fiches enregistrées par une version antérieure' },
]
const relecture = (a) => [
  `Relis ${DIFF} : correctif ${NUM} de VÉDÉ Terrain. Angle : ${a.angle}.`,
  `Spécification : ${args.spec}`,
  CONCEPTION,
  "Pour chaque défaut : gravité (bloquant : plantage, perte de données ou constat faux ; majeur : résultat faux dans un cas réaliste ; mineur : le reste), fichier, ligne, scénario concret, correction proposée, et s'il est né de ce correctif. Un défaut sans scénario concret ne se rend pas ; sans défaut, liste vide. Tu peux lancer des tests ; ne modifie aucun fichier du dépôt.",
  REGLES,
].filter(Boolean).join('\n')
const contre = (d) => [
  `Contre-vérifie ce défaut, signalé par la relecture du correctif ${NUM} de VÉDÉ Terrain (${DIFF}) :`,
  court(d),
  `Scénario : ${d.scenario}`,
  `Cherche à le réfuter : lis le code en jeu et, si c'est utile, fais un essai rapide dans ${SAUVE}, hors du dépôt. Verdict : confirme (le scénario se produit), refute (il ne se produit pas, ou CLAUDE.md ou la conception veulent ce comportement), incertain sinon. Ne modifie aucun fichier du dépôt.`,
  REGLES,
].join('\n')

const rapport = await agent(programme(''), { label: `${NUM}:programme`, phase: 'Programme', schema: RAPPORT, effort: EFFORT })
if (!rapport) return { num: NUM, echec: "le programme n'a pas rendu de compte rendu" }
if (!rapport.echoue_avant) log(`${NUM} : le test ne reproduisait pas le défaut sur le code d'avant`)

const relus = await parallel(ANGLES.map((a) => () =>
  agent(relecture(a), { label: `${NUM}:${a.cle}`, phase: 'Relecture', schema: DEFAUTS, effort: EFFORT })))
if (relus.filter(Boolean).length < ANGLES.length) log(`${NUM} : un relecteur n'a pas rendu de compte rendu`)
const tous = relus.filter(Boolean).flatMap((r) => r.defauts)
const vus = new Set()
const defauts = tous.filter((d) => {
  const k = `${d.fichier}:${d.ligne || d.constat}`
  if (vus.has(k)) return false
  vus.add(k)
  return true
})
const graves = defauts.filter((d) => d.gravite !== 'mineur')
const mineurs = defauts.filter((d) => d.gravite === 'mineur' && d.ne_du_correctif)
log(`${NUM} : ${defauts.length} défaut(s) (${tous.length - defauts.length} en double), dont ${graves.length} majeur(s) ou bloquant(s)`)

const verdicts = await parallel(graves.map((d, i) => () =>
  agent(contre(d), { label: `${NUM}:contre-${i + 1}`, phase: 'Contre-vérification', schema: VERDICT, effort: EFFORT })
    .then((v) => ({ i, v }), () => ({ i, v: null }))))
const juges = verdicts.filter(Boolean)
/* parallel() rend des copies : le défaut se retrouve par son rang, jamais par l'objet (sinon un majeur confirmé passe pour incertain et la
   reprise l'ignore : m194, 12 déc. 2026) */
const verdictDe = new Map(juges.map((x) => [graves[x.i], x.v ? x.v.verdict : 'incertain']))
const aCorriger = graves.filter((d) => d.ne_du_correctif && verdictDe.get(d) === 'confirme')

let reprise = null
let restants = []
if (aCorriger.length || mineurs.length) {
  const liste = aCorriger.concat(mineurs)
    .map((d, i) => `${i + 1}. ${court(d)} ; scénario : ${d.scenario} ; piste : ${d.correction || '?'}`).join('\n')
  reprise = await agent(programme(`Reprise, une seule : la première version est déjà dans l'arbre de travail (${DIFF}). Corrige ces défauts ; pour chaque défaut majeur ou bloquant, ajoute un test qui le reproduit ; un mineur qui demande plus qu'une retouche locale va dans les limites. Mets la carte « Fait » à jour.\n${liste}`),
    { label: `${NUM}:reprise`, phase: 'Reprise', schema: RAPPORT, effort: EFFORT })
  if (reprise && aCorriger.length) {
    const v = await agent([
      `Vérifie dans ${DIFF} (correctif ${NUM} de VÉDÉ Terrain, après sa reprise) que chacun de ces défauts est corrigé, sans régression autour ; rends ceux qui restent, avec la raison (liste vide sinon). Ne modifie aucun fichier du dépôt.`,
      aCorriger.map(court).join('\n'),
      REGLES,
    ].join('\n'), { label: `${NUM}:verification`, phase: 'Reprise', schema: RESTANTS, effort: EFFORT })
    restants = v ? v.restants : ['vérification non rendue']
  }
}

return {
  num: NUM,
  rapport: reprise || rapport,
  echoue_avant: rapport.echoue_avant,
  reprise: aCorriger.length || mineurs.length ? (reprise ? 'faite' : 'non rendue') : 'inutile',
  corriges: aCorriger.concat(mineurs).map(court),
  restants,
  incertains: graves.filter((d) => d.ne_du_correctif && verdictDe.get(d) !== 'confirme' && verdictDe.get(d) !== 'refute').map(court),
  anterieurs: defauts.filter((d) => !d.ne_du_correctif && verdictDe.get(d) !== 'refute')
    .map((d) => court(d) + (verdictDe.has(d) ? ` (${verdictDe.get(d)})` : '')),
  refutes: juges.filter((x) => x.v && x.v.verdict === 'refute').length,
}
