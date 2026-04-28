/*
File: assets/js/main.js
Purpose: Bootstraps all page scripts after the DOM is ready.
Targets: document, #promoBanner, .promo-close, #contactProgram
*/

function initPromoBanner() {
  var banner = document.getElementById("promoBanner");
  if (!banner) {
    return;
  }

  var dismissed = sessionStorage.getItem("bpss_promo_dismissed");
  if (dismissed === "true") {
    banner.classList.add("d-none");
  }

  var closeBtn = document.querySelector(".promo-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      banner.classList.add("d-none");
      sessionStorage.setItem("bpss_promo_dismissed", "true");
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  initPromoBanner();
  initNavbar();
  initSmoothScroll();
  initCounters();
  initScrollReveal();
  initGallery();
  initTestimonials();
  initContactForm();

  var params = new URLSearchParams(window.location.search);
  var programValue = params.get("program");
  if (programValue) {
    var programSelect = document.getElementById("contactProgram");
    if (programSelect) {
      programSelect.value = programValue;
    }
  }
});

window.initPromoBanner = initPromoBanner;
