"use client";

const messages = [
  "🚚 توصيل سريع لكافة 58 ولاية",
  "💵 الدفع عند الاستلام (COD)",
  "🌿 منتجات طبيعية 100%",
  "🎁 عروض حصرية هذا الأسبوع",
];

export default function AnnouncementBar() {
  return (
    <div className="w-full overflow-hidden bg-[var(--color-primary-dark)] py-2 text-white">
      <div className="flex animate-[marquee_22s_linear_infinite] items-center gap-10 whitespace-nowrap text-sm">
        {[...messages, ...messages, ...messages].map((msg, idx) => (
          <span key={idx} className="inline-flex items-center gap-2 px-2">
            {msg}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-66.66%); }
        }
      `}</style>
    </div>
  );
}
