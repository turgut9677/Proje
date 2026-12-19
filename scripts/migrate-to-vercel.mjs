import { access, readFile } from "node:fs/promises";
import path from "node:path";
import Database from "better-sqlite3";
import { loadEnvConfig } from "@next/env";
import { neon } from "@neondatabase/serverless";
import { put } from "@vercel/blob";

const root = process.cwd();
loadEnvConfig(root);

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("Set DATABASE_URL to your Neon Postgres connection string before migrating.");
}

const sourcePath = path.resolve(root, process.env.DATABASE_PATH ?? "data/egitim.db");
await access(sourcePath);
const source = new Database(sourcePath, { readonly: true });
const columns = new Set(
  source.prepare("PRAGMA table_info(content)").all().map((column) => column.name),
);
const rows = source.prepare("SELECT * FROM content ORDER BY publishedAt, title").all();
const sql = neon(databaseUrl);

await sql.query(`
  CREATE TABLE IF NOT EXISTS content (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    body TEXT NOT NULL DEFAULT '',
    type TEXT NOT NULL,
    grade TEXT NOT NULL DEFAULT '',
    unit TEXT NOT NULL DEFAULT '',
    subject TEXT NOT NULL DEFAULT '',
    cover TEXT NOT NULL DEFAULT 'blue',
    coverImage TEXT NOT NULL DEFAULT '',
    youtubeUrl TEXT NOT NULL DEFAULT '',
    fileUrl TEXT NOT NULL DEFAULT '',
    fileType TEXT NOT NULL DEFAULT '',
    fileSize TEXT NOT NULL DEFAULT '',
    duration TEXT NOT NULL DEFAULT '',
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    status TEXT NOT NULL DEFAULT 'draft',
    publishedAt TEXT NOT NULL DEFAULT '',
    tags TEXT NOT NULL DEFAULT '[]'
  )
`);
await sql.query("ALTER TABLE content ADD COLUMN IF NOT EXISTS coverImage TEXT NOT NULL DEFAULT ''");
await sql.query(
  "CREATE INDEX IF NOT EXISTS content_status_date ON content (status, publishedAt DESC)",
);

const extensionTypes = {
  pdf: "application/pdf",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};
const localUpload = /^\/api\/uploads\/([0-9a-f-]{36}\.(pdf|ppt|pptx|doc|docx|jpg|png|webp))$/i;
const uploadedUrls = new Map();

async function moveUpload(url) {
  if (!url?.startsWith("/api/uploads/")) return url ?? "";
  if (uploadedUrls.has(url)) return uploadedUrls.get(url);
  if (!localUpload.test(url)) throw new Error(`Unsupported local upload URL: ${url}`);
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error("BLOB_READ_WRITE_TOKEN is required to migrate uploaded files to Vercel Blob.");
  }
  const [, filename, extension] = url.match(localUpload);
  const localPath = path.join(root, "data", "uploads", filename);
  const body = await readFile(localPath);
  const blob = await put(filename, body, {
    access: "public",
    addRandomSuffix: false,
    contentType: extensionTypes[extension.toLowerCase()],
  });
  uploadedUrls.set(url, blob.url);
  return blob.url;
}

const insertSql = `
  INSERT INTO content (
    id, title, slug, description, body, type, grade, unit, subject, cover,
    coverImage, youtubeUrl, fileUrl, fileType, fileSize, duration, featured,
    status, publishedAt, tags
  ) VALUES (
    $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
    $11, $12, $13, $14, $15, $16, $17, $18, $19, $20
  )
  ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    body = EXCLUDED.body,
    type = EXCLUDED.type,
    grade = EXCLUDED.grade,
    unit = EXCLUDED.unit,
    subject = EXCLUDED.subject,
    cover = EXCLUDED.cover,
    coverImage = EXCLUDED.coverImage,
    youtubeUrl = EXCLUDED.youtubeUrl,
    fileUrl = EXCLUDED.fileUrl,
    fileType = EXCLUDED.fileType,
    fileSize = EXCLUDED.fileSize,
    duration = EXCLUDED.duration,
    featured = EXCLUDED.featured,
    status = EXCLUDED.status,
    publishedAt = EXCLUDED.publishedAt,
    tags = EXCLUDED.tags
`;

try {
  for (const row of rows) {
    const coverImage = await moveUpload(columns.has("coverImage") ? row.coverImage : "");
    const fileUrl = await moveUpload(row.fileUrl);
    await sql.query(insertSql, [
      row.id,
      row.title,
      row.slug,
      row.description,
      row.body ?? "",
      row.type,
      row.grade ?? "",
      row.unit ?? "",
      row.subject ?? "",
      row.cover ?? "blue",
      coverImage,
      row.youtubeUrl ?? "",
      fileUrl,
      row.fileType ?? "",
      row.fileSize ?? "",
      row.duration ?? "",
      Boolean(row.featured),
      row.status ?? "draft",
      row.publishedAt ?? "",
      typeof row.tags === "string" ? row.tags : JSON.stringify(row.tags ?? []),
    ]);
  }
  console.log(`Migrated ${rows.length} content records to Neon Postgres.`);
  console.log(`Migrated ${uploadedUrls.size} uploaded files to Vercel Blob.`);
} finally {
  source.close();
}
