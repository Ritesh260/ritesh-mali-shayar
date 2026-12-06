
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function ShayariCard({ item }) {
  return (
    <article className="shayari-card">

      <div className="shayari-card-top">
        <span>{item.category}</span>
        <span>#{String(item.id).padStart(2, "0")}</span>
      </div>

      <Link href={`/shayari/${item.slug}`} className="shayari-card-content">
        <div className="shayari-quote">“</div>

        <div className="shayari-lines hindi-text">
          {item.lines.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>

        <div className="shayari-card-bottom">
          <span>RITESH MALI</span>
          <FiArrowUpRight size={19} />
        </div>
      </Link>

    </article>
  );
}
