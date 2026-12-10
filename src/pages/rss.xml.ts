import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { withBase } from '../utils/url';

export async function GET(context: APIContext) {
  const publishedArticles = (
    await getCollection('articles', ({ data }) => !data.draft)
  ).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const authors = await getCollection('authors');
  const authorMap = new Map(authors.map((author) => [author.id, author.data.name]));

  const siteUrl = context.site ?? new URL('https://bahattinyunus.github.io');

  return rss({
    title: 'HÜNÖR Yayın — Hacettepe Üniversitesi Nörobilim Topluluğu',
    description:
      'Beytepe ve Sıhhiye yerleşkelerinden araştırmacıların, öğrencilerin ve klinisyenlerin açık erişimli nörobilim makaleleri, literatür derlemeleri ve okuma grubu özetleri.',
    site: siteUrl,
    items: publishedArticles.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.date,
      description: entry.data.summary,
      link: new URL(withBase(`/makaleler/${entry.id}`), siteUrl).toString(),
      categories: [
        entry.data.category,
        entry.data.articleType,
        entry.data.campus,
        ...entry.data.tags,
      ],
      author: entry.data.authors.map((authorId) => authorMap.get(authorId) ?? authorId).join(', '),
    })),
    customData: '<language>tr-tr</language>',
  });
}
