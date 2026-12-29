import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { type Book } from "@/lib/books";

export const bookColors = (book: Book) =>
  ({ "--c": book.color }) as CSSProperties;

type Props = {
  book: Book;
  /** Shown on the first page when the cover swings open */
  peek?: ReactNode;
  back?: ReactNode;
  coverStyle?: CSSProperties;
  eager?: boolean;
  /** Extra pages between the back board and the cover */
  children?: ReactNode;
};

/** One hardback, built from flat faces. Size comes from --w (width) and --d (depth). */
export default function Book3D({ book, peek, back, coverStyle, eager, children }: Props) {
  return (
    <span className="bk" style={bookColors(book)}>
      <i className="back">{back}</i>
      <i className="in" />
      <i className="pr" />
      <i className="pt" />
      <i className="pb" />
      <i className="sp" />
      <i className="pp">{peek}</i>
      {children}
      <span className="cv" style={coverStyle}>
        <Image src={`/covers/${book.slug}.webp`} alt="" width={498} height={686} loading={eager ? "eager" : "lazy"} decoding={eager ? "sync" : "async"} draggable={false} />
        <i className="gl" />
        <i className="ep" />
      </span>
    </span>
  );
}
