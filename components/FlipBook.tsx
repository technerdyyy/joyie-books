"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { bySlug } from "@/lib/books";
import { CUSTOMIZER_URL } from "@/lib/config";
import { playPage } from "@/lib/pageSound";
import { prefersCalm, useFrameLoop } from "@/lib/useFrameLoop";
import { FLIP_LEAVES as SHEETS } from "./layoutPages";
import type { Side } from "./samplePages";

const COVER = bySlug("my-person");
/** Strips per sheet. More strips bend more smoothly. */
const STRIPS = 6;
/** Leaves: front cover, sheets, back cover */
const LEAVES = SHEETS.length + 2;
const LAST = LEAVES - 1;
const BOARD = 3;

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const smooth = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2);
const settle = (n: number) => 1 - (1 - n) ** 3;

const label = (pos: number) => {
  const total = SHEETS.length * 2;
  if (pos === 0) return "Front cover";
  if (pos === LEAVES) return "Back cover";
  if (pos === 1) return `Page 1 of ${total}`;
  if (pos === LAST) return `Page ${total} of ${total}`;
  return `Pages ${pos * 2 - 2} and ${pos * 2 - 1} of ${total}`;
};

const Page = ({ side }: { side: Side }) => <div className="fb-page">{side.content}</div>;

/** A sheet is a chain of strips, each hinged on the one before it, so the page can curl. */
function Strip({ index, front, reverse }: { index: number; front: Side; reverse: Side }) {
  return (
    <div className="fb-strip" style={{ "--i": index } as CSSProperties}>
      <div className="fb-face"><Page side={front} /></div>
      <div className="fb-face fb-rev"><Page side={reverse} /></div>
      {index + 1 < STRIPS && <Strip index={index + 1} front={front} reverse={reverse} />}
    </div>
  );
}

type Flight = { from: number; to: number; start: number; time: number; ease: (n: number) => number };

