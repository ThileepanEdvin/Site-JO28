# Paris 2024 · Rétrospective indépendante

Site éditorial en français consacré aux Jeux olympiques de Paris 2024 et à leurs effets en Seine-Saint-Denis. Le projet est indépendant du CIO et du comité d’organisation. La billetterie est une archive.

Le projet initial a été réalisé en équipe dans le cadre du BUT Informatique. Le [bilan de fidélité](FIDELITE.md) distingue les réalisations collectives, les corrections documentaires et les fonctionnalités apportées avec Codex. Les [contrôles techniques](BILAN.md) sont documentés séparément.

## Lancer en local

Avec Node.js 24 et npm, depuis la racine du dépôt, installer les dépendances une fois puis démarrer le site.

```sh
npm ci
npm start
```

- [Site local](http://127.0.0.1:4173/)
- [Carnet de terrain et textes de l’équipe](http://127.0.0.1:4173/terrain.html)
- [Présentation du projet collectif et de la refonte](http://127.0.0.1:4173/sources.html#projet)
- [Aperçu à largeur réglable](http://127.0.0.1:4173/apercu.html)
- [Simulation du chemin GitHub Pages](http://127.0.0.1:4173/Site-JO28/)

Le serveur n’écoute que sur la boucle locale. Il n’expose aucun fichier source. L’aperçu permet de consulter les mêmes pages dans un cadre de 320 à 844 pixels, sans ouverture du réseau. Le rendu sur un appareil physique peut varier. Le port se règle avec la variable d’environnement `PORT`. Pour arrêter un serveur lancé dans un terminal, utiliser Ctrl+C.

`npm start` reconstruit le site. Si `dist/` est déjà à jour, `npm run preview` suffit. Après une modification de `src/`, exécuter `npm run build` puis actualiser le navigateur. Les photos redimensionnées sont mises en cache par le serveur local pendant dix minutes. Une actualisation forcée recharge les images.

## Choix techniques et direction artistique

L’ancienne version comportait 13 fichiers HTML, 12 feuilles de style et 27 médias locaux pour un total de 27,9 Mo. La navigation dupliquée pointait souvent vers la version en ligne. Les images distantes, les dimensions fixes de la galerie et l’absence de règles pour les petits écrans fragilisaient la présentation. Plusieurs pages présentaient les Jeux au futur. Les portraits sportifs et les cinq photos de terrain ont motivé les deux grands axes de la refonte.

Le site adopte les codes d’une revue sportive. Les titres en Anton et les chiffres en grand corps répondent au bleu nuit, à l’or de la flamme et aux cinq traits colorés des rubriques. DM Sans est utilisée pour la lecture. Les deux polices latines et leurs licences sont livrées localement.

Un générateur Node transforme les contenus en pages HTML autonomes. Cette organisation laisse les textes, liens et images accessibles sans JavaScript et évite de répéter les en-têtes et les pieds de page dans les sources. Les composants interactifs utilisent les fonctions natives du navigateur. Les favoris sont conservés dans le stockage local du navigateur. La recherche fonctionne hors connexion une fois la page chargée. La touche `/` l’ouvre, Échap ferme les fenêtres, les flèches et le balayage parcourent le carrousel et les photos.

| Emplacement | Rôle |
| --- | --- |
| `src/content.mjs` | Navigation, dossiers, chronologie et carrousel |
| `src/sports.mjs` | Programme des 32 sports et quatre récits |
| `src/references.mjs` | Bibliographie, photographes, licences et légendes |
| `src/ui.mjs` et `src/views.mjs` | Structure commune, icônes SVG et modèles des pages |
| `src/site.css` | Variables, composants, adaptations par largeur et préférences de mouvement |
| `src/site.js` | Recherche, filtres, favoris, commandes au clavier et gestes tactiles |
| `src/images/` | Sept photos complémentaires et cinq illustrations de la refonte |
| `archives/projet-initial/` | Les 52 fichiers d’origine de la révision `8287f1c`, conservés à l’identique |
| `archives/empreintes.json` | Identifiants Git des fichiers originaux pour le contrôle d’intégrité |
| `src/terrain.mjs` | Association des photos, commentaires et notes de la refonte |
| `scripts/build.mjs` | Génération HTML, variantes Sharp, minification esbuild et redirections |
| `scripts/serve.mjs` | Serveur HTTP de développement, compression gzip et page 404 |
| `dist/` | Site compilé localement, ignoré par Git |
| `reports/` | Rapports et captures générés par les contrôles, ignorés par Git |

Le fichier `seine.webp` et les couvertures `natation.webp`, `athletisme.webp`, `gymnastique.webp` et `basketball.webp` sont des illustrations générées par IA. Les portraits sont fictifs. La galerie affiche d’abord les cinq photographies commentées et les cinq images du dossier Impact, puis les sept photographies issues de Wikimedia Commons. Les crédits distinguent ces trois provenances.

La compilation lit les cinq textes dans `archives/projet-initial/Photos.html` et convertit les dix fichiers d’origine en WebP sans métadonnées EXIF. Dans le carnet, chaque photo conserve son cadrage complet. Le générateur contrôle l’ordre et le nom des photos. Les notes documentaires s’éditent dans `src/terrain.mjs`. Pour préserver le témoignage initial, conserver l’archive intacte. Aucune dépendance à `.work/` ni à Git n’est nécessaire pour compiler ou tester.

## Contrôles reproductibles

Chrome doit être installé. `CHROME_PATH` peut désigner explicitement un exécutable Chromium compatible. Les tests lancent un profil temporaire et un serveur local indépendant sur un port disponible.

```sh
npm test
npm run test:interactions
npm run audit:mobile -- --all
```

- `npm test` reconstruit le site, vérifie les 52 empreintes d’origine, les cinq commentaires et leurs photos, les liens et ancres internes, les images, les anciennes adresses, la page d’erreur et les interactions principales, puis produit les captures et le bilan axe. Les analyses automatiques ne remplacent pas une revue manuelle avec lecteur d’écran.
- `npm run test:interactions` mesure l’INP avec web-vitals sur des parcours Chrome mobile simulé et ordinateur. L’outil est injecté uniquement dans le profil de test. Les parcours portent sur l’accueil, le répertoire, la galerie et le carnet.
- `npm run audit:mobile` audite l’accueil avec Lighthouse. Ajouter les noms des pages sans extension pour cibler un échantillon, par exemple `npm run audit:mobile -- index galerie terrain`. L’option `--all` traite les 16 pages éditoriales. Les résultats HTML et JSON sont écrits dans `reports/`.
- `npm run format` harmonise les sources avec Prettier.

Les résultats de laboratoire varient selon la charge de la machine, le profil et la version de Chrome. Ils ne constituent pas une mesure de terrain au 75ᵉ percentile. Aucun outil d’analyse n’est intégré au site.

## Publication sur GitHub Pages

Le [workflow Pages](.github/workflows/pages.yml) installe les dépendances verrouillées avec Node.js 24, construit le site et lance la suite de tests. Une exécution réussie sur `main` publie le dossier `dist/` à [l’adresse du portfolio](https://thileepanedvin.github.io/Site-JO28/). Les autres branches exécutent uniquement la compilation et les tests. La source Pages dans les paramètres du dépôt est GitHub Actions.

Les pages, les liens et les ressources utilisent des chemins relatifs. Si le nom du dépôt change, adapter le lien de retour de la 404 dans `scripts/build.mjs` et le préfixe simulé dans `scripts/serve.mjs`.

Le tag `avant-refonte-paris-2024` pointe sur le dernier commit de l’ancien site. Pour remettre cette version en ligne, rétablir les fichiers de ce tag dans un nouveau commit sur `main`, puis configurer Pages pour publier depuis la racine de `main`. Cette opération garde les commits des deux versions.
