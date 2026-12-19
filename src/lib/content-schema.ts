import { z } from "zod";
import { contentTypes } from "@/lib/content";

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function isUploadOrHttpUrl(value: string) {
  return value === "" ||
    /^\/api\/uploads\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|ppt|pptx|doc|docx|jpg|png|webp)$/i.test(value) ||
    isHttpUrl(value);
}

export const contentSchema = z.object({
  title: z.string().trim().min(2).max(140),
  slug: z.string().trim().min(2).max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().min(5).max(360),
  body: z.string().max(12000).default(""),
  type: z.enum(contentTypes),
  grade: z.string().max(40).default("Genel"),
  unit: z.string().max(120).default(""),
  subject: z.string().max(80).default(""),
  cover: z.enum(["blue", "teal", "violet", "amber", "rose", "cyan"]).default("blue"),
  coverImage: z.string().max(500).refine(isUploadOrHttpUrl, "Kapak görseli bağlantısı geçersiz.").default(""),
  youtubeUrl: z.string().max(500).refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"].includes(url.hostname);
    } catch {
      return false;
    }
  }, "YouTube bağlantısı geçersiz.").default(""),
  fileUrl: z.string().max(500).refine(isUploadOrHttpUrl, "Dosya bağlantısı geçersiz.").default(""),
  fileType: z.string().max(20).default(""),
  fileSize: z.string().max(30).default(""),
  duration: z.string().max(30).default(""),
  featured: z.boolean().default(false),
  status: z.enum(["draft", "published"]),
  publishedAt: z.string().max(30).refine(
    (value) => value === "" || /^\d{4}-\d{2}-\d{2}$/.test(value),
    "Yayın tarihi geçersiz.",
  ).default(""),
  tags: z.array(z.string().trim().min(1).max(32)).max(12).default([]),
});
