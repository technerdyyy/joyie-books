import { CUSTOMIZER_URL } from "@/lib/config";

const FACTS = [
  ["46", "Valentine covers, 40 of them with your photo on the front"],
  ["10", "photos are enough to start"],
  ["3D", "preview of every page before you order"],
  ["Free", "shipping within the USA"],
];

export default function Summary() {
  return (
    <section className="sum panel pine" aria-label="In short">
      <div className="spread">
        <div className="pageL">
          <h2>In short, it’s your story, bound</h2>
          <p>
            Joyie has been turning photos into gifts for the wall. Now those photos can have pages too. Choose a cover, fill it with
            the two of you, and hand over something they’ll still be opening years from now.
          </p>
          <a className="btn clay" href={CUSTOMIZER_URL}>Start your book</a>
        </div>
        <dl className="pageR">
          {FACTS.map(([term, text]) => (
            <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
