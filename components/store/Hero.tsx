"use client";

import Image from "next/image";

interface HeroProps {
  onOpenAdvisor?: () => void;
}

export default function Hero({ onOpenAdvisor }: HeroProps) {
  const scrollToProducts = () => {
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-[var(--color-primary)]">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="أعشاب وزيوت طبيعية"
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[var(--color-primary)] via-[var(--color-primary)]/90 to-[var(--color-primary-dark)]/95" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-[var(--color-accent)] ring-1 ring-white/20">
            🌿 أعشاب الجزائر الأصيلة
          </span>
          <h1 className="mt-5 text-balance text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            أصالة العطارة ونقاء الطبيعة في{" "}
            <span className="text-[var(--color-accent)]">الجزائر</span>
          </h1>
          <p className="mt-4 text-balance text-base text-white/85 sm:text-lg">
            أعشاب طبية، زيوت معصورة على البارد، وعسل عضوي يصلك حتى باب المنزل في
            58 ولاية، مع إمكانية الدفع عند الاستلام 100%.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={scrollToProducts}
              className="w-full rounded-xl bg-[var(--color-accent)] px-8 py-3.5 text-base font-bold text-[var(--color-primary-dark)] shadow-lg shadow-black/10 transition hover:bg-[var(--color-accent-dark)] sm:w-auto"
            >
              تسوق الآن
            </button>
            <button
              onClick={onOpenAdvisor}
              className="w-full rounded-xl border border-white/30 bg-white/10 px-8 py-3.5 text-base font-bold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto"
            >
              استشارة العطار الذكي 🧑⚕️
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}