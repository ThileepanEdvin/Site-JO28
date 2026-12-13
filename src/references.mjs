import { fieldwork, impactPhotos } from './terrain.mjs'
// Les clés sont aussi les ancres de la bibliographie.
export const sources = {
  dossier: [
    'CIO',
    'Les éditions des Jeux olympiques, fiche Paris 2024',
    'https://stillmed.olympics.com/media/Documents/Olympic-Games/Factsheets/The-Games-of-the-Olympiad.pdf#page=7',
  ],
  bilan: [
    'CIO',
    'Rapport final de Paris 2024, notamment la billetterie p. 34',
    'https://stillmed.olympics.com/media/Documents/Olympic-Games/Paris-2024/2024-12-IOC-final-report-on-Paris-2024.pdf#page=34',
  ],
  programme: [
    'CIO',
    'Programme officiel et répartition des 329 épreuves',
    'https://stillmed.olympics.com/media/Documents/Olympic-Games/Paris-2024/Paris-2024-Event-Programme-FR.pdf',
  ],
  france: [
    'Ministère des Sports',
    'Les médailles françaises à Paris',
    'https://www.sports.gouv.fr/les-medailles-francaises-2942',
  ],
  ouverture: [
    'Ville de Paris',
    'Le parcours de la cérémonie sur la Seine',
    'https://www.paris.fr/pages/la-seine-superstar-de-la-ceremonie-d-ouverture-des-jeux-de-paris-2024-19965',
  ],
  vasque: [
    'Ville de Paris',
    'La vasque des Tuileries en images',
    'https://www.paris.fr/dossiers/la-vasque-olympique-dans-tous-ses-etats-149',
  ],
  nage: [
    'World Aquatics',
    'Palmarès de Léon Marchand, par date et par épreuve',
    'https://www.worldaquatics.com/athletes/1188005/leon-marchand/medals',
  ],
  course: [
    'World Athletics',
    '100 m masculin, chronométrage de la finale',
    'https://worldathletics.org/results/olympic-games/2024/the-xxxiii-olympic-games-7153115/men/100-metres/final/result',
  ],
  gym: [
    'Fédération internationale de gymnastique',
    'Palmarès et feuilles de résultats de Paris 2024',
    'https://www.gymnastics.sport/asset.php?id=fidb_16652#page=11',
  ],
  hommes: [
    'FIBA',
    'Tournoi olympique masculin de basketball',
    'https://www.fiba.basketball/en/events/mens-olympic-basketball-tournament-paris-2024',
  ],
  femmes: [
    'FIBA',
    'Finale féminine, France – États-Unis',
    'https://www.fiba.basketball/en/events/womens-olympic-basketball-tournament-paris-2024/games/122593-FRA-USA',
  ],
  lieux: [
    'Ville de Paris',
    'Les sites olympiques et paralympiques',
    'https://www.paris.fr/pages/les-jeux-olympiques-et-paralympiques-a-paris-8210',
  ],
  mobilite: [
    'Île-de-France Mobilités',
    'Les changements dans les transports franciliens',
    'https://www.iledefrance-mobilites.fr/actualites/jeux-de-paris-2024-heritage-transports-en-commun',
  ],
  solideo: [
    'SOLIDEO',
    'Espaces et équipements publics du Village des athlètes',
    'https://www.ouvrages-olympiques.fr/village-athletes-creation-despaces-equipements-publics-secteurs-universeine-quinconces-belvederes',
  ],
  eau: [
    'Métropole du Grand Paris',
    'Ouverture du Centre aquatique olympique au public',
    'https://metropolegrandparis.fr/fr/actualites/le-centre-aquatique-olympique-metropole-du-grand-paris-est-ouvert',
  ],
  climat: [
    'Commissariat général au développement durable',
    'Évaluation de l’impact carbone des Jeux, 2025',
    'https://www.ecologie.gouv.fr/sites/default/files/publications/impact_carbone_jop2024_rapport_final.pdf#page=14',
  ],
  airparif: [
    'Airparif',
    'Mesures autour des sept ombrières de la place des Athlètes, conclusion p. 18',
    'https://www.airparif.fr/sites/default/files/document_publication/Rapport_Ombri%C3%A8res_village_olympique_2024.pdf#page=18',
  ],
  reconversion: [
    'Département de la Seine-Saint-Denis',
    'La reconversion des appartements et le restaurant de la Cité du Cinéma',
    'https://seinesaintdenis.fr/actualite/deplacements-amenagement/Village-olympique-derniere-ligne-droite-avant-lheritage/',
  ],
  pont: [
    'Ville de L’Île-Saint-Denis',
    'Inauguration du pont Louafi Bouguera',
    'https://www.lile-saint-denis.fr/app/uploads/2024/11/Inauguration-du-pont-Louafi-Bouguera-1.pdf#page=2',
  ],
  passage: [
    'Plaine Commune',
    'Le franchissement urbain Pleyel et sa liaison piétonne',
    'https://plainecommune.fr/fileadmin/user_upload/Portail_Plaine_Commune/ACTUS/ACTU_2024/Dossier_de_presse_-_Franchissement_Urbain_Pleyel_-_Plaine_Commune.pdf',
  ],
  parc: [
    'Château de Versailles',
    'Les épreuves équestres dans le parc de Versailles',
    'https://www.chateauversailles.fr/actualites/vie-domaine/les-epreuves-equestres-au-chateau-versailles',
  ],
  gymnases: [
    'Ville de Paris',
    'Les gymnases de l’Arena de la porte de la Chapelle',
    'https://www.paris.fr/pages/decouvrez-la-future-arena-porte-de-la-chapelle-7833',
  ],
  bois: [
    'Ville de Paris',
    'La seconde vie de la charpente de la piscine Georges-Vallerey',
    'https://www.paris.fr/pages/la-seconde-vie-de-la-charpente-en-bois-de-la-piscine-vallerey-22970',
  ],
  reglesBasket: [
    'FFBB',
    'Règlement du basketball à cinq, articles 8 et 16',
    'https://api.ffbb.com/assets/313f308a-7b3b-4116-b969-882eb9c1d3ea#page=17',
  ],
  james: [
    'FIBA',
    'LeBron James, meilleur joueur du tournoi masculin',
    'https://www.fiba.basketball/en/events/mens-olympic-basketball-tournament-paris-2024/news/lebron-james-mvp-of-the-paris-2024-headlines-the-all-star-five',
  ],
  reglesNage: [
    'Fédération française de natation',
    'Règles de départ et techniques de nage, articles 4 à 9',
    'https://www.ffnatation.fr/sites/default/files/2026-03/FFN-WA-SW-2023-2025-V_2025-06-25%20Def.pdf#page=8',
  ],
}

