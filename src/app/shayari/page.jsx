import Image from "next/image";
import ShayariCard from "@/components/ShayariCard";
import { shayariData } from "@/data/shayari";
import { categories } from "@/data/shayari";

export const metadata = {
  title: "My Shayari Collection",
  description:
    "Read original Hindi, Urdu and Hinglish shayari by Ritesh Mali. Explore poetry inspired by ishq, mohabbat, emotions and life.",
  alternates: {
    canonical: "/shayari",
  },
};

export default function ShayariPage() {
  return (
    <div className="inner-page">

     
<section className="inner-hero">
  <div className="container inner-hero-grid">

    {/* Left Content */}
    <div className="inner-hero-content">
      <span className="section-eyebrow">
        A COLLECTION OF MY THOUGHTS
      </span>

      <h1>
        My
        <br />
        <span>Shayari.</span>
      </h1>

      <p className="hindi-text inner-hero-hindi">
        कुछ अल्फ़ाज़ जो दिल से निकले...
      </p>

      <p className="inner-description">
        Words I couldn't keep to myself.
        A collection of thoughts, feelings and stories.
      </p>
    </div>

    {/* Right Image */}
    <div className="inner-hero-image shayari-hero-image">
      <Image
        src="/images/shayari-hero.png"
        alt="Ritesh Mali - A collection of original poetry"
        width={600}
        height={700}
        priority
      />

      <span className="inner-hero-image-caption">
        EVERY WORD HAS A STORY
      </span>
    </div>

  </div>
</section>

      <section className="collection-section section-padding">
        <div className="container">

          <div className="collection-top">
            <span className="section-eyebrow">
              THE WRITING COLLECTION
            </span>

            <span className="collection-count">
              {String(shayariData.length).padStart(2, "0")} WRITINGS
            </span>
          </div>

          <div className="category-list">
            {categories.map((category) => (
              <span
                key={category}
                className={`category-item ${category === "All" ? "active" : ""}`}
              >
                {category}
              </span>
            ))}
          </div>

          <div className="shayari-grid">
            {shayariData.map((item) => (
              <ShayariCard key={item.id} item={item} />
            ))}
          </div>

          <p className="collection-note">
            More words are on their way. Stay connected.
          </p>

        </div>
      </section>

    </div>
  );
}
