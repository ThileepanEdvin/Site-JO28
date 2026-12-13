// Sports et épreuves selon le programme du CIO. Les groupes de sports sont éditoriaux.
export const sports = [
  [
    'Athlétisme',
    48,
    'Piste et route',
    'Courses, sauts, lancers, épreuves combinées et marche',
    'athletisme',
  ],
  ['Aviron', 14, 'Eau', 'Du skiff au huit de pointe'],
  ['Badminton', 5, 'Raquette', 'Simples, doubles et double mixte'],
  ['Basketball', 4, 'Collectif', 'Tournois à cinq et à trois', 'basketball'],
  ['Boxe', 13, 'Combat', 'Sept catégories masculines et six féminines'],
  ['Breaking', 2, 'Urbain', 'B-Girls et B-Boys'],
  ['Canoë', 16, 'Eau', 'Sprint et slalom, dont le kayak cross'],
  ['Cyclisme', 22, 'Piste et route', 'BMX, VTT, piste et route'],
  ['Escalade sportive', 4, 'Urbain', 'Vitesse et combiné bloc-difficulté'],
  ['Escrime', 12, 'Combat', 'Épée, fleuret et sabre en individuel et par équipes'],
  ['Football', 2, 'Collectif', 'Tournois féminin et masculin'],
  ['Golf', 2, 'Précision', 'Deux tournois individuels'],
  ['Gymnastique', 18, 'Acrobaties', 'Artistique, rythmique et trampoline', 'gymnastique'],
  ['Haltérophilie', 10, 'Force', 'Cinq catégories par sexe'],
  ['Handball', 2, 'Collectif', 'Tournois féminin et masculin'],
  ['Hockey', 2, 'Collectif', 'Deux tournois sur gazon'],
  ['Judo', 15, 'Combat', 'Quatorze catégories et un tournoi par équipes mixtes'],
  ['Lutte', 18, 'Combat', 'Libre et gréco-romaine'],
  ['Pentathlon moderne', 2, 'Combiné', 'Escrime, natation, équitation, course et tir'],
  ['Rugby à sept', 2, 'Collectif', 'Tournois féminin et masculin'],
  ['Skateboard', 4, 'Urbain', 'Street et park'],
  [
    'Sports aquatiques',
    49,
    'Eau',
    'Natation, eau libre, plongeon, water-polo et natation artistique',
    'natation',
  ],
  ['Sports équestres', 6, 'Équitation', 'Saut d’obstacles, dressage et concours complet'],
  ['Surf', 2, 'Eau', 'Planche courte à Teahupo’o'],
  ['Taekwondo', 8, 'Combat', 'Quatre catégories par sexe'],
  ['Tennis', 5, 'Raquette', 'Simples, doubles et double mixte'],
  ['Tennis de table', 5, 'Raquette', 'Simples, équipes et double mixte'],
  ['Tir', 15, 'Précision', 'Six épreuves par sexe et trois mixtes'],
  ['Tir à l’arc', 5, 'Précision', 'Individuel, équipes et équipes mixtes'],
  ['Triathlon', 3, 'Combiné', 'Deux courses individuelles et un relais mixte'],
  ['Voile', 10, 'Eau', 'Dériveur, planche, kite et multicoque'],
  ['Volleyball', 4, 'Collectif', 'En salle et sur sable'],
]

