# Design System — iasit Landing Page

## 1. Direction générale

La landing page adopte une esthétique **dark technical editorial** : un fond sombre, des panneaux denses, une typographie serif pour la promesse et une typographie monospace pour tout ce qui touche au système, aux formats, aux artefacts et au contexte.

L’objectif visuel est de rendre iasit désirable sans le transformer en produit marketing abstrait. La page doit donner envie par la clarté du flow, par la matérialisation du contexte injecté et par la sensation de contrôle.

## 2. Principes UI

### 2.1 Le flow est le produit

Le composant central `Run → Verify → Fix ↩ Re-verify` est le cœur de la page. Tout le reste doit soutenir ce composant, pas le concurrencer.

Règles :
- Le hero introduit la promesse.
- Le flow démontre la valeur.
- Les explainers clarifient les trois modes.
- Les canonical formats rassurent sur les contrats.
- Le disk-first rassure sur la traçabilité.

### 2.2 Context, not noise

La page doit montrer que l’IA ne reçoit pas un dump complet du repo. Elle reçoit un contexte filtré, sourcé, adapté au mode actif.

Pattern visuel :
`Context sources → Prompt assembler → Artifacts/state`

### 2.3 Traceable by design

Chaque action visible dans le flow doit avoir une sortie explicite :
- prompt généré ;
- execution écrite ;
- finding produit ;
- learned rule renforcée ;
- project lite state mis à jour.

## 3. Tokens globaux

### 3.1 Backgrounds

| Token | Valeur | Usage |
|---|---:|---|
| `--bg` | `rgb(26, 26, 24)` | fond principal |
| `--bg2` | `rgb(33, 33, 31)` | panneaux latéraux, sections secondaires |
| `--card` | `rgb(36, 36, 34)` | panneau central, cartes |
| `--card2` | `rgb(42, 42, 40)` | headers internes, surfaces actives |

### 3.2 Borders

| Token | Valeur | Usage |
|---|---:|---|
| `--border` | `rgb(53, 53, 51)` | bordures standard |
| `--border2` | `rgb(62, 62, 59)` | bordures actives ou hover |

### 3.3 Text

| Token | Valeur | Usage |
|---|---:|---|
| `--fg` | `rgb(232, 232, 227)` | texte principal |
| `--fg2` | `rgb(180, 180, 174)` | texte secondaire lisible |
| `--muted` | `rgb(107, 107, 102)` | metadata, labels, chemins |

### 3.4 Semantic colors

| Token | Valeur | Usage |
|---|---:|---|
| `--primary` | `rgb(217, 119, 87)` | Run, accent principal, CTA |
| `--verify-color` | `rgb(113, 148, 158)` | Verify |
| `--fix-color` | `rgb(195, 162, 110)` | Fix |
| `--ok-color` | `rgb(113, 163, 104)` | règles, succès, learned rules |
| `--finding-color` | `rgb(200, 80, 84)` | findings, alertes vérifiées |
| `--memory-color` | `rgb(166, 139, 165)` | mémoire, apprentissage |

Chaque couleur s’accompagne d’un fond dim :
- `--primary-dim`
- `--verify-dim`
- `--fix-dim`
- `--ok-dim`
- `--finding-dim`

## 4. Typographie

### 4.1 Sans

Token : `--sans`

Usage :
- paragraphes ;
- cartes ;
- boutons ;
- descriptions ;
- UI courante.

Recommandation : `DM Sans`, fallback `system-ui`.

### 4.2 Serif

Token : `--serif`

Usage :
- hero headline ;
- titres de sections éditoriaux ;
- grands messages de réassurance.

Recommandation : `Instrument Serif`, fallback `Georgia`.

### 4.3 Mono

Token : `--mono`

Usage :
- labels système ;
- chemins de fichiers ;
- tags ;
- prompt blocks ;
- token meter ;
- formats ;
- schema excerpts.

Recommandation : `JetBrains Mono`.

## 5. Layout

### 5.1 Largeur

La page utilise une largeur maximale cohérente :

