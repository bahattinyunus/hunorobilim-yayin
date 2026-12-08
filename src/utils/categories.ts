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
      'border-[#1E3A8A]/25 bg-[#1E3A8A]/[0.05] text-[#1E3A8A] dark:border-[#60A5FA]/30 dark:bg-[#60A5FA]/[0.08] dark:text-[#93C5FD]',
    borderClass: 'border-[#1E3A8A]/35 dark:border-[#60A5FA]/35',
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
      'border-[#0F766E]/25 bg-[#0F766E]/[0.05] text-[#0F5E57] dark:border-[#2DD4BF]/30 dark:bg-[#2DD4BF]/[0.08] dark:text-[#5EEAD4]',
    borderClass: 'border-[#0F766E]/35 dark:border-[#2DD4BF]/35',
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
      'border-[#8B0000]/25 bg-[#8B0000]/[0.05] text-[#8B0000] dark:border-[#E05252]/30 dark:bg-[#E05252]/[0.08] dark:text-[#FCA5A5]',
    borderClass: 'border-[#8B0000]/35 dark:border-[#E05252]/35',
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
      'border-[#92400E]/25 bg-[#B45309]/[0.05] text-[#92400E] dark:border-[#FBBF24]/30 dark:bg-[#FBBF24]/[0.08] dark:text-[#FCD34D]',
    borderClass: 'border-[#B45309]/35 dark:border-[#FBBF24]/35',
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
      'border-[#5B21B6]/25 bg-[#6D28D9]/[0.05] text-[#5B21B6] dark:border-[#A78BFA]/30 dark:bg-[#A78BFA]/[0.08] dark:text-[#C4B5FD]',
    borderClass: 'border-[#6D28D9]/35 dark:border-[#A78BFA]/35',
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
      'border-[var(--rule-hairline)] bg-[var(--surface-subtle)] text-[var(--accent-navy)]',
    dotClass: 'bg-[var(--accent-navy)]',
  },
  {
    name: 'Sıhhiye',
    label: 'Sıhhiye Yerleşkesi',
    description: 'Tıp, Eczacılık, Sağlık Bilimleri ve Diş Hekimliği fakülteleri',
    badgeClass:
      'border-[var(--rule-hairline)] bg-[var(--surface-subtle)] text-[var(--accent-crimson)]',
    dotClass: 'bg-[var(--accent-crimson)]',
  },
  {
    name: 'Ortak',
    label: 'Ortak Çalışma',
    description: 'Beytepe ve Sıhhiye yerleşkelerinden disiplinlerarası ortak üretim',
    badgeClass:
      'border-[var(--rule-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]',
    dotClass: 'bg-[var(--ink-primary)]',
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
        'border-[var(--rule-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]',
      borderClass: 'border-[var(--rule-hairline)]',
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
        'border-[var(--rule-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]',
      dotClass: 'bg-[var(--ink-muted)]',
    }
  );
}
