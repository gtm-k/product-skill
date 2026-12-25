/* Positioning statement builder — vanilla port of the dc-runtime tool.
   Parity contract: fixtures.json > positioning.
   Exposes window.psTools.positioning = { init, compute, BOOK, FIELDS }. */
(function () {
  "use strict";

  var FIELDS = [
    { f: "target", label: "Target", hint: "best-fit customers" },
    { f: "need", label: "Their need", hint: "completes “who …”" },
    { f: "product", label: "Product name", hint: "yours; swap in a rival to test" },
    { f: "category", label: "Market category", hint: "frame of reference" },
    { f: "benefit", label: "Value / benefit", hint: "starts with a verb" },
    { f: "alt", label: "Competitive alternative", hint: "incl. do-nothing" },
    { f: "diff", label: "Differentiation", hint: "only-you capability; starts with a verb" }
  ];
  var BOOK = {
    target: "mid-market RevOps teams",
    need: "can't trust their forecast",
    product: "[Product]",
    category: "revenue-intelligence platform",
    benefit: "makes the board number defensible every quarter",
    alt: "spreadsheets and gut feel",
    diff: "reconciles CRM and billing in real time"
  };

  // Exact string assembly from the source (empty field -> bracket placeholder).
  function compute(p) {
    return "For " + (p.target || "[target]") +
      " who " + (p.need || "[need]") +
      ", " + (p.product || "[product]") + " is a " + (p.category || "[category]") +
      " that " + (p.benefit || "[benefit]") +
      ". Unlike " + (p.alt || "[primary alternative]") +
      ", our product " + (p.diff || "[differentiation]") + ".";
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function init(container) {
    var state = { target: BOOK.target, need: BOOK.need, product: BOOK.product, category: BOOK.category,
                  benefit: BOOK.benefit, alt: BOOK.alt, diff: BOOK.diff };
    container.textContent = "";
    container.classList.add("tl-panel", "tl-panel--light");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Positioning statement builder"));
    head.appendChild(el("span", "tl-panel__formula tl-panel__formula--light", "Moore's statement"));
    container.appendChild(head);
    container.appendChild(el("p", "tl-panel__note tl-panel__note--light",
      "Derive Dunford's five components first. These seven fields fill Moore's statement: a compression check, not the method."));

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
