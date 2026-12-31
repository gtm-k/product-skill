/* Build · Partner · Buy decision matrix — SKILL.md §Market-entry step 4.
   Weight the criteria, score each option 1-5, read the weighted totals.
   Build = max control, slow, best when core/differentiating; Partner = fast,
   low control, best when speed > ownership and the capability is non-core;
   Buy = fast + control, costly/integration-risk, best when time-to-market
   is decisive and a target exists. Preset = the ILLUSTRATIVE matrix in
   pro/strategy.md §5. A higher score is always better (low risk = 5).
   Exposes window.psTools.bpb = { init, compute, clampW, clampScore, BOOK, RATIONALE }. */
(function () {
  "use strict";

  var BOOK = [
    { name: "Control", weight: 3, build: 5, partner: 2, buy: 4, fixed: true },
    { name: "Speed", weight: 3, build: 1, partner: 5, buy: 4, fixed: true },
    { name: "Cost", weight: 2, build: 3, partner: 4, buy: 1, fixed: true },
    { name: "Strategic fit", weight: 3, build: 5, partner: 2, buy: 3, fixed: true },
    { name: "Defensibility", weight: 2, build: 5, partner: 1, buy: 4, fixed: true },
    { name: "Integration risk", weight: 2, build: 3, partner: 4, buy: 1, fixed: false }
  ];
  var OPTS = ["build", "partner", "buy"];
  var LABEL = { build: "Build", partner: "Partner", buy: "Buy" };
  var RATIONALE = {
    build: "max control, slow — best when the capability is core / differentiating and control > speed",
    partner: "fast, low control — best when speed > ownership and it's non-core",
    buy: "fast + control, costly / integration-risk — best when time-to-market is decisive and a credible target exists"
  };

  function clampW(str) {
    var v = parseFloat(str);
    return isNaN(v) ? 0 : Math.max(0, v);
  }
  function clampScore(str) {
    var v = parseFloat(str);
    if (isNaN(v)) return 1;
    return Math.max(1, Math.min(5, v));
  }

  // 12 significant digits: removes float noise (0.1 + 0.2) before a sum is rounded or compared.
  function clean(n) { return Number(n.toPrecision(12)); }

  // Pure: weighted total per option = Σ weight × score; winner = max (ties flagged).
  function compute(criteria) {
    var tot = { build: 0, partner: 0, buy: 0 };
    criteria.forEach(function (c) {
      tot.build += c.weight * c.build;
      tot.partner += c.weight * c.partner;
      tot.buy += c.weight * c.buy;
    });
    // Decimal weights cannot split a tie, and the total compared is the total shown.
    OPTS.forEach(function (o) { tot[o] = clean(tot[o]); });
    var max = Math.max(tot.build, tot.partner, tot.buy);
    var winners = OPTS.filter(function (o) { return tot[o] === max; });
    var tie = winners.length > 1 && max > 0;
    return { build: tot.build, partner: tot.partner, buy: tot.buy,
             max: max, tie: tie, winner: (max > 0 && !tie) ? winners[0] : null };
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
  function numInput(value, min, max, step, aria, onInput) {
    var input = document.createElement("input");
    input.type = "number"; input.className = "tl-input tl-input--num";
    input.value = String(value); input.min = String(min); input.step = step;
    if (max != null) input.max = String(max);
    input.setAttribute("inputmode", "decimal");
    input.setAttribute("aria-label", aria);
    input.addEventListener("input", function () { onInput(input.value); });
    return input;
  }

  function init(container) {
    var criteria = BOOK.map(function (c) { return { name: c.name, weight: c.weight, build: c.build, partner: c.partner, buy: c.buy, fixed: c.fixed }; });
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Build · Partner · Buy"));
    head.appendChild(el("span", "tl-panel__formula", "Σ weight × score"));
    container.appendChild(head);
    var note = el("p", "tl-panel__note");
    note.appendChild(document.createTextNode(
      "Weight each criterion, then score how well each path delivers it (1–5). A high score is always good: 5 on cost or risk means low cost or low risk. You can rename the last row."));
    note.appendChild(el("span", "tl-illus", "illustrative example"));
    container.appendChild(note);

    var scroll = el("div", "tl-scroll");
    var table = el("div", "tl-tbl tl-bpb");
    var headr = el("div", "tl-tbl__row tl-tbl__row--head");
    [["Criterion", ""], ["Weight", ""], ["Build", ""], ["Partner", ""], ["Buy", ""]].forEach(function (h) {
      headr.appendChild(el("span", "tl-tbl__h", h[0]));
    });
    table.appendChild(headr);

    criteria.forEach(function (c) {
      var row = el("div", "tl-tbl__row");
      if (c.fixed) {
        row.appendChild(el("span", "tl-tbl__name", c.name));
      } else {
        var nameIn = document.createElement("input");
        nameIn.type = "text"; nameIn.className = "tl-input tl-input--num";
        nameIn.value = c.name; nameIn.setAttribute("aria-label", "Custom criterion name");
        nameIn.addEventListener("input", function () { c.name = nameIn.value; });
        row.appendChild(nameIn);
      }
      row.appendChild(numInput(c.weight, 0, null, "1", "Weight for " + c.name, function (v) { c.weight = clampW(v); render(); }));
      OPTS.forEach(function (o) {
        row.appendChild(numInput(c[o], 1, 5, "1", LABEL[o] + " score for " + c.name + " (1 to 5)", function (v) { c[o] = clampScore(v); render(); }));
      });
      table.appendChild(row);
    });
    scroll.appendChild(table);
    container.appendChild(scroll);

    var foot = el("div", "tl-bpb__foot");
    var totalsWrap = el("div", null);
    var totals = {};
    OPTS.forEach(function (o) {
      var l = el("div", "tl-line");
      l.style.marginBottom = "4px";
      l.appendChild(el("span", "tl-line__k", LABEL[o] + " total"));
      var v = el("span", "tl-line__v");
      l.appendChild(v);
      totalsWrap.appendChild(l);
      totals[o] = v;
    });
    foot.appendChild(totalsWrap);
    var verdict = el("div", "tl-bpb__verdict");
    verdict.setAttribute("aria-live", "polite");
    foot.appendChild(verdict);
    container.appendChild(foot);

    var rationale = el("p", "tl-verdict");
    rationale.setAttribute("aria-live", "polite");
    rationale.style.marginTop = "10px";
    container.appendChild(rationale);

    var trap = el("p", "tl-trap");
    rich(trap, [
      ["b", "Calibration trap: "],
      ["t", "the paths differ on control × speed × cost, not just a score — "],
      ["em", "Build"],
      ["t", " buys control at the cost of time; "],
      ["em", "Partner"],
      ["t", " buys speed at the cost of ownership; "],
      ["em", "Buy"],
      ["t", " buys both but carries integration risk. Weight to the decision that's actually binding."]
    ]);
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Reset to the example");
    preset.type = "button";
    preset.addEventListener("click", function () {
      criteria.forEach(function (c, idx) { var b = BOOK[idx]; c.name = b.name; c.weight = b.weight; c.build = b.build; c.partner = b.partner; c.buy = b.buy; });
      var rowEls = container.querySelectorAll(".tl-tbl__row:not(.tl-tbl__row--head)");
      Array.prototype.forEach.call(rowEls, function (rowEl, idx) {
        var ins = rowEl.querySelectorAll("input");
        var b = BOOK[idx];
        var off = b.fixed ? 0 : 1;
        if (!b.fixed) ins[0].value = b.name;
        ins[off].value = String(b.weight);
        ins[off + 1].value = String(b.build);
        ins[off + 2].value = String(b.partner);
        ins[off + 3].value = String(b.buy);
      });
      render();
    });
    container.appendChild(preset);

    function render() {
      var out = compute(criteria);
      OPTS.forEach(function (o) {
        totals[o].textContent = String(out[o]);
        totals[o].className = "tl-line__v" + (out.winner === o ? " tl-line__v--accent" : "");
      });
      verdict.textContent = "";
      if (out.tie || out.winner == null) {
        verdict.appendChild(document.createTextNode(out.max > 0 ? "Tie — sharpen the weights" : "Score the paths"));
        rationale.textContent = "";
        rationale.className = "tl-verdict";
      } else {
        verdict.appendChild(document.createTextNode("→ "));
        verdict.appendChild(el("b", null, LABEL[out.winner]));
        rationale.textContent = "· " + RATIONALE[out.winner];
        rationale.className = "tl-verdict tl-verdict--accent";
      }
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.bpb = { init: init, compute: compute, clampW: clampW, clampScore: clampScore, BOOK: BOOK, RATIONALE: RATIONALE };
})();
