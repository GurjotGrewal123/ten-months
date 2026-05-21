type PolaroidCardProps = {
  month: number;
  href: string;
  size?: "sm" | "lg";
};

export function PolaroidCard({ month, href, size = "sm" }: PolaroidCardProps) {
  const isPlaceholder = href.includes("YOUR_MONTH");

  return (
    <a
      className={`polaroid polaroid--${size}${isPlaceholder ? " polaroid--placeholder" : ""}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open letter for our ${month} months`}
      onClick={
        isPlaceholder
          ? (e) => {
              e.preventDefault();
            }
          : undefined
      }
      title={isPlaceholder ? "Add your Google Doc link in src/data/months.ts" : undefined}
    >
      <div className="polaroid__image">
        <span className="polaroid__label">our</span>
        <span className="polaroid__month">{month}</span>
        <span className="polaroid__label">month(s)</span>
      </div>
      <div className="polaroid__caption" />
    </a>
  );
}
