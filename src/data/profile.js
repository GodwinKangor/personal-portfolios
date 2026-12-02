// Editable profile content. Update this file to change site copy —
// no layout/component changes required.

export const profile = {
  name: "Godwin Kangor",
};

export const social = {
  github: "https://github.com/GodwinKangor",
  linkedin: "https://www.linkedin.com/in/godwinkangor",
};

// The site has two sides. Each project in data/projects.js belongs to one
// side through its category (see `side` below); `alsoOn` lets a project
// appear on the other side too.
export const sides = {
  cs: {
    code: "CS",
    name: "Computer Science",
    href: "#/cs",
    role: "Software Engineer",
    summary:
      "I build software end to end — full-stack products, machine-learning experiments, and systems work that goes all the way down to a C compiler emitting x86.",
    categories: ["software", "ml", "coursework"],
  },
  da: {
    code: "DA",
    name: "Digital Arts",
    href: "#/da",
    role: "3D Artist & Designer",
    summary:
      "I model, rig, texture, and animate in Maya and Substance Painter, and design interfaces in Figma — combining a strong visual eye with the patience to get every vertex right.",
    about:
      "I work across 3D modeling and animation and interface design. Characters get rigged and animated, rooms get modeled down to their control panels, and abstract forms get pushed until they say something. The same eye shapes the interfaces I design before they're built.",
    categories: ["design"],
  },
};
