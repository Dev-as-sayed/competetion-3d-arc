// data/dynasties.js
export const dynasties = [
  {
    id: "tang",
    name: "Tang Dynasty",
    chineseName: "唐朝",
    region: "Asia",
    period: "618–907 CE",
    duration: 289,
    description:
      "The golden age of Chinese civilization, renowned for poetry, art, and the thriving Silk Road trade.",
    achievements: [
      "Poetry Golden Age (Li Bai, Du Fu)",
      "Silk Road Expansion",
      "Block Printing Invention",
    ],
    rulers: ["Emperor Taizong", "Empress Wu Zetian", "Emperor Xuanzong"],
    capital: "Chang'an (Xi'an)",
    founder: "Li Yuan (Emperor Gaozu)",
    government: "Imperial Bureaucracy",
    territory: "5.4 million km²",
    population: "80 million",
    historicalContext:
      "The Tang Dynasty represented China's cosmopolitan zenith, where foreign ideas, religions, and trade flourished alongside classical Chinese culture.",
    examples: [
      {
        title: "Silk Road Golden Era",
        description:
          "Chang'an became the world's largest city with over 1 million residents, hosting merchants from Persia, Arabia, and beyond.",
        year: "7th-8th Century",
        image:
          "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
        location: {
          name: "Chang'an",
          coordinates: { lat: 34.3416, lng: 108.9398 },
          modernCountry: "China",
          description: "Modern-day Xi'an, Shaanxi Province",
        },
      },
      {
        title: "Poetry Renaissance",
        description:
          "Over 48,000 poems by 2,200 poets survive from this era, including masterpieces by Li Bai and Du Fu.",
        year: "701-762 CE",
        image:
          "https://images.unsplash.com/photo-1455885661740-29cbf08a42fa?w=800&h=600&fit=crop",
        location: {
          name: "Sichuan",
          coordinates: { lat: 30.5728, lng: 104.0668 },
          modernCountry: "China",
          description: "Birthplace region associated with Li Bai",
        },
      },
      {
        title: "Empress Wu Zetian's Reign",
        description:
          "The only woman to assume the title of Empress Regnant, she expanded territory and reformed the examination system.",
        year: "690-705 CE",
        image:
          "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=600&fit=crop",
        location: {
          name: "Luoyang",
          coordinates: { lat: 34.6197, lng: 112.454 },
          modernCountry: "China",
          description: "Eastern capital during Wu Zetian's reign",
        },
      },
    ],
  },
  {
    id: "song",
    name: "Song Dynasty",
    chineseName: "宋朝",
    region: "Asia",
    period: "960–1279 CE",
    duration: 319,
    description:
      "An era of technological innovation and economic prosperity, inventing gunpowder, the compass, and movable type printing.",
    achievements: [
      "Movable Type Printing",
      "Compass Navigation",
      "Gunpowder Weapons",
    ],
    rulers: ["Emperor Taizu", "Emperor Huizong", "Emperor Gaozong"],
    capital: "Kaifeng / Hangzhou",
    founder: "Zhao Kuangyin (Emperor Taizu)",
    government: "Civil Service Meritocracy",
    territory: "3 million km²",
    population: "120 million",
    historicalContext:
      "The Song Dynasty saw unprecedented economic growth, urban development, and scientific advancement despite military pressures from the north.",
    examples: [
      {
        title: "Movable Type Revolution",
        description:
          "Bi Sheng invented movable type printing around 1040 CE, centuries before Gutenberg.",
        year: "1040 CE",
        image:
          "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&h=600&fit=crop",
        location: {
          name: "Hangzhou",
          coordinates: { lat: 30.2741, lng: 120.1551 },
          modernCountry: "China",
          description: "Southern Song capital and cultural center",
        },
      },
      {
        title: "Maritime Trade Expansion",
        description:
          "Song merchants dominated Asian maritime trade, with ships carrying 500+ passengers across the Indian Ocean.",
        year: "11th-13th Century",
        image:
          "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800&h=600&fit=crop",
        location: {
          name: "Quanzhou",
          coordinates: { lat: 24.8741, lng: 118.676 },
          modernCountry: "China",
          description: "Major Song Dynasty port city",
        },
      },
      {
        title: "Paper Money Introduction",
        description:
          "The world's first government-issued paper currency (Jiaozi) revolutionized commerce.",
        year: "1024 CE",
        image:
          "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
        location: {
          name: "Chengdu",
          coordinates: { lat: 30.5728, lng: 104.0668 },
          modernCountry: "China",
          description: "Where the first paper money was issued",
        },
      },
    ],
  },
  {
    id: "yuan",
    name: "Yuan Dynasty",
    chineseName: "元朝",
    region: "Asia",
    period: "1271–1368 CE",
    duration: 97,
    description:
      "The Mongol-ruled dynasty that united China under Kublai Khan, connecting East and West through the Pax Mongolica.",
    achievements: [
      "Grand Canal Extension",
      "Beijing as Capital",
      "East-West Cultural Exchange",
    ],
    rulers: ["Kublai Khan", "Temür Khan", "Toghon Temür"],
    capital: "Khanbaliq (Beijing)",
    founder: "Kublai Khan",
    government: "Mongol Khanate",
    territory: "11 million km²",
    population: "85 million",
    historicalContext:
      "The Yuan Dynasty facilitated unprecedented cultural exchange between China and the Western world, hosting Marco Polo and expanding trade routes.",
    examples: [
      {
        title: "Marco Polo's Journey",
        description:
          "The Venetian explorer served at Kublai Khan's court for 17 years, documenting Chinese civilization for Europe.",
        year: "1275-1292 CE",
        image:
          "https://images.unsplash.com/photo-1513415277900-a62401e19be4?w=800&h=600&fit=crop",
        location: {
          name: "Khanbaliq",
          coordinates: { lat: 39.9042, lng: 116.4074 },
          modernCountry: "China",
          description: "Modern-day Beijing, capital of Yuan Dynasty",
        },
      },
      {
        title: "Beijing's Foundation",
        description:
          "Kublai Khan established Khanbaliq (modern Beijing) as the capital, designing the city layout still visible today.",
        year: "1271 CE",
        image:
          "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
        location: {
          name: "Beijing",
          coordinates: { lat: 39.9042, lng: 116.4074 },
          modernCountry: "China",
          description: "Capital city layout established by Kublai Khan",
        },
      },
      {
        title: "Yuan Drama Flourishing",
        description:
          "Chinese opera (Zaju) reached its peak with masterpieces like 'The Romance of the Western Chamber'.",
        year: "13th-14th Century",
        image:
          "https://images.unsplash.com/photo-1545048702-79362596cdc9?w=800&h=600&fit=crop",
        location: {
          name: "Dadu",
          coordinates: { lat: 39.9042, lng: 116.4074 },
          modernCountry: "China",
          description: "Cultural center of Yuan Dynasty opera",
        },
      },
    ],
  },
  {
    id: "ming",
    name: "Ming Dynasty",
    chineseName: "明朝",
    region: "Asia",
    period: "1368–1644 CE",
    duration: 276,
    description:
      "The dynasty that built the Forbidden City, completed the Great Wall, and launched Zheng He's treasure fleet voyages.",
    achievements: [
      "Forbidden City Construction",
      "Great Wall Completion",
      "Zheng He's Voyages",
    ],
    rulers: ["Hongwu Emperor", "Yongle Emperor", "Wanli Emperor"],
    capital: "Nanjing / Beijing",
    founder: "Zhu Yuanzhang (Hongwu Emperor)",
    government: "Autocratic Monarchy",
    territory: "6.5 million km²",
    population: "200 million",
    historicalContext:
      "The Ming Dynasty restored Han Chinese rule and created iconic cultural landmarks while establishing a powerful naval presence across Asia and Africa.",
    examples: [
      {
        title: "Zheng He's Treasure Voyages",
        description:
          "Admiral Zheng He commanded fleets of 300 ships reaching Africa, 60 years before European exploration.",
        year: "1405-1433 CE",
        image:
          "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&h=600&fit=crop",
        location: {
          name: "Nanjing",
          coordinates: { lat: 32.0603, lng: 118.7969 },
          modernCountry: "China",
          description: "Treasure Fleet shipyard location",
        },
      },
      {
        title: "Forbidden City Completion",
        description:
          "Over 1 million workers built the 980-building palace complex over 14 years.",
        year: "1406-1420 CE",
        image:
          "https://images.unsplash.com/photo-1584450150050-4b9bdbd51e16?w=800&h=600&fit=crop",
        location: {
          name: "Beijing",
          coordinates: { lat: 39.9163, lng: 116.3972 },
          modernCountry: "China",
          description: "Forbidden City, Beijing",
        },
      },
      {
        title: "Great Wall Reconstruction",
        description:
          "The Ming rebuilt and extended the Great Wall to its current form, spanning 8,850 kilometers.",
        year: "1474-1644 CE",
        image:
          "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
        location: {
          name: "Badaling",
          coordinates: { lat: 40.3577, lng: 116.0116 },
          modernCountry: "China",
          description: "Most visited section of the Great Wall",
        },
      },
    ],
  },
  {
    id: "qing",
    name: "Qing Dynasty",
    chineseName: "清朝",
    region: "Asia",
    period: "1644–1912 CE",
    duration: 268,
    description:
      "China's last imperial dynasty, expanding territory to its greatest extent while facing modernization challenges.",
    achievements: [
      "Territorial Expansion",
      "Kangxi Dictionary",
      "Summer Palace Construction",
    ],
    rulers: ["Kangxi Emperor", "Qianlong Emperor", "Empress Dowager Cixi"],
    capital: "Beijing",
    founder: "Nurhaci / Shunzhi Emperor",
    government: "Manchu Imperial Rule",
    territory: "14.7 million km²",
    population: "450 million",
    historicalContext:
      "The Qing Dynasty was China's largest and last imperial dynasty, presiding over both unprecedented prosperity and the tumultuous end of imperial rule.",
    examples: [
      {
        title: "Kangxi's Golden Age",
        description:
          "The Kangxi Emperor reigned for 61 years, the longest in Chinese history, tripling the empire's territory.",
        year: "1661-1722 CE",
        image:
          "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800&h=600&fit=crop",
        location: {
          name: "Beijing",
          coordinates: { lat: 39.9042, lng: 116.4074 },
          modernCountry: "China",
          description: "Imperial Palace, Forbidden City",
        },
      },
      {
        title: "Complete Library of Four Treasures",
        description:
          "The Siku Quanshu preserved 3,462 texts in the world's largest book collection project.",
        year: "1773-1782 CE",
        image:
          "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=600&fit=crop",
        location: {
          name: "Beijing",
          coordinates: { lat: 39.9163, lng: 116.3972 },
          modernCountry: "China",
          description: "Imperial Library, Forbidden City",
        },
      },
      {
        title: "Old Summer Palace",
        description:
          "The Yuanmingyuan, called 'Garden of Perfect Brightness,' was the crown jewel of Chinese imperial gardens.",
        year: "1707-1860 CE",
        image:
          "https://images.unsplash.com/photo-1584450150050-4b9bdbd51e16?w=800&h=600&fit=crop",
        location: {
          name: "Old Summer Palace",
          coordinates: { lat: 39.9975, lng: 116.2875 },
          modernCountry: "China",
          description: "Northwest Beijing",
        },
      },
    ],
  },
];

// Helper functions
export const getDynastyById = (id) => {
  return dynasties.find((dynasty) => dynasty.id === id);
};

export const getDynastiesByRegion = (region) => {
  return dynasties.filter((dynasty) => dynasty.region === region);
};

export const getRandomDynasty = () => {
  return dynasties[Math.floor(Math.random() * dynasties.length)];
};

export const getDynastyExamples = (dynastyId) => {
  const dynasty = getDynastyById(dynastyId);
  return dynasty?.examples || [];
};
