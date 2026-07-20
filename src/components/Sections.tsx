import { formatRange, formatTenure, site } from "@/data/site";

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pine">
        {eyebrow}
      </p>
      <h2 className="display mt-2 text-3xl text-ink sm:text-4xl">{title}</h2>
      {copy ? <p className="mt-3 text-base leading-relaxed text-muted">{copy}</p> : null}
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section-pad mx-auto max-w-6xl py-20">
      <SectionHeading
        eyebrow="About"
        title="Product-minded full stack craft"
        copy="A calm builder who likes clear architecture, thoughtful UI, and shipping on time."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg">
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <aside className="rounded-[1.5rem] border border-line bg-white/55 p-6">
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-muted">Experience</dt>
              <dd className="mt-1 text-lg font-semibold text-ink">
                {site.yearsExperience} years
              </dd>
            </div>
            <div>
              <dt className="text-muted">Based in</dt>
              <dd className="mt-1 text-lg font-semibold text-ink">{site.location}</dd>
            </div>
            <div>
              <dt className="text-muted">Target focus</dt>
              <dd className="mt-1 text-lg font-semibold text-ink">{site.title}</dd>
            </div>
            <div>
              <dt className="text-muted">Working style</dt>
              <dd className="mt-1 text-ink-soft">
                Agile delivery, reusable UI systems, AI-assisted velocity with
                production discipline.
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="work" className="section-pad mx-auto max-w-6xl py-20">
      <SectionHeading
        eyebrow="Work"
        title="Experience"
        copy="Enterprise product teams, client delivery, and end-to-end ownership."
      />
      <ol className="mt-12 space-y-8">
        {site.experience.map((job) => (
          <li
            key={`${job.company}-${job.start}`}
            className="grid gap-4 border-t border-line pt-8 lg:grid-cols-[220px_1fr]"
          >
            <div>
              <p className="text-sm font-medium text-muted">
                {formatRange(job.start, job.end)}
              </p>
              <p className="mt-1 text-sm text-ink-soft">{formatTenure(job.start, job.end)}</p>
              {job.current ? (
                <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-pine/10 px-3 py-1 text-xs font-semibold text-pine">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pine" />
                  Active now
                </span>
              ) : null}
            </div>
            <div>
              <h3 className="display text-2xl text-ink">{job.role}</h3>
              <p className="mt-1 font-medium text-pine">
                {job.company} · {job.location}
              </p>
              <p className="mt-3 text-ink-soft">{job.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Skills() {
  const groups = [
    { label: "Languages", items: site.skills.languages },
    { label: "Frontend", items: site.skills.frontend },
    { label: "Backend", items: site.skills.backend },
    { label: "Cloud & tooling", items: site.skills.cloudDevops },
    { label: "Practices", items: site.skills.practices },
  ];

  return (
    <section id="skills" className="section-pad mx-auto max-w-6xl py-20">
      <SectionHeading
        eyebrow="Skills"
        title="Stack I reach for"
        copy="Keyword-rich for full-stack roles — React, Next.js, Node, Python, Azure, and delivery practice."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.label} className="rounded-[1.25rem] border border-line bg-white/50 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-pine">
              {group.label}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-paper px-3 py-1 text-sm text-ink-soft"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-pad mx-auto max-w-6xl py-20">
      <SectionHeading
        eyebrow="Projects"
        title="Selected delivery"
        copy="Insurance onboarding, logistics UX, reporting dashboards, lending flows, and ops systems."
      />
      <div className="mt-12 space-y-10">
        {site.projects.map((project, index) => (
          <article
            key={project.name}
            className="grid gap-4 border-t border-line pt-8 lg:grid-cols-[80px_1fr]"
          >
            <p className="display text-3xl text-line">{String(index + 1).padStart(2, "0")}</p>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="display text-2xl text-ink sm:text-3xl">{project.name}</h3>
                <span className="text-sm font-medium text-muted">{project.role}</span>
              </div>
              <p className="mt-3 max-w-3xl text-ink-soft">{project.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-pine/10 px-3 py-1 text-xs font-semibold text-pine-deep"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span aria-hidden className="text-sun">
                      →
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function EducationAchievements() {
  return (
    <section id="education" className="section-pad mx-auto max-w-6xl py-20">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Education" title="Foundation" />
          <ul className="mt-8 space-y-5">
            {site.education.map((ed) => (
              <li key={ed.school} className="border-t border-line pt-5">
                <h3 className="display text-2xl text-ink">{ed.degree}</h3>
                <p className="mt-1 font-medium text-pine">{ed.school}</p>
                <p className="mt-2 text-sm text-muted">{ed.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div id="achievements">
          <SectionHeading eyebrow="Achievements" title="Recognition" />
          <ul className="mt-8 space-y-4">
            {site.achievements.map((item) => (
              <li
                key={item}
                className="border-t border-line pt-4 text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Notes() {
  return (
    <section id="notes" className="section-pad mx-auto max-w-6xl py-20">
      <SectionHeading
        eyebrow="Notes"
        title="Writing roadmap"
        copy="Short posts I plan to publish — placeholders for now."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {site.notes.map((note) => (
          <article
            key={note.title}
            className="rounded-[1.25rem] border border-dashed border-line bg-white/40 p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sun">
              {note.status === "coming-soon" ? "Coming soon" : note.date}
            </p>
            <h3 className="display mt-3 text-xl text-ink">{note.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{note.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section-pad mx-auto max-w-6xl py-20 pb-28">
      <SectionHeading
        eyebrow="Contact"
        title="Let’s build something solid"
        copy="Open to full-stack roles and product engineering conversations."
      />
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href={site.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring rounded-full bg-pine px-5 py-3 text-sm font-semibold text-white transition hover:bg-pine-deep"
        >
          LinkedIn
        </a>
        <a
          href={site.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring rounded-full border border-line bg-white/70 px-5 py-3 text-sm font-semibold text-ink transition hover:border-pine hover:text-pine"
        >
          GitHub
        </a>
        <a
          href={site.resumePdf}
          className="focus-ring rounded-full border border-line bg-white/70 px-5 py-3 text-sm font-semibold text-ink transition hover:border-pine hover:text-pine"
          download
        >
          Resume PDF
        </a>
        {site.email ? (
          <a
            href={`mailto:${site.email}`}
            className="focus-ring rounded-full px-5 py-3 text-sm font-semibold text-pine underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
        ) : null}
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="section-pad border-t border-line/80 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. Built with Next.js.
        </p>
        <p className="display text-base text-ink">{site.brand}</p>
      </div>
    </footer>
  );
}
