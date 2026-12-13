import { readFileSync } from 'node:fs'

export const archive = 'archives/projet-initial/'

// Les titres, descriptions accessibles et notes sont des ajouts de la refonte.
// Les commentaires et les noms des fichiers proviennent de la page collective.
const notes = [
  {
    id: 'location',
    file: 'louer.jpg',
    title: 'Une fenêtre à louer',
    alt: 'Une pancarte « À louer » sur un immeuble clair aux ouvertures partiellement fermées.',
    context:
      'Le panneau signale une mise en location. Pour comprendre ce qui a changé dans les appartements, le Département décrit la dépose de cloisons et la pose de cuisines après les Jeux.',
    source: 'reconversion',
    related: 'heritage',
  },
  {
    id: 'quartier',
    file: 'bat.jpg',
    title: 'Deux générations de bâtiments',
    alt: 'Un groupe longe un bâtiment industriel, face à une façade récente de l’autre côté de la rue.',
    context:
      'La photo permet de comparer les façades. Le commentaire propose une interprétation de ce que faisaient les passants. Aucun témoignage de leur part n’accompagne cette image.',
    related: 'infrastructures',
  },
  {
    id: 'place',
    file: 'filtre.jpg',
    title: 'Les ombrières de la place',
    alt: 'Des structures métalliques aux larges toits circulaires jalonnent le parvis.',
    context:
      'Airparif a étudié les sept ombrières de la place des Athlètes. Toutes disposaient d’une ventilation et cinq intégraient aussi un épurateur d’air. Le rapport contredit la lecture purement décorative du commentaire initial. Il ne confirme pas l’explication budgétaire.',
    source: 'airparif',
    related: 'environnement',
  },
  {
    id: 'village',
    file: 'appartement.jpg',
    title: 'Au pied du Village',
    alt: 'Des balcons en angle surplombent de jeunes plantations au pied d’un immeuble du Village.',
    context:
      'Les plantations visibles donnent un aperçu du quartier au moment de la visite. La photo ne permet pas de savoir combien de logements étaient alors occupés ni comment les espaces verts ont évolué depuis.',
    source: 'solideo',
    related: 'heritage',
  },
  {
    id: 'route',
    file: 'polution.jpg',
    title: 'La parole des riverains',
    alt: 'Une banderole accrochée à un balcon dénonce le bruit et la pollution près de l’échangeur.',
    context:
      'Les chiffres cités sont ceux de la banderole. Ils expriment l’alerte des riverains. Pour mesurer une évolution du bruit ou de la pollution, il faudrait connaître les lieux, les dates et la méthode de mesure avant et après les travaux.',
    related: 'impact-local',
  },
]

const original = readFileSync(archive + 'Photos.html', 'utf8')
const captions = [
  ...original.matchAll(
    /<img src="([^"]+)"[^>]*>\s*<p class="comment"><strong>Photo (\d+) :<\/strong> ([^<]+)<\/p>/g,
  ),
]
if (captions.length !== notes.length) throw Error('Série photographique incomplète')
export const fieldwork = notes.map((entry, i) => {
  const [, file, number, comment] = captions[i]
  if (file !== entry.file || Number(number) !== i + 1)
    throw Error('Association photo/commentaire incorrecte pour ' + file)
  return { ...entry, number, comment }
})

// Images créditées au dossier d’origine. Aucun photographe individuel n’y était mentionné.
export const impactPhotos = [
  {
    id: 'banderole',
    file: 'pollution.png',
    title: 'La banderole au balcon',
    alt: 'Une seconde vue de la banderole, à droite d’une fenêtre sous un toit en ardoise.',
  },
  {
    id: 'ombrieres',
    file: 'arbre.png',
    title: 'Sous les ombrières',
    alt: 'Vue rapprochée sur les structures circulaires et les bancs du parvis.',
  },
  {
    id: 'immeuble',
    file: 'Batiment.png',
    title: 'La façade du Village',
    alt: 'Une tour vitrée à structure rouge borde une rangée de bâtiments aux balcons clairs.',
  },
  {
    id: 'cinema',
    file: 'cantine.png',
    title: 'La Cité du Cinéma',
    alt: 'La façade industrielle de la Cité du Cinéma et sa grande verrière voûtée.',
  },
  {
    id: 'abords',
    file: 'piscine.png',
    title: 'Les abords du Stade de France',
    alt: 'Une voie routière en contrebas avec le Stade de France en arrière-plan.',
  },
]
export const teamImages = [...fieldwork, ...impactPhotos]
export const fieldPhoto = (id) => fieldwork.find((entry) => entry.id === id)
export function creditFor(id) {
  return fieldPhoto(id) ? 'Équipe de BUT Informatique' : 'Dossier Impact du projet initial'
}
