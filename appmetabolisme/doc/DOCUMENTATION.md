# Documentation — Métabolisme énergétique : réviser avec les annales

> Ce document décrit l'état **actuel** du code. Il doit être mis à jour dans le même commit que tout changement qui le rend inexact.

## 1. Objectif

Application de révision (en français) du chapitre UE2 / Ch3 « Métabolisme énergétique » de la L1.SpS de Strasbourg, construite sur le modèle de l'appli « Acides aminés » (`appacidesamines-sauge`). Trois modes :

1. **Schémas à compléter** : 8 schémas SVG fixes (transport des oses, glycolyse, devenir du pyruvate, cycle de Krebs, chaîne respiratoire, coenzymes, régulation, bilan énergétique). Le schéma **tient entièrement à l'écran, sans défilement** ; les plus grands sont coupés en deux parties (glycolyse : phases 1-2 puis phase 3 ; transport : entérocyte puis GLUT des tissus). Les noms à trouver sont simplement absents (pas de cadre) ; **seul le numéro de la question en cours apparaît** (pastille dorée), avec la question en bas (« ③ Quelle enzyme ? ») et 3 ou 4 étiquettes du même type. On touche la bonne : le nom s'écrit dans le schéma et le numéro suivant apparaît.
2. **QCM d'annales** : les 29 QCM du document « UE2_Ch3 – Extraits d'annales 2026-27 – Énoncé » (2020/21 à 2024/25). Après validation, seules les erreurs sont signalées, avec une explication courte à la demande (« Pourquoi ? »).
3. **Vrai ou faux** : chaque proposition des annales devient une carte vrai/faux (143 propositions, hors question à schéma). Réponse juste : carte suivante automatique ; réponse fausse : explication courte.

Principe : l'appli sert à **vérifier et réviser**, pas à refaire le cours. Pas de longs textes explicatifs.

## 2. Architecture

Site **100 % statique**, sans framework ni étape de build. Tout est servi depuis `public/`.

