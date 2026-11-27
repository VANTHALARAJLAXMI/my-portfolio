/* =====================================================
   Vanthala Rajlaxmi – Portfolio
   EDIT THIS CONFIG to add your real links.
   Leave a value as "" and that button stays hidden.
   ===================================================== */
const CONFIG = {
  social: {
    github: "https://github.com/VANTHALARAJLAXMI",
    linkedin: ""   // e.g. "https://www.linkedin.com/in/your-id"
  },
  repos: {
    northline: "", // GitHub repo URL for Northline
    itda: "",      // GitHub repo URL for ITDA Paderu portal
    aiquest: "",   // GitHub repo URL for AI Quest
    aarogya: "https://github.com/VANTHALARAJLAXMI/Aarogya-Drishti"
  },
  // Optional: paste a Formspree / Netlify / any form endpoint URL here.
  // If empty, the form opens the visitor's email app addressed to you.
  formEndpoint: "",
  email: "rajlaxmi112k@gmail.com"
};

(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement;

  /* ---------- Config-driven links ---------- */
  $$("[data-social]").forEach(function (a) {
    var url = CONFIG.social[a.getAttribute("data-social")];
    if (url) { a.href = url; a.hidden = false; }
  });
  $$("[data-repo]").forEach(function (a) {
    var url = CONFIG.repos[a.getAttribute("data-repo")];
    if (url) { a.href = url; a.hidden = false; }
  });

  /* ---------- Theme toggle ---------- */
  var themeBtn = $("#theme-toggle");
  function syncThemeBtn() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncThemeBtn();
  });
  syncThemeBtn();

  /* ---------- Mobile navigation ---------- */
  var menuBtn = $("#menu-btn"), links = $("#nav-links");
  function setMenu(open) {
    links.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
  $$("a", links).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && links.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (links.classList.contains("open") && !links.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });

  /* ---------- Header state, progress bar, active link ---------- */
  var header = $("#header"), bar = $("#progress");
  var sections = $$("main section[id]");
  var navAnchors = $$("a", links);
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle("scrolled", y > 20);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    var current = "";
    sections.forEach(function (s) { if (s.offsetTop - 140 <= y) current = s.id; });
    navAnchors.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + current;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Project filters ---------- */
  var fBtns = $$(".chip-btn"), cards = $$(".project"), status = $("#filter-status"), empty = $("#empty");
  fBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter"), shown = 0;
      fBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      cards.forEach(function (c) {
        var match = f === "all" || c.getAttribute("data-cat").split(" ").indexOf(f) > -1;
        c.classList.toggle("hide", !match);
        c.classList.remove("pop");
        if (match) { shown++; void c.offsetWidth; c.classList.add("pop"); }
      });
      empty.hidden = shown !== 0;
      status.textContent = "Showing " + shown + " project" + (shown === 1 ? "" : "s") + (f === "all" ? "" : " in " + btn.textContent);
    });
  });

  /* ---------- Contact form validation ---------- */
  var form = $("#contact-form"), statusEl = $("#form-status"), submitBtn = $("#submit-btn");
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var rules = {
    name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters)."; },
    email: function (v) { return emailRe.test(v.trim()) ? "" : "Please enter a valid email address."; },
    message: function (v) { return v.trim().length >= 10 ? "" : "Please write a message of at least 10 characters."; }
  };
  function check(field) {
    var input = form.elements[field], msg = rules[field](input.value);
    var wrap = input.closest(".field");
    wrap.classList.toggle("invalid", !!msg);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    $("#" + field + "-err").textContent = msg;
    return !msg;
  }
  Object.keys(rules).forEach(function (f) {
    form.elements[f].addEventListener("blur", function () { check(f); });
    form.elements[f].addEventListener("input", function () {
      if (form.elements[f].closest(".field").classList.contains("invalid")) check(f);
    });
  });
  function setStatus(text, cls) { statusEl.textContent = text; statusEl.className = "form-status " + (cls || ""); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.elements.website.value) return; // honeypot: bots only
    var firstBad = null;
    Object.keys(rules).forEach(function (f) { if (!check(f) && !firstBad) firstBad = form.elements[f]; });
    if (firstBad) { firstBad.focus(); setStatus("Please fix the highlighted fields.", "bad"); return; }

    var data = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      subject: form.elements.subject.value.trim() || "Portfolio enquiry from " + form.elements.name.value.trim(),
      message: form.elements.message.value.trim()
    };

    if (CONFIG.formEndpoint) {
      submitBtn.disabled = true; setStatus("Sending…");
      fetch(CONFIG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      }).then(function (r) {
        if (!r.ok) throw new Error("bad status");
        form.reset(); setStatus("Thank you! Your message has been sent. I’ll reply soon.", "ok");
      }).catch(function () {
        setStatus("Sorry, something went wrong. Please email me directly at " + CONFIG.email + ".", "bad");
      }).then(function () { submitBtn.disabled = false; });
    } else {
      var body = data.message + "\n\n— " + data.name + " (" + data.email + ")";
      window.location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(data.subject) + "&body=" + encodeURIComponent(body);
      setStatus("Opening your email app… If nothing opens, write to " + CONFIG.email + ".", "ok");
    }
  });

  /* ---------- Live clock + time-of-day greeting (Asia/Kolkata) ---------- */
  var clockEl = $("#live-clock"), greetEl = $("#greet");
  function kolkataParts() {
    var now = new Date();
    var time = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: false
    }).format(now);
    var hour = Number(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", hour: "numeric", hour12: false
    }).format(now));
    return { time: time, hour: hour };
  }
  function tickClock() {
    var parts = kolkataParts();
    if (clockEl) clockEl.textContent = parts.time;
    if (greetEl) {
      var greet = parts.hour < 12 ? "Good morning" : parts.hour < 17 ? "Good afternoon" : "Good evening";
      if (greetEl.textContent !== greet) greetEl.textContent = greet;
    }
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------- Resume download ----------
     Opening index.html as a file (file://) cannot fetch the PDF, and a normal
     link changes the address bar to the PDF path. Save a copy instead. */
  function saveResume(blob) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "Raji_Resume_with_Aarogya_Drishti.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }
  function resumeFromEmbedded() {
    var b64 = window.RESUME_PDF_BASE64;
    if (!b64) return null;
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: "application/pdf" });
  }
  var resumeLink = $("#resume-download");
  if (resumeLink) {
    resumeLink.addEventListener("click", function (e) {
      e.preventDefault();
      if (location.protocol === "file:") {
        var localCopy = resumeFromEmbedded();
        if (localCopy) saveResume(localCopy);
        return;
      }
      fetch(resumeLink.getAttribute("href")).then(function (r) {
        if (!r.ok) throw new Error("missing");
        return r.blob();
      }).then(function (blob) {
        saveResume(new Blob([blob], { type: "application/pdf" }));
      }).catch(function () {
        var embedded = resumeFromEmbedded();
        if (embedded) saveResume(embedded);
      });
    });
  }

  /* ---------- Misc ---------- */
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
