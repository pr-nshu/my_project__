import { ArrowRight, Quote, Mail, Linkedin } from "lucide-react";
import vc from "@/assets/consul-general.png";

const toAssetSrc = (asset: string | { src: string }) =>
  typeof asset === "string" ? asset : asset.src;

export function VCMessage() {
  return (
    <section className="bg-secondary/40 px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto grid max-w-[1400px] items-center gap-8 lg:grid-cols-[420px_1fr] lg:gap-12">
        <div className="relative mx-auto w-full max-w-sm lg:mx-0">
          <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-gold/30 to-navy/20 blur-2xl sm:-inset-3" />
          <div className="group relative mx-auto w-full overflow-hidden rounded-2xl">
            <img
              src={toAssetSrc(vc)}
              alt="Consul General"
              className="relative w-full object-cover aspect-[4/5] shadow-elevated"
              loading="lazy"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100" />

            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-gradient-to-r from-navy-deep/95 via-navy/95 to-navy-deep/95 px-4 py-3 text-white shadow-elevated opacity-100 transition-all duration-300 md:opacity-0 md:group-hover:opacity-100">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=cons.jaffna@mea.gov.in"
                    aria-label="Email"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/saixmurali/"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
                <a
                  href="https://www.cgijaffna.gov.in/page/display/144"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-white transition-colors hover:text-gold"
                >
                  View Profile <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-4 text-center lg:mt-5 lg:text-left">
            <h3 className="font-display text-lg font-bold text-navy sm:text-xl">Shri Sai Murali S.</h3>
            <p className="text-sm text-muted-foreground">Consul General</p>
            <p className="text-xs text-gold font-semibold mt-1">
              Consulate General of India, Jaffna
            </p>
          </div>
        </div>

        <div className="text-center lg:text-left">
          <h2 className="font-display text-2xl font-bold text-navy mb-2 sm:text-3xl md:text-5xl">
            Consul General's Message
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full bg-gold mb-6 lg:mx-0 lg:mb-8" />

          <div className="relative mb-6 border-l-4 border-gold pl-5 sm:pl-8 text-left">
            <Quote className="absolute -left-4 -top-2 h-7 w-7 text-gold bg-secondary/40 p-1" />
            <p className="text-[14px] leading-relaxed text-foreground/85 sm:text-[15px]">
              The Consulate General of India in Jaffna is committed to strengthening the deep-rooted
              ties of friendship, culture, and cooperation between India and Sri Lanka. We work to
              serve the Indian community, promote trade and investment, expand educational and
              cultural exchanges, and deliver consular services with care, transparency, and speed.
            </p>
          </div>

          <p className="mb-8 text-[14px] leading-relaxed text-foreground/75 sm:text-[15px]">
            Guided by the spirit of <em>Vasudhaiva Kutumbakam</em> — the world is one family — we
            stand ready to assist every visitor, student, trader, and member of the diaspora across
            the Northern and Eastern Provinces of Sri Lanka.
          </p>

          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 font-semibold text-primary-foreground transition hover:bg-navy-deep sm:px-6"
          >
            Read Full Message
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
          </a>
        </div>
      </div>
    </section>
  );
}
