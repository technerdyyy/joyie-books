/** The first page inside every book: a small heading, the dedication line, then an empty frame where the customer's photo goes. */
export default function Dedication() {
  return (
    <span className="ded">
      <span className="ded-head">For my favorite person</span>
      <span className="ded-line">Every page of this is ours.</span>
      <span className="ded-photo">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2" /><circle cx="8.5" cy="10" r="1.6" /><path d="M3.5 17.5l5-5 3.5 3.5 3-3 5.5 5" /></svg>
      </span>
    </span>
  );
}
