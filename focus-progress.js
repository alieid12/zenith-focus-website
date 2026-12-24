/* Zenith web timer: local daily progress, no account or network requests. */
(() => {
  "use strict";
  const key = "zenith.webFocusToday.v1";
  const sessions = document.getElementById("today-sessions");
  const minutes = document.getElementById("today-minutes");
  const message = document.getElementById("timer-app-message");
  if (!sessions || !minutes) return;
  const isArabic = document.documentElement.lang === "ar";
  const initialMessage = message?.textContent;
  let memory = null;
  function today() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-");
  }
  function read() {
    let value = memory;
    try { value = JSON.parse(localStorage.getItem(key) || "null") || memory; } catch (_) {}
    if (!value || value.date !== today() || !Number.isSafeInteger(value.sessions) || !Number.isSafeInteger(value.minutes) || value.sessions < 0 || value.minutes < 0) return {date:today(),sessions:0,minutes:0};
    return value;
  }
  function persist(value) {
    memory = value;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
  }
  function render(completed=false) {
    const value = read();
    sessions.textContent = value.sessions.toLocaleString(isArabic ? "ar-SA" : "en-US");
    minutes.textContent = value.minutes.toLocaleString(isArabic ? "ar-SA" : "en-US");
    if(message) message.textContent = completed ? (isArabic ? "أحسنت! أكملت جلسة تركيز. في تطبيق Zenith يمكنك تنمية حديقتك الافتراضية مع كل جلسة." : "Well done! You completed a focus session. In the Zenith app, each completed session can help grow your virtual garden.") : initialMessage;
  }
  window.addEventListener("zenith:focus-complete", event => {
    const amount = Number(event.detail?.minutes);
    if (!Number.isSafeInteger(amount) || amount < 1 || amount > 180) return;
    const value = read();
    value.sessions += 1;
    value.minutes += amount;
    persist(value);
    render(true);
  });
  window.addEventListener("storage", event => { if (event.key === key) { memory = null; render(); } });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
  render();
})();