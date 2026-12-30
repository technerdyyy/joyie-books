"use client";

import { useState, type CSSProperties } from "react";
import { ALL_BOOKS, COLLECTIONS } from "@/lib/books";
import Book3D from "./Book3D";
import Dedication from "./Dedication";
import { useSelection } from "./Selection";

const NAMES = Object.keys(COLLECTIONS);

export default function Covers() {
  const { view } = useSelection();
  const [name, setName] = useState(NAMES[0]);
  const books = COLLECTIONS[name];

  return (
    <section id="covers" className="covers">
      <div className="head">
        <h2>Find the one that’s you two</h2>
        <p>{ALL_BOOKS.length} covers, six moods. <span className="mouse">Hover to peek inside. </span>Tap one to pick it up.</p>
      </div>
      <div className="pills" role="group" aria-label="Cover collections">
        {NAMES.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={n === name}
            onClick={(e) => {
              setName(n);
              e.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="panel cream">
        <div className={books.length === 6 ? "grid six" : "grid"}>
          {books.map((book, i) => (
            <button key={book.slug} type="button" className="card" style={{ "--i": i } as CSSProperties} aria-haspopup="dialog" onClick={(e) => view(book, e.currentTarget.querySelector<HTMLElement>(".bk"))}>
              <span className="set">
                <Book3D book={book} peek={<Dedication book={book} />} />
              </span>
              <strong>{book.title}</strong>
              <small>{book.line}</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
