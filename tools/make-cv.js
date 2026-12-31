// content.js, content.en.js의 내용으로 CV(PDF)를 만듭니다. 홈페이지 내용을 바꾼 뒤 다시 실행하세요.
// 실행: node tools/make-cv.js <Pretendard 글꼴 폴더>   (playwright 필요)
const fs = require("fs"), path = require("path"), vm = require("vm");
const { chromium } = require("playwright");
const { html: fmt, plain } = require("../format.js");
const root = path.join(__dirname, ".."), fonts = path.resolve(process.argv[2]);
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const T = {
  ko: { src: "content.js", out: "Hwa-Gyeong-Lee-CV-ko.pdf", url: "https://leehwagyeong.kr", name: "이화경", sub: "Hwa Gyeong Lee, PT, Ph.D.", cv: "이력서", field: "전문 분야",
    heads: { career: "현재", societies: "학회와 협회", past: "지난 경력", education: "학력", licenses: "자격", awards: "수상", papers: "주요 논문", research: "연구사업 참여", talks: "국제학술대회 발표", books: "저서", patents: "특허", lectures: "주요 강연", lecturesEarly: "2022년 이전 강연", programs: "프로그램 개발과 콘텐츠", volunteer: "봉사와 국제 활동" } },
  en: { src: "content.en.js", out: "Hwa-Gyeong-Lee-CV-en.pdf", url: "https://leehwagyeong.kr/en", name: "Hwa Gyeong Lee", sub: "PT, Ph.D.", cv: "Curriculum Vitae", field: "Areas of expertise",
    heads: { career: "Current positions", societies: "Professional societies", past: "Previous positions", education: "Education", licenses: "Licenses and certifications", awards: "Awards", papers: "Selected publications", research: "Research projects", talks: "Conference presentations", books: "Books", patents: "Patents", lectures: "Selected lectures", lecturesEarly: "Lectures before 2022", programs: "Programs and content", volunteer: "Volunteering and international activities" } },
};
(async () => {
  const browser = await chromium.launch();
  await Promise.all(Object.entries(T).map(async ([lang, t]) => {
    const C = vm.runInNewContext(read(t.src) + ";CONTENT");
    const blank = (x) => !x || /^\s*\[[\s\S]*\]\s*$/.test(x);
    const row = (i) => `<div class="r"><p class="w">${i.when ? fmt(i.when) : ""}</p><div><b>${fmt(i.title)}</b>${blank(i.text) ? "" : `<p>${fmt(i.text)}</p>`}${/doi\.org/.test(i.link || "") ? `<p><a href="${esc(i.link)}">${esc(i.link)}</a></p>` : ""}</div></div>`;
    const list = Object.entries(t.heads).map(([k, h]) => {
      const rows = C[k].filter((i) => !blank(i.title)).map(row);
      return `<section><div class="k"><h2>${h}</h2>${rows[0]}</div>${rows.slice(1).join("")}</section>`;
    }).join("");
    const face = [["Regular", 400], ["SemiBold", 600], ["Bold", 700]].map(([n, w]) => `@font-face{font-family:P;font-weight:${w};src:url(data:font/otf;base64,${fs.readFileSync(path.join(fonts, `Pretendard-${n}.otf`)).toString("base64")})}`).join("");
    const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${t.name} ${t.cv}</title><style>${face}
*{margin:0;box-sizing:border-box}body{font:9.6pt/1.55 P;color:#17181d;word-break:keep-all;overflow-wrap:break-word}
header{border-bottom:1.5pt solid #0b0b0d;padding-bottom:12pt}h1{font-size:25pt;line-height:1.2;font-weight:700}h1 i{display:inline-block;width:5pt;height:5pt;border-radius:50%;background:#e5007d;margin-left:3pt}
.s{color:#555863;font-size:11pt}.ro{margin-top:9pt;font-weight:600}.c{margin-top:3pt}a{color:inherit;text-decoration:none}
section{margin-top:17pt}h2{font-size:12pt;font-weight:700;color:#101426;border-bottom:.6pt solid #c9ccd6;padding-bottom:3pt;margin-bottom:6pt}
.k,.r{break-inside:avoid}.r{display:grid;grid-template-columns:${lang === "ko" ? "104pt" : "112pt"} 1fr;gap:10pt;padding:2.6pt 0}.w{color:#555863;font-variant-numeric:tabular-nums}.r b{font-weight:600}.r div p{color:#454854}.ln{display:block;text-wrap:pretty}.seg{display:inline-block}.nb{white-space:nowrap}b .ln{text-wrap:balance}b .ln+.ln{font-weight:400}sup{font-size:.62em;line-height:0;vertical-align:baseline;position:relative;top:-.52em}.li{position:relative;padding-left:9pt}.li::before{content:"";position:absolute;left:1pt;top:.68em;width:2.6pt;height:2.6pt;border-radius:50%;background:#e5007d}</style>
<header><h1>${t.name}<i></i></h1><p class="s">${t.sub}</p><p class="ro">${C.roles.map((r) => `<span class="nb">${esc(plain(r.title))}</span>`).join(" &nbsp;|&nbsp; ")}</p><p class="c"><a href="mailto:${C.email}">${C.email}</a> &nbsp;|&nbsp; <a href="${t.url}">${t.url.replace("https://", "")}</a></p></header>
<section><h2>${t.field}</h2>${C.expertise.map((e) => row({ when: "", ...e })).join("").replace(/<p class="w"><\/p>/g, "").replace(/class="r"/g, 'class="r" style="display:block"')}</section>${list}</html>`;
    const page = await browser.newPage();
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(root, "cv", t.out), format: "A4", tagged: true, displayHeaderFooter: true, headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;padding:0 18mm;font:7.5pt sans-serif;color:#777;text-align:right"><span class="pageNumber"></span> / <span class="totalPages"></span></div>`,
      margin: { top: "17mm", bottom: "18mm", left: "18mm", right: "18mm" } });
  }));
  await browser.close();
})();
