/** Data for the globe in chapter 5. Positions are [longitude, latitude]. */

export interface JourneyStep {
  when: string;
  title: string;
  body: string;
  /** Where the date comes from, shown under the step. */
  source: string;
  /** The point the globe turns to face. */
  centre: [number, number];
}

export interface JourneyPlace {
  name: string;
  at: [number, number];
  step: number;
}

export interface JourneyRoute {
  id: string;
  step: number;
  coords: [number, number][];
}

export const STEPS: JourneyStep[] = [
  {
    when: "By 300,000 years ago",
    title: "Everyone is in Africa",
    body: "The oldest known fossils of our species are in Morocco, about 300,000 years old, and others turn up across the continent. For most of human history all of it happened here, among many groups who kept meeting and mixing. Most human variety still lives in Africa.",
    source: "Hublin et al. 2017, Nature 546. Scerri et al. 2018, Trends in Ecology & Evolution 33. Vidal et al. 2022, Nature 601.",
    centre: [22, 4],
  },
  {
    when: "About 70,000 to 50,000 years ago",
    title: "A small group leaves",
    body: "Earlier groups had left Africa and left little trace. The move that counted came now: everyone whose ancestry lies outside Africa descends mostly from it, and carries a sample of the variety that stayed behind. Whether they crossed at the mouth of the Red Sea or through Sinai is not settled.",
    source: "Malaspinas et al. 2016, Nature 538. Pagani et al. 2015, AJHG 96. Iasi et al. 2024, Science 386.",
    centre: [46, 16],
  },
  {
    when: "By about 50,000 years ago, possibly earlier",
    title: "Across South Asia",
    body: "People spread east through the Indian subcontinent and into Southeast Asia. A few fossils in Laos and Sumatra may be older than 60,000 years, which sits awkwardly with the genetic dates. The evidence here is thinner than anywhere else on the route.",
    source: "Freidline et al. 2023, Nature Communications 14. Westaway et al. 2017, Nature 548. Wedage et al. 2019, Nature Communications 10.",
    centre: [78, 18],
  },
  {
    when: "About 65,000 to 50,000 years ago",
    title: "East Asia and Australia",
    body: "The route splits. Some groups move north into East Asia, where a man buried near Beijing 40,000 years ago is already related to people living there today. Others cross open sea to Australia and New Guinea. Whether that crossing was nearer 65,000 or 50,000 years ago is an open argument.",
    source: "Clarkson et al. 2017, Nature 547. Allen & O’Connell 2025. Gandini et al. 2025, Science Advances. Fu et al. 2013, PNAS 110.",
    centre: [118, 6],
  },
  {
    when: "By about 45,000 years ago",
    title: "Into Europe",
    body: "People are in Bulgaria and Germany by 45,000 years ago, living in a cold land already home to Neanderthals. The two had met and had children earlier, somewhere in western Asia, which is why people outside Africa carry a little Neanderthal ancestry. These first Europeans left few descendants.",
    source: "Hublin et al. 2020, Nature 581. Mylopotamitaki et al. 2024, Nature 626. Sümer et al. 2025, Nature 638.",
    centre: [22, 44],
  },
  {
    when: "About 25,000 to 20,000 years ago",
    title: "Beringia",
    body: "With so much water locked in ice, Siberia and Alaska are joined by dry land. People from north-east Asia live there, cut off for thousands of years, before any of them go further.",
    source: "Moreno-Mayar et al. 2018, Nature 553. Clark et al. 2022, PNAS 119.",
    centre: [172, 58],
  },
  {
    when: "About 23,000 to 14,000 years ago",
    title: "The length of the Americas",
    body: "Footprints in New Mexico are dated to between 23,000 and 21,000 years ago. A few thousand years later people have reached the far south of South America, though the date of the best-known early site there, Monte Verde in Chile, was challenged in 2026.",
    source: "Bennett et al. 2021, Science 373. Pigati et al. 2023, Science 382. Surovell et al. 2026, Science.",
    centre: [-88, 8],
  },
  {
    when: "From about 3,000 years ago to about 1300 CE",
    title: "Out across the Pacific",
    body: "Sailors whose ancestors set out from Taiwan reach the open Pacific about 3,000 years ago. Their descendants settle Hawaiʻi, Rapa Nui and finally Aotearoa New Zealand, around 1250 to 1300 CE. The last large empty lands are found only some seven centuries ago.",
    source: "Skoglund et al. 2016, Nature 538. Wilmshurst et al. 2011, PNAS 108. Wilmshurst et al. 2008, PNAS 105.",
    centre: [-172, -8],
  },
];

export const PLACES: JourneyPlace[] = [
  { name: "West Africa", at: [-4, 11], step: 0 },
  { name: "East Africa", at: [37, 4], step: 0 },
  { name: "Southern Africa", at: [24, -27], step: 0 },
  { name: "North Africa", at: [8, 30], step: 0 },
  { name: "Arabia", at: [52, 20], step: 1 },
  { name: "South Asia", at: [78, 17], step: 2 },
  { name: "East Asia", at: [114, 34], step: 3 },
  { name: "Australia", at: [134, -24], step: 3 },
  { name: "Europe", at: [8, 47], step: 4 },
  { name: "Beringia", at: [-170, 65], step: 5 },
  { name: "White Sands", at: [-106.3, 32.8], step: 6 },
  { name: "Monte Verde", at: [-73.2, -41.5], step: 6 },
  { name: "Remote Oceania", at: [-172, -14], step: 7 },
  { name: "Hawaiʻi", at: [-156, 20], step: 7 },
  { name: "Rapa Nui", at: [-109, -27], step: 7 },
  { name: "Aotearoa", at: [174, -40], step: 7 },
];

export const ROUTES: JourneyRoute[] = [
  { id: "leave", step: 1, coords: [[37, 4], [42, 11], [43.5, 12.7], [47, 15], [52, 20]] },
  { id: "south-asia", step: 2, coords: [[52, 20], [58, 24], [64, 25.5], [70, 22], [78, 17]] },
  { id: "east-asia", step: 3, coords: [[78, 17], [88, 22], [98, 18], [106, 22], [114, 34]] },
  {
    id: "sahul",
    step: 3,
    coords: [[98, 18], [101, 6], [106, -6], [116, -8.5], [125, -9.5], [131, -13], [134, -24]],
  },
  { id: "europe", step: 4, coords: [[52, 20], [44, 30], [37, 36], [29, 41], [20, 45], [8, 47]] },
  {
    id: "beringia",
    step: 5,
    coords: [[114, 34], [120, 48], [133, 58], [155, 64], [175, 66], [-170, 65]],
  },
  {
    id: "americas",
    step: 6,
    coords: [
      [-170, 65],
      [-150, 61],
      [-132, 54],
      [-124, 44],
      [-106.3, 32.8],
      [-100, 22],
      [-86, 12],
      [-78, 0],
      [-72, -18],
      [-73.2, -41.5],
    ],
  },
  {
    id: "pacific",
    step: 7,
    coords: [[121, 24], [122, 13], [128, 0], [147, -5], [162, -10], [178, -17], [-172, -14], [-150, -17]],
  },
  { id: "hawaii", step: 7, coords: [[-150, -17], [-152, 2], [-156, 20]] },
  { id: "rapanui", step: 7, coords: [[-150, -17], [-130, -24], [-109, -27]] },
  { id: "aotearoa", step: 7, coords: [[-150, -17], [-170, -28], [174, -40]] },
];
