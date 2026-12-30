import Image from "next/image";
import type { CSSProperties } from "react";
import type { Side } from "./samplePages";

/** Only photos of the couple on the My Person cover, in public/photos/couple. The cafe and beach photos show other people. */
const PHOTOS = {
  "heart-hands-black-and-white": { width: 1040, height: 694 },
  "heart-hands-full": { width: 816, height: 1040 },
  "heart-hands-square": { width: 1040, height: 1040 },
  "heart-hands-warm": { width: 1038, height: 1040 },
  "hug-black-and-white": { width: 1036, height: 1040 },
  "hug-full": { width: 798, height: 1040 },
  "hug-warm": { width: 1036, height: 1040 },
  "hug-wide": { width: 1040, height: 780 },
  "kiss-black-and-white": { width: 1040, height: 1040 },
  "kiss-full": { width: 832, height: 1040 },
  "kiss-soft": { width: 832, height: 1040 },
  "kiss-square": { width: 1040, height: 1040 },
  "small-heart-warm": { width: 439, height: 560 },
  "small-heart-black-and-white": { width: 439, height: 560 },
  "small-hug-warm": { width: 457, height: 560 },
  "small-hug-black-and-white": { width: 457, height: 560 },
  "small-kiss-black-and-white": { width: 448, height: 560 },
};
/** Which photo, and the point to center on (0 to 1) when the frame is a different shape */
type Shot = [name: keyof typeof PHOTOS, x?: number, y?: number];

/** Left, top, width and height in % of the page, and the photo */
type Frame = [x: number, y: number, w: number, h: number, shot: Shot];

/** Page height divided by its width */
const TALL = 1.377;

// Every crop keeps both heads whole. Square photos only go in square frames or wider ones.
const full = (a: Shot): Frame[] => [[0, 0, 100, 100, a]];
const wide = (a: Shot): Frame[] => [[0, 23.5, 100, 53, a]];
const square = (a: Shot): Frame[] => [[7, 50 - 43 / TALL, 86, 86 / TALL, a]];
const steps = (a: Shot, b: Shot): Frame[] => [[7, 7, 56, 56 / TALL, a], [37, 93 - 56 / TALL, 56, 56 / TALL, b]];

/** For the collages: every measure is in % of the page width, so gaps are even both ways */
const even = (frames: Frame[]): Frame[] => frames.map(([x, y, w, h, shot]) => [x, y / TALL, w, h / TALL, shot]);

/** Two small photos beside a large one, over a wide one and a small one */
const mosaic = (a: Shot, b: Shot, large: Shot, low: Shot, corner: Shot): Frame[] =>
  even([
    [7, 16.3, 25, 34.1, a],
    [7, 52.6, 25, 34.1, b],
    [34.2, 16.3, 58.8, 70.4, large],
    [7, 88.9, 53.8, 32.5, low],
    [63, 88.9, 30, 32.5, corner],
  ]);

/** One photo and four small ones over a wide one */
const cluster = (lead: Shot, a: Shot, b: Shot, c: Shot, d: Shot, low: Shot): Frame[] =>
  even([
    [7, 12.8, 40, 56, lead],
    [49.2, 12.8, 20.8, 26.9, a],
    [72.2, 12.8, 20.8, 26.9, b],
    [49.2, 41.9, 20.8, 26.9, c],
    [72.2, 41.9, 20.8, 26.9, d],
    [7, 71, 86, 53.8, low],
  ]);

/** Sizes the photo to cover its frame, centered on the chosen point */
const crop = ([name, x = 0.5, y = 0.5]: Shot, w: number, h: number): CSSProperties => {
  const { width, height } = PHOTOS[name];
  const ratio = width / height / (w / (h * TALL));
  const across = Math.max(1, ratio) * 100;
  const down = Math.max(1, 1 / ratio) * 100;
  const place = (at: number, size: number) => Math.min(0, Math.max(100 - size, 50 - at * size));
  return { width: `${across}%`, height: `${down}%`, left: `${place(x, across)}%`, top: `${place(y, down)}%` };
};

const page = (frames: Frame[]): Side => ({
  content: frames.map(([x, y, w, h, shot], i) => (
    <span key={i} className="fb-photo" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}>
      <Image src={`/photos/couple/${shot[0]}.webp`} alt="" {...PHOTOS[shot[0]]} loading="eager" draggable={false} style={crop(shot, w, h)} />
    </span>
  )),
});

/** The flip-through book: ten pages of photos, no text. */
export const FLIP_LEAVES: { front: Side; reverse: Side }[] = [
  { front: page(full(["heart-hands-full"])), reverse: page(full(["hug-full"])) },
  { front: page(mosaic(["small-heart-warm"], ["small-hug-black-and-white"], ["kiss-soft"], ["heart-hands-black-and-white"], ["hug-warm"])), reverse: page(square(["heart-hands-warm"])) },
  { front: page(full(["kiss-full", 0.45])), reverse: page(steps(["hug-black-and-white"], ["kiss-black-and-white"])) },
  { front: page(wide(["heart-hands-black-and-white"])), reverse: page(cluster(["kiss-full", 0.45], ["small-heart-black-and-white"], ["small-hug-warm"], ["small-kiss-black-and-white", 0.45], ["small-heart-warm"], ["hug-wide"])) },
  { front: page(square(["heart-hands-square"])), reverse: page(steps(["kiss-square"], ["hug-warm"])) },
];
