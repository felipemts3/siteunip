/**
 * Médias e Exames Finais — preenche dados do aluno e a tabela a partir de PORTAL_DATA.secretaria.medias (js/data.js).
 */
(function () {
  "use strict";

  var cfg = Portal.data && Portal.data.secretaria && Portal.data.secretaria.medias;
  var $ = Portal.$;
  var $$ = Portal.$$;
  var el = Portal.el;

  function pad(n) { return String(n).padStart(2, "0"); }

  function formatNow(d) {
    return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + "/" + d.getFullYear() + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  function renderStudent() {
    $$("[data-field]").forEach(function (node) {
      node.textContent = cfg.student[node.getAttribute("data-field")] || "--";
    });
    var now = $("[data-now]");
    now.textContent = formatNow(new Date());
    setInterval(function () { now.textContent = formatNow(new Date()); }, 30000);
  }

  function renderRows() {
    var body = $("[data-rows]");
    cfg.rows.forEach(function (row) {
      body.appendChild(el("tr", null, row.map(function (cell, i) {
        return el(i === 0 ? "th" : "td", { scope: i === 0 ? "row" : null, text: cell });
      })));
    });
  }

  function initCollapse() {
    var btn = $("[data-collapse]");
    var more = $("#mef-more");
    btn.addEventListener("click", function () {
      var open = more.hidden;
      more.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Recolher dados do aluno" : "Expandir dados do aluno");
      $("i", btn).className = open ? "fa-solid fa-minus" : "fa-solid fa-plus";
    });
  }

  function init() {
    if (!cfg) return;
    renderStudent();
    renderRows();
    initCollapse();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
