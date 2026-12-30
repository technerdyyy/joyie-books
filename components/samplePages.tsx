import Image from "next/image";
import type { ReactNode } from "react";
import type { Book } from "@/lib/books";
import Dedication from "./Dedication";

const Photo = ({ name, wide }: { name: string; wide?: boolean }) => (
  <Image src={`/photos/${name}.webp`} alt="" width={300} height={300} loading="eager" className={wide ? "wide" : undefined} draggable={false} />
);

export type Side = { content: ReactNode; full?: boolean };

/** The sample book shown on the stage. Each leaf has a front (right page) and a reverse (left page). It opens on the dedication page, with the photo of the couple on that book's cover. */
export const sampleLeaves = (book: Book): { front: Side; reverse: Side }[] => [
  {
    front: { content: <Dedication book={book} eager />, full: true },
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
