const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const parts = ["theory", "quiz", "practice", "slides"];
function loadCourse() {
  const context = vm.createContext({});
  vm.runInContext(read("content/catalog.js"), context);
  for (let ch = 1; ch <= 8; ch++) {
    for (const part of parts) {
      const file =
        "content/ch" + String(ch).padStart(2, "0") + "/" + part + ".js";
      const source = read(file);
      const expected = "COURSE[" + ch + "]." + part + " = ";
      if (!source.startsWith(expected)) throw Error(file);
      JSON.parse(source.trim().slice(expected.length, -1));
      new vm.Script(source, { filename: file }).runInContext(context);
    }
  }
  return JSON.parse(
    vm.runInContext(
      "JSON.stringify({chapters:CHAPTERS,bank:COURSE,sources:SOURCES})",
      context,
    ),
  );
}
function searchSource({ chapters, bank }) {
  const index = [];
  for (const c of chapters) {
    const b = bank[c.id];
    for (const s of b.theory)
      index.push([
        c.id,
        "ly-thuyet",
        s.id,
        s.title,
        [
          ...s.body,
          s.example,
          s.formula,
          s.recall,
          s.condition,
          s.trap,
          ...(s.extension ? [s.extension.title, ...s.extension.body] : []),
          ...s.slides.flatMap(([f, a, z]) => b.slides[f].slice(a - 1, z)),
        ].join(" "),
      ]);
    for (const q of b.quiz)
      index.push([
        c.id,
        "trac-nghiem",
        q.id,
        q.label + " · " + q.prompt,
        q.id + " " + b.theory.find((s) => s.id === q.topic).title,
      ]);
    for (const p of b.practice)
      index.push([
        c.id,
        "thuc-hanh",
        p.id,
        p.label + " · " + p.title,
        p.prompt,
      ]);
  }
  return "const SEARCH_INDEX = " + JSON.stringify(index) + ";\n";
}
module.exports = { root, read, loadCourse, searchSource };
