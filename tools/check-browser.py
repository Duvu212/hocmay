"""Exercise the local course in a real Chromium browser with the network disabled."""
import argparse
import json
import os
import shutil
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
url = (root / "index.html").as_uri()
parser = argparse.ArgumentParser()
parser.add_argument("--browser", default=os.environ.get("BROWSER_PATH"))
parser.add_argument("--screenshots", type=Path)
args = parser.parse_args()
bank = {}
for i in range(1, 9):
    bank[i] = {}
    for part in ("theory", "quiz", "practice"):
        module = root / "content" / f"ch{i:02}" / f"{part}.js"
        bank[i][part] = json.loads(module.read_text("utf-8").split(" = ", 1)[1].strip()[:-1])

with sync_playwright() as playwright:
    edge = Path(os.environ.get("PROGRAMFILES(X86)", "")) / "Microsoft/Edge/Application/msedge.exe"
    browser = playwright.chromium.launch(executable_path=args.browser or (str(edge) if edge.is_file() else None))
    context = browser.new_context(offline=True, viewport={"width": 1440, "height": 900},
                                  color_scheme="light", reduced_motion="reduce")
    context.set_default_timeout(4500)
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.on("requestfailed", lambda req: errors.append(req.url+" "+str(req.failure)))
    page.on("request", lambda req: errors.append("External "+req.url) if req.url.startswith(("https:", "http:")) else None)

    def open_route(ch, part, item=""):
        page.goto(url+f"#/chuong/{ch}/{part}"+("/"+item if item else ""))
        expect(page.locator(".tabs [aria-current]")).to_have_attribute("href",f"#/chuong/{ch}/{part}")
        target = {"ly-thuyet":".lesson", "trac-nghiem":".question", "thuc-hanh":".practice-list"}[part]
        page.locator(target).first.wait_for()
        if item and part == "ly-thuyet":
            expect(page.locator(".lesson")).to_have_id(item)
        if item and part == "trac-nghiem":
            expect(page.locator(".question")).to_have_attribute("data-current",item)

    def state():
        return json.loads(page.evaluate("localStorage.getItem('hocmay.course.v1')"))

    def grade(letter):
        page.locator("label.option").filter(has=page.locator('input[value="'+letter+'"]')).click()
        page.locator('[data-quiz="check"]').click()
        expect(page.locator(".reasons")).to_be_visible()

    def reflow():
        sizes = page.evaluate("([document.documentElement.clientWidth,document.documentElement.scrollWidth])")
        assert sizes[1] <= sizes[0]+1, (page.url,sizes)
        small=page.evaluate("""()=>[...document.querySelectorAll(
          'a,button,select,summary,.option,input[type=search],input[type=range]'
        )].filter(e=>e.checkVisibility()).map(e=>[e,e.getBoundingClientRect()])
        .filter(([e,r])=>r.width>0 && r.height>0 && (r.width<43.9 || r.height<43.9))
        .map(([e,r])=>[e.className||e.tagName,r.width,r.height])""")
        assert not small,(page.url,small)

    def screenshot(name):
        if args.screenshots:
            args.screenshots.mkdir(parents=True,exist_ok=True)
            page.screenshot(path=str(args.screenshots/(name+".png")))

    page.goto(url)
    expect(page.locator("h1")).to_have_count(1)
    expect(page.locator(".course-card")).to_have_count(8)
    page.evaluate("document.fonts.ready")
    screenshot("overview-light")
    assert page.evaluate("document.fonts.check('16px Spectral') && document.fonts.check('16px \"Source Sans 3\"')")
    page.locator("#themeBtn").click()
    expect(page.locator("html")).to_have_attribute("data-theme","dark")
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-theme","dark")
    screenshot("overview-dark")
    page.locator("#themeBtn").click()
    for ch, chapter in bank.items():
        for s in chapter["theory"]:
            open_route(ch,"ly-thuyet",s["id"])
            expect(page.locator(".lesson .katex").first).to_be_visible()
            expect(page.locator(".lesson .warn")).to_be_visible()
            links=page.locator(".related a").evaluate_all("(links)=>links.map(a=>a.hash.split('/').pop())")
            assert links==[q["id"] for q in chapter["quiz"] if q["topic"]==s["id"]]
        open_route(ch,"thuc-hanh")
        expect(page.locator(".practice")).to_have_count(len(chapter["practice"]))
        open_route(ch,"trac-nghiem")
        expect(page.locator("#questionJump option")).to_have_count(len(chapter["quiz"]))
    rendered=page.evaluate("""async()=>{
      const parser=new DOMParser();
      let cards=0,figures=0;
      for(const chapter of CHAPTERS) {
        const bank=COURSE[chapter.id];
        for(const q of bank.quiz) {
          state.answers[q.id]={chapter:chapter.id,choice:q.key,correct:true};
          const doc=parser.parseFromString(quizPanel(chapter.id,bank.quiz,q.id),'text/html');
          const link=doc.querySelector('.reasons + a');
          if(!doc.querySelector('.question .good') || !link || link.hash!==route(chapter.id,'ly-thuyet',q.topic)
            || doc.querySelectorAll('.reasons li').length!==q.options.length) throw Error(q.id);
          delete state.answers[q.id];cards++;
        }
        for(const [file,notes] of Object.entries(bank.slides)){
          for(let start=0;start<notes.length;start+=8){
            await Promise.all(notes.slice(start,start+8).map(async(note,offset)=>{
              const img=new Image();img.src='assets/slides/'+file.padStart(2,'0')+'/'+(start+offset+1)+'.webp';
              await img.decode();if(!img.naturalWidth)throw Error(img.src);figures++;
            }));
          }
        }
      }
      return [cards,figures];
    }""")
    assert rendered==[200,305],rendered
    print("PASS all chapter routes, 200 feedback cards and theory links, 305 decoded slide images",flush=True)

    open_route(4,"trac-nghiem","5.2")
    page.locator('input[value="A"]').focus()
    page.keyboard.press("ArrowRight")
    page.keyboard.press("ArrowRight")
    page.keyboard.press("Tab")
    expect(page.locator('[data-quiz="check"]')).to_be_focused()
    page.keyboard.press("Enter")
    expect(page.locator(".question .good")).to_be_focused()
    assert "Đáp án B hoặc C" in page.locator(".question").aria_snapshot()
    expect(page.locator(".question .good")).to_contain_text("B hoặc C")
    expect(page.locator(".reasons li")).to_have_count(4)
    page.get_by_role("link",name="Ôn lại mục lý thuyết").click()
    expect(page.locator(".lesson")).to_have_id("gain")
    page.locator("#markLesson").click()
    expect(page.locator("#chapterProgress")).to_contain_text("Đã học 1/")
    reader=page.locator(".slide-reader")
    reader.locator("summary").click()
    expect(reader.locator("img")).to_be_visible()
    reader.locator("[data-next]").click()
    page.wait_for_function("document.querySelector('.viewer img').naturalWidth>0")
    page.locator(".related a").filter(has_text="BT 5.2").first.click()
    page.locator('[data-quiz="retry"]').click()
    grade("B")
    assert state()["answers"]["5.2"]["correct"]
    page.locator('[data-quiz="retry"]').click()
    grade("A")
    page.locator('[data-quiz="wrong"]').click()
    expect(page.locator("#questionJump option")).to_have_count(1)
    page.locator('label.option').nth(1).click()
    page.locator('[data-quiz="submit"]').click()
    expect(page.locator(".question .good")).to_be_visible()
    page.locator('[data-quiz="leave"]').click()
    page.locator('[data-quiz="exam"]').click()
    page.locator('label.option').nth(2).click()
    page.reload()
    expect(page.locator('input[value="C"]')).to_be_checked()
    page.locator('[data-quiz="submit"]').click()
    expect(page.locator(".toolbar + .good")).to_contain_text("1 đúng · 0 sai · 19 bỏ trống")
    assert state()["history"]["4"][-1]["right"]==1 and state()["answers"]["5.2"]["correct"]
    assert "5.3" not in state()["answers"]
    attempts=len(state()["history"]["4"])
    page.reload()
    expect(page.locator(".toolbar + .good")).to_contain_text("19 bỏ trống")
    assert len(state()["history"]["4"])==attempts and not page.locator('[data-quiz="submit"]').count()
    page.locator('[data-quiz="leave"]').click()
    page.locator('[data-quiz="wrong"]').click()
    expect(page.locator("#notice")).to_contain_text("chưa có câu sai")
    print("PASS answer key exception, retry, wrong filter, exam drafts, blank scoring and history",flush=True)

    page.locator(".search-trigger").focus()
    page.keyboard.press("Control+k")
    query=page.locator("#query")
    query.fill("BT 1.18")
    hit=page.locator(".hit").first
    expect(hit).to_have_attribute("href","#/chuong/3/trac-nghiem/1.18")
    hit.click()
    expect(page.locator(".question")).to_have_attribute("data-current","1.18")
    page.locator(".search-trigger").click()
    query.evaluate("""el=>{el.value='độ bất định';el.dispatchEvent(new CompositionEvent(
      'compositionend',{bubbles:true,data:el.value}));}""")
    expect(page.locator(".hit").first).to_contain_text("Độ bất định")
    query.fill("do bat dinh")
    expect(page.locator(".hit").first).to_contain_text("Độ bất định")
    query.fill("khongcoketqua")
    expect(page.locator("#hits")).to_contain_text("Không tìm thấy")
    page.keyboard.press("Escape")
    expect(page.locator(".search-trigger")).to_be_focused()
    open_route(6,"ly-thuyet","pca-chieu")
    page.locator("#angle").fill("45")
    expect(page.locator("#projection")).to_contain_text("5.000")
    page.locator(".slide-reader summary").click()
    page.locator(".slide-jump select").select_option(index=1)
    expect(page.locator(".slide-note")).not_to_be_empty()
    open_route(8,"thuc-hanh","eval-tl2")
    box=page.locator("#practice-eval-tl2")
    box.locator(".solution > summary").click()
    expect(box.locator(".stdout")).to_contain_text("0.6924")
    box.locator(".copy").click()
    expect(page.locator("#notice")).to_contain_text("mã")
    box.locator(".review").click()
    page.reload()
    expect(box.locator(".review")).to_contain_text("Đã ôn")
    page.locator(".brand").click()
    expect(page.get_by_role("link",name="Tiếp tục học")).to_have_attribute("href","#/chuong/8/thuc-hanh/eval-tl2")
    print("PASS accent-insensitive search, keyboard, source gallery, PCA projection, copy and saved progress",flush=True)

    for width in (320,375,768,1024,1440):
        page.set_viewport_size({"width":width,"height":820})
        for mode in ("light","dark"):
            page.evaluate("(mode)=>{state.theme=mode; theme();save()}",mode)
            page.goto(url+"#/")
            reflow()
            if width==375:screenshot("mobile-"+mode)
            open_route(3,"ly-thuyet","backprop")
            reflow()
            open_route(3,"trac-nghiem","4.19")
            reflow()
            open_route(3,"thuc-hanh","4.27")
            page.locator("#practice-4\\.27 .solution summary").click()
            reflow()
        if width==375:
            page.get_by_role("button",name="Mở danh mục chương").click()
            page.locator("#navDialog .chapter-nav").nth(5).click()
            expect(page.locator(".chapter-head h1")).to_contain_text("Phân cụm")
            assert not page.locator("#navDialog").is_visible()
    for factor in (1,2):
        page.evaluate("(k)=>document.documentElement.style.zoom=k",factor)
        reflow()
    print("PASS responsive light/dark at 320, 375, 768, 1024 and 1440px, 200% zoom, mobile navigation",flush=True)
    assert not errors,errors
    blocked=browser.new_context(offline=True)
    blocked.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('Storage off')}})")
    bp=blocked.new_page()
    bp.goto(url+"#/chuong/1/trac-nghiem")
    expect(bp.locator(".question")).to_be_visible()
    bp.locator(".option").nth(2).click()
    bp.locator('[data-quiz="check"]').click()
    expect(bp.locator(".reasons")).to_be_visible()
    print("PASS file:// offline, zero browser errors or network requests, storage-disabled fallback")
    page.evaluate("""()=>localStorage.setItem('hocmay.course.v1',JSON.stringify(
      {version:1,theme:'dark',last:'#/chuong/2/ly-thuyet',learned:{'2/khop':true}}))""")
    page.reload()
    assert state()["learned"]["2/khop"] and "drafts" in state()
    page.evaluate("localStorage.setItem('hocmay.course.v1','{')")
    page.reload()
    assert state()["theme"]=="system" and not state()["answers"]
    print("PASS older saved progress, recovery after invalid stored JSON, idempotent submission")
    with tempfile.TemporaryDirectory(prefix="hocmay-offline-") as scratch:
        copy=Path(scratch)/"Học máy ngoại tuyến"
        copy.mkdir()
        for name in ("app","assets","vendor","content"):
            shutil.copytree(root/name,copy/name)
        shutil.copyfile(root/"index.html",copy/"index.html")
        cp=context.new_page()
        cp.goto((copy/"index.html").as_uri()+"#/chuong/3/ly-thuyet/forward")
        expect(cp.locator(".lesson .katex").first).to_be_visible()
        cp.close()
    print("PASS local path with Vietnamese accents and spaces")
    print("Browser",browser.version)
    browser.close()
