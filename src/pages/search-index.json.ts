import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getReadingTime } from '../utils/readingTime';
import { toISODate } from '../utils/formatDate';

export const GET: APIRoute = async () => {
  const publishedArticles = (
    await getCollection('articles', ({ data }) => !data.draft)
  ).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const authors = await getCollection('authors');
  const authorMap = new Map(authors.map((author) => [author.id, author.data.name]));

  const searchIndex = publishedArticles.map((entry) => ({
    id: entry.id,
    title: entry.data.title,
    subtitle: entry.data.subtitle ?? '',
    summary: entry.data.summary,
    category: entry.data.category,
    articleType: entry.data.articleType,
    series: entry.data.series ?? '',
    brainFactsPillar: entry.data.brainFactsPillar ?? '',
    campus: entry.data.campus,
    tags: entry.data.tags,
    authorNames: entry.data.authors.map((authorId) => authorMap.get(authorId) ?? authorId),
    date: toISODate(entry.data.date),
    references: entry.data.references,
    readingTime: getReadingTime(entry.body ?? '').text,
  }));

  return new Response(JSON.stringify(searchIndex), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
