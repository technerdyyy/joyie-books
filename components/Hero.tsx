"use client";

import Image from "next/image";
import { bySlug } from "@/lib/books";
import { useSelection } from "./Selection";
import Shelf from "./Shelf";

export default function Hero() {
  const { view } = useSelection();
  return (
    <header className="hero panel">
      <nav aria-label="Main">
        <div className="links">
          <a href="#covers">Covers</a>
          <a href="#how">How it works</a>
          <a href="#faq">FAQ</a>
        </div>
        <a className="logo" href="https://joyie.co/">
          <Image src="/logo.png" alt="Joyie.co, gifting emotions" width={153} height={40} loading="eager" />
        </a>
        <a className="right" href="https://joyie.co/">Back to posters</a>
      </nav>
      <div className="intro">
        <h1>A Valentine they’ll keep</h1>
        <p>Pick a cover, add your photos, and turn the two of you into a real hardback book.</p>
        <div className="row">
          <a className="btn clay" href="#covers">Choose your cover</a>
          <button type="button" className="btn ghost" aria-haspopup="dialog" onClick={() => view(bySlug("forever-us"))}>Open one in 3D</button>
        </div>
      </div>
      <Shelf />
    </header>
  );
}
