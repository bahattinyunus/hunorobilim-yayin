export interface BrainFactsPillar {
  id: string;
  title: string;
  englishName: string;
  description: string;
  accentColor: string;
  badgeClass: string;
  mappedCategories: string[];
  featuredRoute: string;
}

export interface EditorialSeries {
  id: string;
  title: string;
  tagline: string;
  description: string;
  coverImage: string;
  accentClass: string;
  campusScope: 'Beytepe' | 'Sıhhiye' | 'Ortak';
  highlights: string[];
}

export interface TopicSuggestion {
  id: string;
  title: string;
  series:
    | 'Beynin Perde Arkası'
    | 'Nöropsikolojik Hastalıklar'
    | 'Nöromitler'
    | 'Filmler ve Kitaplardan Vakalar'
    | 'Beyin Bölgeleri ve Duyu Sistemleri'
    | 'Akademik Derlemeler';
  campus: 'Beytepe' | 'Sıhhiye' | 'Ortak';
  status: 'Yayında' | 'Yazım Aşamasında' | 'Yazar Aranıyor';
  description: string;
  articleSlug?: string;
}

export const BRAINFACTS_PILLARS: BrainFactsPillar[] = [
  {
    id: 'thinking-sensing-behaving',
    title: 'Düşünme, Algı ve Davranış',
    englishName: 'Thinking, Sensing & Behaving',
    description:
      'Bellek, dikkat, bilişsel yük boşaltma, karar kısayolları, zaman algısı, uyku ve beş duyunun kortikal dönüşümü.',
    accentColor: '#1E3A8A',
    badgeClass:
      'bg-blue-50 text-blue-900 border-blue-200 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-800/70',
    mappedCategories: ['Bilişsel Nörobilim'],
    featuredRoute: '/seriler',
  },
  {
    id: 'diseases-disorders',
    title: 'Hastalıklar ve Bozukluklar',
    englishName: 'Diseases & Disorders',
    description:
      'Alzheimer, şizofreni ve amnezi gibi nöropsikiyatrik tabloların yanı sıra Yarık Beyin, Capgras ve Kör Görüş gibi nadir sendromlar.',
    accentColor: '#8B0000',
    badgeClass:
      'bg-red-50 text-red-900 border-red-200 dark:bg-red-950/60 dark:text-red-200 dark:border-red-800/70',
    mappedCategories: ['Klinik Nöroloji ve Psikiyatri'],
    featuredRoute: '/makaleler',
  },
  {
    id: 'brain-anatomy-function',
    title: 'Beyin Anatomisi ve İşlevi',
    englishName: 'Brain Anatomy & Function',
    description:
      'Nöronun iyon kanallarından 3D etkileşimli kortikal loblara, derin limbik yapılara ve sinaptik plastisiteye uzanan yapısal atlas.',
    accentColor: '#B45309',
    badgeClass:
      'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800/70',
    mappedCategories: ['Hücresel ve Moleküler Nörobiyoloji'],
    featuredRoute: '/beyin-haritasi',
  },
  {
    id: 'neuroscience-in-society',
    title: 'Toplumda Nörobilim',
    englishName: 'Neuroscience in Society',
    description:
      'Popüler nöromitlerin çürütülmesi, sinema ve edebiyattan nöropsikolojik vakalar, nöroetik, dijital çağ ve bilinç tartışmaları.',
    accentColor: '#6D28D9',
    badgeClass:
      'bg-violet-50 text-violet-900 border-violet-200 dark:bg-violet-950/60 dark:text-violet-200 dark:border-violet-800/70',
    mappedCategories: ['Nöroetik ve Nörofelsefe'],
    featuredRoute: '/flashcards',
  },
  {
    id: 'in-the-lab',
    title: 'Laboratuvarda',
    englishName: 'In the Lab',
    description:
      'Spiking nöral ağlar, fMRI bağlanabilirlik matrisleri, EEG beyin-bilgisayar arayüzleri, ICYMI özetleri ve araştırmacı söyleşileri.',
    accentColor: '#0F766E',
    badgeClass:
      'bg-teal-50 text-teal-900 border-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800/70',
    mappedCategories: ['Hesaplamalı Nörobilim ve Yapay Zeka'],
    featuredRoute: '/soylesiler',
  },
];

