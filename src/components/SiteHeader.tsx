"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all ${
        scrolled
          ? "border-b border-line/70 bg-paper/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="section-pad mx-auto flex max-w-6xl items-center justify-between py-4">
        <a
          href="#top"
          className="display focus-ring text-xl font-semibold text-ink"
          aria-label={`${site.brand} home`}
        >
          {site.brand}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring text-sm font-medium text-ink-soft transition hover:text-pine"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.resumePdf}
            className="focus-ring rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white transition hover:bg-pine-deep"
            download
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="focus-ring inline-flex items-center rounded-full border border-line bg-white/70 px-3 py-2 text-sm font-semibold text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-paper px-5 py-6 md:hidden"
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-ring text-lg font-medium text-ink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.resumePdf}
              className="focus-ring mt-2 inline-flex w-fit rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white"
              download
              onClick={() => setOpen(false)}
            >
              Download resume
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
