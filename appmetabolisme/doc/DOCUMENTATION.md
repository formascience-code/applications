# Documentation — Métabolisme énergétique : réviser avec les annales

> Ce document décrit l'état **actuel** du code. Il doit être mis à jour dans le même commit que tout changement qui le rend inexact.

## 1. Objectif

Application de révision (en français) du chapitre UE2 / Ch3 « Métabolisme énergétique » de la L1.SpS de Strasbourg, construite sur le modèle de l'appli « Acides aminés » (`appacidesamines-sauge`). Trois modes :

1. **Voies animées** : 8 schémas SVG animés étape par étape (transport des oses, glycolyse, devenir du pyruvate, cycle de Krebs, chaîne respiratoire, coenzymes, régulation, bilan énergétique).
2. **QCM d'annales** : les 29 QCM du document « UE2_Ch3 – Extraits d'annales 2026-27 – Énoncé » (2020/21 à 2024/25), avec correction item par item.
3. **Vrai ou faux** : chaque proposition des annales devient une carte vrai/faux (143 propositions, hors question à schéma).

## 2. Architecture

Site **100 % statique**, sans framework ni étape de build. Tout est servi depuis `public/`.

```
public/
  index.html            interface (HTML + CSS + logique des 3 modes)
  js/voies.js           thèmes, briques SVG, les 8 schémas et leurs étapes
  js/annales.js         les 29 QCM d'annales et leurs corrigés
  manifest.webmanifest  manifeste PWA
  sw.js                 service worker (fonctionnement hors ligne)
  img/logo-formascience.png  logo de l'en-tête
  icons/                icône d'appli (icon.svg = source ; PNG 192, 512, apple-touch 180)
  favicon.ico, robots.txt
vercel.json             configuration Vercel
doc/DOCUMENTATION.md    ce document
CLAUDE.md               consignes de travail pour Claude Code
```

## 3. Données

### `js/annales.js` — `ANNALES`

Une entrée par question : `id` (sert à mémoriser la progression : ne pas le changer), `an`, `ex`, `n`, `th` (thème), `t` (consigne : `"1"` LA, `"2"`/`"3"` DEUX/TROIS, `"m"` la ou les), `q` (énoncé), `fig` (schéma facultatif : `"krebsQ6"`), `it` (propositions `[texte, exacte ?, explication, thème facultatif]`).

- Le thème facultatif d'une proposition sert aux modes Vrai/faux et « Pièges des annales » (ex. un item sur l'insuline dans une question de glycolyse est rangé en « Régulation »).
- **Les corrigés ont été rédigés pour l'appli** (le document source n'en contient pas) ; ils sont à comparer au corrigé officiel. Les fautes de frappe de l'énoncé source ont été corrigées (« malade » → malate, « présente » → présence, etc.).
- Le schéma de la question 2023/24 Q6 (cycle de Krebs numéroté) est redessiné par `buildKrebs(true)` : 1 citrate, 2 isocitrate, 3 NAD⁺, 4 CO₂, 6 succinate, 7 fumarate, 8 malate, 9 NAD⁺, 10 NADH,H⁺.

### `js/voies.js` — `THEMES`, `VOIES`

- `THEMES`, `THEME_SHORT`, `THEME_ORDER` : les 8 thèmes (`tr`, `gly`, `pyr`, `kr`, `cr`, `co`, `reg`, `bil`), partagés par les 3 modes.
- Briques SVG : `N` (nœud), `L` (flèche ; `two` = réversible), `T` (texte), `B` (pastille de cofacteur : `atp`, `nad`, `fad`, `gas`, `sub`), `NUM` (chiffre cerclé), `Z` (zone de fond).
- Chaque voie : `k`, `t`, `vb` (viewBox complète), `build()`, `steps`, `keep` (« À retenir »).
- Chaque étape : `t` (intitulé), `cap` (texte HTML), `tg` (étiquettes `[type, texte]`), `foc` (zone cadrée `[x, y, largeur, hauteur]`, absente = vue complète), `all` (tout afficher normalement), `solo` (estomper le reste).
- Les éléments animables portent `data-s="1 4"` : à l'étape `s`, ils reçoivent `.cur` (actifs), `.past` (déjà vus) ou `.fut` (estompés). `.only` = visible uniquement à ses étapes.

## 4. Fonctionnement de `index.html`

