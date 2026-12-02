import { lazy, Suspense, useRef, useState } from "react";

// Three.js is large; only download it when someone opens the 3D tab.
const Universe3D = lazy(() => import("../universe3d/Universe3D"));

const TABS = [
  { id: "orbit", label: "Orbit map" },
  { id: "3d", label: "3D system" },
];

// Tabs between the 2D orbit map (passed in by the page) and the 3D system.
export const UniverseSwitcher = ({ orbit }) => {
  const [activeTab, setActiveTab] = useState("orbit");
  const tabRefs = useRef({});

  // Arrow keys move between tabs, per the WAI-ARIA tabs pattern.
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const index = TABS.findIndex((t) => t.id === activeTab);
    const next = TABS[(index + step + TABS.length) % TABS.length];
    setActiveTab(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <>
      <div className="universe-tabs" role="tablist" aria-label="Choose a universe" onKeyDown={onKeyDown}>
        {TABS.map((tab) => (
          <button key={tab.id} type="button" role="tab" id={`universe-tab-${tab.id}`} aria-controls={`universe-panel-${tab.id}`}
            aria-selected={activeTab === tab.id} tabIndex={activeTab === tab.id ? 0 : -1}
            ref={(el) => { tabRefs.current[tab.id] = el; }} onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`universe-panel-${activeTab}`} aria-labelledby={`universe-tab-${activeTab}`}>
        {activeTab === "orbit" ? (
          orbit
        ) : (
          <div className="universe-page__3d">
            <Suspense fallback={<div className="u3d__loading">Loading the 3D universe…</div>}>
              <Universe3D />
            </Suspense>
          </div>
        )}
      </div>
    </>
  );
};
