/* ODI opportunity score — Ulwick Outcome-Driven Innovation.
   SKILL.md §Prioritization: Opportunity = Importance + max(Importance − Satisfaction, 0).
   The ADDITIVE formula (never Importance × gap): a satisfied need contributes no gap,
   so high-importance + high-satisfaction scores its importance only — the trap, not a target.
   Importance & Satisfaction are 1-10. Preset numbers are ILLUSTRATIVE.
   Exposes window.psTools.odi = { init, compute, clamp10, BOOK }. */
(function () {
  "use strict";

  var BOOK = [
    { name: "Fast search results", imp: 9, sat: 4 },   // opp 14 — opportunity
    { name: "Reliable sync",       imp: 10, sat: 3 },  // opp 17 — ripe
    { name: "Dark theme",          imp: 4, sat: 8 },   // opp 4  — overserved
    { name: "Clean onboarding",    imp: 8, sat: 8 },   // opp 8  — the high/high trap
    { name: "Export to CSV",       imp: 6, sat: 6 }    // opp 6  — served
  ];
  var FIELDS = ["imp", "sat"];

  function clamp10(str) {
    var v = parseFloat(str);
    if (isNaN(v)) return 1;
    return Math.max(1, Math.min(10, v));
  }
  function fmt(n) { return String(Math.round(n * 10) / 10); }
  // 12 significant digits: removes float noise (0.1 + 0.2) before a sum is rounded or compared.
  function clean(n) { return Number(n.toPrecision(12)); }

  // Pure: additive opportunity score + directional band (Ulwick).
  function compute(rows) {
    return rows.map(function (r, i) {
      var gap = Math.max(r.imp - r.sat, 0);
      var opp = Math.round(clean((r.imp + gap) * 10)) / 10; // band the score that is shown
      var verdict, color;
      if (opp >= 15) { verdict = "ripe · underserved"; color = "#7fd8b8"; }
      else if (opp >= 12) { verdict = "opportunity"; color = "#a78bfa"; }
      else if (opp >= 10) { verdict = "monitor"; color = "rgba(240,235,224,.5)"; }
      else { verdict = "served · not a target"; color = "rgba(240,235,224,.5)"; }
      return { idx: i, name: r.name, imp: r.imp, sat: r.sat, gap: gap,
               opp: opp, oppDisp: fmt(opp), verdict: verdict, color: color };
    });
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
    var rows = BOOK.map(function (r) { return { name: r.name, imp: r.imp, sat: r.sat }; });
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "ODI opportunity score"));
    head.appendChild(el("span", "tl-panel__formula", "importance + max(imp − sat, 0)"));
    container.appendChild(head);
    var note = el("p", "tl-panel__note");
    note.appendChild(document.createTextNode(
      "Rate each outcome on importance and current satisfaction (1–10). When satisfaction is as high as importance, the score is only the importance; the extra points come from the gap. Type your own names and numbers."));
    note.appendChild(el("span", "tl-illus", "illustrative example"));
    container.appendChild(note);

    var scroll = el("div", "tl-scroll");
    var table = el("div", "tl-tbl tl-odi");
    var headr = el("div", "tl-tbl__row tl-tbl__row--head");
    [["Outcome", ""], ["Importance", ""], ["Satisfaction", ""], ["Opp score", "r"], ["Read", ""]].forEach(function (h) {
      headr.appendChild(el("span", "tl-tbl__h" + (h[1] === "r" ? " tl-tbl__h--r" : ""), h[0]));
    });
    table.appendChild(headr);

    var cells = [];
    rows.forEach(function (r, idx) {
      var row = el("div", "tl-tbl__row");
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
        input.step = "1"; input.min = "1"; input.max = "10";
        input.setAttribute("inputmode", "decimal");
        input.setAttribute("aria-label", (f === "imp" ? "Importance" : "Satisfaction") + " for row " + (idx + 1) + " (1 to 10)");
        input.addEventListener("input", function () { r[f] = clamp10(input.value); render(); });
        var cell = el("label", "tl-num");
        cell.appendChild(el("span", "tl-num__l", f === "imp" ? "Importance" : "Satisfaction"));
        cell.appendChild(input);
        row.appendChild(cell);
      });
      var opp = el("span", "tl-tbl__out tl-tbl__out--accent");
      var verdict = el("span", "tl-tbl__verdict");
      row.appendChild(opp); row.appendChild(verdict);
      table.appendChild(row);
      cells.push({ opp: opp, verdict: verdict });
    });
    scroll.appendChild(table);
    container.appendChild(scroll);

    var live = el("p", "tl-sublabel");
    live.setAttribute("aria-live", "polite");
    live.style.marginTop = "12px";
    container.appendChild(live);

    var trap = el("p", "tl-trap");
    rich(trap, [
      ["b", "Calibration trap: "],
      ["t", "high-importance + high-satisfaction is a "],
      ["em", "trap"],
      ["t", ", not a target — the additive formula makes it obvious (a met need adds no gap). Bands are directional."]
    ]);
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Reset to the example");
    preset.type = "button";
    preset.addEventListener("click", function () {
      rows.forEach(function (r, idx) { var b = BOOK[idx]; r.name = b.name; r.imp = b.imp; r.sat = b.sat; });
      var rowEls = container.querySelectorAll(".tl-tbl__row:not(.tl-tbl__row--head)");
      Array.prototype.forEach.call(rowEls, function (rowEl, idx) {
        rowEl.querySelector(".tl-input--name").value = rows[idx].name;
        var ins = rowEl.querySelectorAll('input[type="number"]');
        FIELDS.forEach(function (f, fi) { ins[fi].value = String(rows[idx][f]); });
      });
      render();
    });
    container.appendChild(preset);

    function render() {
      var out = compute(rows);
      var top = [], topScore = -1;
      out.forEach(function (o, idx) {
        cells[idx].opp.textContent = o.oppDisp;
        cells[idx].verdict.textContent = o.verdict;
        cells[idx].verdict.style.color = o.color;
        var name = o.name || "row " + (idx + 1);
        if (o.opp > topScore) { topScore = o.opp; top = [name]; }
        else if (o.opp === topScore) top.push(name);
      });
      live.textContent = (top.length > 1 ? "Tied for highest opportunity: " : "Highest opportunity: ") + top.join(", ") + " (" + fmt(topScore) + ")";
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.odi = { init: init, compute: compute, clamp10: clamp10, BOOK: BOOK };
})();
