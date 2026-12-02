// Papachino's Pizza Kitchen — mobile menu, scroll-spy, lightbox
(function () {
  "use strict";

  // --- mobile menu (instant toggle, no transition) ---
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  if (toggle && menu) {
    var setOpen = function (open) {
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () { setOpen(menu.hidden); });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { setOpen(false); toggle.focus(); }
    });
  }

  // --- scroll-spy for the desktop nav ---
  var links = Array.prototype.slice.call(document.querySelectorAll(".desktop-nav a"));
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window && links.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove("active"); });
        var a = byId[entry.target.id];
        if (a) a.classList.add("active");
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    ["pizza", "menu", "dough", "deals", "gallery", "visit"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  // --- lightbox ---
  var box = document.getElementById("lightbox");
  var boxImg = document.getElementById("lightboxImg");
  var lastFocus = null;
  function openBox(src, alt) {
    lastFocus = document.activeElement;
    boxImg.src = src;
    boxImg.alt = alt || "";
    box.hidden = false;
    document.body.style.overflow = "hidden";
    box.querySelector("[data-lightbox-close]").focus();
  }
  function closeBox() {
    box.hidden = true;
    boxImg.src = "";
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll(".gallery-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openBox(btn.getAttribute("data-full"), btn.getAttribute("data-alt"));
    });
  });
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target.hasAttribute("data-lightbox-close")) closeBox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !box.hidden) closeBox();
  });
})();
