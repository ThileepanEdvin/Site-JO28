import { portraits } from './sports.mjs'

export const stories = {
  ...portraits,
  billetterie: {
    title: 'Billetterie',
    photo: 'stade',
    location: 'Tribunes du Stade de France',
    date: 'Archives de 2024',
    intro: 'Les ventes sont closes. Que coûtait une place dans les tribunes des Jeux olympiques ?',
    stat: '+ de 9,5 M',
    unit: 'de billets olympiques vendus',
    sections: [
      [
        'Une place à 24 €',
        'Ce premier tarif a marqué les esprits. D’après le bilan final du Comité international olympique, il concernait un billet olympique vendu sur dix. Les billets de cérémonie et les places des finales très demandées ne se résument donc pas à ce prix d’appel.',
      ],
      [
        'Le seuil des 100 €',
        'Sur cent billets olympiques vendus, 65 coûtaient au plus 100 €. Ce groupe comprend déjà les billets à 24 €. Ce sont des prix par place. Pour une famille, le trajet et parfois une nuit sur place s’ajoutaient au budget.',
      ],
      [
        'En dehors des tribunes',
        'Les courses sur route permettaient de voir passer les athlètes sur des portions accessibles gratuitement. Les sites de célébration proposaient aussi des retransmissions sur écran géant, notamment au parc de la Villette.',
      ],
    ],
    figures: [
      ['À 24 €', 10],
      ['À 100 € ou moins', 65],
    ],
    refs: ['bilan'],
  },
  transports: {
    title: 'Transports',
    photo: 'quartier',
    location: 'Quartier du Village des athlètes',
    date: 'Été 2024',
    intro:
      'Du nord de Saint-Denis à l’aéroport d’Orly, l’été des Jeux a redessiné plusieurs trajets du quotidien.',
    stat: 'Ligne 14',
    unit: 'de Saint-Denis – Pleyel à l’aéroport d’Orly',
    sections: [
      [
        'Un nouveau terminus à Pleyel',
        'En juin 2024, la ligne 14 a atteint Saint-Denis – Pleyel au nord et l’aéroport d’Orly au sud. Elle relie désormais ces deux pôles en passant par le centre de Paris et Bercy, où se jouaient les finales de basketball.',
      ],
      [
        'À l’ouest, le RER E',
        'Avec le prolongement de la ligne entre Haussmann – Saint-Lazare et Nanterre – La Folie, le réseau a gagné une liaison vers La Défense. À proximité, les travées de l’Arena se remplissaient pour les finales de natation.',
      ],
      [
        'Se repérer sur les quais',
        'Les écrans multilingues et les informations sur l’affluence ont facilité les déplacements de visiteurs qui découvraient la région. Ces équipements restent utiles à ceux qui empruntent les mêmes lignes toute l’année.',
      ],
      [
        'Franchir la Seine et les voies ferrées',
        'Deux passages étudiés par l’équipe répondent à deux obstacles différents. Le pont Louafi Bouguera relie Saint-Denis à L’Île-Saint-Denis à pied, à vélo ou en bus. Du côté de la gare de Saint-Denis – Pleyel, le franchissement urbain permet aux piétons de traverser le faisceau de voies ferrées vers le quartier du Landy.',
      ],
    ],
    refs: ['mobilite', 'lieux', 'pont', 'passage'],
  },
  infrastructures: {
    title: 'Sites olympiques',
    photo: 'palais',
    location: 'Grand Palais, Paris',
    date: 'Été 2024',
    intro:
      'Du sable au pied de la tour Eiffel, des pistes sous une verrière et un stade aux portes de Paris.',
    stat: '4',
    unit: 'lieux emblématiques à parcourir',
    sections: [
      [
        'Le Grand Palais',
        'Sous la nef de verre et d’acier, les pistes d’escrime ont accueilli les duels à l’épée, au sabre et au fleuret. Les tapis de taekwondo ont ensuite pris leur place. Deux configurations sportives dans un monument habituellement consacré aux expositions.',
      ],
      [
        'Le stade Tour Eiffel',
        'Le temps des Jeux, des tribunes démontables ont entouré un terrain de beach-volley au Champ-de-Mars. Pendant les Jeux paralympiques, cette même enceinte a accueilli le cécifoot.',
        'volley',
      ],
      [
        'Le Stade de France',
        'À Saint-Denis, le rugby à sept a précédé l’athlétisme sur la pelouse et la piste violette. Le 11 août, les délégations y ont retrouvé le public pour la cérémonie de clôture.',
        'stade',
      ],
      [
        'Le parc du château de Versailles',
        'L’équipe avait aussi choisi de regarder au-delà de Paris. À Versailles, l’Étoile Royale a accueilli les épreuves équestres des Jeux. Le cross du concours complet a conduit les cavaliers à travers le parc. Les athlètes du pentathlon moderne y ont également disputé une partie de leur compétition.',
      ],
    ],
    refs: ['lieux', 'bilan', 'course', 'parc'],
  },
  heritage: {
    title: 'Héritage',
    photo: 'village',
    location: 'Village des athlètes',
    date: 'Après les Jeux',
    intro: 'Quand les délégations sont parties, un nouveau chantier a commencé au nord de Paris.',
    stat: '3',
    unit: 'communes se partagent le Village des athlètes',
    sections: [
      [
        'Du Village au quartier',
        'Saint-Denis, Saint-Ouen-sur-Seine et L’Île-Saint-Denis se partagent le site qui a hébergé les délégations. Les bâtiments avaient été pensés pour une seconde vie. La transformation des chambres en logements et en bureaux a notamment demandé de revoir les cloisons et les espaces communs.',
      ],
      [
        'Entre les façades',
        'Depuis la rue, on remarque les anciens bâtiments industriels autant que les nouveaux balcons. La place accordée aux piétons, les liaisons entre les îlots et les espaces plantés font aussi partie du projet de reconversion.',
        'quartier',
      ],
      [
        'Une piscine ouverte au public',
        'Le 2 juin 2025, le Centre aquatique olympique de Saint-Denis a ouvert au grand public. Après les compétitions de plongeon, de natation artistique et de water-polo, les bassins ont accueilli baigneurs, clubs et scolaires.',
      ],
      [
        'Deux gymnases porte de la Chapelle',
        'Dans le 18ᵉ arrondissement de Paris, l’Arena de la porte de la Chapelle associe une grande salle de compétition à deux gymnases de proximité. Ces espaces permettent aux clubs et aux habitants de pratiquer un sport dans l’enceinte qui a accueilli les Jeux.',
      ],
    ],
    refs: ['solideo', 'eau', 'bilan', 'gymnases'],
  },
  environnement: {
    title: 'Environnement',
    photo: 'place',
    location: 'Espaces publics du Village',
    date: 'Bilan de 2025',
    intro:
      'Le trajet jusqu’aux sites a pesé plus lourd dans le bilan carbone que les compétitions elles-mêmes.',
    stat: '59 %',
    unit: 'des émissions liées à la venue des visiteurs',
    sections: [
      [
        'Ce que mesure le bilan',
        'Le Commissariat général au développement durable a évalué l’empreinte des Jeux olympiques et paralympiques de 2024 à 2,085 millions de tonnes équivalent CO₂. L’estimation couvre notamment les travaux, l’organisation et les déplacements.',
      ],
      [
        'Le poids du voyage',
        'La venue des visiteurs en France ou, pour ceux qui y résident, jusqu’aux sites, représente environ 1,2 million de tonnes équivalent CO₂. Réduire les distances parcourues sur place en métro ou à vélo ne règle donc qu’une partie du problème.',
      ],
      [
        'Construire pour combien de temps ?',
        'Les gradins provisoires du Champ-de-Mars et les logements du Village illustrent deux stratégies. Pour les premiers, le réemploi des matériaux compte. Pour les seconds, la durée de vie du quartier et l’usage réel des bâtiments seront décisifs.',
      ],
      [
        'Du toit de la piscine au mobilier',
        'Que deviennent les matériaux d’un chantier olympique ? L’équipe s’était intéressée au tri des déchets et à l’économie circulaire. À Paris, du bois de l’ancienne charpente de la piscine Georges-Vallerey a servi à fabriquer du mobilier et des panneaux. On peut ainsi garder la matière en usage avant même de devoir la recycler.',
      ],
      [
        'Sur la place des Athlètes',
        'Le gaz à effet de serre comptabilisé dans un bilan carbone et les particules que l’on respire dans la rue posent deux questions différentes. Sur le terrain, les ombrières ont intrigué l’équipe. L’étude d’Airparif permet de confronter la première interprétation des images au fonctionnement des installations.',
      ],
    ],
    figures: [
      ['Venue des visiteurs', 59],
      ['Autres émissions', 41],
    ],
    refs: ['climat', 'solideo', 'bois', 'airparif'],
  },
  'impact-local': {
    title: 'Impact local',
    photo: 'route',
    location: 'Saint-Denis, parole de riverains',
    date: 'Carnet de terrain',
    intro:
      'À hauteur de rue, les transformations du quartier racontent une autre histoire des Jeux.',
    stat: '5',
    unit: 'photographies commentées dans le carnet de l’équipe',
    sections: [
      [
        'Une banderole face à la route',
        'Sur une façade, des habitants interpellent les responsables du nouvel échangeur. Ils évoquent l’air que respirent les enfants et le bruit subi par le voisinage. Les chiffres inscrits sur la banderole expriment leur revendication. La photo seule ne permet pas de vérifier ces mesures.',
      ],
      [
        'Qui habite le Village ?',
        'Un panneau « À louer » marque le passage de l’hébergement sportif au marché résidentiel. Pour juger de la place laissée aux habitants du quartier, il faudrait suivre dans le temps les loyers et les conditions d’accès à ces logements.',
        'location',
      ],
      [
        'La cantine et les cuisines',
        'Pourquoi ajouter des cuisines après le départ des athlètes ? Pendant les Jeux, les délégations partageaient un restaurant installé dans la Cité du Cinéma. Les travaux de reconversion ont ensuite permis d’aménager des cuisines dans les logements. Ces deux lieux étudiés par l’équipe racontent le passage de la vie collective à la vie de quartier.',
      ],
      [
        'Le temps du quotidien',
        'Une gare supplémentaire rapproche Pleyel du centre de Paris. L’ouverture du centre aquatique donne aussi un nouvel usage aux équipements des Jeux. Pour les riverains, les horaires des bassins et le parcours à pied jusqu’à la station comptent autant que la date d’inauguration.',
      ],
    ],
    refs: ['mobilite', 'eau', 'solideo', 'reconversion'],
  },
}