```css
max-width: 1120px;
padding-inline: 2rem;
```

### 5.2 Sections

Ordre recommandé :

1. `Nav`
2. `Hero`
3. `Flow engine`
4. `Explainers`
5. `Why`
6. `Canonical formats`
7. `Disk-first`
8. `Footer`

### 5.3 Responsive

Breakpoints principaux :

```css
@media (max-width: 900px)
```

Règles :
- Le flow 3 colonnes devient 1 colonne.
- Les panneaux latéraux context/output peuvent être masqués si l’espace est insuffisant.
- Les grilles explainers, why, canonical formats et disk-first passent en 1 colonne.
- La nav secondaire est masquée.

## 6. Composants

## 6.1 Nav

### Rôle

Ancrage haut de page, accès rapide aux sections majeures.

### Structure

- Logo `iasit_`
- Links : `Flow`, `Context`, `Artifacts`, `Formats`
- CTA : `Canonical formats`

### Style

- Sticky top
- Hauteur : `50px`
- Fond : `rgba(26,26,24,0.88)`
- Blur : `backdrop-filter: blur(16px)`
- Border-bottom : `1px solid var(--border)`

## 6.2 Hero

### Rôle

Faire comprendre la promesse en moins de 5 secondes.

### Contenu

- Eyebrow : `local AI traceability workspace`
- Headline : `The right context, assembled for every step.`
- Subcopy : explique la résolution, l’assemblage et l’injection de contexte.
- CTA principal : `Open workspace`
- CTA secondaire : `View canonical formats`

### Style

- Centré
- Serif headline
- Accent sur le mot `right context`
- Espacement vertical généreux avant le flow

## 6.3 Step tabs / lifecycle tabs

### Rôle

Afficher la séquence logique :

```text
Run → Verify → Fix ↩ Re-verify
```

### Comportement

- `Run`, `Verify`, `Fix` sont cliquables.
- Les flèches indiquent la progression.
- `↩ re-verify` renvoie du fix vers verify.

### Style

- Pas de conteneur de fond global.
- Chaque tab est une capsule discrète.
- L’état actif utilise `--card2`.
- Le dot utilise la couleur sémantique du mode.

## 6.4 Flow layout

### Rôle

Composant central démonstratif.

### Structure

```text
Context sources | Prompt assembler | Artifacts/state
```

### Colonnes

- Gauche : sources de contexte disponibles.
- Centre : prompt assemblé.
- Droite : sorties et état projet après l’action.

### Style

- Border radius : `14px`
- Fond parent : `var(--border)`
- Colonnes séparées par `gap: 1px`
- Panneau central : `var(--card)`
- Panneaux latéraux : `var(--bg2)`

## 6.5 Context source item

### Rôle

Montrer quelles sources sont injectées dans l’étape active.

### États

- Default : source disponible mais non injectée.
- Injected : source utilisée.
- Injected Run : accent primary.
- Injected Verify : accent verify.
- Injected Fix : accent fix.

### Structure

- Icon court : `TSK`, `LST`, `RFI`, etc.
- Nom lisible.
- Description mono.
- Flèche visible uniquement si injecté.

## 6.6 Prompt assembler

### Rôle

Matérialiser le prompt comme assemblage contrôlé, pas comme texte opaque.

### Sous-composants

- Header :
  - mode badge ;
  - task ref ;
  - copy prompt.
- Body :
  - prompt blocks.
- Footer :
  - token meter ;
  - budget policy.

### Modes

- Run : orange.
- Verify : bleu-gris.
- Fix : jaune/tan.

## 6.7 Prompt block

### Rôle

Afficher une portion du prompt injecté.

### Types

- `TASK`
- `CTX`
- `RFI`
- `RULES`
- `EXEC`
- `FINDING`

### Style

- Header compact.
- Tag monospace.
- Content monospace.
- Valeurs colorées par mode ou type.

## 6.8 Output panel

### Rôle

Montrer les artefacts écrits par l’étape active.

### Items

Chaque item contient :
- artifact ;
- path ;
- status.

### Status

