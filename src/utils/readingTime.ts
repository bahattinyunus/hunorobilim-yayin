export interface ReadingTimeResult {
  minutes: number;
  words: number;
  text: string;
}

export function getReadingTime(rawContent: string): ReadingTimeResult {
  if (!rawContent) {
    return { minutes: 1, words: 0, text: '1 dk okuma' };
  }

  // Strip MDX/JSX imports, code blocks, math delimiters, and markdown syntax
  const cleaned = rawContent
    .replace(/^import\s+.*$/gm, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~\[\]()!-]/g, ' ')
    .trim();

  const words = cleaned ? cleaned.split(/\s+/).filter(Boolean).length : 0;
  // Turkish academic prose average ~185 words/minute
  const minutes = Math.max(1, Math.ceil(words / 185));

  return {
    minutes,
    words,
    text: `${minutes} dk okuma`,
  };
}
