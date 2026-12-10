// After `vite build`: write one HTML file per page route with its own <title> and description, so shared links
// and search results show the right page instead of the homepage. The page content is still drawn by the same app.
// Vercel serves a real file before the catch-all rewrite in vercel.json, and `cleanUrls` maps /privacy to privacy.html.
import { readFileSync, writeFileSync } from "node:fs";

const routes = {
  privacy: {
    title: "Privacy Policy — Dennis & Vida",
    description: "How Dennis & Vida collects, uses, shares, stores and protects personal data of customers and riders, and your rights under Ghana's Data Protection Act, 2012 (Act 843).",
  },
  terms: {
    title: "Terms of Service — Dennis & Vida",
    description: "The terms for using the Dennis & Vida grocery delivery apps and website: orders, payment, delivery, refunds, the Dennis & Vida wallet and your account.",
  },
  help: {
    title: "Help — Dennis & Vida",
    description: "Get help with your Dennis & Vida orders, payments, deliveries and account.",
  },
  "delete-account": {
    title: "Delete your account — Dennis & Vida",
    description: "How to delete your Dennis & Vida or Dennis & Vida Rider account and personal data, with or without the app, and what the law requires us to keep.",
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const base = readFileSync("dist/index.html", "utf8");

for (const [route, { title, description }] of Object.entries(routes)) {
  let html = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`);
  if (html === base) throw new Error(`route-pages: nothing replaced for /${route}; index.html head changed?`);
  writeFileSync(`dist/${route}.html`, html);
  console.log(`route-pages: dist/${route}.html  "${title}"`);
}
