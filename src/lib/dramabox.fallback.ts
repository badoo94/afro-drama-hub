import type { DramaEpisode, DramaItem } from "./dramabox.types";

const FALLBACK_VIDEO_URLS = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
];

export const FALLBACK_DRAMAS: DramaItem[] = [
  {
    bookId: "42000022481",
    bookName: "Rejette-Moi, Roi Dragon",
    coverUrl:
      "https://hwztchapter.dramaboxdb.com/data/cppartner/4x2/42x0/420x0/42000022481/42000022481.jpg",
    chapterCount: 50,
    introduction:
      "Une nuit de passion entre Amélie, humaine, et Étienne, le Roi Dragon. Trahi par une fausse prophétie, il la bannit à jamais sans savoir qu'elle porte sa fille. Des années plus tard, elle revient pour sauver son enfant.",
    tags: ["Bébé Secret", "Dragon", "Fantaisie", "Amour Interdit"],
    playCountLabel: "25,3M vues",
    badge: "Top 1",
    isDubbedFr: true,
    cast: ["Amélie Laurent", "Étienne Moreau", "Manon Moreau"],
  },
  {
    bookId: "41000116666",
    bookName: "Liée par Ses Vœux",
    coverUrl:
      "https://hwztchapter.dramaboxdb.com/data/cppartner/4x1/41x0/410x0/41000116666/41000116666.jpg",
    chapterCount: 54,
    introduction:
      "Forcée d'épouser un héritier milliardaire glacial pour sauver l'entreprise familiale, Clara découvre que son mari cache un secret brûlant sur le passé de sa sœur.",
    tags: ["PDG", "Mariage Arrangé", "Romance", "Trahison"],
    playCountLabel: "18,4M vues",
    badge: "Tendance",
    isDubbedFr: true,
    cast: ["Clara Delacroix", "Lucas Valmont"],
  },
  {
    bookId: "41000120412",
    bookName: "L'Héritière Oubliée du Milliardaire",
    coverUrl:
      "https://hwztchapter.dramaboxdb.com/data/cppartner/4x1/41x0/410x0/41000120412/41000120412.jpg",
    chapterCount: 62,
    introduction:
      "Humiliée par sa belle-famille pendant trois ans, Sophie révèle enfin sa véritable identité à la tête du plus grand empire financier d'Europe.",
    tags: ["Vengeance", "Identité Cachée", "Contre-attaque", "Luxe"],
    playCountLabel: "14,9M vues",
    badge: "Nouveau",
    isDubbedFr: true,
    cast: ["Sophie Mercier", "Henri Rochefort"],
  },
  {
    bookId: "41000118905",
    bookName: "Le Mariage Qu'il Voulait",
    coverUrl:
      "https://hwztchapter.dramaboxdb.com/data/cppartner/4x1/41x0/410x0/41000118905/41000118905.jpg",
    chapterCount: 49,
    introduction:
      "Le jour de son mariage, elle remplace sa sœur disparue devant l'autel. Ce qui devait être un contrat d'un an se transforme en passion dévorante.",
    tags: ["Contrat", "Amour après Mariage", "PDG", "Drame"],
    playCountLabel: "11,2M vues",
    badge: "VF",
    isDubbedFr: true,
    cast: ["Camille Girard", "Charles Beaumont"],
  },
  {
    bookId: "41000121088",
    bookName: "Renaissance avec une Fortune",
    coverUrl:
      "https://hwztchapter.dramaboxdb.com/data/cppartner/4x1/41x0/410x0/41000121088/41000121088.jpg",
    chapterCount: 70,
    introduction:
      "Renvoyé dix ans dans le passé après avoir tout perdu, Julien utilise ses souvenirs du futur pour bâtir un empire et protéger celle qu'il a toujours aimée.",
    tags: ["Renaissance", "Contre-attaque", "Affaires", "Action"],
    playCountLabel: "9,8M vues",
    badge: "Populaire",
    isDubbedFr: false,
    cast: ["Julien Fabre", "Élodie Marchand"],
  },
  {
    bookId: "41000119320",
    bookName: "La Fille Cachée de Zeus",
    coverUrl:
      "https://hwztchapter.dramaboxdb.com/data/cppartner/4x1/41x0/410x0/41000119320/41000119320.jpg",
    chapterCount: 56,
    introduction:
      "Chassée du domaine familial et dépouillée de son héritage, Éris revient avec ses jumeaux prodiges pour reprendre ce qui lui appartient de droit.",
    tags: ["Jumeaux", "Romance", "Drame Familial", "Revanche"],
    playCountLabel: "8,6M vues",
    badge: "VF",
    isDubbedFr: true,
    cast: ["Éris Fontaine", "Damien Castel"],
  },
  {
    bookId: "41000122501",
    bookName: "Sous l'Emprise du Patron",
    coverUrl:
      "https://hwztchapter.dramaboxdb.com/data/cppartner/4x1/41x0/410x0/41000122501/41000122501.jpg",
    chapterCount: 45,
    introduction:
      "Assistante discrète le jour, négociatrice redoutable la nuit : lorsque son nouveau directeur découvre son double jeu, la tension monte d'un cran.",
    tags: ["Bureau", "Tension", "PDG", "Romance Moderne"],
    playCountLabel: "7,1M vues",
    badge: "Exclusif",
    isDubbedFr: false,
    cast: ["Léa Chevalier", "Maxime Lefèvre"],
  },
  {
    bookId: "41000123110",
    bookName: "Un Été pour Tout Changer",
    coverUrl:
      "https://hwztchapter.dramaboxdb.com/data/cppartner/4x1/41x0/410x0/41000123110/41000123110.jpg",
    chapterCount: 40,
    introduction:
      "De retour dans sa ville côtière natale, Inès retrouve son premier amour devenu architecte célèbre, prêt à tout pour effacer sept ans de silence.",
    tags: ["Second Amour", "Émotion", "Été", "Doublage VF"],
    playCountLabel: "6,4M vues",
    badge: "Nouveau",
    isDubbedFr: true,
    cast: ["Inès Perrot", "Antoine Delorme"],
  },
];

export function buildFallbackEpisodes(bookId: string, count = 50): DramaEpisode[] {
  return Array.from({ length: count }, (_, idx) => {
    const url = FALLBACK_VIDEO_URLS[idx % FALLBACK_VIDEO_URLS.length]!;
    return {
      chapterId: `${bookId}-ep-${idx + 1}`,
      chapterIndex: idx,
      chapterName: `Épisode ${idx + 1}`,
      isFree: idx < 5,
      videoUrl: url,
      videoUrl540: url,
      videoUrl720: url,
      videoUrl1080: url,
      durationSec: 120 + ((idx * 17) % 65),
    };
  });
}