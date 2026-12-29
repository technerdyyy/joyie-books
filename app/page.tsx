import AnnouncementBar from "@/components/AnnouncementBar";
import Covers from "@/components/Covers";
import Faq from "@/components/Faq";
import FlipBook from "@/components/FlipBook";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import { SelectionProvider } from "@/components/Selection";
import Stage from "@/components/Stage";

export default function Home() {
  return (
    <SelectionProvider>
      <AnnouncementBar />
      <Hero />
      <main>
        <Covers />
        <Process />
        <FlipBook />
        <Faq />
      </main>
      <Footer />
      <Stage />
    </SelectionProvider>
  );
}
