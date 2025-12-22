// FraternitéMédia - Données Mock

export const featuredNews = {
  id: 1,
  title: "Sommet de l'Union Africaine 2025 : Les dirigeants s'engagent pour l'intégration économique",
  category: "Politique",
  categorySlug: "politique",
  image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=1200&h=675&fit=crop",
  tag: "EN DIRECT",
  tagColor: "live",
  excerpt: "Les chefs d'État africains réunis à Addis-Abeba pour définir les nouvelles orientations du continent.",
  date: "22 décembre 2025",
  author: "Marie Konaté",
  readTime: "8 min"
};

export const breakingNews = [
  { id: 1, title: "Sommet UA 2025", slug: "politique" },
  { id: 2, title: "Économie CEDEAO", slug: "economie" },
  { id: 3, title: "Culture & Arts", slug: "culture" },
  { id: 4, title: "Sports CAN", slug: "sports" },
  { id: 5, title: "Technologie", slug: "tech" }
];

export const articles = [
  {
    id: 2,
    title: "Énergies renouvelables : Le Sénégal inaugure la plus grande centrale solaire d'Afrique de l'Ouest",
    category: "Économie",
    categorySlug: "economie",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=340&fit=crop",
    date: "22 décembre 2025",
    author: "Amadou Diallo",
    readTime: "5 min"
  },
  {
    id: 3,
    title: "Festival Panafricain du Cinéma : Ouagadougou célèbre le 7ème art africain",
    category: "Culture",
    categorySlug: "culture",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=340&fit=crop",
    tag: "Événement",
    date: "22 décembre 2025",
    author: "Fatou Sow",
    readTime: "6 min"
  },
  {
    id: 4,
    title: "Innovation : Une startup kényane révolutionne l'accès à l'eau potable",
    category: "Tech",
    categorySlug: "tech",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=340&fit=crop",
    date: "22 décembre 2025",
    author: "John Mwangi",
    readTime: "4 min"
  },
  {
    id: 5,
    title: "CAN 2025 : La Côte d'Ivoire confirme son statut de favori face au Ghana",
    category: "Sports",
    categorySlug: "sports",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=340&fit=crop",
    tag: "Match",
    date: "22 décembre 2025",
    author: "Ibrahim Touré",
    readTime: "5 min"
  },
  {
    id: 6,
    title: "Santé : Nouveau vaccin contre le paludisme déployé dans 12 pays africains",
    category: "Santé",
    categorySlug: "sante",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&h=340&fit=crop",
    date: "21 décembre 2025",
    author: "Dr. Aïcha Bah",
    readTime: "7 min"
  },
  {
    id: 7,
    title: "Éducation : Le Rwanda atteint 95% de taux d'alphabétisation",
    category: "Société",
    categorySlug: "societe",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=340&fit=crop",
    date: "21 décembre 2025",
    author: "Claire Uwimana",
    readTime: "5 min"
  },
  {
    id: 8,
    title: "Diaspora : Les transferts de fonds atteignent un record historique",
    category: "Économie",
    categorySlug: "economie",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&h=340&fit=crop",
    date: "21 décembre 2025",
    author: "Paul Essomba",
    readTime: "6 min"
  }
];

export const radioPrograms = [
  {
    id: 1,
    title: "Le Grand Journal",
    description: "L'actualité africaine et internationale décryptée par nos experts",
    time: "07:00 - 09:00",
    host: "Mariama Diallo",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=300&h=300&fit=crop",
    isLive: true
  },
  {
    id: 2,
    title: "Afrique Économie",
    description: "Analyses et tendances des marchés africains",
    time: "09:00 - 10:00",
    host: "Moussa Koné",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=300&h=300&fit=crop",
    isLive: false
  },
  {
    id: 3,
    title: "Culture & Vous",
    description: "Musique, arts et patrimoine du continent",
    time: "14:00 - 16:00",
    host: "Amina Traoré",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    isLive: false
  },
  {
    id: 4,
    title: "Sport Africa",
    description: "Toute l'actualité sportive du continent",
    time: "18:00 - 19:00",
    host: "Didier Mensah",
    image: "https://images.unsplash.com/photo-1461896836934- voices-africa?w=300&h=300&fit=crop",
    isLive: false
  }
];

export const tvPrograms = [
  {
    id: 1,
    title: "JT 20H",
    description: "Le journal télévisé de FraternitéMédia",
    time: "20:00 - 20:45",
    category: "Information",
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=600&h=340&fit=crop",
    isLive: false
  },
  {
    id: 2,
    title: "Débat Panafricain",
    description: "Les grands enjeux du continent débattus par des experts",
    time: "21:00 - 22:00",
    category: "Débat",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=340&fit=crop",
    isLive: true
  },
  {
    id: 3,
    title: "Documentaire",
    description: "Découverte des richesses culturelles africaines",
    time: "22:00 - 23:00",
    category: "Documentaire",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&h=340&fit=crop",
    isLive: false
  }
];