/** A sample book to flip through: drag a page, tap it, or use the arrows. */
export default function FlipBook() {
  /** How many leaves lie on the left: 0 is the closed front, LEAVES is the closed back */
  const [pos, setPos] = useState(0);
  const [sound, setSound] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const m = useRef({
    t: Array.from({ length: LEAVES }, () => 0),
    flights: Array.from({ length: LEAVES }, () => null as Flight | null),
    dirty: true,
    drag: null as { x: number; lastX: number; lastT: number; v: number; leaf: number; base: number } | null,
  });

  const draw = () => {
    const el = book.current;
    if (!el) return;
    const { t } = m.current;
    const pw = el.offsetWidth;
    const step = (pw * 0.085) / SHEETS.length;
    const find = <T extends HTMLElement>(name: string) => el.querySelector<T>(`.${name}`)!;
    const leaves = el.querySelectorAll<HTMLElement>(".fb-leaf");

    const closedFront = 1 - t[0];
    const closedBack = t[LAST];
    const closed = closedFront + closedBack;
    el.style.transform = `rotateX(${18 + closed * 9}deg) rotateY(${(closedBack - closedFront) * 19}deg) translateX(${((closedBack - closedFront) * pw) / 2}px)`;

    // Only the moving leaves and the ones they uncover need drawing
    const firstRight = t.findIndex((n) => n < 1);
    const lastLeft = t.findLastIndex((n) => n > 0);
    const from = (firstRight < 0 ? LEAVES : firstRight) - 1;
    const to = lastLeft + 1;

    const zRight = (i: number) => BOARD + clamp(SHEETS.length - i + 1, 0, SHEETS.length) * step;
    const zLeft = (i: number) => BOARD + clamp(i, 0, SHEETS.length) * step;

    leaves.forEach((leaf, i) => {
      const n = t[i];
      const angle = n * 180;
      leaf.style.visibility = i >= from && i <= to ? "visible" : "hidden";
      const z = zRight(i) + (zLeft(i) - zRight(i)) * n;
      if (i === 0 || i === LAST) {
        const board = i === 0 ? zRight(0) : BOARD;
        const landed = i === 0 ? BOARD : zLeft(LAST);
        leaf.style.transform = `translateZ(${board + (landed - board) * n}px) rotateY(${-angle}deg)`;
        leaf.style.setProperty("--shade", String(Math.sin(n * Math.PI) * 0.28));
        return;
      }
      // The free edge leads while the page is pulled up, and trails in the air on the way down
      const bend = 62 * Math.sin(n * Math.PI) * (Math.cos(n * Math.PI) * 0.8 + 0.3);
      let before = 0;
      const at = (s: number) => clamp(angle + bend * (clamp(s, 0, STRIPS - 1) / (STRIPS - 1) - 0.5), 0, 180);
      const shade = (s: number) => (Math.sin((at(s) * Math.PI) / 180) * 0.3).toFixed(3);
      leaf.style.transform = `translateZ(${z}px)`;
      // A page at rest is one flat piece, so no seams show between the strips
      leaf.classList.toggle("flat", n === 0 || n === 1);
      leaf.querySelectorAll<HTMLElement>(".fb-strip").forEach((strip, s) => {
        const a = at(s);
        strip.style.transform = `rotateY(${before - a}deg)`;
        strip.style.setProperty("--s0", shade(s - 0.5));
        strip.style.setProperty("--s1", shade(s + 0.5));
        before = a;
      });
    });

    // The paper block on each side grows and shrinks as pages move across
    const left = t.slice(1, LAST).reduce((sum, n) => sum + n, 0) * step;
    const right = SHEETS.length * step - left;
    const size = (name: string, side: "width" | "height", px: number) => {
      const edge = find(name);
      edge.style[side] = `${px}px`;
      edge.style.visibility = px < 0.3 ? "hidden" : "visible";
    };
    size("fb-tail-l", "height", left);
    size("fb-fore-l", "width", left);
    size("fb-tail-r", "height", right);
    size("fb-fore-r", "width", right);
    size("fb-spine", "width", closedFront > 0 ? closedFront * (SHEETS.length * step + 2 * BOARD) : closedBack * (SHEETS.length * step + 2 * BOARD));

    // Shadows the lifted page throws on the pages below it
    const moving = t.find((n) => n > 0 && n < 1) ?? 0;
    const lift = Math.sin(moving * Math.PI);
    const castR = find("fb-cast-r");
    const castL = find("fb-cast-l");
    castR.style.transform = `translateZ(${(to <= LAST ? zRight(to) : 0) + 0.6}px)`;
    castR.style.opacity = String(to <= LAST ? lift * (1 - moving * 0.6) : 0);
    castL.style.transform = `translateZ(${(from >= 0 ? zLeft(from) : 0) + 0.6}px)`;
    castL.style.opacity = String(from >= 0 ? lift * (0.4 + moving * 0.6) : 0);
    find("fb-floor-l").style.opacity = String(clamp(t[0] * 2 - 1, 0, 1) ** 2);
    find("fb-floor-r").style.opacity = String(clamp(1 - closedBack * 2, 0, 1) ** 2);
  };

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      m.current.dirty = true;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useFrameLoop(stage, (now) => {
    const { t, flights } = m.current;
    flights.forEach((flight, i) => {
      if (!flight) return;
      const n = clamp((now - flight.start) / flight.time, 0, 1);
      t[i] = n === 1 ? flight.to : flight.from + (flight.to - flight.from) * flight.ease(n);
      if (n === 1) flights[i] = null;
      m.current.dirty = true;
    });
    if (!m.current.dirty) return;
    m.current.dirty = false;
    draw();
  });

  /** Sends leaf `i` to the left (1) or right (0) */
  const send = (i: number, to: 0 | 1, released = false) => {
    const from = m.current.t[i];
    const calm = prefersCalm();
    m.current.flights[i] = {
      from,
      to,
      start: performance.now(),
      time: calm ? 1 : released ? 240 + 420 * Math.abs(to - from) : i === 0 || i === LAST ? 950 : 780,
      ease: released ? settle : smooth,
    };
  };

  const go = (by: 1 | -1) => {
    const next = pos + by;
    if (next < 0 || next > LEAVES) return;
    const leaf = by > 0 ? pos : next;
    send(leaf, by > 0 ? 1 : 0);
    if (sound) playPage(leaf === 0 || leaf === LAST);
    setPos(next);
  };

  const release = (tapX: number | null) => {
    const { drag, t } = m.current;
    m.current.drag = null;
    if (!drag) return;
    if (drag.leaf < 0) {
      if (tapX === null || !stage.current) return;
      const box = stage.current.getBoundingClientRect();
      const leftSide = tapX < box.left + box.width / 2;
      go(pos === 0 ? 1 : pos === LEAVES || leftSide ? -1 : 1);
      return;
    }
    const n = t[drag.leaf];
    const flicked = performance.now() - drag.lastT < 90 ? drag.v : 0;
    const turned = flicked < -0.35 ? true : flicked > 0.35 ? false : drag.base < 0.5 ? n > 0.35 : n > 0.65;
    send(drag.leaf, turned ? 1 : 0, true);
    const next = turned ? drag.leaf + 1 : drag.leaf;
    if (next !== pos && sound) playPage(drag.leaf === 0 || drag.leaf === LAST);
    setPos(next);
  };

  return (
    <section id="flip" className="flip" aria-label="Flip through a sample book">
      <div className="head">
        <h2>Go on, turn the page</h2>
        <p className="fb-cue"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>Drag or tap to flip through</p>
      </div>
      <div className="fb-wrap">
        <button type="button" className="round fb-sound" aria-label="Page-turning sound" aria-pressed={sound} title={sound ? "Sound on" : "Sound off"} onClick={() => setSound(!sound)}>
          <svg viewBox="0 0 24 24"><path d="M11 5L6.5 9H3v6h3.5l4.5 4z" />{sound ? <path d="M15 9a4.5 4.5 0 010 6M18 6a9 9 0 010 12" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}</svg>
        </button>
      <div
        className="fb-stage"
        ref={stage}
        tabIndex={0}
        role="group"
        aria-label="Sample book. Use the left and right arrow keys to turn the pages."
        style={{ "--c": COVER.color } as CSSProperties}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          else if (e.key === "ArrowLeft") go(-1);
          else return;
          e.preventDefault();
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          m.current.drag = { x: e.clientX, lastX: e.clientX, lastT: performance.now(), v: 0, leaf: -1, base: 0 };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const { drag, t, flights } = m.current;
          if (!drag || !book.current) return;
          const dx = e.clientX - drag.x;
          if (drag.leaf < 0) {
            if (Math.abs(dx) < 6) return;
            const leaf = dx < 0 ? pos : pos - 1;
            if (leaf < 0 || leaf > LAST) return;
            drag.leaf = leaf;
            drag.base = t[leaf];
            flights[leaf] = null;
          }
          const now = performance.now();
          drag.v = drag.v * 0.4 + ((e.clientX - drag.lastX) / Math.max(1, now - drag.lastT)) * 0.6;
          drag.lastX = e.clientX;
          drag.lastT = now;
          t[drag.leaf] = clamp(drag.base - dx / (book.current.offsetWidth * 1.7), 0, 1);
          m.current.dirty = true;
        }}
        onPointerUp={(e) => release(e.clientX)}
        onPointerCancel={() => release(null)}
      >
        <div className="fb-book" ref={book} aria-hidden="true">
          <i className="fb-floor fb-floor-l" />
          <i className="fb-floor fb-floor-r" />
          <i className="fb-spine" />
          <i className="fb-tail fb-tail-l" />
          <i className="fb-tail fb-tail-r" />
          <i className="fb-fore fb-fore-l" />
          <i className="fb-fore fb-fore-r" />
          <i className="fb-cast fb-cast-l" />
          <i className="fb-cast fb-cast-r" />
          <div className="fb-leaf fb-front">
            <div className="fb-board fb-out">
              <Image src={`/covers/${COVER.slug}.webp`} alt="" width={498} height={686} loading="eager" draggable={false} />
              <i className="fb-light" />
            </div>
            <div className="fb-board fb-in" />
            <i className="fb-lip" />
          </div>
          {SHEETS.map((sheet, i) => (
            <div key={i} className="fb-leaf"><Strip index={0} front={sheet.front} reverse={sheet.reverse} /></div>
          ))}
          <div className="fb-leaf fb-back">
            <div className="fb-board fb-in" />
            <div className="fb-board fb-out"><Image src="/logo.png" alt="" width={459} height={121} draggable={false} /></div>
            <i className="fb-lip" />
          </div>
        </div>
      </div>
      </div>
      <div className="fb-bar">
        <button type="button" className="round" aria-label="Previous page" disabled={pos === 0} onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        </button>
        <span className="fb-where" aria-live="polite">{label(pos)}</span>
        <button type="button" className="round" aria-label="Next page" disabled={pos === LEAVES} onClick={() => go(1)}>
          <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
        </button>
      </div>
      <a className="btn clay" href={CUSTOMIZER_URL}>Start your book</a>
      <p className="fb-note">A sample book, laid out the way yours will be.</p>
    </section>
  );
}
