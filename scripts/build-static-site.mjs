import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const serverDir = path.join(distDir, "server");

const assetEntries = [
  ["index.html", "text/html; charset=utf-8"],
  ["styles.css", "text/css; charset=utf-8"],
  ["app.js", "text/javascript; charset=utf-8"],
  ["data/coreVerbCurriculum.js", "text/javascript; charset=utf-8"]
];

const assets = {};

for (const [relativePath, contentType] of assetEntries) {
  const absolutePath = path.join(rootDir, relativePath);
  const content = await readFile(absolutePath, "utf8");
  assets[`/${relativePath}`] = { contentType, content };
}

assets["/"] = assets["/index.html"];

const serverSource = `const assets = ${JSON.stringify(assets, null, 2)};

function buildResponse(method, pathname) {
  const asset = assets[pathname];

  if (!asset) {
    return new Response("Not Found", {
      status: 404,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store"
      }
    });
  }

  const headers = new Headers({
    "content-type": asset.contentType,
    "cache-control": pathname === "/" || pathname.endsWith(".html") ? "no-store" : "public, max-age=300"
  });

  if (method === "HEAD") {
    return new Response(null, { status: 200, headers });
  }

  return new Response(asset.content, { status: 200, headers });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    return buildResponse(request.method, url.pathname);
  }
};
`;

await rm(distDir, { recursive: true, force: true });
await mkdir(serverDir, { recursive: true });
await writeFile(path.join(serverDir, "index.js"), serverSource);

console.log("Built static site for Sites deployment.");
