// Snapshot the Figma design into docs/figma/ so the repo works without Figma.
// Usage: FIGMA_TOKEN must be set (Figma → Settings → Security → Personal access tokens,
// read-only "File content"). Then: node scripts/figma-export.mjs
// Writes: docs/figma/file.json (full node tree: layout, fills, text, styles)
//         docs/figma/frames/<page>--<frame>.png (every top-level frame, 1x)
import { mkdir, writeFile } from "node:fs/promises";

const FILE_KEY = "QLaL8kfpZbVnEnsI6yzoul";
const OUT = "docs/figma";
const token = process.env.FIGMA_TOKEN;
if (!token) throw new Error("FIGMA_TOKEN is not set");

async function api(path) {
  const res = await fetch(`https://api.figma.com/v1/${path}`, { headers: { "X-Figma-Token": token } });
  if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

await mkdir(`${OUT}/frames`, { recursive: true });

const file = await api(`files/${FILE_KEY}?geometry=paths`);
await writeFile(`${OUT}/file.json`, JSON.stringify(file, null, 1));
console.log(`file.json: "${file.name}", version ${file.version}, last modified ${file.lastModified}`);

// Top-level frames on every page, plus frames nested one level inside sections.
const frames = [];
for (const page of file.document.children) {
  for (const node of page.children) {
    if (node.type === "SECTION") {
      for (const child of node.children ?? []) if (child.type !== "TEXT") frames.push({ page: page.name, node: child });
    } else if (node.type !== "TEXT") frames.push({ page: page.name, node });
  }
}

// The images endpoint takes a comma-separated id list; batch to keep URLs short.
for (let i = 0; i < frames.length; i += 20) {
  const batch = frames.slice(i, i + 20);
  const { images } = await api(`images/${FILE_KEY}?ids=${batch.map((f) => f.node.id).join(",")}&format=png&scale=1`);
  for (const f of batch) {
    const url = images[f.node.id];
    if (!url) {
      console.warn(`no render for ${f.page} / ${f.node.name}`);
      continue;
    }
    const png = Buffer.from(await (await fetch(url)).arrayBuffer());
    const name = `${slug(f.page)}--${slug(f.node.name)}.png`;
    await writeFile(`${OUT}/frames/${name}`, png);
    console.log(`frames/${name}`);
  }
}

// Variable values need the Enterprise-only variables endpoint; try it, skip quietly otherwise.
try {
  await writeFile(`${OUT}/variables.json`, JSON.stringify(await api(`files/${FILE_KEY}/variables/local`), null, 1));
  console.log("variables.json");
} catch {
  console.log("variables endpoint not available on this plan; colours are read from node fills in file.json");
}
