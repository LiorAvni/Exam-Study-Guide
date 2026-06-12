/* ───────────────────────────────────────────────────────────
   מדריך לימוד לבחינה — אינטראקטיביות
   scrollspy · copy code · ניווט מובייל · progress · back-to-top
   ─────────────────────────────────────────────────────────── */

(function () {
  "use strict";

  /* ---------- 1. Scrollspy: סימון קישור פעיל בתפריט ---------- */
  const links = Array.from(document.querySelectorAll(".toc-link"));
  const sections = links
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  function setActive() {
    const pos = window.scrollY + window.innerHeight * 0.3;
    let current = sections[0];
    for (const sec of sections) {
      if (sec.offsetTop <= pos) current = sec;
    }
    links.forEach((l) => {
      const on = current && l.getAttribute("href") === "#" + current.id;
      l.classList.toggle("active", on);
    });
  }

  /* ---------- 2. סרגל התקדמות עליון ---------- */
  const bar = document.getElementById("progress-bar");
  function setProgress() {
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (scrolled / max) * 100 : 0;
    if (bar) bar.style.width = pct + "%";
  }

  /* ---------- 3. כפתור חזרה למעלה ---------- */
  const toTop = document.getElementById("back-to-top");
  function setToTop() {
    if (toTop) toTop.classList.toggle("show", window.scrollY > 600);
  }
  if (toTop)
    toTop.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        setActive();
        setProgress();
        setToTop();
        ticking = false;
      });
      ticking = true;
    }
  });

  /* ---------- 4. כפתורי העתקת קוד ---------- */
  document.querySelectorAll(".code-block").forEach((block) => {
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "העתק";
    btn.addEventListener("click", () => {
      const code = block.querySelector("code");
      const text = code ? code.innerText : "";
      navigator.clipboard.writeText(text).then(
        () => {
          btn.textContent = "הועתק ✓";
          btn.classList.add("copied");
          setTimeout(() => {
            btn.textContent = "העתק";
            btn.classList.remove("copied");
          }, 1600);
        },
        () => {
          btn.textContent = "שגיאה";
        }
      );
    });
    block.appendChild(btn);
  });

  /* ---------- 5. ניווט מובייל (סיידבר נשלף) ---------- */
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");
  const toggle = document.getElementById("menu-toggle");

  function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("show");
  }
  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
  }
  if (toggle) toggle.addEventListener("click", openSidebar);
  if (overlay) overlay.addEventListener("click", closeSidebar);
  links.forEach((l) => l.addEventListener("click", closeSidebar));

  /* ---------- 6. החלפת גרסה: עם/בלי טרנזקציה ב‑SaveChanges ---------- */
  const versionBtn = document.getElementById("version-toggle");
  const VKEY = "studyguide-savechanges-version"; // "tx" | "notx"

  function applyVersion(mode) {
    const isTx = mode === "tx";
    document.body.classList.toggle("show-tx", isTx);
    if (versionBtn) versionBtn.setAttribute("aria-checked", isTx ? "true" : "false");
  }

  // load saved choice (default: no transaction = the current/original version)
  let savedVersion = "notx";
  try {
    const v = localStorage.getItem(VKEY);
    if (v === "tx" || v === "notx") savedVersion = v;
  } catch (e) {}
  applyVersion(savedVersion);

  if (versionBtn) {
    versionBtn.addEventListener("click", () => {
      const nowTx = !document.body.classList.contains("show-tx");
      applyVersion(nowTx ? "tx" : "notx");
      try {
        localStorage.setItem(VKEY, nowTx ? "tx" : "notx");
      } catch (e) {}
      // recompute scroll positions since visible content height changed
      setActive();
      setProgress();
    });
  }

  /* ---------- init ---------- */
  setActive();
  setProgress();
  setToTop();
})();
