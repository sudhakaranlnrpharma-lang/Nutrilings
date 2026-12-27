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
    }, 4500);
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
    <div className="mx-auto max-w-[1240px] px-4 pb-16 pt-10 sm:px-6 lg:pb-24">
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
          className="grid items-center gap-8 md:grid-cols-12"
        >
          {/* LEFT COPY */}
          <div className="relative z-10 md:col-span-7">
            {offerPercent > 0 && (
              <div className="animate-swing absolute right-2 top-0 z-20 flex w-20 flex-col items-center rounded-b-2xl bg-orange px-2 pb-3 pt-4 shadow-2xl sm:right-12">
                <div className="absolute left-1/2 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#e8e4d8] shadow-inner" />
                <span className="mt-2 text-2xl font-bold leading-none tracking-tighter text-white">
                  {offerPercent}%
                </span>
                <span className="mt-1 text-xs font-extrabold uppercase text-white">
                  OFFER
                </span>
                <span className="mt-2 border-t border-white/30 pt-1 text-center text-[9px] font-bold uppercase tracking-widest text-white/90">
                  LIMITED OFFER
                </span>
              </div>
            )}

            <p className="eyebrow text-orange">
              {current.badge || "Fresh Batch"} ·{" "}
              {isKarupatti ? "100% Pure Palm Jaggery" : "10 Whole Ingredients"}
            </p>

            <h1 className="mt-3 max-w-[14ch] font-display text-[clamp(2.4rem,6vw,4.5rem)] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-palm">
              {current.name}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href={`/product/${current.slug}`}
                className="group flex items-center gap-4 rounded-full bg-orange px-6 py-3 text-[0.85rem] font-bold uppercase text-white shadow-lg transition-transform hover:scale-[1.02]"
              >
                <div className="flex items-center gap-2">
                  <span className="text-white/90">250G</span>
                  {current.mrp && (
                    <span className="text-xs tracking-normal text-white/60 line-through">
                      RS {current.mrp}
                    </span>
                  )}
                  <span className="text-base tracking-wide">
                    RS {current.price}
                  </span>
                </div>
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/shop"
                className="rounded-full border border-palm px-7 py-3.5 text-[0.76rem] font-bold uppercase tracking-[0.16em] text-palm transition-colors hover:bg-palm hover:text-kraft"
              >
                {t("shopAll")}
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] text-ink-2">
              <span className="flex items-center gap-2">
                <Stars rating={rating} size={13} />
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
          <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[330px] md:col-span-5 md:max-w-[360px]">
            <div className="grain relative overflow-hidden rounded-2xl border border-ink/20 shadow-[0_30px_60px_-30px_rgba(20,48,21,0.4)]">
              <img
                src={heroImg}
                alt={current.name}
                className="aspect-square w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-palm-3/85 via-palm-3/40 to-transparent p-5">
                <div>
                  <p className="eyebrow text-gold">{current.name}</p>
                  <p className="font-display text-2xl text-kraft">
                    {isKarupatti ? "Traditional Palm Jaggery" : "Sprouted goodness"}
                  </p>
                </div>
                <p className="tabular font-display text-3xl text-kraft">250 g</p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* SLIDE DOTS */}
      {products.length > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {products.map((p, i) => (
            <button
              key={p.slug}
              onClick={() => setIndex(i)}
              aria-label={`Show ${p.name}`}
              className={`h-2.5 rounded-full transition-all ${
                i === index
                  ? "w-8 bg-orange"
                  : "w-2.5 bg-palm/25 hover:bg-palm/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
