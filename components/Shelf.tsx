import { bySlug, type Book } from "@/lib/books";
import Book3D from "./Book3D";

/** The six books on display. They only react to hover. On phones each group gets its own shelf. */
const GROUPS = [
  ["better-together", "my-person", "forever-us"],
  ["love-mixtape", "on-cloud-nine", "love-you-more"],
].map((slugs) => slugs.map(bySlug));

export default function Shelf() {
  const slot = (book: Book) => (
    <div key={book.slug} className="slot" role="img" aria-label={`${book.title} book`}>
      <Book3D book={book} eager />
    </div>
  );
  return (
    <div className="shelf" id="shelf">
      <div className="boards">
        {GROUPS.map((books) => <div key={books[0].slug} className="board">{books.map(slot)}</div>)}
      </div>
      <p className="shelfnote">Six favorites, fresh off the shelf.</p>
    </div>
  );
}