export const pages = {
  index: {
    title: 'Accueil',
    intro:
      'Rétrospective indépendante des Jeux olympiques de Paris 2024. Temps forts, sports, lieux de compétition et héritage en Seine-Saint-Denis.',
  },
  evenements: {
    title: 'Événements',
    intro:
      'De la Seine au Stade de France, huit moments qui ont marqué les Jeux olympiques de Paris 2024.',
  },
  disciplines: {
    title: 'Disciplines',
    intro: 'Quatre récits de compétition et le programme des 32 sports olympiques de Paris 2024.',
  },
  ...stories,
  terrain: {
    title: 'Carnet de terrain',
    intro:
      'Cinq photos prises par notre équipe de BUT Informatique lors de notre visite à Paris et en Seine-Saint-Denis. Nous y racontons ce que nous avons observé autour du Village des athlètes.',
  },
  galerie: {
    title: 'Galerie photo',
    intro:
      'Retrouvez les cinq photos commentées de l’équipe, les cinq images du dossier Impact et sept photographies complémentaires des Jeux.',
  },
  sources: {
    title: 'Sources et crédits',
    intro:
      'Une rétrospective indépendante, sans affiliation avec le CIO ni avec le comité d’organisation de Paris 2024.',
  },
}

export const events = [
  [
    '26 juil.',
    'Cérémonies',
    'La Seine ouvre les Jeux',
    'Les délégations défilent en bateau du pont d’Austerlitz au pont d’Iéna. Aux Tuileries, Marie-José Pérec et Teddy Riner allument la vasque.',
    'flamme',
    'galerie',
  ],
  [
    '28 juil.',
    'Natation',
    'Premier titre pour Marchand',
    'À Nanterre, le Français ouvre sa série de victoires sur le 400 m quatre nages.',
    'swim',
    'natation',
  ],
  [
    '31 juil.',
    'Natation',
    'Deux finales dans une soirée',
    'Léon Marchand décroche l’or en finale du 200 m papillon, puis en finale du 200 m brasse.',
    'swim',
    'natation',
  ],
  [
    '1ᵉʳ août',
    'Gymnastique',
    'Le retour de Simone Biles',
    'Après le titre par équipes, l’Américaine s’impose au concours général individuel à Bercy.',
    'biles',
    'gymnastique',
  ],
  [
    '04 août',
    'Athlétisme',
    'Un sprint au millième',
    'Au terme du 100 m masculin, la photo d’arrivée départage Noah Lyles et Kishane Thompson.',
    'stade',
    'athletisme',
  ],
  [
    '10 août',
    'Basketball',
    'Les Bleus face à Curry',
    'Les États-Unis battent la France 98 à 87 en finale masculine à Bercy.',
    'curry',
    'basketball',
  ],
  [
    '11 août',
    'Basketball',
    'Une finale à un point',
    'Le dernier panier de Gabby Williams ramène la France à un seul point des Américaines. Les Bleues terminent en argent.',
    null,
    'basketball',
  ],
  [
    '11 août',
    'Cérémonies',
    'La dernière soirée à Saint-Denis',
    'Les athlètes se retrouvent au Stade de France pour la clôture. Paris passe le relais à Los Angeles, ville hôte de la prochaine édition d’été.',
    'stade',
    'infrastructures',
  ],
]

