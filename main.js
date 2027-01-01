// 화면을 그리는 파일입니다. 글을 바꿀 때는 content.js만 고치면 됩니다.
const EN = document.documentElement.lang === "en";
const isBlank = (t) => /^\s*\[[\s\S]*\]\s*$/.test(t || "");
const make = (tag, text, cls) => {
  const el = document.createElement(tag);
  if (tag === "span" || tag === "b") el.textContent = text;
  else el.innerHTML = FORMAT.html(text);
  if (cls) el.classList.add(cls);
  if (isBlank(text)) el.classList.add("blank");
  return el;
};
const paragraphs = (box, text) =>
  text.trim().split(/\n\s*\n/).forEach((p) => box.append(make("p", p)));
const show = (t) => t && (CONTENT.draft || !isBlank(t));

document.querySelectorAll("[data-list]").forEach((box) => {
  const group = box.closest(".group");
  const items = CONTENT[box.dataset.list].filter((i) => show(i.title));
  for (const item of items) {
    const a = document.createElement("article");
    if (item.photo) {
      const img = document.createElement("img");
      img.src = item.photo;
      img.alt = item.alt || "";
      if (box.dataset.list === "videos") { // 영상은 그림을 눌러도 열림
        const play = make("a", "", "play");
        play.href = item.link;
        play.target = "_blank";
        play.rel = "noopener";
        play.tabIndex = -1;
        play.setAttribute("aria-hidden", "true");
        play.replaceChildren(img);
        a.append(play);
      } else a.append(img);
    }
    if (item.color) a.style.setProperty("--mark", item.color);
    if (item.no) a.append(make("p", EN ? `Episode ${item.no}` : `${item.no}화`, "no"));
    if (show(item.when)) a.append(make("p", item.when, "when"));
    a.append(make(group ? "h4" : "h3", item.title));
    if (item.en) a.append(make("p", item.en, "en"));
    if (show(item.text)) a.append(make("p", item.text, "text"));
    if (item.link) {
      const post = box.dataset.list === "journal";
      const label = post ? (EN ? "Read" : "글 읽기") : box.dataset.list === "papers" ? (EN ? "View article" : "논문 보기") : box.dataset.list === "videos" ? (EN ? "Watch video" : "영상 보기") : EN ? "Visit site" : "사이트 열기";
      const link = make("a", label, "link");
      link.href = item.link;
      if (!post) {
        link.target = "_blank";
        link.rel = "noopener";
      }
      link.setAttribute("aria-label", `${FORMAT.plain(item.title)}, ${label}${post ? "" : EN ? " (new window)" : " (새 창)"}`);
      a.append(link);
    }
    if (show(item.body)) {
      const d = document.createElement("details");
      d.append(make("summary", EN ? "Read on" : "이어 읽기"));
      paragraphs(d, item.body);
      a.append(d);
    }
    box.append(a);
  }
  // 내용이 하나도 없으면 그 구역과 메뉴를 숨김
  if (group && !items.length) group.hidden = true;
  const section = box.closest("section");
  if (!items.length && section.id !== "proposal" && section.id !== "identity" && !section.querySelector(".group:not([hidden])")) {
    section.hidden = true;
    document.querySelector(`nav a[href="#${section.id}"]`).hidden = true;
  }
});

// 휴대폰 첫 화면: 얼굴 옆의 짧은 직함
for (const r of CONTENT.roles) if (r.short) document.querySelector(".tags").append(make("p", r.short));

// 숫자: 화면에 들어오면 0부터 올라감
const digits = (n, year) => (year ? String(n) : n.toLocaleString("en-US"));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const countUp = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    countUp.unobserve(target);
    const end = Number(target.dataset.n);
    const time = 1100 + Math.min(end, 1000) * 0.9;
    let start;
    const step = (now) => {
      start ??= now;
      const t = Math.min((now - start) / time, 1);
      target.textContent = digits(Math.round(end * (1 - (1 - t) ** 3)), target.dataset.year);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}, { threshold: 0.6 });
document.querySelectorAll("[data-stats]").forEach((box) => {
  for (const s of CONTENT.stats[box.dataset.stats]) {
    const n = s.n ?? s.count.reduce((sum, list) => sum + CONTENT[list].filter((i) => show(i.title)).length, 0);
    const p = make("p", "", "stat");
    const value = make("span", "", "value");
    const num = make("b", still ? digits(n, s.year) : "0");
    num.dataset.n = n;
    if (s.year) num.dataset.year = "1";
    // 화면을 읽어주는 프로그램에는 최종 숫자만 전달
    value.setAttribute("role", "text");
    value.setAttribute("aria-label", `${s.before || ""} ${digits(n, s.year)}${EN ? " " : ""}${s.unit || ""}`.trim());
    if (s.before) value.append(make("span", s.before, "before"));
    value.append(num);
    if (s.unit) value.append(make("span", s.unit, "unit"));
    p.append(value, make("span", s.label, "label"));
    box.append(p);
    if (!still) countUp.observe(num);
  }
});

