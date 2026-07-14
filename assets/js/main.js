/* =====================================================================
   Manual dos Padrinhos — interações discretas
   ===================================================================== */
(function () {
  "use strict";

  var doc = document;
  var topbar = doc.getElementById("topbar");
  var toTop = doc.getElementById("toTop");
  var progress = doc.querySelector(".progress span");
  var menu = doc.getElementById("menu");
  var menuToggle = doc.getElementById("menuToggle");
  var menuClose = doc.getElementById("menuClose");

  /* ---------- Scroll: progresso, topbar e botão "topo" ------------- */
  var ticking = false;

  function onScroll() {
    var scrollTop = window.pageYOffset || doc.documentElement.scrollTop;
    var height = doc.documentElement.scrollHeight - window.innerHeight;
    var ratio = height > 0 ? scrollTop / height : 0;

    if (progress) progress.style.width = (ratio * 100).toFixed(2) + "%";

    if (scrollTop > 60) topbar.classList.add("is-scrolled");
    else topbar.classList.remove("is-scrolled");

    if (scrollTop > window.innerHeight * 0.9) toTop.classList.add("is-visible");
    else toTop.classList.remove("is-visible");

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  /* ------------------------- Botão "topo" -------------------------- */
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* -------------------------- Menu overlay ------------------------- */
  function openMenu() {
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    doc.body.style.overflow = "hidden";
  }
  function closeMenu() {
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    doc.body.style.overflow = "";
  }

  menuToggle.addEventListener("click", openMenu);
  menuClose.addEventListener("click", closeMenu);
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") closeMenu();
  });
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
  });

  /* --------------------- Revelações ao rolar ----------------------- */
  var reveals = [].slice.call(doc.querySelectorAll("[data-reveal]"));

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