export const sections = {
  'Les Jeux': ['evenements', 'infrastructures', 'billetterie', 'transports'],
  Disciplines: ['disciplines', ...Object.keys(portraits)],
  Héritage: ['heritage', 'environnement', 'impact-local'],
  Archives: ['terrain', 'galerie', 'sources'],
}

export const slides = [
  [
    'seine',
    'Paris 2024',
    '26 juillet — 11 août 2024',
    'Revivez les moments forts, les exploits et l’héritage des Jeux olympiques de Paris 2024.',
    'Explorer les Jeux',
    'evenements',
    'La Seine, Paris',
  ],
  [
    'swim',
    'Nanterre',
    '31 juillet 2024',
    'Dans le bassin de Paris La Défense Arena, Léon Marchand a remporté deux titres en une seule soirée.',
    'Revivre le doublé',
    'natation',
    'Paris La Défense Arena',
  ],
  [
    'stade',
    'Le sprint',
    '4 août 2024',
    'Cinq millièmes de seconde ont décidé du titre olympique sur la ligne droite du Stade de France.',
    'Voir la finale en détail',
    'athletisme',
    'Stade de France, Saint-Denis',
  ],
  [
    'palais',
    'Les sites',
    'Été 2024',
    'Des pistes d’escrime du Grand Palais au sable du Champ-de-Mars, découvrez la ville transformée par les Jeux.',
    'Parcourir les sites',
    'infrastructures',
    'Grand Palais, Paris',
  ],
]
