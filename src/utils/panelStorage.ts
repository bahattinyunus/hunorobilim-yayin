/**
 * Shared storage keys, types, and helpers for HÜNÖR Yayın
 * Reader Member Panel (/uye-paneli) and Publisher Admin Panel (/admin).
 */

export const STORAGE_KEYS = {
  // Existing site-wide keys
  THEME: 'hunor-theme',
  BOOKMARKS: 'hunor-bookmarks',
  READER_PREFS: 'hunor-reader-prefs',
  FLASHCARDS_MASTERED: 'hunor-flashcards-mastered',

  // New Member Panel keys
  MEMBER_PROFILE: 'hunor-member-profile',
  READ_ARTICLES: 'hunor-read-articles',
  ARTICLE_NOTES: 'hunor-article-notes',

  // New Publisher Admin Panel keys
  ADMIN_SESSION: 'hunor-admin-session',
  ADMIN_DRAFTS: 'hunor-admin-drafts',
  ADMIN_REVIEWS: 'hunor-admin-reviews',
  ADMIN_GITHUB_CFG: 'hunor-admin-github-cfg',
} as const;

export const CUSTOM_EVENTS = {
  BOOKMARKS_CHANGED: 'hunor:bookmarks-changed',
  MEMBER_CHANGED: 'hunor:member-changed',
} as const;

export interface MemberProfile {
  name: string;
  handle: string;
  email: string;
  campus: 'Beytepe' | 'Sıhhiye' | 'Diğer';
  department: string;
  role: 'Lisans Öğrencisi' | 'Yüksek Lisans / Doktora' | 'Akademisyen / Klinisyen' | 'Bağımsız Okuyucu';
  interests: string[];
  weeklyGoal: number;
  joinedAt: string;
}

export interface ReadArticleRecord {
  slug: string;
  readAt: string;
  completed: boolean;
}

export interface ArticleNote {
  id: string;
  slug: string;
  articleTitle: string;
  content: string;
  updatedAt: string;
}

export interface EditorialDraft {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  date: string;
  campus: string;
  category: string;
  articleType: string;
  series: string;
  brainFactsPillar: string;
  authors: string[];
  tags: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  references: string;
  featured: boolean;
  draft: boolean;
  body: string;
  savedAt: string;
}

export interface EditorialReviewRecord {
  status: 'incelemede' | 'revizyon' | 'onaylandi' | 'yayinda';
  reviewer: string;
  note: string;
  updatedAt: string;
}

export const GITHUB_REPO_OWNER = 'bahattinyunus';
export const GITHUB_REPO_NAME = 'hunorobilim-yayin';
export const GITHUB_DEFAULT_BRANCH = 'main';
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`;

export const AVAILABLE_COVER_IMAGES = [
  { path: '/images/articles/hipokampal-bellek-kapak.png', label: 'Hipokampal Bellek' },
  { path: '/images/articles/spiking-neural-networks-kapak.png', label: 'Spiking Neural Networks' },
  { path: '/images/articles/alzheimer-mikroglia-kapak.png', label: 'Alzheimer & Mikroglia' },
  { path: '/images/articles/norofelsefe-bilinc-kapak.png', label: 'Nörofelsefe & Bilinç' },
  { path: '/images/articles/sinaptik-plastisite-ltp-kapak.png', label: 'Sinaptik Plastisite (LTP)' },
  { path: '/images/articles/fmr-goruntuleme-kapak.png', label: 'fMRI Görüntüleme' },
  { path: '/images/articles/beyin-bilgisayar-arayuzu-kapak.png', label: 'Beyin-Bilgisayar Arayüzü' },
  { path: '/images/articles/dopamin-odul-devresi-kapak.png', label: 'Dopamin Ödül Devresi' },
  { path: '/images/articles/beynin-perde-arkasi-kapak.png', label: 'Beynin Perde Arkası' },
  { path: '/images/articles/noropsikolojik-hastaliklar-kapak.png', label: 'Nöropsikolojik Hastalıklar' },
  { path: '/images/articles/beyin-anatomisi-kapak.png', label: 'Beyin Anatomisi' },
  { path: '/images/articles/noromitler-kapak.png', label: 'Nöromitler' },
  { path: '/images/articles/duyu-organlari-kapak.png', label: 'Duyu Organları' },
  { path: '/images/articles/sinemada-norobilim-kapak.png', label: 'Sinemada Nörobilim' },
  { path: '/images/articles/anilar-zaman-akisi-kapak.png', label: 'Anılar & Zaman Akışı' },
  { path: '/images/articles/dijital-cag-evrim-kapak.png', label: 'Dijital Çağ & Evrim' },
  { path: '/images/articles/kortikal-katmanlar-kapak.png', label: 'Kortikal Katmanlar' },
  { path: '/images/articles/okuma-grubu-banner.png', label: 'Okuma Grubu Banner' },
  { path: '/images/articles/sempozyum-banner.png', label: 'Sempozyum Banner' },
] as const;

export function slugifyTR(input: string): string {
  return input
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}
