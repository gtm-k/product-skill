/* WSJF / CD3 sequencer — Cost of Delay ÷ duration (SAFe / Reinertsen).
   SKILL.md §Prioritization: decompose CoD into User-Business Value +
   Time-Criticality + Risk-Reduction/Opportunity-Enablement; the value is
   forcing the conversation, not the digit. Numbers below are ILLUSTRATIVE —
   the source names the method, not a worked example.
   Exposes window.psTools.wsjf = { init, compute, clampNum, BOOK }. */
(function () {
  "use strict";

  // Illustrative top-5 backlog — Dark mode (tiny duration) out-sequences bigger
  // CoD items, which is the point: halving duration doubles CD3.
  var BOOK = [
    { name: "A · In-app onboarding", ubv: 9, tc: 7, rroe: 3, dur: 3 },
    { name: "B · Enterprise SSO",    ubv: 8, tc: 5, rroe: 8, dur: 5 },
    { name: "C · Billing revamp",    ubv: 6, tc: 8, rroe: 5, dur: 8 },
    { name: "D · Public API v2",     ubv: 7, tc: 4, rroe: 9, dur: 13 },
    { name: "E · Dark mode",         ubv: 3, tc: 2, rroe: 1, dur: 2 }
  ];
  var FIELDS = ["ubv", "tc", "rroe", "dur"];

  function clampNum(str) {
    var v = parseFloat(str);
    return isNaN(v) ? 0 : Math.max(0, v);
  }

  // Round to at most 2 decimals; JS toString drops trailing zeros (4.2, 6.33, 3).
  function round2(n) { return Math.round(clean(n * 100)) / 100; }
  // 12 significant digits: removes float noise (0.1 + 0.2) before a sum is rounded or compared.
  function clean(n) { return Number(n.toPrecision(12)); }

  // Pure sequencing. CoD = UBV + TC + RR/OE; WSJF = CoD / duration.
  // Rank by the displayed WSJF, desc, 1-based: equal scores share a rank, and a
  // row with no duration takes none (missing data, not a zero-length job).
  function compute(rows) {
    var scored = rows.map(function (r) {
      var cod = clean(r.ubv + r.tc + r.rroe);
      var w = r.dur > 0 ? round2(cod / r.dur) : null;
      // Shown as "<0.01": above an exact 0, below the smallest score of 0.01.
      return { name: r.name, ubv: r.ubv, tc: r.tc, rroe: r.rroe, dur: r.dur, cod: cod,
               wsjf: w, order: w === 0 && cod > 0 ? 0.001 : w };
    });
    return scored.map(function (r, i) {
      var rank = r.wsjf === null ? null
        : 1 + scored.filter(function (x) { return x.order !== null && x.order > r.order; }).length;
      var verdict, color;
      if (rank === null) { verdict = "set duration"; color = "#e08a72"; }
      else if (r.cod === 0) { verdict = "no cost of delay"; color = "rgba(240,235,224,.5)"; }
      else if (rank === 1) { verdict = "#1 · sequence first"; color = "#7fd8b8"; }
      else if (rank === 2) { verdict = "#2 · next"; color = "#7fd8b8"; }
      else if (rank === 3) { verdict = "#3 · then"; color = "#a78bfa"; }
      else { verdict = "#" + rank + " · defer"; color = "rgba(240,235,224,.5)"; }
      return { idx: i, name: r.name, ubv: r.ubv, tc: r.tc, rroe: r.rroe, dur: r.dur,
               cod: r.cod, wsjf: r.wsjf, wsjfDisp: r.wsjf === null ? "—" : r.wsjf === 0 && r.cod > 0 ? "<0.01" : String(r.wsjf),
               rank: rank, verdict: verdict, color: color };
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
  function labelFor(f) {
    return f === "ubv" ? "User-business value" : f === "tc" ? "Time-criticality"
      : f === "rroe" ? "Risk-reduction or opportunity-enablement" : "Duration";
  }

  function init(container) {
    var rows = BOOK.map(function (r) { return { name: r.name, ubv: r.ubv, tc: r.tc, rroe: r.rroe, dur: r.dur }; });
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "WSJF / CD3 sequencer"));
    head.appendChild(el("span", "tl-panel__formula", "CoD ÷ duration"));
    container.appendChild(head);
    var note = el("p", "tl-panel__note");
    note.appendChild(document.createTextNode(
      "Cost of Delay (CoD) = User-Business Value (UBV) + Time-Criticality + Risk-Reduction/Opportunity-Enablement (RR/OE). WSJF = Cost of Delay ÷ duration. Type your own names and numbers."));
    note.appendChild(el("span", "tl-illus", "illustrative example"));
    container.appendChild(note);

    var scroll = el("div", "tl-scroll");
    var table = el("div", "tl-tbl tl-wsjf");
    var headr = el("div", "tl-tbl__row tl-tbl__row--head");
    [["Feature", ""], ["UBV", ""], ["Time-crit", ""], ["RR/OE", ""], ["Duration", ""], ["CoD", "r"], ["WSJF", "r"], ["Sequence", ""]].forEach(function (h) {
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
        input.step = "1";
        input.min = "0";
        input.setAttribute("inputmode", "decimal");
        input.setAttribute("aria-label", labelFor(f) + " for row " + (idx + 1));
        input.addEventListener("input", function () { r[f] = clampNum(input.value); render(); });
        var cell = el("label", "tl-num");
        cell.appendChild(el("span", "tl-num__l", f === "ubv" ? "UBV" : f === "tc" ? "Time-crit" : f === "rroe" ? "RR/OE" : "Duration"));
        cell.appendChild(input);
        row.appendChild(cell);
      });
      var cod = el("span", "tl-tbl__out");
      var wsjf = el("span", "tl-tbl__out tl-tbl__out--accent");
      var verdict = el("span", "tl-tbl__verdict");
      row.appendChild(cod); row.appendChild(wsjf); row.appendChild(verdict);
      table.appendChild(row);
      cells.push({ cod: cod, wsjf: wsjf, verdict: verdict });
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
      ["t", "the value is forcing the "],
      ["em", "conversation"],
      ["t", " — the decomposition, not the digit. Score the real top-5 backlog so the bet ranks against actual alternatives, not in isolation; halving duration "],
      ["em", "doubles"],
      ["t", " CD3, so a buy/embed option can beat a slow build."]
    ]);
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Reset to the example");
    preset.type = "button";
    preset.addEventListener("click", function () {
      rows.forEach(function (r, idx) { var b = BOOK[idx]; r.name = b.name; r.ubv = b.ubv; r.tc = b.tc; r.rroe = b.rroe; r.dur = b.dur; });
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
      var first = [];
      out.forEach(function (o, idx) {
        cells[idx].cod.textContent = String(o.cod);
        cells[idx].wsjf.textContent = o.wsjfDisp;
        cells[idx].verdict.textContent = o.verdict;
        cells[idx].verdict.style.color = o.color;
        if (o.rank === 1 && o.cod > 0) first.push(o.name || "row " + (idx + 1));
      });
      live.textContent = !first.length ? "" : (first.length > 1 ? "Tied for first: " : "Sequence first: ") + first.join(", ");
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.wsjf = { init: init, compute: compute, clampNum: clampNum, BOOK: BOOK };
})();
