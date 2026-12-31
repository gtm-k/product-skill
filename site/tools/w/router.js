/* Task router — vanilla port of the dc-runtime router chips.
   Parity contract: fixtures.json > router. task.key -> routeMap[key].
   The old page scroll-jumped to an in-page section; here each result links to
   its guide page (a hub enhancement — the routing logic is unchanged).
   Exposes window.psTools.router = { init, compute, TASKS, routeMap }. */
(function () {
  "use strict";

  var DISCIPLINES = [
    { key: "strategy", num: "01", title: "Strategy", tagline: "A focused sequence of bets — not a feature list.",
      blurb: "Strategy is what you say no to. Insights become bets become objectives, never a dated backlog.",
      frameworks: ["Product Operating Model", "DHM moat", "Playing-to-Win", "GLEe", "Ten Types"], url: "../guide/strategy/" },
    { key: "discovery", num: "02", title: "Discovery", tagline: "Knowing what to build is the constraint.",
      blurb: "A weekly habit, run by the trio. Every solution ladders to a real outcome; test the riskiest assumption first.",
      frameworks: ["Continuous Discovery", "Opportunity Solution Tree", "JTBD", "Product Kata"], url: "../guide/discovery/" },
    { key: "prioritization", num: "03", title: "Prioritization", tagline: "Match the method to the decision.",
      blurb: "The decision picks the method, not just the backlog size. Don't run them all.",
      frameworks: ["RICE", "ICE", "WSJF / CD3", "MoSCoW", "Kano", "LNO"], url: "../guide/prioritization/" },
    { key: "metrics", num: "04", title: "Metrics", tagline: "Pick one metric; ship its guardrail.",
      blurb: "Every metric is a bet that it tracks real value. Name how it could rise while value falls.",
      frameworks: ["North Star", "AARRR", "HEART", "Value-driver tree"], url: "../guide/metrics/" },
    { key: "ai", num: "05", title: "AI-Native PM", tagline: "Set the bar, ship small, test what fails.",
      blurb: "Before launch, set the quality bar and the hard limits. Then read real answers and write tests for the failures you saw.",
      frameworks: ["Evals-as-QA", "MVQ", "AIPDL", "Generative vs agentic"], url: "../guide/ai-native/" },
    { key: "gtm", num: "06", title: "GTM", tagline: "Position deliberately; launch to de-risk.",
      blurb: "Derive the five positioning components in order. Launch is risk reduction, not a date.",
      frameworks: ["Dunford positioning", "Crossing the Chasm", "JOLT Effect", "Launch de-risk"], url: "../guide/gtm/" },
    { key: "pricing", num: "07", title: "Pricing", tagline: "Price is a product decision.",
      blurb: "Have the willingness-to-pay talk during design. No WTP evidence, no spec.",
      frameworks: ["Price-before-product", "WTP", "EVC", "Leaders/Fillers/Killers"], url: "../guide/pricing/" },
    { key: "growth", num: "08", title: "Growth & PLG", tagline: "Build loops, not funnels.",
      blurb: "Hybrid-PLG is the reality at scale. Score accounts, not lone users; set the OEC before launch.",
      frameworks: ["PLG", "PQA > PQL", "Trustworthy A/B", "Growth loops"], url: "../guide/growth/" },
    { key: "org", num: "09", title: "Org & Roadmap", tagline: "Empowered teams, not feature teams.",
      blurb: "Leaders own objectives, teams own key results. The roadmap is alignment, not a dated promise.",
      frameworks: ["Operating Model", "Team Topologies", "OKR anti-cascade", "Now/Next/Later"], url: "../guide/org/" },
    { key: "career", num: "10", title: "Career", tagline: "Bet on judgment, not headcount.",
      blurb: "Coach to the gap, not the title. As AI cuts build cost, bet on problem selection, taste and eval ownership.",
      frameworks: ["Skills matrix", "Magic Loop", "Super-IC"], url: "../guide/career/" }
  ];
  var TEMPLATES = { key: "templates", num: "T", title: "Templates", tagline: "Pick one, fill it, lead with the decision.",
    blurb: "Route by reader: people who must agree → 10-section PRD first; a coding agent → 6-section AI-codegen PRD. If it uses AI, add the quality bar and the hard limits. Before you design, check on a small test set that the AI can do the job. After launch, add test cases from real failures.",
    frameworks: ["10-section PRD", "AI-codegen PRD", "Strategy doc", "OKR fill-in", "Business plan"], url: "../templates/" };

  var TASKS = [
    { label: "Decide what to build next", key: "prioritization" },
    { label: "Write a PRD", key: "templates" },
    { label: "Pick a success metric", key: "metrics" },
    { label: "Ship an AI feature", key: "ai" },
    { label: "Sharpen positioning", key: "gtm" },
    { label: "Set or defend pricing", key: "pricing" },
    { label: "Talk to customers", key: "discovery" },
    { label: "Plan a launch", key: "gtm" },
    { label: "Set a strategy", key: "strategy" },
    { label: "Run an experiment", key: "growth" },
    { label: "Level up my career", key: "career" }
  ];

  var routeMap = {};
  DISCIPLINES.forEach(function (d) { routeMap[d.key] = d; });
  routeMap.templates = TEMPLATES;

  // Exact routing: key -> card, or null for no selection.
  function compute(key) { return key ? (routeMap[key] || null) : null; }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function init(container) {
    var route = null;
    container.textContent = "";
    container.classList.add("tl-panel");

    var head = el("div", "tl-panel__head");
    head.appendChild(el("h3", "tl-panel__title", "Task router"));
    head.appendChild(el("span", "tl-panel__formula", "one task → one discipline"));
    container.appendChild(head);
    container.appendChild(el("p", "tl-panel__note",
      "Tap a task to see the one guide page that helps with it."));

    var chips = el("div", "tl-chips tl-chips--tasks");
    chips.setAttribute("role", "group");
    chips.setAttribute("aria-label", "Product tasks");
    var chipEls = [];
    TASKS.forEach(function (t) {
      var btn = el("button", "tl-chip tl-chip--task", t.label);
      btn.type = "button";
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", function () { route = t.key; render(t); });
      chips.appendChild(btn);
      chipEls.push({ btn: btn, task: t });
    });
    container.appendChild(chips);

    var result = el("div", "tl-route");
    result.setAttribute("aria-live", "polite");
    container.appendChild(result);

    var trap = el("p", "tl-trap");
    var b = el("b", null, "Calibration trap: ");
    trap.appendChild(b);
    trap.appendChild(document.createTextNode(
      "one page is enough for one task. Reaching for the whole toolbox every time is not judgment."));
    container.appendChild(trap);

    function render(activeTask) {
      chipEls.forEach(function (c) {
        var on = activeTask && c.task === activeTask;
        c.btn.classList.toggle("is-on", !!on);
        c.btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      result.textContent = "";
      var card = compute(route);
      if (!card) {
        result.appendChild(el("p", "tl-route__empty", "Your page shows here."));
        return;
      }
      var wrap = el("div", "tl-route__card");
      wrap.appendChild(el("div", "tl-route__num", card.num));
      var body = el("div", "tl-route__body");
      body.appendChild(el("div", "tl-route__kick", "Go to · " + card.title));
      body.appendChild(el("h4", "tl-route__title", card.tagline));
      body.appendChild(el("p", "tl-route__blurb", card.blurb));
      var fws = el("div", "tl-route__fws");
      card.frameworks.forEach(function (fw) { fws.appendChild(el("span", "tl-route__fw", fw)); });
      body.appendChild(fws);
      var link = el("a", "tl-route__link", "Open the " + card.title + " guide →");
      link.setAttribute("href", card.url);
      body.appendChild(link);
      wrap.appendChild(body);
      result.appendChild(wrap);
    }
    render(null);
  }

  window.psTools = window.psTools || {};
  window.psTools.router = { init: init, compute: compute, TASKS: TASKS, routeMap: routeMap };
})();
