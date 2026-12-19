import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fileTypes: Record<string, string> = {
  pdf: "application/pdf",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  if (process.env.VERCEL) {
    return NextResponse.json(
      { error: "Bu eski dosya yerel depolamadadır. Blob depolamasına dosya taşıma işlemini tamamlayın." },
      { status: 404 },
    );
  }
  const { filename } = await params;
  const match = /^([0-9a-f-]{36})\.(pdf|ppt|pptx|doc|docx|jpg|png|webp)$/.exec(filename);
  if (!match) return NextResponse.json({ error: "Dosya bulunamadı." }, { status: 404 });

  const extension = match[2];
  try {
    const data = await readFile(path.join(process.cwd(), "data", "uploads", filename));
    const inline = ["pdf", "jpg", "png", "webp"].includes(extension);
    return new NextResponse(data, {
      headers: {
        "Content-Type": fileTypes[extension],
        "Content-Length": String(data.byteLength),
        "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${filename}"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return NextResponse.json({ error: "Dosya bulunamadı." }, { status: 404 });
    }
    throw error;
  }
}
