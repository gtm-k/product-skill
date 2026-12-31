/* EVC / pricing calculator — vanilla port of the dc-runtime tool.
   Parity contract: fixtures.json > evc.
   Exposes window.psTools.evc = { init, compute, clampNum, fmt, BOOK }. */
(function () {
  "use strict";

  var BOOK = { alt: 1200, diff: 900, sw: 250 };
  var FIELDS = [
    { f: "alt", label: "Price of the next-best alternative ($)" },
    { f: "diff", label: "Value of your differentiation ($)" },
    { f: "sw", label: "Switching cost ($)" }
  ];

  function clampNum(str) {
    var v = parseFloat(str);
    return (typeof v !== "number" || !isFinite(v)) ? 0 : Math.max(0, v);
  }
  // Whole dollars when the amount is whole, cents when it is not.
  function fmt(n) {
    n = n || 0;
    var c = Math.round(clean(n * 100)), cents = Math.abs(c);
    return (c < 0 ? "−" : "") + (cents % 100 ? fmtCents(cents / 100) : "$" + (cents / 100).toLocaleString());
  }
  function fmtCents(n) {
    return "$" + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // 12 significant digits: removes float noise (0.1 + 0.2) before a sum is rounded or compared.
  function clean(n) { return Number(n.toPrecision(12)); }

  // Test band = alternative + 10–25% of the differentiation value, capped at
  // EVC. If even the low end is above EVC, there is no band to test: switching
  // cost has used up the premium.
  function compute(pr) {
    var alt = pr.alt || 0, diff = pr.diff || 0, sw = pr.sw || 0;
    var evc = clean(alt + diff - sw); // negative when switching costs more than the value
    var low = clean(alt + 0.10 * diff), high = Math.min(clean(alt + 0.25 * diff), evc);
    // Round inward (low up, high down), so each price shown is inside the band.
    // Use cents, for the tiers too, when no whole-dollar price fits.
    var unit = 1, capLow = Math.ceil(low), capHigh = Math.floor(high);
    if (capLow > capHigh) {
      unit = 100;
      capLow = Math.ceil(clean(low * 100)) / 100;
      capHigh = Math.floor(clean(high * 100)) / 100;
    }
    if (capLow > capHigh) {
      return {
        evc: evc, capLow: null, capHigh: null, good: null, better: null, best: null, over: {},
        evcF: fmt(evc), capBand: low > high ? "none · the premium starts above EVC" : "none · the band is narrower than one cent",
        goodF: "—", betterF: "—", bestF: "—"
      };
    }
    var show = unit === 1 ? fmt : fmtCents;
    // Better is the price to test: the low end of the band. Good and Best follow
    // from it (Good : Better : Best = 1 : 2.75 : 5). Use cents for the tiers when
    // a whole-dollar Good would be $0.
    var better = capLow, tu = unit;
    if (better > 0 && Math.round(clean(better / 2.75)) < 1) tu = 100;
    var good = Math.round(clean(better / 2.75 * tu)) / tu;
    if (better > 0) good = Math.max(good, 1 / tu);
    var best = Math.round(clean(good * 5 * tu)) / tu;
    var showT = tu === 1 ? fmt : fmtCents;
    return {
      evc: evc, capLow: capLow, capHigh: capHigh, good: good, better: better, best: best,
      over: { good: good > evc, better: better > evc, best: best > evc },
      evcF: fmt(evc), capBand: show(capLow) + " – " + show(capHigh),
      goodF: showT(good), betterF: showT(better), bestF: showT(best)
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
    var note = el("p", "tl-panel__note",
      "The price to test is your Better tier: the alternative plus ~10–25% of your differentiation value, never above the ceiling. Good and Best follow at ~1 : 2.5–3 : 5 (2.75 used here).");
    note.appendChild(el("span", "tl-illus", "illustrative example"));
    container.appendChild(note);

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
    bandRow.appendChild(el("span", "tl-evc-line__k", "Price band to test"));
    var bandV = el("span", "tl-evc-line__v tl-evc-line__v--accent");
    bandRow.appendChild(bandV);
    readout.appendChild(evcRow);
    readout.appendChild(bandRow);
    container.appendChild(readout);

    var tiers = el("div", "tl-tiers");
    var tierNodes = {};
    [["GOOD", "good"], ["BETTER", "better"], ["BEST", "best"]].forEach(function (t) {
      var tier = el("div", "tl-tier" + (t[1] === "better" ? " tl-tier--test" : ""));
      tier.appendChild(el("div", "tl-tier__cap", t[0]));
      var v = el("div", "tl-tier__v");
      tier.appendChild(v);
      var note = el("div", "tl-tier__note");
      tier.appendChild(note);
      tiers.appendChild(tier);
      tierNodes[t[1]] = { v: v, note: note };
    });
    tiers.setAttribute("aria-live", "polite");
    container.appendChild(tiers);

    var trap = el("p", "tl-trap");
    var b = el("b", null, "Calibration trap: ");
    trap.appendChild(b);
    trap.appendChild(document.createTextNode(
      "the ~10–25% is a share of your differentiation value, not of total EVC — a starting range; willingness to pay decides. " +
      "Never bundle a Leader (a feature you charge for) with a Killer (one that lowers willingness to pay)."));
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Reset to the example");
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
      ["good", "better", "best"].forEach(function (t) {
        tierNodes[t].v.textContent = r[t + "F"];
        tierNodes[t].note.textContent = r.over[t] ? "above the ceiling: needs its own EVC check"
          : t === "better" && r.better !== null ? "the price to test" : "";
      });
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.evc = { init: init, compute: compute, clampNum: clampNum, fmt: fmt, BOOK: BOOK };
})();
