const fs = require("node:fs");
const path = require("node:path");
const { root, loadCourse, searchSource } = require("./course.cjs");
fs.writeFileSync(
  path.join(root, "content/search-index.js"),
  searchSource(loadCourse()),
);
