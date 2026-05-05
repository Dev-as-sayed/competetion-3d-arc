import { Hero } from "@/components/hero";
import { DynastyGrid } from "@/components/sections/dynasty-grid";
import { Timeline } from "@/components/sections/timeline";
import { RulerSpotlight } from "@/components/sections/ruler-spotlight";
import { LegacySection } from "@/components/sections/legacy-section";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { Navbar } from "@/components/navbar";
import { EarthBackground } from "@/components/earth-background";
import { dynasties } from "@/lib/dynasties";

// Chinese Dynasty data with 3 examples each (including images)

// Timeline events - 3 events per dynasty (15 total)
const timelineEvents = [
  // Tang Dynasty Events
  {
    year: "618 CE",
    title: "Tang Dynasty Founded",
    description:
      "Li Yuan establishes the Tang Dynasty after the collapse of the Sui, beginning China's golden age.",
    fullDescription:
      "Li Yuan (Emperor Gaozu) founded the Tang Dynasty in 618 CE after overthrowing the short-lived Sui Dynasty. His son, Li Shimin (Emperor Taizong), would go on to create one of history's most prosperous and culturally vibrant empires.",
    keyTakeaways:
      "The Tang established a model of cosmopolitan governance that welcomed foreign ideas, religions, and peoples into Chinese civilization.",
    category: "Golden Age",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=600&fit=crop",
  },
  {
    year: "690 CE",
    title: "Empress Wu Zetian's Reign",
    description:
      "China's only female emperor assumes power, reforming government and expanding territory.",
    fullDescription:
      "Wu Zetian became the only woman in Chinese history to assume the title of Empress Regnant, ruling the Tang Dynasty (renamed Zhou) for 15 years. She reformed the civil examination system to promote merit over aristocratic birth.",
    keyTakeaways:
      "Her reign proved that capable leadership transcended gender, though later Confucian historians would criticize her rule.",
    category: "Golden Age",
    image:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
  },
  {
    year: "755 CE",
    title: "An Lushan Rebellion",
    description:
      "A devastating civil war marks the decline of Tang power despite eventual recovery.",
    fullDescription:
      "General An Lushan's rebellion against Emperor Xuanzong caused approximately 36 million deaths and permanently weakened the Tang Dynasty. Though the rebellion was eventually suppressed, the Tang never fully recovered its former glory.",
    keyTakeaways:
      "This rebellion demonstrated how military overextension and political complacency could destroy even the mightiest empires.",
    category: "Golden Age",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&h=600&fit=crop",
  },
  // Song Dynasty Events
  {
    year: "960 CE",
    title: "Song Dynasty Established",
    description:
      "General Zhao Kuangyin unifies China, ushering in an era of economic and technological revolution.",
    fullDescription:
      "Zhao Kuangyin (Emperor Taizu) founded the Song Dynasty through a bloodless coup, then peacefully reunified China. He prioritized civil administration over military expansion, creating unprecedented economic growth.",
    keyTakeaways:
      "The Song proved that economic power and cultural achievement could flourish even without military dominance.",
    category: "Innovation",
    image:
      "https://images.unsplash.com/photo-1455885661740-29cbf08a42fa?w=800&h=600&fit=crop",
  },
  {
    year: "1040 CE",
    title: "Movable Type Printing Invented",
    description:
      "Bi Sheng creates movable type printing, revolutionizing information sharing 400 years before Gutenberg.",
    fullDescription:
      "Artisan Bi Sheng invented movable type printing using ceramic characters, allowing for faster and more flexible book production. This technology would eventually spread to Korea, Japan, and later inspire European printing innovations.",
    keyTakeaways:
      "This invention democratized knowledge and laid the groundwork for mass literacy and education.",
    category: "Innovation",
    image:
      "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&h=600&fit=crop",
  },
  {
    year: "1127 CE",
    title: "Southern Song Begins",
    description:
      "The Jin invasion forces the Song court south, creating the Southern Song Dynasty in Hangzhou.",
    fullDescription:
      "When Jurchen Jin forces captured the Song capital Kaifeng and the emperor, the remaining Song court fled south and established a new capital at Hangzhou, beginning the Southern Song period that would see continued cultural and economic flourishing.",
    keyTakeaways:
      "Adaptation and resilience allowed Song civilization to continue thriving despite military defeats.",
    category: "Innovation",
    image:
      "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800&h=600&fit=crop",
  },
  // Yuan Dynasty Events
  {
    year: "1271 CE",
    title: "Yuan Dynasty Proclaimed",
    description:
      "Kublai Khan declares the Yuan Dynasty, uniting China under Mongol rule.",
    fullDescription:
      "Kublai Khan, grandson of Genghis Khan, proclaimed the Yuan Dynasty in 1271, choosing a Chinese dynastic name to legitimize Mongol rule over China. He established Beijing (Khanbaliq) as his capital.",
    keyTakeaways:
      "The Yuan demonstrated that foreign rulers could adopt and preserve Chinese civilization while integrating it into a global empire.",
    category: "Empire Expansion",
    image:
      "https://images.unsplash.com/photo-1513415277900-a62401e19be4?w=800&h=600&fit=crop",
  },
  {
    year: "1275 CE",
    title: "Marco Polo Arrives",
    description:
      "The Venetian explorer reaches Kublai Khan's court, beginning 17 years of service and documentation.",
    fullDescription:
      "Marco Polo arrived at the court of Kublai Khan and spent 17 years in service to the Mongol emperor. His detailed accounts of Chinese civilization astonished medieval Europe and inspired future explorers.",
    keyTakeaways:
      "This cultural exchange proved that the world was interconnected long before the modern era of globalization.",
    category: "Empire Expansion",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&h=600&fit=crop",
  },
  {
    year: "1368 CE",
    title: "Yuan Dynasty Falls",
    description:
      "Zhu Yuanzhang leads a peasant rebellion that overthrows Mongol rule and establishes the Ming Dynasty.",
    fullDescription:
      "After years of famine, floods, and peasant rebellions, Zhu Yuanzhang—a former Buddhist monk and beggar—defeated the Mongol forces and drove them back to the steppes, establishing the Ming Dynasty.",
    keyTakeaways:
      "The fall of the Yuan showed that even the mightiest empires could be overthrown by determined popular movements.",
    category: "Empire Expansion",
    image:
      "https://images.unsplash.com/photo-1545048702-79362596cdc9?w=800&h=600&fit=crop",
  },
  // Ming Dynasty Events
  {
    year: "1405 CE",
    title: "Zheng He's First Voyage",
    description:
      "Admiral Zheng He launches the first of seven treasure voyages, projecting Chinese power across the Indian Ocean.",
    fullDescription:
      "The Yongle Emperor commissioned Admiral Zheng He to lead a massive fleet of 317 ships and 28,000 crew on diplomatic missions reaching Southeast Asia, India, Arabia, and East Africa. These expeditions demonstrated Chinese naval supremacy.",
    keyTakeaways:
      "China possessed the capability for global maritime expansion but chose diplomacy over colonization.",
    category: "Exploration",
    image:
      "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&h=600&fit=crop",
  },
  {
    year: "1420 CE",
    title: "Forbidden City Completed",
    description:
      "The world's largest palace complex opens as the Ming imperial residence in Beijing.",
    fullDescription:
      "After 14 years of construction involving over one million workers, the Forbidden City was completed with 980 buildings across 180 acres. It would serve as the home of 24 emperors across the Ming and Qing dynasties.",
    keyTakeaways:
      "The Forbidden City embodied Chinese concepts of cosmic order, with the emperor at the center of the universe.",
    category: "Exploration",
    image:
      "https://images.unsplash.com/photo-1584450150050-4b9bdbd51e16?w=800&h=600&fit=crop",
  },
  {
    year: "1644 CE",
    title: "Ming Dynasty Falls",
    description:
      "Li Zicheng's rebellion captures Beijing as the last Ming emperor dies, ending the dynasty.",
    fullDescription:
      "Rebel leader Li Zicheng captured Beijing, causing the Chongzhen Emperor to hang himself on Coal Hill behind the Forbidden City. The Ming general Wu Sangui then invited Manchu forces through the Great Wall to defeat the rebels.",
    keyTakeaways:
      "Internal rebellion and external invasion combined to end one of China's most culturally significant dynasties.",
    category: "Exploration",
    image:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
  },
  // Qing Dynasty Events
  {
    year: "1661 CE",
    title: "Kangxi Emperor's Reign Begins",
    description:
      "The Kangxi Emperor begins his 61-year reign, the longest in Chinese history.",
    fullDescription:
      "The Kangxi Emperor ascended the throne at age 7 and would reign for 61 years, consolidating Qing rule over China, conquering Taiwan and Tibet, and presiding over a cultural and intellectual renaissance.",
    keyTakeaways:
      "Effective long-term governance allowed the Qing to solidify control and expand Chinese territory to its greatest extent.",
    category: "Last Dynasty",
    image:
      "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800&h=600&fit=crop",
  },
  {
    year: "1793 CE",
    title: "Macartney Mission",
    description:
      "Britain's diplomatic mission to open trade fails when Qianlong Emperor rejects Western demands.",
    fullDescription:
      "Lord Macartney's British diplomatic mission sought to establish trade relations with the Qing Empire. Emperor Qianlong famously dismissed the request, stating 'We possess all things and have no use for your country's manufactures.'",
    keyTakeaways:
      "This missed opportunity for dialogue foreshadowed the conflicts that would devastate China in the 19th century.",
    category: "Last Dynasty",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=600&fit=crop",
  },
  {
    year: "1912 CE",
    title: "Qing Dynasty Ends",
    description:
      "The Xinhai Revolution forces the last emperor to abdicate, ending 2,000 years of imperial rule.",
    fullDescription:
      "Following the Wuchang Uprising and the Xinhai Revolution, the 6-year-old Puyi—the last Qing emperor—abdicated on February 12, 1912, ending over 2,000 years of Chinese imperial history.",
    keyTakeaways:
      "The end of imperial China marked the beginning of a century of transformation and revolution.",
    category: "Last Dynasty",
    image:
      "https://images.unsplash.com/photo-1584450150050-4b9bdbd51e16?w=800&h=600&fit=crop",
  },
];

