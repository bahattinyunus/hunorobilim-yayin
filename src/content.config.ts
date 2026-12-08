import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const ARTICLE_CATEGORIES = [
  'Bilişsel Nörobilim',
  'Hesaplamalı Nörobilim ve Yapay Zeka',
  'Klinik Nöroloji ve Psikiyatri',
  'Hücresel ve Moleküler Nörobiyoloji',
  'Nöroetik ve Nörofelsefe',
] as const;

export const ARTICLE_TYPES = [
  'Literatür Derlemesi',
  'Makale Analizi',
  'Popüler Bilim Yazısı',
  'Etkinlik / Okuma Grubu Özeti',
] as const;

export const ARTICLE_SERIES = [
  'Beynin Perde Arkası',
  'Nöropsikolojik Hastalıklar',
  'Nöromitler',
  'Filmler ve Kitaplardan Vakalar',
  'Beyin Bölgeleri ve Duyu Sistemleri',
  'Akademik Derlemeler',
] as const;

export const BRAINFACTS_PILLARS = [
  'Düşünme, Algı ve Davranış',
  'Hastalıklar ve Bozukluklar',
  'Beyin Anatomisi ve İşlevi',
  'Toplumda Nörobilim',
  'Laboratuvarda',
] as const;

export const CAMPUSES = ['Beytepe', 'Sıhhiye', 'Ortak'] as const;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './content/articles' }),
  schema: z.object({
    title: z.string().min(5),
    subtitle: z.string().optional(),
    authors: z.array(z.string()).min(1),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    campus: z.enum(CAMPUSES),
    category: z.enum(ARTICLE_CATEGORIES),
    articleType: z.enum(ARTICLE_TYPES),
    series: z.enum(ARTICLE_SERIES).optional(),
    brainFactsPillar: z.enum(BRAINFACTS_PILLARS).optional(),
    tags: z.array(z.string()).default([]),
    summary: z.string().min(20),
    coverImage: z.string(),
    coverAlt: z.string(),
    references: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const authors = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './content/authors' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    department: z.string(),
    grade: z.string(),
    campus: z.enum(CAMPUSES),
    bio: z.string(),
    interests: z.array(z.string()).default([]),
    avatar: z.string().optional(),
    orcid: z.string().optional(),
    github: z.string().optional(),
    linkedin: z.string().optional(),
    email: z.string().optional(),
    editorialBoard: z.boolean().default(false),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './content/events' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['Sempozyum', 'Seminer', 'Okuma Grubu', 'Atölye']),
    date: z.coerce.date(),
    time: z.string(),
    location: z.string(),
    campus: z.enum(CAMPUSES),
    speaker: z.string(),
    summary: z.string(),
    coverImage: z.string(),
    status: z.enum(['Yaklaşan', 'Tamamlandı']),
    registrationUrl: z.string().optional(),
  }),
});

const interviews = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './content/interviews' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    institution: z.string(),
    campus: z.enum(CAMPUSES),
    field: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    coverImage: z.string(),
    favoriteRegion: z.string(),
    advice: z.string(),
    qa: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
  }),
});

const icymi = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './content/icymi' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string(),
    journal: z.string(),
    year: z.number(),
    doi: z.string(),
    date: z.coerce.date(),
    category: z.enum(ARTICLE_CATEGORIES),
    campus: z.enum(CAMPUSES),
    takeaway: z.string(),
    keyFindings: z.array(z.string()).min(1),
    whyItMatters: z.string(),
    relatedSlug: z.string().optional(),
  }),
});

export const collections = { articles, authors, events, interviews, icymi };
