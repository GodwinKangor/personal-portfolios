import { useEffect, useState } from "react";
import "./cs.css";
import { profile, sides, social } from "../data/profile";
import { projectsForSide } from "../data/projects";
import { planets } from "../data/universe";
import { Contact } from "../components/Contact";
import { MailchimpForm } from "../components/MailchimpForm";
import { RouteLink } from "../components/RouteLink";
import { StackFigure } from "./StackFigure";

const side = sides.cs;
const csProjects = projectsForSide("cs", side.categories);

// The manual's chapters. Project chapters list every project in their category.
const chapters = [
  { id: "preface", n: "00", title: "Preface" },
  {
    id: "software", n: "01", title: "Software", category: "software",
    intro: "Full products, shipped end to end: schemas, APIs, background jobs, and the interfaces on top.",
  },
  {
    id: "ml", n: "02", title: "Machine Learning & Data", category: "ml",
    intro: "Turning text, audio, and stats into predictions.",
  },
  {
    id: "coursework", n: "03", title: "Systems & Coursework", category: "coursework",
    intro: "Compilers, graph search, compression, and networked programs — the fundamentals, built by hand.",
  },
  { id: "toolkit", n: "04", title: "Toolkit" },
  { id: "contact", n: "05", title: "Correspondence" },
];

// Areas of the universe that belong to the CS side.
const toolkit = planets.filter((p) => !["three-d", "ui-ux"].includes(p.id));

const href = (id) => `#/cs/${id}`;

// Highlight the chapter currently in view in the index.
const useActiveChapter = () => {
  const [active, setActive] = useState("preface");
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
};

const Figure = ({ number, caption, children }) => (
  <figure className="cs-figure">
    <div className="cs-figure__frame">{children}</div>
    <figcaption>
      <span>FIG. {number}</span> {caption}
    </figcaption>
  </figure>
);

const Entry = ({ project, number }) => (
  <li className="cs-entry">
    <span className="cs-entry__num">{number}</span>
    <div className="cs-entry__main">
      <h3>{project.title}</h3>
      {project.description && <p>{project.description}</p>}
      {project.tech.length > 0 && (
        <ul className="cs-entry__tech" aria-label={`${project.title} technologies`}>
          {project.tech.map((t) => <li key={t}>{t}</li>)}
        </ul>
      )}
      {project.image && (
        <Figure number={number} caption={project.title}>
          <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
        </Figure>
      )}
    </div>
    <div className="cs-entry__links">
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}>
          Source ↗
        </a>
      )}
      {project.demoUrl && (
        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}>
          Live ↗
        </a>
      )}
    </div>
  </li>
);

const ChapterHead = ({ chapter, children }) => (
  <header className="cs-chapter__head">
    <p className="cs-kicker">Chapter {chapter.n}</p>
    <h2>{chapter.title}</h2>
    {children}
  </header>
);

const ProjectChapter = ({ chapter }) => {
  const list = csProjects.filter((p) => p.category === chapter.category);
  const prefix = Number(chapter.n);
  return (
    <section className="cs-chapter" id={chapter.id} aria-labelledby={`${chapter.id}-title`}>
      <ChapterHead chapter={{ ...chapter, title: <span id={`${chapter.id}-title`}>{chapter.title}</span> }}>
        <p className="cs-chapter__intro">{chapter.intro}</p>
        <p className="cs-chapter__count">{list.length} entries</p>
      </ChapterHead>
      <ol className="cs-entries">
        {list.map((p, i) => (
          <Entry key={p.id} project={p} number={`${prefix}.${String(i + 1).padStart(2, "0")}`} />
        ))}
      </ol>
    </section>
  );
};

