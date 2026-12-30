// 카카오톡, SNS에 주소를 공유할 때 나오는 그림을 만듭니다: node tools/make-share.js
// 새 회차가 생기면 아래 cards에 한 줄 추가
const { chromium } = require("playwright");
const path = require("path");
const root = "file://" + path.resolve(__dirname, "..") + "/";
const home = (name, a, b, role) => `<div class="home"><img src="images/portrait-1362.webp"><div class="l"><p>${name}</p><h1>${a}<br>${b}<i></i></h1></div><div class="r">${role}</div></div>`;
const post = (img, series, title) => `<div class="post"><img src="${img}"><div><p>${series}</p><h1>${title}</h1><i></i></div></div>`;
const cards = {
  "share-home": home("이화경", "보통의", "일상", "물리치료사<br>물리치료학 박사"),
  "share-home-en": home("Hwa Gyeong Lee", "Ordinary", "Days", "PT, Ph.D.<br>Rehabilitation<br>Science"),
  "share-10-meters": post("images/journal-hospital-home.webp", "이화경의 보통의 일상. ①", "병원에서 걸은 10미터는 왜 퇴원하고 나서 더 멀게 느껴질까"),
  "share-10-meters-en": post("images/journal-hospital-home.webp", "The Ordinary. ①", "Why Does the Same Ten Metres Feel Longer After Leaving the Hospital?"),
};
const css = `*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;word-break:keep-all;font-family:"Noto Serif KR",serif}
i{display:inline-block;width:14px;height:14px;border-radius:50%;background:#E5007D;margin-left:8px}
.home{position:relative;height:630px;background:linear-gradient(90deg,#14151B 50%,#EEF0F2 50%)}
.home img{position:absolute;bottom:0;height:600px;left:calc(600px - 600px*.4332)}
.l{position:absolute;left:64px;top:50%;transform:translateY(-50%);color:#FAFAFC}.l p{font-size:28px;margin-bottom:18px;color:#c9cad4}.l h1{font-size:72px;line-height:1.25;font-weight:600;letter-spacing:-.03em}
.r{position:absolute;right:56px;top:50%;transform:translateY(-50%);font-size:30px;font-weight:600;line-height:1.6;color:#0B0B0D;text-align:right}
.post{display:grid;grid-template-columns:456px 1fr;height:630px;background:#0B0B0D;color:#FAFAFC}.post img{width:456px;height:630px;object-fit:cover;object-position:0 0}
.post div{padding:0 64px;align-self:center}.post p{font-size:28px;font-weight:600;color:#FF5CAF;margin-bottom:22px}.post h1{font-size:54px;line-height:1.45;font-weight:600;text-wrap:balance}.post i{margin:28px 0 0}`;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [name, html] of Object.entries(cards)) {
    await page.goto(root + "index.html", { waitUntil: "domcontentloaded" });
    await page.setContent(`<base href="${root}"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;600&display=swap"><style>${css}</style>${html}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(__dirname, "..", "images", name + ".jpg"), type: "jpeg", quality: 88 });
  }
  await browser.close();
})();
