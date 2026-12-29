import Image from "next/image";
import { CUSTOMIZER_URL } from "@/lib/config";

const COLUMNS: [string, [string, string][]][] = [
  ["Books", [["Covers", "#covers"], ["3D preview", "#shelf"], ["How it works", "#how"], ["FAQ", "#faq"]]],
  ["Help", [
    ["Track order", "https://joyie.co/pages/track-order"],
    ["Shipping", "https://joyie.co/policies/shipping-policy"],
    ["Returns", "https://joyie.co/policies/refund-policy"],
    ["Contact", "https://joyie.co/pages/contact"],
  ]],
  ["Follow", [
    ["Instagram", "https://www.instagram.com/joyie.co"],
    ["Pinterest", "https://www.pinterest.com/Joyie_shop/"],
    ["Facebook", "https://www.facebook.com/joyie.co"],
  ]],
];

export default function Footer() {
  return (
    <footer className="panel cream">
      <div className="foot">
        <div className="sign">
          <Image src="/logo.png" alt="Joyie.co" width={190} height={50} />
          <p>Personalized gifts made from your photos, your names and your favorite memories.</p>
          <a className="btn clay" href={CUSTOMIZER_URL}>Start your book</a>
        </div>
        {COLUMNS.map(([title, links]) => (
          <div key={title}>
            <h3>{title}</h3>
            {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          </div>
        ))}
        <p className="legal">
          <span>© 2026 Joyie</span>
          <a href="https://joyie.co/policies/terms-of-service">Terms</a>
          <a href="https://joyie.co/policies/privacy-policy">Privacy</a>
        </p>
      </div>
    </footer>
  );
}
