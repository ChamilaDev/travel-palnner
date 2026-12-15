// Photo credits, listed on /credits. Every photo is from Pexels (free to use under the Pexels license).
// `file` is the original path; the optimiser serves it as <name>-1600.webp, <name>-800.webp and <name>.jpg.
export interface ImageCredit {
  /** Path under public/, e.g. "/images/places/alfama.jpg" */
  file: string
  photographer: string
  source: 'Unsplash' | 'Pexels'
  /** The photo's page on the source site */
  pageUrl: string
}

const pexels = (file: string, photographer: string, slug: string): ImageCredit => ({
  file: `/images/${file}`,
  photographer,
  source: 'Pexels',
  pageUrl: `https://www.pexels.com/photo/${slug}/`,
})

export const IMAGE_CREDITS: ImageCredit[] = [
  // Hero and trips
  pexels('ideas/lisbon-tram.jpg', 'Renato Pereira', 'iconic-lisbon-tram-in-historic-alfama-district-29867649'),
  pexels('hero/porto-riverfront.jpg', 'Alina Skazka', 'townscape-over-the-river-14780360'),
  pexels('trips/lisbon-rooftops.jpg', 'Farnaz Kohankhaki', 'sunlit-lisbon-rooftops-at-sunset-34573068'),

  // Trip ideas
  pexels('ideas/ella-train.jpg', 'Genine Alyssa Pedreno-Andrada', 'brown-train-rail-surrounded-of-green-leaf-tree-2403209'),
  pexels('ideas/kyoto-maples.jpg', 'Natsuko Aoyama', 'the-kiyomizu-temple-during-autumn-in-kyoto-japan-10453082'),
  pexels('ideas/istanbul-ferry.jpg', 'Oktay Köseoğlu', 'sunset-over-istanbul-s-golden-horn-34487078'),
  pexels('ideas/iceland-road.jpg', 'Stephen Leonardi', 'highway-under-a-dramatic-sky-17117929'),
  pexels('ideas/hoi-an-lanterns.jpg', 'Quang Nguyen Vinh', 'asian-women-with-lanterns-against-men-in-boats-on-river-6710902'),

  // Places
  pexels('places/alfama.jpg', 'Amarin Kuenzli', 'photo-of-clothes-hanged-on-balcony-2768377'),
  pexels('places/santa-luzia.jpg', 'Matej Simko', 'cityscape-of-lisbon-19952255'),
  pexels('places/custard-tarts.jpg', 'Kateryna Hnidash', 'delicious-pastel-de-nata-on-elegant-plate-35554378'),
  pexels('places/jeronimos.jpg', 'Andrei C', 'courtyard-of-jeronimos-monastery-in-lisbon-15447103'),
  pexels('places/maat-riverside.jpg', 'Daria Voronkov', '25-of-april-bridge-in-lisbon-14704069'),
  pexels('places/lx-factory.jpg', 'Lisa Fotios', 'people-at-the-street-1753121'),
  pexels('places/senhora-do-monte.jpg', 'Sneha teyoung', 'scenic-lisbon-skyline-at-sunset-36869767'),
  pexels('places/pena-palace.jpg', 'Rockwell branding agency', 'aerial-photography-of-park-and-national-palace-of-pena-9021550'),
  pexels('places/sintra-village.jpg', 'Carel Voorhorst', 'charming-street-scene-in-a-coastal-portuguese-town-33887501'),
  pexels('places/regaleira.jpg', 'ArtHouse Studio', 'stone-initiation-well-at-quinta-da-regaleira-in-portugal-4330132'),
  pexels('places/sao-bento.jpg', 'Beachbumology', 'sao-bento-railway-station-in-porto-20445879'),
  pexels('places/dom-luis-bridge.jpg', 'Matej Simko', 'porto-27832057'),
  pexels('places/bolhao.jpg', 'Mariya Eskina', 'a-market-stall-25955532'),
  pexels('places/river-cruise.jpg', 'Sonny Vermeer', 'the-beautiful-streets-and-architecture-in-porto-portugal-17276771'),
  pexels('places/port-cellar.jpg', 'Laker', 'photograph-of-a-room-filled-with-barrels-5732740'),
  pexels('places/jardim-do-morro.jpg', 'Sergei Gussev', 'porto-at-sunset-16648579'),
  pexels('places/sintra-train.jpg', 'Jules T', 'wide-shot-of-a-train-station-9314258'),
  pexels('places/porto-train.jpg', 'Beyzaa', 'view-of-green-field-from-train-window-15201062'),
  pexels('places/stay-lisbon.jpg', 'Tuğba Kobal Yılmaz', 'a-bedroom-with-a-balcony-15130291'),
  pexels('places/stay-porto.jpg', 'Sonny Vermeer', 'early-morning-view-from-the-douro-river-and-porto-portugal-17847439'),
  pexels('places/fado-dinner.jpg', 'Janko Ferlic', 'wine-bottle-on-brown-wooden-table-3953852'),
  pexels('places/francesinha.jpg', 'Matheus De Moraes Gugelmim', 'francesinha-with-fries-20095784'),
  pexels('places/seafood-rice.jpg', 'Federico P', 'delicious-spanish-seafood-paella-with-lemons-32629172'),
  pexels('places/tins-tiles.jpg', 'Warren Yip', 'colorful-display-of-canned-goods-in-store-shelf-32063427'),
  pexels('places/porto-bookshop.jpg', 'Ivo Rainha', 'top-view-of-library-with-red-stairs-1261180'),
  pexels('places/cascais.jpg', 'Reco Alleyne', 'tranquil-beach-scene-with-fishing-boats-at-sea-32669343'),
  pexels('places/food-hall.jpg', '周赛 王', 'people-inside-a-foodcourt-14075170'),
  pexels('places/tile-museum.jpg', 'ArtHouse Studio', 'azulejo-painted-ceramic-tiles-in-portuguese-city-4330050'),
  pexels('places/tram-28.jpg', 'Miguel A. Ferreira', 'yellow-tram-in-city-street-3452826'),
  pexels('places/surf.jpg', 'Kampus Production', 'back-view-of-a-man-and-a-woman-carrying-their-surfboards-5689769'),
  pexels('places/moorish-castle.jpg', 'Frederico Erthal', 'old-fortress-wall-at-top-of-mountain-3571623'),
  // places/monserrate.jpg: not downloaded yet (see IMAGES.md fallback). Chosen photo:
  // https://unsplash.com/photos/building-near-hedges-iqR0R7mzgpw by Håkon Åreskjold. Add its credit once the file is in place.
]
