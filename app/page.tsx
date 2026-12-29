import AnnouncementBar from "@/components/AnnouncementBar";
import Covers from "@/components/Covers";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import { SelectionProvider } from "@/components/Selection";
import Stage from "@/components/Stage";
import Summary from "@/components/Summary";

export default function Home() {
  return (
    <SelectionProvider>
      <AnnouncementBar />
      <Hero />
      <main>
        <Covers />
        <Process />
        <Summary />
        <Faq />
      </main>
      <Footer />
      <Stage />
    </SelectionProvider>
  );
}
