/*
File: assets/js/scroll-reveal.js
Purpose: Adds the revealed class to elements when they enter the viewport.
Targets: .reveal
*/

function initScrollReveal() {
  var revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) {
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

  revealElements.forEach(function (element) {
    observer.observe(element);
  });
}

window.initScrollReveal = initScrollReveal;
