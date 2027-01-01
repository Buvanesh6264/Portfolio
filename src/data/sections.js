// Plain data only: vite.config.ts also reads this file to generate a page for each section.
// The home page's sections, top to bottom. Each has its own address: "/", "/about", "/skills"...
export const SECTIONS = ["home", "about", "skills", "experience", "projects", "contact"];

export const sectionPath = (id) => (id === "home" ? "/" : `/${id}`);

// The section an address points to, or undefined for project pages and unknown addresses.
export const sectionOf = (pathname) => {
  const name = pathname.replace(/^\/|\/$/g, "") || "home";
  return SECTIONS.find((id) => id === name);
};
