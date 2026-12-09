#!/usr/bin/env node
/**
 * HÜNÖR Yayın — Google Forms CSV -> content/authors/*.json İçe Aktarıcı
 *
 * Kullanım:
 *   node scripts/import-authors-from-csv.mjs <dosya.csv> [--dry-run] [--clean-samples]
 *
 * Örnek:
 *   npm run import:authors -- ./ekip-yanitlari.csv --dry-run
 *   npm run import:authors -- ./ekip-yanitlari.csv
 */

import fs from 'node:fs';
import path from 'node:path';

const AUTHORS_DIR = path.join(process.cwd(), 'content', 'authors');
const VALID_CAMPUSES = ['Beytepe', 'Sıhhiye', 'Ortak'];
const SAMPLE_AUTHOR_IDS = [
  'ayse-demir',
  'can-aydindag',
  'elif-sahin',
  'emre-arslan',
  'kerem-yilmaz',
  'mert-ozturk',
  'selin-celik',
  'zeynep-kaya',
];

function slugifyTR(input) {
  return String(input || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * RFC 4180 compatible CSV parser (supports quoted fields, commas & newlines inside quotes).
 */
function parseCSV(raw) {
  const text = raw.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      if (row.some((cell) => cell !== '')) rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field.trim());
      if (row.some((cell) => cell !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell !== '')) rows.push(row);
  }

  return rows;
}