export const portraits = {
  natation: {
    title: 'Natation',
    photo: 'swim',
    date: '31 juillet',
    location: 'Paris La Défense Arena, Nanterre',
    intro: 'Deux finales, deux nages, deux titres dans la même soirée pour Léon Marchand.',
    stat: '4',
    unit: 'titres individuels pour Léon Marchand',
    sections: [
      [
        'Un bassin sous les tribunes',
        'À Nanterre, les tribunes habituellement tournées vers le rugby surplombaient une piscine de 50 mètres. Chaque aller-retour du 200 m se lisait d’un bout à l’autre de la salle. Le public reprenait son souffle au rythme des coulées du Français.',
      ],
      [
        'Le doublé du 31 juillet',
        'En finale du 200 m papillon, Léon Marchand a touché le mur le premier. Un peu plus tard, il a repris le départ pour le 200 m brasse. En moins d’une soirée, deux gestes très différents lui ont valu deux titres olympiques.',
      ],
      [
        'Les quatre nages, dans quel ordre ?',
        'En individuel, le papillon ouvre la course. Viennent le dos, la brasse, puis la nage libre. Marchand a aussi remporté le 400 m quatre nages le 28 juillet et le 200 m quatre nages le 2 août. Un bronze avec le relais français du 4 × 100 m quatre nages a complété sa collection.',
      ],
      [
        'Reconnaître le départ',
        'Pour le dos, les nageurs attendent dans l’eau, les pieds contre le mur. En brasse, en papillon et en nage libre, ils plongent du plot. En course individuelle de nage libre, le crawl est le choix habituel. En brasse, les bras travaillent ensemble et les pieds se tournent vers l’extérieur au moment de la poussée.',
      ],
    ],
    refs: ['nage', 'programme', 'france', 'reglesNage'],
  },
  athletisme: {
    title: 'Athlétisme',
    photo: 'stade',
    date: '4 août',
    location: 'Stade de France, Saint-Denis',
    intro:
      'Sur la piste violette, cinq millièmes de seconde ont séparé Noah Lyles et Kishane Thompson.',
    stat: '0,005 s',
    unit: 'entre l’or et l’argent du 100 m masculin',
    sections: [
      [
        'Une arrivée à huit de front',
        'Au bout de la ligne droite, aucun bras ne se lève avec certitude. Pour la première fois dans une finale olympique du 100 m masculin, les huit coureurs ont franchi la ligne en moins de dix secondes.',
      ],
      [
        'Deux fois 9 s 79',
        'Le tableau affiche le même temps au centième pour l’Américain Noah Lyles et le Jamaïcain Kishane Thompson. La photo d’arrivée les départage. Le torse de Lyles a franchi la ligne en 9 s 784, celui de Thompson en 9 s 789.',
      ],
      [
        'Au-delà du sprint',
        'Les 48 épreuves d’athlétisme ne se résument pas à la piste. Le programme comprenait aussi les concours de sauts et de lancers, le décathlon, l’heptathlon et les courses sur route, dont un nouveau relais mixte de marche sur la distance du marathon.',
      ],
    ],
    refs: ['course', 'programme'],
  },
  gymnastique: {
    title: 'Gymnastique',
    photo: 'biles',
    date: '1ᵉʳ août',
    location: 'Arena Bercy, Paris',
    intro:
      'À Bercy, Simone Biles a retrouvé le sommet du concours général individuel, huit ans après son titre à Rio.',
    stat: '3',
    unit: 'médailles d’or pour Simone Biles à Paris',
    sections: [
      [
        'Quatre passages pour un titre',
        'Au concours général féminin, le classement additionne les notes au saut, aux barres asymétriques, à la poutre et au sol. Chaque gymnaste doit concilier la difficulté des figures et la précision de leur exécution.',
      ],
      [
        'Biles devant Andrade',
        'Deux jours après sa victoire par équipes avec les États-Unis, Simone Biles a devancé la Brésilienne Rebeca Andrade et sa compatriote Sunisa Lee au concours général. Le 3 août, le saut lui a offert un troisième titre parisien.',
      ],
      [
        'Le dernier mot au sol',
        'Le 5 août, Andrade a pris sa revanche au sol. Biles est montée sur la deuxième marche du podium. Avec cet argent, elle a terminé les Jeux de Paris avec quatre médailles.',
      ],
    ],
    refs: ['gym', 'programme'],
  },
  basketball: {
    title: 'Basketball',
    photo: 'curry',
    date: '10 et 11 août',
    location: 'Arena Bercy, Paris',
    intro:
      'Deux finales France–États-Unis en deux jours. Les Bleus et les Bleues ont tous deux décroché l’argent.',
    stat: '1 point',
    unit: 'd’écart en finale féminine',
    sections: [
      [
        'Le rendez-vous de Bercy',
        'Après les groupes à Villeneuve-d’Ascq, le tournoi à cinq s’est installé à Bercy pour les matchs à élimination directe. Les deux équipes de France y ont retrouvé les États-Unis pour le titre.',
      ],
      [
        'Le samedi de Stephen Curry',
        'Le 10 août, les Américains l’ont emporté 98 à 87. Dans les dernières minutes, Stephen Curry a enchaîné les tirs à trois points et tenu les Français à distance.',
      ],
      [
        'Un pied sur la ligne',
        'Le lendemain, le dernier tir de Gabby Williams est entré au buzzer. Ses pieds touchaient la ligne à trois points. Le panier en valait donc deux. Score final, 67 à 66 pour les Américaines, à un point de la prolongation.',
      ],
      [
        'Compter les points',
        'Un match olympique à cinq se joue en quatre quarts-temps de dix minutes. Un lancer franc vaut un point. Un panier en cours de jeu en rapporte deux, ou trois si le tir part au-delà de la ligne à trois points. Voilà pourquoi quelques centimètres ont compté dans la dernière seconde de la finale féminine.',
      ],
      [
        'LeBron James, le choix de l’équipe',
        'Le projet initial consacrait son portrait de basketteur à LeBron James. À Paris, il a aidé les États-Unis à remporter le tournoi masculin et la FIBA l’a désigné meilleur joueur de la compétition. Sur la photo en haut de page, on le reconnaît à son bandeau blanc et au numéro 6.',
      ],
    ],
    refs: ['hommes', 'femmes', 'programme', 'reglesBasket', 'james'],
  },
}
