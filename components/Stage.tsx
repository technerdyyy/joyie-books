"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { isDark } from "@/lib/books";
import { customizerUrl } from "@/lib/config";
import { prefersCalm, useFrameLoop } from "@/lib/useFrameLoop";
import Book3D from "./Book3D";
import Heart from "./Heart";
import { sampleLeaves } from "./samplePages";
import { useSelection } from "./Selection";

const REST = { rx: -5, ry: 25 };
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

type Puff = { id: number; style: CSSProperties };

export default function Stage() {
  const { viewing } = useSelection();
  return viewing ? <Viewer /> : null;
}

/** The 3D book in a full-screen dialog, over the dimmed and blurred page. */
function Viewer() {
  const { book, spread, setSpread, from, close } = useSelection();
  const dialog = useRef<HTMLDialogElement>(null);
  const [exit, setExit] = useState("");
  const [puffs, setPuffs] = useState<Puff[]>([]);
  const table = useRef<HTMLDivElement>(null);
  const turn = useRef<HTMLDivElement>(null);
  const floor = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const motion = useRef({ ...REST, idle: true, spin: 0, down: null as { x: number; y: number; moved: number; onBook: boolean } | null });
  const open = spread > 0;
  const leaves = sampleLeaves(book);
  const SPREADS = leaves.length + 1;

  /** Moves the book between its place on the page and the middle of the viewer. */
  const fly = (direction: "normal" | "reverse") => {
    if (!from || !table.current || !turn.current || prefersCalm()) return;
    const a = from.getBoundingClientRect();
    const b = table.current.getBoundingClientRect();
    const x = a.left + a.width / 2 - b.left - b.width / 2;
    const y = a.top + a.height / 2 - b.top - b.height / 2;
    return table.current.animate(
      [{ transform: `translate(${x}px, ${y}px) scale(${a.height / turn.current.offsetHeight})` }, { transform: "none" }],
      { duration: direction === "normal" ? 650 : 380, easing: "cubic-bezier(.3,.7,.2,1)", direction, fill: "backwards" },
    );
  };

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el) return;
    el.showModal();
    table.current?.focus({ preventScroll: true });
    const flight = fly("normal");
    from?.toggleAttribute("data-out", true);
    return () => {
      flight?.cancel();
      from?.toggleAttribute("data-out", false);
      el.close(); // gives focus back to the button that opened it
    };
    // Runs once: the viewer is mounted fresh every time it opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const leave = () => {
    if (exit) return;
    const home = from;
    // A book opened from the hero button has no place to go back to, so it fades instead
    setExit(home ? " leaving" : " leaving fade");
    setSpread(0);
    if (prefersCalm()) close();
    else {
      if (home) fly("reverse");
      setTimeout(close, 340);
    }
  };

  useFrameLoop(table, (t) => {
    const m = motion.current;
    if (!turn.current) return;
    if (!m.down) {
      if (m.idle) {
        const calm = prefersCalm();
        const ease = calm ? 1 : 0.07;
        const sway = calm ? 0 : Math.sin(t / 1500);
        m.ry += ((open ? sway * 3 : REST.ry + sway * 7) - m.ry) * ease;
        m.rx += ((open ? 16 : REST.rx) - m.rx) * ease;
      } else {
        m.ry += m.spin;
        m.spin *= 0.94;
        if (open) m.ry += (clamp(m.ry, -38, 38) - m.ry) * 0.15;
      }
    }
    const scale = innerWidth < 900 && !open ? 1.25 : 1;
    turn.current.style.transform = `scale(${scale}) rotateX(${m.rx}deg) rotateY(${m.ry}deg)`;
    if (floor.current) {
      // The shadow turns with the book: it slants along the bottom edge and narrows as the book turns side-on
      const a = (m.ry * Math.PI) / 180;
      const width = Math.abs(Math.cos(a)) + Math.abs(Math.sin(a)) * 0.3;
      floor.current.style.transform = `translateX(4%) rotate(${Math.sin(2 * a) * -6.5}deg) scaleX(${width * 0.85})`;
    }
  });

  const settle = () => {
    const m = motion.current;
    m.idle = true;
    m.ry = ((((m.ry + 180) % 360) + 360) % 360) - 180;
  };

  const go = (to: number) => {
    const next = clamp(to, 0, SPREADS);
    if (next === spread) return;
    if (!open && !prefersCalm()) {
      setPuffs(
        Array.from({ length: 9 }, (_, i) => ({
          id: nextId.current++,
          style: {
            "--x": `${Math.round(Math.random() * 520 - 260)}px`,
            "--y": `${-Math.round(140 + Math.random() * 190)}px`,
            "--q": `${Math.round(Math.random() * 60 - 30)}deg`,
            "--p": i % 2 ? "#e0313f" : "#f58fae",
            animationDelay: `${i * 50}ms`,
          } as CSSProperties,
        })),
      );
    }
    settle();
    setSpread(next);
  };

  return (
    <dialog
      ref={dialog}
      className={`stage${open ? " isopen" : ""}${exit}`}
      aria-label="3D book preview"
      onCancel={(e) => {
        e.preventDefault();
        leave();
      }}
      onClose={(e) => {
        if (!e.currentTarget.open) close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) leave();
      }}
    >
      <button type="button" className="round shut" aria-label="Close the 3D preview" onClick={leave}>
        <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <div
        className="table"
        ref={table}
        tabIndex={0}
        role="group"
        aria-label="3D book. Drag to turn it, use the left and right arrow keys to turn pages."
        onPointerDown={(e) => {
          motion.current.down = { x: e.clientX, y: e.clientY, moved: 0, onBook: !!turn.current?.contains(e.target as Node) };
          motion.current.spin = 0;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const m = motion.current;
          if (!m.down) return;
          const dx = e.clientX - m.down.x;
          const dy = e.clientY - m.down.y;
          m.down = { ...m.down, x: e.clientX, y: e.clientY, moved: m.down.moved + Math.abs(dx) + Math.abs(dy) };
          if (m.down.moved > 6) {
            m.idle = false;
            m.ry += dx * 0.45;
            m.spin = clamp(dx * 0.45, -9, 9);
            m.rx = clamp(m.rx - dy * 0.25, -40, 28);
          }
        }}
        onPointerUp={(e) => {
          const { down } = motion.current;
          motion.current.down = null;
          if (!down || down.moved > 6) return;
          if (!down.onBook) return leave();
          const box = e.currentTarget.getBoundingClientRect();
          go(spread + (open && e.clientX < box.left + box.width / 2 ? -1 : 1));
        }}
        onPointerCancel={() => {
          motion.current.down = null;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(spread + 1);
          else if (e.key === "ArrowLeft") go(spread - 1);
          else return;
          e.preventDefault();
        }}
      >
        <div className={`turn${open ? " open" : ""}`} ref={turn}>
          <Book3D
            key={book.slug}
            book={book}
            eager
            back={<Image src={isDark(book.color) ? "/logo-cream.png" : "/logo.png"} alt="" width={459} height={121} draggable={false} />}
            coverStyle={{
              "--o": open ? "-180deg" : "0deg",
              "--cz": open ? "calc(var(--d)/2 - 3.6px)" : "calc(var(--d)/2)",
            } as CSSProperties}
          >
            <i className="last"><big>To be continued</big></i>
            {leaves.map((leaf, i) => {
              const flipped = i + 1 < spread;
              return (
                <span
                  key={i}
                  className="leaf"
                  style={{
                    "--a": flipped ? "-180deg" : "0deg",
                    "--z": `calc(var(--d)/2 - ${(1.6 + (flipped ? -i : i) * 0.3).toFixed(1)}px)`,
                  } as CSSProperties}
                >
                  <span className={leaf.front.full ? "side full" : "side"}>{leaf.front.content}</span>
                  <span className={leaf.reverse.full ? "side b full" : "side b"}>{leaf.reverse.content}</span>
                </span>
              );
            })}
          </Book3D>
        </div>
        <div className="floor" ref={floor} />
        {puffs.map((p) => (
          <Heart key={p.id} className="puff" style={p.style} onAnimationEnd={() => setPuffs((all) => all.filter((q) => q.id !== p.id))} />
        ))}
      </div>

      <div className="about">
        <h2>Pick it up, turn it around</h2>
        <p className="lead">Drag the book to see the spine and the back. Tap it to open, then tap the pages to turn them.</p>
        <p className="now" aria-live="polite">
          <strong>{book.title}</strong>
          <span>{book.line}</span>
        </p>
        <div className="row">
          <a className="btn clay" href={customizerUrl(book.slug)}>Choose this book</a>
          <button type="button" className="btn line" onClick={() => go(open ? 0 : 1)}>{open ? "Close the book" : "Open the book"}</button>
        </div>
        <div className="row turnrow">
          <button type="button" className="round" aria-label="Previous page" disabled={!open} onClick={() => go(spread - 1)}>
            <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <span className="where">Spread {Math.max(spread, 1)} of {SPREADS}</span>
          <button type="button" className="round" aria-label="Next page" disabled={spread >= SPREADS} onClick={() => go(spread + 1)}>
            <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </dialog>
  );
}
