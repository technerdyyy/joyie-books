import type { Metadata, Viewport } from "next";
import { Fustat, Young_Serif } from "next/font/google";
import "./globals.css";

const youngSerif = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--font-young-serif" });
const fustat = Fustat({ subsets: ["latin"], variable: "--font-fustat" });

const title = "Valentine photo books | Joyie";
const description =
  "Pick one of 46 Valentine covers, add your photos, and turn the two of you into a real hardback book.";

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };
export const viewport: Viewport = { themeColor: "#fff4ea" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${youngSerif.variable} ${fustat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
