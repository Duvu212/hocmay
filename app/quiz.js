const LETTERS = "ABCD";
function quizUrl(ch, id) {
  return route(ch, "trac-nghiem", id);
}
function activeRun(ch, id) {
  const run = state.exams[ch];
  return run && (!id || run.ids.includes(id)) ? run : null;
}
function quizExample(ch, example) {
  if (!example) return "";
  const headers = example.columns
    .map((label) => '<th scope="col">' + rich(label) + "</th>")
    .join("");
  const rows = example.rows.map(
    ([label, ...values]) =>
      '<tr><th scope="row">' +
      rich(label) +
      "</th>" +
      values.map((v) => "<td>" + rich(v) + "</td>").join("") +
      "</tr>",
  );
  return (
    '<div class="quiz-example"><p>Ví dụ mở rộng từ mục <a href="' +
    route(ch, "ly-thuyet", example.topic) +
    '">' +
    esc(example.title) +
    "</a>. " +
    rich(example.intro) +
    "</p><table><thead><tr>" +
    headers +
    "</tr></thead><tbody>" +
    rows.join("") +
    "</tbody></table><p>" +
    rich(example.result) +
    "</p></div>"
  );
}
function optionReasons(ch, q, choice) {
  const letters = LETTERS.slice(0, q.options.length).split("");
  // Show the chosen option first, then the accepted alternatives.
  const priority = (letter) =>
    letter === choice ? 0 : q.accept.includes(letter) ? 1 : 2;
  return letters
    .sort((a, b) => priority(a) - priority(b))
    .map((letter) => {
      const option = q.options[LETTERS.indexOf(letter)];
      const accepted = q.accept.includes(letter);
      const selected = letter === choice ? " · Bạn đã chọn" : "";
      const verdict = accepted ? " · Được chấp nhận" : "";
      return (
        (accepted ? '<li class="accepted">' : "<li>") +
        "<b>" + letter + ". " + rich(option.text) + selected + verdict + "</b> " +
        rich(option.why) +
        (letter === q.key ? quizExample(ch, q.example) : "") +
        "</li>"
      );
    })
    .join("");
}
function quizPanel(ch, questions, requested) {
  const run = activeRun(ch, requested);
  const filtered = run
    ? questions.filter((q) => run.ids.includes(q.id))
    : questions;
  if (!filtered.length)
    return '<p class="panel">Chưa có câu sai để luyện lại.</p>';
  const q = filtered.find((q) => q.id === requested) || filtered[0];
  const i = filtered.indexOf(q);
  const saved = state.answers[q.id];
  const draft = state.drafts[q.id];
  const choice = run
    ? run.picks[q.id]
    : draft !== undefined
      ? draft
      : saved?.choice;
  const reveal = run ? run.submitted : Boolean(saved && draft === undefined);
  const accepted = q.accept.split("").join(" hoặc ");
  const right = q.accept.includes(choice || "!");
  const btn = (id, label, icon) =>
    '<button class="soft" data-quiz="' +
    id +
    '">' +
    svg(icon) +
    label +
    "</button>";
  const history = state.history[ch] || [];
  const historyText = history.length
    ? '<details class="past"><summary>Kết quả các lượt đã nộp (' +
      history.length +
      ")</summary>" +
      history
        .slice()
        .reverse()
        .map(
          (h) =>
            "<p>" +
            esc(h.kind) +
            " · " +
            h.right +
            "/" +
            h.total +
            " đúng · " +
            h.blank +
            " bỏ trống</p>",
        )
        .join("") +
      "</details>"
    : "";
  const pending = state.exams[ch] && !run;
  const resume = pending
    ? '<a class="soft" href="' +
      quizUrl(ch, state.exams[ch].ids[0]) +
      '">' +
      svg("arrow-right") +
      "Trở về lượt luyện</a>"
    : "";
  const toolbar =
    '<div class="toolbar">' +
    (run
      ? "<strong>" +
        esc(run.kind) +
        "</strong>" +
        btn("leave", "Về luyện từng câu", "arrow-left")
      : "<strong>Luyện từng câu</strong>" +
        (pending
          ? resume
          : btn("exam", "Làm cả chương", "list-checks") +
            btn("wrong", "Luyện câu sai", "rotate-ccw"))) +
    "</div>";
  let result = "";
  if (run?.submitted) {
    const n = filtered.filter((item) =>
      item.accept.includes(run.picks[item.id] || "!"),
    ).length;
    const blank = filtered.filter((item) => !run.picks[item.id]).length;
    result =
      '<div class="callout good"><strong>Kết quả ' +
      n +
      "/" +
      filtered.length +
      "</strong><p>" +
      n +
      " đúng · " +
      (filtered.length - n - blank) +
      " sai · " +
      blank +
      " bỏ trống</p></div>";
  }
  return (
    toolbar +
    result +
    '<div class="question panel" data-current="' +
    attr(q.id) +
    '"><div class="question-top"><span class="source-tag">' +
    esc(q.page ? "[" + q.label + "]" : q.label) +
    '</span><label>Câu <select id="questionJump" aria-label="Chuyển câu">' +
    filtered
      .map(
        (v, j) =>
          '<option value="' +
          attr(v.id) +
          '" ' +
          (j === i ? "selected" : "") +
          ">" +
          (j + 1) +
          " / " +
          filtered.length +
          " · " +
          esc(v.label) +
          "</option>",
      )
      .join("") +
    "</select></label></div><fieldset><legend>" +
    rich(q.prompt) +
    "</legend>" +
    q.options
      .map((o, k) => {
        const l = LETTERS[k],
          selected = l === choice;
        const status =
          reveal && q.accept.includes(l)
            ? "is-correct"
            : reveal && selected
              ? "is-wrong"
              : selected
                ? "chosen"
                : "";
        return (
          '<label class="option ' +
          status +
          '"><input type="radio" name="choice" value="' +
          l +
          '" ' +
          (selected ? "checked " : "") +
          (reveal ? "disabled" : "") +
          '><span class="letter">' +
          l +
          "</span><span>" +
          rich(o.text) +
          "</span>" +
          (reveal && q.accept.includes(l)
            ? svg("circle-check", "Đáp án được chấp nhận")
            : reveal && selected
              ? svg("circle-x", "Lựa chọn sai")
              : "") +
          "</label>"
        );
      })
      .join("") +
    '</fieldset><div class="actions">' +
    (!run && !reveal
      ? '<button class="primary" data-quiz="check">Kiểm tra đáp án ' +
        svg("check") +
        "</button>"
      : !run
        ? btn("retry", "Làm lại câu này", "rotate-ccw")
        : "") +
    (run && !run.submitted
      ? '<button class="primary" data-quiz="submit">Nộp bài (' +
        Object.keys(run.picks).length +
        "/" +
        filtered.length +
        ")</button>"
      : "") +
    "</div>" +
    (reveal
      ? '<div tabindex="-1" role="status" class="callout ' +
        (right ? "good" : "warn") +
        '"><strong>' +
        svg(right ? "circle-check" : "circle-help") +
        "<span>" +
        (choice
          ? "Bạn chọn " + esc(choice) + (right ? " · Chính xác" : " · Chưa đúng")
          : "Câu bỏ trống") +
        ' · <span class="answer-key">Đáp án ' +
        esc(accepted) +
        "</span></span>" +
        "</strong>" +
        (q.guide ? "<p>" + rich(q.guide) + "</p>" : "") +
        (q.note ? "<p>" + rich(q.note) + "</p>" : "") +
        (q.page
          ? sourceLink(
              0,
              Number(q.id.split(".")[0]) <= 4
                ? 39
                : q.id.startsWith("8.")
                  ? 41
                  : 40,
              "Khóa sách · " + q.key,
            )
          : "") +
        '</div><h2 class="answer-heading">Giải thích từng phương án</h2>' +
        '<ul class="reasons">' + optionReasons(ch, q, choice) +
        '</ul><a class="soft" href="' +
        route(ch, "ly-thuyet", q.topic) +
        '">' +
        svg("book-open") +
        "Ôn lại mục lý thuyết</a>"
      : "") +
    '<div class="qfoot">' +
    (q.page
      ? sourceLink(0, q.page, "Đề gốc · tr. " + q.page)
      : q.slide
        ? sourceLink(...q.slide, "Slide tham chiếu · tr. " + q.slide[1])
        : "<span>Tự biên soạn</span>") +
    "<div>" +
    (i
      ? '<a class="soft" href="' +
        quizUrl(ch, filtered[i - 1].id) +
        '">' +
        svg("arrow-left") +
        "Trước</a>"
      : "") +
    (i < filtered.length - 1
      ? '<a class="soft" href="' +
        quizUrl(ch, filtered[i + 1].id) +
        '">Sau ' +
        svg("arrow-right") +
        "</a>"
      : "") +
    "</div></div></div>" +
    historyText
  );
}
function wireQuiz(ch, questions) {
  const box = document.querySelector(".question");
  if (!box) return;
  const q = questions.find((v) => v.id === box.dataset.current);
  document.getElementById("questionJump").onchange = (e) =>
    (location.hash = quizUrl(ch, e.target.value));
  box.querySelectorAll('input[name="choice"]').forEach(
    (input) =>
      (input.onchange = () => {
        const run = activeRun(ch, q.id);
        if (run) run.picks[q.id] = input.value;
        else state.drafts[q.id] = input.value;
        save();
        box
          .querySelectorAll(".option")
          .forEach((l) => l.classList.toggle("chosen", l.contains(input)));
        if (run)
          box.querySelector('[data-quiz="submit"]').textContent =
            "Nộp bài (" +
            Object.keys(run.picks).length +
            "/" +
            run.ids.length +
            ")";
      }),
  );
  document.querySelectorAll("[data-quiz]").forEach(
    (button) =>
      (button.onclick = () => {
        const action = button.dataset.quiz,
          run = activeRun(ch, q.id);
        if (action === "check") {
          if (!state.drafts[q.id]) {
            toast("Hãy chọn một phương án.");
            box.querySelector("input").focus();
            return;
          }
          rememberResult(q, ch, state.drafts[q.id]);
          delete state.drafts[q.id];
        } else if (action === "retry") {
          state.drafts[q.id] = "";
        } else if (action === "exam" || action === "wrong") {
          const ids = questions
            .filter(
              (v) =>
                action === "exam" ||
                (state.answers[v.id]?.choice &&
                  state.answers[v.id].correct === false),
            )
            .map((v) => v.id);
          if (!ids.length) {
            toast("Bạn chưa có câu sai trong chương này.");
            return;
          }
          state.exams[ch] = {
            kind: action === "exam" ? "Làm cả chương" : "Luyện lại câu sai",
            ids,
            picks: {},
            submitted: false,
          };
          save();
          if (location.hash !== quizUrl(ch, ids[0])) {
            location.hash = quizUrl(ch, ids[0]);
            return;
          }
        } else if (action === "submit" && run && !run.submitted) {
          const bank = questions.filter((v) => run.ids.includes(v.id));
          bank.forEach((v) => {
            if (run.picks[v.id]) {
              rememberResult(v, ch, run.picks[v.id]);
              delete state.drafts[v.id];
            }
          });
          run.submitted = true;
          (state.history[ch] ||= []).push({
            kind: run.kind,
            total: bank.length,
            right: bank.filter((v) => v.accept.includes(run.picks[v.id] || "!"))
              .length,
            blank: bank.filter((v) => !run.picks[v.id]).length,
          });
        } else if (action === "leave") {
          if (
            run &&
            !run.submitted &&
            Object.keys(run.picks).length &&
            !confirm("Kết thúc lượt đang làm và bỏ các lựa chọn chưa nộp?")
          )
            return;
          delete state.exams[ch];
        }
        save();
        render(false).then(() => {
          const focusTarget =
            action === "check"
              ? ".question .callout"
              : action === "retry"
                ? "input[name=choice]"
                : ".question select";
          document.querySelector(focusTarget)?.focus({ preventScroll: true });
          if (action === "check")
            document.querySelector(".question .actions")?.scrollIntoView();
          else if (action === "retry")
            document.querySelector(".question")?.scrollIntoView();
        });
      }),
  );
}
