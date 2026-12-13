import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const CONTENT_DIR = path.join(ROOT_DIR, 'content');
const ARTICLES_DIR = path.join(CONTENT_DIR, 'articles');
const AUTHORS_DIR = path.join(CONTENT_DIR, 'authors');
const EVENTS_DIR = path.join(CONTENT_DIR, 'events');
const INTERVIEWS_DIR = path.join(CONTENT_DIR, 'interviews');
const ICYMI_DIR = path.join(CONTENT_DIR, 'icymi');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const ARTICLE_FILENAME_REGEX = /^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.mdx$/;

const CAMPUSES = ['Beytepe', 'Sıhhiye', 'Ortak'];

const ARTICLE_CATEGORIES = [
  'Bilişsel Nörobilim',
  'Hesaplamalı Nörobilim ve Yapay Zeka',
  'Klinik Nöroloji ve Psikiyatri',
  'Hücresel ve Moleküler Nörobiyoloji',
  'Nöroetik ve Nörofelsefe',
];

const ARTICLE_TYPES = [
  'Literatür Derlemesi',
  'Makale Analizi',
  'Popüler Bilim Yazısı',
  'Etkinlik / Okuma Grubu Özeti',
];

const ARTICLE_SERIES = [
  'Beynin Perde Arkası',
  'Nöropsikolojik Hastalıklar',
  'Nöromitler',
  'Filmler ve Kitaplardan Vakalar',
  'Beyin Bölgeleri ve Duyu Sistemleri',
  'Akademik Derlemeler',
];

const BRAINFACTS_PILLARS = [
  'Düşünme, Algı ve Davranış',
  'Hastalıklar ve Bozukluklar',
  'Beyin Anatomisi ve İşlevi',
  'Toplumda Nörobilim',
  'Laboratuvarda',
];

const EVENT_TYPES = ['Sempozyum', 'Seminer', 'Okuma Grubu', 'Atölye'];

const REQUIRED_ARTICLE_KEYS = [
  'title',
  'authors',
  'date',
  'campus',
  'category',
  'articleType',
  'summary',
  'coverImage',
  'coverAlt',
  'draft',
];

const REQUIRED_AUTHOR_KEYS = [
  'name',
  'role',
  'department',
  'grade',
  'campus',
  'bio',
];

const REQUIRED_EVENT_KEYS = [
  'title',
  'type',
  'date',
  'location',
  'campus',
  'coverImage',
];

const REQUIRED_INTERVIEW_KEYS = [
  'name',
  'title',
  'institution',
  'campus',
  'field',
  'date',
  'summary',
  'coverImage',
  'favoriteRegion',
  'advice',
];

const REQUIRED_ICYMI_STRING_KEYS = [
  'title',
  'originalTitle',
  'journal',
  'doi',
  'date',
  'category',
  'campus',
  'takeaway',
  'whyItMatters',
];

const errors = [];

function addError(fileLabel, message) {
  errors.push(`[${fileLabel}] ${message}`);
}

function stripInlineComment(raw) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    if (ch === "'" && !inDouble) {
      if (inSingle && raw[i + 1] === "'") {
        i += 1;
        continue;
      }
      inSingle = !inSingle;
    } else if (ch === '"' && !inSingle) {
      if (ch === '"' && raw[i - 1] === '\\') {
        continue;
      }
      inDouble = !inDouble;
    } else if (ch === '#' && !inSingle && !inDouble) {
      if (i === 0 || /\s/.test(raw[i - 1])) {
        return raw.slice(0, i).trim();
      }
    }
  }
  return raw.trim();
}

