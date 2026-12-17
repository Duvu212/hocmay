const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const katex = require("../vendor/katex/katex.min.js");
const { root, read, loadCourse, searchSource } = require("./course.cjs");
const course = loadCourse();
const unfinishedText = /\bto[-\s]?do\b|tương\s+tự/iu;
const workbook = fs.readFileSync(
  path.join(root, "materials", course.sources[0]),
);
assert.equal(
  require("node:crypto").createHash("sha256").update(workbook).digest("hex"),
  "25fd646efd139de643e2e28a430539ede901fbde62b76b945b7dd7d7c47abae2",
  "Workbook changed. Recheck the printed key against pages 39–41.",
);
const printed = new Map();
const pages = new Set();
const quizIds = new Set();
const exerciseIds = new Set();
const art = [];
const sourceRows = read("docs/ban-do-nguon.md")
  .split(/\r?\n/)
  .filter((s) => /^\| [1-8] \| [A-D] /.test(s));
assert.equal(sourceRows.length, 8);
for (const row of sourceRows) {
  const [, ch, first, second, third] = row.split("|").map((s) => s.trim());
  (first + second + third)
    .match(/[ABCD]/g)
    .forEach((letter, i) => printed.set(ch + "." + (i + 1), letter));
}
assert.equal(printed.size, 170);
function owner(id) {
  if (["1.8", "1.11"].includes(id)) return 2;
  if (["1.7", "1.18"].includes(id)) return 3;
  if (["3.17", "3.18", "3.25"].includes(id)) return 8;
  const book = Number(id[0]);
  return book <= 3 ? book : book - 1;
}
function texts(v, cb) {
  if (typeof v === "string") cb(v);
  else if (v && typeof v === "object")
    Object.values(v).forEach((x) => texts(x, cb));
}
function formula(tex) {
  assert.ok(!/[\u0000-\u001f\u007f]/.test(tex), tex);
  assert.ok(
    katex
      .renderToString(tex, {
        throwOnError: true,
        strict: "ignore",
        trust: false,
      })
      .includes("katex-mathml"),
  );
  art.push(tex);
}
let originals = 0,
  originalExercises = 0,
  sectionCount = 0;
const supplement = {};
for (const c of course.chapters) {
  const b = course.bank[c.id],
    topics = new Set(b.theory.map((s) => s.id));
  assert.equal(topics.size, b.theory.length);
  sectionCount += topics.size;
  assert.equal(b.quiz.length, c.quiz);
  for (const s of b.theory) {
    assert.ok(
      s.title &&
        s.body.length &&
        s.formula &&
        s.example &&
        s.trap &&
        s.condition &&
        s.recall,
      s.id,
    );
    if (s.table)
      assert.ok(
        s.table.slice(2).every((row) => row.length === s.table[1].length),
        s.id,
      );
    formula(s.formula);
    for (const [f, a, z] of s.slides) {
      assert.ok(f > 0 && f < 14 && a > 0 && a <= z);
      for (let p = a; p <= z; p++) {
        const file = path.join(
          root,
          "assets/slides",
          String(f).padStart(2, "0"),
          p + ".webp",
        );
        assert.equal(
          fs.readFileSync(file).toString("ascii", 8, 12),
          "WEBP",
          file,
        );
        pages.add(f + "/" + p);
      }
    }
  }
  for (const q of b.quiz) {
    assert.ok(!quizIds.has(q.id) && topics.has(q.topic), q.id);
    quizIds.add(q.id);
    assert.equal(q.options.length, q.id === "6.10" ? 2 : 4, q.id);
    assert.ok(
      q.options.every((o) => o.text.trim() && o.why.trim()),
      q.id,
    );
    assert.ok(q.prompt && q.accept.includes(q.key));
    if (printed.has(q.id)) {
      assert.equal(q.key, printed.get(q.id), q.id);
      assert.equal(q.accept, q.id === "5.2" ? "BC" : q.key, q.id);
      assert.equal(owner(q.id), c.id, q.id);
      assert.ok(q.page >= 3 && q.page <= 38, q.id);
      originals++;
    } else {
      assert.equal(q.page, 0);
      assert.ok(q.slide && pages.has(q.slide.join("/")), q.id);
      assert.ok(
        (c.id === 6 && /^pca\d+$/.test(q.id)) ||
          (c.id === 8 && /^dg\d+$/.test(q.id)),
        q.id,
      );
      supplement[c.id] = (supplement[c.id] || 0) + 1;
    }
  }
  for (const p of b.practice) {
    assert.ok(
      !exerciseIds.has(p.id) &&
        p.hint &&
        (!p.code || p.output) &&
        p.steps.length >= 3 &&
        p.prompt &&
        p.title,
      p.id,
    );
    exerciseIds.add(p.id);
    if (p.page) {
      originalExercises++;
      assert.ok(p.page >= 3 && p.page <= 38);
      assert.equal(
        c.id,
        p.id.startsWith("s") ? Number(p.id[1]) - 1 : owner(p.id),
        p.id,
      );
    }
  }
  texts(b, (s) => {
    assert.doesNotMatch(s, unfinishedText);
    assert.ok(
      !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\ufffd]/.test(s),
      s,
    );
    if (s.includes("$")) {
      assert.equal(s.split("$").length % 2, 1, "Unclosed math: " + s);
      for (const match of s.matchAll(/\$([^$]+)\$/g)) formula(match[1]);
    }
  });
}
for (const [ch, a, z] of [
  [2, 21, 25],
  [3, 21, 30],
  [4, 21, 28],
  [5, 21, 25],
]) {
  for (let i = a; i <= z; i++) assert.ok(exerciseIds.has(ch + "." + i));
}
for (const [ch, n] of [
  [6, 5],
  [7, 8],
  [8, 5],
])
  for (let i = 1; i <= n; i++) assert.ok(exerciseIds.has("s" + ch + "-b" + i));
