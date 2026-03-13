export interface StaticDestination {
  id: bigint;
  name: string;
  isInternational: boolean;
  description: string;
  image: string;
  country: string;
  emoji: string;
  resorts: string[];
}

export const STATIC_DESTINATIONS: StaticDestination[] = [
  {
    id: 1n,
    name: "Madurai Meenakshi Amman",
    isInternational: false,
    description:
      "The ancient temple city of Madurai, home to the magnificent Meenakshi Amman Temple — one of India's most spectacular Dravidian monuments with towering gopurams adorned with thousands of colorful sculptures. Experience the vibrant street markets, traditional silk sarees, and the divine ambience of this 2500-year-old city.",
    image: "/assets/generated/madurai.dim_800x500.jpg",
    country: "Tamil Nadu, India",
    emoji: "🛕",
    resorts: [
      "Heritage Madurai by ITC",
      "The Gateway Hotel Pasumalai",
      "Courtyard by Marriott Madurai",
      "Fortune Pandiyan Hotel",
      "Regency Madurai Hotel",
      "Hotel Germanus",
    ],
  },
  {
    id: 2n,
    name: "Chennai Marina Beach",
    isInternational: false,
    description:
      "Chennai's iconic Marina Beach stretches 13 km along the Bay of Bengal — the second longest urban beach in the world. Watch spectacular sunrises, enjoy spicy beach snacks, explore the vibrant fishing community, and soak in the energy of India's cultural capital with its mix of colonial architecture and modern dynamism.",
    image: "/assets/generated/chennai.dim_800x500.jpg",
    country: "Tamil Nadu, India",
    emoji: "🏖️",
    resorts: [
      "ITC Grand Chola Chennai",
      "The Leela Palace Chennai",
      "Taj Coromandel",
      "Hyatt Regency Chennai",
      "Le Royal Meridien Chennai",
      "Park Hyatt Chennai",
    ],
  },
  {
    id: 3n,
    name: "Tanjavur Brihadeeswarar",
    isInternational: false,
    description:
      "Tanjavur is the cultural heartland of Tamil Nadu, ruled by the great Chola dynasty. The UNESCO World Heritage Brihadeeswarar Temple stands as a testament to architectural brilliance, rising 66 meters high. Explore royal palaces, ancient bronzes, classical Carnatic music, and the art of Tanjore painting.",
    image: "/assets/generated/tanjavur.dim_800x500.jpg",
    country: "Tamil Nadu, India",
    emoji: "🏛️",
    resorts: [
      "Ideal River View Resort",
      "Sangam Hotel Tanjavur",
      "Hotel Gnanam",
      "Hotel Parisutham",
      "TTDC Hotel Tamil Nadu",
      "GRT Regency Thanjavur",
    ],
  },
  {
    id: 4n,
    name: "Thailand",
    isInternational: true,
    description:
      "Thailand dazzles with golden Buddhist temples, turquoise waters, exotic cuisine, and warm hospitality. From the buzzing streets of Bangkok to the tranquil beaches of Phuket and Koh Samui, Thailand offers an unforgettable blend of ancient spirituality and tropical paradise.",
    image: "/assets/generated/thailand.dim_800x500.jpg",
    country: "Thailand",
    emoji: "🇹🇭",
    resorts: [
      "Mandarin Oriental Bangkok",
      "Anantara Bophut Koh Samui",
      "The Siam Hotel Bangkok",
      "Six Senses Yao Noi",
      "Rosewood Phuket",
      "Amanpuri Phuket",
    ],
  },
  {
    id: 5n,
    name: "Paris",
    isInternational: true,
    description:
      "The City of Light enchants with the Eiffel Tower, world-class art at the Louvre, romantic Seine River cruises, haute cuisine, and iconic Haussmann boulevards. Paris is the epitome of elegance, culture, and timeless style that captivates every traveler.",
    image: "/assets/generated/paris.dim_800x500.jpg",
    country: "France",
    emoji: "🇫🇷",
    resorts: [
      "The Ritz Paris",
      "Le Bristol Paris",
      "Four Seasons Hotel George V",
      "Hotel Plaza Athénée",
      "Mandarin Oriental Paris",
      "Hotel de Crillon",
    ],
  },
  {
    id: 6n,
    name: "London",
    isInternational: true,
    description:
      "London blends centuries of royal history with a cutting-edge modern culture. Visit Buckingham Palace, the Tower of London, world-class museums, West End theatre, and vibrant multicultural neighborhoods. This global metropolis offers unmatched diversity in art, food, and experiences.",
    image: "/assets/generated/london.dim_800x500.jpg",
    country: "United Kingdom",
    emoji: "🇬🇧",
    resorts: [
      "The Savoy London",
      "Claridge's Hotel",
      "The Dorchester London",
      "Mandarin Oriental Hyde Park",
      "The Langham London",
      "Shangri-La The Shard",
    ],
  },
  {
    id: 7n,
    name: "Italy",
    isInternational: true,
    description:
      "Italy is a living museum of art, architecture, and gastronomy. Explore the ruins of Rome, marvel at Venice's canals, admire Renaissance masterpieces in Florence, and relax on the stunning Amalfi Coast. Every corner of Italy offers breathtaking beauty and la dolce vita.",
    image: "/assets/generated/italy.dim_800x500.jpg",
    country: "Italy",
    emoji: "🇮🇹",
    resorts: [
      "Hotel Hassler Roma",
      "Belmond Hotel Cipriani Venice",
      "Il Salviatino Florence",
      "Villa Cimbrone Ravello",
      "Grand Hotel Tremezzo",
      "Belmond Villa San Michele",
    ],
  },
  {
    id: 8n,
    name: "Germany",
    isInternational: true,
    description:
      "Germany offers fairy-tale castles like Neuschwanstein, the Black Forest, Rhine Valley vineyards, vibrant Berlin culture, and world-famous Oktoberfest. A land of engineering excellence and romantic landscapes, Germany rewards travelers with rich history and modern vibrancy.",
    image: "/assets/generated/germany.dim_800x500.jpg",
    country: "Germany",
    emoji: "🇩🇪",
    resorts: [
      "Hotel Adlon Kempinski Berlin",
      "Schlosshotel im Grunewald",
      "Brenners Park-Hotel Baden-Baden",
      "Althoff Seehotel Überfahrt",
      "Hotel Vier Jahreszeiten Munich",
      "Schloss Elmau",
    ],
  },
  {
    id: 9n,
    name: "Japan",
    isInternational: true,
    description:
      "Japan is a seamless fusion of ancient tradition and futuristic innovation. Cherry blossoms in spring, snow-capped Mount Fuji, ancient Kyoto temples, Tokyo's neon-lit streets, and serene Zen gardens create an experience unlike anywhere else on Earth.",
    image: "/assets/generated/japan.dim_800x500.jpg",
    country: "Japan",
    emoji: "🇯🇵",
    resorts: [
      "Aman Tokyo",
      "The Ritz-Carlton Kyoto",
      "Park Hyatt Tokyo",
      "Hoshinoya Tokyo",
      "Gora Kadan Hakone",
      "The Tokyo Station Hotel",
    ],
  },
  {
    id: 10n,
    name: "China",
    isInternational: true,
    description:
      "China's incredible diversity spans the Great Wall, the terracotta warriors of Xi'an, the futuristic skyline of Shanghai, misty karst mountains in Guilin, and the ancient Forbidden City in Beijing. A journey through China is a journey through the living history of civilization.",
    image: "/assets/generated/china.dim_800x500.jpg",
    country: "China",
    emoji: "🇨🇳",
    resorts: [
      "Aman at Summer Palace Beijing",
      "The Peninsula Shanghai",
      "Rosewood Beijing",
      "Four Seasons Hangzhou",
      "Banyan Tree Lijiang",
      "InterContinental Shanghai Wonderland",
    ],
  },
];

export const INR_PER_DAY_PER_PERSON = 1999;
export const USD_RATE = 84; // 1 USD = 84 INR

export function inrToUsd(inr: number): string {
  return (inr / USD_RATE).toFixed(2);
}

export function formatInr(inr: number): string {
  return new Intl.NumberFormat("en-IN").format(inr);
}