function parseScalar(rawValue) {
  const trimmed = stripInlineComment(rawValue);
  if (trimmed === '' || trimmed === 'null' || trimmed === '~') {
    return null;
  }

  if (trimmed.startsWith('"')) {
    if (!trimmed.endsWith('"') || trimmed.length < 2) {
      throw new Error(`Kapatılmamış çift tırnaklı ifade: ${trimmed}`);
    }
    const inner = trimmed.slice(1, -1);
    return inner
      .replace(/\\"/g, '"')
      .replace(/\\n/g, '\n')
      .replace(/\\t/g, '\t')
      .replace(/\\\\/g, '\\');
  }

  if (trimmed.startsWith("'")) {
    if (!trimmed.endsWith("'") || trimmed.length < 2) {
      throw new Error(`Kapatılmamış tek tırnaklı ifade: ${trimmed}`);
    }
    return trimmed.slice(1, -1).replace(/''/g, "'");
  }

  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;

  return trimmed;
}

function parseInlineArray(rawArray) {
  const cleaned = stripInlineComment(rawArray);
  if (!cleaned.startsWith('[') || !cleaned.endsWith(']')) {
    throw new Error(`Geçersiz satır içi dizi sözdizimi: ${cleaned}`);
  }
  const inner = cleaned.slice(1, -1).trim();
  if (inner === '') return [];

  const items = [];
  let current = '';
  let inSingle = false;
  let inDouble = false;

  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (ch === "'" && !inDouble) {
      if (inSingle && inner[i + 1] === "'") {
        current += "''";
        i += 1;
        continue;
      }
      inSingle = !inSingle;
      current += ch;
    } else if (ch === '"' && !inSingle) {
      if (inner[i - 1] !== '\\') {
        inDouble = !inDouble;
      }
      current += ch;
    } else if (ch === ',' && !inSingle && !inDouble) {
      items.push(parseScalar(current));
      current = '';
    } else {
      current += ch;
    }
  }

  if (inSingle || inDouble) {
    throw new Error(`Satır içi dizide kapatılmamış tırnak: ${cleaned}`);
  }
  if (current.trim() !== '') {
    items.push(parseScalar(current));
  }
  return items;
}

function parseFrontmatter(content) {
  const normalized = content.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    throw new Error('Dosya "---" YAML frontmatter başlangıç ayracı ile başlamıyor.');
  }

  const endMatch = /\n---(?:\n|$)/.exec(normalized.slice(3));
  if (!endMatch) {
    throw new Error('YAML frontmatter kapanış ayracı ("---") bulunamadı.');
  }

  const yamlBlock = normalized.slice(4, 3 + endMatch.index);
  const body = normalized.slice(3 + endMatch.index + endMatch[0].length);

  const lines = yamlBlock.split('\n');
  const data = {};

  for (let i = 0; i < lines.length; i += 1) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (trimmed === '' || trimmed.startsWith('#')) {
      continue;
    }

    if (/^\s/.test(rawLine)) {
      throw new Error(`Beklenmeyen girinti (satır ${i + 2}): "${rawLine}"`);
    }

    const keyMatch = /^([A-Za-z_][A-Za-z0-9_-]*):(.*)$/.exec(rawLine);
    if (!keyMatch) {
      throw new Error(`Geçersiz YAML anahtar-değer satırı (satır ${i + 2}): "${rawLine}"`);
    }

    const key = keyMatch[1];
    const rest = keyMatch[2].trim();

    if (rest === '|' || rest === '|-' || rest === '>' || rest === '>-') {
      const blockLines = [];
      let j = i + 1;
      while (j < lines.length) {
        const nextLine = lines[j];
        if (nextLine.trim() === '') {
          blockLines.push('');
          j += 1;
          continue;
        }
        if (/^\s+/.test(nextLine)) {
          blockLines.push(nextLine.trim());
          j += 1;
          continue;
        }
        break;
      }
      i = j - 1;
      const joiner = rest.startsWith('>') ? ' ' : '\n';
      data[key] = blockLines.join(joiner).trim();
      continue;
    }

    if (rest === '' || rest.startsWith('#')) {
      const listItems = [];
      let j = i + 1;
      let foundList = false;

      while (j < lines.length) {
        const nextLine = lines[j];
        const nextTrimmed = nextLine.trim();
        if (nextTrimmed === '' || nextTrimmed.startsWith('#')) {
          j += 1;
          continue;
        }
        if (/^\s*-\s+/.test(nextLine)) {
          foundList = true;
          const itemRaw = nextLine.replace(/^\s*-\s+/, '');
          listItems.push(parseScalar(itemRaw));
          j += 1;
          continue;
        }
        if (/^\s*-\s*$/.test(nextLine)) {
          foundList = true;
          listItems.push(null);
          j += 1;
          continue;
        }
        break;
      }

      if (foundList) {
        data[key] = listItems;
        i = j - 1;
      } else {
        data[key] = null;
      }
      continue;
    }

    if (rest.startsWith('[')) {
      let combined = rest;
      let j = i;
      while (!stripInlineComment(combined).endsWith(']') && j + 1 < lines.length) {
        j += 1;
        combined += ' ' + lines[j].trim();
      }
      i = j;
      data[key] = parseInlineArray(combined);
      continue;
    }

    data[key] = parseScalar(rest);
  }

  return { data, body };
}

