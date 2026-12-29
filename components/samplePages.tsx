import Image from "next/image";
import type { ReactNode } from "react";

const Photo = ({ name, wide }: { name: string; wide?: boolean }) => (
  <Image src={`/photos/${name}.webp`} alt="" width={300} height={300} loading="eager" className={wide ? "wide" : undefined} draggable={false} />
);

export type Side = { content: ReactNode; full?: boolean };

/** The sample book shown on the stage. Each leaf has a front (right page) and a reverse (left page). */
export const LEAVES: { front: Side; reverse: Side }[] = [
  {
    front: { content: <><big>For my favorite person</big><span>With all my love, always</span></> },
    reverse: { content: <Photo name="hug" />, full: true },
  },
  {
    front: { content: <><Photo name="cafe" wide /><big>Our first coffee</big><span>You ordered for both of us. I stayed for three hours.</span></> },
    reverse: { content: <><Photo name="kiss" /><span>Every photo needs one of these.</span></> },
  },
  {
    front: { content: <Photo name="beach" />, full: true },
    reverse: { content: <><big>What I love about you</big><span>How you laugh before the joke ends. How you always save me the last bite. How home is wherever you are.</span></> },
  },
  {
    front: { content: <><Photo name="heart" /><big>Still us</big></> },
    reverse: { content: <><big>Happy Valentine’s Day</big><span>The next chapter starts here.</span></> },
  },
];

/** The longer sample in the flip-through section */
export const FLIP_LEAVES = [
  ...LEAVES.slice(0, 3),
  {
    front: { content: <><Photo name="kiss" /><Photo name="cafe" /></>, full: true },
    reverse: { content: <><big>Still on our list</big><span>See the northern lights. Learn one dance properly. Grow old on the same couch.</span></> },
  },
  ...LEAVES.slice(3),
];