export const EDITORIAL_SERIES: EditorialSeries[] = [
  {
    id: 'beynin-perde-arkasi',
    title: 'Beynin Perde Arkası',
    tagline: 'Gündelik Hayatta Zihnin Gizli Mekaniği',
    description:
      'Telefon numaralarını ezberlememekten (bilişsel yük boşaltma) indirim tuzaklarına, metro çıkışında yön kaybetmekten yürürken gelen fikirlere (DMN) günlük bilişsel süreçler.',
    coverImage: '/images/articles/beynin-perde-arkasi-kapak.png',
    accentClass: 'border-blue-500/40 bg-blue-500/10 text-blue-800 dark:text-blue-300',
    campusScope: 'Ortak',
    highlights: [
      'Bilişsel Yük Boşaltma',
      'Karar Kısayolları & Heuristics',
      'Mekânsal Navigasyon & DMN',
      'Anı Güvenilirliği & Zaman Algısı',
    ],
  },
  {
    id: 'noropsikolojik-hastaliklar',
    title: 'Nöropsikolojik Hastalıklar',
    tagline: 'Klasik Sendromlardan Nadir Vakaların İzine',
    description:
      'Yarık Beyin, Yabancı El, Kortikobazal, Klüver-Bucy, Kör Görüş, Anton-Babinski, Prosopagnozya, Capgras, Akinetopsi, Hemispatial Neglect, Wernicke Afazisi ve Phineas Gage.',
    coverImage: '/images/articles/noropsikolojik-sendromlar-kapak.png',
    accentClass: 'border-red-500/40 bg-red-500/10 text-red-800 dark:text-red-300',
    campusScope: 'Sıhhiye',
    highlights: [
      '11 Nadir Sendrom Atlası',
      'Phineas Gage Vaka İncelemesi',
      'Alzheimer & Mikroglia Ekseni',
    ],
  },
  {
    id: 'noromitler',
    title: 'Nöromitler',
    tagline: 'Popüler Efsaneleri Bilimsel Kanıtlarla Çürütüyoruz',
    description:
      'Beynin sadece %10’unu kullandığımız iddiası, katı sağ/sol beyin kişilik ayrımı, Mozart etkisi ve öğrenme stilleri mitinin fMRI ve PET verileriyle incelemesi.',
    coverImage: '/images/articles/noromitler-kapak.png',
    accentClass: 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300',
    campusScope: 'Ortak',
    highlights: [
      '%10 Beyin Miti',
      'Sağ / Sol Beyin Mitolojisi',
      'Mozart Etkisi & İnteraktif Quiz',
    ],
  },
  {
    id: 'filmler-ve-kitaplardan-vakalar',
    title: 'Filmler ve Kitaplardan Vakalar',
    tagline: 'Popüler Kültürdeki Nörolojik Portreler',
    description:
      'Joker’deki Psödobulbar Etki, Memento’daki Anterograd Amnezi, The Theory of Everything’deki ALS ve A Beautiful Mind’daki Şizofreni temsillerinin klinik doğruluğu.',
    coverImage: '/images/articles/sinemada-norobilim-kapak.png',
    accentClass: 'border-purple-500/40 bg-purple-500/10 text-purple-800 dark:text-purple-300',
    campusScope: 'Ortak',
    highlights: [
      'Joker — Psödobulbar Etki',
      'Memento — Anterograd Amnezi',
      'A Beautiful Mind — Şizofreni',
      'The Theory of Everything — ALS',
    ],
  },
  {
    id: 'beyin-bolgeleri-ve-duyu-sistemleri',
    title: 'Beyin Bölgeleri ve Duyu Sistemleri',
    tagline: 'Nöronlardan Kortekslere ve Algı Yollarına',
    description:
      'Aksiyon potansiyeli ve sinaptik iletimden başlayarak kortikal lokasyonları, altı neokortikal katmanı ve beş duyunun beyindeki işlenme aşamalarını anlatan temel seri.',
    coverImage: '/images/articles/duyu-organlari-algi-kapak.png',
    accentClass: 'border-teal-500/40 bg-teal-500/10 text-teal-800 dark:text-teal-300',
    campusScope: 'Beytepe',
    highlights: [
      'Nöronal Fizyoloji & Korteksler',
      'Görme, İşitme, Tat, Koku, Dokunma',
      '3D Etkileşimli Beyin Haritası',
    ],
  },
  {
    id: 'akademik-derlemeler',
    title: 'Akademik Derlemeler',
    tagline: 'Hesaplamalı, Moleküler ve Klinik Literatür Analizleri',
    description:
      'Spiking nöral ağlar, Hodgkin-Huxley matematiği, fMRI DMN ağları, LTP/NMDA plastisitesi, uyku iğcikleri ve EEG kod çözme yöntemleri üzerine derinlemesine çalışmalar.',
    coverImage: '/images/articles/spiking-neural-networks-kapak.png',
    accentClass: 'border-zinc-500/40 bg-zinc-500/10 text-zinc-800 dark:text-zinc-300',
    campusScope: 'Ortak',
    highlights: [
      'Spiking Nöral Ağlar & BCI',
      'Uyku İğcikleri & LTP Plastisitesi',
      'Nöroetik & Bilinç Kuramları',
    ],
  },
];

