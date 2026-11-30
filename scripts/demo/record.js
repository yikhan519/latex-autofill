// Renders the README demo GIFs from demo.html, frame by frame.
//
//   cd scripts/demo && npm install && npx playwright install chromium
//   node record.js            # writes docs/demo.gif and docs/demo-en.gif
//   node record.js en         # one language only
//
// Needs ffmpeg on PATH. The suggestion lists and inserted snippets are not
// hand-written: they come from main.js's own search and snippet code, so the
// demo stays in step with the plugin.
const fs = require("fs");
const os = require("os");
const path = require("path");
const Module = require("module");
const { execFileSync } = require("child_process");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..", "..");
const FPS = 25;
const SCALE = 1.25; // 960x680 CSS px -> 1200x850 GIF

// ---- load the plugin's search without Obsidian (same stubs as test/smoke.js) ----
const mocks = {
  obsidian: {
    Plugin: class {}, SuggestModal: class {}, EditorSuggest: class {}, MarkdownView: class {},
    Notice: class {}, prepareFuzzySearch: () => () => null, moment: null,
  },
  "@codemirror/state": { StateField: { define: () => ({}) }, StateEffect: { define: () => ({}) }, Prec: { highest: (x) => x } },
  "@codemirror/view": {
    EditorView: { decorations: { from: () => [] }, findFromDOM: () => null },
    Decoration: {
      mark: () => ({ range: (a, b) => ({ from: a, to: b }) }),
      widget: () => ({ range: (a) => ({ from: a, to: a }) }),
      none: null, set: () => null,
    },
    WidgetType: class {}, keymap: { of: () => ({}) },
  },
};
const origRequire = Module.prototype.require;
Module.prototype.require = function (id) {
  return Object.prototype.hasOwnProperty.call(mocks, id) ? mocks[id] : origRequire.apply(this, arguments);
};
const plugin = require(path.join(ROOT, "main.js"));
Module.prototype.require = origRequire;
const ENTRIES = plugin.buildEntries();

// Same rule as the inline popup without a backslash: curated entries only, no fuzzy.
function results(query) {
  return plugin.searchEntries(ENTRIES, query, { allowFuzzy: false, includeExtra: false })
    .slice(0, 6)
    .map((e) => {
      const s = plugin.snippetFor(e, "display");
      return { name: e.name, en: e.en, cat: e.cat, tex: s.text, stops: s.stops, exit: s.exit };
    });
}

const CAT_EN = {
  "运算": "Operators", "关系": "Relations", "集合": "Sets", "逻辑": "Logic", "箭头": "Arrows",
  "括号": "Delimiters", "字体": "Fonts", "装饰": "Decorations", "函数": "Functions", "矩阵": "Matrices",
  "结构": "Structures", "点": "Dots", "空格": "Spacing", "符号": "Symbols",
};

function script(lang) {
  const zh = lang === "zh";
  const C = (n, zhText, enText) => ({ caption: { n, text: zh ? zhText : enText }, wait: 350 });
  const word = (w, cps) => ({ type: w, cps, wait: 650, query: true });
  const key = (k, wait = 520) => ({ key: k, wait });
  const lineBreak = [{ type: " \\\\", cps: 55, wait: 120 }, key("↵", 380)];
  return [
    { caption: { text: zh ? "<span class=\"brand\">LaTeX Autofill</span>　按意思搜公式，不用记命令"
      : "<span class=\"brand\">LaTeX Autofill</span>　find formulas by meaning" }, wait: 900 },
    C(1, "输入中文，直接找到公式", "Type what you mean"),
    word(zh ? "偏导" : "partial", zh ? 260 : 95),
    key("↵", 650),
    C(2, "Tab 在占位符之间跳转", "Tab jumps between placeholders"),
    key("Tab", 650), key("Tab", 500),
    ...lineBreak,
    word(zh ? "积分" : "integral", zh ? 260 : 85),
    key("↵", 500),
    { type: "0", wait: 380 }, key("Tab", 380), { type: "1", wait: 380 }, key("Tab", 450),
    ...lineBreak,
    C(3, "矩阵的每一格都是占位符", "Every matrix cell is a placeholder"),
    word("matrix", 85),
    key("↓", 500), key("↵", 520),
    { type: "1", wait: 260 }, key("Tab", 260), { type: "0", wait: 260 }, key("Tab", 260),
    { type: "0", wait: 260 }, key("Tab", 260), { type: "1", wait: 300 }, key("Tab", 600),
    C(4, "离开公式块，即刻渲染", "Leave the block, see it rendered"),
    { render: true, wait: 3200 },
  ];
}

