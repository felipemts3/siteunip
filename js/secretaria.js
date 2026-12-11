/**
 * Secretaria Online — monta menu, avisos, downloads e carrossel a partir de PORTAL_DATA.secretaria (js/data.js).
 */
(function () {
  "use strict";

  var data = Portal.data;
  var cfg = data && data.secretaria;
  var $ = Portal.$;
  var $$ = Portal.$$;
  var el = Portal.el;
  var isExternal = Portal.isExternal;

  var desktop = window.matchMedia("(min-width: 901px) and (hover: hover)");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function linkAttrs(href) {
    var ext = isExternal(href);
    return { href: href, target: ext ? "_blank" : null, rel: ext ? "noopener noreferrer" : null };
  }

  // "**negrito**" vira <strong>.
  function richText(text) {
    return text.split(/\*\*(.+?)\*\*/).map(function (part, i) {
      return i % 2 ? el("strong", { text: part }) : document.createTextNode(part);
    });
  }

  function richNode(tag, text) {
    var node = el(tag);
    richText(text).forEach(function (n) { node.appendChild(n); });
    return node;
  }

  /* ------------------------------------------------------------------ menu */

  var menu = $("[data-menu]");
  var toggle = $(".sec-nav__toggle");
  var openItem = null;

  function setOpen(item, open) {
    if (!item) return;
    var btn = $(".sec-menu__btn", item);
    $(".sec-drop", item).hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    item.classList.toggle("is-open", open);
    if (open) {
      if (openItem && openItem !== item) setOpen(openItem, false);
      openItem = item;
    } else if (openItem === item) {
      openItem = null;
    }
  }

  function renderMenu() {
    cfg.menu.forEach(function (group, gi) {
      var dropId = "sec-drop-" + gi;
      var items = group.items.map(function (entry) {
        var item = typeof entry === "string" ? { label: entry } : entry;
        if (item.sub) return el("li", null, [el("span", { className: "sec-drop__sub", text: item.label })]);
        if (item.noLink) return el("li", null, [el("a", { className: "is-nolink", text: item.label })]);
        var attrs = linkAttrs(item.href || data.defaultHref);
        attrs.className = item.highlight ? "is-highlight" : null;
        attrs.text = item.label;
        return el("li", null, [el("a", attrs)]);
      });

      var li = el("li", { className: "sec-menu__item" }, [
        el("button", {
          className: "sec-menu__btn",
          type: "button",
          "aria-expanded": "false",
          "aria-controls": dropId,
          text: group.label
        }),
        el("ul", { className: "sec-drop", id: dropId, hidden: true }, items)
      ]);
      menu.appendChild(li);
    });
  }

  function initMenu() {
    menu.addEventListener("click", function (event) {
      var btn = event.target.closest(".sec-menu__btn");
      if (!btn) return;
      var item = btn.parentNode;
      setOpen(item, !item.classList.contains("is-open"));
    });

    $$(".sec-menu__item", menu).forEach(function (item) {
      item.addEventListener("mouseenter", function () { if (desktop.matches) setOpen(item, true); });
      item.addEventListener("mouseleave", function () { if (desktop.matches) setOpen(item, false); });
    });

    menu.addEventListener("keydown", function (event) {
      var item = event.target.closest(".sec-menu__item");
      if (!item) return;
      var links = $$(".sec-drop a[href]", item);
      var index = links.indexOf(document.activeElement);

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setOpen(item, true);
        links[(index + 1) % links.length].focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setOpen(item, true);
        links[(index - 1 + links.length) % links.length].focus();
      } else if (event.key === "Escape" && item.classList.contains("is-open")) {
        event.stopPropagation();
        setOpen(item, false);
        $(".sec-menu__btn", item).focus();
      }
    });

    // Fecha ao sair do menu com Tab ou ao clicar fora.
    menu.addEventListener("focusout", function (event) {
      if (openItem && !openItem.contains(event.relatedTarget) && event.relatedTarget) setOpen(openItem, false);
    });
    document.addEventListener("click", function (event) {
      if (openItem && !openItem.contains(event.target)) setOpen(openItem, false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      if (openItem) {
        var btn = $(".sec-menu__btn", openItem);
        setOpen(openItem, false);
        btn.focus();
      } else if (menu.classList.contains("is-open")) {
        setMobile(false);
        toggle.focus();
      }
    });

    toggle.addEventListener("click", function () {
      setMobile(!menu.classList.contains("is-open"));
    });
    desktop.addEventListener("change", function () { setMobile(false); setOpen(openItem, false); });
  }

  function setMobile(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  /* --------------------------------------------------------------- conteúdo */

  function renderInfo() {
    var dates = $("[data-dates]");
    cfg.dates.forEach(function (text) { dates.appendChild(richNode("li", text)); });

    var downloads = $("[data-downloads]");
    cfg.downloads.forEach(function (item) {
      var attrs = linkAttrs(item.href || data.defaultHref);
      attrs.text = item.label;
      downloads.appendChild(el("li", null, [el("a", attrs)]));
    });
  }

  /* -------------------------------------------------------------- carrossel */

  function initCarousel() {
    var root = $("[data-carousel]");
    var track = $("[data-slides]", root);
    var total = cfg.slides.length;
    var current = 0;
    var timer = null;

    cfg.slides.forEach(function (s, i) {
      track.appendChild(el("div", {
        className: "slide " + (s.image ? "slide--image" : "slide--" + s.theme) + (i === 0 ? " is-active" : ""),
        role: "group",
        "aria-roledescription": "slide",
        "aria-label": (i + 1) + " de " + total,
        "aria-hidden": i === 0 ? null : "true"
      }, s.image ? [
        el("img", { className: "slide__img", src: s.image, alt: s.alt || "", width: "404", height: "264", decoding: "async" })
      ] : [
        el("p", { className: "slide__title", text: s.title }),
        s.text ? el("p", { className: "slide__text", text: s.text }) : null,
        s.note ? el("p", { className: "slide__note", text: s.note }) : null,
        s.tag ? el("div", { className: "slide__tag" }, ["UNIP", el("small", { text: s.tag })]) : null
      ]));
    });

    var slides = $$(".slide", track);

    function go(index) {
      current = (index + total) % total;
      slides.forEach(function (slide, i) {
        var active = i === current;
        slide.classList.toggle("is-active", active);
        if (active) slide.removeAttribute("aria-hidden");
        else slide.setAttribute("aria-hidden", "true");
      });
    }

    function stop() { clearInterval(timer); timer = null; }
    function start() {
      if (reduceMotion || total < 2 || timer) return;
      timer = setInterval(function () { go(current + 1); }, 5000);
    }

    $("[data-prev]", root).addEventListener("click", function () { go(current - 1); });
    $("[data-next]", root).addEventListener("click", function () { go(current + 1); });
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", function (e) { if (!root.contains(e.relatedTarget)) start(); });

    if (total < 2) $$(".sec-carousel__ctrl", root).forEach(function (b) { b.hidden = true; });
    start();
  }

  function init() {
    if (!cfg) return;
    renderMenu();
    initMenu();
    if ($("[data-dates]")) renderInfo();
    if ($("[data-carousel]")) initCarousel();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
