/* EVC / pricing calculator — vanilla port of the dc-runtime tool.
   Parity contract: fixtures.json > evc.
   Exposes window.psTools.evc = { init, compute, clampNum, fmt, BOOK }. */
(function () {
  "use strict";

  var BOOK = { alt: 1200, diff: 900, sw: 250 };
  var FIELDS = [
    { f: "alt", label: "Next-best alternative ($)" },
    { f: "diff", label: "Value of your differentiation ($)" },
    { f: "sw", label: "Switching cost ($)" }
  ];

  function clampNum(str) {
    var v = parseFloat(str);
    return (typeof v !== "number" || !isFinite(v)) ? 0 : Math.max(0, v);
  }
  // Exact money format from source: locale-grouped, 0 for NaN/zero.
  // Under $100 an amount that is not whole keeps its cents, so −0.25 is not "$0".
  function fmt(n) {
    var a = Math.abs(n || 0);
    if (a < 100 && Math.abs(a - Math.round(a)) >= 0.005) return (n < 0 ? "−" : "") + fmtCents(a);
    var r = Math.round(a);
    return (n < 0 && r > 0 ? "−$" : "$") + r.toLocaleString();
  }
  function fmtCents(n) {
    return "$" + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // Test band = alternative + 10–25% of the differentiation value, capped at
  // EVC. If even the low end is above EVC, there is no band to test: switching
  // cost has used up the premium.
  function compute(pr) {
    var alt = pr.alt || 0, diff = pr.diff || 0, sw = pr.sw || 0;
    var evc = alt + diff - sw; // negative when switching costs more than the value
    var low = alt + 0.10 * diff, high = Math.min(alt + 0.25 * diff, evc);
    // Round inward (low up, high down), so each price shown is inside the band.
    // Use cents when no whole-dollar price fits. 1e-6 absorbs float noise.
    var unit = 1, capLow = Math.ceil(low - 1e-6), capHigh = Math.floor(high + 1e-6);
    if (capLow > capHigh) {
      unit = 100;
      capLow = Math.ceil(low * 100 - 1e-6) / 100;
      capHigh = Math.floor(high * 100 + 1e-6) / 100;
    }
    if (capLow > capHigh) {
      return {
        evc: evc, capLow: null, capHigh: null, good: null, better: null, best: null,
        evcF: fmt(evc), capBand: "none · the premium starts above EVC",
        goodF: "—", betterF: "—", bestF: "—"
      };
    }
    var show = unit === 1 ? fmt : fmtCents;
    var good = capLow;
    var better = Math.round(good * 2.75);
    var best = Math.round(good * 5);
    return {
      evc: evc, capLow: capLow, capHigh: capHigh, good: good, better: better, best: best,
      evcF: fmt(evc), capBand: show(capLow) + " – " + show(capHigh),
      goodF: show(good), betterF: fmt(better), bestF: fmt(best)
    };
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function init(container) {
    var state = { alt: BOOK.alt, diff: BOOK.diff, sw: BOOK.sw };
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Pricing & EVC"));
    head.appendChild(el("span", "tl-panel__formula", "alt + diff − switch"));
    container.appendChild(head);
    container.appendChild(el("p", "tl-panel__note",
      "Capture ~10–25% of the value you quantify; capped at EVC. Tiers at ~1 : 2.5–3 : 5 (2.75 used here); a higher tier needs its own EVC check."));

    var fieldsWrap = el("div", "tl-evc-fields");
    FIELDS.forEach(function (spec) {
      var label = el("label", "tl-evc-field");
      label.appendChild(el("span", "tl-evc-field__label", spec.label));
      var input = document.createElement("input");
      input.type = "number";
      input.className = "tl-input tl-input--num";
      input.value = String(state[spec.f]);
      input.min = "0";
      input.setAttribute("inputmode", "decimal");
      input.setAttribute("aria-label", spec.label);
      input.addEventListener("input", function () {
        state[spec.f] = clampNum(input.value);
        render();
      });
      label.appendChild(input);
      fieldsWrap.appendChild(label);
    });
    container.appendChild(fieldsWrap);

    var readout = el("div", "tl-evc-readout");
    readout.setAttribute("aria-live", "polite");
    var evcRow = el("div", "tl-evc-line");
    evcRow.appendChild(el("span", "tl-evc-line__k", "Value ceiling (EVC)"));
    var evcV = el("span", "tl-evc-line__v");
    evcRow.appendChild(evcV);
    var bandRow = el("div", "tl-evc-line");
    bandRow.appendChild(el("span", "tl-evc-line__k", "Capture band"));
    var bandV = el("span", "tl-evc-line__v tl-evc-line__v--accent");
    bandRow.appendChild(bandV);
    readout.appendChild(evcRow);
    readout.appendChild(bandRow);
    container.appendChild(readout);

    var tiers = el("div", "tl-tiers");
    var tierNodes = {};
    [["GOOD", "good"], ["BETTER", "better"], ["BEST", "best"]].forEach(function (t) {
      var tier = el("div", "tl-tier" + (t[1] === "best" ? " tl-tier--best" : ""));
      tier.appendChild(el("div", "tl-tier__cap", t[0]));
      var v = el("div", "tl-tier__v");
      tier.appendChild(v);
      tiers.appendChild(tier);
      tierNodes[t[1]] = v;
    });
    container.appendChild(tiers);

    var trap = el("p", "tl-trap");
    var b = el("b", null, "Calibration trap: ");
    trap.appendChild(b);
    trap.appendChild(document.createTextNode(
      "capture ~10–25% of the value you quantify — a share of your differentiation, not the whole ceiling. " +
      "Never bundle a Leader with a Killer."));
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Try the book's numbers");
    preset.type = "button";
    preset.addEventListener("click", function () {
      state.alt = BOOK.alt; state.diff = BOOK.diff; state.sw = BOOK.sw;
      var inputs = fieldsWrap.querySelectorAll("input");
      FIELDS.forEach(function (spec, i) { inputs[i].value = String(state[spec.f]); });
      render();
    });
    container.appendChild(preset);

    function render() {
      var r = compute(state);
      evcV.textContent = r.evcF;
      bandV.textContent = r.capBand;
      tierNodes.good.textContent = r.goodF;
      tierNodes.better.textContent = r.betterF;
      tierNodes.best.textContent = r.bestF;
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.evc = { init: init, compute: compute, clampNum: clampNum, fmt: fmt, BOOK: BOOK };
})();
