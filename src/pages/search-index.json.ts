import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getReadingTime } from '../utils/readingTime';
import { toISODate } from '../utils/formatDate';
import { GLOSSARY_TERMS } from '../data/glossary';
import { BRAIN_REGIONS } from '../data/brainAtlas';

export interface SearchRecord {
  id: string;
  type: 'makale' | 'sozluk' | 'beyin' | 'icymi' | 'soylesi' | 'yazar' | 'etkinlik';
  typeLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  url: string;
  category: string;
  campus: string;
  tags: string[];
  authorNames: string[];
  references: string[];
  date?: string;
  readingTime?: string;
}

export const GET: APIRoute = async () => {
  const publishedArticles = (
    await getCollection('articles', ({ data }) => !data.draft)
  ).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const authors = await getCollection('authors');
  const icymiItems = await getCollection('icymi');
  const interviews = await getCollection('interviews');
  const events = await getCollection('events');

  const authorMap = new Map(authors.map((author) => [author.id, author.data.name]));

  const articleRecords: SearchRecord[] = publishedArticles.map((entry) => ({
    id: entry.id,
    type: 'makale',
    typeLabel: 'Makale',
    title: entry.data.title,
    subtitle: entry.data.subtitle ?? '',
    summary: entry.data.summary,
    url: `/makaleler/${entry.id}`,
    category: entry.data.category,
    campus: entry.data.campus,
    tags: entry.data.tags,
    authorNames: entry.data.authors.map((authorId) => authorMap.get(authorId) ?? authorId),
    references: entry.data.references,
    date: toISODate(entry.data.date),
    readingTime: getReadingTime(entry.body ?? '').text,
  }));

  const glossaryRecords: SearchRecord[] = GLOSSARY_TERMS.map((item) => ({
    id: `sozluk-${item.id}`,
    type: 'sozluk',
    typeLabel: 'Sözlük',
    title: item.term,
    subtitle: item.latinOrSymbol ? `${item.englishTerm} · ${item.latinOrSymbol}` : item.englishTerm,
    summary: item.definition,
    url: `/sozluk#${item.id}`,
    category: item.category,
    campus: 'Sözlük',
    tags: [item.englishTerm, item.latinOrSymbol ?? ''].filter(Boolean),
    authorNames: [],
    references: [item.clinicalOrLabNote],
  }));

  const brainRecords: SearchRecord[] = BRAIN_REGIONS.map((region) => ({
    id: `beyin-${region.id}`,
    type: 'beyin',
    typeLabel: '3D Beyin',
    title: region.name,
    subtitle: `${region.latinName} · ${region.lobeLabel}`,
    summary: region.summary,
    url: `/beyin-haritasi?bolge=${region.id}`,
    category: region.lobeLabel,
    campus: region.layer === 'cortical' ? 'Kortikal' : 'Subkortikal',
    tags: region.functions,
    authorNames: [],
    references: region.syndromes.map((s) => `${s.name}: ${s.note}`),
  }));

  const icymiRecords: SearchRecord[] = icymiItems.map((item) => ({
    id: `icymi-${item.id}`,
    type: 'icymi',
    typeLabel: 'ICYMI',
    title: item.data.title,
    subtitle: `${item.data.journal} (${item.data.year}) · DOI: ${item.data.doi}`,
    summary: item.data.takeaway,
    url: `/icymi#${item.id}`,
    category: item.data.category,
    campus: item.data.campus,
    tags: item.data.keyFindings,
    authorNames: [],
    references: [item.data.originalTitle],
    date: toISODate(item.data.date),
  }));

  const interviewRecords: SearchRecord[] = interviews.map((item) => ({
    id: `soylesi-${item.id}`,
    type: 'soylesi',
    typeLabel: 'Söyleşi',
    title: `${item.data.name} — ${item.data.field}`,
    subtitle: `${item.data.title} · ${item.data.institution}`,
    summary: item.data.summary,
    url: `/soylesiler#${item.id}`,
    category: item.data.field,
    campus: item.data.campus,
    tags: [item.data.favoriteRegion],
    authorNames: [item.data.name],
    references: [],
    date: toISODate(item.data.date),
  }));

  const authorRecords: SearchRecord[] = authors.map((author) => ({
    id: `yazar-${author.id}`,
    type: 'yazar',
    typeLabel: 'Yazar',
    title: author.data.name,
    subtitle: `${author.data.role} · ${author.data.department}`,
    summary: author.data.bio,
    url: `/yazarlar/${author.id}`,
    category: author.data.department,
    campus: author.data.campus,
    tags: author.data.interests,
    authorNames: [author.data.name],
    references: [],
  }));

  const eventRecords: SearchRecord[] = events.map((ev) => ({
    id: `etkinlik-${ev.id}`,
    type: 'etkinlik',
    typeLabel: 'Etkinlik',
    title: ev.data.title,
    subtitle: `${ev.data.type} · ${ev.data.speaker} · ${ev.data.location}`,
    summary: ev.data.summary,
    url: '/etkinlikler',
    category: ev.data.status,
    campus: ev.data.campus,
    tags: [ev.data.type, ev.data.speaker, ev.data.status],
    authorNames: [ev.data.speaker],
    references: [],
    date: toISODate(ev.data.date),
  }));

  const portalRecords: SearchRecord[] = [
    {
      id: 'portal-neuro-graph',
      type: 'beyin',
      typeLabel: 'Nöro-Ağ',
      title: 'Nöro-Ağ Keşif Haritası (Synaptic Knowledge Graph)',
      subtitle: 'Makaleler · Yazarlar · Disiplinler · Ortak Kavramlar',
      summary:
        'HÜNÖR Yayın arşivindeki tüm makale, yazar, disiplin ve anahtar kavram ilişkilerini canlı kuvvet yönelimli grafik üzerinde keşfedin.',
      url: '/baglanti-agi',
      category: 'Etkileşimli Araçlar',
      campus: 'Ortak',
      tags: ['grafik', 'ağ', 'nöro-ağ', 'harita', 'keşif', 'bağlantı', 'knowledge graph'],
      authorNames: ['HÜNÖR Yayın'],
      references: [],
    },
    {
      id: 'portal-writer',
      type: 'yazar',
      typeLabel: 'Yazar',
      title: 'Makale Yaz — Yazar Stüdyosu',
      subtitle: 'Sıfır Teknik Engel · Canlı Önizleme · Tek Tıkla Gönderim',
      summary:
        'Kod veya GitHub bilmeden Medium rahatlığında makalenizi yazın, kapak görselinizi seçin ve Yayın Kurulu incelemesine gönderin.',
      url: '/yaz',
      category: 'Yazar Stüdyosu',
      campus: 'Ortak',
      tags: ['yaz', 'makale yaz', 'yazar', 'gönder', 'stüdyo', 'katkı'],
      authorNames: ['HÜNÖR Yayın Kurulu'],
      references: [],
    },
    {
      id: 'portal-uye',
      type: 'yazar',
      typeLabel: 'Üyelik',
      title: 'Okuyucu Üye Girişi & Çalışma Masası',
      subtitle: 'Okuma Listesi · Notlar · Flashcards & Rozetler',
      summary:
        'Kaydedilen makaleler, okuma geçmişi, haftalık okuma hedefi, kişisel çalışma notları, flashcard ilerlemesi ve JSON yedekleme.',
      url: '/uye-paneli',
      category: 'Üye Alanı',
      campus: 'Ortak',
      tags: ['üye', 'giriş', 'okuyucu', 'panel', 'profil', 'notlar', 'okuma listesi'],
      authorNames: ['HÜNÖR Topluluğu'],
      references: [],
    },
    {
      id: 'portal-lab',
      type: 'beyin',
      typeLabel: 'Laboratuvar',
      title: 'Sanal Elektrofizyoloji & EEG Laboratuvarı',
      subtitle: 'Hodgkin–Huxley (RK4) · TTX/TEA Blokajı · EEG & Uyku İğcikleri',
      summary:
        'Gerçek zamanlı aksiyon potansiyeli simülatörü, ses monitörü, sentetik çok bantlı kortikal EEG ve CSV/PNG veri dışa aktarımı.',
      url: '/laboratuvar',
      category: 'Hesaplamalı Nörobilim',
      campus: 'Ortak',
      tags: ['hodgkin', 'huxley', 'eeg', 'lab', 'aksiyon potansiyeli', 'uyku', 'rk4'],
      authorNames: ['HÜNÖR Yayın'],
      references: [],
    },
    {
      id: 'portal-flashcards',
      type: 'sozluk',
      typeLabel: 'Flashcards',
      title: 'Nörobilim Bilgi Kartları & Nöromit Sınavı',
      subtitle: 'SM-2 Aralıklı Tekrar · 5 Deste · Kanıta Dayalı Quiz',
      summary:
        'Beyin anatomisi, nadir sendromlar, sinema vakaları ve nöromitleri aralıklı tekrar (SM-2) sistemiyle çalışın.',
      url: '/flashcards',
      category: 'Aktif Tekrar',
      campus: 'Ortak',
      tags: ['flashcard', 'quiz', 'sınav', 'nöromit', 'aralıklı tekrar', 'sm2'],
      authorNames: ['HÜNÖR Yayın'],
      references: [],
    },
    {
      id: 'portal-seriler',
      type: 'makale',
      typeLabel: 'Seriler',
      title: 'Yayın Serileri & BrainFacts Tematik Dizin',
      subtitle: '6 Tematik Seri · 5 Temel Nörobilim Sütunu',
      summary:
        'Beynin Perde Arkası, Nöropsikolojik Hastalıklar, Nöromitler ve Filmlerden Vakalar serilerini keşfedin.',
      url: '/seriler',
      category: 'Tematik Dizin',
      campus: 'Ortak',
      tags: ['seriler', 'brainfacts', 'tema', 'konu önerileri'],
      authorNames: ['HÜNÖR Yayın'],
      references: [],
    },
    {
      id: 'portal-hakkinda',
      type: 'yazar',
      typeLabel: 'Topluluk',
      title: 'HÜNÖR Hakkında, Yayın Kurulu & Yazar Rehberi',
      subtitle: 'Beytepe & Sıhhiye · Açık Erişim İlkeleri · Katkı Çağrısı',
      summary:
        'Hacettepe Üniversitesi Nörobilim Topluluğu misyonu, editör kurulu ve yazarlar için yayın yönergesi.',
      url: '/hakkinda',
      category: 'Kurumsal',
      campus: 'Ortak',
      tags: ['hakkında', 'kurul', 'yazar rehberi', 'hacettepe', 'hünör'],
      authorNames: ['HÜNÖR Topluluğu'],
      references: [],
    },
  ];

  const searchIndex: SearchRecord[] = [
    ...articleRecords,
    ...glossaryRecords,
    ...brainRecords,
    ...icymiRecords,
    ...interviewRecords,
    ...eventRecords,
    ...authorRecords,
    ...portalRecords,
  ];

  return new Response(JSON.stringify(searchIndex), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
