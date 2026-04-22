import d1 from "@/assets/partners/download (1).png";
import d2 from "@/assets/partners/download (2).png";
import d3 from "@/assets/partners/download (3).png";
import d4 from "@/assets/partners/download (4).png";
import d5 from "@/assets/partners/download (5).png";
import d6 from "@/assets/partners/download (6).png";
import djpg from "@/assets/partners/download.jpg";

const toAssetSrc = (asset: string | { src: string }) =>
  typeof asset === "string" ? asset : asset.src;

const partners = [
  { name: "Incredible India", src: toAssetSrc(d1), href: "https://www.incredibleindia.gov.in/en" },
  { name: "Election Commission", src: toAssetSrc(d2), href: "https://voters.eci.gov.in/" },
  { name: "India Government", src: toAssetSrc(d3), href: "https://www.india.gov.in/" },
  { name: "Swachh Bharat Mission", src: toAssetSrc(d4), href: "https://swachhbharatmission.ddws.gov.in/" },
  { name: "ICCR", src: toAssetSrc(d5), href: "https://iccr.gov.in/home" },
  { name: "MEA", src: toAssetSrc(d6), href: "https://www.mea.gov.in/" },
  { name: "ITEC", src: toAssetSrc(djpg), href: "https://www.itecgoi.in/index" },
];

export function PartnerStrip() {
  const loop = [...partners, ...partners];

  return (
    <section className="py-8 bg-background overflow-hidden border-y border-border">
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="relative overflow-hidden">
          <div className="flex gap-16 w-max animate-marquee items-center">
            {loop.map((p, i) => (
              <a
                key={`${p.name}-${i}`}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={p.name}
                title={p.name}
                className="shrink-0 flex items-center justify-center h-20 transition hover:scale-110"
              >
                <img
                  src={p.src}
                  alt={p.name}
                  loading="lazy"
                  width={512}
                  height={512}
                  className="max-h-16 w-auto object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