for (const id of [
  "nen-1",
  "nen-2",
  "buys-computer",
  "pca-t1",
  "pca-t2",
  "pca-t3",
  "eval-tl1",
  "eval-tl2",
  "eval-tl3",
  "eval-tl4",
])
  assert.ok(exerciseIds.has(id));
assert.deepEqual(
  [
    originals,
    quizIds.size,
    supplement[6],
    supplement[8],
    originalExercises,
    exerciseIds.size,
  ],
  [170, 200, 12, 18, 46, 56],
);
assert.equal(pages.size, 305);
const notes = Object.values(course.bank).flatMap((b) =>
  Object.entries(b.slides),
);
assert.equal(notes.length, 13);
assert.equal(
  notes.reduce((n, [f, text]) => {
    text.forEach((line, i) =>
      assert.ok(line.trim() && pages.has(f + "/" + (i + 1)), f + "/" + (i + 1)),
    );
    return n + text.length;
  }, 0),
  305,
);
course.sources.forEach((file) =>
  assert.ok(fs.existsSync(path.join(root, "materials", file)), file),
);
assert.equal(
  read("content/search-index.js").trim(),
  searchSource(course).trim(),
  "Regenerate search index",
);
const catalog = vm.createContext({});
vm.runInContext(read("content/catalog.js"), catalog);
for (const ch of course.chapters) {
  assert.equal(
    course.bank[ch.id].theory.length,
    vm.runInContext("SECTION_COUNTS[" + (ch.id - 1) + "]", catalog),
  );
  assert.equal(
    course.bank[ch.id].practice.length,
    vm.runInContext("PRACTICE_COUNTS[" + (ch.id - 1) + "]", catalog),
  );
}
for (const file of fs.readdirSync(path.join(root, "app")))
  new vm.Script(read("app/" + file), { filename: file });
for (const ref of read("index.html").matchAll(/(?:src|href)="([^"#]+)"/g))
  assert.ok(fs.existsSync(path.join(root, ref[1])), ref[1]);
for (const file of [
  "index.html",
  ...fs.readdirSync(path.join(root, "app")).map((f) => "app/" + f),
])
  assert.doesNotMatch(read(file), unfinishedText);
console.log(
  "PASS 170 printed keys, accepted alternatives, 200 unique questions and theory targets",
);
console.log(
  "PASS 46 original + 10 supplemental worked exercises, 305 slide pages, 14 source PDFs",
);
console.log(
  "PASS " +
    sectionCount +
    " theory sections, " +
    art.length +
    " LaTeX expressions, script syntax, JSON data and search index",
);
