/*
File: assets/js/counter.js
Purpose: Animates stat counters when they enter the viewport.
Targets: .stat-number
*/

function animateCounter(element) {
  var targetValue = parseInt(element.getAttribute("data-target"), 10);
  if (isNaN(targetValue)) {
    targetValue = 0;
  }

  var suffix = element.getAttribute("data-suffix") || "";
  var prefix = element.getAttribute("data-prefix") || "";
  var duration = 2000;
  var startTime = performance.now();

  function update(currentTime) {
    var elapsed = currentTime - startTime;
    var progress = Math.min(elapsed / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 3);
    var currentValue = Math.floor(eased * targetValue);

    element.textContent = prefix + currentValue + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = prefix + targetValue + suffix;
    }
  }

  requestAnimationFrame(update);
}

function initCounters() {
  var counters = document.querySelectorAll(".stat-number");
  if (!counters.length) {
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (counter) {
    observer.observe(counter);
  });
}

window.initCounters = initCounters;
