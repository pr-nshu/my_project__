import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import slide3 from "@/assets/slide3.jpeg";
import slide1 from "@/assets/slide1.jpeg";
import slide2 from "@/assets/slide2.jpeg";

const toAssetSrc = (asset: string | { src: string }) =>
  typeof asset === "string" ? asset : asset.src;

const slides = [
  {
    image: toAssetSrc(slide1),
  },
  {
    image: toAssetSrc(slide2),
  },
  {
    image: toAssetSrc(slide3),
  },
];

export function HeroCarousel() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, []);

  const go = (dir: number) => setI((v) => (v + dir + slides.length) % slides.length);
  const s = slides[i];

  return (
    <section className="relative h-[420px] overflow-hidden bg-navy-deep md:h-[620px]">
      <div className="absolute inset-0 md:hidden">
        <motion.div
          key={`mobile-${i}`}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={s.image} alt="Hero slide" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/35 via-transparent to-transparent" />
        </motion.div>
      </div>

      <div className="absolute inset-0 hidden md:block">
        <motion.div
          key={`desktop-bg-${i}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={s.image}
            alt="Hero slide background"
            className="h-full w-full scale-110 object-cover object-center blur-2xl brightness-75 saturate-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/65 via-navy-deep/25 to-navy-deep/65" />
        </motion.div>

        <div className="absolute inset-0 flex items-center justify-center px-4">
          <motion.div
            key={`desktop-fg-${i}`}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative h-[76%] w-[78%] max-w-[1180px] overflow-hidden rounded-3xl shadow-elevated"
          >
            <img src={s.image} alt="Hero slide" className="h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/20 via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`label-${i}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute bottom-4 left-1/2 z-20 w-[calc(100%-2rem)] max-w-[900px] -translate-x-1/2 md:bottom-6"
        >
          <div className="rounded-2xl bg-navy/95 px-4 py-2 text-center shadow-elevated md:px-6 md:py-3">
            <span className="font-display text-sm font-semibold text-white md:text-lg">
              India · Sri Lanka
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-navy shadow-soft transition hover:bg-white md:left-6"
        aria-label="Previous"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-navy shadow-soft transition hover:bg-white md:right-6"
        aria-label="Next"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2 md:bottom-6">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            className={`h-2 rounded-full transition-all ${idx === i ? "w-8 bg-gold" : "w-2 bg-white/60"}`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-navy-deep/80 to-transparent md:h-24" />
    </section>
  );
}
