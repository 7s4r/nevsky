# nevsky

Site de l’église orthodoxe russe Saint-Alexandre-Nevsky de Pau

## Mettre à jour les horaires des offices

Modifier **`js/offices.js`** (offices réguliers, offices ponctuels, annulations).
Le mode d’emploi est en tête du fichier. Les offices apparaissent automatiquement
dans le calendrier de l’accueil, la liste « Prochains offices » et le fichier agenda.
Aucune autre étape n’est nécessaire.

Le calendrier liturgique (Pâques, fêtes, jeûnes, samedis des défunts) est calculé
automatiquement par `js/calendar.js`. Les mémoires des saints de chaque jour
(Ménée de l’Église russe, en français, russe et anglais) sont dans `js/saints.js`,
indexées par date julienne ; après modification, régénérer `js/saints.min.js`
(voir « Fichiers minifiés »).

## Modifier la page d’accueil

- Le texte français est dans `index.html`, les traductions dans `js/locales.js`.
- Les pages d’accueil russe et anglaise (`ru.html`, `en.html`) sont **générées** :
  après toute modification de `index.html`, de `js/locales.js` ou de `data/lectures.mjs`, lancer

  ```bash
  npm run build:home
  ```

  puis committer `ru.html` et `en.html`.

## Citation biblique du jour

Une référence par jour de l’année dans **`data/versets.txt`** (366 lignes).
Les textes viennent de traductions du domaine public (Louis Segond 1910,
traduction synodale, King James) ; pour régénérer `js/verses.fr.js`,
`js/verses.ru.js` et `js/verses.en.js` après une modification :

```bash
node scripts/build-verses.mjs
```

La citation s’affiche dans l’encart de l’accueil et dans le détail de chaque
jour du calendrier.

## Sitemap

`sitemap.xml` est **généré** par `npm run build:home` à partir de toutes les
pages `.html` du site : adresse canonique, versions FR / RU / EN (balises
`hreflang`) et date du dernier commit de chaque page. Une nouvelle page y
apparaît automatiquement si elle a ces balises dans son en-tête. Relancer
`npm run build:home` après l’ajout ou la modification d’une page, puis
committer `sitemap.xml`.

## Ajouter une lecture spirituelle à l’accueil

La liste des lectures est dans **`data/lectures.mjs`** (date de publication,
image, titre, description et lien en français, russe et anglais). L’accueil
affiche automatiquement les 6 plus récentes (`HOME_COUNT`). Après une
modification, lancer `npm run build:home` puis committer `index.html`,
`ru.html`, `en.html` et `sitemap.xml`.

Images des cartes : `images/lecture-<page>-1200.webp` (1200×750) et sa version
`-600.webp` (600×375), au format paysage 16:10, en `.webp`,
dans `images/`.

## Fichiers minifiés

Après une modification du CSS ou du JavaScript :

```bash
npm run minify:css
npm run minify:js
npx terser js/locales.js -o js/locales.min.js --compress --mangle
npx terser js/calendar.js -o js/calendar.min.js --compress --mangle
npx terser js/saints.js -o js/saints.min.js --compress --mangle
```

## Pages légales

`mentions-legales.html` (LCEN art. 6) et `politique-de-confidentialite.html`
(RGPD) sont liées depuis le pied de page de toutes les pages. Elles sont en
`noindex` (hors du sitemap) et ne contiennent pas l’adresse e-mail de la paroisse :
pour éviter le spam, aucune page ne doit l’afficher, même masquée en JavaScript ; on
renvoie au formulaire de contact (`/#contact`). Toute nouvelle page doit reprendre
ces deux liens dans son pied de page, et la politique de confidentialité doit
être mise à jour si un service tiers (statistiques, vidéo, formulaire…) est ajouté.

## Polices

Les polices sont hébergées sur le site (dossier `fonts/`), sans appel à Google Fonts :
Cormorant Garamond et Open Sans (déclarées en tête de `css/catechisme.css`) et
Great Vibes, réduite aux lettres du logo « Nevsky / Невский » (déclarée dans
l’en-tête de `index.html`). Les fichiers viennent des paquets npm `@fontsource/*`
(licence SIL OFL 1.1, voir `fonts/OFL-*.txt`). Pour ajouter une graisse ou une
langue, copier le fichier `.woff2` voulu depuis le paquet et ajouter la règle
`@font-face` correspondante.
