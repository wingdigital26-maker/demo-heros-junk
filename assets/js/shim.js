// Hero's Junk Removal landing page - vanilla interactivity shim
// (replaces the original React runtime: FAQ accordion, mobile menu, zip forms,
//  services dropdown, scroll reveal, hash-toggled gallery overlay)
(function () {
  "use strict";

  // ----- FAQ accordion (animated height) -----
  document.querySelectorAll(".FAQ_item_title__2p_JQ").forEach(function (btn) {
    var item = btn.closest(".FAQ_item__FpC4g");
    var desc = item && item.querySelector(".FAQ_item_description__da9Y3");
    if (desc && btn.getAttribute("aria-expanded") === "true") {
      desc.style.maxHeight = "none";
    }
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      if (item) item.classList.toggle("FAQ_active__T39k5", !open);
      if (!desc) return;
      if (open) {
        desc.style.maxHeight = desc.scrollHeight + "px";
        requestAnimationFrame(function () { desc.style.maxHeight = "0"; });
      } else {
        desc.style.maxHeight = desc.scrollHeight + "px";
        desc.addEventListener("transitionend", function h() {
          if (btn.getAttribute("aria-expanded") === "true") desc.style.maxHeight = "none";
          desc.removeEventListener("transitionend", h);
        });
      }
    });
  });

  // ----- mobile menu -----
  var trigger = document.querySelector(".HeaderMobileMenu_trigger__ADrvy");
  var mobileNav = document.getElementById("header-mobile-nav");
  if (trigger && mobileNav) {
    trigger.addEventListener("click", function () {
      var open = document.body.classList.toggle("hj-menu-open");
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("hj-menu-open");
      });
    });
    var sub = mobileNav.querySelector(".HeaderMobileMenu_with_subitems__FoFwi");
    if (sub) {
      sub.addEventListener("click", function () {
        sub.parentElement.classList.toggle("hj-sub-open");
      });
    }
  }

  // ----- desktop "Our Services" dropdown: open on click/tap too -----
  var ddItem = document.querySelector('[data-testid="nav-item-3"]');
  if (ddItem) {
    var ddSpan = ddItem.querySelector("span");
    if (ddSpan) {
      ddSpan.addEventListener("click", function (e) {
        e.stopPropagation();
        ddItem.classList.toggle("hj-open");
      });
      document.addEventListener("click", function () {
        ddItem.classList.remove("hj-open");
      });
    }
  }

  // ----- gallery overlay: hash-toggled second page (#gallery) -----
  function syncGallery() {
    var open = location.hash === "#gallery";
    document.body.classList.toggle("hj-gallery-open", open);
    if (open) {
      var overlay = document.getElementById("gallery");
      if (overlay) overlay.scrollTop = 0;
    }
  }
  window.addEventListener("hashchange", syncGallery);
  syncGallery();
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && location.hash === "#gallery") {
      location.hash = "#before-after";
    }
  });

  // ----- external links + forms escape the preview frame -----
  document.querySelectorAll('a[href^="http"], a[href^="mailto:"]').forEach(function (a) {
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.querySelectorAll('form[action^="http"]').forEach(function (f) {
    f.target = "_blank";
  });

  // ----- scroll reveal (rect-based scroll listener) -----
  var groups = [
    "#reviews .Reviews_item__td7Q2",
    ".BeforeAndAfter_item__DhgD8",
    ".hj_service_card",
    ".hj_services_head > *",
    ".FAQ_item__FpC4g",
    ".BoxZipForm_box_zip_form__4V1eP .wrapper > *",
    "#reviews .Reviews_title__LVE3h, #reviews .Reviews_average_rating_wrapper___u1cl",
    ".BeforeAndAfter_title__F4ZG4, .BeforeAndAfter_description__2Eq6L",
    "#service-area .wrapper > *",
    ".FAQ_title__AdcV_"
  ];
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    var pending = [];
    groups.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el, i) {
        el.classList.add("hj-reveal");
        el.style.transitionDelay = Math.min(i * 90, 360) + "ms";
        pending.push(el);
      });
    });
    var ticking = false;
    function checkReveal() {
      ticking = false;
      var vh = window.innerHeight || document.documentElement.clientHeight;
      pending = pending.filter(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < vh - 40 && r.bottom > 0) {
          el.classList.add("hj-in");
          return false;
        }
        return true;
      });
      if (!pending.length) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      setTimeout(checkReveal, 80);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    checkReveal();
  }

  // ----- zip forms: validate then hand off to the real contact page -----
  document.querySelectorAll("form").forEach(function (form) {
    var input = form.querySelector('input[name="zipcode"]');
    var error = form.querySelector('[data-testid="zip-form-error"]');
    if (!input) return;
    form.addEventListener("submit", function (e) {
      var ok = /^\d{5}$/.test(input.value.trim());
      if (error) error.style.display = ok ? "" : "block";
      if (!ok) {
        e.preventDefault();
        input.focus();
      }
    });
    input.addEventListener("input", function () {
      if (error) error.style.display = "";
    });
  });
})();
