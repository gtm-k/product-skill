/* Growth-loop amplifier — pro/growth.md §2 (input→output re-feed math).
   Acquisition/viral loop: K = invites_per_user × invite→signup conversion;
   steady-state amplification = 1 / (1 − K) for K<1 (K≥1 = runaway, audit).
   Engagement loop: sustained actives N → A / (1 − r) for return rate r<1.
   Preset = the worked (illustrative) numbers from the module.
   Exposes window.psTools.loopamp = { init, compute, clampNum, BOOK }. */
(function () {
  "use strict";

  var BOOK = { base: 1000, invites: 2, conv: 8, a: 2000, r: 30 };

  function clampNum(str) {
    var v = parseFloat(str);
    return isNaN(v) ? 0 : Math.max(0, v);
  }
  function fmt2(n) { return String(Math.round(clean(n * 100)) / 100); }
  // Never show "1" for a K below 1, or "0" for a K above 0: the verdict would disagree.
  function fmtK(k) { var d = fmt2(k); return d === "1" && k < 1 ? "<1" : d === "0" && k > 0 ? "<0.01" : d; }
  function grp(n) { return (Math.round(clean(n)) || 0).toLocaleString(); }

  // 12 significant digits: removes float noise (0.1 + 0.2) before a sum is rounded or compared.
  function clean(n) { return Number(n.toPrecision(12)); }

  // Pure loop math. Two independent regimes with opposite failure modes.
  function compute(s) {
    // Acquisition / viral loop
    var k = clean(s.invites * s.conv / 100);
    var acq;
    if (k >= 1) {
      acq = { k: k, kDisp: fmtK(k), runaway: true, amp: null, ampDisp: "—",
              effective: null, effectiveDisp: "runaway",
              verdict: "K ≥ 1 · compounding — check instrumentation (audit for fraud)", cls: "accent" };
    } else {
      var amp = 1 / (1 - k);
      var eff = s.base * amp;
      acq = { k: k, kDisp: fmtK(k), runaway: false, amp: amp, ampDisp: fmt2(amp),
              effective: eff, effectiveDisp: grp(eff),
              verdict: k > 0 ? "amplifies your base acquisition" : "no loop — K = 0, a pure funnel",
              cls: k > 0 ? "good" : "warn" };
    }
    // Engagement loop
    var rFrac = s.r / 100;
    var eng;
    if (rFrac >= 1) {
      eng = { n: null, nDisp: "—", verdict: "return rate ≥ 100% — check the math", cls: "warn" };
    } else {
      var n = s.a / (1 - rFrac);
      eng = { n: n, nDisp: grp(n), verdict: "sustained active base if this return rate stays constant", cls: "good" };
    }
    return { acq: acq, eng: eng };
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
  function numField(labelText, value, step, onInput, max) {
    var row = el("label", "tl-fieldrow");
    row.appendChild(el("span", null, labelText));
    var input = document.createElement("input");
    input.type = "number"; input.className = "tl-input tl-input--num";
    input.value = String(value); input.min = "0"; input.step = step;
    if (max != null) input.max = String(max);
    input.setAttribute("inputmode", "decimal");
    input.setAttribute("aria-label", labelText);
    input.addEventListener("input", function () { var v = clampNum(input.value); onInput(max != null ? Math.min(max, v) : v); });
    row.appendChild(input);
    row._input = input;
    return row;
  }
  function line(k) {
    var l = el("div", "tl-line");
    l.appendChild(el("span", "tl-line__k", k));
    var v = el("span", "tl-line__v");
    l.appendChild(v);
    l._v = v;
    return l;
  }

  function init(container) {
    var s = { base: BOOK.base, invites: BOOK.invites, conv: BOOK.conv, a: BOOK.a, r: BOOK.r };
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Growth-loop amplifier"));
    head.appendChild(el("span", "tl-panel__formula", "1 ÷ (1 − K)"));
    container.appendChild(head);
    var note = el("p", "tl-panel__note");
    note.appendChild(document.createTextNode(
      "A loop's gain K decides whether it amplifies or just leaks. Invites and accept rate count the same; raise the accept rate first: more invites per user often lowers it."));
    note.appendChild(el("span", "tl-illus", "illustrative example"));
    container.appendChild(note);

    // Acquisition
    var gA = el("div", "tl-group tl-group--first");
    gA.appendChild(el("p", "tl-subhead", "Acquisition / viral loop"));
    var refs = {};
    refs.base = numField("Base signups / wk", s.base, "1", function (v) { s.base = v; render(); }); gA.appendChild(refs.base);
    refs.invites = numField("Invites per user", s.invites, "1", function (v) { s.invites = v; render(); }); gA.appendChild(refs.invites);
    refs.conv = numField("Invite → signup %", s.conv, "1", function (v) { s.conv = v; render(); }, 100); gA.appendChild(refs.conv);
    var roA = el("div", "tl-readout");
    roA.setAttribute("aria-live", "polite");
    var kLine = line("Loop gain K"); roA.appendChild(kLine);
    var ampLine = line("Amplifier 1 ÷ (1 − K)"); roA.appendChild(ampLine);
    var effLine = line("Effective signups / wk"); roA.appendChild(effLine);
    var acqVerdict = el("p", "tl-verdict"); acqVerdict.style.marginTop = "2px"; roA.appendChild(acqVerdict);
    gA.appendChild(roA);
    container.appendChild(gA);

    // Engagement
    var gB = el("div", "tl-group");
    gB.appendChild(el("p", "tl-subhead", "Engagement loop"));
    refs.a = numField("New actives / wk", s.a, "1", function (v) { s.a = v; render(); }); gB.appendChild(refs.a);
    refs.r = numField("Weekly return rate %", s.r, "1", function (v) { s.r = v; render(); }); gB.appendChild(refs.r);
    var roB = el("div", "tl-readout");
    roB.setAttribute("aria-live", "polite");
    var nLine = line("Sustained actives A ÷ (1 − r)"); roB.appendChild(nLine);
    var engVerdict = el("p", "tl-verdict"); engVerdict.style.marginTop = "2px"; roB.appendChild(engVerdict);
    gB.appendChild(roB);
    container.appendChild(gB);

    var trap = el("p", "tl-trap");
    rich(trap, [
      ["b", "Calibration trap: "],
      ["t", "loops over funnels. If you can't name what the output "],
      ["em", "re-feeds"],
      ["t", ", you have a funnel pretending to be a loop. Pick the ONE loop that is your engine this stage; don't run three half-instrumented."]
    ]);
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Reset to the example");
    preset.type = "button";
    preset.addEventListener("click", function () {
      Object.keys(BOOK).forEach(function (k) { s[k] = BOOK[k]; });
      refs.base._input.value = String(s.base); refs.invites._input.value = String(s.invites);
      refs.conv._input.value = String(s.conv); refs.a._input.value = String(s.a); refs.r._input.value = String(s.r);
      render();
    });
    container.appendChild(preset);

    function paintVerdict(node, cls, text) {
      var sym = cls === "good" ? "✓ " : cls === "warn" ? "⚠ " : "· ";
      node.textContent = sym + text;
      node.className = "tl-verdict" + (cls === "good" ? " tl-verdict--good" : cls === "warn" ? " tl-verdict--warn" : " tl-verdict--accent");
    }

    function render() {
      var out = compute(s);
      kLine._v.textContent = out.acq.kDisp;
      ampLine._v.textContent = out.acq.ampDisp;
      effLine._v.textContent = out.acq.effectiveDisp;
      effLine._v.className = "tl-line__v tl-line__v--accent";
      paintVerdict(acqVerdict, out.acq.cls, out.acq.verdict);
      nLine._v.textContent = out.eng.nDisp;
      nLine._v.className = "tl-line__v tl-line__v--accent";
      paintVerdict(engVerdict, out.eng.cls, out.eng.verdict);
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.loopamp = { init: init, compute: compute, clampNum: clampNum, BOOK: BOOK };
})();
