import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import autoprefixer from "autoprefixer";
import { projects } from "./src/data/projects.js";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Writes dist/projects/<slug>/index.html so opening or refreshing a project link
// works on any static host, with the right title and description when shared.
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
  css: {
    postcss: {
      plugins: [autoprefixer()],
    },
  },
});
