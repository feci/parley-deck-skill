"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const refs = path.join(root, "skills", "parley-deck", "references");
const summary = fs.readFileSync(path.join(refs, "STE100.md"), "utf8");
const protocol = fs.readFileSync(path.join(refs, "COOPERATION.md"), "utf8");

test("the portable STE reference and binding appendix have one exact rule body", () => {
  const marker = "## Appendix B — ASD-STE100 output text\n\n";
  assert.equal(protocol.split(marker).length, 2, "one binding appendix");
  assert.equal(summary.slice(summary.indexOf("\n\n") + 2), protocol.split(marker)[1]);
  for (const required of [
    "For protocol decisions, this summary is binding.",
    "Limit each procedural sentence to 20 words.",
    "Limit each descriptive sentence to 25 words.",
    "Use at most six sentences per paragraph.",
    "including quotations in another language",
    "all frontmatter",
    "required headings, verdict tokens, and signoff syntax",
    "Agent-authored prose is not exempt",
    "`ste_output: false`",
    "the CLI does not parse the field or use it as a phase gate",
    "does not override an older live authority",
    "A rule-modifying consumer sync needs user confirmation.",
    "Do not rewrite existing text",
    "outside the fixed-severity findings list",
    "It cannot block a phase or a strict-gate close.",
    "Do not copy or redistribute the dictionary",
  ]) assert.ok(summary.includes(required), `missing policy boundary: ${required}`);
});

test("the artifact template preserves source quotes under the adopted authority", () => {
  const templates = fs.readFileSync(path.join(refs, "ARTIFACT_TEMPLATES.md"), "utf8");
  assert.ok(templates.includes("Preserve verbatim source quotes, including non-English quotes."));
  assert.ok(templates.includes("An older live authority keeps its own policy."));
  assert.ok(!templates.includes("translate non-English user text into English"));
});

test("the real generic install carries the on-demand STE reference", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "parley-ste100-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const dest = path.join(dir, "parley-deck");
  const result = spawnSync(process.execPath, [path.join(root, "bin", "parley-deck-skill.js"),
    "install", "--target", "generic", "--dest", dest, "--no-addons"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.equal(fs.readFileSync(path.join(dest, "references", "STE100.md"), "utf8"), summary);
  assert.ok(fs.readFileSync(path.join(dest, "SKILL.md"), "utf8").includes("references/STE100.md"));
});

const skills = path.join(root, "skills");
const addons = [
  ["parley-design", ["interface copy"], ["T0 ARTIFACT", "T1 SOURCE", "T2 RENDERED", "T3 PIXEL"]],
  ["parley-design-check", ["verdict tokens"], []],
  ["parley-tracker", ["Given", "When", "Then", "Verify:"], []],
  ["parley-worktrees", ["allocation fields"], []],
  ["parley-bidding", ["tender language", "including English answers"], ["P0", "P1", "P2", "P3", "frozen raw SHA-256 manifest"]],
];

function readSkill(name) {
  const file = fs.readFileSync(path.join(skills, name, "SKILL.md"), "utf8");
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(file);
  assert.ok(match, `missing frontmatter in ${name}`);
  return { frontmatter: match[1], body: match[2].replace(/^ *```[^\n]*\n[\s\S]*?^ *``` *$/gm, "") };
}

function section(body, heading) {
  const start = body.indexOf(`\n${heading}\n`);
  assert.notEqual(start, -1, `missing heading: ${heading}`);
  return body.slice(start + heading.length + 2).split(/^#{1,3} /m, 1)[0];
}

test("each add-on specifies its writing standard and resolves the shared summary", () => {
  const sibling = "../parley-deck/references/STE100.md";
  for (const [name, exemptions] of addons) {
    const writing = section(readSkill(name).body, "## Writing standard (ASD-STE100)");
    for (const token of ["ASD-STE100 Issue 9", "outside a Parley idea", "Appendix B", "ste_output: false",
      sibling, "skills/parley-deck/references/STE100.md", ...exemptions]) {
      assert.ok(writing.includes(token), `${name} writing section lacks ${token}`);
    }
    assert.equal(fs.readFileSync(path.resolve(skills, name, sibling), "utf8"), summary);
  }
});

test("each add-on binds its local Parley verdict to protocol evidence", () => {
  for (const [name, , tierTerms] of addons) {
    const { body } = readSkill(name);
    const verification = name === "parley-worktrees"
      ? section(body, "## 5. Coordination manifest (the lock layer)").split(/\n\s*\n/).find(p => p.includes("§15"))
      : section(body, (name === "parley-design" ? "##" : "###") + " Verification integrity (§15)");
    assert.ok(verification, `missing verification paragraph in ${name}`);
    for (const token of ["COOPERATION.md", "§15", "PRIMARY", "non-owner", ...tierTerms]) {
      assert.ok(verification.includes(token), `${name} verification section lacks ${token}`);
    }
  }
});

test("core gives each packaged companion its own load instruction", () => {
  const instructions = section(readSkill("parley-deck").body, "## Companion Add-Ons (on demand)").split("\n");
  const skillDirs = fs.readdirSync(skills, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && entry.name !== "parley-deck")
    .filter(entry => fs.existsSync(path.join(skills, entry.name, "SKILL.md")));
  for (const { name } of skillDirs) {
    const prefix = "- `" + name + "` ";
    assert.ok(instructions.some(line => line.startsWith(prefix) && line.slice(prefix.length).trim()),
      `missing load instruction for ${name}`);
  }
});

test("bidding uses a neutral trigger and worktrees uses the package version", () => {
  const description = readSkill("parley-bidding").frontmatter.match(/^description: (.+(?:\n[ \t]+[^\n]+)*)/m);
  assert.ok(description, "missing bidding description");
  assert.match(description[1], /Use when an agent needs to discover or qualify/);
  assert.doesNotMatch(description[1], /Codex/i);
  assert.doesNotMatch(readSkill("parley-worktrees").frontmatter, /^version:/m);
});
