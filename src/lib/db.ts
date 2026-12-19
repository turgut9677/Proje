import "server-only";
import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { demoContent, type LearningContent } from "@/lib/content";

const databasePath =
  process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "egitim.db");
mkdirSync(path.dirname(databasePath), { recursive: true });

const globalForDb = globalThis as typeof globalThis & {
  educationDb?: Database.Database;
};

const db =
  globalForDb.educationDb ??
  new Database(databasePath, {
    fileMustExist: false,
  });
globalForDb.educationDb = db;
db.pragma("journal_mode = WAL");
db.exec(`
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
    featured INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'draft',
    publishedAt TEXT NOT NULL DEFAULT '',
    tags TEXT NOT NULL DEFAULT '[]'
  );
  CREATE INDEX IF NOT EXISTS content_status_date
    ON content (status, publishedAt DESC);
`);

const addCoverImageColumn = db.transaction(() => {
  const existingColumns = db.prepare("PRAGMA table_info(content)").all() as { name: string }[];
  if (!existingColumns.some((column) => column.name === "coverImage")) {
    db.exec("ALTER TABLE content ADD COLUMN coverImage TEXT NOT NULL DEFAULT ''");
  }
});
addCoverImageColumn.immediate();

{
  const insert = db.prepare(`
    INSERT INTO content (
      id, title, slug, description, body, type, grade, unit, subject, cover,
      coverImage,
      youtubeUrl, fileUrl, fileType, fileSize, duration, featured, status,
      publishedAt, tags
    ) VALUES (
      @id, @title, @slug, @description, @body, @type, @grade, @unit, @subject,
      @cover, @coverImage, @youtubeUrl, @fileUrl, @fileType, @fileSize, @duration, @featured,
      @status, @publishedAt, @tags
    )
  `);
  const seed = db.transaction(() => {
    const rowCount = (db.prepare("SELECT COUNT(*) AS count FROM content").get() as { count: number }).count;
    if (rowCount > 0) return;
    for (const item of demoContent) {
      insert.run({ ...item, featured: Number(item.featured), tags: JSON.stringify(item.tags) });
    }
  });
  seed.immediate();
}

type ContentRow = Omit<LearningContent, "featured" | "tags"> & {
  featured: number;
  tags: string;
};

function mapRow(row: ContentRow): LearningContent {
  return { ...row, featured: Boolean(row.featured), tags: JSON.parse(row.tags) as string[] };
}

export function listContent(options: {
  publishedOnly?: boolean;
  featuredOnly?: boolean;
  type?: string;
} = {}): LearningContent[] {
  const conditions: string[] = [];
  const values: string[] = [];
  if (options.publishedOnly) conditions.push("status = 'published'");
  if (options.featuredOnly) conditions.push("featured = 1");
  if (options.type) {
    conditions.push("type = ?");
    values.push(options.type);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM content ${where} ORDER BY publishedAt DESC, title ASC`)
    .all(...values) as ContentRow[];
  return rows.map(mapRow);
}

export function findContentBySlug(slug: string): LearningContent | undefined {
  const row = db
    .prepare("SELECT * FROM content WHERE slug = ? AND status = 'published'")
    .get(slug) as ContentRow | undefined;
  return row ? mapRow(row) : undefined;
}

export function createContent(item: LearningContent) {
  db.prepare(`
    INSERT INTO content (
      id, title, slug, description, body, type, grade, unit, subject, cover,
      coverImage, youtubeUrl, fileUrl, fileType, fileSize, duration, featured,
      status, publishedAt, tags
    ) VALUES (
      @id, @title, @slug, @description, @body, @type, @grade, @unit, @subject,
      @cover, @coverImage, @youtubeUrl, @fileUrl, @fileType, @fileSize,
      @duration, @featured, @status, @publishedAt, @tags
    )
  `).run({ ...item, featured: Number(item.featured), tags: JSON.stringify(item.tags) });
}

export function updateContent(id: string, item: LearningContent) {
  const result = db.prepare(`
    UPDATE content SET
      title = @title, slug = @slug, description = @description, body = @body,
      type = @type, grade = @grade, unit = @unit, subject = @subject,
      cover = @cover, coverImage = @coverImage, youtubeUrl = @youtubeUrl, fileUrl = @fileUrl,
      fileType = @fileType, fileSize = @fileSize, duration = @duration,
      featured = @featured, status = @status, publishedAt = @publishedAt, tags = @tags
    WHERE id = @id
  `).run({ ...item, id, featured: Number(item.featured), tags: JSON.stringify(item.tags) });
  return result.changes > 0;
}

export function deleteContent(id: string) {
  return db.prepare("DELETE FROM content WHERE id = ?").run(id).changes > 0;
}
