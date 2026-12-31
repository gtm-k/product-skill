/* Quick Ratio + retention bands — SKILL.md §Metrics growth accounting.
   Quick Ratio = (new + resurrected) ÷ churned MAU — below 1 you leak faster
   than you fill. Counts users, not MRR. Bands are directional, point-in-time;
   the retention bands are for consumer apps, not B2B SaaS:
   D1 ~25-40%+, D7 ~10-20%+, D30 ~5-10%+ (weak/decent/strong); DAU/MAU ~20%
   decent, 50%+ daily-habit. Preset numbers ILLUSTRATIVE.
   Exposes window.psTools.quickratio = { init, compute, clampNum, BOOK }. */
(function () {
  "use strict";

  var BOOK = {
    nw: 900, res: 200, churned: 1000,   // QR 1.10 — barely filling
    d1: 42, d7: 12, d30: 4, stick: 18   // strong D1 masks a weak D30
  };
  var COLOR = { good: "#7fd8b8", warn: "#e08a72", accent: "#a78bfa", park: "rgba(240,235,224,.5)" };

  function clampNum(str) {
    var v = parseFloat(str);
    return isNaN(v) ? 0 : Math.max(0, v);
  }
  function fmt2(n) { return String(Math.round(clean(n * 100)) / 100); }
  // Never show "1" or "0" for a ratio that only rounds to it: the verdict would disagree.
  function fmtRatio(r) {
    var d = fmt2(r);
    return d === "1" && r !== 1 ? (r < 1 ? "<1" : ">1") : d === "0" && r > 0 ? "<0.01" : d;
  }
  // 12 significant digits: removes float noise (0.1 + 0.2) before a sum is rounded or compared.
  function clean(n) { return Number(n.toPrecision(12)); }

  // value < t1 -> weak; t1..t2 -> mid; >= t2 -> strong. Colors by tier.
  function band(value, t1, t2, labels) {
    if (value < t1) return { value: value, label: labels[0], cls: "warn" };
    if (value < t2) return { value: value, label: labels[1], cls: "accent" };
    return { value: value, label: labels[2], cls: "good" };
  }

  // Pure. Returns the Quick Ratio read + the four directional bands.
  function compute(s) {
    var qr;
    var numer = s.nw + s.res;
    if (s.churned <= 0) {
      qr = numer > 0
        ? { defined: false, ratio: null, ratioDisp: "∞", verdict: "no churn logged — verify instrumentation", cls: "accent" }
        : { defined: false, ratio: null, ratioDisp: "—", verdict: "no data yet", cls: "park" };
    } else {
      var r = clean(numer / s.churned);
      qr = { defined: true, ratio: r, ratioDisp: fmtRatio(r),
             verdict: r < 1 ? "leaking · you lose faster than you fill" : r === 1 ? "flat · you fill exactly what you lose" : "net-positive fill",
             cls: r < 1 ? "warn" : r === 1 ? "accent" : "good" };
    }
    return {
      qr: qr,
      bands: {
        d1: band(s.d1, 25, 40, ["weak", "decent", "strong"]),
        d7: band(s.d7, 10, 20, ["weak", "decent", "strong"]),
        d30: band(s.d30, 5, 10, ["weak", "decent", "strong"]),
        stick: band(s.stick, 20, 50, ["low", "decent", "daily-habit"])
      }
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

  function numField(labelText, value, onInput, suffix) {
    var row = el("label", "tl-fieldrow");
    row.appendChild(el("span", null, labelText));
    var input = document.createElement("input");
    input.type = "number"; input.className = "tl-input tl-input--num";
    input.value = String(value); input.min = "0"; input.step = "1";
    input.setAttribute("inputmode", "decimal");
    input.setAttribute("aria-label", labelText);
    input.addEventListener("input", function () { onInput(clampNum(input.value)); });
    row.appendChild(input);
    row._input = input;
    return row;
  }

  function init(container) {
    var s = { nw: BOOK.nw, res: BOOK.res, churned: BOOK.churned, d1: BOOK.d1, d7: BOOK.d7, d30: BOOK.d30, stick: BOOK.stick };
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Quick Ratio + retention bands"));
    head.appendChild(el("span", "tl-panel__formula", "(new + resurrected) ÷ churned"));
    head.appendChild(el("span", "tl-illus", "illustrative example"));
    container.appendChild(head);
    container.appendChild(el("p", "tl-panel__note",
      "First count users, not revenue: do you win them faster than you lose them? Then compare retention with the bands. They give a direction for consumer apps, not for B2B SaaS."));

    // ---- Part A: Quick Ratio ----
    var gA = el("div", "tl-group tl-group--first");
    gA.appendChild(el("p", "tl-subhead", "Growth accounting"));
    var fieldRefs = {};
    ["nw", "res", "churned"].forEach(function (k) {
      var lbl = k === "nw" ? "New monthly users" : k === "res" ? "Returned monthly users (resurrected)" : "Lost monthly users (churned)";
      var f = numField(lbl, s[k], function (v) { s[k] = v; render(); });
      fieldRefs[k] = f._input;
      gA.appendChild(f);
    });
    var readout = el("div", "tl-readout");
    readout.setAttribute("aria-live", "polite");
    var qrLine = el("div", "tl-line");
    qrLine.appendChild(el("span", "tl-line__k", "Quick Ratio"));
    var qrV = el("span", "tl-line__v");
    qrLine.appendChild(qrV);
    readout.appendChild(qrLine);
    var qrVerdict = el("p", "tl-verdict");
    qrVerdict.style.marginTop = "2px";
    readout.appendChild(qrVerdict);
    gA.appendChild(readout);
    container.appendChild(gA);

    // ---- Part B: retention bands ----
    var gB = el("div", "tl-group");
    gB.appendChild(el("p", "tl-subhead", "Retention & stickiness "));
    gB.querySelector(".tl-subhead").appendChild(el("span", null, "· directional"));
    var bandsWrap = el("div", null);
    bandsWrap.setAttribute("aria-live", "polite");
    var headr = el("div", "tl-bandrow tl-bandrow--head");
    ["Metric", "%", "Read"].forEach(function (h) { headr.appendChild(el("span", "tl-tbl__h", h)); });
    bandsWrap.appendChild(headr);
    var bandDefs = [
      { k: "d1", label: "D1 retention", hint: "decent ~25–40%" },
      { k: "d7", label: "D7 retention", hint: "decent ~10–20%" },
      { k: "d30", label: "D30 retention", hint: "decent ~5–10%" },
      { k: "stick", label: "DAU / MAU stickiness", hint: "decent ~20%, habit 50%+" }
    ];
    var bandRefs = {};
    bandDefs.forEach(function (bd) {
      var row = el("div", "tl-bandrow");
      var k = el("span", "tl-bandrow__k");
      k.appendChild(el("b", null, bd.label));
      k.appendChild(document.createTextNode(" " + bd.hint));
      row.appendChild(k);
      var input = document.createElement("input");
      input.type = "number"; input.className = "tl-input tl-input--num";
      input.value = String(s[bd.k]); input.min = "0"; input.max = "100"; input.step = "1";
      input.setAttribute("inputmode", "decimal");
      input.setAttribute("aria-label", bd.label + " percent");
      input.addEventListener("input", function () { s[bd.k] = Math.min(100, clampNum(input.value)); render(); });
      row.appendChild(input);
      var verdict = el("span", "tl-verdict tl-bandrow__verdict");
      row.appendChild(verdict);
      bandsWrap.appendChild(row);
      bandRefs[bd.k] = { input: input, verdict: verdict };
    });
    gB.appendChild(bandsWrap);
    container.appendChild(gB);

    var trap = el("p", "tl-trap");
    rich(trap, [
      ["b", "Calibration trap: "],
      ["t", "Quick Ratio below 1 means you leak faster than you fill — "],
      ["em", "no matter how strong acquisition looks"],
      ["t", ". A strong D1 can still sit on a weak D30; every band here is directional, point-in-time."]
    ]);
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Reset to the example");
    preset.type = "button";
    preset.addEventListener("click", function () {
      Object.keys(BOOK).forEach(function (k) { s[k] = BOOK[k]; });
      fieldRefs.nw.value = String(s.nw); fieldRefs.res.value = String(s.res); fieldRefs.churned.value = String(s.churned);
      Object.keys(bandRefs).forEach(function (k) { bandRefs[k].input.value = String(s[k]); });
      render();
    });
    container.appendChild(preset);

    function render() {
      var out = compute(s);
      qrV.textContent = out.qr.ratioDisp;
      qrV.className = "tl-line__v" + (out.qr.cls === "warn" ? " tl-line__v--warn" : out.qr.cls === "good" ? " tl-line__v--good" : " tl-line__v--accent");
      qrVerdict.textContent = (out.qr.cls === "warn" ? "⚠ " : out.qr.cls === "good" ? "✓ " : "· ") + out.qr.verdict;
      qrVerdict.className = "tl-verdict" + (out.qr.cls === "warn" ? " tl-verdict--warn" : out.qr.cls === "good" ? " tl-verdict--good" : out.qr.cls === "accent" ? " tl-verdict--accent" : "");
      Object.keys(bandRefs).forEach(function (k) {
        var b = out.bands[k];
        var sym = b.cls === "good" ? "✓ " : b.cls === "warn" ? "⚠ " : "· ";
        bandRefs[k].verdict.textContent = sym + b.label;
        bandRefs[k].verdict.className = "tl-verdict tl-bandrow__verdict" + (b.cls === "good" ? " tl-verdict--good" : b.cls === "warn" ? " tl-verdict--warn" : " tl-verdict--accent");
      });
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.quickratio = { init: init, compute: compute, clampNum: clampNum, BOOK: BOOK };
})();
