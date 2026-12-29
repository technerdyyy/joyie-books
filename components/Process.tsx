import Image from "next/image";
import { bySlug } from "@/lib/books";
import Book3D from "./Book3D";
import Heart from "./Heart";

const Cover = ({ slug }: { slug: string }) => <Image src={`/covers/${slug}.webp`} alt="" width={498} height={686} />;
const Photo = ({ name }: { name: string }) => <Image src={`/photos/${name}.webp`} alt="" width={300} height={300} />;

const STEPS = [
  {
    title: "Choose a cover",
    text: "Pick the design that sounds like you, then your book size and number of pages.",
    film: <div className="film f1" aria-hidden="true"><Cover slug="my-person" /><Cover slug="on-cloud-nine" /><Cover slug="be-mine" /></div>,
  },
  {
    title: "Add your photos",
    text: "Ten is enough to begin. We lay them out, and you can change anything.",
    film: <div className="film f2" aria-hidden="true"><div className="sheet"><Photo name="cafe" /><Photo name="heart" /><Photo name="beach" /></div></div>,
  },
  {
    title: "See it in 3D",
    text: "Your finished book appears on screen. Drag it, open it and check every page.",
    film: (
      <div className="film f3" aria-hidden="true">
        <div className="spin"><Book3D book={bySlug("forever-us")} /></div>
        <svg className="hand" viewBox="0 0 32 32"><path d="M12 28c-3-3-6-8-7-10-.8-1.700 1.600-3 3-1.300L11 20V7.500a2 2 0 0 1 4 0V15l8.500 1.700c1.800.4 2.800 1.700 2.600 3.500L25 28z" /></svg>
      </div>
    ),
  },
  {
    title: "We print and mail it",
    text: "It’s made to order for you, with a tracking link sent when it leaves us.",
    film: <div className="film f4" aria-hidden="true"><div className="post"><Cover slug="love-letters" /><i className="front" /><Heart className="seal" /></div></div>,
  },
];

export default function Process() {
  return (
    <section id="how" className="how">
      <div className="head">
        <h2>From camera roll to keepsake</h2>
        <p>You make it in your browser. We print it and send it.</p>
      </div>
      <ol>
        {STEPS.map((s) => (
          <li key={s.title}>
            {s.film}
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
