/*
File: assets/js/testimonials.js
Purpose: Runs the testimonial carousel with autoplay, navigation, and swipe support.
Targets: .testimonial-card, .dot, #testimonialPrev, #testimonialNext, #testimonialCarousel
*/

function initTestimonials() {
  var slides = document.querySelectorAll(".testimonial-card");
  var dots = document.querySelectorAll(".testimonials-section .dot");
  var prevButton = document.getElementById("testimonialPrev");
  var nextButton = document.getElementById("testimonialNext");
  var carousel = document.getElementById("testimonialCarousel");
  var currentSlide = 0;
  var autoPlayTimer;
  var touchStartX = 0;

  if (!slides.length) {
    return;
  }

  function showSlide(index) {
    var total = slides.length;
    var newIndex = (index + total) % total;

    slides.forEach(function (slide) {
      slide.classList.remove("active");
    });

    dots.forEach(function (dot) {
      dot.classList.remove("active");
      dot.setAttribute("aria-selected", "false");
    });

    currentSlide = newIndex;
    slides[currentSlide].classList.add("active");

    if (dots[currentSlide]) {
      dots[currentSlide].classList.add("active");
      dots[currentSlide].setAttribute("aria-selected", "true");
    }
  }

  function startAutoPlay() {
    autoPlayTimer = setInterval(function () {
      showSlide(currentSlide + 1);
    }, 5000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayTimer);
  }

  if (prevButton) {
    prevButton.addEventListener("click", function () {
      stopAutoPlay();
      showSlide(currentSlide - 1);
      startAutoPlay();
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", function () {
      stopAutoPlay();
      showSlide(currentSlide + 1);
      startAutoPlay();
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      var index = parseInt(dot.getAttribute("data-index"), 10);
      if (isNaN(index)) {
        return;
      }

      stopAutoPlay();
      showSlide(index);
      startAutoPlay();
    });
  });

  if (carousel) {
    carousel.addEventListener("mouseenter", stopAutoPlay);
    carousel.addEventListener("mouseleave", startAutoPlay);

    carousel.addEventListener("touchstart", function (event) {
      if (event.touches && event.touches.length) {
        touchStartX = event.touches[0].clientX;
      }
    }, { passive: true });

    carousel.addEventListener("touchend", function (event) {
      if (!event.changedTouches || !event.changedTouches.length) {
        return;
      }

      var touchEndX = event.changedTouches[0].clientX;
      var diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        stopAutoPlay();

        if (diff > 0) {
          showSlide(currentSlide + 1);
        } else {
          showSlide(currentSlide - 1);
        }

        startAutoPlay();
      }
    });
  }

  showSlide(0);
  startAutoPlay();
}

window.initTestimonials = initTestimonials;
