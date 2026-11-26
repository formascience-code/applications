# Documentation — Acides aminés : repérer le radical R

> Ce document décrit l'état **actuel** du code. Il doit être mis à jour dans le même commit que tout changement qui le rend inexact.

## 1. Objectif

Application pédagogique (en français) qui apprend à :

1. repérer le **squelette commun** d'un acide aminé (amine – Cα – acide carboxylique) ;
2. isoler le **radical R** ;
3. identifier les **atomes remarquables** du radical (O, N, S, cycles aromatiques) ;
4. en déduire la **classe** : apolaire, polaire non chargé, chargé – (acide), chargé + (basique).

Les 20 acides aminés sont couverts, en formule **semi-développée** ou **topographique**.

## 2. Architecture

Site **100 % statique**, sans framework ni étape de build. Tout est servi depuis `public/`.

```
public/
  index.html            l'application complète (HTML + CSS + JS dans un seul fichier)
  manifest.webmanifest  manifeste PWA (nom, icônes, couleurs, mode standalone)
  sw.js                 service worker (fonctionnement hors ligne)
  img/logo-formascience.png  logo FormaScience affiché dans l'en-tête
  img/prof.png          ancienne photo de l'en-tête (plus utilisée)
  icons/                icône d'appli (icon.svg = source ; PNG 192, 512, apple-touch 180)
  favicon.ico, robots.txt
vercel.json             configuration de déploiement Vercel
doc/DOCUMENTATION.md    ce document
CLAUDE.md               consignes de travail pour Claude Code
```

Historique : le projet tournait auparavant sur Lovable (TanStack Start + React). React ne servait qu'à afficher `animation.html` dans une iframe. L'iframe et toute la pile React ont été supprimées : `animation.html` est devenu `public/index.html`.

## 3. Fonctionnement de `public/index.html`

### Données

