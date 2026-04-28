/*
File: assets/js/gallery.js
Purpose: Handles gallery interactions and lightbox viewing.
Targets: .gallery-item, #lightbox, #lightbox-img, .lightbox-counter, .lightbox-close, .lightbox-prev, .lightbox-next
*/

function initGallery() {
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.getElementById("lightbox-img");
  var lightboxCounter = document.querySelector(".lightbox-counter");
  var closeButton = document.querySelector(".lightbox-close");
  var prevButton = document.querySelector(".lightbox-prev");
  var nextButton = document.querySelector(".lightbox-next");

  if (!galleryItems.length || !lightbox || !lightboxImage) {
    return;
  }

  var images = galleryItems.map(function (item) {
    var src = item.getAttribute("data-src") || "";
    var img = item.querySelector("img");
    var alt = img ? img.getAttribute("alt") || "" : "";
    return { src: src, alt: alt };
  });

  var currentIndex = 0;
  var triggerElement = null;
  var touchStartX = 0;

  function openLightbox(index) {
    if (!images.length) {
      return;
    }

    currentIndex = index;

    var imageData = images[currentIndex];
    if (!imageData) {
      return;
    }

    lightboxImage.src = imageData.src;
    lightboxImage.alt = imageData.alt;

    if (lightboxCounter) {
      lightboxCounter.textContent = (currentIndex + 1) + " / " + images.length;
    }

    lightbox.style.display = "flex";
    document.body.style.overflow = "hidden";

    if (!lightbox.hasAttribute("tabindex")) {
      lightbox.setAttribute("tabindex", "-1");
    }

    lightbox.focus();
  }

  function closeLightbox() {
    lightbox.style.display = "none";
    document.body.style.overflow = "";

    if (triggerElement && typeof triggerElement.focus === "function") {
      triggerElement.focus();
    }
  }

  function showPrev() {
    var newIndex = currentIndex - 1;
    if (newIndex < 0) {
      newIndex = images.length - 1;
    }

    openLightbox(newIndex);
  }

  function showNext() {
    var newIndex = currentIndex + 1;
    if (newIndex >= images.length) {
      newIndex = 0;
    }

    openLightbox(newIndex);
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener("click", function () {
      triggerElement = item;
      openLightbox(index);
    });

    item.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        triggerElement = item;
        openLightbox(index);
      }
    });
  });

  if (closeButton) {
    closeButton.addEventListener("click", closeLightbox);
  }

  if (prevButton) {
    prevButton.addEventListener("click", showPrev);
  }

  if (nextButton) {
    nextButton.addEventListener("click", showNext);
  }

  document.addEventListener("keydown", function (event) {
    if (lightbox.style.display !== "flex") {
      return;
    }

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowLeft") {
      showPrev();
    }

    if (event.key === "ArrowRight") {
      showNext();
    }
  });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  lightbox.addEventListener("touchstart", function (event) {
    if (event.touches && event.touches.length) {
      touchStartX = event.touches[0].clientX;
    }
  }, { passive: true });

  lightbox.addEventListener("touchend", function (event) {
    if (!event.changedTouches || !event.changedTouches.length) {
      return;
    }

    var touchEndX = event.changedTouches[0].clientX;
    var diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        showNext();
      } else {
        showPrev();
      }
    }
  }, { passive: true });
}

window.initGallery = initGallery;