function config(lang) {
  const steps = script(lang);
  const res = {};
  const HAN = /[㐀-鿿]/;
  for (const st of steps) {
    if (!st.query) continue;
    for (let i = 1; i <= st.type.length; i++) {
      const p = st.type.slice(0, i);
      if (HAN.test(p) || p.length >= 3) res[p] = results(p);
    }
  }
  const zh = lang === "zh";
  return {
    lang,
    script: steps,
    results: res,
    catEn: CAT_EN,
    labels: zh ? { insert: "插入", select: "选择", close: "关闭" } : { insert: "insert", select: "select", close: "close" },
    file: zh ? "<b>高数笔记</b>.md" : "<b>Calculus notes</b>.md",
    title: zh ? "高数笔记：极限与积分" : "Calculus notes: limits & integrals",
    para: zh ? "今天复习微积分的基本公式。下面用 LaTeX 写出几个常用的式子：" : "Reviewing the basics today. A few formulas in LaTeX:",
    final: "",
  };
}

async function record(browser, lang, out) {
  const cfg = config(lang);
  const page = await browser.newPage({ viewport: { width: 960, height: 680 }, deviceScaleFactor: SCALE });
  await page.goto("file://" + path.join(__dirname, "demo.html"));
  const nm = (p) => "file://" + require.resolve(p);
  for (const css of [
    "@fontsource/inter/400.css", "@fontsource/inter/600.css", "@fontsource/inter/700.css",
    "@fontsource/noto-sans-sc/400.css", "@fontsource/noto-sans-sc/500.css", "@fontsource/noto-sans-sc/700.css",
    "@fontsource/jetbrains-mono/400.css", "katex/dist/katex.min.css",
  ]) await page.addStyleTag({ url: nm(css) });
  await page.addScriptTag({ url: nm("katex/dist/katex.min.js") });

  const duration = await page.evaluate((c) => setup(c), cfg);
  // The final rendered block is whatever the simulated editor holds at the end.
  await page.evaluate((d) => {
    const s = SNAPS[SNAPS.length - 1].s;
    CFG.final = "\\begin{gathered}" + s.lines.join("\n") + "\\end{gathered}";
    renderAt(d);
  }, duration);
  // Touch every glyph once so lazily loaded font subsets are ready before frame 0.
  await page.evaluate(() => document.fonts.ready);
  for (let t = 0; t <= duration; t += 200) await page.evaluate((x) => renderAt(x), t);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `demo-${lang}-`));
  const frames = Math.ceil((duration / 1000) * FPS);
  for (let i = 0; i <= frames; i++) {
    await page.evaluate((x) => renderAt(x), (i * 1000) / FPS);
    await page.screenshot({ path: path.join(dir, `f${String(i).padStart(5, "0")}.png`) });
  }
  await page.close();

  const input = ["-y", "-framerate", String(FPS), "-i", path.join(dir, "f%05d.png")];
  const palette = path.join(dir, "palette.png");
  execFileSync("ffmpeg", [...input, "-vf", "palettegen=max_colors=256:stats_mode=full", palette], { stdio: "ignore" });
  execFileSync("ffmpeg", [...input, "-i", palette, "-lavfi",
    "paletteuse=dither=sierra2_4a:diff_mode=rectangle", "-loop", "0", out], { stdio: "ignore" });
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`${out}  ${(fs.statSync(out).size / 1024 / 1024).toFixed(2)} MB, ${(duration / 1000).toFixed(1)} s`);
}

(async () => {
  const langs = process.argv.slice(2).length ? process.argv.slice(2) : ["zh", "en"];
  const browser = await chromium.launch();
  for (const lang of langs) {
    await record(browser, lang, path.join(ROOT, "docs", lang === "en" ? "demo-en.gif" : "demo.gif"));
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