// Rulers data - Notable rulers from each dynasty
const rulers = [
  {
    name: "Emperor Taizong",
    chineseName: "唐太宗",
    title: "Second Emperor of Tang",
    dynasty: "Tang Dynasty",
    reign: "626-649 CE",
    quote:
      "With bronze as a mirror, one can correct one's appearance; with history as a mirror, one can understand the rise and fall of a state.",
    achievement1:
      "Created the most prosperous period of the Tang through wise governance",
    achievement2:
      "Established the equal-field system and reformed the civil examination",
    achievement3:
      "Welcomed Buddhism, Islam, and Christianity into Chinese society",
    stats: { years: "23", battles: "10", reforms: "25" },
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=600&fit=crop",
  },
  {
    name: "Empress Wu Zetian",
    chineseName: "武则天",
    title: "Only Female Emperor of China",
    dynasty: "Tang/Zhou Dynasty",
    reign: "690-705 CE",
    quote:
      "The empress should be like the moon, reflecting the brilliance of the emperor.",
    achievement1:
      "Reformed the civil service examination to promote merit over aristocracy",
    achievement2: "Expanded Tang territory into Central Asia and Korea",
    achievement3: "Patronized Buddhism and commissioned the Longmen Grottoes",
    stats: { years: "15", battles: "6", reforms: "18" },
    image:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
  },
  {
    name: "Emperor Huizong",
    chineseName: "宋徽宗",
    title: "Artist Emperor of Song",
    dynasty: "Song Dynasty",
    reign: "1100-1126 CE",
    quote:
      "In painting, one must first learn the spirit, then capture the form.",
    achievement1:
      "Created the Slender Gold calligraphy style still admired today",
    achievement2:
      "Established the imperial painting academy and art collection",
    achievement3:
      "Patronized the arts, ceramics, and garden design to new heights",
    stats: { years: "26", battles: "0", reforms: "12" },
    image:
      "https://images.unsplash.com/photo-1455885661740-29cbf08a42fa?w=800&h=600&fit=crop",
  },
  {
    name: "Kublai Khan",
    chineseName: "忽必烈",
    title: "Founder of Yuan Dynasty",
    dynasty: "Yuan Dynasty",
    reign: "1260-1294 CE",
    quote:
      "I have conquered empires on horseback, but I have always governed them from a throne.",
    achievement1:
      "United all of China under one rule for the first time since the Tang",
    achievement2: "Extended the Grand Canal and rebuilt Beijing as the capital",
    achievement3:
      "Promoted religious tolerance and welcomed scholars from all lands",
    stats: { years: "34", battles: "15", reforms: "20" },
    image:
      "https://images.unsplash.com/photo-1513415277900-a62401e19be4?w=800&h=600&fit=crop",
  },
  {
    name: "Yongle Emperor",
    chineseName: "明成祖",
    title: "Third Emperor of Ming",
    dynasty: "Ming Dynasty",
    reign: "1402-1424 CE",
    quote:
      "Let the barbarians of the four directions know that China is the center of civilization.",
    achievement1:
      "Commissioned Zheng He's seven treasure voyages across the Indian Ocean",
    achievement2: "Built the Forbidden City and moved the capital to Beijing",
    achievement3:
      "Compiled the Yongle Encyclopedia, the world's largest encyclopedia",
    stats: { years: "22", battles: "5", reforms: "15" },
    image:
      "https://images.unsplash.com/photo-1584450150050-4b9bdbd51e16?w=800&h=600&fit=crop",
  },
  {
    name: "Kangxi Emperor",
    chineseName: "康熙帝",
    title: "Greatest Qing Emperor",
    dynasty: "Qing Dynasty",
    reign: "1661-1722 CE",
    quote:
      "One act of carelessness leads to the eternal loss of beauty, and one moment of blindness leads to a thousand years of regret.",
    achievement1: "Reigned for 61 years, the longest reign in Chinese history",
    achievement2:
      "Conquered Taiwan, Tibet, and Outer Mongolia, tripling the empire",
    achievement3: "Compiled the Kangxi Dictionary with 47,035 characters",
    stats: { years: "61", battles: "8", reforms: "30" },
    image:
      "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800&h=600&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-ink-black relative">
      {/* Global Earth Background Animation */}
      <EarthBackground />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section id="hero">
        <Hero />
      </section>

      {/* Dynasty Grid Section */}
      <section id="dynasties">
        <DynastyGrid dynasties={dynasties} />
      </section>

      {/* Timeline Section */}
      <section id="timeline">
        <Timeline
          events={timelineEvents}
          eyebrow="Chinese Imperial History"
          heading="Rise and Fall of Dynasties"
          subheading="Explore the evolution of power, culture, and innovation across China's greatest dynasties."
        />
      </section>

      {/* Rulers Section */}
      <section id="rulers">
        <RulerSpotlight rulers={rulers} />
      </section>

      {/* Legacy Section */}
      <section id="legacy">
        <LegacySection />
      </section>

      {/* Comparison Section */}
      <section id="comparison">
        <ComparisonTable dynasties={dynasties} />
      </section>

      {/* Footer Section */}
      <footer className="relative z-10 py-16 px-4 border-t border-royal-gold/20 bg-ink-black/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-2xl font-bold text-royal-gold mb-2">中华帝国</p>
          <p className="text-porcelain-white-dark text-sm">
            Rise and Reign - Exploring the Dynasties That Shaped Chinese
            Civilization
          </p>
          <div className="w-32 h-0.5 bg-gradient-to-r from-imperial-red via-royal-gold to-imperial-red mx-auto mt-4 rounded-full" />
          <p className="text-porcelain-white-dark/50 text-xs mt-4">
            Tang | Song | Yuan | Ming | Qing
          </p>
        </div>
      </footer>
    </main>
  );
}
