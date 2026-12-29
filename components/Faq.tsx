import Image from "next/image";

const QUESTIONS = [
  ["When should I order for Valentine’s Day?", "By January 30 to be safe. Joyie prints usually take 2 to 5 days to make and 5 to 10 days to arrive."],
  ["How many photos do I need?", "Ten is a good start. We place them on the pages for you, and you can swap, move or add more before you order."],
  ["Can I see the book before I pay?", "Yes. The customizer builds your book in 3D as you go, so you can turn it around and read it page by page."],
  ["Can I choose the size and number of pages?", "Yes, both. Set them at the start in the customizer."],
  ["Does my photo go on the cover?", "On 40 of the covers, yes. If you’d rather keep the photos inside, the six in “No photo on the cover” are fully illustrated."],
  ["Where do you ship?", "Shipping is free within the USA. We also ship to Canada, the UK and Australia for a flat $15."],
  ["What if it arrives damaged?", "Email us a photo within 14 days of delivery and we’ll replace it or arrange a return. Each book is made just for you, so we can’t take returns for other reasons."],
];

export default function Faq() {
  return (
    <section id="faq" className="faq">
      <div className="ask">
        <h2>Before you say yes</h2>
        <p>Still unsure? Write to <a href="mailto:support@joyie.co">support@joyie.co</a>. We aim to reply within 24 hours.</p>
        <Image src="/covers/love-letters.webp" alt="Love Letters book cover" width={370} height={512} />
      </div>
      <div className="qs">
        {QUESTIONS.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