export const videos = [
  {
    id: 1,
    title: "Reportage : L'essor de la tech africaine",
    duration: "15:32",
    views: "125K",
    thumbnail: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=340&fit=crop",
    category: "Reportage",
    date: "22 déc. 2025"
  },
  {
    id: 2,
    title: "Interview exclusive : Président de l'UA",
    duration: "28:45",
    views: "89K",
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=340&fit=crop",
    category: "Interview",
    date: "21 déc. 2025"
  },
  {
    id: 3,
    title: "CAN 2025 : Résumé des matchs",
    duration: "12:18",
    views: "234K",
    thumbnail: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=340&fit=crop",
    category: "Sport",
    date: "22 déc. 2025"
  },
  {
    id: 4,
    title: "Cuisine africaine : Recettes traditionnelles",
    duration: "22:10",
    views: "67K",
    thumbnail: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&h=340&fit=crop",
    category: "Culture",
    date: "20 déc. 2025"
  },
  {
    id: 5,
    title: "Musique : Concert live de Youssou N'Dour",
    duration: "45:00",
    views: "312K",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=340&fit=crop",
    category: "Musique",
    date: "19 déc. 2025"
  },
  {
    id: 6,
    title: "Environnement : La Grande Muraille Verte",
    duration: "18:25",
    views: "98K",
    thumbnail: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=340&fit=crop",
    category: "Environnement",
    date: "18 déc. 2025"
  }
];

export const categories = [
  { name: "Actualités", slug: "actualites", icon: "Newspaper" },
  { name: "Politique", slug: "politique", icon: "Landmark" },
  { name: "Économie", slug: "economie", icon: "TrendingUp" },
  { name: "Culture", slug: "culture", icon: "Palette" },
  { name: "Sports", slug: "sports", icon: "Trophy" },
  { name: "Tech", slug: "tech", icon: "Cpu" },
  { name: "Santé", slug: "sante", icon: "Heart" },
  { name: "Société", slug: "societe", icon: "Users" }
];

export const liveStreams = {
  radio: {
    url: "https://stream.radioparadise.com/aac-320",
    name: "Fraternité Radio",
    currentShow: "Le Grand Journal",
    host: "Mariama Diallo"
  },
  tv: {
    url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    name: "Fraternité TV",
    currentShow: "Débat Panafricain",
    isLive: true
  }
};

export const footerData = {
  about: "FraternitéMédia est votre source d'information panafricaine. Nous connectons les peuples à travers une information fiable, engagée et proche des réalités du continent.",
  sections: [
    {
      title: "Navigation",
      links: [
        { name: "Accueil", url: "/" },
        { name: "Actualités", url: "/actualites" },
        { name: "Radio", url: "/radio" },
        { name: "TV", url: "/tv" },
        { name: "Vidéos", url: "/videos" }
      ]
    },
    {
      title: "Rubriques",
      links: [
        { name: "Politique", url: "/category/politique" },
        { name: "Économie", url: "/category/economie" },
        { name: "Culture", url: "/category/culture" },
        { name: "Sports", url: "/category/sports" }
      ]
    },
    {
      title: "À propos",
      links: [
        { name: "Qui sommes-nous", url: "/about" },
        { name: "Contact", url: "/contact" },
        { name: "Carrières", url: "/careers" },
        { name: "Mentions légales", url: "/legal" }
      ]
    }
  ],
  social: [
    { name: "Facebook", url: "#" },
    { name: "Twitter", url: "#" },
    { name: "YouTube", url: "#" },
    { name: "Instagram", url: "#" },
    { name: "LinkedIn", url: "#" }
  ]
};

export const scheduleData = [
  { time: "06:00", program: "Réveil Matin", type: "radio" },
  { time: "07:00", program: "Le Grand Journal", type: "radio", isLive: true },
  { time: "09:00", program: "Afrique Économie", type: "radio" },
  { time: "10:00", program: "Magazine Santé", type: "radio" },
  { time: "12:00", program: "JT Mi-Journée", type: "tv" },
  { time: "14:00", program: "Culture & Vous", type: "radio" },
  { time: "16:00", program: "Jeunesse Connect", type: "radio" },
  { time: "18:00", program: "Sport Africa", type: "radio" },
  { time: "20:00", program: "JT 20H", type: "tv" },
  { time: "21:00", program: "Débat Panafricain", type: "tv", isLive: true },
  { time: "22:00", program: "Documentaire", type: "tv" },
  { time: "23:00", program: "Musique Nuit", type: "radio" }
];