| Status | Usage |
|---|---|
| `write` | fichier prompt ou artefact écrit |
| `create` | création d’un nouvel artefact |
| `update` | mise à jour d’un état |
| `flag` | finding produit |
| `learn` | règle ou mémoire enrichie |

## 6.9 State summary

### Rôle

Afficher l’état projet après l’étape.

Exemples :
- `TASK-08 → run pending`
- `open_findings → 1`
- `last_prompt → verify · TASK-08`

## 6.10 Explainers

### Rôle

Expliquer les modes `Run`, `Verify`, `Fix` après la démo interactive.

### Style

- Grille 3 colonnes.
- Fonds `--bg2`.
- Séparateurs par `gap: 1px`.
- Titres serif.

## 6.11 Why section

### Rôle

Transformer la démonstration en argument produit.

Messages :
1. Context that fits.
2. Verification that counts.
3. Rules that persist.
4. External-agent compatible.

## 6.12 Canonical formats

### Rôle

Présenter les contrats qui rendent le flow fiable et traçable.

### Formats affichés

- Feature
- Task
- Execution
- VerificationFinding
- ProjectIssue
- GeneratedPrompt
- ProjectLiteState
- RepoFileIndex
- LearnedRule

### Structure

```text
Format map | Schema excerpt
```

### Format card

Chaque format affiche :
- index ;
- kind ;
- nom ;
- rôle ;
- chemin disque.

### Kinds

| Kind | Couleur | Rôle |
|---|---|---|
| `core` | primary | besoin et task |
| `runtime` | verify | prompts et executions |
| `quality` | finding | findings et issues |
| `context` | ok | state, index, mémoire, règles |

### Schema excerpt

Affiche un extrait compact des champs critiques pour :
- Task
- Execution
- VerificationFinding
- ProjectIssue

## 6.13 Disk-first

### Rôle

Rassurer sur la matérialité du produit.

Montre :
- stockage local ;
- structure projet ;
- fichiers lisibles hors UI ;
- compatibilité git.

## 7. États interactifs

### Tabs

- Hover : fond discret `rgba(255,255,255,.025)`.
- Active : `var(--card2)` + border `var(--border2)`.

### Source injected

- Icon coloré.
- Fond léger.
- Flèche visible.

### Copy prompt

- État normal : `copy prompt`.
- État transitoire : `✓ copied`.

### Token meter

- Couleur selon mode actif.
- `Run` : primary.
- `Verify` : verify-color.
- `Fix` : fix-color.

## 8. Règles de contenu

### Ton

- Technique.
- Sobre.
- Produit.
- Éviter le marketing vague.

### À privilégier

- `context injected`
- `artifact written`
- `finding produced`
- `state refreshed`
- `disk-first`
- `project-scoped`

### À éviter

- Promettre que iasit exécute directement l’IA.
- Présenter iasit comme agent autonome.
- Parler de cloud ou SaaS si ce n’est pas dans le scope.
- Dire que fix clôture automatiquement une issue.

## 9. Accessibilité

### Recommandations

- Les tabs doivent utiliser `role="tab"` et `aria-selected`.
- Les sections doivent avoir des IDs stables pour les liens d’ancrage.
- Les couleurs ne doivent pas être le seul indicateur d’état : le texte `run`, `verify`, `fix`, `flag`, `learn` est conservé.
- Les animations restent légères et non bloquantes.

## 10. Extension future

### Variantes possibles

- Ajouter un mode light.
- Ajouter une animation de flux entre colonnes.
- Ajouter un inspector cliquable pour les formats.
- Ajouter une section “project examples” avec iasit / kin.
- Ajouter des screenshots réels de l’application quand disponibles.

## 11. Checklist d’implémentation

- [x] Hero orienté promesse.
- [x] Flow central `Run → Verify → Fix ↩ Verify`.
- [x] Injection de contexte visible.
- [x] Artefacts écrits visibles.
- [x] Canonical formats reliés au CTA header.
- [x] Disk-first explicite.
- [x] États de couleur par mode.
- [x] Responsive de base.
