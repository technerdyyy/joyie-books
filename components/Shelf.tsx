"use client";

import { bySlug, type Book } from "@/lib/books";
import Book3D from "./Book3D";
import { useSelection } from "./Selection";

/** The five books on display. On phones each group gets its own shelf. */
const GROUPS = [
  ["better-together", "my-person", "forever-us"],
  ["love-mixtape", "on-cloud-nine"],
].map((slugs) => slugs.map(bySlug));

export default function Shelf() {
  const { view } = useSelection();
  const slot = (book: Book) => (
    <button
      key={book.slug}
      type="button"
      className="slot"
      aria-label={`${book.title}, open in 3D`}
      aria-haspopup="dialog"
      onClick={(e) => view(book, e.currentTarget.querySelector<HTMLElement>(".bk"))}
    >
      <Book3D book={book} eager />
    </button>
  );
  return (
    <div className="shelf" id="shelf">
      <div className="boards">
        {GROUPS.map((books) => <div key={books[0].slug} className="board">{books.map(slot)}</div>)}
      </div>
      <p className="shelfnote">Five favorites, fresh off the shelf. Pull one out.</p>
    </div>
  );
}
