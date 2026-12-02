import { useEffect, useState } from "react";
import "./da.css";
import { profile, sides, social } from "../data/profile";
import { projectsForSide } from "../data/projects";
import { planets } from "../data/universe";
import { Contact } from "../components/Contact";
import { RouteLink } from "../components/RouteLink";
import { StudioScene } from "./StudioScene";

const side = sides.da;
const daProjects = projectsForSide("da", side.categories);

// Tools and concepts from the design areas of the universe data.
const daAreas = planets.filter((p) => ["three-d", "ui-ux"].includes(p.id));
const daTools = [...new Set(daAreas.flatMap((p) => p.moons.tool))];
const daSkills = [...new Set(daAreas.flatMap((p) => [...p.moons.tool, ...p.moons.concept]))];

const menu = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const fileName = (p) =>
  `${p.id.replace(/-/g, "_")}.${p.videoUrl ? "mp4" : p.image ? "png" : "fig"}`;

const useClock = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const Window = ({ title, className = "", children }) => (
  <div className={`da-window ${className}`.trim()}>
    <div className="da-window__bar">
      <span className="da-window__btns" aria-hidden="true"><i /><i /><i /></span>
      <span className="da-window__title">{title}</span>
    </div>
    <div className="da-window__body">{children}</div>
  </div>
);

const WorkCard = ({ project, index }) => (
  <article className="da-card" style={{ "--tilt": `${index % 2 ? 1.2 : -1.2}deg` }}>
    <Window title={fileName(project)}>
      {project.videoUrl ? (
        <video controls preload="metadata" poster={project.image} aria-label={`${project.title} video`}>
          <source src={project.videoUrl} type="video/mp4" />
        </video>
      ) : project.image ? (
        <img src={project.image} alt={`${project.title} render`} loading="lazy" />
      ) : (
        <div className="da-card__placeholder" aria-hidden="true">
          <span>{project.title}</span>
        </div>
      )}
    </Window>
    <div className="da-card__caption">
      <span className="da-card__no">No. {String(index + 1).padStart(2, "0")}</span>
      <h3>{project.title}</h3>
      {project.description && <p>{project.description}</p>}
      {project.tech.length > 0 && (
        <ul className="da-card__tools" aria-label={`${project.title} tools`}>
          {project.tech.map((t) => <li key={t}>{t}</li>)}
        </ul>
      )}
      {(project.repoUrl || project.demoUrl) && (
        <p className="da-card__links">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}>Open live ↗</a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}>Source ↗</a>
          )}
        </p>
      )}
    </div>
  </article>
);

export const DaSite = () => {
  const time = useClock();
  const year = new Date().getFullYear();

  return (
    <div className="da">
      <header className="da-menubar">
        <RouteLink href="#/da" className="da-menubar__brand">
          <span aria-hidden="true">✿</span> GK Studio
        </RouteLink>
        <nav aria-label="Studio" className="da-menubar__menu">
          {menu.map((m) => (
            <RouteLink key={m.id} href={`#/da/${m.id}`}>{m.label}</RouteLink>
          ))}
        </nav>
        <div className="da-menubar__right">
          <a href={sides.cs.href} className="da-menubar__switch">⇄ {sides.cs.code} side</a>
          <span className="da-menubar__clock" aria-hidden="true">{time}</span>
        </div>
      </header>

      <main id="main-content">
        <section className="da-hero">
          <div className="da-hero__sun" aria-hidden="true" />
          <div className="da-hero__copy">
            <p className="da-sticker">Side B · {side.name}</p>
            <h1>
              <span className="da-hero__hi">hi, i'm</span>
              {profile.name}
            </h1>
            <p className="da-hero__role">{side.role}</p>
            <p className="da-hero__summary">{side.summary}</p>
            <RouteLink href="#/da/work" className="da-button">See the work ↓</RouteLink>
          </div>
          <div className="da-hero__art">
            <StudioScene />
          </div>
        </section>

        <div className="da-marquee" aria-hidden="true">
          <div className="da-marquee__track">
            {[0, 1].map((copy) => (
              <span key={copy}>
                {daSkills.map((s) => <span key={s}>{s} <b>✦</b> </span>)}
              </span>
            ))}
          </div>
        </div>

        <section className="da-section" id="work" aria-labelledby="da-work-title">
          <div className="da-section__head">
            <p className="da-sticker da-sticker--teal">{daProjects.length} pieces</p>
            <h2 id="da-work-title">Selected work</h2>
          </div>
          <div className="da-grid">
            {daProjects.map((p, i) => <WorkCard key={p.id} project={p} index={i} />)}
          </div>
        </section>

        <section className="da-section da-about" id="about" aria-labelledby="da-about-title">
          <Window title="README.TXT" className="da-about__readme">
            <h2 id="da-about-title">About the studio</h2>
            <p>{side.about}</p>
            <p className="da-about__sig">— {profile.name.split(" ")[0]}</p>
          </Window>
          <Window title="TOOLBOX" className="da-about__tools">
            <ul>
              {daTools.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </Window>
        </section>

        <section className="da-section da-postcard-wrap" aria-label="Contact">
          <div className="da-postcard">
            <div className="da-postcard__stamp" aria-hidden="true">
              <span>GK</span>
              <small>{year}</small>
            </div>
            <Contact id="contact" className="da-contact" label="Send a postcard" title="Let's make something"
              intro="Commissions, collaborations, or just to say hi — drop a note, or find me here:" />
          </div>
        </section>
      </main>

      <footer className="da-footer">
        <p>© {year} {profile.name} · GK Studio</p>
        <p>
          <a href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          {" · "}
          <a href={social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          {" · "}
          <a href={sides.cs.href}>Flip to side A: {sides.cs.name} →</a>
        </p>
      </footer>
    </div>
  );
};
