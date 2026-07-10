/* Blind-spot tagger — vanilla port of the dc-runtime tool.
   Parity contract: fixtures.json > blindspot.
   Exposes window.psTools.blindspot = { init, compute, ITEMS, LEVELS }. */
(function () {
  "use strict";

  var ITEMS = [
    { k: "framework", label: "Framework bias + the alternative you didn't pick" },
    { k: "context", label: "Context bias (stage / size / industry assumed)" },
    { k: "survivorship", label: "Survivorship — are the examples outlier winners?" },
    { k: "recency", label: "Recency — durable, or trend-driven?" },
    { k: "contrarian", label: "A substantive contrarian view, not a token caveat" }
  ];
  var LEVELS = ["VERY HIGH", "HIGH", "MODERATE", "LOW", "SPECULATIVE"];

  // Exact decision-tag logic from source.
  function compute(state) {
    var checked = ITEMS.filter(function (i) { return !!state.checks[i.k]; }).length;
    if (state.stakes === "high") {
      return checked === 5
        ? "✓ Full check passed · confidence " + state.conf + " — all five blind spots named, act with the stated conviction."
        : "⚠ " + checked + "/5 named · confidence caps at MODERATE until all five are addressed, not gestured at.";
    }
    return "Blind spot: [most load-bearing assumption] · counter-take: [strongest opposing view] · confidence " + state.conf + ".";
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function init(container) {
    var state = {
      stakes: "high",
      checks: { framework: false, context: false, survivorship: false, recency: false, contrarian: false },
      conf: "MODERATE"
    };
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Blind-spot tagger"));
    head.appendChild(el("span", "tl-panel__formula", "match ritual to stakes"));
    container.appendChild(head);
    container.appendChild(el("p", "tl-panel__note", "Match the ritual to the stakes; generate a decision tag."));

    // Stakes toggle (radio semantics)
    var stakesWrap = el("div", "tl-seg");
    stakesWrap.setAttribute("role", "radiogroup");
    stakesWrap.setAttribute("aria-label", "Decision stakes");
    var stakeBtns = {};
    [["high", "High-stakes"], ["low", "Routine"]].forEach(function (s) {
      var btn = el("button", "tl-seg__btn", s[1]);
      btn.type = "button";
      btn.setAttribute("role", "radio");
      btn.addEventListener("click", function () { state.stakes = s[0]; render(); });
      stakesWrap.appendChild(btn);
      stakeBtns[s[0]] = btn;
    });
    container.appendChild(stakesWrap);

    // Five-point checklist (only meaningful for high stakes)
    var checksWrap = el("div", "tl-checks");
    checksWrap.setAttribute("aria-label", "Blind-spot checklist");
    var checkBtns = {};
    ITEMS.forEach(function (item) {
      var btn = el("button", "tl-check");
      btn.type = "button";
      btn.setAttribute("aria-pressed", "false");
      var box = el("span", "tl-check__box", "");
      box.setAttribute("aria-hidden", "true");
      btn.appendChild(box);
      btn.appendChild(el("span", "tl-check__label", item.label));
      btn.addEventListener("click", function () {
        state.checks[item.k] = !state.checks[item.k];
        render();
      });
      checksWrap.appendChild(btn);
      checkBtns[item.k] = btn;
    });
    container.appendChild(checksWrap);

    // Confidence chips (radio semantics)
    container.appendChild(el("div", "tl-sublabel", "Confidence"));
    var confWrap = el("div", "tl-chips");
    confWrap.setAttribute("role", "radiogroup");
    confWrap.setAttribute("aria-label", "Confidence level");
    var confBtns = {};
    LEVELS.forEach(function (lvl) {
      var btn = el("button", "tl-chip", lvl);
      btn.type = "button";
      btn.setAttribute("role", "radio");
      btn.addEventListener("click", function () { state.conf = lvl; render(); });
      confWrap.appendChild(btn);
      confBtns[lvl] = btn;
    });
    container.appendChild(confWrap);

    // Decision tag output
    var tagBox = el("div", "tl-tagbox");
    tagBox.appendChild(el("div", "tl-tagbox__cap", "Decision tag"));
    var tagOut = el("p", "tl-tag");
    tagOut.setAttribute("aria-live", "polite");
    tagBox.appendChild(tagOut);
    container.appendChild(tagBox);

    var trap = el("p", "tl-trap");
    var b = el("b", null, "Calibration trap: ");
    trap.appendChild(b);
    trap.appendChild(document.createTextNode(
      "run the full five-point check for high-stakes / irreversible calls; a one-line tag otherwise. " +
      "Drop the ritual, never the thought."));
    container.appendChild(trap);

    function render() {
      var high = state.stakes === "high";
      stakeBtns.high.classList.toggle("is-on", high);
      stakeBtns.high.setAttribute("aria-checked", high ? "true" : "false");
      stakeBtns.low.classList.toggle("is-on", !high);
      stakeBtns.low.setAttribute("aria-checked", !high ? "true" : "false");
      checksWrap.hidden = !high;
      ITEMS.forEach(function (item) {
        var on = !!state.checks[item.k];
        checkBtns[item.k].classList.toggle("is-on", on);
        checkBtns[item.k].setAttribute("aria-pressed", on ? "true" : "false");
        checkBtns[item.k].querySelector(".tl-check__box").textContent = on ? "✓" : "";
      });
      LEVELS.forEach(function (lvl) {
        var on = state.conf === lvl;
        confBtns[lvl].classList.toggle("is-on", on);
        confBtns[lvl].setAttribute("aria-checked", on ? "true" : "false");
      });
      tagOut.textContent = compute(state);
    }
    render();
  }

  window.psTools = window.psTools || {};
  window.psTools.blindspot = { init: init, compute: compute, ITEMS: ITEMS, LEVELS: LEVELS };
})();