```
public/
  index.html            interface (HTML + CSS + logique des 3 modes)
  js/voies.js           thèmes, briques SVG, les 8 schémas et leurs étiquettes à retrouver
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
- `QTYPE` : types d'étiquettes (`enz`, `met`, `atp`, `cof`, `tp`, `hp`, `vit`, `role`, `hor`, `num`) avec leur question par défaut et leur réserve de distracteurs.
- Chaque voie : `k`, `t`, `vb` (viewBox complète), `build()`, `extra` (distracteurs propres à la voie, par type), `quiz`, et pour les grands schémas `parts` (`{vb, hide}` : viewBox de la partie et ids des éléments à masquer, par exemple les bouts de flèches qui relient à l'autre partie ; chaque partie reprend en entier l'élément du bas de la précédente) et `split` (indices de quiz où commence chaque partie suivante).
- Transport des oses : dessin « réaliste » dans le style des illustrations du dépôt gaming : entérocyte avec bordure en brosse (microvillosités) et noyau, transporteurs dessinés comme des protéines à deux demi-sous-unités traversant la membrane (`TRP()`), pompe Na⁺/K⁺, capillaire sanguin en tube avec hématies (`ERY()`). Partie 2 : les GLUT des tissus — 4 cartes colorées avec le tissu dessiné (hématies, foie + pancréas, neurone, fibre musculaire + adipocytes) la localisation et l'affinité (GLUT1 forte, GLUT2 faible, GLUT3 très forte, GLUT4 moyenne + insulinodépendant), puis un axe « Affinité pour le glucose » (forte · Km bas → faible · Km élevé) où chaque GLUT est placé avec sa couleur.
- Cycle de Krebs : version compacte (400 de large, rayon 128), enzymes à l'intérieur du cercle, 8 pastilles de 98 px réparties à −120°, −60°, −20°, 20°, 60°, 120°, 160°, 200° pour qu'elles ne se touchent pas et que les flèches restent visibles ; pendant le quiz, les pastilles des molécules à trouver restent affichées vides (classe `v-kr` sur le SVG) ; même géométrie pour le schéma numéroté de l'annale 2023/24 Q6.
- Pyruvate : membrane mitochondriale en bicouche lipidique épaisse, grand transporteur dessiné (`TRP()`), arrivée dans un petit cycle de Krebs (`CYCLE()` : 3 arcs fléchés + intermédiaires, et non un simple cercle).
- Chaîne respiratoire : membrane interne en bicouche lipidique, complexes I–IV en protéines de forme organique (`BLOB()`), ubiquinone en hexagone, cytochrome c en petite sphère, ATP synthase avec F0 dans la membrane, tige et tête F1 ; trajet des électrons en pointillés courbes (`.etrail`), protons en flèches dorées droites.
- GLUT des tissus : textes des cartes réduits (titre 13 px, lignes 9,5 px).
- Régulation : îlot de Langerhans avec cellules β et α dessinées (noyau, granules de sécrétion), « Cellules β/α » écrits d'office ; pendant le quiz, les pastilles des enzymes restent affichées vides (`v-reg`). Même chose pour la glycolyse (`v-gly`) et le pyruvate (`v-pyr`). Chaîne respiratoire : l’hexagone (Q), le rond (c) et l’ATP synthase restent dessinés, seul leur nom est à trouver (`v-cr`). Réponse chiffrée (nombre d’ATP) : un « ? » dans la case et le numéro en coin (`.mkq`), pour ne pas confondre le numéro avec la réponse.
- Barre des modes (ordinateur) et barre du bas (téléphone) : icônes SVG + « Schémas », « QCM », « Vrai-Faux ».
- Coenzymes : noms 12,5 px, étiquettes 136 px de large centrées sous chaque molécule.
- Régulation (suite) : redessinée au même format portrait (≈ 400 de large, textes de 12 à 15 px) ; régulation avec flèches droites (insuline + à gauche, glucagon − entre enzymes et voie) ; bilan en lignes (étape, cofacteurs, ATP à droite).
- Coenzymes (2 parties) : chaque coenzyme dessiné comme une molécule (`nadIcon` : deux cycles reliés par deux phosphates ; `fadIcon` : cycle flavine fixé sur son enzyme ; `qIcon` : cycle + queue dans la membrane interne ; `coaIcon` : chaîne –SH ou portant l'acétyle 2 C), électrons en points dorés (`ELEC`), forme oxydée ⇄ forme réduite, origine et rôle en étiquettes ; puis apoenzyme + coenzyme = holoenzyme (`apoIcon`).
- Bilan (2 parties) : trajet du glucose — cytosol (glucose 6 C → glycolyse → 2 pyruvates en chaînes de carbones `CARB`, branche 2 lactates sans O₂), puis une mitochondrie dessinée sobrement (membranes externe et interne, crêtes, traits fins) et 3 lignes lisibles (pyruvate → acétyl-CoA, cycle de Krebs, chaîne respiratoire : petite icône, titre 15 px, produits 14 px en texte simple, étiquette rectangulaire « N ATP » (`COIN`) à droite) ; total 36/38 en bas.
- `quiz` : liste ordonnée (ordre de la voie) `[id de l'élément SVG, type, réponse, choix, question]`. Les cases sont numérotées dans cet ordre. La réponse est le texte affiché sur le schéma (sauf Q, c et « Pyruvate carboxylase » sur deux lignes). Sans choix imposés, les étiquettes proposées sont tirées par `makeWords()` (voir § 4). La question, si elle est donnée, remplace la question par défaut du type.
- Les éléments portent encore des attributs `data-s` et des classes `.only` hérités de la première version animée : en mode quiz, `data-s` n'est plus utilisé ; les éléments `.only` restent masqués sauf s'ils ont aussi la classe `.qkeep`.

## 4. Fonctionnement de `index.html`

- **Schémas** : `renderVoie()` construit le schéma et masque les étiquettes du quiz (texte d'origine dans `qOrig`, classe `.qfut` : l'élément entier est invisible — aucune boîte vide ni cadre pointillé — et n'apparaît qu'une fois trouvé). `selectCase(n)` choisit la partie à afficher (`parts` / `split` de la voie : la `viewBox` change d'un coup, sans animation), dessine le seul numéro de la case en cours (`#marks`) et affiche la question avec les étiquettes de `makeWords()` (la bonne + jusqu'à 3 autres du même type, complétées par `extra` puis `QTYPE[type].pool` ; les choix imposés de la donnée remplacent ce tirage). `placeWord()` : bonne étiquette → le nom apparaît (`.qok` du premier coup, `.qlate` après erreur), puis la case suivante ; mauvaise → étiquette grisée en rose, on réessaie. `fitSvg()` donne au schéma la hauteur disponible entre le haut de la carte et la barre de réponse, sans jamais dépasser les proportions exactes de la partie affichée (sinon un morceau de l'autre partie apparaîtrait) : rien ne défile ; la largeur est plafonnée à 1,12 × la largeur du schéma (textes ni trop petits ni trop gros sur grand écran). Fin : score « du premier coup » et meilleur score enregistré.
- **Annales** : filtre par thème ou « À revoir » (questions ratées à la dernière tentative). Le nombre de cases cochées est contrôlé selon la consigne (LA = choix unique). Après validation : ✓ coché juste, ✗ coché à tort, cadre pointillé = à cocher ; bouton « Pourquoi ? » (explication) sur les seules erreurs. Fin de série : score et accès aux erreurs.
- **Vrai/faux** : tirage aléatoire sans répétition récente ; réponse par boutons, balayage de la carte (droite = vrai, gauche = faux) ou clavier (← / →, Entrée). Juste : carte suivante après 0,85 s. Faux : explication et bouton « Suivante ». Série et record dans l'en-tête.
- **Mémorisation** : `localStorage` clé `metabo-v1` → `{ann: {id: 1|0}, best, sch: {thème: meilleur score}}` (accès protégé par try/catch). Remise à zéro des annales dans la carte « Ma progression ».
- **Liens directs** : `#annales`, `#vrai-faux`, ou une voie : `#transport`, `#glycolyse`, `#pyruvate`, `#krebs`, `#chaine`, `#coenzymes`, `#regulation`, `#bilan`.
- Les marqueurs de flèches sont définis une seule fois dans un SVG caché en haut du `body` (partagés par tous les schémas).

## 5. Design et responsive (mobile d'abord)

Mêmes principes que l'appli Acides aminés : barre d'application collante, rangée de puces défilante, carte principale, **barre d'actions fixe** dans la zone du pouce (question de la case sélectionnée et étiquettes à placer), **barre d'onglets** (Schémas / Annales / Vrai-Faux). Sur smartphone, l'écran reste simple : le schéma (ou la partie) entier à l'écran, un seul numéro, une question, quelques étiquettes ; rien ne défile. `syncBars()` mesure la barre d'actions fixe pour ne jamais masquer le bas de page.

- Palette FormaScience uniquement (ou plus clair) : vert sauge `#A6AB99` (marque, juste du premier coup), bleu profond `#2B3742` (texte, NAD), rose nude `#C2A594` (FAD, faux), miel doré `#C2A05A` (ATP, étiquette demandée, juste après erreur, oublis).
- Code couleur des schémas : ATP/GTP = miel ; NAD⁺/NADH,H⁺ = bleu ; FAD/FADH₂ = rose ; CO₂, H₂O, O₂ = sauge. Flèche simple = irréversible, double = réversible, « ● » = enzyme allostérique.
- **Mode sombre** automatique (`prefers-color-scheme: dark`).
- **≥ 960 px** : deux colonnes, sélecteur de mode en haut, barre d'actions sous la carte, onglets masqués. **Téléphone à l'horizontale** : barre d'actions intégrée, onglets compacts.
- Accessibilité : cibles tactiles ≥ 44 px, `aria-pressed` / `aria-current` / `role="radio|checkbox"` / `aria-live`, anneau de focus visible.

## 6. Installation (PWA)

- `manifest.webmanifest` : `display: standalone`, nom court « Métabo », icônes 192/512 (dont `maskable`).
- Balises iOS dans `<head>` et bandeau d'installation (Android : bouton « Installer » ; iPhone : instructions « Partager → Sur l'écran d'accueil »), fermeture mémorisée (`installDismissed`).
- `sw.js` (HTTPS uniquement) : **réseau d'abord pour tous les fichiers**, cache seulement en secours hors ligne, pour que les mises à jour s'affichent dès le chargement suivant. Quand une nouvelle version du service worker prend la main, la page se recharge une fois (`controllerchange`). **Incrémenter `VERSION` dans `sw.js`** après toute modification d'un fichier de `SHELL` (dont `js/voies.js` et `js/annales.js`).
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
