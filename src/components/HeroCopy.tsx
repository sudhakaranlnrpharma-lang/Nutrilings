"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Stars from "@/components/Stars";
import { useLang } from "@/lib/i18n";
import type { Product } from "@/db/schema";

export default function HeroCopy({
  products,
  rating,
  reviewCount,
}: {
  products: Product[];
  rating: number;
  reviewCount: number;
}) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (products.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % products.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [products.length]);

  const current = products[index] || products[0];
  if (!current) return null;

  const isKarupatti = current.slug?.toLowerCase().includes("karupatti");
  const offerPercent =
    current.mrp && current.mrp > current.price
      ? Math.round(((current.mrp - current.price) / current.mrp) * 100)
      : 0;
  const heroImg = isKarupatti
    ? current.image || "/images/karupatti.jpg"
    : "/images/hero-pouch.jpg";

  return (
    <div className="mx-auto max-w-[1240px] px-4 pb-10 pt-5 sm:px-6 md:pb-20 md:pt-10">
      <style>{`
        @keyframes swing {
          0% { transform: rotate(4deg); }
          50% { transform: rotate(-4deg); }
          100% { transform: rotate(4deg); }
        }
        .animate-swing {
          animation: swing 2.5s ease-in-out infinite;
          transform-origin: top center;
        }
      `}</style>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.slug}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="grid items-center gap-5 md:grid-cols-12 md:gap-8"
        >
          {/* LEFT COPY */}
          <div className="relative z-10 md:col-span-7">
            {offerPercent > 0 && (
              <div className="animate-swing absolute right-0 top-0 z-20 flex w-16 flex-col items-center rounded-b-xl bg-orange px-1.5 pb-2 pt-3 shadow-xl md:right-12 md:w-20 md:rounded-b-2xl md:px-2 md:pb-3 md:pt-4">
                <div className="absolute left-1/2 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#e8e4d8] shadow-inner md:top-2 md:h-3 md:w-3" />
                <span className="mt-1.5 text-lg font-bold leading-none tracking-tighter text-white md:mt-2 md:text-2xl">
                  {offerPercent}%
                </span>
                <span className="mt-0.5 text-[10px] font-extrabold uppercase text-white md:mt-1 md:text-xs">
                  OFFER
                </span>
                <span className="mt-1.5 border-t border-white/30 pt-1 text-center text-[7px] font-bold uppercase tracking-wider text-white/90 md:mt-2 md:text-[9px] md:tracking-widest">
                  LIMITED OFFER
                </span>
              </div>
            )}

            <p className="eyebrow pr-20 text-[0.65rem] text-orange md:pr-0 md:text-xs">
              {current.badge || "Fresh Batch"} ·{" "}
              {isKarupatti ? "100% Pure Palm Jaggery" : "10 Whole Ingredients"}
            </p>

            <h1 className="mt-2 max-w-[14ch] pr-16 font-display text-[1.9rem] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-palm sm:text-4xl md:mt-3 md:pr-0 md:text-[clamp(2.6rem,5vw,4.2rem)]">
              {current.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 md:mt-6 md:gap-4">
              <Link
                href={`/product/${current.slug}`}
                className="group flex items-center gap-2.5 rounded-full bg-orange px-4 py-2.5 text-xs font-bold uppercase text-white shadow-lg transition-transform hover:scale-[1.02] md:gap-4 md:px-6 md:py-3 md:text-[0.85rem]"
              >
                <div className="flex items-center gap-1.5 md:gap-2">
                  <span className="text-white/90">250G</span>
                  {current.mrp && (
                    <span className="text-[11px] tracking-normal text-white/60 line-through md:text-xs">
                      RS {current.mrp}
                    </span>
                  )}
                  <span className="text-sm tracking-wide md:text-base">
                    RS {current.price}
                  </span>
                </div>
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/shop"
                className="rounded-full border border-palm px-4 py-2.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-palm transition-colors hover:bg-palm hover:text-kraft md:px-7 md:py-3.5 md:text-[0.76rem] md:tracking-[0.16em]"
              >
                {t("shopAll")}
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.72rem] text-ink-2 md:mt-6 md:gap-x-5 md:text-[0.8rem]">
              <span className="flex items-center gap-1.5">
                <Stars rating={rating} size={12} />
                <span className="tabular">
                  {rating.toFixed(1)} · {reviewCount} reviews
                </span>
              </span>
              <span className="hidden h-4 w-px bg-ink/20 sm:block" />
              <span>FSSAI Lic. 12424023000000</span>
              <span className="hidden h-4 w-px bg-ink/20 sm:block" />
              <span>{t("freeShip")}</span>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px] md:col-span-5 md:max-w-[360px]">
            <Link
              href={`/product/${current.slug}`}
              className="group block cursor-pointer"
            >
              <div className="grain relative overflow-hidden rounded-2xl border border-ink/20 shadow-[0_30px_60px_-30px_rgba(20,48,21,0.4)] transition-transform duration-300 group-hover:scale-[1.02]">
                <img
                  src={heroImg}
                  alt={current.name}
                  className="aspect-square w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-palm-3/85 via-palm-3/40 to-transparent p-3.5 md:p-5">
                  <div>
                    <p className="eyebrow text-[0.6rem] text-gold md:text-xs">
                      {current.name}
                    </p>
                    <p className="font-display text-lg leading-tight text-kraft md:text-2xl">
                      {isKarupatti
                        ? "Traditional Palm Jaggery"
                        : "Sprouted goodness"}
                    </p>
                  </div>
                  <p className="tabular whitespace-nowrap font-display text-xl text-kraft md:text-3xl">
                    250 g
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* SLIDE DOTS */}
      {products.length > 1 && (
        <div className="mt-5 flex items-center justify-center gap-2 md:mt-8 md:gap-2.5">
          {products.map((p, i) => (
            <button
              key={p.slug}
              onClick={() => setIndex(i)}
              aria-label={`Show ${p.name}`}
              className={`h-2 rounded-full transition-all md:h-2.5 ${
                i === index
                  ? "w-7 bg-orange md:w-8"
                  : "w-2 bg-palm/25 hover:bg-palm/50 md:w-2.5"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
