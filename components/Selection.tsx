"use client";

import { createContext, useContext, useState } from "react";
import { bySlug, type Book } from "@/lib/books";

type Selection = {
  book: Book;
  /** 0 is closed, 1 and up are open spreads */
  spread: number;
  setSpread: (n: number) => void;
  /** Swaps the book in the viewer */
  pick: (book: Book) => void;
  /** Opens the viewer. `from` is the book on the page that was clicked, so it can fly out of its place. */
  view: (book: Book, from?: HTMLElement | null) => void;
  viewing: boolean;
  from: HTMLElement | null;
  close: () => void;
};

const Context = createContext<Selection | null>(null);

/** Shares the 3D viewer with the hero shelf and the cover grid. */
export function SelectionProvider({ children }: { children: React.ReactNode }) {
  const [book, setBook] = useState(() => bySlug("my-person"));
  const [spread, setSpread] = useState(0);
  const [viewing, setViewing] = useState(false);
  const [from, setFrom] = useState<HTMLElement | null>(null);
  const pick = (next: Book) => {
    setBook(next);
    setSpread(0);
  };
  const view = (next: Book, source: HTMLElement | null = null) => {
    pick(next);
    setFrom(source);
    setViewing(true);
  };
  const close = () => setViewing(false);
  return <Context value={{ book, spread, setSpread, pick, view, viewing, from, close }}>{children}</Context>;
}

export function useSelection() {
  const value = useContext(Context);
  if (!value) throw new Error("useSelection needs a SelectionProvider");
  return value;
}
