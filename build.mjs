import { context } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";

const build = await context({
  entryPoints: ["src/main.ts"],
  bundle: true,
  minify: true,
  target: "es2020",
  loader: { ".svg": "dataurl" },
  external: ["*.woff2"],
  outfile: "film.js",
  legalComments: "inline",
  logLevel: "info"
});

if (process.argv.includes("--watch")) {
  await build.watch();
} else {
  await build.rebuild();
  await build.dispose();
}

// Optional single-file edition. The normal build keeps config and media separate.
const output = process.argv.indexOf("--portable");
if (output !== -1) {
  const text = path => readFile(path, "utf8");
  const types = {
    mp4: "video/mp4", webm: "video/webm", mov: "video/quicktime", m4v: "video/mp4",
    mp3: "audio/mpeg", ogg: "audio/ogg", wav: "audio/wav", m4a: "audio/mp4", flac: "audio/flac",
    woff2: "font/woff2", woff: "font/woff", ttf: "font/ttf", otf: "font/otf"
  };
  async function inlineMedia(source, pattern) {
    const paths = new Set(Array.from(source.matchAll(pattern), match => match[1]));
    for (const path of paths) {
      const type = types[path.split(".").pop().toLowerCase()];
      if (!type || path.includes("..") || path.includes("\\")) throw new Error(`Cannot embed asset: ${path}`);
      const data = (await readFile(path)).toString("base64");
      source = source.replaceAll(path, `data:${type};base64,${data}`);
    }
    return source;
  }
  const css = await inlineMedia(await text("film.css"), /url\(["']?(\.\/assets\/fonts\/[\w-]+\.woff2)["']?\)/g);
  const config = await inlineMedia(await text("birthday.config.js"), /:\s*["'](assets\/[^'"\r\n]+)["']/g);
  const scripts = [config, await text("film.js")].map(script =>
    `<script>${script.replaceAll(/<\/script/gi, "<\\/script")}</script>`).join("\n");
  const licenses = await Promise.all(["three", "fonts/caveat", "fonts/nunito",
    "fonts/cormorant-garamond", "fonts/pinyon-script"].map(name => text(`assets/${name}-LICENSE.txt`)));
  const html = (await text("index.html"))
    .replace(/<link rel="stylesheet".*?>/, () => `<style>${css}</style>`)
    .replace(/  <script defer .*?<\/script>\r?\n/g, "")
    .replace("</body>", () => `${scripts}\n<!--\n${licenses.join("\n")}\n-->\n</body>`);
  await writeFile(process.argv[output + 1], html);
}
