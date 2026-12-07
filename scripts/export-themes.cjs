const fs = require("node:fs");
const path = require("node:path");
const { palettes, serialize, serializeNeovim, serializeTern, serializeHunk, serializeOrcaTerminal, serializeOrcaApp, serializeApp } = require("../palette.js");

function exportsFor(p) {
  return [
    [`themes/${p.file}`, serialize(p)],
    [`lua/stillwater/${p.id.replace("stillwater", "palette").replace("-", "_")}.lua`, serializeNeovim(p)],
    [`themes/tern/${p.file}.css`, serializeTern(p)],
    [`themes/hunk/${p.id}.toml`, serializeHunk(p)],
    [`themes/orca/${p.id}-terminal.json`, serializeOrcaTerminal(p)],
    [`themes/orca/${p.id}-app.json`, serializeOrcaApp(p)],
    [`themes/apps/${p.id}.css`, serializeApp(p)],
  ];
}

if (require.main === module) {
  for (const [file, content] of palettes.flatMap(exportsFor)) {
    const dest = path.join(__dirname, "..", file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content);
  }
}

module.exports = { serialize };
