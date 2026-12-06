
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
}) {
  return (
    <div className={`section-heading ${centered ? "text-center" : ""}`}>
      <span className="section-eyebrow">{eyebrow}</span>

      <h2 className="section-title">
        {title}
      </h2>

      {subtitle && (
        <p className="section-subtitle">{subtitle}</p>
      )}
    </div>
  );
}
