/* Positioning statement builder — vanilla port of the dc-runtime tool.
   Parity contract: fixtures.json > positioning.
   Exposes window.psTools.positioning = { init, compute, BOOK, FIELDS }. */
(function () {
  "use strict";

  var FIELDS = [
    { f: "target", label: "Target market", hint: "who cares most" },
    { f: "need", label: "Their need", hint: "the job to be done" },
    { f: "category", label: "Market category", hint: "frame of reference" },
    { f: "benefit", label: "Value / benefit", hint: "what it lets them do" },
    { f: "alt", label: "Competitive alternative", hint: "incl. do-nothing" },
    { f: "diff", label: "Differentiation", hint: "only-you capability" }
  ];
  var BOOK = {
    target: "mid-market RevOps teams",
    need: "trust their forecast",
    category: "revenue-intelligence platform",
    benefit: "the board number is defensible every quarter",
    alt: "spreadsheets and gut feel",
    diff: "we reconcile CRM and billing in real time"
  };

  // Exact string assembly from the source (empty field -> bracket placeholder).
  function compute(p) {
    return "For " + (p.target || "[target]") +
      " who " + (p.need || "[need]") +
      ", we are a " + (p.category || "[category]") +
      " that " + (p.benefit || "[benefit]") +
      ". Unlike " + (p.alt || "[alternative]") +
      ", " + (p.diff || "[differentiation]") + ".";
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function init(container) {
    var state = { target: BOOK.target, need: BOOK.need, category: BOOK.category,
                  benefit: BOOK.benefit, alt: BOOK.alt, diff: BOOK.diff };
    container.textContent = "";
    container.classList.add("tl-panel", "tl-panel--light");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Positioning statement builder"));
    head.appendChild(el("span", "tl-panel__formula tl-panel__formula--light", "Dunford → Moore"));
    container.appendChild(head);
    container.appendChild(el("p", "tl-panel__note tl-panel__note--light",
      "Fill the five components in order; the one-line statement assembles live."));

    var grid = el("div", "tl-fields");
    var out; // statement node, updated on input
    FIELDS.forEach(function (spec) {
      var label = el("label", "tl-field");
      var cap = el("span", "tl-field__label");
      cap.appendChild(document.createTextNode(spec.label + " "));
      cap.appendChild(el("span", "tl-field__hint", "· " + spec.hint));
      var input = document.createElement("input");
      input.type = "text";
      input.className = "tl-input tl-input--text";
      input.value = state[spec.f];
      input.setAttribute("aria-label", spec.label + " (" + spec.hint + ")");
      input.addEventListener("input", function () {
        state[spec.f] = input.value;
        render();
      });
      label.appendChild(cap);
      label.appendChild(input);
      grid.appendChild(label);
    });
    container.appendChild(grid);

    var box = el("div", "tl-statement-box");
    box.appendChild(el("div", "tl-statement-box__cap", "Your positioning statement"));
    out = el("p", "tl-statement");
    out.setAttribute("aria-live", "polite");
    box.appendChild(out);
    container.appendChild(box);

    var trap = el("p", "tl-trap tl-trap--light");
    var b = el("b", null, "Substitutability test: ");
    trap.appendChild(b);
    trap.appendChild(document.createTextNode(
      "swap a rival's name in; if the statement still reads true, it isn't differentiated yet."));
    container.appendChild(trap);

    var preset = el("button", "tl-preset tl-preset--light", "Try the book's numbers");
    preset.type = "button";
    preset.addEventListener("click", function () {
      Object.keys(BOOK).forEach(function (k) { state[k] = BOOK[k]; });
      var inputs = grid.querySelectorAll("input");
      FIELDS.forEach(function (spec, i) { inputs[i].value = state[spec.f]; });
      render();
    });
    container.appendChild(preset);

    function render() { out.textContent = compute(state); }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.positioning = { init: init, compute: compute, BOOK: BOOK, FIELDS: FIELDS };
})();