export const TOPIC_SUGGESTIONS: TopicSuggestion[] = [
  {
    id: 't1',
    title: 'Bilişsel Yük Boşaltma, Karar Kısayolları, Mekânsal Navigasyon ve DMN',
    series: 'Beynin Perde Arkası',
    campus: 'Ortak',
    status: 'Yayında',
    description:
      'Telefon numarası ezberlememek, seçenek felci, metro çıkışında yön kaybetmek ve yürürken gelen yaratıcı fikirlerin nörobilimi.',
    articleSlug: '2026-12-07-beynin-perde-arkasi-bilissel-yuk-bosaltma-ve-karar-kisayollari',
  },
  {
    id: 't2',
    title: 'Nadir Nöropsikolojik Sendromlar: Yarık Beyin’den Capgras’a ve Phineas Gage’e',
    series: 'Nöropsikolojik Hastalıklar',
    campus: 'Sıhhiye',
    status: 'Yayında',
    description:
      'Yarık Beyin, Yabancı El, Kortikobazal, Klüver-Bucy, Kör Görüş, Anton-Babinski, Prosopagnozya, Capgras, Akinetopsi, İhmal ve Wernicke Afazisi.',
    articleSlug: '2026-12-06-nadir-noropsikolojik-sendromlar-atlasi',
  },
  {
    id: 't3',
    title: 'Nöromitler: Beynin %10’u, Sağ/Sol Beyin Ayrımı ve Mozart Etkisi',
    series: 'Nöromitler',
    campus: 'Ortak',
    status: 'Yayında',
    description:
      'Popüler nörobilim efsanelerinin PET, fMRI ve meta-analiz kanıtlarıyla çürütülmesi.',
    articleSlug: '2026-12-05-noromitler-yuzde-on-efsanesi-sag-sol-beyin-mozart-etkisi',
  },
  {
    id: 't4',
    title: 'Sinemada Nörobilim: Joker, Memento, A Beautiful Mind ve The Theory of Everything',
    series: 'Filmler ve Kitaplardan Vakalar',
    campus: 'Ortak',
    status: 'Yayında',
    description:
      'Psödobulbar etki, anterograd amnezi, şizofreni ve ALS temsillerinin gerçek nörolojiyle karşılaştırılması.',
    articleSlug: '2026-12-04-sinemada-norobilim-joker-memento-beautiful-mind-als',
  },
  {
    id: 't5',
    title: 'Nöronlardan Kortekslere: Beynin Temel Anatomik ve Fizyolojik Haritası',
    series: 'Beyin Bölgeleri ve Duyu Sistemleri',
    campus: 'Sıhhiye',
    status: 'Yayında',
    description:
      'Aksiyon potansiyeli, sinaps fizyolojisi, kortikal loblar, Brodmann alanları ve işlevsel lokalizasyon.',
    articleSlug: '2026-12-02-noronlardan-kortekslere-beynin-anatomik-ve-fizyolojik-haritasi',
  },
  {
    id: 't6',
    title: 'Duyudan Algıya: Görme, İşitme, Dokunma, Koku ve Tat Yolları',
    series: 'Beyin Bölgeleri ve Duyu Sistemleri',
    campus: 'Sıhhiye',
    status: 'Yayında',
    description:
      'Fiziksel uyaranların reseptör transdüksiyonundan talamusa ve primer/sekonder kortekslere dönüşüm yolculuğu.',
    articleSlug: '2026-12-01-duyudan-algiya-beynin-duyusal-isleme-yollari',
  },
  {
    id: 't7',
    title: 'Anılarımıza Güvenebilir miyiz? Sahte Anılar, Yeniden Konsolidasyon ve Zaman Algısı',
    series: 'Beynin Perde Arkası',
    campus: 'Beytepe',
    status: 'Yayında',
    description:
      'Elizabeth Loftus’un yanlış bilgi etkisi, uyku-rüya belleği, algı yanılsamaları ve beynin içsel saatleri.',
    articleSlug: '2026-11-25-anilarimiza-guvenebilir-miyiz-ve-zaman-algisi',
  },
  {
    id: 't8',
    title: 'Dijital Çağ, Sosyal Nörobilim ve Evrimsel Beyin',
    series: 'Beynin Perde Arkası',
    campus: 'Ortak',
    status: 'Yayında',
    description:
      'Kısa video bildirimleri ve dikkat ekonomisi, ayna nöronlar/empati ve insan neokorteksinin evrimsel gelişimi.',
    articleSlug: '2026-11-10-dijital-cag-sosyal-norobilim-ve-evrimsel-beyin',
  },
  {
    id: 't9',
    title: 'Klinik Vakalar ve Klasik Deneyler: Hasta H.M., Little Albert ve Split-Brain',
    series: 'Nöropsikolojik Hastalıklar',
    campus: 'Beytepe',
    status: 'Yazar Aranıyor',
    description:
      'Psikoloji ve nörobiyoloji tarihini değiştiren klasik deneylerin etik ve metodolojik açıdan yeniden değerlendirilmesi.',
  },
  {
    id: 't10',
    title: 'Optik İllüzyonlar ve Çapraz Duyu Yanılsamaları (McGurk ve Kauçuk El)',
    series: 'Beyin Bölgeleri ve Duyu Sistemleri',
    campus: 'Beytepe',
    status: 'Yazar Aranıyor',
    description:
      'Beynin olasılıksal çıkarım (predictive coding) yaparken algıyı nasıl yeniden kurguladığını gösteren deneyler.',
  },
  {
    id: 't11',
    title: 'Edebiyat ve Tiyatroda Nöroloji: Şapkasını Kadın Sanan Adam & Suç ve Ceza',
    series: 'Filmler ve Kitaplardan Vakalar',
    campus: 'Ortak',
    status: 'Yazar Aranıyor',
    description:
      'Oliver Sacks vakaları ile klasik edebiyat karakterlerinin nöropsikolojik analizi.',
  },
  {
    id: 't12',
    title: 'Uyku, Rüyalar ve Gece Çalışan Beyin: REM Atonisi ve Glimfatik Temizlik',
    series: 'Beynin Perde Arkası',
    campus: 'Sıhhiye',
    status: 'Yazım Aşamasında',
    description:
      'Uyurken beynin metabolik atıkları nasıl temizlediği, rüyalarda prefrontal inhibisyon ve duygu düzenleme.',
  },
];
