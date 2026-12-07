/**
 * Client-side filters for company cards.
 * Cards need: data-name, data-revenue (number in USD billions), data-tier (large|medium)
 */
(function () {
  function parseRevenue(el) {
    var v = parseFloat(el.getAttribute("data-revenue") || "0");
    return isNaN(v) ? 0 : v;
  }

  function applyFilters() {
    var q = (document.getElementById("filter-search") || {}).value || "";
    q = q.trim().toLowerCase();
    var rev = (document.getElementById("filter-revenue") || {}).value || "all";
    var tier = (document.getElementById("filter-tier") || {}).value || "all";
    var cards = document.querySelectorAll(".company-card[data-revenue]");
    var shown = 0;

    cards.forEach(function (card) {
      var name = (card.getAttribute("data-name") || card.textContent || "").toLowerCase();
      var revenue = parseRevenue(card);
      var cardTier = (card.getAttribute("data-tier") || "").toLowerCase();
      var ok = true;

      if (q && name.indexOf(q) === -1) ok = false;
      if (tier !== "all" && cardTier !== tier) ok = false;

      if (rev === "lt2" && !(revenue < 2)) ok = false;
      if (rev === "2to10" && !(revenue >= 2 && revenue < 10)) ok = false;
      if (rev === "10to50" && !(revenue >= 10 && revenue < 50)) ok = false;
      if (rev === "50plus" && !(revenue >= 50)) ok = false;

      card.style.display = ok ? "" : "none";
      if (ok) shown += 1;
    });

    var countEl = document.getElementById("filter-count");
    if (countEl) {
      countEl.textContent = shown + " compan" + (shown === 1 ? "y" : "ies") + " shown";
    }
  }

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    ["filter-search", "filter-revenue", "filter-tier"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", applyFilters);
      el.addEventListener("change", applyFilters);
    });
    applyFilters();
  });
})();
