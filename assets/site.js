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

    // Rail entries are real in-page anchors (href="#id"), so hash navigation
    // works with JS disabled. This click handler is the enhancement: a
    // sticky-header-aware smooth scroll that keeps the URL hash in sync.
    items.forEach(function (it) {
      it.addEventListener("click", function (e) {
        var el = document.querySelector('[data-screen-label="' + it.dataset.target + '"]');
        if (!el) return; // no match — let the native anchor jump handle it
        e.preventDefault();
        var header = document.querySelector(".ps-header");
        var off = (header ? header.offsetHeight : 0) + 8;
        var top =
          el.getBoundingClientRect().top +
          (window.scrollY || document.documentElement.scrollTop || 0) - off;
        window.scrollTo({ top: top, behavior: prefersReduced ? "auto" : "smooth" });
        var href = it.getAttribute("href");
        if (href && history.replaceState) history.replaceState(null, "", href);
      });
    });

    update();
  }

  /* ---- GSAP reveal system (enhancement) ------------------ */
  function initReveal(tries) {
    if (prefersReduced) return; // content already fully visible
    // Headless / automation (Playwright, screenshot crawlers) must never see a
    // half-revealed page — leave all content visible, skip the hide entirely.
    if (navigator.webdriver) return;
    var g = window.gsap;
    if (!g) {
      if ((tries || 0) > 60) return; // give up quietly — content stays visible
      return setTimeout(function () { initReveal((tries || 0) + 1); }, 60);
    }
    var q = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

    // Force every reveal target to its visible end-state and drop inline hides.
    // The catch-all recovery if anything in the reveal setup below throws.
    // Native styles only: the animation library may be the part that failed.
    function forceAllVisible() {
      var els = q("[data-reveal],[data-hero-line],[data-draw]");
      q("[data-stagger]").forEach(function (grp) {
        els = els.concat(Array.prototype.slice.call(grp.children));
      });
      els.forEach(function (el) { el.style.opacity = "1"; el.style.transform = "none"; });
    }

    // (a) Feature-detect IntersectionObserver BEFORE touching html.anim or
    // calling any hiding gsap.set. Without IO we cannot drive scroll reveals,
    // so skip all animation and leave the page fully visible — html.anim is
    // never added, so the CSS hide rule never applies.
    if (!window.IntersectionObserver) return;

    try {
      document.documentElement.classList.add("anim");

      // Single reveal with a synchronous failsafe: force the end state even if
      // the rAF ticker is frozen (backgrounded tab / headless screenshot).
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

      // Sweep failsafe — force the end-state on any element still hidden, so
      // content is NEVER left blank if IO/rAF can't run (backgrounded tab,
      // headless capture, slow observer). force=true reveals everything
      // regardless of scroll position; otherwise only in-view ones, so a
      // scrolling reader keeps the reveal animation.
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

      // (b) Register the hard-cap reveal timers BEFORE any per-element observer
      // setup, so the force-reveal still fires even if the setup below throws.
      setTimeout(function () { sweep(false); }, 1400);   // in-view stragglers
      setTimeout(function () { sweep(true); }, 2600);     // HARD CAP: reveal everything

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

      window.addEventListener("scroll", function () {
        clearTimeout(window.__psSweep); window.__psSweep = setTimeout(function () { sweep(false); }, 200);
      }, { passive: true });
      document.addEventListener("visibilitychange", function () {
        // a tab going hidden may be a capture — reveal all so it can't blank
        setTimeout(function () { sweep(true); }, 60);
      });
    } catch (err) {
      // (c) Any failure in reveal setup → drop the hide class and un-hide all
      // content, so a thrown error can never leave the page blank.
      if (window.console) console.error("Reveal setup failed:", err);
      document.documentElement.classList.remove("anim");
      forceAllVisible();
    }
  }

  /* ---- Cmd-K search stub (reads search-index.json) ------- */
  function initSearch() {
    var overlay = document.querySelector("[data-search]");
    if (!overlay) return;
    var input = overlay.querySelector("[data-search-input]");
    var results = overlay.querySelector("[data-search-results]");
    var closeBtn = overlay.querySelector("[data-search-close]");
    var index = null, loaded = false, opener = null;

    // Result targets are attacker-influenced (they come from a fetched JSON
    // index), so gate every url: allow same-origin relative paths, or
    // same-origin https absolutes; reject schemes like javascript:/data: and
    // any cross-origin or protocol-relative target.
    function safeUrl(raw) {
      var s = String(raw == null ? "" : raw).trim();
      if (!s) return null;
      var hasScheme = /^[a-z][a-z0-9+.\-]*:/i.test(s);
      var protocolRelative = s.slice(0, 2) === "//";
      try {
        var u = new URL(s, window.location.href);
        if (u.origin !== window.location.origin) return null;
        if (hasScheme || protocolRelative) {
          return u.protocol === "https:" ? u.href : null;
        }
        return s; // relative path that resolves same-origin — keep it relative
      } catch (e) {
        return null;
      }
    }

    function emptyMsg(text) {
      var p = document.createElement("p");
      p.className = "ps-search__empty";
      p.textContent = text;
      return p;
    }
    function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

    function open() {
      opener = document.activeElement;
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      if (input) { input.value = ""; input.focus(); }
      ensureIndex();
      render("");
    }
    function close() {
      overlay.hidden = true;
      document.body.style.overflow = "";
      if (opener && typeof opener.focus === "function") {
        try { opener.focus(); } catch (e) {}
      }
      opener = null;
    }
    // Index urls are site-root-relative; the src attribute tells us where
    // root is from this page ("../../search-index.json" → prefix "../../").
    // render() needs prefix too, so both live in this outer scope.
    var base = overlay.getAttribute("data-search-src") || "search-index.json";
    var prefix = base.replace(/[^\/]*$/, "");
    var failed = false;
    function str(v) { return typeof v === "string" ? v.trim() : ""; }
    function ensureIndex() {
      if (loaded) return;
      loaded = true;
      failed = false;
      fetch(base)
        .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
        .then(function (data) {
          // Check each entry once, here: render() then only sees strings and safe links.
          var all = Array.isArray(data) ? data : [], usable = [];
          all.forEach(function (e) {
            var name = str(e && e.name), url = str(e && e.url);
            var href = url && safeUrl(url) && safeUrl(prefix + url);
            if (name && href) usable.push({ name: name, href: href, oneliner: str(e.oneliner), tags: str(e.tags) });
          });
          if (!usable.length) throw new Error("the index has no usable entries");
          if (usable.length < all.length && window.console) {
            console.error("Search index: skipped " + (all.length - usable.length) + " malformed entries");
          }
          index = usable;
        })
        .catch(function (err) {
          // Load failures only: allow a retry on the next open, and say so.
          failed = true; loaded = false;
          if (window.console) console.error("Search index failed to load:", err);
        })
        // Outside the catch, so a render error reaches the console.
        .then(function () { render(input ? input.value : ""); });
    }
    function render(qStr) {
      if (!results) return;
      clear(results);
      if (!index) {
        results.appendChild(emptyMsg(
          failed
            ? "Search could not load. Close and reopen it to try again, or browse the Field Guide or Reference from the top nav."
            : "Loading search…"));
        return;
      }
      // Search word by word, so "how do I say no" finds an entry that holds the
      // words in another order. A word in the name counts more than one in the text.
      var term = (qStr || "").trim().toLowerCase();
      var STOP = " a an the of to in on for and or is are be do does did i my me we our you your it this that how what when why who which with can should ";
      var all = term.split(/[^a-z0-9%&+.\-\u00c0-\uffff]+/).filter(Boolean);
      var words = all.filter(function (w) { return STOP.indexOf(" " + w + " ") < 0; });
      if (!words.length) words = all;
      var scored = index.map(function (e, i) {
        var name = e.name.toLowerCase(), rest = (e.oneliner + "\n" + e.tags).toLowerCase();
        var found = 0, score = 0;
        words.forEach(function (w) {
          var inName = name.indexOf(w) > -1;
          if (inName || rest.indexOf(w) > -1) { found += 1; score += inName ? 3 : 1; }
        });
        if (term && name.indexOf(term) > -1) score += 10;
        return { e: e, i: i, found: found, score: score };
      });
      var full = scored.filter(function (s) { return s.found === words.length; });
      // No entry holds every word: show the ones that hold most of them.
      var pool = full.length ? full : scored.filter(function (s) { return s.found >= Math.max(1, Math.ceil(words.length / 2)); });
      var hits = pool.sort(function (a, b) { return b.score - a.score || a.i - b.i; })
        .slice(0, 12).map(function (s) { return s.e; });

      // Build result nodes with DOM APIs + textContent (never an HTML string),
      // so index text can't inject markup.
      hits.forEach(function (e) {
        var a = document.createElement("a");
        a.className = "ps-search__hit";
        a.setAttribute("href", e.href);
        // A result can point at a section of this same page: close the dialog, or
        // it stays open over the section with the page scroll locked.
        a.addEventListener("click", function (ev) {
          if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return; // opens elsewhere
          opener = null;
          close();
        });
        var strong = document.createElement("strong");
        strong.textContent = e.name;
        var span = document.createElement("span");
        span.textContent = e.oneliner;
        a.appendChild(strong);
        a.appendChild(span);
        results.appendChild(a);
      });

      if (!results.firstChild) {
        results.appendChild(emptyMsg(
          term ? "No match for “" + term + "”." : "No entries yet."));
      }
    }

    // Visible focusable controls inside the dialog, in DOM order.
    function focusables() {
      return Array.prototype.slice.call(
        overlay.querySelectorAll('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return el.offsetParent !== null; });
    }

    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        overlay.hidden ? open() : close();
      } else if (e.key === "Escape" && !overlay.hidden) {
        close();
      }
    });
    // Trap Tab / Shift+Tab within the dialog while it is open.
    overlay.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || overlay.hidden) return;
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    if (input) input.addEventListener("input", function () { render(input.value); });
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    if (closeBtn) closeBtn.addEventListener("click", close);
    var trigger = document.querySelector("[data-search-open]");
    if (trigger) trigger.addEventListener("click", open);
  }

  /* ---- Wide tables on small screens ----------------------- */
  // Every wide table or chart sits in its own scroll box. When the content is
  // wider than the box, say so above it, and let the keyboard reach the box.
  function initWideTables() {
    var seen = {};
    var boxes = Array.prototype.slice.call(
      document.querySelectorAll('[class$="tablewrap"], .pp-triwrap, .pg-career-matrix__wrap, .tl-scroll, .ps-widechart')
    ).filter(function (box) {
      if (box.hasAttribute("data-wide")) return false; // seen in the first run
      box.setAttribute("data-wide", "");
      return true;
    }).map(function (box) {
      var what = box.querySelector("table") ? "table" : "chart";
      var hint = document.createElement("div");
      hint.className = "ps-swipe";
      hint.setAttribute("aria-hidden", "true");
      hint.textContent = "Scroll for the whole " + what + " \u2192";
      hint.hidden = true;
      box.parentNode.insertBefore(hint, box);
      // Name: the author's own, else the nearest heading before the box.
      var name = box.getAttribute("data-scroll-name");
      if (!name) {
        var scope = box.closest("article, section") || document;
        scope.querySelectorAll("h2, h3, h4").forEach(function (h) {
          if (h.compareDocumentPosition(box) & Node.DOCUMENT_POSITION_FOLLOWING) name = h.textContent.trim();
        });
        name = name || "Wide " + what;
      }
      seen[name] = (seen[name] || 0) + 1;
      if (seen[name] > 1) name += " (" + seen[name] + ")";
      return { box: box, hint: hint, name: name, own: box.hasAttribute("aria-label") };
    });
    if (!boxes.length) return;
    function update() {
      boxes.forEach(function (b) {
        var wide = b.box.clientWidth > 0 && b.box.scrollWidth > b.box.clientWidth + 1; // 1: rounding
        b.hint.hidden = !wide;
        if (b.own) return; // the page already names this box
        if (wide) {
          b.box.tabIndex = 0;
          b.box.setAttribute("role", "region");
          b.box.setAttribute("aria-label", b.name + ", scroll sideways");
        } else {
          b.box.removeAttribute("tabindex");
          b.box.removeAttribute("role");
          b.box.removeAttribute("aria-label");
        }
      });
    }
    update();
    window.addEventListener("load", update);
    window.addEventListener("resize", update);
    document.addEventListener("toggle", update, true); // tables inside <details>
  }

  function boot() {
    try { document.documentElement.lang = document.documentElement.lang || "en"; } catch (e) {}
    initRail();
    initReveal(0);
    initSearch();
    initWideTables();
    window.addEventListener("load", initWideTables); // calculators mount later
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
