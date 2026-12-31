/* Bottom-up TAM / SAM / SOM builder — SKILL.md §Market-entry.
   Size the market bottom-up (units × price), NOT as a top-down % of a headline
   figure. Per segment: count × price = TAM; × reachable% = SAM; × obtainable% = SOM.
   Preset segments are ILLUSTRATIVE.
   Exposes window.psTools.tamsamsom = { init, compute, clampNum, clampPct, BOOK }. */
(function () {
  "use strict";

  var BOOK = [
    { name: "Enterprise", count: 5000, reach: 40, obtain: 10, price: 50000 },
    { name: "Mid-market", count: 40000, reach: 30, obtain: 8, price: 12000 },
    { name: "SMB", count: 500000, reach: 15, obtain: 3, price: 1200 }
  ];
  var FIELDS = ["count", "reach", "obtain", "price"];

  function clampNum(str) {
    var v = parseFloat(str);
    return isNaN(v) ? 0 : Math.max(0, v);
  }
  function clampPct(str) {
    var v = parseFloat(str);
    if (isNaN(v)) return 0;
    return Math.max(0, Math.min(100, v));
  }
  // 12 significant digits: removes float noise (0.1 + 0.2) before a sum is rounded or compared.
  function clean(n) { return Number(n.toPrecision(12)); }
  // Compact money — $1.33B / $334M / $24k / $500.
  function fmtBig(n) {
    n = clean(n || 0);
    // Each unit starts where the one below would round up to it: $999,600 is "$1M", not "$1000k".
    if (n >= 999.95e6) return "$" + (Math.round(clean(n / 1e7)) / 100) + "B";
    if (n >= 999.5e3) return "$" + (Math.round(clean(n / 1e5)) / 10) + "M";
    if (n >= 999.5) return "$" + Math.round(clean(n / 1e3)) + "k";
    return "$" + Math.round(n);
  }

  // Pure bottom-up roll-up across segments.
  function compute(rows) {
    var tam = 0, sam = 0, som = 0;
    var per = rows.map(function (r) {
      var t = r.count * r.price;
      var s = r.count * (r.reach / 100) * r.price;
      var o = r.count * (r.reach / 100) * (r.obtain / 100) * r.price;
      tam += t; sam += s; som += o;
      return { name: r.name, tam: t, sam: s, som: o };
    });
    return { rows: per, tam: tam, sam: sam, som: som,
             tamDisp: fmtBig(tam), samDisp: fmtBig(sam), somDisp: fmtBig(som) };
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
    return f === "count" ? "Potential accounts" : f === "reach" ? "Reachable percent"
      : f === "obtain" ? "Obtainable percent" : "Annual price";
  }

  function init(container) {
    var rows = BOOK.map(function (r) { return { name: r.name, count: r.count, reach: r.reach, obtain: r.obtain, price: r.price }; });
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "TAM / SAM / SOM builder"));
    head.appendChild(el("span", "tl-panel__formula", "count × reach% × obtain% × price"));
    container.appendChild(head);
    var note = el("p", "tl-panel__note");
    note.appendChild(document.createTextNode(
      "Build the market from the segments up: how many accounts, what share you can reach, what share of those you can realistically win, and the annual price. Type your own names and numbers."));
    note.appendChild(el("span", "tl-illus", "illustrative example"));
    container.appendChild(note);

    var scroll = el("div", "tl-scroll");
    var table = el("div", "tl-tbl tl-tam");
    var headr = el("div", "tl-tbl__row tl-tbl__row--head");
    [["Segment", ""], ["Accounts", ""], ["Reach %", ""], ["Obtain %", ""], ["Price / yr", ""]].forEach(function (h) {
      headr.appendChild(el("span", "tl-tbl__h", h[0]));
    });
    table.appendChild(headr);
    rows.forEach(function (r, idx) {
      var row = el("div", "tl-tbl__row");
      var nameIn = document.createElement("input");
      nameIn.type = "text";
      nameIn.className = "tl-input tl-input--name";
      nameIn.value = r.name;
      nameIn.setAttribute("aria-label", "Name of row " + (idx + 1));
      nameIn.addEventListener("input", function () { r.name = nameIn.value; });
      row.appendChild(nameIn);
      FIELDS.forEach(function (f) {
        var input = document.createElement("input");
        input.type = "number"; input.className = "tl-input tl-input--num";
        input.value = String(r[f]);
        input.min = "0"; input.step = "1";
        if (f === "reach" || f === "obtain") input.max = "100";
        input.setAttribute("inputmode", "decimal");
        input.setAttribute("aria-label", labelFor(f) + " for row " + (idx + 1));
        input.addEventListener("input", function () {
          r[f] = (f === "reach" || f === "obtain") ? clampPct(input.value) : clampNum(input.value);
          render();
        });
        row.appendChild(input);
      });
      table.appendChild(row);
    });
    scroll.appendChild(table);
    container.appendChild(scroll);

    var readout = el("div", "tl-readout");
    readout.setAttribute("aria-live", "polite");
    readout.style.marginTop = "18px";
    var lines = {};
    [["tam", "TAM · total market"], ["sam", "SAM · serviceable / reachable"], ["som", "SOM · realistically obtainable"]].forEach(function (d) {
      var l = el("div", "tl-line");
      l.appendChild(el("span", "tl-line__k", d[1]));
      var v = el("span", "tl-line__v" + (d[0] === "som" ? " tl-line__v--accent" : ""));
      l.appendChild(v);
      readout.appendChild(l);
      lines[d[0]] = v;
    });
    container.appendChild(readout);

    var trap = el("p", "tl-trap");
    rich(trap, [
      ["b", "Calibration trap: "],
      ["t", "bottom-up, "],
      ["em", "not"],
      ["t", " a top-down % of a headline figure — “1% of a $10B market” is a wish, not a plan."]
    ]);
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Reset to the example");
    preset.type = "button";
    preset.addEventListener("click", function () {
      rows.forEach(function (r, idx) { var b = BOOK[idx]; r.name = b.name; FIELDS.forEach(function (f) { r[f] = b[f]; }); });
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
      lines.tam.textContent = out.tamDisp;
      lines.sam.textContent = out.samDisp;
      lines.som.textContent = out.somDisp;
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.tamsamsom = { init: init, compute: compute, clampNum: clampNum, clampPct: clampPct, BOOK: BOOK };
})();
