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

export const collections = { articles, authors, events };
