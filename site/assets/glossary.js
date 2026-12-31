/* ============================================================
   product-skill * glossary layer
   A dependency-free enhancement: on load, wrap the first
   occurrence per page of each acronym (inside <main> only) in an
   accessible trigger that opens a shared, anchored popover with
   the full name, a plain-language gloss, and a link to the A-Z.
   No JS -> nothing is wrapped and every page renders unchanged.
   Leans on site.css tokens via glossary.css. Does not touch site.js.
   Dictionary is generated from a single source (gen_glossary.py).
   ============================================================ */
(function () {
  "use strict";

  var TERMS = {
  "RICE": [
    "Reach, Impact, Confidence, Effort",
    "Score = Reach x Impact x Confidence / Effort."
  ],
  "ICE": [
    "Impact, Confidence, Ease",
    "A faster, rougher three-factor priority score."
  ],
  "WSJF": [
    "Weighted Shortest Job First",
    "Cost of delay divided by job duration."
  ],
  "CD3": [
    "Cost of Delay Divided by Duration",
    "Sequences work by delay cost per week."
  ],
  "MoSCoW": [
    "Must, Should, Could, Won't",
    "Sorts scope into four commitment tiers."
  ],
  "ODI": [
    "Outcome-Driven Innovation",
    "Scores unmet needs by importance and satisfaction."
  ],
  "LLM": [
    "Large Language Model",
    "The kind of AI model behind chat assistants and AI features."
  ],
  "LNO": [
    "Leverage, Neutral, Overhead",
    "Triage your own tasks by payoff (Doshi)."
  ],
  "GEM": [
    "Growth, Engagement, Monetization",
    "Balance a portfolio across these three goals (Biddle)."
  ],
  "JTBD": [
    "Jobs To Be Done",
    "Frame the job a product is hired for."
  ],
  "OST": [
    "Opportunity Solution Tree",
    "Outcome to opportunities to solutions to tests (Torres)."
  ],
  "QFD": [
    "Quality Function Deployment",
    "Translates customer needs into engineering specs."
  ],
  "OKR": [
    "Objectives and Key Results",
    "One goal plus a few measurable results."
  ],
  "KR": [
    "Key Result",
    "A measurable outcome under an objective."
  ],
  "DHM": [
    "Delight, Hard-to-copy, Margin-enhancing",
    "The three tests of a durable moat (Biddle)."
  ],
  "GLEe": [
    "Get-big, Lead, Expand",
    "Sequences a long strategic arc in order (Biddle)."
  ],
  "POM": [
    "Product Operating Model",
    "How empowered teams are structured to deliver (Cagan)."
  ],
  "SVPG": [
    "Silicon Valley Product Group",
    "Cagan's firm; source of empowered-team ideas."
  ],
  "PCI": [
    "Product-Line Commonality Index",
    "How much a product line shares components."
  ],
  "GVI": [
    "Generational Variety Index",
    "Estimated redesign effort a component will need."
  ],
  "NPD": [
    "New Product Development",
    "The academic discipline of launching new products."
  ],
  "TAM": [
    "Total Addressable Market",
    "All demand if you captured everyone."
  ],
  "SAM": [
    "Serviceable Addressable Market",
    "The slice your model can actually reach."
  ],
  "SOM": [
    "Serviceable Obtainable Market",
    "The share you can realistically win."
  ],
  "APP": [
    "Aggregate Project Plan",
    "Sets the portfolio mix and capacity math."
  ],
  "PESTEL": [
    "Political, Economic, Social, Technological, Environmental, Legal",
    "A macro-environment scan across six forces."
  ],
  "OEC": [
    "Overall Evaluation Criterion",
    "The single metric an experiment optimizes."
  ],
  "AARRR": [
    "Acquisition, Activation, Retention, Revenue, Referral",
    "The five pirate-metric stages of growth (McClure)."
  ],
  "HEART": [
    "Happiness, Engagement, Adoption, Retention, Task-success",
    "Google's five-lens UX metric framework."
  ],
  "NRR": [
    "Net Revenue Retention",
    "Revenue kept and expanded from existing customers."
  ],
  "MAU": [
    "Monthly Active Users",
    "Distinct users active in a month."
  ],
  "DAU": [
    "Daily Active Users",
    "Distinct users active in a day."
  ],
  "LTV": [
    "Lifetime Value",
    "Total profit expected from one customer."
  ],
  "CAC": [
    "Customer Acquisition Cost",
    "What it costs to win one customer."
  ],
  "KPI": [
    "Key Performance Indicator",
    "A headline metric a team is judged on."
  ],
  "GMV": [
    "Gross Merchandise Value",
    "Total value of goods sold through a marketplace."
  ],
  "EBIT": [
    "Earnings Before Interest and Taxes",
    "Operating profit before financing and tax."
  ],
  "PMF": [
    "Product-Market Fit",
    "Evidence a market genuinely wants the product."
  ],
  "PLG": [
    "Product-Led Growth",
    "The product itself drives acquisition and expansion."
  ],
  "PLC": [
    "Product Life Cycle",
    "A product's arc from launch to decline."
  ],
  "PQL": [
    "Product-Qualified Lead",
    "A user whose usage signals buying intent."
  ],
  "PQA": [
    "Product-Qualified Account",
    "An account scored on aggregate product usage (Verna)."
  ],
  "TTV": [
    "Time To Value",
    "How long until a user first benefits."
  ],
  "MVQ": [
    "Minimum Viable Quality",
    "A per-feature quality bar in three tiers (Nika)."
  ],
  "AIPDL": [
    "AI Product Development Lifecycle",
    "Nika's six-stage lifecycle for AI products."
  ],
  "TPR": [
    "True Positive Rate",
    "Share of real failures the eval catches."
  ],
  "TNR": [
    "True Negative Rate",
    "Share of good outputs correctly passed."
  ],
  "ROC-AUC": [
    "Area Under the ROC Curve",
    "One score for a classifier's ranking quality."
  ],
  "F1": [
    "F1 score",
    "Harmonic mean of precision and recall."
  ],
  "SRM": [
    "Sample Ratio Mismatch",
    "Traffic split differs significantly from the intended design."
  ],
  "SUTVA": [
    "Stable Unit Treatment Value Assumption",
    "One unit's treatment doesn't affect another's outcome."
  ],
  "EVC": [
    "Economic Value to Customer",
    "Next-best price plus the extra value delivered, minus switching cost."
  ],
  "WTP": [
    "Willingness To Pay",
    "The most a customer would pay."
  ],
  "PSM": [
    "Price Sensitivity Meter",
    "Van Westendorp survey finding an acceptable price band."
  ],
  "G/B/B": [
    "Good, Better, Best",
    "Three-tier packaging using anchoring and center-stage psychology; a decoy tier only sparingly, never deceptively."
  ],
  "BEP": [
    "Break-Even Point",
    "Fixed costs divided by contribution margin per unit."
  ],
  "ROS": [
    "Return on Sales",
    "Operating profit as a share of revenue."
  ],
  "ROI": [
    "Return on Investment",
    "Gain relative to the cost of a bet."
  ],
  "GTM": [
    "Go-To-Market",
    "The plan for launching and selling a product."
  ],
  "FOMU": [
    "Fear Of Messing Up",
    "Buyer indecision, a separate stall from status-quo preference."
  ],
  "NPS": [
    "Net Promoter Score",
    "Recommend score: promoters minus detractors."
  ],
  "PRD": [
    "Product Requirements Document",
    "The spec of what to build and why."
  ],
  "ECOA": [
    "Equal Credit Opportunity Act",
    "US law barring discrimination in lending."
  ],
  "PSD2": [
    "Payment Services Directive 2",
    "EU rules for payments and open banking."
  ],
  "SCA": [
    "Strong Customer Authentication",
    "EU rule requiring multi-factor payment checks."
  ],
  "AML": [
    "Anti-Money-Laundering",
    "Rules to detect and block illicit funds."
  ],
  "BAA": [
    "Business Associate Agreement",
    "HIPAA contract for handling protected health data."
  ],
  "FHIR": [
    "Fast Healthcare Interoperability Resources",
    "A modern standard for exchanging health data."
  ],
  "HL7": [
    "Health Level Seven",
    "Long-standing healthcare data-exchange standards body."
  ],
  "SaMD": [
    "Software as a Medical Device",
    "Software regulated as a medical device."
  ],
  "CDS": [
    "Clinical Decision Support",
    "Software that guides clinicians' decisions."
  ],
  "EHR": [
    "Electronic Health Record",
    "A patient's digital medical record system."
  ],
  "IRB": [
    "Institutional Review Board",
    "Ethics board approving human-subject studies."
  ],
  "HIPAA": [
    "Health Insurance Portability and Accountability Act",
    "US law protecting patient health data."
  ],
  "SSO": [
    "Single Sign-On",
    "One login across multiple applications."
  ],
  "SAML": [
    "Security Assertion Markup Language",
    "An XML standard for enterprise single sign-on."
  ],
  "OIDC": [
    "OpenID Connect",
    "An identity layer on top of OAuth."
  ],
  "SCIM": [
    "System for Cross-domain Identity Management",
    "A standard for syncing user accounts."
  ],
  "IdP": [
    "Identity Provider",
    "The service that authenticates users."
  ],
  "SOC 2": [
    "Service Organization Control 2",
    "An audit of security and data-handling controls."
  ],
  "HiPPO": [
    "Highest-Paid Person's Opinion",
    "When authority overrides data in decisions."
  ],
  "CPO": [
    "Chief Product Officer",
    "The executive who owns product strategy."
  ],
  "ProdOps": [
    "Product Operations",
    "The function that scales product-team practice."
  ]
};

  /* words that only this page explains (topic pages) */
  var own = document.getElementById("ps-gloss-page");
  if (own) {
    try {
      var add = JSON.parse(own.textContent);
      for (var word in add) { if (Object.prototype.hasOwnProperty.call(add, word)) TERMS[word] = add[word]; }
    } catch (e) { /* the page still reads well without them */ }
  }

  var main = document.querySelector("main");
  if (!main) return;

  /* ---- depth-aware prefix, read from this script's own src ---- */
  var me = document.currentScript;
  if (!me) {
    var ss = document.getElementsByTagName("script");
    for (var s = ss.length - 1; s >= 0; s--) {
      if ((ss[s].getAttribute("src") || "").indexOf("glossary.js") > -1) { me = ss[s]; break; }
    }
  }
  var src = me ? (me.getAttribute("src") || "") : "";
  var prefix = src.replace(/assets\/glossary\.js.*$/, "");
  var glossaryHref = prefix + "reference/#glossary";

  /* ---- one shared popover, repositioned per trigger ---- */
  var pop = document.createElement("div");
  pop.className = "ps-gloss-pop";
  pop.id = "ps-gloss-pop";
  pop.setAttribute("role", "tooltip");
  pop.hidden = true;
  var elFull = document.createElement("p"); elFull.className = "ps-gloss-pop__full";
  var elGloss = document.createElement("p"); elGloss.className = "ps-gloss-pop__gloss";
  var elLink = document.createElement("a"); elLink.className = "ps-gloss-pop__link";
  elLink.textContent = "Glossary \u2192";
  elLink.setAttribute("href", glossaryHref);
  pop.appendChild(elFull); pop.appendChild(elGloss); pop.appendChild(elLink);
  document.body.appendChild(pop);

  var activeBtn = null, raf = 0;

  function positionPop(btn) {
    pop.hidden = false;
    var r = btn.getBoundingClientRect();
    var pw = pop.offsetWidth, ph = pop.offsetHeight;
    var vw = document.documentElement.clientWidth;
    var vh = document.documentElement.clientHeight;
    var m = 8;
    var left = r.left;
    if (left + pw > vw - m) left = vw - m - pw;
    if (left < m) left = m;
    var top = r.bottom + 8;
    if (top + ph > vh - m && (r.top - ph - 8) > m) top = r.top - ph - 8;
    pop.style.left = Math.round(left) + "px";
    pop.style.top = Math.round(top) + "px";
  }

  function openPop(btn) {
    if (activeBtn === btn) { closePop(true); return; }
    if (activeBtn) closePop(false);
    activeBtn = btn;
    elFull.textContent = btn.getAttribute("data-full") || "";
    elGloss.textContent = btn.getAttribute("data-gloss") || "";
    pop.classList.toggle("ps-gloss-pop--on-dark", !!closestBand(btn));
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-describedby", "ps-gloss-pop");
    positionPop(btn);
  }

  function closePop(returnFocus) {
    if (!activeBtn) return;
    var b = activeBtn;
    activeBtn = null;
    pop.hidden = true;
    b.setAttribute("aria-expanded", "false");
    b.removeAttribute("aria-describedby");
    if (returnFocus) b.focus();
  }

  function closestBand(node) {
    var p = node;
    while (p && p !== document.body) {
      if (p.nodeType === 1 && p.classList && p.classList.contains("ps-band--dark")) return true;
      p = p.parentNode;
    }
    return false;
  }

  document.addEventListener("keydown", function (e) {
    if ((e.key === "Escape" || e.keyCode === 27) && activeBtn) { e.stopPropagation(); closePop(true); }
  });
  document.addEventListener("pointerdown", function (e) {
    if (!activeBtn) return;
    if (e.target === activeBtn || activeBtn.contains(e.target) || pop.contains(e.target)) return;
    closePop(false);
  }, true);
  document.addEventListener("focusout", function () {
    setTimeout(function () {
      if (!activeBtn) return;
      var a = document.activeElement;
      if (a === activeBtn || pop.contains(a)) return;
      closePop(false);
    }, 0);
  });
  function onMove() {
    if (!activeBtn || raf) return;
    raf = requestAnimationFrame(function () { raf = 0; if (activeBtn) positionPop(activeBtn); });
  }
  window.addEventListener("scroll", onMove, true);
  window.addEventListener("resize", onMove);

  /* ---- eligibility: skip code/pre/inputs/abbr/links/buttons/h1-h2/no-gloss ---- */
  var SKIP = { CODE:1, PRE:1, INPUT:1, TEXTAREA:1, ABBR:1, A:1, BUTTON:1, SELECT:1, OPTION:1, SCRIPT:1, STYLE:1, H1:1, H2:1 };
  function eligible(node) {
    var p = node.parentNode;
    while (p && p !== main) {
      if (p.nodeType === 1) {
        if (SKIP[p.tagName]) return false;
        if (p.hasAttribute && p.hasAttribute("data-no-gloss")) return false;
        if (p.classList && p.classList.contains("ps-gloss")) return false;
      }
      p = p.parentNode;
    }
    return p === main;
  }

  /* ---- combined, case-sensitive, whole-word matcher (longest first) ---- */
  var keys = Object.keys(TERMS).sort(function (a, b) { return b.length - a.length; });
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&"); }
  var re = new RegExp("\\b(?:" + keys.map(esc).join("|") + ")\\b", "g");

  var used = Object.create(null);

  function makeBtn(term) {
    // not a <button>: a button is one box, so the comma after it would wrap alone
    var b = document.createElement("ps-term");
    b.setAttribute("role", "button");
    b.tabIndex = 0;
    b.className = "ps-gloss";
    b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-label", term + " \u2014 " + TERMS[term][0]);
    b.setAttribute("data-full", TERMS[term][0]);
    b.setAttribute("data-gloss", TERMS[term][1]);
    b.textContent = term;
    b.addEventListener("click", function (e) { e.preventDefault(); openPop(b); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPop(b); }
    });
    return b;
  }

  function processTextNode(node) {
    var text = node.nodeValue;
    if (!text || text.length < 2) return;
    re.lastIndex = 0;
    var m, hits = null;
    while ((m = re.exec(text))) {
      var term = m[0];
      if (used[term]) continue;
      used[term] = true;
      (hits || (hits = [])).push({ term: term, index: m.index });
    }
    if (!hits) return;
    var frag = document.createDocumentFragment(), last = 0, i;
    for (i = 0; i < hits.length; i++) {
      var h = hits[i];
      if (h.index > last) frag.appendChild(document.createTextNode(text.slice(last, h.index)));
      frag.appendChild(makeBtn(h.term));
      last = h.index + h.term.length;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    // In a flex or grid box each piece would become its own column: keep the
    // sentence together in one span.
    if (/flex|grid/.test(getComputedStyle(node.parentNode).display)) {
      var whole = document.createElement("span");
      whole.className = "ps-flextext";
      whole.appendChild(frag);
      frag = whole;
    }
    node.parentNode.replaceChild(frag, node);
  }

  function run() {
    var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !/\S/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        return eligible(n) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) processTextNode(nodes[i]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
