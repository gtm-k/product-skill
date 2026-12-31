/* Kano classifier — SKILL.md §Prioritization (Noriaki Kano).
   Each feature gets a functional (if present) + dysfunctional (if absent)
   answer; the standard Kano evaluation table maps the pair to a category:
   Attractive / Performance / Must-be / Indifferent / Reverse / Questionable.
   Preset rows are ILLUSTRATIVE, chosen to hit five of the six cells.
   Exposes window.psTools.kano = { init, compute, classify, VALUES, TABLE, CAT, BOOK }. */
(function () {
  "use strict";

  // Answer order = row/column index into the Kano table.
  var VALUES = ["like", "expect", "neutral", "tolerate", "dislike"];
  var ANSWER_LABEL = {
    like: "I like it", expect: "I expect it", neutral: "Neutral",
    tolerate: "I can tolerate it", dislike: "I dislike it"
  };
  // Standard Kano evaluation table [functional][dysfunctional].
  var TABLE = [
    ["Q", "A", "A", "A", "P"], // functional = like
    ["R", "I", "I", "I", "M"], // functional = expect (must-be)
    ["R", "I", "I", "I", "M"], // functional = neutral
    ["R", "I", "I", "I", "M"], // functional = tolerate (live-with)
    ["R", "R", "R", "R", "Q"]  // functional = dislike
  ];
  var CAT = { A: "Attractive", P: "Performance", M: "Must-be", I: "Indifferent", R: "Reverse", Q: "Questionable" };
  var COLOR = { A: "#7fd8b8", P: "#a78bfa", M: "#f0ebe0", I: "rgba(240,235,224,.5)", R: "#e08a72", Q: "#e08a72" };

  var BOOK = [
    { name: "One-tap checkout", func: "like", dys: "dislike" },   // Performance
    { name: "Surprise reward", func: "like", dys: "neutral" },    // Attractive
    { name: "Data encryption", func: "expect", dys: "dislike" },  // Must-be
    { name: "Confetti animation", func: "neutral", dys: "neutral" }, // Indifferent
    { name: "Forced annual billing", func: "dislike", dys: "like" }  // Reverse
  ];

  function idx(v) { return VALUES.indexOf(v); }

  // Pure: map a (functional, dysfunctional) answer pair to its Kano category.
  function classify(funcVal, dysVal) {
    var fi = idx(funcVal), di = idx(dysVal);
    var code = (fi >= 0 && di >= 0) ? TABLE[fi][di] : "Q";
    return { code: code, name: CAT[code], color: COLOR[code] };
  }
  function compute(features) {
    return features.map(function (f) {
      var c = classify(f.func, f.dys);
      return { name: f.name, func: f.func, dys: f.dys, code: c.code, category: c.name, color: c.color };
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
  function select(value, aria, onChange) {
    var sel = document.createElement("select");
    sel.className = "tl-select";
    sel.setAttribute("aria-label", aria);
    VALUES.forEach(function (v) {
      var opt = document.createElement("option");
      opt.value = v; opt.textContent = ANSWER_LABEL[v];
      if (v === value) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", function () { onChange(sel.value); });
    return sel;
  }

  function init(container) {
    var feats = BOOK.map(function (f) { return { name: f.name, func: f.func, dys: f.dys }; });
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Kano classifier"));
    head.appendChild(el("span", "tl-panel__formula", "functional × dysfunctional"));
    container.appendChild(head);
    var note = el("p", "tl-panel__note");
    note.appendChild(document.createTextNode(
      "For each feature, enter how customers feel if it IS present, and if it is NOT. The standard Kano table gives the category. Type your own names."));
    note.appendChild(el("span", "tl-illus", "illustrative example"));
    container.appendChild(note);

    var scroll = el("div", "tl-scroll");
    var table = el("div", "tl-tbl tl-kano");
    var headr = el("div", "tl-tbl__row tl-tbl__row--head");
    [["Feature", ""], ["If present…", ""], ["If absent…", ""], ["Category", ""]].forEach(function (h) {
      headr.appendChild(el("span", "tl-tbl__h", h[0]));
    });
    table.appendChild(headr);

    var cells = [];
    feats.forEach(function (f, i) {
      var row = el("div", "tl-tbl__row");
      var nameIn = document.createElement("input");
      nameIn.type = "text";
      nameIn.className = "tl-input tl-input--name";
      nameIn.value = f.name;
      nameIn.setAttribute("aria-label", "Name of row " + (i + 1));
      nameIn.addEventListener("input", function () { f.name = nameIn.value; });
      row.appendChild(nameIn);
      row.appendChild(select(f.func, "How customers feel if row " + (i + 1) + " is present", function (v) { f.func = v; render(); }));
      row.appendChild(select(f.dys, "How customers feel if row " + (i + 1) + " is absent", function (v) { f.dys = v; render(); }));
      var cat = el("span", "tl-tbl__verdict");
      row.appendChild(cat);
      table.appendChild(row);
      cells.push(cat);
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
      ["t", "delighters decay into "],
      ["em", "expected"],
      ["t", " over time — today's Attractive is next year's Must-be, so re-survey. A contradictory pair reads Questionable: re-ask the question, don't average it."]
    ]);
    container.appendChild(trap);

    var preset = el("button", "tl-preset", "Reset to the example");
    preset.type = "button";
    preset.addEventListener("click", function () {
      feats.forEach(function (f, idx2) { f.name = BOOK[idx2].name; f.func = BOOK[idx2].func; f.dys = BOOK[idx2].dys; });
      var rowEls = container.querySelectorAll(".tl-tbl__row:not(.tl-tbl__row--head)");
      Array.prototype.forEach.call(rowEls, function (rowEl, idx2) {
        rowEl.querySelector(".tl-input--name").value = feats[idx2].name;
        var sels = rowEl.querySelectorAll("select");
        sels[0].value = feats[idx2].func; sels[1].value = feats[idx2].dys;
      });
      render();
    });
    container.appendChild(preset);

    function render() {
      var out = compute(feats);
      var counts = {};
      out.forEach(function (o, i) {
        cells[i].textContent = o.category;
        cells[i].style.color = o.color;
        counts[o.category] = (counts[o.category] || 0) + 1;
      });
      var order = ["Attractive", "Performance", "Must-be", "Indifferent", "Reverse", "Questionable"];
      live.textContent = order.filter(function (c) { return counts[c]; })
        .map(function (c) { return c + ": " + counts[c]; }).join(" · ");
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.kano = { init: init, compute: compute, classify: classify, VALUES: VALUES, TABLE: TABLE, CAT: CAT, BOOK: BOOK };
})();
