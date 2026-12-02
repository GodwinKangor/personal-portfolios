import "./landing.css";
import { profile, sides } from "../data/profile";

// Two doors: the CS side (a technical manual) and the DA side (a retro studio).
export const Landing = () => (
  <main id="main-content" className="landing">
    <h1 className="landing__name">
      <span>{profile.name}</span>
      <small>Choose a side</small>
    </h1>

    <a className="landing__door landing__door--cs" href={sides.cs.href}>
      <span className="landing__meta">Vol. 01 — Reference</span>
      <span className="landing__code">{sides.cs.code}</span>
      <span className="landing__label">{sides.cs.name}</span>
      <span className="landing__role">{sides.cs.role}</span>
      <svg className="landing__diagram" viewBox="0 0 240 150" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M120 20 L200 50 L120 80 L40 50 Z" />
          <path d="M120 50 L200 80 L120 110 L40 80 Z" strokeDasharray="3 3" />
          <path className="landing__diagram-accent" d="M120 80 L200 110 L120 140 L40 110 Z" />
          <path d="M40 50 V110 M200 50 V110 M120 80 V140" strokeOpacity=".35" />
        </g>
        <g fontFamily="var(--cs-mono)" fontSize="7" fill="currentColor">
          <text x="206" y="52">UI</text>
          <text x="206" y="82">API</text>
          <text x="206" y="112">DATA</text>
        </g>
      </svg>
      <span className="landing__enter">Read the manual →</span>
    </a>

    <a className="landing__door landing__door--da" href={sides.da.href}>
      <span className="landing__sun" aria-hidden="true" />
      <span className="landing__meta">Side B — Studio</span>
      <span className="landing__code">{sides.da.code}</span>
      <span className="landing__label">{sides.da.name}</span>
      <span className="landing__role">{sides.da.role}</span>
      <span className="landing__enter">Enter the studio →</span>
    </a>
  </main>
);
