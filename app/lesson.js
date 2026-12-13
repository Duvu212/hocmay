function sourceLink(file, page, label) {
  return (
    '<a class="source-link" target="_blank" rel="noopener" href="materials/' +
    encodeURIComponent(SOURCES[file]) +
    "#page=" +
    page +
    '">' +
    svg("external-link") +
    esc(label) +
    "</a>"
  );
}
function slideReader(ranges) {
  if (!ranges.length) return "";
  const pages = ranges.flatMap(([file, a, b]) =>
    Array.from({ length: b - a + 1 }, (_, i) => ({ file, p: a + i })),
  );
  return (
    '<details class="slide-reader" data-pages="' +
    attr(JSON.stringify(pages)) +
    '"><summary>' +
    svg("panels-top-left") +
    "Đọc slide gốc (" +
    pages.length +
    ' trang)</summary><div class="viewer"></div></details>'
  );
}
function bindSlides(ch) {
  document.querySelectorAll(".slide-reader").forEach((d) => {
    let n = 0;
    const pages = JSON.parse(d.dataset.pages),
      viewer = d.querySelector(".viewer");
    function show() {
      const { file, p } = pages[n];
      const notes = COURSE[ch].slides[file];
      const jump =
        '<label class="slide-jump">Trang trong mục <select aria-label="Chọn trang slide">' +
        pages
          .map(
            (v, j) =>
              '<option value="' +
              j +
              '" ' +
              (j === n ? "selected" : "") +
              ">" +
              esc(SOURCES[v.file].replace(".pdf", "")) +
              " · " +
              v.p +
              "</option>",
          )
          .join("") +
        "</select></label>";
      viewer.innerHTML =
        jump +
        '<img alt="' +
        attr(SOURCES[file].replace(".pdf", "") + " · trang " + p) +
        '" src="assets/slides/' +
        String(file).padStart(2, "0") +
        "/" +
        p +
        '.webp"><p class="slide-note">' +
        rich(notes[p - 1]) +
        '</p><div class="qfoot">' +
        sourceLink(file, p, "PDF · tr. " + p) +
        '<div><button class="soft" data-prev aria-label="Slide trước" ' +
        (n === 0 ? "disabled" : "") +
        ">" +
        svg("arrow-left") +
        "</button><span>" +
        (n + 1) +
        " / " +
        pages.length +
        '</span><button class="soft" data-next aria-label="Slide sau" ' +
        (n === pages.length - 1 ? "disabled" : "") +
        ">" +
        svg("arrow-right") +
        "</button></div></div>";
      viewer.querySelector("select").onchange = (e) => {
        n = Number(e.target.value);
        show();
        viewer.querySelector("select").focus();
      };
      viewer.querySelector("[data-prev]").onclick = () => {
        n--;
        show();
        viewer.querySelector("[data-prev]:not(:disabled),[data-next]").focus();
      };
      viewer.querySelector("[data-next]").onclick = () => {
        n++;
        show();
        (
          viewer.querySelector("[data-next]:not(:disabled)") ||
          viewer.querySelector("[data-prev]")
        ).focus();
      };
    }
    d.ontoggle = () => {
      if (d.open && !viewer.children.length) show();
    };
  });
}
function lessonPanel(ch, sections, questions, id) {
  const s = sections.find((v) => v.id === id) || sections[0],
    i = sections.indexOf(s);
  const linked = questions.filter((q) => q.topic === s.id);
  const table = s.table
    ? '<div class="tablewrap" tabindex="0" role="region" aria-label="Bảng so sánh"><table><caption>' +
      esc(s.table[0]) +
      "</caption><thead><tr>" +
      s.table[1].map((v) => '<th scope="col">' + rich(v) + "</th>").join("") +
      "</tr></thead><tbody>" +
      s.table
        .slice(2)
        .map(
          (r) =>
            "<tr>" +
            r
              .map((v, k) =>
                k
                  ? "<td>" + rich(v) + "</td>"
                  : '<th scope="row">' + rich(v) + "</th>",
              )
              .join("") +
            "</tr>",
        )
        .join("") +
      "</tbody></table></div>"
    : "";
  const key = ch + "/" + s.id;
  const article =
    '<article class="lesson panel" id="' +
    attr(s.id) +
    '"><div class="kicker">Mục ' +
    ch +
    "." +
    (i + 1) +
    "</div><h2>" +
    esc(s.title) +
    "</h2>" +
    (s.ext ? '<span class="source-tag">[Mở rộng theo Đề bài tập]</span>' : "") +
    '<div class="explain-launch"><button type="button" class="explain-btn" id="openExplain"><span class="explain-btn-icon">' +
    svg("layers") +
    '</span><span class="explain-btn-copy"><b>Giải thích chi tiết &amp; Mô phỏng trực quan</b><small>Bấm để mở 5 slide hình vẽ trực quan, giải mã từng ký hiệu toán và phòng thí nghiệm tương tác</small></span><span class="explain-btn-cta">Mở slide ' +
    svg("play") +
    "</span></button></div>" +
    s.body.map((v) => "<p>" + rich(v) + "</p>").join("") +
    (s.extension
      ? '<section class="extra"><span class="source-tag">[Mở rộng theo Đề bài tập]</span><h3>' +
        esc(s.extension.title) +
        "</h3>" +
        s.extension.body.map((line) => "<p>" + rich(line) + "</p>").join("") +
        "</section>"
      : "") +
    '<div class="formula"><span>' +
    svg("sigma") +
    'Công thức & nguyên lý</span><div class="math-block" tabindex="0" role="region" aria-label="Công thức toán">' +
    math(s.formula, true) +
    "</div></div>" +
    table +
    "<h3>Ví dụ và diễn giải</h3><p>" +
    rich(s.example) +
    "</p>" +
    (s.id === "pca-chieu" ? pcaWidget() : "") +
    slideReader(s.slides) +
    '<aside class="callout warn"><strong>' +
    svg("triangle-alert") +
    'Điểm rơi Trắc nghiệm & Bẫy thường gặp</strong><dl class="trap-list"><dt>Nhớ nhanh</dt><dd>' +
    rich(s.recall) +
    "</dd><dt>Điều kiện áp dụng</dt><dd>" +
    rich(s.condition) +
    "</dd><dt>Bẫy thường gặp</dt><dd>" +
    rich(s.trap) +
    '</dd></dl></aside><div class="related"><strong>Luyện ngay mục này</strong><div>' +
    linked
      .map(
        (q) => '<a href="' + quizUrl(ch, q.id) + '">' + esc(q.label) + "</a>",
      )
      .join("") +
    '</div></div><div class="qfoot"><button class="soft" id="markLesson">' +
    svg(state.learned[key] ? "circle-check" : "bookmark") +
    (state.learned[key] ? "Đã học mục này" : "Đánh dấu đã học") +
    "</button>" +
    (i + 1 < sections.length
      ? '<a class="soft" href="' +
        route(ch, "ly-thuyet", sections[i + 1].id) +
        '">Mục kế ' +
        svg("arrow-right") +
        "</a>"
      : "") +
    "</div></article>";
  return (
    '<div class="reader-layout">' +
    article +
    '<details class="toc panel" ' +
    (matchMedia("(min-width:1280px)").matches ? "open" : "") +
    "><summary>Trong chương này</summary>" +
    sections
      .map(
        (v, j) =>
          "<a " +
          (v === s ? 'aria-current="location"' : "") +
          ' href="' +
          route(ch, "ly-thuyet", v.id) +
          '">' +
          (j + 1) +
          ". " +
          esc(v.title) +
          "</a>",
      )
      .join("") +
    "</details></div>"
  );
}
function pcaWidget() {
  return '<div class="interactive"><label for="angle">Hướng chiếu của đám điểm (−2,−2), (−1,−1), (1,1), (2,2)</label><input id="angle" type="range" min="-90" max="90" value="0"><svg viewBox="0 0 300 145" role="img" aria-label="Các điểm dữ liệu và hình chiếu lên trục đang chọn"></svg><output id="projection"></output></div>';
}
function bindPCA() {
  const el = document.getElementById("angle");
  if (!el) return;
  function update() {
    const a = (Number(el.value) * Math.PI) / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    const point = (x, y) => [150 + 25 * x, 72 - 25 * y];
    const line = (p, q, dash) =>
      '<line x1="' +
      p[0] +
      '" y1="' +
      p[1] +
      '" x2="' +
      q[0] +
      '" y2="' +
      q[1] +
      '" stroke="currentColor" ' +
      (dash ? 'stroke-dasharray="3 3"' : "") +
      "/>";
    let drawing = line(point(-3 * c, -3 * s), point(3 * c, 3 * s));
    for (const x of [-2, -1, 1, 2]) {
      const t = x * (c + s),
        p = point(x, x),
        q = point(t * c, t * s);
      drawing +=
        line(p, q, true) +
        '<circle cx="' +
        p[0] +
        '" cy="' +
        p[1] +
        '" r="4" fill="currentColor"/><circle cx="' +
        q[0] +
        '" cy="' +
        q[1] +
        '" r="4" fill="none" stroke="currentColor"/>';
    }
    el.nextElementSibling.innerHTML = drawing;
    document.getElementById("projection").textContent =
      el.value +
      "° · Phương sai hình chiếu = " +
      (2.5 * (c + s) ** 2).toFixed(3);
  }
  el.oninput = update;
  update();
}
function practicePanel(ch, items, id) {
  return (
    '<div class="practice-list">' +
    items
      .map(
        (p) =>
          '<details class="practice panel" id="practice-' +
          attr(p.id) +
          '" ' +
          (p.id === id ? "open" : "") +
          '><summary><span class="source-tag">' +
          esc(p.label.startsWith("BT ") ? "[" + p.label + "]" : p.label) +
          '</span><span class="practice-heading"><b>' +
          esc(p.title) +
          '</b><span class="practice-prompt">' +
          rich(p.prompt) +
          "</span></span>" +
          svg("chevron-down") +
          '</summary><div class="practice-body"><details class="hint"><summary>Gợi ý bắt đầu</summary><p>' +
          rich(p.hint) +
          '</p></details><details class="solution"><summary>Hiện lời giải</summary><ol>' +
          p.steps.map((step) => "<li>" + rich(step) + "</li>").join("") +
          "</ol>" +
          (p.code
            ? '<div class="code-head"><b>Python</b><button class="soft copy">' +
              svg("copy") +
              'Sao chép</button></div><pre tabindex="0" aria-label="Mã Python"><code>' +
              esc(p.code) +
              "</code></pre>" +
              (p.output
                ? '<p><b>Kết quả chạy mẫu</b></p><pre tabindex="0" class="stdout">' +
                  esc(p.output) +
                  "</pre>"
                : "")
            : "") +
          '</details><div class="qfoot">' +
          (p.page
            ? sourceLink(0, p.page, "Đề gốc · tr. " + p.page)
            : p.slide
              ? sourceLink(...p.slide, "Xem slide gốc")
              : "<span>Tự biên soạn</span>") +
          '<button class="soft review" data-id="' +
          attr(p.id) +
          '">' +
          svg("check") +
          (state.reviewed[ch + "/" + p.id] ? "Đã ôn" : "Đánh dấu đã ôn") +
          "</button></div></div></details>",
      )
      .join("") +
    "</div>"
  );
}
function wireLessons(ch, section) {
  bindSlides(ch);
  bindPCA();
  const explainBtn = document.getElementById("openExplain");
  if (explainBtn && typeof openExplainer === "function")
    explainBtn.onclick = () => openExplainer(ch, section);
  const mark = document.getElementById("markLesson");
  if (mark)
    mark.onclick = () => {
      const key = ch + "/" + section;
      state.learned[key] = !state.learned[key];
      save();
      document.getElementById("chapterProgress").textContent =
        chapterProgress(ch);
      mark.innerHTML =
        svg(state.learned[key] ? "circle-check" : "bookmark") +
        (state.learned[key] ? "Đã học mục này" : "Đánh dấu đã học");
    };
  document.querySelectorAll(".review").forEach(
    (b) =>
      (b.onclick = () => {
        const key = ch + "/" + b.dataset.id;
        state.reviewed[key] = !state.reviewed[key];
        document.getElementById("chapterProgress").textContent =
          chapterProgress(ch);
        b.innerHTML =
          svg("check") + (state.reviewed[key] ? "Đã ôn" : "Đánh dấu đã ôn");
        save();
      }),
  );
  document.querySelectorAll(".copy").forEach(
    (b) =>
      (b.onclick = async () => {
        const code = b.parentElement.nextElementSibling.querySelector("code");
        try {
          await navigator.clipboard.writeText(code.textContent);
          toast("Đã sao chép mã Python.");
        } catch {
          const r = document.createRange();
          r.selectNodeContents(code);
          getSelection().removeAllRanges();
          getSelection().addRange(r);
          toast("Đã chọn mã. Nhấn Ctrl+C hoặc ⌘C để sao chép.");
        }
      }),
  );
}
