// 글자를 보기 좋게 다듬는 파일입니다. 홈페이지와 CV(tools/make-cv.js)가 함께 씁니다.
//   \n  여기서 줄을 바꿈        |  한 줄에 다 안 들어가면 여기서 먼저 줄을 바꿈 (화면에는 안 보임)
//   줄 맨 앞의 "- "  점 목록     5th, 2nd 같은 서수는 자동으로 위첨자
const FORMAT = (() => {
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const words = (t) => esc(t)
    .replace(/[^\s]*[^\s-]-[^\s-][^\s]*/g, (w) => (w.length <= 24 ? `<span class="nb">${w}</span>` : w)) // 하이픈 낱말은 가운데서 끊지 않음
    .replace(/\b(\d+)(st|nd|rd|th)\b/g, "$1<sup>$2</sup>");
  const line = (t) => {
    const parts = t.split("|").map((p) => p.trim());
    return parts.length < 2 ? words(t) : parts.map((p) => `<span class="seg">${words(p)}</span>`).join(" ");
  };
  return {
    html: (text) => text.split("\n").map((l) =>
      l.startsWith("- ") ? `<span class="ln li">${line(l.slice(2))}</span>` : `<span class="ln">${line(l)}</span>`).join(""),
    plain: (text) => text.replace(/\|/g, "").replace(/\s*\n(- )?/g, " "),
  };
})();
if (typeof module !== "undefined") module.exports = FORMAT;
