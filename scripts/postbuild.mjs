import fs from "node:fs";
import path from "node:path";

const siteUrl = (process.env.VITE_SITE_URL || "").trim().replace(/\/+$/, "");

if (siteUrl) {
  const distDir = path.resolve(process.cwd(), "dist");
  const sitemapPath = path.join(distDir, "sitemap.xml");
  const robotsPath = path.join(distDir, "robots.txt");

  if (fs.existsSync(sitemapPath)) {
    const sitemap = fs.readFileSync(sitemapPath, "utf8");
    const updated = sitemap.replace(
      /<loc>(\/[^<]*)<\/loc>/g,
      `<loc>${siteUrl}$1</loc>`
    );
    fs.writeFileSync(sitemapPath, updated, "utf8");
  }

  if (fs.existsSync(robotsPath)) {
    const robots = fs.readFileSync(robotsPath, "utf8");
    const updated = robots.replace(
      /Sitemap:\s*\/sitemap\.xml/i,
      `Sitemap: ${siteUrl}/sitemap.xml`
    );
    fs.writeFileSync(robotsPath, updated, "utf8");
  }
}
