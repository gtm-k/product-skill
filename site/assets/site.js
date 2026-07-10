/* ============================================================
   product-skill · field guide v2 — shared behaviour
   Vanilla JS. Progressive enhancement ONLY: every byte of
   content renders without this file. GSAP just adds motion.
   Ported from the live landing page's reveal + failsafe system.
   ============================================================ */
(function () {
  "use strict";

  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Scroll-spy rail + top progress bar ---------------- */
  function initRail() {
    var fill = document.querySelector("[data-progress-fill]");
    var items = Array.prototype.slice.call(document.querySelectorAll(".ps-rail__item"));
    var sections = items
      .map(function (it) {
        return {
          item: it,
          el: document.querySelector('[data-screen-label="' + it.dataset.target + '"]')
        };
      })
      .filter(function (s) { return s.el; });

    var ticking = false;
    function update() {
      ticking = false;
      var st = window.scrollY || document.documentElement.scrollTop || 0;
      var h = (document.documentElement.scrollHeight - window.innerHeight) || 1;
      if (fill) fill.style.width = Math.max(0, Math.min(100, (st / h) * 100)) + "%";
      var mark = window.innerHeight * 0.4;
      var active = sections.length ? sections[0].item : null;
      sections.forEach(function (s) {
        if (s.el.getBoundingClientRect().top <= mark) active = s.item;
      });
      items.forEach(function (it) { it.classList.toggle("active", it === active); });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        (window.requestAnimationFrame ? requestAnimationFrame(update) : setTimeout(update, 16));
      }
    }, { passive: true });

    // rail dots + any in-page hash link scroll smoothly to their section
    items.forEach(function (it) {
      it.addEventListener("click", function () {
        var el = document.querySelector('[data-screen-label="' + it.dataset.target + '"]');
        if (!el) return;
        var top =
          el.getBoundingClientRect().top +
          (window.scrollY || document.documentElement.scrollTop || 0) - 8;
        window.scrollTo({ top: top, behavior: prefersReduced ? "auto" : "smooth" });
      });
    });

    update();
  }

  /* ---- GSAP reveal system (enhancement) ------------------ */
  function initReveal(tries) {
    if (prefersReduced) return; // content already fully visible
    // Headless / automation (Playwright, screenshot crawlers) must never see a
    // half-revealed page — leave all content visible, skip the hide entirely.
    // This is the guard that stops a blank-looking capture from shipping.
    if (navigator.webdriver) return;
    var g = window.gsap;
    if (!g) {
      if ((tries || 0) > 60) return; // give up quietly — content stays visible
      return setTimeout(function () { initReveal((tries || 0) + 1); }, 60);
    }
    var q = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
    document.documentElement.classList.add("anim");

    // Single reveal with a synchronous failsafe: force the end state even if
    // the rAF ticker is frozen (backgrounded tab / headless screenshot), so
    // content is never left blank.
    function make(el, fromV, toV, dur, delay) {
      dur = dur || 0.7; delay = delay || 0;
      var clean = Object.assign({}, toV); delete clean.ease;
      g.set(el, fromV);
      var tw = g.to(el, Object.assign({ duration: dur, delay: delay, ease: "power3.out", paused: true }, toV));
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            io.disconnect();
            tw.play();
            setTimeout(function () { g.set(el, clean); }, (dur + delay) * 1000 + 700);
          }
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -6% 0px" });
      io.observe(el);
    }

    function makeStagger(grp, fromV, toV, dur, stag) {
      dur = dur || 0.6; stag = stag || 0.07;
      var kids = Array.prototype.slice.call(grp.children);
      if (!kids.length) return;
      g.set(kids, fromV);
      var tw = g.to(kids, Object.assign({ duration: dur, ease: "power3.out", stagger: stag, paused: true }, toV));
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            io.disconnect();
            tw.play();
            setTimeout(function () { g.set(kids, toV); }, dur * 1000 + kids.length * stag * 1000 + 700);
          }
        });
      }, { threshold: 0.04, rootMargin: "0px 0px -4% 0px" });
      io.observe(grp);
    }

    // hero headline lines
    q("[data-hero-line]").forEach(function (el, i) {
      make(el, { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0.95, 0.1 + 0.12 * i);
    });
    // generic reveals (skip those handled by a stagger parent)
    q("[data-reveal]").forEach(function (el) {
      if (!el.closest("[data-stagger]")) make(el, { opacity: 0, y: 26 }, { opacity: 1, y: 0 }, 0.75);
    });
    // staggered groups — the signature cascade (sector cards, tell→fix wall, switchboard rows)
    q("[data-stagger]").forEach(function (grp) {
      var from = { opacity: 0, y: 30 };
      if (grp.dataset.stagger === "scale") from = { opacity: 0, scale: 0.92, transformOrigin: "center" };
      if (grp.dataset.stagger === "left") from = { opacity: 0, x: -22 };
      makeStagger(grp, from, { opacity: 1, y: 0, x: 0, scale: 1 }, 0.6, 0.08);
    });
    // horizontal draw lines (switchboard connectors)
    q("[data-draw]").forEach(function (el) {
      make(el, { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center" }, 0.9);
    });

    // Sweep failsafe — force the end-state on any element still hidden, so
    // content is NEVER left blank if IO/rAF can't run (backgrounded tab,
    // headless capture, slow observer). When force=true it reveals every
    // element regardless of scroll position; otherwise only in-view ones,
    // so a scrolling reader keeps the reveal animation.
    function vis(el, m) {
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      return r.top < vh * (m || 1.1) && r.bottom > -60;
    }
    function showIfHidden(el) {
      if (parseFloat(getComputedStyle(el).opacity) < 0.04)
        g.set(el, { opacity: 1, y: 0, x: 0, yPercent: 0, scale: 1 });
    }
    function sweep(force) {
      q("[data-reveal],[data-hero-line]").forEach(function (el) {
        if (force || vis(el)) showIfHidden(el);
      });
      q("[data-stagger]").forEach(function (grp) {
        if (force || vis(grp))
          Array.prototype.slice.call(grp.children).forEach(showIfHidden);
      });
      q("[data-draw]").forEach(function (el) {
        if (force || vis(el)) g.set(el, { scaleX: 1 });
      });
    }
    setTimeout(function () { sweep(false); }, 1400);   // in-view stragglers
    setTimeout(function () { sweep(true); }, 2600);     // HARD CAP: reveal everything
    window.addEventListener("scroll", function () {
      clearTimeout(window.__psSweep); window.__psSweep = setTimeout(function () { sweep(false); }, 200);
    }, { passive: true });
    document.addEventListener("visibilitychange", function () {
      // a tab going hidden may be a capture — reveal all so it can't blank
      setTimeout(function () { sweep(true); }, 60);
    });
  }

  /* ---- Cmd-K search stub (reads search-index.json) ------- */
  function initSearch() {
    var overlay = document.querySelector("[data-search]");
    if (!overlay) return;
    var input = overlay.querySelector("[data-search-input]");
    var results = overlay.querySelector("[data-search-results]");
    var index = null, loaded = false;

    function open() {
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      if (input) { input.value = ""; input.focus(); }
      ensureIndex();
      render("");
    }
    function close() {
      overlay.hidden = true;
      document.body.style.overflow = "";
    }
    function ensureIndex() {
      if (loaded) return;
      loaded = true;
      // The reference index ships in a later phase; degrade honestly if absent.
      var base = overlay.getAttribute("data-search-src") || "search-index.json";
      fetch(base)
        .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
        .then(function (data) { index = data; render(input ? input.value : ""); })
        .catch(function () { index = null; });
    }
    function esc(s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }
    function render(qStr) {
      if (!results) return;
      if (!index) {
        results.innerHTML =
          '<p class="ps-search__empty">Full search arrives with the Reference index. ' +
          "For now, browse the Field Guide from the top nav.</p>";
        return;
      }
      var term = (qStr || "").trim().toLowerCase();
      var hits = index.filter(function (e) {
        return !term ||
          (e.name && e.name.toLowerCase().indexOf(term) > -1) ||
          (e.oneliner && e.oneliner.toLowerCase().indexOf(term) > -1) ||
          (e.tags && String(e.tags).toLowerCase().indexOf(term) > -1);
      }).slice(0, 12);
      results.innerHTML = hits.length
        ? hits.map(function (e) {
            return '<a class="ps-search__hit" href="' + esc(e.url) + '">' +
              "<strong>" + esc(e.name) + "</strong><span>" + esc(e.oneliner || "") + "</span></a>";
          }).join("")
        : '<p class="ps-search__empty">No match for &ldquo;' + esc(term) + '&rdquo;.</p>';
    }

    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        overlay.hidden ? open() : close();
      } else if (e.key === "Escape" && !overlay.hidden) {
        close();
      }
    });
    if (input) input.addEventListener("input", function () { render(input.value); });
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    var trigger = document.querySelector("[data-search-open]");
    if (trigger) trigger.addEventListener("click", open);
  }

  function boot() {
    try { document.documentElement.lang = document.documentElement.lang || "en"; } catch (e) {}
    initRail();
    initReveal(0);
    initSearch();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