// Identifiant de l’image, légende, alternative, thème, auteur et licence éventuels.
export const photos = [
  ...fieldwork.map(({ id, title, alt }) => [id, title, alt, 'Terrain']),
  ...impactPhotos.map(({ id, title, alt }) => [id, title, alt, 'Impact']),
  [
    'flamme',
    'La vasque des Tuileries',
    'L’anneau de lumière de la vasque suspendu dans la nuit.',
    'Paris',
    'Daieuxetdailleurs',
    'CC BY 4.0',
  ],
  [
    'biles',
    'Simone Biles à Bercy',
    'Simone Biles assise sur le bord du praticable en justaucorps étoilé.',
    'Sport',
    'Ocoudis',
    'CC0',
  ],
  [
    'stade',
    'La piste violette du Stade de France',
    'La piste d’athlétisme et les tribunes vues depuis le virage.',
    'Sport',
    'Ilan Costica',
    'CC0',
  ],
  [
    'swim',
    'Le bassin de Nanterre',
    'Vue plongeante sur les lignes d’eau de Paris La Défense Arena.',
    'Sport',
    'DarDarCH',
    'CC0',
  ],
  [
    'curry',
    'Stephen Curry et LeBron James',
    'Curry tient le ballon face à ses adversaires, James au centre.',
    'Sport',
    'Clément Bardot',
    'CC BY-SA 4.0',
  ],
  [
    'palais',
    'Le Grand Palais aux couleurs des Jeux',
    'Bannières violettes sur la façade à colonnes du Grand Palais.',
    'Paris',
    'Nicolas22g',
    'CC BY-SA 4.0',
  ],
  [
    'volley',
    'Sur le sable du Champ-de-Mars',
    'Deux équipes féminines de beach-volley face à face devant les tribunes.',
    'Sport',
    'Whoisjohngalt',
    'CC0',
  ],
]
export const originals = {
  biles: 'Simone Biles Paris Olympics.jpg',
  swim: '2024 Swimming at the 2024 Summer Olympics - 2024-07-27 - 3.jpg',
  flamme: '2024 Summer Olympics cauldron by night - Paris - 2024-08-04 - 03.jpg',
  palais: 'Grand Palais - Paris 2024 Olympics venue.jpg',
  volley: 'Womans Beach Volleyball Olympics 2024.jpg',
  stade: 'Stade de France 5 August 2024.jpg',
  curry: 'Curry and James, Team USA, Olympic Games 2024.jpg',
}
export const licences = {
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/deed.fr',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/deed.fr',
}