export const CsSite = () => {
  const active = useActiveChapter();
  const [menuOpen, setMenuOpen] = useState(false);
  const year = new Date().getFullYear();

  return (
    <div className="cs">
      <header className="cs-bar">
        <RouteLink href="#/cs" className="cs-bar__brand">
          <span className="cs-bar__mark" aria-hidden="true">GK</span>
          {profile.name} <span className="cs-bar__dim">/ {side.name}</span>
        </RouteLink>
        <div className="cs-bar__actions">
          <button type="button" className="cs-bar__menu" aria-expanded={menuOpen} aria-controls="cs-index"
            onClick={() => setMenuOpen((v) => !v)}>
            Index
          </button>
          <a className="cs-bar__switch" href={sides.da.href}>
            Switch to {sides.da.code} ⇄
          </a>
        </div>
      </header>

      <div className="cs-layout">
        <nav id="cs-index" className={`cs-index${menuOpen ? " is-open" : ""}`} aria-label="Chapters">
          <p className="cs-kicker">Contents</p>
          <ol>
            {chapters.map((c) => (
              <li key={c.id}>
                <RouteLink href={href(c.id)} aria-current={active === c.id ? "true" : undefined}
                  onClick={() => setMenuOpen(false)}>
                  <span>{c.n}</span> {c.title}
                </RouteLink>
              </li>
            ))}
          </ol>
          <div className="cs-index__foot">
            <a href={social.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </nav>

        <main id="main-content" className="cs-main">
          <section className="cs-chapter cs-preface" id="preface">
            <p className="cs-kicker">Volume 01 — {side.name}</p>
            <h1>{profile.name}</h1>
            <p className="cs-lede">{side.summary}</p>

            <dl className="cs-spec">
              <div><dt>Role</dt><dd>{side.role}</dd></div>
              <div><dt>Focus</dt><dd>Full-stack · ML · Systems</dd></div>
              <div><dt>Entries</dt><dd>{csProjects.length} projects</dd></div>
              <div><dt>Source</dt><dd><a href={social.github} target="_blank" rel="noopener noreferrer">github.com/GodwinKangor ↗</a></dd></div>
            </dl>

            <Figure number="0.1" caption="The stack, exploded. Every layer has been built at least once.">
              <StackFigure />
            </Figure>

            <ol className="cs-toc" aria-label="Chapters in this volume">
              {chapters.slice(1).map((c) => (
                <li key={c.id}>
                  <RouteLink href={href(c.id)}>
                    <span className="cs-toc__n">{c.n}</span>
                    <span className="cs-toc__title">{c.title}</span>
                    <span className="cs-toc__leader" aria-hidden="true" />
                    <span className="cs-toc__meta">
                      {c.category ? `${csProjects.filter((p) => p.category === c.category).length} entries` : "→"}
                    </span>
                  </RouteLink>
                </li>
              ))}
            </ol>
          </section>

          {chapters.filter((c) => c.category).map((c) => <ProjectChapter key={c.id} chapter={c} />)}

          <section className="cs-chapter" id="toolkit">
            <ChapterHead chapter={chapters[4]}>
              <p className="cs-chapter__intro">The languages, tools, and concepts behind the entries above, grouped by area.</p>
            </ChapterHead>
            <div className="cs-table-wrap">
              <table className="cs-table">
                <thead>
                  <tr><th scope="col">Area</th><th scope="col">Languages</th><th scope="col">Tools</th><th scope="col">Concepts</th></tr>
                </thead>
                <tbody>
                  {toolkit.map((p) => (
                    <tr key={p.id}>
                      <th scope="row">{p.name}</th>
                      <td>{p.moons.language.join(", ") || "—"}</td>
                      <td>{p.moons.tool.join(", ") || "—"}</td>
                      <td>{p.moons.concept.join(", ") || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <a className="cs-callout" href="#/universe">
              <span className="cs-kicker">FIG. 4.1 — Interactive</span>
              <strong>Explore it as a universe</strong>
              <span>Nine planets and their moons, as an orbit map or a 3D system. →</span>
            </a>
          </section>

          <Contact id="contact" className="cs-chapter cs-contact" label="Chapter 05" title="Correspondence"
            intro="Questions, collaborations, or a role you think fits — write in. Or find me directly:" />

          <footer className="cs-colophon">
            <MailchimpForm />
            <p>© {year} {profile.name}. Set in Inter Tight and JetBrains Mono.</p>
            <p>
              <a href={sides.da.href}>Turn to side {sides.da.code}: {sides.da.name} →</a>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};
