/* Sean Ellis PMF meter — SKILL.md §Metrics benchmark.
   ≥40% of activated users would be "very disappointed" without the product signals
   product-market fit. Below the bar: fix retention first, don't scale
   (the premature-scaling anti-pattern). Preset value is ILLUSTRATIVE.
   Exposes window.psTools.seanellis = { init, compute, clampPct, THRESHOLD }. */
(function () {
  "use strict";

  var THRESHOLD = 40;
  var BOOK = 42; // illustrative — just clears the bar

  function clampPct(str) {
    var v = parseFloat(str);
    if (isNaN(v)) return 0;
    return Math.max(0, Math.min(100, v));
  }

  // 12 significant digits: removes float noise (0.1 + 0.2) before a sum is rounded or compared.
  function clean(n) { return Number(n.toPrecision(12)); }

  // Pure: PMF read against the 40% bar.
  function compute(pct) {
    var pmf = pct >= THRESHOLD;
    // Below the bar, round down: 39.99 must not read as 40%.
    var tenths = pmf ? Math.round(pct * 10) : Math.min(THRESHOLD * 10 - 1, Math.floor(clean(pct * 10)));
    return {
      pct: pct,
      disp: (tenths / 10) + "%",
      pmf: pmf,
      fill: Math.max(0, Math.min(100, pct)),
      verdict: pmf
        ? "at or above the 40% bar — signals product-market fit"
        : "below the 40% bar — fix retention first, don't scale",
      cls: pmf ? "good" : "warn"
    };
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function rich(node, parts) {
    parts.forEach(function (p) {
      if (p[0] === "b") node.appendChild(el("b", null, p[1]));
      else if (p[0] === "em") node.appendChild(el("em", null, p[1]));
      else node.appendChild(document.createTextNode(p[1]));
    });
    return node;
  }

  function init(container) {
    var state = { pct: BOOK };
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Sean Ellis PMF meter"));
    head.appendChild(el("span", "tl-panel__formula", "≥ 40% “very disappointed”"));
    head.appendChild(el("span", "tl-illus", "illustrative starting value"));
    container.appendChild(head);
    container.appendChild(el("p", "tl-panel__note",
      "Survey activated users: how would you feel if you could no longer use the product? The share answering “very disappointed” is the probe."));

    var field = el("label", "tl-fieldrow");
    field.appendChild(el("span", null, "% “very disappointed”"));
    var input = document.createElement("input");
    input.type = "number"; input.className = "tl-input tl-input--num";
    input.value = String(state.pct); input.min = "0"; input.max = "100"; input.step = "1";
    input.setAttribute("inputmode", "decimal");
    input.setAttribute("aria-label", "Percent of activated users very disappointed (0 to 100)");
    input.addEventListener("input", function () { state.pct = clampPct(input.value); render(); });
    field.appendChild(input);
    container.appendChild(field);

    var big = el("div", "tl-bignum");
    var bigV = el("span", "tl-bignum__v");
    big.appendChild(bigV);
    var bigU = el("span", "tl-bignum__u", "very disappointed");
    big.appendChild(bigU);
    container.appendChild(big);

    // Meter with the 40% threshold marker.
    var meter = el("div", "tl-meter");
    var track = el("div", "tl-meter__track");
    var fill = el("div", "tl-meter__fill");
    var mark = el("div", "tl-meter__mark");
    mark.style.left = THRESHOLD + "%";
    track.appendChild(fill); track.appendChild(mark);
    meter.appendChild(track);
    var scale = el("div", "tl-meter__scale");
    scale.appendChild(el("span", null, "0%"));
    scale.appendChild(el("span", "tl-meter__marklabel", "40% PMF bar"));
    scale.appendChild(el("span", null, "100%"));
    meter.appendChild(scale);
    container.appendChild(meter);

    var verdict = el("p", "tl-verdict");
    verdict.setAttribute("aria-live", "polite");
    verdict.style.marginTop = "14px";
    container.appendChild(verdict);

    var trap = el("p", "tl-trap");
    rich(trap, [
      ["b", "Calibration trap: "],
      ["t", "below 40%, more acquisition just fills a leaky bucket — "],
      ["em", "fix retention first, don't scale"],
      ["t", ". The threshold is a directional benchmark, not a launch gate."]
    ]);
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Try the benchmark");
    preset.type = "button";
    preset.addEventListener("click", function () { state.pct = BOOK; input.value = String(BOOK); render(); });
    container.appendChild(preset);

    function render() {
      var out = compute(state.pct);
      bigV.textContent = out.disp;
      bigV.style.color = out.cls === "good" ? "#7fd8b8" : "#e08a72";
      fill.style.width = out.fill + "%";
      fill.style.background = out.cls === "good" ? "#7fd8b8" : "#e08a72";
      verdict.textContent = (out.pmf ? "✓ " : "⚠ ") + out.verdict;
      verdict.className = "tl-verdict " + (out.cls === "good" ? "tl-verdict--good" : "tl-verdict--warn");
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.seanellis = { init: init, compute: compute, clampPct: clampPct, THRESHOLD: THRESHOLD };
})();
