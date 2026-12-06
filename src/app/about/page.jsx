
import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";

export const metadata = {
  title: "About the Poet",
  description:
    "Discover Ritesh Mali, known as Mai Shayar Hun, his writing journey and his love for Hindi, Urdu and Hinglish poetry.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="inner-page">
      
<section className="inner-hero">
  <div className="container inner-hero-grid">

    {/* Left Content */}
    <div className="inner-hero-content">
      <span className="section-eyebrow">
        THE PERSON BEHIND THE WORDS
      </span>

      <h1>
        About The
        <br />
        <span>Poet.</span>
      </h1>

      <p className="hindi-text inner-hero-hindi">
        कुछ मेरी कहानी, कुछ मेरे अल्फ़ाज़।
      </p>
    </div>

    {/* Right Image */}
    <div className="inner-hero-image">
      <Image
        src="/images/ritesh-mali.png"
        alt="Ritesh Mali - Mai Shayar Hun"
        width={600}
        height={700}
        priority
      />
      <span className="inner-hero-image-caption">
        THE VOICE BEHIND THE WORDS
      </span>
    </div>

  </div>
</section>


      <section className="about-story section-padding">
        <div className="container about-story-grid">

          {/* Poet Image */}
          <div className="story-side">
            <div className="story-image">
              <Image
                src="/images/ritesh.png"
                alt="Ritesh Mali - Mai Shayar Hun"
                width={600}
                height={750}
                priority
              />
            </div>

            <span>RITESH MALI</span>
            <span className="story-side-sub">
              MAI SHAYAR HUN
            </span>
          </div>

          {/* Story */}
          <div className="story-content">
            <span className="section-eyebrow">MY STORY</span>

            <h2>
              Hello, main
              <br />
              <span>Ritesh Mali hoon.</span>
            </h2>

            <p>
              I believe words have a beautiful way of expressing
              what sometimes remains unspoken.
            </p>

            <p>
              Shayari mere liye sirf kuch lines likhne ka naam nahi,
              balki un ehsaason ko samajhne aur bayaan karne ka
              ek tareeka hai jinhe aam taur par hum keh nahi paate.
            </p>

            <p>
              I write in Hindi, Urdu and Hinglish, mostly exploring
              love, longing, emotions, relationships and the little
              moments of life.
            </p>

            <p className="hindi-text story-highlight">
              मैं कोई बड़ी बातें लिखने वाला शख़्स नहीं,
              बस छोटी-छोटी बातों में छुपे एहसास लिखता हूं।
            </p>

            <p>
              Through <strong>Mai Shayar Hun</strong>, I share my
              original writings with people who find a little piece
              of their own story in my words.
            </p>

            <p>
              Thank you for being here. शायद मेरे किसी अल्फ़ाज़ में
              आपको भी अपना कोई एहसास मिल जाए।
            </p>

            <Link href="/shayari" className="text-link">
              Read My Shayari <FiArrowUpRight size={17} />
            </Link>
          </div>

        </div>
      </section>

      <section className="about-ending">
        <div className="container">
          <h2 className="hindi-text">
            सुनो कभी मुझे,
            <br />
            मैं कुछ ख़्वाब लिखता हूं।
          </h2>
          <span>— RITESH MALI</span>
        </div>
      </section>
    </div>
  );
}
