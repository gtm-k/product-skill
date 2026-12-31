/* Sean Ellis PMF meter — SKILL.md §Metrics benchmark.
   ≥40% of activated, recently active users (Superhuman: 2+ uses in two weeks)
   "very disappointed" without the product signals product-market fit. The number of
   answers sets the 95% range (Wilson interval): 16 of 40 is 40%, but fits a true
   26-55%. Below the bar: fix retention first, don't scale (the premature-scaling
   anti-pattern). Preset values are ILLUSTRATIVE.
   Exposes window.psTools.seanellis = { init, compute, clampPct, clampN, THRESHOLD, BOOK }. */
(function () {
  "use strict";

  var THRESHOLD = 40;
  var Z = 1.96;                      // 95%
  var BOOK = { pct: 40, n: 40 };     // 16 of 40 — on the bar, but the range reaches far below it
  var COLOR = { good: "#7fd8b8", warn: "#e08a72", accent: "#a78bfa", park: "rgba(240,235,224,.5)" };

  function clampPct(str) {
    var v = parseFloat(str);
    if (isNaN(v)) return 0;
    return Math.max(0, Math.min(100, v));
  }
  // Answers are whole: 40.5 counts as 40.
  function clampN(str) {
    var v = parseFloat(str);
    return isNaN(v) ? 0 : Math.max(0, Math.floor(v));
  }

  // 12 significant digits: removes float noise (0.1 + 0.2) before a sum is rounded or compared.
  function clean(n) { return Number(n.toPrecision(12)); }

  // One decimal. Below the bar, round down: 39.99 must not read as 40%.
  function fmtPct(v) {
    var tenths = v >= THRESHOLD ? Math.round(v * 10) : Math.min(THRESHOLD * 10 - 1, Math.floor(clean(v * 10)));
    return (tenths / 10) + "%";
  }

  // 95% Wilson interval for a share of pct percent in n answers, in percent.
  function wilson(pct, n) {
    var p = pct / 100, z2 = Z * Z, d = 1 + z2 / n;
    var mid = (p + z2 / (2 * n)) / d;
    var half = Z * Math.sqrt(p * (1 - p) / n + z2 / (4 * n * n)) / d;
    return { lo: Math.max(0, clean((mid - half) * 100)), hi: Math.min(100, clean((mid + half) * 100)) };
  }

  // Whole percents, unless rounding would move an end across the bar or leave the percentage outside.
  function fmtRange(r, pct) {
    var lo = Math.round(r.lo), hi = Math.round(r.hi);
    var whole = lo <= pct && hi >= pct && (lo < THRESHOLD) === (r.lo < THRESHOLD) && (hi < THRESHOLD) === (r.hi < THRESHOLD);
    if (whole) return lo + "%–" + hi + "%";
    var a = fmtPct(r.lo), b = fmtPct(r.hi);
    // very small shares: more decimals, so that the entered percentage stays inside
    if (parseFloat(a) > pct || parseFloat(b) < pct) { a = Math.floor(clean(r.lo * 1e4)) / 1e4 + "%"; b = Math.ceil(clean(r.hi * 1e4)) / 1e4 + "%"; }
    return a + "–" + b;
  }

  // Pure: PMF read against the 40% bar. s = { pct, n }; a bare number is a percentage without a number of answers.
  function compute(s) {
    if (typeof s === "number") s = { pct: s, n: 0 };
    var pmf = s.pct >= THRESHOLD;
    var r = s.n > 0 ? wilson(s.pct, s.n) : null;
    var range = r ? fmtRange(r, s.pct) : null;
    var disp = fmtPct(s.pct);
    // the percentage must not stand outside its own range
    if (range && (parseFloat(disp) < parseFloat(range) || parseFloat(disp) > parseFloat(range.split("–")[1]))) disp = Math.floor(clean(s.pct * 1e4)) / 1e4 + "%";
    var verdict, cls;
    if (!r) {
      verdict = "add the number of answers — the percentage alone gives no verdict"; cls = "park";
    } else if (pmf && r.lo >= THRESHOLD) {
      verdict = "at or above the 40% bar, and so is the whole 95% range (" + range + ") — signals product-market fit"; cls = "good";
    } else if (pmf) {
      verdict = "at or above the 40% bar — a signal of product-market fit, but not a firm one: the 95% range (" + range + ") still reaches below 40%"; cls = "accent";
    } else {
      verdict = "below the 40% bar — fix retention first, don't scale" +
        (r.hi >= THRESHOLD ? "; the 95% range (" + range + ") still reaches the bar" : ""); cls = "warn";
    }
    return {
      pct: s.pct,
      n: s.n,
      disp: disp,
      pmf: pmf,
      fill: Math.max(0, Math.min(100, s.pct)),
      lo: r ? r.lo : null,
      hi: r ? r.hi : null,
      range: range,
      verdict: verdict,
      cls: cls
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
    var state = { pct: BOOK.pct, n: BOOK.n };
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Sean Ellis PMF meter"));
    head.appendChild(el("span", "tl-panel__formula", "≥ 40% “very disappointed”"));
    head.appendChild(el("span", "tl-illus", "illustrative example"));
    container.appendChild(head);
    container.appendChild(el("p", "tl-panel__note",
      "Survey activated, recently active users (Superhuman: 2+ uses in two weeks): how would you feel if you could no longer use the product? The share answering “very disappointed” is the probe. The 95% range (Wilson interval) shows which true shares fit that number of answers."));

    function numField(labelText, ariaLabel, value, min, onInput) {
      var row = el("label", "tl-fieldrow");
      row.appendChild(el("span", null, labelText));
      var input = document.createElement("input");
      input.type = "number"; input.className = "tl-input tl-input--num";
      input.value = String(value); input.min = String(min); input.step = "1";
      input.setAttribute("inputmode", "decimal");
      input.setAttribute("aria-label", ariaLabel);
      input.addEventListener("input", function () { onInput(input.value); render(); });
      row.appendChild(input);
      row._input = input;
      return row;
    }
    var pctField = numField("% “very disappointed”", "Percent of activated, recently active users very disappointed (0 to 100)",
      state.pct, 0, function (v) { state.pct = clampPct(v); });
    pctField._input.max = "100";
    container.appendChild(pctField);
    var nField = numField("Number of answers", "Number of answers (1 or more)",
      state.n, 1, function (v) { state.n = clampN(v); });
    container.appendChild(nField);

    var big = el("div", "tl-bignum");
    var bigV = el("span", "tl-bignum__v");
    big.appendChild(bigV);
    var bigU = el("span", "tl-bignum__u", "very disappointed");
    big.appendChild(bigU);
    var bigR = el("span", "tl-bignum__r");
    big.appendChild(bigR);
    container.appendChild(big);

    // Meter with the 40% threshold marker; the bracket under it is the 95% range.
    var meter = el("div", "tl-meter");
    var track = el("div", "tl-meter__track");
    var fill = el("div", "tl-meter__fill");
    var mark = el("div", "tl-meter__mark");
    mark.style.left = THRESHOLD + "%";
    track.appendChild(fill); track.appendChild(mark);
    meter.appendChild(track);
    var ci = el("div", "tl-meter__ci");
    var ciBar = el("div", "tl-meter__cibar");
    var ciMark = el("div", "tl-meter__mark");
    ciMark.style.left = THRESHOLD + "%";
    ci.appendChild(ciBar); ci.appendChild(ciMark);
    meter.appendChild(ci);
    var scale = el("div", "tl-meter__scale");
    scale.appendChild(el("span", null, "0%"));
    var markLabel = el("span", "tl-meter__marklabel", "40% PMF bar");
    markLabel.style.left = THRESHOLD + "%";
    scale.appendChild(markLabel);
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
      ["t", ". The threshold is a directional benchmark, not a launch gate. State the segment and the number of answers with the result."]
    ]);
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Reset to the example");
    preset.type = "button";
    preset.addEventListener("click", function () {
      state.pct = BOOK.pct; state.n = BOOK.n;
      pctField._input.value = String(state.pct); nField._input.value = String(state.n);
      render();
    });
    container.appendChild(preset);

    function render() {
      var out = compute(state);
      bigV.textContent = out.disp;
      bigV.style.color = COLOR[out.cls];
      bigR.textContent = out.range ? "95% range " + out.range : "";
      fill.style.width = out.fill + "%";
      fill.style.background = COLOR[out.cls];
      ciBar.style.display = out.range ? "" : "none";
      ciBar.style.left = (out.lo || 0) + "%";
      ciBar.style.width = ((out.hi || 0) - (out.lo || 0)) + "%";
      verdict.textContent = (out.cls === "good" ? "✓ " : out.cls === "warn" ? "⚠ " : "· ") + out.verdict;
      verdict.className = "tl-verdict" + (out.cls === "good" ? " tl-verdict--good" : out.cls === "warn" ? " tl-verdict--warn" : out.cls === "accent" ? " tl-verdict--accent" : "");
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.seanellis = { init: init, compute: compute, clampPct: clampPct, clampN: clampN, THRESHOLD: THRESHOLD, BOOK: BOOK };
})();
