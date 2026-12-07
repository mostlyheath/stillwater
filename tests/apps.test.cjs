const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { palettes, appRoles, serializeApp, contrast } = require("../palette.js");

const root = path.join(__dirname, "..");
const page = fs.readFileSync(path.join(root, "APPS.md"), "utf8");
const byId = Object.fromEntries(palettes.map((p) => [p.id, p]));

// The rows of the first table under a heading line, as arrays of cell text.
function table(after) {
  const lines = page.slice(page.indexOf(after)).split("\n");
  const start = lines.findIndex((line) => line.startsWith("| --- "));
  const rows = [];
  for (const line of lines.slice(start + 1)) {
    if (!line.startsWith("|")) break;
    rows.push(line.split("|").slice(1, -1).map((cell) => cell.trim()));
  }
  return rows;
}
const hex = (cell) => cell.match(/^`(#[0-9a-f]{6})`$/)?.[1];
const key = (name) => name.toLowerCase().replace(/ /g, "-");

test("APPS.md's surface and text table is what palette.js holds", () => {
  const rows = table("| Role | Used for | Deep | Stillwater | Light |");
  assert.equal(rows.length, 13);
  for (const [role, , deep, stillwater, light] of rows) {
    const values = { "stillwater-deep": deep, stillwater, "stillwater-light": light };
    for (const [id, cell] of Object.entries(values)) {
      assert.ok(hex(cell), `${role} in ${id}: ${cell}`);
      assert.equal(appRoles(byId[id])[key(role)], hex(cell), `${role} in ${id}`);
    }
  }
});

test("APPS.md's accent table is what palette.js holds", () => {
  const rows = table("| Accent | Means | Dark | Light |");
  assert.deepEqual(rows.map((row) => row[0]), ["Mint", "Frost", "Orchid", "Sand", "Coral"]);
  for (const [accent, , dark, light] of rows) {
    assert.equal(appRoles(byId["stillwater"])[key(accent)], hex(dark), `${accent}, dark`);
    assert.equal(appRoles(byId["stillwater-deep"])[key(accent)], hex(dark), `${accent}, Deep`);
    assert.equal(appRoles(byId["stillwater-light"])[key(accent)], hex(light), `${accent}, light`);
  }
  const periwinkle = page.match(/Periwinkle \(`(#[0-9a-f]{6})`, `(#[0-9a-f]{6})`\)/);
  assert.equal(appRoles(byId["stillwater"]).periwinkle, periwinkle[1]);
  assert.equal(appRoles(byId["stillwater-light"]).periwinkle, periwinkle[2]);
});

for (const p of palettes) {
  test(`${p.name}: every app role has a value, and the export is current`, () => {
    const roles = appRoles(p);
    assert.equal(Object.keys(roles).length, 21);
    for (const [role, value] of Object.entries(roles)) {
      assert.match(value, role === "hover" ? /^#[0-9a-f]{6}0a$/ : /^#[0-9a-f]{6}$/, role);
    }
    const file = path.join(root, "themes", "apps", `${p.id}.css`);
    assert.equal(fs.readFileSync(file, "utf8"), serializeApp(p));
  });

  test(`${p.name}: the text tones step down on the sheet`, () => {
    const roles = appRoles(p);
    const on = (role) => contrast(roles[role], roles.background);
    assert.ok(on("emphasis") > on("text"));
    assert.ok(on("text") > on("secondary"));
    assert.ok(on("secondary") > on("hint"));
    assert.ok(on("hint") >= 4.5, `hint ${on("hint").toFixed(2)}`);
    assert.ok(on("hint") > on("faint"));
  });
}