paragraphs(document.getElementById("about-text"), CONTENT.about);
if (CONTENT.photo) {
  const img = document.getElementById("photo");
  img.src = CONTENT.photo;
  img.hidden = false;
}

const kind = document.getElementById("kind");
[...CONTENT.services.map((s) => s.title), EN ? "Other" : "기타"].forEach((t) => kind.add(new Option(t)));
// 구글 앱스 스크립트 웹 앱 주소. 비어 있으면 방문자의 이메일 창을 여는 방식으로 동작
const FORM_URL = "https://script.google.com/macros/s/AKfycby9SYlP_PXO6S8FTndvjO12eAsF61ZRDcyTLmkCMemBAeLicfWbVvA7uoDhyOBQXn5UZQ/exec";
const form = document.getElementById("form");
const note = document.getElementById("status");
const send = form.querySelector("button");
if (FORM_URL) {
  send.textContent = EN ? "Send" : "보내기";
  note.textContent = EN ? "Your details are used only to reply to you." : "적어 주신 연락처는 회신하는 데만 씁니다.";
}
if (!CONTENT.email) {
  form.querySelector("button").disabled = true;
  document.getElementById("status").textContent = EN ? "The contact address is not ready yet." : "제안을 받을 이메일을 준비 중입니다.";
}
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  // 빈칸(띄어쓰기)만 적은 항목은 보내지 않음
  const empty = [...form.querySelectorAll("[required]")].find((el) => !el.value.trim());
  if (empty) {
    empty.value = "";
    empty.reportValidity();
    return;
  }
  const d = new FormData(form);
  if (FORM_URL) {
    const label = send.textContent;
    send.disabled = true;
    send.textContent = EN ? "Sending…" : "보내는 중…";
    try {
      const res = await fetch(FORM_URL, { method: "POST", body: new URLSearchParams(d) });
      if (!(await res.json()).ok) throw new Error();
      form.reset();
      note.textContent = EN ? "Thank you. Your message has been sent." : "잘 전달되었습니다. 확인 후 회신드리겠습니다.";
    } catch {
      note.textContent = EN ? `The message could not be sent. Please write to ${CONTENT.email}.` : `보내지 못했습니다. ${CONTENT.email}으로 메일을 보내 주세요.`;
    }
    send.disabled = false;
    send.textContent = label;
    return;
  }
  const rows = EN
    ? [["Name and organization", "from"], ["Phone", "phone"], ["Email", "email"], ["Type of request", "kind"]]
    : [["성함과 소속", "from"], ["연락처", "phone"], ["회신받을 이메일", "email"], ["제안 종류", "kind"]];
  const body = [...rows.map(([label, name]) => `${label}: ${d.get(name).trim()}`), "", d.get("message").trim()].join("\r\n");
  const subject = encodeURIComponent(`[${d.get("kind")}${EN ? "" : " 제안"}] ${d.get("from").trim()}`);
  location.href = `mailto:${CONTENT.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
});

// 언어를 바꿔도 보던 구역으로 이동
const lang = document.querySelector(".lang");
lang.addEventListener("click", () => {
  const y = document.querySelector("header").offsetHeight + 40;
  const here = [...document.querySelectorAll("section:not([hidden])")].filter((s) => s.getBoundingClientRect().top <= y).pop();
  lang.hash = here ? here.id : "";
});

// 자동 새로고침: 저장된 예전 화면이 열렸으면 새 화면으로 바꿈.
// 내용을 고쳐 올릴 때 index.html과 en.html의 ?v= 숫자를 함께 올려야 알아차림
const version = (html) => (html.match(/main\.js\?v=(\d+)/) || [])[1];
const mine = version(document.documentElement.outerHTML);
let checked = 0;
const refresh = async () => {
  if (document.visibilityState !== "visible" || Date.now() - checked < 30000) return;
  checked = Date.now();
  try {
    const res = await fetch(location.pathname + location.search, { cache: "reload" }); // 저장된 화면도 새것으로 바뀜
    const latest = res.ok && version(await res.text());
    const typing = [...form.elements].some((f) => f.matches("input, textarea") && f.value); // 제안서를 쓰는 중이면 그대로 둠
    if (!latest || Number(latest) <= Number(mine) || typing || sessionStorage.getItem("refreshed") === latest) return;
    sessionStorage.setItem("refreshed", latest); // 같은 버전으로 두 번 새로고침하지 않음
    location.reload();
  } catch {} // 인터넷이 끊겨 있으면 그냥 둠
};
addEventListener("pageshow", refresh);
document.addEventListener("visibilitychange", refresh);
