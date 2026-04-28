/*
File: assets/js/smooth-scroll.js
Purpose: Enables smooth scrolling to in-page sections for anchor links.
Targets: a[href^="#"], #mainNav, #navbarNav
*/

function initSmoothScroll() {
  var anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var href = link.getAttribute("href");
      if (!href || href === "#") {
        return;
      }

      var target = document.querySelector(href);
      if (!target) {
        return;
      }

      event.preventDefault();

      var navbar = document.getElementById("mainNav");
      var navbarHeight = navbar ? navbar.offsetHeight : 0;
      var targetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 8;

      window.scrollTo({
        top: targetTop,
        behavior: "smooth"
      });

      var collapseElement = document.getElementById("navbarNav");
      if (collapseElement && collapseElement.classList.contains("show")) {
        var instance = bootstrap.Collapse.getInstance(collapseElement);
        if (instance) {
          instance.hide();
        }
      }
    });
  });
}

window.initSmoothScroll = initSmoothScroll;
