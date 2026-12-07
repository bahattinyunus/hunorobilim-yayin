export type CategoryName =
  | 'Bilişsel Nörobilim'
  | 'Hesaplamalı Nörobilim ve Yapay Zeka'
  | 'Klinik Nöroloji ve Psikiyatri'
  | 'Hücresel ve Moleküler Nörobiyoloji'
  | 'Nöroetik ve Nörofelsefe';

export type CampusName = 'Beytepe' | 'Sıhhiye' | 'Ortak';

export type ArticleTypeName =
  | 'Literatür Derlemesi'
  | 'Makale Analizi'
  | 'Popüler Bilim Yazısı'
  | 'Etkinlik / Okuma Grubu Özeti';

export interface CategoryMeta {
  name: CategoryName;
  slug: string;
  shortName: string;
  description: string;
  accentColor: string;
  badgeClass: string;
  borderClass: string;
  coverImage: string;
  campusFocus: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    name: 'Bilişsel Nörobilim',
    slug: 'bilissel-norobilim',
    shortName: 'Bilişsel Nörobilim',
    description:
      'Bellek konsolidasyonu, dikkat ağları, yürütücü işlevler ve fonksiyonel nörogörüntüleme çalışmalarının nörobiyolojik temelleri.',
    accentColor: '#1E3A8A',
    badgeClass:
      'bg-blue-50 text-blue-900 border-blue-200 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-800/70',
    borderClass: 'border-blue-500/40',
    coverImage: '/images/articles/hipokampal-bellek-kapak.png',
    campusFocus: 'Sıhhiye & Beytepe Ortak',
  },
  {
    name: 'Hesaplamalı Nörobilim ve Yapay Zeka',
    slug: 'hesaplamali-norobilim-ve-yapay-zeka',
    shortName: 'Hesaplamalı & YZ',
    description:
      'Spiking nöral ağlar, Hodgkin-Huxley biyofiziksel modelleri, EEG sinyal işleme ve beyin-bilgisayar arayüzü algoritmaları.',
    accentColor: '#0F766E',
    badgeClass:
      'bg-teal-50 text-teal-900 border-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800/70',
    borderClass: 'border-teal-500/40',
    coverImage: '/images/articles/spiking-neural-networks-kapak.png',
    campusFocus: 'Beytepe Mühendislik & Fen',
  },
  {
    name: 'Klinik Nöroloji ve Psikiyatri',
    slug: 'klinik-noroloji-ve-psikiyatri',
    shortName: 'Klinik Nöroloji',
    description:
      'Nörodejeneratif hastalıklar, nöroinflamasyon, psikiyatrik bozuklukların biyobelirteçleri ve translasyonel tıp yaklaşımları.',
    accentColor: '#8B0000',
    badgeClass:
      'bg-red-50 text-red-900 border-red-200 dark:bg-red-950/60 dark:text-red-200 dark:border-red-800/70',
    borderClass: 'border-red-500/40',
    coverImage: '/images/articles/alzheimer-mikroglia-kapak.png',
    campusFocus: 'Sıhhiye Sağlık Bilimleri',
  },
  {
    name: 'Hücresel ve Moleküler Nörobiyoloji',
    slug: 'hucresel-ve-molekuler-norobiyoloji',
    shortName: 'Moleküler Nörobiyoloji',
    description:
      'Sinaptik plastisite, iyon kanalı dinamiği, nörotransmitter yolakları, glia biyolojisi ve moleküler sinyal iletimi.',
    accentColor: '#B45309',
    badgeClass:
      'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800/70',
    borderClass: 'border-amber-500/40',
    coverImage: '/images/articles/sinaptik-plastisite-ltp-kapak.png',
    campusFocus: 'Sıhhiye & Beytepe Biyoloji',
  },
  {
    name: 'Nöroetik ve Nörofelsefe',
    slug: 'noroetik-ve-norofelsefe',
    shortName: 'Nöroetik & Felsefe',
    description:
      'Bilinç kuramları, nöroteknoloji etiği, özgür irade tartışmaları ve yapay zekâ ile bilişsel hakların felsefi çerçevesi.',
    accentColor: '#6D28D9',
    badgeClass:
      'bg-violet-50 text-violet-900 border-violet-200 dark:bg-violet-950/60 dark:text-violet-200 dark:border-violet-800/70',
    borderClass: 'border-violet-500/40',
    coverImage: '/images/articles/norofelsefe-bilinc-kapak.png',
    campusFocus: 'Beytepe Edebiyat & Ortak',
  },
];

export const CAMPUSES: {
  name: CampusName;
  label: string;
  description: string;
  badgeClass: string;
  dotClass: string;
}[] = [
  {
    name: 'Beytepe',
    label: 'Beytepe Yerleşkesi',
    description: 'Fen, Mühendislik, Edebiyat ve İktisadi İdari Bilimler fakülteleri',
    badgeClass:
      'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-950/70 dark:text-blue-200 dark:border-blue-700/70',
    dotClass: 'bg-blue-600 dark:bg-blue-400',
  },
  {
    name: 'Sıhhiye',
    label: 'Sıhhiye Yerleşkesi',
    description: 'Tıp, Eczacılık, Sağlık Bilimleri ve Diş Hekimliği fakülteleri',
    badgeClass:
      'bg-red-100 text-red-900 border-red-300 dark:bg-red-950/70 dark:text-red-200 dark:border-red-700/70',
    dotClass: 'bg-[#8B0000] dark:bg-red-400',
  },
  {
    name: 'Ortak',
    label: 'Ortak Çalışma',
    description: 'Beytepe ve Sıhhiye yerleşkelerinden disiplinlerarası ortak üretim',
    badgeClass:
      'bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-950/70 dark:text-purple-200 dark:border-purple-700/70',
    dotClass: 'bg-purple-600 dark:bg-purple-400',
  },
];

export const ARTICLE_TYPES: ArticleTypeName[] = [
  'Literatür Derlemesi',
  'Makale Analizi',
  'Popüler Bilim Yazısı',
  'Etkinlik / Okuma Grubu Özeti',
];

export function slugifyCategory(name: string): string {
  const found = CATEGORIES.find((c) => c.name === name);
  if (found) return found.slug;
  return name
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCategoryMeta(name: string): CategoryMeta {
  return (
    CATEGORIES.find((c) => c.name === name) || {
      name: name as CategoryName,
      slug: slugifyCategory(name),
      shortName: name,
      description: '',
      accentColor: '#8B0000',
      badgeClass:
        'bg-zinc-100 text-zinc-900 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700',
      borderClass: 'border-zinc-500/40',
      coverImage: '/images/articles/hipokampal-bellek-kapak.png',
      campusFocus: 'Hacettepe',
    }
  );
}

export function getCampusStyle(campus: string) {
  return (
    CAMPUSES.find((c) => c.name === campus) || {
      name: campus as CampusName,
      label: campus,
      description: '',
      badgeClass:
        'bg-zinc-100 text-zinc-900 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700',
      dotClass: 'bg-zinc-500',
    }
  );
}
