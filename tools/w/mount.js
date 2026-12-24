/* Shared widget bootstrap — used by the tools hub AND the embeds on guide pages.
   Mount each widget module into its section. Page-local: one failing tool never
   blocks the others, and a tool that cannot run shows a notice. */
(function () {
  "use strict";
  var INVALID = "⚠ A number field is blank or out of range. Correct it to see the result.";

  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  // A tool that cannot run says so on the page and in the console.
  function fail(m, notice, name, why) {
    if (window.console && console.error) console.error("tool failed to load:", name, why);
    if (!notice) return;
    var b = notice.querySelector("b");
    if (b) b.textContent = "This tool could not load.";
    m.textContent = "";
    m.classList.remove("tl-panel", "tl-panel--light");
    m.appendChild(notice);
  }

  // Shared guard for number fields: a blank or out-of-range field hides the
  // result (a blank is not a zero). When the reader leaves the field, an
  // out-of-range value is corrected in the field itself.
  function guard(m) {
    var fields = m.querySelectorAll('input[type="number"]');
    if (!fields.length) return;
    var status = document.createElement("p");
    status.className = "tl-blank";
    status.setAttribute("role", "status");
    m.insertBefore(status, m.querySelector(".tl-trap"));

    function check() {
      var bad = 0;
      each(fields, function (i) {
        var v = parseFloat(i.value);
        if (isFinite(v) && !(v < parseFloat(i.min)) && !(v > parseFloat(i.max))) i.removeAttribute("aria-invalid");
        else { i.setAttribute("aria-invalid", "true"); bad++; }
      });
      m.classList.toggle("is-incomplete", bad > 0);
      var text = bad ? INVALID : "";
      if (status.textContent !== text) status.textContent = text;
    }
    m.addEventListener("input", check);
    m.addEventListener("click", check); // a preset button fills the fields without an input event
    m.addEventListener("change", function (e) {
      var i = e.target, v = i && i.type === "number" ? parseFloat(i.value) : NaN;
      if (!isFinite(v)) return;
      var lo = parseFloat(i.min), hi = parseFloat(i.max), fixed = v;
      if (fixed < lo) fixed = lo;
      if (fixed > hi) fixed = hi;
      if (fixed === v) return;
      i.value = String(fixed);
      i.dispatchEvent(new Event("input", { bubbles: true }));
    });
    check();
  }

  function mountAll() {
    each(document.querySelectorAll(".tl-mount[data-tool]"), function (m) {
      if (m.getAttribute("data-tl-mounted") === "1") return; // idempotent
      var name = m.getAttribute("data-tool");
      var notice = m.querySelector(".tl-nojs");
      var mod = window.psTools && window.psTools[name];
      if (!mod || typeof mod.init !== "function") { fail(m, notice, name, "module missing"); return; }
      try { mod.init(m); guard(m); m.setAttribute("data-tl-mounted", "1"); }
      catch (e) { fail(m, notice, name, e); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll);
  else mountAll();
})();
