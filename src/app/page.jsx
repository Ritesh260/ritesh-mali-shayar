
import Link from "next/link";
import { FiArrowUpRight, FiFeather } from "react-icons/fi";

import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ShayariCard from "@/components/ShayariCard";
import SocialLinks from "@/components/SocialLinks";

import { shayariData } from "@/data/shayari";

export default function HomePage() {
  const featured = shayariData.filter((item) => item.featured);

  return (
    <>
      <Hero />

      {/* About Introduction */}
      <section className="about-preview section-padding">
        <div className="container about-preview-grid">

          <div className="about-preview-label">
            <span className="section-eyebrow">A LITTLE ABOUT ME</span>
            <span className="about-number">01</span>
          </div>

          <div className="about-preview-content">
            <h2>
              Main lafzon ka nahi,
              <br />
              <span>ehsaason ka musafir hoon.</span>
            </h2>

            <p className="about-preview-text">
              Har insaan ke andar kuch kahaniyan hoti hain.
              Kuch kahi jaati hain, kuch adhuri reh jaati hain.
              Main Ritesh Mali, apne unhi khayalon ko
              shayari ke zariye lafzon mein utaarne ki koshish karta hoon.
            </p>

            <p className="hindi-text about-hindi">
              कभी अल्फ़ाज़ कम पड़ जाते हैं,
              कभी ख़ामोशी सब कुछ कह जाती है।
            </p>

            <Link href="/about" className="text-link">
              More About Me <FiArrowUpRight size={17} />
            </Link>
          </div>

        </div>
      </section>

      {/* Shayari */}
      <section className="featured-section section-padding">
        <div className="container">

          <div className="featured-heading-row">
            <SectionHeading
              eyebrow="FROM MY HEART TO YOURS"
              title="Kuch Mere Alfaaz."
              subtitle="कुछ ख़याल, कुछ एहसास और कुछ अनकही बातें..."
            />

            <Link href="/shayari" className="text-link desktop-only">
              View All Shayari <FiArrowUpRight size={17} />
            </Link>
          </div>

          <div className="shayari-grid">
            {featured.map((item) => (
              <ShayariCard key={item.id} item={item} />
            ))}
          </div>

          <Link href="/shayari" className="mobile-all-link">
            Explore All Shayari <FiArrowUpRight size={17} />
          </Link>

        </div>
      </section>

      {/* Quote Section */}
      <section className="quote-section">
        <div className="container quote-inner">
          <FiFeather className="quote-feather" size={27} />

          <span className="section-eyebrow">A THOUGHT TO REMEMBER</span>

          <h2 className="hindi-text">
            "हर बात ज़ुबां से कही जाए,
            <br />
            ज़रूरी तो नहीं।"
          </h2>

          <p>Some feelings find their way through silence.</p>

          <span className="quote-author">— RITESH MALI</span>
        </div>
      </section>

      {/* Social */}
      <section className="connect-section section-padding">
        <div className="container connect-inner">

          <SectionHeading
            eyebrow="LET'S CONNECT"
            title="Alfaazon Se Aage Bhi."
            subtitle="Agar mere lafzon mein aapko apna koi ehsaas mile, toh judey rahiye."
            centered
          />

          <SocialLinks />

          <a
            href="https://www.instagram.com/maishayarhun._/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary connect-button"
          >
            Follow @maishayarhun._
            <FiArrowUpRight size={17} />
          </a>

        </div>
      </section>
    </>
  );
}
