/* RICE scorer — vanilla port of the dc-runtime React tool.
   Parity contract: fixtures.json > rice. Behaviour-identical maths.
   Exposes window.psTools.rice = { init, compute, clampNum, BOOK }. */
(function () {
  "use strict";

  var BOOK = [
    { name: "A · In-app onboarding", reach: 4000, impact: 2, conf: 90, effort: 3 },
    { name: "B · Enterprise SSO", reach: 600, impact: 3, conf: 70, effort: 8 },
    { name: "C · Shared workspaces", reach: 2500, impact: 2, conf: 80, effort: 4 },
    { name: "D · Dark mode", reach: 1800, impact: 0.5, conf: 95, effort: 2 }
  ];
  var FIELDS = ["reach", "impact", "conf", "effort"];

  // Number fields: parseFloat then clamp non-negative; non-numeric/empty -> 0.
  function clampNum(str) {
    var v = parseFloat(str);
    return (typeof v !== "number" || !isFinite(v)) ? 0 : Math.max(0, v);
  }

  // 12 significant digits: removes float noise (0.1 + 0.2) before a sum is rounded or compared.
  function clean(n) { return Number(n.toPrecision(12)); }

  // Pure scoring.
  function compute(rows) {
    var scored = rows.map(function (r) {
      // No effort, no score: a blank or zero effort is missing data, not a free win.
      var raw = r.effort > 0 ? clean(r.reach * r.impact * r.conf / 100 / r.effort) : null;
      var disp = raw === null ? null : raw >= 100 ? Math.round(raw) : Math.round(clean(raw * 10)) / 10;
      return { name: r.name, reach: r.reach, impact: r.impact, conf: r.conf, effort: r.effort, score: disp };
    });
    // Kill <50% confidence rather than rank it: killed rows take no rank slot.
    var ranked = scored.filter(function (r) { return r.conf >= 50 && r.score !== null; });
    return scored.map(function (r, i) {
      // Rows that show the same score share a rank.
      var rank = ranked.filter(function (x) { return x.score > r.score; }).length;
      var verdict = "park", rankColor = "rgba(240,235,224,.5)";
      if (r.conf < 50) { verdict = "kill · <50%"; rankColor = "#c98a6a"; }
      else if (r.score === null) { verdict = "set effort"; rankColor = "#c98a6a"; }
      else if (r.score > 0 && rank <= 1) { verdict = "ship ✓"; rankColor = "#7fbf9e"; }
      else if (r.score > 0 && rank === 2) { verdict = "defer"; rankColor = "rgba(240,235,224,.6)"; }
      return { idx: i, name: r.name, reach: r.reach, impact: r.impact, conf: r.conf,
               effort: r.effort, score: r.score, verdict: verdict, rankColor: rankColor };
    });
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Build a formatted line from [kind, text] parts (no innerHTML — house style).
  function rich(node, parts) {
    parts.forEach(function (p) {
      if (p[0] === "b") node.appendChild(el("b", null, p[1]));
      else if (p[0] === "em") node.appendChild(el("em", null, p[1]));
      else node.appendChild(document.createTextNode(p[1]));
    });
    return node;
  }

  function init(container) {
    // Deep-copy so the widget owns mutable state; BOOK stays pristine for reset.
    var rows = BOOK.map(function (r) { return { name: r.name, reach: r.reach, impact: r.impact, conf: r.conf, effort: r.effort }; });
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "RICE scorer"));
    head.appendChild(el("span", "tl-panel__formula", "Reach × Impact × Confidence ÷ Effort"));
    container.appendChild(head);
    container.appendChild(el("p", "tl-panel__note",
      "Type your own names and numbers. Use one time span for Reach and one unit for Effort in all rows."));
    container.lastChild.appendChild(el("span", "tl-illus", "illustrative example"));

    // What to type in: the scale of Intercom, who published RICE.
    var scale = el("dl", "tl-scale");
    [["Reach", "People in one time span, for example customers per quarter"],
     ["Impact", "3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal"],
     ["Confidence", "100% high, 80% medium, 50% low"],
     ["Effort", "Person-months for the whole team"]].forEach(function (s) {
      var d = el("div");
      d.appendChild(el("dt", null, s[0]));
      d.appendChild(el("dd", null, s[1]));
      scale.appendChild(d);
    });
    container.appendChild(scale);
    var src = el("p", "tl-scale__src", "Scale: ");
    var a = el("a", null, "Intercom");
    a.href = "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/";
    a.target = "_blank"; a.rel = "noopener";
    src.appendChild(a);
    src.appendChild(document.createTextNode(". You can type values in between, as this example does."));
    container.appendChild(src);

    var scroll = el("div", "tl-scroll");
    var table = el("div", "tl-rice");
    table.setAttribute("aria-live", "polite");
    var headr = el("div", "tl-rice__row tl-rice__row--head");
    ["Feature", "Reach", "Impact", "Conf %", "Effort", "Score", "Verdict"].forEach(function (h, i) {
      headr.appendChild(el("span", i === 5 ? "tl-rice__h tl-rice__h--score" : "tl-rice__h", h));
    });
    table.appendChild(headr);

    var cells = []; // per-row { score, verdict } output nodes
    rows.forEach(function (r, idx) {
      var row = el("div", "tl-rice__row");
      var nameIn = document.createElement("input");
      nameIn.type = "text";
      nameIn.className = "tl-input tl-input--name";
      nameIn.value = r.name;
      nameIn.setAttribute("aria-label", "Name of row " + (idx + 1));
      nameIn.addEventListener("input", function () { r.name = nameIn.value; render(); });
      row.appendChild(nameIn);
      FIELDS.forEach(function (f) {
        var input = document.createElement("input");
        input.type = "number";
        input.className = "tl-input tl-input--num";
        input.value = String(r[f]);
        input.step = f === "impact" ? "0.25" : "1";
        input.min = "0";
        if (f === "conf") input.max = "100";
        input.setAttribute("inputmode", "decimal");
        input.setAttribute("aria-label", labelFor(f) + " for row " + (idx + 1));
        input.addEventListener("input", function () {
          r[f] = f === "conf" ? Math.min(100, clampNum(input.value)) : clampNum(input.value);
          render();
        });
        var cell = el("label", "tl-num");
        cell.appendChild(el("span", "tl-num__l", f === "conf" ? "Conf %" : labelFor(f)));
        cell.appendChild(input);
        row.appendChild(cell);
      });
      var score = el("span", "tl-rice__score");
      var verdict = el("span", "tl-rice__verdict");
      row.appendChild(score);
      row.appendChild(verdict);
      table.appendChild(row);
      cells.push({ score: score, verdict: verdict });
    });
    scroll.appendChild(table);
    container.appendChild(scroll);

    var trap = el("p", "tl-trap");
    rich(trap, [
      ["b", "Calibration trap: "],
      ["t", "confidence <50% → kill, don't rank. Naive RICE "],
      ["em", "inverts"],
      ["t", " on interdependent items, and Effort in the denominator quietly punishes big " +
            "strategic bets — switch to cost-of-delay / WSJF when the call is time-sensitive."]
    ]);
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Reset to the example");
    preset.type = "button";
    preset.addEventListener("click", function () {
      rows.forEach(function (r, idx) {
        var b = BOOK[idx];
        r.name = b.name; r.reach = b.reach; r.impact = b.impact; r.conf = b.conf; r.effort = b.effort;
      });
      // sync the name and number fields back to book values
      var inputs = container.querySelectorAll(".tl-rice__row:not(.tl-rice__row--head)");
      Array.prototype.forEach.call(inputs, function (rowEl, idx) {
        rowEl.querySelector(".tl-input--name").value = rows[idx].name;
        var ins = rowEl.querySelectorAll('input[type="number"]');
        FIELDS.forEach(function (f, fi) { ins[fi].value = String(rows[idx][f]); });
      });
      render();
    });
    container.appendChild(preset);

    function render() {
      var out = compute(rows);
      out.forEach(function (o, idx) {
        cells[idx].score.textContent = o.score === null ? "—" : String(o.score);
        cells[idx].verdict.textContent = o.verdict;
        cells[idx].verdict.style.color = o.rankColor;
      });
    }
    render();
  }

  function labelFor(f) {
    return f === "reach" ? "Reach" : f === "impact" ? "Impact" : f === "conf" ? "Confidence percent" : "Effort";
  }

  window.psTools = window.psTools || {};
  window.psTools.rice = { init: init, compute: compute, clampNum: clampNum, BOOK: BOOK };
})();
