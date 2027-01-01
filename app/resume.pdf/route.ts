import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

const DEFAULT_RESUME_URL =
  "https://drive.google.com/file/d/1HtOm0FyJf367RWzGiBM1WTIufv0f0Gxn/view?usp=sharing";
const FALLBACK_FILENAME = "Tejas Patel Resume.pdf";
const REMOTE_TIMEOUT_MS = 8000;

/**
 * Converts a Google Drive share URL into a direct download URL, or returns
 * any direct PDF URL unchanged.
 */
function resolveDownloadUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  const drivePathMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (drivePathMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(drivePathMatch[1])}`;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname === "drive.google.com") {
      const id = parsed.searchParams.get("id");
      if (id) {
        return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}`;
      }
    }
  } catch {
    // Fall through cleanly if the env string is malformed; fetch will trigger fallback.
  }

  return trimmed;
}

/** Verifies the %PDF magic header so HTML interstitial pages never masquerade as a PDF. */
function isPdfBuffer(bytes: Uint8Array): boolean {
  return (
    bytes.byteLength >= 4 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46
  );
}

function pdfResponse(
  body: ArrayBuffer,
  dispositionType: "inline" | "attachment",
  source: "remote" | "fallback"
): Response {
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${dispositionType}; filename="${FALLBACK_FILENAME}"`,
      "Content-Length": String(body.byteLength),
      "Cache-Control": "no-store, max-age=0",
      "X-Resume-Source": source,
    },
  });
}

export async function GET(request: NextRequest): Promise<Response> {
  const wantDownload = request.nextUrl.searchParams.get("download") === "1";
  const dispositionType = wantDownload ? "attachment" : "inline";
  const configuredUrl = process.env.RESUME_URL?.trim() || DEFAULT_RESUME_URL;
  const targetUrl = resolveDownloadUrl(configuredUrl);

  try {
    const upstream = await fetch(targetUrl, {
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(REMOTE_TIMEOUT_MS),
    });

    if (upstream.ok) {
      const buffer = await upstream.arrayBuffer();
      if (isPdfBuffer(new Uint8Array(buffer))) {
        return pdfResponse(buffer, dispositionType, "remote");
      }
    }
  } catch {
    // Fall back to the bundled PDF if Drive is unreachable or times out.
  }

  const fallbackPath = path.join(process.cwd(), "data", "resume-fallback.pdf");
  const fallbackNodeBuffer = await readFile(fallbackPath);
  const fallbackArrayBuffer = fallbackNodeBuffer.buffer.slice(
    fallbackNodeBuffer.byteOffset,
    fallbackNodeBuffer.byteOffset + fallbackNodeBuffer.byteLength
  );

  return pdfResponse(fallbackArrayBuffer, dispositionType, "fallback");
}
