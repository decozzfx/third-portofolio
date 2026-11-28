import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export interface ImageSize {
  width: number;
  height: number;
}

// Reads pixel size from a PNG, JPEG or WebP under public/ at build time (no dependency).
export function readPublicImageSize(publicPath: string): ImageSize | undefined {
  try {
    return parseImageSize(readFileSync(join(process.cwd(), "public", publicPath)));
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`Cannot read image size for ${publicPath}: ${message}`);
  }
}

function parseImageSize(buf: Buffer): ImageSize | undefined {
  // Shortest header we read from is the WebP VP8 one (30 bytes).
  if (buf.length < 30) return undefined;
  if (buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const kind = buf.toString("ascii", 12, 16);
    if (kind === "VP8X") {
      return {
        width: buf.readUIntLE(24, 3) + 1,
        height: buf.readUIntLE(27, 3) + 1,
      };
    }
    if (kind === "VP8 ") {
      return {
        width: buf.readUInt16LE(26) & 0x3fff,
        height: buf.readUInt16LE(28) & 0x3fff,
      };
    }
    if (kind === "VP8L") {
      const bits = buf.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
    return undefined;
  }
  if (buf.readUInt16BE(0) === 0xffd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) return undefined;
      const marker = buf[i + 1];
      const isSof =
        marker >= 0xc0 &&
        marker <= 0xcf &&
        ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isSof) {
        return {
          height: buf.readUInt16BE(i + 5),
          width: buf.readUInt16BE(i + 7),
        };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return undefined;
}

// Smaller "-800" sibling made for WebP files wider than 1000px; undefined when none exists.
export function smallVariant(src: string, width?: number): string | undefined {
  return width && width > 1000 && src.endsWith(".webp")
    ? src.replace(/\.webp$/, "-800.webp")
    : undefined;
}

// Smaller "-480" sibling made for phone-sized screenshots; undefined when none exists.
export function phoneVariant(src: string): string | undefined {
  const small = src.replace(/\.webp$/, "-480.webp");
  return small !== src && existsSync(join(process.cwd(), "public", small)) ? small : undefined;
}
