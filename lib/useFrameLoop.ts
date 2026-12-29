import { useEffect, useRef, type RefObject } from "react";

export const prefersCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Calls `frame` on every animation frame, but only while the element is on screen. */
export function useFrameLoop(ref: RefObject<HTMLElement | null>, frame: (time: number) => void) {
  const latest = useRef(frame);
  useEffect(() => {
    latest.current = frame;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let id = 0;
    const step = (t: number) => {
      latest.current(t);
      id = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(id);
      if (entry.isIntersecting) id = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(id);
    };
  }, [ref]);
}
