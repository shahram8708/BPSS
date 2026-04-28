/*
File: assets/js/navbar.js
Purpose: Handles navbar scroll state, active link tracking, and mobile menu behavior.
Targets: #mainNav, #navbarNav, .nav-link, section[id]
*/

function initNavbar() {
  var navbar = document.getElementById("mainNav");
  if (!navbar) {
    return;
  }

  var navLinks = navbar.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("section[id]");
  var collapseElement = document.getElementById("navbarNav");

  function updateActiveNavLink() {
    var activeSectionId = "";

    sections.forEach(function (section) {
      var sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        activeSectionId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    });

    if (activeSectionId) {
      var activeLink = navbar.querySelector('.nav-link[href="#' + activeSectionId + '"]');
      if (activeLink) {
        activeLink.classList.add("active");
        activeLink.setAttribute("aria-current", "page");
      }
    }
  }

  function handleScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    updateActiveNavLink();
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (!collapseElement) {
        return;
      }

      if (collapseElement.classList.contains("show")) {
        var instance = bootstrap.Collapse.getInstance(collapseElement);
        if (instance) {
          instance.hide();
        }
      }
    });
  });

  updateActiveNavLink();
}

window.initNavbar = initNavbar;
