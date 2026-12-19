import "server-only";
import { neon } from "@neondatabase/serverless";
import { demoContent, type LearningContent } from "@/lib/content";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is required for the Vercel Postgres content database.");
}

const sql = neon(connectionString);
const globalForDb = globalThis as typeof globalThis & {
  educationPostgresSchema?: Promise<void>;
};

function initializeSchema() {
  globalForDb.educationPostgresSchema ??= (async () => {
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
    await sql.query(
      "ALTER TABLE content ADD COLUMN IF NOT EXISTS coverImage TEXT NOT NULL DEFAULT ''",
    );
    await sql.query(
      "CREATE INDEX IF NOT EXISTS content_status_date ON content (status, publishedAt DESC)",
    );

    const rows = await sql.query(
      "SELECT COUNT(*)::int AS count FROM content",
    );
    if (Number(rows[0]?.count) === 0) {
      await sql.transaction(
        demoContent.map((item) =>
          sql`
            INSERT INTO content (
              id, title, slug, description, body, type, grade, unit, subject, cover,
              coverImage, youtubeUrl, fileUrl, fileType, fileSize, duration, featured,
              status, publishedAt, tags
            ) VALUES (
              ${item.id}, ${item.title}, ${item.slug}, ${item.description}, ${item.body},
              ${item.type}, ${item.grade}, ${item.unit}, ${item.subject}, ${item.cover},
              ${item.coverImage}, ${item.youtubeUrl}, ${item.fileUrl}, ${item.fileType},
              ${item.fileSize}, ${item.duration}, ${item.featured}, ${item.status},
              ${item.publishedAt}, ${JSON.stringify(item.tags)}
            )
            ON CONFLICT (slug) DO NOTHING
          `,
        ),
      );
    }
  })();
  return globalForDb.educationPostgresSchema;
}

type ContentRow = Omit<LearningContent, "featured" | "tags"> & {
  featured: boolean;
  tags: string;
};

function mapRow(row: ContentRow): LearningContent {
  return {
    ...row,
    featured: Boolean(row.featured),
    tags: typeof row.tags === "string" ? JSON.parse(row.tags) as string[] : [],
  };
}

export async function listContent(options: {
  publishedOnly?: boolean;
  featuredOnly?: boolean;
  type?: string;
} = {}): Promise<LearningContent[]> {
  await initializeSchema();
  const conditions: string[] = [];
  const values: string[] = [];
  if (options.publishedOnly) conditions.push("status = 'published'");
  if (options.featuredOnly) conditions.push("featured = TRUE");
  if (options.type) {
    values.push(options.type);
    conditions.push(`type = $${values.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const rows = await sql.query(
    `SELECT * FROM content ${where} ORDER BY publishedAt DESC, title ASC`,
    values,
  );
  return rows.map((row) => mapRow(row as ContentRow));
}

export async function findContentBySlug(slug: string): Promise<LearningContent | undefined> {
  await initializeSchema();
  const rows = await sql.query(
    "SELECT * FROM content WHERE slug = $1 AND status = 'published'",
    [slug],
  );
  return rows[0] ? mapRow(rows[0] as ContentRow) : undefined;
}

export async function createContent(item: LearningContent): Promise<void> {
  await initializeSchema();
  await sql.query(
    `INSERT INTO content (
      id, title, slug, description, body, type, grade, unit, subject, cover,
      coverImage, youtubeUrl, fileUrl, fileType, fileSize, duration, featured,
      status, publishedAt, tags
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
      $11, $12, $13, $14, $15, $16, $17, $18, $19, $20
    )`,
    [
      item.id, item.title, item.slug, item.description, item.body, item.type,
      item.grade, item.unit, item.subject, item.cover, item.coverImage,
      item.youtubeUrl, item.fileUrl, item.fileType, item.fileSize, item.duration,
      item.featured, item.status, item.publishedAt, JSON.stringify(item.tags),
    ],
  );
}

export async function updateContent(id: string, item: LearningContent): Promise<boolean> {
  await initializeSchema();
  const rows = await sql.query(
    `UPDATE content SET
      title = $2, slug = $3, description = $4, body = $5, type = $6, grade = $7,
      unit = $8, subject = $9, cover = $10, coverImage = $11, youtubeUrl = $12,
      fileUrl = $13, fileType = $14, fileSize = $15, duration = $16,
      featured = $17, status = $18, publishedAt = $19, tags = $20
    WHERE id = $1
    RETURNING id`,
    [
      id, item.title, item.slug, item.description, item.body, item.type,
      item.grade, item.unit, item.subject, item.cover, item.coverImage,
      item.youtubeUrl, item.fileUrl, item.fileType, item.fileSize, item.duration,
      item.featured, item.status, item.publishedAt, JSON.stringify(item.tags),
    ],
  );
  return rows.length > 0;
}

export async function deleteContent(id: string): Promise<boolean> {
  await initializeSchema();
  const rows = await sql.query(
    "DELETE FROM content WHERE id = $1 RETURNING id",
    [id],
  );
  return rows.length > 0;
}