function publicAssetExists(assetPath) {
  if (typeof assetPath !== 'string' || assetPath.trim() === '') {
    return false;
  }
  const trimmed = assetPath.trim();
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return false;
  }
  const relativePath = trimmed.replace(/^\/+/, '');
  const resolved = path.resolve(PUBLIC_DIR, relativePath);
  if (!resolved.startsWith(PUBLIC_DIR + path.sep)) {
    return false;
  }
  return fs.existsSync(resolved) && fs.statSync(resolved).isFile();
}

function stripCodeBlocks(mdxBody) {
  return mdxBody
    .replace(/```[\s\S]*?```/g, '')
    .replace(/~~~[\s\S]*?~~~/g, '')
    .replace(/`[^`\n]+`/g, '');
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidDateValue(value) {
  if (!isNonEmptyString(value)) return false;
  const parsed = Date.parse(value);
  return !Number.isNaN(parsed);
}

function validateAuthors() {
  if (!fs.existsSync(AUTHORS_DIR)) {
    addError('content/authors', 'Yazar dizini bulunamadı.');
    return new Set();
  }

  const files = fs.readdirSync(AUTHORS_DIR).filter((f) => f.endsWith('.json'));
  const validAuthorIds = new Set();

  for (const file of files) {
    const relPath = `content/authors/${file}`;
    const fullPath = path.join(AUTHORS_DIR, file);
    const authorId = file.replace(/\.json$/, '');

    let parsed;
    try {
      const raw = fs.readFileSync(fullPath, 'utf8');
      parsed = JSON.parse(raw);
    } catch (err) {
      addError(relPath, `Geçersiz JSON sözdizimi: ${err.message}`);
      continue;
    }

    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      addError(relPath, 'Yazar dosyası bir JSON nesnesi olmalıdır.');
      continue;
    }

    for (const key of REQUIRED_AUTHOR_KEYS) {
      if (!isNonEmptyString(parsed[key])) {
        addError(relPath, `Zorunlu alan eksik veya boş: "${key}".`);
      }
    }

    if (isNonEmptyString(parsed.campus) && !CAMPUSES.includes(parsed.campus)) {
      addError(
        relPath,
        `Geçersiz campus değeri "${parsed.campus}". İzin verilenler: ${CAMPUSES.join(', ')}.`
      );
    }

    validAuthorIds.add(authorId);
  }

  return validAuthorIds;
}

function validateEvents() {
  if (!fs.existsSync(EVENTS_DIR)) {
    addError('content/events', 'Etkinlik dizini bulunamadı.');
    return 0;
  }

  const files = fs.readdirSync(EVENTS_DIR).filter((f) => f.endsWith('.json'));

  for (const file of files) {
    const relPath = `content/events/${file}`;
    const fullPath = path.join(EVENTS_DIR, file);

    let parsed;
    try {
      const raw = fs.readFileSync(fullPath, 'utf8');
      parsed = JSON.parse(raw);
    } catch (err) {
      addError(relPath, `Geçersiz JSON sözdizimi: ${err.message}`);
      continue;
    }

    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      addError(relPath, 'Etkinlik dosyası bir JSON nesnesi olmalıdır.');
      continue;
    }

    for (const key of REQUIRED_EVENT_KEYS) {
      if (!isNonEmptyString(parsed[key])) {
        addError(relPath, `Zorunlu alan eksik veya boş: "${key}".`);
      }
    }

    if (isNonEmptyString(parsed.type) && !EVENT_TYPES.includes(parsed.type)) {
      addError(
        relPath,
        `Geçersiz etkinlik türü "${parsed.type}". İzin verilenler: ${EVENT_TYPES.join(', ')}.`
      );
    }

    if (isNonEmptyString(parsed.campus) && !CAMPUSES.includes(parsed.campus)) {
      addError(
        relPath,
        `Geçersiz campus değeri "${parsed.campus}". İzin verilenler: ${CAMPUSES.join(', ')}.`
      );
    }

    if (isNonEmptyString(parsed.date) && !isValidDateValue(parsed.date)) {
      addError(relPath, `Geçersiz tarih biçimi: "${parsed.date}".`);
    }

    if (isNonEmptyString(parsed.coverImage) && !publicAssetExists(parsed.coverImage)) {
      addError(
        relPath,
        `coverImage dosyası public/ altında bulunamadı: "${parsed.coverImage}".`
      );
    }
  }

  return files.length;
}

function validateArticles(authorIds) {
  const articleStems = new Set();

  if (!fs.existsSync(ARTICLES_DIR)) {
    addError('content/articles', 'Makale dizini bulunamadı.');
    return { count: 0, articleStems };
  }

  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.mdx'));

  for (const file of files) {
    const relPath = `content/articles/${file}`;
    const fullPath = path.join(ARTICLES_DIR, file);
    articleStems.add(file.replace(/\.mdx$/, ''));

    if (!ARTICLE_FILENAME_REGEX.test(file)) {
      addError(
        relPath,
        'Dosya adı "YYYY-MM-DD-kisa-baslik.mdx" kuralına uymuyor (yalnızca küçük ASCII harf, rakam ve tire).'
      );
    }

    let frontmatter;
    let mdxBody;
    try {
      const raw = fs.readFileSync(fullPath, 'utf8');
      ({ data: frontmatter, body: mdxBody } = parseFrontmatter(raw));
    } catch (err) {
      addError(relPath, `Frontmatter ayrıştırma hatası: ${err.message}`);
      continue;
    }

    for (const key of REQUIRED_ARTICLE_KEYS) {
      if (!Object.prototype.hasOwnProperty.call(frontmatter, key) || frontmatter[key] === null) {
        addError(relPath, `Zorunlu frontmatter alanı eksik: "${key}".`);
      }
    }

    if (frontmatter.title !== undefined && !isNonEmptyString(frontmatter.title)) {
      addError(relPath, '"title" alanı boş olmayan bir metin olmalıdır.');
    }

    if (frontmatter.summary !== undefined && !isNonEmptyString(frontmatter.summary)) {
      addError(relPath, '"summary" alanı boş olmayan bir metin olmalıdır.');
    }

    if (frontmatter.coverAlt !== undefined && !isNonEmptyString(frontmatter.coverAlt)) {
      addError(relPath, '"coverAlt" alanı boş olmayan bir metin olmalıdır.');
    }

    if (
      Object.prototype.hasOwnProperty.call(frontmatter, 'draft') &&
      typeof frontmatter.draft !== 'boolean'
    ) {
      addError(relPath, '"draft" alanı boolean (true veya false) olmalıdır.');
    }

    if (frontmatter.date !== undefined && !isValidDateValue(String(frontmatter.date))) {
      addError(relPath, `Geçersiz "date" değeri: "${frontmatter.date}".`);
    }

    if (isNonEmptyString(frontmatter.campus) && !CAMPUSES.includes(frontmatter.campus)) {
      addError(
        relPath,
        `Geçersiz campus değeri "${frontmatter.campus}". İzin verilenler: ${CAMPUSES.join(', ')}.`
      );
    }

    if (
      isNonEmptyString(frontmatter.category) &&
      !ARTICLE_CATEGORIES.includes(frontmatter.category)
    ) {
      addError(
        relPath,
        `Geçersiz category değeri "${frontmatter.category}". İzin verilenler: ${ARTICLE_CATEGORIES.join(', ')}.`
      );
    }

    if (
      isNonEmptyString(frontmatter.articleType) &&
      !ARTICLE_TYPES.includes(frontmatter.articleType)
    ) {
      addError(
        relPath,
        `Geçersiz articleType değeri "${frontmatter.articleType}". İzin verilenler: ${ARTICLE_TYPES.join(', ')}.`
      );
    }

    if (frontmatter.series !== undefined && frontmatter.series !== null) {
      if (!isNonEmptyString(frontmatter.series) || !ARTICLE_SERIES.includes(frontmatter.series)) {
        addError(
          relPath,
          `Geçersiz series değeri "${frontmatter.series}". İzin verilenler: ${ARTICLE_SERIES.join(', ')}.`
        );
      }
    }

    if (frontmatter.brainFactsPillar !== undefined && frontmatter.brainFactsPillar !== null) {
      if (
        !isNonEmptyString(frontmatter.brainFactsPillar) ||
        !BRAINFACTS_PILLARS.includes(frontmatter.brainFactsPillar)
      ) {
        addError(
          relPath,
          `Geçersiz brainFactsPillar değeri "${frontmatter.brainFactsPillar}". İzin verilenler: ${BRAINFACTS_PILLARS.join(', ')}.`
        );
      }
    }

    if (frontmatter.authors !== undefined && frontmatter.authors !== null) {
      if (!Array.isArray(frontmatter.authors) || frontmatter.authors.length === 0) {
        addError(relPath, '"authors" alanı en az bir yazar kimliği içeren bir liste olmalıdır.');
      } else {
        for (const authorId of frontmatter.authors) {
          if (!isNonEmptyString(authorId)) {
            addError(relPath, '"authors" listesinde geçersiz veya boş yazar kimliği var.');
          } else if (!authorIds.has(authorId)) {
            addError(
              relPath,
              `"${authorId}" yazar kimliği için content/authors/${authorId}.json dosyası bulunamadı.`
            );
          }
        }
      }
    }

    if (isNonEmptyString(frontmatter.coverImage) && !publicAssetExists(frontmatter.coverImage)) {
      addError(
        relPath,
        `coverImage dosyası public/ altında bulunamadı: "${frontmatter.coverImage}".`
      );
    }

    const bodyWithoutCode = stripCodeBlocks(mdxBody);
    const figureRegex = /<Figure\b([^>]*?)(?:\/?>)/g;
    let match;
    while ((match = figureRegex.exec(bodyWithoutCode)) !== null) {
      const attrs = match[1];
      const srcMatch = /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')/.exec(attrs);
      const srcValue = srcMatch ? (srcMatch[1] ?? srcMatch[2]) : '';
      if (!isNonEmptyString(srcValue)) {
        addError(relPath, '<Figure> bileşeninde geçerli bir "src" özelliği bulunamadı.');
      } else if (!publicAssetExists(srcValue)) {
        addError(
          relPath,
          `<Figure src="${srcValue}"> görseli public/ altında bulunamadı.`
        );
      }
    }
  }

  return { count: files.length, articleStems };
}

function validateInterviews() {
  if (!fs.existsSync(INTERVIEWS_DIR)) {
    return 0;
  }

  const files = fs.readdirSync(INTERVIEWS_DIR).filter((f) => f.endsWith('.json'));

  for (const file of files) {
    const relPath = `content/interviews/${file}`;
    const fullPath = path.join(INTERVIEWS_DIR, file);

    let parsed;
    try {
      const raw = fs.readFileSync(fullPath, 'utf8');
      parsed = JSON.parse(raw);
    } catch (err) {
      addError(relPath, `Geçersiz JSON sözdizimi: ${err.message}`);
      continue;
    }

    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      addError(relPath, 'Söyleşi dosyası bir JSON nesnesi olmalıdır.');
      continue;
    }

    for (const key of REQUIRED_INTERVIEW_KEYS) {
      if (!isNonEmptyString(parsed[key])) {
        addError(relPath, `Zorunlu alan eksik veya boş: "${key}".`);
      }
    }

    if (isNonEmptyString(parsed.campus) && !CAMPUSES.includes(parsed.campus)) {
      addError(
        relPath,
        `Geçersiz campus değeri "${parsed.campus}". İzin verilenler: ${CAMPUSES.join(', ')}.`
      );
    }

    if (isNonEmptyString(parsed.date) && !isValidDateValue(parsed.date)) {
      addError(relPath, `Geçersiz tarih biçimi: "${parsed.date}".`);
    }

    if (isNonEmptyString(parsed.coverImage) && !publicAssetExists(parsed.coverImage)) {
      addError(
        relPath,
        `coverImage dosyası public/ altında bulunamadı: "${parsed.coverImage}".`
      );
    }

    if (!Array.isArray(parsed.qa) || parsed.qa.length === 0) {
      addError(relPath, '"qa" alanı en az bir soru-cevap öğesi içeren bir dizi olmalıdır.');
    } else {
      parsed.qa.forEach((item, idx) => {
        if (
          typeof item !== 'object' ||
          item === null ||
          !isNonEmptyString(item.question) ||
          !isNonEmptyString(item.answer)
        ) {
          addError(
            relPath,
            `"qa[${idx}]" öğesi boş olmayan "question" ve "answer" alanlarına sahip olmalıdır.`
          );
        }
      });
    }
  }

  return files.length;
}

function validateIcymi(articleStems) {
  if (!fs.existsSync(ICYMI_DIR)) {
    return 0;
  }

  const files = fs.readdirSync(ICYMI_DIR).filter((f) => f.endsWith('.json'));

  for (const file of files) {
    const relPath = `content/icymi/${file}`;
    const fullPath = path.join(ICYMI_DIR, file);

    let parsed;
    try {
      const raw = fs.readFileSync(fullPath, 'utf8');
      parsed = JSON.parse(raw);
    } catch (err) {
      addError(relPath, `Geçersiz JSON sözdizimi: ${err.message}`);
      continue;
    }

    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      addError(relPath, 'ICYMI dosyası bir JSON nesnesi olmalıdır.');
      continue;
    }

    for (const key of REQUIRED_ICYMI_STRING_KEYS) {
      if (!isNonEmptyString(parsed[key])) {
        addError(relPath, `Zorunlu alan eksik veya boş: "${key}".`);
      }
    }

    if (
      typeof parsed.year !== 'number' ||
      !Number.isInteger(parsed.year) ||
      parsed.year < 1900 ||
      parsed.year > 2100
    ) {
      addError(relPath, '"year" alanı geçerli bir tam sayı (yıl) olmalıdır.');
    }

    if (isNonEmptyString(parsed.category) && !ARTICLE_CATEGORIES.includes(parsed.category)) {
      addError(
        relPath,
        `Geçersiz category değeri "${parsed.category}". İzin verilenler: ${ARTICLE_CATEGORIES.join(', ')}.`
      );
    }

    if (isNonEmptyString(parsed.campus) && !CAMPUSES.includes(parsed.campus)) {
      addError(
        relPath,
        `Geçersiz campus değeri "${parsed.campus}". İzin verilenler: ${CAMPUSES.join(', ')}.`
      );
    }

    if (isNonEmptyString(parsed.date) && !isValidDateValue(parsed.date)) {
      addError(relPath, `Geçersiz tarih biçimi: "${parsed.date}".`);
    }

    if (!Array.isArray(parsed.keyFindings) || parsed.keyFindings.length === 0) {
      addError(
        relPath,
        '"keyFindings" alanı en az bir bulgu içeren boş olmayan bir dizi olmalıdır.'
      );
    } else {
      parsed.keyFindings.forEach((finding, idx) => {
        if (!isNonEmptyString(finding)) {
          addError(relPath, `"keyFindings[${idx}]" boş olmayan bir metin olmalıdır.`);
        }
      });
    }

    if (parsed.relatedSlug !== undefined && parsed.relatedSlug !== null) {
      if (!isNonEmptyString(parsed.relatedSlug)) {
        addError(relPath, '"relatedSlug" alanı tanımlandığında boş olmayan bir metin olmalıdır.');
      } else if (!articleStems.has(parsed.relatedSlug)) {
        addError(
          relPath,
          `relatedSlug "${parsed.relatedSlug}" için content/articles/${parsed.relatedSlug}.mdx makalesi bulunamadı.`
        );
      }
    }
  }

  return files.length;
}

function validateDataCrossLinks(articleStems) {
  let verifiedCount = 0;

  const glossaryPath = path.join(ROOT_DIR, 'src', 'data', 'glossary.ts');
  if (fs.existsSync(glossaryPath)) {
    const raw = fs.readFileSync(glossaryPath, 'utf8');
    const arrayBlockRegex = /relatedArticleSlugs\s*:\s*\[([\s\S]*?)\]/g;
    let blockMatch;
    while ((blockMatch = arrayBlockRegex.exec(raw)) !== null) {
      const slugRegex = /['"]([a-z0-9-]+)['"]/g;
      let slugMatch;
      while ((slugMatch = slugRegex.exec(blockMatch[1])) !== null) {
        const slug = slugMatch[1];
        verifiedCount += 1;
        if (!articleStems.has(slug)) {
          addError(
            'src/data/glossary.ts',
            `relatedArticleSlugs içinde yer alan "${slug}" makalesi content/articles/ altında bulunamadı.`
          );
        }
      }
    }
  }

  const flashcardsPath = path.join(ROOT_DIR, 'src', 'data', 'flashcards.ts');
  if (fs.existsSync(flashcardsPath)) {
    const raw = fs.readFileSync(flashcardsPath, 'utf8');
    const slugRegex = /relatedSlug\s*:\s*['"]([a-z0-9-]+)['"]/g;
    let match;
    while ((match = slugRegex.exec(raw)) !== null) {
      const slug = match[1];
      verifiedCount += 1;
      if (!articleStems.has(slug)) {
        addError(
          'src/data/flashcards.ts',
          `relatedSlug "${slug}" için content/articles/${slug}.mdx makalesi bulunamadı.`
        );
      }
    }
  }

  return verifiedCount;
}

function main() {
  const authorIds = validateAuthors();
  const eventCount = validateEvents();
  const { count: articleCount, articleStems } = validateArticles(authorIds);
  const interviewCount = validateInterviews();
  const icymiCount = validateIcymi(articleStems);
  const crossLinkCount = validateDataCrossLinks(articleStems);

  if (errors.length > 0) {
    console.error(`\n❌ İçerik doğrulama başarısız oldu (${errors.length} hata bulundu):\n`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    console.error('');
    process.exit(1);
  }

  console.log(
    `\n✅ Tüm içerikler doğrulandı: ${articleCount} makale, ${authorIds.size} yazar, ${eventCount} etkinlik, ${interviewCount} söyleşi, ${icymiCount} ICYMI özeti ve ${crossLinkCount} çapraz makale bağlantısı sorunsuz.\n`
  );
  process.exit(0);
}

main();
