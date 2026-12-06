
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

import { shayariData } from "@/data/shayari";

export function generateStaticParams() {
  return shayariData.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const item = shayariData.find((poem) => poem.slug === slug);

  if (!item) {
    return { title: "Shayari Not Found" };
  }

  return {
    title: `${item.title} - Hindi Shayari`,
    description: item.description,
    alternates: {
      canonical: `/shayari/${item.slug}`,
    },
    openGraph: {
      title: `${item.title} | Ritesh Mali`,
      description: item.description,
      type: "article",
    },
  };
}

export default async function SingleShayariPage({ params }) {
  const { slug } = await params;

  const item = shayariData.find((poem) => poem.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <article className="poem-page">

      <div className="container poem-container">

        <Link href="/shayari" className="back-link">
          <FiArrowLeft size={16} />
          Back to My Shayari
        </Link>

        <div className="poem-content">

          <span className="section-eyebrow">
            {item.category} · ORIGINAL WRITING
          </span>

          <h1 className="poem-title">{item.title}</h1>

          <span className="poem-author">
            WRITTEN BY RITESH MALI
          </span>

          <div className="poem-divider" />

          <div className="poem-lines hindi-text">
            {item.lines.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>

          <div className="poem-divider" />

          <p className="poem-credit">
            © Ritesh Mali · Mai Shayar Hun
          </p>

          <a
            className="text-link"
            href={`https://www.instagram.com/maishayarhun._/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow on Instagram <FiArrowUpRight size={17} />
          </a>

        </div>

      </div>

    </article>
  );
}