| Variable | Rôle |
|---|---|
| `AA` | Les 20 acides aminés. Pour chacun : `c` (code 3 lettres), `l` (code 1 lettre), `n` (nom), `k` (classe), `t` (étiquettes), `a` (atomes du radical `[x, y, étiquette semi, étiquette topo, élément, clé couleur]`), `b` (liaisons `[i, j, ordre, (centre de cycle x, y)]`), `ring` (indices des atomes de cycle), `notes` (explications de l'étape 4), options `nlab`/`extra` (proline). |
| `BB`, `BBB` | Atomes (indices 0 à 4) et liaisons du squelette commun. Les atomes du radical commencent à l'indice 5. |
| `CLS`, `CLS_ORDER` | Les 4 classes (libellé, couleur, explication) et leur ordre d'affichage. |
| `STEP_LAB` | Libellés des 5 étapes (le préfixe « N. » est retiré pour l'intitulé affiché sous la barre de progression). |
| `S` | Échelle : 1 unité de coordonnée = 58 px dans le SVG. |

### État

`cur` (acide aminé affiché), `step` (0 à 4), `mode` (0 = animation guidée, 1 = entraînement), `topo` (0 = semi-développée, 1 = topographique), `phase` (entraînement : `select` → `classify` → `done`), `picked` (atomes sélectionnés), `score`/`total`.

### Rendu

- `render()` génère le SVG de la molécule (halos, cycles, liaisons, étiquettes, cibles de clic) puis appelle `applyStep()`.
- `applyStep()` pose les classes CSS `ge1…ge4` / `eqN` / `pick` / `marked` sur le SVG : **les animations des étapes sont entièrement pilotées par CSS** (`.mol.ge2 .backbone{opacity:.25}`, etc.).
- `updateTexts()` met à jour le nom, la progression (ou la consigne en entraînement), la légende, les notes, la carte d'action et la barre d'actions (`#ctrl`).
- `syncBars()` mesure la barre d'actions quand elle est fixe (mobile) et écrit sa hauteur dans `--ab-h`, pour que le bas de page ne soit jamais masqué.
- `revealMol()` (mobile, entraînement) fait défiler la page pour que la molécule reste visible au-dessus du panneau de choix de la classe.
- Les couleurs des annotations SVG passent par des variables CSS (`var(--brand-ink)`), ce qui permet le mode sombre.

### Modes

- **Animation guidée** : navigation par étapes (`goStep`, `nextStep`, `prevStep`) ou lecture automatique (`togglePlay`, une étape toutes les 2,8 s).
- **Entraînement** : acide aminé mystère tiré au hasard (`randomAA`). L'élève touche les atomes du radical (`toggleAtom`), valide (`validateSel` : erreurs en rouge, oublis en orange), puis choisit la classe (`answerClass`). Le score est cumulé pour la session (non sauvegardé).

Gestes et retours :

- en animation guidée, **balayer la molécule** vers la gauche ou la droite passe à l'étape suivante ou précédente ;
- vibration courte (Android, `buzz()`) au toucher d'un atome, à la validation et à la réponse ; le score « rebondit » quand il change.

Les boutons de mode (`[data-mode]`) et de formule (`[data-f]`) existent en plusieurs exemplaires (barre du haut sur grand écran, barre d'onglets sur mobile) ; `setOn()` les synchronise.

## 4. Design et responsive (mobile d'abord)

Le CSS est écrit **mobile d'abord** autour de jetons de design déclarés dans `:root` :

- couleurs : `--brand`, `--brand-ink` (texte), `--brand-soft` (fonds), `--accent` (boutons principaux), surfaces `--bg` / `--surface` / `--surface-2`, traits `--line`, textes `--ink` / `--ink-2` / `--ink-3`, éléments `--O` `--N` `--S` `--ARO` `--ALI` `--H`, retours `--ok` / `--ko` ;
- rayons `--r-*`, ombres `--sh-*`, police système (`--font` : SF Pro sur iPhone, Roboto sur Android) ;
- les anciens noms (`--bleu`, `--bleu-f`, `--bleu-c`, `--encre`) restent des alias.

**Mode sombre** automatique (`prefers-color-scheme: dark`) : tous les jetons sont redéfinis, molécule comprise.

Structure de l'écran sur mobile, de haut en bas :

1. **Barre d'application** collante et translucide (photo, titre, score en entraînement), qui gagne une ombre au défilement et tient compte de l'encoche (`env(safe-area-inset-*)`) ;
2. bandeau d'installation (voir § 5) ;
3. contrôle segmenté **Semi-développée / Topographique** ;
4. **rangée d'acides aminés** défilante (« 🎲 Au hasard » en tête), avec fondu sur les bords, recentrée sur l'acide aminé choisi ;
5. **carte principale** : nom et codes, **barre de progression en 5 segments** (chaque segment est touchable) avec l'intitulé de l'étape, molécule, légende ;
6. cartes Méthode / verdict, Atomes remarquables, Code couleur (replié par défaut), note de bas de page ;
7. **barre d'actions fixe** dans la zone du pouce :
   - animation guidée : ◀ Retour (icône) · **Étape suivante ▶** (ou **🎲 Un autre** à la dernière étape) · ▶/❚❚ lecture auto (icône) ;
   - entraînement : Effacer · **Valider ma sélection**, puis un **panneau de choix de la classe** (4 boutons) avec le retour sur la sélection, puis le résultat et **Acide aminé suivant ▶** ;
8. **barre d'onglets** fixe : Animation guidée / Je m'entraîne.

Adaptations :

- **≤ 360 px** : marges et titres resserrés ;
- **téléphone à l'horizontale** (hauteur ≤ 520 px) : molécule et texte côte à côte, boutons d'action intégrés à la carte, onglets compacts ;
- **≥ 960 px** (tablette en paysage, ordinateur) : deux colonnes (carte principale | cartes latérales collantes), barre d'actions intégrée à la carte avec libellés visibles, sélecteur de mode en haut, onglets masqués, acides aminés sur plusieurs lignes.

Ergonomie et accessibilité : cibles tactiles de 44 px minimum (boutons principaux 52 px), effet d'appui (`:active`), survols réservés aux appareils qui en ont (`@media (hover:hover)`), anneau de focus visible au clavier, `aria-pressed` / `aria-current` / `aria-live` sur les éléments dynamiques, animations coupées si `prefers-reduced-motion`.

## 5. Installation sur l'écran d'accueil (PWA)

- `manifest.webmanifest` : `display: standalone`, nom court « Radical R », couleur de thème `#F4F5F2` (celle de la barre d'application), icônes 192/512 (dont une `maskable` pour Android).
- Balises iOS dans `<head>` : `apple-touch-icon`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-title`, barre d'état `default` ; `theme-color` claire et sombre selon le thème du téléphone.
- Bandeau d'installation (`#install`, mobile uniquement, jamais affiché une fois l'appli installée) :
  - **Android / Chrome** : bouton « Installer » qui déclenche l'invite native (`beforeinstallprompt`) ;
  - **iPhone / iPad** : instructions « Partager → Sur l'écran d'accueil » ;
  - fermeture mémorisée dans `localStorage` (`installDismissed`).
- `sw.js` (enregistré seulement en HTTPS) : les pages sont servies **réseau d'abord** (les mises à jour arrivent dès qu'il y a du réseau), les autres fichiers **cache d'abord**. L'appli fonctionne hors ligne après la première visite. **Incrémenter `VERSION` dans `sw.js`** quand on modifie les fichiers listés dans `SHELL`.

### Régénérer les icônes

`public/icons/icon.svg` est la source. Les PNG ont été rendus avec Chromium (Playwright) aux tailles 192, 512 et 180 (`apple-touch-icon.png`). Tout outil d'export SVG → PNG convient.

## 6. Développement local

Aucune dépendance. Servir le dossier `public/` :

```bash
npx serve public
```

ou

```bash
python3 -m http.server 8000 --directory public
```

Le service worker ne s'active qu'en HTTPS : il est inactif en local, ce qui évite les problèmes de cache pendant le développement.

## 7. Déploiement (Vercel)

- Branche de production : **`main`**.
- `vercel.json` : pas de framework, pas de build, pas d'installation, dossier publié = `public`.
- En-têtes : `sw.js` jamais mis en cache (`no-cache`), type MIME correct pour le manifeste, icônes en cache 7 jours.
- Redirection permanente `/animation.html` → `/` (anciens liens).

Mise en place (une seule fois) :

1. Sur vercel.com : **Add New… → Project**, importer le dépôt GitHub `carolinefabien/appacidesamines`.
2. Laisser les réglages détectés (tout est dans `vercel.json`), puis **Deploy**.
3. Dans **Settings → Git**, vérifier que la *Production Branch* est `main`.

Chaque push sur `main` déploie en production ; chaque autre branche obtient une URL de prévisualisation.

## 8. Remarques pédagogiques intégrées

Les formules sont dessinées sous forme non ionisée. Le pied de page rappelle qu'à pH 7 l'acide aminé est un zwitterion et que, selon les cours, Gly, Cys, Tyr, Trp ou His peuvent être classés différemment.
