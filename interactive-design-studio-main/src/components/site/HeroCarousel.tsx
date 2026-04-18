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
    <section className="relative h-[560px] md:h-[640px] overflow-hidden bg-navy-deep">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={s.image} alt="Hero slide" className="h-full w-full object-cover" />
        </motion.div>
      </AnimatePresence>

      <button
        onClick={() => go(-1)}
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-navy rounded-full p-2 shadow-soft transition"
        aria-label="Previous"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-navy rounded-full p-2 shadow-soft transition"
        aria-label="Next"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            className={`h-2 rounded-full transition-all ${idx === i ? "w-8 bg-gold" : "w-2 bg-white/60"}`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
