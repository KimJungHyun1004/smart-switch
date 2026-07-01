const PAGE_TITLE = "Smart Switch 실행 바로가기";
const CONTACT_NUMBER = "010-8335-7577";

// Samsung Smart Switch Mobile package name
const SMART_SWITCH_PACKAGE = "com.sec.android.easyMover";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.sec.android.easyMover";

// Android Chrome Intent URL
// action + category=LAUNCHER makes Android resolve this to the app's main
// launcher activity when it's installed. Without these, Android has nothing
// to match against and silently falls back to the Play Store URL every time,
// even when the app is already installed.
const SMART_SWITCH_INTENT =
  "intent://#Intent;" +
  "action=android.intent.action.MAIN;" +
  "category=android.intent.category.LAUNCHER;" +
  "package=" + SMART_SWITCH_PACKAGE + ";" +
  "S.browser_fallback_url=" + encodeURIComponent(PLAY_STORE_URL) + ";" +
  "end";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    // Direct redirect route. QR can also point to /open if you want immediate app-open attempt.
    if (url.pathname === "/open") {
      return Response.redirect(SMART_SWITCH_INTENT, 302);
    }

    const html = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(PAGE_TITLE)}</title>
  <style>
    :root {
      --bg:#f8fafc;
      --card:#ffffff;
      --text:#111827;
      --muted:#6b7280;
      --border:#e5e7eb;
      --blue:#2563eb;
      --blue2:#eff6ff;
      --green:#059669;
      --yellow:#fffbeb;
      --yellow-border:#fde68a;
    }
    * { box-sizing:border-box; }
    body {
      margin:0;
      font-family:-apple-system,BlinkMacSystemFont,"SamsungOne","Noto Sans KR","Apple SD Gothic Neo",sans-serif;
      background:radial-gradient(circle at top,#dbeafe 0,#f8fafc 42%,#f8fafc 100%);
      color:var(--text);
      line-height:1.5;
    }
    .wrap {
      max-width:560px;
      margin:0 auto;
      min-height:100vh;
      padding:24px 16px 30px;
    }
    .hero {
      background:var(--card);
      border:1px solid var(--border);
      border-radius:26px;
      padding:24px 20px 20px;
      box-shadow:0 16px 36px rgba(15,23,42,.08);
      margin-bottom:14px;
    }
    .badge {
      display:inline-flex;
      padding:6px 10px;
      border-radius:999px;
      background:var(--blue2);
      color:#1d4ed8;
      font-size:13px;
      font-weight:800;
      margin-bottom:12px;
    }
    h1 {
      margin:0 0 8px;
      font-size:25px;
      letter-spacing:-.05em;
      line-height:1.25;
    }
    .lead {
      margin:0;
      color:var(--muted);
      font-size:15px;
    }
    .btn {
      display:block;
      width:100%;
      text-align:center;
      margin:16px 0 10px;
      padding:17px 14px;
      border-radius:18px;
      background:var(--blue);
      color:#fff;
      text-decoration:none;
      font-size:18px;
      font-weight:900;
      box-shadow:0 10px 24px rgba(37,99,235,.24);
    }
    .btn:active { transform:scale(.99); }
    .sub-btn {
      display:block;
      width:100%;
      text-align:center;
      margin:10px 0 0;
      padding:14px;
      border-radius:16px;
      background:#fff;
      color:var(--blue);
      border:1px solid #bfdbfe;
      text-decoration:none;
      font-weight:800;
    }
    .notice {
      background:var(--yellow);
      border:1px solid var(--yellow-border);
      border-radius:18px;
      padding:14px;
      margin:14px 0;
      font-size:13px;
      color:#78350f;
    }
    .card {
      background:var(--card);
      border:1px solid var(--border);
      border-radius:22px;
      padding:18px 17px;
      margin-top:14px;
      box-shadow:0 8px 22px rgba(15,23,42,.05);
    }
    h2 {
      margin:0 0 10px;
      font-size:18px;
      letter-spacing:-.035em;
    }
    ol, ul {
      padding-left:22px;
      margin:10px 0 0;
    }
    li {
      margin:8px 0;
      color:#374151;
      font-size:15px;
    }
    .path {
      background:#f9fafb;
      border:1px solid var(--border);
      border-radius:14px;
      padding:12px;
      margin-top:10px;
      font-weight:800;
      font-size:15px;
      letter-spacing:-.03em;
    }
    .footer {
      margin-top:16px;
      padding:16px;
      border-radius:18px;
      background:rgba(255,255,255,.72);
      border:1px solid var(--border);
      color:var(--muted);
      font-size:12px;
    }
    .footer b { color:var(--text); }
  </style>
</head>
<body>
  <main class="wrap">
    <section class="hero">
      <div class="badge">데이터 이동</div>
      <h1>Smart Switch를<br>바로 실행하세요</h1>
      <p class="lead">버튼을 누르면 Smart Switch 실행을 시도합니다. 앱이 없으면 Play스토어 설치 화면으로 이동합니다.</p>
      <a class="btn" href="${SMART_SWITCH_INTENT}">Smart Switch 실행하기</a>
      <a class="sub-btn" href="${PLAY_STORE_URL}" rel="noopener">Play스토어에서 설치하기</a>
    </section>

    <section class="notice">
      앱 실행 시 휴대폰 설정에 따라 “열기” 확인창이 한 번 뜰 수 있습니다.
    </section>

    <section class="card">
      <h2>앱이 바로 안 열리면?</h2>
      <div class="path">설정 → 계정 및 백업 → 이전 기기에서 데이터 가져오기</div>
      <ol>
        <li>휴대폰의 <b>설정</b>을 엽니다.</li>
        <li><b>계정 및 백업</b>을 누릅니다.</li>
        <li><b>이전 기기에서 데이터 가져오기</b>를 선택합니다.</li>
      </ol>
    </section>

    <section class="card">
      <h2>데이터 이동 전 꼭 확인</h2>
      <ul>
        <li>두 휴대폰 배터리를 충분히 충전해주세요.</li>
        <li>사진, 연락처, 문자, 앱 목록은 이동될 수 있지만 앱 로그인은 다시 필요할 수 있습니다.</li>
        <li>카카오톡 대화, 은행 앱, 공동인증서, 삼성월렛은 별도 백업/재등록이 필요할 수 있습니다.</li>
        <li>기존 휴대폰 초기화는 새 휴대폰에서 자료 확인 후 진행해주세요.</li>
      </ul>
    </section>

    <section class="footer">
      <b>문의번호: ${escapeHtml(CONTACT_NUMBER)}</b><br>
      Smart Switch 실행/설치가 어려우시면 매장으로 문의해주세요.
    </section>
  </main>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
      }
    });
  }
};

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
