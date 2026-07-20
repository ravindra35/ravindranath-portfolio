import Image from "next/image";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[calc(100svh-4.5rem)] overflow-hidden"
    >
      <Image
        src={site.portrait}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_18%] md:object-[68%_20%]"
        aria-hidden
      />
      <div className="hero-veil absolute inset-0" aria-hidden />
      <div className="section-pad relative z-10 mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl items-end pb-16 pt-24 md:items-center md:pb-24">
        <div className="max-w-xl">
          <h1 className="display brand-underline reveal text-5xl leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
            {site.brand}
          </h1>
          <p className="reveal reveal-delay-1 mt-5 text-lg font-medium text-pine sm:text-xl">
            {site.tagline}
          </p>
          <p className="reveal reveal-delay-2 mt-4 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
            {site.casualIntro}
          </p>
          <div className="reveal reveal-delay-3 mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="focus-ring rounded-full bg-pine px-5 py-3 text-sm font-semibold text-white transition hover:bg-pine-deep"
            >
              See selected work
            </a>
            <a
              href="#contact"
              className="focus-ring rounded-full border border-line bg-white/80 px-5 py-3 text-sm font-semibold text-ink transition hover:border-pine hover:text-pine"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
