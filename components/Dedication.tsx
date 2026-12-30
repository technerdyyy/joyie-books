import Image from "next/image";
import type { Book, Photo } from "@/lib/books";

/** Pixel sizes of the files in public/photos */
const SIZES: Record<Photo, { width: number; height: number }> = {
  hug: { width: 190, height: 200 },
  heart: { width: 218, height: 200 },
  kiss: { width: 178, height: 178 },
  cafe: { width: 314, height: 216 },
  beach: { width: 193, height: 228 },
  duo: { width: 232, height: 232 },
};

/** The first page inside every book: a small heading, the dedication line, then the cover couple's photo. */
export default function Dedication({ book, eager }: { book: Book; eager?: boolean }) {
  const size = SIZES[book.photo];
  // Photos are square or portrait only: a wide one is cropped to a square around its middle
  const ratio = Math.min(1, size.width / size.height);
  const width = Math.round(52 * Math.sqrt(ratio));
  return (
    <span className="ded">
      <span className="ded-head">For my favorite person</span>
      <span className="ded-line">Every page of this is ours.</span>
      <Image className="ded-photo" src={`/photos/${book.photo}.webp`} alt="" {...size} loading={eager ? "eager" : "lazy"} draggable={false} style={{ width: `${width}%`, aspectRatio: ratio }} />
    </span>
  );
}