function normalizeHeader(h) {
  return String(h || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function findColumnIndex(headers, patterns) {
  const normHeaders = headers.map(normalizeHeader);
  for (const pattern of patterns) {
    const idx = normHeaders.findIndex((h) => h.includes(pattern));
    if (idx !== -1) return idx;
  }
  return -1;
}

function normalizeCampus(raw) {
  const v = String(raw || '').toLocaleLowerCase('tr-TR');
  if (v.includes('beytepe') && v.includes('sihhiye')) return 'Ortak';
  if (v.includes('beytepe')) return 'Beytepe';
  if (v.includes('sıhhiye') || v.includes('sihhiye')) return 'Sıhhiye';
  if (v.includes('ortak')) return 'Ortak';
  return 'Ortak';
}

function extractLinks(text) {
  const raw = String(text || '');
  const linkedinMatch = raw.match(/https?:\/\/(?:www\.)?linkedin\.com\/[^\s,;]+/i);
  const githubMatch = raw.match(/https?:\/\/(?:www\.)?github\.com\/[^\s,;]+/i);
  const orcidMatch = raw.match(/\b\d{4}-\d{4}-\d{4}-\d{3}[\dX]\b/i);
  const emailMatch = raw.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return {
    linkedin: linkedinMatch ? linkedinMatch[0] : undefined,
    github: githubMatch ? githubMatch[0] : undefined,
    orcid: orcidMatch ? orcidMatch[0] : undefined,
    email: emailMatch ? emailMatch[0] : undefined,
  };
}

function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const cleanSamples = args.includes('--clean-samples');
  const csvPath = args.find((a) => !a.startsWith('--'));

  if (!csvPath) {
    console.error('\nKullanım: node scripts/import-authors-from-csv.mjs <dosya.csv> [--dry-run] [--clean-samples]\n');
    process.exit(1);
  }

  const resolvedCsv = path.resolve(process.cwd(), csvPath);
  if (!fs.existsSync(resolvedCsv)) {
    console.error(`\n❌ CSV dosyası bulunamadı: ${resolvedCsv}\n`);
    process.exit(1);
  }

  const raw = fs.readFileSync(resolvedCsv, 'utf8');
  const rows = parseCSV(raw);
  if (rows.length < 2) {
    console.error('\n❌ CSV dosyasında başlık dışında veri satırı bulunamadı.\n');
    process.exit(1);
  }

  const headers = rows[0];
  const dataRows = rows.slice(1);

  const col = {
    name: findColumnIndex(headers, ['ad soyad', 'isim', 'name']),
    role: findColumnIndex(headers, ['rol', 'gorev', 'role']),
    board: findColumnIndex(headers, ['yayin kurulu', 'editorial']),
    department: findColumnIndex(headers, ['fakulte', 'bolum', 'department']),
    grade: findColumnIndex(headers, ['sinif', 'unvan', 'grade']),
    campus: findColumnIndex(headers, ['yerleske', 'kampus', 'campus']),
    interests: findColumnIndex(headers, ['ilgi alan', 'interest']),
    bio: findColumnIndex(headers, ['biyografi', 'bio', 'hakkinda']),
    email: findColumnIndex(headers, ['e posta', 'eposta', 'email', 'mail']),
    linkedin: findColumnIndex(headers, ['linkedin']),
    github: findColumnIndex(headers, ['github']),
    orcid: findColumnIndex(headers, ['orcid']),
    links: findColumnIndex(headers, ['baglanti', 'sosyal', 'link']),
  };

  if (col.name === -1) {
    console.error('\n❌ CSV başlıklarında "Ad Soyad" sütunu bulunamadı.\n');
    process.exit(1);
  }

  if (!dryRun && !fs.existsSync(AUTHORS_DIR)) {
    fs.mkdirSync(AUTHORS_DIR, { recursive: true });
  }

  if (cleanSamples) {
    for (const sampleId of SAMPLE_AUTHOR_IDS) {
      const target = path.join(AUTHORS_DIR, `${sampleId}.json`);
      if (fs.existsSync(target)) {
        if (dryRun) {
          console.log(`[dry-run] Örnek yazar silinecek: content/authors/${sampleId}.json`);
        } else {
          fs.unlinkSync(target);
          console.log(`🗑️  Örnek yazar kaldırıldı: content/authors/${sampleId}.json`);
        }
      }
    }
  }

  let created = 0;
  let skipped = 0;

  for (const r of dataRows) {
    const get = (idx) => (idx >= 0 && idx < r.length ? r[idx].trim() : '');
    const name = get(col.name);
    if (!name) {
      skipped += 1;
      continue;
    }

    const slug = slugifyTR(name);
    if (!slug) {
      skipped += 1;
      continue;
    }

    const role = get(col.role) || 'Yazar & Araştırmacı';
    const boardRaw = get(col.board).toLocaleLowerCase('tr-TR');
    const editorialBoard =
      boardRaw.startsWith('evet') ||
      boardRaw === 'true' ||
      boardRaw === '1' ||
      role.toLocaleLowerCase('tr-TR').includes('editör') ||
      role.toLocaleLowerCase('tr-TR').includes('kurul');

    const deptRaw = get(col.department) || 'Hacettepe Üniversitesi';
    const gradeRaw = get(col.grade) || 'Lisans Öğrencisi';
    const campus = normalizeCampus(get(col.campus));
    const interestsRaw = get(col.interests);
    const interests = interestsRaw
      ? interestsRaw
          .split(/[,;]+/)
          .map((s) => s.trim())
          .filter(Boolean)
      : ['Nörobilim'];

    const bio =
      get(col.bio) ||
      `${name}, Hacettepe Üniversitesi Nörobilim Topluluğu (HÜNÖR) bünyesinde ${deptRaw} alanında çalışmalar yürütmektedir.`;

    const extracted = extractLinks(get(col.links));
    const email = get(col.email) || extracted.email;
    const linkedin = get(col.linkedin) || extracted.linkedin;
    const github = get(col.github) || extracted.github;
    const orcid = get(col.orcid) || extracted.orcid;

    const authorObj = {
      name,
      role,
      department: deptRaw,
      grade: gradeRaw,
      campus: VALID_CAMPUSES.includes(campus) ? campus : 'Ortak',
      bio,
      interests,
      ...(email ? { email } : {}),
      ...(orcid ? { orcid } : {}),
      ...(github ? { github } : {}),
      ...(linkedin ? { linkedin } : {}),
      editorialBoard,
    };

    const outPath = path.join(AUTHORS_DIR, `${slug}.json`);
    if (dryRun) {
      console.log(`[dry-run] content/authors/${slug}.json -> ${name} (${campus}, ${role})`);
    } else {
      fs.writeFileSync(outPath, `${JSON.stringify(authorObj, null, 2)}\n`, 'utf8');
      console.log(`✅ Oluşturuldu: content/authors/${slug}.json (${name})`);
    }
    created += 1;
  }

  console.log(`\nTamamlandı: ${created} yazar işlendi, ${skipped} boş satır atlandı.${dryRun ? ' (DRY-RUN)' : ''}\n`);
  console.log('Doğrulamak için: npm run validate\n');
}

main();
