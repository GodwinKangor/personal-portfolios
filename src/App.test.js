import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

// WebGL isn't available in jsdom; the 3D scene is covered by its own unit
// tests and by in-browser checks. Here we only verify the wiring.
jest.mock("./universe3d/Universe3D", () => ({
  __esModule: true,
  default: () => <div>3D universe stub</div>,
}));

const go = (hash) => act(() => {
  window.location.hash = hash;
  window.dispatchEvent(new HashChangeEvent("hashchange"));
});

afterEach(() => {
  window.location.hash = "";
});

test("the landing page offers exactly two sides", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1, name: /godwin kangor/i })).toBeInTheDocument();
  const doors = screen.getAllByRole("link");
  expect(doors.map((a) => a.getAttribute("href"))).toEqual(["#main-content", "#/cs", "#/da"]);
  expect(screen.getByRole("link", { name: /computer science/i })).toHaveAttribute("href", "#/cs");
  expect(screen.getByRole("link", { name: /digital arts/i })).toHaveAttribute("href", "#/da");
});

test("the CS side lists software, ML, and coursework — but not 3D work", () => {
  window.location.hash = "#/cs";
  render(<App />);
  expect(screen.getByRole("heading", { level: 1, name: /godwin kangor/i })).toBeInTheDocument();

  const software = screen.getByRole("region", { name: /^software$/i });
  expect(within(software).getByText("HireFlow")).toBeInTheDocument();
  expect(within(software).getByRole("heading", { name: "Dartmouth Energy Twin" })).toBeInTheDocument();
  expect(within(screen.getByRole("region", { name: /machine learning/i })).getByText("Amazon Review Classifier")).toBeInTheDocument();
  expect(within(screen.getByRole("region", { name: /coursework/i })).getByText("MiniC Compiler")).toBeInTheDocument();

  expect(screen.queryByText("Biped Project — Deadly Valentine")).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: /explore it as a universe/i })).toHaveAttribute("href", "#/universe");
  expect(screen.getByRole("link", { name: /switch to da/i })).toHaveAttribute("href", "#/da");
});

test("the DA side shows the design work and the shared 3D twin", () => {
  window.location.hash = "#/da";
  render(<App />);
  const work = screen.getByRole("region", { name: /selected work/i });
  const titles = within(work).getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
  expect(titles).toEqual(expect.arrayContaining([
    "Biped Project — Deadly Valentine", "Room Project", "Ice Cream Finder App", "Dartmouth Energy Twin",
  ]));
  expect(titles).not.toContain("HireFlow");
  expect(within(work).getByLabelText(/deadly valentine video/i)).toBeInTheDocument();
});

test("routes switch between landing, CS, and DA on hash change", () => {
  render(<App />);
  go("#/cs");
  expect(screen.getByRole("region", { name: /^software$/i })).toBeInTheDocument();
  go("#/da/work");
  expect(screen.getByRole("region", { name: /selected work/i })).toBeInTheDocument();
  go("#/somewhere-else");
  expect(screen.getByText(/choose a side/i)).toBeInTheDocument();
});

test("universe page deep-links to a planet and zooms out through the URL", () => {
  window.location.hash = "#/universe/compilers";
  render(<App />);
  expect(screen.getByRole("heading", { level: 1, name: /my universe/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /back to cs/i })).toHaveAttribute("href", "#/cs/toolkit");

  const panel = screen.getByTestId("cosmos-panel");
  expect(within(panel).getByRole("heading", { name: /compilers/i })).toBeInTheDocument();
  expect(within(panel).getByText("LLVM")).toBeInTheDocument();

  userEvent.click(screen.getByRole("button", { name: /all planets/i }));
  expect(window.location.hash).toBe("#/universe");
});

test("universe page tabs switch between the orbit map and the 3D system", async () => {
  window.location.hash = "#/universe";
  render(<App />);
  const tabs = screen.getByRole("tablist", { name: /choose a universe/i });
  const orbitTab = within(tabs).getByRole("tab", { name: /orbit map/i });
  const threeDTab = within(tabs).getByRole("tab", { name: /3d system/i });
  expect(orbitTab).toHaveAttribute("aria-selected", "true");
  expect(screen.getByRole("group", { name: /solar system of interests/i })).toBeInTheDocument();

  userEvent.click(threeDTab);
  expect(threeDTab).toHaveAttribute("aria-selected", "true");
  expect(await screen.findByText("3D universe stub")).toBeInTheDocument();

  userEvent.type(threeDTab, "{arrowleft}");
  expect(orbitTab).toHaveAttribute("aria-selected", "true");
});
