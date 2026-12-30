// 홈페이지 "함께 일하기" 양식의 내용을 이메일로 보내주는 코드
// script.google.com 에 붙여 넣고 웹 앱으로 배포해서 씁니다.
const TO = "ptkrlee@gmail.com";
const DAILY_LIMIT = 50; // 하루에 받을 최대 건수 (스팸 방지)

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return reply(true); // 사람 눈에 안 보이는 칸을 채운 것은 스팸

  const clean = (v, max) => String(v || "").trim().slice(0, max);
  const line = (v, max) => clean(v, max).replace(/[\r\n]+/g, " ");
  const from = line(p.from, 200);
  const phone = line(p.phone, 20);
  const email = line(p.email, 200);
  const kind = line(p.kind, 50);
  const message = clean(p.message, 10000);
  if (!from || !kind || !message || !/^[0-9+() .\-]{7,20}$/.test(phone) || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return reply(false);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    const today = Utilities.formatDate(new Date(), "Asia/Seoul", "yyyy-MM-dd");
    const count = props.getProperty("day") === today ? Number(props.getProperty("count")) : 0;
    if (count >= DAILY_LIMIT) return reply(false);
    MailApp.sendEmail({
      to: TO,
      replyTo: email,
      name: "이화경 홈페이지",
      subject: "[홈페이지 제안] " + kind + " - " + from,
      body: ["성함과 소속: " + from, "연락처: " + phone, "회신받을 이메일: " + email, "제안 종류: " + kind, "", message, "", "--", "이 메일에 답장하면 제안한 분에게 바로 갑니다."].join("\n"),
    });
    props.setProperties({ day: today, count: String(count + 1) });
  } finally {
    lock.releaseLock();
  }
  return reply(true);
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

// 처음 한 번 "실행"을 누르면 권한을 묻고 시험 메일을 보냅니다.
function test() {
  MailApp.sendEmail(TO, "[홈페이지 제안] 시험 메일", "이 메일이 보이면 준비가 된 것입니다.");
}
