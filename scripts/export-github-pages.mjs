import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, "docs");
const client = join(root, "dist", "client");
const serverEntry = join(root, "dist", "server", "index.js");
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

if (!rawSiteUrl) {
  throw new Error("NEXT_PUBLIC_SITE_URL is required for the GitHub Pages export");
}

const siteUrl = rawSiteUrl.endsWith("/") ? rawSiteUrl : `${rawSiteUrl}/`;
const site = new URL(siteUrl);
const basePath = site.pathname.replace(/\/$/, "");
const slugs = [
  "freshman-registration",
  "military-training-checkin",
  "class-contact-collection",
  "class-committee-election",
  "student-union-recruitment",
  "club-recruitment",
  "welcome-volunteer",
  "icebreaker-registration",
];
const routes = ["/", "/college/", ...slugs.map((slug) => `/college/${slug}/`)];

const workerUrl = pathToFileURL(serverEntry);
workerUrl.searchParams.set("export", Date.now().toString());
const { default: worker } = await import(workerUrl.href);

function publicUrlFor(route) {
  return new URL(`${basePath}${route}`.replace(/\/{2,}/g, "/"), site.origin).href;
}

function rewriteForGitHubPages(html, route) {
  const canonical = publicUrlFor(route);
  const basePrefix = `${basePath}/`.replace(/\/{2,}/g, "/");

  let rewritten = html
    .replace(
      /<script\b(?![^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi,
      "",
    )
    .replace(/<link\b[^>]*\brel=["']modulepreload["'][^>]*\/?\s*>/gi, "")
    .replace(/<link\b(?=[^>]*\brel=["']preload["'])(?=[^>]*\bas=["']image["'])[^>]*\/?\s*>/gi, "")
    .replace(/\s+srcset="[^"]*"/gi, "")
    .replace(/src="\/_next\/image\?url=([^&"]+)(?:&amp;|&)w=[^"]*"/gi, (_match, encodedUrl) => {
      return `src="${decodeURIComponent(encodedUrl)}"`;
    })
    .replace(/href="\/#/g, `href="${basePrefix}#`)
    .replace(/(href|src)="\/(?!\/)([^"#]*)"/g, (_match, attr, path) => {
      if (path === "") return `${attr}="${basePrefix}"`;
      const normalized = path.startsWith("college/") && !path.includes("?")
        ? `${path.replace(/\/$/, "")}/`
        : path;
      return `${attr}="${basePrefix}${normalized}"`;
    })
    .replace(/https?:\/\/localhost(?::\d+)?\/og\.png/g, `${siteUrl}og.png`)
    .replace(/<link\b[^>]*\brel=["']canonical["'][^>]*\/?\s*>/gi, "");

  const streamedMetadata = rewritten.match(
    /<!--\$--><!--\/\$--><div hidden=""><!--\$--><div hidden="">([\s\S]*?)<\/div><!--\/\$--><\/div><\/body>/,
  );
  if (streamedMetadata) {
    rewritten = rewritten.replace(streamedMetadata[0], "</body>");
    rewritten = rewritten.replace("</head>", `${streamedMetadata[1]}</head>`);
  }

  return rewritten.replace(
    "</head>",
    `<link rel="canonical" href="${canonical}"/></head>`,
  );
}

async function renderRoute(route) {
  const requestPath = route === "/" ? route : route.replace(/\/$/, "");
  const response = await worker.fetch(
    new Request(`http://localhost${requestPath}`, { headers: { accept: "text/html" } }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  if (!response.ok) {
    throw new Error(`Static render failed for ${route} with HTTP ${response.status}`);
  }

  return rewriteForGitHubPages(await response.text(), route);
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(client, output, { recursive: true });

const rendered = new Map();
for (const route of routes) {
  const html = await renderRoute(route);
  rendered.set(route, html);
  const destination = route === "/"
    ? join(output, "index.html")
    : join(output, route.slice(1), "index.html");
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, html, "utf8");
}

await writeFile(join(output, "404.html"), rendered.get("/") ?? "", "utf8");
await writeFile(join(output, ".nojekyll"), "", "utf8");
await writeFile(
  join(output, "robots.txt"),
  `User-Agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
  "utf8",
);
await writeFile(
  join(output, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes
    .map((route) => `<url><loc>${publicUrlFor(route)}</loc><lastmod>${new Date().toISOString()}</lastmod><changefreq>weekly</changefreq><priority>${route === "/" ? "1" : "0.8"}</priority></url>`)
    .join("")}</urlset>\n`,
  "utf8",
);

const rootHtml = rendered.get("/") ?? "";
const cssHref = rootHtml.match(/href="([^"?]*_next\/static\/css\/[^"]+)"/)?.[1];
if (!cssHref) {
  throw new Error("Static export is missing its stylesheet reference");
}
await readFile(join(output, cssHref.replace(basePrefixFromUrl(siteUrl), "")));

function basePrefixFromUrl(url) {
  return new URL(url).pathname.replace(/^\//, "");
}

console.log(`GitHub Pages export created at ${output}`);
