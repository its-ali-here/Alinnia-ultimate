"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import "./afterline.css";

function revealSection(hash: string) {
  const target = document.getElementById(hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function revealCurrentSection() {
      revealSection(window.location.hash);
    }

    revealCurrentSection();
    window.addEventListener("hashchange", revealCurrentSection);
    return () => window.removeEventListener("hashchange", revealCurrentSection);
  }, []);

  function handleLinkClick(event: MouseEvent<HTMLDivElement>) {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    if (link.closest("#navigation")) setMenuOpen(false);
    revealSection(link.hash);
  }

  return (
    <div
      className="afterline"
      onClick={handleLinkClick}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <div className="wrap bar">
          <a className="brand" href="#top"><span className="mark" aria-hidden="true"></span>Alinnia Studios</a>
          <button type="button" ref={menuButton} className="menu" aria-controls="navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
          <nav id="navigation" aria-label="Main navigation" data-open={menuOpen}>
            <a href="#gameplay">The game</a>
            <a href="#studio">Studio</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="hero" id="top" aria-labelledby="game-title">
          {/* eslint-disable-next-line @next/next/no-img-element -- Render the supplied artwork directly. */}
          <img className="hero-art" src="/afterline/hero.jpg" alt="Concept art of futuristic motorcycle riders in a moonlit arena with glowing light trails" fetchPriority="high" />
          <div className="wrap hero-copy">
            <p className="label">Debut game · Working title</p>
            <h1 id="game-title">Trailblazer</h1>
            <p className="lede">Six riders. One arena.<br />Every turn matters.</p>
            <a className="button" href="#gameplay">Explore the game</a>
          </div>
        </section>
        <section className="section" id="gameplay" aria-labelledby="gameplay-title">
          <div className="wrap">
            <div className="intro">
              <p className="label">Gameplay</p>
              <h2 id="gameplay-title">Outride. Outlast.</h2>
              <p>Lean into the curves of a futuristic arena, cut off rivals with your own light trail, and find a way through the gaps they leave behind.</p>
            </div>
            <figure className="frame">
              {/* eslint-disable-next-line @next/next/no-img-element -- Render the supplied artwork directly. */}
              <img src="/afterline/arena.jpg" loading="lazy" width={1600} height={900} alt="Behind the orange rider, three rivals carve cyan, yellow and green trails around the banked arena" />
              <figcaption>Gameplay concept · Six riders in the banked arena</figcaption>
            </figure>
            <div className="features">
              <article><h3>Four-rider survival</h3><p>Watch three rivals, read their lines, and fight to be the last rider moving.</p></article>
              <article><h3>Deadly light trails</h3><p>Every bike leaves a hazard behind. Use yours to close lanes and keep an escape route in sight.</p></article>
              <article><h3>Smooth steering</h3><p>Carve wide arcs along the bank or thread through a gap before it closes.</p></article>
            </div>
          </div>
        </section>
        <section className="section studio" id="studio" aria-labelledby="studio-title">
          <div className="wrap split">
            <div><p className="label">The studio · Placeholder name</p><h2 id="studio-title">Independent by design.</h2></div>
            <p>Alinnia Studios is an independent game studio building its first release around the feel of a motorcycle and the split-second decisions of arena survival.</p>
          </div>
        </section>
        <section className="section" aria-labelledby="resources-title">
          <div className="wrap resources">
            <h2 id="resources-title">Studio information</h2>
            <details id="contact"><summary>Contact</summary><p>Placeholder. A studio email for general and press enquiries will appear here.</p></details>
            <details id="support"><summary>Player support</summary><p>Placeholder. Help with controls, troubleshooting, and bug reports will appear here.</p></details>
            <details id="privacy"><summary>Privacy</summary><p>Placeholder for the game and studio website privacy policy.</p></details>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <div className="foot">
            <a className="brand" href="#top"><span className="mark" aria-hidden="true"></span>Alinnia Studios</a>
            <div className="foot-links"><a href="#contact">Contact</a><a href="#support">Support</a><a href="#privacy">Privacy</a></div>
          </div>
          <p className="note">Studio website preview. Alinnia Studios and Trailblazer are placeholder names.</p>
        </div>
      </footer>
    </div>
  );
}