- **Voies** : `renderVoie()` construit le schéma ; `applyStep()` pose les classes d'état, met à jour la barre de progression, le texte et les étiquettes ; `moveCam()` anime la `viewBox` vers la zone `foc` de l'étape (effet de zoom/caméra, coupé si `prefers-reduced-motion`). Navigation : segments de progression, boutons, lecture auto (3,6 s par étape), balayage du schéma, flèches du clavier. Colonne latérale : « À retenir », 3 « Pièges des annales » tirés au hasard (propositions fausses du thème), boutons « S'entraîner », code couleur.
- **Annales** : filtre par thème ou « À revoir » (questions ratées à la dernière tentative). Le nombre de cases cochées est contrôlé selon la consigne (LA = choix unique). Après validation : chaque item est marqué juste coché / à cocher (oublié) / coché à tort, avec son explication. Fin de série : score et accès aux erreurs.
- **Vrai/faux** : tirage aléatoire sans répétition récente ; réponse par boutons, balayage de la carte (droite = vrai, gauche = faux) ou clavier (← / →, Entrée). Série et record affichés dans l'en-tête.
- **Mémorisation** : `localStorage` clé `metabo-v1` → `{ann: {id: 1|0}, best}` (accès protégé par try/catch). Remise à zéro dans la carte « Ma progression ».
- **Liens directs** : `#annales`, `#vrai-faux`, ou une voie : `#transport`, `#glycolyse`, `#pyruvate`, `#krebs`, `#chaine`, `#coenzymes`, `#regulation`, `#bilan`.
- Les marqueurs de flèches sont définis une seule fois dans un SVG caché en haut du `body` (partagés par tous les schémas).

## 5. Design et responsive (mobile d'abord)

Mêmes principes que l'appli Acides aminés : barre d'application collante, rangée de puces défilante, carte principale, **barre d'actions fixe** dans la zone du pouce, **barre d'onglets** (Voies / Annales / Vrai-Faux). `syncBars()` mesure la barre d'actions fixe pour ne jamais masquer le bas de page.

- Palette FormaScience uniquement (ou plus clair) : vert sauge `#A6AB99` (marque, étape en cours, juste), bleu profond `#2B3742` (texte, NAD), rose nude `#C2A594` (FAD, faux), miel doré `#C2A05A` (ATP, oublis).
- Code couleur des schémas : ATP/GTP = miel ; NAD⁺/NADH,H⁺ = bleu ; FAD/FADH₂ = rose ; CO₂, H₂O, O₂ = sauge. Flèche simple = irréversible, double = réversible, « ● » = enzyme allostérique.
- **Mode sombre** automatique (`prefers-color-scheme: dark`).
- **≥ 960 px** : deux colonnes, sélecteur de mode en haut, barre d'actions sous la carte, onglets masqués. **Téléphone à l'horizontale** : barre d'actions intégrée, onglets compacts.
- Accessibilité : cibles tactiles ≥ 44 px, `aria-pressed` / `aria-current` / `role="radio|checkbox"` / `aria-live`, anneau de focus visible.

## 6. Installation (PWA)

- `manifest.webmanifest` : `display: standalone`, nom court « Métabo », icônes 192/512 (dont `maskable`).
- Balises iOS dans `<head>` et bandeau d'installation (Android : bouton « Installer » ; iPhone : instructions « Partager → Sur l'écran d'accueil »), fermeture mémorisée (`installDismissed`).
- `sw.js` (HTTPS uniquement) : pages réseau d'abord, autres fichiers cache d'abord. **Incrémenter `VERSION` dans `sw.js`** après toute modification d'un fichier de `SHELL` (dont `js/voies.js` et `js/annales.js`).
- Icônes : `icons/icon.svg` est la source ; PNG rendus avec `rsvg-convert` (192, 512, 180) et `favicon.ico` avec ImageMagick (16/32/48).

## 7. Développement local

```bash
npx serve public
# ou
python3 -m http.server 8000 --directory public
```

Le service worker est inactif en local (HTTP).

## 8. Déploiement (Vercel)

Le dépôt `formascience-code/applications` contient plusieurs applis, une par dossier. Pour celle-ci :

1. Sur vercel.com : **Add New… → Project**, importer `formascience-code/applications`.
2. **Root Directory** : `appmetabolisme` (le reste est dans `vercel.json` : pas de build, dossier publié `public`).
3. **Deploy**, puis vérifier dans **Settings → Git** que la *Production Branch* est `main`.
