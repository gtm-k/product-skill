/* Shared widget bootstrap — used by the tools hub AND the embeds on guide pages.
   Mount each widget module into its section. Page-local: one failing tool never
   blocks the others, and a tool with no module keeps its no-JS notice. */
(function () {
  "use strict";
  function mountAll() {
    var mounts = document.querySelectorAll(".tl-mount[data-tool]");
    Array.prototype.forEach.call(mounts, function (m) {
      if (m.getAttribute("data-tl-mounted") === "1") return; // idempotent
      var name = m.getAttribute("data-tool");
      var mod = window.psTools && window.psTools[name];
      if (!mod || typeof mod.init !== "function") return; // leave the notice
      try { mod.init(m); m.setAttribute("data-tl-mounted", "1"); }
      catch (e) { if (window.console && console.error) console.error("tool init failed:", name, e); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll);
  else mountAll();
})();
