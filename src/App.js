import { useEffect, useState } from "react";
import "./App.css";
import { Landing } from "./components/Landing";
import { UniversePage } from "./components/UniversePage";
import { CsSite } from "./cs/CsSite";
import { DaSite } from "./da/DaSite";

// Routes (hash-based, so the site works on any static host):
//   #/                   landing — pick a side
//   #/cs, #/cs/<section> the CS side, scrolled to a section
//   #/da, #/da/<section> the DA side, scrolled to a section
//   #/universe[/<id>]    full-screen skills universe (linked from CS)
const SIDE_ROUTE = /^#\/(cs|da)(?:\/([\w-]+))?\/?$/;
const UNIVERSE_ROUTE = /^#\/universe(?:\/([\w-]+))?\/?$/;

const parseRoute = (hash) => {
  const universe = hash.match(UNIVERSE_ROUTE);
  if (universe) return { page: "universe", section: universe[1] || null };
  const side = hash.match(SIDE_ROUTE);
  if (side) return { page: side[1], section: side[2] || null };
  return { page: "landing", section: null };
};

const useHash = () => {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
};

// Route hashes can't double as anchor targets, so the skip link focuses
// <main> directly instead of navigating.
const skipToMain = (event) => {
  const main = document.getElementById("main-content");
  if (!main) return;
  event.preventDefault();
  main.setAttribute("tabindex", "-1");
  main.focus();
};

function App() {
  const route = parseRoute(useHash());
  const sectionKey = route.page === "universe" ? null : route.section;

  // Page swaps replace the whole tree; scroll to the section (or the top)
  // once the new page has rendered.
  useEffect(() => {
    const target = sectionKey && document.getElementById(sectionKey);
    if (target) target.scrollIntoView?.();
    else document.documentElement.scrollTop = 0;
  }, [route.page, sectionKey]);

  useEffect(() => {
    document.documentElement.dataset.side = route.page;
    const titles = { cs: "Computer Science", da: "Digital Arts", universe: "Universe" };
    document.title = titles[route.page] ? `Godwin Kangor — ${titles[route.page]}` : "Godwin Kangor";
  }, [route.page]);

  return (
    <div className="App">
      <a className="skip-link" href="#main-content" onClick={skipToMain}>
        Skip to content
      </a>
      {route.page === "universe" && (
        <UniversePage
          focusedId={route.section}
          onFocusChange={(id) => { window.location.hash = id ? `#/universe/${id}` : "#/universe"; }}
        />
      )}
      {route.page === "cs" && <CsSite />}
      {route.page === "da" && <DaSite />}
      {route.page === "landing" && <Landing />}
    </div>
  );
}

export default App;
