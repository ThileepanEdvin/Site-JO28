# Bilan de la refonte de Paris 2024

Contrôles locaux du 13 décembre 2026 sur la branche `refonte-v2`. Le serveur écoute sur [127.0.0.1:4173](http://127.0.0.1:4173/). L’[aperçu réglable](http://127.0.0.1:4173/apercu.html) s’ouvre au format 390 × 844. Le [guide technique](README.md) décrit les commandes, les fichiers et la procédure de publication éventuelle.

## Ce qui a changé

Le projet est devenu une rétrospective indépendante. Les 16 pages couvrent l’accueil, les événements, les disciplines, quatre dossiers sportifs, les billets, les transports, les infrastructures, l’héritage, l’environnement, l’impact local, le carnet de terrain, la galerie et les références. Neuf anciennes adresses redirigent vers les nouvelles rubriques. Les quatre autres restent identiques. Une page 404 assure le retour à l’accueil.

Le [bilan de fidélité](FIDELITE.md) compare les 13 pages d’origine au nouveau site, distingue les contributions et propose un texte pour le portfolio. Les 52 fichiers de la révision `8287f1c` sont conservés dans [les archives](archives/README.md).

Le [carnet](http://127.0.0.1:4173/terrain.html) reprend les cinq photos et commentaires originaux dans leur ordre initial. Des notes documentées séparées précisent ce qui est établi. Les cinq images du [dossier Impact](http://127.0.0.1:4173/impact-local.html#dossier) sont à nouveau présentées. Ces deux séries et sept clichés de Wikimedia Commons forment une galerie de 17 photos. Les cinq illustrations générées sont identifiées et restent hors de cette galerie.

Les composants partagés génèrent du HTML statique avec des liens relatifs. La recherche, le tri, la chronologie, les favoris et la visionneuse s’exécutent dans le navigateur. Les polices sont locales. Le panorama mobile existe en AVIF avec repli WebP. Les images reçoivent des dimensions explicites, des tailles adaptées et un chargement différé hors couverture.

## Résultats Lighthouse mobile

Une navigation par page dans Chrome 158 avec Lighthouse 13.8.0, profil mobile par défaut et serveur HTTP local avec compression gzip. Les quatre scores sont sur 100. Le LCP est exprimé en secondes et le poids transféré en ko décimaux. Chaque nom renvoie au rapport local généré, hors Git.

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | ko |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Accueil](reports/index-mobile.html) | 99 | 100 | 100 | 100 | 1,89 | 0 | 391 |
| [Événements](reports/evenements-mobile.html) | 98 | 100 | 100 | 100 | 0,76 | 0 | 297 |
| [Disciplines](reports/disciplines-mobile.html) | 100 | 100 | 100 | 100 | 1,43 | 0 | 162 |
| [Natation](reports/natation-mobile.html) | 100 | 100 | 100 | 100 | 1,88 | 0 | 235 |
| [Athlétisme](reports/athletisme-mobile.html) | 100 | 100 | 100 | 100 | 1,80 | 0 | 221 |
| [Gymnastique](reports/gymnastique-mobile.html) | 100 | 100 | 100 | 100 | 1,28 | 0 | 186 |
| [Basketball](reports/basketball-mobile.html) | 100 | 100 | 100 | 100 | 1,58 | 0 | 220 |
| [Billetterie](reports/billetterie-mobile.html) | 100 | 100 | 100 | 100 | 1,88 | 0 | 252 |
| [Transports](reports/transports-mobile.html) | 99 | 100 | 100 | 100 | 1,96 | 0 | 270 |
| [Sites olympiques](reports/infrastructures-mobile.html) | 99 | 100 | 100 | 100 | 2,11 | 0 | 484 |
| [Héritage](reports/heritage-mobile.html) | 99 | 100 | 100 | 100 | 2,18 | 0 | 359 |
| [Environnement](reports/environnement-mobile.html) | 99 | 100 | 100 | 100 | 2,03 | 0 | 275 |
| [Impact local](reports/impact-local-mobile.html) | 98 | 100 | 100 | 100 | 2,41 | 0 | 387 |
| [Carnet de terrain](reports/terrain-mobile.html) | 100 | 100 | 100 | 100 | 1,50 | 0 | 381 |
| [Galerie photo](reports/galerie-mobile.html) | 100 | 100 | 100 | 100 | 1,58 | 0 | 658 |
| [Sources et crédits](reports/sources-mobile.html) | 100 | 100 | 100 | 100 | 0,75 | 0 | 82 |

Le LCP mobile observé varie de 0,75 à 2,41 secondes. L’accueil passe de 2,71 secondes pour 477 ko au premier contrôle à 1,89 seconde pour 391 ko dans la version avec carnet. Le préchargement ciblé de la couverture mobile AVIF contribue à ce résultat. La galerie est la page la plus lourde avec 658 ko. Lighthouse signale encore des gains possibles sur la compression de certaines photos, le chargement du CSS et le cache de navigation.

## Réactivité et interactions

Valeurs du [dernier parcours automatisé](reports/interactions.json) avec web-vitals injecté dans un profil de test. L’INP mesure ici les interactions réalisées en laboratoire sans ralentissement CPU ajouté. Il ne prédit pas le 75ᵉ percentile des futurs visiteurs.

| Parcours | Mobile simulé | Ordinateur |
| --- | ---: | ---: |
| Accueil, carrousel, recherche et favoris | 144 ms | 160 ms |
| Répertoire, saisie et tri | 24 ms | 8 ms |
| Galerie, filtres et visionneuse | 96 ms | 48 ms |
| Carnet, agrandissement et passage au commentaire | 88 ms | 40 ms |

Lors des premiers essais, le flou d’arrière-plan derrière les fenêtres a entraîné un INP mobile de 360 à 448 ms sur l’accueil. Le fond est maintenant assombri sans filtre de flou. La première mesure après correction était de 176 ms. Les résultats varient avec la charge du poste.

## Contrôles fonctionnels

- Les empreintes des 52 fichiers archivés correspondent à celles du dépôt initial. Les tests comparent les cinq commentaires aux textes de la page historique et contrôlent leur association aux photos. Ils vérifient également les proportions et l’absence de métadonnées EXIF dans les versions web des deux séries.
- Les 16 pages ont été vérifiées à 320, 375, 390, 540, 700, 768, 820, 991, 1 024, 1 151, 1 280, 1 440, 1 920 et 2 560 px. Aucun débordement horizontal détecté dans ces 224 configurations.
- [36 analyses axe](reports/axe.json) sans violation détectée, avec une passe à 390 et 1 440 px par page et quatre fenêtres ouvertes séparément.
- Les tests couvrent les ancres et liens internes sensibles à la casse, les anciennes adresses, le préfixe `/Site-JO28/`, la réponse HTTP 404, le décodage des images et les erreurs de console.
- Recherche sans accents, sélection persistante après rechargement, suppression des favoris, affichage des 32 sports et total de 329 épreuves, filtrage, navigation aux flèches, Échap et balayage tactile simulé ont été testés.
- Sur le serveur final, Chrome 158 et Edge 159 ont chacun ouvert les 16 pages. L’aperçu local, son menu et le filtre de la galerie ont été contrôlés. Les parcours de l’accueil à la chronologie et au carnet restent utilisables avec JavaScript désactivé. Aucune erreur de console observée sur ces parcours.
- [Capture ordinateur](reports/index-1440.png) · [Capture mobile](reports/index-390.png) · [Galerie](reports/galerie-1440.png) · [Impact local](reports/impact-local-390.png) · [Carnet sur ordinateur](reports/terrain-1440.png) · [Carnet sur mobile](reports/terrain-390.png)

## Limites et périmètre

Les essais mobiles sont des simulations Chromium. Aucun essai sur téléphone physique, dans Safari ou avec lecteur d’écran n’a été réalisé. Les trois PDF du CIO cités dans les références ont pu être consultés par le moteur de recherche. Le contrôle HTTP direct depuis le poste a dépassé le délai de 16 secondes pour chacun. Les autres sites externes restent indépendants de ce projet.

L’origine des cinq photos de terrain est le projet fourni. Les droits de diffusion de ces photos, des cinq images issues du dossier Impact et des symboles olympiques restent à confirmer avant une diffusion publique. Aucun push, aucune fusion avec `main` et aucun déploiement n’ont été réalisés.
