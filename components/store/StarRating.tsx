export default function StarRating({
  rating,
  reviewsCount,
  size = "sm",
}: {
  rating: number;
  reviewsCount?: number;
  size?: "sm" | "md";
}) {
  const full = Math.round(rating);
  const starSize = size === "md" ? "text-lg" : "text-sm";

  return (
    <div className="flex items-center gap-1">
      <div className={`flex text-[var(--color-accent)] ${starSize}`} dir="ltr">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i}>{i < full ? "★" : "☆"}</span>
        ))}
      </div>
      {reviewsCount !== undefined && (
        <span className="text-xs text-[var(--color-muted)]">({reviewsCount})</span>
      )}
    </div>
  );
}
