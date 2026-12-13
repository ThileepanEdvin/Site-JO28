# Paris 2024 · Fidélité au projet de BUT Informatique

**Le premier passage de refonte avait trop réduit la part de l’équipe.** Les cinq photos de la galerie subsistaient, mais leurs commentaires avaient été remplacés par des légendes courtes. Les cinq images du dossier Impact, les origines universitaires et plusieurs sujets pédagogiques avaient disparu des pages. La version corrigée rétablit ces éléments et distingue les commentaires de l’équipe des ajouts de la refonte.

[Accueil](http://127.0.0.1:4173/) · [Carnet de terrain](http://127.0.0.1:4173/terrain.html) · [Dossier Impact](http://127.0.0.1:4173/impact-local.html#dossier) · [Contributions](http://127.0.0.1:4173/sources.html#projet) · [Contrôles techniques](BILAN.md)

## Vérification des dix objectifs

| Objectif | Constat sur la première refonte | Version corrigée |
| --- | --- | --- |
| 1. Informer et sensibiliser | Résultats et héritage présents. La dimension locale était trop discrète. | Les récits sportifs côtoient le carnet, les effets de l’échangeur, l’accès aux équipements et les questions de logement. |
| 2. Clarté, fiabilité et accessibilité | Les sources avaient été précisées, mais la suppression de certaines hypothèses faisait perdre la voix de l’équipe. | Les citations originales restent intactes. Les notes signées « Note de la refonte » distinguent observations, hypothèses et mesures. Chaque image a une description accessible. |
| 3. Valorisation des Jeux, de Paris et des sports | Les trois sports du projet restaient présents. Plusieurs explications et un site avaient été écartés. | Retour des départs en natation, du décompte des points au basketball, du portrait de LeBron James et de Versailles. L’athlétisme et les 32 sports sont des apports ultérieurs. |
| 4. Travail de terrain | Cinq images glissées dans une galerie majoritairement externe. | Une entrée Terrain, un lien dès la couverture, une sélection sur l’accueil, un carnet autonome et un dossier Impact illustré. |
| 5. Photos et commentaires | Les cinq textes manquaient. Cinq autres images restaient en dehors de la refonte. | Cinq textes reproduits intégralement, avec leurs photos dans l’ordre d’origine. Dix fichiers visuels du projet réutilisés au total. Aucun remplacement par IA. |
| 6. Recherches de l’équipe | Pont, franchissement, Cité du Cinéma, gymnases et économie circulaire trop peu développés. | Sujets réintroduits dans les dossiers correspondants et rapprochés de documents publics. Les formulations du reste du site sont des synthèses réécrites. |
| 7. Navigation intuitive | Menu, recherche et filtres fonctionnels, sans accès direct au terrain. | La recherche retrouve des mots des commentaires. L’ancienne adresse Photos ouvre le carnet. La galerie et les articles renvoient à la bonne photo. |
| 8. Cohérence visuelle et structurelle | Identité commune en place. | Le carnet reprend les titres, couleurs, menus et icônes du site. Une bordure or identifie les ajouts documentaires. |
| 9. Découverte pour différents publics | Les filtres sportifs et la galerie facilitaient l’exploration. | Sommaire de cinq vues, lecture continue sans JavaScript, agrandissement, commandes tactiles et clavier, liens vers les dossiers thématiques. |
| 10. Dimension pédagogique et collaborative | Le cadre du BUT et la répartition des apports étaient absents. | Le pied de page et la rubrique Sources présentent l’origine collective. Les ajouts réalisés avec Codex sont identifiés. Aucun nom ni rôle individuel n’a été supposé. |

## Les images et leurs commentaires

La [page Photos d’origine](archives/projet-initial/Photos.html) contient cinq commentaires. Le générateur les lit directement et vérifie l’association avec les fichiers ci-dessous. Le carnet affiche les images entières. Certaines vignettes de la galerie sont recadrées. Les originaux haute définition restent dans les archives. Seules les déclinaisons WebP adaptées à l’écran et dépourvues de métadonnées EXIF sont servies.

| Photo | Original de l’équipe | Ajout éditorial distinct |
| --- | --- | --- |
| [01 · Location](http://127.0.0.1:4173/terrain.html#photo-location) | [louer.jpg](archives/projet-initial/louer.jpg) | Différence entre l’annonce visible et les travaux de reconversion documentés par le [Département](https://seinesaintdenis.fr/actualite/deplacements-amenagement/Village-olympique-derniere-ligne-droite-avant-lheritage/). |
| [02 · Architecture](http://127.0.0.1:4173/terrain.html#photo-quartier) | [bat.jpg](archives/projet-initial/bat.jpg) | L’intérêt supposé des passants reste une interprétation. Aucun entretien ne leur est attribué. |
| [03 · Ombrières](http://127.0.0.1:4173/terrain.html#photo-place) | [filtre.jpg](archives/projet-initial/filtre.jpg) | [Airparif](https://www.airparif.fr/sites/default/files/document_publication/Rapport_Ombri%C3%A8res_village_olympique_2024.pdf#page=18) décrit sept structures ventilées, dont cinq avec épuration. Le motif budgétaire avancé à l’époque reste sans confirmation. |
| [04 · Logements](http://127.0.0.1:4173/terrain.html#photo-village) | [appartement.jpg](archives/projet-initial/appartement.jpg) | Le cliché rend compte des façades et plantations. Il ne suffit pas à établir le taux d’occupation des logements. |
| [05 · Banderole](http://127.0.0.1:4173/terrain.html#photo-route) | [polution.jpg](archives/projet-initial/polution.jpg) | Les chiffres sont attribués à la banderole. Leur portée statistique n’est pas établie par la photographie. |

La [page Impact d’origine](archives/projet-initial/Impact.html) comportait aussi [pollution.png](archives/projet-initial/pollution.png), [arbre.png](archives/projet-initial/arbre.png), [Batiment.png](archives/projet-initial/Batiment.png), [cantine.png](archives/projet-initial/cantine.png) et [piscine.png](archives/projet-initial/piscine.png). Les cinq figurent dans le [dossier Impact](http://127.0.0.1:4173/impact-local.html#dossier) et sous le filtre Impact. Leur crédit renvoie au dossier collectif, sans attribuer la prise de vue à une personne précise. La dernière image montre surtout les abords routiers du Stade de France. Sa légende tient compte de ce qui est visible.

## Correspondance des treize pages d’origine

| Fichier initial | Destination et évolution |
| --- | --- |
| `index.html` | [Accueil](http://127.0.0.1:4173/). Objectif d’information maintenu. Présentation officielle et annonce au futur retirées. |
| `Événements.html` | [Chronologie](http://127.0.0.1:4173/evenements.html). La sélection des disciplines est développée dans le [répertoire](http://127.0.0.1:4173/disciplines.html). |
| `natation.html` | [Natation](http://127.0.0.1:4173/natation.html). Nages, départs, Nanterre et Marchand. L’ancienne médaille d’argent attribuée à Tokyo a été écartée. |
| `gym.html` | [Gymnastique](http://127.0.0.1:4173/gymnastique.html). Bercy, agrès et Simone Biles. Résultats de Paris à la place du palmarès antérieur. |
| `basket.html` | [Basketball](http://127.0.0.1:4173/basketball.html). Durée, tirs et LeBron James complétés par les finales masculine et féminine. |
| `billet.html` | [Billetterie](http://127.0.0.1:4173/billetterie.html). Tarifs en dollars et billet Los Angeles 2028 retirés au profit du bilan réel de Paris. |
| `reseau.html` | [Transports](http://127.0.0.1:4173/transports.html). Réseau francilien, pont et franchissement. Les itinéraires provisoires de 2024 et les annonces de service obsolètes ont été retirés. |
| `infrastructures.html` | [Sites olympiques](http://127.0.0.1:4173/infrastructures.html). Grand Palais, tour Eiffel, Versailles et Stade de France. Le Village est traité dans Héritage. |
| `conservation.html` | [Héritage](http://127.0.0.1:4173/heritage.html). Village, Centre aquatique et Arena porte de la Chapelle. |
| `environnement.html` | [Environnement](http://127.0.0.1:4173/environnement.html). Réemploi, économie circulaire, bilan carbone et ombrières. Les objectifs annoncés de valorisation des déchets n’ont pas été transformés en résultats acquis. |
| `Impact.html` | [Impact local](http://127.0.0.1:4173/impact-local.html). Logements, riverains, Cité du Cinéma, équipements et cinq vues anciennes. Le pont est détaillé dans Transports. |
| `Photos.html` | [Carnet de terrain](http://127.0.0.1:4173/terrain.html). Les cinq commentaires et leurs images sont repris intégralement. La [galerie](http://127.0.0.1:4173/galerie.html) ajoute filtres et visionneuse. |
| `annexe.html` | [Sources et contributions](http://127.0.0.1:4173/sources.html#projet). Les liens généraux cèdent la place à des références précises, aux crédits et à l’explication de la refonte. |

## Ce qui reste uniquement en archive

Le dossier [projet initial](archives/projet-initial/) conserve les 13 fichiers HTML, les 12 feuilles CSS et les 27 médias locaux de la révision Git `8287f1c`. Les [empreintes](archives/empreintes.json) permettent d’en contrôler les 52 fichiers. Les textes hors des cinq commentaires ont été sélectionnés, actualisés ou reformulés. Les pages originales restent disponibles pour toute comparaison.

Sur les 27 médias, 10 servent au carnet et au dossier Impact. Les 17 autres restent dans l’archive. Il s’agit de `A.jpeg`, `basket.jpg`, `curry.gif`, `flamme.jpeg`, `G.jpeg`, `gg.jpg`, `gym.jpg`, `jj.png`, `la28.jpeg`, `leon.jpg`, `Natation1.jpeg`, `natation2.jpeg`, `natation28.jpeg`, `Paris.jpeg`, `Simon.jpeg`, `TB.jpg` et `Z.png`. Les images initialement appelées sur des serveurs tiers ne faisaient pas partie des fichiers du dépôt. Leurs liens subsistent dans l’archive, sans garantie de disponibilité.

Le rendu actuel utilise des composants et une feuille de style partagés. Il ajoute sept photos de Wikimedia Commons et cinq visuels générés explicitement signalés. Aucun de ces visuels générés n’illustre la série de terrain.

## Proposition pour le portfolio

> Dans le cadre de mon BUT Informatique, j’ai participé à la création en équipe d’un site pédagogique sur les Jeux olympiques de Paris 2024. Nous avons travaillé sur les disciplines, les infrastructures et les conséquences des Jeux pour les habitants. Notre visite à Paris et en Seine-Saint-Denis a donné lieu à une série de photographies commentées. Une refonte ultérieure, réalisée avec l’aide de Codex, a modernisé le site et ajouté un carnet interactif, une chronologie, un moteur de recherche et des favoris. Le carnet conserve nos cinq commentaires d’origine et distingue les précisions documentaires ajoutées ensuite.

Cette formulation ne répartit pas les responsabilités individuelles. Le dépôt ne suffit pas à déterminer qui a pris chaque photo, rédigé chaque texte ou développé chaque page.
