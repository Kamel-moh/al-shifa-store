const badges = [
  { icon: "💵", title: "الدفع عند الاستلام", subtitle: "ادفع عند استلام طلبك" },
  { icon: "🌿", title: "منتجات طبيعية 100%", subtitle: "بدون أي مواد كيميائية" },
  { icon: "🚚", title: "توصيل لـ 58 ولاية", subtitle: "للمنزل أو مكتب الشحن" },
  { icon: "↩️", title: "إرجاع مجاني", subtitle: "خلال 7 أيام من الاستلام" },
];

export default function TrustBadges() {
  return (
    <section className="border-b border-[var(--color-border)] bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-6 sm:grid-cols-4 sm:gap-2">
        {badges.map((badge) => (
          <div
            key={badge.title}
            className="flex flex-col items-center gap-1 text-center sm:flex-row sm:items-center sm:gap-3 sm:text-right"
          >
            <span className="text-2xl sm:text-3xl">{badge.icon}</span>
            <div>
              <p className="text-sm font-bold text-[var(--color-text)]">
                {badge.title}
              </p>
              <p className="text-xs text-[var(--color-muted)]">{badge.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
