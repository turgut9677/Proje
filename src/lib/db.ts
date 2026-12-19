import "server-only";
import type { LearningContent } from "@/lib/content";

function usesPostgresDatabase() {
  if (process.env.VERCEL && !process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL is not configured. Connect a Neon Postgres database in Vercel before deploying.",
    );
  }
  return Boolean(process.env.DATABASE_URL);
}

export async function listContent(options: {
  publishedOnly?: boolean;
  featuredOnly?: boolean;
  type?: string;
} = {}): Promise<LearningContent[]> {
  if (usesPostgresDatabase()) return (await import("@/lib/db-postgres")).listContent(options);
  return (await import("@/lib/db-sqlite")).listContent(options);
}

export async function findContentBySlug(slug: string): Promise<LearningContent | undefined> {
  if (usesPostgresDatabase()) return (await import("@/lib/db-postgres")).findContentBySlug(slug);
  return (await import("@/lib/db-sqlite")).findContentBySlug(slug);
}

export async function createContent(item: LearningContent): Promise<void> {
  if (usesPostgresDatabase()) return (await import("@/lib/db-postgres")).createContent(item);
  return (await import("@/lib/db-sqlite")).createContent(item);
}

export async function updateContent(id: string, item: LearningContent): Promise<boolean> {
  if (usesPostgresDatabase()) return (await import("@/lib/db-postgres")).updateContent(id, item);
  return (await import("@/lib/db-sqlite")).updateContent(id, item);
}

export async function deleteContent(id: string): Promise<boolean> {
  if (usesPostgresDatabase()) return (await import("@/lib/db-postgres")).deleteContent(id);
  return (await import("@/lib/db-sqlite")).deleteContent(id);
}

export function isUniqueConstraintError(error: unknown): boolean {
  return Boolean(
    error &&
      typeof error === "object" &&
      "code" in error &&
      (error.code === "23505" || error.code === "SQLITE_CONSTRAINT_UNIQUE"),
  );
}
