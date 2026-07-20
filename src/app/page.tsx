import { Hero } from "@/components/Hero";
import {
  About,
  Contact,
  EducationAchievements,
  Experience,
  Notes,
  Projects,
  SiteFooter,
  Skills,
} from "@/components/Sections";
import { site } from "@/data/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.title,
    url: site.siteUrl,
    image: `${site.siteUrl}${site.portrait}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "IN",
    },
    sameAs: [site.social.linkedin, site.social.github],
    worksFor: {
      "@type": "Organization",
      name: "Evoke Technologies Pvt Ltd",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <div className="border-y border-line/70 bg-white/35">
        <p className="section-pad mx-auto max-w-6xl py-5 text-sm text-ink-soft sm:text-base">
          <span className="font-semibold text-pine">Now:</span> {site.focusNow}
        </p>
      </div>
      <About />
      <Experience />
      <Skills />
      <Projects />
      <EducationAchievements />
      <Notes />
      <Contact />
      <SiteFooter />
    </>
  );
}
