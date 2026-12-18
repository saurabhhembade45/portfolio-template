import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { projects, site } from "./src/config/portfolio.config.js";
const html = readFileSync("dist/index.html", "utf8");
const root = site.seo.url.replace(/\/$/, "") + (process.env.BASE_PATH || "/");
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const urls = [];
function page(p) {
  const path = p ? "projects/" + p.slug + "/" : "";
  const url = root + path,
    title = esc(p ? p.name + " — " + site.name : site.seo.title),
    description = esc(p?.overview || site.seo.description);
  const schema = {
    "@context": "https://schema.org",
    "@type": p ? "SoftwareSourceCode" : "Person",
    name: p?.name || site.name,
    url,
    description,
  };
  const image = /^(https?:|data:)/.test(site.image)
    ? site.image
    : (process.env.BASE_PATH || "/") + site.image.replace(/^\//, "");
  const preload =
    !p && site.sections.includes("Home") && !site.hidden.includes("Home")
      ? `<link rel="preload" href="${esc(image)}" as="image" fetchpriority="high">`
      : "";
  const tags = `${preload}<title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:description" content="${description}"><meta name="twitter:card" content="summary_large_image"><meta property="og:image" content="${root}share.jpg"><script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`;
  mkdirSync("dist/" + path, { recursive: true });
  writeFileSync(
    "dist/" + path + "index.html",
    html.replace("<!--seo-->", tags),
  );
  urls.push(url);
}
page();
if (site.sections.includes("Projects") && !site.hidden.includes("Projects"))
  projects.forEach(page);
writeFileSync(
  "dist/404.html",
  html.replace("<!--seo-->", '<meta name="robots" content="noindex">'),
);
writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((url) => "<url><loc>" + url + "</loc></url>").join("") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + root + "sitemap.xml\n",
);
