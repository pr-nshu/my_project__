import { useEffect, useState } from "react";
import { Calendar, Pause, Play, ArrowRight, Facebook, Twitter } from "lucide-react";

const announcements = [
  {
    date: "2025-04-15",
    title:
      "Tender for the hosting, maintenance, and management of the website of the Consulate General of India, Jaffna",
    href: "https://www.cgijaffna.gov.in",
  },
  {
    date: "2025-04-12",
    title:
      "Tender for Annual Maintenance Contract for Housekeeping/Cleaning services at Consulate General of India, Jaffna",
    href: "https://www.cgijaffna.gov.in",
  },
  {
    date: "2025-04-10",
    title: "APPLICATION FOR THE POST OF LIBRARIAN",
    href: "https://www.cgijaffna.gov.in",
  },
  {
    date: "2025-04-01",
    title:
      "Revision of visa fee for Sri Lankan and Foreign nationals from 01 April 2025 for visiting India",
    href: "https://www.cgijaffna.gov.in",
  },
  {
    date: "2025-03-27",
    title: "Launch of e-Clearance for Afterlife Remains (eCARe) Portal",
    href: "https://www.cgijaffna.gov.in",
  },
];

const fbPosts = [
  {
    author: "India in Sri Lanka, Consulate General of India, Jaffna",
    followers: "8.5K followers",
    body: "Consulate General of India, Jaffna extends heartfelt wishes for a year filled with peace, prosperity, good health, and renewed hope. #SinhalaTamilNewYear",
    time: "last Friday",
  },
  {
    author: "India in Sri Lanka, CGI Jaffna",
    followers: "8.5K followers",
    body: "Glimpses from the International Day of Yoga preparations across the Northern Province — schools, universities and community centres joined hands.",
    time: "2d",
  },
];

const twPosts = [
  {
    author: "@IndiaInSL_CGIJ",
    handle: "CGI Jaffna",
    body: "CG met Hon'ble Governor of Northern Province to discuss ongoing India-assisted development projects in housing, health and education sectors.",
    time: "3h",
  },
  {
    author: "@MEAIndia",
    handle: "Ministry of External Affairs",
    body: "EAM concluded a productive visit to Sri Lanka — reaffirming Neighbourhood First & SAGAR vision. Several MoUs signed.",
    time: "1d",
  },
];

export function Announcements() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tab, setTab] = useState<"fb" | "tw">("fb");

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  const current = announcements[index];

  return (
    <section className="bg-background px-4 py-12 sm:py-14 md:py-16">
      <div className="mx-auto grid max-w-[1400px] items-stretch gap-4 lg:grid-cols-[1fr_1.3fr] lg:gap-6">
        {/* Announcements card */}
        <article className="relative flex min-h-[260px] flex-col overflow-hidden rounded-2xl bg-navy p-5 text-primary-foreground shadow-elevated sm:min-h-[300px] sm:p-6 md:p-8">
          {/* decorative circle */}
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/5" />

          <h3 className="mb-4 font-display text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
            Announcements
          </h3>

          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gold">
            <Calendar className="h-4 w-4" />
            <span>{current.date}</span>
          </div>

          <a
            href={current.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-base font-semibold leading-snug text-white transition-colors hover:text-gold sm:text-lg md:text-xl"
          >
            {current.title}
          </a>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-0">
            <a
              href="#"
              className="inline-flex items-center gap-1 font-semibold text-white transition hover:text-gold"
            >
              View All <ArrowRight className="h-4 w-4" />
            </a>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              <div className="flex items-center gap-1.5">
                {announcements.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to announcement ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === index ? "w-6 bg-white" : "w-1.5 bg-white/40"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play" : "Pause"}
                className="h-9 w-9 rounded-full bg-white/15 hover:bg-white/25 transition flex items-center justify-center"
              >
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </article>

        {/* Social Updates card */}
        <article className="flex min-h-[280px] flex-col overflow-hidden rounded-2xl bg-card shadow-elevated sm:min-h-[320px]">
          <div className="flex items-center gap-6 border-b border-border px-4 pt-4 sm:gap-8 sm:px-6 sm:pt-5">
            <button
              onClick={() => setTab("fb")}
              className={`relative pb-3 font-display text-base font-bold transition sm:text-lg md:text-xl ${
                tab === "fb" ? "text-saffron" : "text-muted-foreground hover:text-navy"
              }`}
            >
              Facebook Updates
              {tab === "fb" && (
                <span className="absolute left-0 right-0 -bottom-px h-1 bg-saffron rounded-full" />
              )}
            </button>
            <button
              onClick={() => setTab("tw")}
              className={`relative pb-3 font-display text-base font-bold transition sm:text-lg md:text-xl ${
                tab === "tw" ? "text-saffron" : "text-muted-foreground hover:text-navy"
              }`}
            >
              Twitter Updates
              {tab === "tw" && (
                <span className="absolute left-0 right-0 -bottom-px h-1 bg-saffron rounded-full" />
              )}
            </button>
          </div>

          <div className="grid flex-1 gap-3 p-4 sm:grid-cols-2 sm:gap-4 sm:p-5">
            {(tab === "fb" ? fbPosts : twPosts).map((p, i) => (
              <div
                key={i}
                className="flex flex-col rounded-lg border border-border bg-background/50 p-3 sm:p-4"
              >
                <div className="flex items-start gap-3 mb-2">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-b from-saffron via-white to-[#1A8A3A] shrink-0 ring-1 ring-border" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-navy truncate">{p.author}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      {tab === "fb" ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-1.5 py-0.5 bg-[#1877F2] text-white rounded-sm">
                          <Facebook className="h-3 w-3" /> Follow Page
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-1.5 py-0.5 bg-[#1DA1F2] text-white rounded-sm">
                          <Twitter className="h-3 w-3" /> Follow
                        </span>
                      )}
                      <span className="text-[11px] text-muted-foreground">
                        {(p as { followers?: string }).followers ??
                          (p as { handle?: string }).handle}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="line-clamp-5 text-sm leading-relaxed text-foreground/80">{p.body}</p>
                <div className="mt-auto pt-3 text-[11px] text-muted-foreground">{p.time}</div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
