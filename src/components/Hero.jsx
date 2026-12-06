
import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-grain" />

      <div className="container hero-container">

        <div className="hero-left">

          <div className="eyebrow">
            <span className="eyebrow-line" />
            THE WORLD OF WORDS
            <span className="eyebrow-line" />
          </div>

          <p className="hero-pretitle">
            A poet's little corner of the world
          </p>

          <h1>
            Ritesh
            <br />
            <span>Mali.</span>
          </h1>

          <div className="hero-identity">
            <span className="identity-line" />
            <span>MAI SHAYAR HUN</span>
          </div>

          <p className="hero-tagline hindi-text">
            सुनो कभी मुझे,
            <br />
            मैं कुछ ख़्वाब लिखता हूं।
          </p>

          <p className="hero-description">
            Kuch baatein lafzon mein keh di jaati hain,
            aur kuch sirf mehsoos ki jaati hain.
            Main bas unhi ehsaason ko likhta hoon.
          </p>

          <div className="hero-actions">
            <Link href="/shayari" className="btn-primary">
              Explore My Shayari
              <FiArrowUpRight size={17} />
            </Link>

            <Link href="/about" className="btn-text">
              Discover My Story
            </Link>
          </div>

        </div>

        <div className="hero-right">
          <div className="hero-artwork">

            <div className="artwork-top">
              <span>WORDS & EMOTIONS</span>
              <span>01 / RM</span>
            </div>

            <div className="artwork-center">
              <span className="artwork-small hindi-text">
                कुछ अल्फ़ाज़...
              </span>

              <div className="artwork-big hindi-text">
                ख़्वाब
                <br />
                इश्क़
                <br />
                और मैं।
              </div>

              <span className="artwork-divider" />

              <p>
                Not everything
                <br />
                needs to be spoken.
              </p>
            </div>

            <div className="artwork-bottom">
              <span>RITESH MALI</span>
              <span>MAI SHAYAR HUN</span>
            </div>

          </div>

          <span className="hero-side-note">
            POETRY · LOVE · LIFE
          </span>
        </div>

      </div>

      <div className="hero-bottom container">
        <span>01 — INTRODUCTION</span>
        <span>SCROLL TO EXPLORE</span>
        <FiArrowDown size={16} />
      </div>
    </section>
  );
}
