import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import autoprefixer from "autoprefixer";
import { projects } from "./src/data/projects.js";
import { SECTIONS } from "./src/data/sections.js";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Writes dist/<section>/index.html and dist/projects/<slug>/index.html, so opening or
// refreshing any link works on any static host. Project pages also get the right title and description when shared.
const projectPages = (): Plugin => {
  let outDir = "dist";
  return {
    name: "project-pages",
    apply: "build",
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    writeBundle() {
      const html = readFileSync(join(outDir, "index.html"), "utf8");
      for (const section of SECTIONS.slice(1)) {
        mkdirSync(join(outDir, section), { recursive: true });
        writeFileSync(join(outDir, section, "index.html"), html);
      }
      for (const p of projects) {
        const title = escapeHtml(`${p.title} | Buvanesh M`);
        const text = escapeHtml(p.summary);
        const page = html
          .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
          .replace(/((?:og|twitter):title" content=")[^"]*/g, (_, a) => a + title)
          .replace(/((?:name="|og:|twitter:)description" content=")[^"]*/g, (_, a) => a + text);
        const dir = join(outDir, "projects", p.slug);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, "index.html"), page);
      }
    },
  };
};

export default defineConfig({
  plugins: [react(), projectPages()],
  // Windows can reserve the default port 5173 ("listen EACCES"), so use another one
  server: { port: 3000 },
  css: {
    postcss: {
      plugins: [autoprefixer()],
    },
  },
});
